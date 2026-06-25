'use client';
import Link from 'next/link';
import { Edit2, Trash2, Eye, TrendingDown } from 'lucide-react';
import Badge from '@/components/ui/Badge';
import { formatCurrency, formatNumber, isLowStock } from '@/utils';

export default function ProductTable({ products, onDelete }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-slate-800/50">
          <tr>
            <th className="table-header">Product</th>
            <th className="table-header">SKU</th>
            <th className="table-header">Category</th>
            <th className="table-header text-right">Price</th>
            <th className="table-header text-right">Stock</th>
            <th className="table-header text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const low = isLowStock(product.current_stock, product.reorder_level);
            return (
              <tr key={product.id} className="table-row">
                <td className="table-cell">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-primary-600/15 flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-bold text-primary-400">
                        {product.name?.[0]?.toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-slate-200 leading-tight">{product.name}</p>
                      {product.description && (
                        <p className="text-xs text-slate-500 truncate max-w-[200px]">{product.description}</p>
                      )}
                    </div>
                  </div>
                </td>
                <td className="table-cell">
                  <code className="text-xs bg-slate-800 px-2 py-0.5 rounded text-slate-300">{product.sku}</code>
                </td>
                <td className="table-cell">
                  <Badge variant="default">{product.category || '—'}</Badge>
                </td>
                <td className="table-cell text-right font-medium text-slate-200 tabular-nums">
                  {formatCurrency(product.price)}
                </td>
                <td className="table-cell text-right">
                  <div className="flex items-center justify-end gap-2">
                    <span className={`font-semibold tabular-nums ${low ? 'text-yellow-400' : 'text-slate-200'}`}>
                      {formatNumber(product.current_stock)}
                    </span>
                    {low && <TrendingDown size={13} className="text-yellow-400" />}
                  </div>
                  {low && (
                    <p className="text-xs text-yellow-500/70">Reorder ≤ {product.reorder_level}</p>
                  )}
                </td>
                <td className="table-cell text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Link
                      href={`/products/${product.id}`}
                      className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
                      title="View"
                    >
                      <Eye size={15} />
                    </Link>
                    <Link
                      href={`/products/${product.id}/edit`}
                      className="p-1.5 rounded-lg hover:bg-slate-700 text-slate-400 hover:text-slate-200 transition-colors"
                      title="Edit"
                    >
                      <Edit2 size={15} />
                    </Link>
                    <button
                      onClick={() => onDelete(product)}
                      className="p-1.5 rounded-lg hover:bg-red-500/15 text-slate-400 hover:text-red-400 transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={15} />
                    </button>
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
