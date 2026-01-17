import express from 'express'

const movieRoutes = express.Router()

movieRoutes.get('/', (req, res) => {
    res.json({message: "get"})
})
movieRoutes.post('/', (req, res) => {
    res.json({message: "post"})
})
movieRoutes.put('/', (req, res) => {
    res.json({message: "put"})
})
movieRoutes.delete('/', (req, res) => {
    res.json({message: "delete"})
})


export default movieRoutes
