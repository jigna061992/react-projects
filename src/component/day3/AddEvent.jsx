function AddEvent(){
    //Normal function 
    // function shoot(){
    //      alert("Great Shot!");
    // }

    //Function are value so stored in variable
    // const shoot = function shoot(){
    //      alert("Great Shot!");
    // }

    //Annonomus function 
    //Function Expression
    // After a function expression has been stored in a variable, 
    // the variable can be used as a function:
    // const shoot = function(){
    //      alert("Great Shot!");
    // }

    //ArrowFunction 
    const shoot = (a ,b) => alert(b.type);
    return (
       <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
            <button  onClick={(event) => shoot("Goal!" ,event)} style={{ width: '200px', padding: '10px' }}>
                Click Me
            </button>
    </div>
    );
}

export default AddEvent;