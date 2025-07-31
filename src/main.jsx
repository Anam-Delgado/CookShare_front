import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import '../public/css/feed.css'
import Feed from './screens/Feed.jsx'
import Login from './screens/Login.jsx'
import Receta from './screens/Receta.jsx'
import Perfil from './screens/Perfil.jsx'

import {BrowserRouter, Routes, Route } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <BrowserRouter>
       <Routes>   
          <Route path= "/login" element= {<Login/>} />
          <Route path= "/" element= {<Feed/>} />
          <Route path= "/receta/:id" element= {<Receta/>} />   
          <Route path= "/perfil" element= {<Perfil/>} />   
       </Routes>            
     </BrowserRouter>
  </StrictMode>,
)
