
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";

import { useResponsive } from "../../utils/responive";
import styles from "../../styles/Footer";

export default function Footer() {

    const router = useRouter();
    const pathname = usePathname();

    const { isTablet } = useResponsive();

    const menus = [
        { name: "Home", icon: "home", nav: "/pages/home" },
        { name: "Family", icon: "people", nav: "/pages/family" },
        { name: "Reminders", icon: "alarm", nav: "/pages/reminders" },
        { name: "Message", icon: "chatbubbles", nav: "/pages/message" },
        { name: "More", icon: "grid", nav: "/more" }
    ];

    return (
        <View style={[
            styles.footer,
            isTablet && styles.footerTablet
        ]}>

            {menus.map((item) => {

                const isActive = pathname === item.nav;

                return (
                    <TouchableOpacity
                        key={item.name}
                        activeOpacity={0.75}
                        onPress={() => router.push(item.nav)}
                        style={[
                            styles.menuItem,
                            isTablet && styles.menuItemTablet
                        ]}
                    >

                        <View style={[
                            styles.iconBox,
                            isTablet && styles.iconBoxTablet,
                            isActive && styles.activeIconBox
                        ]}>

                            <Ionicons
                                name={
                                    isActive
                                        ? item.icon
                                        : `${item.icon}-outline`
                                }
                                size={isTablet ? 27 : 23}
                                color={isActive ? "#43E68B" : "#829188"}
                            />

                        </View>

                        <Text style={[
                            styles.menuText,
                            isTablet && styles.menuTextTablet,
                            isActive && styles.activeText
                        ]}>
                            {item.name}
                        </Text>

                        {isActive && (
                            <View style={styles.activeIndicator} />
                        )}

                    </TouchableOpacity>
                );
            })}

        </View>
    );
}
