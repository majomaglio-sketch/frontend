import React from 'react'

interface CommunityPhotosProps {
  photos: any[];
}

const CommunityPhotosView = (props: CommunityPhotosProps) => {
  return (
    <div className='row animate__animated animate__fadeIn'>
      <div className='home-section-title mt-4 mb-2'>Fotos de la comunidad</div>
      {props.photos.map((photo, index) =>
        <div key={index} className='col-md-3'>
          <div className='home-photo-background w-100 mb-3' style={{ backgroundImage: `url(${photo.photo})` }}>
            <div className='home-photo-background-overlay w-100'>
              <div className='home-photo-title'>Foto sacada por {photo.user.username}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CommunityPhotosView
