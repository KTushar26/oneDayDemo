import axios from '../api/axios';

export const apiCall = async (url, method = 'get', data = {}, params = {}, config = {}) => {
  try {
    const response = await axios({
      method,
      url,
      data,
      params,
      ...config,
    });
    return response.data;
  } catch (error) {
    // Centralized error logging
    console.error(`API Call Error [${method.toUpperCase()}] ${url}:`, error);
    throw error; // Re-throw to allow specific handling in calling function if needed
  }
};
