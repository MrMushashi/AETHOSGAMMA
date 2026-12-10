import { doc, updateDoc } from 'firebase/firestore';
import { format, subDays } from 'date-fns';
import type { Task } from '../types/app';

/**
 * Task mutations and completion orchestration.
 * UI feedback and app-specific XP helpers are injected by the App boundary.
 */
export function useTaskActions(deps: any) {
  const {
    user, stats, addToTerminal, playCompletionSound, MOTIVATIONAL_MESSAGES,
    setCompleteToast, confetti, db, handleFirestoreError, OperationType,
    tasks, XP_MAP, calculateTaskXP, openShare, addXP, setFlowPrompt,
    habits, habitLogs, collection, addDoc
  } = deps;

  const updateTask = async (id: string, updates: Partial<Task>) => {
    try {
      await updateDoc(doc(db, 'tasks', id), updates);
    } catch (e) {
      handleFirestoreError(e, OperationType.UPDATE, `tasks/${id}`);
    }
  };

  const handleCompleteTask = async (task: Task) => {
    if (!user || !stats) return;
    if (task.status === 'completed') {
      addToTerminal('TASK_ALREADY_COMPLETED: XP already awarded for this task.', 'warn');
      return;
    }
    if (task.xpAwarded === true) {
      addToTerminal('TASK_XP_LOCKED: Cannot re-award XP for completed task.', 'warn');
      return;
    }

    try {
      playCompletionSound();
      const randomMsg = MOTIVATIONAL_MESSAGES[Math.floor(Math.random() * MOTIVATIONAL_MESSAGES.length)];
      setCompleteToast(randomMsg);
      setTimeout(() => setCompleteToast(null), 3000);

      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF4500', '#00D9FF', '#FFFFFF']
      });

      // Tick all subtasks
      if (task.subTasks && task.subTasks.length > 0) {
        const completedSubTasks = task.subTasks.map(st => ({ ...st, completed: true }));
        await updateDoc(doc(db, 'tasks', task.id), { subTasks: completedSubTasks });
      }

      const now = new Date();
      let adherenceStatus: 'ontime' | 'late' | 'partial' | 'missed' | undefined;
      let schedulingBonus = 0;
      let source = 'TASK_COMPLETE_STREAK_SYNC';

      if (task.scheduledStart) {
        const scheduledTime = new Date(task.scheduledStart);
        const diffMinutes = Math.abs((now.getTime() - scheduledTime.getTime()) / (60 * 1000));
        if (diffMinutes <= 60) {
          adherenceStatus = 'ontime';
          schedulingBonus += XP_MAP.TIMETABLE_ON_TIME;
          source = 'TEMPORAL_ADHERENCE_BONUS';
        } else {
          adherenceStatus = 'late';
        }
      }

      let speedBonus = 0;
      if (task.estimate > 0) {
        const startTime = task.scheduledStart ? new Date(task.scheduledStart) : new Date(task.createdAt);
        const actualMinutes = (now.getTime() - startTime.getTime()) / (60 * 1000);
        if (actualMinutes < task.estimate * 0.75) {
          const baseBonus = calculateTaskXP(task, stats.currentStreak) * (XP_MAP.SPEED_BONUS_MULT - 1);
          speedBonus = Math.round(baseBonus);
        }
      }

      // Hardened multi-document update
      const { writeBatch } = await import('firebase/firestore');
      const batch = writeBatch(db);
      
      const taskRef = doc(db, 'tasks', task.id);
      const updateData: any = { 
        status: 'completed',
        completedAt: now.toISOString(),
        xpAwarded: true
      };
      if (adherenceStatus) {
        updateData.adherenceStatus = adherenceStatus;
      }
      batch.update(taskRef, updateData);

      const updates: any = {
        totalTasksCompleted: (stats.totalTasksCompleted || 0) + 1
      };
      if (adherenceStatus === 'ontime') {
        updates.punctualStreak = (stats.punctualStreak || 0) + 1;
      } else {
        updates.punctualStreak = 0;
      }

      const today = now.toISOString().split('T')[0];
      const todayScheduledCompleted = tasks.filter(t => 
        t.createdAt.startsWith(today) && 
        t.scheduledStart && 
        (t.status === 'completed' || t.id === task.id)
      ).length;

      const statsRef = doc(db, 'user_stats', user.uid);
      batch.update(statsRef, updates);

      await batch.commit();

      // Update activity streak on task completion
      const lastActive = stats.lastActiveDate?.split('T')[0];
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split('T')[0];

      if (lastActive !== today) {
        // First activity of the day — update streak
        let newStreak = stats.currentStreak;
        if (lastActive === yesterdayStr) {
          newStreak += 1;
          // Streak milestone bonuses
          if (newStreak === 7) await addXP(100, 'STREAK_MILESTONE_7');
          if (newStreak === 14) await addXP(150, 'STREAK_MILESTONE_14');
          if (newStreak === 30) await addXP(250, 'STREAK_MILESTONE_30');
          if (newStreak === 90) await addXP(400, 'STREAK_MILESTONE_90');
          if (newStreak === 100) await addXP(500, 'STREAK_MILESTONE_100');
          if (newStreak === 365) await addXP(1000, 'STREAK_MILESTONE_365');

          if (newStreak === 7 || newStreak === 14 || 
              newStreak === 30 || newStreak === 90 || 
              newStreak === 365) {
            // Auto-open share modal after 2 second delay
            // (let the celebration animation play first)
            setTimeout(() => {
              openShare(
                'streak-share-card',
                `AETHOS_STREAK_${newStreak}D`,
                `${newStreak} DAY STREAK`
              );
            }, 2000);
          }
        } else if (lastActive !== today) {
          newStreak = 1; // Reset if gap > 1 day
        }

        await updateDoc(doc(db, 'user_stats', user.uid), {
          currentStreak: newStreak,
          lastActiveDate: now.toISOString(),
          streakHistory: [...(stats.streakHistory || []), today]
        });
      }

      // Award XP separately as it has its own complex multi-field logic
      let earnedXP = calculateTaskXP(task, stats.currentStreak) + schedulingBonus + speedBonus;
      
      // Apply XP Decay for late tasks (-30% by default)
      if (adherenceStatus === 'late') {
        let decayMult = 0.7;
        earnedXP = Math.round(earnedXP * decayMult);
      }

      await addXP(earnedXP, source, { isBoss: task.isBoss });
      if ((task.estimate || 0) >= 30) {
        setTimeout(() => setFlowPrompt({ taskId: task.id, taskTitle: task.title, category: task.category || 'personal', estimate: task.estimate || 30 }), 3500);
      }

      // If completing a task synced with a habit, automatically complete the habit log today
      if (task.habitId) {
        const h = habits.find((hb: any) => hb.id === task.habitId);
        if (h) {
          const todayStr = format(new Date(), 'yyyy-MM-dd');
          const existingLog = habitLogs.find(l => l.habitId === h.id && l.date === todayStr);
          if (!existingLog) {
            await addDoc(collection(db, 'habit_logs'), {
              userId: user.uid,
              habitId: h.id,
              date: todayStr,
              completed: true,
              timestamp: new Date().toISOString()
            });

            // Recalculate habit streak after logging
            const allLogs = habitLogs
              .filter(l => l.habitId === h.id && l.completed)
              .map(l => l.date)
              .sort()
              .reverse();

            let habitStreak = 0;
            let checkDate = new Date();
            for (let i = 0; i < 365; i++) {
              const dateStr = checkDate.toISOString().split('T')[0];
              if (allLogs.includes(dateStr) || dateStr === todayStr) {
                habitStreak++;
                checkDate.setDate(checkDate.getDate() - 1);
              } else {
                break;
              }
            }

            await updateDoc(doc(db, 'habits', h.id), {
              currentStreak: habitStreak,
              lastCompletedDate: todayStr
            });
          }
        }
      }

      if (todayScheduledCompleted === 5) {
        await addXP(25, 'DAILY_TEMPORAL_MASTERY_REACHED');
      }
    } catch (e) {
      handleFirestoreError(e, OperationType.UPDATE, `tasks/${task.id}`);
    }
  };

  return { updateTask, handleCompleteTask };
}
