import { Stack, Tabs } from "expo-router";
import { Home, Logout, Receipt } from "iconsax-react-native";
import { useWindowDimensions, View } from "react-native";
import GastosStackHeader from "../../ui/GastosStackHeader";

export default function TabLayout() {



  const colorTabIcon = (focused: boolean) => {
    // return focused ? '#f3f4f6' : '#d4d2d2';
    return focused ? "black" : "black"
  };

  const sizeTabIcon = (focused: boolean) => {
    return focused ? 26 : 24;
  };

  const variantTabIcon = (focused: boolean) => {
    return focused ? "Bold" : "Broken";
  };

  const { width } = useWindowDimensions();

  const isDesktop = width >= 768;


  return (
    <>

      <Tabs
        screenOptions={{
          tabBarStyle: {
            backgroundColor: "rgba(255, 255, 255, 0.90)",
            height: 50,
            width: isDesktop ? "50%" : "auto",
            marginHorizontal: isDesktop ? "auto" :12,
            borderRadius: 20,

            position: "absolute",
            bottom: 30,
            left: 0,
            right: 0,

            borderTopWidth: 0,
            borderWidth: 1,
            borderColor: "rgba(0, 0, 0, 0.05)",

            shadowColor: "#000",
            shadowOffset: {
              width: 0,
              height: 3,
            },
            shadowOpacity: 0.5,
            shadowRadius: 12,

            elevation: 6,
          },
          headerStyle: { backgroundColor: "blue" },
          headerTintColor: 'white',
          tabBarActiveTintColor: 'white',
          tabBarInactiveTintColor: '#d4d2d2',


        }}


      >

        <Tabs.Screen
          name='index'
          options={{
            title: "",
            tabBarIcon: ({ focused }) => (
              <View className={` p-1  ${focused && 'bg-gray-300 rounded-full px-2'}  mt-3`} >
                <Home size={sizeTabIcon(focused)} color={colorTabIcon(focused)} variant={variantTabIcon(focused)} />
              </View>
            ),
            header: (props) => (
              <GastosStackHeader title={"Inicio"} subtitle="" props={props as any} />
            ),
          }}
        />

        <Tabs.Screen
          name="logout"
          options={{
            title: "",
            tabBarIcon: ({ focused }) => (
              <View className={` p-1  ${focused && 'bg-gray-300 rounded-full px-2'} mt-3 `} >
                <Logout size={sizeTabIcon(focused)} color={"#ef4444"} variant={variantTabIcon(focused)} />
              </View>
            ),

          }}
        />
      </Tabs>
     
    </>

  );
}