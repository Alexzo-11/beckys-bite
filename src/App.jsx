import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingActions from './components/FloatingActions'
import Home from './pages/Home'
import Order from './pages/Order'
import SplitInvite from './pages/SplitInvite'

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="relative flex min-h-screen flex-col overflow-x-clip">
          {/* Ambient blobs */}
          <div className="pointer-events-none fixed inset-0 -z-10">
            <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-brand-pink/20 blur-3xl" />
            <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-brand-plum/20 blur-3xl" />
            <div className="absolute bottom-10 left-1/3 h-72 w-72 rounded-full bg-brand-gold/20 blur-3xl" />
          </div>

          <Navbar />

          {/* pt offsets the fixed navbar height (~76px mobile / ~84px desktop) */}
          <main className="flex-1 pt-[76px] md:pt-[84px]">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/order" element={<Order />} />
              <Route path="/split" element={<SplitInvite />} />
            </Routes>
          </main>

          <Footer />
          <FloatingActions />
        </div>
      </BrowserRouter>
    </CartProvider>
  )
}