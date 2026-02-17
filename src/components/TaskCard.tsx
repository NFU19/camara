import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onPress: () => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onPress }) => {
  return (
    <TouchableOpacity
      style={[styles.card, task.completed && styles.cardCompleted]}
      onPress={onPress}
      disabled={task.completed}
    >
      <View style={styles.cardContent}>
        <View style={styles.iconContainer}>
          {task.completed ? (
            <Ionicons name="checkmark-circle" size={40} color="#4CAF50" />
          ) : (
            <Ionicons name="camera-outline" size={40} color="#2196F3" />
          )}
        </View>

        <View style={styles.textContainer}>
          <Text style={[styles.title, task.completed && styles.titleCompleted]}>
            {task.title}
          </Text>
          <Text style={[styles.description, task.completed && styles.descriptionCompleted]}>
            {task.description}
          </Text>
          {task.evidence && (
            <Text style={styles.timestamp}>
              Completado: {new Date(task.evidence.timestamp).toLocaleString('es-ES', {
                hour: '2-digit',
                minute: '2-digit',
                day: '2-digit',
                month: '2-digit',
              })}
            </Text>
          )}
        </View>

        {task.evidence && task.evidence.type === 'photo' && (
          <Image source={{ uri: task.evidence.uri }} style={styles.thumbnail} />
        )}

        {!task.completed && (
          <Ionicons name="chevron-forward" size={24} color="#999" />
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 16,
    marginVertical: 8,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardCompleted: {
    backgroundColor: '#f5f5f5',
    opacity: 0.8,
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  titleCompleted: {
    color: '#666',
    textDecorationLine: 'line-through',
  },
  description: {
    fontSize: 14,
    color: '#666',
  },
  descriptionCompleted: {
    color: '#999',
  },
  timestamp: {
    fontSize: 12,
    color: '#4CAF50',
    marginTop: 4,
  },
  thumbnail: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginLeft: 8,
    marginRight: 8,
  },
});
