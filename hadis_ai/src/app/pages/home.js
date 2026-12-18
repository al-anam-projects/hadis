
import React, { useEffect } from "react";
import { View, Text, Pressable,ScrollView } from "react-native";
import * as Speech from "expo-speech";
import {useResponsive} from "../../utils/responive"
import styles from "../../styles/Home"
import { Ionicons } from "@expo/vector-icons";

export default function Home() {

   

    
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
   

    return (
        <View style={{backgroundColor:"#0d0d44",flex:1}}>
            {/* --------------- top bar ---------------- */}
            <View style={[isTablet ? styles.top_bar_tablet : styles.top_bar]}>

                <Text style={[isTablet ? styles.top_title_tablet : styles.top_title]} >Assalamu Alaikum</Text>
                <Text style={[isTablet ? styles.top_sub_tablet : styles.top_sub]} >How can i help you today</Text>

            </View>

            {/* ---------- top middle ----------------------- */}

            <View style={{flexDirection:"column",alignItems:"center",justifyContent:"center"}}>

                <View style={[isTablet ? styles.mic_outer_tablet : styles.mic_outer]}>
                    <Pressable onPress={()=>alert("mic clisker")} >
                 <Ionicons name="mic"  color="white" size={30}
                 style={[isTablet ? styles.mic_tablet : styles.mic]}
                 />

                </Pressable>
                </View>

                 <Text style={[isTablet ? styles.mic_text_tablet : styles.mic_text]}>Tap to Speak</Text>
                 <Text style={[isTablet ? styles.mic_sub_tablet : styles.mic_sub]}>Or say Hey hadis</Text>

                
            </View>


            {/* -------------- top bottom ---------------------- */}

            <View>

                {/* ------------user----------------- */}
                {/* ------------user----------------- */}
<ScrollView
  style={[isTablet ? styles.user_area_tablet : styles.user_area]}
  showsVerticalScrollIndicator={false}
  contentContainerStyle={{
    padding: 10,
    paddingBottom: 20
  }} >

    <View style={[isTablet ? styles.user_head_tablet : styles.user_head]}>
        <Ionicons name="mic"  style={[isTablet ? styles.user_head_icon_tablet : styles.user_head_icon]}/>
        <Text  style={[isTablet ? styles.user_head_text_tablet : styles.user_head_text]}>You Said</Text>
        
        
    </View>

</ScrollView>

                 {/* ------------admin----------------- */}
                <ScrollView
  style={[isTablet ? styles.hadis_area_tablet : styles.hadis_area]}
  showsVerticalScrollIndicator={false}
  contentContainerStyle={{
    padding: 10,
    paddingBottom: 20
  }} >

    <View style={[isTablet ? styles.hadis_head_tablet : styles.hadis_head]}>
        <Ionicons name="mic"  style={[isTablet ? styles.hadis_head_icon_tablet : styles.hadis_head_icon]}/>
        <Text  style={[isTablet ? styles.hadis_head_text_tablet : styles.hadis_head_text]}>Hadis says</Text>
        
        
    </View>

</ScrollView>
                
            </View>


            {/* ----------------------------- botttom ------------------------------- */}
            <View>

                
            </View>


{/* ---------------------------- end --------------------------- */}

        </View>
    );
}
