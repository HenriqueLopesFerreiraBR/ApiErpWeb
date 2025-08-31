import jwt from 'jsonwebtoken';

export function generateToken(id: number, role: string): string {
  const secret = process.env.JWT_SECRET || 'default_secret';
  const expiresIn = process.env.JWT_EXPIRES || '1d';

  return jwt.sign({ id, role }, secret, {
    expiresIn: expiresIn as jwt.SignOptions['expiresIn'],
  });
}
