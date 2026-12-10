import { useEffect, useState } from 'react';
import { collection, limit, onSnapshot, orderBy, query, where } from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import type { Task } from '../types/app';

/**
 * Keeps the signed-in user's task list synchronized with Firestore.
 * The query and ordering intentionally match the original App subscription.
 */
export function useTaskData(user: User | null): Task[] {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    if (!user) {
      setTasks([]);
      return;
    }

    const tasksQuery = query(
      collection(db, 'tasks'),
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc'),
      limit(200)
    );

    return onSnapshot(
      tasksQuery,
      (snapshot) => {
        if (snapshot.empty) {
          setTasks([]);
          return;
        }

        setTasks(snapshot.docs.map((taskDoc) => ({
          ...taskDoc.data(),
          id: taskDoc.id,
        } as Task)));
      },
      (error) => handleFirestoreError(error, OperationType.LIST, 'tasks')
    );
  }, [user]);

  return tasks;
}
