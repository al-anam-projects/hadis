
import api from "./api";

// Send message to Hadis AI
export const sendChatMessage = async (message) => {

    try {

        const response = await api.post(
            "/api/ai/chat",
            {
                message: message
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
