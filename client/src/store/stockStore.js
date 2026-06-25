import { create } from 'zustand';
import { stockService } from '@/services/stock.service';
import { getErrorMessage } from '@/utils';
import { ITEMS_PER_PAGE } from '@/constants';

const normalizeMovement = (movement) => ({
  ...movement,
  quantity: Number(movement.quantity),
});

const normalizeList = (items = []) => items.map(normalizeMovement);

const applyClientFilters = (items, filters) => {
  let list = [...items];

  if (filters.movement_type) {
    list = list.filter((movement) => movement.movement_type === filters.movement_type);
  }

  if (filters.start_date) {
    const start = new Date(filters.start_date);
    list = list.filter((movement) => new Date(movement.created_at) >= start);
  }

  if (filters.end_date) {
    const end = new Date(filters.end_date);
    end.setHours(23, 59, 59, 999);
    list = list.filter((movement) => new Date(movement.created_at) <= end);
  }

  return list;
};

const paginate = (items, page, limit) => {
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(Math.max(page, 1), totalPages);
  const start = (safePage - 1) * limit;
  return {
    page: safePage,
    items: items.slice(start, start + limit),
    total,
    totalPages,
  };
};

const useStockStore = create((set, get) => ({
  history: [],
  allHistory: [],
  currentMovement: null,
  pagination: { page: 1, limit: ITEMS_PER_PAGE, total: 0, totalPages: 0 },
  filters: {
    product_id: '',
    movement_type: '',
    start_date: '',
    end_date: '',
  },
  isLoading: false,
  error: null,

  setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
  setPage: (page) => set((state) => ({ pagination: { ...state.pagination, page } })),

  fetchHistory: async () => {
    const { filters, pagination } = get();
    set({ isLoading: true, error: null });
    try {
      const data = await stockService.getStockHistory({ productId: filters.product_id || undefined });
      const normalized = normalizeList(Array.isArray(data) ? data : data?.results || data?.movements || []);
      const filtered = applyClientFilters(normalized, filters);
      const { page, items, total, totalPages } = paginate(filtered, pagination.page, pagination.limit);

      set({
        allHistory: normalized,
        history: items,
        pagination: {
          ...pagination,
          page,
          total,
          totalPages,
        },
        isLoading: false,
      });
    } catch (error) {
      set({ error: getErrorMessage(error), isLoading: false });
    }
  },

  addStock: async (stockData) => {
    set({ isLoading: true, error: null });
    try {
      const data = await stockService.addStock({
        ...stockData,
        movementType: 'STOCK_IN',
        quantity: Math.abs(Number(stockData.quantity)),
      });
      set({ isLoading: false });
      return { success: true, data };
    } catch (error) {
      const message = getErrorMessage(error);
      set({ error: message, isLoading: false });
      return { success: false, error: message };
    }
  },

  adjustStock: async (adjustData) => {
    set({ isLoading: true, error: null });
    try {
      const quantity = Number(adjustData.quantity);
      const data = await stockService.adjustStock({
        ...adjustData,
        movementType: quantity < 0 ? 'ORDER_PLACED' : 'ADJUSTMENT',
        quantity: Math.abs(quantity),
      });
      set({ isLoading: false });
      return { success: true, data };
    } catch (error) {
      const message = getErrorMessage(error);
      set({ error: message, isLoading: false });
      return { success: false, error: message };
    }
  },

  reset: () => set({ history: [], allHistory: [], currentMovement: null, error: null }),
}));

export default useStockStore;
