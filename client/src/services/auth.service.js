import axiosInstance from '@/lib/axios';

function unwrapResponse(response) {
  return response.data?.data ?? response.data;
}

export const authService = {
  async login(credentials) {
    const response = await axiosInstance.post('/auth/login', credentials);
    return unwrapResponse(response);
  },

  async logout() {
    const response = await axiosInstance.post('/auth/logout');
    return unwrapResponse(response);
  },

  async getMe() {
    const response = await axiosInstance.get('/auth/me');
    return unwrapResponse(response);
  },

  async register(userData) {
    const response = await axiosInstance.post('/auth/register', userData);
    return unwrapResponse(response);
  },

  async forgotPassword() {
    throw new Error('Forgot password is not available in this backend.');
  },

  async resetPassword() {
    throw new Error('Reset password is not available in this backend.');
  },

  async updateProfile() {
    throw new Error('Profile updates are not available in this backend.');
  },

  async changePassword() {
    throw new Error('Password change is not available in this backend.');
  },
};
