import '../App.css';

function Target(props) {
  let wordsCompleted = props.completedWordList.map(x=>x.word.length);

  return (<div>
    <div className='target' style={{
      width: '50px',
      height: '50px',
      top: '150px',
      backgroundColor: wordsCompleted.indexOf(6) === -1 ? 'var(--gray-5)' : 'DarkSeaGreen',
      zIndex: '5'
    }}></div>
    <div className='target' style={{
      width: '110px',
      height: '110px',
      top: '120px',
      backgroundColor: wordsCompleted.indexOf(5) === -1 ? 'var(--gray-3)' : 'DarkGreen',
      zIndex: '4'
    }}></div>
    <div className='target' style={{
      width: '170px',
      height: '170px',
      top: '90px',
      backgroundColor: wordsCompleted.indexOf(4) === -1 ? 'var(--gray-5)' : 'DarkSeaGreen',
      zIndex: '3'
    }}></div>
    <div className='target' style={{
      width: '230px',
      height: '230px',
      top: '60px',
      backgroundColor: wordsCompleted.indexOf(3) === -1 ? 'var(--gray-3)' : 'DarkGreen',
      zIndex: '2'
    }}></div>
    <div className='target' style={{
      width: '290px',
      height: '290px',
      top: '30px',
      backgroundColor: wordsCompleted.indexOf(2) === -1 ? 'var(--gray-5)' : 'DarkSeaGreen',
      zIndex: '1'
    }}></div>
    <div className='target' style={{
      width: '350px',
      height: '350px',
      top: '0px',
      backgroundColor: wordsCompleted.indexOf(1) === -1 ? 'var(--gray-3)' : 'DarkGreen',
      zIndex: '0'
    }}></div>
  </div>);
}

export default Target;
