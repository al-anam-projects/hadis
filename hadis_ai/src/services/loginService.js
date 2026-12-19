
import axios from "axios";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

// const API_URL = "https://hadis-60rn.onrender.com/api/v1/hadis";
const API_URL = "http://localhost:8080/api/v1/hadis";

// Save JWT token
const saveToken = async (token) => {

    if (typeof token !== "string" || !token) {
        throw new Error("Invalid JWT token received");
    }

    if (Platform.OS === "web") {
        localStorage.setItem("jwtToken", token);
    } else {
        await SecureStore.setItemAsync("jwtToken", token);
    }
};

// Get JWT token
export const getToken = async () => {

    if (Platform.OS === "web") {
        return localStorage.getItem("jwtToken");
    }

    return await SecureStore.getItemAsync("jwtToken");
};

// Email login
export const emailLogin = async (email, password) => {

    const response = await axios.post(
        `${API_URL}/user/login`,
        {
            username: email,
            password
        }
    );

    const token = typeof response.data === "string"
        ? response.data
        : response.data.token;

    await saveToken(token);

    return token;
};

// Phone login
export const phoneLogin = async (phone, pin) => {

    const response = await axios.post(
        `${API_URL}/user/pin-auth`,
        {
            phone,
            pin
        }
    );

    const token = typeof response.data === "string"
        ? response.data
        : response.data.token;

    await saveToken(token);

    return token;
};
