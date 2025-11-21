import React, { useEffect } from 'react';
import './overpanel.css';
function TextFeedback(props) {
  useEffect(()=>{
    if (props.text !== '') {
      setTimeout(()=>props.clear(), 1000);
    }
  })
  return (
    <div className='overpanel-container fixed-center fade-in-text' style={{position: 'fixed', top: '500px', zIndex: '20000', textAlign: 'center'}}>
      <h3>{props.text}</h3>
    </div>
  );
}

export default TextFeedback;
