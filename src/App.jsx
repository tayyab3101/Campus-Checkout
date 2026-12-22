import React, { useState } from 'react'
import { Routes, Route, Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { clearCart } from './cartSlice'
import PrivateRoute from './PrivateRoute'
import Login from './Login'
import Cart from './Cart'
import Checkout from './Checkout'
import ProductList from './ProductList'

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('campusToken'))
  const count = useSelector(s =>
    s.cart.items.reduce((n, item) => n + item.quantity, 0))
  const navigate = useNavigate()
  const dispatch = useDispatch()
  function logout() {
    localStorage.removeItem('campusToken')
    setToken(null)
    dispatch(clearCart())
    navigate('/login', { replace: true })
  }
  return (
    <main>
      <nav>
        <h1>Campus Store</h1>
        <Link to="/">Products</Link>
        <Link to="/cart">Cart ({count})</Link>
        <Link to="/checkout">Checkout</Link>
        {token ? <button onClick={logout}>Log out</button>
          : <Link to="/login">Login</Link>}
      </nav>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/login" element={<Login setToken={setToken} />} />
        <Route element={<PrivateRoute token={token} />}>
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
        </Route>
      </Routes>
    </main>
  )
}
