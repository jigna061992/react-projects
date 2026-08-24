function ListReander(){
    const array = ['apple','banana','mango'];

    const products = [
    { name: "Laptop", price:50000, category: "Electronics", brand: "Dell" },
    { name: "Mobile", price:25000, category: "Electronics", brand: "Samsung" },
    { name: "Shoes", price:3000, category: "Footware", brand: "Nike" },
  ];

    return (
        <div style= {{ margin : '20px'}}>
            <p>This is List Rendering</p>
            <ul>
                {
                    array.map((item ,index) => <li key = {index}>
                        {item}
                    </li> )
                }
            </ul>
            <ul>
                { products.map((product,index) => 
                <li>
                    {product.name}
                </li>)}
            </ul>
            
        </div>
    );

}
export default ListReander;