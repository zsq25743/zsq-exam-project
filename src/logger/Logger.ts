import { LogLevel } from './types.js';
import type { ILogWriter } from './types.js';
import { ConsoleWriter } from './writers.js';

export class Logger {
  private writer: ILogWriter;
  private minLevel: LogLevel;

  // 定义日志等级权重，用于过滤
  private static LEVEL_MAP = {
    [LogLevel.VERBOSE]: 0,
    [LogLevel.INFO]: 1,
    [LogLevel.WARNING]: 2,
    [LogLevel.ERROR]: 3
  };

  constructor(writer: ILogWriter = new ConsoleWriter(), minLevel: LogLevel = LogLevel.VERBOSE) {
    this.writer = writer;
    this.minLevel = minLevel;
  }

  // 统一接口
  public log(level: LogLevel, message: string): void {
    // 简单的等级过滤逻辑
    if (Logger.LEVEL_MAP[level] >= Logger.LEVEL_MAP[this.minLevel]) {
      // 序列化数据（题目要求支持对象）
      const content = typeof message === 'object' ? JSON.stringify(message) : message;
      this.writer.write(level, content);
    }
  }

  // 便捷方法
  verbose(msg: string) { this.log(LogLevel.VERBOSE, msg); }
  info(msg: string) { this.log(LogLevel.INFO, msg); }
  warning(msg: string) { this.log(LogLevel.WARNING, msg); }
  error(msg: string) { this.log(LogLevel.ERROR, msg); }
}