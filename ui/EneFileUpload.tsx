
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { get, post } from '../base/utils/utils';
import RenderImage from './RenderImage';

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
  if (type.startsWith('image/')) {
    return 'image';
  } else if (type.includes('pdf')) {
    return 'picture-as-pdf';
  } else {
    return 'insert-drive-file';
  }
};

interface EneFileUploadProps {
  label?: string;
  allowedTypes?: string[];
  maxFiles?: number;
  maxFileSize?: number; // en MB
  onFilesChange?: (files: FileData[]) => void;
  onFileUuid?: (uuids: string[]) => void;
  isRequired?: boolean;
  apiBaseUrl?: string;
  authToken?: string;
  value?: any;
  disabled?: boolean; // Nueva propiedad disabled
  taskUuid?: string;
  description?: string;
  // loading?: boolean;
  // onLoadingChange?: (loading: boolean) => void;
}

const EneFileUpload: React.FC<EneFileUploadProps> = ({
  label = 'Subir archivos',
  allowedTypes = ['image/*', 'application/pdf'],
  maxFiles = 5,
  maxFileSize = 10,
  onFilesChange,
  isRequired = false,
  onFileUuid,
  value,
  disabled = false,
  taskUuid,
  description,
  // loading,
  // onLoadingChange
}) => {

  const [files, setFiles] = useState<FileData[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isLoadingExisting, setIsLoadingExisting] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const [previewVisible, setPreviewVisible] = useState(false);
  const [documentForView, setDocumentForView] = useState<FileData>();


  // const setLoadingState = (loading: boolean) => {
  //   setIsLoading(loading);
  //   onLoadingChange?.(loading);
  // };


  const loadExistingFiles = async () => {
    if (!value || value.length === 0) {
      setFiles([]);
      return;
    }

    setIsLoadingExisting(true);

    try {
      const existingFiles: FileData[] = [];

      for (const uuid of value) {
        try {
          // Fetch document details for each UUID

          console.log("fetching document with uuid:", uuid)

          const response = await get<any>(`/st/document/${uuid}`);

          console.log("response de fetch document en enefileupload",response)

          if (response.ok && response.data) {
            const document = response.data;

            console.log("esta es la data que tengo al recibir el input", document)

            // Create a file object from the document data
            const existingFile: FileData = {
              name: document.name || `document_${uuid}`,
              data: document.data,
              type: document.mimeType || 'application/octet-stream',
              size: document.size || 0,
              uploadStatus: 'success' as const,
              documentId: uuid,
              base64Data:document.base64Data
            };

            existingFiles.push(existingFile);
          }
        } catch (error) {
          console.error(`Error loading document with UUID ${uuid}:`, error);
          
        }
      }

      setFiles(existingFiles);
      onFilesChange && onFilesChange(existingFiles);

    } catch (error) {
      console.error('Error loading existing files:', error);
      Alert.alert('Error', 'No se pudieron cargar los archivos existentes');
    } finally {
      setIsLoadingExisting(false);
    }
  };
 
  useEffect(() => {
    if (!value?.[0]) {
      setFiles([]);
      return;
    }
  
    loadExistingFiles();
  }, [value?.[0]]);


  const validateFile = (file: FileData): boolean => {
    // Validar tamaño máximo
    if (file.size > maxFileSize * 1024 * 1024) {
      Alert.alert('Error', `El archivo no puede ser mayor a ${maxFileSize}MB`);
      return false;
    }
    return true;
  };

  // Función para convertir un archivo a base64
  const fileToBase64 = async (uri: string): Promise<string> => {
    if (Platform.OS === 'web') {
      // En web, usamos el método estándar FileReader
      return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.responseType = 'blob';
        xhr.onload = () => {
          const reader = new FileReader();
          reader.onloadend = () => {
            // El resultado es una cadena base64 con prefijo data URL
            const result = reader.result as string;
            // Extraemos solo la parte base64
            const base64 = result.split(',')[1];
            resolve(base64);
          };
          reader.onerror = reject;
          reader.readAsDataURL(xhr.response);
        };
        xhr.onerror = reject;
        xhr.open('GET', uri);
        xhr.send();
      });
    } else {
      // En React Native, usamos FileSystem
      try {
        const base64 = await FileSystem.readAsStringAsync(uri, {
          encoding: FileSystem.EncodingType.Base64,
        });
        return base64;
      } catch (error) {
        console.error('Error reading file:', error);
        throw error;
      }
    }
  };

  // Función para enviar archivo al endpoint
  const uploadFileToEndpoint = async (file: FileData): Promise<any> => {

    try {
      const base64Data = await fileToBase64(file.data);

      const documentDto = {
        name: file.name,
        mimeType: file.type,
        data: base64Data,
        isLinked: false
      };


      const response = await post("/st/document/create", documentDto)

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const responseData = response.data;

      return responseData;

    } catch (error) {
      console.error('Error uploading file:', error);
      throw error;
    }
  };

  // Función para agregar archivos y enviarlos automáticamente
  const addFiles = async (newFiles: FileData[]) => {
    if (disabled) return;
  
    setIsUploading(true);
  
    try {
      const updatedFiles = [...files];
      const newDocumentIds: string[] = [];
  
      for (const file of newFiles) {
        const fileWithStatus = {
          ...file,
          uploadStatus: 'pending' as const,
        };
  
        updatedFiles.push(fileWithStatus);
  
        setFiles([...updatedFiles]);
        onFilesChange?.([...updatedFiles]);
  
        try {
          const uploadingFiles = updatedFiles.map(f =>
            f.data === file.data
              ? { ...f, uploadStatus: 'uploading' as const }
              : f
          );
  
          setFiles([...uploadingFiles]);
          onFilesChange?.([...uploadingFiles]);
  
          const documentId = await uploadFileToEndpoint(file);
  
          newDocumentIds.push(documentId);
  
          const successFiles = uploadingFiles.map(f =>
            f.data === file.data
              ? {
                  ...f,
                  uploadStatus: 'success' as const,
                  documentId,
                }
              : f
          );
  
          setFiles([...successFiles]);
          onFilesChange?.([...successFiles]);
        } catch (error) {
          const errorFiles = updatedFiles.map(f =>
            f.data === file.data
              ? { ...f, uploadStatus: 'error' as const }
              : f
          );
  
          setFiles([...errorFiles]);
          onFilesChange?.([...errorFiles]);
  
          Alert.alert(
            'Error',
            `No se pudo subir el archivo ${file.name}`
          );
        }
      }
  
      if (newDocumentIds.length > 0) {
        onFileUuid?.(newDocumentIds);
      }
    } finally {
      setIsUploading(false);
    }
  };
  // Función para web que maneja la selección de archivos
  const handleWebFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    // Si está deshabilitado, no hacer nada
    if (disabled) return;
    
    if (!event.target.files || event.target.files.length === 0) return;

    if (files.length + event.target.files.length > maxFiles) {
      Alert.alert('Límite alcanzado', `Solo puedes subir hasta ${maxFiles} archivos`);
      return;
    }


    try {
      const newFiles: FileData[] = [];
      const fileList = Array.from(event.target.files);

      fileList.forEach((file) => {
        const newFile: FileData = {
          name: file.name,
          data: URL.createObjectURL(file),
          type: file.type,
          size: file.size
        };

        if (validateFile(newFile)) {
          newFiles.push(newFile);
        }
      });

      if (newFiles.length > 0) {
        addFiles(newFiles);
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo procesar el archivo');
    } finally {
      // Limpiar el input para permitir seleccionar el mismo archivo otra vez
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const pickDocument = async () => {
    // Si está deshabilitado, no hacer nada
    if (disabled) return;
    
    if (files.length >= maxFiles) {
      Alert.alert('Límite alcanzado', `Solo puedes subir hasta ${maxFiles} archivos`);
      return;
    }

    // En web, activamos el input file oculto
    if (Platform.OS === 'web' && fileInputRef.current) {
      fileInputRef.current.click();
      return;
    }

    // Para React Native
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: allowedTypes,
        copyToCacheDirectory: true
      });

      if (result.canceled === false && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        const newFile: FileData = {
          name: asset.name || 'documento',
          data: asset.uri,
          type: asset.mimeType || 'application/octet-stream',
          size: asset.size || 0
        };

        if (validateFile(newFile)) {
          addFiles([newFile]);
        }
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo seleccionar el archivo');
    } finally {
    }
  };

  const pickImage = async () => {
    // Si está deshabilitado, no hacer nada
    if (disabled) return;
    
    if (files.length >= maxFiles) {
      Alert.alert('Límite alcanzado', `Solo puedes subir hasta ${maxFiles} archivos`);
      return;
    }

    // En web, activamos el input file oculto pero con accept para imágenes
    if (Platform.OS === 'web' && fileInputRef.current) {
      fileInputRef.current.setAttribute('accept', 'image/*');
      fileInputRef.current.click();
      return;
    }

    // Para React Native
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: false,
        quality: 0.8,
        base64: false
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const asset = result.assets[0];
        const newFile: FileData = {
          name: `image_${Date.now()}.jpg`,
          data: asset.uri,
          type: 'image/jpeg',
          size: asset.fileSize || 0
        };

        if (validateFile(newFile)) {
          addFiles([newFile]);
        }
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo seleccionar la imagen');
    } finally {
    }
  };

  const removeFile = async (index: number) => {
    // Si está deshabilitado, no hacer nada
    if (disabled) return;
    
    const fileToRemove = files[index];

    // En web, revocar la URL del objeto para liberar memoria
    if (Platform.OS === 'web') {
      URL.revokeObjectURL(fileToRemove.data);
    }

    const updatedFiles = files.filter((_, i) => i !== index);
    setFiles(updatedFiles);
    onFilesChange && onFilesChange(updatedFiles);
  };

  const showPickerOptions = () => {
    // Si está deshabilitado, no hacer nada
    if (disabled) return;
    
    if (Platform.OS === 'web' && fileInputRef.current) {
      fileInputRef.current.click();
      return;
    }

    Alert.alert(
      'Seleccionar archivo',
      'Elige el tipo de archivo que deseas subir',
      [
        {
          text: 'Documento',
          onPress: pickDocument
        },
        {
          text: 'Imagen',
          onPress: pickImage
        },
        {
          text: 'Cancelar',
          style: 'cancel'
        }
      ]
    );
  };



  const getStatusIcon = (status: FileData['uploadStatus']) => {
    switch (status) {
      case 'uploading':
        return <ActivityIndicator size="small" color="#0066CC" style={styles.statusIcon} />;
      case 'success':
        return <MaterialIcons name="check-circle" size={16} color="#4CAF50" style={styles.statusIcon} />;
      case 'error':
        return <MaterialIcons name="error" size={16} color="#F44336" style={styles.statusIcon} />;
      default:
        return null;
    }
  };

  // Input file oculto para web
  const renderWebFileInput = () => {
    if (Platform.OS !== 'web') return null;

    return (
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: 'none' }}
        multiple={maxFiles > 1}
        accept={allowedTypes.join(',')}
        onChange={handleWebFileSelect}
        disabled={disabled} // Deshabilitar input cuando el componente esté deshabilitado
      />
    );
  };


  const openFile = async (file: FileData) => {
    setDocumentForView(file);
    setPreviewVisible(true)
    
    console.log("documentForView", documentForView)
    console.log("Preview visible", previewVisible)
  };


  const showLoading = isUploading || isLoadingExisting;

  return (
    <View style={[styles.container, disabled && styles.disabledContainer]}>
      {label && (
        <Text style={[styles.label, disabled && styles.disabledLabel]}>
          {label}
          {isRequired && <Text style={styles.isRequired}> *</Text>}
        </Text>
      )}

      {description && (
        <Text style={[styles.descriptionText,           disabled && styles.disabledText        ]}>
          {description}
        </Text>
      )}

      <TouchableOpacity
        style={[styles.uploadButton, disabled && styles.disabledButton]}
        onPress={showPickerOptions}
        disabled={isUploading || isLoadingExisting || disabled}
      >
        {isLoading ? (
          <ActivityIndicator color="#0066CC" />
        ) : (
          <>
            <MaterialIcons 
              name="cloud-upload" 
              size={24} 
              color={disabled ? "#999" : "#0066CC"} 
            />
            <Text style={[styles.uploadButtonText, disabled && styles.disabledText]}>
              Seleccionar archivos ({value?.length || "0"}/{maxFiles})
            </Text>
          </>
        )}
      </TouchableOpacity>

      <Text style={[styles.hintText, disabled && styles.disabledText]}>
        Formatos permitidos: imágenes, PDF. Máx: {maxFileSize}MB por archivo
      </Text>

      {files.length > 0 && (
        <View style={styles.fileList}>
          {files.map((file, index) => (
            <View 
              key={index} 
              style={[styles.fileItem, disabled && styles.disabledFileItem]}
            >
              <View style={styles.fileInfo}>
                <MaterialIcons
                  name={getFileIcon(file.type)}
                  size={20}
                  color={disabled ? "#999" : "#666"}
                  style={styles.fileIcon}
                />

                <TouchableOpacity 
                  onPress={() => openFile(file)} 
                  style={styles.fileDetails}
                >
                  <Text 
                    style={[styles.fileName, disabled && styles.disabledText]} 
                    numberOfLines={1}
                  >
                    {file.name}
                  </Text>
                </TouchableOpacity>

                {getStatusIcon(file.uploadStatus)}
              </View>

              <TouchableOpacity
                onPress={() => removeFile(index)}
                style={styles.removeButton}
                disabled={disabled}
              >
                <MaterialIcons 
                  name="close" 
                  size={20} 
                  color={disabled ? "#CCC" : "#999"} 
                />
              </TouchableOpacity>
            </View>
          ))}
        </View>
      )}


      {
        documentForView && (
          <RenderImage 
            document={documentForView} 
            visible={previewVisible} 
            onClose={()=> setPreviewVisible(false)}
          />
        )
      }

      {renderWebFileInput()}


      {showLoading && (
        <Modal
          visible={showLoading}
          transparent
          animationType="fade"
          statusBarTranslucent
        >
          <View className="flex-1 bg-black/50 justify-center items-center">
            <ActivityIndicator size="large" color="white" />
            <Text className="text-lg font-bold mt-4 text-white">
              {isLoadingExisting
                ? "Cargando archivos..."
                : "Subiendo archivo..."}
            </Text>
            <Text className="text-sm text-white mt-2 text-center">
              Esto puede tardar unos segundos.
            </Text>
          </View>
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 16,
  },
  disabledContainer: {
    opacity: 0.7,
  },
  label: {
    color: '#333',
    fontSize: 14,
    fontWeight: '600',
  },
  descriptionText: {
    color: '#666',
    fontSize: 12,
    marginBottom: 8,
    fontStyle: 'italic',
  },
  disabledLabel: {
    color: '#999',
  },
  isRequired: {
    color: '#D32F2F',
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#0066CC',
    borderStyle: 'dashed',
    borderRadius: 8,
    padding: 16,
    backgroundColor: 'rgba(0, 102, 204, 0.05)',
    gap: 8,
  },
  disabledButton: {
    borderColor: '#CCC',
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  uploadButtonText: {
    color: '#0066CC',
    fontSize: 16,
    fontWeight: '500',
  },
  disabledText: {
    color: '#999',
  },
  hintText: {
    color: '#666',
    fontSize: 12,
    marginTop: 4,
    marginBottom: 8,
  },
  fileList: {
    marginTop: 12,
    gap: 8,
  },
  fileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8F9FA',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E9ECEF',
  },
  disabledFileItem: {
    backgroundColor: '#F0F0F0',
    borderColor: '#E0E0E0',
  },
  fileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  fileIcon: {
    marginRight: 12,
  },
  fileDetails: {
    flex: 1,
  },
  fileName: {
    color: '#333',
    fontSize: 14,
    marginBottom: 2,
  },
  fileSize: {
    color: '#666',
    fontSize: 12,
  },
  statusIcon: {
    marginLeft: 8,
  },
  removeButton: {
    padding: 4,
    marginLeft: 8,
  },
});

export default EneFileUpload;