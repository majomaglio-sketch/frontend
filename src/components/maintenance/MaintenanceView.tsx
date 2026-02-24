import React, {useState} from 'react'
import NotificationContainer from 'react-notifications/lib/NotificationContainer'
import { useWebSocket } from 'react-use-websocket/dist/lib/use-websocket';
import { MaintenanceCodeComposer } from '../../packets/MaintenanceCodeComposer';
import NotificationManager from 'react-notifications/lib/NotificationManager';
import { WS_ENDPOINT } from '../../Globals';

const MaintenanceView = () => {
  const [maintenanceCode, setMaintenanceCode] = useState("");
  const [socketUrl, setSocketUrl] = useState(WS_ENDPOINT);
  const { sendMessage, lastMessage, readyState } = useWebSocket(socketUrl, { share: true });
  

  const sendMaintenanceCode = () => {
    setMaintenanceCode("");
    if(maintenanceCode === ""){
        NotificationManager.error("Pin inválido.", "Error");
        return;
    }

    sendMessage(JSON.stringify(new MaintenanceCodeComposer(maintenanceCode)));
  }

  return (
    <>
    <div className='animate__animated animate__fadeIn animate__slower'>
        <div className="d-flex justify-content-md-center align-items-center vh-100">
            <div className="col-md-5">
                <div className="text-center">
                    <img src={'https://habbofont.net/font/habbo_new_big/habbiplus.gif'} className="img-fluid mb-4 animate__animated animate__pulse animate__infinite" />
                </div>
                <div className="card border-0 text-white card-shadow" style={{backgroundColor: "rgba(0,0,0,0.6)"}}>
                    <div className="card-body">
                        <div className="row">
                            <div className="col-md-12 text-center">
                                <h3><b>El hotel se encuentra en desarrollo.</b></h3>
                                <div>
                                    Estamos ajustando todas las tuercas para que este hotel cumpla sus expectativas.<br/>Y tu, ¿ya estás listo para empezar tu aventura en <b>HabbiPlus</b>?
                                </div>
                                <br/>
                                <a target="_blank" href="https://twitter.es/esHabbiPlus" className='btn btn-met-dark btn-sm'><i className="fab fa-twitter"></i></a>&nbsp;
                                <a target="_blank" href="https://facebook.com/esHabbiPlus" className='btn btn-met-dark btn-sm'><i className="fab fa-facebook"></i></a>&nbsp;
                                <a target="_blank" href="https://discord.gg/HabbiPlus" className='btn btn-met-dark btn-sm'><i className="fab fa-discord"></i></a>&nbsp;
                                <a target="_blank" href="https://tiktok.com/esHabbiPlus" className='btn btn-met-dark btn-sm'><i className="fab fa-tiktok"></i></a>&nbsp;
                                <a target="_blank" href="https://instagram.com/HabbiPluses" className='btn btn-met-dark btn-sm'><i className="fab fa-instagram"></i></a>&nbsp;
                                <br/><br/>
                                <button data-bs-toggle="modal" data-bs-target="#maintenanceModal" className='btn btn-sm btn-dark'>Ingreso staff</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div className="modal fade" id="maintenanceModal" tabIndex={-1} aria-labelledby="maintenanceModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content card-shadow">
                <div className="modal-body text-dark">
                    <div style={{fontWeight: "bold", marginBottom: "20px", color: "#fff"}}><b>Acceso staff</b></div>
                    <input type="number" className='form-control' value={maintenanceCode} onChange={(e) => setMaintenanceCode(e.target.value)} placeholder="Pin de acceso" /><br/>
                    <button onClick={() => sendMaintenanceCode()} className="btn btn-success me-post-tweet-btn w-100" data-bs-dismiss="modal" aria-label="Close">ENTRAR</button>
                </div>
            </div>
        </div>
    </div>
    <NotificationContainer />
    </>
  )
}

export default MaintenanceView
