import * as DocumentPicker from 'expo-document-picker';
import * as ImagePicker from 'expo-image-picker';
import { Paperclip } from 'iconsax-react-native';
import React, { useRef } from 'react';
import { ActivityIndicator, Alert, Platform, Text, TouchableOpacity, View } from 'react-native';

export interface FileData {
  name: string;
  data: string;
  type: string;
  size: number;
  uploadStatus?: 'pending' | 'uploading' | 'success' | 'error';
  documentId?: string;
  base64Data?: string;
}

export const getFileIcon = (type: string) => {
  if (type.startsWith('image/')) return 'image';
  if (type.includes('pdf')) return 'picture-as-pdf';
  return 'insert-drive-file';
};

interface EneFileUploadProps {
  label?: string;
  allowedTypes?: string[];
  disabled?: boolean;
  isBusy?: boolean;
  description?: string;
  /** Se llama con el archivo elegido. La confirmación y la subida las maneja el padre. */
  onFileSelected: (file: FileData) => void;
}

const EneFileUpload: React.FC<EneFileUploadProps> = ({
  label = 'Subir archivos',
  allowedTypes = ['image/*', 'application/pdf'],
  disabled = false,
  isBusy = false,
  description,
  onFileSelected,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const blocked = disabled || isBusy;

  /** WEB */
  const handleWebFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileSelected({
        name: file.name,
        data: URL.createObjectURL(file),
        type: file.type,
        size: file.size,
      });
    }
    // Permite volver a elegir el mismo archivo
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  /** NATIVO: documento */
  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: allowedTypes,
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets?.length) {
        const asset = result.assets[0];
        onFileSelected({
          name: asset.name || 'documento',
          data: asset.uri,
          type: asset.mimeType || 'application/octet-stream',
          size: asset.size || 0,
        });
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'No se pudo seleccionar el archivo');
    }
  };

  /** NATIVO: galería */
  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: false,
        quality: 0.8,
      });

      if (!result.canceled && result.assets?.length) {
        const asset = result.assets[0];
        onFileSelected({
          name: asset.fileName || `image_${Date.now()}.jpg`,
          data: asset.uri,
          type: asset.mimeType || 'image/jpeg',
          size: asset.fileSize || 0,
        });
      }
    } catch (error) {
      console.error(error);
      Alert.alert('Error', 'No se pudo seleccionar la imagen');
    }
  };

  const showPickerOptions = () => {
    if (blocked) return;

    if (Platform.OS === 'web') {
      fileInputRef.current?.click();
      return;
    }

    Alert.alert('Seleccionar archivo', 'Elige el tipo de archivo que deseas subir', [
      { text: 'Documento', onPress: pickDocument },
      { text: 'Imagen', onPress: pickImage },
      { text: 'Cancelar', style: 'cancel' },
    ]);
  };

  return (
    <View style={{ width: '100%', opacity: disabled ? 0.7 : 1 }}>
      <TouchableOpacity style={{ width: '100%' }} onPress={showPickerOptions} disabled={blocked}>
        <View className="w-full flex-row items-center gap-2 p-3 bg-slate-50 rounded-xl">
          {isBusy ? (
            <>
              <ActivityIndicator size={20} color="#0066CC" />
              <Text className="font-medium">Procesando archivo...</Text>
            </>
          ) : (
            <>
              <View className="p-2 bg-gray-600 rounded-lg items-center justify-center">
                <Paperclip size={20} color="#e2e8f0" variant="Broken" />
              </View>
              <Text className="font-medium">{label}</Text>
            </>
          )}
        </View>
      </TouchableOpacity>

      {description && (
        <Text style={{ color: '#666', fontSize: 12, marginTop: 6, fontStyle: 'italic' }}>
          {description}
        </Text>
      )}

      {Platform.OS === 'web' && (
        <input
          type="file"
          ref={fileInputRef}
          style={{ display: 'none' }}
          multiple={false}
          accept={allowedTypes.join(',')}
          onChange={handleWebFileSelect}
          disabled={blocked}
        />
      )}
    </View>
  );
};

export default EneFileUpload;