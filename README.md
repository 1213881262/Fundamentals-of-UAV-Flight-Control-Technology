# 飞控实验室 · Fundamentals of UAV Flight Control Technology

[![纯静态](https://img.shields.io/badge/%E7%BA%AF%E9%9D%99%E6%80%81-HTML%20%2B%20JS-4fe3c1?style=flat-square)](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/)
[![无框架](https://img.shields.io/badge/%E6%97%A0%E6%A1%86%E6%9E%B6-zero%20dependency-8ab4f8?style=flat-square)](#%E7%AB%99%E7%82%B9%E5%BD%A2%E6%80%81%E4%B8%8E%E6%96%87%E4%BB%B6%E7%BB%93%E6%9E%84)
[![15 个章节](https://img.shields.io/badge/15%20%E4%B8%AA%E7%AB%A0%E8%8A%82-00%20%E2%86%92%2014-dfb06a?style=flat-square)](#%E7%9B%AE%E5%BD%95)
[![17 个页面](https://img.shields.io/badge/17%20%E4%B8%AA%E9%A1%B5%E9%9D%A2-%E4%B8%A4%E7%BA%A7%E7%9B%AE%E5%BD%95-4fe3c1?style=flat-square)](#%E7%AB%99%E7%82%B9%E5%BD%A2%E6%80%81%E4%B8%8E%E6%96%87%E4%BB%B6%E7%BB%93%E6%9E%84)
[![5 个交互演示](https://img.shields.io/badge/5%20%E4%B8%AA%E4%BA%A4%E4%BA%92%E6%BC%94%E7%A4%BA-canvas%20%2F%20svg-ef7f7a?style=flat-square)](#%E4%BA%A4%E4%BA%92%E6%BC%94%E7%A4%BA%E7%B4%A2%E5%BC%95)

无人机飞控技术与地面站调试知识库：把一架多旋翼，从桨叶气流讲到地面站日志。

**本 README 是站点正文的完整文字版**：站点按两级目录拆成 17 个页面（首页、两个目录总览与 14 个章节页），每一页的章节、表格、公式与提示框都逐条转录在下面。GitHub 会对 README 的 HTML 做净化（sanitize），因此站点里的五个交互演示、深色 HUD 主题、分级导航与页内目录在这里无法运行，只能以文字、图片与公式的形式呈现。**可交互的完整版本请见 GitHub Pages 部署：<https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/>**。

![飞控实验室站点首屏：深色 HUD 风格的姿态仪面板与章节导航](assets/img/site-hero.png)

> UAV FLIGHT CONTROL · KNOWLEDGE BASE
>
> 把一架多旋翼，从桨叶气流讲到**地面站日志**。
>
> 从桨叶剖面的迎角，到 EKF 的协方差；从 8 kHz 的陀螺环，到 Blackbox 里的一条振动频谱。这里把无人机飞控拆成可以理解、可以调、可以复现的知识。
>
> **5** 学科支柱 · **4** 开源固件 · **5** 交互仿真 · **12** 项起飞检查
>
> 姿态仪示意面板：EKF2 · FUSED —— ROLL `+4.2°`，PITCH `−2.8°`，航向 `217°`，模式 `STAB`。
>
> KNOWLEDGE BASE · 2026.12

## 目录

| 章节 | 标题 | 核心内容 | 在线页面 |
| --- | --- | --- | --- |
| [00](#00--系统总览) | 系统总览 · 先看清整条链路 | 五段闭环链路、实时性 / 可靠性 / 可观测性 | [index.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/index.html) |
| [01](#01--空气动力学) | 空气动力学 · 推力、扭矩与效率 | 桨叶剖面与迎角、四个桨叶系数、直径与 KV、地面效应与涡环、固定翼升力与失速 | [aero.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/aero.html) |
| [02](#02--无人机控制) | 无人机控制 · 串级回路与 PID | 位置 / 速度 / 姿态 / 角速率串级、PID 各项作用与代价、前馈、控制分配与抗饱和 | [control.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/control.html) |
| [03](#03--多源数据融合) | 多源数据融合 · 把噪声变成状态 | 传感器特性表、互补滤波、Mahony 伪代码、EKF 预测—更新、χ² 门限与一致性 | [fusion.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/fusion.html) |
| [04](#04--线性代数) | 线性代数 · 旋转、协方差与混控矩阵 | NED / FRD / ENU 约定、ZYX 欧拉角、四元数归一化与 slerp、矩阵在飞控中的四类用途 | [math.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/math.html) |
| [05](#05--信号与系统) | 信号与系统 · 采样、滤波与相位代价 | 采样与混叠、PT1 / Biquad / 动态陷波 / RPM Filter、D 项单独滤波、延迟预算 | [signals.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/signals.html) |
| [06](#06--开源飞控框架) | 开源飞控框架 · 四种工程取舍 | PX4、ArduPilot、Betaflight、iNAV 逐个拆解 + 八维度对照表 | [frameworks.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/frameworks.html) |
| [07](#07--地面站与调试) | 地面站与调试 · 把日志变成判断 | 四大地面站、八步标准流程、PID 调参方法、日志格式对照、**HUD 报错速查（PreArm / Arm 38 条 + 飞行中 9 条，逐条带源码行号）**、故障排查表 | [gcs.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/gcs.html) |
| [08](#08--起飞检查清单) | 起飞检查清单 · 起飞前 12 项 | 12 项预飞检查（本地存储）、后续学习路线 | [checklist.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/checklist.html) |
| [09](#09--单机实飞) | 单机实飞 · 把第一次起飞变成可复现的流程 | PX4 首飞五原则、ArduPilot 解锁前检查与常见拦截、解锁 / 上锁动作与自动逻辑、离地后的第一分钟 | [real-flight-single.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/real-flight-single.html) |
| [10](#10--多机实飞) | 多机实飞 · 一套地面站，多架飞机 | 设备清单（电台对 / Mesh 电台）、MAV_SYSID 与 NetID 分组、Mission Planner 逐架起飞与手动接管、Follow / Swarming / MAVProxy | [real-flight-multi.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/real-flight-multi.html) |
| [11](#11--sitl-仿真-单机) | SITL 仿真-单机 · 不接硬件，先把飞控跑起来 | SITL 是什么、**能接哪些仿真器（含对 RealFlight `-Mflightaxis` 的更正）**、端口与数据流、sim_vehicle.py 常用参数、让地面站连上 SITL、日志 / 图表 / 摇杆 | [sitl-single.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/sitl-single.html) |
| [12](#12--simulink-仿真-单机) | Simulink 仿真-单机 · 让模型和飞控说同一种 JSON | 两种接入方式、TCP/UDP/IP 工具箱与 MATLAB 示例、AP_Conector.slx、JSON 一行一帧与字段表、锁步与 no_lockstep 的空格坑 | [simulink-single.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/simulink-single.html) |
| [13](#13--sitl-仿真-多机) | SITL 仿真-多机 · 一条命令拉起一支编队 | ArduPilot Swarming（`--count` / `--auto-offset-line` / `--swarm`）、PX4 四条路线（Gazebo Gz / Gazebo Classic / SIH / FlightGear）、系统 ID 与端口规则 | [sitl-multi.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/sitl-multi.html) |
| [14](#14--项目实战难点) | 项目实战难点 · 真正拖慢项目的，往往不是算法 | 六类工程难点地图、现象 → 先查什么、多机协同与异构地面站落地难点、从仿真到实飞的落差、交付前清单、排障顺序 | [project-pitfalls.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/project-pitfalls.html) |

01–05 五个学科章节归在「学科基础」一级目录下，另有总览页 [foundations.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/foundations.html)：先给出读法建议，再以卡片列出五章的核心问题与入口。

09–14 六个实战章节归在「仿真与实战」一级目录下，另有总览页 [simulation.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/simulation.html)：先给出读法建议，再以六张卡片列出每章的核心问题、主题标签与节数。

### 交互演示索引

| 编号 | 演示 | 所在章节 |
| --- | --- | --- |
| 01 | [PID 阶跃响应模拟器](#%E4%BA%A4%E4%BA%92%E5%AE%9E%E9%AA%8C-01--pid-%E9%98%B6%E8%B7%83%E5%93%8D%E5%BA%94%E6%A8%A1%E6%8B%9F%E5%99%A8) | [02 · 无人机控制](#02--无人机控制) |
| 02 | [Quad X 电机混控](#%E4%BA%A4%E4%BA%92%E5%AE%9E%E9%AA%8C-02--quad-x-%E7%94%B5%E6%9C%BA%E6%B7%B7%E6%8E%A7) | [02 · 无人机控制](#02--无人机控制) |
| 03 | [一维卡尔曼高度融合](#%E4%BA%A4%E4%BA%92%E5%AE%9E%E9%AA%8C-03--%E4%B8%80%E7%BB%B4%E5%8D%A1%E5%B0%94%E6%9B%BC%E9%AB%98%E5%BA%A6%E8%9E%8D%E5%90%88) | [03 · 多源数据融合](#03--多源数据融合) |
| 04 | [欧拉角 → 旋转矩阵 / 四元数](#%E4%BA%A4%E4%BA%92%E5%AE%9E%E9%AA%8C-04--%E6%AC%A7%E6%8B%89%E8%A7%92--%E6%97%8B%E8%BD%AC%E7%9F%A9%E9%98%B5--%E5%9B%9B%E5%85%83%E6%95%B0) | [04 · 线性代数](#04--线性代数) |
| 05 | [一阶低通：截止频率的代价](#%E4%BA%A4%E4%BA%92%E5%AE%9E%E9%AA%8C-05--%E4%B8%80%E9%98%B6%E4%BD%8E%E9%80%9A%E6%88%AA%E6%AD%A2%E9%A2%91%E7%8E%87%E7%9A%84%E4%BB%A3%E4%BB%B7) | [05 · 信号与系统](#05--信号与系统) |

除这五个仿真演示外，[07 · 地面站与调试](#07--地面站与调试) 的 HUD 报错表上还有一个关键字过滤框：输入 `compass`、`HDOP`、`frame class`、`vibration` 等任意片段即实时隐藏不匹配的行，并显示「命中 / 总数」，按 Esc 清空。README 里的表格是其完整静态版本，不含过滤交互。

站点的导航按两级目录组织：一级是**学科基础**（下拉展开 01–05 五个章节页与总览）、**开源飞控框架**、**地面站与调试**、**仿真与实战**（下拉展开 09–14 六个章节页与总览），右侧是**起飞检查**；每个页面顶部有面包屑、页内目录（本页有两个以上小标题时）与上一页 / 下一页，移动端换成折叠菜单。旧版单页地址（如 `index.html#gcs`）会自动跳转到对应的新页面锚点。

站点另有一个**全站关键字搜索**：点页头右侧的「搜索」按钮，或按 `Ctrl+K`（macOS `⌘K`）或 `/` 唤起。输入即搜，多个词用空格分隔且需全部命中；索引覆盖全部正文页面（首页与两个目录总览由目录卡片与导航进入，共 504 条片段），每条结果标注「分类 · 主题 / 小标题」，同页结果平滑滚动到目标，跨页结果直接打开对应页面并高亮，↑↓ 选择、Enter 跳转、Esc 关闭，命中词在上下文片段中高亮。索引由 `tools/build_search_index.py` 从页面正文生成、随站点静态加载，不依赖后端或外部服务；README 无法呈现该交互。

---

## 00 · 系统总览

**00 / SYSTEM OVERVIEW** · 先看清整条链路。

一架多旋翼的飞行可以压缩成一条闭环：传感器给出观测，状态估计还原姿态与位置，控制器算出力矩，混控器把力矩分给每个电机，螺旋桨再把力还给空气。

| 序号 | 环节 | 说明 | 标签 |
| --- | --- | --- | --- |
| 01 | 传感器阵列 | IMU、GNSS、气压计、磁力计、光流与测距。高频观测，带噪声、零偏与延迟。 | IMU · GNSS · BARO |
| 02 | 状态估计 | EKF2 / EKF3 或互补滤波，输出姿态、速度、位置与置信度。 | EKF · MAHONY |
| 03 | 串级控制 | 位置 → 速度 → 姿态 → 角速率，外环决定去哪，内环决定稳不稳。 | CASCADE PID |
| 04 | 控制分配 | Mixer 把三个轴力矩与总推力映射为各电机油门，处理饱和与死区。 | MIXER · ESC |
| 05 | 执行与反馈 | 螺旋桨产生推力与反扭矩，机体动力学回到传感器，闭环继续。 | MOTOR · PROP |

**FEEDBACK**：姿态 / 位置反馈持续回灌到状态估计与控制器。

### 实时性

`REAL-TIME` —— 陀螺环从 250 Hz 到 8 kHz，每个周期都要完成采样、滤波、估计、控制与输出。错过一个周期，姿态就会在下一毫秒变成误差。

### 可靠性

`RELIABILITY` —— 失控保护、低电压保护、地理围栏、EKF 故障检测与冗余设计，决定了异常时飞行器是「自己回家」还是「自由落体」。

### 可观测性

`OBSERVABILITY` —— 日志与遥测让控制回路变得可分析：振动频谱、姿态跟踪误差、电机饱和、电压跌落，都能在地面站里复盘。

> 「外环决定去哪，内环决定稳不稳；融合决定信不信，滤波决定跟不跟。」
>
> —— FLIGHTCORE LAB · 飞控笔记

---

## 01 · 空气动力学

**01 / AERODYNAMICS** · 空气动力学：推力、扭矩与效率。

多旋翼没有机翼，升力全部来自桨盘。理解桨叶如何把转速变成推力与反扭矩，才能理解 PID 输出为什么总是「油门 + 三个力矩」。

### 桨叶剖面：迎角、升力与阻力

桨叶本质上是一段旋转的机翼。每个剖面相对气流的速度由旋转速度 $\omega r$ 与前飞来流叠加；迎角 $\alpha$ 决定升力系数与阻力系数。升力沿桨盘轴向的分量贡献推力，阻力沿旋转切向的分量贡献反扭矩——这正是偏航控制的来源。

桨叶剖面示意图中标注了来流 $V_\infty$、弦线与桨距角、升力 L、阻力 D 与合成力 R，以及每个剖面的贡献：

$$dT = \tfrac{1}{2}\,\rho V^{2}\, c\, C_l\, dr$$

微元推力：动压、弦长、升力系数与径向微元之积。

$$dQ = r\,dD$$

微元反扭矩：阻力臂乘以半径。整支桨 = 沿半径积分，再叠加叶尖损失与诱导速度。

> 桨叶剖面的升力与阻力；旋转方向决定反扭矩方向，两侧的升力差与转速差决定滚转、俯仰力矩。

$$T = C_T\,\rho\,n^{2}D^{4}$$

推力：约与转速平方、桨径四次方成正比。

$$Q = C_Q\,\rho\,n^{2}D^{5}$$

反扭矩：偏航控制力矩的来源。

$$P = C_P\,\rho\,n^{3}D^{5}$$

轴功率：悬停时间与电池容量的直接约束。

$$FM = P_{\mathrm{ideal}} / P_{\mathrm{actual}}$$

悬停效率：理想诱导功率与真实轴功率之比。

### 直径是第一杠杆

`DIAMETER` —— 推力随 $D^4$ 增长、功率随 $D^5$ 增长。换大一寸桨的收益，往往大于把电芯从 4S 换到 6S，但会同时放大扭矩与调参难度。

### KV 决定响应

`KV RATING` —— 高 KV 小桨转速爬升快，适合竞速与花飞；低 KV 大桨单位功率产生更大推力，适合远航与航拍。

### 反扭矩即偏航

`YAW TORQUE` —— 四旋翼用两正两反桨的转速差产生偏航力矩；悬停时四桨反扭矩相互抵消，一旦桨装反，机体将在起飞瞬间自旋。

### 悬停、前飞与地面效应

| 主题 | 内容 |
| --- | --- |
| 桨盘载荷与悬停效率 | 桨盘载荷 $W/A$ 越大，诱导速度越高，悬停效率越低。大直径低转速的桨盘能用更小的诱导功率托起同样的重量，这是长航时机型的第一性原理。 |
| 前飞与平移升力 | 前飞时桨盘获得来流（前进比 μ 增大），诱导功率下降；继续加速后机体寄生阻力占主导，总功率重新上升，因此存在一个效率峰值空速。拐点位置随风量、桨距、桨盘载荷与机体阻力变化很大——以自己机型的「电流—空速」曲线实测为准，不要套用别人的数值区间。 |
| 地面效应 | 离地一个桨径以内，下洗被地面压缩，诱导速度降低，相同转速产生更大推力。起降阶段的手感变化，部分来自这里。 |
| 涡环与快速下降 | 垂直下降速度过大时，桨盘可能吸入自身下洗气流形成涡环，出现抖动与掉高。规范做法是带一点前飞分量，或限制下降率。 |

### 固定翼的补充：升力公式与失速

ArduPlane 与 PX4 固定翼机型的核心参数是空速。升力

$$L = \tfrac{1}{2}\rho V^{2} S\, C_L$$

中，升力系数随迎角先增后减，超过临界迎角即失速。没有空速管时，顺风转弯与迎风爬升会得到不同的失速边界，这是固定翼调试必须重点关注的差异。

> [!TIP] 调参经验 / PROP
>
> 竞速机用 5 寸三叶、高 KV 换取响应；远航机用 7–10 寸低 KV 换取效率。换桨后必须重新检查电流、电调温度与 PID——气动特性变了，控制回路也跟着变。

> **依据 / SOURCES**
> 升力公式 $L = \tfrac{1}{2}\rho V^{2} S C_L$ 与失速由迎角决定，属标准空气动力学，可对照 NASA 的入门条目 [Lift Equation](https://www.grc.nasa.gov/www/k-12/airplane/lifteq.html)。桨盘载荷—诱导功率、前飞来流降低诱导功率、地面效应与涡环状态为动量理论与叶剖面理论的定性结论（方向可靠，具体数值随机架而异）。
> **本页刻意不给数值：**效率峰值空速、涡环出现的下降率、地面效应影响高度区间——这些都与桨径、桨距、重量和机体外形强相关，任何跨机型的「通用数字」都不可信，请以自己机型的电流 / 振动实测为准。桨径与 KV 的搭配属于社区共识型经验，标注在本卡片内。

---

## 02 · 无人机控制

**02 / CONTROL** · 无人机控制：串级回路与 PID。

飞控的控制律并不神秘：外环决定「去哪里」，内环决定「稳不稳」。所有调参，本质上是在响应速度、超调、噪声放大和执行器寿命之间做取舍。

### 典型串级结构

```text
位置环 P  →  速度环 PID  →  姿态环 P  →  角速率环 PID  →  混控 M
GPS/光流     速度误差       四元数/欧拉角   陀螺仪          电机/舵机
```

- 外环 10–50 Hz
- 内环 250 Hz – 8 kHz
- 反馈：EKF / 互补滤波

> 典型串级结构。内环必须显著快于外环，否则两环会互相「打架」，表现为越调越振。

多旋翼没有舵面，姿态就是推力的方向。姿态环输出角速率目标，角速率环输出三个轴力矩，混控器再把力矩翻译成四个电机的油门。ArduPilot 与 PX4 默认采用这种串级结构；Betaflight 主要暴露角速率环，姿态由飞行模式在内部处理。

### PID 各项的作用与代价

**表：PID 各项的作用与代价**

| 项 | 作用 | 调大的效果 | 典型问题 |
| --- | --- | --- | --- |
| **P** 比例 | 响应当前误差 | 跟随更快、更「跟手」 | 过大引起高频振荡，电机发热 |
| **I** 积分 | 累积历史误差 | 消除风阻、重心带来的静差 | 过大导致低频摆动、积分饱和 |
| **D** 微分 | 抑制误差变化率 | 提供阻尼、压制超调 | 放大噪声，D-term 抖动发热 |
| **FF** 前馈 | 直接响应参考变化 | 降低跟随滞后，提升手感 | 过大导致过冲与摇杆「过灵敏」 |

$$u = K_p\,e + K_i\!\int\! e\,dt + K_d\,\frac{de}{dt}\;\;\big(+\,FF\,\frac{dr}{dt}\big)$$

$e = r - y$，$r$ 为姿态 / 角速率目标，$y$ 为估计输出。

$$u_{\mathrm{sat}} = \operatorname{clamp}\left(u,\,-u_{\max},\,+u_{\max}\right)$$

输出限幅与积分抗饱和是同一件事的两面。

### 交互实验 01 · PID 阶跃响应模拟器

![PID 阶跃响应模拟器：调节 Kp/Ki/Kd 后的姿态角阶跃曲线与指标](assets/img/demo-pid.png)

调整增益，观察姿态角对 30° 阶跃目标的响应。开启风扰，查看积分项如何消除稳态误差。

**演示内容**：被控量是姿态角，参考量是在 $t = 0.3\ \mathrm{s}$ 时刻从 0° 跳到 30° 的阶跃目标；曲线为响应对时间，横轴 0–3.4 s，图上同时画出 30° 目标虚线与 ±2% 允许带，开启风扰后额外标出一条「风扰」竖线。计算模型为二阶姿态动力学加一阶执行器滞后，步长 2 ms，转动惯量 0.4、阻尼 0.1，微分项作用在测量值上并带一阶滤波（时间常数 0.02 s）以避免设定值跳变，积分项限幅在 ±30。

**暴露的参数**：

| 控件 | 范围 | 默认值 | 说明 |
| --- | --- | --- | --- |
| Kp | 0 – 20，步进 0.1 | 10.0 | 比例增益 |
| Ki | 0 – 10，步进 0.1 | 0.6 | 积分增益 |
| Kd | 0 – 6，步进 0.1 | 3.0 | 微分增益 |
| 风扰 | 开 / 关 | 关 | 在 $t > 1.8\ \mathrm{s}$ 注入恒定角加速度扰动 |
| 预设：均衡 | Kp 10 / Ki 0.6 / Kd 3 | —— | 默认工作点 |
| 预设：低增益 | Kp 3 / Ki 0.6 / Kd 0.5 | —— | 响应迟缓、无明显超调 |
| 预设：欠阻尼振荡 | Kp 16 / Ki 6 / Kd 0.3 | —— | 持续衰减振荡，直观展示 D 项的阻尼作用 |
| 预设：过阻尼 | Kp 6 / Ki 2 / Kd 5.5 | —— | 无超调但上升变慢 |

**实时指标**：上升时间（首次到达目标 90% 的耗时）、超调量（相对 30% 目标的百分比）、调节时间 ±2%（最后一次离开 ±2% 带的时刻，超出窗口显示 `> 3.1 s`）、稳态误差（带符号，单位°）。右上角「恢复默认」把四个控件复位为 Kp 10 / Ki 0.6 / Kd 3 / 风扰关。

**应当观察到**：Kp 单调抬升会缩短上升时间并放大超调，超过临界值后进入持续振荡（对应「欠阻尼振荡」预设）；Kd 是压制超调的主要手段，但把 Kd 拉满会让曲线变毛糙——这正是页面上「D 放大噪声」结论的来源；Ki 在关闭风扰时对稳态误差几乎无影响，开启风扰后，只有 Ki > 0 才能把带符号稳态误差重新拉回 0，而 Ki 过大则表现为低频来回摆动与积分饱和。

> [!NOTE] 简化模型：二阶姿态动力学 + 一阶执行器滞后。真实的姿态环还受电机饱和、滤波延迟与结构共振影响。

### 控制分配：从力矩到四个油门

对四旋翼，混控可以写成 $\tau = M \cdot \omega^2$。矩阵 M 由机臂长度、桨的推力与反扭矩系数、旋转方向决定。多于四个电机时 M 不再方阵，通常用伪逆求解，并把结果投影到 $[0, 1]$ 的可行域内。

$$\left[\tau_{\mathrm{roll}},\ \tau_{\mathrm{pitch}},\ \tau_{\mathrm{yaw}},\ T\right]^{\mathsf T} = M_{4\times 4}\cdot\left[\omega_1^{2},\ \omega_2^{2},\ \omega_3^{2},\ \omega_4^{2}\right]^{\mathsf T}$$

M 随几何与桨型变化；换机架、换桨后必须重新确认混控。

饱和处理同样重要：当一个电机到达上限，其他电机需要整体降额（thrust boost / airmode），否则实际力矩方向会偏离期望，表现为大油门下姿态被「推歪」。

### 交互实验 02 · Quad X 电机混控

![Quad X 电机混控：四电机油门差动与饱和提示](assets/img/demo-mixer.png)

以 PX4 Quad X 为例，拖动三轴指令，观察四个电机油门的差动关系。右滚转降低右侧电机，前俯仰提高后侧电机。

**演示内容**：以 PX4 的 Quad X 机架为例，左侧为俯视的四轴机架示意（NOSE 指向上方，四个旋翼盘用圆弧箭头标出转向），右侧为四条实时油门进度条。滚转、俯仰、偏航指令按固定符号差动叠加到总油门上，得到 M1–M4 四个通道的输出。

**暴露的参数**：

| 滑块 | 范围 | 默认值 | 约定 |
| --- | --- | --- | --- |
| Roll 右滚 | −100 – 100 | 0 | 右滚转为正 |
| Pitch 前俯 | −100 – 100 | 0 | 前俯为正 |
| Yaw 右偏 | −100 – 100 | 0 | 右偏（机头向右）为正 |
| Throttle 油门 | 0 – 100 | 50 | 总推力基准 |

页面上的混控关系原文如下：

```text
M1 = T − roll − pitch + yaw  ·  M2 = T + roll + pitch + yaw
M3 = T + roll − pitch − yaw  ·  M4 = T − roll + pitch − yaw
```

等价的矩阵形式：

$$\begin{bmatrix} M_1 \\ M_2 \\ M_3 \\ M_4 \end{bmatrix} = \begin{bmatrix} 1 & -1 & -1 & +1 \\ 1 & +1 & +1 & +1 \\ 1 & +1 & -1 & -1 \\ 1 & -1 & +1 & -1 \end{bmatrix} \begin{bmatrix} T \\ \mathrm{roll} \\ \mathrm{pitch} \\ \mathrm{yaw} \end{bmatrix}$$

**应当观察到**：FRD 机体系约定下，右滚转降低右侧电机（M1、M4）并抬高左侧电机（M2、M3）；前俯提高后侧电机（M2、M3）；偏航靠两组同向桨的转速差实现——逆时针的 M1、M2 与顺时针的 M3、M4 反向变化，因此总推力不变而反扭矩被打破。每条输出都被 clamp 到 0–100%，一旦原始值越界，该条进度条会被标记为饱和；把油门推到 90 以上再叠加大滚转/俯仰，就能看到「差动加不上去」的混控饱和现象，这对应正文中提到的 thrust boost / airmode 需求。

> [!NOTE] FRD 机体系约定：roll 右为正、pitch 前俯为正、yaw 右偏为正。M1 FR / M2 RL 逆时针，M3 FL / M4 RR 顺时针。输出接近 0 或 100% 时即为混控饱和。

> [!TIP] 调参顺序 / TUNING ORDER
>
> 先机械（桨、螺丝、软安装），再滤波，最后 PID。每次只改一个量，用日志验证，而不是凭一次悬停的手感。失控保护与解锁检查必须在第一次推油门前完成。

> **依据 / SOURCES**
> 混控演示的电机编号与转向取自 ArduPilot 的 Quad X 定义：`MOTOR_FRAME_TYPE_X` 中 1 号位 45°/CCW、2 号 −135°/CCW、3 号 −45°/CW、4 号 135°/CW（[libraries/AP_Motors/AP_MotorsMatrix.cpp:589-597](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/libraries/AP_Motors/AP_MotorsMatrix.cpp)，Copter-4.4.4），与官方 [Autopilot Output Functions](https://ardupilot.org/plane/docs/common-rcoutput-mapping.html) 里「motor1 = 前右、motor2 = 后左、motor3 = 前左、motor4 = 后右」的说明一致。同一份源码里还有 `MOTOR_FRAME_TYPE_BF_X`（`:624-636`）：1 号后右、2 号前右、3 号后左、4 号前左，正是 Betaflight 的序号——从 FPV 机架迁到 ArduPilot 时不必重排线，选对 FRAME_TYPE 即可。
> 串级结构、PID 公式、限幅与抗饱和为经典控制理论的标准内容；「内环显著快于外环」是带宽分离原则的通俗表述。本页演示是线性简化模型，不含电机一阶滞后、饱和恢复与延迟，不能当作真实性能预测。

---

## 03 · 多源数据融合

**03 / SENSOR FUSION** · 多源数据融合：把噪声变成状态。

陀螺仪快但会漂，气压计稳但怕风，GPS 准但慢。多源融合要做的，是把不同频率、不同噪声、不同延迟的观测，变成一个连续可信的状态估计。

### 常见机载传感器特性对比

**表：常见机载传感器特性对比**

| 传感器 | 测量 | 典型频率 | 优势 | 弱点 |
| --- | --- | --- | --- | --- |
| 陀螺仪 | 角速度 | 1–8 kHz | 高频动态好，短时精确 | 零偏积分漂移 |
| 加速度计 | 比力 | 1–1 kHz | 提供重力与运动加速度参考 | 振动、线性加速度污染 |
| 磁力计 | 航向 | 50–200 Hz | 绝对航向，无累积误差 | 电机、电流、铁磁干扰 |
| 气压计 | 高度 | 25–50 Hz | 低频高度稳定 | 气流、温度漂移、鼓风 |
| GNSS | 位置 / 速度 | 5–20 Hz | 长期无漂移 | 多径、遮挡、延迟大 |
| 测距 / 光流 | 高度 / 速度 | 10–100 Hz | 室内定点与低空精度 | 距离、纹理、光照限制 |

### 互补滤波：用重力拉住陀螺

陀螺积分提供高频姿态，加速度计在低频提供重力方向。互补滤波用系数 $\alpha$ 把两者加权：$\alpha$ 越接近 1 越信陀螺，响应快、但零偏与积分漂移会一路累积；$\alpha$ 越接近 0 越信加速度计，长期不漂，却会被振动与线性加速度带偏。Mahony 与 Madgwick 在此基础上用 PI 修正或梯度下降，把误差反馈到陀螺零偏上。

$$\hat{\theta}_{k+1} = \alpha\left(\hat{\theta}_{k} + \omega\,dt\right) + (1-\alpha)\,\theta_{\mathrm{acc}}$$

一维互补滤波：$\alpha$ 必须跟采样率一起定——每秒实际保留的陀螺权重是 $\alpha^{f_s\cdot 1\,\mathrm{s}}$，同样的 $\alpha$ 在 1 kHz 与 8 kHz 下含义完全不同，不存在通用数值。

```js
// Mahony（简化伪代码）
err       = cross(acc_normalized, R * [0, 0, 1])   // 实测重力 vs 估计重力
gyro_corr = gyro + Kp * err + Ki * integral(err)   // 比例 + 积分修正
q         = integrate(q, gyro_corr, dt)            // 四元数积分
q         = normalize(q)                           // 每步归一化
```

### EKF：把不确定性也算进去

卡尔曼滤波维护状态均值与协方差：预测步用运动模型传播不确定性，更新步用观测把方差收紧。EKF 对非线性模型做一阶线性化。PX4 的 EKF2 与 ArduPilot 的 EKF3 都是 **24 维**状态估计器：前者源码写明 `_k_num_states{24}`（`src/modules/ekf2/EKF/ekf.h:62`，v1.14.0），后者状态向量按 `Vector24` 排布（`libraries/AP_NavEKF3/AP_NavEKF3_core.h` 的 `state_elements`，Copter-4.4.4）。两边编号几乎一致：姿态四元数 0–3、速度 4–6、位置 7–9、陀螺零偏 10–12、加计零偏 13–15、地磁 16–18、水平风 22–23；只有 19–21 语义不同——ArduPilot 放机体磁场，PX4 放磁力计零偏（`ekf.h:907-940`）。所以「24 维」不能当成两者等价的说法。

$$\hat{x}^{-} = F\hat{x} + Bu \qquad P^{-} = F P F^{\mathsf T} + Q$$

预测：模型与过程噪声把不确定性「撑大」。

$$K = P^{-} H^{\mathsf T}\left(H P^{-} H^{\mathsf T} + R\right)^{-1}$$

卡尔曼增益：谁的噪声小，就更相信谁。

$$\hat{x} = \hat{x}^{-} + K\left(z - H\hat{x}^{-}\right) \qquad P = (I - KH)P^{-}$$

更新：用新息修正状态，并收紧协方差。

工程上更重要的是门限与一致性：新息 $z - H\hat{x}$ 超过 $\chi^{2}$ 门限就拒绝该观测（GPS 跳变、磁干扰）；每一步都要检查协方差是否收敛；时间戳对齐决定融合是否「错位」。融合质量的三条底线是：时间同步、坐标系一致、噪声模型可信。

把上面三段公式与新息门限串成一次迭代（下面的伪代码由页面正文公式改写而来，便于对照，非页面原文）：

```text
predict:  x = f(x, u, dt);  P = F P F^T + Q
innov:    y = z - H x;      S = H P H^T + R
gate:     if y^T S^-1 y > chi2_threshold: reject this measurement
update:   K = P H^T S^-1;   x = x + K y;   P = (I - K H) P
check:    P must stay symmetric, positive-definite and converging
```

### 交互实验 03 · 一维卡尔曼高度融合

![一维卡尔曼高度融合：气压计、激光测距与估计轨迹及 ±2σ 包络](assets/img/demo-kalman.png)

气压计连续但噪声大，激光测距稀疏但更准。调节过程噪声 Q 与量测噪声 R，观察融合曲线与不确定度包络如何权衡。

**演示内容**：状态量为二维 (高度, 垂直速度)。真实高度以 10 m 为中心按两个正弦分量起伏；模拟以 20 Hz（步长 0.05 s）产生带高斯噪声与缓慢偏置的气压计读数，并每 20 步——即 1 Hz——给出一个噪声更小的激光测距读数。滤波器每一步先做预测并传播协方差，随后用量测更新；图中同时叠画估计曲线、真实高度、两路量测散点，以及由协方差给出的 ±2σ 不确定度包络。动画以 2 倍速推进，可暂停与重置，重置时先预热 200 步让协方差收敛。

**暴露的参数**：

| 控件 | 范围 | 默认值 | 含义 |
| --- | --- | --- | --- |
| 过程噪声 Q | 0.005 – 0.5，步进 0.005 | 0.060 | 模型不确定度，越大越敢跟随量测突变 |
| 量测噪声 R × | 0.2 – 5，步进 0.1 | 1.0 | 量测噪声倍率，气压计基准 σ = 0.65 m，激光基准 σ = 0.12 m |
| 暂停 / 继续 | —— | 运行中 | 冻结动画以便读图 |
| 重置 | —— | —— | 重建仿真并重新预热 |

图例标注：EKF 估计 / 真实高度 / 气压计 20 Hz / 激光 1 Hz；指标栏实时显示高度估计（m）、垂直速度（m/s）、±2σ 不确定度（m）与更新频率 20 Hz。

**应当观察到**：把 R 调大（更不信量测）时估计曲线更平滑、跟随更慢，1 Hz 的激光尖峰被压平；把 R 调小则估计明显被 20 Hz 气压计的毛刺拖动。把 Q 调大时 ±2σ 包络随之变宽、收敛变慢，说明滤波器承认「我不确定」；Q 调小包络迅速收紧，但对真实机动反应迟钝。注意 1 Hz 激光那一格：它在稀疏到达的瞬间把估计拉回真值附近、同时让不确定度台阶式收窄，这正是「低频高精度观测校准高频低精度观测」的直观形态。

> [!NOTE] 二维状态 (高度, 垂直速度) 的简化演示。真实 EKF 还会融合 IMU、磁力计与 GPS，并做全状态一致性检验。

> [!WARNING] 振动与估计 / VIBRATION
>
> 桨叶不平衡带来的中高频振动会直接污染加速度计，让融合把「振动」当成「重力」。先解决机械振动，再谈估计器参数；否则你会不断用更重的滤波去掩盖一个结构问题。ArduPilot 的判定是可查的：日志 `VIBE` 各轴低于 30 m/s/s 通常可接受，超过 30 可能有问题，超过 60 几乎一定会影响位置 / 高度保持；`Clip0/1/2` 记录加速度计触到 16 G 上限的次数，理想为 0、低于 100 一般可接受。该数值本身由「5 Hz 高通去除机体运动 + 差方在 2 Hz 滤波后开方」算出（`AP_InertialSensor.cpp` 的 `calc_vibration_and_clipping()`）。EKF 端另有自动补偿：垂直速度新息为正且方差 > 1.0 时启动抗振增益（`ArduCopter/ekf_check.cpp:247-282`）。

> **依据 / SOURCES**
> 24 维状态与编号：[ArduPilot · AP_NavEKF3_core.h（`state_elements` / `Vector24`）](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/libraries/AP_NavEKF3/AP_NavEKF3_core.h)、[PX4 · ekf.h:62, 907-940](https://github.com/PX4/PX4-Autopilot/blob/v1.14.0/src/modules/ekf2/EKF/ekf.h)。
> 振动阈值与 `Clip` 判据、以及「5 Hz 高通 + 2 Hz 低通」的日志滤波算法：ArduPilot [Measuring Vibration](https://ardupilot.org/copter/docs/common-measuring-vibration.html)（CC BY-SA）。抗振补偿的触发条件：[ArduCopter/ekf_check.cpp:247-304](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/ArduCopter/ekf_check.cpp)。
> 预测 / 更新公式与互补滤波的加权关系为标准估计理论与教科书内容；本页的演示曲线是二维简化模型（高度 + 垂直速度），只用于建立直觉，不代表真实 EKF 的量测集合。

---

## 04 · 线性代数

**04 / LINEAR ALGEBRA** · 线性代数：旋转、协方差与混控矩阵。

飞控里没有抽象的线性代数，只有每毫秒一次的乘法：旋转矩阵把机体观测搬到世界系，协方差在预测与更新之间传播，混控矩阵把力矩分配到电机。

### 坐标系与旋转

**表：飞行控制中的常用坐标系**

| 约定 | 轴向 | 常见于 | 注意 |
| --- | --- | --- | --- |
| NED 世界系 | 北 / 东 / 地 | PX4、ArduPilot | Z 轴向下，高度取负 |
| FRD 机体系 | 前 / 右 / 下 | PX4、ArduPilot | 与航空惯例一致 |
| ENU / FLU | 东 / 北 / 上 | ROS、部分视觉算法 | 与 NED 的符号完全相反 |

同一个向量在不同约定下符号可能完全相反。跨系统对接时，先对齐约定，再谈算法。旋转矩阵满足 $R^{\mathsf T}R = I$、$\det R = 1$，属于三维特殊正交群 $\mathrm{SO}(3)$。以 ZYX 欧拉角为例：

$$R = R_z(\psi)\cdot R_y(\theta)\cdot R_x(\varphi)$$

同一个乘积的两种读法：绕机体轴「先滚转、再俯仰、最后偏航」，或绕固定轴从 Z 到 X 依次外旋。顺序换了结果就不同。

$$R^{\mathsf T}R = I \qquad \det R = 1$$

正交性保证长度与夹角不变，是姿态矩阵的基本约束。

欧拉角直观，但在俯仰 ±90° 附近存在万向锁；旋转矩阵无奇异，却要维护 9 个数；四元数用 4 个数、无奇异、可插值，是飞控内部与 EKF 的主流状态表示。PX4 与 ArduPilot 都用四元数描述姿态。

### 四元数：四个数与一次归一化

单位四元数 $q = w + xi + yj + zk$ 表示旋转，向量旋转写成 $v' = q\,v\,q^{*}$。在 EKF 中通常采用误差状态法：估计一个小旋转 $\delta q$，再乘回名义四元数并归一化，避免四个分量自由漂移。

$$q \leftarrow \mathrm{normalize}(q \otimes \delta q)$$

每步归一化，保持 $|q| = 1$。

$$\mathrm{slerp}(q_0,\,q_1,\,t) = q_0\left(q_0^{-1}q_1\right)^{t}$$

姿态目标插值，避免欧拉角插值的不均匀。

### 矩阵出现在飞控的哪些地方

| 场景 | 表达式 | 说明 |
| --- | --- | --- |
| 状态空间 `STATE SPACE` | $\dot{x} = Ax + Bu$，$z = Hx + v$ | EKF 的 F 描述状态如何演化，H 描述传感器如何观测状态；协方差 P 定量表达「有多确定」。 |
| 控制分配 `ALLOCATION` | $\tau = M\,\omega^{2}$ | 几何一变 M 就变；四旋翼求 $M^{-1}$，冗余构型求伪逆，并把解投影到执行器可行域。 |
| 传感器校准 `CALIBRATION` | $A\,x = b$ | 加速度计与磁力计的椭球拟合可以写成最小二乘，解出尺度、零偏与轴间不正交误差。 |
| 坐标变换 `TRANSFORM` | $p_{\mathrm{world}} = R\,p_{\mathrm{body}} + t$ | 链式相乘时顺序不能交换；外参标定错一个符号，融合就会发散。 |

### 交互实验 04 · 欧拉角 → 旋转矩阵 / 四元数

![欧拉角到旋转矩阵与单位四元数的实时换算，以及机体坐标轴的投影](assets/img/demo-rotation.png)

拖动三轴角度，观察机体坐标轴与旋转矩阵的数值变化。矩阵第三列就是机体 Z 轴在世界系中的方向。

**演示内容**：左侧画布以轴测投影绘制世界坐标系（地面圆盘与网格）与随角度转动的机体三轴箭头；右侧按 ZYX 内旋约定 $R = R_z(\psi)R_y(\theta)R_x(\varphi)$ 实时填充 3×3 旋转矩阵的 9 个元素（保留 2 位小数），并由矩阵换算出单位四元数的 w / x / y / z（保留 3 位小数，并统一折叠为 $w \ge 0$）。

**暴露的参数**：

| 滑块 | 范围 | 默认值 |
| --- | --- | --- |
| Roll φ | −180° – 180° | 12° |
| Pitch θ | −180° – 180° | −8° |
| Yaw ψ | −180° – 180° | 35° |

**应当观察到**：矩阵第三列就是机体 Z 轴在世界系中的方向；只动 Yaw 时第一、二行随之旋转而第三行不变，这直观说明了偏航绕「世界 Z」的旋转特性；把 Pitch 拉到 ±90° 附近，滚转与偏航的作用方向趋于一致，即万向锁（Gimbal lock）的表现，而此时四元数四个分量依然连续有效——这正是飞控内部用四元数而不用欧拉角做状态的原因。三轴同时非零时矩阵元素会明显交叉耦合，说明「先滚转、再俯仰、最后偏航」的顺序不可交换。

> [!NOTE] 演示采用上面的 ZYX 乘积（$R = R_z R_y R_x$，代码里即 `m00 = cy·cp` 那一组）。画面为轴测投影，仅用于理解方向关系，不参与任何飞控计算。

> [!IMPORTANT] 数值细节 / NORMALIZE
>
> 单位四元数需要每步归一化；长时间积分后的四元数会「变长」，旋转矩阵随之缩放，表现为姿态估计慢性失真。EKF 用误差状态法避免这一问题。

> **依据 / SOURCES**
> 「两大栈都用四元数表示姿态」可回源码确认：ArduPilot EKF3 的状态 `0..3` 即 `QuaternionF quat`（[AP_NavEKF3_core.h · state_elements](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/libraries/AP_NavEKF3/AP_NavEKF3_core.h)），PX4 EKF2 的 `ekf.h` 同样以四元数为首组状态并按 24 维协方差传播（[src/modules/ekf2/EKF/ekf.h:62, 907-940](https://github.com/PX4/PX4-Autopilot/blob/v1.14.0/src/modules/ekf2/EKF/ekf.h)）。
> SO(3) 性质、ZYX 欧拉角、$v' = q v q^{*}$、slerp、最小二乘校准与 $\tau = M\omega^2$ 的控制分配均为线性代数与刚体运动学的标准结论，不属于本页的原创判断。NED / FRD 与 ENU / FLU 的符号差异请把你自己的外参写成矩阵再逐轴核对，跨系统联调时这是最常见的错误来源。

---

## 05 · 信号与系统

**05 / SIGNALS & SYSTEMS** · 信号与系统：采样、滤波与相位代价。

滤波不是为了把曲线变漂亮，而是为了在噪声与相位之间取舍。采样率决定哪些振动会被折叠进控制带宽，滤波器决定剩下的噪声能穿过多少；滤波越重，相位滞后越大，振荡反而越难压。

### 采样与混叠

采样定理要求 $f_s > 2 f_{\max}$。陀螺以 1–8 kHz 采样，但电机振动可达数百赫兹到 1 kHz 以上。若 1 kHz 采样遇到 600 Hz 振动，它会被折叠到 400 Hz，混进姿态环——你看到的「控制振荡」，可能只是振动在采样后的别名。

$$f_{\mathrm{alias}} = \left| f - k\,f_s \right|$$

600 Hz 振动 @ 1 kHz 采样 → 折叠到 400 Hz。

工程做法是组合拳：ADC 前模拟低通、数字滤波、合理降采样，而不是只在控制输出端做一层滤波。开源 FPV 固件的常规做法是让陀螺采样率高于 PID 环速率，在数字域先滤波再降采样交给环路；具体倍率取决于目标板与固件配置，不要记成固定数字。

### 滤波器工具箱

| 滤波器 | 特性 | 代价与适用场景 |
| --- | --- | --- |
| PT1 一阶低通 | 实现简单，滚降约 20 dB/dec，相位滞后约 $\arctan(f/f_c)$ | 截止越低越平滑，延迟越大。适合噪声较小、对相位敏感的场景。 |
| Biquad 双二阶 | 可配置更低截止与更陡滚降，也能做陷波 | ArduPilot 与 PX4 的滤波链大量使用；阶数越高，相位代价越大，必须结合带宽评估。 |
| 动态陷波 / RPM Filter | 中心频率跟随油门或电机转速移动，压掉基频与谐波 | Betaflight 的 RPM Filter 按电机实时转速设置多个陷波，比固定陷波更精准。 |
| D 项单独滤波 | 微分对噪声最敏感 | 调 D 之前先看噪声频谱；D-term 滤波过低会引入延迟，过高又会发热，通常需要在试飞与日志之间来回平衡。 |

### 交互实验 05 · 一阶低通：截止频率的代价

![一阶低通滤波器的幅频与相频曲线，标出典型振动频段与截止频率](assets/img/demo-filter.png)

拖动截止频率，观察幅频与相频曲线。绿色区域是典型动力系统振动频段；相位滞后会直接吃掉控制环路的稳定裕度。

**演示内容**：上下两条曲线共用对数频率轴（10 Hz – 1 kHz）：上方为幅频响应 $|H|$（dB，0 到 −40），下方为相频响应 $\angle H$（0° 到 −90°）。图中以琥珀色底色标出动力系统典型振动频段（120 – 500 Hz），以竖虚线标出当前截止频率 $f_c$，并在曲线上标出 $f_c$ 处的 −3 dB 点。

**暴露的参数**：

| 控件 | 范围 | 默认值 |
| --- | --- | --- |
| 截止频率 $f_c$ | 20 – 300 Hz，步进 5 | 80 Hz |
| 预设：平滑优先 | $f_c = 40$ Hz | —— |
| 预设：平衡 | $f_c = 80$ Hz | —— |
| 预设：响应优先 | $f_c = 160$ Hz | —— |

模型为一阶 RC 低通：

$$|H| = \frac{1}{\sqrt{1 + (f/f_c)^{2}}} \qquad \angle H = -\arctan\left(f/f_c\right) \qquad \tau_g \approx \frac{1}{2\pi f_c}$$

图例三项：**幅频 / 相频**、**典型振动频段**、**截止频率**。四项实时指标按页面原标签为：**100 Hz 增益**（dB）、**100 Hz 相移**（°）、**等效群延迟**（$\tau_g \approx 1000/(2\pi f_c)$ ms）、**300 Hz 衰减**（dB，取绝对值）。

**应当观察到**：把 $f_c$ 从 160 拉到 40，100 Hz 的增益从接近 0 dB 一路掉到 −8 dB 左右，300 Hz 的衰减随之加深——安静确实换到了；但同一时刻 100 Hz 的相移从约 −32° 增大到约 −68°，群延迟从约 1 ms 涨到约 4 ms，这部分滞后会直接从姿态环的稳定裕度里扣掉。对照琥珀色振动带可以读出：陷波/低通压制的正是这一频段，而控制环的交越频率通常也落在这附近，所以「更静的滤波」与「更稳的回路」在物理上是相互冲突的。

> [!NOTE] 一阶 RC 低通模型：$|H| = 1/\sqrt{1+(f/f_c)^2}$，$\angle H = -\arctan(f/f_c)$，群延迟约 $\tau_g \approx 1/(2\pi f_c)$。

### 延迟从哪里来

总延迟 = 采样保持 + 滤波群延迟 + 计算 + 输出协议 + 电机与桨的响应。PWM 输出 400 Hz 意味着约 2.5 ms 的周期；DShot 更快，但电调与电机仍有固有时间常数。相位裕度被这些延迟一点点吃掉，表现就是「推 D 就振、减 D 又飘」。

> [!TIP] 工程顺序 / FILTER FIRST
>
> 先用日志找振动频率，再用陷波打掉它，最后才用低通收尾。盲目降低截止频率，只会用延迟换安静，最终在姿态响应上付出代价。

> **依据 / SOURCES**
> 本节可核对的部分都是公式代入：混叠频率 $f_{\mathrm{alias}} = |f - k f_s|$（600 Hz 落在 1 kHz 采样上即 400 Hz）、一阶 RC 的幅频 / 相频与群延迟 $\tau_g \approx 1/(2\pi f_c)$、PWM 400 Hz 对应 2.5 ms 周期——属信号与系统教材结论，本页演示图直接由这些公式算出。
> 振动量的判据与「先看频谱再调滤波」的做法来自 ArduPilot [Measuring Vibration](https://ardupilot.org/copter/docs/common-measuring-vibration.html)。
> **未给出数值的地方是有意为之：**各陷波的中心频率、Q 值与低通截止频率都依赖具体机架、桨与电机，任何「通用值」都会误导；请用你自己机型的 FFT / Blackbox 频谱定位。

---

## 06 · 开源飞控框架

**06 / OPEN SOURCE FIRMWARE** · 四大开源飞控：四种工程取舍。

PX4 的模块化、ArduPilot 的载具广度、Betaflight 的极致率环、iNAV 的导航折中。选型不是站队，而是看任务：你要的是科研集成、任务飞行，还是手动飞行的手感。

### PX4

`AUTOPILOT` · 科研与行业 · 模块化飞行栈 —— NuttX / uORB / EKF2 / ROS 2

发布/订阅总线把传感器、估计、控制与导航解耦为可替换模块。EKF2 是 24 维状态估计器（`_k_num_states{24}`，`src/modules/ekf2/EKF/ekf.h:62`，v1.14.0），原生支持 MAVLink、MAVSDK、ROS 2（uXRCE-DDS）与 Gazebo SITL。适合需要二次开发、集群与载荷集成的项目。

**适合**：科研、集群、行业应用、ROS 2 集成 · 文档：<https://docs.px4.io/>

### ArduPilot

`AUTOPILOT` · 任务飞行 · 跨载具自动驾驶仪 —— ChibiOS / EKF3 / Copter · Plane · Rover / Lua

同一套代码覆盖多旋翼、固定翼、车、船与潜艇。任务规划、航点、地形跟随与 Lua 脚本成熟，Mission Planner 与 QGC 双地面站生态。固定翼与长航时任务的首选。

**适合**：测绘任务、固定翼长航时、复杂任务脚本 · 文档：<https://ardupilot.org/>

### Betaflight

`FPV` · FPV 竞速 · 极致角速率环 —— STM32 / Gyro 8 kHz（典型） / Feedforward / Blackbox

以角速率控制为核心，feedforward、动态陷波、RPM Filter、Airmode 等特性围绕手感与响应优化；Blackbox 日志是调参标准工具。它**没有任务级自主航线**，但自 4.x 起内置 *GPS Rescue*：失控后按「爬升—回航—下降—上锁」兜底，默认参数即要求 `minSats = 8`、`allowArmingWithoutFix = false`、返航高度 30 m（`src/main/pg/gps_rescue_multirotor.c:33-50`）。这是应急手段，不是导航系统。

**适合**：穿越机、竞速、花飞与自由式飞行 · 文档：<https://betaflight.com/>

### iNAV

`NAVIGATION` · 远航与入门自主 · Betaflight 血统 —— BF 分支 / GPS 航点 / 返航 / 固定翼支持

保留 Betaflight 的调参与 OSD 体验，加上 GPS 航点、返航、定高与固定翼混控，适合远航 FPV 与轻量自主飞行；复杂任务与行业应用仍建议 ArduPilot / PX4。

**适合**：远航 FPV、固定翼入门、轻量航点任务 · 仓库：<https://github.com/iNavFlight/inav>

### 框架对照

**表：四大开源飞控框架对比**

| 维度 | PX4 | ArduPilot | Betaflight | iNAV |
| --- | --- | --- | --- | --- |
| 定位 | 模块化飞控栈 | 跨载具自驾仪 | FPV 率环固件 | 导航分支 |
| 载具 | 多旋翼 / 固定翼 / VTOL | 多旋翼 / 固定翼 / 车船潜 | 多旋翼为主 | 多旋翼 / 固定翼 |
| 状态估计 | EKF2（24 状态，`ekf.h:62`） | EKF3（24 状态，`AP_NavEKF3_core.h`） | 互补式姿态解算，无位置 EKF | 导航滤波器 + 姿态解算（依版本） |
| 实时系统 | NuttX | ChibiOS / NuttX | 裸机 + 协作调度器 | 裸机 + 协作调度器 |
| 控制循环量级 | 由 uORB 以 IMU 数据驱动，速率依版本与配置 | `SCHED_LOOP_RATE` 默认 400 Hz（可配） | PID 循环随陀螺速率，典型数 kHz | 同 BF 体系，典型 1–4 kHz（依目标） |
| 自主导航 | 完整（任务 / 航线 / 避障接口） | 完整（任务 / 航线 / 地形 / Lua） | 仅 GPS Rescue 应急返航 | 基础（航点 / 返航 / 定高） |
| 常用地面站 | QGroundControl | Mission Planner / QGC | BF Configurator | iNAV Configurator |
| 典型用户 | 科研 / 行业 | 任务 / 固定翼 | 竞速 / 花飞 | 远航 / 入门自主 |

> [!TIP] 选型捷径 / CHOOSE
>
> 穿越机 → Betaflight；航点测绘与固定翼长航时 → ArduPilot；科研、ROS 2 与集群 → PX4；想要 BF 的调参手感再加简单返航 → iNAV。四者的共同骨架都是「传感器 → 估计 → 控制 → 混控」，差异在模块边界、调度方式与工具链。

> **依据 / SOURCES**
> 表中可核对的数字均来自源码：[ArduPilot · AP_Scheduler.cpp:37-40](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/libraries/AP_Scheduler/AP_Scheduler.cpp)（`SCHED_LOOP_RATE` 默认：Copter / Heli / Sub 为 400，其余载具 50）；[PX4 · ekf.h:62, 907-940](https://github.com/PX4/PX4-Autopilot/blob/v1.14.0/src/modules/ekf2/EKF/ekf.h)（EKF2 状态数 24 与各状态编号）；[ArduPilot · AP_NavEKF3_core.h](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/libraries/AP_NavEKF3/AP_NavEKF3_core.h)（EKF3 的 `state_elements` / `Vector24`）；[Betaflight · gps_rescue_multirotor.c:33-50](https://github.com/betaflight/betaflight/blob/master/src/main/pg/gps_rescue_multirotor.c)（GPS Rescue 及其默认参数）。
> **标注为「典型 / 依配置」的条目**（Betaflight 陀螺速率、iNAV 循环量级、状态估计类型）只给量级方向，具体数值由目标板、固件版本与参数决定，本页不把它们当成结论；PX4 主循环不给单一数字，因为其速率由 uORB 订阅与调度决定而非全局常量。

---

## 07 · 地面站与调试

**07 / GCS & DEBUGGING** · 地面站与调试：把日志变成判断。

地面站是飞控的可视化外壳：参数、校准、日志、失效保护都在这里完成。会不会读飞控给出的那条文本，决定你是带着依据排障，还是靠猜。

### 四个地面站

| 地面站 | 标签 | 说明 |
| --- | --- | --- |
| QGroundControl | MAVLink | 跨平台（Windows / macOS / Linux / Android / iOS），同时支持 PX4 与 ArduPilot。航点规划、参数编辑、固件烧录、遥测与视频一体化。PX4 的默认地面站，也是 ArduPilot 的常用备选。 |
| Mission Planner | ArduPilot | Windows .NET 应用，对 ArduPilot 深度集成：完整参数树、日志分析、Autotune、地形数据与脚本。ArduPilot 用户的主力工具，复杂任务规划效率很高。 |
| Betaflight Configurator | Web Serial | Chrome / Edge 通过 Web Serial 连接飞控。图形化 PID 与滤波、OSD、模式、Blackbox 下载，改完即试飞。反馈直接，是 FPV 调参的标准入口。 |
| iNAV Configurator | Navigation | 延续 Betaflight 的调参体验，增加航点、返航、导航与固定翼设置页。远航用户从 BF 过渡到自主飞行时，学习成本最低。 |

**辅助工具**：MAVProxy · Flight Review（PX4 ULog）· Blackbox Log Viewer · u-center（u-blox GPS）· BLHeli Configurator · UAV Log Viewer

### 标准调试流程

1. **硬件与固件** —— 确认板型与固件匹配，检查供电与焊接。首次刷写后恢复默认参数，避免继承上一台机器的配置。
2. **传感器校准** —— 加速度计六面校准；指南针远离电源线与磁铁；陀螺静止校准，桌面不能有振动。
3. **机架与电机** —— 选择机架类型，核对电机序号、转向与桨向。不装桨先做电机测试，确认每个位置和方向都正确。
4. **遥控与模式** —— 通道映射、行程、失控保护、解锁开关与飞行模式。用地面站逐项验证，不要只看遥控器屏幕。
5. **GPS 与罗盘** —— 室外等星，检查卫星数与 HDOP；罗盘偏移量过大先排查干扰源，再考虑重新校准。
6. **悬停与自稳** —— 空旷场地低空悬停，确认无高频抖动、无持续漂移；记录电压、电流与温度基线。
7. **PID 与滤波** —— 先看振动频谱，再调滤波，最后 PID。每次只动一组参数并保存日志，逐步逼近而不是一次到位。
8. **日志复盘** —— 检查姿态跟踪、电机饱和、EKF 新息、电压跌落与 GPS 跳变，确认没有隐藏问题再进入下一轮。

### PID 调参方法

| 固件 | 方法 | 做法 |
| --- | --- | --- |
| Betaflight | 手动迭代 | 从默认值开始：先调 P 让响应跟手，再用 D 压超调，I 处理慢漂与风，FF 提升摇杆跟随。RPM / 动态陷波到位后再动 D。 |
| ArduPilot | Autotune | 官方流程是在 **AltHold** 里做：飞机先要在定高下「基本能飞」，因为整定靠的是三个轴的反复 twitch。它自动整定 Stabilize P、Rate 的 P/D 与最大角加速度，输出到 `ATC_RAT_*` 等参数。做之前先按官方建议把动态陷波（Harmonic Notch）配好，必要时先跑 QuikTune，否则自动整定会放大噪声甚至炸机。注意 Autotune 开关在 Stabilize 下也会生效——没准备好别拨。 |
| PX4 | 日志驱动 | 用 Flight Review 看角速率跟踪误差与电机输出。先确认估计与滤波正常，再微调 MC_ROLLRATE_P 等参数，用日志验证每一步。 |

经验对照（**经验判断 / 非源码结论**：它是排查顺序的提示，不是因果结论；同一现象的真实成因请用日志确认——振动频谱、电机饱和度、姿态跟踪误差）：

| 现象 | 优先怀疑 |
| --- | --- |
| 高频振 | 先滤波或降 D |
| 低频摆 | 降 I 或查重心 |
| 上升慢 | P 偏小或电压不足 |
| 刹车软 | FF / D 不足 |

> **依据 / SOURCES**
> ArduPilot 侧的整定流程、AltHold 前置条件、陷波先行与 `ATC_RAT_*` / `AUTOTUNE_AGGR` / `ATC_INPUT_TC` 的作用，取自官方 [AutoTune](https://ardupilot.org/copter/docs/autotune.html)、[Manual tuning of Roll and Pitch](https://ardupilot.org/copter/docs/ac_rollpitchtuning.html)、[Managing Gyro Noise](https://ardupilot.org/copter/docs/common-imu-notch-filtering.html)（CC BY-SA）。HUD 上的进度与结果文本核对自 [AC_AutoTune_Multi.cpp:119, 490-492](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/libraries/AC_AutoTune/AC_AutoTune_Multi.cpp)（Copter-4.4.4）。
> PX4 的日志复盘入口是 [Flight Review](https://review.px4.io/)，参数名如 `MC_ROLLRATE_P` 属其姿态/角速率控制器一组。Betaflight 的 PID 与 FF 结构可回源码看 [src/main/flight/pid.c](https://github.com/betaflight/betaflight/blob/master/src/main/flight/pid.c)。

### 日志分析：每种固件看什么

**表：不同固件的日志格式与关注指标**

| 固件 | 日志格式 / 工具 | 优先关注 | 典型判据 |
| --- | --- | --- | --- |
| Betaflight | Blackbox (.bbl) · Blackbox Log Viewer | 振动频谱、陀螺/设定值跟踪、电机输出、D-term 噪声 | 电机输出长时间贴顶 = 饱和；高频尖峰 = 机械共振或滤波不足 |
| PX4 | ULog (.ulg) · Flight Review | 振动、姿态跟踪、执行器饱和、EKF 新息、电池 | 角速率跟踪误差持续偏大 = 增益或延迟问题；新息超限 = 观测被拒绝 |
| ArduPilot | DataFlash (.bin) · Mission Planner | VIBE、RATE、IMU、GPS、EKF3 | 振动长期高于 30 m/s² 需处理；EKF 新息频繁超限先查 GPS/磁 |

> **依据 / SOURCES**
> 日志扩展名与工具为各项目的公开格式：Betaflight `.bbl`、PX4 `.ulg`（Flight Review）、ArduPilot DataFlash `.bin`。
> ArduPilot 的振动判据（低于 30 m/s/s 通常可接受、超过 60 几乎一定影响定高 / 定点，`Clip` 对应 16 G 削顶）取自 [Measuring Vibration](https://ardupilot.org/copter/docs/common-measuring-vibration.html)；该页同时说明 `LOG_BITMASK` 建议直接设为 65535、用 `LOG_FILE_RATEMAX` 控制体积——想复盘就先别省日志。
> 表中「典型判据」列给的是解读方向；具体阈值（贴顶比例、新息上限）请按你自己机型的基线判定，本页不虚构通用门限。

### HUD 报错速查：PreArm / Arm 在说什么

![HUD 报错速查专栏：读法三原则、MAV_SEVERITY 等级表与关键字过滤条](assets/img/gcs-hud.png)

HUD 上那行红字不是随机文案。ArduPilot 的解锁检查失败文本由 `check_failed()` 统一生成：先在原文前套上 `PreArm: %s` 或 `Arm: %s` 前缀，再按 MAVLink 的 `MAV_SEVERITY` 发给地面站（`libraries/AP_Arming/AP_Arming.cpp:217-262`，Copter-4.4.4）。前缀说明是哪一类检查拦住了你，等级说明该不该立刻管，文本才说明去查什么。下面每一条都按源码行号与官方文档逐条核对过。

> [!IMPORTANT] 读法三原则 / HOW TO READ
>
> 1. **先看等级再看字。** 拦住解锁的文本默认就是 CRITICAL，飞行中的失效保护同级别；INFO 与 NOTICE 多是进度和结果，DEBUG 是降级后的噪声。
> 2. **`PreArm:` 是「不让你解锁」，不是飞控坏了。** 官方流程是连上地面站、打开遥控器、试着解锁，HUD 会以红色显示**第一条**失败原因，逐条解决而不是同时抓。
> 3. **报错消失不等于问题解决。** 关掉某个检查位后该检查根本不再执行；仍会上报的分支会被降级成 DEBUG，多数地面站默认不显示（`AP_Arming.cpp:233-237`）。

**表：MAV_SEVERITY 等级、来源与处置优先级**

| 值 / 等级 | MAVLink 官方定义（摘要） | ArduPilot 中的典型来源 | 该不该管 |
| --- | --- | --- | --- |
| 0 EMERGENCY | 系统已不可用，属于 panic 级 | 飞控极少用 statustext 发这一级 | 立即处置，已起飞就降落 |
| 1 ALERT | 需要立即采取行动；非关键系统出错 | 同上 | 立即处置 |
| 2 CRITICAL | 必须立即采取行动；主系统失效 | 解锁检查失败的默认等级（`AP_Arming.cpp:233`）；EKF 新息超限、振动补偿启动 | 必须先解决，否则别起飞 |
| 3 ERROR | 次级 / 冗余系统出错 | 冗余传感器相关告警 | 当天处理 |
| 4 WARNING | 不解决将来会出错；官方举例为低电量告警 | 提前量告警（如 EKF 主核切换 `ekf_check.cpp:243`） | 记进检查项，落地查 |
| 5 NOTICE | 发生了不寻常的事，但不是错误，应查根因 | AutoTune 单轴完成与结果（`AC_AutoTune_Multi.cpp:490-492`） | 事后复盘时看 |
| 6 INFO | 正常运行信息，无需动作 | Arming motors（`ArduCopter/AP_Arming.cpp:717`）、AutoTune 进度 | 可忽略 |
| 7 DEBUG | 调试信息，正常运行不应出现 | 被关掉的检查位仍然上报时的降级等级（`AP_Arming.cpp:233-237`） | 排障时把地面站过滤等级放到最低 |

在线页面里这张表下面有一个关键字过滤框（`compass`、`HDOP`、`frame class`、`vibration`……），会实时隐藏不匹配的行并显示「命中 / 总数」；README 里的表格是完整静态版。

**表：ArduPilot Copter 常见 PreArm / Arm 报错、触发条件与出处**

| HUD 原文（源码字面量）· 出处 | 中文与触发条件 | 先查什么 |
| --- | --- | --- |
| `PreArm: 3D Accel calibration needed` · `AP_Arming.cpp:440` | 还没做加速度计（3D）校准 | 地面站完成加速度计校准；官方要求重做后让飞控预热再重启 |
| `PreArm: Accels inconsistent` · `AP_Arming.cpp:452` | 两颗加速度计差异超过阈值（文档举例 0.75 m/s/s，阈值即 ARMING_ACCTHRESH） | 重校 + 预热重启；持续失败按官方建议换飞控。内燃机动力机型可查 ARMING_OPTIONS bit 2 |
| `PreArm: Gyros inconsistent` · `AP_Arming.cpp:458` | 两颗陀螺一致性差（文档举例 ≥5 deg/s） | 上电后保持静止等校准完成；桌面有振动就换个地方 |
| `PreArm: Compass not healthy` · `AP_Arming.cpp:523` | 罗盘没有给出有效数据 | 查接线、罗盘是否启用、外参配置 |
| `PreArm: Compass offsets too high` · `AP_Arming.cpp:543` | 罗盘偏置超出 COMPASS_OFS_MAX | 远离机架金属与电源线重校；必要时按官方建议禁用内置罗盘 |
| `PreArm: Check mag field: …, max …, min …` · `AP_Arming.cpp:550` | 实测磁场强度超出允许区间 | 换场地（远离钢筋、扬声器、大块金属）后重校；阈值见 ARMING_MAGTHRESH |
| `PreArm: Compasses inconsistent` · `AP_Arming.cpp:556` | 多罗盘之间方向或场强对不上 | 核对 COMPASS_ORIENT，重校，必要时禁用内置 |
| `PreArm: GPS 1: Bad fix` · `AP_Arming.cpp:594` | 该 GPS 没有可靠定位 | 到开阔地等星；排查图传 / 电源的射频干扰 |
| `PreArm: AHRS: waiting for home` · `AP_Arming.cpp:606` | 还没有定位，无法设定 HOME 点 | 同上；室内基本无解，搬出去 |
| `PreArm: GPS positions differ by XX.Xm` · `AP_Arming.cpp:613` | 双 GPS 报告位置差过大（文档举例 ≥50 m） | 查两台 GPS 的安装朝向、接线与干扰源 |
| `PreArm: GPS and AHRS differ by X.Xm` · `AP_Arming.cpp:629` | GPS 与 EKF 位置差过大（文档举例 ≥10 m） | 等收敛或挪到天空开阔处再试 |
| `PreArm: High GPS HDOP` · `ArduCopter/AP_Arming.cpp:388` | HDOP 劣于 GPS_HDOP_GOOD；单独报这一条是为了避免和「完全没锁星」混淆 | 等星或换位置。官方明确：调大 GPS_HDOP_GOOD「很少是个好主意」 |
| `PreArm: Logging failed` / `No SD card` / `Logging not started` · `AP_Arming.cpp:317 / 321 / 1532` | 日志写不下去（卡坏、没插卡、写失败） | 格式化或换卡；确认 LOG_BITMASK。只是排障台架时，可以只关 LOGGING 这一个检查位 |
| `PreArm: Downloading logs` · `AP_Arming.cpp:325` | 正在下载日志，禁止解锁 | 等下载完成或重启飞控，别硬推油门 |
| `PreArm: Hardware safety switch` · `AP_Arming.cpp:672` | 硬件安全开关未按下（多在三脚架 / GPS 上） | 按一下开关；确无开关的板子按官方做法设 BRD_SAFETY_DEFLT=0 并重启（`AP_BoardConfig.cpp:167`） |
| `PreArm: Duplicate Aux Switch Options` · `AP_Arming.cpp:697` | 两个 RCx_OPTION 配了同一个辅助功能 | 用辅助功能表逐项对齐，删掉重复项 |
| `PreArm: Mode channel and RCn_OPTION conflict` · `AP_Arming.cpp:701` | 飞行模式通道同时被用作辅助功能 | 改 FLTMODE_CH 或该通道的 RCx_OPTION |
| `PreArm: Roll (RC1) is not neutral` · `AP_Arming.cpp:716` | 副翼 / 升降摇杆没回中（解锁要求中位） | 摇杆回中；反复出现就重做遥控器校准 |
| `PreArm: RC1_MIN is greater than RC1_TRIM` · `AP_Arming.cpp:760` | 通道行程配置自相矛盾（MIN / TRIM / MAX 关系错） | 重做遥控器校准，而不是手改单个 TRIM |
| `PreArm: Roll radio min too high` · `AP_Arming.cpp:1683` | 该通道 RCx_MIN 高于 1300，官方判定为校准不足 | 完整走一遍遥控器校准流程 |
| `PreArm: Radio failsafe on` · `AP_Arming.cpp:786` | 接收机已处于失控保护状态 | 打开遥控器、确认接收机链路；核对 FS_THR_VALUE / FS_OPTIONS |
| `PreArm: Motors: Check frame class and type` · `ArduCopter/AP_Arming.cpp:49` → `AP_Motors_Class.cpp:290` | 电机初始化失败，通常是机架类型无效。Copter 看的是 FRAME_CLASS / FRAME_TYPE | 选对机架类型后再解锁。跨机型时注意参数名不同，别把 Copter 的结论直接套到 Plane 垂起上 |
| `PreArm: Invalid MultiCopter FRAME_CLASS` · `ArduCopter/AP_Arming.cpp:257` | 多旋翼固件配了直升机机架（或反之） | 改 FRAME_CLASS 或刷对应载具的固件 |
| `PreArm: Interlock/E-Stop Conflict` · `ArduCopter/AP_Arming.cpp:24` | 电机互锁与急停 / 紧急停车同时被配置 | 去掉其中一个辅助功能，两者不允许并存 |
| `PreArm: Battery failsafe` · `ArduCopter/AP_Arming.cpp:157` | 电池已进入失控保护状态 | 查实际电压 / 容量与 BATT_LOW_VOLT、BATT_LOW_MAH 设置是否合理 |
| `PreArm: GCS failsafe on` · `ArduCopter/AP_Arming.cpp:530` | 遥测链路失控保护已触发 | 确认链路连接；核对 FS_GCS_ENABLE 与 FS_OPTIONS |
| `PreArm: Altitude disparity` · `ArduCopter/AP_Arming.cpp:124` | 气压计高度与 EKF 高度差过大（文档举例 ≥1 m） | 等 EKF 收敛、预热；持续不一致按官方建议重启飞控 |
| `PreArm: Need Position Estimate` · `ArduCopter/AP_Arming.cpp:462` | EKF 还没有位置估计（当前模式需要定位） | 到室外等星，确认罗盘与加速度计已校准，查 EK3_SRC 配置 |
| `PreArm: Need Alt Estimate` · `ArduCopter/AP_Arming.cpp:563` | EKF 还没有高度估计 | 预热、完成加速度计校准后再试 |
| `PreArm: EKF height variance` · `ArduCopter/AP_Arming.cpp:505` | 高度方向新息方差超限，官方归因于气压不稳或振动过大 | 按 Measuring Vibration 查 VIBE 与 Clip，再考虑减振 / 调滤波 |
| `PreArm: EKF compass variance` · `ArduCopter/AP_Arming.cpp:493` | 磁航向新息方差超限 | 远离金属与干扰，重校罗盘，必要时禁用内置罗盘 |
| `PreArm: Main loop slow (xxxHz < xxxHz)` · `AP_Arming.cpp:998` | 实测主循环低于**设定值**的 90%（判定式 `loop_rate_pct < 0.90`，不是固定 400 Hz）。Copter / Helicopter / Sub 的 `SCHED_LOOP_RATE` 默认 400，其余载具默认 50（`AP_Scheduler.cpp:37-38`） | 属 ARMING_CHECK_SYSTEM 位：等它恢复、关掉不用的功能、降低 SCHED_LOOP_RATE 或换更强的飞控（官方顺序） |
| `PreArm: Board (X.Xv) out of range 4.3-5.8v` · `AP_Arming.cpp:940` | 飞控供电轨电压超范围 | 查供电与 USB 线；官方提示仅用 USB 供电时插电池或换线 |
| `PreArm: Missing mission item: takeoff` · `AP_Arming.cpp:822` | ARMING_MIS_ITEMS 要求的任务项没出现在航点里 | 补上 TAKEOFF / LAND / RTL，或改 ARMING_MIS_ITEMS 的要求 |
| `PreArm: terrain disabled` / `waiting for terrain data` · `AP_Arming.cpp:1096` / 官方文档 | 航点用了地形高度但地形功能未启用 / 数据未到 | 设 TERRAIN_ENABLE=1 或改用绝对 / 相对高度；同时核对 RTL_ALT_TYPE |
| `Arm: Throttle too high` · `ArduCopter/AP_Arming.cpp:635` | 注意前缀变成 `Arm:`：这是解锁瞬间的检查（手动油门类模式要求油门零位） | 油门收到底再解锁；不要靠关 RC 检查位绕过 |
| `Arm: Leaning` · `ArduCopter/AP_Arming.cpp:609` | 机体倾斜角大于 ATC_ANGLE_MAX | 把飞机放平 |
| `Arm: AUTO mode not armable` · `ArduCopter/AP_Arming.cpp:597` | 当前模式不允许解锁（文本里的模式名是运行时填入的） | 先切到可解锁模式（如 Loiter / Stabilize），或按要求设置 RTL_OPTIONS |

#### 飞行中也会出现的地面站文本

| HUD 原文 · 出处 | 等级 | 触发条件（源码核对） | 含义与动作 |
| --- | --- | --- | --- |
| `EKF variance` · `ArduCopter/ekf_check.cpp:86` | CRITICAL | 方差超限累计 10 次（10 Hz 判定，约 1 秒）后触发 EKF 失控保护；同一告警最快每 30 秒发一次（`EKF_CHECK_WARNING_TIME`） | 估计已不可信。动作由 `FS_EKF_ACTION` 决定：1 降落 / 2 定高 / 3 连 Stabilize 也降落；阈值由 `FS_EKF_THRESH` 设定（0.6 严格、0.8 默认、1.0 宽松），见 `ArduCopter/Parameters.cpp:385-397`。落地查振动、GPS 与磁干扰 |
| `EKF Failsafe: changed to RTL Mode` · `ekf_check.cpp:194` | CRITICAL | EKF 失控保护动作已切换飞行模式 | 知道发生了什么，别当成遥控器失灵 |
| `EKF Failsafe Cleared` · `ekf_check.cpp:208` | CRITICAL | 方差重新回到阈值内 | 已恢复，但事件已记入日志，仍要复盘 |
| `Vibration compensation ON` · `ekf_check.cpp:289` | CRITICAL | `FS_VIBE_ENABLE=1`、已解锁、处于非手动油门模式，且垂直速度新息为正 + 方差 > 1.0（或 EKF 判定受振动影响）持续 1 秒以上 | 位置环已切到抗振增益：这不代表修好了振动，只是暂时不让它污染高度 / 位置。落地做减振与滤波 |
| `Vibration compensation OFF` · `ekf_check.cpp:304` | CRITICAL | 条件消失约 15 秒后自动恢复 | 同上，属事件通知 |
| `EKF primary changed:n` · `ekf_check.cpp:243` | WARNING | EKF3 主核（lane）发生切换 | 切换本身是保护机制；频繁切换说明某核被持续判坏 |
| `AutoTune: Roll R 25%` · `AC_AutoTune_Multi.cpp:119` | INFO | 单轴整定进度（按 AUTOTUNE 成功计数推进） | 正常进行中 |
| `AutoTune: Roll complete` + 结果行 · `AC_AutoTune_Multi.cpp:490-492` | NOTICE | 单轴完成，随后两行给出 Rate 的 P/I/D 与 Angle P、最大加速度 | 官方要求把结果读一遍再保存；不认就退回原参数 |
| `Arming motors` · `ArduCopter/AP_Arming.cpp:717` | INFO | 解锁成功 | 正常操作信息 |

#### 看不到报错怎么办

1. **确认「第一条」** —— 官方说明：HUD 只显示**第一个**失败原因（红色）。解决一条后可能立刻冒出下一条，这是正常流程，不是报错乱跳。
2. **检查位是否被关** —— `check_failed()` 里有一条容易踩空的规则：如果对应检查位没在 ARMING_CHECK 中开启，同一条文本会以 DEBUG 级别发出（`AP_Arming.cpp:233-237`），默认就被地面站过滤掉。把显示等级调到最低，或把检查位打开。
3. **它在等你解锁** —— 未解锁时失败的 PreArm 项约每 30 秒重发一次；只想在解锁失败瞬间看到，就设 ARMING_OPTIONS bit 1（官方文档）。
4. **全关也解不了** —— ARMING_CHECK=0 只是「只做强制检查」：遥控器是否在校准中、串口协议冲突，加上 Copter 的强制 GPS 与高度估计检查仍会执行（`AP_Arming.cpp:1539-1548`、`ArduCopter/AP_Arming.cpp:660-674`）。所以「检查全关还解不了锁」是设计如此。
5. **日志侧一起看** —— 报错是瞬间的，日志是连续的。官方建议 LOG_BITMASK 直接开成 65535（要压体积用 LOG_FILE_RATEMAX，而不是逐项关掉），否则复盘时会缺 VIBE、EKF3、GPS 这些关键消息。
6. **查不到就回源码** —— 地面站的中文翻译与社区表格都可能滞后。按上表的英文原文回到对应固件 tag 的源码里搜字面量，是唯一不会骗人的确认方式。

> [!WARNING] 版本与机型 / 别把口诀跨版本套
>
> 本节的参数名按 **Copter-4.4.4** 源码核对。`ARMING_CHECK`（位掩码＝**要执行**哪些检查，默认 1＝All）在 4.4.4（`AP_Arming.cpp:141`）与 4.6.3（`:164`）都存在；到 **4.7.0** 该项已被 `ARMING_SKIPCHK`（位掩码＝**要跳过**哪些，默认 0，-1 跳过全部非强制项）取代（`AP_Arming.cpp:201`），官方 Pre-Arm 文档与参数表现在描述的都是后者。语义相反，拿旧口诀改新固件会把检查关反。
> 机型侧：PreArm 检查走的是共用库 `libraries/AP_Arming`（Plane-4.4.4 与 Copter-4.4.4 的该文件字节完全一致，MD5 `00089b4f…`），所以文本可以共用；但**参数名与行为不能跨机型套用**，机架 / 电机类检查在 Copter 上对应 FRAME_CLASS，Plane 的垂直起降另有一套参数。官方也明确：除台架测试外不要禁用解锁检查。

> **依据 / SOURCES**
> 源码逐行核对自 ArduPilot 官方仓库对应 tag：[libraries/AP_Arming/AP_Arming.cpp](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/libraries/AP_Arming/AP_Arming.cpp) · [ArduCopter/AP_Arming.cpp](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/ArduCopter/AP_Arming.cpp) · [ArduCopter/ekf_check.cpp](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/ArduCopter/ekf_check.cpp) · [AP_Motors_Class.cpp](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/libraries/AP_Motors/AP_Motors_Class.cpp) · [AC_AutoTune_Multi.cpp](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/libraries/AC_AutoTune/AC_AutoTune_Multi.cpp)。
> 中文释义与处置取自官方 [Pre-Arm Safety Checks](https://ardupilot.org/copter/docs/common-prearm-safety-checks.html)（CC BY-SA，含 Message / Cause / Solution 全表）与 [Measuring Vibration](https://ardupilot.org/copter/docs/common-measuring-vibration.html)；参数含义见 [Copter 参数表](https://ardupilot.org/copter/docs/parameters.html)（LOG_BITMASK、ARMING_SKIPCHK）。
> 等级定义取自 MAVLink [common.xml · MAV_SEVERITY](https://mavlink.io/en/messages/common.html#MAV_SEVERITY)。
> **线索与勘误：** 条目范围参考社区整理《史上最全｜ArduPilot 地面站 HUD 报错速查》（低空主理人 · 虎总宝宝，2026-11-24，按正则统计 `GCS_SEND_TEXT()` 与 `check_failed()` 得 353 条）；本文未直接采用其结论，全部回源码复核。其中「等级取自 `GCS.h:1444`」在 Copter-4.4.4 不成立——该文件只有 1326 行，`GCS_SEND_TEXT` 宏定义在 `GCS.h:1305-1323`，而 `MAV_SEVERITY` 枚举本身来自 MAVLink 的 `common.xml`。

### 常见故障排查

下表是**现场经验归纳**，不是源码结论：同一现象往往有多条成因，顺序只表示「先查便宜的、再查麻烦的」。凡涉及 ArduPilot 的具体判据（新息方差、HDOP、振动阈值、日志开关），以上一节带行号的条目为准。

**表：无人机常见故障与排查路径**

| 现象 | 常见原因 | 排查顺序 |
| --- | --- | --- |
| 无法解锁 | ArduPilot：见上表逐条 `PreArm:` 原文（校准、罗盘 / GPS、安全开关、日志、油门与模式冲突等）。Betaflight：看 Configurator 顶部的 arming disable 提示，以界面实际给出的条目为准 | 先读地面站给出的那条原因，再按提示逐项通过 arming check；不要靠关检查位绕过 |
| 起飞即侧翻 | 电机序号 / 转向 / 桨向错误、飞控安装方向未设、混控选错 | 拆桨电机测试 → 核对机架类型与板载朝向 → 检查桨的旋转方向 |
| 悬停漂移 | 罗盘干扰、加速度计未校平、重心偏移、光流 / GPS 未就绪 | 室外重校罗盘 → 检查电流线走向 → 校平与配重 |
| 高频振荡 | D 过大、滤波过开、机架共振、桨叶损伤 | 看 FFT 找频率 → 检查桨与软安装 → 再收滤波或降 D |
| 低频摆动 | I 过大 / 积分饱和、重心偏、持续风扰 | 降 I → 检查重心 → 看姿态跟踪日志 |
| 电机过热 | 时序 / 进角不当、轴承磨损、桨过大、D 项长期高负载 | 摸温度 → 换桨 / 电机 → 检查 ESC 设置与 D 值 |
| GPS 丢星 / 漂移 | 天线被遮挡、图传或电源干扰、多径 | 换天线位置 → 远离干扰源 → 查看 HDOP 与新息 |
| 返航异常 | 返航高度 / 速度设置、航向错误、强风 | 检查 RTL 参数 → 验证航向一致性 → 先用定高悬停确认 |

> [!CAUTION] 合规与安全 / SAFETY
>
> 在允许的空域飞行，远离人群、机场与敏感设施；超视距飞行前确认当地法规与链路冗余。技术再熟，也不要用起飞去验证一个本可以在地面检查的问题。

---

## 08 · 起飞检查清单

**08 / PRE-FLIGHT CHECKLIST** · 起飞前 12 项检查。

把检查清单变成肌肉记忆。勾选状态保存在本机浏览器，出发前逐项确认，未通过的项目不要靠起飞去碰运气。

> [!NOTE] 在线页面里，这一清单的标题为 `PRE-FLIGHT · 起飞前检查`，初始状态显示 `0 / 12 · 未完成`；12 项可逐条勾选，计数与进度条实时刷新，勾选状态由浏览器 `localStorage` 持久化保存，键名为 `flightcore-preflight-v1`，并提供「重置清单」按钮。下面的复选框在 GitHub 上只作展示，不会保存状态。

- [ ] 桨叶方向与电机转向一致，桨叶无裂纹、螺母紧固
- [ ] 飞控、加速度计、罗盘、陀螺仪校准完成
- [ ] 遥控器通道、行程与飞行模式映射正确
- [ ] 解锁开关、失控保护与低电压保护已设置
- [ ] GNSS 已 3D 定位且 HDOP 优于 `GPS_HDOP_GOOD`（ArduPilot 的 `PreArm: High GPS HDOP` 即此判据）；用 Betaflight GPS Rescue 时其默认 `minSats = 8`
- [ ] 罗盘无磁干扰，机头指向与实际一致
- [ ] 电池电压、内阻与固定绑带检查
- [ ] 重心在几何中心，机架螺丝与机臂无松动
- [ ] 图传 / 遥控频点与飞场其他人不冲突
- [ ] 日志存储空间与遥测链路正常
- [ ] 返航高度、地理围栏与空域合规确认
- [ ] 起飞点空旷、无人员与障碍，风向与风速可接受

### 接下来学什么

1. [PX4 中文文档：从模块结构到 SITL 仿真](https://docs.px4.io/main/zh/)
2. [ArduPilot 开发文档：Copter 调参与日志](https://ardupilot.org/ardupilot/)
3. [Betaflight 文档：滤波、PID 与 Blackbox](https://betaflight.com/docs)
4. [MAVLink 协议：地面站与飞控的通信约定](https://mavlink.io/zh/)

> **内容核对说明 / VERIFICATION LOG**
> 本轮核对时间 **2026-12-01**，源码取自 ArduPilot `Copter-4.4.4` / `Plane-4.4.4` / `Copter-4.6.3` / `4.7.0` 标签、PX4 `v1.14.0`、Betaflight `master`。凡是能落到文件与行号的结论，正文已就地标注；给不出出处的内容按下面两种方式处理。
> **已删除：**「多旋翼 8–15 m/s 效率改善明显」（无来源，且拐点随机型而变，改为要求自己实测的电流—空速曲线）；「互补滤波 α 常用 0.95–0.99」（不存在通用取值，改为与采样率的关系式）；「USB 连接导致 Betaflight 无法解锁」（未在其源码中找到对应的解锁阻止项）。
> **已降级为「典型 / 依配置」：**各固件的主循环与陀螺采样速率、Betaflight 与 iNAV 的状态估计类型——这些数值由板级目标、固件版本和参数决定，不作为结论表述。
> **已更正：**「Betaflight 无自主导航」→ 实际提供 `GPS Rescue`（`src/main/pg/gps_rescue_multirotor.c:33-50`）；「EKF 报错等级取自 `GCS.h:1444`」→ `GCS_SEND_TEXT` 宏在 `GCS.h:1305-1323`，该文件仅 1326 行，等级枚举定义在 MAVLink 的 `common.xml`；「`ARMING_CHECK` 语义」→ 4.7.0 起参数已改为取反语义的 `ARMING_SKIPCHK`。
> **仍是经验判断：**第 07 节「常见故障排查」表、第 04 节 PID 调参顺序、气动章节的定性描述（动量理论与叶剖面理论的标准结论）。它们给出的是排查方向而非可引用数值，实际判据请以对应固件源码与官方文档为准。
> **2026-12-30 新增「仿真与实战」：**新增 09–14 六个章节页与总览页 [simulation.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/simulation.html)，搜索索引从 276 条扩到 489 条。**已更正：**「SITL 能接哪些仿真器」表里 RealFlight 一行原写 `-Mflightaxis`——核对 [RealFlight 页面](https://ardupilot.org/dev/docs/sitl-with-realflight.html) 与 `Tools/autotest/sim_vehicle.py`（Copter-4.6.3：`-M` 是 `--mavlink-gimbal`，覆盖仿真模型的是 `--model`）后，改为 `-f flightaxis:<IP>` 或 Mission Planner 里 Model 选 `flightaxis`；PX4 多机总览页的 SIH「6 种载具」与 SIH 专页的「8 种、仅四旋翼 Stable」不一致，正文按专页标注。**标为经验判断：**第 09 节的现场经验、第 10 节的多机现场经验、第 13 节的多机仿真经验、第 14 节的落差顺序与交付清单。
> **2026-12-30 新增「多机协同与异构地面站落地难点」小节：**第 14 章插入一节（协议墙、三个通信硬指标、联调测试单），搜索索引从 489 条扩到 504 条，章内其后各节编号顺延。STANAG 4586 四层架构与 LOI 1–5 依据公开解读（标准正文受控分发，条款以最新官方文本为准）；三个硬指标、联调测试单与 15%–30% 丢包标为经验总结 / 建议测试条件。

---

## 仿真与实战 · 总览

**SIMULATION & FIELD / 仿真与实战** · 六章，从电脑里的 SITL 走到真机现场。

读法建议：先在电脑上把 SITL 单机跑通，把解锁、模式、参数和日志都摸熟；再用 Simulink 做外部动力学与控制研究；接着用 SITL 多机预演编队与系统 ID 管理；最后把同一套流程带到单机实飞与多机实飞现场。项目实战难点放在最后一章，但值得在动手之前先读一遍。

总览页 [simulation.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/simulation.html) 以六张卡片列出每章的核心问题、主题标签与节数：

| 编号 | 章节 | 卡片上的主题标签 | 在线页面 |
| --- | --- | --- | --- |
| 09 | [单机实飞](#09--单机实飞) | 首飞五原则 · 解锁前检查与常见拦截 · 解锁 / 上锁动作与自动上锁 | [real-flight-single.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/real-flight-single.html) |
| 10 | [多机实飞](#10--多机实飞) | 电台对与 Mesh 电台 · MAV_SYSID 与 NetID 分组 · 逐架起飞与手动接管 | [real-flight-multi.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/real-flight-multi.html) |
| 11 | [SITL 仿真-单机](#11--sitl-仿真-单机) | 能接哪些仿真器 · 端口与数据流 · sim_vehicle.py 常用参数 | [sitl-single.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/sitl-single.html) |
| 12 | [Simulink 仿真-单机](#12--simulink-仿真-单机) | JSON 行格式与字段 · 锁步与 no_lockstep · TCP/UDP 工具箱与示例 | [simulink-single.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/simulink-single.html) |
| 13 | [SITL 仿真-多机](#13--sitl-仿真-多机) | Swarming：--count 与偏移线 · PX4 四条多机路线 · 系统 ID 与端口规则 | [sitl-multi.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/sitl-multi.html) |
| 14 | [项目实战难点](#14--项目实战难点) | 六类工程难点 · 现象与排查表 · 多机异构地面站 | [project-pitfalls.html](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/project-pitfalls.html) |

---

## 09 · 单机实飞

**09 / REAL FLIGHT · SINGLE** · 单机实飞：把第一次起飞变成可复现的流程

首飞能不能顺利，取决于起飞前你检查了多少件小事。这一章把 PX4 的首飞原则、ArduPilot 的解锁前检查与解锁动作串成一条可以直接照着走的流程；第一次低空悬停，只是这条流程的最后一步。

### 首飞前先想清楚五件事

PX4 官方的《First Flight Guidelines》给出五条原则。它们读起来很朴素，但每一条背后都对应一类真实事故，而且不随固件、机型或参数改变。

1. **先了解法规** —— 许多地方对无人机飞行有严格规定：按重量、用途或机型，可能需要执照或许可。起飞前先弄清楚所在地区的飞行法规，该申请的空域提前申请。
2. **选一块好场地** —— 开阔是第一要求：附近没有高树、山坡或建筑，否则 GNSS 接收会变差；100 米（300 英尺）内没有人；100 米内也没有房子、车辆、水面、玉米地这类「掉下来就不妙」或「掉进去就找不到」的目标。官方特别注明：100 米只是经验值，法规往往有更明确的距离要求，取更严的那个。
3. **带上一位老手** —— 第一次飞，请一位有经验的人在场：帮你过一遍起飞前检查，出了问题能在第一时间给出判断或接管。
4. **先做飞行计划** —— 起飞前就想好整条路线，以及飞机在哪里、以什么方式降落。首飞不需要复杂航线，但一定要有明确的起落点。
5. **把损失控制在最小** —— 全程手动飞、全程保持视距，在没有人也没有障碍物的安全区域内活动。一旦开始失去控制且无法拉回，就在空旷处尽快落地——尽早落地远比让它飞向人群或飞远失联要好。起飞前把遥控器上的紧急开关位置摸熟，官方也建议为此专门配置一个紧急开关。

### 解锁前：飞控到底在拦什么

ArduPilot 在解锁时会把一组安全检查跑一遍。任何一项失败，解锁被拒绝，原因以红色文字显示在地面站 / HUD 上。未解锁期间，失败的检查大约每 30 秒重新播报一次（把 `ARMING_OPTIONS` 的 bit 1 置 1 可以关掉周期播报，只在解锁失败时提示）。红色文字的第一条通常就是当前最主要的原因：先解决它，再尝试解锁看下一条。

官方文档的措辞很重：**绝不关闭解锁检查（`ARMING_SKIPCHK` 不为 0，旧版本中对应的是取反语义的 `ARMING_CHECK`）**，台架测试除外；任何解锁失败，都必须在再次尝试飞行之前解决。下面列出首飞现场最常撞上的六条提示、它们的含义与现场该做的事——更完整的 HUD 报错速查见[地面站与调试](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/gcs.html)一章。

**表：首飞现场最常见的解锁拦截提示与处理**

| 解锁提示 | 意味着什么 | 现场该做什么 |
| --- | --- | --- |
| `3D Accel calibration needed` | 加速度计还没有做过校准 | 回到地面站完成六面校准；校准后不要改变飞控的安装方向 |
| `Compass not calibrated` | 罗盘偏移量为零，或检测到的罗盘数量发生了变化 | 重新做罗盘校准；若反复出现，先检查线缆与新增的磁干扰源 |
| `Compass offsets too high` | 罗盘偏移参数过大，通常意味着机身磁干扰 | 把罗盘移离金属件后重新校准；或禁用内部罗盘、按需调高 `COMPASS_OFFS_MAX` |
| `AHRS: waiting for home` | GPS 还没定位，没有 Home 点 | 到室外开阔处等卫星数稳定；确认罗盘与加计已校准，并排除可能干扰 GPS 的射频源 |
| `Hardware safety switch` | 硬件安全开关还没按下 | 短按飞机上的安全开关（通常在 GPS 模块上）；除非明确知道后果，不要设置 `BRD_SAFETY_DEFLT=0` |
| `Battery below minimum arming voltage` | 电池电压低于 `BATT_ARM_VOLT` 设定的门槛 | 换一块满电电池；或按所用电池修正门槛与监测参数 |

还有一条容易忽略的环境类检查：`ARMING_NEED_LOC=1`（「Need location」）启用后，没有有效定位就无法解锁。官方建议需要 RTL、Loiter 等依赖位置的模式时把它打开——否则飞控允许你在没有 GPS 定位时解锁，那些模式也就无从谈起。

### 解锁与上锁：动作、自动逻辑与例外

ArduPilot 多旋翼在默认配置下用遥控器摇杆解锁。官方步骤本身就是一份逐项检查表：

1. **打开遥控器，再接电池** —— 先打开遥控器，然后接上 LiPo 电池。红蓝灯会闪烁几秒，此时陀螺正在校准——不要移动飞机。
2. **等解锁前检查跑完** —— 检查自动进行；若有问题，LED 闪黄，失败原因显示在地面站上。回到上一节，把拦截项逐条处理掉。
3. **确认飞行模式开关在安全模式** —— 拨到 Stabilize、ACRO、AltHold、Loiter 或 PosHold 之一。这是首飞该用的手动 / 自稳模式。
4. **按安全开关** —— 如果飞控带硬件安全开关，按住直到指示灯常亮。
5. **要用自主模式，先等 GPS 锁定** —— 计划使用 Loiter、RTL、Auto 等自主模式时，先切到 Loiter 或 PosHold，等 LED 闪绿，表示 GPS 已锁定。
6. **解锁** —— 油门收到最低、方向舵打最右，保持 5 秒。解锁后 LED 常亮，桨开始转动。注意方向舵不要打右超过 15 秒，否则会触发 AutoTrim。
7. **推油门起飞** —— 缓慢推油门离地，进入下一节。

两条自动逻辑要记住：在 Stabilize、ACRO、AltHold、Loiter、PosHold 任一模式下，油门停留在最低位 15 秒，飞机会自动上锁；主动上锁的动作则是油门最低、方向舵打左保持 2 秒。如果遥控器上配置了解锁 / 上锁开关（`RCx_OPTION` 设为 153、154 或 160 解锁，设为 81、153 或 154 上锁），也可以一键完成。

并不是所有模式都允许解锁。AUTO 默认拒绝解锁（除非 `AUTO_OPTIONS` bit 0 置位「Allow arming in mode」）；AUTOTUNE、BRAKE、CIRCLE、FLIP、LAND、RTL、SMARTRTL、SYSID、AVOIDADSB、FOLLOW 同样不允许。GUIDED 是个例外：在地面站发 MAVLink 的 `DO_ARM/DISARM` 命令、用 Lua 脚本，或在 `GUID_OPTIONS` 开启后使用辅助开关，都可以解锁。

### 离地后的第一分钟

首飞的目标不是飞得漂亮，而是把系统在真实环境里验证一遍。离地一米左右稳住，悬停几秒，同时看三件事：有没有明显的高频抖动或异响（振动与机械）；松杆后有没有持续往一个方向漂（重心、罗盘或校准）；姿态是否跟手（飞控方向与电机顺序）。任何一项不对，立刻落地、上锁，回地面站看日志——而不是升高了再试。

首飞也应该有计划地「浅尝辄止」：先自稳悬停，再小幅平移；GPS 锁定良好时切一次 Loiter 看定点和返航方向；确认一切正常就主动降落，不要因为「感觉不错」就把电池飞到低电量。第一次飞行的价值在于拿到一份干净的日志和一条可信的基线。

### 首飞之后：按官方路线图继续

落地、上锁、拔电池之后，ArduPilot 的 *First Flight* 文档给出了一串后续步骤，它们就是首飞成功后的路线图：解锁前检查、解锁与上锁、起飞前清单、给新手的离地建议（Getting Off the Ground）、起飞油门斜率、调参（Tuning）、测量振动、设置悬停油门、Save Trim 与 AutoTrim、推力损失与偏航失衡告警、室内飞行、花式飞行。按这个顺序逐项去做，比一次性追求「调好」可靠得多。

> [!TIP] 现场经验 / FIELD NOTES
>
> 几条不在官方文档里、却能显著降低首飞损失的习惯：首飞不带云台与贵重载荷；电池留出足够余量，降落用掉的不只是悬停时间；起飞点选在下风向，让意外漂移远离人和道路；上电前先确认遥控器摇杆通道方向与模式开关位置；老手的手放在遥控器模式开关附近，而不是等失控了再递遥控器。这些是经验判断，不是文档结论——但它们与「把损失控制在最小」是同一条原则。

> **依据 / SOURCES**
> 首飞五条原则出自 PX4 官方文档 [First Flight Guidelines](https://docs.px4.io/main/en/flying/first_flight_guidelines.html)；100 米为官方标注的经验值（rule of thumb），并注明法规可能另有距离要求。解锁步骤、5 秒解锁动作、方向舵超过 15 秒触发 AutoTrim、油门最低 15 秒自动上锁、2 秒上锁动作、不允许解锁的模式表、`ARMING_NEED_LOC` 与 `RCx_OPTION` 开关值，出自 ArduPilot [Arming the motors](https://ardupilot.org/copter/docs/arming_the_motors.html)；解锁拦截文本与处理方式出自 [Pre-Arm Safety Checks](https://ardupilot.org/copter/docs/common-prearm-safety-checks.html)（表中加计、罗盘、安全开关、电池四类条目均为该页原文）；「绝不关闭解锁检查」是对官方警告的转述（`ARMING_SKIPCHK` 为当前参数名，4.7.0 之前为 `ARMING_CHECK`）；周期播报约 30 秒与 `ARMING_OPTIONS` bit 1 出自同页。首飞之后的步骤列表出自 ArduPilot [First Flight with Copter](https://ardupilot.org/copter/docs/flying-arducopter.html) 的目录。「现场经验」卡片内为经验判断，非文档结论。

---

## 10 · 多机实飞

**10 / REAL FLIGHT · MULTI** · 多机实飞：一套地面站，多架飞机

多机实飞和单机实飞在飞控层面没有区别，难点全部在「管理」：谁是谁、谁的链路是谁的、谁先飞。只要系统 ID 和链路分组没做好，后面每一步都会踩坑。

### 设备清单：一套系统要准备什么

ArduPilot 官方的「Multi-Vehicle Flying」先列设备。和单机相比，多出来的只有三类东西：能让每架飞机各连各的遥测链路、能同时显示和控制多架飞机的多机地面站，以及每架飞机自己的遥控器。

**表：多机实飞的设备清单与两种遥测链路方案**

| 类别 | 方案 | 说明 |
| --- | --- | --- |
| 遥测链路 · 多对独立电台 | 每架飞机一条数传链路，按「对数」准备（例如两倍于飞机数量的电台，一发一收为一对）；每对电台占用地面站一个 USB 口，数量多时用一个 USB HUB 扩展 | 配置最直观，链路彼此物理隔离 |
| 遥测链路 · Mesh 组网电台 | DroneBridge（ESP32）、RFD900 等支持 Mesh 组网的电台：每架飞机一个节点，地面站电脑再加一个节点 | 多机共用一张网络，节点更少 |
| 地面站 | 支持同时显示与控制多架飞机的 GCS，例如 Mission Planner、QGroundControl | 下文以 Mission Planner 为例 |
| 遥控器 | 每架飞机一个 | 手动接管靠它 |

### 地面准备：先让每架飞机「有名有姓」

官方文档的 Pre-Flight Setup 只有五步，核心是两件事：给每架飞机一个唯一的系统 ID，给每条链路一个唯一的信道。

1. **设置唯一的 MAV_SYSID** —— 逐架连接飞控，把 `MAV_SYSID` 设为互不相同的值：第一架 1、第二架 2，以此类推。系统 ID 是地面站区分飞机的唯一凭据。
2. **为每对 SiK 电台设置唯一 NetID** —— 第一对电台的 `NetID` 设为 23，第二对设为 24……同一个 NetID 的电台会互相通信，不同 NetID 才彼此隔离。
3. **每对电台一端接飞机，一端接地面站电脑** —— 按「对」逐一接好；地面站一侧的 USB 口不够就用 USB HUB。
4. **在 Mission Planner 中连接每一路** —— 在 Connect 按钮左侧点鼠标右键，选「Connection Options」，勾选每个遥测电台所在的 COM 口，然后点 Connect。
5. **确认所有飞机都出现在地图上** —— 并在连接下拉框中各自可选。如果链路偏忙，可把每架飞机的遥测数据速率调低，减轻网络流量。

### 起飞、切机与手动接管

多机时，Mission Planner 用「连接下拉框」决定当前显示和控制的是哪一架飞机；所谓切机，就是切换这个下拉框。官方给出的 Copter 最小测试流程只有五步，每一步都只作用于当前选中的那一架：

1. **逐架切到 GUIDED** —— 每架飞机都要切到 GUIDED 模式，才会接受地面站发出的位置指令。
2. **逐架起飞** —— 在地图上点右键，选「Takeoff」，输入 2 m。一次只起飞一架。
3. **Fly to Here** —— 先选中目标飞机的连接，再在地图上右键选「Fly to Here」，把它移到目标点。
4. **用 Land 或 RTL 结束** —— 把每架飞机的模式改为 Land 或 RTL，让飞机自己降落或返航。
5. **手动接管** —— 随时用这架飞机自己的遥控器切到 AltHold、Loiter 等手动模式，重新拿回控制权——这就是每架都要配遥控器的原因。

使用 QGroundControl 时逻辑相同：多机场景下用下拉框选择当前「焦点」飞机（in focus），之后的指令只作用于它。

### 进阶：Follow 模式、Swarming 与 MAVProxy

官方多机页面指向两个延伸方向：Mission Planner 的 [Swarming](https://ardupilot.org/planner/docs/swarming.html)（把任务分发给多架飞机）与 [Follow 模式](https://ardupilot.org/copter/docs/follow-mode.html)（飞机跟随地面目标）；命令行一侧则由 [MAVProxy 的 Multiple Vehicle Guide](https://ardupilot.org/mavproxy/docs/getting_started/multi.html) 覆盖。它们都适合在 SITL 里先演练——第 13 章的 [SITL 多机](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/sitl-multi.html)就是实飞前最好的排练场。

### 多机现场经验

官方文档给的是最小可用流程。实飞现场还有几条经验，能显著减少「互相干扰」和「分不清谁是谁」：

> **经验判断 / 非文档结论**：起飞一架、悬停确认，再上下一架 · 空域分层：不同高度或水平间隔 · 提前做数传拉距与信道规划 · 每架电池单独记录，先落低电量的 · 事先排好「谁先落」的顺序

这五条都可以在 SITL 多机里先走一遍流程：系统 ID 分配、连接顺序、逐架起飞与降落。仿真里跑顺了，现场才只需要对付风。

> **依据 / SOURCES**
> 设备清单、Pre-Flight Setup 五步、Mission Planner 的连接选项与连接下拉框、Copter 的 GUIDED / Takeoff（2 m）/ Fly to Here / Land·RTL / 手动接管流程，均出自 ArduPilot 官方 [Multi-Vehicle Flying](https://ardupilot.org/copter/docs/common-multi-vehicle-flying.html) 页面（该页同时注明其示例已被 50 架编队演示大幅超越）；[Follow 模式](https://ardupilot.org/copter/docs/follow-mode.html)、[Mission Planner Swarming](https://ardupilot.org/planner/docs/swarming.html) 与 [MAVProxy Multiple Vehicle Guide](https://ardupilot.org/mavproxy/docs/getting_started/multi.html) 为该页指向的延伸资料。QGroundControl 用下拉框切换「焦点」飞机的说法，来自 PX4 [Multi-Vehicle Simulation](https://docs.px4.io/main/en/simulation/multi-vehicle-simulation.html) 文档中对 QGroundControl 行为的描述。「现场经验」一行是经验判断，不是文档结论。

---

## 11 · SITL 仿真-单机

**11 / SITL · SINGLE** · SITL 仿真-单机：不接硬件，先把飞控跑起来

SITL（Software In The Loop）把飞控固件用普通的 C++ 编译器编译成电脑上的原生程序，配上内置的物理模型，就能像真机一样解锁、切模式、跑任务。这一章先回答「SITL 能接哪些仿真器」，再讲清端口和启动命令。

### SITL 是什么：把飞控编译成电脑上的程序

SITL 用普通的 C++ 编译器把 ArduPilot 代码构建成一个原生可执行文件，不需要任何硬件，就能在电脑上运行 Plane、Copter 或 Rover。传感器数据来自飞行动力学模型：ArduPilot 为每种载具内置了物理模型，所以大多数情况下不需要另起一个仿真器进程。也可以换成外部物理模型——JSBSim，或走 JSON 接口的 Gazebo、Webots 与自写脚本；FlightGear 则只用来「显示」飞机，不参与物理计算。

对开发者来说，SITL 的最大好处是桌面那一整套工具链——交互式调试器、静态分析、动态分析——都能直接用在飞控代码上，不必先烧到飞控板再说。

### SITL 能接哪些仿真器

SITL 不是非得接外部仿真器才能跑。官方把可选的后端分成这么几类（来源：[`ardupilot.org/dev/docs/sitl-simulator-software-in-the-loop.html`](https://ardupilot.org/dev/docs/sitl-simulator-software-in-the-loop.html)）：

**表：SITL 可接入的仿真器后端：怎么用、适合什么**

| 后端 | 怎么用 | 适合什么 |
| --- | --- | --- |
| 内置物理模型 | 直接跑 `sim_vehicle.py`，或用 MP 的 Simulation 页 | 只测逻辑、跑航线、验参数，不需要 3D 画面 |
| RealFlight | `-f flightaxis:<IP>`，或 MP 里 Model 选 `flightaxis` | 有 3D 画面、能自制机型，只在 Windows 上跑 |
| X-Plane | `-f xplane`，UDP 49001 / 49000 | 想要更好的气动和画面，支持 10 / 11 / 12 |
| FlightGear | 只做显示 | 看姿态，不参与物理计算 |
| JSBSim | 当作外部飞行动力学模型 | 需要独立 FDM 做对比验证 |
| JSON 接口 | Gazebo、Webots、或自己写脚本 | 视觉仿真、避障、编队这类研究 |

### 端口与数据流：另一端连到哪

一个 SITL 实例启动后，会在本机打开一组固定端口。下表是第一个实例的默认端口；用 `-I n` 再起实例时，所有端口都会加上 10×n，而且大多数端口都能在命令行里改。

**表：SITL 第一个实例的默认端口**

| 用途 | 默认端口 | 说明 |
| --- | --- | --- |
| SERIAL0（飞控串口 0） | TCP 5760 | sim_vehicle.py 启动的 MAVProxy 从这里连上飞控；加 `--no-mavproxy` 时，它就是地面站直连的入口 |
| RC 输入 | UDP 5501 | 遥控器 / 摇杆输入的注入通道 |
| 到地面站的 MAVLink | UDP 14550 | MAVProxy 把 MAVLink 转发到这里，Mission Planner / QGroundControl 在本机监听即可 |
| SERIAL1 | TCP 5762 | 第二个地面站、伴飞电脑或模拟外设 |
| SERIAL2 | TCP 5763 | 同上 |

要分清两层关系：SERIAL0 / 1 / 2 是「飞控的串口」，外部仿真器接的则是「物理模型」那一层。把内置物理模型换成 JSBSim 或 JSON 后端，地面站这一侧的端口并不变。

### 用 sim_vehicle.py 启动：常用参数

`sim_vehicle.py` 会自动完成一串事情：构建当前代码分支的 SITL 固件、加载仿真模型、启动仿真器、设置环境与载具参数，并启动 MAVProxy。在载具目录（`ArduCopter` 等）下直接运行，默认就是该载具；不带任何参数、又不在载具目录里运行时，弹出的是一个图形化启动器（需要 wxPython）。

```text
# 在载具目录下启动：默认就是 Copter（默认机架 quad），起点选 Ballarat
cd ArduCopter
sim_vehicle.py -L Ballarat --console --map

# 在仓库根目录启动：-v 指定载具，-f 指定机架
sim_vehicle.py -v ArduPlane -f quadplane --console --map
```

**表：sim_vehicle.py 常用启动参数**

| 参数 | 作用 |
| --- | --- |
| `-v ArduPlane` | 指定载具类型；在载具目录下运行时默认取目录对应的载具 |
| `-f quadplane` | 指定机架类型。它不只加载对应参数集，还决定物理模型——QuadPlane 不选对机架型号，SITL 里就没有正确的物理模型 |
| `-L Ballarat` | 用 `Tools/autotest/locations.txt` 里的命名地点作起点；自定义地点写到 `~/.config/ardupilot/locations.txt`，格式为 Lat,Lng,Alt,Heading（高度为 MSL 米，航向为度） |
| `--add-param-file=<path>` | 启动时追加一份参数文件，省去启动后再用地面站加载 |
| `-w` | 清空启动目录里的 `eeprom.bin`，只用固件默认值启动 |
| `-T` | 顺便拉起一个虚拟 AntennaTracker |
| `-A "--serial2=uart:/dev/ttyUSB0"` | 把真实串口设备接到某个 SERIAL 口（例如真实 GPS、OSD），可用 serial0–serial7 |
| `--aircraft NAME` | 用命名子目录组织这次仿真的日志与参数 |
| `--console --map` | 打开 MAVProxy 的控制台与地图窗口 |

关于 `-w`：SITL 把改过的参数存在启动目录的 `eeprom.bin` 里，下次启动会继续沿用；想从干净状态开始，就删掉这个文件或用 `-w`。

### 让地面站连上 SITL

默认情况下 sim_vehicle.py 会连同 MAVProxy 一起启动，MAVProxy 把 MAVLink 转发到本机 UDP 14550。在 MAVProxy 提示符输入 `output` 可以看到已有输出，通常有 `127.0.0.1:14550` 与 `127.0.0.1:14551` 两条：Mission Planner 选 UDP、端口 14550 即可。要转给另一台电脑上的地面站，就在 MAVProxy 里追加一条输出：

```text
GUIDED> output add 192.168.14.82:14550
```

不想用 MAVProxy 时加 `--no-mavproxy`：SITL 会自己在 TCP 5760 上等地面站连进来，Mission Planner / QGroundControl 选 TCP，地址填 127.0.0.1（或运行 SITL 的机器 IP），端口 5760。要走 UDP，则让 SERIAL0 主动把心跳发给地面站：

```text
sim_vehicle.py -A "--serial0=udpclient:<gcs ip>:14550" --console --map
```

其中 `<gcs ip>` 在地面站与 SITL 同机时填 127.0.0.1，否则填地面站电脑的 IP。

### 日志、图表与摇杆

SITL 同时支持 Block 日志和与真机相同的 SD 卡 DataFlash 日志。SD 卡日志保存在启动目录的 `logs/` 子目录（用 Mission Planner 的 Simulation 功能启动时，在它的 sitl/logs 目录），Block 日志在 `blackbox.bin`。推荐加 `--aircraft NAME`：会建一个同名子目录，每次仿真一个独立的运行目录，连同当次参数、下载的航点与地理围栏一起保存。日志也可以照常经 MAVLink 从地面站下载，但直接读 `logs/` 里模拟 SD 卡的日志通常更方便。

```text
module load graph
graph RC_CHANNELS.channel3_raw
module load joystick
```

在 MAVProxy 里 `module load graph` 之后，可以用 `graph` 命令画输入的输出与内部变量，例如把 RC 通道 3 的原始输入画出来；`graph` 后面连按两次 Tab 会列出可补全的字段名。摇杆方面，接 USB 转接线的遥控器、RealFlight InterLink 手柄或普通手柄都可以：MAVProxy 里 `module load joystick` 加载摇杆模块；Mission Planner 里则在 DATA 页的 Actions 标签点击 Joystick，配置轴与按键后启用。

### SITL 能验证什么，不能验证什么

SITL 跑的是和真机同一份飞控代码，所以它能替你验证「条件 → 动作」的逻辑：解锁前检查、模式切换条件、失效保护是否按预期触发、任务航点与命令的执行顺序、MAVLink 命令流、日志字段是否按你理解的方式记录。它验证不了物理世界：真实振动与噪声、磁干扰、电源跌落、桨与机架的效率差异、传感器延迟——这些只能在实机或更高保真的外部仿真器上暴露出来。

> [!NOTE] 经验判断 / EXPERIENCE
>
> 一条实用的分工：凡是「条件 → 动作」的逻辑问题，先在 SITL 里复现；凡是「物理量、噪声、延迟」的问题，别指望 SITL 给你答案。第 14 章会把这条落差展开。

> **依据 / SOURCES**
> SITL 的编译方式、内置物理模型、端口表与「`-I n` 给所有端口加 10×n」出自 ArduPilot [SITL Simulator (Software in the Loop)](https://ardupilot.org/dev/docs/sitl-simulator-software-in-the-loop.html)；「SITL 能接哪些仿真器」表整理自同一页面及其链接的 [X-Plane](https://ardupilot.org/dev/docs/sitl-with-xplane.html)、[RealFlight](https://ardupilot.org/dev/docs/sitl-with-realflight.html)、[JSBSim](https://ardupilot.org/dev/docs/sitl-with-jsbsim.html)、[JSON interface](https://ardupilot.org/dev/docs/sitl-with-JSON.html) 等页面；X-Plane 行与 JSBSim 行可对照各自页面（SITL 在 UDP 49001 监听 X-Plane 数据、向 49000 发送指令，支持 X-Plane 10 / 11 / 12；JSBSim 的启动写法为 `-f jsbsim:MyModel`，模型放在 `Tools/autotest/aircraft/`）。启动参数、GUI 启动器、地点文件、`eeprom.bin` 与 `-w`、`-T`、`-A` 真实串口、`--no-mavproxy`、UDP 转发与 `output add`、日志目录、graph 与 joystick 出自 [Using SITL for ArduPilot Testing](https://ardupilot.org/dev/docs/using-sitl-for-ardupilot-testing.html)。
> **对原表的更正：**「RealFlight」一行的「怎么用」原写作「`-Mflightaxis`，或 MP 里 Model 选 flightaxis」。核对官方 [RealFlight 页面](https://ardupilot.org/dev/docs/sitl-with-realflight.html) 与 `Tools/autotest/sim_vehicle.py`（Copter-4.6.3）：`-M` 是 `--mavlink-gimbal`（第 1206 行），与仿真模型无关；覆盖仿真模型的选项是 `--model`（第 1243 行）；官方给出的启动方式是 `sim_vehicle.py -f flightaxis:127.0.0.1 --map --console`（WSL1）或 `-f flightaxis:<网关 IP>`（WSL2），Mission Planner 里则是 Model 下拉框选 `flightaxis`。本页正文已按核实后的写法给出。

---

## 12 · Simulink 仿真-单机

**12 / SIMULINK · SINGLE** · Simulink 仿真-单机：让模型和飞控说同一种 JSON

把飞控当作被控对象、把控制律留在 MATLAB / Simulink 里：ArduPilot 的 JSON 接口让外部程序每个周期收一帧传感器、回一帧舵量。它既是做控制器对比的捷径，也是理解「飞控内部到底在算什么」的镜子。

### 两种接入方式：官方示例与 MathWorks 支持包

在 ArduPilot 的文档里，MATLAB 与 Simulink 仿真归在「Community Resources」（社区资源）之下，它依赖 SITL 的 JSON 接口：加 `-f JSON:127.0.0.1` 启动后，飞控每个周期向 127.0.0.1 发一帧传感器数据、接收一帧舵量。官方仓库在 `libraries/SITL/examples/JSON/MATLAB` 下提供了 MATLAB 脚本、Simulink 连接块与整套示例。

另一条路线是 MathWorks 的商业支持包：ArduPilot 文档的「Simulink Support Package」一节指向 [UAV Toolbox Support Package for ArduPilot Autopilots](https://www.mathworks.com/help/uav/ardupilot-spkg.html)；PX4 一侧也有对应的 UAV Toolbox Support Package for PX4 Autopilots。本页以官方仓库里的 JSON 示例为主，支持包只在最后一节介绍。

### 环境准备：TCP/UDP/IP 工具箱与第一个 MATLAB 示例

所有 MATLAB 与 Simulink 函数都依赖 MathWorks File Exchange 上的 [TCP/UDP/IP Toolbox 2.0.6](https://www.mathworks.com/matlabcentral/fileexchange/345-tcp-udp-ip-toolbox-2-0-6)。ArduPilot 仓库自带一份修改版（`libraries/SITL/examples/JSON/MATLAB/tcp_udp_ip_2.0.6`），它会被编译成 MEX 文件：既快，也不再需要官方 TCP/UDP 工具的许可证。官方为 Windows 和 Linux 提供了预编译的 MEX 文件，但仍可能需要本地编译；如果找不到 MEX 文件，最基础的四旋翼示例 `SIM_multicopter.m` 会先尝试编译它。所以顺序是：先跑这个最基础的 MATLAB 示例，确认连接通了，再去动 Simulink。

```text
sim_vehicle.py -v ArduCopter -f JSON:127.0.0.1 --console --map
```

这条命令和 SITL 单机一章的命令只差 `-f`：`JSON:127.0.0.1` 表示把内置物理模型换成 JSON 接口，动力学改由外部程序（你的 MATLAB 脚本）提供。

### Simulink 模型：连接块与官方示例

Simulink 一侧，官方提供连接模块 [`AP_Conector.slx`](https://github.com/ArduPilot/ardupilot/blob/master/libraries/SITL/examples/JSON/MATLAB/AP_Conector.slx) 用来读写 ArduPilot SITL，并附带两个完整示例：基础的 Rover 模型，以及更复杂的直升机模型（`libraries/SITL/examples/JSON/MATLAB/Rover` 与 `…/Heli`，两者都需要额外的 MATLAB 工具箱）。连接方式与 MATLAB 示例完全相同，SITL 仍用 `-f JSON:127.0.0.1` 启动。

一个版本上的坑：连接库和示例是用 **MATLAB 2020a** 制作的，更老的 MATLAB 打不开这些文件（有 2020a 的人可以另存为旧版本格式，但能否正常运行没有保证）。官方还建议先跑通 MATLAB 示例再进 Simulink，因为两者走的是同一套连接。

### JSON 接口：一行一帧

JSON 接口是给「自己写物理后端」的人准备的：走 UDP、纯文本，每一帧是一行 JSON 并以换行符 `\n` 结尾。仓库的 `libraries/SITL/examples/JSON` 下有 Python、MATLAB/Simulink 与 C++ 三种示例以及完整的协议说明。官方文档给出的一帧数据长这样：

```text
{"timestamp":123.456,"latitude":-35.363261,"longitude":149.165230,"altitude":584.0,"no_lockstep":true,"imu":{"gyro":[0.0,0.0,0.0],"accel_body":[0.0,0.0,-9.81]},"attitude":[0.0,0.0,0.0],"velocity":[0.0,0.0,0.0]}
```

**表：JSON 帧的主要字段**

| 字段 | 含义 |
| --- | --- |
| `timestamp` | 仿真时间（秒） |
| `imu.gyro`、`imu.accel_body` | 陀螺角速度与机体系加速度（比力）；静止时加速度约为 `[0,0,-9.81]` |
| `attitude` | 姿态角（弧度） |
| `velocity` | 速度（m/s） |
| `latitude`、`longitude`、`altitude` | 可选的三件套：全局位置（度、度、米 AMSL）。三项必须同时发送；一旦出现，就替代 `position`，`position` 也不再是必填字段 |
| `no_lockstep` | 布尔值。物理后端实时运行、无法被 ArduPilot 逐步推进时设为 `true` |

全局位置三件套不会设置仿真的起点。起点由 SITL 自己在启动时确定：`SIM_OPOS_*` 参数，或命令行（sim_vehicle.py 的 `-L` / `-l`，载具可执行文件的 `--home` / `-O`）。外部后端有自己的初始位置时，要把起点设成和它一致。

### 锁步与 no_lockstep

JSON 接口默认是锁步的：ArduPilot 每收到一包传感器数据就前进一步。把 `no_lockstep` 设为 `true`，表示物理后端按自己的时钟实时运行、无法被一步步推进——这时飞控仍会为每包数据最多等 100 ms，并每收到一包前进一步；只有这段时间内一包都没来，它才按 `SIM_RATE_HZ` 的一个循环周期自行推进时间。注意：即使设了 `no_lockstep`，飞控也不会反过来调整自己的帧率去匹配后端。自带世界位置和时钟的现成仿真器（例如飞行模拟器）接进来时，这两个字段就是为它们准备的。

### 一个空格引发的错误：no_lockstep 的坑

官方文档专门用一段「Note」提醒：`no_lockstep` 的冒号和值之间不能有任何空白。`"no_lockstep":true` 会被正确读为真；写成 `"no_lockstep": true`——这恰好是 Python `json.dumps` 的默认输出——就会被读成假。用 Python 生成帧时，按官方建议传入 `separators=(',', ':')`：

```text
import json

frame = {
    "timestamp": t,
    "imu": {"gyro": gyro, "accel_body": accel},
    "attitude": att,
    "velocity": vel,
    "no_lockstep": True,
}
line = json.dumps(frame, separators=(",", ":")) + "\n"
sock.sendto(line.encode(), addr)   # 每帧一行，以 \n 结尾
```

读一帧被误读的 `no_lockstep` 不会报错，只会让飞控悄悄换一种时间推进方式——对比实验里最怕的就是这种沉默的错误。

### 什么时候值得用 Simulink

Simulink 适合「控制律在外面」的场景：控制器对比实验、教学演示、把飞控当作被控对象做离线整定。它不适合两类需求：需要真实振动、噪声、气动、磁干扰的验证——那该用第 11 章里的 JSBSim、X-Plane、RealFlight 或 Gazebo；以及「只想验证飞控自己的参数与模式逻辑」——内置物理模型就够了，不必绕 JSON。

> [!NOTE] 经验判断 / WHEN TO USE
>
> 先问自己：要验证的是飞控，还是你的控制律？验证飞控，SITL 内置模型足矣；验证控制律，才需要把动力学搬到 MATLAB / Simulink。用 JSON 接口时，第一件事永远是确认 `no_lockstep` 的写法与锁步语义——一帧被读成 `false` 的 `no_lockstep`，会让整个对比实验的时间轴悄悄错位。

> **依据 / SOURCES**
> 依赖 TCP/UDP/IP Toolbox 2.0.6、修改版与 MEX 编译、「先跑基础 MATLAB 示例」、`AP_Conector.slx` 与 Rover / Heli 示例、2020a 版本说明出自 ArduPilot 的 [MATLAB and Simulink](https://ardupilot.org/dev/docs/sitl-with-MATLAB.html) 与 [Simulink Simulation](https://ardupilot.org/dev/docs/MATLAB-Simulink-Simulation.html) 两页；`-f JSON:127.0.0.1`、`--model json:127.0.0.1`、全局位置三件套、起点参数（`SIM_OPOS_*`、`-L` / `-l`、`--home` / `-O`）、锁步与 100 ms、`no_lockstep` 的空格坑与示例帧出自 [JSON interface](https://ardupilot.org/dev/docs/sitl-with-JSON.html) 页。ArduPilot 文档把 MathWorks 的 UAV Toolbox Support Package for ArduPilot Autopilots 列为 Simulink 支持包入口；PX4 一侧见 MathWorks 的 PX4 Autopilot Support 页面（具体功能与版本支持以 MathWorks 页面为准，本页未逐项核对）。Python 代码块是按文档规则写的最小发送骨架，`t` / `gyro` / `accel` / `att` / `vel` / `sock` / `addr` 需由读者自行提供。

---

## 13 · SITL 仿真-多机

**13 / SITL · MULTI** · SITL 仿真-多机：一条命令拉起一支编队

一条 sim_vehicle.py 命令就能在桌面上拉起 5 架 ArduPilot 四旋翼：每架有自己的系统 ID、起始位置和 MAVLink 链路。PX4 一侧则在 Gazebo、Gazebo Classic、SIH、FlightGear 之间做取舍——精度、规模与资源占用各不相同。

### ArduPilot Swarming：一条命令起一支队伍

SITL 支持用一条命令启动多架同类型载具（官方称这项功能为 Swarming），并且只支持同一种载具类型。多机时每架都要有唯一的系统 ID（`MAV_SYSID`），最省事的办法是加 `--auto-sysid`；数量用 `--count` 指定。如果不指定位置，所有飞机会叠在同一个默认起点上。

把飞机错开有两条路。一是「偏移线」：`--auto-offset-line 90,10` 让飞机沿航向 90° 的直线排开、间距 10 米，也就是东西向展开。二是下一节的队形文件。两种方式都必须显式给出 `--location`。想在所有飞机之间互发 MAVLink 数据，再加 `--mcast`。全部拼起来就是官方给出的 5 机示例：

```text
sim_vehicle.py -v Copter --map --console --count 5 --auto-sysid --location CMAC --auto-offset-line 90,10 --mcast
```

### 自定义队形：--swarm 配置文件

要排出非直线的队形、或给每架飞机不同的初始航向，就用 `--swarm` 指向一份队形配置文件。仓库里的示例是 `Tools/autotest/swarminit.txt`：它允许为每架飞机分别指定 ENU 偏移和初始绝对航向，文件格式写在文件的头部注释里。

```text
sim_vehicle.py -v Copter --map --console --count 5 --auto-sysid --location CMAC --swarm Tools/autotest/swarminit.txt
```

注意示例里的 `--count`、`--location`、`--auto-sysid` 一个都不能少：队形文件只规定每架飞机的偏移与航向，不负责数量与身份。

### 控制多机与端口：每个实例都是独立的

每个 SITL 实例都是独立进程，各自监听一组默认端口；第 n 个实例（`-I n`）的所有端口在默认值上加 10×n（见第 11 章的端口表）。所以多机时，实例 0 的 SERIAL0 是 TCP 5760，实例 1 是 5770，以此类推；看懂了端口规则，地面站就可以直连其中任意一架。

控制整支队伍的方法，官方指向 [MAVProxy 的 Multiple Vehicle Guide](https://ardupilot.org/mavproxy/docs/getting_started/multi.html)：它说明如何用 MAVProxy 管理多个实例、逐个切换并发送指令，具体命令以该指南为准。

### PX4 多机仿真：四条路线怎么选

PX4 的多机仿真有四条路线。官方给出的取舍逻辑是：选哪条取决于要仿的载具、仿真要多「真」、以及同时要跑多少架。

**表：PX4 四种多机仿真方案的取舍**

| 方案 | 精度与资源 | 规模与机型 | 平台与限制 |
| --- | --- | --- | --- |
| FlightGear | 精度最高、资源最重 | 一次能跑的架数最少；支持混合不同载具类型 | 社区维护（ThunderFly 的 flightgear-multi 分支）；FlightGear 单线程且气动解算吃内存，多机往往要分到多台电脑 |
| Gazebo（Gz） | 精度与资源占用居中，功能比 FlightGear 多 | 能同时跑更多架，支持混合机型 | 仅 Linux；Ubuntu 20.04 及以上；Gazebo Classic 的继任者 |
| Gazebo Classic | 与 Gz 同级：更轻、精度较低 | 能同时跑更多架，支持混合机型 | 多机脚本默认 3 架，上限 254 架 |
| SIH | 最轻，零外部依赖，无头运行，物理在 PX4 内部计算 | 可起大量实例；官方多机页写 6 种载具，SIH 专页实际列出 8 种 | 只有四旋翼是 Stable 且推荐用于开发，其余机型均为 Experimental |

顺带记下文档之间的一处出入：官方多机总览页写 SIH「支持全部 6 种载具（quad、hex、plane、tailsitter、standard VTOL、rover）」，而 SIH 专页的载具表列了 8 种（另有 Ackermann 车与涵道风扇，还各带一个光流版本），并明确警告只有四旋翼是 Stable，其余为 Experimental，可能出现不真实的飞行行为。两处对照着看，以专页为准。

### Gazebo（Gz）：-i 实例号与 ROS 2 多机

Gazebo（Gz）多机仿真只支持 Linux。先 `make px4_sitl` 构建，然后每个实例在自己的终端里启动，关键是给每个实例一个唯一的 `-i <instance>` 实例号。如果同时用 ROS 2：第一个终端不要设 `PX4_GZ_STANDALONE`（由它启动 gz-server），后续实例设 `PX4_GZ_STANDALONE=1` 复用这个 server。官方的例子是 2 架 X500 四旋翼加 1 架 Cessna 固定翼：

```text
# 终端 1：启动 gz-server 与实例 1（X500 四旋翼）
PX4_SYS_AUTOSTART=4001 PX4_SIM_MODEL=gz_x500 ./build/px4_sitl_default/bin/px4 -i 1

# 终端 2：复用已有 gz-server，实例 2 放在 (0,1)
PX4_GZ_STANDALONE=1 PX4_SYS_AUTOSTART=4001 PX4_GZ_MODEL_POSE="0,1" PX4_SIM_MODEL=gz_x500 ./build/px4_sitl_default/bin/px4 -i 2

# 终端 3：换成固定翼 Cessna，放在 (0,2)
PX4_GZ_STANDALONE=1 PX4_SYS_AUTOSTART=4003 PX4_GZ_MODEL_POSE="0,2" PX4_SIM_MODEL=gz_rc_cessna ./build/px4_sitl_default/bin/px4 -i 3
```

几个变量一看就懂：`PX4_SYS_AUTOSTART` 选载具的启动脚本（4001 是 X500 四旋翼，4003 是 Cessna 固定翼），`PX4_SIM_MODEL` 选 Gazebo 模型，`PX4_GZ_MODEL_POSE="x,y"` 指定初始水平位置；不给实例号时默认是 0，与 `PX4_SIM_MODEL` 联用时 Gazebo 会自动把模型命名为 `<模型名>_instance`。ROS 2 一侧再起 `MicroXRCEAgent udp4 -p 8888`，它会自动连上所有实例，各机的话题前缀分别是 `/px4_1/…`、`/px4_2/…`、`/px4_3/…`。

### Gazebo Classic：sitl_multiple_run.sh

Gazebo Classic 的多机脚本是 `Tools/simulation/gazebo-classic/sitl_multiple_run.sh`（在 Firmware 仓库根目录运行），用 `-s` 可以一次混搭多种机型：

```text
./Tools/simulation/gazebo-classic/sitl_multiple_run.sh -s "iris:3,plane:2,standard_vtol:3"
```

**表：sitl_multiple_run.sh 的参数**

| 参数 | 含义 |
| --- | --- |
| `-m <model>` | 载具类型：`iris`（默认）、`plane`、`standard_vtol`、`rover`、`r1_rover`、`typhoon_h480` |
| `-n <number>` | 数量：默认 3，最多 254 |
| `-w <world>` | 世界场景，如 `empty`（默认） |
| `-s "<model>:<n>,…"` | 混合多机型，覆盖 `-m` 与 `-n`，如上面的例子 |
| `-t <target>` | 构建目标，如 `px4_sitl_default`（默认）、`px4_sitl_nolockstep` |
| `-l <label>` | 模型专属标签，如 `rplidar` |

几条硬规则值得记住：每个实例分配到唯一的 MAVLink 系统 ID，从 2 开始（1 被跳过，以便和 ROS 2 命名空间保持一致）；实例依次占用 UDP 端口 14541–14548，再多的实例都落在 14549；上限 254 是因为 MAVLink 的 `MAV_SYS_ID` 在同一网络里只支持 255 个值，而第一个还被跳过了。用 QGroundControl 时，下拉框里选中的就是当前的「焦点」飞机。

### SIH：最轻的多机方案

SIH（Simulation-In-Hardware）把物理模型放在 PX4 内部计算，不需要任何外部仿真器，默认无头运行、资源占用最小，最适合「只想验证多机流程」。官方多机页给出的启动方式如下（以四旋翼为例）：

```text
# 构建
make px4_sitl_sih sihsim_quadx

# 一条命令起 3 架
./Tools/simulation/sitl_multiple_run.sh 3 sihsim_quadx px4_sitl_sih

# 或手动逐实例启动
./build/px4_sitl_sih/bin/px4 -i 1 -d ./build/px4_sitl_sih/etc
./build/px4_sitl_sih/bin/px4 -i 2 -d ./build/px4_sitl_sih/etc
```

**表：SIH 多实例的端口与命名空间**

| 实例 | MAVLink（18570+N） | MAVLink（14540+N） | DDS（8888）命名空间 |
| --- | --- | --- | --- |
| 0 | 18570 | 14540 | 默认 |
| 1 | 18571 | 14541 | `px4_1` |
| 2 | 18572 | 14542 | `px4_2` |

每个实例有独立的 MAVLink 端口、独立的系统 ID 和独立的 DDS 命名空间，端口随实例号整体平移。SIH 页同时提醒：构建要用 `px4_sitl_sih` 这个目标，`px4_sitl` 虽然也能跑，但会连带编译 Gazebo 的库。

### 多机仿真经验

多机仿真和实飞一样，「谁是谁」比「飞得好不好」更先决定成败。下面几条是经验判断，不是官方结论：

> **经验判断 / 非官方结论**：先用 2 架跑通系统 ID、端口与地面站连接 · 每架日志分开存（ArduPilot 用 --aircraft NAME） · 流程验证选 SIH，要画面再上 Gazebo，要气动精度再上 FlightGear · 多机仿真验证的是管理流程，验证不了气流、链路拥塞与 GPS 多径

流程在 SITL 里跑熟之后，再带着同一套「系统 ID → 链路 → 逐架起飞」的顺序去第 10 章的[多机实飞](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/real-flight-multi.html)现场。

> **依据 / SOURCES**
> ArduPilot 的 Swarming 说明与两组示例命令（`--count`、`--auto-sysid`、`--location`、`--auto-offset-line`、`--mcast`、`--swarm Tools/autotest/swarminit.txt`）以及「仅支持同类型载具」「队形文件格式写在文件头部」出自 [Using SITL for ArduPilot Testing](https://ardupilot.org/dev/docs/using-sitl-for-ardupilot-testing.html)；`-I n` 端口平移出自 [SITL 总览页](https://ardupilot.org/dev/docs/sitl-simulator-software-in-the-loop.html)；控制多机指向 [MAVProxy Multiple Vehicle Guide](https://ardupilot.org/mavproxy/docs/getting_started/multi.html)。PX4 四方案的取舍与「SIH 6 种载具」出自 [PX4 Multi-Vehicle Simulation](https://docs.px4.io/main/en/simulation/multi-vehicle-simulation.html)；Gazebo 多机命令与 `-i`、`PX4_GZ_STANDALONE`、`PX4_GZ_MODEL_POSE`、`MicroXRCEAgent`、`/px4_1/…` 话题出自 [Multi-Vehicle Simulation with Gazebo](https://docs.px4.io/main/en/sim_gazebo_gz/multi_vehicle_simulation.html)；Gazebo Classic 的脚本参数、系统 ID 从 2 起、端口 14541–14549 与 254 上限出自 [Multi-Vehicle Simulation with Gazebo Classic](https://docs.px4.io/main/en/sim_gazebo_classic/multi_vehicle_simulation.html)；SIH 的启动命令、端口表、8 种载具（仅四旋翼 Stable）与「用 `px4_sitl_sih` 目标」出自 [PX4 SIH](https://docs.px4.io/main/en/sim_sih/) 页。最后一行经验判断非官方结论。

---

## 14 · 项目实战难点

**14 / PROJECT PITFALLS** · 项目实战难点：真正拖慢项目的，往往不是算法

把前面各章放进一个真实项目，最先出问题的几乎从来不是 PID：振动、磁干扰、供电、链路、版本漂移、日志——这些「工程杂事」才决定项目能不能按期飞起来。这一页把它们整理成一张难点地图、一张排查表、一节多机协同与异构地面站的落地难点，和一套交付前的收尾动作。

### 工程难点地图

按「出问题的频率 × 排查的难度」来分，项目里最常见的难点可以归成六类。它们大多不在飞控代码里，却都会以「飞控表现不对」的形式出现。

- **振动与机械** `VIBRATION` —— 振动直接进入加速度计和陀螺，把滤波和姿态估计一起带坏。先处理机架刚度、桨的平衡与飞控减震，再谈调参。ArduPilot 的参考判据：振动低于 30 m/s² 通常可接受，超过 60 几乎一定影响定高与定点，削顶（Clip）对应 16 G。
- **磁干扰与罗盘** `COMPASS` —— 电源线、电调、图传与金属件都会让罗盘偏移变大。`Compass offsets too high` 反复出现时，先移动罗盘找干扰源，而不是一遍遍重新校准。
- **链路与失控保护** `FAILSAFE` —— 遥控链路、数传、图传各走各的频段；失效保护必须在地面站里逐项验证——别相信默认值，也别只凭遥控器屏幕上的信号条。
- **供电与电池** `POWER` —— 电压跌落、虚焊、BEC 过载是最常见的「莫名其妙掉下来」。记录悬停时的电压—电流基线，给每块电池建档。
- **版本漂移** `VERSIONING` —— 固件、地面站、参数三者的版本要对得上。4.7.0 起 `ARMING_CHECK` 改名为 `ARMING_SKIPCHK` 且语义取反，就是最典型的一例：升级前备份参数，升级后逐项核对。
- **日志与复盘** `LOGS` —— 没有日志的试飞等于没飞。`LOG_BITMASK` 别省，每次试飞后看振动、角速率跟踪、EKF 新息与电压，把结论写进项目记录。

### 现象 → 先查什么

下表把常见现象、可能原因、第一步动作和依据类型放在一起。写「官方文档」的行有对应页面支撑；写「经验」的行是排查方向，不是可引用的阈值。

**表：常见现象、可能原因与第一步排查动作**

| 现象 | 可能原因 | 先做什么 | 依据 |
| --- | --- | --- | --- |
| 悬停高频抖动、电机发烫 | 振动大、D 偏高、滤波不足 | 先看振动日志与频谱，再决定动滤波还是动 PID | 官方文档（Measuring Vibration） |
| 定高时高度乱跳 | 振动或气流干扰气压计；GPS 水平精度差 | 看振动与 EKF 新息；检查气压计的安装与遮挡 | 经验 |
| 解锁被拒：`AHRS: waiting for home` | GPS 未定位，没有 Home 点 | 到室外开阔处等星，排查射频干扰源 | 官方文档（Pre-Arm） |
| 解锁被拒：`Compass offsets too high` | 罗盘受到磁干扰 | 先找干扰源、移动或旋转飞控，再重新校准 | 官方文档（Pre-Arm） |
| `Thrust Loss` 或 `Yaw Imbalance` 告警 | 某个电机、桨或电调出力不足 | 落地检查对应电机、桨向与电调温度 | 官方文档（Thrust Loss and Yaw Imbalance Warnings） |
| 升级后找不到某个参数 | 版本漂移：参数改名且取反语义（`ARMING_CHECK` → `ARMING_SKIPCHK`） | 对照该版本完整参数表与发布说明 | 官方文档（参数表） |
| 仿真一切正常，实飞就出问题 | 仿真里没有振动、磁干扰与气流 | 把仿真当逻辑验证，实飞按起飞检查清单逐步放开 | 经验 |
| 换块电池就低压报警或提前降落 | 电池老化，或门槛参数与实际电池不符 | 核对 `BATT_ARM_VOLT` 等门槛与电池档案 | 官方文档（Pre-Arm）+ 经验 |

### 多机协同与异构地面站落地难点

多机协同与异构地面站的公开标准其实早就存在：北约的 STANAG 4586《无人机控制系统标准接口》就是为了解决不同厂商无人机接入同一地面站（UCS）的互操作问题。它把地面站拆成四层——人机界面（HCI）、核心控制单元（CUCS）、数据链接口（DLI）与特定机型模块（VSM），并划分 1–5 级互操作水平（LOI）；开源与行业生态里，MAVLink 2 同样提供路由、签名认证和向后兼容机制。

但公开工程复盘反复印证一个现实：协议标准解决的是「消息格式长一样」，解决不了「不同厂家的控制逻辑、链路带宽和故障语义不一致」。尤其是 VSM（特定机型适配层）的开发和维护，往往是整个异构集成项目里延期最严重、成本最高的一环——公开解读里，一个文档齐全、厂商配合的新 VSM 通常也要 3–6 个月工程，接口不公开时更久；这个量级供立项参考。

不管是应急联勤、巡检编队，还是评估行业级异构指挥平台，剥开酷炫的三维态势屏，真正决定能不能落地的只有三个通信硬指标。

- **路由与消息去重** `ROUTING` —— 单机直连时，丢几个包看不出大碍；一旦多机同时共享中继或组网，广播风暴和重复包会把地面站串口和 UDP 端口直接塞爆。MAVLink 官方指南把 Routing（路由）、Redundancy/Message De-duplication（冗余与消息去重）和 Packet Loss Calculation（丢包监控）单列为独立章节，就是因为多机一上线，首先炸掉的往往不是飞控，而是通信网络的解析队列。
- **控制权边界与消息签名** `AUTHORITY` —— 异构地面站最怕「双端抢控」和「非授权接入」。STANAG 4586 用 LOI 划清权限：LOI 2 只读态势、LOI 5 才含起降接管，多机管理必须受限于操作员负荷与权限配置，由系统强制执行；MAVLink 2 也专门引入 Message Signing（消息签名）来防范伪造指令。没有权限状态机和签名校验的多机系统，在真实任务里就是隐患放大器——这句是经验判断。
- **高丢包下的优雅降级** `DEGRADATION` —— 展馆里信号满格，不代表野外山谷、楼宇遮挡或复杂电磁环境下也有满格信号。评估时必须拉高链路丢包率、切断其中一条备份链路，看地面站能不能把「高频图传」和「低频遥测 / 急停指令」做优先级隔离，确保关键控制指令不死锁、失联机型能按独立预案安全撤回。

如果你正在推进多机型接入同一地面站的项目，验收前建议直接拉出一份联调测试单（涉及具体行业标准与法规要求，请以最新官方文件为准）：

1. **协议边界摸底（平台研发与各机厂共同确认）** —— 先列清楚每家机型到底开放了哪几级控制接口：是只给只读遥测，还是开放航点下发与任务载荷控制？把 VSM 适配工作量和维护责任写进合同附件。
2. **压力与切换测试（独立测试组执行）** —— 不要只测单机顺风飞行：至少把目标编队数量全部开机并同时开启遥测回传，模拟 15%–30% 丢包与主链断开，记录指令延迟、界面卡顿和恢复重连耗时。15%–30% 是建议的测试条件，不是标准阈值。
3. **权限与安全检查（安全员核验）** —— 验证两个席位同时发送冲突指令时的仲裁机制，确认是否启用消息签名或等价链路加密认证，防止误操作或外部串扰。

多机本身的系统 ID、链路分组与逐架起飞流程在[第 10 章](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/real-flight-multi.html)与[第 13 章](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/sitl-multi.html)；本节补的是它们之上的异构集成层：协议边界、权限状态与降级行为。

### 从仿真到实飞的落差

仿真能验证逻辑，验证不了物理。把这句话拆开，落差集中在四处：传感器噪声与延迟（仿真里是理想模型）、振动与磁干扰（仿真里没有）、执行器响应与饱和（仿真里是理想模型）、以及操作流程本身——它只有在现场才会被真正练到。

所以合理的推进顺序是：SITL 里把流程跑熟 → 实机不装桨做电机测试 → 低空悬停确认振动与姿态 → 再逐项放开高度与模式。跳过前面任何一步直接「上真机看看」，省下的时间通常会在排障时成倍还回去——这条是经验判断。

> **经验判断 / 非文档结论**：仿真验证逻辑 · 实飞验证物理 · 一次只改一个变量 · 每次试飞必看日志

### 交付前的最后一公里

项目能不能顺利交接，往往取决于「最后一个飞手不在场时，别人能不能复现你的结果」。官方没有「交付清单」，下面是经验总结出的最小集合：

1. **导出并标注参数** —— 导出完整参数文件，文件名里带上固件版本、机架编号和日期；不要用 final、final2 这样的名字。
2. **备份日志** —— 每次试飞的 DataFlash（.bin）或 ULog（.ulg）与当次参数一起归档，作为下一轮对比的基线。
3. **固化检查清单** —— 把本项目的特殊项（桨型、电池、链路与空域许可）补进[起飞检查清单](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/checklist.html)，逐项勾选，而不是靠记忆。
4. **版本管理** —— 固件版本、地面站版本、参数文件三者写进同一份项目记录；升级前备份参数，升级后对照参数表逐项核对。
5. **记录「为什么」** —— 每个改过的参数后面写一句为什么这样设。下一个接手的人（或三个月后的你自己）才看得懂。

### 排障顺序：先读文本，再动参数

飞控给出的报错文本是它「想说」的结论，日志是它「看到」的事实。排障的顺序应该是：先看 HUD 报错原文与日志 → 再查官方文档与参数表 → 最后才动参数。[第 07 章](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/gcs.html)的 HUD 报错速查就是为第一步准备的，[起飞检查清单](https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/checklist.html)则负责把结论固化成动作。

> [!NOTE] 经验判断 / RULE OF THUMB
>
> 一次只改一个变量，改完立刻复飞并保存日志；「能用」和「可靠」之间差的不是参数，而是测试次数与记录。凭感觉一次改五个参数，即使碰巧调好了，你也不知道是哪一下起了作用。

> **依据 / SOURCES**
> 振动参考判据（30 / 60 m/s²、Clip 对应 16 G）与「`LOG_BITMASK` 设 65535、用 `LOG_FILE_RATEMAX` 控体积」出自 ArduPilot [Measuring Vibration](https://ardupilot.org/copter/docs/common-measuring-vibration.html)；解锁拦截文本与处理出自 [Pre-Arm Safety Checks](https://ardupilot.org/copter/docs/common-prearm-safety-checks.html)；Thrust Loss 与 Yaw Imbalance 告警出自官方 [Thrust Loss and Yaw Imbalance Warnings](https://ardupilot.org/copter/docs/thrust_loss_yaw_imbalance.html)；`ARMING_CHECK` → `ARMING_SKIPCHK` 的改名出自 ArduPilot [参数表](https://ardupilot.org/copter/docs/parameters.html) 与 4.7 发布说明（详见第 07 章的核对记录）。排查表中标「经验」的两行、第 4 节的推进顺序与第 5 节的交付清单是经验总结，不是官方流程；阈值与判据请以自己机型的基线实测为准。多机异构一节的 STANAG 4586 四层架构（HCI / CUCS / DLI / VSM）与 LOI 1–5 划分依据公开解读：[STANAG 4586: UAS ground control interoperability standard](https://corvusintell.com/blog/interoperability/stanag-4586-uav-interoperability/)、[有人/无人机协同互操作性研究](https://www.21ic.com/article/895431.html) 与 AEP-84 实施指南摘要；标准正文为受控分发文件，具体条款以最新官方文本为准。MAVLink 指南的独立章节见 [Routing](https://mavlink.io/en/guide/routing.html)、[Redundancy/Message De-duplication](https://mavlink.io/en/guide/redundancy_deduplication.html)、[Packet Loss Calculation](https://mavlink.io/en/guide/packet_loss.html) 与 [Message Signing](https://mavlink.io/en/guide/message_signing.html)。三个通信硬指标、联调测试单与 15%–30% 丢包是经验总结与建议测试条件，不是标准阈值。

---

## 站点形态与文件结构

纯静态多页站点：17 个 HTML 页面共用一套样式与脚本，无框架、无构建步骤，直接打开 `index.html` 即可浏览；本 README 即其正文的完整文字版。

```text
index.html          首页：Hero、系统总览、五个目录卡片
foundations.html    学科基础总览：五章导读与学科地图
aero.html           01 · 空气动力学
control.html        02 · 无人机控制
fusion.html         03 · 多源数据融合
math.html           04 · 线性代数
signals.html        05 · 信号与系统
frameworks.html     06 · 开源飞控框架
gcs.html            07 · 地面站与调试（含 HUD 报错速查）
checklist.html      08 · 起飞检查清单
simulation.html     仿真与实战总览：六章导读与章节卡片
real-flight-single.html   09 · 单机实飞
real-flight-multi.html    10 · 多机实飞
sitl-single.html          11 · SITL 仿真-单机
simulink-single.html      12 · Simulink 仿真-单机
sitl-multi.html           13 · SITL 仿真-多机
project-pitfalls.html     14 · 项目实战难点
assets/css/main.css 深色 HUD 风格样式、响应式布局与设计变量
assets/js/main.js   页头下拉目录、侧边导航定位、阅读进度、锚点高亮、检查清单本地存储
assets/js/demos.js  五个 Canvas / SVG 交互演示、HUD 报错表过滤与全站关键字搜索
assets/js/search-index.js 构建脚本生成的搜索索引（504 条片段）
assets/img/         本 README 使用的站点与演示截图
tools/build_search_index.py 搜索索引构建脚本
```

样式统一由 `--site-*` 设计变量驱动（配色、字体、圆角、间距、字号、动效），改一处即可整体调整；动画遵循系统的 `prefers-reduced-motion` 设置。

页面本身的组成：页头（品牌、两级导航、搜索入口、移动端折叠菜单）、左侧边栏（面包屑 + 页内目录 + 全书页面列表，底部标注 5 学科 · 4 固件 · 6 实战 · 5 交互实验）、顶部阅读进度条、正文、上一页 / 下一页与页脚。页面间跳转全部使用相对路径，既可部署在域名根目录，也可部署在仓库子路径下。

搜索索引在正文或页面结构变更后重新生成（脚本会打印每页条目数）：

```bash
python3 tools/build_search_index.py      # 源工程：读取 dist/ 下的页面
python3 tools/build_search_index.py .    # 本仓库：页面就在根目录时
```

## 本地打开

```bash
# 方式一：直接用浏览器打开仓库里的 index.html，从首页进入全部页面（资源均为相对路径）

# 方式二：起一个本地静态服务器
python3 -m http.server 4173 --bind 127.0.0.1
# 然后访问 http://127.0.0.1:4173/
```

## 部署到 GitHub Pages

在仓库页面依次选择 **Settings → Pages**，Source 选 `Deploy from a branch`，Branch 选 `main` 与 `/ (root)` 后保存。稍后站点即可通过

```text
https://<用户名>.github.io/Fundamentals-of-UAV-Flight-Control-Technology/
```

直接访问，手机浏览器同样可打开，无需登录。本仓库的线上地址为 <https://1213881262.github.io/Fundamentals-of-UAV-Flight-Control-Technology/>。

## 参考资料

- [PX4 用户指南](https://docs.px4.io/) · [中文文档](https://docs.px4.io/main/zh/) · [Flight Review 日志分析](https://review.px4.io/)
- [ArduPilot](https://ardupilot.org/) · [Copter](https://ardupilot.org/ardupilot/) · [Mission Planner](https://ardupilot.org/planner/)
- [Betaflight](https://betaflight.com/) · [官方文档](https://betaflight.com/docs)
- [iNAV 固件](https://github.com/iNavFlight/inav)
- [MAVLink 协议](https://mavlink.io/) · [中文](https://mavlink.io/zh/) · [QGroundControl](http://qgroundcontrol.com/)

正文中每条结论性内容的直接出处（按章节就地标注「依据 / SOURCES」）：

- ArduPilot 官方文档：[Pre-Arm Safety Checks](https://ardupilot.org/copter/docs/common-prearm-safety-checks.html) · [Measuring Vibration](https://ardupilot.org/copter/docs/common-measuring-vibration.html) · [AutoTune](https://ardupilot.org/copter/docs/autotune.html) · [Manual tuning of Roll and Pitch](https://ardupilot.org/copter/docs/ac_rollpitchtuning.html) · [Managing Gyro Noise](https://ardupilot.org/copter/docs/common-imu-notch-filtering.html) · [Copter 参数表](https://ardupilot.org/copter/docs/parameters.html) · [Autopilot Output Functions](https://ardupilot.org/plane/docs/common-rcoutput-mapping.html)（CC BY-SA）
- ArduPilot 源码（tag `Copter-4.4.4`）：[libraries/AP_Arming/AP_Arming.cpp](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/libraries/AP_Arming/AP_Arming.cpp) · [ArduCopter/AP_Arming.cpp](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/ArduCopter/AP_Arming.cpp) · [ArduCopter/ekf_check.cpp](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/ArduCopter/ekf_check.cpp) · [AP_Motors/AP_MotorsMatrix.cpp](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/libraries/AP_Motors/AP_MotorsMatrix.cpp) · [AC_AutoTune/AC_AutoTune_Multi.cpp](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/libraries/AC_AutoTune/AC_AutoTune_Multi.cpp) · [AP_NavEKF3/AP_NavEKF3_core.h](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/libraries/AP_NavEKF3/AP_NavEKF3_core.h) · [AP_Scheduler/AP_Scheduler.cpp](https://github.com/ArduPilot/ardupilot/blob/Copter-4.4.4/libraries/AP_Scheduler/AP_Scheduler.cpp)
- PX4 源码（tag `v1.14.0`）：[src/modules/ekf2/EKF/ekf.h](https://github.com/PX4/PX4-Autopilot/blob/v1.14.0/src/modules/ekf2/EKF/ekf.h)
- Betaflight 源码（`master`）：[src/main/pg/gps_rescue_multirotor.c](https://github.com/betaflight/betaflight/blob/master/src/main/pg/gps_rescue_multirotor.c) · [src/main/flight/pid.c](https://github.com/betaflight/betaflight/blob/master/src/main/flight/pid.c)
- 协议与基础理论：[MAVLink · MAV_SEVERITY](https://mavlink.io/en/messages/common.html#MAV_SEVERITY) · [NASA Lift Equation](https://www.grc.nasa.gov/www/k-12/airplane/lifteq.html)
- 社区线索（结论未直接采用，全部回源码复核）：《史上最全｜ArduPilot 地面站 HUD 报错速查》，低空主理人 · 虎总宝宝，2026-11-24
- 仿真与实战（ArduPilot）：[SITL Simulator](https://ardupilot.org/dev/docs/sitl-simulator-software-in-the-loop.html) · [Using SITL for ArduPilot Testing](https://ardupilot.org/dev/docs/using-sitl-for-ardupilot-testing.html) · [RealFlight](https://ardupilot.org/dev/docs/sitl-with-realflight.html) · [X-Plane](https://ardupilot.org/dev/docs/sitl-with-xplane.html) · [JSBSim](https://ardupilot.org/dev/docs/sitl-with-jsbsim.html) · [JSON interface](https://ardupilot.org/dev/docs/sitl-with-JSON.html) · [MATLAB and Simulink](https://ardupilot.org/dev/docs/sitl-with-MATLAB.html) · [Simulink Simulation](https://ardupilot.org/dev/docs/MATLAB-Simulink-Simulation.html) · [Arming the motors](https://ardupilot.org/copter/docs/arming_the_motors.html) · [First Flight with Copter](https://ardupilot.org/copter/docs/flying-arducopter.html) · [Multi-Vehicle Flying](https://ardupilot.org/copter/docs/common-multi-vehicle-flying.html) · [Follow 模式](https://ardupilot.org/copter/docs/follow-mode.html) · [Mission Planner Swarming](https://ardupilot.org/planner/docs/swarming.html) · [MAVProxy Multiple Vehicle Guide](https://ardupilot.org/mavproxy/docs/getting_started/multi.html)
- 多机异构集成（公开标准与解读）：[STANAG 4586: UAS ground control interoperability standard](https://corvusintell.com/blog/interoperability/stanag-4586-uav-interoperability/) · [有人/无人机协同互操作性研究](https://www.21ic.com/article/895431.html) · [AEP-84 实施指南摘要](https://www.antpedia.com/standard/2059987978.html) · MAVLink [Routing](https://mavlink.io/en/guide/routing.html) · [Redundancy/Message De-duplication](https://mavlink.io/en/guide/redundancy_deduplication.html) · [Packet Loss Calculation](https://mavlink.io/en/guide/packet_loss.html) · [Message Signing](https://mavlink.io/en/guide/message_signing.html)
- 仿真与实战（PX4 / MathWorks）：PX4 [First Flight Guidelines](https://docs.px4.io/main/en/flying/first_flight_guidelines.html) · [Multi-Vehicle Simulation](https://docs.px4.io/main/en/simulation/multi-vehicle-simulation.html) · [Gazebo (Gz)](https://docs.px4.io/main/en/sim_gazebo_gz/multi_vehicle_simulation.html) · [Gazebo Classic](https://docs.px4.io/main/en/sim_gazebo_classic/multi_vehicle_simulation.html) · [SIH](https://docs.px4.io/main/en/sim_sih/) · MathWorks [UAV Toolbox Support Package for ArduPilot Autopilots](https://www.mathworks.com/help/uav/ardupilot-spkg.html) · [TCP/UDP/IP Toolbox 2.0.6](https://www.mathworks.com/matlabcentral/fileexchange/345-tcp-udp-ip-toolbox-2-0-6)

> [!WARNING] 内容基于公开技术资料整理，参数与操作以各项目官方文档为准。飞行前请遵守当地空域法规，远离人群与敏感设施。

**飞控实验室 · FLIGHTCORE LAB** —— 面向开发者与飞手的无人机飞控知识库。

© 2026 FLIGHTCORE LAB · BUILT FOR MAKERS · FLY RESPONSIBLY
