import { router } from "expo-router";
import { ArrowLeft2 } from "iconsax-react-native";
import { ComponentProps } from "react";
import { Pressable, View, useWindowDimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ResponsiveSafeAreaViewProps
  extends ComponentProps<typeof SafeAreaView> {
  className?: string;
  backUrl?: string;
}

export function ResponsiveSafeAreaView({
  className = "",
  backUrl,
  children,
  ...props
}: ResponsiveSafeAreaViewProps) {
  const { width } = useWindowDimensions();

  const isDesktop = width >= 768;

  const responsiveClasses = isDesktop
    ? "pt-6 px-10 pb-4"
    : "p-3";

  return (
    <View  className={`flex-1 bg-white ${responsiveClasses} ${className}`}>
      {isDesktop && backUrl && (
        <Pressable
          onPress={() => router.push(backUrl as any)}
          className="pt-4 pl-2 self-start"
        >
          <ArrowLeft2
            size={30}
            color="black"
            variant="Broken"
          />
        </Pressable>
      )}

     
        {children}
    </View>
  );
}