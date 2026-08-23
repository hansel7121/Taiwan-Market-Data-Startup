/* ==========================================================================
   Withermount: copy dictionary
   One flat key per translatable string. The English value here must match the
   text written inline in the HTML, so the page is already correct before this
   script runs. Add a string in BOTH languages or the toggle will leave a gap.
   ========================================================================== */

window.WM_STRINGS = {
  en: {
    /* --- shared --- */
    "a11y.skip": "Skip to content",
    "nav.home": "Home",
    "nav.products": "Products",
    "nav.desc": "Descriptions",
    "nav.contact": "Contact",
    "foot.brand": "Withermount",
    "foot.tag": "Taiwan market data",
    "foot.contact": "Contact",
    "band.h2": "Our first product is in beta.",
    "band.p": "Access goes out in small batches while the pipeline is tuned. Leave your email for an invite with the next round.",
    "band.cta": "Join the beta",

    /* --- coverage table --- */
    "tbl.coverageLabel": "Coverage today",
    "tbl.code": "Code",
    "tbl.underlying": "Underlying",
    "tbl.option": "TAIFEX option",
    "tbl.size": "Contract size",
    "tbl.shares": "2,000 shares",
    "tbl.point": "NT$50 / point",
    "u.2330": "台積電 · TSMC",
    "u.2303": "聯電 · UMC",
    "u.2603": "長榮 · Evergreen",
    "u.2881": "富邦金 · Fubon Financial",
    "u.2882": "國泰金 · Cathay Financial",
    "u.txo": "加權指數 · TAIEX Index",
    "src.tz": "Asia/Taipei clock",

    /* --- home --- */
    "home.title": "Withermount",
    "home.eyebrow": "Taiwan market data",
    "home.h1a": "Cleaner, faster data",
    "home.h1b": "for the Taiwan market.",
    "home.lede": "Withermount builds market data products for the Taiwan exchanges. We clean the raw TWSE, TAIFEX and warrant feeds, compute what they leave out, and return data you can trade on rather than reconcile.",
    "home.ctaProducts": "See what we build",
    "home.ctaContact": "Talk to us",

    "home.missionLabel": "Our mission",
    "home.missionH": "Traders in Taiwan should not be the last people to get usable data.",
    "home.missionP1": "Taiwan market data is scattered. Quotes sit in one place, contract specifications in another, and the figures that actually drive a decision sit nowhere at all: implied volatility, greeks, real leverage. Institutions rebuild the same pipeline in private, and retail traders go without.",
    "home.missionP2": "We close that gap for both: the same cleaned, computed data, fast enough to act on, whether you run a book or trade your own account.",

    "home.principlesLabel": "How we work",
    "home.pr1t": "Cleaned, not just relayed",
    "home.pr1p": "We reconcile across sources and fall back when a primary feed is thin. You get a usable price, not whatever the exchange file held that day.",
    "home.pr2t": "Fast enough to act on",
    "home.pr2p": "Live through Taiwan market hours, computed on the Asia/Taipei clock. Nothing goes a day stale because of where a server sits.",
    "home.pr3t": "Open about method",
    "home.pr3p": "Every assumption behind a computed number is published rather than buried: model, rate, contract size. You can check our work.",

    "home.buildLabel": "What we build",
    "home.b1p": "Live warrant and TAIFEX option chains on one screen. Implied volatility, delta and real leverage on every contract.",
    "home.buildNote": "One product is live in beta, two more are in progress. Full detail on the products page.",
    "home.buildCta": "All products",

    "home.sourcesLabel": "Where the data comes from",

    /* --- products --- */
    "prod.title": "Products · Withermount",
    "prod.eyebrow": "One product, in beta",
    "prod.h1": "Products",
    "prod.lede": "Everything below runs on one pipeline: live quotes in, priced contracts out. Pricing is not published yet; access goes out through the beta list.",

    "prod.badgeBeta": "Beta",
    "prod.badgeSoon": "Planned",
    "prod.p1name": "Taiwan Warrant & Options Scanner",
    "prod.p1desc": "One screen for the Taiwan warrant and equity option market. It fetches the live chain, prices every contract, and cuts the list to the handful worth a look.",
    "prod.p1for": "Built for traders already doing this by hand across a broker screen, the TAIFEX site and a spreadsheet.",

    "prod.feat1t": "Warrant Scanner",
    "prod.feat1p": "Live warrant chain with IV, delta, real leverage, time value and time value %.",
    "prod.feat2t": "Options Scanner",
    "prod.feat2p": "TAIFEX equity option quotes priced the same way, with live-quote vs settlement flagged.",
    "prod.feat3t": "IV Surface",
    "prod.feat3p": "3D volatility surface across strike and days to expiry.",
    "prod.feat4t": "Filters",
    "prod.feat4p": "Cut by option type, days to expiry, minimum leverage, maximum time value % and minimum volume.",

    "prod.ctaBeta": "Join the beta",
    "prod.ctaDetail": "Read the full walkthrough",

    /* Monte Carlo footnote, set by products-hero.js (no data-i18n: the
       toggle would overwrite whatever the script wrote). */
    "prod.mcNote": "Monte Carlo simulation of TSMC's Brownian motion.",

    "prod.roadLabel": "On the roadmap",
    "prod.roadNote": "Not sold yet, and we are not promising dates. These show where the product is heading. If one of them is what you need, tell us on the contact page and it moves up.",
    "prod.r1t": "Wider coverage",
    "prod.r1p": "More Taiwan underlyings on the warrant side, and the rest of the TAIFEX equity option board.",
    "prod.r2t": "Historical data",
    "prod.r2p": "End-of-day snapshots of the priced chain, so a strategy can be tested on more than today.",
    "prod.r3t": "API access",
    "prod.r3p": "The same priced contracts over an API, for anyone who wants the numbers in their own model rather than on a screen.",

    /* --- descriptions --- */
    "doc.title": "Descriptions · Withermount",
    "doc.eyebrow": "How it works",
    "doc.h1": "What the scanner actually does",
    "doc.lede": "Each screen, the assumptions behind the numbers, and why we built it.",

    "doc.toc1": "Warrant Scanner",
    "doc.toc2": "Options Scanner",
    "doc.toc3": "IV Surface",
    "doc.toc4": "Filters",
    "doc.toc5": "Method notes",
    "doc.toc6": "About",

    "doc.s1h": "Warrant Scanner",
    "doc.s1p1": "Pick an underlying and the scanner fetches its full live warrant chain. Every warrant is priced on the spot: implied volatility, delta, real leverage, time value, and time value as a percentage of the underlying.",
    "doc.s1p2": "Implied volatility is solved from the ask, not the last trade. A warrant that last printed an hour ago says nothing about what you can buy it for now. The ask is what you would actually pay, so the model is fitted to it.",
    "doc.s1cap": "Warrant Scanner: live chain with IV, delta, leverage and time value per row.",
    "doc.s1p3": "Pin any warrant off the chain and its order book opens beside the others: five levels of bid and ask with the size resting at each. A row that looks cheap on the top of book often has nothing behind it, and the depth is what tells you whether the quote is real.",
    "doc.s1cap2": "Order books: five levels of bid and ask on each warrant you pin, side by side.",

    "doc.s2h": "Options Scanner",
    "doc.s2p1": "The same treatment for TAIFEX equity options. Quotes come from the last-best-price columns of the exchange's own file. Every contract gets the same implied volatility, delta and leverage as the warrants, so both sit on one scale.",
    "doc.s2p2": "Each row is flagged with its price source: a live bid and ask, or a settlement-price fallback when the contract has not traded. A settlement price is not one you can hit, and the flag stops you treating it as if it were.",
    "doc.s2cap": "Options Scanner: TAIFEX equity option board, priced the same way as the warrants.",

    "doc.s3h": "IV Surface",
    "doc.s3p1": "The IV Surface plots every warrant on the underlying by implied volatility against strike and days to expiry, drawn as a 3D surface you can rotate.",
    "doc.s3p2": "One warrant quoted in isolation tells you little. The same warrant sitting well above or below the surface its neighbours form is priced rich or cheap against the rest of the issuer's book. The surface shows that in a second, where a table of numbers hides it.",
    "doc.s3cap": "IV Surface: implied volatility across strike and days to expiry.",

    "doc.s4h": "Filters",
    "doc.s4p1": "A single underlying can carry hundreds of live warrants. The filters cut that to the few worth a second look, applied directly to the scanner results.",
    "doc.f1k": "Option type",
    "doc.f1v": "Calls only, puts only, or both.",
    "doc.f2k": "Days to expiry",
    "doc.f2v": "Drop contracts expiring sooner or later than you want to hold.",
    "doc.f3k": "Minimum leverage",
    "doc.f3v": "Hide anything that will not move enough to be worth the spread.",
    "doc.f4k": "Maximum time value %",
    "doc.f4v": "Cap how much extrinsic value you are willing to pay for, as a share of the underlying.",
    "doc.f5k": "Minimum volume",
    "doc.f5v": "Drop contracts too thin to get out of.",

    "doc.s5h": "Method notes",
    "doc.s5p1": "The assumptions behind every number on the screen, listed rather than buried. A leverage figure is only useful if you know what went into it.",
    "doc.n1k": "Implied volatility",
    "doc.n1v": "Black-Scholes IV solved by Brent's method on the executable ask, over the range 1e-6 to 5.0.",
    "doc.n2k": "Risk-free rate",
    "doc.n2v": "1.875% continuous, the Taiwan central bank benchmark.",
    "doc.n3k": "Real leverage",
    "doc.n3v": "Underlying price × delta ÷ warrant ask: the move you actually get, not the nominal gearing.",
    "doc.n4k": "Contract size",
    "doc.n4v": "Taiwan equity options are 2,000 shares per contract; TXO index options are NT$50 per point.",
    "doc.n5k": "Clock",
    "doc.n5v": "Every days-to-expiry figure is computed on the Asia/Taipei date, wherever you are reading from.",
    "doc.n6k": "Sources",
    "doc.n6v": "Warrant chain from CMoney, options from the TAIFEX daily file, spot from TWSE MIS with a Yahoo Finance fallback.",

    "doc.s6h": "About",
    "doc.s6p1": "The scanner started as our own tooling. Taiwan warrant prices, TAIFEX option prices and the underlying spot live in different places, none of them show implied volatility, and comparing them meant a broker screen, the exchange website and a spreadsheet open at once.",
    "doc.s6p2": "So we built the screen we wanted: one page where every contract on an underlying is already priced, with the filters doing the narrowing. It has run against live data through several expiries.",
    "doc.s6p3": "That is the pattern for everything we build: clean the feed, compute what is missing, and give retail and institutional traders in Taiwan the same quality of data. The scanner is first. Next is more of the TAIFEX board, history to test against, and the same numbers over an API. If you want one sooner than the others, tell us.",

    /* --- contact --- */
    "contact.title": "Contact · Withermount",
    "contact.eyebrow": "Beta access",
    "contact.h1": "Get in touch",
    "contact.lede": "Our first product is in beta and access goes out in batches. Fill in the form for an invite, or email us with a question.",
    "contact.formH": "Beta signup",
    "contact.missing1": "The signup form is not connected yet.",
    "contact.missing2": "Paste your Google Form embed URL into GOOGLE_FORM_URL at the top of contact.html.",
    "contact.openForm": "Open the form in a new tab",

    "contact.a1h": "What happens next",
    "contact.a1p": "We email an invite when the next batch opens. No newsletter, and we do not pass your address to anyone.",
    "contact.a2h": "Email",
    "contact.a2p": "For questions on coverage, method, or getting the data into your own model, email is usually faster.",
    "contact.a3h": "Status",
    "contact.a3p": "Beta. The pipeline runs against live sources during Taiwan market hours. Treat the output as research, not advice.",
    "contact.shot": "Screenshot"
  },

  zh: {
    /* --- shared --- */
    "a11y.skip": "跳至主要內容",
    "nav.home": "首頁",
    "nav.products": "產品",
    "nav.desc": "產品說明",
    "nav.contact": "聯絡",
    "foot.brand": "Withermount",
    "foot.tag": "台灣市場數據",
    "foot.contact": "聯絡",
    "band.h2": "我們的第一項產品目前處於 Beta 階段。",
    "band.p": "資料流程仍在調校，名額分批釋出。請留下 Email，下一批開放時寄送邀請。",
    "band.cta": "加入 Beta",

    /* --- coverage table --- */
    "tbl.coverageLabel": "目前涵蓋範圍",
    "tbl.code": "代號",
    "tbl.underlying": "標的",
    "tbl.option": "期交所選擇權",
    "tbl.size": "契約規模",
    "tbl.shares": "2,000 股",
    "tbl.point": "每點 NT$50",
    "u.2330": "台積電",
    "u.2303": "聯電",
    "u.2603": "長榮",
    "u.2881": "富邦金",
    "u.2882": "國泰金",
    "u.txo": "加權股價指數",
    "src.tz": "台北時間 Asia/Taipei",

    /* --- home --- */
    "home.title": "Withermount",
    "home.eyebrow": "台灣市場數據",
    "home.h1a": "更乾淨、更快的",
    "home.h1b": "台灣市場數據。",
    "home.lede": "Withermount 為台灣各交易所提供市場數據產品。我們清理證交所、期交所與權證市場的原始資料，補齊缺漏的計算數值，交付可直接用於交易判斷的數據，而非仍須自行核對的原始檔案。",
    "home.ctaProducts": "了解我們的產品",
    "home.ctaContact": "與我們聯絡",

    "home.missionLabel": "我們的使命",
    "home.missionH": "台灣的交易者，不應是最後才取得堪用資料的一方。",
    "home.missionP1": "台灣的市場資料相當分散。報價與契約規格分屬不同來源，真正影響決策的衍生數值則多半無處可得：隱含波動率、希臘字母、實質槓桿。法人各自重建相同的資料流程，一般投資人則難以取得。",
    "home.missionP2": "我們為兩者補上這個缺口：同一份經過整理與計算的資料，以足以據以行動的速度交付，無論您管理的是機構部位或自己的帳戶。",

    "home.principlesLabel": "我們的作法",
    "home.pr1t": "經過整理，而非僅是轉發",
    "home.pr1p": "我們跨來源交叉核對，主要來源不足時自動切換備援。您取得的是可用的價格，而非交易所檔案當日的原始內容。",
    "home.pr2t": "足以據以行動的速度",
    "home.pr2p": "台股交易時段全程即時更新，一律以台北時間計算，不因主機所在地而產生一日落差。",
    "home.pr3t": "計算方法公開",
    "home.pr3p": "每項計算數值背後的假設皆完整揭露，未予隱匿：模型、利率、契約規模。您可自行驗算。",

    "home.buildLabel": "我們的產品",
    "home.b1p": "權證與期交所選擇權即時清單整合於同一畫面，每檔契約均附隱含波動率、Delta 與實質槓桿。",
    "home.buildNote": "一項產品已進入 Beta，另有兩項開發中。完整內容請見產品頁。",
    "home.buildCta": "全部產品",

    "home.sourcesLabel": "資料來源",

    /* --- products --- */
    "prod.title": "產品 · Withermount",
    "prod.eyebrow": "一項產品，Beta 階段",
    "prod.h1": "產品",
    "prod.lede": "以下產品均建立在同一條資料流程上：即時報價輸入，完成定價的契約輸出。價格尚未公布，名額透過 Beta 名單釋出。",

    "prod.badgeBeta": "Beta",
    "prod.badgeSoon": "規劃中",
    "prod.p1name": "台灣權證與選擇權掃描器",
    "prod.p1desc": "將台灣權證與個股選擇權市場整合於同一畫面。擷取即時清單、為每檔契約定價，並將清單縮減至值得檢視的少數標的。",
    "prod.p1for": "專為原先須在券商看盤軟體、期交所網站與試算表之間反覆切換的交易者而開發。",

    "prod.feat1t": "權證掃描器",
    "prod.feat1p": "即時權證清單，附隱含波動率、Delta、實質槓桿、時間價值與時間價值百分比。",
    "prod.feat2t": "選擇權掃描器",
    "prod.feat2p": "台灣期交所個股選擇權以相同方式定價，並標示為即時報價或結算價替代。",
    "prod.feat3t": "波動率曲面",
    "prod.feat3p": "以履約價與距到期天數為軸的 3D 波動率曲面。",
    "prod.feat4t": "篩選條件",
    "prod.feat4p": "可依買賣權別、距到期天數、最低槓桿、最高時間價值百分比與最低成交量進行篩選。",

    "prod.ctaBeta": "加入 Beta",
    "prod.ctaDetail": "閱讀完整說明",
    "prod.mcNote": "台積電布朗運動之蒙地卡羅模擬。",

    "prod.roadLabel": "開發藍圖",
    "prod.roadNote": "以下項目尚未販售，亦不承諾時程，僅供了解發展方向。若其中某項正是您所需要的，歡迎於聯絡頁告知，我們將優先安排。",
    "prod.r1t": "更廣的涵蓋範圍",
    "prod.r1p": "權證端納入更多台股標的，選擇權端補齊期交所其餘個股契約。",
    "prod.r2t": "歷史資料",
    "prod.r2p": "已定價清單的每日收盤快照，供策略回測使用，而不僅限於當日資料。",
    "prod.r3t": "API 存取",
    "prod.r3p": "以 API 提供同一批完成定價的契約，供須將數值接入自有模型的使用者運用。",

    /* --- descriptions --- */
    "doc.title": "產品說明 · Withermount",
    "doc.eyebrow": "運作方式",
    "doc.h1": "掃描器的實際運作方式",
    "doc.lede": "逐一說明各項功能、數值背後的假設，以及我們開發此產品的原因。",

    "doc.toc1": "權證掃描器",
    "doc.toc2": "選擇權掃描器",
    "doc.toc3": "波動率曲面",
    "doc.toc4": "篩選條件",
    "doc.toc5": "計算方法",
    "doc.toc6": "關於",

    "doc.s1h": "權證掃描器",
    "doc.s1p1": "選定標的後，掃描器將擷取該標的完整的即時權證清單，並即時為每一檔定價：隱含波動率、Delta、實質槓桿、時間價值，以及時間價值占標的價格的百分比。",
    "doc.s1p2": "隱含波動率以委賣價回推，而非最後成交價。一小時前才成交過一次的權證，無法反映當下的可成交價格。委賣價才是您實際須支付的價格，模型即以此配適。",
    "doc.s1cap": "權證掃描器：即時清單，每列附隱含波動率、Delta、槓桿與時間價值。",
    "doc.s1p3": "自清單中釘選任一檔權證，其五檔委買委賣報價與各檔掛單量即並列展開。僅看第一檔報價便宜的權證，其後方往往並無掛單，須由委託深度判斷該報價是否真實可成交。",
    "doc.s1cap2": "五檔報價：釘選的每一檔權證並列顯示委買委賣五檔。",

    "doc.s2h": "選擇權掃描器",
    "doc.s2p1": "台灣期交所個股選擇權採相同處理方式。報價取自交易所檔案中的最後最佳買賣價欄位，每檔契約均計算與權證相同的隱含波動率、Delta 與槓桿，使兩者得以在同一基準上比較。",
    "doc.s2p2": "每一列均標示價格來源：即時買賣價，或該契約當日未成交時採用的結算價。結算價並非可成交價格，此項標示可避免將其誤作可成交價使用。",
    "doc.s2cap": "選擇權掃描器：台灣期交所個股選擇權盤面，採與權證相同的定價方式。",

    "doc.s3h": "波動率曲面",
    "doc.s3p1": "波動率曲面將該標的所有權證的隱含波動率，呈現於履約價與距到期天數兩軸之上，繪製為可旋轉的 3D 曲面。",
    "doc.s3p2": "單獨檢視一檔權證的報價，資訊有限。若某檔權證明顯高於或低於鄰近權證構成的曲面，即代表相對於發行商整體部位偏貴或偏便宜。此一情形於曲面上一眼可辨，於數值表格中則不易察覺。",
    "doc.s3cap": "波動率曲面：隱含波動率於履約價與距到期天數上的分布。",

    "doc.s4h": "篩選條件",
    "doc.s4p1": "單一標的可能同時掛牌數百檔權證。篩選條件將範圍縮減至值得進一步檢視的少數標的，並直接作用於掃描結果。",
    "doc.f1k": "買賣權別",
    "doc.f1v": "僅檢視認購、僅檢視認售，或兩者併陳。",
    "doc.f2k": "距到期天數",
    "doc.f2v": "排除到期時間短於或長於您預期持有期間的契約。",
    "doc.f3k": "最低槓桿",
    "doc.f3v": "排除價格變動幅度不足以涵蓋買賣價差的契約。",
    "doc.f4k": "最高時間價值百分比",
    "doc.f4v": "限制您願意支付的時間價值比例（以標的價格為分母）。",
    "doc.f5k": "最低成交量",
    "doc.f5v": "排除流動性不足、不易平倉的契約。",

    "doc.s5h": "計算方法",
    "doc.s5p1": "以下為畫面上每項數值背後的假設，完整列出而非省略。槓桿數值唯有在您了解其計算依據時才具參考價值。",
    "doc.n1k": "隱含波動率",
    "doc.n1v": "以 Brent 法於可成交委賣價上求解 Black-Scholes 隱含波動率，求解區間為 1e-6 至 5.0。",
    "doc.n2k": "無風險利率",
    "doc.n2v": "1.875% 連續複利，採用台灣央行基準利率。",
    "doc.n3k": "實質槓桿",
    "doc.n3v": "標的價格 × Delta ÷ 權證委賣價，即實際可跟到的漲跌幅度，而非名目槓桿。",
    "doc.n4k": "契約規模",
    "doc.n4v": "台灣個股選擇權每口 2,000 股；台指選擇權 TXO 每點 NT$50。",
    "doc.n5k": "時區",
    "doc.n5v": "所有距到期天數一律以台北時間 Asia/Taipei 的日期計算，不受您所在時區影響。",
    "doc.n6k": "資料來源",
    "doc.n6v": "權證清單取自 CMoney，選擇權取自期交所每日檔案，現貨價取自證交所 MIS，並以 Yahoo Finance 作為備援。",

    "doc.s6h": "關於",
    "doc.s6p1": "本掃描器最初是我們自用的工具。台灣權證報價、期交所選擇權報價與標的現貨價分散於不同來源，且均未提供隱含波動率。若要並列比較，須同時開啟看盤軟體、交易所網站與試算表。",
    "doc.s6p2": "因此我們建置了所需的畫面：於單一頁面內完成該標的每檔契約的定價，並由篩選條件負責縮減範圍。此系統已接續即時資料運行多個到期循環。",
    "doc.s6p3": "我們所有產品均循相同模式：整理原始資料、補齊缺漏的計算數值，讓台灣的一般投資人與法人取得同等品質的資料。掃描器為第一項產品，後續將補齊期交所盤面、提供可供回測的歷史資料，並以 API 提供相同數值。若您希望某一項優先推出，歡迎告知。",

    /* --- contact --- */
    "contact.title": "聯絡 · Withermount",
    "contact.eyebrow": "Beta 名額",
    "contact.h1": "聯絡我們",
    "contact.lede": "我們的第一項產品目前為 Beta 版，名額分批釋出。請填寫表單以取得邀請，或直接來信詢問。",
    "contact.formH": "Beta 報名",
    "contact.missing1": "報名表單尚未連結。",
    "contact.missing2": "請將 Google 表單的嵌入網址填入 contact.html 最上方的 GOOGLE_FORM_URL。",
    "contact.openForm": "於新分頁開啟表單",

    "contact.a1h": "後續流程",
    "contact.a1p": "下一批開放時，我們將寄送邀請至您的信箱。不發送電子報，亦不會將您的聯絡資料提供予第三方。",
    "contact.a2h": "Email",
    "contact.a2p": "關於涵蓋範圍、計算方法，或將資料接入自有模型等問題，來信通常更快獲得回覆。",
    "contact.a3h": "狀態",
    "contact.a3p": "Beta 階段。資料流程於台股交易時段接續即時來源運作。相關輸出僅供研究參考，不構成投資建議。",
    "contact.shot": "畫面截圖"
  }
};
