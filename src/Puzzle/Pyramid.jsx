import ColoredCircle from './ColoredCircle';
function Pyramid(props) {
  return (
    <div>
      {[1,2,3,4,5,6].map((x,i)=>{
        if (props.side === 'left' && x > 3 || props.side === 'right' && x < 4) {
          return '';
        }
        let match = props.completedWordList.find(y=>{
          return y.word.length === x;
        });
        let borderCSS = {};
        /*
        if (props.completedWordList.length === 6 && props.wordToDefine === x-1) {
          borderCSS = {border: '3px solid white', borderRadius: '5px', padding: '2px 2px 2px 2px'};
        } else if (props.thisPuzzleThemeWords.border.indexOf(x) !== -1) {
          borderCSS = {border: '1px solid black', borderRadius: '5px', padding: '2px 2px 2px 2px'};
        }
        */

        if (match) {
          return (<p key={i} style={borderCSS} onClick={()=>props.setWordToDefine(x-1)}>
            {ColoredCircle(match.attempts, props.showScore)}
            {props.thisPuzzleThemeWords.prefix ? props.thisPuzzleThemeWords.firstLetters + match.word : match.word + props.thisPuzzleThemeWords.firstLetters}
          </p>)
        } else {
          return (<p key={i} style={borderCSS}>
              {props.thisPuzzleThemeWords.prefix ? props.thisPuzzleThemeWords.firstLetters + Array(x).fill('_ ').join('') :
              Array(x).fill('_ ').join('') + props.thisPuzzleThemeWords.firstLetters }
            </p>);
        }
      })}
    </div>
  )
}

export default Pyramid;
