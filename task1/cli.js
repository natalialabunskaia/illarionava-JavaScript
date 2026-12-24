import readline from 'node:readline/promises';
import {
  checkNumber,
  greetUser,
  getNumsMultiplesOfThree,
} from './algorithms.js';

export async function runCli() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    const number = await rl.question('Enter the number: ');
    console.log(checkNumber(Number(number)));

    const name = await rl.question('Enter the name:');
    console.log(greetUser(name));

    const numbers = await rl.question(
      'Enter several numbers separeted by space:',
    );

    const arr = numbers
      .trim()
      .split(/\s+/)
      .map((elem) => Number(elem));

    console.log(getNumsMultiplesOfThree(arr));

  } catch (error) {
    console.log(error.message);

  } finally {
    rl.close();
  };

};
