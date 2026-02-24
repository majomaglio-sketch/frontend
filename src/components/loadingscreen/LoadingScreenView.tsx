import React from 'react'
import "./LoadingScreen.scss";

const LoadingScreenView = () => {
  return (
    <div className="loader" id="loadingScreen">
        <div className="spin">
            <div className="spinner"></div>
            <img src="https://files.habboemotion.com/resources/images/homestickers/val_sticker_skull360.gif" alt="sticker_catinabox" />
        </div>
    </div>
  )
}


export default LoadingScreenView
