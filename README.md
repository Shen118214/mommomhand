# MOMMOMHAND 媽媽手｜手作編織傘繩官網（GitHub Pages 純靜態版）

本專案為 **MOMMOMHAND 媽媽手** 日系手作風格官方商店網站，採用 React + Vite 純靜態建置，無須任何後端伺服器即可免費部署於 **GitHub Pages（`*.github.io`）**。

## 特色與功能
- **日系手作視覺設計**：和紙米白底色、胡桃木深棕、日系明體字型、全幅雙圖輪播與雙區 Lookbook 形象拼貼。
- **零後端 IG 私訊訂購流程**：
  - 支援**蝦皮店到店（NT$ 45）**、7-11 店到店（NT$ 60）、全家店到店（NT$ 60）、宅配（NT$ 80）與市集／寄賣所自取（免費），任選 2 件自動折抵免運。
  - 支援每件作品獨立填寫 12 色色票編號與客製長度備註，並內建色票對照圖。
  - 送出後自動整理格式化訂購單並一鍵複製，導向 Instagram `@mommomhand` 私訊送出，同時保存在顧客本機「訂購紀錄」。

## 如何更新作品或運費設定
- **修改商品、價格、圖片、描述**：直接編輯 `src/data/products.js`（圖片放在 `public/img/`，路徑使用 `./img/檔名.png`）。
- **修改運費、配送方式或 IG 連結**：直接編輯 `src/data/shopConfig.js`。

## 本機預覽指令
```bash
npm install
npm run dev
```

## 部署至 GitHub Pages（`github.io`）
專案已內建 `.github/workflows/deploy-pages.yml` 自動部署流程：
1. 確認 GitHub 儲存庫為 **Public**（免費帳號開啟 GitHub Pages 須為公開儲存庫；若使用此 repo 轉公開前請先撤銷舊紀錄中的 Gmail 應用程式密碼）。
2. 前往 GitHub 儲存庫的 **Settings → Pages → Build and deployment → Source**，選擇 **GitHub Actions**。
3. 合併至 `main` 分支後，GitHub Actions 會自動執行建置並發佈至 `https://<帳號>.github.io/<儲存庫名稱>/`。
