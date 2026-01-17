import express from 'express';
import {config} from 'dotenv'

// import Routes
import router from "./routes/movieRouter.js"
import {disconnectDB} from "./config/db.js";


config()
const app = express();

// API Routes
app.use('/movies', router);


app.get('/', (req, res) => {
    res.json({message: "app"})
})

const PORT = 3000
const server = app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})

process.on('unhandledRejection', (err) => {
    console.log(`Unhandled Rejection: ${err}`);
    server.close(async () => {
        process.exit(1);
    })
})
process.on('uncaughtException', async (err) => {
    console.log(`Uncaught Exception: ${err}`);
    await disconnectDB();
    process.exit(1);
})
process.on("SIGTERM", async () => {
    console.log("SIGTERM received. Shutting down gracefully.");
    server.close(async () => {
        await disconnectDB();
        process.exit(1);
        console.log("Process terminated!");
    });
})