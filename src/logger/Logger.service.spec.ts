import { ConsoleLogger, Logger as NestLogger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Logger } from './Logger.service';
import { TypeOrmLogger } from './TypeOrmLogger';

describe('JSON application logging', () => {
  let output: string[];

  beforeEach(() => {
    output = [];
    for (const stream of [process.stdout, process.stderr]) {
      jest.spyOn(stream, 'write').mockImplementation((chunk: any) => {
        output.push(chunk.toString());
        return true;
      });
    }
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  const entries = (output: string[]) =>
    output.map((line) => {
      expect(line.split('\n')).toHaveLength(2);
      return JSON.parse(line);
    });

  it('emits one error with its stack, context and exception metadata', () => {
    const logger = new Logger(
      new ConfigService({ app: { env: 'production' } }),
    );
    const stack = 'Error: failed\n    at example ("quoted"\\file.ts:1:1)';

    logger.error('failed\nagain', stack, '/example', {
      errorId: 'error-123',
      statusCode: 500,
    });

    expect(entries(output)).toEqual([
      expect.objectContaining({
        level: 'error',
        message: 'failed\nagain',
        stack,
        context: '/example',
        errorId: 'error-123',
        statusCode: 500,
        timestamp: expect.any(String),
      }),
    ]);
  });

  it('uses JSON for every logger level without double-encoding objects', () => {
    const logger = new Logger(
      new ConfigService({
        app: { env: 'test', enableDebug: true, enableAuditLog: true },
      }),
    );
    logger.setLogLevels(['log', 'error', 'warn', 'debug', 'verbose', 'fatal']);
    logger.setContext('Example');

    logger.log('first\nsecond');
    logger.info({ count: 2 });
    logger.warn('warning');
    logger.debug('debug');
    logger.verbose('verbose');
    logger.fatal('fatal');
    logger.auditLog({ eventName: 'Export', moreInfo: { count: 2 } });

    const logs = entries(output);
    expect(logs).toHaveLength(7);
    expect(logs.map((entry) => entry.level)).toEqual([
      'info',
      'info',
      'warn',
      'debug',
      'verbose',
      'error',
      'info',
    ]);
    expect(logs[1]).toMatchObject({
      message: { count: 2 },
      context: 'Example',
    });
    expect(logs[6]).toMatchObject({
      eventName: 'Export',
      moreInfo: { count: 2 },
    });
  });

  it('retains the debug and audit logging switches', () => {
    const logger = new Logger(
      new ConfigService({ app: { env: 'production', enableDebug: false } }),
    );
    logger.debug('disabled');
    logger.auditLog({ eventName: 'disabled' });

    expect(output).toEqual([]);
  });

  it('preserves an Error passed directly to the logger', () => {
    const logger = new Logger(new ConfigService());
    const cause = new Error('inner failure');
    const error = Object.assign(new Error('failure'), { cause, code: '42P01' });
    logger.error(error);

    expect(entries(output)).toEqual([
      expect.objectContaining({
        message: error.message,
        stack: error.stack,
        code: '42P01',
        cause: expect.objectContaining({
          message: cause.message,
          stack: cause.stack,
        }),
      }),
    ]);
  });

  it('keeps a failed SQL query and its error in one uncolored JSON entry', () => {
    const logger = new TypeOrmLogger(['query', 'error']);
    const error = new Error('database\nfailure');
    logger.logQueryError(error, 'SELECT *\nFROM example WHERE id = $1', [42]);

    const logs = entries(output);
    expect(logs).toHaveLength(1);
    expect(logs[0]).toMatchObject({
      level: 'error',
      context: 'TypeORM',
      query: 'SELECT *\nFROM example WHERE id = $1',
      parameters: [42],
      message: error.message,
      stack: error.stack,
    });
    expect(output[0]).not.toContain('\\u001b');
  });

  it('handles circular error causes and preserves reused errors on later events', () => {
    const logger = new Logger(new ConfigService());
    const error: Error & { cause?: Error } = new Error('circular failure');
    error.cause = error;

    logger.error(error);
    logger.error(error);

    const logs = entries(output);
    expect(logs).toHaveLength(2);
    for (const log of logs) {
      expect(log).toMatchObject({
        message: error.message,
        stack: error.stack,
        cause: {
          message: error.message,
          stack: error.stack,
          cause: '[Circular]',
        },
      });
    }
  });

  it('honors TypeORM logging filters', () => {
    const logger = new TypeOrmLogger(false);
    logger.logQuery('SELECT 1');
    logger.logQueryError(new Error('disabled'), 'SELECT 1');

    expect(output).toEqual([]);
  });

  it('emits queries and combines slow-query details into a single warning', () => {
    const logger = new TypeOrmLogger(['query']);
    logger.logQuery('SELECT 1');
    logger.logQuerySlow(125, 'SELECT\n$1', [42]);

    const logs = entries(output);
    expect(logs).toHaveLength(2);
    expect(logs[0]).toMatchObject({ level: 'info', context: 'TypeORM' });
    expect(logs[1]).toMatchObject({
      level: 'warn',
      data: [
        expect.objectContaining({
          parameters: [42],
          additionalInfo: { time: 125 },
        }),
        expect.objectContaining({ message: 125 }),
      ],
    });
  });

  it('captures legacy console and Nest startup errors as complete JSON events', () => {
    const methods = ['log', 'info', 'warn', 'error', 'debug', 'trace'];
    const originalConsole = Object.fromEntries(
      methods.map((method) => [method, console[method]]),
    );
    const error = new Error('outer\nfailure');
    const details: any = { error, id: BigInt('9007199254740993') };
    details.self = details;

    try {
      require('./register');
      console.error('Unhandled Promise Rejection', details);
      new NestLogger('Bootstrap').error('startup failed', error.stack);

      const logs = entries(output);
      expect(logs).toHaveLength(2);
      expect(logs[0]).toMatchObject({
        level: 'error',
        message: 'Unhandled Promise Rejection',
        data: [
          {
            error: { message: error.message, stack: error.stack },
            id: '9007199254740993',
          },
        ],
      });
      expect(logs[1]).toMatchObject({
        level: 'error',
        message: 'startup failed',
        stack: error.stack,
        context: 'Bootstrap',
      });
    } finally {
      Object.assign(console, originalConsole);
      NestLogger.overrideLogger(new ConsoleLogger());
    }
  });
});
