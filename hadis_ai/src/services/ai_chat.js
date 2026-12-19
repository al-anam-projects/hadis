
import axios from "axios";

const API_BASE_URL = "https://hadis-60rn.onrender.com";

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        "Content-Type": "application/json"
    },
    timeout: 60000
});

// Send message to Hadis AI
export const sendChatMessage = async (message, token) => {
    try {
        const response = await api.post(
            "/api/ai/chat",
            {
                message: message
            },
            {
                headers: token
                    ? { Authorization: `Bearer ${token}` }
                    : {}
            }
        );

        return response.data.response;

    } catch (error) {
        console.log(
            "Chat API Error:",
            error.response?.data || error.message
        );

        throw error;
    }
};

export default api;
