import { useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Animated, { FadeInDown, FadeOutLeft, LinearTransition } from 'react-native-reanimated';
import { useTasks } from '../src/context/TasksContext';
import type { Task } from '../src/data/tasks';

export default function TaskListScreen() {
  const { tasks, deleteTask } = useTasks();
  const router = useRouter();

  function renderTask({ item }: { item: Task }) {
    return (
      <Animated.View entering={FadeInDown} exiting={FadeOutLeft} layout={LinearTransition}>
        <ReanimatedSwipeable
          friction={2}
          rightThreshold={60}
          renderRightActions={() => (
            <View style={styles.deleteAction}>
              <Text style={styles.deleteText}>Delete</Text>
            </View>
          )}
          onSwipeableOpen={() => deleteTask(item.id)}
        >
          <Pressable
            onPress={() => router.push(`/tasks/${item.id}`)}
            style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
          >
            <Text style={[styles.rowTitle, item.done && styles.rowTitleDone]}>
              {item.done ? '✓ ' : ''}
              {item.title}
            </Text>
          </Pressable>
        </ReanimatedSwipeable>
      </Animated.View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.hint}>Tap a task to open it · Swipe left to delete</Text>

      <FlatList
        data={tasks}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderTask}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No tasks yet</Text>
            <Text style={styles.emptyText}>Tap “+ New Task” to add your first one.</Text>
          </View>
        }
      />

      <Pressable
        onPress={() => router.push('/new')}
        style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
      >
        <Text style={styles.addButtonText}>+ New Task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  hint: { textAlign: 'center', color: '#6B7280', paddingVertical: 10, fontSize: 13 },
  listContent: { flexGrow: 1, paddingHorizontal: 16, paddingBottom: 16 },
  row: {
    minHeight: 56,
    justifyContent: 'center',
    paddingHorizontal: 16,
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
  },
  rowPressed: { backgroundColor: '#E0E7FF' },
  rowTitle: { fontSize: 16, color: '#111827' },
  rowTitleDone: { color: '#9CA3AF', textDecorationLine: 'line-through' },
  deleteAction: {
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    marginBottom: 10,
    backgroundColor: '#DC2626',
    borderRadius: 12,
    flex: 1,
  },
  deleteText: { color: '#FFFFFF', fontWeight: 'bold' },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyTitle: { fontSize: 18, fontWeight: 'bold', color: '#374151' },
  emptyText: { marginTop: 6, color: '#6B7280' },
  addButton: {
    minHeight: 52,
    margin: 16,
    marginBottom: 28,
    borderRadius: 12,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonPressed: { backgroundColor: '#3730A3' },
  addButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});