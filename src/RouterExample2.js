import React from 'react';
import { BrowserRouter,Link, Routes, Route } from 'react-router-dom';
import Posts from './Posts';
import Comments from './Comments';
import Albums from './Albums';
import Photos from './Photos';

export default function RouterExample2(){
    return(
        <div>
             <BrowserRouter>
                <nav >
                <Link to="/">POSTS</Link>  |
                <Link to="/comments">COMMENTS</Link>  |
                <Link to="/albums">ALBUMS</Link>  |
                <Link to="/photos">PHOTOS</Link>
                
                
                </nav>
                 <Routes>
                    <Route path="/" element={<Posts />}/>
                    <Route path="/comments" element={<Comments />} />
                    <Route path="/albums" element={<Albums />} />
                    <Route path='/photos' element={<Photos />}/>
                    
                     
                </Routes>
                        
             </BrowserRouter>
        </div>
    )
}
