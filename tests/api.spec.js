const { test, expect } = require('@playwright/test');

test('GET a single post', async ({ request }) => {
  const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

  expect(response.status()).toBe(200);
  expect(response.ok()).toBeTruthy();

  const body = await response.json();
  console.log(body);
  expect(body.id).toBe(1);
});

test('POST creates a new post', async ({ request }) => {
  const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
    data: {
      title: 'My first post',
      body: 'Hello from Playwright',
      userId: 1,
    },
  });

  expect(response.status()).toBe(201);

  const body = await response.json();
  console.log(body);
  expect(body.title).toBe('My first post');
  expect(body.id).toBeDefined();
});

test('PUT updates a post', async ({ request }) => {
  const response = await request.put('https://jsonplaceholder.typicode.com/posts/1', {
    data: {
      id: 1,
      title: 'Updated title',
      body: 'Updated body',
      userId: 1,
    },
  });

  expect(response.status()).toBe(200);

  const body = await response.json();
  expect(body.title).toBe('Updated title');
});

test('DELETE removes a post', async ({ request }) => {
  const response = await request.delete('https://jsonplaceholder.typicode.com/posts/1');

  expect(response.status()).toBe(200);
});


test('API check, then UI check', async ({ page, request }) => {
  const response = await request.get('https://www.saucedemo.com');
  expect(response.ok()).toBeTruthy();

  await page.goto('https://www.saucedemo.com');
  await expect(page).toHaveTitle('Swag Labs');
});