
import { useEffect, useState } from "react";


export default function Comentarios({ recetaId }) {
    const [comentarios, setComentarios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [myToken, setMyToken] = useState(localStorage.getItem("token", ""));

    useEffect(() => {
        fetch(`http://localhost/cook_share/public/api/recetas/${recetaId}/comentarios`, {
            headers: {
                token:myToken
            }
        })
            .then(res => res.json())
            .then(data => {
                  setComentarios(data);
                  setCargando(false);
            })
            .catch(error => {
                console.error("Error cargando comentarios:", error);
                setCargando(false);
            });
            
    }, [recetaId]);

    if (cargando) return <p>Cargando comentarios...</p>;

    if (comentarios.length === 0) return <p>No hay comentarios aún.</p>;

    return (
        <div className="comentarios-receta">
                {comentarios.map((comentario, index) => (
                    <div key={index} className="comentario">
                        <span className="info-comentario">{comentario.nombre_usuario ? comentario.nombre_usuario : comentario.usuario_id}</span>
                        <span> {comentario.contenido}</span>
                    </div>
                ))}
        </div>
    );
}
