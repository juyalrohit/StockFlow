import { create } from 'zustand';
import { ordersService } from '@/services/orders.service';
import { getErrorMessage } from '@/utils';
import { ITEMS_PER_PAGE } from '@/constants';

const normalizeOrder = (order) => ({
  ...order,
  status: String(order.status || '').toUpperCase(),
});

const normalizeList = (items = []) => items.map(normalizeOrder);

const applyClientFilters = (items, filters) => {
  let list = [...items];

  if (filters.search) {
    const query = filters.search.toLowerCase();
    list = list.filter((order) => {
      const orderNumber = String(order.order_number || '').toLowerCase();
      const customerName = String(order.customer_name || '').toLowerCase();
      const customerEmail = String(order.customer_email || '').toLowerCase();
      return orderNumber.includes(query) || customerName.includes(query) || customerEmail.includes(query);
    });
  }

  if (filters.status) {
    list = list.filter((order) => order.status === filters.status);
  }

  const direction = filters.sort?.startsWith('-') ? -1 : 1;
  const sortKey = filters.sort?.replace(/^-/, '') || 'created_at';

  list.sort((left, right) => {
    const leftValue = left[sortKey];
    const rightValue = right[sortKey];

    if (typeof leftValue === 'number' && typeof rightValue === 'number') {
      return (leftValue - rightValue) * direction;
    }

    return String(leftValue ?? '').localeCompare(String(rightValue ?? '')) * direction;
  });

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

const useOrdersStore = create((set, get) => ({
  orders: [],
  allOrders: [],
  currentOrder: null,
  pagination: { page: 1, limit: ITEMS_PER_PAGE, total: 0, totalPages: 0 },
  filters: { search: '', status: '', sort: '-created_at' },
  isLoading: false,
  error: null,

  setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
  setPage: (page) => set((state) => ({ pagination: { ...state.pagination, page } })),

  fetchOrders: async () => {
    const { filters, pagination } = get();
    set({ isLoading: true, error: null });
    try {
      const data = await ordersService.getOrders({ status: filters.status ? filters.status.toLowerCase() : undefined });
      const normalized = normalizeList(Array.isArray(data) ? data : data?.results || data?.orders || []);
      const filtered = applyClientFilters(normalized, filters);
      const { page, items, total, totalPages } = paginate(filtered, pagination.page, pagination.limit);

      set({
        allOrders: normalized,
        orders: items,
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

  fetchOrder: async (id) => {
    set({ isLoading: true, error: null, currentOrder: null });
    try {
      const data = await ordersService.getOrder(id);
      const order = normalizeOrder(data);
      set({ currentOrder: order, isLoading: false });
      return order;
    } catch (error) {
      set({ error: getErrorMessage(error), isLoading: false });
    }
  },

  createOrder: async (orderData) => {
    set({ isLoading: true, error: null });
    try {
      const payload = {
        customerName: orderData.customerName ?? orderData.customer_name,
        customerEmail: orderData.customerEmail ?? orderData.customer_email,
        customerPhone: orderData.customerPhone ?? orderData.customer_phone,
        shippingAddress: orderData.shippingAddress ?? orderData.shipping_address,
        items: (orderData.items || []).map((item) => ({
          productId: Number(item.productId ?? item.product_id),
          quantity: Number(item.quantity),
          unitPrice: Number(item.unitPrice ?? item.unit_price),
        })),
      };
      const data = await ordersService.createOrder(payload);
      const order = normalizeOrder(data);
      set({ isLoading: false });
      return { success: true, data: order };
    } catch (error) {
      const message = getErrorMessage(error);
      set({ error: message, isLoading: false });
      return { success: false, error: message };
    }
  },

  updateOrderStatus: async (id, status) => {
    try {
      const data = await ordersService.updateOrderStatus(id, status.toLowerCase());
      const order = normalizeOrder(data);
      set((state) => ({
        orders: state.orders.map((current) => (String(current.id) === String(id) ? { ...current, status: order.status } : current)),
        allOrders: state.allOrders.map((current) => (String(current.id) === String(id) ? { ...current, status: order.status } : current)),
        currentOrder: state.currentOrder?.id === Number(id) || String(state.currentOrder?.id) === String(id)
          ? { ...state.currentOrder, status: order.status }
          : state.currentOrder,
      }));
      return { success: true, data: order };
    } catch (error) {
      return { success: false, error: getErrorMessage(error) };
    }
  },

  cancelOrder: async (id, reason) => {
    try {
      const result = await ordersService.updateOrderStatus(id, 'cancelled');
      const order = normalizeOrder(result);
      set((state) => ({
        orders: state.orders.map((current) => (String(current.id) === String(id) ? { ...current, status: 'CANCELLED' } : current)),
        allOrders: state.allOrders.map((current) => (String(current.id) === String(id) ? { ...current, status: 'CANCELLED' } : current)),
        currentOrder:
          String(state.currentOrder?.id) === String(id)
            ? { ...state.currentOrder, status: 'CANCELLED' }
            : state.currentOrder,
      }));
      return { success: true, data: { ...order, reason } };
    } catch (error) {
      return { success: false, error: getErrorMessage(error) };
    }
  },

  reset: () => set({ orders: [], allOrders: [], currentOrder: null, error: null }),
}));

export default useOrdersStore;

