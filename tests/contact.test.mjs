import { test } from 'node:test';
import assert from 'node:assert/strict';
import ts from 'typescript';
import fs from 'node:fs';
import vm from 'node:vm';
function load(file, deps = {}, env = {}) {
  const exports = {};
  const source = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
  vm.runInNewContext(source, { exports, require: key => { if (!(key in deps)) throw Error(`Unexpected dependency ${key}`); return deps[key]; }, process: { env }, console: { error() {} }, Response, Request, URL, TextEncoder });
  return exports;
}
const validation = load('src/lib/enquiry.ts');
const payload = { name: 'Test Buyer', email: 'buyer@example.com', phone: '+91 1234567890', requirements: 'Test requirements', consent: true, enquiryType: 'machine-specific-quote', machineApplication: 'Machine & accessories', quantity: '2', preferredContact: 'email' };
test('validation rejects missing/invalid required fields, spam and excessive data', () => {
  assert.equal(validation.validateEnquiryPayload(payload).ok, true);
  for (const patch of [{ phone: '' }, { requirements: ' ' }, { email: 'bad\r\n@example.com' }, { quantity: '0' }, { quantity: '1.5' }, { preferredContact: 'fax' }, { requirements: 'a'.repeat(4001) }, { consent: false }, { extra: true }]) {
    assert.equal(validation.validateEnquiryPayload({ ...payload, ...patch }).ok, false, JSON.stringify(patch).slice(0,100));
  }
});
function api(env = {}, send = async () => ({ data: { id: 'mock-id' } })) {
  return load('src/app/api/enquiries/route.ts', { '@/lib/enquiry': validation, resend: { Resend: class { emails = { send }; } } }, env);
}
function request(body = payload, headers = {}) {
  return new Request('http://localhost/api/enquiries', { method: 'POST', headers: { 'content-type': 'application/json', 'idempotency-key': '12345678-1234-1234-1234-123456789abc', ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) });
}
test('API rejects bad origin, invalid JSON, honeypot, content type and oversize', async () => {
  const route = api();
  for (const [req, status] of [[request(payload, { origin: 'https://other.example' }),403], [request('{'),400], [request({ ...payload, honeypot: 'bot' }),400], [request(payload, { 'content-type': 'text/plain' }),415], [request('x'.repeat(17000)),413], [request({ ...payload, phone: '' }),400]]) {
    assert.equal((await route.POST(req)).status, status);
  }
});
test('missing provider fails honestly without sending', async () => {
  assert.equal((await api().POST(request())).status, 503);
});
test('provider acceptance, failure and exception; recipient and retry key', async () => {
  const env = { RESEND_API_KEY: 'mock-only', ENQUIRY_FROM_EMAIL: 'sender@example.com', QUOTE_EMAIL: 'quotes@example.com', ENQUIRY_RECIPIENT_EMAIL: 'legacy@example.com' };
  const calls = [];
  const route = api(env, async (...args) => { calls.push(args); return { data: { id: 'mock-id' } }; });
  assert.equal((await route.POST(request())).status, 200);
  assert.equal((await route.POST(request())).status, 200);
  assert.equal(calls[0][0].to, 'quotes@example.com');
  assert.equal(calls[0][0].replyTo, payload.email);
  assert.match(calls[0][0].text, /Quantity: 2/);
  assert.equal(calls[0][1].idempotencyKey, calls[1][1].idempotencyKey);
  assert.equal((await api(env, async () => ({ error: { message: 'secret' } })).POST(request())).status, 502);
  const failure = await api(env, async () => { throw Error('secret'); }).POST(request());
  assert.equal(failure.status, 502);
  assert.doesNotMatch(await failure.text(), /secret/);
});
test('contact links safely encode every current machine, missing WhatsApp stays unavailable', () => {
  const data = load('src/lib/data.ts');
  const links = load('src/lib/contact.ts', { './data': data });
  const contact = { ...links.defaultContact, whatsapp: '+1 (202) 555-0100' };
  assert.equal(links.contactHref('whatsapp', links.defaultContact), '');
  assert.match(links.contactHref('phone', contact), /^tel:\+\d+$/);
  for (const machine of load('src/lib/showcase.ts').RANGE_MACHINES) {
    assert.ok(new URL(links.contactHref('whatsapp', contact, machine.name)).searchParams.get('text').includes(machine.name));
    assert.equal(new URL(links.contactHref('email', contact, machine.name)).searchParams.get('subject'), `Enquiry - ${machine.name}`);
  }
});
