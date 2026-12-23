
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

    // ---------------- MAIN CONTAINER ----------------

    container: {
        flex: 1,
        backgroundColor: "#000000"
    },

    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 22,
        paddingTop: 20,
        paddingBottom: 35
    },

    scrollContent_tablet: {
        paddingHorizontal: 40,
        paddingTop: 30,
        paddingBottom: 50,
        alignItems: "center"
    },

    content: {
        width: "100%"
    },

    content_tablet: {
        maxWidth: 650,
        width: "100%",
        alignSelf: "center"
    },

    // ---------------- TOP ACTIONS ----------------

    topActions: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 15
    },

    backButton: {
        width: 44,
        height: 44,
        borderRadius: 13,
        backgroundColor: "#1C1C1E",
        justifyContent: "center",
        alignItems: "center"
    },

    backButton_tablet: {
        width: 52,
        height: 52,
        borderRadius: 15
    },

    topIcon: {
        fontSize: 22,
        color: "#FFFFFF"
    },

    topIcon_tablet: {
        fontSize: 26
    },

    logoutButton: {
        minHeight: 44,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#252525",
        borderWidth: 1,
        borderColor: "#383838",
        paddingHorizontal: 14,
        borderRadius: 12,
        gap: 7
    },

    logoutButton_tablet: {
        minHeight: 52,
        paddingHorizontal: 20,
        borderRadius: 14,
        gap: 9
    },

    logoutIcon: {
        fontSize: 19,
        color: "#FFFFFF"
    },

    logoutIcon_tablet: {
        fontSize: 23
    },

    logoutText: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "600"
    },

    logoutText_tablet: {
        fontSize: 17
    },

    // ---------------- HEADER ----------------

    header: {
        alignItems: "center",
        marginTop: 20,
        marginBottom: 25
    },

    header_tablet: {
        marginTop: 30,
        marginBottom: 35
    },

    iconContainer: {
        width: 72,
        height: 72,
        borderRadius: 23,
        backgroundColor: "#252525",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 16
    },

    iconContainer_tablet: {
        width: 90,
        height: 90,
        borderRadius: 28,
        marginBottom: 20
    },

    headerIcon: {
        fontSize: 31,
        color: "#FFFFFF"
    },

    headerIcon_tablet: {
        fontSize: 40
    },

    title: {
        color: "#FFFFFF",
        fontSize: 25,
        fontWeight: "700",
        textAlign: "center"
    },

    title_tablet: {
        fontSize: 32
    },

    subtitle: {
        color: "#999999",
        fontSize: 13,
        marginTop: 8,
        textAlign: "center"
    },

    subtitle_tablet: {
        fontSize: 16,
        marginTop: 10
    },

    // ---------------- FORM ----------------

    form: {
        width: "100%"
    },

    label: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "600",
        marginBottom: 9,
        marginTop: 17
    },

    label_tablet: {
        fontSize: 16,
        marginTop: 22,
        marginBottom: 11
    },

    inputContainer: {
        minHeight: 54,
        backgroundColor: "#171717",
        borderWidth: 1,
        borderColor: "#303030",
        borderRadius: 13,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 14
    },

    inputContainer_tablet: {
        minHeight: 64,
        borderRadius: 15,
        paddingHorizontal: 18
    },

    inputIcon: {
        fontSize: 20,
        color: "#999999"
    },

    inputIcon_tablet: {
        fontSize: 24
    },

    input: {
        flex: 1,
        color: "#FFFFFF",
        fontSize: 14,
        paddingVertical: 13,
        paddingHorizontal: 11
    },

    input_tablet: {
        fontSize: 17,
        paddingVertical: 17,
        paddingHorizontal: 14
    },

    // ---------------- ROLE INFORMATION ----------------

    roleContainer: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#142019",
        borderWidth: 1,
        borderColor: "#24452C",
        borderRadius: 13,
        padding: 15,
        marginTop: 25,
        gap: 12
    },

    roleContainer_tablet: {
        padding: 20,
        marginTop: 30,
        borderRadius: 15,
        gap: 16
    },

    roleIcon: {
        fontSize: 22,
        color: "#4CAF50"
    },

    roleIcon_tablet: {
        fontSize: 27
    },

    roleTitle: {
        color: "#AAAAAA",
        fontSize: 12
    },

    roleTitle_tablet: {
        fontSize: 14
    },

    roleValue: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "600",
        marginTop: 4
    },

    roleValue_tablet: {
        fontSize: 18,
        marginTop: 6
    },

    // ---------------- ERROR ----------------

    errorText: {
        color: "#FF5555",
        fontSize: 13,
        marginTop: 16,
        lineHeight: 19
    },

    errorText_tablet: {
        fontSize: 15,
        marginTop: 20,
        lineHeight: 23
    },

    // ---------------- REGISTER BUTTON ----------------

    registerButton: {
        minHeight: 55,
        backgroundColor: "#276749",
        borderRadius: 14,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 12,
        marginTop: 27
    },

    registerButton_tablet: {
        minHeight: 66,
        borderRadius: 16,
        marginTop: 32,
        gap: 15
    },

    registerButtonText: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "700"
    },

    registerButtonText_tablet: {
        fontSize: 18
    },

    registerIcon: {
        fontSize: 20,
        color: "#FFFFFF"
    },

    registerIcon_tablet: {
        fontSize: 24
    }

});

export default styles;
