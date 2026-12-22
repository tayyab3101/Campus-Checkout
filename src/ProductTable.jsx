import React from 'react'
import { useDispatch } from 'react-redux'
import { useReactTable, getCoreRowModel, flexRender }
  from '@tanstack/react-table'
import { addToCart } from './cartSlice'

const columns = [
  { accessorKey: 'id', header: 'ID' },
  { accessorKey: 'name', header: 'Product name' },
  { accessorKey: 'category', header: 'Category' },
  { accessorKey: 'price', header: 'Price (Rs.)' },
  { id: 'action', header: 'Action',
    cell: ({ row, table }) => (
      <button onClick={() => table.options.meta.add(row.original)}>
        Add to Cart
      </button>
    ) }
]

export default function ProductTable({ data }) {
  const dispatch = useDispatch()
  const table = useReactTable({
    data, columns, getCoreRowModel: getCoreRowModel(),
    meta: { add: item => dispatch(addToCart(item)) }
  })

  return (
    <div className="scroll">
      <table>
        <thead>
          {table.getHeaderGroups().map(group => (
            <tr key={group.id}>
              {group.headers.map(h => (
                <th key={h.id}>
                  {flexRender(h.column.columnDef.header, h.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map(row => (
            <tr key={row.id}>
              {row.getVisibleCells().map(c => (
                <td key={c.id}>
                  {flexRender(c.column.columnDef.cell, c.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
