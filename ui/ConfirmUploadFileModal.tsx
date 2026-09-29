import { Check, CloseCircle, Paperclip } from 'iconsax-react-native';
import { Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import type { FileData } from './EneFIleUploadClip';

interface Props {
  file: FileData | null;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmUploadModal({ file, onConfirm, onCancel }: Props) {
  if (!file) return null;

  const isImage = file.type?.startsWith('image/');

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onCancel}>
      <View style={styles.overlay}>
        <View style={styles.container}>
          <Text style={styles.title}>Confirmar archivo</Text>
          <Text style={styles.text}>¿Realmente querés subir este archivo?</Text>

          {isImage ? (
            <View style={styles.imageContainer}>
              <Image source={{ uri: file.data }} style={styles.image} resizeMode="contain" />
            </View>
          ) : (
            <View style={styles.documentPreview}>
              <Paperclip size={32} color="#0066CC" variant="Broken" />
              <Text style={styles.documentName} numberOfLines={2}>
                {file.name}
              </Text>
            </View>
          )}

          <Text style={styles.fileName} numberOfLines={1}>
            {file.name}
          </Text>

          <View style={styles.actions}>
            <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
              <CloseCircle size={20} color="#64748B" />
              <Text style={styles.cancelText}>Cancelar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.confirmButton} onPress={onConfirm}>
              <Check size={20} color="#FFFFFF" />
              <Text style={styles.confirmText}>Sí, subir</Text>
            </TouchableOpacity>
          </View>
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
    maxWidth: 450,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
  },
  title: { fontSize: 20, fontWeight: '700', color: '#1E293B', marginBottom: 6 },
  text: { fontSize: 14, color: '#64748B', marginBottom: 16 },
  imageContainer: {
    width: '100%',
    height: 240,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  image: { width: '100%', height: '100%' },
  documentPreview: {
    width: '100%',
    minHeight: 120,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    marginBottom: 10,
  },
  documentName: { color: '#334155', fontSize: 14, marginTop: 8, textAlign: 'center' },
  fileName: { color: '#334155', fontSize: 13, marginBottom: 16, textAlign: 'center' },
  actions: { flexDirection: 'row', gap: 10 },
  cancelButton: {
    flex: 1,
    minHeight: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  cancelText: { color: '#475569', fontWeight: '600' },
  confirmButton: {
    flex: 1,
    minHeight: 44,
    borderRadius: 10,
    backgroundColor: '#0066CC',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  confirmText: { color: '#FFFFFF', fontWeight: '600' },
});