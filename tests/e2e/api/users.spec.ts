import {test, expect} from '@playwright/test';
 
test('should get list of users from API', async ({request}) => {
    //send GET request to the API
    const response = await request.get('https://reqres.in/api/users?page=1');
    //verify status code
    expect(response.status()).toBe(200);
    //verify response body
    const body = await response.json();
    expect(body.page).toBe(1);
    expect(body.data).toHaveLength(6);
    expect(body.data[0]).toHaveProperty('email');
    console.log('Response:', JSON.stringify(body, null, 2));
});

test('should create a new user via API', async ({request}) => {
    //send POST request to the API
    //newUser is the payload for creating a new user
    const newUser = {name: 'John',job: 'Developer' };
    const response = await request.post('https://reqres.in/api/users', {data: newUser});
    expect(response.status()).toBe(201);
    //verify response body
    const body = await response.json();
    expect(body).toHaveProperty('id');
    expect(body.name).toBe(newUser.name);
    expect(body.job).toBe(newUser.job);

    //you can check creation through GET if the API supports it, but with ReqRes you generally cannot rely on the general list endpoint to show newly created users. The better approach is to validate the POST response itself or use a specific GET-by-id endpoint if available.
});

test('should update an existing user via API', async ({request}) => {
    //send PUT request to the API
    const updatedUser = {name: 'John', job: 'Manager' };

    const response = await request.put('https://reqres.in/api/users/2', {data: updatedUser});
    expect(response.status()).toBe(200);
    //verify response body
    const body = await response.json();
    expect(body.name).toBe(updatedUser.name);
    expect(body.job).toBe(updatedUser.job);
    expect(body.updatedAt).toBeTruthy();
});
test('should patch an existing user via API', async ({request}) => {
    //send PATCH request to the API
    const partialUpdate = {name: 'John', job: 'Senior Manager' };

    const response = await request.patch('https://reqres.in/api/users/2', {data: partialUpdate});
    expect(response.status()).toBe(200);
    //verify response body
    const body = await response.json();
    expect(body.name).toBe(partialUpdate.name);
    expect(body.job).toBe(partialUpdate.job);
    //or you can write expect(body.job).toBe('Senior Manager'); to check the job title specifically
    expect(body.updatedAt).toBeTruthy();
});

test('validate status codes', async ({ request }) => {
    // Send a successful GET request to fetch an existing user
    const success = await request.get('https://reqres.in/api/users/2');

    // Check that the server returned HTTP 200 OK
    expect(success.status()).toBe(200);

    // Check that the response is considered successful (2xx status)
    expect(success.ok()).toBeTruthy();

    // Send a GET request for a user ID that does not exist
    const notFound = await request.get('https://reqres.in/api/users/99999');

    // Check that the server returned HTTP 404 Not Found
    expect(notFound.status()).toBe(404);

    // Check that this response is not considered successful
    expect(notFound.ok()).toBeFalsy();

    // Send a POST request to create a new user
    const created = await request.post('https://reqres.in/api/users', {
        data: { name: 'Test', job: 'Tester' }
    });

    // Check that the server returned HTTP 201 Created
    expect(created.status()).toBe(201);
});

test('complete API validation example', async ({ request }) => {

// Arrange
const userId = 2;
// Act
const response = await request.get(`https://reqres.in/api/users/${userId}`);
// Assert - Level 1: Status
expect(response.status()).toBe(200);
expect(response.ok()).toBeTruthy();
// Assert - Level 2: Structure
const body = await response.json();
expect(body).toHaveProperty('data');
expect(body.data).toHaveProperty('id');
expect(body.data).toHaveProperty('email');
expect(body.data).toHaveProperty('first_name');
expect(body.data).toHaveProperty('last_name');
// Assert - Level 3: Values
expect(body.data.id).toBe(userId);
expect(body.data.email).toContain('@');
expect(body.data.first_name).toBeTruthy();
// Assert - Level 4: Business Logic
expect(typeof body.data.id).toBe('number');
expect(body.data.id).toBeGreaterThan(0);
// Assert - Headers
expect(response.headers()['content-type']).toContain('application/json');
});

//exercise 2
test('create a user via POST and verify response', async ({request}) => {
    //send POST request to the API
    //newUser is the payload for creating a new user
    const newUser = {name: 'Test Student',job: 'Playwright Learner' };
    const response = await request.post('https://reqres.in/api/users', {data: newUser});
    expect(response.status()).toBe(201);
    //verify response body
    const body = await response.json();
    expect(body).toHaveProperty('id');
    expect(body.id).toBeTruthy();
    expect(typeof body.id).toBe('string');
    expect(body.createdAt).toBeTruthy();
    expect(body.name).toBe(newUser.name);
    expect(body.job).toBe(newUser.job);

    //you can check creation through GET if the API supports it, but with ReqRes you generally cannot rely on the general list endpoint to show newly created users. The better approach is to validate the POST response itself or use a specific GET-by-id endpoint if available.
});


test('full CRUD lifecycle', async ({ request }) => {
// CREATE
const createResponse = await request.post('https://reqres.in/api/users', {
data: { name: 'CRUD User', job: 'Junior Tester' }
});
expect(createResponse.status()).toBe(201);
const created = await createResponse.json();
expect(created.name).toBe('CRUD User');
const userId = created.id;


// UPDATE
const updateResponse = await request.put(`https://reqres.in/api/users/${userId}`, {
data: { name: 'CRUD User', job: 'Senior Tester' }
});
expect(updateResponse.status()).toBe(200);
const updated = await updateResponse.json();
expect(updated.job).toBe('Senior Tester');


// DELETE
const deleteResponse = await request.delete(`https://reqres.in/api/users/${userId}`);
expect(deleteResponse.status()).toBe(204);
});
