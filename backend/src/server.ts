import { createApp } from './app';
import { env } from './config/env';
import { startStuckDocumentSweeper } from './jobs/stuck-document-sweeper';

const app = createApp();
app.listen(env.PORT, () => {
  console.log(`Backend listening on ${env.PORT}`);
  if (env.NODE_ENV !== 'test') {
    startStuckDocumentSweeper();
  }
});
