import React, { useEffect, useState } from "react";

function ArrayUpdate(){
  // const [items ,setItems] = useState(['apple' ,'banana','mango' ,'grapes']);
   
  //Data initilaize from localStorage
  const [items ,setItems] = useState(() => {
    const saved = localStorage.getItem('items');
    return saved ? JSON.parse(saved) : ['apple' ,'banana','mango' ,'grapes'];
  });

  
  //update items but not update UI with this push method
  {/*function addItems(){
    console.log(items); //array- ['apple', 'banana', 'mango', 'grapes']
    items.push('orange'); 
    console.log(items); //array - ['apple', 'banana', 'mango', 'grapes', 'orange']
    //push new value into items array but not re render it in list -<li>{itme}</li>
    setItems(items); //not modify original array -items(same reference/address)
      //not update UI as <li></li> 
  }*/}

  //Update Items array With Spred opretor and update UI
  function addItems(newItem){
    // setItems([...items , newItem]);
    const newArray = [...items , newItem];
    setItems(newArray);
  }
  //after this function newArray becomes items in useState and again rerender component 

  //run this effect after calling AddItem function  add new item -orange in array items 
  useEffect(()=>{
    localStorage.setItem('items' ,JSON.stringify(items));
  },[items]); 


  return (
    <>
    <p>This is Array Updation method</p>
    {/* Manually write array item with index */}
    <p>Array item 1: {items[0]}</p>
    <p>Arra item 2: {items[1]}</p>
    {/* write array item with .map() method */}
     <p>Array Items</p>
      <ul>
        {items.map((item) => (
         <li key={item}>{item}</li>
        ))}
      </ul>
      <button onClick={() => addItems('Guava')} style={{ width : "100px"}}>Add Item in Array</button>
    </>
  );
}
export default ArrayUpdate;