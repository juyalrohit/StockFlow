import { useEffect, useState } from 'react';
import { dashboardService } from '@/services/dashboard.service';
import { stockService } from '@/services/stock.service';

const takeRecent = (items = [], limit = 5) => items.slice(0, limit);

export function useDashboard() {
  const [stats, setStats] = useState(null);
  const [stockTrend, setStockTrend] = useState([]);
  const [ordersTrend, setOrdersTrend] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [recentOrders, setRecentOrders] = useState([]);
  const [recentMovements, setRecentMovements] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAll() {
      setIsLoading(true);
      try {
        const [summary, movements] = await Promise.all([
          dashboardService.getSummary(),
          stockService.getStockHistory(),
        ]);

        const productMetrics = summary?.products || {};
        const orderMetrics = summary?.orders || {};
        const stockMetrics = summary?.stock || {};
        const recentOrderList = (Array.isArray(summary?.recentOrders) ? summary.recentOrders : []).map((order) => ({
          ...order,
          status: String(order.status || '').toUpperCase(),
        }));
        const recentMovementList = Array.isArray(movements) ? movements : movements?.results || movements?.movements || [];

        setStats({
          total_products: productMetrics.total_products ?? 0,
          total_orders: orderMetrics.total_orders ?? 0,
          total_stock_quantity: productMetrics.total_units ?? 0,
          low_stock_products: productMetrics.low_stock_products ?? 0,
          pending_orders: orderMetrics.pending_orders ?? 0,
          cancelled_orders: recentOrderList.filter((order) => order.status === 'CANCELLED').length,
          inventory_value: productMetrics.inventory_value ?? 0,
          total_revenue: orderMetrics.total_revenue ?? 0,
          total_in: stockMetrics.total_in ?? 0,
          total_out: stockMetrics.total_out ?? 0,
          total_adjustments: stockMetrics.total_adjustments ?? 0,
        });
        setRecentOrders(takeRecent(recentOrderList, 5));
        setRecentMovements(takeRecent(recentMovementList, 5));
        setStockTrend([]);
        setOrdersTrend([]);
        setCategoryData([]);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    }
    fetchAll();
  }, []);

  return { stats, stockTrend, ordersTrend, categoryData, recentOrders, recentMovements, isLoading, error };
}
