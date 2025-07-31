import {  useState } from 'react'
import RatingStars from '../components/RatingStars.jsx'
import Comentarios from '../components/Comentarios.jsx'
import {useNavigate } from "react-router-dom"

export default function Post({fotoPerfil, nombreUsuario, titulo, imagen, descripcion, valoracion, onAddComment, id, mostrarDetalles = false, ingredientes = [], pasos = []}) {

const [mostrarCampoComentar, setMostrarCampoComentar] = useState(false);
const [mostrarComentarios, setMostrarComentarios] = useState(false);
const [comentario, setComentario]=useState("");
const [myId, setMyId] = useState(localStorage.getItem( "id_usuario", "") );
const [myToken, setMyToken] = useState(localStorage.getItem("token", ""));
const navigate= useNavigate();
const toggleMostrarCampoComentar = () => {
    setMostrarCampoComentar(!mostrarCampoComentar);
 }

const anadirComentario = async () => {                               
        const comentarioData = {
            usuario_id: myId,
            receta_id: id,
            contenido: comentario
        };
        try {
            const response = await fetch("http://localhost/cook_share/public/api/comentarios", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    token:myToken
                },
                body: JSON.stringify(comentarioData)
            });
            if (!response.ok) {
                throw new Error("Error al enviar el comentario");
            }
            setComentario("");
        } catch (error) {
            console.error("Error al enviar el comentario:", error);
        }
    }
    return(
        <div className="post">
            <div className="cabecera-post">
                <img src={fotoPerfil} className="avatar" alt="Avatar del usuario"/>
                <span className="nombre-usuario">{nombreUsuario}</span>
            </div>
            <span className="titulo-receta" >{titulo}</span>
            <img src={imagen}  className="imagen-post" alt={titulo}/>                                   
            <p> {descripcion} </p>



                {mostrarDetalles && (<div className='detalle-receta'>
                    <div>
                        <h5 className='ingredientes'>Ingredientes:</h5>
                        <ul>
                        {ingredientes.map((ing, i) => (
                        <li key={i}>{ing.cantidad} de {ing.nombre}</li>
                        ))}
                        </ul>
                    </div>
                    <div>
                        <h5 className='pasos'>Pasos:</h5>
                        <span className='pasos'>{pasos}</span>
                    </div>
                </div>)}
            <div className="valoracion-receta">
                <RatingStars rating={valoracion} />
            </div>

            <div className="interacciones">
                <img className="interaccion-receta" id="comentar" src="/img/comentar.svg" alt="comentar-receta" onClick={()=>toggleMostrarCampoComentar()}/>
                <img className="interaccion-receta" id="img-guardar-favorito" src="/img/favoritos.png" alt="guardar en favoritos"/>
                <img className="interaccion-receta" id="imgvalorar" src="/img/valorar3.png" alt="valorar receta"/>            
            </div>
            {mostrarCampoComentar && <div className="escribir-comentario">
                <input type="text" placeholder="Añade un comentario..." value={comentario} onChange={(e)=>setComentario(e.target.value)}/>
                <span onClick={()=>anadirComentario()}>Publicar</span>
            </div>}

            <div className="ver-mas-post" >

                    <span className="boton-mas-info" onClick={() => setMostrarComentarios(!mostrarComentarios)} >{mostrarComentarios ? "Ocultar comentarios" : "Ver comentarios..."}</span>
                    <span className="boton-mas-info" onClick={()=>{navigate(`/receta/${id}`)}} >  { mostrarDetalles?"": "Ver detalle de receta..."}</span>
             
            </div>
            {mostrarComentarios && (
                <div className="comentarios-post">
                    <Comentarios recetaId={id} />
                </div>
            )}
        </div> 

    )
}

       
