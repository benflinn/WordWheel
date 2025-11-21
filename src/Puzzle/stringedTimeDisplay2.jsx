function stringedTimeDisplay2(totalTimePassed) {
  if (!totalTimePassed) {
    return '';
  }

  let min = Math.floor(totalTimePassed / 60000);
  let sec = Math.floor((totalTimePassed - min * 60000)/1000);
  if (sec < 10) {
    sec = '0' + sec;
  }

  return `${min}:${sec}`;
}

export default stringedTimeDisplay2;
