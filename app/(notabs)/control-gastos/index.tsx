import { useState } from "react";
import {
    Pressable,
    ScrollView,
    Text,
    View
} from "react-native";
import { History } from "./componentes/history";
import PendingExpenses from "./componentes/pending-expenses";

type SupervisorTab = "gastos" | "historial";

type OperatorFilter = "todos" | "Operador 2" | "Operador 3";


export const historyItems = [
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

export default function ControlGastosScreen() {
    const [activeTab, setActiveTab] = useState<SupervisorTab>("gastos");
    const [search, setSearch] = useState("");
    const [operatorFilter, setOperatorFilter] =
        useState<OperatorFilter>("todos");
    const [showOperatorDropdown, setShowOperatorDropdown] = useState(false);
    const [dateFilter, setDateFilter] = useState<string | null>(null);

    const clearSearch = () => {
        setSearch("");
    };

    const clearDateFilter = () => {
        setDateFilter(null);
    };

    // const filteredHistory = historyItems.filter((item) => {
    //     const normalizedSearch = search.toLowerCase();

    //     const matchesSearch =
    //         !normalizedSearch ||
    //         item.business.toLowerCase().includes(normalizedSearch) ||
    //         item.description.toLowerCase().includes(normalizedSearch);

    //     const matchesOperator =
    //         operatorFilter === "todos" || item.operator === operatorFilter;

    //     return matchesSearch && matchesOperator;
    // });

    return (
        <View className="flex-1 bg-slate-50">
            <View className="flex-row border-b border-slate-300 bg-white px-3 pt-4 shadow-sm">
                <Pressable
                    onPress={() => setActiveTab("gastos")}
                    className={`flex-1 items-center border-b-2 py-3 ${activeTab === "gastos"
                            ? "border-blue-900"
                            : "border-transparent"
                        }`}
                >
                    <Text
                        className={`text-sm ${activeTab === "gastos"
                                ? "font-bold text-blue-950"
                                : "font-semibold text-slate-500"
                            }`}
                    >
                        Gastos
                    </Text>
                </Pressable>

                <Pressable
                    onPress={() => setActiveTab("historial")}
                    className={`flex-1 items-center border-b-2 py-3 ${activeTab === "historial"
                            ? "border-blue-900"
                            : "border-transparent"
                        }`}
                >
                    <Text
                        className={`text-sm ${activeTab === "historial"
                                ? "font-bold text-blue-950"
                                : "font-semibold text-slate-500"
                            }`}
                    >
                        Historial
                    </Text>
                </Pressable>
            </View>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerClassName="px-4 pb-6 pt-4"
            >
                {activeTab === "gastos" ? (
                    <PendingExpenses />
                ) : (
                    <History
                            search={search}
                            setSearch={setSearch}
                            clearSearch={clearSearch}
                            showOperatorDropdown={showOperatorDropdown}
                            setShowOperatorDropdown={setShowOperatorDropdown}
                            dateFilter={dateFilter}
                            setDateFilter={setDateFilter}
                            clearDateFilter={clearDateFilter}
                            history={historyItems}                    />
                )}
            </ScrollView>
        </View>
    );
}










