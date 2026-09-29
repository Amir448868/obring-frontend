
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { forwardRef, useEffect, useImperativeHandle, useState } from 'react';
import { Alert, Image, Modal, Platform, StyleSheet, TouchableOpacity, View } from 'react-native';
import { FileData } from './EneFileUpload';

interface RenderImageProps {
  document: FileData;
  visible: boolean;
  onClose: () => void;
}

export interface RenderImageHandle {
  openPdf: () => Promise<void>;
}

const RenderImage = forwardRef<RenderImageHandle, RenderImageProps>(
  ({ document, visible, onClose }, ref) => {
    const [imageError, setImageError] = useState(false);
    const [isPdf, setIsPdf] = useState<boolean>(false);

    const isPDF =
      document.type === 'application/pdf' ||
      (document.name && document.name.toLowerCase().endsWith('.pdf')) ||
      (document.base64Data && document.base64Data.startsWith('JVBER'));

    const imageUri = document.base64Data
      ? `data:${isPDF ? 'application/pdf' : (document.type || 'image/jpeg')};base64,${document.base64Data}`
      : null;

    useEffect(() => {
      setIsPdf(!!isPDF);
    }, [document]);

    const handlePdfOpen = async () => {
      try {
        if (!document.base64Data) {
          Alert.alert('Error', 'No hay datos del PDF para abrir');
          return;
        }

        if (Platform.OS === 'web') {
          // IMPORTANTE: abrir la ventana en el mismo tick del gesto del usuario.
          // Si esto se llama desde un useEffect (async), Safari iOS / Chrome
          // Android van a bloquear el popup sin avisar.
          const newWindow = window.open('', '_blank');

          const blob = b64toBlob(document.base64Data, 'application/pdf');
          const url = URL.createObjectURL(blob);

          if (newWindow) {
            newWindow.location.href = url;
          } else {
            // Fallback: si el navegador bloqueó el popup igual, forzamos descarga
            const link = window.document.createElement('a');
            link.href = url;
            link.download = document.name || 'document.pdf';
            window.document.body.appendChild(link);
            link.click();
            window.document.body.removeChild(link);
            Alert.alert(
              'Descarga iniciada',
              'El navegador bloqueó la vista previa, así que descargamos el PDF.'
            );
          }
        } else {
          const pdfPath = `${FileSystem.cacheDirectory}${document.name || 'document.pdf'}`;
          await FileSystem.writeAsStringAsync(pdfPath, document.base64Data, {
            encoding: FileSystem.EncodingType.Base64,
          });

          if (await Sharing.isAvailableAsync()) {
            await Sharing.shareAsync(pdfPath);
          } else {
            Alert.alert('Error', 'No se pudo compartir el PDF en este dispositivo');
          }
        }

        onClose();
      } catch (error) {
        console.error('Error al abrir el PDF:', error);
        Alert.alert('Error', 'No se pudo abrir el PDF');
      }
    };

    // Permite que el componente padre llame a openPdf() directamente
    // desde el onPress del botón, para preservar el "user gesture" en mobile web.
    useImperativeHandle(ref, () => ({
      openPdf: handlePdfOpen,
    }));

    // Fallback: si nadie usó el ref, seguimos abriendo por efecto al setear visible.
    // (Menos confiable en mobile web por el motivo explicado arriba, pero se
    // mantiene para no romper el comportamiento existente si no migrás al ref.)
    useEffect(() => {
      if (visible && isPdf) {
        handlePdfOpen();
      }
    }, [visible, isPdf]);

    if (!visible) return null;
    if (!imageUri && !isPdf) return null;
    if (isPdf) return null;

    return (
      <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
        <View style={styles.modalContainer}>
          <TouchableOpacity style={styles.modalBackground} onPress={onClose} activeOpacity={1}>
            <Image
              source={{ uri: imageUri || '' }}
              style={styles.modalImage}
              resizeMode="contain"
              onError={() => setImageError(true)}
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            {/* <CloseCircle color="white" size={30} variant="Broken" /> */}
            <MaterialIcons name="close" size={30} color="white" />
          </TouchableOpacity>
        </View>
      </Modal>
    );
  }
);

function b64toBlob(b64Data: string, contentType = '', sliceSize = 512) {
  const byteCharacters = atob(b64Data);
  const byteArrays = [];

  for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
    const slice = byteCharacters.slice(offset, offset + sliceSize);

    const byteNumbers = new Array(slice.length);
    for (let i = 0; i < slice.length; i++) {
      byteNumbers[i] = slice.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    byteArrays.push(byteArray);
  }

  return new Blob(byteArrays, { type: contentType });
}

const styles = StyleSheet.create({
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBackground: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalImage: {
    width: '95%',
    height: '80%',
  },
  closeButton: {
    position: 'absolute',
    top: 40,
    right: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

RenderImage.displayName = 'RenderImage';

export default RenderImage;