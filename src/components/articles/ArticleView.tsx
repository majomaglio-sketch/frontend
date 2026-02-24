import React, { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useWebSocket } from 'react-use-websocket/dist/lib/use-websocket';
import { timeSince, WS_ENDPOINT } from '../../Globals';
import { GetArticleComposer } from '../../packets/GetArticleComposer';
import { GetArticlesComposer } from '../../packets/GetArticlesComposer';
import LoadingPageScreenView from '../loadingscreen/LoadingPageScreenView';

import UserView from '../misc/UserView';
import ArticleCommentModalView from './ArticleCommentModalView';
import "./Articles.scss";

interface ArticleProps{
    account: any;
}

const ArticleView = (props: ArticleProps) => {
    const [loading, setLoading] = useState(true);
    const [messageHistory, setMessageHistory] = useState([]);
    const [socketUrl, setSocketUrl] = useState(WS_ENDPOINT);
    const { sendMessage, lastMessage, readyState } = useWebSocket(socketUrl, { share: true });
    const [article, setArticle] = useState<any>(null);
    const [lastNews, setLastNews] = useState<any[]>([]);
    const navigate = useNavigate();
    const params = useParams();

    const getArticleIdByParam = (param) => {
        if (param === null) return 0;
        else return param;
    }

    var isLoaded = false;
    useEffect(() => {
        if (isLoaded) return;
        isLoaded = true;

        if (params === null || params.id === null) navigate("/articles", { replace: true });
        document.title = params.name?.replace("-", " ") + " | " + "HabbiPlus"

        sendMessage(JSON.stringify(new GetArticleComposer(getArticleIdByParam(params.id))))
        sendMessage(JSON.stringify(new GetArticlesComposer()))
    }, []);

    useEffect(() => {
        if (lastMessage !== null) {
            var message = JSON.parse(lastMessage.data);
            if (message.type === "articlesResponse" && message.data !== null) setLastNews(message.data)
            if (message.type === "articleResponse" && message.data !== null) setArticle(message.data)
        }
    }, [lastMessage, setMessageHistory]);

    useEffect(() => {
        if (article !== null && lastNews.length !== 0) setLoading(false);
    }, [article, lastNews])

    const changeNotice = (id) => {
        setArticle(null);
        setLoading(true);
        sendMessage(JSON.stringify(new GetArticleComposer(id)))
    }

    return (
        <>
            {loading ? <LoadingPageScreenView /> : (
                <div className='container animate__animated animate__fadeIn'>
                    <div className='row'>
                        <div className='col-md-8 mt-4'>
                            <div className='home-section-title mb-2'>{article.title}</div>
                            <div className='card card-met'>
                                <img src={article.image} className="card-img-top" alt="..." />
                                <div className='card-body'>
                                    <p dangerouslySetInnerHTML={{ __html: article.notice }} />
                                </div>
                            </div>
                        </div>
                        <div className='col-md-4 mt-4'>
                            <div className='home-section-title mb-2'>Autor de la noticia</div>
                            <div className='card card-met'>
                                <div className='card-body'>
                                    <div className='row'>
                                        <div className='col-md-4'>
                                            <div className='articles-author-box'>
                                                <div className='articles-author-author' style={{ backgroundImage: `url(https://habbo-imaging.habbe.es/avatarimage/${article.postedBy.figure}&direction=2&head_direction=2&headonly=1&size=l)` }} />
                                            </div>
                                        </div>
                                        <div className='col-md-8'>
                                            <div className='articles-author-info'>
                                                <div className='articles-author-name'>{article.postedBy.username}</div>
                                                <div className='articles-author-desc'><b>Misión:</b> {article.postedBy.motto}</div>
                                                <div className='articles-author-desc'>Noticia publicada hace {timeSince(article.date)}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='home-section-title mt-4 mb-2'>Comentarios de esta noticia</div>
                            <div className='card card-met'>
                                <div className='card-body articles-card-comments'>
                                    {article.comments != null && article.comments.length > 0 && article.comments.map((comment, index) =>
                                        <div className='row gx-3 mt-3'>
                                            <div className='col-md-9'>
                                                <div className='article-comment-box w-100'>
                                                    {comment.comment}
                                                </div>
                                            </div>
                                            <div className='col-md-3'>
                                                <UserView username={comment.user.username} figure={comment.user.figure} />
                                            </div>
                                        </div>
                                    )}
                                </div>
                                {props.account !== null &&
                                    <div className='card-body'>
                                        <button data-bs-toggle="modal" data-bs-target="#articleCommentModal" className='btn btn-met-dark w-100'><b>Publicar comentario</b></button>
                                    </div>
                                }
                            </div>
                            <div className='home-section-title mt-4 mb-2'>Otras noticias</div>
                            {lastNews.length > 0 && lastNews.map((article, index) =>
                                <div key={index} className='articles-article-background-sm w-100 mb-2' style={{ backgroundImage: `url(${article.image})` }}>
                                    <div className='articles-article-title'>{article.title}</div>
                                    <div className='articles-article-desc'>{article.description}</div>
                                    <Link onClick={() => changeNotice(article.id)} to={`/article/${article.id}/${article.title.replaceAll(" ", "-")}`}>
                                        <button className='btn btn-met-dark mt-2'>Leer mas</button>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                    <ArticleCommentModalView id={0} />
                </div>
            )}
        </>
    )
}

export default ArticleView
