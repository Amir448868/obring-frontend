import { Ionicons } from "@expo/vector-icons";
import { NativeStackHeaderProps, router } from "expo-router";
import { LogoutCurve, TickCircle } from "iconsax-react-native";
import { useState } from "react";
import {
    Pressable,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { clearAuthStorage, useAuth } from "../app/context/AuthContext";
import { useUser } from "../app/context/UserContext";
import { serverFetch } from "../base/utils/utils";
import { API_AUTH_URL } from "../config";
import EneModal from "./EneModal";

export default function StackHeader({
    title,
    subtitle,
    props,
}: {
    title: string;
    subtitle: string;
    props: NativeStackHeaderProps;
}) {
    const [showOptions, setShowOptions] = useState(false);
    const [showLogout, setShowLogout] = useState(false);
    const { currentObra, obras, setCurrentObra} = useUser();
    const {user} = useAuth();
    const {updateUserInfo} = useAuth();
    const [loading , setLoading] = useState(false);

    console.log("StackHeader - user:", user);

    const handleLogout = async () => {
        setLoading(true);
        try {
            const response = await serverFetch(
                "/logout",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                },
                true,
                API_AUTH_URL
            );
    
            console.log("Logout response:", response.status, response.ok);
    
        } catch (error) {
            console.error("Error en logout:", error);
        } finally {
            setLoading(false);
            setShowLogout(false);
            await clearAuthStorage();
            updateUserInfo(null);
            router.replace("/login");
        }
    };

    return (
        <>
            <SafeAreaView
                edges={["top"]}
                className="flex-row items-center bg-blue-900 border-b border-blue-700 rounded-b-lg  pb-2"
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

                {/* Título + usuario */}
                <View className="flex-1 min-w-0 px-2">
                    <Text
                        numberOfLines={1}
                        className="text-lg font-semibold text-white"
                    >
                        {title}
                    </Text>

                    <Text
                        numberOfLines={1}
                        className="text-xs text-gray-300 mt-0.5"
                    >
                        {user?.username}
                    </Text>
                </View>

                {/* Obra */}
                {currentObra && (
                    <Pressable
                        onPress={() => setShowOptions(true)}
                        style={({ pressed }) => ({
                            opacity: pressed ? 0.7 : 1,
                        })}
                        className="max-w-36 shrink-0 flex-row items-center bg-blue-700 px-2.5 py-1 rounded-full border border-blue-600/50 mx-1.5"
                    >
                        <Text
                            numberOfLines={1}
                            ellipsizeMode="tail"
                            className="text-xs text-white font-semibold"
                        >
                            {currentObra.descripcion}
                        </Text>
                    </Pressable>
                )}

                {/* Logout */}
                <Pressable
                    onPress={() => setShowLogout(true)}
                    hitSlop={8}
                    style={({ pressed }) => ({
                        opacity: pressed ? 0.7 : 1,
                    })}
                    className="h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-800 border border-blue-700 mx-2"
                >
                    <LogoutCurve
                        size={22}
                        color="#ffffff"
                        variant="Broken"
                    />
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
                        const isActive = currentObra.descripcion === obra.descripcion;

                        return (
                            <Pressable
                                key={`${obra.id}-${obra.descripcion}`}
                                onPress={() => {
                                    setCurrentObra(obra);
                                    setShowOptions(false);
                                    router.push("/");
                                }}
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
                                        {obra.descripcion}
                                    </Text>

                                    {/* <Text
                                        className={`text-xs font-bold ${
                                            isActive
                                                ? "text-blue-950"
                                                : "text-slate-800"
                                        }`}
                                    >
                                        {obra.nombre}
                                    </Text> */}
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
            <EneModal
                visible={showLogout}
                onClose={() => setShowLogout(false)}
                title="Cerrar Sesión"
            >
                <Text className="text-sm text-slate-500 mt-1">
                    ¿Está seguro que desea cerrar sesión?
                </Text>

                <View className="flex-row justify-end gap-2 mt-4">
                    <Pressable
                        onPress={() => setShowLogout(false)}
                        className="px-4 py-2 rounded-lg bg-gray-200"
                    >
                        <Text className="text-gray-700">Cancelar</Text>
                    </Pressable>

                    <Pressable
                        onPress={() => {
                           handleLogout();
                        }}
                        className="px-4 py-2 rounded-lg bg-red-600"
                        disabled={loading}
                    >
                        <Text className="text-white">Cerrar Sesión</Text>
                    </Pressable>
                </View>

            </EneModal>
        </>
    );
}