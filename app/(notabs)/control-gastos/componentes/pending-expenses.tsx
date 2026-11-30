import { Calendar, Clock, CloseSquare, DocumentText, TickCircle, TickSquare, User } from "iconsax-react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import EneModal from "../../../../ui/EneModal";
import ApproveReceipt from "./approve-receipt";
import RejectReceipt from "./reject-receipt";

export default function PendingExpenses() {
    const hasPendingExpenses = true;

    const [viewInfo, setViewInfo] = useState(false)
    const [rejectReceipt, setRejectReceipt] = useState(false)
    const [approveReceipt, setApproveReceipt] = useState(false)

    return (
        <>
            <View className="gap-y-4">
                <View className="flex-row items-center justify-between px-1">
                    <Text className="text-sm font-bold text-slate-900">
                        Comprobantes pendientes
                    </Text>

                    <View className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1">
                        <Text className="text-xs font-bold text-blue-800">
                            {hasPendingExpenses ? "1 pendiente" : "0 pendientes"}
                        </Text>
                    </View>
                </View>

                {hasPendingExpenses ? (
                    <View className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                        <View>
                            <Text className="text-base font-bold text-slate-900">
                                Ferretería Industrial Rosario
                            </Text>

                            <Text
                                numberOfLines={2}
                                className="mt-1 text-sm leading-5 text-slate-500"
                            >
                                Amoladora angular y discos de corte metal
                            </Text>
                        </View>

                        <View className="mt-3 flex-row items-center justify-between">
                            <Text className="text-lg font-black text-slate-900">
                                $ 89.000,00
                            </Text>

                            <Pressable onPress={() => setViewInfo(true)} className="flex-row items-center rounded-lg bg-blue-50 px-3 py-2">
                                <DocumentText
                                    size={15}
                                    color="#2563eb"
                                    variant="Bold"
                                />

                                <Text className="ml-1.5 text-sm font-semibold text-blue-600">
                                    Ver comprobante
                                </Text>
                            </Pressable>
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
                                        21/09/2026 11:00 hs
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
                                        21/09/2026
                                    </Text>
                                </View>

                                <View className="flex-row items-center self-start rounded-lg bg-blue-50 px-2 py-1">
                                    <User
                                        size={13}
                                        color="#1d4ed8"
                                        variant="Bold"
                                    />

                                    <Text className="ml-1 text-xs font-semibold text-blue-800">
                                        Operador 2
                                    </Text>
                                </View>

                                <Text className="text-xs font-medium text-slate-400">
                                    Fiscal
                                </Text>
                            </View>

                            <View className="flex-row gap-x-2">

                                <Pressable
                                    onPress={() => setRejectReceipt(true)}
                                    className="h-11 w-11 items-center justify-center rounded-xl border border-red-300 bg-red-50"
                                >
                                    <CloseSquare
                                        size={22}
                                        color="#b91c1c"
                                        variant="Bold"
                                    />
                                </Pressable>
                                <Pressable
                                    onPress={() => setApproveReceipt(true)}
                                    className="h-11 w-11 items-center justify-center rounded-xl border border-emerald-300 bg-emerald-50"
                                >
                                    <TickSquare
                                        size={22}
                                        color="#047857"
                                        variant="Bold"
                                    />
                                </Pressable>


                            </View>
                        </View>
                    </View>
                ) : (
                    <View className="items-center rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-8">
                        <View className="h-12 w-12 items-center justify-center rounded-full bg-emerald-50">
                            <TickCircle size={27} color="#059669" variant="Bold" />
                        </View>

                        <Text className="mt-3 text-sm font-bold text-slate-800">
                            ¡Al día! No hay pendientes
                        </Text>

                        <Text className="mt-1 text-center text-xs leading-5 text-slate-500">
                            Todos los comprobantes de este centro de costos han sido procesados.
                        </Text>
                    </View>
                )}
            </View>
            <EneModal
                visible={viewInfo}
                onClose={() => setViewInfo(false)}
                title="Comprobante"
            >
                <View></View>
            </EneModal>
            <EneModal
                visible={rejectReceipt}
                onClose={() => setRejectReceipt(false)}
                title="Rechazar comprobante"
            >
                <RejectReceipt></RejectReceipt>
            </EneModal>
            <EneModal
                visible={approveReceipt}
                onClose={() => setApproveReceipt(false)}
                title="Aprobar comprobante"
            >
                <ApproveReceipt></ApproveReceipt>
            </EneModal>
        </>
    );
}
