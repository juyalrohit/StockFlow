import axiosInstance from '@/lib/axios';
import { buildQueryString } from '@/utils';

function unwrapResponse(response) {
  return response.data?.data ?? response.data;
}

export const stockService = {
  async addStock(data) {
    const payload = {
      productId: Number(data.productId ?? data.product_id),
      movementType: data.movementType ?? data.movement_type ?? 'STOCK_IN',
      quantity: Math.abs(Number(data.quantity)),
      notes: data.notes,
      referenceType: data.referenceType,
      referenceId: data.referenceId,
    };
    const response = await axiosInstance.post('/stock/adjust', payload);
    return unwrapResponse(response);
  },

  async adjustStock(data) {
    const payload = {
      productId: Number(data.productId ?? data.product_id),
      movementType: data.movementType ?? data.movement_type ?? 'ADJUSTMENT',
      quantity: Math.abs(Number(data.quantity)),
      notes: data.notes,
      referenceType: data.referenceType,
      referenceId: data.referenceId,
    };
    const response = await axiosInstance.post('/stock/adjust', payload);
    return unwrapResponse(response);
  },

  async getStockHistory(params = {}) {
    const query = buildQueryString(params);
    const response = await axiosInstance.get(`/stock/movements${query ? `?${query}` : ''}`);
    return unwrapResponse(response);
  },

  async getProductStockHistory(productId, params = {}) {
    const movements = await this.getStockHistory({ productId, ...params });
    return Array.isArray(movements) ? movements : movements?.results ?? movements?.movements ?? [];
  },

  async getStockMovement(id) {
    const movements = await this.getStockHistory();
    const list = Array.isArray(movements) ? movements : movements?.results ?? movements?.movements ?? [];
    return list.find((movement) => String(movement.id) === String(id)) || null;
  },
};
