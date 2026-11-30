import { Stack } from "expo-router";
import GastosStackHeader from "../../../ui/StackHeader";

export default function AguaLayout() {

    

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
                       <GastosStackHeader title={"Control del Agua"} subtitle="" props={props}/>
                    ),
                }}
            />
        </Stack>
    );
}