import express from 'express'
import {addToWatchList, removeFromWatchList, updateWatchListItem} from "../controllers/watchListController.js";
import {authMiddleware} from "../middleware/authMiddleware.js"

const authRoutes = express.Router()
authRoutes.use(authMiddleware)
authRoutes.post('/', addToWatchList)
authRoutes.put('/:id', updateWatchListItem)
authRoutes.delete('/:id', removeFromWatchList)

export default authRoutes
