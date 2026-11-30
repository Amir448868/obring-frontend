import { Pressable, Text, View } from "react-native";

interface DeleteDraftProps {
    onClose: () => void
}

export default function DeleteDraft({ onClose }: DeleteDraftProps) {
    return (
        <View className="flex-col items-center justify-center gap-2">
            <Text className="text-sm text-slate-600 leading-relaxed">¿Está seguro de que desea eliminar este borrador? Esta acción descartará el comprobante de forma permanente.</Text>

            <View className="w-full flex-row justify-end gap-2 mt-4 ">
                <Pressable
                    onPress={onClose}
                    className="px-4 py-2 rounded-lg bg-gray-200"
                >
                    <Text className="text-gray-700">Cancelar</Text>
                </Pressable>

                <Pressable
                    onPress={() => { }}
                    className="px-4 py-2 rounded-lg bg-blue-600"
                >
                    <Text className="text-white">Aceptar</Text>
                </Pressable>
            </View>
            
        </View>
    )
}
