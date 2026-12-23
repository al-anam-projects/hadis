
import React, { useEffect, useRef, useState } from "react";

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
    Platform,
    Keyboard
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

const relationships = [
    "FATHER", "MOTHER", "HUSBAND", "WIFE",
    "SON", "DAUGHTER", "BROTHER", "SISTER",
    "ELDER_BROTHER", "YOUNGER_BROTHER",
    "ELDER_SISTER", "YOUNGER_SISTER",
    "DAUGHTER_IN_LAW", "SON_IN_LAW",
    "GRANDFATHER", "GRANDMOTHER",
    "UNCLE", "AUNT", "COUSIN", "OTHER"
];

const showMessage = (title, message) => {
    if (Platform.OS === "web") {
        window.alert(`${title}\n\n${message}`);
    } else {
        Alert.alert(title, message);
    }
};

export default function FamilyScreen() {

    const { isTablet, isDesktopOrLargeTablet } = useResponsive();
    const tablet = isTablet || isDesktopOrLargeTablet;

    const formScrollRef = useRef(null);

    const [members, setMembers] = useState([]);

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

    // LOAD MEMBERS
    const loadFamilyMembers = async () => {
        try {
            setError("");

            const result = await getFamilyMembers();

            setMembers(Array.isArray(result) ? result : []);

        } catch (err) {
            console.log("Family loading error:", err);
            setError("Unable to load family members. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadFamilyMembers();
    }, []);

    // SEARCH
    const handleSearch = async () => {

        const keyword = searchKeyword.trim();

        if (!keyword) {
            showMessage("Search", "Please enter a name, alias or phone number.");
            return;
        }

        Keyboard.dismiss();

        try {
            setSearching(true);
            setError("");

            const result = await searchFamilyMembers(keyword);

            setMembers(Array.isArray(result) ? result : []);
            setSearchActive(true);

        } catch (err) {
            console.log("Search error:", err);

            showMessage(
                "Search Error",
                err.response?.data?.message || "Unable to search family members."
            );

        } finally {
            setSearching(false);
        }
    };

    // CLEAR SEARCH
    const clearSearch = async () => {
        setSearchKeyword("");
        setSearchActive(false);
        setLoading(true);
        await loadFamilyMembers();
    };

    // OPEN ADD
    const openAddModal = () => {
        setEditingMember(null);
        resetForm();
        setModalVisible(true);
    };

    // OPEN EDIT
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

        Keyboard.dismiss();

        setModalVisible(false);
        setRelationshipVisible(false);
        setEditingMember(null);

        resetForm();
    };

    // KEYBOARD FIX:
    // Scroll the form when an input receives focus.
    const handleInputFocus = () => {

        setTimeout(() => {
            formScrollRef.current?.scrollToEnd({
                animated: true
            });
        }, Platform.OS === "web" ? 100 : 350);
    };

    // SAVE MEMBER
    const handleSaveMember = async () => {

        if (!memberName.trim()) {
            showMessage("Name required", "Please enter the family member's name.");
            return;
        }

        if (!relationship) {
            showMessage("Relationship required", "Please select a relationship.");
            return;
        }

        const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

        if (dateOfBirth.trim() && !dateRegex.test(dateOfBirth.trim())) {
            showMessage("Invalid date", "Date of birth must use YYYY-MM-DD format.");
            return;
        }

        if (anniversaryDate.trim() && !dateRegex.test(anniversaryDate.trim())) {
            showMessage("Invalid date", "Anniversary date must use YYYY-MM-DD format.");
            return;
        }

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
                await updateFamilyMember(editingMember.id, data);
            } else {
                await addFamilyMember(data);
            }

            const wasEditing = !!editingMember;

            Keyboard.dismiss();

            setModalVisible(false);
            setEditingMember(null);
            resetForm();

            setSearchKeyword("");
            setSearchActive(false);

            setLoading(true);
            await loadFamilyMembers();

            showMessage(
                "Success",
                wasEditing
                    ? "Family member updated successfully."
                    : "Family member added successfully."
            );

        } catch (err) {

            console.log("Save error:", err);

            showMessage(
                "Error",
                err.response?.data?.message || "Unable to save family member."
            );

        } finally {
            setSaving(false);
        }
    };

    // DELETE MEMBER
    const handleDeleteMember = async (member) => {

        const performDelete = async () => {

            try {

                await deleteFamilyMember(member.id);

                setLoading(true);

                if (searchActive) {
                    const result = await searchFamilyMembers(searchKeyword.trim());
                    setMembers(Array.isArray(result) ? result : []);
                    setLoading(false);
                } else {
                    await loadFamilyMembers();
                }

                if (Platform.OS === "web") {
                    window.alert("Family member deleted successfully.");
                }

            } catch (err) {

                console.log("Delete error:", err);

                showMessage(
                    "Delete Error",
                    err.response?.data?.message || "Unable to delete family member."
                );
            }
        };

        if (Platform.OS === "web") {

            const confirmed = window.confirm(
                `Are you sure you want to delete ${member.memberName}?`
            );

            if (confirmed) {
                await performDelete();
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
                    onPress: performDelete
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

    // INPUT FIELD
    const renderInput = (
        label,
        value,
        onChangeText,
        placeholder,
        options = {}
    ) => (

        <View style={styles.field}>

            <Text style={styles.inputLabel}>
                {label}
            </Text>

            <TextInput
                value={value}
                onChangeText={onChangeText}
                placeholder={placeholder}
                placeholderTextColor="#718579"
                style={[
                    styles.textInput,
                    options.multiline && styles.multilineInput
                ]}
                maxLength={options.maxLength}
                keyboardType={options.keyboardType || "default"}
                multiline={options.multiline || false}
                editable={!saving}
                autoCapitalize={options.autoCapitalize || "sentences"}
                returnKeyType={options.multiline ? "default" : "next"}
                blurOnSubmit={false}
                onFocus={handleInputFocus}
                scrollEnabled={options.multiline || false}
            />

            {!!options.hint && (
                <Text style={styles.hintText}>
                    {options.hint}
                </Text>
            )}

        </View>
    );

    // MEMBER CARD
    const renderMember = (member) => (

        <View
            key={member.id}
            style={[
                styles.memberCard,
                tablet && styles.memberCardTablet
            ]}
        >

            <View style={styles.memberInfo}>

                <View style={[
                    styles.avatar,
                    tablet && styles.avatarTablet
                ]}>
                    <Ionicons
                        name="person"
                        size={tablet ? 29 : 23}
                        color="#43E68B"
                    />
                </View>

                <View style={styles.memberDetails}>

                    <Text style={styles.memberName} numberOfLines={1}>
                        {member.memberName}
                    </Text>

                    <Text style={styles.memberRelation}>
                        {formatRelationship(member.relationship)}
                    </Text>

                    {!!member.phoneNumber && (
                        <Text style={styles.memberPhone}>
                            {member.phoneNumber}
                        </Text>
                    )}

                </View>

            </View>

            <View style={styles.memberActions}>

                <Pressable
                    onPress={() => openEditModal(member)}
                    style={styles.actionButton}
                >
                    <Ionicons
                        name="create-outline"
                        size={21}
                        color="#43E68B"
                    />
                </Pressable>

                <Pressable
                    onPress={() => handleDeleteMember(member)}
                    style={[styles.actionButton, styles.deleteAction]}
                >
                    <Ionicons
                        name="trash-outline"
                        size={20}
                        color="#FF7185"
                    />
                </Pressable>

            </View>

        </View>
    );

    return (

        <View style={styles.container}>

            {/* MAIN PAGE */}

            <ScrollView
                style={styles.pageScroll}
                contentContainerStyle={styles.pageContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >

                <View style={[
                    styles.pageHeader,
                    tablet && styles.pageHeaderTablet
                ]}>

                    <View>
                        <Text style={[
                            styles.pageTitle,
                            tablet && styles.pageTitleTablet
                        ]}>
                            My Family
                        </Text>

                        <Text style={styles.pageSubtitle}>
                            Manage your family members
                        </Text>
                    </View>

                    <View style={[
                        styles.headerIcon,
                        tablet && styles.headerIconTablet
                    ]}>
                        <Ionicons
                            name="people"
                            size={tablet ? 34 : 27}
                            color="#43E68B"
                        />
                    </View>

                </View>

                {/* ADD BUTTON */}

                <Pressable
                    onPress={openAddModal}
                    style={styles.addButton}
                >
                    <Ionicons
                        name="person-add"
                        size={21}
                        color="#06130B"
                    />

                    <Text style={styles.addButtonText}>
                        Add Family Member
                    </Text>

                    <Ionicons
                        name="arrow-forward"
                        size={18}
                        color="#06130B"
                    />
                </Pressable>

                {/* SECTION */}

                <View style={styles.sectionHeader}>

                    <View>
                        <Text style={styles.sectionTitle}>
                            {searchActive ? "Search Results" : "Family Members"}
                        </Text>

                        <Text style={styles.sectionSubtitle}>
                            {members.length} members
                        </Text>
                    </View>

                    <View style={styles.countBadge}>
                        <Text style={styles.countText}>
                            {members.length}
                        </Text>
                    </View>

                </View>

                {/* SEARCH */}

                <View style={styles.searchRow}>

                    <View style={styles.searchBox}>

                        <Ionicons
                            name="search"
                            size={20}
                            color="#43E68B"
                        />

                        <TextInput
                            value={searchKeyword}
                            onChangeText={setSearchKeyword}
                            placeholder="Search name, alias or phone..."
                            placeholderTextColor="#718579"
                            style={styles.searchInput}
                            returnKeyType="search"
                            onSubmitEditing={handleSearch}
                        />

                        {!!searchKeyword && (
                            <Pressable onPress={clearSearch}>
                                <Ionicons
                                    name="close-circle"
                                    size={20}
                                    color="#82988A"
                                />
                            </Pressable>
                        )}

                    </View>

                    <Pressable
                        onPress={handleSearch}
                        disabled={searching}
                        style={styles.searchButton}
                    >
                        {searching
                            ? <ActivityIndicator color="#06130B" />
                            : <Ionicons name="arrow-forward" size={21} color="#06130B" />
                        }
                    </Pressable>

                </View>

                {searchActive && (
                    <Pressable
                        onPress={clearSearch}
                        style={styles.clearSearchButton}
                    >
                        <Text style={styles.clearSearchText}>
                            Clear search and show all
                        </Text>
                    </Pressable>
                )}

                {/* FAMILY LIST */}

                {loading ? (

                    <View style={styles.stateBox}>
                        <ActivityIndicator size="large" color="#43E68B" />
                        <Text style={styles.stateText}>
                            Loading family members...
                        </Text>
                    </View>

                ) : error ? (

                    <View style={styles.stateBox}>
                        <Ionicons
                            name="cloud-offline-outline"
                            size={42}
                            color="#FF7185"
                        />

                        <Text style={styles.stateText}>
                            {error}
                        </Text>

                        <Pressable
                            onPress={() => {
                                setLoading(true);
                                loadFamilyMembers();
                            }}
                            style={styles.retryButton}
                        >
                            <Text style={styles.retryText}>
                                Try Again
                            </Text>
                        </Pressable>
                    </View>

                ) : members.length === 0 ? (

                    <View style={styles.stateBox}>
                        <Ionicons
                            name="people-outline"
                            size={55}
                            color="#43E68B"
                        />

                        <Text style={styles.emptyTitle}>
                            {searchActive
                                ? "No Matching Family Members"
                                : "No Family Members Yet"}
                        </Text>

                        <Text style={styles.stateText}>
                            {searchActive
                                ? "Try another name, alias or phone number."
                                : "Add your family members to get started."}
                        </Text>
                    </View>

                ) : (

                    <View style={styles.memberList}>
                        {members.map(renderMember)}
                    </View>

                )}

            </ScrollView>

            {/* ADD / EDIT MODAL */}

            <Modal
                visible={modalVisible}
                transparent
                animationType="slide"
                onRequestClose={closeModal}
                statusBarTranslucent
            >

                <KeyboardAvoidingView
                    style={styles.modalOverlay}
                    behavior={Platform.OS === "ios" ? "padding" : "height"}
                    keyboardVerticalOffset={Platform.OS === "ios" ? 20 : 0}
                >

                    <Pressable
                        style={styles.modalBackdrop}
                        onPress={closeModal}
                    />

                    <View style={[
                        styles.modalCard,
                        tablet && styles.modalCardTablet
                    ]}>

                        <View style={styles.modalHandle} />

                        {/* MODAL HEADER */}

                        <View style={styles.modalHeader}>

                            <View style={{ flex: 1 }}>
                                <Text style={styles.modalTitle}>
                                    {editingMember
                                        ? "Edit Member"
                                        : "Add Family Member"}
                                </Text>

                                <Text style={styles.modalSubtitle}>
                                    Enter the family member details
                                </Text>
                            </View>

                            <Pressable
                                onPress={closeModal}
                                disabled={saving}
                                style={styles.closeButton}
                            >
                                <Ionicons
                                    name="close"
                                    size={22}
                                    color="#FFFFFF"
                                />
                            </Pressable>

                        </View>

                        {/* KEYBOARD-AWARE FORM */}

                        <ScrollView
                            ref={formScrollRef}
                            style={styles.formScroll}
                            contentContainerStyle={styles.formContent}
                            showsVerticalScrollIndicator={true}
                            keyboardShouldPersistTaps="handled"
                            keyboardDismissMode={
                                Platform.OS === "ios"
                                    ? "interactive"
                                    : "on-drag"
                            }
                        >

                            {renderInput(
                                "Member Name",
                                memberName,
                                setMemberName,
                                "Enter member name",
                                { maxLength: 100 }
                            )}

                            {/* RELATIONSHIP */}

                            <View style={styles.field}>

                                <Text style={styles.inputLabel}>
                                    Relationship
                                </Text>

                                <Pressable
                                    onPress={() => {
                                        Keyboard.dismiss();
                                        setRelationshipVisible(true);
                                    }}
                                    style={styles.relationshipInput}
                                >

                                    <Text style={
                                        relationship
                                            ? styles.selectedRelation
                                            : styles.placeholderRelation
                                    }>
                                        {relationship
                                            ? formatRelationship(relationship)
                                            : "Select relationship"}
                                    </Text>

                                    <Ionicons
                                        name="chevron-down"
                                        size={21}
                                        color="#43E68B"
                                    />

                                </Pressable>

                            </View>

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

                            {renderInput(
                                "Important Notes",
                                notes,
                                setNotes,
                                "Enter important information...",
                                {
                                    multiline: true,
                                    maxLength: 2000
                                }
                            )}

                        </ScrollView>

                        {/* ACTION BUTTONS */}

                        <View style={styles.modalActions}>

                            <Pressable
                                onPress={closeModal}
                                disabled={saving}
                                style={styles.cancelButton}
                            >
                                <Text style={styles.cancelText}>
                                    Cancel
                                </Text>
                            </Pressable>

                            <Pressable
                                onPress={handleSaveMember}
                                disabled={saving}
                                style={styles.saveButton}
                            >

                                {saving ? (
                                    <ActivityIndicator color="#06130B" />
                                ) : (
                                    <>
                                        <Ionicons
                                            name="checkmark"
                                            size={19}
                                            color="#06130B"
                                        />

                                        <Text style={styles.saveText}>
                                            {editingMember ? "Update" : "Save"}
                                        </Text>
                                    </>
                                )}

                            </Pressable>

                        </View>

                    </View>

                </KeyboardAvoidingView>

            </Modal>

            {/* RELATIONSHIP SELECTOR */}

            <Modal
                visible={relationshipVisible}
                transparent
                animationType="fade"
                onRequestClose={() => setRelationshipVisible(false)}
            >

                <View style={styles.relationOverlay}>

                    <Pressable
                        style={styles.modalBackdrop}
                        onPress={() => setRelationshipVisible(false)}
                    />

                    <View style={[
                        styles.relationCard,
                        tablet && styles.relationCardTablet
                    ]}>

                        <View style={styles.modalHeader}>

                            <View>
                                <Text style={styles.modalTitle}>
                                    Select Relationship
                                </Text>

                                <Text style={styles.modalSubtitle}>
                                    Choose a family relation
                                </Text>
                            </View>

                            <Pressable
                                onPress={() => setRelationshipVisible(false)}
                                style={styles.closeButton}
                            >
                                <Ionicons
                                    name="close"
                                    size={22}
                                    color="#FFFFFF"
                                />
                            </Pressable>

                        </View>

                        <ScrollView
                            style={styles.relationshipScroll}
                            keyboardShouldPersistTaps="handled"
                            showsVerticalScrollIndicator={false}
                        >

                            {relationships.map(item => {

                                const selected = relationship === item;

                                return (
                                    <Pressable
                                        key={item}
                                        onPress={() => {
                                            setRelationship(item);
                                            setRelationshipVisible(false);
                                        }}
                                        style={[
                                            styles.relationOption,
                                            selected && styles.relationOptionSelected
                                        ]}
                                    >

                                        <Text style={[
                                            styles.relationOptionText,
                                            selected && styles.relationOptionTextSelected
                                        ]}>
                                            {formatRelationship(item)}
                                        </Text>

                                        {selected && (
                                            <Ionicons
                                                name="checkmark-circle"
                                                size={21}
                                                color="#43E68B"
                                            />
                                        )}

                                    </Pressable>
                                );
                            })}

                        </ScrollView>

                    </View>

                </View>

            </Modal>

        </View>
    );
}
