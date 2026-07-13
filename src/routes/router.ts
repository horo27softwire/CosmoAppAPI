// @ts-ignore
import express from "express";
import {testController} from "../controllers/testController";
import {todayController} from "../controllers/todayController";
import {photosController} from "../controllers/photosController"
import {intervalController} from "../controllers/intervalController"

export const router = express.Router();

router.get('/test', testController)

router.get('/apod/today', todayController)

router.get('/apod/photos', photosController)

router.get('/apod/interval', intervalController)