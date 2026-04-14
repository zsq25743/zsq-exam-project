import { LogLevel } from './types.js';
import type { ILogWriter } from './types.js';
export declare class ConsoleWriter implements ILogWriter {
    write(level: LogLevel, message: string): void;
}
export declare class FileWriter implements ILogWriter {
    private filePath;
    constructor(path: string);
    write(level: LogLevel, message: string): void;
}
//# sourceMappingURL=writers.d.ts.map