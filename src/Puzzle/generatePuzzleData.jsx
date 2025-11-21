export default function(words) {

  const unscrambled = words.map(x=>x.split(''));

  // turn separate words into array of first letters, array of second letters
  const radius = unscrambled.map((x,i,arr)=>{
    let layer = [];
    for (let y=i; y < arr.length; y++) {
      layer.push(arr[y][i]);
    }
    return layer;
  });

  // scrambling those letters
  const scrambled = radius.map(x=>{
    return x.map(value => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
  });

  const initialPuzzleData = scrambled.map(x=>{
    return x.map(y=>{
      return {
        letter: y,
        used: false,
        selected: false
      }
    })
  })

  return initialPuzzleData;
}
