import { router, useLocalSearchParams } from "expo-router";
import {
  DocumentText,
  TickCircle,
  Warning2,
} from "iconsax-react-native";
import { useState } from "react";
import {
  Text,
  TouchableOpacity,
  View
} from "react-native";

import { Receipt, ReceiptItem } from "../../../base/interfaces";
import { post } from "../../../base/utils/utils";
import EneCalendar from "../../../ui/EneCalendar";
import { EneInput } from "../../../ui/EneInput";
import EnePicker from "../../../ui/EnePicker";
import KeyboardScrollView from "../../../ui/KeyboardScrollView";
import LoadingModal from "../../../ui/LoadigUploadFileModal";
import { ResponsiveSafeAreaView } from "../../../ui/ResponsiveSafeAreaView";
import { useUser } from "../../context/UserContext";
import ItemsAndConcept from "./components/items-and-concepts";

export default function OcrScreen() {
  const { data } = useLocalSearchParams<{ data: string }>();
  const receipt = data ? (JSON.parse(data) as Receipt) : null;
  const ocrResult = receipt?.ocrResult;

  const [items, setItems] = useState<ReceiptItem[]>(
    receipt?.items || [
      {
        description: "",
        quantity: 1,
        unitPrice: 0,
        total: 0,
      }
    ]
  );

  const [merchant, setMerchant] = useState(
    receipt?.merchant || ""
  );

  const [description, setDescription] = useState("");

  const [total, setTotal] = useState(
    receipt?.total ? String(receipt.total) : "0"
  );

  const [date, setDate] = useState(
    receipt?.date || ""
  );

  const [receiptType, setReceiptType] = useState(receipt?.type || "otro");

  const [isSubmitting, setIsSubmitting] = useState(false);


  const {currentObra, obras} = useUser();

  const handleItemsChange = (newItems: ReceiptItem[]) => {
    setItems(newItems);

    const sum = newItems.reduce(
      (acc, item) =>
        acc +
        Number(item.quantity) * Number(item.unitPrice),
      0
    );

    setTotal(sum.toFixed(2));
  };

  const handleDateChange = (newDate: string) => {

    const [day, month, year] = newDate.split("/");

    const formattedDate = `${year}-${month}-${day}`;
    setDate(formattedDate);
  };

  const handleSubmit = async () => {
    if (isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    if (!currentObra) {
      console.error("No hay obra activa seleccionada.");
      setIsSubmitting(false);
      return;
    }

    if (!merchant || !description || !total) {
      console.error("Todos los campos son obligatorios.");
      setIsSubmitting(false);
      return;
    }


   

    try {

      const body = {
          centroCostoId: currentObra.id,
          ticketNumber: receipt?.ticketNumber || "",
          date: date === "" ? null : date, 
          time: receipt?.time || "",
          merchant: merchant,
          total: Number(total),
          currency: "ARS",
          description: description,
          items: items
        .filter((item) => item.description.trim() !== ""  || item.unitPrice !== 0 || item.total !== 0)
        .map((item) => ({
          description: item.description,
          quantity: Number(item.quantity),
          unitPrice: Number(item.unitPrice),
          total: Number(item.quantity) * Number(item.unitPrice),
        })),
          type: receiptType,
      };
      console.log("body" , body)


      const response = await post(
        "/comprobantes",
        body
      );

      console.log("Response status:", response);

      if(response.ok) {
        router.push("/(notabs)/ocr/success-result");
      }else {
        console.error("Error enviando comprobante:", response.status, response.statusText);
      }



    } catch (error) {
      console.error(
        "Error enviando comprobante:",
        error
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
    <ResponsiveSafeAreaView>
      <KeyboardScrollView
        contentContainerStyle={{
          flexGrow: 1,
          paddingVertical: 16,
          gap: 16,
        }}
        style={{
          backgroundColor: "white",
          flex: 1,
        }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Estado OCR */}
        {ocrResult ? (
          <View className="flex-row items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
            <TickCircle
              size={20}
              color="#065f46"
              variant="Bold"
            />

            <View className="flex-1">
              <Text className="font-semibold text-emerald-900">
                Procesamiento OCR finalizado
              </Text>

              <Text className="text-emerald-700">
                Revise o complete manualmente los campos
                necesarios.
              </Text>
            </View>
          </View>
        ) : (
          <View className="flex-row items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 p-4">
            <Warning2
              size={20}
              color="#92400e"
              variant="Bold"
            />

            <View className="flex-1">
              <Text className="font-semibold text-amber-900">
                No se pudo procesar el comprobante
              </Text>

              <Text className="text-amber-700">
                No pudimos extraer la información
                automáticamente. Podés completar los
                campos manualmente.
              </Text>
            </View>
          </View>
        )}

        {/* Archivo */}
        <View className="flex-row items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-100 p-2.5">
          <View className="h-12 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm">
            <DocumentText
              size={21}
              color="#94a3b8"
              variant="Bold"
            />
          </View>

          <View className="flex-1">
            <Text
              numberOfLines={1}
              className="text-sm font-semibold text-slate-800"
            >
              {receipt?.fileName || "Comprobante"}
            </Text>

            {ocrResult ? (
              <View className="mt-0.5 flex-row items-center gap-1">
                <TickCircle
                  size={11}
                  color="#059669"
                  variant="Bold"
                />

                <Text className="text-xs text-emerald-600">
                  Archivo procesado correctamente
                </Text>
              </View>
            ) : (
              <View className="mt-0.5 flex-row items-center gap-1">
                <Warning2
                  size={11}
                  color="#d97706"
                  variant="Bold"
                />

                <Text className="text-xs text-amber-600">
                  No se pudo procesar el archivo
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* Formulario */}
        <View className="gap-3">
          <EnePicker
            label="Obra activa (Sesión)"
            isRequired
            disabled
            items={obras.map((obra) => ({
              label: obra.descripcion,
              value: String(obra.id),
            }))
            }
            value={String(currentObra.id)}
            onValueChange={() => {}}
            
          />

          <EnePicker
            classNameInput="rounded border border-gray-300"
            label="Tipo comprobante"
            isRequired
            items={[
              {
                label: "Fiscal (Factura A)",
                value: "factura_a",
              },
              {
                label: "Fiscal (Factura B)",
                value: "factura_b",
              },
              {
                label: "Fiscal (Factura C)",
                value: "factura_c",
              },
              {
                label: "Otro (Ticket/Recibo)",
                value: "otro",
              },
            ]}
            value={receiptType}
            onValueChange={setReceiptType}
            disabled={isSubmitting}
          />

          <EneCalendar
            label="Fecha"
            isRequired
            onDateChange={handleDateChange}
            valueProp={date}
            disabled={isSubmitting}
          />

          <EneInput
            label="Empresa / Origen"
            isRequired
            value={merchant}
            onChangeText={setMerchant}
            disabled={isSubmitting}
          />

          <EneInput
            label="Descripción"
            isRequired
            value={description}
            onChangeText={setDescription}
            disabled={isSubmitting}
          />

          <ItemsAndConcept
            items={items}
            onChangeItems={handleItemsChange}
            isSubmitting={isSubmitting}
          />

          <EneInput
            label="Importe total ($)"
            isRequired
            keyboardType="decimal-pad"
            value={total}
            onChangeText={setTotal}
            disabled={isSubmitting}
          />
        </View>

        {/* Acciones */}
        <View className="flex-row gap-2 pt-2">
          <TouchableOpacity
            disabled={isSubmitting}
            className="flex-1 items-center justify-center rounded-xl bg-gray-200 p-3 active:bg-gray-300 disabled:opacity-60"
            onPress={() =>
              router.push("/(notabs)/gastos")
            }
          >
            <Text className="font-medium text-gray-700">
              Cancelar
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            disabled={isSubmitting}
            onPress={handleSubmit}
            className="flex-1 items-center justify-center rounded-xl bg-blue-600 p-3 active:bg-blue-700 disabled:opacity-60"
          >
              <Text className="font-medium text-white">
                Enviar
              </Text>
          </TouchableOpacity>
        </View>
      </KeyboardScrollView>
    </ResponsiveSafeAreaView>
    <LoadingModal
     visible={isSubmitting}
      title="Enviando datos..."
      subtitle="Esto puede tardar unos segundos"
      />
    
    </>
    
  );
}
