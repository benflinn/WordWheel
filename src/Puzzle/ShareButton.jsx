import ColoredCircle from './ColoredCircle';
import React, { useState } from 'react';
import difficulty from '../difficulty';

function ShareButton(props) {

  const [message, setMessage] = useState('');
  let day = new Date().getDay();

  return (
    <div>
      <p>{message}</p>
      <button className='mainButton' onClick={()=>{
        let emojis = props.completedWordList.map(x=>{
          let a = x.word.length;
          return a + ColoredCircle(x.attempts, props.showScore);
        });
        let timeStatement = props.showTimer ? ` in ${props.time}`:'';
        let outcome = `Wordwheel.io #${props.thisPuzzleThemeWords.id}\n"${props.thisPuzzleThemeWords.theme}"${difficulty(day)}\n${emojis.join('')}${timeStatement}`;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(outcome);
          setMessage('Copied to clipboard!');
        } else {
          setMessage('Clipboard not working.');
        }
      }}>Share</button>
    </div>
  )
}

export default ShareButton;
