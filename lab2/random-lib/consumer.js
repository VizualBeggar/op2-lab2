export async function consumeWithTimeout(iterator, durationSeconds) {
  const startTime = Date.now();
  const durationMs = durationSeconds * 1000;
  
  let count = 0;
  let sum = 0;

  console.log(`Starting process for ${durationSeconds} seconds...`);

  while (Date.now() - startTime < durationMs) {
    const { value } = iterator.next();
    
    count++;
    sum += value;
    const average = (sum / count).toFixed(2);

    console.log(`Value: ${value} | Iteration: ${count} | Avg: ${average}`);

    await new Promise(resolve => setTimeout(resolve, 100));
  }

  console.log("---------------------------------------");
  console.log(`TIMEOUT REACHED: Processed ${count} values successfully.`);
}