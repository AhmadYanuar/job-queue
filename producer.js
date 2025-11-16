import { redis } from './queue.js';

async function addJobs() {
  const jobs = [
    { task: 'send-email', to: 'user@example.com' },
    { task: 'generate-report' }
  ];

  for (const job of jobs) {
    await redis.rPush('jobs', JSON.stringify(job));
  }

  console.log('Jobs added!');
  process.exit();
}

addJobs();
