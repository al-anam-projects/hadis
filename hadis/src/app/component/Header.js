import {View,Text} from "react-native"
import {useResponsive} from "../../utils/responive"
import { Ionicons } from "@expo/vector-icons";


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
        
        <View>

        {/* --------------- left header ----------------- */}
            <View>

                <Ionicons name="Infinite" color="black" />
                


            </View>





        </View>
        
        </>
    );
}