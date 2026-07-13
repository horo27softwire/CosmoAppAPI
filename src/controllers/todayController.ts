// @ts-ignore
import express from "express";
import * as fs from 'fs';

export function todayController (req: express.Request, res: express.Response) {
    const data = fs.readFileSync('mock_response.json', 'utf8');

    res.send(JSON.parse(data));
}