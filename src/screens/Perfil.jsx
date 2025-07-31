import Menu from '../components/Menu.jsx';
import Footer from '../components/Footer.jsx';
import {useState } from 'react';
export default function Perfil(){

const [myId, setMyId] = useState(localStorage.getItem( "id_usuario", "") );
const [myToken, setMyToken] = useState(localStorage.getItem("token", ""));
const [myUserName, setMyUserName] = useState(localStorage.getItem("nombre_usuario", ""));
const [myPhoto, setMyPhoto] = useState(localStorage.getItem("foto_perfil", ""));

return(
  <>
    <Menu fotoPerfil= {myPhoto ? `data:myPhoto/jpeg;base64,${myPhoto}` : undefined} />    
    <div className="receta">      
          <div className='info-perfil'>
                <div className='foto-nombre-perfil'>
                    <img className='foto-perfil' src={myPhoto ? `data:myPhoto/jpeg;base64,${myPhoto}` : undefined} alt="foto de perfil" /> 
                    <div className='nombre-perfil'>       
                        <span className='nombre-completo'>nombre completo</span>
                        <span>nombre_usuario</span>
                    </div>

                    <img className="ajustes" src="public\img\ajustes.png" alt="" />
                </div>
                <span className='descripcion-perfil'>
                  Lorem, ipsum dolor sit amet consectetur adipisicccusantium. Ipsam cupiditate, odit nobis quidem hic molestiae perspiciatis? Est quod illo officiis.
                </span>
          </div> 
              
          <div className='ver-mas-perfil'>
              <span> Mis Recetas</span> 
              <span> Favoritos</span> 
              <span> Notificaciones</span> 
          </div>
    </div>
    <Footer/>
  </>
);
}