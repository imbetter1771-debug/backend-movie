import {PrismaClient} from "@prisma/client"

const prisma = new PrismaClient()

const userId = "d975c188-5324-42b1-a2bf-5f28f98b5400"

const movies = [
    {
        title: "The Last Horizon",
        overview: "An epic journey across unknown lands to find a hidden treasure.",
        releaseYear: 2021,
        genres: ["Adventure", "Fantasy"],
        runtime: 138,
        posterUrl: "https://example.org/3/movies/1",
        createdBy: userId,
    },
    {
        title: "Neon Shadows",
        overview: "A cyberpunk detective must solve a series of mysterious crimes in a futuristic city.",
        releaseYear: 2022,
        genres: ["Action", "Sci-Fi"],
        runtime: 145,
        posterUrl: "https://example.org/3/movies/2",
        createdBy: userId,
    },
    {
        title: "Whispering Winds",
        overview: "A touching drama about family, love, and self-discovery in a small town.",
        releaseYear: 2020,
        genres: ["Drama", "Romance"],
        runtime: 121,
        posterUrl: "https://example.org/3/movies/3",
        createdBy: userId,
    },
    {
        title: "Echoes of Time",
        overview: "A sci-fi thriller exploring time travel and its unintended consequences.",
        releaseYear: 2023,
        genres: ["Thriller", "Sci-Fi"],
        runtime: 154,
        posterUrl: "https://example.org/3/movies/4",
        createdBy: userId,
    }
];


const main = async () => {
    console.log("Seeding movies...");

    for (const movie of movies) {
        await prisma.movie.create({
            data: movie
        })
        console.log("Created movie:", movie.title);
    }
    console.log("Seeding completed.");
}

main()
    .catch(err => {
        console.error(err);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });