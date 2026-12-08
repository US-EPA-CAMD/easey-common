import { createLogger, format, transports } from 'winston';

export function serializeError(error: Error) {
  return {
    ...error,
    name: error.name,
    message: error.message,
    stack: error.stack,
    ...('cause' in error ? { cause: error.cause } : {}),
  };
}

export function createJsonConsoleLogger() {
  let errors = new WeakMap<Error, ReturnType<typeof serializeError>>();
  return createLogger({
    level: 'silly',
    format: format.combine(
      format.timestamp(),
      format((info) => {
        errors = new WeakMap();
        return info;
      })(),
      format.json({
        replacer: (_key, value) => {
          if (value instanceof Error) {
            if (!errors.has(value)) {
              errors.set(value, serializeError(value));
            }
            return errors.get(value);
          }
          return typeof value === 'bigint' ? value.toString() : value;
        },
      }),
    ),
    transports: [new transports.Console({ stderrLevels: ['error'] })],
  });
}
