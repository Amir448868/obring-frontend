import { router, useLocalSearchParams } from 'expo-router'
import { DocumentText, TickCircle, Warning2 } from 'iconsax-react-native'
import { useState } from 'react'
import { ActivityIndicator, Keyboard, ScrollView, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native'
import { Receipt, ReceiptItem } from '../../../base/interfaces'
import EneCalendar from '../../../ui/EneCalendar'
import { EneInput } from '../../../ui/EneInput'
import EnePicker from '../../../ui/EnePicker'
import KeyboardScrollView from '../../../ui/KeyboardScrollView'
import { ResponsiveSafeAreaView } from '../../../ui/ResponsiveSafeAreaView'
import ItemsAndConcept from './components/items-and-concepts'

export default function OcrScreen() {

  const { data } = useLocalSearchParams<{ data: string }>();

  const receipt = data ? JSON.parse(data) as Receipt : null;

  console.log("receipt en ocr ", receipt)
  const ocrResult = receipt?.ocrResult;

  const [items, setItems] = useState<ReceiptItem[]>(receipt?.items || []);
  const [merchant, setMerchant] = useState(receipt?.merchant || '');
  const [description, setDescription] = useState(receipt?.items?.[0]?.description || '');
  const [total, setTotal] = useState(receipt?.total ? String(receipt.total) : '0');
  const [date, setDate] = useState(receipt?.date || "")

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleItemsChange = (newItems: ReceiptItem[]) => {
    setItems(newItems);
    const sum = newItems.reduce((acc, item) => acc + (item.quantity * item.unitPrice), 0);
    setTotal(sum.toFixed(2));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // lógica de envío
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <ResponsiveSafeAreaView>
      <KeyboardScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        style={{ backgroundColor: "white", flex: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <ScrollView
            className=" bg-white"
            contentContainerClassName=" py-4 gap-4"
            keyboardShouldPersistTaps="handled"
          >
            {
              ocrResult ? (
                <View className="flex-row items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                  <TickCircle size={20} color="#065f46" variant="Bold" />

                  <View className="flex-1">
                    <Text className="font-semibold text-emerald-900">
                      Procesamiento OCR finalizado
                    </Text>

                    <Text className="text-emerald-700">
                      Revise o complete manualmente los campos necesarios.
                    </Text>
                  </View>
                </View>
              ) : (
                <View className="flex-row items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 p-4">
                  <Warning2 size={20} color="#92400e" variant="Bold" />

                  <View className="flex-1">
                    <Text className="font-semibold text-amber-900">
                      No se pudo procesar el comprobante
                    </Text>

                    <Text className="text-amber-700">
                      No pudimos extraer la información automáticamente. Podés completar los campos manualmente.
                    </Text>
                  </View>
                </View>
              )
            }


            {/* Tarjeta de archivo */}
            <View className="flex-row items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-100 p-2.5">
              <View className="h-12 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
                <DocumentText size={21} color="#94a3b8" variant="Bold" />
              </View>

              <View className="flex-1">
                <Text
                  numberOfLines={1}
                  className="text-sm font-semibold text-slate-800"
                >
                  {receipt?.fileName}
                </Text>
                {
                  ocrResult ? (
                    <View className="mt-0.5 flex-row items-center gap-1">
                      <TickCircle size={11} color="#059669" variant="Bold" />
                      <Text className="text-xs text-emerald-600">
                        Archivo procesado correctamente
                      </Text>
                    </View>
                  ) : (
                    <View className="mt-0.5 flex-row items-center gap-1">
                      <Warning2 size={11} color="#d97706" variant="Bold" />
                      <Text className="text-xs text-amber-600">
                        No se pudo procesar el archivo
                      </Text>
                    </View>
                  )
                }
              </View>
            </View>

            {/* Formulario */}
            <View className="gap-3">
              <EneInput label="Obra activa (Sesión)" isRequired disabled />
              
              <EnePicker
              classNameInput='border border-gray-300 rounded'
               label='Tipo comprobante'
               isRequired
               items={[
                {label:"Fiscal (Factura A/B)", value: "fac"},
                {label:"Otro (Ticket/Recibo)", value: "other"},
              ]} 
              onValueChange={()=>{}}
              value='fac'
              ></EnePicker>


              <EneCalendar
              label="Fecha"
              isRequired
              onDateChange={() => { }}
              valueProp={date}
              />

              <EneInput 
                label="Empresa / Origen" 
                isRequired 
                value={merchant}
                onChangeText={setMerchant}
              />
              <EneInput 
                label="Concepto / Descripción" 
                isRequired 
                value={description}
                onChangeText={setDescription}
              />

              <ItemsAndConcept items={items} onChangeItems={handleItemsChange} />

              <EneInput 
                label="Importe total ($)" 
                isRequired 
                keyboardType="decimal-pad"
                value={total}
                onChangeText={setTotal}
              />
            </View>

            {/* Acciones */}
            <View className="flex-row gap-2 pt-2">
              <TouchableOpacity
                disabled={isSubmitting}
                className="flex-1 items-center justify-center rounded-xl bg-gray-200 p-3 active:bg-gray-300"
                onPress={() => router.push("/(notabs)/gastos")}
              >
                <Text className="font-medium text-gray-700">Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                disabled={isSubmitting}
                onPress={handleSubmit}
                className="flex-1 items-center justify-center rounded-xl bg-blue-600 p-3 active:bg-blue-700 disabled:opacity-60"
              >
                {isSubmitting ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text className="font-medium text-white">Enviar</Text>
                )}
              </TouchableOpacity>
            </View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardScrollView>
    </ResponsiveSafeAreaView>
  );
}