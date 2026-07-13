// @ts-ignore
import express from "express";
import * as fs from 'fs';
// import * as express from 'express';

const app = express();
const port = 8000;

app.use(express.json());
const router = express.Router();
router.get('/test', (req, res) => res.send('Hello world !'));

router.get('/apod/today', (req, res) => {
    const data = fs.readFileSync('mock_response.json', 'utf8');

    res.send(JSON.parse(data))
});

app.use('/', router);

app.listen(port, () => {
    console.log(`Test backend is running on port ${port}`);
});
