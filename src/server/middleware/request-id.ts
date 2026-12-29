import { randomUUID } from 'node:crypto';

import type { RequestHandler, Response } from 'express';

/** Always made here. A value sent by the client is ignored, so it can't forge log entries. */
export const requestId: RequestHandler = (_request, response, next) => {
  const id = randomUUID();
  response.locals['requestId'] = id;
  response.setHeader('X-Request-Id', id);
  next();
};

export function getRequestId(response: Response): string {
  return String(response.locals['requestId']);
}
