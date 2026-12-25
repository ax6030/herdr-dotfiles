# herdr-dotfiles

這是 Herdr App（Windows 與 macOS）的個人設定，搭配 mod 套件 herdr-essentials 使用。

## 參考 repo

https://github.com/kirinchen/herdr-essentials

本 repo 放個人設定，以及 4 個自己改過的 mod。其他 mod 不收：其餘 k- 系列由 herdr-essentials 的 install.sh 安裝，內建 mod 由 App 啟動時自行還原。

| mod | 來源 | 用途與自己改的部分 |
|---|---|---|
| k-pick | herdr-essentials | 指著視窗某處給 agent 看；修正縮放時標記沒對齊滑鼠、通知元件攔截點選 |
| k-spaces | herdr-essentials | Spaces 側欄；session 清單列出資料夾內全部 session，清單與新分頁用終端機目前的資料夾 |
| k-tabs | herdr-essentials | 分頁列；分頁名稱不帶資料夾名、間距縮小 |
| k-toast | App 內建 toast | 通知；標題顯示 agent 正在做的工作，完成的通知較醒目 |

k-pick、k-spaces、k-tabs 沿用上游名稱，因為上游的 k-chrome、k-agents、k-settings 寫死了這三個名稱。

## 收了哪些檔

| 檔案 | 內容 |
|---|---|
| mods/ | 上列 4 個 mod |
| keys.windows.json | Windows 熱鍵綁定 |
| keys.mac.json | macOS 熱鍵綁定（以 App 的 macOS 預設 cmd-* 為底） |
| settings.json | App 設定（zoom、音效、字型等） |
| themes/ | 自訂主題（atom-one-dark、win98） |
| HOTKEYS.md | 熱鍵速查表 |
| layouts/k-main.json | k- 系列版面（新版 Herdr 的 sheet-* 結構，install.sh 產不出來，改由 repo 提供） |

### 沒收的

- keys.json：App 實際讀的檔，各機器由平台檔產生（見〈熱鍵〉）。
- 其他 mod 與 tools/：由 install.sh 產生，或由 App 內建。
- layouts/ 除 k-main.json 外：App 內建版面（main、terminals、win98）或備份（.bak-*）。
- shared.json、view.json、data/：執行狀態，含機器名稱。
- .k-pick/：截圖。
- sock、telemetry、內建檔：App 自己產生或會覆蓋。
- data/k-note/note.md 是便利貼筆記。因為是公開 repo，預設不收；要收就改 .gitignore，並自行確認內容。

## 熱鍵

keys.json 是 App 實際讀的檔，各機器由平台檔產生：Windows 用複本（`keys.windows.json`），macOS 用 symlink（指向 `keys.mac.json`）。速查表見 [HOTKEYS.md](HOTKEYS.md)。

## Windows

### 第一次安裝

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
   - 新版 Herdr 跑第一次會在 layout 步驟印「main.json 裡找不到 tabs / spaces block」並中斷（exit 1），後面的 keys、statusLine 沒跑；再跑一次 `./install.sh` 就會跳過該步驟並跑完。
5. 把本 repo 套進 App home。App home 已存在，不能直接 clone，改用：
   ```
   cd ~/.config/herdr-app
   git init -b main
   git remote add origin https://github.com/ax6030/herdr-dotfiles.git
   git fetch origin
   git checkout -f -B main origin/main
   ```
   `-f` 會用 repo 版本覆蓋 settings.json；k-main.json 的注意事項見〈兩台共通〉。接著產生 keys.json：
   ```
   cp keys.windows.json keys.json
   ```
   Windows 沒開開發人員模式不能 symlink，所以用複製。
6. 執行 `herdr-app do layout.switch --name k-main`，或重開 App。

### 日常同步

- `git pull` 後若 keys.windows.json 有變，執行 `cp keys.windows.json keys.json`。
- 在 App 改熱鍵後，先 `cp keys.json keys.windows.json` 再 commit。
- 然後 `git add -A && git commit && git push`。

### 升級：repo 只留 4 個 mod

這版從 repo 移除 21 個 mod，舊 clone 執行 `git pull` 會連帶刪掉 App home 內被追蹤的同名目錄。pull 完依序處理：

1. 在 herdr-essentials 目錄重跑 `./install.sh`，裝回上游的 k- 系列 mod。
2. 在 App home 執行 `git checkout -- mods`，還原 4 個自製 mod（install.sh 會覆蓋同名的）。
3. 重開 App，讓它還原內建 mod。

### 從舊版（keys.json 還在 repo 時）升級

這版把 keys.json 移出 repo，`git pull` 會刪掉工作目錄的 keys.json。pull 完立刻執行 `cp keys.windows.json keys.json`。

## macOS

### 第一次安裝

1. 安裝 Herdr App，啟動一次，讓它建立 `~/.config/herdr-app`。
2. `xcode-select --install`（已有可略）。
3. 安裝 Rust：
   ```
   brew install rustup
   export PATH=/opt/homebrew/opt/rustup/bin:$PATH   # rustup 是 keg-only，不會進 PATH；要常駐就寫進 ~/.zshrc
   rustup default stable
   ```
   herdr-essentials 新版的 k-float 會先下載預編檔，Rust 只是沒有預編檔時的備援，可略過。（Homebrew 版不附獨立的安裝器指令，不必再跑 init。）
4. clone herdr-essentials 並執行 `./install.sh`（需要 node）：
   ```
   git clone https://github.com/kirinchen/herdr-essentials
   cd herdr-essentials && ./install.sh
   ```
   - macOS 預設 symlink 模式，herdr-essentials `git pull` 即生效。
   - 新版 Herdr 跑第一次會在 layout 步驟印「main.json 裡找不到 tabs / spaces block」並中斷（exit 1），後面的 keys、statusLine 沒跑；再跑一次 `./install.sh` 就會跳過該步驟並跑完。
5. 把本 repo clone 到 App home 之外的任意位置（以下以 `~/herdr-dotfiles` 為例）：
   ```
   git clone https://github.com/ax6030/herdr-dotfiles.git ~/herdr-dotfiles
   ```
6. 套用到 App home。`settings.json` 是複製，**會蓋掉 App 內現有設定**，要保留先自行備份。`REPO` 改成實際的 clone 位置：
   ```
   REPO=~/herdr-dotfiles
   H=~/.config/herdr-app
   for m in k-pick k-spaces k-tabs k-toast; do
     d="$H/mods/$m"
     if [ -L "$d" ]; then
       rm "$d"
     elif [ -e "$d" ]; then
       mkdir -p "$H/mods-bak" && mv "$d" "$H/mods-bak/$m.$(date +%Y%m%d%H%M%S)"
     fi
     ln -s "$REPO/mods/$m" "$d"
   done
   ln -sfn "$REPO/keys.mac.json" "$H/keys.json"
   mkdir -p "$H/themes" && cp "$REPO"/themes/*.json "$H/themes/"
   cp "$REPO/settings.json" "$H/settings.json"
   cp "$REPO/layouts/k-main.json" "$H/layouts/k-main.json"
   ```
   mod 與 keys.json 用連結；`k-main.json` 用複製，因為 App 會寫入版面檔。k-main.json 的注意事項見〈兩台共通〉。
7. 執行 `herdr-app do layout.switch --name k-main`，或重開 App。

### 日常同步

- 在 repo 目錄執行 `git pull`，mod 與熱鍵即生效。不要在 App home 執行 `git pull`。
- `layouts/k-main.json` 有變才重新複製：`cp layouts/k-main.json ~/.config/herdr-app/layouts/`。`settings.json`、`themes/` 也是複本，有變時同樣處理。
- 在 App 改熱鍵後，先 `ls -l ~/.config/herdr-app/keys.json` 確認仍是連結（看得到 `->`）；若變成一般檔案，在 repo 目錄執行 `cp ~/.config/herdr-app/keys.json keys.mac.json && ln -sfn "$PWD/keys.mac.json" ~/.config/herdr-app/keys.json`（此行為未查證）。
- 然後在 repo 目錄 `git add -A && git commit && git push`。
- 重跑 herdr-essentials 的 install.sh 會把 k-pick、k-spaces、k-tabs 的連結換回上游版，也可能改寫 `k-main.json` 與 `keys.json`；跑完重做第一次安裝第 6 步重建連結。只對 herdr-essentials 做 `git pull` 不會換掉這些連結。

## 兩台共通

- 白名單機制：.gitignore 採白名單，`git add -A` 不會誤收執行狀態。
- k-main.json：repo 版是新版 Herdr 的 sheet-* 結構，會覆蓋 install.sh 產生的版本。舊版 Herdr 版面仍是 tabs/spaces 時，刪掉此檔重跑 install.sh。
- 更新 herdr-essentials：Windows copy 模式要重跑 install.sh，跑完在 App home 執行 `git checkout -- mods` 還原自製 mod（會捨棄 mods/ 內未 commit 的修改，先 commit）；macOS symlink 模式 `git pull` 即生效。
