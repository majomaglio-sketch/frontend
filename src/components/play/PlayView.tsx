import React, {useEffect, useState} from 'react'
import { useNavigate } from 'react-router-dom';

interface PlayProps{
    account: any;
}

const PlayView = (props: PlayProps) => {
    const navigate = useNavigate();

  return (
    <>
      <iframe title="Nitro" allow="accelerometer *; ambient-light-sensor *; autoplay 
    *; camera *; clipboard-read *; clipboard-write *; encrypted-media *; fullscreen *; 
    geolocation *; gyroscope *; magnetometer *; microphone *; midi *; payment *; picture- 
    in-picture *; screen-wake-lock *; speaker *; sync-xhr *; usb *; web-share *; vibrate 
    *; vr *" className='animate__animated animate__fadeIn animate__slower' src={`https://nitro.habbe.es/index.html?sso=${props.account.sso_nitro}`} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, width: "100%", height: "100%", border: "none", margin: 0, padding: 0, overflow: "hidden", zIndex: 999999 }}></iframe>
    </>
  )
}

export default PlayView