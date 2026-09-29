import { Ionicons } from "@expo/vector-icons";
import { NativeStackHeaderProps } from "expo-router";
import { TickCircle } from "iconsax-react-native";
import { useState } from "react";
import {
    Pressable,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import EneModal from "./EneModal";

export default function GastosStackHeader({
    title,
    subtitle,
    props,
}: {
    title: string;
    subtitle: string;
    props: NativeStackHeaderProps;
}) {
    const [showOptions, setShowOptions] = useState(false);

    const obras = [
        {
            id: 1,
            rol: "Supervisor",
            nombre: "aaaa",
            ubicacion: "ubicacion a",
        },
        {
            id: 2,
            rol: "Operador",
            nombre: "bbbbbb",
            ubicacion: "ubicacion b",
        },
    ];

    const obraSeleccionada = {
        id: 1,
        rol: "Supervisor",
        nombre: "aaaa",
        ubicacion: "ubicacion a",
    };

    return (
        <>
            <SafeAreaView
                edges={["top"]}
                className="flex-row items-center justify-center bg-blue-900 border-b border-blue-700 rounded-b-lg px-5 pb-2"
                style={{ minHeight: 55 }}
            >
                {props.back ? (
                    <TouchableOpacity
                        onPress={() => props.navigation.goBack()}
                        activeOpacity={0.7}
                        hitSlop={{
                            top: 8,
                            bottom: 8,
                            left: 8,
                            right: 8,
                        }}
                        className="w-10 h-10 rounded-full justify-center mr-2"
                    >
                        <Ionicons
                            name="chevron-back"
                            size={25}
                            color="white"
                        />
                    </TouchableOpacity>
                ) : null}

                <View className="flex-1 justify-center px-4">
                    <Text
                        numberOfLines={1}
                        className="text-lg font-semibold text-white"
                    >
                        {title}
                    </Text>

                    {subtitle ? (
                        <Text
                            numberOfLines={1}
                            className="text-xs text-gray-300 mt-0.5"
                        >
                            {subtitle}
                        </Text>
                    ) : null}
                </View>

                <Pressable
                    onPress={() => setShowOptions(true)}
                    style={({ pressed }) => ({
                        opacity: pressed ? 0.7 : 1,
                    })}
                    className="flex-row items-center gap-1.5 bg-blue-700 px-2.5 py-1 rounded-full border border-blue-600/50 mx-2"
                >
                    <Text className="text-white font-semibold">
                        {obraSeleccionada.rol}
                    </Text>

                    <Text className="text-white font-bold">•</Text>

                    <Text className="text-white">
                        {obraSeleccionada.nombre}
                    </Text>
                </Pressable>
            </SafeAreaView>

            <EneModal
                visible={showOptions}
                onClose={() => setShowOptions(false)}
                title="Cambiar Obra Activa"
            >
                <Text className="text-sm text-slate-500 mt-2">
                    Seleccione con qué obra y rol desea operar en esta sesión
                    sin reiniciar sesión:
                </Text>

                <View className="gap-2 mt-2">
                    {obras.map((obra) => {
                        const isActive =
                            obraSeleccionada.nombre === obra.nombre;

                        return (
                            <Pressable
                                key={`${obra.nombre}-${obra.rol}`}
                                onPress={() => {}}
                                style={({ pressed }) => ({
                                    opacity: pressed ? 0.8 : 1,
                                })}
                                className={`flex-row items-center justify-between rounded-xl border p-2.5 my-1 ${
                                    isActive
                                        ? "border-blue-500 bg-blue-50"
                                        : "border-slate-200 bg-slate-50"
                                }`}
                            >
                                <View className="flex-1">
                                    <Text
                                        className={`text-xs font-bold uppercase tracking-wider ${
                                            isActive
                                                ? "text-blue-700"
                                                : "text-slate-400"
                                        }`}
                                    >
                                        {obra.rol}
                                    </Text>

                                    <Text
                                        className={`text-xs font-bold ${
                                            isActive
                                                ? "text-blue-950"
                                                : "text-slate-800"
                                        }`}
                                    >
                                        {obra.nombre}
                                    </Text>
                                </View>

                                {isActive ? (
                                    <View className="h-5 w-5 items-center justify-center rounded-full bg-blue-600">
                                        <TickCircle
                                            size={14}
                                            color="#ffffff"
                                            variant="Bold"
                                        />
                                    </View>
                                ) : (
                                    <Text className="text-xs font-medium text-slate-400">
                                        Elegir
                                    </Text>
                                )}
                            </Pressable>
                        );
                    })}
                </View>
            </EneModal>
        </>
    );
}