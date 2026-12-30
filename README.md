# BoomFlow EDA Plugins (`zanford.*`)

Open-source community plugins for [BoomFlow](https://github.com/boooomkoko/BoomFlow) targeting **Cadence SPB 16.6 – 25.1** (OrCAD Capture CIS & Allegro PCB Editor).

Plugins use [BoomFlow Plugin SDK v1](https://flow.boooom.cn/docs/plugin-sdk/) and carry their own permission, engine and compatibility declarations. Review the required host version and risk level before installation. Native scripts use 7-bit ASCII.

## Plugins Included

| Plugin ID | Name | Host | Runtime | Risk | Highlights |
| :--- | :--- | :--- | :--- | :---: | :--- |
| [`zanford.schematic-quick-tools`](./plugins/zanford.schematic-quick-tools) | Schematic Quick Tools / 原理图快捷工具 | OrCAD Capture + Allegro PCB | WebUI, managed QuickJS, native Tcl/SKILL | High | 3.0.0 · DRC settings, report navigation, schematic maps, linked PDF export, reference and sheet numbering, mirrored back annotation |
| `zanford.layout-assist` | 布局效率工具箱 / PCB Layout Efficiency Toolbox | Allegro PCB | Native SKILL + Declarative Form | High | 6-way component align, X/Y even/pitch/gap distribution, grid gather (selected/prefix/net), centroid group mirror |
| `zanford.route-assist` | 布线批处理与等长组工具箱 / Batch Routing & Match Group Toolbox | Allegro PCB | Native SKILL + Declarative Form | High | Batch Match Group creation, via padstack replace, cline width update, line-to-shape (C2S), batch layer swap (zero `axlShell`) |
| `zanford.pkg-quick-edit` | 封装快速修改助手 / Package Quick Edit Assistant | Allegro PCB | Native SKILL + Declarative Form | High | Origin shift (center/Pin 1/custom XY), 4-direction batch pin rename, keepout expansion, oblong thermal relief |
| `zanford.panelize-wizard` | 简易拼板向导 / PCB Panelization Guide Wizard | Allegro PCB | Native SKILL + Declarative Form | High | Board size preview & NxM panel frame with process rails, 3-point fiducials, 4-corner tooling holes, V-Cut guides |
| `zanford.power-net-color` | 电源网络一键刷色 / Power Net Auto-Color | Allegro PCB | Native SKILL + Declarative Form | High | Auto-classify GND/HV/5V/3.3V/Core/VCC power nets with high-contrast palette, custom pattern rules, or one-click clear |

## Schematic Quick Tools 3.0.0

[Source and usage](./plugins/zanford.schematic-quick-tools) · [Download package](./packages/zanford.schematic-quick-tools/3.0.0/zanford.schematic-quick-tools-3.0.0.bfpkg)

The new package replaces the previous standalone DRC entry. Disable the old plugin before importing this one. The ID has changed, so permissions and stored snapshots do not migrate automatically. Review the native scripts and write permissions before enabling them.

## Installation

1. **Direct `.bfpkg` import**: Download a `.bfpkg` from [packages](./packages) or [GitHub Releases](https://github.com/Zanford/boomflow-eda-plugins/releases) and import it via **BoomFlow → Plugin Marketplace → Import Local (.bfpkg)**.
2. **Custom Catalog Source**: Add the catalog URL below in **BoomFlow → Plugin Marketplace → Sources**:
   ```text
   https://cdn.jsdelivr.net/gh/Zanford/boomflow-eda-plugins@main/index.json
   ```

## License

MIT License — see [LICENSE](./LICENSE).
