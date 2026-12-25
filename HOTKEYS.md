# Herdr App 熱鍵速查表

本表為 Windows（keys.windows.json），依該檔產生，日期 2026-12-02；改鍵用 Settings → Keys（k-settings），改完要重新產生本表。

## k-mod 專屬

| 熱鍵 | 指令 | 用途 |
|---|---|---|
| `ctrl-q` | `k-chrome.last-input` | 回到最後輸入的 session（正在看的 agent 剛開始 working 的那個） |
| `alt-left` | `k-chrome.back` | 回到上一個看過的 session |
| `alt-right` | `k-chrome.forward` | 前往下一個看過的 session |
| `ctrl-f12` | `mod.open:k-pick` | 開 k-pick，框出版面位置並複製定位器加截圖，貼給 agent 指位置用 |
| `ctrl-alt-n` | `mod.open:k-note` | 開關 k-note 桌面便利貼 |
| `ctrl-shift-t`／`ctrl-shift-k` | `mod.open:picker` | 快速前往：打字過濾 tab／Space／agent 名字，Enter 跳過去 |

## Space

| 熱鍵 | 指令 | 用途 |
|---|---|---|
| `alt-1`／`alt-2`／`alt-3`／`alt-4`／`alt-5`／`alt-6`／`alt-7`／`alt-8`／`alt-9` | `space.select:1`～`space.select:9` | 切到第 1～9 個 Space |
| `ctrl-shift-pagedown` | `space.next` | 下一個 Space |
| `ctrl-shift-pageup` | `space.prev` | 上一個 Space |
| `ctrl-shift-n` | `space.new` | 新增 Space |
| `shift-f2` | `space.rename` | 重新命名 Space |

## Tab

| 熱鍵 | 指令 | 用途 |
|---|---|---|
| `ctrl-1`／`ctrl-2`／`ctrl-3`／`ctrl-4`／`ctrl-5`／`ctrl-6`／`ctrl-7`／`ctrl-8`／`ctrl-9` | `tab.select:1`～`tab.select:9` | 切到第 1～9 個 tab |
| `ctrl-pagedown`／`ctrl-tab`／`alt-]` | `tab.next` | 下一個 tab（只在目前 Space 內） |
| `ctrl-pageup`／`ctrl-shift-tab`／`alt-[` | `tab.prev` | 上一個 tab（只在目前 Space 內） |
| `ctrl-shift-w` | `tab.close` | 關閉 tab（真的結束程式） |
| `f2` | `tab.rename` | 重新命名 tab |

## Pane

| 熱鍵 | 指令 | 用途 |
|---|---|---|
| `alt-h` | `pane.go:left` | 游標移到左邊的 pane |
| `alt-j` | `pane.go:down` | 游標移到下方的 pane |
| `alt-k` | `pane.go:up` | 游標移到上方的 pane |
| `alt-l` | `pane.go:right` | 游標移到右邊的 pane |
| `alt-shift-h` | `pane.swap:left` | 與左邊的 pane 交換位置 |
| `alt-shift-j` | `pane.swap:down` | 與下方的 pane 交換位置 |
| `alt-shift-k` | `pane.swap:up` | 與上方的 pane 交換位置 |
| `alt-shift-l` | `pane.swap:right` | 與右邊的 pane 交換位置 |
| `ctrl-shift-o` | `pane.split:right` | 往右分割 pane |
| `ctrl-shift-e` | `pane.split:down` | 往下分割 pane |
| `ctrl-shift-x` | `pane.close` | 關閉 pane |
| `ctrl-shift-z` | `pane.zoom` | 放大／還原目前的 pane |

## Agent

| 熱鍵 | 指令 | 用途 |
|---|---|---|
| `alt-down` | `agent.next` | 切到下一個 agent |
| `alt-up` | `agent.prev` | 切到上一個 agent |

## 版面／視窗／縮放

| 熱鍵 | 指令 | 用途 |
|---|---|---|
| `ctrl-shift-b` | `layout.toggle:sidebar` | 開合側欄 |
| `ctrl-shift-l` | `layout.switch` | 切換版面 |
| `ctrl-+`／`ctrl-=` | `app.zoom_in` | 放大畫面 |
| `ctrl--` | `app.zoom_out` | 縮小畫面 |
| `ctrl-0` | `app.zoom_reset` | 畫面縮放還原 |

## 其他 App 功能

| 熱鍵 | 指令 | 用途 |
|---|---|---|
| `ctrl-?`／`ctrl-shift-/`／`ctrl-shift-?` | `app.help` | 開說明 |
| `ctrl-shift-p` | `app.palette` | 開命令面板 |
| `ctrl-,` | `app.settings` | 開設定 |

## Terminal 區

| 熱鍵 | 指令 | 用途 |
|---|---|---|
| `ctrl-backspace` | `send:\u0017` | 刪前一個字 |
| `ctrl-left` | `send:\u001bb` | 游標跳前一個字 |
| `ctrl-right` | `send:\u001bf` | 游標跳後一個字 |
| `ctrl-shift-c`／`ctrl-insert` | `terminal.copy` | 複製 |
| `ctrl-shift-v`／`shift-insert` | `terminal.paste` | 貼上 |
| `ctrl-shift-f` | `terminal.search` | 在 terminal 內搜尋 |
| `ctrl-v` | `terminal.paste_image` | 貼上圖片 |

## 沒綁熱鍵、用指令叫出

| 指令 | 用途 |
|---|---|
| `herdr-app do mod.open --name k-note` | 桌面便利貼（置頂筆記，內容存在 `<App home>/data/k-note/note.md`；herdr-essentials README）（熱鍵 `ctrl-alt-n`） |
| `herdr-app do mod.open --name k-pick` | 開 k-pick（也可按 `ctrl-f12` 或標題列準心） |
| `herdr-app do mod.open --name k-settings` | 開 k-settings（Keys、Profiles、Mods 三頁） |
| `herdr-app do layout.switch --name k-main` | 換到 k-main 版面；回原版面用 `--name main` 或 `ctrl-alt-shift-escape`（herdr-essentials README） |
| k-float | 給 mod 用的 SDK，沒有自己的視窗可叫（herdr-essentials README） |

提示：k-note 已綁 `ctrl-alt-n`；要改鍵或幫其他 mod 綁鍵，到 Settings → Keys 用「Add shortcut」。

## macOS

| 熱鍵 | 指令 | 用途 |
|---|---|---|
| `ctrl-q` | `k-chrome.last-input` | 回到最後輸入的 session（正在看的 agent 剛開始 working 的那個） |
| `ctrl-f12` | `mod.open:k-pick` | 開 k-pick，框出版面位置並複製定位器加截圖，貼給 agent 指位置用。F 鍵是媒體鍵時按 `fn-ctrl-f12` |
| `cmd-shift-s` | `mod.open:k-pick` | 同上，備用鍵 |
| `cmd-alt-n` | `mod.open:k-note` | 開關 k-note 桌面便利貼 |
| `ctrl-cmd-left` | `k-chrome.back` | 回到上一個看過的 session |
| `ctrl-cmd-right` | `k-chrome.forward` | 前往下一個看過的 session |

其餘熱鍵見 keys.mac.json（以 App 的 macOS 預設 cmd-* 為底）。
