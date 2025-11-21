function stringedTimeDisplay(time) {
  if (!time) {
    return '';
  }

  let timePassed = Date.now() - time;
  let min = Math.floor(timePassed / 60000);
  let sec = Math.floor((timePassed - min * 60000)/1000);
  if (sec < 10) {
    sec = '0' + sec;
  }

  return `${min}:${sec}`;
}

export default stringedTimeDisplay;
