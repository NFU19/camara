export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  evidence?: Evidence;
}

export interface Evidence {
  type: 'photo' | 'video';
  uri: string;
  timestamp: number;
}

export type RootStackParamList = {
  TaskList: undefined;
  Camera: { taskId: string };
  Preview: { taskId: string; uri: string; type: 'photo' | 'video' };
};
