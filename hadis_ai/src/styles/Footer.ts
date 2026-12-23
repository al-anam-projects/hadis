
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

    // MAIN FOOTER

    footer: {
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",

        backgroundColor: "#080D0A",

        paddingHorizontal: 5,
        paddingTop: 9,
        paddingBottom: 10,

        borderTopWidth: 1,
        borderTopColor: "#1B4A30",

        elevation: 12,
    },

    footerTablet: {
        paddingHorizontal: 25,
        paddingTop: 13,
        paddingBottom: 14,
    },


    // MENU ITEM

    menuItem: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        position: "relative",
    },

    menuItemTablet: {
        gap: 6,
    },


    // ICON BACKGROUND

    iconBox: {
        width: 43,
        height: 32,

        alignItems: "center",
        justifyContent: "center",

        borderRadius: 12,

        backgroundColor: "transparent",
    },

    iconBoxTablet: {
        width: 58,
        height: 42,
        borderRadius: 14,
    },

    activeIconBox: {
        backgroundColor: "#153322",
        borderWidth: 1,
        borderColor: "#286B43",
    },


    // TEXT

    menuText: {
        fontSize: 10,
        fontWeight: "500",
        color: "#829188",
        letterSpacing: 0.2,
    },

    menuTextTablet: {
        fontSize: 13,
    },

    activeText: {
        color: "#43E68B",
        fontWeight: "800",
    },


    // ACTIVE INDICATOR

    activeIndicator: {
        position: "absolute",
        bottom: -10,

        width: 17,
        height: 3,

        borderRadius: 5,
        backgroundColor: "#43E68B",
    },

});

export default styles;
