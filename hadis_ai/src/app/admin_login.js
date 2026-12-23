
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    TextInput,
    Pressable,
    ScrollView,
    Linking,
    Alert,
    ActivityIndicator
} from "react-native";

import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

import styles from "../styles/login";
import { useResponsive } from "../utils/responive";

import {
    emailLogin,
    phoneLogin,
    logout
} from "../services/loginService";


export default function AdminLogin() {

    const router = useRouter();

    // ---------------- STATE MANAGEMENT ----------------

    const [activeTab, setActiveTab] = useState("email");
    const [showpassword, setShowpassword] = useState(false);
    const [checked, setChecked] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [phone, setPhone] = useState("");
    const [pin, setPin] = useState("");

    const [loading, setLoading] = useState(false);


    // ---------------- RESPONSIVE HOOK ----------------

    const {
        isTablet,
        isDesktopOrLargeTablet
    } = useResponsive();


    // ---------------- RESPONSIVE CONDITION ----------------

    const tablet = isTablet || isDesktopOrLargeTablet;


    // ---------------- RESPONSIVE STYLE FUNCTION ----------------

    const rs = (phoneStyle, tabletStyle) => [
        phoneStyle,
        tablet && tabletStyle
    ];


    // ---------------- TAB STYLE FUNCTION ----------------

    const tabStyle = (tab) => [

        activeTab === tab
            ? styles.middle_top_cont_active
            : styles.middle_top_cont,

        tablet && (
            activeTab === tab
                ? styles.middle_top_cont_active_tablet
                : styles.middle_top_cont_tablet
        )
    ];


    // ---------------- TAB ICON STYLE ----------------

    const tabIconStyle = (tab) => [

        activeTab === tab
            ? styles.icon_active
            : styles.icon,

        tablet && (
            activeTab === tab
                ? styles.icon_active_tablet
                : styles.icon_tablet
        )
    ];


    // ---------------- TAB TEXT STYLE ----------------

    const tabTextStyle = (tab) => [

        activeTab === tab
            ? styles.icon_text_active
            : styles.icon_text,

        tablet && (
            activeTab === tab
                ? styles.icon_text_active_tablet
                : styles.icon_text_tablet
        )
    ];


    // ---------------- INPUT STYLE ----------------

    const inputContainerStyle = rs(
        styles.email_cont,
        styles.email_cont_tablet
    );

    const inputIconStyle = rs(
        styles.input_icon,
        styles.input_icon_tablet
    );

    const inputTextStyle = rs(
        styles.input_text,
        styles.input_text_tablet
    );


    // ---------------- REMEMBER ME STYLE ----------------

    const rememberContainerStyle = rs(
        styles.remember_container,
        styles.remember_container_tablet
    );

    const rememberIconStyle = rs(
        styles.remember,
        styles.remember_tablet
    );

    const rememberTextStyle = rs(
        styles.remember_text,
        styles.remember_text_tablet
    );


    // ---------------- LOGIN BUTTON STYLE ----------------

    const loginContainerStyle = rs(
        styles.login_cont,
        styles.login_cont_tablet
    );

    const loginTextStyle = rs(
        styles.login_text,
        styles.login_text_tablet
    );


    // =====================================================
    //                 EMAIL ADMIN LOGIN
    // =====================================================

    const handleEmailLogin = async () => {

        if (!email.trim() || !password) {

            Alert.alert(
                "Missing Details",
                "Please enter your email and password."
            );

            return;
        }

        try {

            setLoading(true);

            const result = await emailLogin(
                email.trim(),
                password
            );

            // CHECK ROLE

            if (result.role !== "ADMIN") {

                await logout();

                Alert.alert(
                    "Access Denied",
                    "Only administrators can access registration."
                );

                return;
            }

            // ADMIN ALLOWED

            router.replace("/register");

        } catch (error) {

            console.log(
                "Admin Email Login Error:",
                error.response?.data || error.message
            );

            await logout();

            Alert.alert(
                "Login Failed",
                error.response?.data?.message ||
                error.message ||
                "Invalid email or password."
            );

        } finally {

            setLoading(false);

        }
    };


    // =====================================================
    //                  PHONE + PIN LOGIN
    // =====================================================

    const handlePhoneLogin = async () => {

        if (!phone.trim() || !pin.trim()) {

            Alert.alert(
                "Missing Details",
                "Please enter your phone number and PIN."
            );

            return;
        }

        if (!/^\d{10}$/.test(phone.trim())) {

            Alert.alert(
                "Invalid Phone",
                "Enter a valid 10 digit phone number."
            );

            return;
        }

        try {

            setLoading(true);

            const result = await phoneLogin(
                phone.trim(),
                pin.trim()
            );

            // CHECK ROLE

            if (result.role !== "ADMIN") {

                await logout();

                Alert.alert(
                    "Access Denied",
                    "Only administrators can access registration."
                );

                return;
            }

            // ADMIN ALLOWED

            router.replace("/register");

        } catch (error) {

            console.log(
                "Admin Phone Login Error:",
                error.response?.data || error.message
            );

            await logout();

            Alert.alert(
                "Login Failed",
                error.response?.data?.message ||
                error.message ||
                "Invalid phone number or PIN."
            );

        } finally {

            setLoading(false);

        }
    };


    // =====================================================
    //                   PASSWORD EYE
    // =====================================================

    const passwordEye = (

        <TouchableOpacity
            onPress={() => setShowpassword(!showpassword)}
            disabled={loading}
        >

            <Ionicons
                name={
                    showpassword
                        ? "eye-off-outline"
                        : "eye-outline"
                }
                style={inputIconStyle}
            />

        </TouchableOpacity>

    );


    // =====================================================
    //                    REMEMBER ME
    // =====================================================

    const rememberMe = (

        <Pressable
            onPress={() => setChecked(!checked)}
            style={rememberContainerStyle}
            disabled={loading}
        >

            <Ionicons
                name={
                    checked
                        ? "checkbox"
                        : "square-outline"
                }
                style={rememberIconStyle}
            />

            <Text style={rememberTextStyle}>
                Remember me
            </Text>

        </Pressable>

    );


    // =====================================================
    //                    LOGIN BUTTON
    // =====================================================

    const loginButton = (

        <TouchableOpacity
            style={[
                loginContainerStyle,
                loading && { opacity: 0.6 }
            ]}
            onPress={
                activeTab === "email"
                    ? handleEmailLogin
                    : handlePhoneLogin
            }
            disabled={loading}
        >

            {loading ? (

                <ActivityIndicator color="#ffffff" />

            ) : (

                <Text style={loginTextStyle}>
                    Login
                </Text>

            )}

        </TouchableOpacity>

    );


    // =====================================================
    //                    MAIN RETURN
    // =====================================================

    return (

        <ScrollView

            contentContainerStyle={{
                flexGrow: 1
            }}

            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
        >

            <View style={rs(
                styles.main,
                styles.main_tablet
            )}>


                {/* ---------------- TOP VIEW ---------------- */}

                <View style={rs(
                    styles.topView,
                    styles.topView_tablet
                )}>

                    <Image
                        source={require("../../assets/icon/login_logo.png")}
                        style={rs(
                            styles.image,
                            styles.image_tablet
                        )}
                    />

                    <Text style={rs(
                        styles.title,
                        styles.title_tablet
                    )}>
                        Admin Login
                    </Text>

                    <Text style={rs(
                        styles.subtitle,
                        styles.subtitle_tablet
                    )}>
                        Admin panel login to continue
                    </Text>

                </View>


                {/* ---------------- MIDDLE VIEW ---------------- */}

                <View style={rs(
                    styles.middle,
                    styles.middle_tablet
                )}>


                    {/* ---------------- TABS ---------------- */}

                    <View style={rs(
                        styles.middle_top,
                        styles.middle_top_tablet
                    )}>

                        <TouchableOpacity
                            onPress={() => setActiveTab("email")}
                            disabled={loading}
                        >

                            <View style={tabStyle("email")}>

                                <Ionicons
                                    name="mail-outline"
                                    style={tabIconStyle("email")}
                                />

                                <Text style={tabTextStyle("email")}>
                                    Email & Password
                                </Text>

                            </View>

                        </TouchableOpacity>


                        <TouchableOpacity
                            onPress={() => setActiveTab("pin")}
                            disabled={loading}
                        >

                            <View style={tabStyle("pin")}>

                                <Ionicons
                                    name="call-outline"
                                    style={tabIconStyle("pin")}
                                />

                                <Text style={tabTextStyle("pin")}>
                                    Phone Number & Pin
                                </Text>

                            </View>

                        </TouchableOpacity>

                    </View>


                    {/* ---------------- FORM ---------------- */}

                    <View style={rs(
                        styles.form_container,
                        styles.form_container_tablet
                    )}>


                        {/* EMAIL LOGIN */}

                        {activeTab === "email" && (

                            <View>

                                <View style={inputContainerStyle}>

                                    <Ionicons
                                        name="mail-outline"
                                        style={inputIconStyle}
                                    />

                                    <TextInput
                                        placeholder="Enter admin email"
                                        placeholderTextColor="#999"
                                        style={inputTextStyle}
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        autoCorrect={false}
                                        value={email}
                                        onChangeText={setEmail}
                                        editable={!loading}
                                    />

                                </View>


                                <View style={inputContainerStyle}>

                                    <Ionicons
                                        name="lock-closed-outline"
                                        style={inputIconStyle}
                                    />

                                    <TextInput
                                        placeholder="Enter the password"
                                        placeholderTextColor="#999"
                                        style={inputTextStyle}
                                        secureTextEntry={!showpassword}
                                        value={password}
                                        onChangeText={setPassword}
                                        editable={!loading}
                                    />

                                    {passwordEye}

                                </View>


                                {rememberMe}

                                {loginButton}

                            </View>

                        )}


                        {/* PHONE + PIN LOGIN */}

                        {activeTab === "pin" && (

                            <View>

                                <View style={inputContainerStyle}>

                                    <Ionicons
                                        name="call-outline"
                                        style={inputIconStyle}
                                    />

                                    <TextInput
                                        placeholder="Enter admin phone number"
                                        placeholderTextColor="#999"
                                        keyboardType="number-pad"
                                        maxLength={10}
                                        style={inputTextStyle}
                                        value={phone}
                                        onChangeText={(value) =>
                                            setPhone(
                                                value.replace(/\D/g, "").slice(0, 10)
                                            )
                                        }
                                        editable={!loading}
                                    />

                                </View>


                                <View style={inputContainerStyle}>

                                    <Ionicons
                                        name="lock-closed-outline"
                                        style={inputIconStyle}
                                    />

                                    <TextInput
                                        placeholder="Enter the PIN"
                                        placeholderTextColor="#999"
                                        keyboardType="number-pad"
                                        maxLength={8}
                                        style={inputTextStyle}
                                        secureTextEntry={!showpassword}
                                        value={pin}
                                        onChangeText={(value) =>
                                            setPin(
                                                value.replace(/\D/g, "").slice(0, 8)
                                            )
                                        }
                                        editable={!loading}
                                    />

                                    {passwordEye}

                                </View>


                                {rememberMe}

                                {loginButton}

                            </View>

                        )}

                    </View>

                </View>


                {/* ---------------- BOTTOM VIEW ---------------- */}

                <View style={[
                    isTablet
                        ? styles.top_bar_tablet
                        : styles.top_bar
                ]}>

                    <TouchableOpacity
                        onPress={() => router.push("/login")}
                        disabled={loading}
                    >

                        <Text style={[
                            isTablet
                                ? styles.admin_tablet
                                : styles.admin
                        ]}>
                            User Login
                        </Text>

                    </TouchableOpacity>


                    <Pressable
                        onPress={() => Linking.openURL("tel:9790051137")}
                        style={[
                            isTablet
                                ? styles.footer_tablet
                                : styles.footer
                        ]}
                    >

                        <Ionicons
                            name="call-outline"
                            style={[
                                isTablet
                                    ? styles.f_icon_tablet
                                    : styles.f_icon
                            ]}
                        />

                        <Text style={[
                            isTablet
                                ? styles.f_text_tablet
                                : styles.f_text
                        ]}>
                            Contact
                        </Text>

                    </Pressable>

                </View>

            </View>

        </ScrollView>

    );

}
