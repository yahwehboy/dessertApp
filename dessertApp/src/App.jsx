import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import DessertCard from './components/DessertCard'
import { desserts } from './components/data'
import { CartHead } from './components/CartHead'
import CartItem from './components/CartItem'
import { cart } from "./components/cart"
import CartFoot from './components/CartFoot'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <Header />

        <div className="p-4 gap-4 grid grid-cols-3">
          <div className='col-span-2 gap-4 grid grid-cols-3'>
            {desserts.map((item) => (
              <DessertCard
                key = {item.id}
                desertImg = {item.image}
                desertShort = {item.short}
                desertName = {item.name}
                desertPrice = {item.price}
              />
            ))}
          </div>
          <div className='group col-span-1 shadow-2xl p-4 rounded-2xl'>
            <CartHead />
            {cart.map((desert) => (
              <CartItem key={desert.id}
                desertName = {desert.desertName}
                desertQ = {desert.desertQ}
                desertPrice = {desert.desertPrice}
                desertTotal = {desert.desertTotal}
              />
            ))}
          <CartFoot />
          </div>
        </div>
      </div> 
    </>
  )
}

export default App
