import crypto from 'crypto';

const secret = process.env.SECRET?.toString().trim() || '';
const key = crypto
  .createHash('sha256')
  .update(secret)
  .digest('hex')
  .substring(0, 32);

export function encryptText(text: string): string {
  const initVector = crypto.randomBytes(16);

  const cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(key), initVector);
  let encrypted = cipher.update(text, 'utf-8', 'hex');
  encrypted += cipher.final('hex');

  return initVector.toString('hex') + encrypted;
}

export function decryptText(data: string): string {
  const inInitVector = data.slice(0, 32);
  const encrypted = data.slice(32);
  const decipher = crypto.createDecipheriv(
    'aes-256-cbc',
    Buffer.from(key),
    Buffer.from(inInitVector, 'hex'),
  );

  let decrypted = decipher.update(encrypted, 'hex', 'utf-8');
  decrypted += decipher.final('utf-8');
  return decrypted;
}
