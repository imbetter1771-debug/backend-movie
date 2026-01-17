import express from 'express'
import {addToWatchList} from "../controllers/watchListController.js";

const authRoutes = express.Router()
authRoutes.post('/', addToWatchList)

export default authRoutes
