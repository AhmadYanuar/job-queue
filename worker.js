import { redis } from './queue.js';

async function processJobs() {
  console.log('Worker started, waiting for jobs...');

  while (true) {
    const job = await redis.lPop('jobs'); // get job from Redis list
    if (job) {
      console.log('Processing job:', JSON.parse(job));
    } else {
      await new Promise(resolve => setTimeout(resolve, 500)); // wait 0.5s if no job
    }
  }
}

processJobs();
