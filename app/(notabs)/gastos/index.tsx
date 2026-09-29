import { Add, CloudAdd, Eye, Refresh, SearchNormal } from "iconsax-react-native";
import { useState } from "react";
import { Modal, ScrollView, Text, TextInput, TouchableOpacity, View } from "react-native";
import EneModal from "../../../ui/EneModal";
import { ResponsiveSafeAreaView } from "../../../ui/ResponsiveSafeAreaView";
import AddTicket from "./components/add-ticket";
import DraftTickets from "./components/draft-tickets";
import { TicketFilters } from "./components/filter";
import { Summary } from "./components/summary";
import { TicketItem } from "./components/ticket-item";

export default function GastosScreen() {

  const [showAddTicket, setShowAddTicket] = useState(false);
  const [showDraftTickets, setShowDraftTickets] = useState(false)

  const expenses = [
    {
      id: 1,
      date: "07/09/2026",
      status: "pending",
      title: "YPF S.A. Estación Alvear",
      description: "Carga de combustible camioneta oficial",
      amount: "$ 48.500,00",
      type: "Fiscal",
    },
    {
      id: 2,
      date: "06/09/2026",
      status: "approved",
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
    {
      id: 4,
      date: "04/09/2026",
      status: "sentToERP",
      title: "Shell Argentina",
      description: "Carga de combustible vehículo oficial",
      amount: "$ 54.200,00",
      type: "Fiscal",
    },
    {
      id: 5,
      date: "03/09/2026",
      status: "rejected",
      title: "Restaurante El Encuentro",
      description: "Almuerzo reunión institucional",
      amount: "$ 28.900,00",
      type: "No Fiscal",
    },
  ];

  const expensesDraft = expenses.filter(
    (expense) => expense.status === "draft"
  );


  return (
    <>
    <ResponsiveSafeAreaView>
      <ScrollView 
      showsVerticalScrollIndicator={false}
      className="flex-col  bg-white ">

        <View className="my-2">
          <Summary></Summary>
        </View>

          {
            expensesDraft.length > 0 &&
            (
              <View className="my-2">
                <View className="bg-amber-50 border border-amber-200 p-2.5 rounded-xl shadow-sm animate-fadeIn space-y-2">
                  <View className="flex-row items-center gap-2 py-2">

                    <View className="p-2 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center ">
                      <CloudAdd size={20} color="#92400e" variant="Linear" />
                    </View>

                    <View className="flex-grow">
                      <Text className="font-bold text-amber-950 text-sm block">{expensesDraft.length} borradores pendientes de sincronización</Text>
                      <Text className="text-xs text-amber-800 block">Guardado localmente en el dispositivo</Text>
                    </View>
                  </View>


                  <View className="flex-row items-center justify-between gap-2 py-2 border-t border-amber-200/60">

                    <TouchableOpacity onPress={()=> setShowDraftTickets(true)} className=" flex-1 flex-row bg-white hover:bg-amber-100/70 text-amber-900 border border-amber-300 py-1.5 px-2 rounded-lg font-semibold  flex items-center justify-center gap-2 transition active:scale-95 shadow-xs">
                      <Eye size={18} color="#78350f" variant="Linear" />
                      <Text className="text-sm font-semibold text-amber-900">Ver borradores</Text>
                    </TouchableOpacity>

                    <TouchableOpacity className=" flex-1 flex-row bg-amber-500 hover:bg-amber-700 active:scale-95 text-white py-1.5 px-2 rounded-lg font-semibold  flex items-center justify-center gap-2 shadow-sm transition">
                      <Refresh size={18} color="white" variant="Linear" />
                      <Text className="text-sm text-white font-semibold">Sincronizar todos</Text>
                    </TouchableOpacity>

                  </View>


                </View>
              </View>
            )
          }
       

        <View className="my-2">
          <View className="flex-row items-center justify-center bg-white border border-slate-200 rounded-xl  px-4 gap-2 shadow-sm my-2">
            <SearchNormal size={14} color="#1e293b" ></SearchNormal>
            <TextInput
              placeholder="Buscar por empresa o concepto..."
              className="w-full  py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-none placeholder:text-gray-500" />
          </View>

          <TicketFilters></TicketFilters>
        </View>

        <View className="flex mt-2 mb-28">
          <View className="flex-row justify-between items-center">
            <Text className="text-slate-500">Listado de gastos registrados</Text>
            <Text className="text-slate-700">x registros</Text>
          </View>
          {expenses.map((expense) => (
            <TicketItem key={expense.id} ticket={expense} />
          ))}
        </View>
      </ScrollView>
      </ResponsiveSafeAreaView>

      <TouchableOpacity
        className="flex absolute bottom-32 right-3 bg-blue-600 w-14 h-14 rounded-full items-center justify-center shadow-lg sm:hidden"
        activeOpacity={0.8}
        onPress={() => setShowAddTicket(true)}
      >
        <View className="relative">
          <Add size={28} color={"white"} variant={'Broken'} />
        </View>
      </TouchableOpacity>

      <Modal
        visible={!!showAddTicket}
        transparent
        animationType="fade"
        onRequestClose={() => setShowAddTicket(false)}
      >
        
          <AddTicket onClose={() => setShowAddTicket(false)} />
      </Modal>


      <EneModal
        visible= {showDraftTickets}
        onClose={()=> setShowDraftTickets(false)}
        title="Borradores pendientes"
      >
        <DraftTickets></DraftTickets>
      </EneModal>
      
    </>

  )
}
