import React from 'react'
import { afterEach, test, expect, vi } from 'vitest'
import { render, screen, cleanup, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'
import cart from './cartSlice'
import ProductList from './ProductList'

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

async function setup() {
  const data = [
    { id: 1, name: 'Mouse', category: 'Electronics', price: 1800 },
    { id: 2, name: 'Shirt', category: 'Clothing', price: 1200 }
  ]
  vi.stubGlobal('fetch', async () => ({ ok: true, json: async () => data }))
  const store = configureStore({ reducer: { cart } })
  render(<Provider store={store}><ProductList /></Provider>)
  await screen.findByText('Mouse')
  return { store, user: userEvent.setup() }
}

test('shows each name with its price', async () => {
  await setup()
  const row = name => within(screen.getByRole('row', { name }))
  expect(row(/Mouse/).getByText('1800')).toBeVisible()
  expect(row(/Shirt/).getByText('1200')).toBeVisible()
})

test('search hides unrelated products', async () => {
  const { user } = await setup()
  await user.type(screen.getByRole('searchbox'), 'mouse')
  expect(screen.getByText('Mouse')).toBeVisible()
  expect(screen.queryByText('Shirt')).not.toBeInTheDocument()
})

test('adding twice updates quantity', async () => {
  const { store, user } = await setup()
  const button = screen.getAllByText('Add to Cart')[0]
  await user.click(button)
  await user.click(button)
  expect(store.getState().cart.items[0].quantity).toBe(2)
})
