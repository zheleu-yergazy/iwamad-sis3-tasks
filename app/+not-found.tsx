import { Stack, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function NotFoundScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: 'Page not found' }} />
      <Text style={styles.code}>404</Text>
      <Text style={styles.title}>This page doesn’t exist</Text>
      <Text style={styles.text}>The link may be wrong or the page was moved.</Text>
      <Pressable
        onPress={() => router.replace('/')}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
      >
        <Text style={styles.buttonText}>Go to my tasks</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
  },
  code: { fontSize: 56, fontWeight: 'bold', color: '#4F46E5' },
  title: { marginTop: 8, fontSize: 20, fontWeight: 'bold', color: '#111827' },
  text: { marginTop: 6, color: '#6B7280', textAlign: 'center' },
  button: {
    minHeight: 48,
    marginTop: 20,
    paddingHorizontal: 20,
    borderRadius: 12,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonPressed: { backgroundColor: '#3730A3' },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: 'bold' },
});