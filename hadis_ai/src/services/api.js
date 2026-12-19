
import axios from "axios";
import { getToken } from "./loginService";

const API_URL = "https://hadis-60rn.onrender.com/api/v1/hadis";

const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json"
    }
});

api.interceptors.request.use(
    async (config) => {

        const token = await getToken();

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
