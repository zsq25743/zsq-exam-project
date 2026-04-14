export declare enum LogLevel {
    VERBOSE = "verbose",
    INFO = "info",
    WARNING = "warning",
    ERROR = "error"
}
export interface ILogWriter {
    write(level: LogLevel, message: string): void;
}
//# sourceMappingURL=types.d.ts.map