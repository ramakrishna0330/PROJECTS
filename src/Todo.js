import React,{useState} from 'react';
import {Link, useNavigate} from 'react-router-dom';

export default function Todo(){
    const [task,setTask] =useState("");
    const [tasklist,setTasklist]=useState([]);
    const [update,setUpdate]=useState();


const add=()=>{
    if(task.trim()===""){
        alert("please enter some text")
        return;
}else{
setTasklist([...tasklist,task]);
setTask("");
}
}
const enter =(e)=>{
if(e.key==="Enter"){
    if(task.trim() ===""){
alert("please enter text")

}else{
    setTasklist([...tasklist,task]);
    setTask("")

}}



}
const deleteItem=(index)=>{
    setTasklist([...tasklist.slice(0,index),...tasklist.slice(index+1)])


}
const deleteall=()=>{
    if(window.confirm("Are you sure you want to delete all tasks")){
        setTasklist([]);
    }else{
        return;
    }
    
}
const edit=(index)=>{
    const update= prompt("U can edit the text")
    if(update.trim()===""){
        return;

    }else{
        setUpdate(update);
        tasklist[index]=update;
    }

}
//style
const btn_style1={
    border:'none',
    height:'30px',
    width:'60px',
    margin:'2px 5px',
    backgroundColor:'purple',
    color:'white',
    borderRadius:'5px'

}
const btn_style2={
    border:'none',
    height:'30px',
    width:'60px',
    margin:'2px 2px',
    backgroundColor:'purple',
    color:'white',
    borderRadius:'5px'
}
const main={
    display:'flex',
    justifyContent:'center',
    alignItems:'center',

}
const sub={
    border:'3px solid purple',
    boxShadow:'1px 1px 1px black',
    padding:'40px 60px 100px',
    margin:'100px 50px',
    borderRadius:'1px 30px'

}
const btn_style4={
    fontWeight:'bold',
    backgroundColor:'black',
    color:'white',
    border:'none',
    height:'30px',
    width:'60px',
    borderRadius:'1px 5px',
    margin:'0px 5px'
}
const btn_style5={
    fontWeight:'bold',
    
}
    return(
        <div style={main}>
            
       <div style={sub}>

           <h2><Link to="/" style={{textDecoration:'none' ,color:' thickgreen'}}>◀</Link> Todo App</h2>
<input type='text' placeholder='Enter your task' value={task} onChange={(e)=>{setTask(e.target.value)}} onKeyDown={enter} />
        <button style={btn_style1} onClick={()=>{add()}}>ADD</button>
        <button  style={btn_style2} onClick={()=>{deleteall()}}>CLEAR</button>
       
       <div style={btn_style5} >
       {tasklist.map(
          (task,index)=>{
            return(
                 <ul>
                <li>
                    {task}<button  style={btn_style4} onClick={()=>{deleteItem(index)}}>Delete</button>
                    <button  style={btn_style4} onClick={()=>{edit(index)}}>Update</button>
                </li>
                </ul>
            )
        }
       )
    } 
    </div>
      </div>
      
        </div>
    )
}