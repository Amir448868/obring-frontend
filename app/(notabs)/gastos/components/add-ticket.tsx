import * as ImagePicker from 'expo-image-picker';
import { Camera } from 'iconsax-react-native';
import { Alert, Pressable, Text, TouchableOpacity, View } from 'react-native';
import ConfirmUploadModal from '../../../../ui/ConfirmUploadFileModal';
import EneFileUpload from '../../../../ui/EneFIleUploadClip';
import LoadingModal from '../../../../ui/LoadigUploadFileModal';
import { useReceiptUpload } from '../hooks/useReceiptUpload';


interface AddTicketProps {
  onClose: () => void;
}

export default function AddTicket({ onClose }: AddTicketProps) {
  const { pendingFile, isUploading, selectFile, confirm, cancel } = useReceiptUpload({ onClose });

  const handleOpenCamera = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Permiso requerido',
        'Necesitás permitir el acceso a la cámara para tomar una fotografía.'
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.8,
    });

    if (result.canceled) return;

    const asset = result.assets[0];

    // Misma ruta que el selector de archivos: confirmación -> OCR -> navegación
    selectFile({
      name: asset.fileName ?? `foto_${Date.now()}.jpg`,
      data: asset.uri,
      type: asset.mimeType ?? 'image/jpeg',
      size: asset.fileSize ?? 0,
    });
  };

  return (
    <>
      <Pressable onPress={onClose} className="flex-1 items-center justify-end bg-black/50">
      <Pressable
        onPress={(e) => e.stopPropagation()}
        className={`bg-white w-full rounded-t-3xl p-6 space-y-3 ${isUploading && "hidden"}`}
      >
        <Text className="font-bold text-slate-800 text-sm text-center mb-4">
          Seleccionar Origen del Comprobante
        </Text>

        <TouchableOpacity
          onPress={handleOpenCamera}
          disabled={isUploading}
          className="w-full flex-row items-center gap-2 p-3 bg-blue-50 rounded-xl"
        >
          <View className="p-2 bg-blue-600 rounded-lg items-center justify-center">
            <Camera size={20} color="#bfdbfe" variant="Bold" />
          </View>
          <Text className="text-blue-900 font-medium">Tomar Fotografía</Text>
        </TouchableOpacity>

        <EneFileUpload onFileSelected={selectFile} isBusy={isUploading} />

        <TouchableOpacity onPress={onClose} className="w-full py-6 items-center">
          <Text className="text-slate-500 text-sm font-medium">Cancelar</Text>
        </TouchableOpacity>
      </Pressable>

      <ConfirmUploadModal file={pendingFile} onConfirm={confirm} onCancel={cancel} />
    </Pressable>

    <LoadingModal visible={isUploading} />
    </>
  
  );
}