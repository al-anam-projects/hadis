
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

    // ---------------- MAIN ----------------

    main: {
        flexGrow: 1,
        backgroundColor: "#000000",
        paddingHorizontal: 15,
        paddingVertical: 20,
    },

    main_tablet: {
        flexGrow: 1,
        backgroundColor: "#000000",
        paddingHorizontal: 40,
        paddingVertical: 10,
        alignItems: "center",
    },

    // ---------------- TOP VIEW ----------------

    topView: {
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 20,
    },

    topView_tablet: {
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 30,
    },

    image: {
        width: 200,
        height: 200,
    },

    image_tablet: {
        width: 300,
        height: 300,
    },

    title: {
        color: "#dab309",
        fontWeight: "600",
        fontSize: 20,
    },

    title_tablet: {
        color: "#dab309",
        fontWeight: "600",
        fontSize: 30,
        marginTop: 20,
    },

    subtitle: {
        marginTop: 5,
        color: "#e2e0d8",
        fontWeight: "300",
        fontSize: 12,
    },

    subtitle_tablet: {
        marginTop: 5,
        color: "#e2e0d8",
        fontWeight: "300",
        fontSize: 20,
    },

    // ---------------- MIDDLE ----------------

    middle: {
        width: "100%",
    },

    middle_tablet: {
        width: "100%",
        maxWidth: 650,
        alignSelf: "center",
    },

    // ---------------- MIDDLE TOP ----------------

    middle_top: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 25,
    },

    middle_top_tablet: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 35,
        gap: 15,
    },

    middle_top_cont: {
        borderColor: "#383734",
        borderWidth: 2,
        borderRadius: 10,
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 10,
        width: 150,
    },

    middle_top_cont_tablet: {
        borderColor: "#383734",
        borderWidth: 2,
        borderRadius: 10,
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 15,
        width: 200,
    },

    middle_top_cont_active: {
        borderColor: "#d6ae0f",
        borderBottomWidth: 2,
        shadowColor: "#d6ae0f",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.5,
        elevation: 5,
        borderWidth: 1,
        borderRadius: 10,
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 10,
        width: 150,
    },

    middle_top_cont_active_tablet: {
        borderColor: "#d6ae0f",
        borderBottomWidth: 2,
        shadowColor: "#d6ae0f",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.5,
        elevation: 5,
        borderWidth: 1,
        borderRadius: 10,
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: 15,
        width: 200,
    },

    // ---------------- ICONS ----------------

    icon: {
        color: "#b6b4b0",
        fontSize: 20,
    },

    icon_tablet: {
        color: "#b6b4b0",
        fontSize: 26,
    },

    icon_active: {
        color: "#d6ae0f",
        fontSize: 20,
    },

    icon_active_tablet: {
        color: "#d6ae0f",
        fontSize: 26,
    },

    icon_text: {
        color: "#cac5ba",
        paddingTop: 5,
        fontSize: 12,
    },

    icon_text_tablet: {
        color: "#cac5ba",
        paddingTop: 8,
        fontSize: 16,
    },

    icon_text_active: {
        color: "#d6ae0f",
        fontSize: 13,
    },

    icon_text_active_tablet: {
        color: "#d6ae0f",
        fontSize: 16,
    },

    // ---------------- MIDDLE BOTTOM ----------------

    form_container: {
        backgroundColor: "#3b2a2a",
        borderColor: "#473f3f",
        borderWidth: 2,
        borderRadius: 10,
        marginTop: 10,
        marginLeft: 10,
        marginRight: 10,
        paddingBottom: 20,
    },

    form_container_tablet: {
        backgroundColor: "#3b2a2a",
        borderColor: "#473f3f",
        borderWidth: 2,
        borderRadius: 10,
        marginTop: 20,
        paddingBottom: 30,
        width: "100%",
        alignSelf: "center",
    },

    // ---------------- INPUT CONTAINER ----------------

    email_cont: {
        flexDirection: "row",
        borderColor: "#c7afaf",
        borderWidth: 2,
        marginTop: 20,
        marginLeft: 10,
        marginRight: 10,
        borderRadius: 10,
        padding: 10,
    },

    email_cont_tablet: {
        flexDirection: "row",
        borderColor: "#c7afaf",
        borderWidth: 2,
        marginTop: 25,
        marginLeft: 25,
        marginRight: 25,
        borderRadius: 10,
        padding: 15,
    },

    input_icon: {
        fontSize: 20,
        color: "#a19696",
    },

    input_icon_tablet: {
        fontSize: 26,
        color: "#a19696",
    },

    input_text: {
        flex: 1,
        marginLeft: 20,
        color: "#ad9c9c",
        fontSize: 13,
    },

    input_text_tablet: {
        flex: 1,
        marginLeft: 25,
        color: "#ad9c9c",
        fontSize: 18,
    },

    // ---------------- REMEMBER ME ----------------

    remember_container: {
        flexDirection: "row",
        marginLeft: 30,
        marginTop: 10,
        alignItems: "center",
        gap: 10,
    },

    remember_container_tablet: {
        flexDirection: "row",
        marginLeft: 30,
        marginTop: 20,
        alignItems: "center",
        gap: 15,
    },

    remember: {
        color: "#eccb0e",
        fontSize: 20,
    },

    remember_tablet: {
        color: "#eccb0e",
        fontSize: 26,
    },

    remember_text: {
        color: "#eccb0e",
    },

    remember_text_tablet: {
        color: "#eccb0e",
        fontSize: 18,
    },

    // ---------------- LOGIN BUTTON ----------------

    login_cont: {
        borderColor: "#e0c00b",
        borderWidth: 2,
        backgroundColor: "#e0c00b",
        marginTop: 20,
        padding: 10,
        marginLeft: 10,
        marginRight: 10,
        borderRadius: 10,
    },

    login_cont_tablet: {
        borderColor: "#e0c00b",
        borderWidth: 2,
        backgroundColor: "#e0c00b",
        marginTop: 30,
        padding: 16,
        marginLeft: 25,
        marginRight: 25,
        borderRadius: 10,
    },

    login_text: {
        color: "#000000",
        fontSize: 15,
        textAlign: "center",
        fontWeight: "700",
    },

    login_text_tablet: {
        color: "#000000",
        fontSize: 20,
        textAlign: "center",
        fontWeight: "700",
    },

    // -------------------------- bottom view -----------------------

    top_bar:{

        flexDirection:"row",
        alignItems:"center",
        justifyContent:"space-between",
        marginLeft:10,
        marginRight:10
        


    },

    top_bar_tablet:{
     
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"space-between",
        gap:300

    },

    admin:{

        color:"#cab123",
        fontSize:15,
        marginTop:20,
        borderColor:"#685353",
        borderWidth:2,
        padding:10,
      
        borderRadius:10,
        backgroundColor:"#5c4747",
        fontWeight:600,
        textAlign:"center"
        

    },

     admin_tablet:{

        color:"#cab123",
        fontSize:20,
        marginTop:40,
        borderColor:"#685353",
        borderWidth:2,
        padding:20,
        borderRadius:10,
        backgroundColor:"#5c4747",
        fontWeight:600

    },

    // ------------- footer-----------------

    footer:{

        borderColor:"#0b072b",
        padding:14,
        borderRadius:10,
        borderWidth:1,
        marginTop:20,
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"center",
        gap:10,
        backgroundColor:"#4e525a"
    },

    
    footer_tablet:{

        borderColor:"#0b072b",
        padding:20,
        borderRadius:30,
        borderWidth:1,
        marginTop:40,
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"center",
        gap:10,
        width:200,
        backgroundColor:"#363a46"
    },

    f_text:{

        color:"#f1e3e3",
        fontWeight:600,
        fontSize:15
    },

    f_text_tablet:{
            
        color:"#f1e3e3",
        fontWeight:600,
        fontSize:20

    },

      f_icon:{

        color:"#f1e3e3",
        fontWeight:800,
        fontSize:15
    },

    f_icon_tablet:{
            
        color:"#f1e3e3",
        fontWeight:800,
        fontSize:30

    }



});

export default styles;
