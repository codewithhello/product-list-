import { Link } from "react-router-dom";
import products from "../data/products";
import "./ProductList.css";

function ProductList() {
  return (
    <div className="product-list-page">
      <h2>All Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <Link
            to={`/products/${product.id}`}
            key={product.id}
            className="product-card"
          >
            <img src={product.image} alt={product.name} />
            <div className="product-info">
              <span className="product-category">{product.category}</span>
              <h3>{product.name}</h3>
              <p className="product-price">${product.price.toFixed(2)}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
