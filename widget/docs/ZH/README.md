# EdgeTX Switcher — 中文

> 本快速指南由 AI 辅助翻译，未经母语者审校。完整手册也有中文版（[用户手册](MANUAL.md)、[编辑器手册](EDITOR.md)）；如有疑问，以英文版和法文版为准。

为您的 EdgeTX 彩屏遥控器的六个发光按键 SW1 至 SW6 提供多页功能，并附带可视化编辑器（EdgeTX Switcher Config），可在电脑、手机或平板上进行设置。自由开源软件（GPL-3.0）。已在 RadioMaster TX15 MAX（EdgeTX 2.12.5）上实机测试。

🔒 **您的文件和设置绝不会离开您的设备，不会通过互联网发送任何内容。** 编辑器的网址只在获取编辑器时使用一次，之后无需联网即可使用： https://edgetx-switcher.github.io/

## 1. 安装编辑器（只需一次）

打开 **https://edgetx-switcher.github.io/**，按您设备对应的步骤操作：

- **电脑（Chrome 或 Edge）**: 地址栏右侧的安装图标，或浏览器菜单 →“将页面安装为应用”。
- **Android（Chrome）**: 菜单 ⋮ →“安装应用”。
- **iPhone 和 iPad（Safari）**: 分享 →“添加到主屏幕”。Apple 的限制：Safari 无法写入 SD 卡。此时编辑器会下载文件，请用“文件”App 或电脑复制到卡上。
- **Mac（Safari 17 或更新）**: “文件”菜单 →“添加到 Dock”。
- Firefox 无法安装网页：请从[下载页面](https://github.com/edgetx-switcher/edgetx-switcher.github.io/releases/latest)使用离线版本（`EdgeTX-Switcher-Config-App_v<版本>.zip`）。

> ⚠️ **您是从 Facebook、Messenger 或其他应用打开此页面的吗？** 在那里无法安装编辑器。点按 **⋮**，然后选择 **在外部浏览器中打开**，或将地址复制到 Chrome（iPhone 上用 Safari）。

## 2. 安装到遥控器

编辑器会完成全部安装：遥控器上没有需要设置的内容。 ([安装到遥控器](MANUAL.md#安装到遥控器))

1. 用 USB 连接遥控器（**USB 存储器 (SD)** 模式），点按 **新建项目**，然后选择遥控器：编辑器会把它的文件复制到您的设备。
2. 在 EdgeTX Switcher Config 中打开您的项目，准备好按钮，然后选择 **保存 · 导出 > 保存**。
3. 第一次时，选择将 EdgeTX Switcher 放在 **遥控器上** 的哪个位置（见图片），然后确认。
4. 用 USB 连接遥控器（**USB 存储器 (SD)** 模式），然后选择 **保存 · 导出 > 导出副本到…**，并选择遥控器。编辑器会先读取它的设置：如果有什么妨碍安装，会说明需要更改什么，并且不写入任何内容。
5. 复制结束时，编辑器会说明您的按钮在遥控器的哪个屏幕上。弹出遥控器，拔下它，滑动到该屏幕，然后继续[检查](MANUAL.md#-检查)。

不想使用编辑器？请看[附录：手动安装](MANUAL.md#附录手动安装)。

## 飞行前

⚠️ 务必在地面测试，并取下螺旋桨。解锁（arming）请保留在遥控器的实体开关上。六档选择器模式属于实验性功能。

## 帮助

- 完整手册：[用户手册](MANUAL.md) · [编辑器手册](EDITOR.md)
- 参考版本：[English — User manual](../EN/MANUAL.md) · [English — Editor manual](../EN/EDITOR.md) · [Français — Manuel d’utilisation](../FR/MANUAL.md) · [Français — Manuel de l’éditeur](../FR/EDITOR.md)
- 问题、建议以及其他遥控器的使用报告：[Issues](https://github.com/edgetx-switcher/edgetx-switcher.github.io/issues/new/choose)页面（请用英文或法文书写）。
