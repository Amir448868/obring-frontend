
import {
  CloudAdd,
  Danger,
  Refresh
} from "iconsax-react-native";
import { Pressable, Text, View } from "react-native";
import { formatARS } from "../../../../base/utils/formats";
import { statusConfig, Ticket, typeFormat } from "./ticket-item";

interface ExpenseDetailProps {
  onClose: () => void;
  onRetry?: () => void;
  ticket : Ticket
}

export default function TicketDetail({
  onClose,
  onRetry,
  ticket,
}: ExpenseDetailProps) {
  const isRejected = ticket.status === "rejected";
  const isDraft = ticket.status === "draft";

  const currentStatus = statusConfig[ticket.estado];

  console.log("TicketDetail - ticket:", ticket);

  return (
   <>

        {/* Status */}
        <View className="flex-row items-center justify-between">
          <Text className="text-sm text-slate-500">
            Estado actual:
          </Text>

          <View
            className={`rounded-full border px-2.5 py-0.5 ${currentStatus.className}`}
          >
            <Text
              className={`text-xs font-bold ${currentStatus.textClassName}`}
            >
              {currentStatus.label}
            </Text>
          </View>
        </View>

        {/* Motivo de rechazo */}
        {isRejected && (
          <View className="rounded-xl border border-red-200 bg-red-50 p-2.5">
            <View className="mb-1 flex-row items-center gap-1.5">
              <Danger
                size={20}
                color="#b91c1c"
                variant="Bold"
              />

              <Text className="text-sm font-bold text-red-700">
                Motivo de rechazo:
              </Text>
            </View>

            <Text className="text-sm italic leading-5 text-red-900">
              El comprobante no cumple con los requisitos establecidos.
            </Text>
          </View>
        )}

        {/* Borrador local */}
        {isDraft && (
          <View className="rounded-xl border border-amber-200 bg-amber-50 p-2.5">
            <View className="mb-1.5 flex-row items-center gap-1.5">
              <CloudAdd
                size={20}
                color="#92400e"
                variant="Bold"
              />

              <Text className="text-sm font-bold text-amber-800">
                Comprobante en borrador local:
              </Text>
            </View>

            <Text className="mb-2 text-sm leading-5 text-amber-950">
              Este gasto está guardado localmente debido a falta de
              conectividad.
            </Text>

            <Pressable
              onPress={onRetry}
              className="flex-row items-center justify-center gap-1.5 rounded-lg bg-blue-600 py-2 active:bg-blue-700"
            >
              <Refresh
                size={15}
                color="#ffffff"
                variant="Linear"
              />

              <Text className="text-sm font-medium text-white">
                Sincronizar ahora
              </Text>
            </Pressable>
          </View>
        )}

        {/* Información del gasto */}
        <View className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
          {/* Importe */}
          <View className="flex-row items-center justify-between">
            <Text className="text-sm text-slate-500">
              Importe Total:
            </Text>

            <Text className="text-lg font-extrabold text-slate-900">
              {formatARS(ticket.importeTotal)}
            </Text>
          </View>

          {/* Empresa */}
          <DetailRow
            label="Empresa / Origen:"
            value={ticket.empresa}
          />

          {/* Concepto */}
          <DetailRow
            label="Concepto:"
            value={ticket.concepto || "Sin concepto"}
          />

          {/* Fecha */}
          <DetailRow
            label="Fecha comprobante:"
            value={ticket.fechaComprobante}
          />

          {/* Tipo */}
          <DetailRow
            label="Tipo comprobante:"
            value={typeFormat(ticket.tipoComprobante)}
          />

          {/* Obra */}
          <DetailRow
            label="Obra asignada:"
            value="-"
          />
        </View>
        {ticket.items?.length > 0 && (
          <View className="rounded-xl border border-slate-200 bg-white p-2.5">
            <View className="mb-2 flex-row items-center justify-between">
              <Text className="text-xs font-semibold uppercase text-slate-500">
                Detalle de productos
              </Text>
              <Text className="text-xs font-medium text-slate-400">
                {ticket.items.length}{" "}
                {ticket.items.length === 1 ? "ítem" : "ítems"}
              </Text>
            </View>
            <View className="overflow-hidden rounded-lg border border-slate-200">
              {ticket.items.map((item: any, index: any) => (
                <View
                  key={item.id}
                  className={`flex-row items-center justify-between p-2.5 ${
                    index > 0 ? "border-t border-slate-200" : ""
                  }`}
                >
                  <View className="flex-1 pr-3">
                    <Text className="text-sm  text-slate-800">
                      {item.descripcion}
                    </Text>
                    <Text className="mt-0.5 text-xs text-slate-500">
                      Cantidad: {item.cantidad}
                    </Text>
                  </View>
                  {/* Importe */}
                  <Text className="text-sm font-bold text-slate-900">
                    {formatARS(item.importe)}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        )}
        {/* <View>
          <Text className="mb-1 text-xs font-semibold uppercase text-slate-500">
            Comprobante adjunto
          </Text>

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
                recibo_combustible_ypf.jpg
              </Text>

              <View className="mt-0.5 flex-row items-center gap-1">
                <TickCircle
                  size={11}
                  color="#059669"
                  variant="Bold"
                />

                <Text className="text-xs text-emerald-600">
                  Archivo validado OK
                </Text>
              </View>
            </View>

            
          </View>
        </View> */}

        </>
      
  );
}

/**
 * Fila reutilizable para los datos del comprobante.
 */
function DetailRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View className="mt-1.5 flex-col justify-between border-t border-slate-200/60 pt-1.5">
      <Text className="text-sm text-slate-500">
        {label}
      </Text>

      <Text
        numberOfLines={3}
        className="flex-1  text-sm font-medium text-slate-800"
      >
        {value}
      </Text>
    </View>
    
  );
}
