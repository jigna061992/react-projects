function SetName(props){
    return(
        <>
            <p>This is Condition based Rendering</p>
            <p>Hi,Please Set my name as:{ props.name}</p>
        </>
    )
}

function MyName(props){
    return (
        <p>My Name is already set as: { props.name}</p>
    )
}

function ConditionalRendering(props){
    const isSetName = props.isSetName;

   // Condition based on "If Statment"
    /*if(isSetName){
        return (
           <SetName name ="Jigna Pamkhnniya" />
        );
    }
    return (
        <MyName name ="Jigna Pamkhnniya" />
    );*/

    //Condition based on Ternary Opraetor
    return(
        <>
            { isSetName ? <SetName name="Jigna" /> : <MyName name ="Jigna Pankhniya"  />}
        </>
    )
    
}

export default ConditionalRendering;