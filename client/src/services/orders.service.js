import axiosInstance from '@/lib/axios';
import { buildQueryString } from '@/utils';

function unwrapResponse(response) {
  return response.data?.data ?? response.data;
}

export const ordersService = {
  async getOrders(params = {}) {
    const query = buildQueryString(params);
    const response = await axiosInstance.get(`/orders${query ? `?${query}` : ''}`);
    return unwrapResponse(response);
  },

  async getOrder(id) {
    const response = await axiosInstance.get(`/orders/${id}`);
    return unwrapResponse(response);
  },

  async createOrder(data) {
    const response = await axiosInstance.post('/orders', data);
    return unwrapResponse(response);
  },

  async updateOrderStatus(id, status) {
    const response = await axiosInstance.patch(`/orders/${id}/status`, { status });
    return unwrapResponse(response);
  },
};
