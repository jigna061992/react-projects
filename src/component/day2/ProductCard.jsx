import AddProductCard from './AddProductCard';
import './product.css'


//Parent Component -Pass props or data to child component-AddProductCard
function ProductCard() {
  const products = [
    { name: "Laptop", price:50000, category: "Electronics", brand: "Dell" },
    { name: "Mobile", price:25000, category: "Electronics", brand: "Samsung" },
    { name: "Shoes", price:3000, category: "Footware", brand: "Nike" },
  ];

  return (
    <>
    <div classname = "container">
      <div className='header' >
        <h1 >Product Details</h1>
      </div>
      <div className="product-grid">
        
        {products.map((product, index) => (
          <AddProductCard
            key={index}
            name={product.name}
            price={product.price}
            category={product.category}
            brand={product.brand}
          />
        ))}
      </div>
    </div>
    </>
  );
}

export default ProductCard;