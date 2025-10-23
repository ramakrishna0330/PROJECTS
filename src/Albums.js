import React,{useState,useEffect} from 'react';
export default function Albums(){
const [albums,setAlbums]=useState([]);
useEffect(()=>{
    fetch("https://jsonplaceholder.typicode.com/albums")
    .then(res=>res.json())
    .then(name=>setAlbums(name))
},[])
    return(
        <div>
            <table border={1}>
                <thead>
                    <th>userId</th>
                     <th>Id</th>
                      <th>tittle</th>
                </thead>
                {
                    albums.map(
                        (c)=>{ return(

                            <tr>
                                <td>{c.userId}</td>
                                <td>{c.id}</td>
                                <td>{c.title}</td>
                            </tr>

                        )


                        }

                    )
                }

            </table>
        
        </div>
    )
} 