# 手势运行时与模型来源

- MediaPipe Tasks Vision 1.2.3，Google / MediaPipe，npm 官方发布 `@mediapipe/tasks-vision`，Apache-2.0。锁定版本与完整性保存在项目 `.tools/handtracking-v06/package-lock.json`。
- 软件包来源：https://registry.npmjs.org/@mediapipe/tasks-vision/-/tasks-vision-1.2.3.tgz
- 原版运行库与 WASM 未修改；手势 Worker 将官方 JS 库打包，保留其代码许可注释。运行时和模型均从本网站目录加载。
- Hand Landmarker FP16 v1 模型，Google MediaPipe，原下载地址：https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task
- 官方手部追踪模型卡标示 Apache License 2.0：https://storage.googleapis.com/mediapipe-assets/Model%20Card%20Hand%20Tracking%20%28Lite_Full%29%20with%20Fairness%20Oct%202021.pdf
- 官方使用说明：https://developers.google.com/edge/mediapipe/solutions/vision/hand_landmarker
- 运行库 npm 包未附完整第三方组件 notices；保留发布方 Apache 声明和此来源映射，不把它宣称为第三方组件的完整许可审计。

完整 Apache 2.0 许可见同目录 LICENSE_APACHE2.0.txt。Three.js 的 MIT 全文保留在主页面中。

本作品不使用这些组件识别身份。摄像头只在用户明确开启后使用，仅请求视频，不请求麦克风；本地 Worker 识别手部关键点，不录制或上传视频。
