import React from 'react'
import NewUserView from '../home/NewUserView'
import UserView from '../misc/UserView';

interface CommunityUserTopsProps {
    tops: any;
    vips: any;
}

const CommunityUserTopsView = (props: CommunityUserTopsProps) => {
    return (
        <div className='row animate__animated animate__fadeIn'>
            {props.tops !== null &&
                <div className='col-md-3'>
                    <div className='home-section-title mt-4 mb-2'>Usuarios con mas liras</div>
                    <div className='top-three-card text-center mb-4'>
                        <img src={require("../../assets/images/topstand.png")} />
                        <img className='top-keko-one' src={`https://imager.habboom.es/avatarimage/${props.tops.diamonds[0].figure}&direction=3&head_direction=3&img_format=gif`} />
                        <img className='top-keko-two' src={`https://imager.habboom.es/avatarimage/${props.tops.diamonds[1].figure}&direction=2&head_direction=2&img_format=gif`} />
                        <img className='top-keko-three' src={`https://imager.habboom.es/avatarimage/${props.tops.diamonds[2].figure}&direction=4&head_direction=4&img_format=gif`} />
                    </div>
                    <div className='card card-met mb-2'>
                        <div className='card-body'>
                            {props.tops.diamonds.map((user, index) =>
                                <div key={index} className='row mt-2'>
                                    <div className='col-md-3'>
                                        <UserView username={user.username} figure={user.figure} />
                                    </div>
                                    <div className='col-md-9'>
                                        <div className='top-keko-info w-100'>
                                            <div className='text-bold'>
                                                {user.username}
                                            </div>
                                            <div className='top-keko-quantity'>
                                                {user.quantity} liras <img src="https://swfs.habbe.es/images/wallet/0.png" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            }
            {props.tops !== null &&
                <div className='col-md-3'>
                    <div className='home-section-title mt-4 mb-2'>Usuarios con mas riales</div>
                    <div className='top-three-card text-center mb-4'>
                        <img src={require("../../assets/images/topstand.png")} />
                        <img className='top-keko-one' src={`https://imager.habboom.es/avatarimage/${props.tops.duckets[0].figure}&direction=3&head_direction=3&img_format=gif`} />
                        <img className='top-keko-two' src={`https://imager.habboom.es/avatarimage/${props.tops.duckets[1].figure}&direction=2&head_direction=2&img_format=gif`} />
                        <img className='top-keko-three' src={`https://imager.habboom.es/avatarimage/${props.tops.duckets[2].figure}&direction=4&head_direction=4&img_format=gif`} />
                    </div>
                    <div className='card card-met mb-2'>
                        <div className='card-body'>
                            {props.tops.duckets.map((user, index) =>
                                <div key={index} className='row mt-2'>
                                    <div className='col-md-3'>
                                        <UserView username={user.username} figure={user.figure} />
                                    </div>
                                    <div className='col-md-9'>
                                        <div className='top-keko-info w-100'>
                                            <div className='text-bold'>
                                                {user.username}
                                            </div>
                                            <div className='top-keko-quantity'>
                                                {user.quantity} riales <img src="https://swfs.habbe.es/images/wallet/5.png" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            }
            {props.tops !== null &&
                <div className='col-md-3'>
                    <div className='home-section-title mt-4 mb-2'>Usuarios con mas créditos</div>
                    <div className='top-three-card text-center mb-4'>
                        <img src={require("../../assets/images/topstand.png")} />
                        <img className='top-keko-one' src={`https://imager.habboom.es/avatarimage/${props.tops.credits[0].figure}&direction=3&head_direction=3&img_format=gif`} />
                        <img className='top-keko-two' src={`https://imager.habboom.es/avatarimage/${props.tops.credits[1].figure}&direction=2&head_direction=2&img_format=gif`} />
                        <img className='top-keko-three' src={`https://imager.habboom.es/avatarimage/${props.tops.credits[2].figure}&direction=4&head_direction=4&img_format=gif`} />
                    </div>
                    <div className='card card-met mb-2'>
                        <div className='card-body'>
                            {props.tops.credits.map((user, index) =>
                                <div key={index} className='row mt-2'>
                                    <div className='col-md-3'>
                                        <UserView username={user.username} figure={user.figure} />
                                    </div>
                                    <div className='col-md-9'>
                                        <div className='top-keko-info w-100'>
                                            <div className='text-bold'>
                                                {user.username}
                                            </div>
                                            <div className='top-keko-quantity'>
                                                {user.quantity} créditos <img src="https://swfs.habbe.es/images/wallet/-1.png" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            }
            {props.vips[0].staffs.length > 0 &&
                <div className='col-md-3'>
                    <div className='home-section-title mt-4 mb-2'>Miembros MC mas longevos</div>
                    <div className='top-three-card text-center mb-4'>
                        <img src={require("../../assets/images/topstand.png")} />
                        {typeof props.vips[0].staffs[0] !== 'undefined' && <img className='top-keko-one' src={`https://imager.habboom.es//avatarimage/${props.vips[0].staffs[0].figure}&direction=3&head_direction=3&img_format=gif`} /> }
                        {typeof props.vips[0].staffs[1] !== 'undefined' && <img className='top-keko-two' src={`https://imager.habboom.es/avatarimage/${props.vips[0].staffs[1].figure}&direction=3&head_direction=3&img_format=gif`} /> }
                        {typeof props.vips[0].staffs[2] !== 'undefined' && <img className='top-keko-three' src={`https://imager.habboom.es/avatarimage/${props.vips[0].staffs[2].figure}&direction=3&head_direction=3&img_format=gif`} /> }
                    </div>
                    <div className='card card-met mb-2'>
                        <div className='card-body'>
                            {props.vips[0].staffs.map((user, index) => 
                                <div key={index} className='row mt-2'>
                                    <div className='col-md-3'>
                                        <UserView username={user.username} figure={user.figure} />
                                    </div>
                                    <div className='col-md-9'>
                                        <div className='top-keko-info w-100'>
                                            <div className='text-bold'>
                                                {user.username}
                                            </div>
                                            <div className='top-keko-quantity'>
                                                Miembro MC <img src="https://swfs.habbe.es/images/wallet/hc.png" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            }
        </div>
    )
}

export default CommunityUserTopsView
