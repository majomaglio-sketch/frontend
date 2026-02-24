import React, { useEffect, useMemo, useState } from 'react'
import { useWebSocket } from 'react-use-websocket/dist/lib/use-websocket';
import { WS_ENDPOINT } from '../../Globals';
import { GetPhotosComposer } from '../../packets/GetPhotosComposer';
import { GetTopsComposer } from '../../packets/GetTopsComposer';
import { GetVipsComposer } from '../../packets/GetVipsComposer';
import LoadingPageScreenView from '../loadingscreen/LoadingPageScreenView';
import "./Community.scss";
import CommunityPhotosView from './CommunityPhotosView';
import CommunityRoomTopsView from './CommunityRoomTopsView';
import CommunityUserTopsView from './CommunityUserTopsView';

const CommunityView = () => {
  const [category, setCategory] = useState("usertops");
  const [messageHistory, setMessageHistory] = useState([]);
  const [socketUrl, setSocketUrl] = useState(WS_ENDPOINT);
  const { sendMessage, lastMessage, readyState } = useWebSocket(socketUrl, { share: true });

  const [loading, setLoading] = useState(true);
  const [tops, setTops] = useState<any>(null);
  const [vips, setVips] = useState<any>(null);
  const [photos, setPhotos] = useState<any[]>([]);

  var isLoaded = false;
  useEffect(() => {
    if (isLoaded) return;
    isLoaded = true;

    sendMessage(JSON.stringify(new GetTopsComposer()));
    sendMessage(JSON.stringify(new GetVipsComposer()));
    sendMessage(JSON.stringify(new GetPhotosComposer()));
  }, [])

  useEffect(() => {
    if (tops !== null && vips !== null && photos.length > 0) setLoading(false);
  }, [tops, vips, photos])

  useEffect(() => {
    if (lastMessage !== null) {
      var message = JSON.parse(lastMessage.data);
      if (message.type === "topsResponse" && message.data !== null) setTops(message.data);
      if (message.type === "vipsResponse" && message.data !== null) setVips(message.data);
      if (message.type === "photosResponse" && message.data !== null) setPhotos(message.data);
    }
  }, [lastMessage, setMessageHistory]);

  const ShowCategory = () => {
    switch (category) {
      case "usertops":
        return <CommunityUserTopsView vips={vips} tops={tops} />

      case "roomtops":
        return <CommunityRoomTopsView />

      case "photos":
        return <CommunityPhotosView photos={photos} />

      default:
        return <CommunityUserTopsView vips={vips} tops={tops} />
    }
  }

  const categoryCached = useMemo(() => <ShowCategory />, [category, tops, vips, photos]);

  return (
    <>
      {loading ? <LoadingPageScreenView /> : (
        <div className='container animate__animated animate__fadeIn'>
          <div className='row'>
            <div className='col-md-12 mt-4'>
              <div className='home-section-title mb-2'>Categorías</div>
            </div>
            <div className='row gx-1'>
              <div className='col-md-6 mb-2'>
                <button onClick={() => setCategory("usertops")} className='btn btn-met-dark w-100'>
                  Tops de usuarios
                </button>
              </div>
              <div className='col-md-6 mb-2'>
                <button onClick={() => setCategory("photos")} className='btn btn-met-dark w-100'>
                  Fotos de usuarios
                </button>
              </div>
            </div>
          </div>

          {categoryCached}
        </div>
      )}
    </>
  )
}

export default CommunityView
