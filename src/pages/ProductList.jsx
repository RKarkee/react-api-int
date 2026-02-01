import { useNavigate } from "react-router-dom";
import products from "../mockData/product.json";
import "./Product.css";
const ProductList = () => {
  const navigate =  useNavigate();
  const handleProductClick = (id) => {
    navigate(`/product/${id}`);
  }
  console.log(products);
  return (
     <div className="product-list-container">
      <h1>Our Products</h1>
      <div className="product-grid">
        {products.products.map((product,) => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => handleProductClick(product.id)}
          >
            <img src={product.thumbnail} alt={product.title} />
            <div className="product-info">
              <h3>{product.title}</h3>
              <p className="product-brand">{product.brand}</p>
              <p className="product-price">${product.price}</p>
              <div className="product-rating">
                <span>⭐ {product.rating}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductList