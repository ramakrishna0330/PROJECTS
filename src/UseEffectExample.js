import React,{useEffect, useState} from 'react';

// useEffect : It used to perform side effects
//API : Application Programming Interface

export default function UseEffectExample(){
    const [data, setData] = useState([]);
    const [count, setCount]=useState(0);
    const [col,setCol]=useState();
   

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then(res=>res.json())
        .then(root=>setData(root));
       setCount(count+1);
    }

,[]);


    return (
        <div>
            <p>{count}</p>
            <input type='text' value={col} onChange={(e)=>{setCol(e.target.value)}}/>
            
            <table border={1}>
                <thead>
                    <th>{col}</th> 
                    
                    <th>USERID</th>
                    <th>ID</th>
                    <th>TITLE</th>
                    <th>BODY</th> 
                </thead>
                {data.map(
                    emp=>{
                        return (
                            <tr>
                                  <td>{emp[col]}</td>
                                <td>{emp.userId}</td>
                                <td>{emp.id}</td>
                                <td>{emp.title}</td>
                                <td>{emp.body}</td> 
                            </tr>
                        )
                    }
                )}
            </table>


        </div>

    )
}


