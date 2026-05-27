import { useParams, Link } from "react-router-dom";
import products from "../data/products";
import "./SingleProduct.css";

function SingleProduct() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="not-found">
        <h2>Product not found</h2>
        <Link to="/products">← Back to products</Link>
      </div>
    );
  }

  return (
    <div className="single-product">
      <Link to="/products" className="back-link">
        ← Back to products
      </Link>
      <div className="product-detail">
        <img src={product.image} alt={product.name} />
        <div className="product-detail-info">
          <span className="detail-category">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="detail-price">${product.price.toFixed(2)}</p>
          <p className="detail-description">{product.description}</p>
          <button className="add-to-cart-btn">Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default SingleProduct;
