import { Logger, LogLevel } from './logger/index.js';
// 1. 创建 Logger 实例（默认使用 ConsoleWriter）
const logger = new Logger();
// 2. 调用不同等级的日志
logger.verbose("详细调试信息");
logger.info("应用启动成功");
logger.warning("这是一个警告");
logger.error("发生了一个错误");
//# sourceMappingURL=demo.js.map