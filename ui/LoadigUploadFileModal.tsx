import { ActivityIndicator, Modal, StyleSheet, Text, View } from 'react-native';

interface Props {
  visible: boolean;
  title?: string;
  subtitle?: string;
}

export default function LoadingModal({
  visible,
  title = 'Procesando archivo...',
  subtitle = 'Esperá un momento',
}: Props) {
  if (!visible) return null;

  return (
    <Modal visible transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <ActivityIndicator size="large" color="#0066CC" />
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.text}>{subtitle}</Text>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  container: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 28,
    alignItems: 'center',
  },
  title: { color: '#1E293B', fontSize: 17, fontWeight: '700', marginTop: 16 },
  text: { color: '#64748B', fontSize: 13, marginTop: 5 },
});