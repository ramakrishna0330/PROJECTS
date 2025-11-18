import React from 'react';
import Todo from './Todo';
import Weather from './Weather';
import './Project.css'
import {Link, useNavigate} from 'react-router-dom'
export default function Projects(){

    const navigate=useNavigate();
    
    const btn_style={
        height:'150px',
        width:'150px',
        border:'none',
        backgroundColor:'purple',
        color:'white',
        fontWeight:'bold',
        margin:'10px 20px',
        padding:'3px 5px',
        borderRadius:'1px 1px',
        boxShadow:'2px 2px 2px black'


    }

    const main={
        border:'3px solid black',
        borderRadius:'5px',
        height:'90vh',
        backgroundColor:'lightblue'
    }

    const div_bg={backgroundColor:'transparent'}

    
    return(
        <div>
            <div >
              
                <h2 style={{textAlign:'center',backgroundColor:'purple',color:'white',padding:'8px'}}>Projects</h2>
                <marquee  style={{color:'Darkbrown'}} >Welcome to RAMAKRISHNA'S Website</marquee>
            </div>
            <div style={main} className='main'>
                    <table className='prj' >
                    <tr>
                        <td style={div_bg}> <Link to="/todo">
                            <button style={btn_style}><h2>TODO APP</h2></button>
                            </Link>
                        </td>
                        <td style={div_bg}>
                            <Link to="/weather">
                                <button style={btn_style}><h2>Weather</h2></button>
                            </Link>
                        </td>
                        <td style={div_bg}>  <Link to="/calculator">
                            <button style={btn_style}><h2>Calculator</h2></button>
                            </Link>
                            </td>
                        {/* <td><button onClick={()=>{navigate("/todo")}}>Projects </button></td> */}
                        
                    </tr>
                </table>
            </div>
        </div>
    )
}