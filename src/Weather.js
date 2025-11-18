import React, {useState} from 'react';
import './weather.css';
import { IoIosHome } from "react-icons/io";
import {Link} from 'react-router-dom';


//React icons
//https://react-icons.github.io/react-icons/


//Deploy
//1. npm run build
//2. npm install -g firebasetools
//3. firebase login
//4. firebase hosting
//5. firebase deploy --only hosting

// Use 1 and 5 th step to update the existing project  


export default function Weather(){
    const [data, setData] = useState(null);
    const [city, setCity]=useState();

    async function getData(){
       await fetch(`http://api.weatherapi.com/v1/current.json?q=${city}&key=98181bf83043414f810105536253010`)
         .then(res=>res.json())
        .then(root=>setData(root));
    };

    

    
     const main={
      display: 'flex',
        justifyContent:' center',
        textalign:'center',
        backgroundColor:'purple',
        width:'80%',
        height:'40px',
        outline:'none',
        borderRadius:'10px',
        margin:'3px 65px',
        fontWeight:'bold',
        padding:'2px 3px '

     };
     const sub={
        border:'3px solid brown',
        backgroundColor:'skyblue',
        height:'80vh'
     };
     const style_address={
        display:'center',
        textAlign:'center',
        justifyContent:'center',


     };

  
    

    return (
        
        <div >
            <div>
                <h2 style={{textAlign:'center',color:'black'}}><h2>Weather Report App</h2> </h2>
            </div>
             
             <div>
                <div  style={main}>
                    <Link to='/'><IoIosHome size={40} color='skyblue' /></Link>
                    <input  style={{border:'none',margin:'0px 40px',fontWeight:'bold',border:'none',borderRadius:'5px',backgroundColor:'purple',color:'white', outline:'none', width:'90%'}} type='text' placeholder='Enter city name' value={city} onChange={(e)=>{setCity(e.target.value)}} />
                    <button  style={{border:'none',backgroundColor:'black',color:'white',padding:'6px 30px',borderRadius:'5px'}} onClick={getData}>Search</button> <br />
                </div>
                
                <div style={sub}>
                  
                   {
                    data && data.current &&(
                        <div>
                            <div className='address'>
                            <h3 >{data?.location?.name}, </h3>
                            <h3>{data?.location?.region}, </h3>
                            <h3>{data?.location?.country}</h3>
                            </div>
                            <div className='time'>
                                <h2 >{data?.location?.localtime.slice(11)}</h2>
                                <h2 >{data?.location?.localtime.slice(0,10)}</h2>
                            </div>
                            <div className='image'>
                                <h2><img src={data?.current?.condition?.icon}/></h2>
                                <h2>{data?.current?.condition?.text}</h2>
                            </div>

                    
                       <div className='table'>
                        <table border='1'>
                     <thead>
                        <th>Temp</th>
                        <th>Humidity</th>
                        <th>Wind Direction</th>
                        <th>Wind Speed</th>
                     </thead>
                     <tr>
                        <td>{data?.current?.temp_c}</td>
                        <td>{data?.current?.humidity}</td>
                        <td>{data?.current?.wind_dir}</td>
                        <td>{data?.current?.wind_kph} kph</td>
                     </tr>

                    </table>
                       </div>

                    </div>
                    )
                   }
                   </div>
                   

                
        
            </div>
           
        </div>
    )
}