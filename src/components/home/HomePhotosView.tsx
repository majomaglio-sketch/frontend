import React from 'react'

interface HomePhotosProps{
  photos: any[]
}

const HomePhotosView = (props: HomePhotosProps) => {
  return (
    <div>
      <div className='home-section-title mb-2'>Comunidad</div>
      {props.photos.slice(0,2).map((photo, index) => 
        <div key={index} className='home-photo-background w-100 mb-3' style={{backgroundImage: `url(${photo.photo})`}}>
          <div className='home-photo-background-overlay w-100'>
              <div className='home-photo-title'>Foto sacada por {photo.user.username}</div>
          </div>
        </div>
      )}
    </div>
  )
}

export default HomePhotosView
