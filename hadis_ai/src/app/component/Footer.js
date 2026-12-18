import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import { useResponsive } from "../../utils/responive";
import styles from "../../styles/Footer";

export default function Footer() {

    const router = useRouter();
    const pathname = usePathname();

    const menus = [
        { name: "Home", icon: "home", nav: "/pages/home" },
        { name: "Family", icon: "people", nav: "/pages/family" },
        { name: "Reminders", icon: "alarm", nav: "/pages/reminders" },
        { name: "Message", icon: "chatbubbles", nav: "/pages/message" },
        { name: "More", icon: "menu", nav: "/more" }
    ];

    const { isTablet } = useResponsive();

    return (
        <View style={[
            isTablet
                ? styles.footer_cont_tablet
                : styles.footer_cont
        ]}>

            {menus.map((item) => {

                const isActive = pathname === item.nav;

                return (
                    <TouchableOpacity
                        key={item.name}
                        activeOpacity={0.7}
                        onPress={() => router.push(item.nav)}
                        style={[
                            isTablet
                                ? styles.icon_cont_tablet
                                : styles.icon_cont
                        ]}
                    >

                        <Ionicons
                            name={
                                isActive
                                    ? item.icon
                                    : `${item.icon}-outline`
                            }
                            style={[
                                isTablet
                                    ? styles.icon_tablet
                                    : styles.icon,
                                isActive && styles.active_icon
                            ]}
                        />

                        <Text style={[
                            isTablet
                                ? styles.text_tablet
                                : styles.text,
                            isActive && styles.active_text
                        ]}>
                            {item.name}
                        </Text>

                    </TouchableOpacity>
                );
            })}

        </View>
    );
}