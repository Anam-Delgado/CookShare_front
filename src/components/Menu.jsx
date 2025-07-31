import {useNavigate } from "react-router-dom"

export default function Menu({fotoPerfil}) {

const navigate = useNavigate();
  return (
      <header >  
             <img src="/img/logo.jpg" className="logo" alt="Logo de la aplicación"/>
            
            <div className="buscador">
            <input type="text" id="icono-buscar" placeholder="Buscar recetas..."/>   
                <img src="/img/lupap.png" className="icono-buscar" alt="Icono de búsqueda"/>
            </div>
    
            <div className="items-menu-der">
                <img src="/img/notificacion.png" className="item-menu-campana" alt="campana de notificaciones"/>
                <img src={fotoPerfil} className="avatar" id="avatar-perfil" alt="foto perfil" onClick={()=>{navigate("/perfil")                   
                }}/>
            </div> 
      </header>
);
}

