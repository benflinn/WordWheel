import React, { useState } from 'react';
import './overpanel.css';
function Tutorial(props) {
  return (
    <div className='overpanel-container'>
      <h3 style={{borderBottom: '1px solid var(--gray-3)', padding: '0px 0px 10px'}}>How to play</h3>
      <p>Six words are scrambled in each Wheel, spelled from the outside in.</p>
      <p>Rotate through the <span style={{backgroundColor: 'var(--neutral-2)',
        color: 'var(--bad-3)',
        border: '1px solid var(--neutral-3)',
        margin: '3px 3px 3px 3px',
        lineHeight: '30px',
        borderRadius: '5px'}}>active layer</span> to Select the <span style={{
            backgroundColor: 'var(--neutral-2)',
            color: 'var(--bad-3)',
            border: '3px solid var(--bad-1)',
            margin: '3px 3px 3px 3px',
            borderRadius: '5px'}}>next letter</span>.
      </p>
      <p>Look at <span style={{
        backgroundColor: 'var(--neutral-1)',
        color: 'var(--neutral-2)',
        border: '1px solid var(--neutral-2)',
        margin: '3px 3px 3px 3px',
        lineHeight: '25px',
        borderRadius: '5px', padding: '2px 2px 2px 2px'}}>inactive layers</span> to plan which words may be viable.</p>
      <p>When finished, all letters will be <span style={{
        backgroundColor: 'var(--gray-1)',
        color: 'var(--gray-2)',
        border: '1px solid var(--gray-2)',
        margin: '3px 3px 3px 3px',
        borderRadius: '5px'}}>used</span>.
      </p>
      <p>Remaining words are visualized with the spaces below, hangman-style.</p>
      <p>Mess up a word? {props.recordsLength < 5 ? <span>Just hit Reset - you haven't enabled Score mode! ✔️</span>:<span>Resetting your word will reduce your score: 🟢🟡🟠🔴</span>}</p>
      <div style={{borderBottom: '1px solid var(--gray-3)'}}/>
      <p>Come back each day for a new Wheel!</p>
      <p><button onClick={()=>props.setOverPanel(0)}>Close</button></p>
    </div>
  );
}

export default Tutorial;
