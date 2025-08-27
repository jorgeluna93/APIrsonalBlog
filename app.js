import express from 'express';
import {PORT} from './config/env.js';
import postRouter from './routes/post.routes.js';

const app = express();

app.use('/api/v1/posts',postRouter);

app.listen(PORT,() => {
    console.log("(i) - Running on http://localhost:" + PORT);
});

export default app;