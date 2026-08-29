import { useState } from 'react';
//using Object
function MultiCheckbox(){
  //checked -name of state
  //it is an object -
  // checked={
    // apple : false,
    // banana : false,
    // mango :false} 
  const [checked ,setChecked] =useState({
    apple : '',
    banana : '',
    mango :''
  });

  function handleChange(e){
  console.log(e.target);//o/p-<input type="checkbox" name="apple">
  console.log(e.target.checked);//true or false 
  const {name , checked : isChecked } = e.target;
  // one object-   e.target = {
  //   name: "apple",
  //   checked: true,
  //   type: "checkbox",
  //   value: "on",
  //  ... 100+ bija properties
  //const name = e.target.name;//name:name -like pple,banana ,mango
  //const isChecked = e.target.checked;//checked : isChecked - true or false
    setChecked((preChecked) => ({
      ...preChecked ,//Old:  { apple: false, banana: false, mango: false }
      [name] :isChecked //bananan :true or false when click or on change
        //return {apple:false ,banana:true,mango:false when checked on Baanna checkbox}
    }));
}
return(
    <>
    <p>Multi Checkbox Value Update</p>
    <div>
      <label>Apple:
        <input type="checkbox" 
              name="apple" 
              checked ={checked.apple}
              onChange={handleChange}/>
      </label>

      <label>Banana:
        <input type="checkbox" 
              name="banana" 
              checked ={checked.banana} 
              onChange={handleChange}/>
      </label>

       <label>Mango:
        <input type="checkbox" 
              name="mango" 
              checked ={checked.mango} 
              onChange={handleChange}/>
      </label>
    </div>
    </>
  );
}
export default MultiCheckbox;