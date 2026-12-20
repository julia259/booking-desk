// Opens a URL in the default browser. No dependencies; arguments are passed without a shell.
import {spawn} from 'node:child_process';

/** Returns {command, args} that open `url` on the given platform. Only http(s) URLs are accepted. */
export function browserCommand(platform, url) {
  if (!/^https?:\/\/[^\s"'<>^&|]+$/.test(url)) throw new Error('url');
  if (platform === 'win32') return {command: 'cmd', args: ['/c', 'start', '""', url]};
  if (platform === 'darwin') return {command: 'open', args: [url]};
  return {command: 'xdg-open', args: [url]};
}

/** Starts the browser and resolves to true if it launched, false if the command is missing or failed. */
export function openBrowser(url, platform = process.platform) {
  return new Promise(resolve => {
    let command;
    try { command = browserCommand(platform, url); } catch { resolve(false); return; }
    const child = spawn(command.command, command.args, {stdio: 'ignore', detached: true, windowsVerbatimArguments: platform === 'win32'});
    child.once('error', () => resolve(false));
    child.once('spawn', () => { child.unref(); resolve(true); });
  });
}

/**
 * In an interactive terminal, press O to open the URL; Ctrl+C is turned back into SIGINT so the app's own shutdown code runs.
 * Does nothing when stdin is not a terminal (service, pipe, CI). Returns true if the key handler was installed.
 */
export function offerToOpen(url, {stdin = process.stdin, log = console.log, open = openBrowser, exit = () => process.kill(process.pid, 'SIGINT')} = {}) {
  if (!stdin.isTTY || typeof stdin.setRawMode !== 'function') return false;
  stdin.setRawMode(true);
  stdin.resume();
  stdin.setEncoding('utf8');
  stdin.on('data', key => {
    if (key === '\u0003') { stdin.setRawMode(false); stdin.pause(); exit(); return; }
    if (/^[oOщЩ]$/.test(key)) open(url).then(ok => log(ok ? 'Opened in your default browser.' : `Cannot open a browser. Open ${url} yourself.`));
  });
  return true;
}
