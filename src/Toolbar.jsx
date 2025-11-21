import React, { useState } from 'react';
function Start(props) {
  const clickButton = (i)=>{
    if (props.overPanel !== i) {
      props.setOverPanel(i);
    } else {
      props.setOverPanel(0);
    }
  }
  return (
    <div style={{borderBottom: '1px solid var(--gray-5)', display: 'flex', alignItems: 'center', justifyContent: 'space-evenly'}}>
      <img onClick={()=>clickButton(1)} src='./question.png' style={{height: '50px', padding: '3px 3px 3px 3px'}}/>
      <img onClick={()=>clickButton(4)} src='./metrics.png' style={{height: '50px', padding: '3px 3px 3px 3px'}}/>
      <span style={{fontSize: '30px', height: '50px'}}>WordWheel</span>
      <img onClick={()=>clickButton(2)} src='./settings.png' style={{height: '50px', padding: '3px 3px 3px 3px'}}/>
      <img onClick={()=>clickButton(3)} src='./feedback.png' style={{height: '50px', padding: '3px 3px 3px 3px'}}/>
    </div>
  );
}

export default Start;