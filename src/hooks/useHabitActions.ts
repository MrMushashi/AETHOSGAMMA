import { addDoc, collection, doc, updateDoc } from 'firebase/firestore';
import { format, subDays } from 'date-fns';
import type { Habit } from '../types/app';

/**
 * Habit CRUD and daily completion synchronization.
 * App feedback, XP and user-stat operations are injected as dependencies.
 */
export function useHabitActions(deps: any) {
  const {
    user, stats, habitLogs, tasks, db, setCompleteToast, handleFirestoreError,
    OperationType, addToTerminal, addXP, LIFE_CATEGORIES
  } = deps;

  const addHabit = async (habitData: Omit<Habit, 'id' | 'userId' | 'createdAt' | 'isArchived'>) => {
    if (!user) return;
    try {
      await addDoc(collection(db, 'habits'), {
        ...habitData,
        userId: user.uid,
        createdAt: new Date().toISOString(),
        isArchived: false
      });
      setCompleteToast('Habit created');
      setTimeout(() => setCompleteToast(null), 3000);
    } catch (e) {
      handleFirestoreError(e, OperationType.CREATE, 'habits');
    }
  };

  const updateHabit = async (habitId: string, updates: Partial<Habit>) => {
    if (!user) return;
    try {
      await updateDoc(doc(db, 'habits', habitId), updates);
      setCompleteToast('Habit updated');
      setTimeout(() => setCompleteToast(null), 3000);
    } catch (e) {
      handleFirestoreError(e, OperationType.UPDATE, 'habits');
    }
  };

  const deleteHabit = async (id: string) => {
    try {
      await updateDoc(doc(db, 'habits', id), { isArchived: true });
      setCompleteToast('Habit archived');
      setTimeout(() => setCompleteToast(null), 3000);
    } catch (e) {
      handleFirestoreError(e, OperationType.UPDATE, `habits/${id}`);
    }
  };

  const toggleHabit = async (habit: Habit, date: string) => {
    if (!user || !stats) return;
    const existingLog = habitLogs.find(l => l.habitId === habit.id && l.date === date); // unified sync active

    try {
      if (existingLog && existingLog.completed) {
        // UNCOMPLETING — mark as not done, but NEVER give XP back or re-award
        await updateDoc(doc(db, 'habit_logs', existingLog.id), {
          userId: existingLog.userId,
          habitId: existingLog.habitId,
          date: existingLog.date,
          completed: false,
          uncompletedAt: new Date().toISOString()
        });

        const todayStr = format(new Date(), 'yyyy-MM-dd');
        const completedTask = tasks.find((t: any) => 
          t.userId === user.uid && 
          t.createdAt.startsWith(todayStr) && 
          ((t.title || "").trim().toLowerCase() === habit.name.trim().toLowerCase() || t.habitId === habit.id) &&
          t.status === 'completed'
        );
        if (completedTask) {
          await updateDoc(doc(db, 'tasks', completedTask.id), {
            status: 'pending',
            completedAt: null
          });
        }
        setCompleteToast('Habit unchecked');
        setTimeout(() => setCompleteToast(null), 3000);
      } else {
        if (existingLog) {
          // Re-completing an uncompleted habit
          const alreadyEarnedXP = existingLog.xpAwarded === true;
          if (alreadyEarnedXP) {
            addToTerminal('HABIT_XP_ALREADY_AWARDED: XP already given for this habit today.', 'warn');
            await updateDoc(doc(db, 'habit_logs', existingLog.id), {
              userId: existingLog.userId,
              habitId: existingLog.habitId,
              date: existingLog.date,
              completed: true,
              uncompletedAt: null
            });

            // Sync linked task completion today!
            const todayStr = format(new Date(), 'yyyy-MM-dd');
            const pendingTask = tasks.find((t: any) => 
              t.userId === user.uid && 
              t.createdAt.startsWith(todayStr) && 
              ((t.title || "").trim().toLowerCase() === habit.name.trim().toLowerCase() || t.habitId === habit.id) &&
              t.status === 'pending'
            );
            if (pendingTask) {
              await updateDoc(doc(db, 'tasks', pendingTask.id), {
                status: 'completed',
                completedAt: new Date().toISOString()
              });
            }
            setCompleteToast('Habit rechecked');
            setTimeout(() => setCompleteToast(null), 3000);
            return;
          }
        }

        // Normal/first-time completion
        await addDoc(collection(db, 'habit_logs'), {
          userId: user.uid,
          habitId: habit.id,
          date,
          completed: true,
          xpAwarded: true, // Mark XP as awarded
          timestamp: new Date().toISOString()
        });

        // After creating the habit_log doc successfully:
        const today = format(new Date(), 'yyyy-MM-dd');
        const lastActive = stats.lastActiveDate?.split('T')[0];
        const yesterday = format(subDays(new Date(), 1), 'yyyy-MM-dd');

        if (lastActive !== today) {
          let newStreak = stats.currentStreak;
          if (lastActive === yesterday) {
            newStreak += 1;
          } else {
            newStreak = 1;
          }
          await updateDoc(doc(db, 'user_stats', user.uid), {
            currentStreak: newStreak,
            lastActiveDate: new Date().toISOString()
          });
        }

        // Sync linked task completion today!
        const todayStr = format(new Date(), 'yyyy-MM-dd');
        const pendingTask = tasks.find((t: any) => 
          t.userId === user.uid && 
          t.createdAt.startsWith(todayStr) && 
          ((t.title || "").trim().toLowerCase() === habit.name.trim().toLowerCase() || t.habitId === habit.id) &&
          t.status === 'pending'
        );
        if (pendingTask) {
          await updateDoc(doc(db, 'tasks', pendingTask.id), {
            status: 'completed',
            completedAt: new Date().toISOString()
          });
        }

        const multipliers: Record<string, number> = {
          health: 1.2,
          learning: 1.1,
          creative: 1.15,
          work: 1.0,
          personal: 0.9,
          routine: 0.7
        };
        const multiplier = multipliers[habit.category] || 1.0;
        const totalXP = Math.round(25 * multiplier);
        addXP(totalXP, `HABIT_DONE: ${habit.name.toUpperCase()}`);

        const axisMap: Record<string, string> = {
          health: 'GYM',
          learning: 'STUDIES',
          personal: 'LOVE',
          routine: 'SLEEP'
        };
        const axis = axisMap[habit.category];
        const categories = stats.lifeSyncCategories || LIFE_CATEGORIES;
        if (axis && categories.some((c: any) => c.id === axis)) {
          const currentLifeValues = stats.lifeSync?.current || {};
          const newVal = Math.min(10, (currentLifeValues[axis] || 0) + 1);
          if (newVal !== currentLifeValues[axis]) {
             await updateDoc(doc(db, 'user_stats', user.uid), {
               [`lifeSync.current.${axis}`]: newVal
             });
          }
        }
      }
    } catch (e) {
      handleFirestoreError(e, OperationType.WRITE, 'habit_logs');
    }
  };

  return { addHabit, updateHabit, deleteHabit, toggleHabit };
}
