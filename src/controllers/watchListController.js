import {prisma} from "../config/db.js";

const addToWatchList = async (req, res) => {
    try {
        const {movieId, status, rating, notes, userId} = req.body;

        // Проверяем, существует ли фильм
        const movie = await prisma.movie.findUnique({
            where: {id: movieId},
        });

        if (!movie) {
            return res.status(404).json({
                error: "Movie not found",
            });
        }

        // Проверяем, добавлен ли фильм уже в список пользователя
        const existingInWatchList = await prisma.watchListItem.findFirst({
            where: {userId, movieId},
        });

        if (existingInWatchList) {
            return res.status(400).json({
                error: "Movie already in the watchlist",
            });
        }

        // Создаём новую запись в WatchListItem
        const watchListItem = await prisma.watchListItem.create({
            data: {
                userId,
                movieId,
                status: status || "PLANNED", // если статус не передан, ставим PLANNED
                rating,
                notes,
            },
        });

        // Возвращаем результат
        res.status(201).json({
            status: "success",
            data: {watchListItem},
        });
    } catch (error) {
        console.error("Error adding to watchlist:", error);
        res.status(500).json({
            status: "error",
            message: "Something went wrong while adding the movie to watchlist",
        });
    }
};

export {addToWatchList};
