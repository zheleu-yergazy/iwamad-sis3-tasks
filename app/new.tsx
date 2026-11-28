import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useTasks } from '../src/context/TasksContext';

export default function NewTaskScreen() {
  const { addTask } = useTasks();
  const router = useRouter();
  const [title, setTitle] = useState<string>('');
  const [error, setError] = useState<string>('');

  function handleChange(text: string) {
    setTitle(text);
    if (error) setError('');
  }

  function handleSave() {
    const trimmed = title.trim();
    if (trimmed.length === 0) {
      setError('Please enter a title — an empty task cannot be saved.');
      return;
    }
    addTask(trimmed);
    router.back();
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.form}>
        <Text style={styles.label}>Title</Text>
        <TextInput
          value={title}
          onChangeText={handleChange}
          placeholder="What do you need to do?"
          style={[styles.input, error ? styles.inputError : null]}
          autoFocus
          returnKeyType="done"
          onSubmitEditing={handleSave}
          maxLength={80}
        />
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <Pressable
          onPress={handleSave}
          style={({ pressed }) => [styles.saveButton, pressed && styles.saveButtonPressed]}
        >
          <Text style={styles.saveButtonText}>Save Task</Text>
        </Pressable>

        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [styles.cancelButton, pressed && styles.cancelButtonPressed]}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  form: { padding: 16 },
  label: { fontSize: 14, fontWeight: 'bold', color: '#374151', marginBottom: 6 },
  input: {
    minHeight: 48,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
  },
  inputError: { borderColor: '#DC2626' },
  errorText: { color: '#DC2626', marginTop: 6 },
  saveButton: {
    minHeight: 50,
    marginTop: 20,
    borderRadius: 12,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonPressed: { backgroundColor: '#3730A3' },
  saveButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  cancelButton: {
    minHeight: 48,
    marginTop: 10,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonPressed: { backgroundColor: '#E5E7EB' },
  cancelButtonText: { color: '#4F46E5', fontSize: 16 },
});