// Category-level copy. Titles target the main keyword cluster found for each category.
export const categoryCopy: Record<string, { h1: string; title: string; intro: string; faqs: { q: string; a: string }[] }> = {
  iphone: {
    h1: 'iPhone 回收價格表',
    title: 'iPhone 回收價 {year}｜iPhone 17／16／15／14／13／12 二手收機價格表',
    intro: '全系列 iPhone 二手回收價，由最新 iPhone 17 Pro Max 到 iPhone 6、SE 都有。價格按容量列出，按型號可看詳細價錢、升跌及估價。',
    faqs: [
      { q: '哪款 iPhone 回收價最高？', a: '同一代 iPhone 中，Pro Max 的回收價最高，Pro 次之。以本站 {{date}} 參考價計，iPhone 17 Pro Max 256GB 約 {{price:iphone/iphone-17-pro-max/256GB}}，iPhone 17 Pro 256GB 約 {{price:iphone/iphone-17-pro/256GB}}，iPhone 17 256GB 約 {{price:iphone/iphone-17/256GB}}。' },
      { q: '新 iPhone 發佈後舊機會跌價嗎？', a: '會。Apple 一般在每年 9 月發佈新 iPhone，之後上一代及更舊型號的回收價通常會下調，幅度視乎型號及市場供求。想賣舊機，可考慮在發佈會前出手。' },
      { q: 'iPhone 電池健康度低會扣幾多？', a: '電池健康度 90% 以上可取最高價；85% 至 89% 一般扣約 5%；低於 80% 或顯示「維修」訊息，扣價會較多，視乎型號而定。' },
    ],
  },
  samsung: {
    h1: 'Samsung 三星回收價格表',
    title: '三星回收價格表 {year}｜Samsung Galaxy S26／S25／Z Fold8／Z Flip8 回收價',
    intro: 'Samsung Galaxy 全系列回收價，包括最新 S26 Ultra、S25、S24 及 Z Fold8、Z Flip8 摺疊機。價格按儲存容量列出，香港行貨及功能正常為準。',
    faqs: [
      { q: 'Samsung trade in 定賣回收店好？', a: 'Samsung 香港官方 Trade-in 要配合購買新的 Samsung 裝置，舊機經檢查後，回收金額會以銀行轉帳或轉數快存入你的香港銀行戶口。回收店則不用綁定購買新機，可即場收取現金或轉數快。兩者價錢會隨型號及推廣而變，建議先比較本站參考價及官方估價。' },
      { q: '三星回收價與 iPhone 相比如何？', a: '整體而言，同級 Samsung 旗艦的回收價一般略低於 iPhone。以本站 {{date}} 參考價計，Galaxy S26 Ultra 256GB 約 {{price:samsung/galaxy-s26-ultra/256GB}}，iPhone 17 Pro Max 256GB 約 {{price:iphone/iphone-17-pro-max/256GB}}。同一代中，S Ultra 及 Z Fold 的回收價最高，S 系列標準版較低。' },
      { q: 'Z Fold／Z Flip 摺疊機回收要注意甚麼？', a: '驗機會特別檢查內屏有否壓點或保護貼起泡、鉸鏈開合是否順暢，以及外屏顯示是否正常。中間輕微摺痕屬正常，一般不會因此扣價。' },
    ],
  },
  'galaxy-tab': {
    h1: 'Samsung Galaxy Tab 平板回收價格表',
    title: 'Samsung 平板回收價 {year}｜Galaxy Tab S11／S10／S9／S8 二手回收價格表',
    intro: 'Samsung Galaxy Tab 平板回收價，包括 Tab S11 Ultra、Tab S10、Tab S9、FE 系列及 Tab A9。價格按容量及 Wi-Fi／5G 版本列出，以香港行貨及功能正常為準。',
    faqs: [
      { q: 'Galaxy Tab 5G 版與 Wi-Fi 版回收價差幾多？', a: '同型號同容量下，5G（或 LTE）版回收價一般較 Wi-Fi 版高約 $200 至 $300。以本站 {{date}} 參考價計，Galaxy Tab S11 Ultra 512GB Wi-Fi 版約 {{price:galaxy-tab/galaxy-tab-s11-ultra/512GB Wi-Fi}}，5G 版約 {{price:galaxy-tab/galaxy-tab-s11-ultra/512GB 5G}}。' },
      { q: 'S Pen 要一併回收嗎？', a: 'Galaxy Tab S 系列（包括 FE）一般原裝附送 S Pen，回收時請一併交回，缺少 S Pen 可能會扣價。原裝鍵盤保護套可另行議價。' },
      { q: 'Galaxy Tab 回收前要做甚麼？', a: '備份資料後，到「設定」登出 Samsung 帳戶及 Google 帳戶，再到「一般管理」>「重設」>「原廠資料重設」。未登出 Google 帳戶的平板會被原廠重設保護（FRP）鎖定，無法回收。' },
    ],
  },
  ipad: {
    h1: 'iPad 回收價格表',
    title: 'iPad 回收價 {year}｜iPad Pro／Air／mini 二手回收價格表',
    intro: 'iPad Pro、iPad Air、iPad mini 及標準版 iPad 回收報價。Wi-Fi + Cellular 版本一般較 Wi-Fi 版本高；連 Apple Pencil 或鍵盤一併回收可另議價。',
    faqs: [
      { q: 'iPad 回收價是怎樣計算的？', a: '主要看晶片世代（M4 > M3 > M2 > M1）、儲存容量、外觀成色、是否 Cellular 版本，以及有否原裝配件。' },
      { q: 'iPad 回收前要做甚麼？', a: '備份後到「設定」登出 Apple 帳户（前稱 Apple ID），登出時會一併關閉「尋找」，再到「一般」>「轉移或重設 iPad」>「清除所有內容和設定」。' },
    ],
  },
  macbook: {
    h1: 'MacBook 回收價格表',
    title: 'MacBook 回收價 {year}｜MacBook Pro／Air 二手回收價格表',
    intro: 'MacBook Pro 及 MacBook Air 回收報價，涵蓋 M5、M4、M3、M2、M1 晶片及 Intel 舊款。價格按晶片、記憶體及儲存配置列出。',
    faqs: [
      { q: 'MacBook 回收價受甚麼影響？', a: '晶片世代（M3 > M2 > M1 > Intel）、記憶體（16GB 高於 8GB）、儲存容量、電池循環次數及外觀。附原裝火牛可取較高價。' },
      { q: 'MacBook 回收前要做甚麼？', a: '用 Time Machine 備份，登出 Apple 帳户（會一併關閉「尋找」），然後在「系統設定」>「一般」>「轉移或重設」>「清除所有內容和設定」。' },
    ],
  },
  android: {
    h1: 'Android 手機回收價格表',
    title: 'Android 手機回收價 {year}｜華為／小米／Sony／榮耀 Honor 二手回收價',
    intro: '華為 Huawei、Sony Xperia、小米 Xiaomi、黑鯊 Black Shark 及榮耀 Honor 手機回收價。價格按型號及容量列出，以香港行貨及功能正常為準；未列出的 Android 型號歡迎查詢。',
    faqs: [
      { q: '哪款 Android 手機回收價最高？', a: '摺疊機及最新旗艦的回收價最高。以本站 {{date}} 參考價計，Honor Magic V6 512GB 約 {{price:android/honor-magic-v6/512GB}}，Xiaomi MIX Fold 4 12GB+512GB 約 {{price:android/xiaomi-mix-fold-4/12GB+512GB}}，Sony Xperia 1 V 512GB 約 {{price:android/sony-xperia-1-v/512GB}}。' },
      { q: '華為手機回收要注意甚麼？', a: '回收前要登出華為帳號（HUAWEI ID），否則手機會被「查找手機」鎖定，無法重設使用。沒有 Google 服務的華為型號同樣可以回收。' },
      { q: 'Android 手機回收前要做甚麼？', a: '備份資料，然後登出 Google 帳戶及品牌帳戶（例如華為帳號、小米帳號、榮耀帳號），取出 SIM 卡及記憶卡，再執行原廠資料重設。未登出帳戶的手機會被鎖定，無法回收。' },
    ],
  },
};
