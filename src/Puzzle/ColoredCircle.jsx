function ColoredCircle(attempts, showScore) {
  if (showScore) {
    if (attempts === 1) {
      return '🟢';
    } else if (attempts === 2) {
      return '🟡';
    } else if (attempts === 3) {
      return '🟠';
    } else {
      return '🔴';
    }
  } else {
    return '✔️';
  }
}

export default ColoredCircle;
