import { Link } from "react-router-dom"
import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromCart, clearCart } from './cartSlice'

export default function Cart() {
  const items = useSelector(state => state.cart.items)
  const dispatch = useDispatch()
  const count = items.reduce((sum, i) => sum + i.quantity, 0)
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <section id="cart">
      <header>
        <h2>Cart ({count})</h2>
        <button disabled={!count} onClick={() => dispatch(clearCart())}>
          Clear cart
        </button>
      </header>
      {!count && <p>Your cart is empty.</p>}
      {items.map(i => (
        <div className="line" key={i.id}>
          <strong>{i.name}</strong>
          <span>Qty {i.quantity} × Rs. {i.price}</span>
          <span>Rs. {i.price * i.quantity}</span>
          <button onClick={() => dispatch(removeFromCart(i.id))}>
            Remove
          </button>
        </div>
      ))}
      <footer aria-live="polite">Total Rs. {total}</footer>
      {count > 0 && <Link className="primary" to="/checkout">Go to checkout</Link>}
    </section>
  )
}
