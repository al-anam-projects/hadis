import {View,Text, Pressable} from "react-native"
import {useResponsive} from "../../utils/responive"
import { Ionicons } from "@expo/vector-icons";
import styles from "../../styles/Header"

export default function Header(){

    const {
        width,
        height,
        isLandscape,
        isSmallPhone,
        isMediumPhone,
        isLargePhone,
        isPhone,
        isTablet,
        isDesktopOrLargeTablet,
    } = useResponsive();


    return(
        <>
        
        <View style={{backgroundColor:"#070431"}}>

        {/* --------------- left header ----------------- */}
            <View style={[isTablet ? styles.head_cont_tablet : styles.head_cont]}>

                <Ionicons name="infinite" color="black" style={[isTablet ? styles.infinity_tablet : styles.infinity]} />
                <View>
                    <Text style={[isTablet ? styles.title_tablet : styles.title]}>Hadis AI</Text>
                    <Text style={[isTablet ? styles.sub_tablet : styles.sub]}>Your Family Assistant</Text>
                </View>

                <Pressable onPress={()=>alert("settings clicked")}>

                 <Ionicons name="settings" color="black" style={[isTablet ? styles.settings_tablet : styles.settings]} />

                </Pressable>


                


            </View>





        </View>
        
        </>
    );
}