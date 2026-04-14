import { LogLevel } from './types.js';
import type { ILogWriter } from './types.js';

// 模拟的原生文件写入函数
function NativeFileWriteSync(filePath: string, buffer: string) {
  console.log(`[File IO ${filePath}] ${buffer}`);
}

// 1. 控制台写入器 (当前使用)
export class ConsoleWriter implements ILogWriter {
  write(level: LogLevel, message: string): void {
    const timestamp = new Date().toISOString();
    // 使用 switch 处理不同颜色的输出 (可选优化)
    switch(level) {
      case LogLevel.ERROR:
        console.error(`[${timestamp}] [${level.toUpperCase()}] ${message}`);
        break;
      case LogLevel.WARNING:
        console.warn(`[${timestamp}] [${level.toUpperCase()}] ${message}`);
        break;
      default:
        console.log(`[${timestamp}] [${level.toUpperCase()}] ${message}`);
    }
  }
}

// 2. 文件写入器 (未来扩展)
export class FileWriter implements ILogWriter {
  private filePath: string;

  constructor(path: string) {
    this.filePath = path;
  }

  write(level: LogLevel, message: string): void {
    const logLine = `[${new Date().toISOString()}] [${level.toUpperCase()}] ${message}`;
    // 这里调用模拟的 IO 函数
    NativeFileWriteSync(this.filePath, logLine);
  }
}