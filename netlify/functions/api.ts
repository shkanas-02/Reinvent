import serverless from 'serverless-http';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createApiApp } from '../../server/api.ts';

const wrapper = express();

wrapper.use((req: Request, _res: Response, next: NextFunction) => {
  if (req.url.startsWith('/.netlify/functions/api')) {
    const stripped = req.url.slice('/.netlify/functions/api'.length);
    const suffix = stripped ? (stripped.startsWith('/') ? stripped : `/${stripped}`) : '';
    req.url = `/api${suffix}`;
  }
  next();
});

wrapper.use(createApiApp());

export const handler = serverless(wrapper);
