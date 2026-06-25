'use client';
import {
  Package, ShoppingCart, Warehouse, AlertTriangle, Clock, XCircle
} from 'lucide-react';
import StatCard from '@/components/ui/StatCard';
import PageHeader from '@/components/ui/PageHeader';
import StockTrendChart from '@/components/dashboard/StockTrendChart';
import OrdersTrendChart from '@/components/dashboard/OrdersTrendChart';
import CategoryChart from '@/components/dashboard/CategoryChart';
import RecentOrders from '@/components/dashboard/RecentOrders';
import RecentMovements from '@/components/dashboard/RecentMovements';
import { useDashboard } from '@/hooks/useDashboard';
import { formatNumber } from '@/utils';

export default function DashboardPage() {
  const { stats, stockTrend, ordersTrend, categoryData, recentOrders, recentMovements, isLoading } = useDashboard();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Overview of your inventory operations"
      />

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard
          title="Total Products"
          value={formatNumber(stats?.total_products)}
          icon={Package}
          accent="primary"
          isLoading={isLoading}
          changeLabel="products"
        />
        <StatCard
          title="Total Orders"
          value={formatNumber(stats?.total_orders)}
          icon={ShoppingCart}
          accent="blue"
          isLoading={isLoading}
        />
        <StatCard
          title="Stock Quantity"
          value={formatNumber(stats?.total_stock_quantity)}
          icon={Warehouse}
          accent="green"
          isLoading={isLoading}
        />
        <StatCard
          title="Low Stock"
          value={formatNumber(stats?.low_stock_products)}
          icon={AlertTriangle}
          accent="yellow"
          isLoading={isLoading}
          changeLabel="items"
        />
        <StatCard
          title="Pending Orders"
          value={formatNumber(stats?.pending_orders)}
          icon={Clock}
          accent="purple"
          isLoading={isLoading}
        />
        <StatCard
          title="Cancelled Orders"
          value={formatNumber(stats?.cancelled_orders)}
          icon={XCircle}
          accent="red"
          isLoading={isLoading}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-5">
        <StockTrendChart data={stockTrend} isLoading={isLoading} />
        <OrdersTrendChart data={ordersTrend} isLoading={isLoading} />
        <CategoryChart data={categoryData} isLoading={isLoading} />
      </div>

      {/* Recent activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <RecentOrders orders={recentOrders} isLoading={isLoading} />
        <RecentMovements movements={recentMovements} isLoading={isLoading} />
      </div>
    </div>
  );
}
