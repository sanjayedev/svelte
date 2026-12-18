import assert from 'node:assert/strict';
import test from 'node:test';
import { preview } from 'vite';

await test('the home page renders both employee statuses', async (t) => {
	const server = await preview({ preview: { host: '127.0.0.1', port: 0 } });
	t.after(() => server.close());

	const url = server.resolvedUrls?.local[0];
	assert.ok(url, 'Missing local preview URL');
	const response = await fetch(url);
	assert.equal(response.status, 200);
	const html = await response.text();
	assert.match(html, />Active</);
	assert.match(html, />Inactive</);
});
