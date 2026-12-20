import {test} from 'node:test';
import assert from 'node:assert/strict';
import {EventEmitter} from 'node:events';
import {browserCommand, offerToOpen} from '../server/open-browser.mjs';

test('browserCommand picks the right launcher per platform and rejects odd URLs', () => {
  assert.deepEqual(browserCommand('win32', 'http://127.0.0.1:8803'), {command: 'cmd', args: ['/c', 'start', '""', 'http://127.0.0.1:8803']});
  assert.equal(browserCommand('darwin', 'http://127.0.0.1:8803').command, 'open');
  assert.equal(browserCommand('linux', 'http://127.0.0.1:8803').command, 'xdg-open');
  for (const bad of ['file:///etc/passwd', 'javascript:alert(1)', 'http://x" & calc', 'http://a b']) assert.throws(() => browserCommand('win32', bad), /url/);
});

function fakeTerminal(isTTY) {
  const stdin = Object.assign(new EventEmitter(), {isTTY, raw: null, setRawMode(value) { this.raw = value; }, resume() {}, pause() { this.paused = true; }, setEncoding() {}});
  return stdin;
}

test('offerToOpen is inactive without a terminal', () => {
  const stdin = fakeTerminal(false);
  assert.equal(offerToOpen('http://127.0.0.1:1', {stdin, open: async () => assert.fail('must not open')}), false);
  assert.equal(stdin.raw, null);
});

test('in a terminal, O opens the URL, other keys do nothing, Ctrl+C quits and restores the terminal', async () => {
  const stdin = fakeTerminal(true), opened = [], logs = [];
  let exited = false;
  assert.equal(offerToOpen('http://127.0.0.1:1', {stdin, open: async url => { opened.push(url); return true; }, log: message => logs.push(message), exit: () => { exited = true; }}), true);
  assert.equal(stdin.raw, true);
  stdin.emit('data', 'x'); stdin.emit('data', 'O');
  await new Promise(resolve => setImmediate(resolve));
  assert.deepEqual(opened, ['http://127.0.0.1:1']);
  assert.deepEqual(logs, ['Opened in your default browser.']);
  stdin.emit('data', '\u0003');
  assert.equal(exited, true);
  assert.equal(stdin.raw, false);
  assert.equal(stdin.paused, true);
});
