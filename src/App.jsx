import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

import Header from './component/day1/Header'
import StudentProfile from './component/day1/StudentProfile'
import './index.css'
import './App.css'


/*
const myElement = <h1>I Love JSX!</h1>;
createRoot(document.getElementById('root')).render(
  myElement
);*/

/*const myElement = <h1>React is {5 + 5} times better with JSX</h1>;
createRoot(document.getElementById('root')).render(
  myElement
);*/

/*const myElement = 
<ul>
    <li>Apples</li>
    <li>Bananas</li>
    <li>Cherries</li>
  </ul>
  createRoot(document.getElementById('root')).render(
  myElement
);*/

 /*  const myElement = (
  <div>
    <p>I am a paragraph.</p>
    <p>I am a paragraph too.</p>
  </div>
);
createRoot(document.getElementById('root')).render(
  myElement
);*/

/*function displayname(brand ,model){
  return `${brand} , ${model}`;
}
function Car(){

  // const brand = "Ford";
  // const model = "Mustang";
  return (
    <>
      <h2>My Car</h2>
      <p>It is a {displayname('ford' , 'Mustang')}.</p>
    </>
  );
}
createRoot(document.getElementById('root')).render(
  <Car></Car>
);*/

//Object Properties 
/*const myobj = {
    name:'Jigna',
    age : 33,
  }
function Car(){
  return (
    <h1>My name is {myobj.name} and age is {myobj.age} </h1>
  );
  */

 //JSX Attributes
  /*const a = 'myclass';
function Car(){
  const a = 'myclass';
  return (
    <h1 className = {a}>My First Class</h1>
  );
}
// }
createRoot(document.getElementById('root')).render(
  <Car></Car>
);*/
//Event Attributes
/*function Event(){
    const myEvent = () => {
      alert("Event Occur");
    }

  return (
    <button onClick={myEvent}>Click Me</button>
  );
 }

createRoot(document.getElementById('root')).render(
  <Event></Event>
);*/



function App() {

  const name = "Jigna";
  return (
    <div className="App">
      <h1>Hello {name}</h1>
      <Header></Header>
      <StudentProfile></StudentProfile>
    
    </div>
  );
}






export default App
