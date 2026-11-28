export type Task = {
  id: number;
  title: string;
  done: boolean;
};

export const initialTasks: Task[] = [
  { id: 1, title: 'Finish SIS 3 task app', done: false },
  { id: 2, title: 'Prepare for the database quiz', done: false },
  { id: 3, title: 'Buy groceries for the week', done: true },
];