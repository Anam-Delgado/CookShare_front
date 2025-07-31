
import Menu from '../components/Menu.jsx';
import Footer from '../components/Footer.jsx';
import Post from '../components/Post.jsx';
import { useEffect, useState } from 'react';

export default function Feed(){

const [posts, setPosts] = useState([]);
const [myId, setMyId] = useState(localStorage.getItem( "id_usuario", "") );
const [myToken, setMyToken] = useState(localStorage.getItem("token", ""));
const [myUserName, setMyUserName] = useState(localStorage.getItem("nombre_usuario", ""));
const [myPhoto, setMyPhoto] = useState(localStorage.getItem("foto_perfil", ""));


const addComment = async (recetaId, newComment) => {
  const comentario = {
    usuario_id: myId,
    receta_id: recetaId,
    contenido: newComment
  };
  try {
    const response = await fetch("http://localhost/cook_share/public/api/comentarios", {
      method: "POST",
      headers: {
         "Content-Type": "application/json",
         token: myToken
      },
      body: JSON.stringify(comentario)
    });

    if (!response.ok) {
      throw new Error("Error al enviar el comentario");
    }

    const data = await response.json();
    console.log("Comentario enviado con éxito:", data);
  } catch (error) {
    console.error("Error al enviar el comentario:", error);
  }
};
 
useEffect(() => {
    fetch("http://localhost/cook_share/public/api/feed", {
        headers: {
            "Content-Type":"application/json",
              token: myToken
        }
    })
        .then((res) => res.json())
        .then((data) => setPosts(data))
        .catch((err) => console.error("Error cargando el feed", err));
}, []);


return(
    <>
        <Menu 
       fotoPerfil={myPhoto ? `data:myPhoto/jpeg;base64,${myPhoto}` : undefined} 
        />
        <main>
            {posts.map((post) => {
                return (
                    <Post
                        key={post.id}
                        id={post.id}
                        fotoPerfil={post.foto_perfil ? `data:image/jpeg;base64,${post.foto_perfil}`: undefined}       
                        nombreUsuario={post.usuario}
                        titulo={post.titulo}
                        imagen={post.imagen ? `data:image/jpeg;base64,${post.imagen}` : undefined}
                        descripcion={post.descripcion}
                        valoracion={post.valoracion}
                        onAddComment={(newComment) => addComment(post.id, newComment)}
                    />
                );
            })}
        </main>
        
        <Footer/>
    </>
  );
}


