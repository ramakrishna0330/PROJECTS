import React, {useEffect, useState} from 'react';

export default function First(props){
    const [name, setName] =useState();
    const [val, setVal] =useState("");
    const [mail, setMail]=useState();
    const fruits =["apple", "banana", "mango", "cheryy"];
    const [count, setCount] = useState(0);
    const [btn, setBtn]=useState(false);
    const [btnstyle, setBtnstyle]=useState();
    const dark ={color:'white', backgroundColor:'black'};
    const light ={color:'black',backgroundColor:'white'}; 
    const [num,setNum]=useState(0);
    const [num1, setNum1]=useState(0);
    function handleClick(){
        setBtn(!btn);
        btn ? setBtnstyle(dark) : setBtnstyle(light);
    };

    
    useEffect(()=>{
        setTimeout(()=>{
            setNum1(num1+1)
        },1000);
    },[num]);

    return (
        <div>
             <p>Hello {val}</p>
            <input type='text' value={name} onChange={(e)=>{setName(e.target.value)}} />
            <input   type='button' value={"SUBMIT"} onClick={()=>{setVal(name)}} /> <br/>

            <input type='text' value={mail} onChange={(e)=>{setMail(e.target.value)}}  /> 


            {/*  Conditional Rendering */}

            {/* {   
                mail !=='' ? <Login /> : <SignUp />
            } */}



            {/* { name !=" " && <p>Welcome {name}</p> } */}


            <ul>
                { fruits.map((fruit)=>{return <li>{fruit}</li>}) }
            </ul>   
            
                
            <input type='button' onClick={()=>{setCount(count+1)}} value={"INCR"} />
            <p>{count}</p>

            <button onClick={handleClick} style={btnstyle}> {btn?'DARK':'LIGHT' } </button> <br/>


            <button onClick={()=>{setNum(num+1)}}>{num}</button>
            <p>{num1}</p>

           
            

        </div> 
        
    )
}

function Login(){
    return(
        <div>
            LoggedIn successfully..
        </div>
    )
}

function SignUp(){
    return(
        <div>
            Please Sign in..
        </div>
    )
}