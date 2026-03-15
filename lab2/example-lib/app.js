import { randomNumberGenerator, consumeWithTimeout } from 'random-generator-lib';

const myNums = randomNumberGenerator(10, 50);

console.log("Running demo from example-app");
consumeWithTimeout(myNums, 5);