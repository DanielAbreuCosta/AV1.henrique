const request = require('supertest');
const app = require('../src/server');
const store = require('../src/tasks/tasks.store');

beforeEach(() => {
  store.clear();
});

describe('Tasks API', () => {
  test('GET / returns health', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ ok: true });
  });

  test('POST /tasks creates a task and GET /tasks returns it', async () => {
    const res = await request(app).post('/tasks').send({ title: 'Test' });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('id');

    const list = await request(app).get('/tasks');
    expect(list.statusCode).toBe(200);
    expect(list.body.length).toBe(1);
    expect(list.body[0].title).toBe('Test');
  });

  test('GET /tasks/:id 404 for missing', async () => {
    const res = await request(app).get('/tasks/not-found');
    expect(res.statusCode).toBe(404);
  });

  test('PUT /tasks/:id updates a task', async () => {
    const create = await request(app).post('/tasks').send({ title: 'Old' });
    const id = create.body.id;
    const up = await request(app).put(`/tasks/${id}`).send({ title: 'New', completed: true });
    expect(up.statusCode).toBe(200);
    expect(up.body.title).toBe('New');
    expect(up.body.completed).toBe(true);
  });

  test('DELETE /tasks/:id removes a task', async () => {
    const create = await request(app).post('/tasks').send({ title: 'To Delete' });
    const id = create.body.id;
    const del = await request(app).delete(`/tasks/${id}`);
    expect(del.statusCode).toBe(204);
    const get = await request(app).get(`/tasks/${id}`);
    expect(get.statusCode).toBe(404);
  });
});
