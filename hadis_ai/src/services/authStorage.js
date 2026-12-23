
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

// ---------------- SAVE TOKEN ----------------

export const saveToken = async (token) => {

    if (typeof token !== "string" || !token.trim()) {
        throw new Error("Invalid JWT token received");
    }

    if (Platform.OS === "web") {

        localStorage.setItem("jwtToken", token);

    } else {

        await SecureStore.setItemAsync("jwtToken", token);

    }

};


// ---------------- GET TOKEN ----------------

export const getToken = async () => {

    if (Platform.OS === "web") {

        return localStorage.getItem("jwtToken");

    }

    return await SecureStore.getItemAsync("jwtToken");

};


// ---------------- LOGOUT ----------------

export const logout = async () => {

    if (Platform.OS === "web") {

        localStorage.removeItem("jwtToken");

    } else {

        await SecureStore.deleteItemAsync("jwtToken");

    }

};
