import { Request, Response } from "express";
import { isValidObjectId } from "mongoose";
import { MovieService } from "../services/movieService";
import { Movie } from "../types/movie";

const movieService = new MovieService();

export const getAllMovies = async (
  _req: Request,
  res: Response,
): Promise<void> => {
  try {
    const movies = await movieService.getAllMovies();
    if (movies.length === 0) {
      res.status(200).json({ message: "No movies found.", data: [] });
      return;
    }
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({ message: "Error fetching movies", error });
  }
};

export const getMovieById = async (
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      res.status(400).json({ message: "Invalid movie ID format" });
      return;
    }

    const movie = await movieService.getMovieById(id);

    if (!movie) {
      res.status(404).json({ message: "Movie not found" });
      return;
    }

    res.status(200).json(movie);
  } catch (error) {
    res.status(500).json({ message: "Error fetching movie", error });
  }
};

export const createMovie = async (
  req: Request<{}, {}, Movie>,
  res: Response,
): Promise<void> => {
  try {
    const movieData = req.body;

    if (!movieData || Object.keys(movieData).length === 0) {
      res.status(400).json({ message: "Movie data is required" });
      return;
    }

    const newMovie = await movieService.createMovie(movieData);
    res.status(201).json(newMovie);
  } catch (error: any) {
    if (error.name === "ValidationError") {
      res
        .status(400)
        .json({ message: "Validation error", details: error.message });
      return;
    }
    res.status(500).json({ message: "Error creating movie", error });
  }
};

export const updateMovie = async (
  req: Request<{ id: string }, {}, Partial<Movie>>,
  res: Response,
): Promise<void> => {
  try {
    const { id } = req.params;
    const movieData = req.body;

    if (!isValidObjectId(id)) {
      res.status(400).json({ message: "Invalid movie ID format" });
      return;
    }

    if (!movieData || Object.keys(movieData).length === 0) {
      res.status(400).json({ message: "No update data provided" });
      return;
    }

    const updatedMovie = await movieService.updateMovie(id, movieData);

    if (!updatedMovie) {
      res.status(404).json({ message: "Movie not found" });
      return;
    }

    res.status(200).json(updatedMovie);
  } catch (error: any) {
    if (error.name === "ValidationError") {
      res
        .status(400)
        .json({ message: "Validation error", details: error.message });
      return;
    }
    res.status(500).json({ message: "Error updating movie", error });
  }
};

export const deleteMovie = async (
  req: Request<{ id: string }>,
  res: Response,
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      res.status(400).json({ message: "Invalid movie ID format" });
      return;
    }

    const existingMovie = await movieService.getMovieById(id);

    if (!existingMovie) {
      res.status(404).json({ message: "Movie not found" });
      return;
    }

    await movieService.deleteMovie(id);
    res.status(200).json({ message: "Movie deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting movie", error });
  }
};
