import React from 'react'
import "./Footer.scss";

const FooterView = () => {
  return (
    <div>
        <div className='separation-footer'>&nbsp;</div>
        <div className='footer animate__animated animate__fadeInUp'>
            <div className='container'>
                <div className="d-flex justify-content-between">
                    <div>
                        <img src="https://2.bp.blogspot.com/-q3PhHdQK5vc/XK0oYm-KduI/AAAAAAABOsg/rZ7i3nJhfPQluZ-5MuiTRopnAX0kWl_swCKgBGAs/s1600/cog.gif" />
                        <div className='footer-left-side'>
                            <b>HabbiPlus</b> © 2023 - 2024
                        </div>
                    </div>
                    <div>
                        <div className='footer-left-side'>
                            Developed by <b>RetrosDev</b>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default FooterView
