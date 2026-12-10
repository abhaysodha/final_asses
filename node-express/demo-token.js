import jwt from 'jsonwebtoken';
import { secret } from './src/auth.js';

const userId = process.argv[2];
if (!userId?.trim()) throw new Error('Usage: npm run token -- USER_ID');
console.log(jwt.sign({}, secret, { algorithm: 'HS256', subject: userId, expiresIn: '1h' }));


