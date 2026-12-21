
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    TextInput,
    Pressable,
    ScrollView,
    Linking
} from "react-native";

import {emailLogin, phoneLogin} from "../services/loginService"

import { useRouter } from "expo-router";

import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";

import styles from "../styles/login";
import { useResponsive } from "../utils/responive";


export default function Login() {

    const router = useRouter()
    // ---------------- STATE MANAGEMENT ----------------

    const [activeTab, setActiveTab] = useState("email");
    const [showpassword, setShowpassword] = useState(false);
    const [checked, setChecked] = useState(false);
    const [loading, setLoading] = useState(false);

    //-------------- data collect ------------------
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [phone,setPhone] = useState("")
    const [pin,setPin] = useState("");
    const [error, setError] = useState("");

    // ------------------ email login --------------------

const handleEmailLogin = async () => {

    if (!email.trim() || !password.trim()) {
        setError("Both fields are required");
        return;
    }

    setError("");

    try {

        const token = await emailLogin(email.trim(), password);



if (token) {
    console.log("Login successful");

    router.replace("/pages/home");
}

    } catch (error) {

        console.log("LOGIN ERROR:", error);

        setError(
            error.response?.data?.message ||
            error.message ||
            "Login failed"
        );
    }
};


 // ------------------ email login --------------------

const handlePhoneLogin = async () => {

    if (!phone.trim() || !pin.trim()) {
        setError("Both fields are required");
        return;
    }

    setError("");

    try {

        const token = await phoneLogin(phone, pin);



if (token) {
    console.log("Login successful");

    router.replace("/pages/home");
}

    } catch (error) {

        console.log("LOGIN ERROR:", error);

        setError(
            error.response?.data?.message ||
            error.message ||
            "Login failed"
        );
    }
};



    // ---------------- RESPONSIVE HOOK ----------------

    const {
        width,
        height,
        isLandscape,
        isSmallPhone,
        isMediumPhone,
        isLargePhone,
        isPhone,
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

    // ---------------- BOTTOM STYLE ----------------
    const headsetStyle = rs(
        styles.headset,
        styles.headset_tablet
    )


    // ---------------- PASSWORD EYE COMPONENT ----------------

    const passwordEye = (

        <TouchableOpacity
            onPress={() => setShowpassword(!showpassword)}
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


    // ---------------- REMEMBER ME COMPONENT ----------------

    const rememberMe = (

        <Pressable
            onPress={() => setChecked(!checked)}
            style={rememberContainerStyle}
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


    // ---------------- LOGIN BUTTON COMPONENT ----------------

    const loginButton = (

        <TouchableOpacity style={loginContainerStyle} onPress={activeTab=="email" ? handleEmailLogin : handlePhoneLogin}>

            <Text style={loginTextStyle}>
                Login
            </Text>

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

            {/* ---------------- MAIN CONTAINER ---------------- */}

            <View style={rs(
                styles.main,
                styles.main_tablet
            )}>

             


                {/* ---------------- TOP VIEW ---------------- */}

                <View style={rs(
                    styles.topView,
                    styles.topView_tablet
                )}>

                    {/* ---------------- LOGO IMAGE ---------------- */}

                    <Image
                        source={require("../../assets/icon/login_logo.png")}
                        style={rs(
                            styles.image,
                            styles.image_tablet
                        )}
                    />


                    {/* ---------------- TITLE ---------------- */}

                    <Text style={rs(
                        styles.title,
                        styles.title_tablet
                    )}>
                        Welcome Back
                    </Text>


                    {/* ---------------- SUBTITLE ---------------- */}

                    <Text style={rs(
                        styles.subtitle,
                        styles.subtitle_tablet
                    )}>
                        Login to continue
                    </Text>

                </View>


                {/* ---------------- MIDDLE VIEW ---------------- */}

                <View style={rs(
                    styles.middle,
                    styles.middle_tablet
                )}>


                    {/* ---------------- MIDDLE TOP ---------------- */}

                    <View style={rs(
                        styles.middle_top,
                        styles.middle_top_tablet
                    )}>


                        {/* ---------------- EMAIL TAB ---------------- */}

                        <TouchableOpacity
                            onPress={() => setActiveTab("email")}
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


                        {/* ---------------- PHONE TAB ---------------- */}

                        <TouchableOpacity
                            onPress={() => setActiveTab("pin")}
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

                    {error !== "" && (
    <Text style={{ color: "red", marginTop: 8 }}>
        {error}
    </Text>
)}


                    {/* ---------------- MIDDLE BOTTOM ---------------- */}

                    <View style={rs(
                        styles.form_container,
                        styles.form_container_tablet
                    )}>


                        {/* ========================================= */}
                        {/*              EMAIL LOGIN                 */}
                        {/* ========================================= */}

                        {activeTab === "email" && (

                            <View>


                                {/* ---------------- EMAIL INPUT ---------------- */}

                                <View style={inputContainerStyle}>

                                    <Ionicons
                                        name="mail-outline"
                                        style={inputIconStyle}
                                    />

                                    <TextInput
                                        placeholder="Enter the email or phone number"
                                        placeholderTextColor="#999"
                                        style={inputTextStyle}
                                        keyboardType="email-address"
                                        autoCapitalize="none"
                                        onChangeText={setEmail}
                                    />

                                </View>


                                {/* ---------------- PASSWORD INPUT ---------------- */}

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
                                         onChangeText={setPassword}
                                    />

                                    {passwordEye}

                                </View>


                                {/* ---------------- REMEMBER ME ---------------- */}

                                {rememberMe}


                                {/* ---------------- LOGIN BUTTON ---------------- */}

                                {loginButton}


                            </View>

                        )}


                        {/* ========================================= */}
                        {/*              PHONE AND PIN               */}
                        {/* ========================================= */}

                        {activeTab === "pin" && (

                            <View>


                                {/* ---------------- PHONE NUMBER INPUT ---------------- */}

                                <View style={inputContainerStyle}>

                                    <Ionicons
                                        name="call-outline"
                                        style={inputIconStyle}
                                    />

                                    <TextInput
                                        placeholder="Enter the phone number"
                                        placeholderTextColor="#999"
                                        keyboardType="number-pad"
                                        onChangeText={setPhone}
                                        maxLength={10}
                                        style={inputTextStyle}
                                    />

                                </View>


                                {/* ---------------- PIN INPUT ---------------- */}

                                <View style={inputContainerStyle}>

                                    <Ionicons
                                        name="lock-closed-outline"
                                        style={inputIconStyle}
                                    />

                                    <TextInput
                                        placeholder="Enter the pin"
                                        placeholderTextColor="#999"
                                        keyboardType="number-pad"
                                        maxLength={10}
                                        onChangeText={setPin}
                                        style={inputTextStyle}
                                        secureTextEntry={!showpassword}
                                    />

                                    {passwordEye}

                                </View>


                                {/* ---------------- REMEMBER ME ---------------- */}

                                {rememberMe}


                                {/* ---------------- LOGIN BUTTON ---------------- */}

                                {loginButton}


                            </View>

                        )}

                    </View>

                </View>

                     {/* ---------------- bottom VIEW ---------------- */}

               
                <View style={[
                    isTablet ? styles.top_bar_tablet :styles.top_bar
                ]}>

                <TouchableOpacity onPress={()=>router.push("/admin_login")}>
                <Text style={[isTablet ? styles.admin_tablet : styles.admin]}>Admin Login</Text>
               </TouchableOpacity>

               <Pressable 
               onPress={() => Linking.openURL("tel:9790051137")}
               style={[isTablet ? styles.footer_tablet : styles.footer]}>
                <Ionicons name="call-outline" style={[isTablet ? styles.f_icon_tablet : styles.f_icon]} />
                <Text style={[isTablet ? styles.f_text_tablet : styles.f_text]}>Contact</Text>
                
               </Pressable>

                </View>


              






{/* ------------------------------ end ------------------------------------------------ */}
            </View>

        </ScrollView>

    );

}
