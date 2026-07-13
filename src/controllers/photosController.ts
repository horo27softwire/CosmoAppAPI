// @ts-ignore
import express, {response} from "express";
// @ts-ignore
import axios from 'axios';

import {isValidDate} from "../utils/utils";

import {Photo} from "../models/dataModels"

// @ts-ignore
import fs from "fs";

export async function photosControllerAxios(req: express.Request, res: express.Response) {
    let { date } = req.query;

    try {
        if (!isValidDate(date))
            throw new Error("Invalid date");
        const response = await axios.get<Photo>(`https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY&date=${date}`);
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

    const data: Array<Photo> = JSON.parse(fs.readFileSync('mock_response_extended.json', 'utf8')).map((p: any) => ({
        copyright: p.copyright,
        date: p.date,
        explanation: p.explanation,
        hdurl: p.hdurl,
        media_type: p.media_type,
        service_version: p.service_version,
        title: p.title,
        url: p.url
    })
);

    if (!isValidDate(date)){
        res.send('Invalid date');
        return;
    }

    for (let i = 0; i < data.length; i++) {
        if (data[i].date === date) {
            res.send(data[i]);
            return
        }
    }

    res.send('Unexpected date');
}