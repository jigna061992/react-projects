import { useState } from 'react';

function ProductQuantity(){

  const [quantity ,setQuantity] = useState(0);
  return(
    <>
    <p>Update Product Quantity</p>
    <p>Product Name : Dell</p>
    <p>Product Quantity : {quantity}</p>
    <div style= {{margin :'20px' }}>
      <button style = {{margin : '20px'}}
      onClick = {() => setQuantity(quantity + 1)}>
        +
      </button>

       <button onClick={() => quantity > 0 ? setQuantity(quantity -1) : setQuantity(quantity)}>
        -
      </button>
    </div>
    </>
    
  );
}
export default ProductQuantity;