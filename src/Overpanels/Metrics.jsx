import React, { useState, useEffect } from 'react';
import './overpanel.css';
import stringedTimeDisplay2 from '../Puzzle/stringedTimeDisplay2';
import html2canvas from 'html2canvas';

function delay(time) {
  return new Promise(resolve => setTimeout(resolve, time));
}

function colorUsingAttempts(attempts){
  if (attempts < 10) { // gradient from green to yellow
    return `rgb(${255*(attempts - 5) / 4},255,0)`;
  } else if (attempts < 18) { // gradient from yellow to red
    return `rgb(255,${255 - (255 * (attempts - 9) / 8)},0)`;
  }
  return 'rgb(255,0,0)';
  // really, the goal is "yellow at 10", "orange at 13", "red above 16"
}

function calculateMetricCircleColor(record){
  let attempts = record.reduce((p,c)=>{
    return p + c.attempts;
  },0);

  if (attempts < 10) { // gradient from green to yellow
    return `rgb(${255*(attempts - 5) / 4},255,0)`;
  } else if (attempts < 18) { // gradient from yellow to red
    return `rgb(255,${255 - (255 * (attempts - 9) / 8)},0)`;
  }
  return 'rgb(255,0,0)';
  // really, the goal is "yellow at 10", "orange at 13", "red above 16"
}

function median(values){
  if(values.length ===0) throw new Error("No inputs");

  values.sort(function(a,b){
    return a-b;
  });

  var half = Math.floor(values.length / 2);

  if (values.length % 2)
    return values[half];

  return (values[half - 1] + values[half]) / 2.0;
}

function average(values){
  if(values.length ===0) throw new Error("No inputs");

  let number = values.length;
  let sum = values.reduce((p,c)=>{
    return p + c;
  }, 0);
  return sum / number;
}

function findStreaks(rec) {
  return rec.reduce((p,c,i,arr)=>{
    if (c.time < 300000) {
      if (c.id === p.lastWinId + 1) {
        p.acc[p.acc.length - 1]++;
        p.lastWinId = c.id;
      } else {
        p.lastWinId = c.id;
        p.acc.push(1);
      }
    } else {
      p.acc.push(0);
    }
    return p;
  }, {lastWinId: 0, acc: []});
}

function Metrics(props) {
  const stringedRecords = localStorage.getItem('records');
  let records, currentStreak, maxStreak, wins, avgTime, todaysResult, todaysTime, avgWeekdayTime, bestRecord, bestWeekday, averageAttempts, averageWeekdayAttempts;
  if (stringedRecords) {
    records = JSON.parse(stringedRecords);
    wins = records.filter(x=>x.time < 300000).length;
    let overallStreaks = findStreaks(records);
    currentStreak = overallStreaks.acc[overallStreaks.acc.length - 1];
    maxStreak = Math.max(...overallStreaks.acc);
    //medianTime = stringedTimeDisplay2(median(records.map(x=>x.time)));
    avgTime = stringedTimeDisplay2(average(records.map(x=>x.time)));
    bestRecord = records.reduce((p,c)=>p.time < c.time ? p : c);

    // working out weekday stats:
    let weekdayRecords = records.filter(x=>x.id % 7 === props.todaysId % 7);
    if (weekdayRecords.length > 0) {
      avgWeekdayTime = stringedTimeDisplay2(average(weekdayRecords.map(x=>x.time)));
    } else {
      avgWeekdayTime = false;
    }

    //medianWeekdayTime = stringedTimeDisplay2(median(weekdayRecords.map(x=>x.time)));
    if (weekdayRecords.length > 1) {
      bestWeekday = weekdayRecords.reduce((p,c)=>p.time < c.time ? p : c);
    } else if (weekdayRecords.length === 1) {
      bestWeekday = weekdayRecords[0];
    } else {
      bestWeekday = false;
    }

    let attemptsArr = records.reduce((p,c)=>{
      let attempts = c.record.map(x=>x.attempts).reduce((p,c)=>p+c,0);
      p.push(attempts);
      return p;
    },[]);
    let weekdayAttemptsArr = weekdayRecords.reduce((p,c)=>{
      let attempts = c.record.map(x=>x.attempts).reduce((p,c)=>p+c,0);
      p.push(attempts);
      return p;
    },[]);
    averageAttempts = average(attemptsArr);
    if (weekdayAttemptsArr.length > 0) {
      averageWeekdayAttempts = average(weekdayAttemptsArr);
    } else {
      averageWeekdayAttempts = false;
    }

    todaysResult = records.find(x=>x.id === props.todaysId);
  }



  const todaysWeekday = new Date(props.dateNow).toLocaleString('default', {weekday: 'long'});


  const [toggleComparison, setToggleComparison] = useState(true);
  const [screenshotMode, setScreenshotMode] = useState('');

  useEffect(() => {
    if (screenshotMode !== '') {
      html2canvas(document.querySelector(screenshotMode)).then(canvas => {
            canvas.style.display = 'none'
            document.body.appendChild(canvas)
            return canvas
        })
        .then(canvas => {
            const image = canvas.toDataURL('image/png').replace('image/png', 'image/octet-stream');
            const a = document.createElement('a')
            a.setAttribute('download', 'screenshot.png')
            a.setAttribute('href', image)
            a.click()
            canvas.remove()
            setScreenshotMode('');
        });
    }
  });



  return (
    <div className='overpanel-container'>
      <h3 style={{borderBottom: '1px solid var(--gray-3)', padding: '0px 0px 10px'}}>Metrics</h3>
      <div id='allMetrics'>
      {records ? <div style={{display: 'flex', justifyContent: 'space-evenly'}}>
        <div>
          <div style={{fontSize: '35px'}}>{records.length}</div>
          <div style={{fontSize: '14px'}}><div>Total</div><div>Wheels</div><div>Solved</div></div>
        </div>
        <div>
          <div style={{fontSize: '35px'}}>{wins}</div>
          <div style={{fontSize: '14px'}}><div>Wins</div><div className="tooltip">
            <img src='./info.png' height='50px'/>
            <span className="tooltiptext">Each wheel completed &#60; 5 min = 1 win</span>
          </div></div>
        </div>
        <div>
          <div style={{fontSize: '35px'}}>{maxStreak}</div>
          <div style={{fontSize: '14px'}}><div>Max</div><div>Win</div><div>Streak</div></div>
        </div>
        <div>
          <div style={{fontSize: '35px'}}>{currentStreak}</div>
          <div style={{fontSize: '14px'}}><div>Current</div><div>Win</div><div>Streak</div></div>
        </div>
      </div>:'No records found.'}

      {records && <div>

      {todaysResult ? <div className='metricDot150' style={{margin: '0 auto', backgroundColor: calculateMetricCircleColor(todaysResult.record)}}><div style={{padding: '45px 0px 0px 0px'}}><div style={{fontSize: '40px'}}>{stringedTimeDisplay2(todaysResult.time)}</div><div>Today</div></div></div>:''}

      {screenshotMode === '' && <div style={{padding: '3px 0px 5px'}}>
        {bestWeekday && <button style={{textAlign: 'center'}} onClick={()=>setToggleComparison(!toggleComparison)}>{toggleComparison?'All Previous Wheels:':`Only ${todaysWeekday} Wheels:`}</button>}
      </div>}

      {(toggleComparison || screenshotMode !== '') && <div style={{display: 'flex', justifyContent: 'space-evenly'}}>
        <div className='metricDot120' style={{backgroundColor: colorUsingAttempts(averageAttempts)}}>
          <div style={{padding: '30px 0px 0px 0px'}}>
            <div style={{fontSize: '30px'}}>{avgTime}</div>
            <div>Avg</div>
          </div>
        </div>
        {bestRecord && <div className='metricDot120' style={{backgroundColor: calculateMetricCircleColor(bestRecord.record)}}>
        <div style={{padding: '30px 0px 0px 0px'}}>
          <div style={{fontSize: '30px'}}>{stringedTimeDisplay2(bestRecord.time)}</div>
            <div>Record</div>
          </div>
        </div>}
      </div>}
      {(!toggleComparison || screenshotMode !== '') && <div style={{margin: '5px 0px 0px 0px', display: 'flex', justifyContent: 'space-evenly'}}>
        <div className='metricDot120' style={{backgroundColor: colorUsingAttempts(averageWeekdayAttempts)}}>
          <div style={{padding: '30px 0px 0px 0px'}}>
            <div style={{fontSize: '30px'}}>{avgWeekdayTime}</div>
            <div>{todaysWeekday}</div>
            <div>Avg</div>
          </div>
        </div>
        {bestWeekday && <div className='metricDot120' style={{backgroundColor: calculateMetricCircleColor(bestWeekday.record)}}>
          <div style={{padding: '30px 0px 0px 0px'}}>
            <div style={{fontSize: '30px'}}>{stringedTimeDisplay2(bestWeekday.time)}</div>
            <div>{todaysWeekday}</div>
            <div>Record</div>
          </div>
        </div>}
      </div>}

      </div>}
      </div>
      <div style={{display: 'flex', justifyContent: 'space-evenly', padding: '5px 0px 0px 0px'}}>
        <button onClick={()=>{
          setScreenshotMode('#allMetrics');
        }}>Download screenshot</button>
        <button onClick={()=>props.setOverPanel(0)}>Close</button>
      </div>
    </div>
  );
}

export default Metrics;
