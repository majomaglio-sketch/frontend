import React, { useEffect, useState } from 'react'
import NewUserView from '../home/NewUserView'
import "./Dashboard.scss";
import { useWebSocket } from 'react-use-websocket/dist/lib/use-websocket';
import { timeSince, WS_ENDPOINT } from '../../Globals';
import { NotificationManager } from 'react-notifications';
import { Link, useNavigate } from 'react-router-dom';
import { GetTweetsComposer } from '../../packets/GetTweetsComposer';
import { DeleteTweetComposer } from '../../packets/DeleteTweetComposer';
import { CreateTweetComposer } from '../../packets/CreateTweetComposer';
import LoadingPageScreenView from '../loadingscreen/LoadingPageScreenView';
import UserView from '../misc/UserView';

interface DashboardProps {
    account: any;
}

const DashboardView = (props: DashboardProps) => {
    const [loading, setLoading] = useState(true);
    const [tweets, setTweets] = useState<any>(null);
    const [discordInfo, setDiscordInfo] = useState<any>(null);
    const [postCount, setPostCount] = useState(0);
    const [postContent, setPostContent] = useState("");
    const navigate = useNavigate();

    const [messageHistory, setMessageHistory] = useState([]);
    const [socketUrl, setSocketUrl] = useState(WS_ENDPOINT);
    const { sendMessage, lastMessage, readyState } = useWebSocket(socketUrl, { share: true });

    var isLoaded = false;
    useEffect(() => {
        if (isLoaded) return;
        isLoaded = true;

        if (props.account === null) navigate("/", { replace: true });

        sendMessage(JSON.stringify(new GetTweetsComposer()));

        fetch("https://discord.com/api/guilds/993952069138513970/widget.json")
            .then(response => response.json())
            .then((response) => {
                setDiscordInfo(response);
            })
    }, [])

    useEffect(() => {
        setPostCount(postContent.length)
    }, [postContent])

    useEffect(() => {
        if (discordInfo !== null && tweets !== null) setLoading(false);
    }, [discordInfo, tweets])

    useEffect(() => {
        if (lastMessage !== null) {
            var message = JSON.parse(lastMessage.data);
            if (message.type === "tweetsResponse" && message.data !== null) setTweets(message.data.reverse());
            if (message.type === "deleteTweetResponse" && message.data === "error") NotificationManager.error("Error al borrar la publicación.", "Error");
            if (message.type === "createTweetResponse" && message.data === "error") NotificationManager.error("Error al crear la publicación.", "Error");
        }
    }, [lastMessage, setMessageHistory]);


    const deleteTweet = (id) => {
        sendMessage(JSON.stringify(new DeleteTweetComposer(id)))
        NotificationManager.success("Publicación eliminada con éxito.", "OK");
    }

    const createTweet = () => {
        if (postContent.length > 250) {
            NotificationManager.error("La publicación debe tener menos de 250 carácteres.", "Error")
            return;
        }

        if (postContent === "") {
            NotificationManager.error("No puedes publicar una publicación vacia.", "Error");
            return;
        }

        sendMessage(JSON.stringify(new CreateTweetComposer(postContent)))
        setPostContent("");

        NotificationManager.success("Publicación creada con éxito.", "OK");
    }

    return (
        <>
            {loading ? <LoadingPageScreenView /> : (
                <div className='container animate__animated animate__fadeIn'>
                    <div className='row'>
                        <div className='col-md-8 mt-4'>
                            <div className='home-section-title mb-2'>¿Cómo te sientes hoy?</div>
                            <div className='card card-met mb-4'>
                                <div className='card-body'>
                                    <textarea value={postContent} onChange={(e) => setPostContent(e.target.value)} className="form-control"></textarea><br />
                                    <button onClick={createTweet} className="btn btn-met-dark w-100">Crear publicación</button>
                                </div>
                            </div>
                            <div className='home-section-title mb-2'>Feed de la comunidad</div>
                            <div className='card card-met'>
                                <div className='card-body' style={{height: "330px", overflowY: "scroll"}}>
                                    {tweets !== null && tweets.length > 0 && tweets.map((tweet, index) =>
                                        <div key={index} className='row gx-1 mb-4'>
                                            <div className='col-md-1'>
                                                <UserView username={tweet.user.username} figure={tweet.user.figure} />
                                            </div>
                                            <div className='col-md-11'>
                                                <div className='article-comment-box w-100'>
                                                    {tweet.tweet}
                                                </div>
                                                <div className="d-flex justify-content-between">
                                                    <div>
                                                        {tweet.user.id === props.account.id && <><span className="badge bg-dark me-pointer" onClick={() => deleteTweet(tweet.id)} style={{ cursor: "pointer" }}>Borrar</span>&nbsp;</>}
                                                    </div>
                                                    <div>
                                                        <span className="badge bg-dark">Escrito por {tweet.user.username}</span>&nbsp;
                                                        <span className="badge bg-dark">Hace {timeSince(tweet.date)}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                        <div className='col-md-4 mt-4'>
                            <div className='home-section-title mb-2'>Mis estadísticas</div>
                            <div className='dashboard-statistics-card mb-4'>
                                <div className='row'>
                                    <div className='col-md-4'>
                                        <img src={`https://imager.habboom.es/avatarimage/${props.account.figure}&direction=2&head_direction=2&size=l&action=wave`} />
                                    </div>
                                    <div className='col-md-8 dashboard-statistics-right'>
                                        <div className='dashboard-statistics-username'>
                                            <span className='badge bg-dark'>{props.account.username}</span>
                                        </div>
                                        <div className='dashboard-statistics-created-at'>
                                            En HabbiPlus desde hace {timeSince(props.account.registerDate)}
                                        </div>
                                        <div className='mt-4'>
                                            <div className='dashboard-statistics-coin'>
                                                <span className='badge bg-dark'>
                                                    <img src="https://swfs.habbe.es/images/wallet/-1.png" /> {props.account.credits} créditos
                                                </span>
                                            </div>
                                            <div className='dashboard-statistics-coin'>
                                                <span className='badge bg-dark'>
                                                    <img src="https://swfs.habbe.es/images/wallet/0.png" /> {props.account.diamonds} liras
                                                </span>
                                            </div>
                                            <div className='dashboard-statistics-coin'>
                                                <span className='badge bg-dark'>
                                                    <img src="https://swfs.habbe.es/images/wallet/5.png" /> {props.account.duckets} riales
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='home-section-title mb-2'>Miembros en Discord</div>
                            <a target="_blank" href={discordInfo.instant_invite} className="btn btn-met-dark w-100 mb-2">Unirse al servidor</a>
                            <div className='card card-met mb-4'>
                                <div className='card-body' style={{height: "330px", overflowY: "scroll"}}>
                                    {discordInfo.members.map((member, index) =>
                                        <div key={index} className="row mb-3">
                                            <div className='col-md-8'>
                                                <img style={{ borderRadius: "50%", height: "40px", display: "inline-block" }} src={member.avatar_url} />
                                                <div style={{ marginTop: "9px", marginLeft: "15px", display: "inline-block" }}>
                                                    <b>{member.username.length > 11 ? `${member.username.substring(0, 11)}...` : member.username}</b>
                                                </div>
                                            </div>
                                            <div className='col-md-4'>
                                                <div style={{ float: "right", fontSize: "20px", marginTop: "6px" }}>
                                                    {member.status === "idle" ? <i className="fad fa-circle text-warning"></i> : (
                                                        <>
                                                            {member.status === "dnd" ? <i className="fad fa-circle text-danger"></i> : (
                                                                <>
                                                                    {member.status === "online" ? <i className="fad fa-circle text-success"></i> : (
                                                                        <i className="fad fa-circle text-dark"></i>
                                                                    )}
                                                                </>
                                                            )}
                                                        </>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default DashboardView
