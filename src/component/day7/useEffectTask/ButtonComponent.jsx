import { useState, useEffect } from 'react';

function ButtonComponent(){
  const [status ,setStatus] = useState(false);
  function handleStatus(){
    
    setStatus(!status);
  }
  // 1. Empty array [] - its run only one time (on mount )
  useEffect(() => {
    console.log("run only one time - when mount");
  }, []);

  // 2. not an array any - run on each render
useEffect(() => {
  console.log('run on each render');// when state change
});
useEffect(() => {
  console.log('run on each render when state as status of button change');// when state change
},[status]);
  return (
    <>
    <p>UseEffect Task of React</p>
    <button style={{width :'110px'}} onClick={() => handleStatus()}>
      { status === true ? 'Active' : 'Inactive'}
    </button>
    </>
  )
}
export default ButtonComponent