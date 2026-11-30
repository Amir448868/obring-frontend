
import { router, Stack } from 'expo-router';
import { Add, ArrowLeft2, TickCircle } from 'iconsax-react-native';
import { forwardRef, useEffect, useRef } from 'react';
import { Animated, Easing, Text, TouchableOpacity, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

const CircleBase = forwardRef<any, any>(({ collapsable, ...props }, ref) => (
    <Circle ref={ref} {...props} />
));
const PathBase = forwardRef<any, any>(({ collapsable, ...props }, ref) => (
    <Path ref={ref} {...props} />
));

const AnimatedCircle = Animated.createAnimatedComponent(CircleBase);
const AnimatedPath = Animated.createAnimatedComponent(PathBase);

const CIRCLE_LEN = 2 * Math.PI * 24; // ≈ 150.8 (r = 24)
const CHECK_LEN = 36; // largo aproximado del tilde

export default function OcrStepSuccess() {
    const badge = useRef(new Animated.Value(0)).current;   // aparición del badge
    const draw = useRef(new Animated.Value(0)).current;    // trazo círculo + tilde
    const settle = useRef(new Animated.Value(0)).current;  // verde -> claro
    const content = useRef(new Animated.Value(0)).current; // texto y botones

    useEffect(() => {
        Animated.sequence([
            Animated.timing(badge, {
                toValue: 1,
                duration: 300,
                easing: Easing.out(Easing.back(1.5)),
                useNativeDriver: false,
            }),
            Animated.timing(draw, {
                toValue: 1,
                duration: 700,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: false,
            }),
            Animated.delay(300),
            Animated.parallel([
                Animated.timing(settle, {
                    toValue: 1,
                    duration: 700,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: false,
                }),
                Animated.timing(content, {
                    toValue: 1,
                    duration: 700,
                    delay: 200,
                    easing: Easing.out(Easing.cubic),
                    useNativeDriver: false,
                }),
            ]),
        ]).start();
    }, [badge, draw, settle, content]);

    // Fondo
    const backgroundColor = settle.interpolate({
        inputRange: [0, 1],
        outputRange: ['#10b981', '#f8fafc'], // emerald-500 -> slate-50
    });

    // Badge
    const badgeScale = badge.interpolate({ inputRange: [0, 1], outputRange: [0.6, 1] });
    const badgeBg = settle.interpolate({
        inputRange: [0, 1],
        outputRange: ['rgba(255,255,255,0.2)', '#d1fae5'], // -> emerald-100
    });
    const badgeBorder = settle.interpolate({
        inputRange: [0, 1],
        outputRange: ['rgba(255,255,255,0.4)', '#a7f3d0'], // -> emerald-200
    });
    const strokeColor = settle.interpolate({
        inputRange: [0, 1],
        outputRange: ['#ffffff', '#059669'], // blanco -> emerald-600
    });

    // Trazo: primero el círculo, después el tilde
    const circleOffset = draw.interpolate({
        inputRange: [0, 0.65],
        outputRange: [CIRCLE_LEN, 0],
        extrapolate: 'clamp',
    });
    const checkOffset = draw.interpolate({
        inputRange: [0.5, 1],
        outputRange: [CHECK_LEN, 0],
        extrapolate: 'clamp',
    });

    // Contenido
    const contentTranslateY = content.interpolate({ inputRange: [0, 1], outputRange: [16, 0] });

    const handleGoHome = () => router.replace('/(notabs)/gastos');
    const handleAddAnotherExpense = () => router.replace('/(notabs)/gastos?openAddExpense=true');

    return (
        <>
            <Stack.Screen options={{ headerShown: false }} />

            <Animated.View
                style={{
                    backgroundColor,
                    height: '100%',
                    justifyContent: 'center',
                    alignItems: 'center',
                    paddingHorizontal: 24,
                }}
            >
                <View className="w-full max-w-md items-center">
                    {/* Badge animado */}
                    <Animated.View
                        style={{
                            width: 96,
                            height: 96,
                            borderRadius: 48,
                            borderWidth: 1,
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginBottom: 24,
                            opacity: badge,
                            transform: [{ scale: badgeScale }],
                            backgroundColor: badgeBg,
                            borderColor: badgeBorder,
                        }}
                    >
                        <Svg width={64} height={64} viewBox="0 0 52 52">
                            <AnimatedCircle
                                cx={26}
                                cy={26}
                                r={24}
                                fill="none"
                                stroke={strokeColor}
                                strokeWidth={3}
                                strokeLinecap="round"
                                strokeDasharray={CIRCLE_LEN}
                                strokeDashoffset={circleOffset}
                                
                            />
                            <AnimatedPath
                                d="M14.5 27.2l7.5 7.5 16-16.5"
                                fill="none"
                                stroke={strokeColor}
                                strokeWidth={3}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeDasharray={CHECK_LEN}
                                strokeDashoffset={checkOffset}
                            />
                        </Svg>
                    </Animated.View>

                    {/* Contenido que sube con fade */}
                    <Animated.View
                        style={{
                            width: '100%',
                            alignItems: 'center',
                            opacity: content,
                            transform: [{ translateY: contentTranslateY }],
                        }}
                    >
                        <Text className="text-center text-xl font-bold text-slate-900">
                            Gasto registrado con éxito
                        </Text>

                        <Text className="mt-3 max-w-sm text-center text-sm leading-5 text-slate-600">
                            La transacción quedó registrada y se encuentra en estado{' '}
                            <Text className="font-semibold text-amber-600">
                                "Pendiente de aprobación"
                            </Text>
                            .
                        </Text>

                        <View className="mt-5 w-full flex-row items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-3">
                            <TickCircle size={20} color="#059669" variant="Bold" />
                            <Text className="ml-2 text-sm font-medium text-slate-700">
                                Comprobante asociado correctamente
                            </Text>
                        </View>

                        <View className="mt-7 w-full gap-3">
                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={handleAddAnotherExpense}
                                className="w-full flex-row items-center justify-center rounded-xl bg-blue-600 px-4 py-3"
                            >
                                <Add size={20} color="#ffffff" variant="Linear" />
                                <Text className="ml-2 text-sm font-semibold text-white">
                                    Volver a cargar un gasto
                                </Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                activeOpacity={0.8}
                                onPress={handleGoHome}
                                className="w-full flex-row items-center justify-center rounded-xl bg-slate-200 px-4 py-3"
                            >
                                <ArrowLeft2 size={20} color="#334155" variant="Linear" />
                                <Text className="ml-2 text-sm font-semibold text-slate-700">
                                    Volver a Mis Gastos
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </Animated.View>
                </View>
            </Animated.View>
        </>
    );
}