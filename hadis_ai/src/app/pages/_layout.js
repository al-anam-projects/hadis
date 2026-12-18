import { Stack } from "expo-router";
import { View } from "react-native";
import Header from "../component/Header";
import Footer from "../component/Footer";

export default function RootLayoutPages() {
    return (
        <View style={{ flex: 1 }}>

            <Header />

            <Stack
                screenOptions={{
                    headerShown: false,
                }}
            />

            <Footer />

        </View>
    );
}