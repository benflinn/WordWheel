import React, { useEffect } from 'react';
import './overpanel.css';
function FinalFeedback(props) {
  useEffect(()=>{
    if (props.text !== '') {
      setTimeout(()=>props.clear(), 10000);
    }
  })
  return (
    <div className='overpanel-container fixed-center fade-in-text2' style={{position: 'fixed', top: '500px', zIndex: '30000', textAlign: 'center'}}>
      <h3>{props.text}</h3>
    </div>
  );
}

export default FinalFeedback;
