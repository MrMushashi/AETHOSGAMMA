import { useEffect, useState } from 'react';
import { collection, limit, onSnapshot, orderBy, query, where } from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import type { HabitLog } from '../types/app';
import type { Habit } from '../types/app';

/**
 * Keeps the signed-in user's habits and habit history synchronized.
 * Query constraints and limits intentionally preserve the existing behavior.
 */
export function useHabitData(user: User | null): {
  habits: Habit[];
  habitLogs: HabitLog[];
} {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [habitLogs, setHabitLogs] = useState<HabitLog[]>([]);

  useEffect(() => {
    if (!user) {
      setHabits([]);
      setHabitLogs([]);
      return;
    }

    const habitsQuery = query(
      collection(db, 'habits'),
      where('userId', '==', user.uid),
      limit(200)
    );
    const unsubscribeHabits = onSnapshot(
      habitsQuery,
      (snapshot) => {
        if (snapshot.empty) {
          setHabits([]);
          return;
        }

        setHabits(snapshot.docs.map((habitDoc) => ({
          ...habitDoc.data(),
          id: habitDoc.id,
        } as Habit)));
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'habits')
    );

    const logsQuery = query(
      collection(db, 'habit_logs'),
      where('userId', '==', user.uid),
      orderBy('timestamp', 'desc'),
      limit(365)
    );
    const unsubscribeLogs = onSnapshot(
      logsQuery,
      (snapshot) => {
        if (snapshot.empty) {
          setHabitLogs([]);
          return;
        }

        setHabitLogs(snapshot.docs.map((logDoc) => ({
          ...logDoc.data(),
          id: logDoc.id,
        } as HabitLog)));
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'habit_logs')
    );

    return () => {
      unsubscribeHabits();
      unsubscribeLogs();
    };
  }, [user]);

  return { habits, habitLogs };
}
