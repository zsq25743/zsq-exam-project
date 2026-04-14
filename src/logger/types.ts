// 定义日志等级
export enum LogLevel {
  VERBOSE = 'verbose',
  INFO = 'info',
  WARNING = 'warning',
  ERROR = 'error'
}

// 定义写入器接口，这是扩展性的关键
export interface ILogWriter {
  write(level: LogLevel, message: string): void;
}