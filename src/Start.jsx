import stringedTimeDisplay2 from './Puzzle/stringedTimeDisplay2';
import React, { useState } from 'react';
import difficulty from './difficulty';
function Start(props) {
  const [message, setMessage] = useState('');
  let difficultyIndex = new Date(Date.now()).getDay();
  return (
    <div style={{textAlign: 'center', paddingTop: '150px'}}>
      <h2>Wheel #{props.thisPuzzleThemeWords.id}</h2>
      <h2>All words {props.thisPuzzleThemeWords.prefix?'start':'end'} with <i>"{props.thisPuzzleThemeWords.theme}"</i></h2>
      <h3>Difficulty: {difficulty(difficultyIndex)}
        <div className="tooltip">
          <img src='./info.png' height='25px'/>
          <span className="tooltiptext">Difficulty increases from Sunday to Saturday.</span>
        </div>
      </h3>
      <h3>{props.thisPuzzleThemeWords.date}</h3>
      <p>By Ben Linn</p>
      <div style={{display: 'flex', justifyContent: 'center', marginTop: '30px', marginBottom: '30px'}}>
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
      <button style={{width: '100px', fontSize: '20px'}} onClick={()=>{
        let dateNow = Date.now();
        props.setStartTime(dateNow);
        // to get revived from localstorage:
        let appLS = {
          id: props.thisPuzzleThemeWords.id,
          startTime: dateNow
        };
        localStorage.setItem('appLS', JSON.stringify(appLS));
      }}>Start</button>
    </div>
  );
}

export default Start;
