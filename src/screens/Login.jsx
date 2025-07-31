import { useEffect, useState } from "react"; 
import { connect } from '../functions/connect.js';
import Alert from 'react-bootstrap/Alert';
import {useNavigate } from "react-router-dom"

export default function Login() {

  const [email, setEmail]= useState("");
  const [password, setPassword]= useState("");
  const [showError, setShowError]= useState("");
  const navigate = useNavigate();

const onChangeEmail = (event) => {  
  setEmail(event.target.value);
}
const onChangePassword = (event) => {  
  setPassword(event.target.value);
}
const login = async()=>{
 const response= await connect("login", "get",{},{
  email,
  password
 });
 if(response.status===564){
    setShowError(true);
 } else {
    setShowError(false);
    localStorage.setItem("token", response.responseData.token);
    localStorage.setItem("id_usuario", response.responseData.id_usuario);
    localStorage.setItem("nombre_usuario", response.responseData.nombre_usuario);
    localStorage.setItem("foto_perfil", response.responseData.foto_perfil);
    navigate("/");
 }
 
} 
  return (
    <>
    <div className="login"> 
          <h1>Cook Share</h1>
          <div className="contenido-login">           
            <img className="icono-perfil" src=".\img\icono-perfil.png" alt="icono-perfil" />
            <input type="text" placeholder="Correo electrónico..." id="campo-email" value={email} onChange= {(ev) => onChangeEmail(ev)}/> 
            <input type="password" placeholder="Contraseña..." id="campo-password" value={password} onChange= {(ev) => onChangePassword(ev)} /> 
            <div className="boton-login" onClick={()=>login()}> 
              <span>Entrar</span>
            </div>
            
          </div>
          <div className="alert">
              <Alert variant="danger" show={showError} onClose={() => setShowError(false)} dismissible> 
              <Alert.Heading>Error! Credenciales incorrectas!</Alert.Heading>
               <p>
              Intente nuevamente.
               </p>
            </Alert>
           </div>
          <img className="logo-login" src="./img/logo.jpg" alt="logo-Cook Share" />
 
    </div>
    </>
  );                

}




