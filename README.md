# TypeScript Logger System

一个轻量级、可扩展的日志记录系统。

## 📋 设计理念

本系统采用**依赖倒置原则**设计，旨在将“日志逻辑”与“日志输出方式”解耦。

1.  **核心类 (`Logger`)**：负责处理日志级别判断、时间戳格式化等逻辑。
2.  **写入接口 (`IWriter`)**：定义了所有写入器必须遵循的标准。
3.  **具体实现 (`ConsoleWriter`)**：当前实现了控制台输出。

**优势**：未来如果需要支持“写入文件”或“发送网络请求”，只需新增一个类实现 `IWriter` 接口即可，无需修改 `Logger` 核心代码。

## 🚀 使用示例

```typescript
import { Logger, LogLevel } from './src';

// 实例化 Logger (当前默认为 Console 输出)
const logger = new Logger();

// 设置日志级别 (例如：只显示 info 及以上级别)
logger.setMinLevel(LogLevel.Info);

logger.verbose("这条消息不会显示，因为级别低于 Info");
logger.info("应用启动成功");
logger.warning("这是一个警告");
logger.error("发生了一个错误");