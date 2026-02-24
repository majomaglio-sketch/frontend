import { url } from 'inspector';
import React from 'react'
import { Tooltip as ReactTooltip } from "react-tooltip";

interface NewUserProps{
    username: string;
    figure: string;
    registerDate: any;
}

const NewUserView = (props: NewUserProps) => {
  return (
    <>
      <div id={`new-user-${props.username}`} className='new-user-box w-100 mb-3'>
        <div className='new-user-user' style={{backgroundImage: `url(https://habbo-imaging.habbe.es/avatarimage/${props.figure}&direction=2&head_direction=2&headonly=1)` }} />
      </div>
      <ReactTooltip
        anchorId={`new-user-${props.username}`}
        place="top"
        html={`<center><b>${props.username}</b><br/>Hace ${props.registerDate}</center>`}
      />
    </>
  )
}

export default NewUserView
