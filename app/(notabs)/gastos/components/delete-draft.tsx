import { Text, TouchableOpacity, View } from "react-native";

interface DeleteDraftProps {
    onClose: () => void
}

export default function DeleteDraft({ onClose }: DeleteDraftProps) {
    return (
        <View className="flex-col items-center justify-center gap-2">
            <Text className="text-sm text-slate-600 leading-relaxed">¿Está seguro de que desea eliminar este borrador? Esta acción descartará el comprobante de forma permanente.</Text>
            <View className="flex-1 w-full flex-row gap-2 pt-2 ">
                <TouchableOpacity onPress={onClose} className="flex-1 justify-center items-center bg-slate-200 rounded-xl transition">
                    <Text className="py-3 text-slate-700  font-medium ">Cancelar</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-1 justify-center items-center bg-blue-600 rounded-xl  transition shadow">
                    <Text className="py-3 text-white font-medium ">Aceptar</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}
