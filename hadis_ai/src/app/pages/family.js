
import React, { useEffect, useState } from "react";

import {
    View,
    Text,
    TextInput,
    ScrollView,
    Pressable,
    Modal,
    Alert,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform
} from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { useResponsive } from "../../utils/responive";
import styles from "../../styles/Family";

import {
    addFamilyMember,
    getFamilyMembers,
    updateFamilyMember,
    deleteFamilyMember,
    searchFamilyMembers
} from "../../services/familyService";


// AVAILABLE RELATIONSHIPS
const relationships = [
    "FATHER",
    "MOTHER",
    "HUSBAND",
    "WIFE",
    "SON",
    "DAUGHTER",
    "BROTHER",
    "SISTER",
    "ELDER_BROTHER",
    "YOUNGER_BROTHER",
    "ELDER_SISTER",
    "YOUNGER_SISTER",
    "DAUGHTER_IN_LAW",
    "SON_IN_LAW",
    "GRANDFATHER",
    "GRANDMOTHER",
    "UNCLE",
    "AUNT",
    "COUSIN",
    "OTHER"
];


export default function FamilyScreen() {

    // RESPONSIVE
    const {
        isTablet,
        isDesktopOrLargeTablet
    } = useResponsive();

    const tablet = isTablet || isDesktopOrLargeTablet;


    // STATES
    const [members, setMembers] = useState([]);
    // FAMILY SEARCH
const [searchKeyword, setSearchKeyword] = useState("");
const [searching, setSearching] = useState(false);
const [searchActive, setSearchActive] = useState(false);

    const [memberName, setMemberName] = useState("");
    const [relationship, setRelationship] = useState("");

    const [aliases, setAliases] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [whatsappNumber, setWhatsappNumber] = useState("");
    const [dateOfBirth, setDateOfBirth] = useState("");
    const [anniversaryDate, setAnniversaryDate] = useState("");
    const [notes, setNotes] = useState("");

    const [editingMember, setEditingMember] = useState(null);

    const [modalVisible, setModalVisible] = useState(false);
    const [relationshipVisible, setRelationshipVisible] = useState(false);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");


    // RESET FORM
    const resetForm = () => {
        setMemberName("");
        setRelationship("");
        setAliases("");
        setPhoneNumber("");
        setWhatsappNumber("");
        setDateOfBirth("");
        setAnniversaryDate("");
        setNotes("");
    };

    // SEARCH FAMILY MEMBERS
const handleSearch = async () => {

    const keyword = searchKeyword.trim();

    if (!keyword) {
        Alert.alert(
            "Search",
            "Please enter a name, alias or phone number."
        );
        return;
    }

    try {
        setSearching(true);
        setError("");

        const result = await searchFamilyMembers(keyword);

        setMembers(result);
        setSearchActive(true);

    } catch (err) {
        console.log("Family search error:", err);

        Alert.alert(
            "Search Error",
            err.response?.data?.message ||
            "Unable to search family members."
        );

    } finally {
        setSearching(false);
    }
};


// CLEAR SEARCH
const clearSearch = async () => {
    setSearchKeyword("");
    setSearchActive(false);
    await loadFamilyMembers();
};


    // GET FAMILY MEMBERS
    const loadFamilyMembers = async () => {

        try {
            setError("");

            const result = await getFamilyMembers();

            setMembers(result);

        } catch (err) {

            console.log("Family loading error:", err);

            setError(
                "Unable to load family members. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };


    useEffect(() => {
        loadFamilyMembers();
    }, []);


    // OPEN ADD MODAL
    const openAddModal = () => {

        setEditingMember(null);
        resetForm();

        setModalVisible(true);
    };


    // OPEN EDIT MODAL
    const openEditModal = (member) => {

        setEditingMember(member);

        setMemberName(member.memberName || "");
        setRelationship(member.relationship || "");

        setAliases(member.aliases || "");
        setPhoneNumber(member.phoneNumber || "");
        setWhatsappNumber(member.whatsappNumber || "");

        setDateOfBirth(member.dateOfBirth || "");
        setAnniversaryDate(member.anniversaryDate || "");

        setNotes(member.notes || "");

        setModalVisible(true);
    };


    // CLOSE MODAL
    const closeModal = () => {

        if (saving) return;

        setModalVisible(false);
        setRelationshipVisible(false);
        setEditingMember(null);

        resetForm();
    };


    // SAVE MEMBER
    const handleSaveMember = async () => {

        if (!memberName.trim()) {

            Alert.alert(
                "Name required",
                "Please enter the family member's name."
            );

            return;
        }

        if (!relationship) {

            Alert.alert(
                "Relationship required",
                "Please select a relationship."
            );

            return;
        }

        // VALIDATE OPTIONAL DATE FIELDS
        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

        if (dateOfBirth.trim() && !dateRegex.test(dateOfBirth.trim())) {

            Alert.alert(
                "Invalid date",
                "Date of birth must use YYYY-MM-DD format."
            );

            return;
        }

        if (
            anniversaryDate.trim() &&
            !dateRegex.test(anniversaryDate.trim())
        ) {

            Alert.alert(
                "Invalid date",
                "Anniversary date must use YYYY-MM-DD format."
            );

            return;
        }


        // REQUEST DATA
        const data = {

            memberName: memberName.trim(),

            relationship,

            aliases: aliases.trim() || null,

            phoneNumber: phoneNumber.trim() || null,

            whatsappNumber: whatsappNumber.trim() || null,

            dateOfBirth: dateOfBirth.trim() || null,

            anniversaryDate: anniversaryDate.trim() || null,

            notes: notes.trim() || null
        };


        try {

            setSaving(true);

            if (editingMember) {

                await updateFamilyMember(
                    editingMember.id,
                    data
                );

            } else {

                await addFamilyMember(data);

            }

            const wasEditing = !!editingMember;

            setModalVisible(false);
            setEditingMember(null);
            resetForm();

            await loadFamilyMembers();

            Alert.alert(
                "Success",
                wasEditing
                    ? "Family member updated successfully."
                    : "Family member added successfully."
            );

        } catch (err) {

            console.log("Family save error:", err);

            Alert.alert(
                "Error",
                err.response?.data?.message ||
                "Unable to save family member."
            );

        } finally {
            setSaving(false);
        }
    };


    // DELETE MEMBER
    const handleDeleteMember = async (member) => {

        if (Platform.OS === "web") {

            const confirmed = window.confirm(
                `Are you sure you want to delete ${member.memberName}?`
            );

            if (!confirmed) return;

            try {

                await deleteFamilyMember(member.id);

                await loadFamilyMembers();

                window.alert("Family member deleted successfully.");

            } catch (err) {

                console.log("Delete error:", err);

                window.alert(
                    err.response?.data?.message ||
                    "Unable to delete family member."
                );
            }

            return;
        }


        Alert.alert(
            "Delete Family Member",
            `Are you sure you want to delete ${member.memberName}?`,
            [
                {
                    text: "Cancel",
                    style: "cancel"
                },
                {
                    text: "Delete",
                    style: "destructive",

                    onPress: async () => {

                        try {

                            await deleteFamilyMember(member.id);

                            await loadFamilyMembers();

                        } catch (err) {

                            console.log("Delete error:", err);

                            Alert.alert(
                                "Error",
                                "Unable to delete family member."
                            );
                        }
                    }
                }
            ]
        );
    };


    // FORMAT RELATIONSHIP
    const formatRelationship = (value) => {

        if (!value) return "";

        return value
            .replaceAll("_", " ")
            .toLowerCase()
            .replace(/\b\w/g, letter => letter.toUpperCase());
    };


    // REUSABLE INPUT FIELD
    const renderInput = (
        label,
        value,
        onChangeText,
        placeholder,
        options = {}
    ) => {

        return (
            <View>

                <Text style={styles.input_label}>
                    {label}
                </Text>

                <TextInput
                    value={value}
                    onChangeText={onChangeText}
                    placeholder={placeholder}
                    placeholderTextColor="#8888A8"
                    style={[
                        tablet
                            ? styles.text_input_tablet
                            : styles.text_input,
                        options.multiline && {
                            minHeight: 90,
                            textAlignVertical: "top",
                            paddingTop: 12
                        }
                    ]}
                    maxLength={options.maxLength}
                    keyboardType={options.keyboardType || "default"}
                    multiline={options.multiline || false}
                    editable={!saving}
                    autoCapitalize={options.autoCapitalize || "sentences"}
                />

                {options.hint && (
                    <Text style={{
                        color: "#8888A8",
                        fontSize: 11,
                        marginTop: 4,
                        marginBottom: 8
                    }}>
                        {options.hint}
                    </Text>
                )}

            </View>
        );
    };


    // FAMILY MEMBER CARD
    const renderMember = (member) => {

        return (

            <View
                key={member.id}
                style={[
                    tablet
                        ? styles.member_card_tablet
                        : styles.member_card
                ]}
            >

                <View style={styles.member_info}>

                    <View style={[
                        tablet
                            ? styles.member_avatar_tablet
                            : styles.member_avatar
                    ]}>

                        <Ionicons
                            name="person"
                            size={tablet ? 30 : 24}
                            color="#B9C7FF"
                        />

                    </View>


                    <View style={styles.member_details}>

                        <Text style={[
                            tablet
                                ? styles.member_name_tablet
                                : styles.member_name
                        ]}>

                            {member.memberName}

                        </Text>


                        <Text style={[
                            tablet
                                ? styles.member_relation_tablet
                                : styles.member_relation
                        ]}>

                            {formatRelationship(member.relationship)}

                        </Text>

                        {!!member.phoneNumber && (
                            <Text style={styles.member_relation}>
                                {member.phoneNumber}
                            </Text>
                        )}

                    </View>

                </View>


                <View style={styles.member_actions}>

                    <Pressable
                        onPress={() => openEditModal(member)}
                        style={[
                            tablet
                                ? styles.action_button_tablet
                                : styles.action_button
                        ]}
                    >

                        <Ionicons
                            name="create-outline"
                            size={tablet ? 25 : 21}
                            color="#AFC1FF"
                        />

                    </Pressable>


                    <Pressable
                        onPress={() => handleDeleteMember(member)}
                        style={[
                            tablet
                                ? styles.action_button_tablet
                                : styles.action_button
                        ]}
                    >

                        <Ionicons
                            name="trash-outline"
                            size={tablet ? 25 : 21}
                            color="#FF7777"
                        />

                    </Pressable>

                </View>

            </View>
        );
    };


    // MAIN UI
    return (

        <View style={styles.container}>

            {/* HEADER */}

            <View style={[
                tablet
                    ? styles.header_tablet
                    : styles.header
            ]}>

                <View>

                    <Text style={[
                        tablet
                            ? styles.header_title_tablet
                            : styles.header_title
                    ]}>
                        My Family
                    </Text>


                    <Text style={[
                        tablet
                            ? styles.header_sub_tablet
                            : styles.header_sub
                    ]}>
                        Manage your family members
                    </Text>

                </View>


                <View style={[
                    tablet
                        ? styles.header_icon_tablet
                        : styles.header_icon
                ]}>

                    <Ionicons
                        name="people"
                        size={tablet ? 35 : 27}
                        color="#B9C7FF"
                    />

                </View>

            </View>


            {/* ADD MEMBER BUTTON */}

            <View style={styles.add_container}>

                <Pressable
                    onPress={openAddModal}
                    style={[
                        tablet
                            ? styles.add_button_tablet
                            : styles.add_button
                    ]}
                >

                    <Ionicons
                        name="person-add"
                        color="#FFFFFF"
                        size={tablet ? 25 : 21}
                    />

                    <Text style={[
                        tablet
                            ? styles.add_button_text_tablet
                            : styles.add_button_text
                    ]}>
                        Add Family Member
                    </Text>

                </Pressable>

            </View>


            {/* MEMBER COUNT */}

            <View style={styles.section_header}>

                <Text style={[
                    tablet
                        ? styles.section_title_tablet
                        : styles.section_title
                ]}>
                    {searchActive ? "Search Results" : "Family Members"}
                </Text>


                <View style={styles.count_badge}>

                    <Text style={styles.count_text}>
                        {members.length}
                    </Text>

                </View>

            </View>

            {/* FAMILY SEARCH */}

<View style={{
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: tablet ? 30 : 16,
    marginTop: 15,
    marginBottom: 15,
    gap: 8
}}>

    <View style={{
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#202039",
        borderRadius: 12,
        paddingHorizontal: 12,
        minHeight: tablet ? 55 : 48,
        borderWidth: 1,
        borderColor: "#44446A"
    }}>

        <Ionicons
            name="search"
            size={22}
            color="#B9C7FF"
        />

        <TextInput
            value={searchKeyword}
            onChangeText={setSearchKeyword}
            placeholder="Search name, alias or phone..."
            placeholderTextColor="#8888A8"
            style={{
                flex: 1,
                color: "#FFFFFF",
                fontSize: tablet ? 17 : 14,
                marginLeft: 10,
                paddingVertical: 8
            }}
            returnKeyType="search"
            onSubmitEditing={handleSearch}
        />

        {searchKeyword.length > 0 && (
            <Pressable onPress={clearSearch}>
                <Ionicons
                    name="close-circle"
                    size={21}
                    color="#B9C7FF"
                />
            </Pressable>
        )}

    </View>

    <Pressable
        onPress={handleSearch}
        disabled={searching}
        style={{
            backgroundColor: "#6565E8",
            paddingHorizontal: tablet ? 22 : 16,
            minHeight: tablet ? 55 : 48,
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 12
        }}
    >

        {searching ? (
            <ActivityIndicator color="#FFFFFF" />
        ) : (
            <Text style={{
                color: "#FFFFFF",
                fontWeight: "600",
                fontSize: tablet ? 16 : 14
            }}>
                Search
            </Text>
        )}

    </Pressable>

</View>


            {/* FAMILY LIST */}

            {loading ? (

                <View style={styles.center_area}>

                    <ActivityIndicator
                        size="large"
                        color="#7777FF"
                    />

                    <Text style={styles.status_text}>
                        Loading family members...
                    </Text>

                </View>

            ) : error ? (

                <View style={styles.center_area}>

                    <Ionicons
                        name="cloud-offline-outline"
                        size={45}
                        color="#FF8888"
                    />

                    <Text style={styles.status_text}>
                        {error}
                    </Text>


                    <Pressable
                        onPress={loadFamilyMembers}
                        style={styles.retry_button}
                    >

                        <Text style={styles.retry_text}>
                            Try Again
                        </Text>

                    </Pressable>

                </View>

            ) : members.length === 0 ? (

                <View style={styles.center_area}>

                    <Ionicons
                        name="people-outline"
                        size={60}
                        color="#7777AA"
                    />

                    <Text style={[
                        tablet
                            ? styles.empty_title_tablet
                            : styles.empty_title
                    ]}>
{searchActive
    ? "No Matching Family Members"
    : "No Family Members Yet"}                    </Text>


                    <Text style={styles.status_text}>
{searchActive
    ? "Try another name, alias or phone number."
    : "Add your family members to get started."}                    </Text>

                </View>

            ) : (

                <ScrollView
                    showsVerticalScrollIndicator={false}
                    contentContainerStyle={[
                        tablet
                            ? styles.member_list_tablet
                            : styles.member_list
                    ]}
                >

                    {members.map(renderMember)}

                </ScrollView>

            )}


            {/* ADD / EDIT MODAL */}

            <Modal
                visible={modalVisible}
                transparent
                animationType="fade"
                onRequestClose={closeModal}
            >

                <KeyboardAvoidingView
                    style={styles.modal_overlay}
                    behavior={
                        Platform.OS === "ios"
                            ? "padding"
                            : undefined
                    }
                >

                    <View style={[
                        tablet
                            ? styles.modal_box_tablet
                            : styles.modal_box
                    ]}>

                        {/* MODAL HEADER */}

                        <View style={styles.modal_header}>

                            <Text style={[
                                tablet
                                    ? styles.modal_title_tablet
                                    : styles.modal_title
                            ]}>

                                {editingMember
                                    ? "Edit Member"
                                    : "Add Family Member"}

                            </Text>


                            <Pressable
                                onPress={closeModal}
                                disabled={saving}
                            >

                                <Ionicons
                                    name="close"
                                    size={28}
                                    color="#FFFFFF"
                                />

                            </Pressable>

                        </View>


                        {/* FORM FIELDS */}

                        <ScrollView
                            style={{
                                maxHeight: tablet ? 550 : 400
                            }}
                            showsVerticalScrollIndicator={true}
                            keyboardShouldPersistTaps="handled"
                        >

                            {/* MEMBER NAME */}

                            {renderInput(
                                "Member Name",
                                memberName,
                                setMemberName,
                                "Enter member name",
                                { maxLength: 100 }
                            )}


                            {/* RELATIONSHIP */}

                            <Text style={styles.input_label}>
                                Relationship
                            </Text>


                            <Pressable
                                onPress={() => setRelationshipVisible(true)}
                                disabled={saving}
                                style={[
                                    tablet
                                        ? styles.relationship_input_tablet
                                        : styles.relationship_input
                                ]}
                            >

                                <Text style={[
                                    relationship
                                        ? styles.selected_relation
                                        : styles.placeholder_relation
                                ]}>

                                    {relationship
                                        ? formatRelationship(relationship)
                                        : "Select relationship"}

                                </Text>


                                <Ionicons
                                    name="chevron-down"
                                    size={22}
                                    color="#B9C7FF"
                                />

                            </Pressable>


                            {/* ALIASES */}

                            {renderInput(
                                "Aliases / Nicknames",
                                aliases,
                                setAliases,
                                "Example: Ansu, Anna",
                                {
                                    maxLength: 255,
                                    hint: "Other names Hadis can use to identify this person."
                                }
                            )}


                            {/* PHONE NUMBER */}

                            {renderInput(
                                "Phone Number",
                                phoneNumber,
                                setPhoneNumber,
                                "Enter phone number",
                                {
                                    maxLength: 20,
                                    keyboardType: "phone-pad"
                                }
                            )}


                            {/* WHATSAPP NUMBER */}

                            {renderInput(
                                "WhatsApp Number",
                                whatsappNumber,
                                setWhatsappNumber,
                                "Enter WhatsApp number",
                                {
                                    maxLength: 20,
                                    keyboardType: "phone-pad"
                                }
                            )}


                            {/* DATE OF BIRTH */}

                            {renderInput(
                                "Date of Birth",
                                dateOfBirth,
                                setDateOfBirth,
                                "YYYY-MM-DD",
                                {
                                    maxLength: 10,
                                    hint: "Example: 2000-05-15"
                                }
                            )}


                            {/* ANNIVERSARY DATE */}

                            {renderInput(
                                "Anniversary Date",
                                anniversaryDate,
                                setAnniversaryDate,
                                "YYYY-MM-DD",
                                {
                                    maxLength: 10,
                                    hint: "Example: 2020-08-25"
                                }
                            )}


                            {/* NOTES */}

                            {renderInput(
                                "Important Notes",
                                notes,
                                setNotes,
                                "Enter important information...",
                                {
                                    multiline: true,
                                    maxLength: 2000,
                                    autoCapitalize: "sentences"
                                }
                            )}

                        </ScrollView>


                        {/* MODAL BUTTONS */}

                        <View style={styles.modal_actions}>

                            <Pressable
                                onPress={closeModal}
                                disabled={saving}
                                style={styles.cancel_button}
                            >

                                <Text style={styles.cancel_text}>
                                    Cancel
                                </Text>

                            </Pressable>


                            <Pressable
                                onPress={handleSaveMember}
                                disabled={saving}
                                style={styles.save_button}
                            >

                                {saving ? (

                                    <ActivityIndicator color="#FFFFFF" />

                                ) : (

                                    <Text style={styles.save_text}>
                                        {editingMember ? "Update" : "Save"}
                                    </Text>

                                )}

                            </Pressable>

                        </View>

                    </View>

                </KeyboardAvoidingView>

            </Modal>


            {/* RELATIONSHIP OPTIONS MODAL */}

            <Modal
                visible={relationshipVisible}
                transparent
                animationType="slide"
                onRequestClose={() => setRelationshipVisible(false)}
            >

                <View style={styles.modal_overlay}>

                    <View style={[
                        tablet
                            ? styles.relation_list_box_tablet
                            : styles.relation_list_box
                    ]}>

                        <View style={styles.modal_header}>

                            <Text style={[
                                tablet
                                    ? styles.modal_title_tablet
                                    : styles.modal_title
                            ]}>
                                Select Relationship
                            </Text>


                            <Pressable
                                onPress={() => setRelationshipVisible(false)}
                            >

                                <Ionicons
                                    name="close"
                                    size={28}
                                    color="#FFFFFF"
                                />

                            </Pressable>

                        </View>


                        <ScrollView
                            showsVerticalScrollIndicator={false}
                        >

                            {relationships.map(item => (

                                <Pressable
                                    key={item}
                                    onPress={() => {
                                        setRelationship(item);
                                        setRelationshipVisible(false);
                                    }}
                                    style={[
                                        styles.relation_option,
                                        relationship === item &&
                                        styles.relation_option_selected
                                    ]}
                                >

                                    <Text style={styles.relation_option_text}>
                                        {formatRelationship(item)}
                                    </Text>


                                    {relationship === item && (

                                        <Ionicons
                                            name="checkmark-circle"
                                            color="#7777FF"
                                            size={23}
                                        />

                                    )}

                                </Pressable>

                            ))}

                        </ScrollView>

                    </View>

                </View>

            </Modal>

        </View>
    );
}
