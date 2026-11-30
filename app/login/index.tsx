
import { router } from "expo-router";
import {
  Eye,
  EyeSlash,
  Lock,
  UserTag
} from "iconsax-react-native";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useAuth } from "../context/AuthContext";


export default function LoginScreen() {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const { login } = useAuth();

  const passwordRef = useRef<TextInput>(null);

  const isButtonDisabled =
    !username.trim() || password.length < 3;

  const navigateToPassRecovery = () => {
    router.push("/password-recovery");
  };

  const handleLogin = async () => {
    if (!username.trim() || !password.trim()) {
      setErrorMessage("Por favor, completa todos los campos.");
      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      const response = await login(username, password);

      if (response.errores) {
        setErrorMessage(
          response.errores[0]?.mensaje || "Error durante login"
        );
        setLoading(false);
        return;
      } else {
        router.push("/(tabs)");
      }

    } catch (error) {
      console.error("Error durante login:", error);
      setErrorMessage("Error durante login");
      setLoading(false);
    }finally{
      setLoading(false);

    }

  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-white"
    >
      <View className="flex-1 bg-white">
        <ScrollView
          contentContainerClassName="flex-grow justify-center px-5 py-8 sm:px-8"
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          keyboardDismissMode={
            Platform.OS === "ios" ? "interactive" : "on-drag"
          }
        >
          <View className="w-full items-center">
            <View className="w-full max-w-xl">

              {/* Header */}
              <View className="mb-8 items-center">
              
                <Image
                  source={require("../../assets/images/grupo-gagliardo.webp")}
                  style={{ width: 200, height: 200, resizeMode: "contain" }}
                />

              

                {/* <Text className="mt-1 text-center text-base text-gray-500">
                  Sistema de registro de gastos de obra
                </Text> */}
              </View>

              {/* Formulario */}
              <View className="w-full">

                {/* Usuario */}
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
                    autoComplete="username"
                    textContentType="username"
                    testID="username-input"
                    returnKeyType="next"
                    blurOnSubmit={false}
                    onSubmitEditing={() => {
                      passwordRef.current?.focus();
                    }}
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
                    autoCapitalize="none"
                    autoCorrect={false}
                    autoComplete="password"
                    textContentType="password"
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
                    onPress={() => setShowPassword((prev) => !prev)}
                    hitSlop={8}
                    activeOpacity={0.7}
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
                  activeOpacity={0.7}
                >
                  <Text className="text-sm text-blue-600">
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
                  activeOpacity={0.8}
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
    </KeyboardAvoidingView>
  );
}
