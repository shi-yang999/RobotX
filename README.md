# RobotX · 移动端机器人仿真平台

[访问 RobotX 官网](https://shi-yang999.github.io/RobotX/) · [观看 Go2 上下台阶](https://shi-yang999.github.io/RobotX/assets/go2-steps.mp4) · [浏览机器人库](https://shi-yang999.github.io/RobotX/#robots)

RobotX 是一款手机端机器人仿真应用。你可以用虚拟摇杆控制机器人行走和转向，也可以切换视角，观察机器人上下台阶时每只脚的落点。

| 四足机器人 · 宇树 Go2 | 人形机器人 · 宇树 G1 | 轮足机器人 · 云深处 M20 |
| :---: | :---: | :---: |
| <img src="assets/go2.webp" width="240" alt="宇树 Go2 四足机器人"> | <img src="assets/g1.webp" width="240" alt="宇树 G1 人形机器人"> | <img src="assets/m20.webp" width="240" alt="云深处 M20 轮足机器人"> |
| 自动上下台阶，可用摇杆接管 | 播放舞蹈，观察躯干与双腿的配合 | 用摇杆控制前进、后退和转向 |

## 仿真如何运行

以 Go2 上下台阶为例，RobotX 把机身和关节的运动状态、前进速度指令等信息传给 ONNX 模型，再将模型的输出换算成各关节的目标角度。MuJoCo 根据关节受力和足端与台阶的接触情况，计算机器人下一时刻的姿态。

## 如何体验

- **网页演示**　打开[官网](https://shi-yang999.github.io/RobotX/)，点击「观看演示」即可播放仿真录像。网页还提供机型介绍和动作说明。
- **手机操控**　鸿蒙版目前仅供已登记的测试设备使用，暂未提供公开下载。已安装应用的用户可以按照[使用指南](https://shi-yang999.github.io/RobotX/#guide)打开内置 Go2 模型。

本仓库提供中英文官网源码、模型渲染图和演示录像，不包含手机应用源码或安装包。

模型库展示宇树 Go2、G1、B2-W，云深处 Lite3、M20，以及众擎 T800。图片根据仿真模型渲染，材质和配色用于示意。视频展示 MuJoCo 中的策略运行结果。各品牌和商标归相应权利人所有。
