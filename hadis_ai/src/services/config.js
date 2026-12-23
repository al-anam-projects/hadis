const isProduction = true; // Change to true for Render

export const API_URL = isProduction
    ? process.env.EXPO_PUBLIC_API_URL_PROD
    : process.env.EXPO_PUBLIC_API_URL;