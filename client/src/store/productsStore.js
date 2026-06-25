import { create } from 'zustand';
import { productsService } from '@/services/products.service';
import { getErrorMessage } from '@/utils';
import { ITEMS_PER_PAGE } from '@/constants';

const normalizeProduct = (product) => ({
  ...product,
  current_stock: product.current_stock ?? product.stock_quantity ?? 0,
  reorder_level: product.reorder_level ?? 0,
});

const normalizeList = (items = []) => items.map(normalizeProduct);

const applyClientFilters = (items, filters) => {
  let list = [...items];

  if (filters.search) {
    const query = filters.search.toLowerCase();
    list = list.filter((product) => {
      const name = String(product.name || '').toLowerCase();
      const sku = String(product.sku || '').toLowerCase();
      const category = String(product.category || '').toLowerCase();
      return name.includes(query) || sku.includes(query) || category.includes(query);
    });
  }

  if (filters.category) {
    list = list.filter((product) => product.category === filters.category);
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

const useProductsStore = create((set, get) => ({
  products: [],
  allProducts: [],
  currentProduct: null,
  pagination: { page: 1, limit: ITEMS_PER_PAGE, total: 0, totalPages: 0 },
  filters: { search: '', category: '', sort: '-created_at' },
  isLoading: false,
  error: null,

  setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
  setPage: (page) => set((state) => ({ pagination: { ...state.pagination, page } })),

  fetchProducts: async () => {
    const { filters, pagination } = get();
    set({ isLoading: true, error: null });
    try {
      const data = await productsService.getProducts({ search: filters.search });
      const normalized = normalizeList(Array.isArray(data) ? data : data?.results || data?.products || []);
      const filtered = applyClientFilters(normalized, filters);
      const { page, items, total, totalPages } = paginate(filtered, pagination.page, pagination.limit);

      set({
        allProducts: normalized,
        products: items,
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

  fetchProduct: async (id) => {
    set({ isLoading: true, error: null, currentProduct: null });
    try {
      const data = await productsService.getProduct(id);
      const product = normalizeProduct(data);
      set({ currentProduct: product, isLoading: false });
      return product;
    } catch (error) {
      set({ error: getErrorMessage(error), isLoading: false });
    }
  },

  createProduct: async (productData) => {
    set({ isLoading: true, error: null });
    try {
      const payload = {
        sku: productData.sku,
        name: productData.name,
        description: productData.description,
        category: productData.category,
        price: Number(productData.price),
        stockQuantity: Number(productData.current_stock ?? productData.stockQuantity ?? 0),
        reorderLevel: Number(productData.reorder_level ?? productData.reorderLevel ?? 0),
      };
      const data = await productsService.createProduct(payload);
      set({ isLoading: false });
      return { success: true, data: normalizeProduct(data) };
    } catch (error) {
      const message = getErrorMessage(error);
      set({ error: message, isLoading: false });
      return { success: false, error: message };
    }
  },

  updateProduct: async (id, productData) => {
    set({ isLoading: true, error: null });
    try {
      const payload = {
        sku: productData.sku,
        name: productData.name,
        description: productData.description,
        category: productData.category,
        price: Number(productData.price),
        stockQuantity: Number(productData.current_stock ?? productData.stockQuantity ?? 0),
        reorderLevel: Number(productData.reorder_level ?? productData.reorderLevel ?? 0),
      };
      const data = await productsService.updateProduct(id, payload);
      const product = normalizeProduct(data);
      set({ currentProduct: product, isLoading: false });
      return { success: true, data: product };
    } catch (error) {
      const message = getErrorMessage(error);
      set({ error: message, isLoading: false });
      return { success: false, error: message };
    }
  },

  deleteProduct: async (id) => {
    try {
      await productsService.deleteProduct(id);
      const { allProducts, filters, pagination } = get();
      const nextAllProducts = allProducts.filter((product) => String(product.id) !== String(id));
      const filtered = applyClientFilters(nextAllProducts, filters);
      const { page, items, total, totalPages } = paginate(filtered, pagination.page, pagination.limit);

      set({
        allProducts: nextAllProducts,
        products: items,
        pagination: { ...pagination, page, total, totalPages },
      });
      return { success: true };
    } catch (error) {
      return { success: false, error: getErrorMessage(error) };
    }
  },

  reset: () => set({ products: [], allProducts: [], currentProduct: null, error: null }),
}));

export default useProductsStore;
