import { LogLevel } from './types.js';
// 模拟的原生文件写入函数
function NativeFileWriteSync(filePath, buffer) {
    console.log(`[File IO ${filePath}] ${buffer}`);
}
// 1. 控制台写入器 (当前使用)
export class ConsoleWriter {
    write(level, message) {
        const timestamp = new Date().toISOString();
        // 使用 switch 处理不同颜色的输出 (可选优化)
        switch (level) {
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
export class FileWriter {
    filePath;
    constructor(path) {
        this.filePath = path;
    }
    write(level, message) {
        const logLine = `[${new Date().toISOString()}] [${level.toUpperCase()}] ${message}`;
        // 这里调用模拟的 IO 函数
        NativeFileWriteSync(this.filePath, logLine);
    }
}
//# sourceMappingURL=writers.js.map