
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

    // NORMAL HEADER WRAPPER

    headerWrapper: {
        backgroundColor: "#080D0A",
        zIndex: 100,
        elevation: 8
    },

    // HEADER

    header: {
        height: 68,
        width: "100%",
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 14,
        backgroundColor: "#080D0A",
        borderBottomWidth: 1,
        borderBottomColor: "#22583A"
    },

    headerTablet: {
        height: 88,
        paddingHorizontal: 24
    },

    // LOGO

    logoBox: {
        width: 43,
        height: 43,
        borderRadius: 13,
        backgroundColor: "#10271A",
        borderWidth: 1,
        borderColor: "#276B43",
        alignItems: "center",
        justifyContent: "center"
    },

    logoBoxTablet: {
        width: 56,
        height: 56,
        borderRadius: 16
    },

    // CENTER TITLE

    centerTitle: {
        position: "absolute",
        left: 65,
        right: 65,
        alignItems: "center",
        justifyContent: "center"
    },

    title: {
        color: "#F5FFF7",
        fontSize: 19,
        fontWeight: "800",
        letterSpacing: 0.6
    },

    titleTablet: {
        fontSize: 28
    },

    subtitle: {
        color: "#91AA99",
        fontSize: 10,
        fontWeight: "500",
        marginTop: 3,
        letterSpacing: 0.4
    },

    subtitleTablet: {
        fontSize: 14,
        marginTop: 5
    },

    // THREE DOTS

    dotsButton: {
        marginLeft: "auto",
        width: 42,
        height: 42,
        borderRadius: 12,
        backgroundColor: "#10271A",
        borderWidth: 1,
        borderColor: "#286342",
        alignItems: "center",
        justifyContent: "center"
    },

    // OUTSIDE PRESS

    outsideArea: {
        position: "absolute",
        top: 68,
        left: 0,
        right: 0,
        bottom: -1000,
        zIndex: 10
    },

    // DROPDOWN

    dropdown: {
        position: "absolute",
        top: 60,
        right: 12,
        width: 215,
        backgroundColor: "#101A13",
        borderRadius: 16,
        borderWidth: 1,
        borderColor: "#28563A",
        padding: 8,
        elevation: 16,
        zIndex: 20
    },

    dropdownTablet: {
        top: 78,
        width: 255
    },

    menuHeading: {
        color: "#6F987C",
        fontSize: 10,
        fontWeight: "800",
        letterSpacing: 1.5,
        paddingHorizontal: 12,
        paddingVertical: 11
    },

    // MENU ITEMS

    menuItem: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 11,
        paddingHorizontal: 9,
        borderRadius: 12,
        gap: 11
    },

    menuItemPressed: {
        backgroundColor: "#1B3524"
    },

    menuIconBox: {
        width: 35,
        height: 35,
        borderRadius: 11,
        backgroundColor: "#183322",
        alignItems: "center",
        justifyContent: "center"
    },

    dangerIconBox: {
        backgroundColor: "#351A20"
    },

    menuText: {
        color: "#E5F5E9",
        fontSize: 14,
        fontWeight: "600"
    },

    logoutText: {
        color: "#FF647C"
    },

    divider: {
        height: 1,
        backgroundColor: "#294132",
        marginVertical: 6,
        marginHorizontal: 5
    }

});

export default styles;
