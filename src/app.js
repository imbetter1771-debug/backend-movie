import express from 'express';
import {config} from 'dotenv'
import {disconnectDB} from "./config/db.js";

// import Routes
import movieRoutes from "./routes/movieRouter.js"
import authRoutes from "./routes/authRoutes.js"
import watchListRoutes from "./routes/watchListRoutes.js"

config()
const app = express()

// Body parsing middlewares
app.use(express.json())
app.use(express.urlencoded({extended: true}))

// API Routes
app.use('/movies', movieRoutes);
app.use("/auth", authRoutes);
app.use("/watchlist", watchListRoutes);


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