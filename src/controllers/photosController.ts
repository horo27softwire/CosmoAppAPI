// @ts-ignore
import express, {response} from "express";
// @ts-ignore
import axios from 'axios';

import {isValidDate} from "../utils/utils";
// @ts-ignore
import fs from "fs";

interface Post {
    copyright: string;
    date: string;
    explanation: string;
    hdurl: string;
    media_type: string;
    service_version: string;
    title: string;
    url: string;

}

export async function photosControllerAxios(req: express.Request, res: express.Response) {
    let { date } = req.query;

    try {
        if (!isValidDate(date))
            throw new Error("Invalid date");
        const response = await axios.get<Post>(`https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY&date=${date}`);
        res.send(response);

    } catch (error) {
        if (axios.isAxiosError(error)) {
            console.error('Axios error:', error.message);
            res.send('Axios error:', error.message);
        } else {
            console.error('Unexpected error:', error);
            res.send('Unexpected error:', error);
        }
    }
}

export async function photosController(req: express.Request, res: express.Response) {
    let { date } = req.query;

    const data = JSON.parse(fs.readFileSync('mock_response_extended.json', 'utf8'));

    if (!isValidDate(date))
        res.send('Invalid date');

    console.log(typeof date)
    console.log(typeof data[0])

    for (let i = 0; i < data.length; i++) {
        if (data[i].date === date) {
            res.send(data[i]);
        }
    }

    res.send('Unexpected date');
}