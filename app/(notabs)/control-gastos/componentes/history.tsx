import { ArrowDown2, Box, Calendar, Clock, CloseCircle, Filter, SearchNormal1, User, Warning2 } from "iconsax-react-native";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import EneModal from "../../../../ui/EneModal";
import TicketDetail from "../../gastos/components/ticket-detail";


const historyItems = [
    {
        id: 14,
        loadDate: "21/09/2026 09:30 hs",
        receiptDate: "20/09/2026",
        operator: "Operador 2",
        type: "Fiscal",
        status: "Enviado a ERP",
        statusType: "sent",
        business: "YPF Centro",
        description: "Combustible diésel camión de transporte",
        amount: "$ 67.200,00",
    },
    {
        id: 17,
        loadDate: "21/09/2026 10:15 hs",
        receiptDate: "20/09/2026",
        operator: "Operador 3",
        type: "Fiscal",
        status: "Enviado a ERP",
        statusType: "sent",
        business: "Sanitarios Rosario Central",
        description: "Válvulas esféricas y niples de bronce",
        amount: "$ 43.800,00",
    },
    {
        id: 18,
        loadDate: "19/09/2026 16:30 hs",
        receiptDate: "18/09/2026",
        operator: "Operador 3",
        type: "Otro",
        status: "Rechazado",
        statusType: "rejected",
        business: "Gastronomía Central S.A.",
        description: "Almuerzo para personal externo de auditoría",
        amount: "$ 18.200,00",
        rejectionReason:
            "Gasto de refrigerio no admitido en esta partida presupuestaria.",
    },
];

type HistoryProps = {
    search: string;
    setSearch: (value: string) => void;
    clearSearch: () => void;
    showOperatorDropdown: boolean;
    setShowOperatorDropdown: (value: boolean) => void;
    dateFilter: string | null;
    setDateFilter: (value: string | null) => void;
    clearDateFilter: () => void;
    history: typeof historyItems;
};

export function History({
    search,
    setSearch,
    clearSearch,
    showOperatorDropdown,
    setShowOperatorDropdown,
    dateFilter,
    clearDateFilter,
    history,
}: HistoryProps) {
    const [viewInfo, setViewInfo] = useState(false);

    const ticket = {
        id: 1,
        date: "07/09/2026",
        status: "pending",
        title: "YPF S.A. Estación Alvear",
        description: "Carga de combustible camioneta oficial",
        amount: "$ 48.500,00",
        type: "Fiscal",
    }

    return (


        <>
        <View className="gap-y-4">
            <View className="relative">
                <TextInput
                    value={search}
                    onChangeText={setSearch}
                    placeholder="Buscar por comercio, concepto..."
                    placeholderTextColor="#94a3b8"
                    className="rounded-xl border border-slate-300 bg-white py-3 pl-11 pr-11 text-sm text-slate-800"
                />

                <View className="absolute bottom-0 left-0 top-0 justify-center pl-4">
                    <SearchNormal1 size={19} color="#94a3b8" variant="Linear" />
                </View>

                {search.length > 0 && (
                    <Pressable
                        onPress={clearSearch}
                        className="absolute bottom-0 right-0 top-0 justify-center pr-4"
                    >
                        <CloseCircle size={19} color="#94a3b8" variant="Bold" />
                    </Pressable>
                )}
            </View>

            <View className="flex-row gap-x-3">
                <View className="relative flex-1">
                    <Pressable
                        onPress={() =>
                            setShowOperatorDropdown(!showOperatorDropdown)
                        }
                        className="flex-row items-center justify-between rounded-xl border border-slate-300 bg-white px-3 py-3"
                    >
                        <Text
                            numberOfLines={1}
                            className="flex-1 text-sm font-medium text-slate-700"
                        >
                            Filtrar por operador
                        </Text>

                        <ArrowDown2 size={16} color="#94a3b8" />
                    </Pressable>
                </View>

                <Pressable
                    onPress={() => { }}
                    className="flex-1 flex-row items-center justify-between rounded-xl border border-slate-300 bg-white px-3 py-3"
                >
                    <View className="flex-1 flex-row items-center">
                        <Calendar size={18} color="#1d4ed8" variant="Bold" />

                        <Text
                            numberOfLines={1}
                            className="ml-2 flex-1 text-sm font-medium text-slate-700"
                        >
                            {dateFilter ?? "Filtrar por fecha"}
                        </Text>
                    </View>

                    <ArrowDown2 size={16} color="#94a3b8" />
                </Pressable>
            </View>

            {dateFilter && (
                <View className="flex-row items-center justify-between rounded-lg border border-blue-200 bg-blue-50 px-3 py-2">
                    <View className="flex-1 flex-row items-center">
                        <Filter size={15} color="#1d4ed8" variant="Bold" />

                        <Text
                            numberOfLines={1}
                            className="ml-2 flex-1 text-xs font-semibold text-blue-900"
                        >
                            Fecha: {dateFilter}
                        </Text>
                    </View>

                    <Pressable onPress={clearDateFilter}>
                        <CloseCircle size={18} color="#2563eb" variant="Bold" />
                    </Pressable>
                </View>
            )}

            <View className="flex-row items-center justify-between px-1">
                <Text className="text-xs font-medium text-slate-500">
                    Historial procesado
                </Text>

                <Text className="text-xs font-bold text-slate-700">
                    {history.length} comprobantes
                </Text>
            </View>

            {/* History list */}
            {history.length > 0 ? (
                <View className="gap-y-3">
                    {history.map((item: any) => {
                        const isRejected = item.statusType === "rejected";

                        return (
                            <Pressable onPress={()=> setViewInfo(true)} key={item.business} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm active:border-blue-400">
                                <View>
                                    <Text className="text-base font-bold text-slate-900">
                                        {item.business}
                                    </Text>

                                    <Text
                                        numberOfLines={2}
                                        className=" text-sm leading-5 text-slate-500"
                                    >
                                        {item.description}
                                    </Text>
                                </View>

                                {/* Importe + comprobante */}
                                <View className="mt-3 flex-row items-center justify-between">
                                    <Text className="text-lg font-black text-slate-900">
                                        {item.amount}
                                    </Text>

                                    {/* <Pressable className="flex-row items-center rounded-lg bg-blue-50 px-3 py-2">
                                        <DocumentText
                                            size={15}
                                            color="#2563eb"
                                            variant="Bold"
                                        />

                                        <Text className="ml-1.5 text-sm font-semibold text-blue-600">
                                            Ver comprobante
                                        </Text>
                                    </Pressable> */}
                                </View>

                                <View className="my-3 h-px bg-slate-100" />
                                <View className="flex-row items-end justify-between">
                                    <View className="flex-1 gap-y-2 pr-3">
                                        <View className="flex-row items-center">
                                            <Clock
                                                size={15}
                                                color="#94a3b8"
                                                variant="Outline"
                                            />

                                            <Text className="ml-1.5 text-xs text-slate-500">
                                                <Text className="font-bold text-slate-600">
                                                    Carga:
                                                </Text>{" "}
                                                {item.loadDate}
                                            </Text>
                                        </View>

                                        <View className="flex-row items-center">
                                            <Calendar
                                                size={14}
                                                color="#94a3b8"
                                                variant="Outline"
                                            />

                                            <Text className="ml-1.5 text-xs text-slate-500">
                                                <Text className="font-bold text-slate-600">
                                                    Comp:
                                                </Text>{" "}
                                                {item.receiptDate}
                                            </Text>
                                        </View>

                                        <View className="flex-row items-center self-start rounded-lg bg-slate-100 px-2 py-1">
                                            <User
                                                size={13}
                                                color="#475569"
                                                variant="Bold"
                                            />

                                            <Text className="ml-1 text-xs font-semibold text-slate-700">
                                                {item.operator}
                                            </Text>
                                        </View>

                                        <Text className="text-xs font-medium text-slate-400">
                                            {item.type}
                                        </Text>
                                    </View>

                                    <View
                                        className={`rounded-full border px-3 py-1.5 ${isRejected
                                                ? "border-red-300 bg-red-100"
                                                : "border-purple-300 bg-purple-100"
                                            }`}
                                    >
                                        <Text
                                            className={`text-xs font-bold ${isRejected
                                                    ? "text-red-800"
                                                    : "text-purple-800"
                                                }`}
                                        >
                                            {item.status}
                                        </Text>
                                    </View>
                                </View>

                                {item.rejectionReason && (
                                    <View className="mt-3 flex-row items-start rounded-lg border border-red-100 bg-red-50 p-2.5">
                                        <Warning2
                                            size={17}
                                            color="#ef4444"
                                            variant="Bold"
                                        />

                                        <Text
                                            numberOfLines={2}
                                            className="ml-2 flex-1 text-xs font-medium leading-5 text-red-700"
                                        >
                                            Motivo: {item.rejectionReason}
                                        </Text>
                                    </View>
                                )}
                            </Pressable>
                        )
                    })}



                </View>
            ) : (
                <View className="items-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-8">
                    <View className="h-12 w-12 items-center justify-center rounded-full bg-slate-100">
                        <Box size={26} color="#94a3b8" variant="Bold" />
                    </View>

                    <Text className="mt-3 text-sm font-bold text-slate-700">
                        Sin registros
                    </Text>

                    <Text className="mt-1 text-center text-xs leading-5 text-slate-400">
                        No se encontraron comprobantes con los filtros seleccionados.
                    </Text>
                </View>
            )}
        </View>
        
            <EneModal
                visible={viewInfo}
                onClose={() => setViewInfo(false)}
                title="Detalle del comprobante"
            >
            <TicketDetail onClose={()=> setViewInfo(false)} ticket={ticket} ></TicketDetail>
            </EneModal>

        </>
    );
}
