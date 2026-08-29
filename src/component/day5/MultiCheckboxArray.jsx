import { useState } from "react";


function MultiCheckboxArray(){

  const [selectedFruits , setSelectedFruits] = useState([]);

  const fruits = ["Apple" ,"Banana" ,"Mango"];
  function handleChange(e){
    console.log(e.target);
    const {value ,checked} = e.target;
    console.log(value ,checked); //Apple ,true if click on Apple checkbox
    if(checked){
      setSelectedFruits([ ...selectedFruits ,value]); //visually tick on checkbox of apple or mango or banana
      //if tru
      // e then selectedFruits includes value as Apple in array 
    }
    else{
      setSelectedFruits(selectedFruits.filter((f) => f !== value ));
    }
  } 
  return (
    <>
    <p>Array based Multicheckbox</p>
    <div>
      {/* 3 times write  here input type ="checkbox" */}
      {/* <label>Apple:
        <input type = "checkbox"
        name = 'apple' />
      </label>

      <label>Banana:
        <input type = "checkbox"
        name = 'banana' />
      </label>
      <label>Mango:
        <input type = "checkbox"
        name = 'mango' />
      </label>  */}

      {/* write only once time  */}
     { fruits.map((fruit) => (
        <label key = {fruit}>{fruit}:
          <input type="checkbox"
            value = {fruit}
            // checked = true or false
            checked = {selectedFruits.includes(fruit)}
              // includes(apple)in selectedFruits -gives true or false
            onChange={handleChange}
          />
        </label>
     ))}
    </div>
    <p>Seletecd Fruits : {selectedFruits.join(',')}</p>
    </>
  );
}
export default MultiCheckboxArray;