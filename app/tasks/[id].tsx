import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTasks } from '../../src/context/TasksContext';

export default function TaskScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const taskId = Number(id);
  const { tasks, deleteTask } = useTasks();
  const router = useRouter();

  const task = tasks.find((t) => t.id === taskId);

  function goToList() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  }

  function handleDelete() {
    if (!task) return;
    deleteTask(task.id);
    goToList();
  }

  if (!task) {
    return (
      <View style={styles.center}>
        <Stack.Screen options={{ title: 'Task not found' }} />
        <Text style={styles.notFoundTitle}>Task not found</Text>
        <Text style={styles.notFoundText}>
          There is no task with id “{id}”. It may have been deleted.
        </Text>
        <Pressable
          onPress={goToList}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.primaryButtonPressed]}
        >
          <Text style={styles.primaryButtonText}>Back to all tasks</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: task.title }} />

      <View style={styles.card}>
        <Text style={styles.title}>{task.title}</Text>
        <Text style={styles.meta}>Task #{task.id}</Text>
        <Text style={[styles.status, task.done ? styles.statusDone : styles.statusOpen]}>
          {task.done ? 'Done' : 'Open'}
        </Text>
      </View>

      <Pressable
        onPress={handleDelete}
        style={({ pressed }) => [styles.deleteButton, pressed && styles.deleteButtonPressed]}
      >
        <Text style={styles.deleteButtonText}>Delete Task</Text>
      </Pressable>

      <Pressable
        onPress={goToList}
        style={({ pressed }) => [styles.secondaryButton, pressed && styles.secondaryButtonPressed]}
      >
        <Text style={styles.secondaryButtonText}>Back to all tasks</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#F3F4F6' },
  card: { padding: 20, borderRadius: 12, backgroundColor: '#FFFFFF' },
  title: { fontSize: 22, fontWeight: 'bold', color: '#111827' },
  meta: { marginTop: 6, color: '#6B7280' },
  status: {
    alignSelf: 'flex-start',
    marginTop: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: 'hidden',
    fontWeight: 'bold',
  },
  statusDone: { backgroundColor: '#D1FAE5', color: '#065F46' },
  statusOpen: { backgroundColor: '#FEF3C7', color: '#92400E' },
  deleteButton: {
    minHeight: 50,
    marginTop: 24,
    borderRadius: 12,
    backgroundColor: '#DC2626',
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButtonPressed: { backgroundColor: '#991B1B' },
  deleteButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
  secondaryButton: {
    minHeight: 48,
    marginTop: 10,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonPressed: { backgroundColor: '#E5E7EB' },
  secondaryButtonText: { color: '#4F46E5', fontSize: 16 },
  center: { flex: 1, padding: 24, alignItems: 'center', justifyContent: 'center' },
  notFoundTitle: { fontSize: 20, fontWeight: 'bold', color: '#111827' },
  notFoundText: { marginTop: 8, color: '#6B7280', textAlign: 'center' },
  primaryButton: {
    minHeight: 48,
    marginTop: 20,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonPressed: { backgroundColor: '#3730A3' },
  primaryButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});