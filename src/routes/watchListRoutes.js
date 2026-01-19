import express from 'express'
import {addToWatchList, removeFromWatchList, updateWatchListItem} from "../controllers/watchListController.js";
import {authMiddleware} from "../middleware/authMiddleware.js"
import {validateRequest} from "../middleware/validateRequest.js";
import {addToWatchListSchema} from "../validators/watchlistValidators.js";

const authRoutes = express.Router()
authRoutes.use(authMiddleware)
authRoutes.post('/', validateRequest(addToWatchListSchema), addToWatchList)
authRoutes.put('/:id', updateWatchListItem)
authRoutes.delete('/:id', removeFromWatchList)

export default authRoutes
