import React from 'react'
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import Home from '../pages/Home'
import Shop from '../pages/Shop'
import ProductDetail from '../pages/ProductDetail'
import Cart from '../pages/Cart'
import Checkout from '../pages/Checkout'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Origin from '../pages/Origin'
import Process from '../pages/Process'
import Subscription from '../pages/Subscription'

const Layout = () =>{
  return (
    <div className='flex flex-col min-h-screen'>
           <header className="sticky top-0 z-50"><Header /></header>
           <main className='flex-grow'><Outlet/></main>
           <footer><Footer /></footer>
    </div>
  )
}
const MainRouter = () => {
  return (
    <BrowserRouter>
    <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/origin" element={<Origin />} />
          <Route path="/process" element={<Process />} />
          <Route path="/subscription" element={<Subscription />} />
        </Route>
    </Routes>
    </BrowserRouter>
  )
}

export default MainRouter