function handleInput(input: number | string) {
  console.log("Type of input:", typeof input);

  if (typeof input === "number") {
    return input * 2;
  } else {
    return input.toUpperCase();
  }
}

console.log(handleInput(10));
console.log(handleInput("hello"));