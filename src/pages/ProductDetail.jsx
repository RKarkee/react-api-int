import React from 'react'
import "./productDetail.css";
import product from "../mockData/productDetail.json";
import { useNavigate, useParams } from "react-router-dom";
const ProductDetail = () => {
    const [selectedImage, setSelectedImage] = React.useState(0);
    const navigate =  useNavigate();
    const { id } = useParams();
    console.log(product);
    const productData=JSON.parse(JSON.stringify(product));
    const selectedProduct = productData.productDetails.find(p => p.id === parseInt(id));

    if (!selectedProduct) {
      return (
        <div className="product-detail-container">
          <button className="back-button" onClick={() => navigate('/')}>
            ← Back to Products
          </button>
          <p>Product not found</p>
        </div>
      );
    }

  return (
    <div className="product-detail-container">
      <button className="back-button" onClick={() => navigate('/')}>
        ← Back to Products
      </button>
      
      <div className="product-detail">
        <div className="product-images">
          <div className="main-image">
            <img 
              src={selectedProduct.images[selectedImage]} 
              alt={selectedProduct.title} 
            />
          </div>
          <div className="thumbnail-images">
            {selectedProduct.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${selectedProduct.title} ${index + 1}`}
                className={selectedImage === index ? 'active' : ''}
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>
        </div>

        <div className="product-details-info">
          <h1>{selectedProduct.title}</h1>
          <p className="brand">{selectedProduct.brand}</p>
          
          <div className="rating-section">
            <span className="rating">⭐ {selectedProduct.rating}</span>
            <span className="reviews">({selectedProduct.reviews?.length || 0} reviews)</span>
          </div>

          <p className="description">{selectedProduct.description}</p>

          <div className="price-section">
            <span className="price">${selectedProduct.price}</span>
            {selectedProduct.discountPercentage > 0 && (
              <span className="discount">-{selectedProduct.discountPercentage}%</span>
            )}
          </div>

          <div className="product-meta">
            <div className="meta-item">
              <strong>Category:</strong> {selectedProduct.category}
            </div>
            <div className="meta-item">
              <strong>Stock:</strong> {selectedProduct.stock} units available
            </div>
            <div className="meta-item">
              <strong>SKU:</strong> {selectedProduct.sku}
            </div>
            {selectedProduct.warrantyInformation && (
              <div className="meta-item">
                <strong>Warranty:</strong> {selectedProduct.warrantyInformation}
              </div>
            )}
            {selectedProduct.shippingInformation && (
              <div className="meta-item">
                <strong>Shipping:</strong> {selectedProduct.shippingInformation}
              </div>
            )}
          </div>

          <button className="add-to-cart-btn">Add to Cart</button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail