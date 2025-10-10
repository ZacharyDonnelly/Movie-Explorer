import { rest } from 'msw';
import { setupServer } from 'msw/node';
import { handlers } from './handlers';
import trendingData from './data/trending.json';
import searchData from './data/movies.json';

const server = setupServer(...handlers);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('API handlers', () => {
  test('GET /api/movies/trending returns movies in trending file', async () => {
    const res = await fetch('/api/movies/trending');
    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data).toEqual(trendingData);
  });

  test('GET /api/movies/search returns filtered movies base upon search query', async () => {
    const query = 'a'; 
    const res = await fetch(`/api/movies/search?q=${query}`);

    expect(res.status).toBe(200);
    const data = await res.json();

    const expected = searchData.filter((movie) =>
      movie.title.toLowerCase().startsWith(query.toLowerCase())
    );

    expect(data).toEqual(expected);
  });

  test('GET /api/movies/search sometimes returns 500 error', async () => {
    server.use(
      rest.get('/api/movies/search', (req, res, ctx) => {
        return res(ctx.status(500), ctx.json({ error: 'Random error occurred' }));
      })
    );

    const res = await fetch('/api/movies/search?q=anything');
    expect(res.status).toBe(500);

    const data = await res.json();
    expect(data).toHaveProperty('error', 'Random error occurred');
  });

  test('GET /api/movies/:id returns movie by id', async () => {
    const movie = searchData[0];
    const res = await fetch(`/api/movies/${movie.id}`);

    expect(res.status).toBe(200);

    const data = await res.json();
    expect(data).toEqual(movie);
  });

  test('GET /api/movies/:id returns 404 if movie not found', async () => {
    const res = await fetch('/api/movies/unknown-id');
    expect(res.status).toBe(404);
    
    const data = await res.json();
    expect(data).toHaveProperty('error', 'Movie not found');
  });
});
