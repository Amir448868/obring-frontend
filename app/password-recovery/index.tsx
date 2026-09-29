import { router } from "expo-router";
import { ArrowLeft, DirectboxNotif, Key } from "iconsax-react-native";
import { useState } from "react";
import { ActivityIndicator, Keyboard, KeyboardAvoidingView, Platform, ScrollView, Text, TextInput, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native";

export default function PasswoeRecoveryScreen() {

  const [loading, setLoading] = useState<boolean>(false);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-white"
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View className="flex-1 bg-white">
          <ScrollView
            contentContainerClassName="flex-grow justify-center px-5 py-8 sm:px-8"
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View className="w-full items-center">
              <View className="w-full max-w-[520px]">
                {/* Encabezado */}
                <View className="mb-8 items-center">
                  <View className="mb-4 rounded-3xl bg-blue-600 p-4">
                    <Key
                      size={48}
                      color="white"
                      variant="Broken"
                    />
                  </View>

                  <Text className="text-center text-3xl font-bold text-gray-900">
                    Recuperar contraseña
                  </Text>

                  <Text className="mt-1 text-center text-base text-gray-500">
                    Reestablecimiento de credenciales
                  </Text>

                  <Text className="mt-3 text-center text-sm leading-5 text-gray-500">
                    Ingrese su correo electrónico registrado. Si existe,
                    recibirá un enlace válido por tiempo limitado.
                  </Text>
                </View>

                {/* Formulario */}
                <View className="w-full">
                  <Text className="mb-2 text-sm font-semibold uppercase text-gray-500">
                    Correo electrónico
                  </Text>

                  <View className="mb-5 min-h-14 flex-row items-center rounded-xl border border-gray-200 bg-gray-50 px-3">
                    <DirectboxNotif
                      variant="Broken"
                      size={22}
                      color="#64748b"
                    />

                    <TextInput
                      className="flex-1 px-3 py-3 text-base text-gray-900"
                      placeholder="Ingresa tu email"
                      placeholderTextColor="#9ca3af"
                      autoCapitalize="none"
                      autoCorrect={false}
                      keyboardType="email-address"
                      testID="email-input"
                      returnKeyType="done"
                    />
                  </View>

                  {/* Enviar enlace */}
                  <TouchableOpacity
                    className="mb-2 min-h-12 items-center justify-center rounded-xl bg-blue-600 px-4 py-3"
                    onPress={() => { }}
                    testID="login-button"
                    disabled={loading}
                  >
                    {loading ? (
                      <ActivityIndicator color="#fff" />
                    ) : (
                      <Text className="text-base font-bold text-white">
                        Enviar enlace
                      </Text>
                    )}
                  </TouchableOpacity>

                  {/* Volver */}
                  <TouchableOpacity
                    className="min-h-12 items-center justify-center rounded-xl px-4 py-3"
                    onPress={() => router.push("/login")}
                    disabled={loading}
                  >
                    <View className="flex-row items-center justify-center gap-2">
                      <ArrowLeft
                        size={22}
                        color="#60a5fa"
                        variant="Broken"
                      />

                      <Text className="text-base font-bold text-blue-400">
                        Volver al login
                      </Text>
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </ScrollView>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );


}
