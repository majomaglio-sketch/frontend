import React, { useEffect, useState } from 'react'
import { useWebSocket } from 'react-use-websocket/dist/lib/use-websocket';
import { NotificationManager } from 'react-notifications';
import { useNavigate } from 'react-router-dom';
import { WS_ENDPOINT } from '../../Globals';
import SettingsComposer from '../../packets/SettingsComposer';
import UpdateSettingsComposer from '../../packets/UpdateSettingsComposer';
import UpdatePasswordComposer from '../../packets/UpdatePasswordComposer';
import LoadingPageScreenView from '../loadingscreen/LoadingPageScreenView';
import { parse } from 'path';

interface SettingsProps{
    account: any;
}

const SettingsView = (props: SettingsProps) => {
    const [messageHistory, setMessageHistory] = useState([]);
    const [socketUrl, setSocketUrl] = useState(WS_ENDPOINT);
    const { sendMessage, lastMessage, readyState } = useWebSocket(socketUrl, { share: true });
    const navigate = useNavigate();

    const [loading, setLoading] = useState(true);
    const [motto, setMotto] = useState("");
    const [email, setEmail] = useState("");
    const [follow, setFollow] = useState(0);
    const [friends, setFriends] = useState(0);
    const [mimic, setMimic] = useState(0);
    const [trades, setTrades] = useState(0);
    const [actualPassword, setActualPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    useEffect(() => {
        if (lastMessage !== null) {
            var message = JSON.parse(lastMessage.data);

            if (message.type === "settingsResponse" && message.data !== null) {
                setMotto(message.data.motto);
                setEmail(message.data.email);
                setFollow(message.data.settings.allowFollow);
                setFriends(message.data.settings.allowFriendsRequest);
                setMimic(message.data.settings.allowMimic);
                setTrades(message.data.settings.allowTrade);
                setLoading(false);
            }

            if (message.type === "updateEmailResponse" && message.data !== null) {
                //email
                if (message.data.data === "email exists") NotificationManager.error("Este correo ya existe", "Error");
                else if (message.data.data === "invalid email") NotificationManager.error("Correo invalido", "Error");
                else NotificationManager.success("Correo actualizado con exito!", "OK");
            }

            if (message.type === "updateMottoResponse" && message.data !== null) {
                //motto
                if (message.data.data === "motto invalid") NotificationManager.error("La mision es muy larga", "Error");
                else NotificationManager.success("Mision actualizada con exito!", "OK");
            }

            if (message.type === "updateSettingsResponse" && message.data !== null) {
                //settings
                if (message.data.data === "error") NotificationManager.error("Algo salio mal", "Error");
                else NotificationManager.success("Ajustes de juego actualizado con exito!", "OK");
            }

            if (message.type === "updatePasswordResponse" && message.data != null) {
                if (message.data === "invalid password") NotificationManager.error("La contraseña debe ser mayor a 6 digitos", "Error");
                else if (message.data === "wrong actual password") NotificationManager.error("Contraseña actual incorrecta", "Error");
                else {
                    NotificationManager.success("Contraseña actualiza con exito!", "OK");
                    navigate("/me", { replace: true });
                }
            }
        }
    }, [lastMessage, setMessageHistory]);


    useEffect(() => {
        if (props.account === null) navigate("/index", { replace: true });
        sendMessage(JSON.stringify(new SettingsComposer()));
    }, [])

    const updateSettings = () => {
        if (motto === "" || email === "") {
            NotificationManager.error("No debes dejar campos vacios.", "Error");
            return;
        }

        sendMessage(JSON.stringify(new UpdateSettingsComposer(email, motto, follow, friends, trades, mimic)));
    }

    const updatePassword = () => {
        if (newPassword !== confirmPassword) {
            NotificationManager.error("La nueva contraseña no coinciden", "Error");
            return;
        }

        sendMessage(JSON.stringify(new UpdatePasswordComposer(actualPassword, newPassword)));
    }

    return (
        <>
        {loading ? <LoadingPageScreenView /> : (
            <div className='container animate__animated animate__fadeIn'>
                <div className='row'>
                <div className='col-md-12'>
                    <div className="card primary-card border-0">
                        <div className="card-header primary-header-card">
                            <div className="align-left">
                                Ajustes
                            </div>
                        </div>
                        <div className="card-body primary-card pre-line">
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <h5><b>Misión</b></h5>
                                </div>
                                <div className='col-md-6 mb-3'>
                                    <input className='form-control' type="text" value={motto == null ? "" : motto} onChange={(e) => setMotto(e.target.value)} />
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <h5><b>Correo electrónico</b></h5>
                                </div>
                                <div className='col-md-6 mb-3'>
                                    <input className='form-control' type="email" value={email == null ? "" : email} onChange={(e) => setEmail(e.target.value)} />
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <h5><b>Permitir que te sigan</b></h5>
                                </div>
                                <div className='col-md-6 mb-3'>
                                    <select className='form-control' value={follow == null ? 0 : follow} onChange={(e) => setFollow(parseInt(e.target.value))}>
                                        <option value="0">No</option>
                                        <option value="1">Si</option>
                                    </select>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <h5><b>Permitir peticiones de amistad</b></h5>
                                </div>
                                <div className='col-md-6 mb-3'>
                                    <select className='form-control' value={friends == null ? 0 : friends} onChange={(e) => setFriends(parseInt(e.target.value))}>
                                        <option value="0">No</option>
                                        <option value="1">Si</option>
                                    </select>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <h5><b>Permitir tradeos</b></h5>
                                </div>
                                <div className='col-md-6 mb-3'>
                                    <select className='form-control' value={trades == null ? 0 : trades} onChange={(e) => setTrades(parseInt(e.target.value))}>
                                        <option value="0">No</option>
                                        <option value="1">Si</option>
                                    </select>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <h5><b>Permitir que te copien tu look</b></h5>
                                </div>
                                <div className='col-md-6 mb-3'>
                                    <select className='form-control' value={mimic == null ? 0 : mimic} onChange={(e) => setMimic(parseInt(e.target.value))}>
                                        <option value="0">No</option>
                                        <option value="1">Si</option>
                                    </select>
                                </div>
                            </div>
                            <div className='row'>
                                <div className='col-md-12 mt-4'>
                                    <button onClick={() => updateSettings()} className='btn btn-success success-habbo btn-lg w-100'>Guardar</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className='col-md-12 mt-5'>
                    <div className="card primary-card border-0">
                        <div className="card-header primary-header-card">
                            <div className="align-left">
                                Cambiar contraseña
                            </div>
                        </div>
                        <div className="card-body primary-card pre-line">
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <h5><b>Contraseña actual</b></h5>
                                </div>
                                <div className='col-md-6 mb-3'>
                                    <input onChange={(e) => setActualPassword(e.target.value)} className='form-control' type="password" />
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <h5><b>Contraseña nueva</b></h5>
                                </div>
                                <div className='col-md-6 mb-3'>
                                    <input onChange={(e) => setNewPassword(e.target.value)} className='form-control' type="password" />
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <h5><b>Confirmar la nueva contraseña</b></h5>
                                </div>
                                <div className='col-md-6 mb-3'>
                                    <input onChange={(e) => setConfirmPassword(e.target.value)} className='form-control' type="password" />
                                </div>
                            </div>
                            <div className='row'>
                                <div className='col-md-12 mt-4'>
                                    <button onClick={() => updatePassword()} className='btn btn-success success-habbo btn-lg w-100'>Cambiar</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            </div>
        )}
        </>
    )
}

export default SettingsView
