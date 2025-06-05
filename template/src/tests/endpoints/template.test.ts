import { AUTH_TEST_TOKEN, SERVER_URL } from '@/config';
import { describe, it } from 'node:test'

const templatePayload = {
    name: 'Test Template',
    content: 'Hello, {name}!',
    params: ['name']
};

let createdId: number | undefined;

// Helper for fetch with auth
async function authedFetch(url: string, options: any = {}) {
    options.headers = {
        ...(options.headers || {}),
        Authorization: AUTH_TEST_TOKEN,
        'Content-Type': 'application/json',
    };
    return fetch(url, options);
}

describe('CRUD /api/v1/template', () => {
    it('should create a template', async () => {
        const res = await authedFetch(`${SERVER_URL}/api/v1/template`, {
            method: 'POST',
            body: JSON.stringify(templatePayload),
        });
        const json = await res.json() as { data: { id: number }[] };
        createdId = json.data?.[0]?.id;
        if (!res.ok) throw new Error(JSON.stringify(json));
    });

    it('should get the created template', async () => {
        if (!createdId) throw new Error('No template created');
        const res = await authedFetch(`${SERVER_URL}/api/v1/template?id=${createdId}`);
        const json = await res.json() as { data: { id: number }[] };
        if (!res.ok) throw new Error(JSON.stringify(json));
    });

    it('should update the template', async () => {
        if (!createdId) throw new Error('No template created');
        const updatePayload = { ...templatePayload, name: 'Updated Template' };
        const res = await authedFetch(`${SERVER_URL}/api/v1/template?id=${createdId}`, {
            method: 'PUT',
            body: JSON.stringify(updatePayload),
        });
        const json = await res.json() as { data: { id: number }[] };
        if (!res.ok) throw new Error(JSON.stringify(json));
    });

    it('should delete the template', async () => {
        if (!createdId) throw new Error('No template created');
        const res = await authedFetch(`${SERVER_URL}/api/v1/template?id=${createdId}`, {
            method: 'DELETE',
        });
        const json = await res.json() as { data: { id: number }[] };
        if (!res.ok) throw new Error(JSON.stringify(json));
    });

    it('should fail to get deleted template', async () => {
        if (!createdId) throw new Error('No template created');
        const res = await authedFetch(`${SERVER_URL}/api/v1/template?id=${createdId}`);
        if (res.status !== 404) throw new Error('Should return 404 for deleted template');
    });

    it('should fail without auth', async () => {
        const res = await fetch(`${SERVER_URL}/api/v1/template`);
        if (res.status !== 404 && res.status !== 401) throw new Error('Should fail without auth');
    });
});
