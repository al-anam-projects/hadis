import { Stack } from "expo-router";
import { View } from "react-native";
import Header from "../component/Header";

export default function RootLayoutPages() {
    return (
        <View style={{ flex: 1 }}>

            <Header />

            <Stack
                screenOptions={{
                    headerShown: false,
                }}
            />

        </View>
    );
}