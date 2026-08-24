function ReactTable(){

     const products = [
        {id:1, name: "Laptop", price:50000, category: "Electronics", brand: "Dell" },
        {id:2, name: "Mobile", price:25000, category: "Electronics", brand: "Samsung" },
        {id:3, name: "Shoes", price:3000, category: "Footware", brand: "Nike" },
  ];
    return(
        <div style ={{ padding: '20px', fontFamily: 'sans-serif' }}>
            <table style ={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                    <tr style={{ backgroundColor: '#f4f4f4', borderBottom: '2px solid #ddd' }}>
                        <th style={{ padding: '12px' }}>id</th>
                        <th style={{ padding: '12px' }}>Name</th>
                        <th style={{ padding: '12px' }}>Category</th>
                        <th style={{ padding: '12px' }}>Price</th>
                        <th style={{ padding: '12px' }}>Brand</th>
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
                    </tr>
                    )}
                </tbody>
                
            </table>
        </div>
    );

    
}

export default ReactTable;