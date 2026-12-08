import { ConsoleLogger, Injectable, LogLevel, Scope } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createJsonConsoleLogger, serializeError } from './json-logger';
const { createLogger, format, transports } = require('winston');

@Injectable({ scope: Scope.TRANSIENT })
export class Logger extends ConsoleLogger {
  private consoleLogInstance: ReturnType<typeof createLogger>;
  private fileLogInstance: ReturnType<typeof createLogger>;
  private isDevelopment = false;

  constructor(private readonly configService: ConfigService) {
    super({
      json: configService.get<string>('app.env') !== 'local-dev',
      colors: configService.get<string>('app.env') === 'local-dev',
    });

    const { combine, json, metadata, timestamp } = format;

    this.consoleLogInstance = createJsonConsoleLogger();

    if (this.configService.get<string>('app.env') === 'local-dev') {
      this.isDevelopment = true;
      const logFile = this.configService.get<string>('app.logFile');
      const logFileLevel = this.configService.get<string>('app.logFileLevel');
      if (logFile) {
        // Only initialize the file logger in the local environment if the log file is provided.
        this.fileLogInstance = createLogger({
          format: combine(
            format((info) => {
              info.level = info.level.toUpperCase();
              return info;
            })(),
            metadata(),
            json(),
            timestamp({ format: 'MM/DD/YYYY h:m:s A' }),
          ),
          transports: [
            new transports.File({
              filename: logFile,
              lazy: true,
              ...(logFileLevel ? { level: logFileLevel } : {}),
            }),
          ],
        });
      }
    }

    // Filter the log levels based on the environment.
    const levels: LogLevel[] = ['log', 'error'];
    if (this.configService.get<string>('app.enableDebug')) {
      levels.push('debug');
    }
    if (this.isDevelopment) {
      levels.push('verbose', 'warn');
    }
    this.setLogLevels(levels);
  }

  debug(message: any, ...optionalParams: [...any, string?]) {
    super.debug(message, ...optionalParams);
    if (this.fileLogInstance) {
      this.fileLogInstance.debug(message, {
        ...(this.context ? { context: this.context } : {}),
        ...(optionalParams.length ? { data: optionalParams } : {}),
      });
    }
  }

  error(message: any, stack?: string, context?: string, args?: object) {
    if (this.isDevelopment) {
      super.error(message, stack, context);
    } else if (this.isLevelEnabled('error')) {
      this.consoleLogInstance.error({
        ...(message instanceof Error ? serializeError(message) : {}),
        ...args,
        message: message instanceof Error ? message.message : message,
        ...(context || this.context
          ? { context: context || this.context }
          : {}),
        ...(stack ? { stack } : {}),
      });
    }
  }

  info(message: any, ...optionalParams: [...any, string?]) {
    super.log(message, ...optionalParams);
  }

  auditLog(message: any, ...optionalParams: [...any, string?]) {
    if (this.configService.get<boolean>('app.enableAuditLog')) {
      this.consoleLogInstance.log('info', {
        ...(message && typeof message === 'object' ? message : { message }),
        ...(this.context ? { context: this.context } : {}),
        ...(optionalParams.length ? { data: optionalParams } : {}),
      });
    }
  }

  protected printMessages(
    messages: any[],
    context = '',
    logLevel: LogLevel = 'log',
    writeStreamType?: 'stdout' | 'stderr',
    errorStack?: string,
  ) {
    if (this.isDevelopment) {
      super.printMessages(
        messages,
        context,
        logLevel,
        writeStreamType,
        errorStack,
      );
      return;
    }

    const message = messages[0];
    this.consoleLogInstance.log(
      logLevel === 'log' ? 'info' : logLevel === 'fatal' ? 'error' : logLevel,
      {
        ...(message instanceof Error ? serializeError(message) : {}),
        message: message instanceof Error ? message.message : message,
        ...(messages.length > 1 ? { data: messages.slice(1) } : {}),
        ...(context ? { context } : {}),
        ...(errorStack ? { stack: errorStack } : {}),
      },
    );
  }
}
