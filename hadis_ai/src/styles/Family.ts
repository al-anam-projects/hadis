
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

    // ---------------- COMMON ----------------

    container: {
        flex: 1,
        backgroundColor: "#0d0d44",
        paddingHorizontal: 16
    },


    // ---------------- MOBILE ----------------

    header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingTop: 25,
        paddingBottom: 20
    },

    header_title: {
        fontSize: 25,
        fontWeight: "700",
        color: "#FFFFFF"
    },

    header_sub: {
        fontSize: 12,
        color: "#B9B9D5",
        marginTop: 5
    },

    header_icon: {
        width: 48,
        height: 48,
        borderRadius: 15,
        backgroundColor: "#25255c",
        alignItems: "center",
        justifyContent: "center"
    },


    // ADD BUTTON

    add_container: {
        marginBottom: 22
    },

    add_button: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
        backgroundColor: "#5555CC",
        paddingVertical: 15,
        borderRadius: 12,
        elevation: 4
    },

    add_button_text: {
        color: "#FFFFFF",
        fontSize: 15,
        fontWeight: "700"
    },


    // SECTION HEADER

    section_header: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        marginBottom: 15
    },

    section_title: {
        color: "#FFFFFF",
        fontSize: 17,
        fontWeight: "700"
    },

    count_badge: {
        backgroundColor: "#303078",
        minWidth: 27,
        height: 27,
        borderRadius: 20,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 7
    },

    count_text: {
        color: "#FFFFFF",
        fontSize: 12,
        fontWeight: "700"
    },


    // MEMBER LIST

    member_list: {
        paddingBottom: 30,
        gap: 12
    },

    member_card: {
        backgroundColor: "#191957",
        borderWidth: 1,
        borderColor: "#303078",
        borderRadius: 14,
        padding: 15,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },

    member_info: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
        gap: 12
    },

    member_avatar: {
        width: 48,
        height: 48,
        borderRadius: 25,
        backgroundColor: "#303078",
        alignItems: "center",
        justifyContent: "center"
    },

    member_details: {
        flex: 1,
        gap: 5
    },

    member_name: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "700"
    },

    member_relation: {
        color: "#AEB7E8",
        fontSize: 12
    },

    member_actions: {
        flexDirection: "row",
        alignItems: "center",
        gap: 8
    },

    action_button: {
        width: 38,
        height: 38,
        borderRadius: 10,
        backgroundColor: "#25255c",
        alignItems: "center",
        justifyContent: "center"
    },


    // EMPTY / LOADING

    center_area: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 20,
        gap: 12
    },

    status_text: {
        color: "#B9B9D5",
        fontSize: 13,
        textAlign: "center"
    },

    empty_title: {
        color: "#FFFFFF",
        fontSize: 18,
        fontWeight: "700"
    },

    retry_button: {
        backgroundColor: "#5555CC",
        paddingHorizontal: 22,
        paddingVertical: 10,
        borderRadius: 10,
        marginTop: 8
    },

    retry_text: {
        color: "#FFFFFF",
        fontWeight: "700"
    },


    // MODAL

    modal_overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.75)",
        justifyContent: "center",
        alignItems: "center",
        padding: 18
    },

    modal_box: {
        width: "100%",
        maxWidth: 450,
        backgroundColor: "#191957",
        borderRadius: 18,
        padding: 20,
        borderWidth: 1,
        borderColor: "#44449A"
    },

    modal_header: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 22
    },

    modal_title: {
        color: "#FFFFFF",
        fontSize: 19,
        fontWeight: "700"
    },

    input_label: {
        color: "#D6D8F5",
        fontSize: 13,
        fontWeight: "600",
        marginBottom: 9,
        marginTop: 12
    },

    text_input: {
        height: 50,
        backgroundColor: "#101044",
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#44449A",
        paddingHorizontal: 14,
        color: "#FFFFFF",
        fontSize: 14
    },

    relationship_input: {
        height: 50,
        backgroundColor: "#101044",
        borderRadius: 10,
        borderWidth: 1,
        borderColor: "#44449A",
        paddingHorizontal: 14,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },

    selected_relation: {
        color: "#FFFFFF",
        fontSize: 14
    },

    placeholder_relation: {
        color: "#8888A8",
        fontSize: 14
    },

    modal_actions: {
        flexDirection: "row",
        gap: 12,
        marginTop: 25
    },

    cancel_button: {
        flex: 1,
        height: 48,
        backgroundColor: "#303078",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },

    cancel_text: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "600"
    },

    save_button: {
        flex: 1,
        height: 48,
        backgroundColor: "#5555CC",
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center"
    },

    save_text: {
        color: "#FFFFFF",
        fontSize: 14,
        fontWeight: "700"
    },


    // RELATIONSHIP OPTIONS

    relation_list_box: {
        width: "100%",
        maxWidth: 450,
        maxHeight: "75%",
        backgroundColor: "#191957",
        borderRadius: 18,
        padding: 18
    },

    relation_option: {
        minHeight: 49,
        paddingHorizontal: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottomWidth: 1,
        borderBottomColor: "#303078"
    },

    relation_option_selected: {
        backgroundColor: "#25255c",
        borderRadius: 8
    },

    relation_option_text: {
        color: "#FFFFFF",
        fontSize: 14
    },


    // ---------------- TABLET ----------------

    header_tablet: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingTop: 40,
        paddingBottom: 30,
        paddingHorizontal: 20
    },

    header_title_tablet: {
        fontSize: 38,
        fontWeight: "700",
        color: "#FFFFFF"
    },

    header_sub_tablet: {
        fontSize: 17,
        color: "#B9B9D5",
        marginTop: 8
    },

    header_icon_tablet: {
        width: 70,
        height: 70,
        borderRadius: 20,
        backgroundColor: "#25255c",
        alignItems: "center",
        justifyContent: "center"
    },


    // TABLET ADD BUTTON

    add_button_tablet: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        backgroundColor: "#5555CC",
        paddingVertical: 20,
        borderRadius: 14,
        elevation: 5
    },

    add_button_text_tablet: {
        color: "#FFFFFF",
        fontSize: 20,
        fontWeight: "700"
    },


    // TABLET SECTION

    section_title_tablet: {
        color: "#FFFFFF",
        fontSize: 24,
        fontWeight: "700"
    },


    // TABLET MEMBER LIST

    member_list_tablet: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: 16,
        paddingBottom: 35
    },

    member_card_tablet: {
        width: "48%",
        minHeight: 105,
        backgroundColor: "#191957",
        borderWidth: 1,
        borderColor: "#303078",
        borderRadius: 16,
        padding: 18,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },

    member_avatar_tablet: {
        width: 65,
        height: 65,
        borderRadius: 35,
        backgroundColor: "#303078",
        alignItems: "center",
        justifyContent: "center"
    },

    member_name_tablet: {
        color: "#FFFFFF",
        fontSize: 20,
        fontWeight: "700"
    },

    member_relation_tablet: {
        color: "#AEB7E8",
        fontSize: 15
    },

    action_button_tablet: {
        width: 45,
        height: 45,
        borderRadius: 12,
        backgroundColor: "#25255c",
        alignItems: "center",
        justifyContent: "center"
    },


    // TABLET EMPTY

    empty_title_tablet: {
        color: "#FFFFFF",
        fontSize: 25,
        fontWeight: "700"
    },


    // TABLET MODAL

    modal_box_tablet: {
        width: "75%",
        maxWidth: 650,
        backgroundColor: "#191957",
        borderRadius: 22,
        padding: 30,
        borderWidth: 1,
        borderColor: "#44449A"
    },

    modal_title_tablet: {
        color: "#FFFFFF",
        fontSize: 27,
        fontWeight: "700"
    },

    text_input_tablet: {
        height: 60,
        backgroundColor: "#101044",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#44449A",
        paddingHorizontal: 18,
        color: "#FFFFFF",
        fontSize: 18
    },

    relationship_input_tablet: {
        height: 60,
        backgroundColor: "#101044",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#44449A",
        paddingHorizontal: 18,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },

    relation_list_box_tablet: {
        width: "65%",
        maxWidth: 650,
        maxHeight: "80%",
        backgroundColor: "#191957",
        borderRadius: 22,
        padding: 25
    }

});


export default styles;
