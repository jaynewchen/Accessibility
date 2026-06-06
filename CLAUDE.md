# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

WeChat Mini Program (微信小程序) named "点亮灯途" (Light the Way), AppID `wxb7dd000c4970423c`. A gamified accessibility app that helps people with disabilities share and discover accessible facilities (ramps, braille paths, elevators, etc.) at tourist destinations. Users earn medals by completing "light-up" tasks (answering help requests) and posting help requests.

## Development

This project is developed using **微信开发者工具** (WeChat DevTools). There are no CLI build, lint, or test commands. Open the project root in WeChat DevTools to preview, debug, and compile.

- ESLint config (`.eslintrc.js`) exists with WeChat globals (`wx`, `App`, `Page`, `Component`, `getCurrentPages`, `getApp`) pre-declared.
- `project.config.json` has `minified: true`, `es6: true`, `compileType: "miniprogram"`.
- `project.private.config.json` is local dev config (libVersion 3.10.3), should be in `.gitignore` (currently is not).
- `lazyCodeLoading: "requiredComponents"` is enabled in `app.json` for on-demand loading.

## Architecture

```
app.js / app.json / app.wxss     — App entry: global config, CSS variables, tab bar
pages/
  index/                          — 首页 (Home): welcome banner, score cards, checkin calendar, medal showcase, activities
  map/                            — 地图 (Map): <map> component, location selection, 点灯/求助 modals, simple navigation
  medals/                         — 勋章 (Medals): 4 series × 5 level medal grid, series tabs, progress bars
  bbs/                            — 论坛 (Forum): post list with categories, pinned posts, FAB for new post
  profile/                        — 我 (Profile): user card, daily checkin with streak logic, score summary, menu links
components/
  navigation-bar/                 — Custom WeUI-style nav bar, supports back/home buttons, title, loading, iOS/Android safe area
asserts/
  tabbar/                         — Tab bar icon PNGs (home, map, medal, bbs, profile + active variants)
  medal/                          — 20 medal PNGs in 4 series subdirs, 5 levels each
```

- **Tab bar** (5 tabs): 首页 → 地图 → 勋章 → 论坛 → 我, configured in `app.json` with `"position": "bottom"`.
- Each page declares `<navigation-bar>` in its `.json` `usingComponents` and uses it in `.wxml` for a custom nav bar. Pages may need `"navigationStyle": "custom"` to hide the native nav bar (currently not set).
- **Style isolation** on the nav-bar component is `apply-shared`, meaning the component accepts external styles.
- **Medal tab icons** (`medal.png`, `medal-active.png`) are placeholder copies — replace with proper medal icons.

### Navigation-bar component

Located at `components/navigation-bar/`. Properties: `title`, `back`, `homeButton`, `loading`, `color`, `background`, `show`, `animated`, `delta`, `extClass`. Slots: `left`, `center`, `right`.

Known: the `homeButton` prop renders a home button in the WXML (`bindtap="home"`) but no `home` method exists in the JS — needs implementing if the home button is used.

### Medal system (from design doc)

4 series × 5 levels each:
- **点灯达人** (完成点灯任务): 雪中送炭 → 仁人志士 → 侠肝义胆 → 为民请命 → 一盏明灯
- **借力而行** (发布求助): 求师问友 → 刨根问底 → 同心协力 → 群策群力 → 众志成城
- **打卡达人** (每日打卡): 孜孜不倦 → 锲而不舍 → 矢志不渝 → 愚公移山 → 精卫填海
- **一呼百应** (论坛活跃): 抛砖引玉 → 言之有物 → 妙语连珠 → 旁征博引 → 如沐春风

Score thresholds: Lv.1=50, Lv.2=200, Lv.3=500, Lv.4=1000, Lv.5=2000.

### Daily checkin streak logic

- Day 1: +1 point, Day 2: +2, Day 3: +3, Day 4: +4, Day 5+: +5 each day
- Missing a day resets the streak to day 1
- Stored in `wx.Storage` keys: `lastCheckinDate`, `continuousDays`, `checkinDays`

## Design Document

`点灯灯途小程序设计文档.md` contains the full product spec: 5 tabs, medal system, checkin rules, forum design, and features roadmap.

## Directory note

`asserts/` is intentionally spelled this way (not `assets`). All image path references use `/asserts/...`.
