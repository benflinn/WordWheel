import React, { useState } from 'react';
import './overpanel.css';
function Settings(props) {
  return (
    <div className='overpanel-container'>
      <h3 style={{borderBottom: '1px solid var(--gray-3)', padding: '0px 0px 10px'}}>Settings</h3>
      <div style={{display: 'flex', justifyContent: 'center', marginBottom: '30px'}}>
        <div style={{padding: '15px 15px 15px 15px'}}>Enable sound</div>
        <label className="switch">
          <input type="checkbox" checked={props.sound} onChange={()=>{
            let newSound = !props.sound;
            props.setSound(newSound);
            localStorage.setItem("sound", newSound);
          }}/>
          <span className="slider round"></span>
        </label>
      </div>
      <div style={{display: 'flex', justifyContent: 'center'}}>
        <div className="tooltip">
          <img src='./info.png' height='50px'/>
          <span className="tooltiptext">Each use of reset button lowers score: 🟢🟡🟠🔴. Shows score during play and in share text.</span>
        </div>
        <div style={{padding: '15px 15px 15px 15px'}}>Enable score</div>
        <label className="switch">
          <input type="checkbox" disabled={props.recordsLength < 5} checked={props.showScore} onChange={()=>{
            let newShowScore = !props.showScore;
            props.setShowScore(newShowScore);
            localStorage.setItem("showScoreLS", newShowScore);
          }}/>
          <span className="slider round"></span>
        </label>
      </div>
      {props.recordsLength < 5 && <div style={{color: 'red', marginBottom: '40px'}}>Complete {5 - props.recordsLength} more wheels to unlock!</div>}
      <div style={{display: 'flex', justifyContent: 'center'}}>
        <div className="tooltip">
          <img src='./info.png' height='50px'/>
          <span className="tooltiptext">Shows game time during play, and includes game time in share text.</span>
        </div>
        <div style={{padding: '15px 15px 15px 15px'}}>Enable timer</div>
        <label className="switch">
        <input type="checkbox" disabled={props.recordsLength < 10} checked={props.showTimer} onChange={()=>{
          let newShowTimer = !props.showTimer;
          props.setShowTimer(newShowTimer);
          localStorage.setItem("showTimerLS", newShowTimer);
        }}/>
          <span className="slider round"></span>
        </label>
      </div>
      {props.recordsLength < 10 && <div style={{color: 'red', marginBottom: '40px'}}>Complete {10 - props.recordsLength} more wheels to unlock!</div>}
      <p><button onClick={()=>props.setOverPanel(0)}>Close</button></p>
    </div>
  );
}

export default Settings;
