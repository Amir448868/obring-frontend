import { Calendar, Refresh, Trash, Warning2 } from "iconsax-react-native";
import { useState } from "react";
import { Pressable, Text, TouchableOpacity, View } from "react-native";
import { formatARS, formatDateTime2 } from "../../../../base/utils/formats";
import EneModal from "../../../../ui/EneModal";
import DeleteDraft from "./delete-draft";
import TicketDetail from "./ticket-detail";

export type TicketStatus =
  | "draft"
  | "pending"
  | "sentToERP"
  | "rejected"
  | "approved";

export interface Ticket {
  id: number;
  fechaCreacion: string;
  fechaComprobante: string;
  status: string;
  empresa: string;
  descripcion: string;
  importeTotal: string;
  tipoComprobante: string;
  onPress?: (id: number) => void;
  concepto: string;
  items: any
  estado: TicketStatus;
}

export const typeFormat = (tipoComprobante: string) =>
  tipoComprobante === "factura_a" ? "Factura A"
    : tipoComprobante === "factura_b" ? "Factura B"
      : tipoComprobante === "factura_c" ? "Factura C"
        : tipoComprobante === "recibo" ? "Recibo" :
          tipoComprobante === "otro" ? "Otro" : tipoComprobante;

interface TicketItemProps {
  ticket: Ticket;
}

export const statusConfig = {
  draft: {
    label: "Borrador",

    className: "border-amber-300 bg-amber-50",
    textClassName: "text-amber-800",
  },
  pending: {
    label: "Pendiente",
    className: "border-slate-300 bg-slate-50",
    textClassName: "text-slate-600",
  },
  sentToERP: {
    label: "Enviado a ERP",
    className: "border-blue-300 bg-blue-50",
    textClassName: "text-blue-800",
  },
  rejected: {
    label: "Rechazado",
    className: "border-red-300 bg-red-50",
    textClassName: "text-red-800",
  },
  approved: {
    label: "Aprobado",
    className: "border-green-300 bg-green-50",
    textClassName: "text-green-800",
  },
} as const;

export function TicketItem({
  ticket
}: TicketItemProps) {


  console.log("ticket", ticket)

  const statusInfo = statusConfig[ticket.estado || "pending" as keyof typeof statusConfig];
  const formattedType = typeFormat(ticket.tipoComprobante);


  const [showDetail, setShowDetail] = useState<Ticket>()
  const [deleteTicket, setDeleteTicket] = useState<Ticket>()

  return (
    <>
      <Pressable
        onPress={() => setShowDetail(ticket)}
        className="space-y-3 my-2 rounded-xl border border-slate-200 bg-white p-3 shadow-sm active:border-blue-400"
      >
        <View className="flex-row items-center justify-between mb-2">

          <View>
            <View className="flex-row items-center">
              <Calendar
                size={14}
                color="#94a3b8"
                variant="Linear"
              />
              <Text className="ml-1.5 text-sm font-semibold text-slate-500">
                Carga:
              </Text>
              <Text className="ml-1.5 text-sm font-medium text-slate-500">
                {formatDateTime2(ticket.fechaCreacion)}
              </Text>

            </View>
            <View className="flex-row items-center">
              <Calendar
                size={14}
                color="#94a3b8"
                variant="Linear"
              />
              <Text className="ml-1.5 text-sm font-semibold text-slate-500">
                Comprobante:
              </Text>
              <Text className="ml-1.5 text-sm font-medium text-slate-500">
                {ticket.fechaComprobante}
              </Text>

            </View>
          </View>


          <View
            className={`rounded-full border px-2 py-0.5 ${statusInfo.className}`}
          >
            <Text
              className={`text-xs font-bold ${statusInfo.textClassName}`}
            >
              {statusInfo.label}
            </Text>
          </View>


        </View>

        <View className="flex-row items-start justify-between">
          <View className="flex-1 pr-2">
            <Text
              numberOfLines={1}
              className="font-bold text-slate-800"
            >
              {ticket.empresa}
            </Text>

            <View>
              <Text
                numberOfLines={1}
                className="text-sm text-slate-500"
              >
                {ticket.concepto || "Sin concepto"}
              </Text>
              <Text className="text-xs font-medium text-slate-400">
                {formattedType}
              </Text>
            </View>

          </View>

          <View className="shrink-0 items-end">
            <Text className=" font-extrabold text-slate-900">
              {formatARS(ticket.importeTotal)}
            </Text>


          </View>

        </View>

        {
          ticket.status === "draft" && (


            <View className="border-t mt-2 border-slate-200 pt-2 flex-row justify-end items-center gap-4">
              <TouchableOpacity onPress={() => setDeleteTicket(ticket)} className="bg-gray-100 p-1 rounded-lg">
                <Trash size={18} color="#6b7280" variant="Bold" />
              </TouchableOpacity>
              <TouchableOpacity className="flex-row items-center self-end gap-2  font-semibold  bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-lg transition border border-blue-200 active:scale-95">
                <Refresh size={18} color="#1d4ed8" ></Refresh>
                <Text className="text-blue-700 hover:text-blue-900 text-sm font-semibold">Sincronizar</Text>
              </TouchableOpacity>
            </View>


          )
        }

        {
          ticket.status === "rejected" && (
            <View className="border-t mt-2 border-slate-200 pt-2 ">
              <View className=" bg-red-50 p-1.5 rounded border border-red-100 flex-row items-center gap-2">
                <Warning2 size={16} color="#b91c1c" variant="Bold" ></Warning2>
                <Text numberOfLines={1} className="text-sm text-red-700 truncate font-semibold">Motivo: Gasto de refrigerio no contemplado en la partida presupuestaria de esta obra.</Text>
              </View>
            </View>
          )
        }
      </Pressable>

      {showDetail && (
        <EneModal
          visible={!!showDetail}
          onClose={() => setShowDetail(undefined)}
          title="Detalle del comprobante"
        >
          <TicketDetail
            ticket={showDetail}
            onClose={() => setShowDetail(undefined)}
          />
        </EneModal>
      )}

      {deleteTicket && (
        <EneModal
          visible={!!deleteTicket}
          onClose={() => setDeleteTicket(undefined)}
          title="Eliminar borrador"
        >
          <DeleteDraft onClose={() => setDeleteTicket(undefined)} />
        </EneModal>
      )}
    </>
  );
}