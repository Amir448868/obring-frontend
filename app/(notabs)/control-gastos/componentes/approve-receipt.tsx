import { Pressable, Text, TextInput, View } from "react-native";

export default function ApproveReceipt() {
  return (
    <View className="gap-4">
          <View className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 space-y-1 ">
            <Text className="p-10">Info del comprobante</Text>
          </View>
          <Text className="text-sm text-slate-500 leading-relaxed">
              Al confirmar la aprobación, el comprobante pasará a estado <strong>Enviado a ERP</strong> y se registrará en el historial del centro de costos.
          </Text>

        <View className="">
            <Text className="block text-sm font-semibold text-slate-600 mb-1">Comentario de aprobación (Opcional):</Text>
        <TextInput
              value={""}
              onChangeText={() => { }}
              placeholder="Ej. Aprobado conforme a presupuesto"
              placeholderTextColor="#94a3b8"
              className="rounded-xl border border-slate-300 bg-white py-3 px-4 text-sm text-slate-800"
              multiline={true}
              
          />
        </View>

          <View className="gap-2">
              <Pressable className=" flex-1 flex-row bg-green-600 hover:bg-green-700 active:scale-95 text-white py-3 px-2 rounded-lg font-semibold  flex items-center justify-center gap-2 shadow-sm transition">
                  <Text className="text-sm text-white font-semibold">Aprobar y enviar a ERP</Text>
              </Pressable>
              <Pressable className=" flex-1 flex-row bg-slate-200  hover:bg-slate-400 active:scale-95 text-white py-3 px-2 rounded-lg font-semibold  flex items-center justify-center gap-2 shadow-sm transition">
                  <Text className="text-sm text-slate-700 font-semibold">Cancelar</Text>
              </Pressable>
          </View>
         
    </View>
  )
}
