import { Stack } from "expo-router";
import GastosStackHeader from "../../../ui/GastosStackHeader";

export default function ComunicacionesLayout() {

    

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
                    title: "Mis Gastos",
                    header: (props) => (
                       <GastosStackHeader title={"Mis gastos"} subtitle="" props={props}/>
                    ),
                }}
            />
        </Stack>
    );
}