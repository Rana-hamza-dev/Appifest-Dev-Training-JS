import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import Header from './components/Header'
import ProductList from './components/ProductList'
import CategoryFilter from './components/CategoryFilter' 
import './App.css'

function App() {
    const [selectedCategory, setSelectedCategory] = useState("all");
  const products = [
    {id:1,name:"Gaming Laptop",price:1200,category:"Electronics"},
    {id:2,name:"Gaming Chair",price:500,category:"Furniture"},
    {id:3,name:"Gaming Mouse",price:250,category:"Accessories"},
    {id:4,name:"GPU",price:1000,category:"Electronics"}
                  ]
  return(
    <div>
    <Header/>
    <CategoryFilter 
    selectedCategory = {selectedCategory}
    onCategoryChange = {setSelectedCategory}
    />
    <ProductList 
    products = {products}
    selectedCategory = {selectedCategory}/>
    </div>
  )
}

export default App
