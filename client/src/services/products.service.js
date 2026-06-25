import axiosInstance from '@/lib/axios';
import { buildQueryString } from '@/utils';

function unwrapResponse(response) {
  return response.data?.data ?? response.data;
}

export const productsService = {
  async getProducts(params = {}) {
    const query = buildQueryString(params);
    const response = await axiosInstance.get(`/products${query ? `?${query}` : ''}`);
    return unwrapResponse(response);
  },

  async getProduct(id) {
    const response = await axiosInstance.get(`/products/${id}`);
    return unwrapResponse(response);
  },

  async createProduct(data) {
    const response = await axiosInstance.post('/products', data);
    return unwrapResponse(response);
  },

  async updateProduct(id, data) {
    const response = await axiosInstance.put(`/products/${id}`, data);
    return unwrapResponse(response);
  },

  async deleteProduct(id) {
    const response = await axiosInstance.delete(`/products/${id}`);
    return unwrapResponse(response);
  },
};
