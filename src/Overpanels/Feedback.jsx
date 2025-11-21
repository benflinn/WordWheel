import React, { useState } from 'react';
import './overpanel.css';
function Feedback(props) {
  const [message, setMessage] = useState('');
  const copyEmail = ()=>{
    if (navigator.clipboard) {
      navigator.clipboard.writeText('wordwheel.io@gmail.com');
      setMessage('Copied to clipboard!');
    } else {
      setMessage('Clipboard not working.');
    }
  }
  return (
    <div className='overpanel-container'>
      <h3 style={{borderBottom: '1px solid var(--gray-3)', padding: '0px 0px 10px'}}>Feedback</h3>
      <p>Notice a bug?</p>
      <p>Have an idea?</p>
      <p>Email me!</p>
      <p>ben.f.linn@gmail.com <button onClick={()=>copyEmail()}>copy</button></p>
      <p>{message}</p>
      <p><button onClick={()=>props.setOverPanel(0)}>Close</button></p>
    </div>
  );
}

export default Feedback;
