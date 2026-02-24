import React, {useState} from 'react'
import { Link } from 'react-router-dom';

const NotFoundView = () => {
  return (
    <>
    <div className='animate__animated animate__fadeIn animate__slower'>
        <div className="d-flex justify-content-md-center align-items-center mt-5">
            <div className="col-md-5">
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
    </>
  )
}

export default NotFoundView
