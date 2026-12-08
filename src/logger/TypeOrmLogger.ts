import { AbstractLogger, LogLevel, LogMessage, QueryRunner } from 'typeorm';
import { createJsonConsoleLogger, serializeError } from './json-logger';

export class TypeOrmLogger extends AbstractLogger {
  private readonly logger = createJsonConsoleLogger();

  logQueryError(
    error: string | Error,
    query: string,
    parameters?: any[],
    _queryRunner?: QueryRunner,
  ) {
    if (!this.isLogEnabledFor('query-error')) {
      return;
    }
    this.logger.error({
      ...(error instanceof Error ? serializeError(error) : {}),
      context: 'TypeORM',
      message: error instanceof Error ? error.message : error,
      query,
      parameters,
    });
  }

  protected writeLog(
    level: LogLevel,
    logMessage: LogMessage | string | number | (LogMessage | string | number)[],
  ) {
    const messages = this.prepareLogMessages(logMessage, {
      highlightSql: false,
    });
    this.logger.log(level === 'error' || level === 'warn' ? level : 'info', {
      context: 'TypeORM',
      message: messages
        .map(({ prefix, message }) => `${prefix ? `${prefix} ` : ''}${message}`)
        .join('\n'),
      data: messages,
    });
  }
}
