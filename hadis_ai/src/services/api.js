
import axios from "axios";
import { getToken } from "./loginService";

// const API_URL = "https://hadis-60rn.onrender.com";
const API_URL = "http://localhost:8080";

const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json"
    },
    timeout: 60000
});

// JWT interceptor
api.interceptors.request.use(
    async (config) => {

        const token = await getToken();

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
