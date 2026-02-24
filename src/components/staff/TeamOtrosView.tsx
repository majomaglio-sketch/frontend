import React from 'react'

interface TeamStaffProps {
    staffs: any[]
}

const TeamOtrosView = (props: TeamStaffProps) => {
    return (
        <div className='col-md-8 mt-4'>
            <div className='home-section-title mb-2'>COLABORADORES</div>
            <div className='row'>
                {props.staffs.filter(obj => obj.id === 14)[0].staffs !== null && props.staffs.filter(obj => obj.id === 14)[0].staffs.map((user, index) =>
                    <div className='col-md-6 mb-2' key={index}>
                        <div className='card card-met'>
                            <div className='card-body'>
                                <div className='row'>
                                    <div className='col-md-4'>
                                        <div className='articles-author-box'>
                                            <div className='articles-author-author' style={{ backgroundImage: `url(https://habbo-imaging.habbe.es/avatarimage/${user.figure}&direction=2&head_direction=2&headonly=1&size=l)` }} />
                                        </div>
                                    </div>
                                    <div className='col-md-8'>
                                        <div className='articles-author-info'>
                                            <div className='articles-author-name'>{user.username}</div>
                                            <div className='articles-author-desc'>Última conexión: hace {user.lastOnline}</div>
                                            <div className='articles-author-desc'>Tarea: {user.staffTask}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <div className='home-section-title mt-4 mb-2'>VISA</div>
            <div className='row'>
                {props.staffs.filter(obj => obj.id === 5)[0].staffs !== null && props.staffs.filter(obj => obj.id === 5)[0].staffs.map((user, index) =>
                    <div className='col-md-6 mb-2' key={index}>
                        <div className='card card-met'>
                            <div className='card-body'>
                                <div className='row'>
                                    <div className='col-md-4'>
                                        <div className='articles-author-box'>
                                            <div className='articles-author-author' style={{ backgroundImage: `url(https://habbo-imaging.habbe.es/avatarimage/${user.figure}&direction=2&head_direction=2&headonly=1&size=l)` }} />
                                        </div>
                                    </div>
                                    <div className='col-md-8'>
                                        <div className='articles-author-info'>
                                            <div className='articles-author-name'>{user.username}</div>
                                            <div className='articles-author-desc'>Última conexión: hace {user.lastOnline}</div>
                                            <div className='articles-author-desc'>Tarea: {user.staffTask}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <div className='home-section-title mt-4 mb-2'>RPG</div>
            <div className='row'>
                {props.staffs.filter(obj => obj.id === 4)[0].staffs !== null && props.staffs.filter(obj => obj.id === 4)[0].staffs.map((user, index) =>
                    <div className='col-md-6 mb-2' key={index}>
                        <div className='card card-met'>
                            <div className='card-body'>
                                <div className='row'>
                                    <div className='col-md-4'>
                                        <div className='articles-author-box'>
                                            <div className='articles-author-author' style={{ backgroundImage: `url(https://habbo-imaging.habbe.es/avatarimage/${user.figure}&direction=2&head_direction=2&headonly=1&size=l)` }} />
                                        </div>
                                    </div>
                                    <div className='col-md-8'>
                                        <div className='articles-author-info'>
                                            <div className='articles-author-name'>{user.username}</div>
                                            <div className='articles-author-desc'>Última conexión: hace {user.lastOnline}</div>
                                            <div className='articles-author-desc'>Tarea: {user.staffTask}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <div className='home-section-title mt-4 mb-2'>BAW</div>
            <div className='row'>
                {props.staffs.filter(obj => obj.id === 9)[0].staffs !== null && props.staffs.filter(obj => obj.id === 9)[0].staffs.map((user, index) =>
                    <div className='col-md-6 mb-2' key={index}>
                        <div className='card card-met'>
                            <div className='card-body'>
                                <div className='row'>
                                    <div className='col-md-4'>
                                        <div className='articles-author-box'>
                                            <div className='articles-author-author' style={{ backgroundImage: `url(https://habbo-imaging.habbe.es/avatarimage/${user.figure}&direction=2&head_direction=2&headonly=1&size=l)` }} />
                                        </div>
                                    </div>
                                    <div className='col-md-8'>
                                        <div className='articles-author-info'>
                                            <div className='articles-author-name'>{user.username}</div>
                                            <div className='articles-author-desc'>Última conexión: hace {user.lastOnline}</div>
                                            <div className='articles-author-desc'>Tarea: {user.staffTask}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
            <div className='home-section-title mt-4 mb-2'>DJ</div>
            <div className='row'>
                {props.staffs.filter(obj => obj.id === 3)[0].staffs !== null && props.staffs.filter(obj => obj.id === 3)[0].staffs.map((user, index) =>
                    <div className='col-md-6 mb-2' key={index}>
                        <div className='card card-met'>
                            <div className='card-body'>
                                <div className='row'>
                                    <div className='col-md-4'>
                                        <div className='articles-author-box'>
                                            <div className='articles-author-author' style={{ backgroundImage: `url(https://habbo-imaging.habbe.es/avatarimage/${user.figure}&direction=2&head_direction=2&headonly=1&size=l)` }} />
                                        </div>
                                    </div>
                                    <div className='col-md-8'>
                                        <div className='articles-author-info'>
                                            <div className='articles-author-name'>{user.username}</div>
                                            <div className='articles-author-desc'>Última conexión: hace {user.lastOnline}</div>
                                            <div className='articles-author-desc'>Tarea: {user.staffTask}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default TeamOtrosView
