import axios from "./axios";
import { apiCall } from '../utils/apiHelpers';
import { AUTH_ENDPOINTS, USER_ENDPOINTS } from '../constants/apiEndpoints';

export const loginUser = async (email, password) => {
    try {
        const res = await axios.post(AUTH_ENDPOINTS.LOGIN, { email, password });

        if (res.data?.success) {
            return { success: true, data: res.data };
        } else {
            return { success: false, message: res.data?.message || "Login failed" };
        }
    } catch (err) {
        return {
            success: false,
            message: err.response?.data?.message || "Server error",
        };
    }
};

export const getAllUsers = async () => {
    try {
        const res = await apiCall(USER_ENDPOINTS.GET_ALL_USERS, 'get');
        return { success: true, data: res.data };
    } catch (err) {
        if (err.code === 'ERR_NETWORK' || err.message.includes('ERR_CONNECTION_REFUSED')) {
            return {
                success: false,
                message: "Cannot connect to server. Please make sure the backend is running.",
            };
        }
        return {
            success: false,
            message: err.response?.data?.message || "Server error",
        };
    }
};
