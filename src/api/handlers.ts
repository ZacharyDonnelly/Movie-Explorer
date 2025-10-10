import { rest, RestRequest, ResponseComposition, RestContext } from 'msw';
import trendingData from './data/trending.json';
import searchData from './data/movies.json';
import { Movie } from '../types';

type ErrorResponse = { error: string };

export const handlers = [
  rest.get(
    '/api/movies/trending',
    (
      req: RestRequest,
      res: ResponseComposition<Movie[]>,
      ctx: RestContext
    ) => {
      const trending = trendingData as Movie[];
      return res(ctx.delay(400), ctx.json(trending));
    }
  ),

  rest.get(
    '/api/movies/search',
    (
      req: RestRequest,
      res: ResponseComposition<Movie[] | ErrorResponse>,
      ctx: RestContext
    ) => {
      const query = req.url.searchParams.get('q') || '';
      const movies = searchData as Movie[];

      const randomFailure = Math.random() < 0.1;
      if (randomFailure) {
        return res(ctx.status(500), ctx.json({ error: 'Random error occurred' }));
      }

      const results = movies.filter((movie) =>
        movie.title.toLowerCase().startsWith(query.toLowerCase())
      );

      return res(ctx.delay(300), ctx.json(results));
    }
  ),

  rest.get(
    '/api/movies/:id',
    (
      req: RestRequest,
      res: ResponseComposition<Movie | ErrorResponse>,
      ctx: RestContext
    ) => {
      const { id } = req.params;
      const movies = searchData as Movie[];
      const movie = movies.find((m) => String(m.id) === id);

      if (!movie) {
        return res(
          ctx.status(404),
          ctx.json({ error: 'Movie not found' })
        );
      }

      return res(ctx.delay(300), ctx.json(movie));
    }
  )
];
