
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

    // ---------------- PHONE ----------------

    footer_cont: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        backgroundColor: "#160433",
        paddingVertical: 12,
        paddingHorizontal: 5,
    },

    icon_cont: {
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
        gap: 4,
    },

    icon: {
        fontSize: 22,
        color: "#c4bdbd",
    },

    text: {
        fontSize: 10,
        color: "#c4bdbd",
    },

    active_icon: {
        color: "#4f6be7",
    },

    active_text: {
        color: "#4f6be7",
        fontWeight: "700",
    },


    // ---------------- TABLET ----------------

    footer_cont_tablet: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
        backgroundColor: "#160433",
        paddingVertical: 18,
        paddingHorizontal: 20,
    },

    icon_cont_tablet: {
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        flex: 1,
        gap: 6,
    },

    icon_tablet: {
        fontSize: 28,
        color: "#c4bdbd",
    },

    text_tablet: {
        fontSize: 14,
        color: "#c4bdbd",
    },

});

export default styles;
