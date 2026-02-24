import React, { useState, useEffect } from 'react'
import { useWebSocket } from 'react-use-websocket/dist/lib/use-websocket';
import { Link } from 'react-router-dom';
import "./Articles.scss";

import { GetArticlesComposer } from '../../packets/GetArticlesComposer';
import LoadingPageScreenView from '../loadingscreen/LoadingPageScreenView';
import { WS_ENDPOINT } from '../../Globals';

const ArticlesView = () => {
  const [loading, setLoading] = useState(true);
  const [messageHistory, setMessageHistory] = useState([]);
  const [socketUrl, setSocketUrl] = useState(WS_ENDPOINT);
  const { sendMessage, lastMessage, readyState } = useWebSocket(socketUrl, { share: true });
  const [news, setNews] = useState<any[]>([]);

  var isLoaded = false;
  useEffect(() => {
    if (isLoaded) return;
    isLoaded = true;

    sendMessage(JSON.stringify(new GetArticlesComposer()));
  }, [])

  useEffect(() => {
    if (lastMessage !== null) {
      var message = JSON.parse(lastMessage.data);
      if (message.type === "articlesResponse" && message.data !== null) {
        setNews(message.data);
        setLoading(false);
      }
    }
  }, [lastMessage, setMessageHistory]);

  return (
    <>
      {loading ? <LoadingPageScreenView /> : (

        <div className='container animate__animated animate__fadeIn'>
          <div className='row'>
            <div className='col-md-12 mt-4'>
              <div className='home-section-title mb-2'>Todas las noticias</div>
            </div>
            {news.map((article, index) =>
              <div key={index} className='col-md-6 mb-2'>
                <div className='articles-article-background w-100 mb-3' style={{ backgroundImage: `url(${article.image})` }}>
                  <div className='articles-article-title'>{article.title}</div>
                  <div className='articles-article-desc'>{article.description}</div>
                  <Link to={`/article/${article.id}/${article.title.replaceAll(" ", "-")}`}>
                    <button className='btn btn-met-dark mt-2'>Leer mas</button>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default ArticlesView
