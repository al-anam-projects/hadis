import api from "./api";

// Send message to Hadis AI
export const sendChatMessage = async (message) => {
    try {
        const response = await api.post(
            "/ai/chat",
            {
                message: message
            }
        );

        return response.data;

    } catch (error) {
        console.log(
            "Chat API Error:",
            error.response?.data || error.message
        );

        throw error;
    }
};