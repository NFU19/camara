import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import { RootStackParamList, Task, Evidence } from './src/types';
import { TaskListScreen } from './src/screens/TaskListScreen';
import { CameraScreen } from './src/screens/CameraScreen';
import { PreviewScreen } from './src/screens/PreviewScreen';
import { INITIAL_TASKS } from './src/data/tasks';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);

  const handleConfirmEvidence = (
    taskId: string,
    uri: string,
    type: 'photo' | 'video'
  ) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => {
        if (task.id === taskId) {
          const evidence: Evidence = {
            type,
            uri,
            timestamp: Date.now(),
          };
          return {
            ...task,
            completed: true,
            evidence,
          };
        }
        return task;
      })
    );
  };

  return (
    <>
      <StatusBar style="dark" />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen name="TaskList">
            {(props) => <TaskListScreen {...props} tasks={tasks} />}
          </Stack.Screen>
          <Stack.Screen name="Camera" component={CameraScreen} />
          <Stack.Screen name="Preview">
            {(props) => (
              <PreviewScreen {...props} onConfirm={handleConfirmEvidence} />
            )}
          </Stack.Screen>
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}
