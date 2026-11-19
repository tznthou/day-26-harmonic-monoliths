# The Harmonic Monoliths 和聲巨石

[![License: CC BY-NC-SA 4.0](https://img.shields.io/badge/License-CC%20BY--NC--SA%204.0-lightgrey.svg)](https://creativecommons.org/licenses/by-nc-sa/4.0/)
[![Tone.js](https://img.shields.io/badge/Tone.js-14.8.49-F734A3.svg)](https://tonejs.github.io/)
[![CSS 3D](https://img.shields.io/badge/CSS-3D%20Transforms-1572B6.svg)](https://developer.mozilla.org/en-US/docs/Web/CSS/transform-function/perspective)
[![Accessibility](https://img.shields.io/badge/A11y-ARIA%20Ready-green.svg)](https://www.w3.org/WAI/ARIA/)

[← 回到 Muripo HQ](https://tznthou.github.io/muripo-hq/) | [🔊 線上體驗](https://tznthou.github.io/day-26-harmonic-monoliths/) | [English](README_EN.md)

一個生成式音樂裝置，讓你透過簡單的互動，指揮一場高品質的環境音樂會。四根從地面隆起的水晶巨石，各自掌控一個音樂維度。當夕陽餘暉灑落，你聽見的不只是音符，而是一場持續演化的聲音景觀。

![The Harmonic Monoliths](assets/preview.png)

> **"You are not just playing notes; you are conducting an evolution of sound."**

---

## 核心概念

這不是一個「播放器」，而是一個**自動作曲系統**。

使用者調整的是「情緒參數」，系統負責將這些參數轉化為符合樂理的音符。當你點擊升起「旋律巨石」時，你聽到的不是一個音變大聲，而是**旋律變得更加華麗且高亢**——但它依然完美地契合著底層的低音與節拍。

---

## 四大巨石

| 巨石 | 色彩 | 音樂維度 | 控制內容 |
|------|------|---------|---------|
| **Sub-Bass** | 深紫 `#4A1A6B` | 低音基底 | 低音的深沉度與濾鏡開合 |
| **Chord Pad** | 琥珀 `#D4820E` | 和聲墊底 | 背景和弦的厚度與亮度 |
| **Arpeggio** | 青藍 `#0E8E9E` | 旋律線條 | 琶音的複雜度與跳動頻率 |
| **Texture** | 金黃 `#E6B84D` | 環境音效 | 高頻環境音的密度與質感 |

---

## 音樂架構

### 和聲引擎

```
調式：D Minor (D, E, F, G, A, Bb, C)
和弦進行：i → VI → III → VII (Dm → Bb → F → C)
節奏：90 BPM，音符對齊 1/8 或 1/16 節拍
```

### 音訊流程

```
┌──────────────────────────────────────────────────────────┐
│                    Transport (90 BPM)                    │
├──────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │ Sub-Bass │  │ Chord Pad│  │ Arpeggio │  │ Texture  │ │
│  │  FM Synth│  │ PolySynth│  │ MonoSynth│  │  Noise   │ │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘ │
│       │             │             │              │       │
│       └─────────────┴──────┬──────┴──────────────┘       │
│                            ▼                             │
│  ┌──────────────────────────────────────────────────┐   │
│  │                  Effects Chain                    │   │
│  │  Compressor → Reverb → Ping-pong Delay → Limiter │   │
│  └──────────────────────────────────────────────────┘   │
│                            ▼                             │
│                     🔊 Master Out                        │
└──────────────────────────────────────────────────────────┘
```

### 去除 MIDI 廉價感

| 技術 | 實作方式 | 效果 |
|------|---------|------|
| **Timing Humanization** | 音符 ±15-25ms 隨機偏移 | 去除機械網格感 |
| **Velocity Variation** | 力度 0.65-1.0 隨機變化 | 動態起伏自然 |
| **Soft Envelope** | Attack 50-150ms | 柔化音符開始 |
| **Filter LFO** | 0.1-0.3 Hz 緩慢調製 | 音色呼吸感 |
| **Spatial Effects** | Reverb + Delay | 空間深度感 |

---

## 視覺設計

### 場景氛圍

夕陽餘暉下的巨石陣——橙、粉、紫漸層的天空，四根水晶柱體從地平線升起。

### CSS 3D 水晶柱

每根巨石由多個面組成的不規則多面體，使用 CSS 3D Transforms 實現：

```css
.monolith {
  transform-style: preserve-3d;
  transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.monolith.active {
  transform: translateY(-120px) rotateY(15deg);
}
```

### 音樂驅動視覺

視覺不是裝飾，它跟著音樂的心跳走——所有動畫透過 `Tone.Draw` 對齊音訊時鐘，你看到的閃爍就是你聽到的音符：

| 音樂事件 | 視覺回應 |
|---------|---------|
| 音符觸發 | 對應巨石亮度脈衝（WAAPI；bass 500ms / arpeggio 150ms / texture 350ms） |
| 和弦轉換 | 四層天空漸層 crossfade（Dm/Bb/F/C 各有色調），Pad 巨石緩慢揚起光暈 |
| 節拍脈動 | 浮動與光暈動畫週期對齊 90 BPM（2 小節 / 1 小節） |

### 互動方式

- **進場流程**：單一入口頁，AWAKENING 載入動畫等待 Reverb 空間感生成完成
- **點擊/觸控巨石**：從地面升起/降下（第一根巨石甦醒後，場景提示自動淡出）
- **鍵盤操作**：Tab 切換焦點（`:focus-visible` 焦點環），Enter/Space 觸發
- **主靜音**：一鍵靜音全場（`aria-pressed` 狀態同步 + 圖示切換）
- **升起狀態**：該音軌啟動，音量漸入
- **降下狀態**：該音軌靜音，音量漸出

---

## 技術棧

| 技術 | 用途 | 備註 |
|------|------|------|
| [Tone.js](https://tonejs.github.io/) | 音訊合成與排程 | FM/Poly/Mono Synth + Effects |
| CSS 3D Transforms | 巨石視覺效果 | 水晶柱體 + 升降動畫 |
| [Tailwind CSS](https://tailwindcss.com/) | UI 樣式 | 極簡專業介面 |
| Vanilla JS | 無框架 | 輕量、直接 |

---

## 程式碼品質與修復

本專案經過完整的程式碼審查，並修復了以下關鍵問題：

### 🔴 Critical 修復

| ID | 問題 | 修復方式 |
|----|------|---------|
| C01 | Reverb 異步初始化未等待 | `await reverb.generate()` 確保 impulse response 完成 |
| C02 | CDN 資源安全性 | 加入 CSP meta tag 限制腳本來源 |
| C03 | Loop/Sequence 未正確停止 | 在 stop 函式中呼叫 `loop.stop()` 防止記憶體洩漏 |

### 🟠 High 修復

| ID | 問題 | 修復方式 |
|----|------|---------|
| H01 | Tone.js 版本不一致 | 統一使用 14.8.49 版本 |
| H02 | Tone.start() 錯誤處理 | try-catch 包裝，顯示使用者友善錯誤訊息 |
| H03 | Chorus LFO 未啟動 | 加入 `chorus.start()` |
| H04 | setTimeout 用於音訊排程 | 改用 `Tone.now()` + Transport 精確排程 |
| H05 | 缺少 CSP 防護 | 加入 Content-Security-Policy meta tag |
| H06 | 和弦進程時序錯誤 | 加入 `startTime` 參數確保從 bar 0 開始 |
| H07 | 濾波器頻率過高 | 調降 highpass 頻率保留更多音樂內容 |

### 🟡 Medium 修復

| ID | 問題 | 修復方式 |
|----|------|---------|
| M01 | Safari 3D 渲染問題 | `-webkit-transform-style`、`will-change`、`backface-visibility` |
| M03 | 缺少無障礙支援 | ARIA 屬性 + 鍵盤操作 (Tab/Enter/Space) |
| M06 | Transport 重複啟動風險 | 加入 `Tone.Transport.state` 狀態檢查 |
| M07 | Firefox backdrop-filter | `@supports not` fallback 增加背景不透明度 |

---

## 專案結構

```
day-26-harmonic-monoliths/
├── index.html
├── css/
│   └── style.css              # Tailwind + CSS 3D 巨石
├── js/
│   ├── main.js                # 入口與初始化
│   ├── audio/
│   │   ├── transport.js       # 主時鐘 (90 BPM)
│   │   ├── harmony.js         # 和聲引擎 (D Minor)
│   │   ├── effects.js         # 效果鏈
│   │   └── tracks/
│   │       ├── bass.js        # Sub-Bass 音軌
│   │       ├── pad.js         # Chord Pad 音軌
│   │       ├── arpeggio.js    # Arpeggio 音軌
│   │       └── texture.js     # Texture 音軌
│   └── visual/
│       ├── scene.js           # 場景管理
│       └── monolith.js        # 巨石 3D 控制
├── assets/
│   └── preview.png            # 預覽圖
├── LICENSE
├── README.md
└── README_EN.md
```

---

## 本地開發

> 不想架環境？直接開 **[tznthou.github.io/day-26-harmonic-monoliths](https://tznthou.github.io/day-26-harmonic-monoliths/)** 就能聽。

```bash
# 複製專案
git clone https://github.com/tznthou/day-26-harmonic-monoliths.git
cd day-26-harmonic-monoliths

# 啟動開發伺服器（純靜態網站，免安裝依賴）
npx serve -p 3000

# 開啟瀏覽器
open http://localhost:3000
```

---

## 隨想

### 為什麼是「巨石」？

巨石是人類文明最古老的符號之一。從巨石陣到復活節島，這些沉默的石頭承載著時間的重量。

在這個專案裡，巨石不只是視覺元素，它們是**音樂的化身**。每一根巨石升起，都像是喚醒一個沉睡的聲音維度。它們不說話，但它們共鳴。

### 關於「廉價感」

MIDI 的廉價感來自於完美。當每個音符都精準地落在網格上，當每個力度都一模一樣，音樂就失去了生命。

真正的演奏者會有微小的偏差——這不是錯誤，而是靈魂。這個專案的 Humanization 系統，就是在數位的世界裡，重新注入那些「不完美的完美」。

### 夕陽的選擇

為什麼是夕陽餘暉？

因為環境音樂最適合在一天結束的時刻聆聽。當陽光褪去，世界安靜下來，那是最適合沉浸在聲音裡的時刻。

這個視覺設計，是對那個時刻的致敬。

### 從漣漪到和聲

音樂，是我在這三十天專案中一直想要突破的領域。

在 [Day-09 Voice Ripple](https://github.com/tznthou/day-09-voice-ripple) 裡，我們用人的聲音作為突破點——麥克風捕捉聲波，螢幕上泛起漣漪。但那終究只是漸強漸弱的單音擴展。我們看見了聲音的漣漪，看見了聲音的形狀，卻沒有聽見**音樂**。

那不是旋律，不是和聲，不是節奏的交織。它是視覺化的聲音，但它沒有音樂性。

這讓我覺得可惜。

所以這次，我想做的不是「看見聲音」，而是「創造音樂」。四根巨石不只是控制音量的開關，它們各自代表一個音樂維度——低音的脈動、和聲的鋪陳、旋律的跳躍、環境的呼吸。當它們一起升起，你聽見的是一個完整的聲音景觀，是真正的**音樂**。

這是從漣漪到和聲的路程。我還在走。

---

## 授權

本作品採用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 授權。

這意味著：
- ✅ 可自由分享與改作
- ✅ 需標示原作者
- ❌ 禁止商業使用
- 🔄 衍生作品需採用相同授權

---

## 作者

子超 - [tznthou@gmail.com](mailto:tznthou@gmail.com)

---

## 相關專案

- [Day-17 Aura Moods](https://github.com/tznthou/day-17-aura-moods) - 情緒光暈色彩生成器
- [Day-25 Data Tapestry](https://github.com/tznthou/day-25-data-tapestry) - 數據織錦視覺化
- [Tone.js](https://tonejs.github.io/) - Web Audio 框架

---

> **"每一根巨石的升起，都是一個聲音維度的甦醒。"**
