import  React ,{useState,useEffect} from 'react';
export default function Comments(){
    const [comments,setComments]=useState([]);
    useEffect(()=>{ 
        fetch("https://jsonplaceholder.typicode.com/comments")
        .then(res=>res.json())
        .then(root=>setComments(root))
    },[])
    return(
        <div>
            <table border={1}>
                <thead>
                    <th>PostId </th>
                    <th>id </th>
                    <th>name </th>
                    <th>email</th>
                    <th>body</th>

                </thead>
                {
                    comments.map(
                        (b)=>{
                            return(
                                <tr>
                                    <td>{b.postId}</td>
                                    <td>{b.id}</td>
                                    <td>{b.name}</td>
                                    <td>{b.email}</td>
                                    <td>{b.body}</td>
                                </tr>
                            )
                        }
                    )
                }
            </table>
        </div>
    )
}