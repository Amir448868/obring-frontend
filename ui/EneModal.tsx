import { CloseCircle } from "iconsax-react-native";
import { ReactNode } from "react";
import {
  Modal,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";

interface EneModalProps {
  visible: boolean;
  onClose: () => void;
  children: ReactNode;
  title: string;
}

export default function EneModal({
  visible,
  title,
  onClose,
  children,
}: EneModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable
        className="flex-1 items-center justify-center bg-black/50"
        onPress={onClose}
      >
        {/* Contenedor principal */}
        <Pressable
          onPress={(e) => e.stopPropagation()}
          className="w-[92%] sm:w-[80%] max-w-[700px] max-h-[90%] rounded-2xl bg-white p-4 border border-slate-200 shadow-2xl"
        >
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              gap: 10,
              paddingBottom: 2,
            }}
          >
            {/* Header */}
            <View className="flex-row items-center justify-between border-b border-slate-100 pb-2">
              <Text className="text-base font-bold text-slate-900">
                {title}
              </Text>

              <Pressable
                onPress={onClose}
                className="p-1 active:opacity-60"
                hitSlop={8}
              >
                <CloseCircle
                  size={20}
                  color="#94a3b8"
                  variant="Linear"
                />
              </Pressable>
            </View>

            {children}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}