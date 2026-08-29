import { useState } from 'react';
import MultiCheckbox from './MultiCheckbox';
import MultiCheckboxArray from './MultiCheckboxArray';
import RegistrationForm from './student/RegistrationForm';

function Form(){
  
  //1)Input box  Element
  //  const [name ,setName] = useState('');
  // function handleChange(e){
  //   // setName(name);
  //   setName(e.target.value);//name - change by input 
  // }
  //2) TextArea Element
//const [txt ,setText] = useState('') 
//   function handleText(e){
//     setText(e.target.value);
//   }

//3) For Select value 
// const [checkbox ,setCheckbox] = useState('Ramesh')
// function handleCheckBox (e){
//   setCheckbox(e.target.value);
// }

// 4) For Checkbox value
// const [isMarried, setIsMarried] = useState(false);
// const [isEmployed, setIsEmployed] = useState(false);

// function handleChange(e){
//   // console.log(e.target);//input type="checkbox" name="married"
//   const {name , checked } = e.target;
//   if(name === "married") setIsMarried(checked)
//     if (name === 'employed') setIsEmployed(checked);

// }
//one simple checkbox
// const [isChecked ,setIsChecked] = useState();
//  console.log(isChecked);//o/p -based on useState(false) is -false
// function handleChange(e){
//   // console.log(e.target);// o/p -<input type="checkbox" checked=""> 
//   //  console.log(isChecked); // o/p -false
//   // console.log(`target is ${e.target.checked}`);
//   setIsChecked(e.target.checked);
//   // console.log(isChecked);
// }
function handleSubmit(e){
    e.preventDefault(); // no page reload 
    alert('hi'); //something do when submit the form like validation or Api call
  }
  return(
    <>
    {/* <p>Form Handle By React</p> */}
    {/* <form onSubmit={handleSubmit}> */}
      {/* <MultiCheckbox /> */}
      {/* <MultiCheckboxArray /> */}
      <RegistrationForm/>
      {/* 1)Input element  */}
      {/* <lable>Enter Your name:
        <input type = 'text' value ={name} onChange={ handleChange}/>
      </lable>
      <p>input current value : {name}</p> */}

     {/*2) Textarea element  */}
      {/* <label>  */}
        {/* normal textarea in html */}
        {/* <textarea>
          Content of the textarea.
        </textarea> */}
        {/* In react */}
        {/* <textarea value = {txt} onChange = {handleText}></textarea>
      </label> */}
      {/* <p>Textarea content : {txt}</p>

       {/* 3) Select element  */}
       {/* in Html */}
       {/* <select>
        <option value="Ford">Ford</option>
        <option value="Volvo" selected>Volvo</option>
        {/* use selected attribute in html */}
        {/* <option value="Fiat">Fiat</option> */}
      {/* </select> */} 
      {/* <select value = {checkbox} onChange={handleCheckBox}>
        <option value= "Tina">Tina</option>
        <option value = "Rina">Rina</option>
        <option value = "mona">Mona</option>
        <option value = "Ramesh">Ramesh</option>
      </select> */}

      {/*4) Checkbox Element */}
      {/* <p>I want burger with:</p> */}
      {/* <div> */}
      {/* <label>
        <input type="checkbox" name="married" checked={isMarried} onChange={handleChange} />
        Married
      </label> */}
      {/* <label>
        <input type="checkbox" name="employed" checked={isEmployed} onChange={handleChange} />
        Employed
      </label> */}

      {/* one simple checkbox  */}
      {/* <p>One Checkbox</p> */}
      {/* <label>Reading:
        <input type ="checkbox" checked = {isChecked} onChange={handleChange}>
        </input>
      </label> */}
    {/* </div> */}

      {/* <input type='submit'/>
    </form> */}
    </>
  )
}
export default Form;