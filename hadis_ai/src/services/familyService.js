
import api from "./api";

// ADD FAMILY MEMBER
export const addFamilyMember = async (data) => {
    const response = await api.post("/api/family", data);
    return response.data;
};

// GET ALL FAMILY MEMBERS
export const getFamilyMembers = async () => {
    const response = await api.get("/api/family");
    return response.data;
};

// GET MEMBERS BY RELATIONSHIP
export const getFamilyMembersByRelationship = async (relationship) => {
    const response = await api.get(
        `/api/family/relationship/${relationship}`
    );
    return response.data;
};

// SEARCH FAMILY MEMBERS
export const searchFamilyMembers = async (keyword) => {
    const response = await api.get("/api/family/search", {
        params: { keyword }
    });

    return response.data;
};

// UPDATE FAMILY MEMBER
export const updateFamilyMember = async (memberId, data) => {
    const response = await api.put(`/api/family/${memberId}`, data);
    return response.data;
};

// DELETE FAMILY MEMBER
export const deleteFamilyMember = async (memberId) => {
    const response = await api.delete(`/api/family/${memberId}`);
    return response.data;
};
