import { Logger as NestLogger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Logger } from './Logger.service';
import { createJsonConsoleLogger, serializeError } from './json-logger';

// Load before application modules so startup and legacy console output are JSON too.
NestLogger.overrideLogger(new Logger(new ConfigService()));

const logger = createJsonConsoleLogger();
const levels = {
  log: 'info',
  info: 'info',
  warn: 'warn',
  error: 'error',
  debug: 'debug',
  trace: 'debug',
};

for (const method of Object.keys(levels)) {
  console[method] = (...messages: any[]) => {
    const message = messages[0];
    logger.log(levels[method], {
      ...(message instanceof Error ? serializeError(message) : {}),
      message: message instanceof Error ? message.message : message,
      ...(messages.length > 1 ? { data: messages.slice(1) } : {}),
      ...(method === 'trace' ? { stack: new Error().stack } : {}),
    });
  };
}
