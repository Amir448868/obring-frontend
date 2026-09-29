import { ArrowDown2, TickCircle } from "iconsax-react-native";
import { useState } from "react";
import {
  Modal,
  Pressable,
  Text,
  View,
} from "react-native";

type TimeFilter = "todos" | "dia" | "semana" | "mes";

type StatusFilter =
  | "todos"
  | "Borrador"
  | "Pendiente"
  | "Aprobado"
  | "Rechazado"
  | "Enviado a ERP";

const timeOptions: {
  value: TimeFilter;
  label: string;
}[] = [
  { value: "todos", label: "Todos" },
  { value: "dia", label: "Día" },
  { value: "semana", label: "Semana" },
  { value: "mes", label: "Mes" },
];

const statusOptions = [
  {
    value: "todos",
    label: "Todos los estados",
    color: null,
  },
  {
    value: "Borrador",
    label: "Borrador",
    color: "#f59e0b",
  },
  {
    value: "Pendiente",
    label: "Pendiente de aprobación",
    color: "#d97706",
  },
  {
    value: "Aprobado",
    label: "Aprobado",
    color: "#059669",
  },
  {
    value: "Rechazado",
    label: "Rechazado",
    color: "#dc2626",
  },
  {
    value: "Enviado a ERP",
    label: "Enviado a ERP",
    color: "#9333ea",
  },
] as const;

export function TicketFilters() {
  const [timeFilter, setTimeFilter] =
    useState<TimeFilter>("todos");

  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>("todos");

  const [statusDropdownOpen, setStatusDropdownOpen] =
    useState(false);

  const selectedStatus =
    statusOptions.find(
      (option) => option.value === statusFilter
    ) ?? statusOptions[0];

  return (
    <>
      <View className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
        
        <View className="flex-row items-center justify-between">
          <Text className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Período
          </Text>

          <View className="flex-row rounded-xl border border-slate-200 bg-slate-100 p-1">
            {timeOptions.map((option) => {
              const selected = timeFilter === option.value;

              return (
                <Pressable
                  key={option.value}
                  onPress={() => setTimeFilter(option.value)}
                  className={`min-w-[46px] items-center rounded-lg px-2.5 py-1.5 ${
                    selected
                      ? "bg-blue-600 shadow-sm"
                      : "bg-transparent"
                  }`}
                >
                  <Text
                    className={`text-xs font-semibold ${
                      selected
                        ? "text-white"
                        : "text-slate-600"
                    }`}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View className="my-3 h-px bg-slate-100" />

        <View className="flex-row items-center justify-between">
          <Text className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Estado
          </Text>

          <Pressable
            onPress={() => setStatusDropdownOpen(true)}
            className=" flex-row items-center justify-end rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
          >
            {selectedStatus.color && (
              <View
                className="mr-2 h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: selectedStatus.color,
                }}
              />
            )}

            <Text
              numberOfLines={1}
              className="max-w-[125px] text-xs font-semibold text-slate-700"
            >
              {selectedStatus.label}
            </Text>

            <ArrowDown2
              size={13}
              color="#64748b"
              variant="Linear"
              className="ml-2"
            />
          </Pressable>
        </View>
      </View>

      <Modal
        visible={statusDropdownOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setStatusDropdownOpen(false)}
      >
        <Pressable
          className="flex-1 bg-slate-950/25"
          onPress={() => setStatusDropdownOpen(false)}
        >
          <View className="absolute right-4 top-32 w-[230px] overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xl">
            {statusOptions.map((option) => {
              const selected =
                statusFilter === option.value;

              return (
                <Pressable
                  key={option.value}
                  onPress={() => {
                    setStatusFilter(
                      option.value as StatusFilter
                    );
                    setStatusDropdownOpen(false);
                  }}
                  className={`flex-row items-center justify-between rounded-xl px-3 py-2.5 ${
                    selected
                      ? "bg-blue-50"
                      : "bg-transparent"
                  }`}
                >
                  <View className="flex-1 flex-row items-center">
                    {option.color ? (
                      <View
                        className="mr-2.5 h-2.5 w-2.5 rounded-full"
                        style={{
                          backgroundColor: option.color,
                        }}
                      />
                    ) : (
                      <View className="mr-2.5 h-2.5 w-2.5" />
                    )}

                    <Text
                      numberOfLines={1}
                      className={`flex-1 text-xs ${
                        selected
                          ? "font-bold text-blue-700"
                          : "font-medium text-slate-700"
                      }`}
                    >
                      {option.label}
                    </Text>
                  </View>

                  {selected && (
                    <TickCircle
                      size={17}
                      color="#2563eb"
                      variant="Bold"
                      className="ml-2"
                    />
                  )}
                </Pressable>
              );
            })}
          </View>
        </Pressable>
      </Modal>
    </>
  );
}
