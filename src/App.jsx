import './App.css';
import React, { useState } from 'react';
import puzzleThemeWords from './puzzleThemeWords';
import Start from './Start';
import Puzzle from './Puzzle/Puzzle';
import Toolbar from './Toolbar';
import Tutorial from './Overpanels/Tutorial';
import Settings from './Overpanels/Settings';
import Feedback from './Overpanels/Feedback';
import Metrics from './Overpanels/Metrics';
import TextFeedback from './Overpanels/TextFeedback';
import FinalFeedback from './Overpanels/FinalFeedback';

// app manages the puzzle theme, words, and date
const dateNow = new Date();
let may4 = new Date('10/4/2025').getTime();
let daysSinceMay4 = Math.ceil((dateNow - may4) / 86400000);
console.log(daysSinceMay4);
let thisPuzzleThemeWords = puzzleThemeWords.find(x=>{
  return x.id === daysSinceMay4;
});

// now we build today's theme word data:
let themeArray = thisPuzzleThemeWords.firstLetters.toLowerCase().split('');
if (thisPuzzleThemeWords.prefix) {
  themeArray[0] = themeArray[0].toUpperCase();
  themeArray.push('-');
} else {
  themeArray = ['-'].concat(themeArray);
}
thisPuzzleThemeWords.theme = themeArray.join('');

// and the date:
var month= ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
thisPuzzleThemeWords.date = (month[dateNow.getMonth()]) + ' ' + dateNow.getDate() + ', ' + dateNow.getFullYear();

const stringedRecords = localStorage.getItem('records');
let findRecord = false;
let records = [];
if (stringedRecords !== null) {
  records = JSON.parse(stringedRecords);
  findRecord = records.find(x=>x.id === thisPuzzleThemeWords.id);
}

let stringedShowScoreLS = localStorage.getItem("showScoreLS");
let initialShowScore;
if (stringedShowScoreLS === null) { // if show score has never been stored
  initialShowScore = records.length > 4; // auto turn on timer when they reach 10
} else {
  initialShowScore = JSON.parse(stringedShowScoreLS);
}

let stringedShowTimerLS = localStorage.getItem("showTimerLS");
let initialShowTimer;
if (stringedShowTimerLS === null) { // if show timer has never been stored
  initialShowTimer = records.length > 9; // auto turn on timer when they reach 10
} else {
  initialShowTimer = JSON.parse(stringedShowTimerLS);
}

let stringedAppLS = localStorage.getItem("appLS");
let initialStartTime = false;
if (stringedAppLS !== null) { // if show timer has never been stored
  let appLS = JSON.parse(stringedAppLS);
  if (appLS.id === thisPuzzleThemeWords.id) {
    initialStartTime = appLS.startTime;
  }
}

let stringedSoundLS = localStorage.getItem("sound");
let initialSound;
if (stringedSoundLS === null) { // if sound has never been set
  initialSound = true; // sound is automatically on by default
} else {
  initialSound = JSON.parse(stringedSoundLS);
}

function App() {

  const [startTime, setStartTime] = useState(initialStartTime);
  const [overPanel, setOverPanel] = useState(records && records.length > 0 ? 0 : 1);
  const [showScore, setShowScore] = useState(initialShowScore);
  const [showTimer, setShowTimer] = useState(initialShowTimer);
  const [sound, setSound] = useState(initialSound);

  const [textFeedback, setTextFeedback] = useState('');
  const [finalFeedback, setFinalFeedback] = useState('');

  return (
    <div style={{border: 'solid 1px var(--gray-5)', borderRadius: '15px', position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: 10}}>
      <Toolbar overPanel={overPanel} setOverPanel={(i)=>setOverPanel(i)} />
      {textFeedback && <TextFeedback text={textFeedback} clear={()=>setTextFeedback('')}/>}
      {finalFeedback && <FinalFeedback text={finalFeedback} clear={()=>setFinalFeedback('')}/>}
      <div className='app'>
        <div style={{position: 'fixed', width: '360px',top: '50%',transform: 'translateY(-50%)', zIndex: 10000}}>
          {overPanel === 1 && <Tutorial recordsLength={records.length} overPanel={overPanel} setOverPanel={(i)=>setOverPanel(i)} />}
          {overPanel === 2 && <Settings
            recordsLength={records.length}
            showTimer={showTimer}
            setShowTimer={(i)=>setShowTimer(i)}
            showScore={showScore}
            setShowScore={(i)=>setShowScore(i)}
            overPanel={overPanel}
            setOverPanel={(i)=>setOverPanel(i)}
            sound={sound}
            setSound={(i)=>setSound(i)} />}
          {overPanel === 3 && <Feedback overPanel={overPanel} setOverPanel={(i)=>setOverPanel(i)} />}
          {overPanel === 4 && <Metrics dateNow={dateNow} todaysId={thisPuzzleThemeWords.id} overPanel={overPanel} setOverPanel={(i)=>setOverPanel(i)} />}
        </div>
        {!startTime ? <div>
          <Start
            setStartTime={(d)=>setStartTime(d)}
            thisPuzzleThemeWords={thisPuzzleThemeWords}
            findRecord={findRecord}
            sound={sound}
            setSound={(i)=>setSound(i)}
          />
          </div>:<div>
          <Puzzle
            showScore={showScore}
            startTime={startTime}
            thisPuzzleThemeWords={thisPuzzleThemeWords}
            records={records}
            showTimer={showTimer}
            setTextFeedback={setTextFeedback}
            setFinalFeedback={setFinalFeedback}
            sound={sound}
          />
          </div>}
      </div>
    </div>
  );
}

export default App;
