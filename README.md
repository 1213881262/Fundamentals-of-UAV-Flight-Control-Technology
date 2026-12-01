# 飞控实验室 · Fundamentals of UAV Flight Control Technology

无人机飞控技术与地面站调试知识库：把一架多旋翼，从桨叶气流讲到地面站日志。

从桨叶剖面的迎角，到 EKF 的协方差；从 8 kHz 的陀螺环，到 Blackbox 里的一条振动频谱。这里把无人机飞控拆成可以理解、可以调、可以复现的知识。

纯静态单页站点，无框架、无构建步骤，直接打开 `index.html` 即可浏览。

## 内容目录

| 编号 | 章节 | 主要内容 |
| --- | --- | --- |
| 00 | [系统总览](#overview) | 传感器阵列 → 状态估计 → 串级控制 → 控制分配 → 执行与反馈的完整链路，以及实时性、可靠性与可观测性 |
| 01 | [空气动力学](#aero) | 桨叶剖面与迎角、直径是第一杠杆、KV 决定响应、反扭矩即偏航、地面效应与涡环、桨盘载荷与悬停效率 |
| 02 | [无人机控制](#control) | 位置 / 速度 / 姿态 / 角速率串级回路、PID 在各回路的角色、前馈、控制分配与输出限幅下的积分抗饱和 |
| 03 | [多源数据融合](#fusion) | 互补滤波、Mahony 与 Madgwick、EKF 的预测—更新与协方差传播、各传感器的噪声特性与失效模式 |
| 04 | [线性代数](#math) | 坐标系约定与 ZYX 欧拉角、旋转矩阵与四元数归一化、协方差传播、混控矩阵与伪逆 |
| 05 | [信号与系统](#signals) | 采样与混叠、PT1 / Biquad / 动态陷波 / RPM Filter、D 项单独滤波、截止频率换来的相位与群延迟代价 |
| 06 | [开源飞控框架](#frameworks) | PX4、ArduPilot、Betaflight、iNAV 的架构差异与工程取舍 |
| 07 | [地面站与调试](#gcs) | QGroundControl、Mission Planner、Betaflight Configurator、iNAV Configurator，日志格式对照、调参顺序与常见故障排查表 |
| 08 | [起飞检查清单](#checklist) | 12 项预飞检查，勾选状态保存在浏览器本地，可逐项确认后再解锁 |

## 交互演示

- **PID 阶跃响应模拟器**：调 Kp / Ki / Kd，观察上升时间、超调量、调节时间与稳态误差，可叠加风扰看积分项的作用。
- **Quad X 电机混控**：拖动 Roll / Pitch / Yaw / Throttle，看四个电机油门如何差动，以及接近 0% 或 100% 时的混控饱和。
- **一维卡尔曼高度融合**：气压计 20 Hz 与激光 1 Hz 融合，调 Q / R 看估计轨迹与 ±2σ 不确定度如何变化。
- **欧拉角 → 旋转矩阵 / 四元数**：三轴角度联动矩阵数值、单位四元数与机体坐标轴的投影。
- **一阶低通：截止频率的代价**：幅频与相频曲线，读出 100 Hz 处的增益、相位、等效群延迟和 300 Hz 的衰减量。

## 文件结构

```text
index.html          页面结构与全部正文
assets/css/main.css 深色 HUD 风格样式、响应式布局与设计变量
assets/js/main.js   侧边导航定位、阅读进度、检查清单本地存储
assets/js/demos.js  五个 Canvas / SVG 交互演示
```

样式统一由 `--site-*` 设计变量驱动（配色、字体、圆角、间距、字号、动效），改一处即可整体调整；动画遵循系统的 `prefers-reduced-motion` 设置。

## 本地打开

```bash
# 方式一：直接用浏览器打开仓库里的 index.html（资源均为相对路径）

# 方式二：起一个本地静态服务器
python3 -m http.server 4173 --bind 127.0.0.1
# 然后访问 http://127.0.0.1:4173/
```

## 部署到 GitHub Pages

在仓库页面依次选择 **Settings → Pages**，Source 选 `Deploy from a branch`，Branch 选 `main` 与 `/ (root)` 后保存。稍后站点即可通过

```text
https://<用户名>.github.io/Fundamentals-of-UAV-Flight-Control-Technology/
```

直接访问，手机浏览器同样可打开，无需登录。

## 参考资料

- [PX4 用户指南](https://docs.px4.io/) · [中文文档](https://docs.px4.io/main/zh/) · [Flight Review 日志分析](https://review.px4.io/)
- [ArduPilot](https://ardupilot.org/) · [Copter](https://ardupilot.org/ardupilot/) · [Mission Planner](https://ardupilot.org/planner/)
- [Betaflight](https://betaflight.com/) · [官方文档](https://betaflight.com/docs)
- [iNAV 固件](https://github.com/iNavFlight/inav)
- [MAVLink 协议](https://mavlink.io/) · [中文](https://mavlink.io/zh/) · [QGroundControl](http://qgroundcontrol.com/)

> 内容基于公开技术资料整理，参数与操作以各项目官方文档为准。飞行前请遵守当地空域法规，远离人群与敏感设施。
