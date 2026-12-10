import jwt from 'jsonwebtoken';

export const secret = process.env.JWT_SECRET;
if (!secret || secret.length < 32 || secret.startsWith('replace-')) {
  throw new Error('Set JWT_SECRET to a random secret of at least 32 characters.');
}

export function authenticate(req, res, next) {
  const header = req.get('Authorization') || '';
  const parts = header.split(' ');

  try {
    if (parts.length !== 2 || parts[0].toLowerCase() !== 'bearer') {
      throw new Error('Use Bearer followed by a token.');
    }
    const user = jwt.verify(parts[1], secret, { algorithms: ['HS256'] });
    if (typeof user.sub !== 'string' || !user.sub.trim() || !Number.isFinite(user.exp)) {
      throw new Error('Invalid token.');
    }
    req.userId = user.sub;
  } catch {
    return res.status(401).json({ error: 'Missing, invalid, or expired token.' });
  }
  next();
}
