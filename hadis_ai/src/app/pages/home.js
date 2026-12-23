
import React, { useState, useRef, useEffect } from "react";

import {
    View,
    Text,
    Pressable,
    ScrollView,
    Linking,
    Alert,
    Platform,
    PermissionsAndroid,
    ActivityIndicator,
    Animated
} from "react-native";

import * as Speech from "expo-speech";
import * as IntentLauncher from "expo-intent-launcher";

import { sendChatMessage } from "../../services/ai_chat";
import { useResponsive } from "../../utils/responive";
import styles from "../../styles/Home";

import { Ionicons } from "@expo/vector-icons";

import {
    ExpoSpeechRecognitionModule,
    useSpeechRecognitionEvent
} from "expo-speech-recognition";

export default function Home() {

    const [transcript, setTranscript] = useState("");
    const [response, setResponse] = useState("");

    const [isListening, setIsListening] = useState(false);
    const [isStarting, setIsStarting] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [language, setLanguage] = useState("ta-IN");

    const transcriptRef = useRef("");

    const { isTablet } = useResponsive();

    // ---------------- ANIMATIONS ----------------

    const pulseAnim = useRef(new Animated.Value(1)).current;
    const leftWaveAnim = useRef(new Animated.Value(0)).current;
    const rightWaveAnim = useRef(new Animated.Value(0)).current;
    const glowAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {

        const pulse = Animated.loop(
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.06,
                    duration: 1200,
                    useNativeDriver: true
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 1200,
                    useNativeDriver: true
                })
            ])
        );

        const leftWave = Animated.loop(
            Animated.sequence([
                Animated.timing(leftWaveAnim, {
                    toValue: 1,
                    duration: 700,
                    useNativeDriver: true
                }),
                Animated.timing(leftWaveAnim, {
                    toValue: 0,
                    duration: 700,
                    useNativeDriver: true
                })
            ])
        );

        const rightWave = Animated.loop(
            Animated.sequence([
                Animated.timing(rightWaveAnim, {
                    toValue: 1,
                    duration: 700,
                    useNativeDriver: true
                }),
                Animated.timing(rightWaveAnim, {
                    toValue: 0,
                    duration: 700,
                    useNativeDriver: true
                })
            ])
        );

        const glow = Animated.loop(
            Animated.sequence([
                Animated.timing(glowAnim, {
                    toValue: 1,
                    duration: 1400,
                    useNativeDriver: true
                }),
                Animated.timing(glowAnim, {
                    toValue: 0,
                    duration: 1400,
                    useNativeDriver: true
                })
            ])
        );

        pulse.start();
        leftWave.start();
        rightWave.start();
        glow.start();

        return () => {
            pulse.stop();
            leftWave.stop();
            rightWave.stop();
            glow.stop();
        };

    }, []);

    const micAnimatedStyle = {
        transform: [{ scale: pulseAnim }]
    };

    const leftWaveStyle = {
        opacity: leftWaveAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [0.3, 1]
        }),
        transform: [
            {
                translateX: leftWaveAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, -10]
                })
            },
            {
                scaleY: leftWaveAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.65, 1.2]
                })
            }
        ]
    };

    const rightWaveStyle = {
        opacity: rightWaveAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [0.3, 1]
        }),
        transform: [
            {
                translateX: rightWaveAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, 10]
                })
            },
            {
                scaleY: rightWaveAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.65, 1.2]
                })
            }
        ]
    };

    const glowStyle = {
        opacity: glowAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [0.12, 0.4]
        })
    };

    // ---------------- PHONE CALL ----------------

    const makePhoneCall = async (phoneNumber) => {

        if (!phoneNumber) {
            Alert.alert(
                "Phone Number Missing",
                "This family member does not have a saved phone number."
            );
            return;
        }

        if (Platform.OS === "web") {
            Alert.alert(
                "Phone Call",
                "Direct phone calling is available in the Android app."
            );
            return;
        }

        if (Platform.OS === "android") {

            try {

                const permission = await PermissionsAndroid.request(
                    PermissionsAndroid.PERMISSIONS.CALL_PHONE,
                    {
                        title: "Phone Call Permission",
                        message: "Hadis needs permission to make phone calls.",
                        buttonPositive: "Allow",
                        buttonNegative: "Cancel"
                    }
                );

                if (permission !== PermissionsAndroid.RESULTS.GRANTED) {
                    Alert.alert(
                        "Permission Required",
                        "Please allow phone-call permission to make direct calls."
                    );
                    return;
                }

                await IntentLauncher.startActivityAsync(
                    "android.intent.action.CALL",
                    {
                        data: `tel:${phoneNumber}`
                    }
                );

            } catch (error) {

                console.log("Direct call error:", error);

                Alert.alert(
                    "Unable to Call",
                    "Could not start the phone call. Please try again."
                );

            }

            return;
        }

        try {

            await Linking.openURL(`tel:${phoneNumber}`);

        } catch (error) {

            console.log("Phone call error:", error);

            Alert.alert(
                "Unable to Call",
                "Phone calling is not available."
            );

        }

    };

    // ---------------- GEMINI CHAT ----------------

    const handleChat = async (message) => {

        if (!message.trim()) return;

        try {

            setIsLoading(true);
            setResponse("");

            const result = await sendChatMessage(message);

            console.log("Hadis API response:", result);

            const hadisResponse = result.response || "";
            const intent = result.intent;
            const memberName = result.memberName;
            const phoneNumber = result.phoneNumber;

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

            setResponse(displayMessage);

            const isTamil = /[\u0B80-\u0BFF]/.test(hadisResponse);

            Speech.stop();

            if (hadisResponse) {

                Speech.speak(hadisResponse, {
                    language: isTamil ? "ta-IN" : "en-IN",
                    rate: 1.5
                });

            }

            if (intent === "CALL") {

                if (!phoneNumber) {

                    Alert.alert(
                        "Family Member Not Found",
                        `No phone number found for ${memberName || "this family member"}.`
                    );

                    return;
                }

                await makePhoneCall(phoneNumber);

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

    // ---------------- SPEECH EVENTS ----------------

    useSpeechRecognitionEvent("result", (event) => {

        const result = event.results?.[0];

        if (result?.transcript) {

            transcriptRef.current = result.transcript;
            setTranscript(result.transcript);

        }

    });

    useSpeechRecognitionEvent("start", () => {

        setIsListening(true);
        setIsStarting(false);

    });

    useSpeechRecognitionEvent("end", () => {

        setIsListening(false);
        setIsStarting(false);

        const finalMessage = transcriptRef.current.trim();

        if (finalMessage) {
            handleChat(finalMessage);
        }

    });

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

                Alert.alert(
                    "Microphone Permission",
                    "Please allow microphone permission to use Hadis."
                );

                setIsStarting(false);
                return;
            }

            setTranscript("");
            setResponse("");
            transcriptRef.current = "";

            Speech.stop();

            ExpoSpeechRecognitionModule.start({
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

    const handleMicPress = () => {

        if (isListening) {
            stopListening();
        } else {
            startListening();
        }

    };

    // ---------------- STATUS ----------------

    const statusText = isStarting
        ? "Preparing microphone..."
        : isListening
        ? "Listening to you..."
        : isLoading
        ? "Hadis is thinking..."
        : "Tap the microphone to speak";

    const statusColor = isListening
        ? "#32D6A0"
        : isLoading
        ? "#55B8E8"
        : "#32D6A0";

    // ---------------- UI ----------------

    return (

        <View style={styles.container}>

            <ScrollView
                contentContainerStyle={[
                    styles.scroll_content,
                    isTablet && styles.scroll_content_tablet
                ]}
                showsVerticalScrollIndicator={false}
            >

                {/* GREETING */}

                <View style={styles.greeting_container}>

                    <Text style={styles.greeting_title}>
                        Assalamu Alaikum!
                    </Text>

                    <Text style={styles.greeting_subtitle}>
                        How can I help you today?
                    </Text>

                    <View style={styles.greeting_line} />

                </View>

                {/* MICROPHONE */}

                <View style={[
                    styles.mic_section,
                    isTablet && styles.mic_section_tablet
                ]}>

                    <View style={styles.mic_animation_row}>

                        {/* LEFT SOUND WAVES */}

                        <Animated.View
                            style={[
                                styles.wave_group,
                                leftWaveStyle
                            ]}
                        >

                            <View style={[styles.wave_line, styles.wave_small]} />
                            <View style={[styles.wave_line, styles.wave_medium]} />
                            <View style={[styles.wave_line, styles.wave_large]} />
                            <View style={[styles.wave_line, styles.wave_medium]} />
                            <View style={[styles.wave_line, styles.wave_small]} />

                        </Animated.View>

                        {/* CENTRE MIC */}

                        <Pressable
                            onPress={handleMicPress}
                            disabled={isStarting || isLoading}
                            style={styles.mic_pressable}
                        >

                            <Animated.View
                                style={[
                                    styles.mic_glow,
                                    glowStyle
                                ]}
                            />

                            <Animated.View
                                style={[
                                    styles.mic_outer,
                                    isTablet && styles.mic_outer_tablet,
                                    micAnimatedStyle
                                ]}
                            >

                                <View style={[
                                    styles.mic_inner,
                                    isListening && styles.mic_inner_listening
                                ]}>

                                    <Ionicons
                                        name="mic"
                                        size={isTablet ? 115 : 88}
                                        color="#E8FFF6"
                                    />

                                    <View style={[
                                        styles.mic_tip,
                                        isListening && styles.mic_tip_listening
                                    ]} />

                                </View>

                            </Animated.View>

                        </Pressable>

                        {/* RIGHT SOUND WAVES */}

                        <Animated.View
                            style={[
                                styles.wave_group,
                                rightWaveStyle
                            ]}
                        >

                            <View style={[styles.wave_line, styles.wave_small]} />
                            <View style={[styles.wave_line, styles.wave_medium]} />
                            <View style={[styles.wave_line, styles.wave_large]} />
                            <View style={[styles.wave_line, styles.wave_medium]} />
                            <View style={[styles.wave_line, styles.wave_small]} />

                        </Animated.View>

                    </View>

                    <Text style={[
                        styles.status_text,
                        { color: statusColor }
                    ]}>
                        {statusText}
                    </Text>

                    <Text style={styles.mic_sub_text}>
                        {isListening
                            ? "Tap the microphone to stop"
                            : "Your personal family assistant"}
                    </Text>

                    {/* LANGUAGE */}

                    <View style={styles.language_container}>

                        <Pressable
                            onPress={() => setLanguage("ta-IN")}
                            disabled={isListening || isStarting || isLoading}
                            style={[
                                styles.language_button,
                                language === "ta-IN" && styles.language_active
                            ]}
                        >

                            <Text style={[
                                styles.language_text,
                                language === "ta-IN" && styles.language_text_active
                            ]}>
                                தமிழ்
                            </Text>

                        </Pressable>

                        <Pressable
                            onPress={() => setLanguage("en-IN")}
                            disabled={isListening || isStarting || isLoading}
                            style={[
                                styles.language_button,
                                language === "en-IN" && styles.language_active
                            ]}
                        >

                            <Text style={[
                                styles.language_text,
                                language === "en-IN" && styles.language_text_active
                            ]}>
                                English
                            </Text>

                        </Pressable>

                    </View>

                </View>

                {/* CONVERSATION CARDS */}

                <View style={[
                    styles.response_container,
                    isTablet && styles.response_container_tablet
                ]}>

                    {/* USER CARD */}

                    <View style={styles.message_card}>

                        <View style={styles.message_heading}>

                            <View style={styles.user_icon_box}>
                                <Ionicons
                                    name="person-outline"
                                    size={19}
                                    color="#35D6A0"
                                />
                            </View>

                            <Text style={styles.message_title}>
                                You Said
                            </Text>

                            <View style={styles.live_dot} />

                        </View>

                        <Text style={styles.message_text}>
                            {transcript || "Your voice will appear here..."}
                        </Text>

                    </View>

                    {/* HADIS CARD */}

                    <View style={styles.message_card}>

                        <View style={styles.message_heading}>

                            <View style={styles.hadis_icon_box}>
                                <Ionicons
                                    name="sparkles"
                                    size={19}
                                    color="#55B8E8"
                                />
                            </View>

                            <Text style={styles.message_title}>
                                Hadis Says
                            </Text>

                            {isLoading && (
                                <ActivityIndicator
                                    size="small"
                                    color="#32D6A0"
                                />
                            )}

                        </View>

                        <Text style={styles.message_text}>
                            {isLoading
                                ? "Hadis is thinking..."
                                : response || "Hadis's response will appear here..."}
                        </Text>

                    </View>

                </View>

                <Text style={styles.footer_text}>
                    MADE WITH CARE • HADIS AI
                </Text>

            </ScrollView>

        </View>

    );

}
