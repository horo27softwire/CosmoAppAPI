// @ts-ignore
import express, {NextFunction} from "express";
import {Photo} from "../models/dataModels";
// @ts-ignore
import fs from "fs";
import {isValidDate} from "../utils/utils";

export function intervalController(req: express.Request, res: express.Response) {
    let {start_date, end_date} = req.query;

    let startDate: Date = new Date(start_date);
    let endDate: Date = new Date(end_date);

    const data: Array<Photo> = JSON.parse(fs.readFileSync('mock_response_extended.json', 'utf8')).map((p: any) => ({
        copyright: p.copyright,
        date: p.date,
        explanation: p.explanation,
        hdurl: p.hdurl,
        media_type: p.media_type,
        service_version: p.service_version,
        title: p.title,
        url: p.url
    }))
    console.log(start_date, end_date)
    if (!isValidDate(start_date) || !isValidDate(end_date)){
        res.send('Invalid date');
        return;
    }

    let result: Array<Photo> = [];
    for (let i = 0; i < data.length; i++) {
        let currentDate: Date = new Date(data[i].date);
        if (startDate <= currentDate && endDate <= currentDate)
            result.push(data[i])
    }

    if (result.length > 0)
        res.send(result);
    else
        res.send('No data found for this interval');
}