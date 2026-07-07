const shakeMagic8Ball = () => {
  returnRandomNum()
  if (num === 1) {
    return "It is certain";
  } else if (num === 2) {
    return "Perhaps";
  } else if (num === 3) {
    return "Absolutely not";
  }
};

console.log("Q15 Magic 8 Ball: ", shakeMagic8Ball());
//Q15 Magic 8 Ball:  Absolutely not