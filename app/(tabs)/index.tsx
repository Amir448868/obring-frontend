import { useRouter } from "expo-router";
import {
  ArrowRight2,
  ClipboardTick,
  Drop,
  ReceiptText,
} from "iconsax-react-native";
import { useState } from "react";
import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  const router = useRouter();

  const [showSupervisorGastos, setShowSupervisorGastos] = useState(false);

  const navigateTo = (route: string) => {
    if (route === "gastos") {
      router.push("/(notabs)/gastos");
    } else if (route === "supervisor-gastos") {
      router.push("/(notabs)/control-gastos");
    } else if (route === "agua") {
      router.push("/(notabs)/agua");
    }
  };

  type MenuCardProps = {
    title: string;
    icon: React.ReactNode;
    iconBoxClass: string;
    onPress: () => void;
  };

  const MenuCard = ({
    title,
    icon,
    iconBoxClass,
    onPress,
  }: MenuCardProps) => (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      className="w-[48%] md:w-56 aspect-square bg-white p-4 rounded-2xl border border-slate-200 shadow-sm justify-between active:scale-95"
    >
      <View className="flex-row items-center justify-between">
        <View
          className={`py-2 px-4 rounded-xl border items-center justify-center shadow-sm ${iconBoxClass}`}
        >
          {icon}
        </View>

        <ArrowRight2
          size={20}
          color="#cbd5e1"
          variant="Linear"
        />
      </View>

      <Text className="pt-2 font-bold text-slate-900 text-base tracking-tight">
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <ScrollView
      className="flex-1 bg-slate-50"
      contentContainerClassName="p-4 pt-12 md:pt-8 items-center"
    >
      <View className="w-full max-w-3xl">
        <View className="flex-row flex-wrap gap-3 pt-2 justify-between md:justify-start">
          <MenuCard
            title="Mis gastos"
            icon={
              <ReceiptText
                size={30}
                color="#1e3a8a"
                variant="Bold"
              />
            }
            iconBoxClass="bg-blue-50 border-blue-100"
            onPress={() => navigateTo("gastos")}
          />

          {/* {showSupervisorGastos && ( */}
            <MenuCard
              title="Control de gastos"
              icon={
                <ClipboardTick
                  size={30}
                  color="#047857"
                  variant="Bold"
                />
              }
              iconBoxClass="bg-emerald-50 border-emerald-100"
              onPress={() => navigateTo("supervisor-gastos")}
            />
          {/* )} */}

          <MenuCard
            title="Control del agua"
            icon={
              <Drop
                size={30}
                color="#0284c7"
                variant="Bold"
              />
            }
            iconBoxClass="bg-sky-50 border-sky-100"
            onPress={() => navigateTo("agua")}
          />
        </View>
      </View>
    </ScrollView>
  );
}