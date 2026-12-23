
import { StyleSheet } from "react-native";

const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "#080D0A"
    },

    pageScroll: {
        flex: 1
    },

    pageContent: {
        paddingHorizontal: 16,
        paddingTop: 20,
        paddingBottom: 35,
        width: "100%",
        maxWidth: 1100,
        alignSelf: "center"
    },

    pageHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 23
    },

    pageHeaderTablet: {
        paddingHorizontal: 10,
        marginBottom: 30
    },

    pageTitle: {
        color: "#F1FFF5",
        fontSize: 25,
        fontWeight: "800"
    },

    pageTitleTablet: {
        fontSize: 34
    },

    pageSubtitle: {
        color: "#91A99A",
        fontSize: 13,
        marginTop: 5
    },

    headerIcon: {
        width: 49,
        height: 49,
        borderRadius: 15,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#153322",
        borderWidth: 1,
        borderColor: "#286B43"
    },

    headerIconTablet: {
        width: 62,
        height: 62,
        borderRadius: 18
    },

    addButton: {
        minHeight: 55,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
        paddingHorizontal: 16,
        borderRadius: 15,
        backgroundColor: "#43E68B",
        marginBottom: 28
    },

    addButtonText: {
        color: "#06130B",
        fontSize: 15,
        fontWeight: "800",
        flex: 1,
        textAlign: "center"
    },

    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 14
    },

    sectionTitle: {
        color: "#F1FFF5",
        fontSize: 19,
        fontWeight: "800"
    },

    sectionSubtitle: {
        color: "#82988A",
        fontSize: 11,
        marginTop: 4
    },

    countBadge: {
        minWidth: 35,
        height: 35,
        paddingHorizontal: 9,
        borderRadius: 11,
        backgroundColor: "#153322",
        borderWidth: 1,
        borderColor: "#286B43",
        alignItems: "center",
        justifyContent: "center"
    },

    countText: {
        color: "#43E68B",
        fontSize: 14,
        fontWeight: "800"
    },

    searchRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 9,
        marginBottom: 18
    },

    searchBox: {
        flex: 1,
        minHeight: 49,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 13,
        borderRadius: 14,
        backgroundColor: "#101A13",
        borderWidth: 1,
        borderColor: "#254B33"
    },

    searchInput: {
        flex: 1,
        minWidth: 0,
        color: "#F1FFF5",
        fontSize: 13,
        marginLeft: 9,
        paddingVertical: 9
    },

    searchButton: {
        width: 49,
        height: 49,
        borderRadius: 14,
        backgroundColor: "#43E68B",
        alignItems: "center",
        justifyContent: "center"
    },

    clearSearchButton: {
        alignSelf: "flex-start",
        marginTop: -8,
        marginBottom: 15,
        paddingVertical: 5
    },

    clearSearchText: {
        color: "#43E68B",
        fontSize: 12,
        fontWeight: "600"
    },

    memberList: {
        gap: 12
    },

    memberCard: {
        minHeight: 82,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        padding: 12,
        borderRadius: 16,
        backgroundColor: "#101A13",
        borderWidth: 1,
        borderColor: "#203F2B"
    },

    memberCardTablet: {
        minHeight: 98,
        padding: 17,
        borderRadius: 18
    },

    memberInfo: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        minWidth: 0,
        gap: 11
    },

    avatar: {
        width: 46,
        height: 46,
        borderRadius: 15,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#153322",
        borderWidth: 1,
        borderColor: "#286B43"
    },

    avatarTablet: {
        width: 57,
        height: 57,
        borderRadius: 17
    },

    memberDetails: {
        flex: 1,
        minWidth: 0
    },

    memberName: {
        color: "#F1FFF5",
        fontSize: 14,
        fontWeight: "800"
    },

    memberRelation: {
        color: "#43E68B",
        fontSize: 11,
        fontWeight: "600",
        marginTop: 4
    },

    memberPhone: {
        color: "#91A99A",
        fontSize: 11,
        marginTop: 5
    },

    memberActions: {
        flexDirection: "row",
        alignItems: "center",
        gap: 7,
        marginLeft: 8
    },

    actionButton: {
        width: 38,
        height: 38,
        borderRadius: 12,
        backgroundColor: "#153322",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: "#286B43"
    },

    deleteAction: {
        backgroundColor: "#301A20",
        borderColor: "#5C2934"
    },

    stateBox: {
        minHeight: 210,
        alignItems: "center",
        justifyContent: "center",
        padding: 25,
        gap: 12
    },

    stateText: {
        color: "#91A99A",
        fontSize: 13,
        textAlign: "center",
        lineHeight: 20
    },

    emptyTitle: {
        color: "#F1FFF5",
        fontSize: 17,
        fontWeight: "800",
        textAlign: "center"
    },

    retryButton: {
        paddingHorizontal: 18,
        paddingVertical: 10,
        borderRadius: 11,
        backgroundColor: "#43E68B"
    },

    retryText: {
        color: "#07150C",
        fontSize: 13,
        fontWeight: "800"
    },

    /* MODAL */

    modalOverlay: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.78)",
        paddingHorizontal: 12,
        paddingVertical: 10
    },

    modalBackdrop: {
        ...StyleSheet.absoluteFillObject
    },

    modalCard: {
        width: "100%",
        maxWidth: 560,
        maxHeight: "95%",
        flexShrink: 1,
        backgroundColor: "#0D1711",
        borderRadius: 22,
        borderWidth: 1,
        borderColor: "#28583A",
        paddingHorizontal: 17,
        paddingTop: 11,
        paddingBottom: 12,
        overflow: "hidden",
        elevation: 20
    },

    modalCardTablet: {
        maxWidth: 680,
        maxHeight: "90%",
        paddingHorizontal: 25,
        borderRadius: 25
    },

    modalHandle: {
        width: 42,
        height: 4,
        borderRadius: 5,
        backgroundColor: "#456451",
        alignSelf: "center",
        marginBottom: 12
    },

    modalHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 12
    },

    modalTitle: {
        color: "#F1FFF5",
        fontSize: 19,
        fontWeight: "800"
    },

    modalSubtitle: {
        color: "#82988A",
        fontSize: 11,
        marginTop: 4
    },

    closeButton: {
        width: 37,
        height: 37,
        borderRadius: 12,
        backgroundColor: "#1A2A20",
        borderWidth: 1,
        borderColor: "#345640",
        alignItems: "center",
        justifyContent: "center",
        marginLeft: 12
    },

    formScroll: {
        flexShrink: 1,
        minHeight: 0
    },

    formContent: {
        paddingBottom: 25,
        paddingTop: 3
    },

    field: {
        marginBottom: 14
    },

    inputLabel: {
        color: "#DCEBE1",
        fontSize: 12,
        fontWeight: "700",
        marginBottom: 7
    },

    textInput: {
        width: "100%",
        minHeight: 49,
        paddingHorizontal: 13,
        paddingVertical: 11,
        borderRadius: 12,
        backgroundColor: "#111F16",
        borderWidth: 1,
        borderColor: "#2A4B35",
        color: "#F1FFF5",
        fontSize: 14
    },

    multilineInput: {
        minHeight: 100,
        textAlignVertical: "top",
        paddingTop: 12
    },

    hintText: {
        color: "#82988A",
        fontSize: 10,
        lineHeight: 15,
        marginTop: 5
    },

    relationshipInput: {
        minHeight: 49,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 13,
        borderRadius: 12,
        backgroundColor: "#111F16",
        borderWidth: 1,
        borderColor: "#2A4B35"
    },

    selectedRelation: {
        color: "#F1FFF5",
        fontSize: 14
    },

    placeholderRelation: {
        color: "#718579",
        fontSize: 14
    },

    modalActions: {
        flexDirection: "row",
        gap: 10,
        paddingTop: 12,
        borderTopWidth: 1,
        borderTopColor: "#203F2B"
    },

    cancelButton: {
        flex: 1,
        minHeight: 48,
        borderRadius: 13,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#18251C",
        borderWidth: 1,
        borderColor: "#345640"
    },

    cancelText: {
        color: "#C4D6CA",
        fontSize: 13,
        fontWeight: "700"
    },

    saveButton: {
        flex: 1.4,
        minHeight: 48,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 7,
        borderRadius: 13,
        backgroundColor: "#43E68B"
    },

    saveText: {
        color: "#06130B",
        fontSize: 13,
        fontWeight: "800"
    },

    /* RELATIONSHIP MODAL */

    relationOverlay: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        padding: 18,
        backgroundColor: "rgba(0,0,0,0.78)"
    },

    relationCard: {
        width: "100%",
        maxWidth: 480,
        maxHeight: "80%",
        backgroundColor: "#0D1711",
        borderRadius: 21,
        borderWidth: 1,
        borderColor: "#28583A",
        padding: 17,
        overflow: "hidden"
    },

    relationCardTablet: {
        maxWidth: 560,
        maxHeight: "82%",
        padding: 23
    },

    relationshipScroll: {
        flexShrink: 1
    },

    relationOption: {
        minHeight: 47,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 13,
        marginBottom: 6,
        borderRadius: 12,
        backgroundColor: "#111F16",
        borderWidth: 1,
        borderColor: "#203F2B"
    },

    relationOptionSelected: {
        backgroundColor: "#173725",
        borderColor: "#43E68B"
    },

    relationOptionText: {
        color: "#DCEBE1",
        fontSize: 13,
        fontWeight: "600"
    },

    relationOptionTextSelected: {
        color: "#43E68B",
        fontWeight: "800"
    }

});

export default styles;
