
import React, { useState, useRef } from "react";

import {
    View,
    Text,
    Pressable,
    ScrollView,
    Linking,
    Alert,
    Platform
} from "react-native";

import * as Speech from "expo-speech";

import { sendChatMessage } from "../../services/ai_chat";

import { useResponsive } from "../../utils/responive";
import styles from "../../styles/Home";

import { Ionicons } from "@expo/vector-icons";

import {
    ExpoSpeechRecognitionModule,
    useSpeechRecognitionEvent
} from "expo-speech-recognition";

export default function Home() {

    // ---------------- STATES ----------------

    const [transcript, setTranscript] = useState("");
    const [response, setResponse] = useState("");

    const [isListening, setIsListening] = useState(false);
    const [isStarting, setIsStarting] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Default language: Tamil
    const [language, setLanguage] = useState("ta-IN");

    // Stores latest recognized speech
    const transcriptRef = useRef("");

    // ---------------- API FUNCTION ----------------



const handleChat = async (message) => {

    if (!message.trim()) return;

    console.log("Message sent to Hadis:", message);

    try {

        setIsLoading(true);
        setResponse("");

        // STEP 1: SEND MESSAGE TO BACKEND
        const result = await sendChatMessage(message);

        console.log("Hadis API response:", result);

        // STEP 2: EXTRACT RESPONSE
        const hadisResponse = result.response || "";
        const intent = result.intent;
        const memberName = result.memberName;
        const phoneNumber = result.phoneNumber;

        // STEP 3: PREPARE DISPLAY MESSAGE
        let displayMessage = hadisResponse;

        if (intent === "CALL") {

            if (phoneNumber) {

                displayMessage +=
                    `\n\nFamily Member: ${memberName || "Unknown"}` +
                    `\nPhone Number: ${phoneNumber}`;

            } else {

                displayMessage +=
                    `\n\nNo phone number found for ${memberName || "this family member"}.`;
            }
        }

        // DISPLAY COMPLETE RESPONSE
        setResponse(displayMessage);

        // STEP 4: SPEAK ONLY THE AI RESPONSE
        const isTamil = /[\u0B80-\u0BFF]/.test(hadisResponse);

        Speech.stop();

        if (hadisResponse) {

            Speech.speak(hadisResponse, {
                language: isTamil ? "ta-IN" : "en-IN",
                rate: 1.5
            });

        }

        // STEP 5: HANDLE CALL INTENT
        if (intent === "CALL") {

            if (!phoneNumber) {

                Alert.alert(
                    "Family Member Not Found",
                    `No phone number found for ${memberName || "this family member"}.`
                );

                return;
            }

            if (Platform.OS === "web") {

                console.log("Family member:", memberName);
                console.log("Phone number:", phoneNumber);

                Alert.alert(
                    "Family Member Found",
                    `${memberName}\n${phoneNumber}`
                );

            } else {

                const dialUrl = `tel:${phoneNumber}`;

                const supported =
                    await Linking.canOpenURL(dialUrl);

                if (supported) {

                    await Linking.openURL(dialUrl);

                } else {

                    Alert.alert(
                        "Unable to Call",
                        "Phone dialer is not available."
                    );

                }
            }
        }

    } catch (error) {

        console.log(
            "Hadis API Error:",
            error.response?.data || error.message
        );

        const errorMessage =
            "Sorry, I couldn't connect. Please try again.";

        setResponse(errorMessage);

        Speech.stop();

        Speech.speak(errorMessage, {
            language: "en-IN",
            rate: 1.5
        });

    } finally {

        setIsLoading(false);

    }
};

    // ---------------- SPEECH RESULT ----------------

    useSpeechRecognitionEvent("result", (event) => {

        const result = event.results?.[0];

        if (result?.transcript) {

            transcriptRef.current = result.transcript;

            setTranscript(result.transcript);

        }
    });

    // ---------------- SPEECH START ----------------

    useSpeechRecognitionEvent("start", () => {

        console.log("Listening started");

        setIsListening(true);
        setIsStarting(false);

    });

    // ---------------- SPEECH END ----------------

    useSpeechRecognitionEvent("end", () => {

        console.log("Listening ended");

        setIsListening(false);
        setIsStarting(false);

        const finalMessage = transcriptRef.current.trim();

        if (finalMessage) {

            handleChat(finalMessage);

        }

    });

    // ---------------- SPEECH ERROR ----------------

    useSpeechRecognitionEvent("error", (event) => {

        console.log("Speech error:", event.error);

        setIsListening(false);
        setIsStarting(false);

    });

    // ---------------- START LISTENING ----------------

    const startListening = async () => {

        if (isListening || isStarting || isLoading) {
            return;
        }

        try {

            setIsStarting(true);

            const permission =
                await ExpoSpeechRecognitionModule.requestPermissionsAsync();

            if (!permission.granted) {

                alert("Microphone permission denied");

                setIsStarting(false);

                return;

            }

            setTranscript("");
            setResponse("");

            transcriptRef.current = "";

            Speech.stop();

            ExpoSpeechRecognitionModule.start({

                // Selected language
                lang: language,

                interimResults: true,

                continuous: false

            });

        } catch (error) {

            console.log("Start error:", error);

            setIsStarting(false);
            setIsListening(false);

        }

    };

    // ---------------- STOP LISTENING ----------------

    const stopListening = () => {

        if (isListening) {

            ExpoSpeechRecognitionModule.stop();

        }

    };

    // ---------------- MIC BUTTON ----------------

    const handleMicPress = () => {

        if (isListening) {

            stopListening();

        } else {

            startListening();

        }

    };

    // ---------------- RESPONSIVE ----------------

    const {
        width,
        height,
        isLandscape,
        isSmallPhone,
        isMediumPhone,
        isLargePhone,
        isPhone,
        isTablet,
        isDesktopOrLargeTablet,
    } = useResponsive();

    // ---------------- UI ----------------

    return (

        <View style={{
            backgroundColor: "#0d0d44",
            flex: 1
        }}>

            {/* TOP BAR */}

            <View style={[
                isTablet
                    ? styles.top_bar_tablet
                    : styles.top_bar
            ]}>

                <Text style={[
                    isTablet
                        ? styles.top_title_tablet
                        : styles.top_title
                ]}>
                    Assalamu Alaikum
                </Text>

                <Text style={[
                    isTablet
                        ? styles.top_sub_tablet
                        : styles.top_sub
                ]}>
                    How can I help you today?
                </Text>

            </View>

            {/* LANGUAGE SELECTOR */}

            <View style={{
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
                gap: 12,
                marginVertical: 15
            }}>

                {/* TAMIL */}

                <Pressable
                    onPress={() => setLanguage("ta-IN")}
                    disabled={isListening || isStarting || isLoading}
                    style={{
                        backgroundColor: language === "ta-IN"
                            ? "#5555cc"
                            : "#25255c",
                        padding: 12,
                        borderRadius: 10
                    }}
                >

                    <Text style={{ color: "white" }}>
                        தமிழ்
                    </Text>

                </Pressable>

                {/* ENGLISH */}

                <Pressable
                    onPress={() => setLanguage("en-IN")}
                    disabled={isListening || isStarting || isLoading}
                    style={{
                        backgroundColor: language === "en-IN"
                            ? "#5555cc"
                            : "#25255c",
                        padding: 12,
                        borderRadius: 10
                    }}
                >

                    <Text style={{ color: "white" }}>
                        English
                    </Text>

                </Pressable>

            </View>

            {/* MICROPHONE */}

            <View style={{
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center"
            }}>

                <View style={[
                    isTablet
                        ? styles.mic_outer_tablet
                        : styles.mic_outer
                ]}>

                    <Pressable
                        onPress={handleMicPress}
                        disabled={isStarting || isLoading}
                    >

                        <Ionicons
                            name="mic"
                            color={isListening ? "#ff4444" : "white"}
                            size={30}
                            style={[
                                isTablet
                                    ? styles.mic_tablet
                                    : styles.mic
                            ]}
                        />

                    </Pressable>

                </View>

                <Text style={[
                    isTablet
                        ? styles.mic_text_tablet
                        : styles.mic_text
                ]}>

                    {isStarting
                        ? "Starting..."
                        : isListening
                        ? "Listening..."
                        : isLoading
                        ? "Hadis is thinking..."
                        : "Tap to Speak"}

                </Text>

                <Text style={[
                    isTablet
                        ? styles.mic_sub_tablet
                        : styles.mic_sub
                ]}>
                    Or say Hey Hadis
                </Text>

            </View>

            {/* USER SPEECH */}

            <View>

                <ScrollView
                    style={[
                        isTablet
                            ? styles.user_area_tablet
                            : styles.user_area
                    ]}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                        padding: 10,
                        paddingBottom: 20
                    }}
                >

                    <View style={[
                        isTablet
                            ? styles.user_head_tablet
                            : styles.user_head
                    ]}>

                        <Ionicons
                            name="mic"
                            style={[
                                isTablet
                                    ? styles.user_head_icon_tablet
                                    : styles.user_head_icon
                            ]}
                        />

                        <Text style={[
                            isTablet
                                ? styles.user_head_text_tablet
                                : styles.user_head_text
                        ]}>
                            You Said
                        </Text>

                    </View>

                    <Text style={[
                        isTablet
                            ? styles.user_head_sub_text_tablet
                            : styles.user_head_sub_text
                    ]}>
                        {transcript || "Your voice will appear here..."}
                    </Text>

                </ScrollView>

                {/* HADIS RESPONSE */}

                <ScrollView
                    style={[
                        isTablet
                            ? styles.hadis_area_tablet
                            : styles.hadis_area
                    ]}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                        padding: 10,
                        paddingBottom: 20
                    }}
                >

                    <View style={[
                        isTablet
                            ? styles.hadis_head_tablet
                            : styles.hadis_head
                    ]}>

                        <Ionicons
                            name="chatbubble-ellipses"
                            style={[
                                isTablet
                                    ? styles.hadis_head_icon_tablet
                                    : styles.hadis_head_icon
                            ]}
                        />

                        <Text style={[
                            isTablet
                                ? styles.hadis_head_text_tablet
                                : styles.hadis_head_text
                        ]}>
                            Hadis Says
                        </Text>

                    </View>

                    <Text style={[
                        isTablet
                            ? styles.hadis_head_sub_text_tablet
                            : styles.hadis_head_sub_text
                    ]}>

                        {isLoading
                            ? "Hadis is thinking..."
                            : response || "Hadis's response will appear here..."}

                    </Text>

                </ScrollView>

            </View>

        </View>

    );

}
