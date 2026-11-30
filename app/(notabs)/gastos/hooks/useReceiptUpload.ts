import { FileSystemUploadType, uploadAsync } from 'expo-file-system/legacy';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Platform } from 'react-native';
import { Receipt } from '../../../../base/interfaces';
import { postFile } from '../../../../base/utils/utils';
import { API_URL } from '../../../../config';
import { FileData } from '../../../../ui/EneFileUpload';



interface Options {
  onClose: () => void;
  maxFileSize?: number; // MB
}

export function useReceiptUpload({ onClose, maxFileSize = 10 }: Options) {
  const [pendingFile, setPendingFile] = useState<FileData | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  const revokeIfBlob = (file: FileData | null) => {
    if (Platform.OS === 'web' && file?.data?.startsWith('blob:')) {
      URL.revokeObjectURL(file.data);
    }
  };


  async function postReceipt(file: FileData): Promise<Receipt> {


    if (Platform.OS === 'web') {
      const blob = await fetch(file.data).then((r) => r.blob());
      const formData = new FormData();
      formData.append('file', new File([blob], file.name, { type: file.type }));

      const response = await postFile(formData)

      if (!response.ok) {
        throw new Error(`Error OCR ${response.status}: ${await response.text()}`);
      }


      return response.json();
    }


    // NATIVO: multipart nativo, el campo se llama "file"
    const res = await uploadAsync(API_URL + "/ocr/ticket", file.data, {
      httpMethod: 'POST',
      uploadType: FileSystemUploadType.MULTIPART,
      fieldName: 'file',
      mimeType: file.type,
    
    });

    if (res.status < 200 || res.status >= 300) {
      throw new Error(`Error OCR ${res.status}: ${res.body}`);
    }
    return JSON.parse(res.body);
  }

  /** Lo llaman tanto la cámara como el selector de archivos. */
  const selectFile = (file: FileData) => {
    if (file.size > maxFileSize * 1024 * 1024) {
      Alert.alert(
        'Archivo demasiado grande',
        `El archivo no puede ser mayor a ${maxFileSize} MB`
      );
      return;
    }
    setPendingFile({ ...file, uploadStatus: 'pending' });
  };

  const cancel = () => {
    revokeIfBlob(pendingFile);
    setPendingFile(null);
  };

  const confirm = async () => {
    if (!pendingFile) return;

    const file = pendingFile;
    setPendingFile(null);
    setIsUploading(true);

    try {

      const data = await postReceipt(file);
      console.log("OCR data:", data);

      const receipt: Receipt = { ...data, fileName: file.name, ocrResult: true};


      revokeIfBlob(file);
      onClose();
      router.push({
        pathname: '/(notabs)/ocr',
        params: { data: JSON.stringify(receipt) },
      });
    } catch (error) {
      
      onClose();
      router.push(
        {
          pathname: '/(notabs)/ocr',
          params: {
            data: JSON.stringify(
              { 
                fileName: file.name,
                ocrResult: false
               }
            )
          },
        }
      )
      
    } finally {
      setIsUploading(false);
    }
  };

  return { pendingFile, isUploading, selectFile, confirm, cancel };
}