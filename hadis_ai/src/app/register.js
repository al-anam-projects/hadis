
import React, { useState } from "react";

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    Modal
} from "react-native";

import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import api from "../services/api";
import { logout } from "../services/loginService";
import { useResponsive } from "../utils/responive";

import styles from "../styles/register";

export default function RegisterScreen() {

    const router = useRouter();

    // RESPONSIVE
    const {
        isTablet,
        isDesktopOrLargeTablet
    } = useResponsive();

    const tablet = isTablet || isDesktopOrLargeTablet;

    const rs = (mobileStyle, tabletStyle) => [
        mobileStyle,
        tablet && tabletStyle
    ];

    // FORM STATES
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [password, setPassword] = useState("");
    const [pinNumber, setPinNumber] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showPin, setShowPin] = useState(false);

    const [loading, setLoading] = useState(false);
    const [loggingOut, setLoggingOut] = useState(false);

    const [error, setError] = useState("");

    // LOGOUT MODAL
    const [logoutModal, setLogoutModal] = useState(false);

    // OPEN LOGOUT CONFIRMATION
    const handleLogout = () => {

        if (loading || loggingOut) return;

        setLogoutModal(true);

    };

    // CANCEL LOGOUT
    const cancelLogout = () => {

        if (loggingOut) return;

        setLogoutModal(false);

    };

    // CONFIRM LOGOUT
    const confirmLogout = async () => {

        if (loggingOut) return;

        try {

            setLoggingOut(true);

            console.log("Logout started");

            // Remove JWT from local storage / SecureStore
            await logout();

            console.log("JWT token removed");

            setLogoutModal(false);

            // Navigate to login
            router.replace("/login");

        } catch (err) {

            console.log("Logout Error:", err);

            setLogoutModal(false);

            Alert.alert(
                "Logout Failed",
                err.message || "Unable to logout. Please try again."
            );

        } finally {

            setLoggingOut(false);

        }

    };

    // REGISTER VALIDATION
    const handleRegister = async () => {

        if (loading || loggingOut) return;

        setError("");

        const cleanName = fullName.trim();
        const cleanEmail = email.trim().toLowerCase();
        const cleanPhone = phoneNumber.trim();

        if (
            !cleanName ||
            !cleanEmail ||
            !cleanPhone ||
            !password ||
            !pinNumber
        ) {

            setError("Please fill in all fields.");
            return;

        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {

            setError("Please enter a valid email address.");
            return;

        }

        if (!/^\d{10}$/.test(cleanPhone)) {

            setError("Phone number must contain exactly 10 digits.");
            return;

        }

        if (password.length < 6) {

            setError("Password must contain at least 6 characters.");
            return;

        }

        if (!/^\d{4,6}$/.test(pinNumber)) {

            setError("PIN must contain 4 to 6 digits.");
            return;

        }

        try {

            setLoading(true);

            const response = await api.post("/register", {

                fullName: cleanName,
                email: cleanEmail,
                phoneNumber: cleanPhone,
                password: password,
                pinNumber: pinNumber

            });

            console.log(
                "Registration Success:",
                response.data
            );

            // CLEAR FORM
            setFullName("");
            setEmail("");
            setPhoneNumber("");
            setPassword("");
            setPinNumber("");

            setShowPassword(false);
            setShowPin(false);

            setError("");

            Alert.alert(
                "Registration Successful",
                "New family member registered successfully."
            );

        } catch (err) {

            console.log(
                "Registration Error:",
                err.response?.data || err.message
            );

            const status = err.response?.status;

            let message =
                err.response?.data?.message ||
                err.response?.data?.error ||
                err.message ||
                "Registration failed. Please try again.";

            if (status === 401) {

                message = "Your session has expired. Please login again.";

                await logout();

                router.replace("/login");

            } else if (status === 403) {

                message = "Access denied. Only administrators can register members.";

            } else if (status === 409) {

                message = "Email or phone number already exists.";

            }

            setError(message);

        } finally {

            setLoading(false);

        }

    };

    // INPUT FIELD
    const renderInput = (
        label,
        icon,
        value,
        onChangeText,
        placeholder,
        options = {}
    ) => (

        <View>

            <Text style={rs(styles.label, styles.label_tablet)}>
                {label}
            </Text>

            <View style={rs(
                styles.inputContainer,
                styles.inputContainer_tablet
            )}>

                <Ionicons
                    name={icon}
                    style={rs(
                        styles.inputIcon,
                        styles.inputIcon_tablet
                    )}
                />

                <TextInput
                    style={rs(styles.input, styles.input_tablet)}
                    placeholder={placeholder}
                    placeholderTextColor="#777777"
                    value={value}
                    onChangeText={(text) => {

                        onChangeText(text);
                        setError("");

                    }}
                    editable={!loading && !loggingOut}
                    {...options}
                />

                {options.passwordToggle ? (

                    <TouchableOpacity
                        onPress={options.passwordToggle}
                        disabled={loading || loggingOut}
                    >

                        <Ionicons
                            name={
                                options.visible
                                    ? "eye-off-outline"
                                    : "eye-outline"
                            }
                            style={rs(
                                styles.inputIcon,
                                styles.inputIcon_tablet
                            )}
                        />

                    </TouchableOpacity>

                ) : null}

            </View>

        </View>

    );

    // MAIN UI
    return (

        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >

            <ScrollView
                contentContainerStyle={rs(
                    styles.scrollContent,
                    styles.scrollContent_tablet
                )}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >

                <View style={rs(
                    styles.content,
                    styles.content_tablet
                )}>

                    {/* TOP ACTIONS */}

                    <View style={styles.topActions}>

                        <TouchableOpacity
                            style={rs(
                                styles.backButton,
                                styles.backButton_tablet
                            )}
                            onPress={() => router.back()}
                            disabled={loading || loggingOut}
                        >

                            <Ionicons
                                name="arrow-back"
                                style={rs(
                                    styles.topIcon,
                                    styles.topIcon_tablet
                                )}
                            />

                        </TouchableOpacity>

                        <TouchableOpacity
                            style={rs(
                                styles.logoutButton,
                                styles.logoutButton_tablet
                            )}
                            onPress={handleLogout}
                            disabled={loading || loggingOut}
                        >

                            {loggingOut ? (

                                <ActivityIndicator color="#ffffff" />

                            ) : (

                                <>
                                    <Ionicons
                                        name="log-out-outline"
                                        style={rs(
                                            styles.logoutIcon,
                                            styles.logoutIcon_tablet
                                        )}
                                    />

                                    <Text style={rs(
                                        styles.logoutText,
                                        styles.logoutText_tablet
                                    )}>
                                        Logout
                                    </Text>
                                </>

                            )}

                        </TouchableOpacity>

                    </View>

                    {/* HEADER */}

                    <View style={rs(
                        styles.header,
                        styles.header_tablet
                    )}>

                        <View style={rs(
                            styles.iconContainer,
                            styles.iconContainer_tablet
                        )}>

                            <Ionicons
                                name="person-add"
                                style={rs(
                                    styles.headerIcon,
                                    styles.headerIcon_tablet
                                )}
                            />

                        </View>

                        <Text style={rs(
                            styles.title,
                            styles.title_tablet
                        )}>
                            Register Member
                        </Text>

                        <Text style={rs(
                            styles.subtitle,
                            styles.subtitle_tablet
                        )}>
                            Add a new member to your Hadis family.
                        </Text>

                    </View>

                    {/* FORM */}

                    <View style={styles.form}>

                        {renderInput(
                            "Full Name",
                            "person-outline",
                            fullName,
                            setFullName,
                            "Enter full name",
                            {
                                autoCapitalize: "words"
                            }
                        )}

                        {renderInput(
                            "Email Address",
                            "mail-outline",
                            email,
                            setEmail,
                            "Enter email address",
                            {
                                keyboardType: "email-address",
                                autoCapitalize: "none",
                                autoCorrect: false
                            }
                        )}

                        {renderInput(
                            "Phone Number",
                            "call-outline",
                            phoneNumber,
                            (value) => setPhoneNumber(
                                value.replace(/\D/g, "").slice(0, 10)
                            ),
                            "Enter 10 digit phone number",
                            {
                                keyboardType: "phone-pad",
                                maxLength: 10
                            }
                        )}

                        {renderInput(
                            "Password",
                            "lock-closed-outline",
                            password,
                            setPassword,
                            "Create password",
                            {
                                autoCapitalize: "none",
                                secureTextEntry: !showPassword,
                                passwordToggle: () =>
                                    setShowPassword(!showPassword),
                                visible: showPassword
                            }
                        )}

                        {renderInput(
                            "Login PIN",
                            "keypad-outline",
                            pinNumber,
                            (value) => setPinNumber(
                                value.replace(/\D/g, "").slice(0, 6)
                            ),
                            "Create 4 to 6 digit PIN",
                            {
                                keyboardType: "number-pad",
                                maxLength: 6,
                                secureTextEntry: !showPin,
                                passwordToggle: () =>
                                    setShowPin(!showPin),
                                visible: showPin
                            }
                        )}

                        {/* ROLE INFORMATION */}

                        <View style={rs(
                            styles.roleContainer,
                            styles.roleContainer_tablet
                        )}>

                            <Ionicons
                                name="shield-checkmark-outline"
                                style={rs(
                                    styles.roleIcon,
                                    styles.roleIcon_tablet
                                )}
                            />

                            <View style={{ flex: 1 }}>

                                <Text style={rs(
                                    styles.roleTitle,
                                    styles.roleTitle_tablet
                                )}>
                                    Account Type
                                </Text>

                                <Text style={rs(
                                    styles.roleValue,
                                    styles.roleValue_tablet
                                )}>
                                    Family Member (USER)
                                </Text>

                            </View>

                        </View>

                        {/* ERROR */}

                        {error ? (

                            <Text style={rs(
                                styles.errorText,
                                styles.errorText_tablet
                            )}>
                                {error}
                            </Text>

                        ) : null}

                        {/* REGISTER BUTTON */}

                        <TouchableOpacity
                            style={[
                                rs(
                                    styles.registerButton,
                                    styles.registerButton_tablet
                                ),
                                (loading || loggingOut) && {
                                    opacity: 0.6
                                }
                            ]}
                            onPress={handleRegister}
                            disabled={loading || loggingOut}
                        >

                            {loading ? (

                                <ActivityIndicator color="#ffffff" />

                            ) : (

                                <>
                                    <Text style={rs(
                                        styles.registerButtonText,
                                        styles.registerButtonText_tablet
                                    )}>
                                        Register Member
                                    </Text>

                                    <Ionicons
                                        name="arrow-forward"
                                        style={rs(
                                            styles.registerIcon,
                                            styles.registerIcon_tablet
                                        )}
                                    />
                                </>

                            )}

                        </TouchableOpacity>

                    </View>

                </View>

            </ScrollView>

            {/* CROSS-PLATFORM LOGOUT MODAL */}

            <Modal
                visible={logoutModal}
                transparent={true}
                animationType="fade"
                onRequestClose={cancelLogout}
            >

                <View style={{
                    flex: 1,
                    backgroundColor: "rgba(0,0,0,0.65)",
                    justifyContent: "center",
                    alignItems: "center",
                    padding: 24
                }}>

                    <View style={{
                        width: "100%",
                        maxWidth: 360,
                        backgroundColor: "#1E1E1E",
                        borderRadius: 18,
                        padding: 24,
                        alignItems: "center"
                    }}>

                        <Ionicons
                            name="log-out-outline"
                            size={42}
                            color="#FF6B6B"
                        />

                        <Text style={{
                            color: "#FFFFFF",
                            fontSize: 21,
                            fontWeight: "bold",
                            marginTop: 16
                        }}>
                            Confirm Logout
                        </Text>

                        <Text style={{
                            color: "#BBBBBB",
                            fontSize: 15,
                            textAlign: "center",
                            marginTop: 10,
                            marginBottom: 24
                        }}>
                            Are you sure you want to logout from Hadis?
                        </Text>

                        <View style={{
                            flexDirection: "row",
                            width: "100%",
                            gap: 12
                        }}>

                            <TouchableOpacity
                                onPress={cancelLogout}
                                disabled={loggingOut}
                                style={{
                                    flex: 1,
                                    padding: 13,
                                    borderRadius: 10,
                                    backgroundColor: "#383838",
                                    alignItems: "center"
                                }}
                            >

                                <Text style={{
                                    color: "#FFFFFF",
                                    fontWeight: "600"
                                }}>
                                    Cancel
                                </Text>

                            </TouchableOpacity>

                            <TouchableOpacity
                                onPress={confirmLogout}
                                disabled={loggingOut}
                                style={{
                                    flex: 1,
                                    padding: 13,
                                    borderRadius: 10,
                                    backgroundColor: "#D94343",
                                    alignItems: "center"
                                }}
                            >

                                {loggingOut ? (

                                    <ActivityIndicator color="#FFFFFF" />

                                ) : (

                                    <Text style={{
                                        color: "#FFFFFF",
                                        fontWeight: "600"
                                    }}>
                                        Logout
                                    </Text>

                                )}

                            </TouchableOpacity>

                        </View>

                    </View>

                </View>

            </Modal>

        </KeyboardAvoidingView>

    );

}
