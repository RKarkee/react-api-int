import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import ProductList from './pages/ProductList.jsx'
import ProductDetail from './pages/ProductDetail.jsx'

function App() {
  return (
    <Router>
      <div className='app'>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
        </div>
    </Router>
  )
} 

export default App
