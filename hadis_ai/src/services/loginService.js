
import api from "./api";

import {
    saveToken,
    getToken,
    logout
} from "./authStorage";

// ============================================
// EXPORT TOKEN FUNCTIONS
// ============================================

export { getToken, logout };


// ============================================
// VALIDATE TOKEN
// ============================================

export const validateToken = async () => {

    try {

        const token = await getToken();

        return !!token;

    } catch (error) {

        console.log(
            "Token validation error:",
            error.message
        );

        return false;
    }
};


// ============================================
// EMAIL + PASSWORD LOGIN
// ============================================

export const emailLogin = async (email, password) => {

    try {

        const response = await api.post("/user/login", {
            username: email.trim(),
            password: password
        });

        const { token, role } = response.data;

        if (!token || !role) {
            throw new Error("Invalid login response from server");
        }

        await saveToken(token);

        return {
            token,
            role
        };

    } catch (error) {

        console.log(
            "Email Login Error:",
            error.response?.data || error.message
        );

        throw error;
    }
};


// ============================================
// PHONE + PIN LOGIN
// ============================================

export const phoneLogin = async (phone, pin) => {

    try {

        const response = await api.post("/user/pin-auth", {
            phone: phone.trim(),
            pin: pin.trim()
        });

        const { token, role } = response.data;

        if (!token || !role) {
            throw new Error("Invalid login response from server");
        }

        await saveToken(token);

        return {
            token,
            role
        };

    } catch (error) {

        console.log(
            "Phone Login Error:",
            error.response?.data || error.message
        );

        throw error;
    }
};


// ============================================
// ADMIN REGISTER NEW USER
// ============================================

export const registerUser = async (userData) => {

    try {

        const response = await api.post("/register", userData);

        return response.data;

    } catch (error) {

        console.log(
            "Registration Error:",
            error.response?.data || error.message
        );

        throw error;
    }
};


// ============================================
// LOGOUT
// ============================================

// logout is imported from authStorage.js
// and exported above for reuse.
