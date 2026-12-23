
import { useState } from "react";

import {
    View,
    Text,
    Pressable,
    Alert,
    Platform
} from "react-native";

import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { useResponsive } from "../../utils/responive";
import styles from "../../styles/Header";

import {
    logout,
    getToken
} from "../../services/authStorage";

export default function Header() {

    const router = useRouter();

    const [menuVisible, setMenuVisible] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const { isTablet } = useResponsive();

    // ADMIN
    const handleAdmin = () => {
        setMenuVisible(false);
        router.push("/admin_login");
    };

    // SETTINGS
    const handleSettings = () => {
        setMenuVisible(false);

        Alert.alert(
            "Settings",
            "Settings page coming soon."
        );
    };

    // LOGOUT

const handleLogout = async () => {

    if (loggingOut) return;

    const performLogout = async () => {

        try {

            setLoggingOut(true);
            setMenuVisible(false);

            await logout();

            const token = await getToken();

            if (token) {
                throw new Error("Token deletion failed");
            }

            router.replace("/login");

        } catch (error) {

            console.log("Logout error:", error);

            if (Platform.OS === "web") {
                window.alert("Unable to clear your login session.");
            } else {
                Alert.alert(
                    "Logout Failed",
                    "Unable to clear your login session."
                );
            }

        } finally {
            setLoggingOut(false);
        }
    };

    if (Platform.OS === "web") {

        const confirmed = window.confirm(
            "Are you sure you want to logout?"
        );

        if (confirmed) {
            await performLogout();
        }

    } else {

        Alert.alert(
            "Logout",
            "Are you sure you want to logout?",
            [
                {
                    text: "Cancel",
                    style: "cancel"
                },
                {
                    text: "Logout",
                    style: "destructive",
                    onPress: performLogout
                }
            ]
        );
    }
};

    // MENU ITEM
    const MenuItem = ({ icon, title, onPress, danger = false }) => (

        <Pressable
            onPress={onPress}
            style={({ pressed }) => [
                styles.menuItem,
                pressed && styles.menuItemPressed
            ]}
        >

            <View style={[
                styles.menuIconBox,
                danger && styles.dangerIconBox
            ]}>

                <Ionicons
                    name={icon}
                    size={20}
                    color={danger ? "#ff647c" : "#43e68b"}
                />

            </View>

            <Text style={[
                styles.menuText,
                danger && styles.logoutText
            ]}>
                {title}
            </Text>

            <View style={{ flex: 1 }} />

            <Ionicons
                name="chevron-forward"
                size={16}
                color="#65766d"
            />

        </Pressable>
    );

    return (

        <View style={styles.headerWrapper}>

            {/* NORMAL HEADER */}

            <View style={[
                styles.header,
                isTablet && styles.headerTablet
            ]}>

                {/* LEFT LOGO */}

                <View style={[
                    styles.logoBox,
                    isTablet && styles.logoBoxTablet
                ]}>

                    <Ionicons
                        name="infinite"
                        size={isTablet ? 38 : 29}
                        color="#43e68b"
                    />

                </View>

                {/* CENTER TITLE */}

                <View style={styles.centerTitle}>

                    <Text style={[
                        styles.title,
                        isTablet && styles.titleTablet
                    ]}>
                        Hadis AI
                    </Text>

                    <Text style={[
                        styles.subtitle,
                        isTablet && styles.subtitleTablet
                    ]}>
                        Your Family Assistant
                    </Text>

                </View>

                {/* RIGHT THREE DOTS */}

                <Pressable
                    onPress={() => setMenuVisible(!menuVisible)}
                    disabled={loggingOut}
                    style={styles.dotsButton}
                >

                    <Ionicons
                        name="ellipsis-vertical"
                        size={isTablet ? 29 : 24}
                        color="#43e68b"
                    />

                </Pressable>

            </View>

            {/* DROPDOWN */}

            {menuVisible && (

                <>

                    <Pressable
                        style={styles.outsideArea}
                        onPress={() => setMenuVisible(false)}
                    />

                    <View style={[
                        styles.dropdown,
                        isTablet && styles.dropdownTablet
                    ]}>

                        <Text style={styles.menuHeading}>
                            ACCOUNT MENU
                        </Text>

                        <MenuItem
                            icon="shield-checkmark-outline"
                            title="Admin"
                            onPress={handleAdmin}
                        />

                        <MenuItem
                            icon="settings-outline"
                            title="Settings"
                            onPress={handleSettings}
                        />

                        <View style={styles.divider} />

                        <MenuItem
                            icon="log-out-outline"
                            title="Logout"
                            onPress={handleLogout}
                            danger
                        />

                    </View>

                </>

            )}

        </View>
    );
}
