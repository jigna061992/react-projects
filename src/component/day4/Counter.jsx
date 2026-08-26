import { useState } from 'react'


function Counter(){
  // console.log(useState(5));
  const [count ,setCounter] = useState(5);
  // console.log(count);
  // console.log(setCounter);

  //Update or Increment Counter Value with Event Hamdler
  function incrementCounter(){
    setCounter(count + 1);
  }

  function DecrementCounter(){
    if(count > 0){
      setCounter(count - 1);
    }
  }

  function resetCounter(){
    setCounter(0);
  }
  
  return (
    <>
      <h2>Counter Update With UseState</h2>
      <p>Counter : {count}</p>
      <div>
        <button type = "button"
        //  onClick={() => setCounter(7)} //Direct set counter value when button clicked
          onClick = { incrementCounter} //Event Handler
          style = {{width :"120px" ,margin : "20px"}}>
          Increment
        </button>

        <button style = {{width :"120px" ,margin : "20px"}}
                onClick = {DecrementCounter}>
        Decrement
        </button>

        <button style = {{width :"120px"}}
                onClick={resetCounter}
        >Reset</button>
      </div>
  </>
  );
}

export default Counter;