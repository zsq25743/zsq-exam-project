import { LogLevel } from './types.js';
import { ConsoleWriter } from './writers.js';
export class Logger {
    writer;
    minLevel;
    // 定义日志等级权重，用于过滤
    static LEVEL_MAP = {
        [LogLevel.VERBOSE]: 0,
        [LogLevel.INFO]: 1,
        [LogLevel.WARNING]: 2,
        [LogLevel.ERROR]: 3
    };
    constructor(writer = new ConsoleWriter(), minLevel = LogLevel.VERBOSE) {
        this.writer = writer;
        this.minLevel = minLevel;
    }
    // 统一接口
    log(level, message) {
        // 简单的等级过滤逻辑
        if (Logger.LEVEL_MAP[level] >= Logger.LEVEL_MAP[this.minLevel]) {
            // 序列化数据（题目要求支持对象）
            const content = typeof message === 'object' ? JSON.stringify(message) : message;
            this.writer.write(level, content);
        }
    }
    // 便捷方法
    verbose(msg) { this.log(LogLevel.VERBOSE, msg); }
    info(msg) { this.log(LogLevel.INFO, msg); }
    warning(msg) { this.log(LogLevel.WARNING, msg); }
    error(msg) { this.log(LogLevel.ERROR, msg); }
}
//# sourceMappingURL=Logger.js.map