# Terminal Style Portfolio

這是一個基於 React 與 Tailwind CSS v4 開發的終端機風格個人作品集網站。專案採用全容器化架構部署，並透過獨立的 JSON 檔案實現資料與畫面邏輯的分離，提供具備工程師風格的互動式瀏覽體驗。

## 系統架構與技術棧

* **前端框架：** React, Vite
* **樣式排版：** Tailwind CSS v4
* **運行環境：** Docker (基於 `node:20-slim` 映像檔), Docker Compose

## 核心功能特色

### 1. 終端機互動介面 (TUI)
* **指令驅動：** 放棄傳統的點擊導覽，訪客必須透過鍵盤輸入指令（如 `help`, `projects`, `skills`）來探索網站內容。
* **雙語指令支援：** 內建指令別名對照表（Alias Mapping），支援中英文同義詞輸入，例如輸入「作品」或「專案」皆會自動映射至 `projects` 指令。
* **沉浸式視覺：** 具備自訂的綠色細緻滾動條、閃爍的輸入游標，以及帶有微光陰影（Glow Effect）的 CRT 螢幕邊框設計。

### 2. 資料與視圖分離 (Data-Driven UI)
* **單一資料來源 (Single Source of Truth)：** 網站的所有文字內容、經歷與專案細節皆獨立封裝於 `src/data.json` 中。
* **無痛更新：** 未來新增技術棧（如 Python, Godot, Machine Learning 等）或更新學歷時，完全不需修改 React 核心元件（`App.jsx`），只需編輯 JSON 檔案即可即時生效。
* **HTML 渲染支援：** JSON 資料內容支援寫入標準的 HTML 標籤（如 `<a>`），方便無縫整合外部的 GitHub 或 LinkedIn 連結。

## 專案目錄結構

```text
portfolio-terminal/
├── docker-compose.yml       # 容器編排設定檔 (負責啟動 Vite 伺服器與設定連接埠)
├── package.json             # 專案依賴管理清單
├── vite.config.js           # Vite 編譯設定檔 (已整合 @tailwindcss/vite)
└── src/
    ├── main.jsx             # React 應用程式進入點
    ├── App.jsx              # 核心終端機邏輯與畫面元件 (包含狀態管理與指令解析)
    ├── data.json            # 網站靜態內容資料庫
    └── index.css            # 全域樣式設定 (包含 Tailwind 引入與客製化滾動條)