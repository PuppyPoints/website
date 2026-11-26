import { Request, Response } from 'express';

export default async function register(req: Request, res: Response): Promise<void> {
  try {
    switch (req.method.toUpperCase()) {
      case 'GET':
        res.render('register');
        break;
      case 'POST': {
        console.log(req.body);
        res.sendStatus(200);
        break;
      }
      default:
        res.sendStatus(405); // method not found
        break;
    }
  } catch (e) {
    console.error(e);
    res.sendStatus(500);
  }
}
