

function AddProductCard(props) {
  return (
    <div className="product-card">
      <span className="category-badge">{props.category}</span>
      <h3 className="product-name">{props.name}</h3>
      <p className="product-brand">Brand: {props.brand}</p>
      <p className="product-price">₹{props.price}</p>
    </div>
  );
}

export default AddProductCard;