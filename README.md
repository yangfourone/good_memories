# Our Memories - 回憶時間軸

一個美麗且浪漫的回憶時間軸網站，用於記錄和展示生活中的珍貴時刻。使用 React + TypeScript + Vite 構建，具有優雅的 UI 設計和流暢的用戶體驗。

## ✨ 功能特色

- 📅 **時間軸展示**：以時間順序展示所有回憶，視覺化呈現每個重要時刻
- 🏷️ **分類篩選**：自動從資料中提取分類，支援快速篩選不同類別的回憶
- 🖼️ **響應式設計**：完美適配桌面和行動裝置，提供優異的瀏覽體驗
- 🎨 **優雅 UI**：溫暖的配色和流暢的動畫效果，讓回憶更加生動
- 📱 **互動式卡片**：點擊卡片可查看詳細資訊，包含完整描述和位置資訊
- 🎯 **自動分類**：根據資料中的 `category` 欄位自動生成篩選按鈕

## 🚀 快速開始

### 環境需求

- Node.js (建議 v18 或以上)
- npm 或 yarn

### 安裝步驟

1. **克隆專案**
   ```bash
   git clone <your-repo-url>
   cd our_memories
   ```

2. **安裝依賴**
   ```bash
   npm install
   ```

3. **設定資料檔案**
   
   由於 `constants.ts` 包含個人資訊，已被加入 `.gitignore`。請參考 `constants_format.ts` 的格式來建立你的資料檔案。
   
   **方式一：重新命名（推薦）**
   ```bash
   # 複製格式檔案並重新命名
   cp constants_format.ts constants.ts
   ```
   
   然後編輯 `constants.ts`，填入你的回憶資料。
   
   **方式二：修改程式碼引用**
   
   如果你希望保持檔案名稱為 `constants_format.ts`，可以修改 `App.tsx` 中的引用：
   ```typescript
   // 將這行
   import { INITIAL_MEMORIES } from './constants';
   // 改為
   import { INITIAL_MEMORIES } from './constants_format';
   ```

4. **準備圖片**
   
   將你的回憶圖片放入 `img/` 目錄中，並在 `constants.ts` 中正確設定圖片路徑：
   ```typescript
   imageUrl: 'img/your-image.jpg'
   ```

5. **啟動開發伺服器**
   ```bash
   npm run dev
   ```

6. **建置生產版本**
   ```bash
   npm run build
   ```

## 📝 資料格式說明

每個回憶項目需要包含以下欄位：

```typescript
{
  id: string;                    // 唯一識別碼
  date: string;                  // 日期，格式：YYYY-MM-DD
  title: string;                 // 標題
  description: string;           // 描述
  imageUrl: string;              // 圖片路徑（相對於專案根目錄）
  aspectRatio?: 'landscape' | 'portrait' | 'square';  // 圖片比例（選填）
  location?: string;             // 地點（選填）
  category?: string;             // 分類（選填，會自動生成篩選按鈕）
}
```

### 範例

```typescript
{
  id: '1',
  date: '2025-11-09',
  title: '韓國展覽',
  description: '一個讓時間慢下來的地方。在光與影之間，重新感受城市、空間與自己。',
  imageUrl: 'img/1.jpg',
  aspectRatio: 'landscape',
  location: '韓國 首爾 Ground Seesaw Seochon',
  category: 'Korea'
}
```

### 重要提示

- **圖片路徑**：所有圖片必須放在 `img/` 目錄中
- **圖片比例**：建議根據實際圖片設定 `aspectRatio`，以獲得最佳顯示效果
- **分類功能**：`category` 欄位可以填寫任何字串，系統會自動生成對應的篩選按鈕
- **日期格式**：必須使用 `YYYY-MM-DD` 格式，系統會依此排序

## 📁 專案結構

```
our_memories/
├── components/          # React 元件
│   ├── TimelineItem.tsx      # 時間軸項目元件
│   └── MemoryModal.tsx       # 回憶詳情彈窗元件
├── img/                      # 圖片資源目錄
├── App.tsx                   # 主應用元件
├── constants_format.ts       # 資料格式範例檔案
├── constants.ts              # 實際資料檔案（已加入 .gitignore）
├── types.ts                  # TypeScript 型別定義
├── index.tsx                 # 應用程式進入點
└── vite.config.ts            # Vite 設定檔
```

## 🛠️ 技術棧

- **React 19** - UI 框架
- **TypeScript** - 型別安全
- **Vite** - 建置工具
- **Tailwind CSS** - 樣式框架

## 📦 可用指令

- `npm run dev` - 啟動開發伺服器
- `npm run build` - 建置生產版本
- `npm run preview` - 預覽建置結果

## 🔒 安全性說明

為了保護個人隱私，以下檔案已加入 `.gitignore`：

- `constants.ts` - 包含個人回憶資料
- `.env*` - 環境變數檔案
- 其他敏感資訊檔案

請確保在提交程式碼前，不要將包含個人資訊的檔案上傳到公開儲存庫。

## 📄 授權

此專案為個人專案，僅供參考使用。

## 🤝 貢獻

歡迎提出問題和建議！如果你想要貢獻程式碼，請先開啟 Issue 討論。

---

**享受記錄美好回憶的過程！** ✨
