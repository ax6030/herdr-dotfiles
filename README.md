# herdr-dotfiles

這是 Herdr App（Windows 與 macOS）的個人設定，搭配 mod 套件 herdr-essentials 使用。

## 參考 repo

https://github.com/kirinchen/herdr-essentials

k- 系列 mod 都來自它。本 repo 只放個人設定，不含 mod 原始碼。

## 收了哪些檔

| 檔案 | 內容 |
|---|---|
| keys.windows.json | Windows 熱鍵綁定 |
| keys.mac.json | macOS 熱鍵綁定（以 App 的 macOS 預設 cmd-* 為底） |
| settings.json | App 設定（zoom、音效、字型等） |
| themes/ | 自訂主題（atom-one-dark、win98） |
| HOTKEYS.md | 熱鍵速查表 |

### 沒收的

- keys.json：App 實際讀的檔，各機自行由平台檔產生（見「搬到新電腦」）。
- mods/、layouts/k-main.json、tools/k-float：由 install.sh 重新產生。
- shared.json、view.json、data/：執行狀態，含機器名稱。
- .k-pick/：截圖。
- sock、telemetry、內建檔：App 自己產生或會覆蓋。
- data/k-note/note.md 是便利貼筆記。因為是公開 repo，預設不收；要收就改 .gitignore，並自行確認內容。

## 熱鍵

見 [HOTKEYS.md](HOTKEYS.md)。

## 搬到新電腦

### Windows

1. 安裝 Herdr App，啟動一次，讓它建立 `%USERPROFILE%\.config\herdr-app`。
2. 安裝 VS Build Tools 的 C++ 工具（UAC 要按是）：
   ```
   winget install --id Microsoft.VisualStudio.2022.BuildTools -e --accept-package-agreements --accept-source-agreements --override "--passive --wait --norestart --add Microsoft.VisualStudio.Workload.VCTools --includeRecommended"
   ```
3. 安裝 Rust：
   ```
   winget install --id Rustlang.Rustup -e
   rustup default stable-x86_64-pc-windows-msvc
   ```
4. 在 Git Bash 下載 herdr-essentials 並執行 `./install.sh`：
   ```
   git clone https://github.com/kirinchen/herdr-essentials
   cd herdr-essentials && ./install.sh
   ```
   - Windows 沒開開發人員模式時會走 copy 模式，herdr-essentials 有更新要重跑。
   - install.sh 也會幫 Claude Code 加 statusLine。
5. 把本 repo 套進 App home。App home 已存在，不能直接 clone，改用：
   ```
   cd ~/.config/herdr-app
   git init -b main
   git remote add origin <本 repo 網址>
   git fetch origin
   git checkout -f -B main origin/main
   ```
   `-f` 會用 repo 版本覆蓋 settings.json；接著產生 keys.json：
   ```
   cp keys.windows.json keys.json
   ```
   Windows 沒開開發人員模式不能 symlink，所以用複製。改鍵後要把 keys.json 複製回 keys.windows.json 再 commit。
6. 執行 `herdr-app do layout.switch --name k-main`，或重開 App。

### 既有 Windows 機器第一次 pull 這版

這版把 keys.json 移出 repo，`git pull` 會刪掉工作目錄的 keys.json。pull 完立刻執行 `cp keys.windows.json keys.json`。

### macOS

1. 安裝 Herdr App，啟動一次，讓它建立 `~/.config/herdr-app`。
2. `xcode-select --install`（已有可略）。
3. `brew install rustup && rustup-init -y`，然後開新 shell。
4. clone herdr-essentials 並執行 `./install.sh`（需要 node）：
   ```
   git clone https://github.com/kirinchen/herdr-essentials
   cd herdr-essentials && ./install.sh
   ```
   macOS 預設 symlink 模式，herdr-essentials `git pull` 即生效。
5. 把本 repo 套進 App home：
   ```
   cd ~/.config/herdr-app
   git init -b main
   git remote add origin <本 repo 網址>
   git fetch origin
   git checkout -f -B main origin/main
   ln -sf keys.mac.json keys.json
   ```
6. 執行 `herdr-app do layout.switch --name k-main`，或重開 App。

在 App 設定頁改熱鍵後，若 keys.json 變成一般檔案（`ls -l` 看不到 `->`），先 `cp keys.json keys.mac.json` 再重建連結；此行為未查證。

## 日常同步

改完設定後 `git add -A && git commit && git push`，另一台 `git pull`。因為白名單，`git add -A` 不會誤收執行狀態。
