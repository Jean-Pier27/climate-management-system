import { IncomingMessage } from 'http';

const logger = (req: IncomingMessage): void => {
  console.log(
    `[${new Date().toISOString()}] ${req.method} ${req.url}`
  );
};

export default logger;