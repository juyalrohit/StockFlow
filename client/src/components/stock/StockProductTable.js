'use client';
import Link from 'next/link';
import { Plus, TrendingDown, Eye } from 'lucide-react';
import { formatNumber, isLowStock } from '@/utils';

export default function StockProductTable({ products }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-slate-800/50">
          <tr>
            <th className="table-header">Product</th>
            <th className="table-header">SKU</th>
            <th className="table-header text-right">Current Stock</th>
            <th className="table-header text-right">Reorder Level</th>
            <th className="table-header">Status</th>
            <th className="table-header text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const low = isLowStock(product.current_stock, product.reorder_level);
            const stockPct = product.reorder_level > 0
              ? Math.min(100, (product.current_stock / (product.reorder_level * 3)) * 100)
              : 100;

            return (
              <tr key={product.id} className="table-row">
                <td className="table-cell">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-primary-600/15 flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-bold text-primary-400">
                        {product.name?.[0]?.toUpperCase()}
                      </span>
                    </div>
                    <p className="font-medium text-slate-200">{product.name}</p>
                  </div>
                </td>
                <td className="table-cell">
                  <code className="text-xs bg-slate-800 px-2 py-0.5 rounded text-slate-300">{product.sku}</code>
                </td>
                <td className="table-cell text-right">
                  <span className={`font-semibold tabular-nums text-lg ${low ? 'text-yellow-400' : 'text-slate-200'}`}>
                    {formatNumber(product.current_stock)}
                  </span>
                </td>
                <td className="table-cell text-right text-slate-400 tabular-nums">
                  {formatNumber(product.reorder_level)}
                </td>
                <td className="table-cell">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 max-w-[80px] h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${low ? 'bg-yellow-500' : 'bg-green-500'}`}
                        style={{ width: `${stockPct}%` }}
                      />
                    </div>
                    {low && (
                      <div className="flex items-center gap-1 text-xs text-yellow-400">
                        <TrendingDown size={12} />
                        Low
                      </div>
                    )}
                    {!low && <span className="text-xs text-green-400">OK</span>}
                  </div>
                </td>
                <td className="table-cell text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/products/${product.id}`}
                      className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
                      title="View Product"
                    >
                      <Eye size={15} />
                    </Link>
                    <Link
                      href={`/stock/add?product_id=${product.id}`}
                      className="p-1.5 rounded-lg hover:bg-primary-600/20 text-slate-400 hover:text-primary-400 transition-colors"
                      title="Add Stock"
                    >
                      <Plus size={15} />
                    </Link>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
