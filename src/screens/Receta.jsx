import Menu from '../components/Menu.jsx';
import Footer from '../components/Footer.jsx';
import {useState, useEffect } from 'react';
import { useParams } from "react-router-dom";
import Post from '../components/Post.jsx';

export default function Receta(){
const [receta, setReceta] = useState(null);
const [myToken, setMyToken] = useState(localStorage.getItem("token", ""));
const [myPhoto, setMyPhoto] = useState(localStorage.getItem("foto_perfil", ""));
const { id } = useParams();


useEffect(() => {
  fetch(`http://localhost/cook_share/public/api/recetas/${id}`, {
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'X-Requested-With': 'XMLHttpRequest',
      token: myToken
    }
  })
    .then(async (res) => {
      if (!res.ok) {
        const text = await res.text();
        throw new Error(`Error ${res.status}: ${text}`);
      }
      return res.json();
    })
    .then((data) => setReceta(data))
    .catch((error) => console.error("Error al cargar receta:", error));
}, [id]);
  if (!receta) return <p>Cargando receta...</p>;

return(
  <>
    <Menu fotoPerfil= {myPhoto ? `data:image/jpeg;base64,${myPhoto}` : undefined} />  
       <div className="detalle-receta">
      <Post
        id={receta.id}
        fotoPerfil={receta.usuario.foto_perfil ? `data:image/jpeg;base64,${receta.usuario.foto_perfil}` : undefined}
        nombreUsuario={receta.usuario.nombre_usuario}
        titulo={receta.titulo}
        imagen={receta.imagen ? `data:image/jpeg;base64,${receta.imagen}` : undefined}
        descripcion={receta.descripcion}
        valoracion={receta.valoraciones}
        mostrarDetalles={true}
        ingredientes={receta.ingredientes}
        pasos={receta.pasos}
      />
    </div>
    <Footer/>
  </>
);
}
