import axiosInstance from '@/lib/axios';

function unwrapResponse(response) {
  return response.data?.data ?? response.data;
}

export const dashboardService = {
  async getSummary() {
    const response = await axiosInstance.get('/dashboard/summary');
    return unwrapResponse(response);
  },
};
