import { router } from "expo-router";
import { ArrowLeft, ArrowRight, Receipt1 } from "iconsax-react-native";
import { Text, TouchableOpacity, View } from "react-native";
import EnePicker from "../../ui/EnePicker";

export default function SelectObraScreen() {
    return (

        <View className="flex-1  p-6 bg-gradient-to-b from-blue-900 to-slate-900">
            {/* Encabezado */}

            <TouchableOpacity
                className={"mb-2 items-center  justify-center rounded-xl p-3 self-start "}
                onPress={() => router.push("/login")}
            >
                <View className="flex-row justify-center items-center gap-2">
                    <ArrowLeft size={20} color="#60a5fa" variant="Broken" />
                    <Text className="text-base font-bold text-blue-400">
                        Volver
                    </Text>
                </View>

            </TouchableOpacity>

            <View className="flex-1 justify-center">
                <View className="flex justify-center items-center mb-8">

                    <View className="bg-blue-600 rounded-3xl p-4 shadow-lg mb-4">
                        <Receipt1 size={48} color="white" variant="Broken" />
                    </View>

                    <Text className="text-3xl font-bold text-white">
                        Grupo Gagliardo
                    </Text>

                    <Text className="mt-1 text-base text-gray-300">
                        Selección de Obra y Rol Activo
                    </Text>
                </View>

                <View className="bg-slate-900 p-4 rounded-xl border-2 border-slate-700">
                    <Text className="text-gray-300 font-semibold uppercase text-[12px]">Obras y roles disponibles</Text>
                    <EnePicker
                        className=" rounded-xl"
                        color="#334155"
                        items={[
                            { value: "1", label: "1" },
                            { value: "2", label: "2" },
                            { value: "3", label: "3" },

                        ]}
                        onValueChange={() => { }}
                    >

                    </EnePicker>

                    {/* Botón */}
                    <TouchableOpacity
                        className={`mb-2 flex-row items-center justify-center rounded-xl p-3 bg-emerald-600 gap-2`}
                        onPress={() => { }}
                        testID="login-button"
                    >


                        <Text className="text-base font-bold text-white">
                            Continuar
                        </Text>
                        <ArrowRight size={24} color="white" variant="Broken" />




                    </TouchableOpacity>
                </View>
            </View>




        </View>
    )
}
