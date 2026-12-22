# Harness Bus — DeepSeek Harness Plugin (Moved to Main Repository)

> **Notice / 迁移说明**：本插件源码已收编至主仓库统一维护：**https://github.com/leaveWhite9088/harness-bus/tree/main/integrations/dsh**（本仓库已归档为只读）。
>
> npm 包名保持不变：`@leavewhite9088/dsh-plugin-harness-bus`，后续新版本将直接由主仓库发布，原有安装方式继续有效：
>
> ```bash
> dsh plugin --profile web add @leavewhite9088/dsh-plugin-harness-bus
> ```

---

[中文](#中文说明) | [English](#english)

Official thin **DeepSeek Harness (DSH)** plugin bundle for [**Harness Bus (`@leavewhite9088/harness-bus`)**](https://github.com/leaveWhite9088/harness-bus).

> Full documentation, supported CLI matrix, dashboard guide, and issue tracker live in the main repository:
> **https://github.com/leaveWhite9088/harness-bus**

---

<a id="中文说明"></a>
## 中文说明

本仓库是 [Harness Bus](https://github.com/leaveWhite9088/harness-bus) 面向 **DeepSeek Harness (DSH)** 的官方极薄插件壳子：
- **零重复业务**：通过正式 `dependencies` 直接拉取主包 `@leavewhite9088/harness-bus`，复用同一套 `~/.harness-bus` 本地守护进程与数据目录。
- **装完即用**：自动向 DSH 注册官方 `harness-bus` 技能（不覆盖用户自定义技能），并向 DSH 终端工具注入主程序路径环境变量 `DSH_HARNESS_BUS_CLI`，即使未全局安装 `hbus` 也能直接使用。
- **透明安全**：纯明文 ESM，无安装期脚本（无 `preinstall` / `postinstall` / `prepare`），无构建步骤，无混淆代码，无子进程或网络后门。

### 安装方式

支持 **GitHub 直装** 或 **npm 安装**（将 `web` 替换为你使用的 profile，如 `tui`、`desktop`）：

**方式 1：通过 GitHub 安装**

```bash
dsh plugin --profile web add github:leaveWhite9088/dsh-plugin-harness-bus
```

**方式 2：通过 npm 安装**

```bash
dsh plugin --profile web add @leavewhite9088/dsh-plugin-harness-bus
```

安装完成后重启或进入对应 DSH profile，即可在对话中直接让 DSH 调用本机其他原生 AI 编程工具（例如“让 Codex 和 Claude 并行评审刚改的鉴权逻辑”）。

### 卸载

```bash
dsh plugin --profile web remove @leavewhite9088/dsh-plugin-harness-bus
```

### 完整文档与问题反馈

- 主仓库与使用指南：https://github.com/leaveWhite9088/harness-bus
- 问题反馈与功能建议：https://github.com/leaveWhite9088/harness-bus/issues

---

<a id="english"></a>
## English

This repository is the official ultra-thin **DeepSeek Harness (DSH)** plugin bundle for [Harness Bus](https://github.com/leaveWhite9088/harness-bus):
- **Zero duplicated logic**: depends directly on `@leavewhite9088/harness-bus` and shares the same `~/.harness-bus` local daemon and workspace state.
- **Ready out of the box**: mounts the official `harness-bus` skill into DSH at bundled priority (never overriding project/user customizations) and exposes `DSH_HARNESS_BUS_CLI` to DSH shell tools so it works even without a global `hbus` install.
- **Clean & auditable**: plain readable ESM, zero install scripts (`preinstall`/`postinstall`/`prepare`), zero build step, zero obfuscation, zero subprocess calls inside the plugin shell.

### Installation

Install into any DSH profile (replace `web` with `tui`, `desktop`, etc.):

**Option 1: Install from GitHub**

```bash
dsh plugin --profile web add github:leaveWhite9088/dsh-plugin-harness-bus
```

**Option 2: Install from npm**

```bash
dsh plugin --profile web add @leavewhite9088/dsh-plugin-harness-bus
```

### Uninstall

```bash
dsh plugin --profile web remove @leavewhite9088/dsh-plugin-harness-bus
```

### Documentation & Issues

- Main repository & full documentation: https://github.com/leaveWhite9088/harness-bus
- Bug reports & feature requests: https://github.com/leaveWhite9088/harness-bus/issues

## License

MIT © [leaveWhite9088](https://github.com/leaveWhite9088)
