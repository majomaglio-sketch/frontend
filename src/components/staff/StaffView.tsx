import React, { useEffect, useMemo, useState } from 'react'
import { useWebSocket } from 'react-use-websocket/dist/lib/use-websocket';
import { WS_ENDPOINT } from '../../Globals';
import { useNavigate, useParams, Link } from 'react-router-dom';

import "./Staff.scss";
import { GetRanksComposer } from '../../packets/GetRanksComposer';
import TeamStaffView from './TeamStaffView';
import TeamEquipoCreativoView from './TeamEquipoCreativoView';
import TeamOtrosView from './TeamOtrosView';
import TeamSectorEconomicoView from './TeamSectorEconomicoView';
import TeamSubalternosView from './TeamSubalternosView';
import LoadingPageScreenView from '../loadingscreen/LoadingPageScreenView';

const StaffView = () => {
    const [messageHistory, setMessageHistory] = useState([]);
    const [socketUrl, setSocketUrl] = useState(WS_ENDPOINT);
    const { sendMessage, lastMessage, readyState } = useWebSocket(socketUrl, { share: true });
    const [category, setCategory] = useState<any>("staff");
    const navigate = useNavigate();
    const params = useParams();

    const [staffs, setStaffs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    var isLoaded = false;
    useEffect(() => {
        if (isLoaded) return;
        isLoaded = true;

        if (params === null || params.type === null) navigate("/", { replace: true });
        setCategory(params.type);
        sendMessage(JSON.stringify(new GetRanksComposer()))
    }, [])

    useEffect(() => {
        if (lastMessage !== null) {
            var message = JSON.parse(lastMessage.data);

            if (message.type === "ranksResponse" && message.data !== null) {
                setStaffs(message.data);
                setLoading(false);
            }
        }
    }, [lastMessage, setMessageHistory]);

    const ShowCategory = () => {
        switch (category) {
            case "staff":
                return <TeamStaffView staffs={staffs} />

            case "creativo":
                return <TeamEquipoCreativoView staffs={staffs} />

            case "otros":
                return <TeamOtrosView staffs={staffs} />

            case "economico":
                return <TeamSectorEconomicoView staffs={staffs} />

            case "subalternos":
                return <TeamSubalternosView staffs={staffs} />

            default:
                return <TeamStaffView staffs={staffs} />
        }
    }

    const categoryCached = useMemo(() => <ShowCategory />, [category, staffs]);


    return (
        <>
            {loading ? <LoadingPageScreenView /> : (
                <div className='container animate__animated animate__fadeIn'>
                    <div className='row'>
                        {categoryCached}
                        <div className='col-md-4 mt-4'>
                            <div className='home-section-title mb-2'>Categorías</div>
                            <button onClick={() => setCategory("staff")} className='btn btn-met-dark w-100 mb-1'>Staffs</button>
                            <button onClick={() => setCategory("subalternos")} className='btn btn-met-dark w-100 mb-1'>Seguridad y Ayuda</button>
                            <button onClick={() => setCategory("creativo")} className='btn btn-met-dark w-100 mb-1'>Marketing</button>
                            <button onClick={() => setCategory("economico")} className='btn btn-met-dark w-100 mb-1'>Sector económico</button>
                            <button onClick={() => setCategory("otros")} className='btn btn-met-dark w-100 mb-1'>Colaboradores</button>

                            <div className='home-section-title mt-4 mb-2'>¿Qué es el equipo staff?</div>
                            <div className='card card-met'>
                                <div className='card-body'>
                                    <div className='row'>
                                        <div className='col-md-2'>
                                            <img src="https://1.bp.blogspot.com/-tBN5XB0hf04/X6d4ol_BKwI/AAAAAAABfBc/Dy2mbL38khUlPe2NIOLc50pgD9AatkXoQCPcBGAsYHg/s0/489__-36n.png" />
                                        </div>
                                        <div className='col-md-10'>
                                            <div className='staff-whats-staff'>
                                                El equipo staff es un equipo de futbol de Marruecos el cual ganó la primera division de Inshallah y se encuentra situado como uno de los mejores equipos del mundo.
                                            </div>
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

export default StaffView
