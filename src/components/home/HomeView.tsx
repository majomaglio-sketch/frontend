import React, { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { useWebSocket } from 'react-use-websocket/dist/lib/use-websocket';

import "./Home.scss";
import HomePhotosView from './HomePhotosView';
import NewUserView from './NewUserView';
import LoadingPageScreenView from '../loadingscreen/LoadingPageScreenView';
import HomeNewsView from './HomeNewsView'
import { WS_ENDPOINT } from '../../Globals';
import { GetLastRegistersComposer } from '../../packets/GetLastRegistersComposer';
import { GetArticlesComposer } from '../../packets/GetArticlesComposer';
import { GetPhotosComposer } from '../../packets/GetPhotosComposer';

interface HomeProps {
  account: any
}

const HomeView = (props: HomeProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [lastRegisters, setLastRegisters] = useState<any[]>([]);
  const [articles, setArticles] = useState<any[]>([]);
  const [photos, setPhotos] = useState<any[]>([]);

  const navigate = useNavigate();

  const [messageHistory, setMessageHistory] = useState([]);
  const [socketUrl, setSocketUrl] = useState(WS_ENDPOINT);
  const { sendMessage, lastMessage, readyState } = useWebSocket(socketUrl, { share: true });

  useEffect(() => {
    if (lastMessage !== null) {
      var message = JSON.parse(lastMessage.data);

      if (message.type === "articlesResponse" && message.data !== null) setArticles(message.data);
      if (message.type === "lastRegistersResponse" && message.data !== null) setLastRegisters(message.data);
      if (message.type === "photosResponse" && message.data !== null) setPhotos(message.data);
    }
  }, [lastMessage, setMessageHistory]);

  useEffect(() => {
    if (photos.length !== 0 && articles.length !== 0 && lastRegisters.length !== 0) setIsLoading(false);
  }, [photos, articles, lastRegisters])

  var isLoaded = false;
  useEffect(() => {
    if (isLoaded) return;
    isLoaded = true;

    if (props.account !== null) navigate("/dashboard", { replace: true });

    sendMessage(JSON.stringify(new GetLastRegistersComposer()))
    sendMessage(JSON.stringify(new GetArticlesComposer()))
    sendMessage(JSON.stringify(new GetPhotosComposer()))
  }, [])

  useEffect(() => {
    if (props.account !== null) navigate("/dashboard", { replace: true });
  }, [props.account])

  return (
    <>
      {isLoading ? <LoadingPageScreenView /> : (
        <div className='container animate__animated animate__fadeIn'>
          <div className='row'>
            <div className='col-md-9 mt-5'>
              <div className='row'>
                <div className='col-md-7'>
                  <HomeNewsView news={articles} />
                </div>
                <div className='col-md-4'>
                  <HomePhotosView photos={photos} />
                </div>
                <div className='col-md-1'>
                  <div className='home-new-users-separator'>
                    {lastRegisters.length !== 0 && lastRegisters.slice(0, 7).map((user, index) =>
                      <NewUserView key={index} username={user.username} registerDate={user.quantity} figure={user.figure}/>
                    )}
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

export default HomeView
