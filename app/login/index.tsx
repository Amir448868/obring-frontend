import { router } from "expo-router";
import { Eye, EyeSlash, Lock, Receipt1, UserTag } from "iconsax-react-native";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";

export default function LoginLayout() {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [isButtonDisabled, setIsButtonDisabled] = useState<boolean>(true);

  const passwordRef = useRef<TextInput>(null);

  const navigateToPassRecovery = () => {
    router.push("/password-recovery");
  };

  useEffect(() => {
    setIsButtonDisabled(!username.trim() || password.length < 3);
  }, [username, password]);

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      setErrorMessage("Por favor, completa todos los campos.");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {

    //   const response = await post("login", { username, password });

    //   if (response.error) {
    //     setErrorMessage("Error durante el login");
    //     setLoading(false);
    //   }
      router.push("/(tabs)")

    } catch (error: any) {
      setErrorMessage("Error durante login");
      setLoading(false);
    }
  };

  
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
            <View className="w-full max-w-[500px]"> 
              <View className="mb-8 items-center">
                <View className="mb-4 rounded-3xl bg-blue-600 p-4">
                  <Receipt1
                    size={48}
                    color="white"
                    variant="Broken"
                  />
                </View>

                <Text className="text-center text-3xl font-bold text-gray-900">
                  Grupo Gagliardo
                </Text>

                <Text className="mt-1 text-center text-base text-gray-500">
                  Sistema de registro de gastos de obra
                </Text>
              </View>

              <View className="w-full">
                <Text className="mb-2 text-sm font-semibold uppercase text-gray-500">
                  Usuario
                </Text>

                <View className="mb-5 min-h-14 flex-row items-center rounded-xl border border-gray-200 bg-gray-50 px-3">
                  <UserTag
                    variant="Broken"
                    size={22}
                    color="#64748b"
                  />

                  <TextInput
                    className="flex-1 px-3 py-3 text-base text-gray-900"
                    placeholder="Ingresa tu usuario"
                    placeholderTextColor="#9ca3af"
                    value={username}
                    onChangeText={setUsername}
                    autoCapitalize="none"
                    autoCorrect={false}
                    testID="username-input"
                    onSubmitEditing={() =>
                      passwordRef.current?.focus()
                    }
                    returnKeyType="next"
                  />
                </View>

                {/* Contraseña */}
                <Text className="mb-2 text-sm font-semibold uppercase text-gray-500">
                  Contraseña
                </Text>

                <View className="mb-5 min-h-14 flex-row items-center rounded-xl border border-gray-200 bg-gray-50 px-3">
                  <Lock
                    size={22}
                    color="#64748b"
                    variant="Broken"
                  />

                  <TextInput
                    ref={passwordRef}
                    className="flex-1 px-3 py-3 text-base text-gray-900"
                    placeholder="Ingresa tu contraseña"
                    placeholderTextColor="#9ca3af"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry={!showPassword}
                    testID="password-input"
                    returnKeyType="done"
                    onSubmitEditing={() => {
                      Keyboard.dismiss();

                      if (!isButtonDisabled && !loading) {
                        handleLogin();
                      }
                    }}
                  />

                  <TouchableOpacity
                    className="ml-1 p-2"
                    onPress={() => setShowPassword(!showPassword)}
                    hitSlop={8}
                  >
                    {showPassword ? (
                      <EyeSlash
                        size={22}
                        variant="Broken"
                        color="#64748b"
                      />
                    ) : (
                      <Eye
                        size={22}
                        variant="Broken"
                        color="#64748b"
                      />
                    )}
                  </TouchableOpacity>
                </View>

                {/* Error */}
                {!!errorMessage && (
                  <Text className="mb-4 text-center text-sm text-red-500">
                    {errorMessage}
                  </Text>
                )}

                {/* Recuperar contraseña */}
                <TouchableOpacity
                  className="mb-5 self-end py-1"
                  onPress={navigateToPassRecovery}
                  hitSlop={5}
                >
                  <Text className="text-sm text-[#007AFF]">
                    ¿Olvidaste tu contraseña?
                  </Text>
                </TouchableOpacity>

                {/* Botón */}
                <TouchableOpacity
                  className={`min-h-12 items-center justify-center rounded-xl px-4 py-3 ${
                    isButtonDisabled || loading
                      ? "bg-blue-400"
                      : "bg-blue-600"
                  }`}
                  onPress={handleLogin}
                  disabled={isButtonDisabled || loading}
                  testID="login-button"
                >
                  {loading ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <Text className="text-base font-bold text-white">
                      Iniciar sesión
                    </Text>
                  )}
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