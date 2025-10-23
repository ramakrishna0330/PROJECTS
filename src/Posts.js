import React, {useState, useEffect} from 'react';
export default function Posts(){
    const [post,setPost]=useState([]);

    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then(res=>res.json())
        .then(data=>setPost(data))
    },[]);

    return(

        <div>
            <table border={1}>
                <thead>
                   <th>USERID</th>
                   <th>ID</th>
                   <th>TITLE</th>
                   <th>BODY</th> 
                </thead>
                {
                    post.map(
                        (a)=>{
                            return (
                                <tr>
                                    <td>{a.userId}</td>
                                    <td>{a.id}</td>
                                    <td>{a.title}</td>
                                    <td>{a.body}</td>
                                </tr>
                            )
                        }
                    )
                }
            </table>
        </div>
    )
}