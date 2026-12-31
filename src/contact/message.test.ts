import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createLimiter, readMessage } from './message.ts';

const body = { name: ' Ana  Souza ', email: 'ana@empresa.com', text: 'Oi, Wesley.' };

test('aceita a mensagem e tira espaço sobrando', () => {
  assert.deepEqual(readMessage(body), { message: { name: 'Ana Souza', email: 'ana@empresa.com', text: 'Oi, Wesley.' } });
});

test('quebra de linha no nome não vira cabeçalho novo no e-mail', () => {
  const reading = readMessage({ ...body, name: 'Ana\r\nBcc: todos@empresa.com' });
  assert.ok('message' in reading && !/[\r\n]/.test(reading.message.name));
});

test('recusa e-mail inválido, campo vazio, texto enorme e corpo estranho', () => {
  for (const wrong of [
    { ...body, email: 'ana@empresa' },
    { ...body, email: 'ana@empresa.com, outra@empresa.com' },
    { ...body, email: 'ana@empresa.com\r\nBcc: x@y.com' },
    { ...body, name: '' },
    { ...body, text: 'a'.repeat(3001) },
    { ...body, text: 42 },
    null,
    'texto',
  ]) {
    assert.ok('problem' in readMessage(wrong), JSON.stringify(wrong)?.slice(0, 60));
  }
});

test('campo que só robô preenche cai na armadilha', () => {
  assert.deepEqual(readMessage({ ...body, site: 'https://spam.com' }), { trap: true });
});

test('limita por endereço e libera depois do prazo', () => {
  let clock = 0;
  const allow = createLimiter(2, 1000, () => clock);
  assert.deepEqual([allow('a'), allow('a'), allow('a'), allow('b')], [true, true, false, true]);
  clock = 1001;
  assert.equal(allow('a'), true);
});
