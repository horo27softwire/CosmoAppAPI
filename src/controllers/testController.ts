// @ts-ignore
import express from "express";

export function testController(req: express.Request, res: express.Response) {
    res.send('Hello world !');
}