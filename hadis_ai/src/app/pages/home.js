
import React, { useState } from "react";
import {
    View,
    Text,
    Pressable,
    ScrollView
} from "react-native";

import { useResponsive } from "../../utils/responive";
import styles from "../../styles/Home";
import { Ionicons } from "@expo/vector-icons";

import {
    ExpoSpeechRecognitionModule,
    useSpeechRecognitionEvent
} from "expo-speech-recognition";

export default function Home() {

    const [transcript, setTranscript] = useState("");
    const [isListening, setIsListening] = useState(false);
    const [isStarting, setIsStarting] = useState(false);

    // Speech recognition result
    useSpeechRecognitionEvent("result", (event) => {

        const result = event.results?.[0];

        if (result?.transcript) {
            setTranscript(result.transcript);
        }
    });

    // Recognition started
    useSpeechRecognitionEvent("start", () => {
        console.log("Listening started");

        setIsListening(true);
        setIsStarting(false);
    });

    // Recognition ended
    useSpeechRecognitionEvent("end", () => {
        console.log("Listening ended");

        setIsListening(false);
        setIsStarting(false);
    });

    // Recognition error
    useSpeechRecognitionEvent("error", (event) => {
        console.log("Speech error:", event.error);

        setIsListening(false);
        setIsStarting(false);
    });

    // Start listening
    const startListening = async () => {

        if (isListening || isStarting) {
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

            ExpoSpeechRecognitionModule.start({
                lang: "ta-IN",
                interimResults: true,
                continuous: false
            });

        } catch (error) {

            console.log("Start error:", error);

            setIsStarting(false);
            setIsListening(false);
        }
    };

    // Stop listening
    const stopListening = () => {

        if (isListening) {
            ExpoSpeechRecognitionModule.stop();
        }
    };

    // Microphone button
    const handleMicPress = () => {

        if (isListening) {
            stopListening();
        } else {
            startListening();
        }
    };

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

    return (

        <View style={{ backgroundColor: "#0d0d44", flex: 1 }}>

            {/* Top bar */}

            <View style={[
                isTablet ? styles.top_bar_tablet : styles.top_bar
            ]}>

                <Text style={[
                    isTablet ? styles.top_title_tablet : styles.top_title
                ]}>
                    Assalamu Alaikum
                </Text>

                <Text style={[
                    isTablet ? styles.top_sub_tablet : styles.top_sub
                ]}>
                    How can i help you today
                </Text>

            </View>

            {/* Microphone */}

            <View style={{
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center"
            }}>

                <View style={[
                    isTablet ? styles.mic_outer_tablet : styles.mic_outer
                ]}>

                    <Pressable onPress={handleMicPress}>

                        <Ionicons
                            name="mic"
                            color={isListening ? "#ff4444" : "white"}
                            size={30}
                            style={[
                                isTablet ? styles.mic_tablet : styles.mic
                            ]}
                        />

                    </Pressable>

                </View>

                <Text style={[
                    isTablet ? styles.mic_text_tablet : styles.mic_text
                ]}>
                    {isStarting
                        ? "Starting..."
                        : isListening
                        ? "Listening..."
                        : "Tap to Speak"}
                </Text>

                <Text style={[
                    isTablet ? styles.mic_sub_tablet : styles.mic_sub
                ]}>
                    Or say Hey hadis
                </Text>

            </View>

            {/* User speech */}

            <View>

                <ScrollView
                    style={[
                        isTablet ? styles.user_area_tablet : styles.user_area
                    ]}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                        padding: 10,
                        paddingBottom: 20
                    }}
                >

                    <View style={[
                        isTablet ? styles.user_head_tablet : styles.user_head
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

                {/* Hadis response */}

                <ScrollView
                    style={[
                        isTablet ? styles.hadis_area_tablet : styles.hadis_area
                    ]}
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={{
                        padding: 10,
                        paddingBottom: 20
                    }}
                >

                    <View style={[
                        isTablet ? styles.hadis_head_tablet : styles.hadis_head
                    ]}>

                        <Ionicons
                            name="mic"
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
                            Hadis says
                        </Text>

                    </View>

                </ScrollView>

            </View>

        </View>
    );
}
