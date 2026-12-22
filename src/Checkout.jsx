import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { clearCart } from './cartSlice'

export default function Checkout() {
  const items = useSelector(s => s.cart.items)
  const total = items.reduce((n, i) => n + i.price * i.quantity, 0)
  const [paid, setPaid] = useState(null)
  const dispatch = useDispatch()
  function placeOrder() {
    setPaid(total)
    dispatch(clearCart())
  }
  return (
    <section>
      <h2>Checkout</h2>
      {paid !== null ? <p role="status">
        Order confirmed. Mock total Rs. {paid}. No money was charged.
      </p> : items.length ? <>
        {items.map(i => <div className="line" key={i.id}>
          <strong>{i.name}</strong>
          <span>{i.quantity} × Rs. {i.price}</span>
          <span>Rs. {i.quantity * i.price}</span>
        </div>)}
        <footer>Total Rs. {total}</footer>
        <button className="primary" onClick={placeOrder}>
          Place Order (Mock Payment)
        </button>
      </> : <p>Your cart is empty.</p>}
      <Link to="/">Continue shopping</Link>
    </section>
  )
}
