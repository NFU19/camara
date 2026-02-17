import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { Video, ResizeMode } from 'expo-av';
import { RootStackParamList } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'Preview'>;

interface PreviewScreenProps extends Props {
  onConfirm: (taskId: string, uri: string, type: 'photo' | 'video') => void;
}

export const PreviewScreen: React.FC<PreviewScreenProps> = ({
  navigation,
  route,
  onConfirm,
}) => {
  const { taskId, uri, type } = route.params;

  const handleConfirm = () => {
    onConfirm(taskId, uri, type);
    // Navegar de vuelta a la lista de tareas
    navigation.popToTop();
  };

  const handleRetake = () => {
    // Volver a la cámara
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton} onPress={handleRetake}>
          <Ionicons name="arrow-back" size={28} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {type === 'photo' ? 'Vista Previa de Foto' : 'Vista Previa de Video'}
        </Text>
        <View style={styles.iconButton} />
      </View>

      {/* Preview */}
      <View style={styles.previewContainer}>
        {type === 'photo' ? (
          <Image source={{ uri }} style={styles.preview} resizeMode="contain" />
        ) : (
          <Video
            source={{ uri }}
            style={styles.preview}
            useNativeControls
            resizeMode={ResizeMode.CONTAIN}
            shouldPlay
            isLooping
          />
        )}
      </View>

      {/* Actions */}
      <View style={styles.actionsContainer}>
        <View style={styles.instructionContainer}>
          <Ionicons name="information-circle" size={24} color="#2196F3" />
          <Text style={styles.instructionText}>
            ¿Esta {type === 'photo' ? 'foto' : 'video'} muestra el objeto correctamente?
          </Text>
        </View>

        <TouchableOpacity
          style={styles.confirmButton}
          onPress={handleConfirm}
        >
          <Ionicons name="checkmark-circle" size={28} color="#fff" />
          <Text style={styles.confirmButtonText}>Confirmar Hallazgo</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.retakeButton}
          onPress={handleRetake}
        >
          <Ionicons name="camera" size={24} color="#666" />
          <Text style={styles.retakeButtonText}>
            Tomar {type === 'photo' ? 'Otra Foto' : 'Otro Video'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  iconButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  previewContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  preview: {
    width: '100%',
    height: '100%',
  },
  actionsContainer: {
    padding: 20,
    backgroundColor: '#fff',
  },
  instructionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E3F2FD',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  instructionText: {
    flex: 1,
    fontSize: 14,
    color: '#1976D2',
    marginLeft: 12,
    lineHeight: 20,
  },
  confirmButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#4CAF50',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 8,
  },
  retakeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f5f5f5',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  retakeButtonText: {
    color: '#666',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});
