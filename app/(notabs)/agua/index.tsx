import { router } from 'expo-router';
import { ArrowLeft, Drop } from 'iconsax-react-native';
import { Text, TouchableOpacity, View } from 'react-native';

export default function AguaScreen() {
    return (
        <View className="flex-1 items-center justify-center px-4 py-20">
          <View className="items-center gap-y-3">
            <View className="p-2 items-center justify-center rounded-full border border-sky-200 bg-sky-50 shadow-sm">
         
              <Drop
              size={40}
              color="#0EA5E9"
                variant='Broken'
              ></Drop>
            </View>
    
            <View className="items-center">
              <Text className="text-base font-bold text-slate-700">
                Control del Agua
              </Text>
    
              <Text className="mt-1  text-center text-md text-slate-400">
                Módulo en preparación. Sección sin datos por el momento.
              </Text>
            </View>
    
            <TouchableOpacity
              onPress={()=>router.push("/")}
              activeOpacity={0.7}
              className="flex-row items-center pt-2"
            >
                <ArrowLeft
                   size={20}
                color="#2563EB"
                variant='Linear'
                ></ArrowLeft>
          
    
              <Text className="ml-1 text-md font-medium text-blue-600">
                Volver a Inicio
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      );
}
