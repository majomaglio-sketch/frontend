import React, { useRef, useState } from 'react'
import { useWebSocket } from 'react-use-websocket/dist/lib/use-websocket';
import { NotificationManager } from 'react-notifications';
import { useNavigate } from 'react-router-dom';
import "./Auth.scss";
import { RegisterComposer } from '../../packets/RegisterComposer';
import { WS_ENDPOINT } from '../../Globals';

const RegisterModalView = () => {
    const [socketUrl, setSocketUrl] = useState(WS_ENDPOINT);
    const { sendMessage, lastMessage, readyState } = useWebSocket(socketUrl, { share: true });

    const [avatar, setAvatar] = useState("hd-180-1390.hr-989999843-61.ch-215-94.lg-275-62.sh-300-62");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const closeRef = useRef<HTMLButtonElement>(null);
    

    const register = () => {
        if (username === "" || email === "" || password === "" || confirmPassword === "") {
            NotificationManager.error("No puedes dejar espacios en blanco.", "Error");
            return;
        }

        if (username.includes(" ")) {
            NotificationManager.error("Tu nombre de usuario no puede contener espacios.", "Error");
            return;
        }

        if (password !== confirmPassword) {
            NotificationManager.error("Las contraseñas no coinciden.", "Error");
            return;
        }

        sendMessage(JSON.stringify(new RegisterComposer(username, email, password, avatar)));
        closeRef.current?.click()
    }

    return (
        <div className="modal fade" id="registerModal" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex={-1} aria-labelledby="registerModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                <div className="modal-content">
                    <div className="modal-body">
                        <div className='row'>
                            <div className='col-md-2'>
                                <img src={require("../../assets/images/icons/login-logo.png")} />
                            </div>
                            <div className='col-md-10'>
                                <div className='modal-login-header'>
                                    Crear nueva cuenta
                                </div>
                                <div className='modal-login-header-desc'>
                                    Tu aventura está por comenzar.
                                </div>
                            </div>
                        </div>
                        <hr />
                        <div className='modal-login-input-title'>
                            <i className="fas fa-user"></i> Correo electrónico
                        </div>
                        <input value={email} onChange={(e) => setEmail(e.target.value)} className='form-control' type="email" /><br />
                        <div className='modal-login-input-title'>
                            <i className="fas fa-user"></i> Nombre de usuario
                        </div>
                        <input value={username} onChange={(e) => setUsername(e.target.value)} className='form-control' type="text" /><br />
                        <div className='modal-login-input-title'>
                            <i className="fas fa-lock-alt"></i> Contraseña
                        </div>
                        <input value={password} onChange={(e) => setPassword(e.target.value)} className='form-control' type="password" /><br />
                        <div className='modal-login-input-title'>
                            <i className="fas fa-lock-alt"></i> Confirma tu contraseña
                        </div>
                        <input value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className='form-control' type="password" /><br />
                        <button onClick={() => register()} className='btn btn-success w-100'>Registrarme</button>
                        <button ref={closeRef} className='btn btn-danger w-100 mt-1' data-bs-dismiss="modal" aria-label="Close">Cerrar</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RegisterModalView
