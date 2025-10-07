const casNumb = [10, 2, -3, 5, 1, -1, 8, 4, 7, 6];

const searchMinIndex = (array) => {
  let minNUmb = 0;

  for (let i = 0; i < array.length; i++) {
    if (array[i] < minNUmb) minNUmb = array[i];
  }

  return array.indexOf(minNUmb);
};

console.log(searchMinIndex(casNumb));
