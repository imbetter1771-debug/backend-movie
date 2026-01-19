import {prisma} from "../config/db.js";

const addToWatchList = async (req, res) => {
    try {
        const {movieId, status, rating, notes} = req.body;
        const userId = req.user.id; // берем id пользователя из middleware (JWT / сессии)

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
        const existingInWatchList = await prisma.watchListItem.findUnique({
            where: {
                userId_movieId: {
                    userId,
                    movieId,
                },
            },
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

const removeFromWatchList = async (req, res) => {
    const watchListItem = await prisma.watchListItem.findUnique({
        where: {id: req.params.id},
    })

    if (!watchListItem) {
        return res.status(404).json({error: "Watchlist item not found"});
    }

    if (watchListItem.userId !== req.user.id) {
        return res.status(403).json({
            error: "Not allowed to update this watchlist item"
        })
    }

    await prisma.watchListItem.delete({
        where: {id: req.params.id},
    })

    res.status(200).json({
        status: "success",
        message: "Movie successfully deleted from watchlist",
    })
}

const updateWatchListItem = async (req, res) => {
    const {status, rating, notes} = req.body;

    try {
        // Находим элемент watchlist по id
        const watchListItem = await prisma.watchListItem.findUnique({
            where: {id: req.params.id},
        });

        if (!watchListItem) {
            return res.status(404).json({error: "Watchlist item not found"});
        }

        // Проверяем, что текущий пользователь владелец
        if (watchListItem.userId !== req.user.id) {
            return res.status(403).json({
                error: "Not allowed to update this watchlist item",
            });
        }

        // Формируем данные для обновления
        const updateData = {};
        if (status !== undefined) updateData.status = status.toUpperCase();
        if (rating !== undefined) updateData.rating = rating;
        if (notes !== undefined) updateData.notes = notes;

        // Обновляем запись в базе
        const updatedItem = await prisma.watchListItem.update({
            where: {id: req.params.id},
            data: updateData,
        });

        // Отправляем результат
        res.status(200).json({
            status: "success",
            data: {watchListItem: updatedItem},
        });
    } catch (error) {
        console.error("Error updating watchlist item:", error);
        res.status(500).json({
            status: "error",
            message: "Something went wrong while updating the watchlist item",
        });
    }
};


export {addToWatchList, removeFromWatchList, updateWatchListItem};
