import React, { useState, useEffect } from 'react';
import coordinates from './coordinates';
import '../App.css';
import generatePuzzleData from './generatePuzzleData';
import stringedTimeDisplay from './stringedTimeDisplay';
import Pyramid from './Pyramid';
import Target from './Target';
import ColoredCircle from './ColoredCircle';
import ShareButton from './ShareButton';
import clickingWheel from './clickingWheel.mp3';
import resetSound from './reset.mp3';
import latch1 from './latch1.mp3';
import latch2 from './latch2.mp3';
import chord1 from './chord1.mp3';
import chord2 from './chord2.mp3';
import chord3 from './chord3.mp3';
import chord4 from './chord4.mp3';
import chord5 from './chord5.mp3';
import chord6 from './chord6.mp3';

const clickingWheelAudio = new Audio(clickingWheel);
const resetAudio = new Audio(resetSound);
const latch1Audio = new Audio(latch1);
const latch2Audio = new Audio(latch2);
const chord1Audio = new Audio(chord1);
const chord2Audio = new Audio(chord2);
const chord3Audio = new Audio(chord3);
const chord4Audio = new Audio(chord4);
const chord5Audio = new Audio(chord5);
const chord6Audio = new Audio(chord6);

function stopAllChords() {
  chord1Audio.pause();
  chord2Audio.pause();
  chord3Audio.pause();
  chord4Audio.pause();
  chord5Audio.pause();
  chord6Audio.pause();
}

function Puzzle(props) {

  let stringedPuzzleLS = localStorage.getItem("puzzleLS");
  let initialPuzzleData = {
    activeLayer: 0,
    rotation: 0,
    word: '',
    completedWordList: [],
    attempts: 1,
    message: props.thisPuzzleThemeWords.prefix ? props.thisPuzzleThemeWords.firstLetters + '_' : '_' + props.thisPuzzleThemeWords.firstLetters,
    puzzleData: ()=>generatePuzzleData(props.thisPuzzleThemeWords.words),
    time: '0:00'
  };
  if (stringedPuzzleLS !== null) { // if puzzleLS has been stored
    let puzzleLS = JSON.parse(stringedPuzzleLS);
    if (puzzleLS.id === props.thisPuzzleThemeWords.id) {
      // to get revived from localstorage:
      initialPuzzleData = {
        activeLayer: puzzleLS.activeLayer,
        rotation: puzzleLS.rotation,
        word: puzzleLS.word,
        completedWordList: puzzleLS.completedWordList,
        attempts: puzzleLS.attempts,
        message: puzzleLS.message,
        puzzleData: puzzleLS.puzzleData,
        time: puzzleLS.time
      };
    }
  }

  const [time, setTime] = useState(initialPuzzleData.time);
  const [activeLayer, setActiveLayer] = useState(initialPuzzleData.activeLayer);
  const [rotation, setRotation] = useState(initialPuzzleData.rotation);
  const [word, setWord] = useState(initialPuzzleData.word);
  const [message, setMessage] = useState(initialPuzzleData.message);
  const [completedWordList, setCompletedWordList] = useState(initialPuzzleData.completedWordList);
  const [attempts, setAttempts] = useState(initialPuzzleData.attempts);
  const [puzzleData, setPuzzleData] = useState(initialPuzzleData.puzzleData);
  const [wordToDefine, setWordToDefine] = useState('');

  const checkForCompletedWord = ()=>{
    if (props.thisPuzzleThemeWords.words.indexOf(word) !== -1 && completedWordList.findIndex(x=>x.word === word) === -1) {
      setAttempts(1);
      puzzleData.map(x=>{
        return x.map(y=>{
          if (y.selected) {
            y.selected = false;
            y.used = true;
          }
        });
      });
      completedWordList.push({attempts: attempts, word: word});
      setCompletedWordList(completedWordList);
      if (completedWordList.length === 6) {
        let timeToComplete = Date.now() - props.startTime;
        let textReward = [{
          text: 'HOW DID YOU DO THAT?!!',
          solvedInLessThan: 30000
        },{
          text: 'GREASE LIGHTNING!!',
          solvedInLessThan: 45000
        },{
          text: 'Gee whiz you are FAST!',
          solvedInLessThan: 60000
        },{
          text: 'You performed GREAT today! Wow!',
          solvedInLessThan: 90000
        },{
          text: 'Excellent work, Chief!',
          solvedInLessThan: 120000 // 2 min
        },{
          text: 'You\'re quite speedy today!',
          solvedInLessThan: 180000 // 3 min
        },{
          text: 'A Win is a Win!',
          solvedInLessThan: 240000 // 4 min
        },{
          text: 'Just barely squeaked out a Win! Woof!',
          solvedInLessThan: 320000 // 5 min
        },{
          text: 'So close but just missed the Win! Darn!',
          solvedInLessThan: 360000 // 6 min
        },{
          text: 'Try for under 5 min for the Win!',
          solvedInLessThan: 480000 // 8 min
        },{
          text: 'Whew! Nice job!',
          solvedInLessThan: Infinity
        },];
        let textToSet = textReward.find(x=>timeToComplete < x.solvedInLessThan);
        props.setFinalFeedback(textToSet.text);
        setMessage('You solved the Wheel in '+time+'!');
        let emojis = completedWordList.map(x=>{
          let a = x.word.length;
          return a + ColoredCircle(x.attempts, props.showScore);
        });
        let newRecords = props.records;
        newRecords.push({
          date: props.thisPuzzleThemeWords.date,
          theme: props.thisPuzzleThemeWords.theme,
          words: props.thisPuzzleThemeWords.words,
          time: timeToComplete,
          id: props.thisPuzzleThemeWords.id,
          record: completedWordList,
          shareText: `Wordwheel.io #${props.thisPuzzleThemeWords.id}\n"${props.thisPuzzleThemeWords.theme}"\n${emojis.join('')}` // in ${time}
        })
        let stringedNewRecord = JSON.stringify(newRecords);
        localStorage.setItem("records", stringedNewRecord);
        // play victory tune
        stopAllChords();
        if (props.sound) {
          chord6Audio.play();
        }
      } else {
        // play growing victory tune
        let sounds = [chord1Audio,chord2Audio,chord3Audio,chord4Audio,chord5Audio];
        stopAllChords();
        if (props.sound) {
          sounds[completedWordList.length - 1].play();
        }
        props.setTextFeedback('Word match!');
        if (props.thisPuzzleThemeWords.prefix) {
          setMessage(props.thisPuzzleThemeWords.firstLetters + '_');
        } else {
          setMessage('_' + props.thisPuzzleThemeWords.firstLetters);
        }
      }
      setWord('');
      setActiveLayer(0);
      updateRotation(findNextUnusedLetter(rotation, 0));
    }
  }

  function findNextUnusedLetter(startIndex, layer) {
    let numberOfLettersInLayer = 6 - layer;
    for (let z = 0; z < numberOfLettersInLayer; z++) {
      let thisLetter = startIndex + z;
      let thisLetterTest = thisLetter % numberOfLettersInLayer;
      if (puzzleData[layer][thisLetterTest] && !puzzleData[layer][thisLetterTest].used) {
        return thisLetter;
      }
    }
    return startIndex + 6 - startIndex % numberOfLettersInLayer;
  }

  // if we're changing rotation, we want to play a sound
  function updateRotation(newRotation) {
    // play sound if things rotate
    if (newRotation !== rotation) {
      clickingWheelAudio.currentTime = 0;
      if (props.sound) {
        clickingWheelAudio.play();
      }
    }
    setRotation(newRotation);
  }

  function normalizedRotation() {
    let numberOfLettersInLayer = 6 - activeLayer;
    return rotation % numberOfLettersInLayer;
  }

  useEffect(()=>{
    //console.log('rotation: ' + rotation);
    //console.log('activelayer: ' + activeLayer);

    // to get revived from localstorage:
    let puzzleLS = {
      id: props.thisPuzzleThemeWords.id,
      activeLayer: activeLayer,
      rotation: rotation,
      word: word,
      completedWordList: completedWordList,
      attempts: attempts,
      message: message,
      puzzleData: puzzleData,
      time: time
    };
    localStorage.setItem('puzzleLS', JSON.stringify(puzzleLS));

    // updating game clock:
    let timer;
    if (completedWordList.length < 6) {
      timer = setTimeout(() => {
        setTime(stringedTimeDisplay(props.startTime));
      }, 1000);
    }

    // checking for completed word:
    checkForCompletedWord();

    // auto-spin if on a used letter, with another unused letter
    if (activeLayer < 6 && puzzleData[activeLayer][normalizedRotation()] && puzzleData[activeLayer][normalizedRotation()].used && completedWordList.length < 6) {
      // i need to also, make sure there is at least one "unused" letter in this activelayer.
      if (puzzleData[activeLayer].filter(x=>!x.used).length > 0) {
        updateRotation(findNextUnusedLetter(rotation, activeLayer));
      }
    }

    // discarding duplicate timers ?
    return () => clearTimeout(timer);
  });

  return (
    <div style={{margin: '0 auto', width: '360px'}}>
      <div style={{position: 'absolute', left: '50%', transform: 'translate(120px, 0)', zIndex: 50}}>
        {props.showTimer && props.startTime && <h3 style={{color: 'var(--bad-1)', textAlign: 'right', border: '2px solid var(--bad-1)', borderRadius: '5px', width: '60px', textAlign: 'center'}}>{time}</h3>}
      </div>
      <Target completedWordList={completedWordList}/>
      <div style={{zIndex: '100', position: 'absolute', left: '50%', transform: 'translate(-50%, 0)', width: '420px', margin: 'auto'}}>{puzzleData.map((x,i)=>{
        // circle time!
        let numberOfLettersInThisRow = 6 - i;
        return (<div key={i} style={{transition: 'transform 1s', transformOrigin: '212px 180px', transform: `rotate(-${rotation * 360 / numberOfLettersInThisRow}deg)`}}>{x.map((y,j)=>{
          let border = '';
          let background = '';
          let textColor = '';
          if (y.used) {
            background = 'var(--gray-1)';
            textColor = 'var(--gray-2)';
            border = '1px solid var(--gray-2)';
          } else if (y.selected) {
            background = 'var(--gray-1)';
            textColor = 'var(--gray-2)';
            border = '1px solid var(--gray-2)';
          } else if (i === activeLayer) {
            background = 'var(--neutral-2)';
            textColor = 'var(--bad-3)';
            border = '1px solid var(--neutral-3)';
          } else if (i > activeLayer) {
            background = 'var(--neutral-1)';
            textColor = 'var(--neutral-2)';
            border = '1px solid var(--neutral-2)';
          } else {
            background = 'var(--neutral-1)'
            textColor = 'var(--neutral-2)';
            border = '1px solid var(--neutral-2)';
          }
          if (normalizedRotation() === j && i === activeLayer) {
            // make it bigger, and on top of everything!
            border = '3px solid var(--bad-1)';
          }
          return (<span key={j} style={{
            position: 'absolute',
            top: coordinates[i][j].y * .875,
            left: coordinates[i][j].x * .875 + 25,
            fontSize: '30px',
            transition: 'top 1s, left 1s, border 0.2s, transform 1s',
            border: border,
            borderRadius: '5px',
            padding: '2px 2px 2px 2px',
            transform: `rotate(${coordinates[i][j].angle}deg)`,
            backgroundColor: background,
            color: textColor,
            lineHeight: '25px'
          }}>{y.letter}</span>)
        })}</div>)
      })}</div>

      <div style={{
        textAlign: 'center',
        paddingTop: '360px'
      }}>
        <div style={{color: 'var(--bad-1)', fontSize: '20px'}}>&nbsp;{message}</div>
        <div className='solidBackground' style={{display: 'flex', justifyContent: 'space-evenly', alignItems: 'center', width: '360px'}}>
          <div style={{fontWeight: 'bold'}}>
            <Pyramid showScore={props.showScore} thisPuzzleThemeWords={props.thisPuzzleThemeWords} completedWordList={completedWordList} setWordToDefine={setWordToDefine} wordToDefine={wordToDefine} side='left' />
          </div>
          <div style={{fontWeight: 'bold'}}>
            <Pyramid showScore={props.showScore} thisPuzzleThemeWords={props.thisPuzzleThemeWords} completedWordList={completedWordList} setWordToDefine={setWordToDefine} wordToDefine={wordToDefine} side='right' />
          </div>
        </div>
        {completedWordList.length < 6 ? <div style={{width: '360px', margin: '0 auto'}}>
          <button className='mainButton' onClick={() => {
            if (activeLayer < 6) {
              updateRotation(findNextUnusedLetter(rotation + 1, activeLayer));
            }
          }}>
            Rotate
          </button>
          <button className='mainButton' onClick={() => {
            if (activeLayer < 6 && puzzleData[activeLayer][normalizedRotation()] && !puzzleData[activeLayer][normalizedRotation()].used) {
              let newLetter = puzzleData[activeLayer][normalizedRotation()].letter;
              setActiveLayer(activeLayer + 1);
              puzzleData[activeLayer][normalizedRotation()].selected = true;
              if (props.thisPuzzleThemeWords.prefix) {
                setMessage(props.thisPuzzleThemeWords.firstLetters + word + newLetter + '_');
              } else {
                setMessage(word + newLetter + '_' + props.thisPuzzleThemeWords.firstLetters);
              }

              setWord(word + newLetter);
              setPuzzleData(puzzleData);
              if (props.sound) {
                if (word.length % 2 === 0) {
                  latch1Audio.currentTime = 0;
                  latch1Audio.play();
                } else {
                  latch2Audio.currentTime = 0;
                  latch2Audio.play();
                }
              }
            }
            }}>
            Select
          </button>
          <button className='mainButton' onClick={() => {
            if (word.length > 0) {
              setAttempts(attempts + 1);
            }
            if (props.thisPuzzleThemeWords.prefix) {
              setMessage(props.thisPuzzleThemeWords.firstLetters + '_');
            } else {
              setMessage('_' + props.thisPuzzleThemeWords.firstLetters);
            }

            setWord('');
            setActiveLayer(0);
            updateRotation(findNextUnusedLetter(rotation, 0));
            puzzleData.map(x=>{
              return x.map(y=>{
                y.selected = false;
              });
            });
            setPuzzleData(puzzleData);
            if (props.sound){
              resetAudio.currentTime = 0;
              resetAudio.play();
            }
            }}>
            Reset
          </button>
        </div>:
        <ShareButton showScore={props.showScore} showTimer={props.showTimer} time={time} thisPuzzleThemeWords={props.thisPuzzleThemeWords} completedWordList={completedWordList} />}
        <div>
        </div>

      </div>
    </div>);
  }

export default Puzzle;
