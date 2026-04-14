import { LogLevel } from './types.js';
import type { ILogWriter } from './types.js';
export declare class Logger {
    private writer;
    private minLevel;
    private static LEVEL_MAP;
    constructor(writer?: ILogWriter, minLevel?: LogLevel);
    log(level: LogLevel, message: string): void;
    verbose(msg: string): void;
    info(msg: string): void;
    warning(msg: string): void;
    error(msg: string): void;
}
//# sourceMappingURL=Logger.d.ts.map