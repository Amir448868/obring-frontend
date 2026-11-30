import { Stack } from "expo-router";
import GastosStackHeader from "../../../ui/StackHeader";

export default function ControlGastosLayout() {
    return (
        <Stack
            screenOptions={{
                headerStyle: { 
                    backgroundColor:"white",
                    
                 },
                headerTintColor: 'black',
                headerTitleStyle: { fontSize: 16 },
                
            }}
            
        >
            <Stack.Screen
                name="index"
                options={{
                    title: "",
                    header: (props) => (
                       <GastosStackHeader title={"Control de gastos"} subtitle="" props={props}/>
                    ),
                }}
            />
        </Stack>
    );
}
