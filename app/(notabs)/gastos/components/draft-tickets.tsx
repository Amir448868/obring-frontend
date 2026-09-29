import { Calendar, Refresh, Trash } from "iconsax-react-native";
import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import EneModal from "../../../../ui/EneModal";
import DeleteDraft from "./delete-draft";
import { Ticket } from "./ticket-item";



const tickets = [
  {
    id: 2,
    date: "06/09/2026",
    status: "draft",
    title: "Librería Central",
    description: "Compra de útiles para oficina",
    amount: "$ 32.750,00",
    type: "Fiscal",
  },
  {
    id: 3,
    date: "05/09/2026",
    status: "draft",
    title: "Hotel Plaza",
    description: "Alojamiento viaje institucional",
    amount: "$ 125.000,00",
    type: "Fiscal",
  },

];

export default function DraftTickets() {

  const [deleteTicket, setDeleteTicket] = useState<Ticket>()

  return (
    <>
      <Text className="text-xs leading-relaxed text-slate-500 sm:text-xs mt-2">
        Comprobantes guardados en memoria local pendientes de ser transmitidos:
      </Text>

      <View className="my-2">
        {
          tickets.map((ticket) => (
            <View
              key={ticket.id}
              className="space-y-3 my-2 rounded-xl border border-slate-200 bg-white p-3 shadow-sm "
            >
              {/* Fecha y estado */}
              <View className="flex-row items-center justify-between mb-2">
                <View className="flex-row items-center">
                  <Calendar
                    size={14}
                    color="#94a3b8"
                    variant="Linear"
                  />

                  <Text className="ml-1.5 text-sm font-medium text-slate-500">
                    {ticket.date}
                  </Text>
                </View>

                <View
                  className={`rounded-full border px-2 py-0.5 border-amber-300 bg-amber-50`}
                >
                  <Text
                    className={`text-xs font-bold text-amber-800`}
                  >
                    Borrador
                  </Text>
                </View>
              </View>

              {/* Información */}
              <View className="flex-row items-start justify-between">
                <View className="flex-1 pr-2">
                  <Text
                    numberOfLines={1}
                    className="font-bold text-slate-800"
                  >
                    {ticket.title}
                  </Text>

                  <View>
                    <Text
                      numberOfLines={1}
                      className="text-sm text-slate-500"
                    >
                      {ticket.description}
                    </Text>
                    <Text className="text-xs font-medium text-slate-400">
                      {ticket.type}
                    </Text>
                  </View>

                </View>

                <View className="shrink-0 items-end">
                  <Text className=" font-extrabold text-slate-900">
                    {ticket.amount}
                  </Text>


                </View>

              </View>
              <View className="border-t mt-2 border-slate-200 pt-2 flex-row justify-end items-center gap-4">
                <TouchableOpacity onPress={() => setDeleteTicket(ticket)} className="bg-gray-100 p-1 rounded-lg">
                  <Trash size={18} color="#6b7280" variant="Bold" />
                </TouchableOpacity>
                <TouchableOpacity className="flex-row items-center self-end gap-2  font-semibold  bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-lg transition border border-blue-200 active:scale-95">
                  <Refresh size={18} color="#1d4ed8" ></Refresh>
                  <Text className="text-blue-700 hover:text-blue-900 text-sm font-semibold">Sincronizar</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        }
      </View>


      <TouchableOpacity className=" flex-1 flex-row bg-amber-500 hover:bg-amber-700 active:scale-95 text-white py-3 px-2 rounded-lg font-semibold  flex items-center justify-center gap-2 shadow-sm transition">
        <Refresh size={18} color="white" variant="Linear" />
        <Text className="text-sm text-white font-semibold">Sincronizar todos los borradores</Text>
      </TouchableOpacity>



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
  )
}
