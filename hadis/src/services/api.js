
import axios from "axios";
import * as SecureStore from "expo-secure-store";

// Backend URL
const API_URL = "http://YOUR_COMPUTER_IP:8080/api/v1/hadis";

// Axios instance
const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json"
    }
});

// JWT Request Interceptor
api.interceptors.request.use(
    async (config) => {

        const token = await SecureStore.getItemAsync("jwtToken");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;
