import axios from "axios";
import * as SecureStore from "expo-secure-store";

const API_URL = "http://localhost:8080/api/v1/hadis";

const saveToken = async (token) => {

    if (typeof token !== "string" || !token) {
        throw new Error("Invalid JWT token received from server");
    }

    await SecureStore.setItemAsync("jwtToken", token);
};


const emailLogin = async (email, password) => {

    const response = await axios.post(
        `${API_URL}/user/login`,
        {
            username: email,
            password
        }
    );

    console.log("EMAIL RESPONSE:", response.data);

    // Email response format may be different
    const token = typeof response.data === "string"
        ? response.data
        : response.data.token;

    await saveToken(token);

    return token;
};


const phoneLogin = async (phone, pin) => {

    const response = await axios.post(
        `${API_URL}/user/pin-auth`,
        {
            phone,
            pin
        }
    );

    console.log("PHONE RESPONSE:", response.data);

    // Your phone API returns JWT directly
    const token = response.data;

    await saveToken(token);

    return token;
};


export { emailLogin, phoneLogin };