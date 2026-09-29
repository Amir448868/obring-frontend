import { Ionicons } from "@expo/vector-icons";
import { NativeStackHeaderProps } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

export default function StackHeadear({
    title,
    subtitle,
    props,
}: {
    title: string;
    subtitle: string;
    props: NativeStackHeaderProps;
}) {
    return (
        <View
             className="
                h-[55px]
                flex-row
                items-center
                px-5
                bg-blue-600
                border-b
                border-blue-700
                rounded-b-lg
            "
        
        >
            {props.back && (
                <TouchableOpacity
                    onPress={() => props.navigation.goBack()}
                    activeOpacity={0.7}
                    className="
                        w-10
                        h-10
                        rounded-full
                        justify-center
                        mr-2
                    "
                >
                    <Ionicons
                        name="chevron-back"
                        size={25}
                        color="white" 
                    />
                </TouchableOpacity>
            )}

            <View className="flex-1">
                <Text
                    className="
                        text-[17px]
                        font-semibold
                        text-white
                    " 
                >
                    {title}
                </Text>

                <Text
                    className="
                        text-xs
                        text-gray-300
                        mt-0.5
                    " 
                >
                    {subtitle}
                </Text>
            </View>
        </View>
    );
}