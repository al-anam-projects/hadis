
import { StyleSheet, Dimensions } from "react-native";

const { width, height } = Dimensions.get("window");

const isSmallScreen = width < 380;
const isLargeScreen = width >= 768;

export default StyleSheet.create({

    // ---------------- MAIN SCREEN ----------------

    container: {
        flex: 1,
        backgroundColor: "#050807"
    },

    scroll_content: {
        flexGrow: 1,
        alignItems: "center",
        paddingHorizontal: 20,
        paddingTop: 35,
        paddingBottom: 35
    },

    scroll_content_tablet: {
        paddingHorizontal: 45,
        paddingTop: 45,
        paddingBottom: 45
    },

    // ---------------- GREETING ----------------

    greeting_container: {
        width: "100%",
        alignItems: "center",
        marginBottom: isSmallScreen ? 30 : 38
    },

    greeting_title: {
        fontSize: isSmallScreen ? 27 : 33,
        fontWeight: "800",
        color: "#F2FFF9",
        textAlign: "center",
        letterSpacing: 0.4
    },

    greeting_subtitle: {
        fontSize: isSmallScreen ? 15 : 17,
        color: "#A5B9AE",
        marginTop: 11,
        textAlign: "center",
        letterSpacing: 0.2
    },

    greeting_line: {
        width: 48,
        height: 3,
        borderRadius: 10,
        backgroundColor: "#20C997",
        marginTop: 19,

        shadowColor: "#20C997",
        shadowOffset: {
            width: 0,
            height: 0
        },
        shadowOpacity: 0.7,
        shadowRadius: 9,
        elevation: 5
    },

    // ---------------- MICROPHONE ----------------

    mic_section: {
        width: "100%",
        maxWidth: 500,
        alignItems: "center",
        justifyContent: "center",
        marginTop: 5,
        marginBottom: 35
    },

    mic_section_tablet: {
        maxWidth: 600,
        marginTop: 15,
        marginBottom: 45
    },

    mic_animation_row: {
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center"
    },

    mic_pressable: {
        width: isSmallScreen ? 170 : 205,
        height: isSmallScreen ? 170 : 205,
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        zIndex: 2
    },

    mic_outer: {
        width: isSmallScreen ? 140 : 165,
        height: isSmallScreen ? 140 : 165,
        borderRadius: 100,
        alignItems: "center",
        justifyContent: "center",

        backgroundColor: "#10251C",
        borderWidth: 1.5,
        borderColor: "#20C997",

        shadowColor: "#00D99A",
        shadowOffset: {
            width: 0,
            height: 0
        },
        shadowOpacity: 0.55,
        shadowRadius: 24,
        elevation: 16
    },

    mic_outer_tablet: {
        width: 185,
        height: 185,
        borderRadius: 100
    },

    mic_inner: {
        width: "82%",
        height: "82%",
        borderRadius: 100,
        backgroundColor: "#123A2B",
        borderWidth: 1.5,
        borderColor: "#39D6A1",
        alignItems: "center",
        justifyContent: "center"
    },

    mic_inner_listening: {
        backgroundColor: "#17533D",
        borderColor: "#7AFFC9"
    },

    mic_tip: {
        position: "absolute",
        bottom: 23,
        width: 9,
        height: 9,
        borderRadius: 10,
        backgroundColor: "#8CFFD0",

        shadowColor: "#36FFB2",
        shadowOffset: {
            width: 0,
            height: 0
        },
        shadowOpacity: 1,
        shadowRadius: 12,
        elevation: 8
    },

    mic_tip_listening: {
        backgroundColor: "#FFFFFF"
    },

    mic_glow: {
        position: "absolute",
        width: "100%",
        height: "100%",
        borderRadius: 120,
        backgroundColor: "#00D99A"
    },

    // ---------------- SOUND WAVES ----------------

    wave_group: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        flex: 1
    },

    wave_line: {
        width: 4,
        borderRadius: 10,
        backgroundColor: "#20C997",

        shadowColor: "#20C997",
        shadowOffset: {
            width: 0,
            height: 0
        },
        shadowOpacity: 0.8,
        shadowRadius: 7,
        elevation: 5
    },

    wave_small: {
        height: 17
    },

    wave_medium: {
        height: 35
    },

    wave_large: {
        height: 57
    },

    // ---------------- STATUS ----------------

    status_text: {
        fontSize: 17,
        fontWeight: "700",
        marginTop: 25,
        textAlign: "center",
        letterSpacing: 0.4
    },

    mic_sub_text: {
        fontSize: 12,
        color: "#81978B",
        marginTop: 9,
        textAlign: "center"
    },

    // ---------------- LANGUAGE ----------------

    language_container: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        marginTop: 23
    },

    language_button: {
        minWidth: 88,
        paddingVertical: 9,
        paddingHorizontal: 18,
        borderRadius: 25,
        backgroundColor: "#101713",
        borderWidth: 1,
        borderColor: "#263C30",
        alignItems: "center",
        justifyContent: "center"
    },

    language_active: {
        backgroundColor: "#123C2C",
        borderColor: "#20C997",

        shadowColor: "#20C997",
        shadowOffset: {
            width: 0,
            height: 0
        },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4
    },

    language_text: {
        fontSize: 13,
        color: "#91A79A",
        fontWeight: "600"
    },

    language_text_active: {
        color: "#71F0BB"
    },

    // ---------------- CONVERSATION ----------------

    response_container: {
        width: "100%",
        maxWidth: 650,
        gap: 17,
        marginTop: 10
    },

    response_container_tablet: {
        maxWidth: 850,
        gap: 20,
        marginTop: 20
    },

    message_card: {
        width: "100%",
        backgroundColor: "#101B16",
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "#254C38",
        padding: isSmallScreen ? 16 : 20,

        shadowColor: "#20C997",
        shadowOffset: {
            width: 0,
            height: 8
        },
        shadowOpacity: 0.12,
        shadowRadius: 18,
        elevation: 8
    },

    message_heading: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginBottom: 14
    },

    user_icon_box: {
        width: 36,
        height: 36,
        borderRadius: 11,
        backgroundColor: "#123628",
        alignItems: "center",
        justifyContent: "center"
    },

    hadis_icon_box: {
        width: 36,
        height: 36,
        borderRadius: 11,
        backgroundColor: "#102D27",
        alignItems: "center",
        justifyContent: "center"
    },

    message_title: {
        color: "#E9FFF4",
        fontSize: 14,
        fontWeight: "700",
        flex: 1
    },

    live_dot: {
        width: 7,
        height: 7,
        borderRadius: 10,
        backgroundColor: "#20C997"
    },

    message_text: {
        color: "#C4D5CA",
        fontSize: 14,
        lineHeight: 25,
        textAlign: "left"
    },

    // ---------------- FOOTER ----------------

    footer_text: {
        color: "#50665A",
        fontSize: 9,
        fontWeight: "700",
        letterSpacing: 2,
        marginTop: 30,
        textAlign: "center"
    }

});
