import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Header from './components/Header'
import ProductList from './components/ProductList'
import CategoryFilter from './components/CategoryFilter' 
import './App.css'
import { useContext } from 'react'
import { ThemeContext } from './context/themeContext.jsx'
import { useReducer } from 'react'
import { cartReducer, initialCart } from "./reducers/cartReducer.js";
import Cart from './components/Cart.jsx'


function App() {
 const [cart, dispatch] = useReducer(cartReducer, initialCart);
    const { theme } = useContext(ThemeContext);
    const [selectedCategory, setSelectedCategory] = useState("all");
  const products = [
    {id:1,name:"Gaming Laptop",price:1200,category:"Electronics"},
    {id:2,name:"Gaming Chair",price:500,category:"Furniture"},
    {id:3,name:"Gaming Mouse",price:250,category:"Accessories"},
    {id:4,name:"GPU",price:1000,category:"Electronics"}
                  ]
  return(
    <div  className={theme}>
    <Header/>
    <CategoryFilter 
    selectedCategory = {selectedCategory}
    onCategoryChange = {setSelectedCategory}
    />
    <ProductList 
    products = {products}
    selectedCategory = {selectedCategory}
    dispatch={dispatch}/>
   
   <Cart 
   cart={cart}
   dispatch={dispatch}
   />
    </div>
  )
}

export default App
