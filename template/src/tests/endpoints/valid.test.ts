import { AUTH_TEST_TOKEN, SERVER_URL } from '@/config';
import { describe, it } from 'node:test';

// Helper for fetch with auth
async function authedFetch(url: string, options: any = {}) {
  options.headers = {
    ...(options.headers || {}),
    Authorization: AUTH_TEST_TOKEN,
    'Content-Type': 'application/json',
  };
  return fetch(url, options);
}

describe('/valid endpoint', () => {
  let templateId: number | undefined;

  it('should create a template for validation', async () => {
    const templatePayload = {
      name: 'ValidTest',
      content: 'Hi {foo}',
      params: ['foo'],
    };
    const res = await authedFetch(`${SERVER_URL}/api/v1/template`, {
      method: 'POST',
      body: JSON.stringify(templatePayload),
    });
    const json = await res.json() as { data: { id: number }[] };
    templateId = json.data?.[0]?.id;
    if (!res.ok) throw new Error(JSON.stringify(json));
  });

  it('should validate correct params', async () => {
    if (!templateId) throw new Error('No template created');
    const body = { id: templateId, params: { foo: 'bar' } };
    const res = await authedFetch(`${SERVER_URL}/valid`, {
      method: 'POST',
      body: JSON.stringify(body),
    });
    const json = await res.json() as { msg: string };
    if (!res.ok || json.msg !== 'Valid Template') throw new Error(JSON.stringify(json));
  });

  it('should fail with incorrect params', async () => {
    if (!templateId) throw new Error('No template created');
    const body = { id: templateId, params: { wrong: 'bar' } };
    const res = await authedFetch(`${SERVER_URL}/valid`, {
      method: 'POST',
      body: JSON.stringify(body),
    });
    if (res.status !== 400) throw new Error('Should fail for invalid params');
  });

  it('should fail without auth', async () => {
    const res = await fetch(`${SERVER_URL}/valid`, {
      method: 'POST',
      body: JSON.stringify({ id: 1, params: { foo: 'bar' } }),
      headers: { 'Content-Type': 'application/json' },
    });
    if (res.status !== 404 && res.status !== 401) throw new Error('Should fail without auth');
  });
});