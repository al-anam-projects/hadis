
import { useEffect, useState } from "react";
import {
    View,
    ActivityIndicator
} from "react-native";
import { Redirect } from "expo-router";

import {
    validateToken,
    logout
} from "../services/loginService";

export default function HomeScreen() {

    const [destination, setDestination] = useState(null);

    useEffect(() => {

        const checkLogin = async () => {

            try {

                const isValid = await validateToken();

                if (isValid) {
                    setDestination("/pages/home");
                } else {
                    await logout();
                    setDestination("/login");
                }

            } catch (error) {

                console.log("Authentication check error:", error);

                await logout();
                setDestination("/login");

            }

        };

        checkLogin();

    }, []);

    if (!destination) {

        return (
            <View
                style={{
                    flex: 1,
                    backgroundColor: "#000000",
                    justifyContent: "center",
                    alignItems: "center"
                }}
            >
                <ActivityIndicator
                    size="large"
                    color="#ffffff"
                />
            </View>
        );

    }

    return <Redirect href={destination} />;

}
