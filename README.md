# BoomFlow EDA Plugins (`zanford.*`)

Open-source community plugins for [BoomFlow](https://github.com/boooomkoko/BoomFlow) targeting **Cadence SPB 16.6 – 25.1** (OrCAD Capture CIS & Allegro PCB Editor).

All plugins comply with BoomFlow Plugin SDK v1 (`bfpm check`, `bfpm test`, `bfpm pack`, and `bfpm publish --dry-run` verified), use pure 7-bit ASCII SKILL / ES2020 QuickJS code, and are licensed under MIT.

## Plugins Included

| Plugin ID | Name | Host | Runtime | Risk | Highlights |
| :--- | :--- | :--- | :--- | :---: | :--- |
| `zanford.capture-quick-drc` | 原理图快捷 DRC 体检 / Schematic Quick DRC | OrCAD Capture | Managed QuickJS-ng + `check:design_qa` Hook | Low | Duplicate refdes, unannotated `?`, illegal characters, missing PCB footprint, NC/DNP audit & `highlightItems.v1` |
| `zanford.layout-assist` | 布局效率工具箱 / PCB Layout Efficiency Toolbox | Allegro PCB | Native SKILL + Declarative Form | High | 6-way component align, X/Y even/pitch/gap distribution, grid gather (selected/prefix/net), centroid group mirror |
| `zanford.route-assist` | 布线批处理与等长组工具箱 / Batch Routing & Match Group Toolbox | Allegro PCB | Native SKILL + Declarative Form | High | Batch Match Group creation, via padstack replace, cline width update, line-to-shape (C2S), batch layer swap (zero `axlShell`) |
| `zanford.pkg-quick-edit` | 封装快速修改助手 / Package Quick Edit Assistant | Allegro PCB | Native SKILL + Declarative Form | High | Origin shift (center/Pin 1/custom XY), 4-direction batch pin rename, keepout expansion, oblong thermal relief |
| `zanford.panelize-wizard` | 简易拼板向导 / PCB Panelization Guide Wizard | Allegro PCB | Native SKILL + Declarative Form | High | Board size preview & NxM panel frame with process rails, 3-point fiducials, 4-corner tooling holes, V-Cut guides |
| `zanford.power-net-color` | 电源网络一键刷色 / Power Net Auto-Color | Allegro PCB | Native SKILL + Declarative Form | High | Auto-classify GND/HV/5V/3.3V/Core/VCC power nets with high-contrast palette, custom pattern rules, or one-click clear |

## Installation

1. **Direct `.bfpkg` import**: Download any `.bfpkg` from [GitHub Releases](https://github.com/Zanford/boomflow-eda-plugins/releases) and import it via **BoomFlow → Plugin Marketplace → Import Local (.bfpkg)**.
2. **Custom Catalog Source**: Add the catalog URL below in **BoomFlow → Plugin Marketplace → Sources**:
   ```text
   https://cdn.jsdelivr.net/gh/Zanford/boomflow-eda-plugins@main/index.json
   ```

## License

MIT License — see [LICENSE](./LICENSE).
