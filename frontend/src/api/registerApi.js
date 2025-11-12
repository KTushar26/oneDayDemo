import { apiCall } from '../utils/apiHelpers';
import { REGISTER_ENDPOINTS } from '../constants/apiEndpoints';

export async function registerUser(username, email, password) {
    try {
        const data = await apiCall(REGISTER_ENDPOINTS.REGISTER_USER, 'post', { username, email, password });
        return { status: 201, data: { ...data, success: true } };
    } catch (err) {
        console.error("Register API error:", err);
        return {
            status: err.response?.status || 500,
            data: {
                message: err.response?.data?.message || "Network error",
                success: false
            }
        };
    }
}

