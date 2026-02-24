import React, { useRef, useState } from 'react'
import "./Auth.scss";
import { useWebSocket } from 'react-use-websocket/dist/lib/use-websocket';
import { NotificationManager } from 'react-notifications';
import { LoginComposer } from '../../packets/LoginComposer';
import { WS_ENDPOINT } from '../../Globals';

const LoginModalView = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [messageHistory, setMessageHistory] = useState([]);
    const [socketUrl, setSocketUrl] = useState(WS_ENDPOINT);
    const { sendMessage, lastMessage, readyState } = useWebSocket(socketUrl, { share: true });

    const closeRef = useRef<HTMLButtonElement>(null);

    const login = () => {
        setUsername("");
        setPassword("");

        if (username === "" || password === "") {
            NotificationManager.error("No puedes dejar espacios en blanco.", "Error");
            return;
        }

        sendMessage(JSON.stringify(new LoginComposer(username, password)));
        closeRef.current?.click()
    }



    return (
        <div className="modal fade" id="loginModal" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex={-1} aria-labelledby="loginModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                <div className="modal-content">
                    <div className="modal-body">
                        <div className='row'>
                            <div className='col-md-2'>
                                <img src={require("../../assets/images/icons/login-logo.png")} />
                            </div>
                            <div className='col-md-10'>
                                <div className='modal-login-header'>
                                    Iniciar sesión
                                </div>
                                <div className='modal-login-header-desc'>
                                    ¡Ya era hora de que volvieras!
                                </div>
                            </div>
                        </div>
                        <hr />
                        <div className='modal-login-input-title'>
                            <i className="fas fa-user"></i> Nombre de usuario
                        </div>
                        <input value={username} onChange={(e) => setUsername(e.target.value)} className='form-control' type="text" /><br />
                        <div className='modal-login-input-title'>
                            <i className="fas fa-lock-alt"></i> Contraseña
                        </div>
                        <input value={password} onChange={(e) => setPassword(e.target.value)} className='form-control' type="password" /><br />
                        <button onClick={() => login()} className='btn btn-success w-100'>Iniciar sesión</button>
                        <button ref={closeRef} className='btn btn-danger w-100 mt-1' data-bs-dismiss="modal" aria-label="Close">Cerrar</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LoginModalView
