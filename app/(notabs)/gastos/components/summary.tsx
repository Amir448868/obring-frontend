import { Chart21 } from "iconsax-react-native";
import { Text, View } from "react-native";

interface SummaryProps {
  periodName?: string;
  totalAmount?: string;
  totalCount?: number;
  pendingAmount?: string;
  pendingCount?: number;
}

export function Summary({
  periodName = "Todos",
  totalAmount = "$ 283.450,00",
  totalCount = 6,
  pendingAmount = "$ 63.000,00",
  pendingCount = 2,
}: SummaryProps) {
  return (
    <View className="rounded-2xl border border-gray-100  p-4 ">
      {/* Header */}
      <View className="flex-row items-center justify-between border-b border-blue-100 pb-1.5">
        <View className="flex-row items-center">
          <Chart21
            size={14}
            color="#2563eb"
            variant="Bold"
          />

          <Text className="ml-1.5  font-semibold ">
            Resumen de Gastos
          </Text>
        </View>

        {/* <View className="rounded-full bg-blue-100 px-2 py-0.5">
          <Text className=" font-semibold text-blue-700">
            {periodName}
          </Text>
        </View> */}
      </View>

      {/* Totales */}
      <View className="mt-4 flex-row">
        {/* Total período */}
        <View className="flex-1 border-r border-blue-100 pr-4">
          <Text className="text-sm font-semibold uppercase text-slate-500">
            Total Período
          </Text>

          <Text className="mt-0.5 text-lg font-extrabold text-slate-800">
            {totalAmount}
          </Text>

          <Text className="text-xs text-slate-500">
            {totalCount} comprobantes
          </Text>
        </View>

        {/* Pendiente */}
        <View className="flex-1 pl-4">
          <Text className="text-sm font-semibold uppercase text-amber-600">
            Pendiente Rendir
          </Text>

          <Text className="mt-0.5 text-lg font-extrabold text-amber-600">
            {pendingAmount}
          </Text>

          <Text className="text-xs text-amber-600/70">
            {pendingCount} comprobantes
          </Text>
        </View>
      </View>
    </View>
  );
}