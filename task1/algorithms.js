const checkNumber = (number) => {
 if (number > 7) {
    return 'Hello';
  } else if (number <= 7) {
    return 'The input is less or equal 7!';
  }
};

const greetUser = (name) => {
  return name === 'John' ? 'Hello, John' : 'There is no such name';
};

const getNumsMultiplesOfThree = (arr) => {
  return arr.filter((element) => element % 3 === 0);
};

export { checkNumber, greetUser, getNumsMultiplesOfThree };
