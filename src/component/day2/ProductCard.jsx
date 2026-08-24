import AddProductCard from './AddProductCard';
import './product.css'

const products = [
    {id:1, name: "Laptop", price:50000, category: "Electronics", brand: "Dell" ,available:true },
    {id:2, name: "Mobile", price:25000, category: "Electronics", brand: "Samsung" ,available : true },
    {id:3, name: "Shoes", price:3000, category: "Footware", brand: "Nike" ,available: false },
    {id:4, name: "Clothes", price:3000, category: "Saree", brand: "Saree Brand" ,availbale:true },
    {id:5, name: "Furntures", price:3000, category: "Woolen", brand: "Furniture Brand"  ,available:true},
  ];

function ProductTable(){
  return (
    <div className = "table-div" >
        <table>
          <thead>
            <tr className = "heading-row">
                <th style={{ padding: '12px' }}>id</th>
                <th style={{ padding: '12px' }}>Name</th>
                <th style={{ padding: '12px' }}>Category</th>
                <th style={{ padding: '12px' }}>Price</th>
                <th style={{ padding: '12px' }}>Brand</th>
                <th style={{ padding: '12px' }}>Availibilty</th>
            </tr>
          </thead>
          <tbody>
            { products.map((product) =>
              <tr key={product.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={{ padding: '12px' }}>{product.id}</td>
                <td style={{ padding: '12px' }}>{product.name}</td>
                <td style={{ padding: '12px' }}>{product.category}</td>
                <td style={{ padding: '12px' }}>{product.price}</td>
                <td style={{ padding: '12px' }}>{product.brand}</td>
                <td style={{ padding: '12px' }}>{product.available ? "In stocks" : "Out Stocks"}</td>
              </tr>
            )}
          </tbody>
        </table> 
      </div>
  );
}

//Parent Component -Pass props or data to child component-AddProductCard
function ProductCard() {
return (
    <>
    <div className = "container">
      <div className='header' >
        <h2>Product Details</h2>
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

export { ProductTable, ProductCard };