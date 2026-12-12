import { scryptSync, randomBytes } from 'node:crypto';

let password = '';
for await (const chunk of process.stdin) password += chunk;
password = password.replace(/\r?\n$/, '');
if (password.length < 12 || password.length > 512) {
  console.error('Supply a password of 12–512 characters on standard input.');
  process.exitCode = 1;
} else {
  const salt = randomBytes(16);
  console.log('scrypt:' + salt.toString('hex') + ':' + scryptSync(password, salt, 64).toString('hex'));
}
