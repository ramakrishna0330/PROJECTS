import React,{useState,useEffect} from 'react'
export default function Photos(){
    const [photos,setPhotos]=useState([]);
    useEffect(()=>{(
        fetch("https://jsonplaceholder.typicode.com/photos")
        .then(res=>res.json())
        .then(val=>setPhotos(val))
    )},[])
    return(
        <div>
            <table border={1}>
                <thead>
                    <th>albumId</th>
                    <th>id</th>
                    <th>title</th>
                    <th>url</th>
                    <th>thumbnailurl</th>
                </thead>
                {
                    photos.map((d)=>{
                        return(
                            <tr>
                                <td>
                                    {d.albumId}
                                </td>
                                <td>{d.id}</td>
                                <td>{d.title}</td>
                                <td>{d.url}</td>
                                <td>{d.thumbnailurl}</td>
                            </tr>
                        )

                    })
                }

            </table>
        </div>
    )
}