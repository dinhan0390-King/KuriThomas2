(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

  const IS_MOBILE_GPU = /iPad|iPhone|Android/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && screen.width < 1400);
  const OFFLINE_CACHE_NAME = 'kuri-thomas-2-v22';
  const LAB = window.KURI_LAB || {};
  const WEATHER_ORDER = LAB.WEATHER_ORDER || ['sunny', 'sunset', 'night', 'snow'];
  const WEATHERS = LAB.WEATHERS || { sunny:{ id:'sunny', icon:'☀️', vi:'NẮNG ĐẸP', en:'SUNNY', sky:0x7bc8ed, fog:null, fogDensity:0, hemiSky:0xdff6ff, hemiGround:0x35542b, hemiInt:1.4, sunCol:0xfff4d7, sunInt:2.15, headlight:0, exposure:1.08 } };
  const DECOR_SHOP = LAB.DECOR_SHOP || { smoke:[], hat:[], cargo:[] };
  const QUIZ_MODE_ORDER = ['both', 'math', 'vietnamese'];

  const I18N = {
    vi: {
      bootStart: 'CHÀO KURI! BẤM ĐỂ CHƠI',
      homeEyebrow: 'CHÀO KURI! SẴN SÀNG ĐUA NÀO!',
      homeTitle: 'CHỌN CHẾ ĐỘ ĐUA',
      cogs: 'BÁNH RĂNG', trophies: 'CÚP', races: 'TRẬN', trains: 'TÀU',
      homeGarage: '🔧 XƯỞNG NÂNG CẤP',
      offlineBtn: '📥 OFFLINE', offlineReadyBtn: '✅ OFFLINE 100%',
      onePlayer: '1 NGƯỜI CHƠI', twoPlayers: '2 NGƯỜI CHƠI', freePlayer: '🎄 LÁI TỰ DO GIÁNG SINH',
      freeModeTitle: 'LÁI TỰ DO NGẮM CẢNH ❄️', freeModeSub: 'Chạy chậm chill, tuyết rơi, nhặt quà Giáng Sinh & chọn ngã rẽ 9 đường!',
      freeGo: 'CHẠY CHILL!', freeLapMsg: (n, name, buddy) => `🎄 ${name} (${n}/9) • ĐI CÙNG ${buddy}!`,
      giftMsg: '🎄 CHÚC MỪNG GIÁNG SINH KURI! 🎁✨',
      junctionEyebrow: (n, t) => `🎄 NGÃ RẼ GIÁNG SINH SODOR • ${n} / ${t} ĐƯỜNG`,
      junctionTitle: 'CHỌN NGÃ RẼ TIẾP THEO!',
      junctionSub: 'Hết đường rồi! Kuri muốn rẽ Trái hay rẽ Phải đi tiếp nào?',
      junctionDoneTitle: '🏆 HOÀN THÀNH CẢ 9 ĐƯỜNG SODOR!',
      junctionDoneSub: 'Giỏi quá Kuri ơi (+10 ⚙ thưởng Giáng Sinh)! Chọn ngã rẽ đi chơi tiếp nhé!',
      forkLeft: '⬅️ RẼ TRÁI', forkRight: '➡️ RẼ PHẢI', forkNew: '★ CHƯA ĐI',
      junctionStop: n => `🏁 DỪNG NGHỈ & NHẬN +${n} ⚙ BÁNH RĂNG`,
      finishFreeBtn: '🏁 DỪNG & NHẬN BÁNH RĂNG',
      freeSavedToast: n => n > 0 ? `🎄 Tuyệt vời! Đã lưu +${n} ⚙ bánh răng vào Xưởng tàu!` : '🎄 Chuyến đi ngắm cảnh thật chill!',
      weatherMsg: (ico, name) => `${ico} THỜI TIẾT: ${name}`,
      tabUpgrades: '⚡ NÂNG CẤP', tabDecor: '🎨 TRANG TRÍ & TOA',
      secSmoke: '💨 MÀU KHÓI ỐNG KHÓI', secHat: '👑 PHỤ KIỆN & SƠN ĐẦU TÀU', secCargo: '🎁 KÉO TOA HÀNG PHÍA SAU',
      decorEquipped: '✓ ĐANG DÙNG', decorEquip: 'CHỌN DÙNG',
      cargoBonusTag: b => ` (+${b} ⚙ toa hàng)`,
      lblQuizToggle: '🎓 BẮT BUỘC 1 TOÁN + 1 TV',
      quizTitle: 'TRẢ LỜI ĐÚNG 2 CÂU ĐỂ ĐUA!', quizSub: 'Đúng 1 Toán + 1 Tiếng Việt để xuất phát (+2 ⚙ & 🚀 Siêu Boost)!',
      quizBack: '← Quay lại',
      qStepMath: '1. 🔢 Toán', qStepMathDone: '✅ 1. Toán',
      qStepVi: '2. 🇻🇳 Tiếng Việt', qStepViDone: '✅ 2. Tiếng Việt',
      quizMathBadge: (a, b, t) => `🔢 BƯỚC 1/2 • TOÁN${t === 3 ? ' 3 SỐ' : ''} (${a} – ${b})`, quizViBadge: t => `🇻🇳 BƯỚC 2/2 • ${t}`,
      lblMathRange: '🔢 PHẠM VI TOÁN (A – B)', saveMathRangeBtn: '💾 LƯU',
      lblMathTerms: '🧮 KIỂU PHÉP TÍNH', mathTerms2: '2 SỐ', mathTerms3: '3 SỐ', mathTermsMix: '2 & 3 SỐ',
      mathRangeSavedOk: (a, b) => `✅ Đã đặt phạm vi Toán từ ${a} đến ${b}!`,
      mathTermsSavedOk: t => `✅ Đã chuyển sang phép tính ${t === '3' ? '3 số' : (t === 'mix' ? 'trộn 2 & 3 số' : '2 số')}!`,
      mathRangeErr: 'Nhập 2 số hợp lệ từ 0 đến 999 nhé.',
      quizMathRight: '🎉 Đúng rồi! +1 ⚙ — Tiếp câu Tiếng Việt nào!',
      quizMathWrong: (expr, ans) => `Chưa đúng rồi! ${expr} = ${ans} — Làm câu tính khác nhé!`,
      quizViRight: '🎉 Giỏi quá Kuri ơi! Đủ 2/2 câu (+2 ⚙ & 🚀 SIÊU BOOST)!',
      quizViWrong: ans => `Chưa đúng rồi! Đây là "${ans}" — Thử hình khác nhé!`,
      quizBoostMsg: v => `🎓🚀 SIÊU BOOST CÂU ĐỐ! (+${v})`,
      selectTitle: 'CHỌN ĐẦU TÀU', bestTrophies: 'CÚP TỐT NHẤT', go: 'ĐUA!',
      p1Ribbon: 'NGƯỜI 1', p2Ribbon: 'NGƯỜI 2',
      p1Hint: 'SPACE / A TĂNG TỐC', p2Hint: 'ENTER / L TĂNG TỐC',
      loading: 'ĐANG TẢI…', tap: 'CHẠY!', steam: 'GIỮ / BẤM',
      camChase: '🎥 CAMERA: BÁM ĐUÔI', camWide: '🎥 CAMERA: GÓC RỘNG',
      lapWord: 'VÒNG', lapsWord: 'VÒNG', lapHud: 'VÒNG',
      diff_easy: '😊 DỄ', diff_normal: '⚡ VỪA', diff_pro: '🔥 KHÓ',
      track_rainbowroad: '🌈 Đường Cầu Vồng Vũ Trụ',
      track_funneltunnel: '★ Đường hầm Ống khói', track_roaringfalls: '★ Thác nước Gầm rú', track_chillycastle: '★ Lâu đài Băng giá', track_daringdocks: '★ Bến cảng Mạo hiểm',
      track_thomas: '🌻 Đồng quê Sodor HD', track_percy: '🌉 Cầu Lớn HD', track_james: '⚓ Bến cảng Brendam HD', track_emily: '🏜️ Hẻm núi Hoàng hôn HD', track_toby: '🏰 Lâu đài Cổ tích HD',
      tip_fire: '+22% Lực đẩy', tip_thunder: 'Hồi nhanh', tip_water: 'Bốc đầu phá cản', tip_wind: 'Hút bánh răng', tip_star: 'Tặng bánh răng',
      up_start_t: '🚀 XUẤT PHÁT', up_start_d: 'Tự phóng vọt khi hô ĐUA!',
      up_steam_t: '💨 SỨC MẠNH HƠI', up_steam_d: 'Mỗi cú bấm chạy nhanh hơn',
      up_boost_t: '⚡ SIÊU TĂNG TỐC', up_boost_d: 'Boost mạnh & hồi nhanh hơn',
      std: 'Cơ bản', launch: 'Phóng', power: 'Lực', maxed: 'TỐI ĐA!', maxBtn: '★ TỐI ĐA',
      startBoostMsg: v => `🚀 XUẤT PHÁT NHANH! (+${v})`,
      goHint1P: 'GIỮ HOẶC BẤM NÚT ĐỂ CHẠY & PHÁ VẬT CẢN!', goHint2P: 'P1: SPACE / P2: ENTER',
      finalLap: '🔥 VÒNG CUỐI CÙNG!', lapBanner: (c, t) => `🏁 VÒNG ${c} / ${t}!`,
      cogMsg: '⚙ BÁNH RĂNG VÀNG! +1', smashMsg: '💥 PHÁ VẬT CẢN! +1 ⚙',
      gustTag: ' • GIÓ XOÁY!', starTag: ' • +1 ⚙!', hornMsg: n => `📣 ${n}: TU TUUU!!`,
      resTime: 'THỜI GIAN', resCogs: 'BÁNH RĂNG', raceAgain: '↻ ĐUA LẠI', resGarage: '🔧 XƯỞNG TÀU', resHome: '⌂ TRANG CHỦ',
      kickerWin: 'VỀ ĐÍCH XUẤT SẮC!', kickerLose: 'SÁT NÚT RỒI!',
      titleWin: 'KURI THẮNG RỒI!', titleLose: 'CỐ LÊN KURI NHÉ!',
      p1Wins: 'NGƯỜI 1 THẮNG!', p2Wins: 'NGƯỜI 2 THẮNG!',
      sumWin: (n, b) => `${n} giành thêm cúp vàng (+${b} bánh răng thưởng)!`,
      sumLose: (n, b) => `${n} về trước lần này (+${b} bánh răng cố gắng).`,
      sum2P: n => `${n} cán đích đầu tiên!`,
      upHint: ' 🔧 Đủ bánh răng nâng cấp ở Xưởng tàu!',
      settingsEyebrow: 'PHÒNG ĐIỀU KHIỂN', settingsTitle: 'CÀI ĐẶT',
      lblMusic: '♫ NHẠC NỀN', lblSound: '🔊 ÂM THANH', lblMotion: '✨ HIỆU ỨNG & RUNG',
      lblFastStart: '⚡ VÀO THẲNG MENU', lblLang: '🌐 NGÔN NGỮ', langBtn: '🇻🇳 Tiếng Việt',
      lblRaceSpeedLocked: '🔒 🚂 TỐC ĐỘ ĐUA',
      lblRaceSpeed: '🚂 TỐC ĐỘ ĐUA (0.25 – 1.20)',
      speedInputPh: 'VD: 0.44, 0.68',
      saveRaceSpeedBtn: '💾 LƯU',
      speedPinReq: '🔒 Nhập mã PIN phụ huynh (4 số) bên dưới để chỉnh tốc độ đua nhé!',
      speedRangeErr: 'Nhập hệ số tốc độ hợp lệ (ví dụ: 0.44, 0.68 hoặc 68%) nhé!',
      speedSavedOk: lbl => `✅ Đã đặt tốc độ đua: ${lbl}!`,
      stuntBtn: 'XOAY!', stuntJumpBadge: '🚀 BAY CAO! • BẤM 🔄 NHÀO LỘN!', stuntDoingBadge: '✨ 🌀 NHÀO LỘN 360°!', stuntLoopBadge: '🌀 VÒNG XOAY 360°!',
      stuntRollLand: '🌀 XOAY TRÒN 360°! +1 ⚙ & 🚀 BOOST!', stuntFlipLand: '🤸 LỘN NGƯỢC 360°! +1 ⚙ & 🚀 BOOST!', stuntFrontLand: '⚡ LỘN NHÀO 360°! +1 ⚙ & 🚀 BOOST!', stuntComboLand: n => `🔥 COMBO ${n}x NHÀO LỘN 360°! +${n} ⚙ & 🚀 BOOST!`,
      fullscreen: '⛶ TOÀN MÀN HÌNH',
      aboutCopy: 'Phiên bản KuriThomas 2 với 22 đầu tàu 3D, 10 đường đua (gồm 4 đường HD 2025 & Đường Cầu Vồng Vũ Trụ độc quyền), Xưởng Trang trí, Lái Tự Do Giáng Sinh và chơi Offline 100%.',
      garageEyebrow: 'NHÀ GA TIDMOUTH', garageTitle: 'XƯỞNG TÀU CỦA KURI', garageBal: 'BÁNH RĂNG HIỆN CÓ',
      garageHint: 'Kiếm bánh răng qua các chặng đua, đâm phá vật cản khi Boost và kích hoạt Sao băng!',
      pauseEyebrow: 'KÉO PHANH', pauseTitle: 'TẠM DỪNG', resume: '▶ ĐUA TIẾP', restart: '↻ ĐUA LẠI', quit: '⌂ VỀ TRANG CHỦ',
      rotateTitle: 'XOAY NGANG ĐIỆN THOẠI', rotateSub: 'KuriThomas chơi đẹp nhất khi xoay ngang nhé!',
      offlineTitle: '📥 CHƠI OFFLINE 100%',
      offlineChecking: 'Đang kiểm tra…',
      offlineStatus: (done, total, mb) => `Đã lưu ${done}/${total} file (~${mb} MB)`,
      offlineReadyText: total => `✅ Đã lưu đủ ${total}/${total} — Tắt mạng chơi thoải mái!`,
      offlineDownloading: (done, total, pct) => `Đang tải… ${pct}% (${done}/${total})`,
      offlineDownloadBtn: '📥 TẢI TOÀN BỘ CHƠI OFFLINE',
      offlineDoneBtn: '✅ SẴN SÀNG CHƠI OFFLINE 100%',
      offlineRetryBtn: '↻ TẢI TIẾP PHẦN CÒN THIẾU',
      offlineLocalOnly: 'Đang chạy file cục bộ (sẵn sàng offline)',
      breakEyebrow: 'NHÀ GA NGHỈ NGƠI TIDMOUTH',
      breakTitle: 'GIỜ HỌC CỦA KURI!',
      breakMsg: n => `Kuri đua ${n} trận rồi, đọc sách hoặc học Reading Eggs lấy 200 quả trứng, rồi mới được chơi tiếp nhé!`,
      breakTimer: t => `⏳ Tự mở lại sau: ${t}`,
      breakBonus: '🎁 Học xong bố/mẹ mở khóa sớm sẽ thưởng +5 ⚙ bánh răng vàng!',
      breakStreak: n => `⭐ Bé chăm học: ${n} lần`,
      breakUnlockBtn: '🔓 BỐ / MẸ MỞ KHÓA SỚM (NHẬP PIN)',
      breakHidePinBtn: '▲ ẨN BÀN PHÍM PIN',
      breakPinPrompt: 'Nhập mã PIN phụ huynh (4 số)',
      pinWrong: 'Sai mã PIN! Thử lại nhé.',
      pinUnlockToast: n => `🎉 Kuri học giỏi quá! +5 ⚙ và mở thêm ${n} trận mới!`,
      autoUnlockToast: n => `⏰ Đã hết giờ nghỉ! Mở thêm ${n} trận mới cho Kuri nhé!`,
      parentTitle: n => `🔒 PHỤ HUYNH (NGHỈ ${n} TRẬN)`,
      parentStatus: (p, l, on) => on ? `${p}/${l} trận • PIN ●●●●` : 'Đang tắt giới hạn',
      parentVerifyPh: 'PIN 4 số',
      parentVerifyBtn: '🔓 MỞ CÀI ĐẶT',
      lblParentLimit: '📚 BẬT NGHỈ SAU MỖI LƯỢT',
      lblRaceLimit: '🏁 SỐ TRẬN MỖI LƯỢT',
      lblLockDuration: '⏳ THỜI GIAN KHÓA',
      raceLimitPill: n => `${n} TRẬN`,
      lockDurPill: m => m >= 60 ? `${m / 60} GIỜ` : `${m} PHÚT`,
      newPinPh: 'PIN mới (4 số)',
      savePinBtn: '💾 ĐỔI PIN',
      resetQuotaBtn: n => `↻ ĐẶT LẠI 0/${n} TRẬN`,
      pinFormatErr: 'Mã PIN phải gồm đúng 4 chữ số (0-9).',
      pinSavedOk: '✅ Đã đổi mã PIN phụ huynh thành công!',
      quotaResetOk: '✅ Đã đặt lại bộ đếm lượt đua về 0!',
      starterKicker: (i, n) => `🎁 KHỞI ĐẦU • CHỌN 1 / ${n} ĐẦU TÀU (${i}/${n})`,
      starterTitle: 'CHỌN TÀU ĐẦU TIÊN CỦA KURI!',
      starterBanner: '🎁 CHỌN 1 BẠN LÀM TÀU ĐẦU TIÊN — THẮNG 21 BẠN CÒN LẠI ĐỂ MỞ KHÓA HẾT!',
      starterGo: 'CHỌN!',
      starterChosenToast: (name, n) => `🎉 Kuri đã chọn ${name} làm tàu đầu tiên (1/${n})! Thắng các bạn khác để mở khóa hết nhé!`,
      rivalPill: name => `🎯 THÁCH ĐẤU: 🔒 ${name}`,
      allUnlockedPill: n => `👑 ĐÃ MỞ ĐỦ ${n}/${n} TÀU!`,
      lockedChallengeToast: name => `🎯 Đã chọn ${name} làm đối thủ! Thắng trận để mở khóa ${name} nhé!`,
      lockedFreeToast: name => `🔒 Thắng ${name} ở chế độ 1 Người Chơi để mở khóa ${name} nhé!`,
      onlyOneTrainToast: '🔒 Kuri mới có 1 tàu — Thắng đối thủ để mở khóa thêm bạn mới nhé!',
      unlockNewBanner: (name, cnt, max) => `🎉 MỞ KHÓA TÀU MỚI: ${name.toUpperCase()}! (${cnt}/${max})`,
      unlockAllBanner: max => `👑 CHÚC MỪNG KURI! ĐÃ MỞ KHÓA ĐỦ ${max}/${max} TÀU!`,
      driveNowBtn: '🚂 LÁI NGAY!',
      rematchHint: name => ` 💪 Cố lên! Thắng ${name} để mở khóa bạn ấy nhé!`,
      resetUnlocksBtn: '↻ CHƠI LẠI TỪ 1 TÀU',
      unlockAllBtn: n => `🔓 MỞ HẾT ${n} TÀU`,
      resetUnlocksOk: '✅ Đã đặt lại về 0 tàu — Kuri hãy chọn 1 tàu đầu tiên nhé!',
      unlockAllOk: n => `✅ Đã mở khóa toàn bộ ${n}/${n} đầu tàu!`,
      photoBadge: '📸 PHOTO FINISH • QUAY CHẬM!',
      photoCloseBadge: '🔥 📸 VỀ ĐÍCH SÁT NÚT • QUAY CHẬM!',
      photoStamp: (name, sec) => `📸 ${name.toUpperCase()} CÁN ĐÍCH! (+${sec}s)`,
      photoCaption: (t, sec) => `📸 ${t} • +${sec}s`
    },
    en: {
      bootStart: 'HI KURI! TAP TO PLAY',
      homeEyebrow: 'HI KURI! FULL STEAM AHEAD!',
      homeTitle: 'CHOOSE A RACE',
      cogs: 'COGS', trophies: 'TROPHIES', races: 'RACES', trains: 'TRAINS',
      homeGarage: '🔧 GARAGE UPGRADES',
      offlineBtn: '📥 OFFLINE', offlineReadyBtn: '✅ OFFLINE 100%',
      onePlayer: 'ONE PLAYER', twoPlayers: 'TWO PLAYERS', freePlayer: '🎄 CHRISTMAS FREE DRIVE',
      freeModeTitle: 'CHRISTMAS SCENIC DRIVE ❄️', freeModeSub: 'Slow chill cruise, snow, falling gifts & 2-way track forks!',
      freeGo: 'CRUISE!', freeLapMsg: (n, name, buddy) => `🎄 ${name} (${n}/9) • CRUISING WITH ${buddy}!`,
      giftMsg: '🎄 MERRY CHRISTMAS KURI! 🎁✨',
      junctionEyebrow: (n, t) => `🎄 SODOR JUNCTION • ${n} / ${t} TRACKS`,
      junctionTitle: 'CHOOSE YOUR NEXT TRACK!',
      junctionSub: 'End of the line! Turn Left or Right for your next scenic ride?',
      junctionDoneTitle: '🏆 ALL 9 SODOR TRACKS COMPLETE!',
      junctionDoneSub: 'Amazing Kuri (+10 ⚙ Christmas bonus)! Pick another track to keep cruising!',
      forkLeft: '⬅️ TURN LEFT', forkRight: '➡️ TURN RIGHT', forkNew: '★ NEW',
      junctionStop: n => `🏁 FINISH & KEEP +${n} ⚙ COGS`,
      finishFreeBtn: '🏁 FINISH & KEEP COGS',
      freeSavedToast: n => n > 0 ? `🎄 Awesome! Saved +${n} ⚙ cogs to your Garage!` : '🎄 Lovely scenic cruise!',
      weatherMsg: (ico, name) => `${ico} WEATHER: ${name}`,
      tabUpgrades: '⚡ UPGRADES', tabDecor: '🎨 DECOR & CARGO',
      secSmoke: '💨 CHIMNEY SMOKE TRAIL', secHat: '👑 HATS & GOLDEN PAINT', secCargo: '🎁 CARGO WAGONS',
      decorEquipped: '✓ EQUIPPED', decorEquip: 'EQUIP',
      cargoBonusTag: b => ` (+${b} ⚙ cargo)`,
      lblQuizToggle: '🎓 REQUIRE 1 MATH + 1 VI',
      quizTitle: 'SOLVE 2 QUESTIONS TO RACE!', quizSub: 'Get 1 Math + 1 Vietnamese right to launch (+2 ⚙ & 🚀 Boost)!',
      quizBack: '← Back',
      qStepMath: '1. 🔢 Math', qStepMathDone: '✅ 1. Math',
      qStepVi: '2. 🇻🇳 Vietnamese', qStepViDone: '✅ 2. Vietnamese',
      quizMathBadge: (a, b, t) => `🔢 STEP 1/2 • ${t === 3 ? '3-NUM ' : ''}MATH (${a} – ${b})`, quizViBadge: t => `🇻🇳 STEP 2/2 • ${t}`,
      lblMathRange: '🔢 MATH RANGE (A – B)', saveMathRangeBtn: '💾 SAVE',
      lblMathTerms: '🧮 EQUATION TYPE', mathTerms2: '2 NUMS', mathTerms3: '3 NUMS', mathTermsMix: '2 & 3',
      mathRangeSavedOk: (a, b) => `✅ Math range set to ${a} – ${b}!`,
      mathTermsSavedOk: t => `✅ Math mode set to ${t === '3' ? '3 numbers' : (t === 'mix' ? '2 & 3 numbers mix' : '2 numbers')}!`,
      mathRangeErr: 'Enter valid numbers between 0 and 999.',
      quizMathRight: '🎉 Correct! +1 ⚙ — Now 1 Vietnamese picture!',
      quizMathWrong: (expr, ans) => `Not quite! ${expr} = ${ans} — Try a new math problem!`,
      quizViRight: '🎉 Awesome Kuri! 2/2 solved (+2 ⚙ & 🚀 SUPER BOOST)!',
      quizViWrong: ans => `Not quite! That is "${ans}" — Try another picture!`,
      quizBoostMsg: v => `🎓🚀 QUIZ SUPER BOOST! (+${v})`,
      selectTitle: 'CHOOSE YOUR ENGINE', bestTrophies: 'BEST TROPHIES', go: 'GO!',
      p1Ribbon: 'PLAYER 1', p2Ribbon: 'PLAYER 2',
      p1Hint: 'SPACE / A TO STEAM', p2Hint: 'ENTER / L TO STEAM',
      loading: 'LOADING…', tap: 'RUN!', steam: 'HOLD / TAP',
      camChase: '🎥 CAMERA: CHASE', camWide: '🎥 CAMERA: WIDE',
      lapWord: 'LAP', lapsWord: 'LAPS', lapHud: 'LAP',
      diff_easy: '😊 EASY', diff_normal: '⚡ NORMAL', diff_pro: '🔥 PRO',
      track_rainbowroad: '🌈 Rainbow Road',
      track_funneltunnel: '★ Funnel Tunnel', track_roaringfalls: '★ Roaring Falls', track_chillycastle: '★ Chilly Castle', track_daringdocks: '★ Daring Docks',
      track_thomas: '🌻 Sodor Countryside HD', track_percy: '🌉 The Big Bridge HD', track_james: '⚓ Brendam Docks HD', track_emily: '🏜️ The Canyon HD', track_toby: '🏰 Castle Run HD',
      tip_fire: '+22% Surge', tip_thunder: 'Fast Recharge', tip_water: 'Wheelie Smash', tip_wind: 'Gust & Magnet', tip_star: 'Bonus Cog',
      up_start_t: '🚀 START BOOST', up_start_d: 'Auto launch surge on GO!',
      up_steam_t: '💨 STEAM POWER', up_steam_d: 'More speed per tap',
      up_boost_t: '⚡ SUPER BOOST', up_boost_d: 'Stronger boost & faster cooldown',
      std: 'Standard', launch: 'Launch', power: 'Power', maxed: 'MAXED!', maxBtn: '★ MAX',
      startBoostMsg: v => `🚀 START BOOST! (+${v})`,
      goHint1P: 'HOLD OR TAP TO RUN & SMASH OBSTACLES!', goHint2P: 'P1: SPACE / P2: ENTER',
      finalLap: '🔥 FINAL LAP!', lapBanner: (c, t) => `🏁 LAP ${c} / ${t}!`,
      cogMsg: '⚙ GOLDEN COGWHEEL! +1', smashMsg: '💥 SMASH BONUS! +1 ⚙',
      gustTag: ' • GUST!', starTag: ' • +1 ⚙!', hornMsg: n => `📣 ${n}: CHOO-CHOO!!`,
      resTime: 'TIME', resCogs: 'COGS', raceAgain: '↻ RACE AGAIN', resGarage: '🔧 GARAGE', resHome: '⌂ HOME',
      kickerWin: 'PHOTO FINISH!', kickerLose: 'SO CLOSE!',
      titleWin: 'KURI WINS!', titleLose: 'TRY AGAIN!',
      p1Wins: 'PLAYER 1 WINS!', p2Wins: 'PLAYER 2 WINS!',
      sumWin: (n, b) => `${n} earns a shiny trophy (+${b} bonus cogs)!`,
      sumLose: (n, b) => `${n} wins this time (+${b} cog for trying).`,
      sum2P: n => `${n} races over the line first!`,
      upHint: ' 🔧 Upgrade ready in Garage!',
      settingsEyebrow: 'SIGNAL BOX', settingsTitle: 'SETTINGS',
      lblMusic: '♫ MUSIC', lblSound: '🔊 SOUND', lblMotion: '✨ MOTION & HAPTICS',
      lblFastStart: '⚡ FAST START (SKIP INTRO)', lblLang: '🌐 LANGUAGE', langBtn: '🇬🇧 English',
      lblRaceSpeedLocked: '🔒 🚂 RACE SPEED',
      lblRaceSpeed: '🚂 RACE SPEED (0.25 – 1.20)',
      speedInputPh: 'e.g. 0.44, 0.68',
      saveRaceSpeedBtn: '💾 SAVE',
      speedPinReq: '🔒 Enter 4-digit Parent PIN below to adjust race speed!',
      speedRangeErr: 'Enter a valid speed multiplier (e.g. 0.44, 0.68, or 68%).',
      speedSavedOk: lbl => `✅ Race speed set to ${lbl}!`,
      stuntBtn: 'STUNT!', stuntJumpBadge: '🚀 BIG JUMP! • TAP 🔄 TO FLIP!', stuntDoingBadge: '✨ 🌀 360° STUNT!', stuntLoopBadge: '🌀 360° VERTICAL LOOP!',
      stuntRollLand: '🌀 360° BARREL ROLL! +1 ⚙ & 🚀 BOOST!', stuntFlipLand: '🤸 360° BACKFLIP! +1 ⚙ & 🚀 BOOST!', stuntFrontLand: '⚡ 360° FRONT FLIP! +1 ⚙ & 🚀 BOOST!', stuntComboLand: n => `🔥 ${n}x 360° STUNT COMBO! +${n} ⚙ & 🚀 BOOST!`,
      fullscreen: '⛶ FULL SCREEN',
      aboutCopy: 'KuriThomas 2 edition with 22 3D engines, 10 tracks (including 4 HD 2025 tracks & exclusive Cosmic Rainbow Road), Decor Garage, Christmas Free Drive, and 100% offline support.',
      garageEyebrow: 'TIDMOUTH SHEDS', garageTitle: "KURI'S ENGINE GARAGE", garageBal: 'COGS AVAILABLE',
      garageHint: 'Earn cogs from races, smashing obstacles while boosting, and Shooting Star boosts!',
      pauseEyebrow: 'BRAKES ON', pauseTitle: 'PAUSED', resume: '▶ KEEP RACING', restart: '↻ RESTART', quit: '⌂ QUIT TO MENU',
      rotateTitle: 'TURN YOUR DEVICE', rotateSub: 'KuriThomas plays best in landscape!',
      offlineTitle: '📥 100% OFFLINE MODE',
      offlineChecking: 'Checking cache…',
      offlineStatus: (done, total, mb) => `Cached ${done}/${total} files (~${mb} MB)`,
      offlineReadyText: total => `✅ All ${total}/${total} cached — Ready offline!`,
      offlineDownloading: (done, total, pct) => `Downloading… ${pct}% (${done}/${total})`,
      offlineDownloadBtn: '📥 DOWNLOAD ALL FOR OFFLINE',
      offlineDoneBtn: '✅ 100% READY OFFLINE',
      offlineRetryBtn: '↻ RESUME OFFLINE DOWNLOAD',
      offlineLocalOnly: 'Running locally (offline ready)',
      breakEyebrow: 'TIDMOUTH REST TIME',
      breakTitle: "KURI'S STUDY BREAK!",
      breakMsg: n => `Kuri raced ${n} times! Read a book or earn 200 eggs on Reading Eggs before playing again!`,
      breakTimer: t => `⏳ Auto-unlocks in: ${t}`,
      breakBonus: '🎁 Early parent unlock awards +5 ⚙ bonus golden cogs!',
      breakStreak: n => `⭐ Study Streak: ${n}x`,
      breakUnlockBtn: '🔓 PARENT EARLY UNLOCK (PIN)',
      breakHidePinBtn: '▲ HIDE PIN PAD',
      breakPinPrompt: 'Enter 4-digit Parent PIN',
      pinWrong: 'Wrong PIN! Please try again.',
      pinUnlockToast: n => `🎉 Great job Kuri! +5 ⚙ & ${n} new races unlocked!`,
      autoUnlockToast: n => `⏰ Break time over! ${n} new races unlocked for Kuri!`,
      parentTitle: n => `🔒 PARENT LOCK (${n}-RACE BREAK)`,
      parentStatus: (p, l, on) => on ? `${p}/${l} races • PIN ●●●●` : 'Break limit paused',
      parentVerifyPh: '4-digit PIN',
      parentVerifyBtn: '🔓 UNLOCK',
      lblParentLimit: '📚 ENABLE STUDY BREAK',
      lblRaceLimit: '🏁 RACES PER SESSION',
      lblLockDuration: '⏳ LOCK DURATION',
      raceLimitPill: n => `${n} RACES`,
      lockDurPill: m => m >= 60 ? `${m / 60} HR` : `${m} MIN`,
      newPinPh: 'New 4-digit PIN',
      savePinBtn: '💾 SAVE PIN',
      resetQuotaBtn: n => `↻ RESET TO 0/${n} RACES`,
      pinFormatErr: 'PIN must be exactly 4 digits (0-9).',
      pinSavedOk: '✅ Parent PIN updated!',
      quotaResetOk: '✅ Race counter reset to 0!',
      starterKicker: (i, n) => `🎁 START • PICK 1 OF ${n} ENGINES (${i}/${n})`,
      starterTitle: 'PICK YOUR FIRST ENGINE!',
      starterBanner: '🎁 PICK 1 STARTER ENGINE — BEAT THE OTHER 21 FRIENDS TO UNLOCK ALL!',
      starterGo: 'PICK!',
      starterChosenToast: (name, n) => `🎉 ${name} is your first engine (1/${n})! Beat rivals to unlock the rest!`,
      rivalPill: name => `🎯 CHALLENGE: 🔒 ${name}`,
      allUnlockedPill: n => `👑 ALL ${n}/${n} UNLOCKED!`,
      lockedChallengeToast: name => `🎯 ${name} set as next rival! Beat ${name} to unlock!`,
      lockedFreeToast: name => `🔒 Beat ${name} in 1-Player mode to unlock!`,
      onlyOneTrainToast: '🔒 You have 1 engine — win a race to unlock new friends!',
      unlockNewBanner: (name, cnt, max) => `🎉 NEW ENGINE UNLOCKED: ${name.toUpperCase()}! (${cnt}/${max})`,
      unlockAllBanner: max => `👑 AMAZING KURI! ALL ${max}/${max} ENGINES UNLOCKED!`,
      driveNowBtn: '🚂 DRIVE NOW!',
      rematchHint: name => ` 💪 Keep trying! Beat ${name} to unlock!`,
      resetUnlocksBtn: '↻ RESTART FROM 1 ENGINE',
      unlockAllBtn: n => `🔓 UNLOCK ALL ${n}`,
      resetUnlocksOk: '✅ Reset roster — pick 1 starter engine!',
      unlockAllOk: n => `✅ Unlocked all ${n}/${n} engines!`,
      photoBadge: '📸 PHOTO FINISH • SLOW-MO!',
      photoCloseBadge: '🔥 📸 NECK & NECK PHOTO FINISH!',
      photoStamp: (name, sec) => `📸 ${name.toUpperCase()} CROSSES! (+${sec}s)`,
      photoCaption: (t, sec) => `📸 ${t} • +${sec}s`
    },
    ja: {
      bootStart: 'KURI、タップしてあそぼう！',
      homeEyebrow: 'GO！GO！トーマス！しゅっぱつしんこう！',
      homeTitle: 'レースをえらぼう',
      cogs: 'はぐるま', trophies: 'トロフィー', races: 'レース', trains: 'きかんしゃ',
      homeGarage: '🔧 ガレージ・かいぞう',
      offlineBtn: '📥 オフライン', offlineReadyBtn: '✅ オフラインOK',
      onePlayer: 'シングルプレイヤー', twoPlayers: '2人プレイヤー', freePlayer: '🎄 クリスマス・ドライブ',
      freeModeTitle: 'クリスマス のんびりドライブ ❄️', freeModeSub: '雪とプレゼントを楽しみながら、分岐点で次のコースを選ぼう！',
      freeGo: 'しゅっぱつ！', freeLapMsg: (n, name, buddy) => `🎄 ${name} (${n}/10) • ${buddy}といっしょ！`,
      giftMsg: '🎄 メリークリスマス KURI！ 🎁✨',
      junctionEyebrow: (n, t) => `🎄 ソドー島のぶんきてん • ${n} / ${t} コース`,
      junctionTitle: 'つぎの線路をえらぼう！',
      junctionSub: 'もうすぐ終点！左と右、どっちのコースへ進む？',
      junctionDoneTitle: '🏆 全コース走破おめでとう！',
      junctionDoneSub: 'すごいねKuri（+10 ⚙ クリスマスボーナス）！好きな線路を選んで続けよう！',
      forkLeft: '⬅️ ひだりへ', forkRight: '➡️ みぎへ', forkNew: '★ NEW',
      junctionStop: n => `🏁 おわる（+${n} ⚙ ゲット）`,
      finishFreeBtn: '🏁 おわって歯車ゲット',
      freeSavedToast: n => n > 0 ? `🎄 やったね！ガレージに +${n} ⚙ 保存したよ！` : '🎄 のんびり楽しいドライブだったね！',
      weatherMsg: (ico, name) => `${ico} てんき：${name}`,
      tabUpgrades: '⚡ パワーアップ', tabDecor: '🎨 デコ＆貨車',
      secSmoke: '💨 えんとつのけむり', secHat: '👑 ぼうし＆ボディカラー', secCargo: '🎁 うしろにつなぐ貨車',
      decorEquipped: '✓ そうび中', decorEquip: 'つかう',
      cargoBonusTag: b => ` (+${b} ⚙ 貨車ボーナス)`,
      lblQuizToggle: '🎓 クイズ2問（算数＋ベトナム語）',
      quizTitle: '2もん正解してスタート！', quizSub: 'さんすう1問＋ベトナム語1問クリアで発車（+2 ⚙ ＆ 🚀 スーパーブースト）！',
      quizBack: '← もどる',
      qStepMath: '1. 🔢 さんすう', qStepMathDone: '✅ 1. さんすう',
      qStepVi: '2. 🇻🇳 ベトナム語', qStepViDone: '✅ 2. ベトナム語',
      quizMathBadge: (a, b, t) => `🔢 ステップ 1/2 • ${t === 3 ? '3つの数の' : ''}さんすう (${a} – ${b})`,
      quizViBadge: t => `🇻🇳 ステップ 2/2 • ${t}`,
      lblMathRange: '🔢 さんすうの範囲 (A – B)', saveMathRangeBtn: '💾 ほぞん',
      lblMathTerms: '🧮 けいさんの種類', mathTerms2: '2つの数', mathTerms3: '3つの数', mathTermsMix: '2＆3ミックス',
      mathRangeSavedOk: (a, b) => `✅ さんすうの範囲を ${a} ～ ${b} に設定しました！`,
      mathTermsSavedOk: t => `✅ けいさんを「${t === '3' ? '3つの数' : (t === 'mix' ? '2つ＆3つミックス' : '2つの数')}」にしました！`,
      mathRangeErr: '0～999の正しい数字を入力してください。',
      quizMathRight: '🎉 せいかい！ +1 ⚙ — つぎはベトナム語クイズ！',
      quizMathWrong: (expr, ans) => `おしい！ ${expr} = ${ans} だよ。つぎの問題にチャレンジ！`,
      quizViRight: '🎉 すごいねKuri！2問クリア（+2 ⚙ ＆ 🚀 スーパーブースト）！',
      quizViWrong: ans => `おしい！これは「${ans}」だよ。つぎの絵にチャレンジ！`,
      quizBoostMsg: v => `🎓🚀 クイズ・スーパーブースト！ (+${v})`,
      selectTitle: 'きかんしゃをえらぼう', bestTrophies: 'ベストトロフィー', go: 'ゴー！',
      p1Ribbon: 'プレイヤー 1', p2Ribbon: 'プレイヤー 2',
      p1Hint: 'SPACE / A でかそく', p2Hint: 'ENTER / L でかそく',
      loading: 'よみこみ中…', tap: 'はしる！', steam: 'ながおし / タップ',
      camChase: '🎥 カメラ：うしろ', camWide: '🎥 カメラ：ワイド',
      lapWord: '周', lapsWord: '周', lapHud: 'ラップ',
      diff_easy: '😊 やさしい', diff_normal: '⚡ ふつう', diff_pro: '🔥 むずかしい',
      track_rainbowroad: '🌈 レインボーロード（宇宙）',
      track_funneltunnel: '★ 煙突トンネル', track_roaringfalls: '★ 轟音の滝', track_chillycastle: '★ 氷の要塞キャッスル', track_daringdocks: '★ 型破りドック',
      track_thomas: '🌻 ソドーの田園 HD', track_percy: '🌉 おおきな鉄橋 HD', track_james: '⚓ ブレンダムの港 HD', track_emily: '🏜️ 夕焼けの大渓谷 HD', track_toby: '🏰 おとぎのお城 HD',
      tip_fire: '+22% ダッシュ力', tip_thunder: '高速チャージ', tip_water: '障害物クラッシュ', tip_wind: '歯車マグネット', tip_star: '歯車ボーナス',
      up_start_t: '🚀 発車スピード', up_start_d: 'スタート時にロケット発進！',
      up_steam_t: '💨 加速スピード', up_steam_d: 'タップごとの加速パワー増加',
      up_boost_t: '⚡ スペシャルブースト', up_boost_d: 'ブースト強化＆チャージ短縮',
      std: 'ノーマル', launch: '発進', power: 'パワー', maxed: 'MAX！', maxBtn: '★ MAX',
      startBoostMsg: v => `🚀 スタートダッシュ！ (+${v})`,
      goHint1P: 'ボタンを長押し・連打して走ろう！', goHint2P: 'P1: SPACE / P2: ENTER',
      finalLap: '🔥 ファイナルラップ！', lapBanner: (c, t) => `🏁 ラップ ${c} / ${t}！`,
      cogMsg: '⚙ きんのはぐるま！ +1', smashMsg: '💥 クラッシュボーナス！ +1 ⚙',
      gustTag: ' • つむじ風！', starTag: ' • +1 ⚙!', hornMsg: n => `📣 ${n}：ポッポー！！`,
      resTime: 'タイム', resCogs: 'はぐるま', raceAgain: '↻ もういちど', resGarage: '🔧 ガレージ', resHome: '⌂ ホームへ',
      kickerWin: 'フォトフィニッシュ！', kickerLose: 'あとすこし！',
      titleWin: 'KURI のしょうり！', titleLose: 'つぎは勝てるよ！',
      p1Wins: 'プレイヤー1の勝利！', p2Wins: 'プレイヤー2の勝利！',
      sumWin: (n, b) => `${n}がピカピカのトロフィーを獲得（+${b} ⚙ ボーナス）！`,
      sumLose: (n, b) => `今回は${n}が1着（がんばった賞 +${b} ⚙）。`,
      sum2P: n => `${n}が1位でゴールイン！`,
      upHint: ' 🔧 ガレージでアップグレードできるよ！',
      settingsEyebrow: 'しんごうじょ', settingsTitle: 'せってい',
      lblMusic: '♫ おんがく', lblSound: '🔊 こうかおん・こえ', lblMotion: '✨ エフェクト＆振動',
      lblFastStart: '⚡ すぐにメニューへ', lblLang: '🌐 げんご (LANGUAGE)', langBtn: '🇯🇵 日本語',
      lblRaceSpeedLocked: '🔒 🚂 レーススピード',
      lblRaceSpeed: '🚂 レーススピード (0.25 – 1.20)',
      speedInputPh: '例: 0.44, 0.68',
      saveRaceSpeedBtn: '💾 ほぞん',
      speedPinReq: '🔒 スピードを変えるには下の4けたPINを入力してください！',
      speedRangeErr: '正しいスピード倍率を入力してください（例: 0.44, 0.68, 68%）。',
      speedSavedOk: lbl => `✅ レーススピードを ${lbl} に設定しました！`,
      stuntBtn: 'かいてん！', stuntJumpBadge: '🚀 大ジャンプ！ • 🔄ボタンで回転！', stuntDoingBadge: '✨ 🌀 360° 大かいてん！', stuntLoopBadge: '🌀 360° 大ループ！',
      stuntRollLand: '🌀 360° ロール成功！ +1 ⚙ ＆ 🚀 ブースト！', stuntFlipLand: '🤸 360° バックフリップ！ +1 ⚙ ＆ 🚀 ブースト！', stuntFrontLand: '⚡ 360° フロントフリップ！ +1 ⚙ ＆ 🚀 ブースト！', stuntComboLand: n => `🔥 ${n}連続 360° スタント！ +${n} ⚙ ＆ 🚀 ブースト！`,
      fullscreen: '⛶ ぜんがめん表示',
      aboutCopy: 'GO！GO！トーマス KuriThomas 2（3D機関車22台・全10コース・デコガレージ・クリスマスドライブ・日本語ボイス＆100%オフライン対応）。',
      garageEyebrow: 'ティドマス機関庫', garageTitle: 'KURIのきかんしゃガレージ', garageBal: 'もっている歯車',
      garageHint: 'レースやジャンプ回転、ブースト体当たりで黄金の歯車を集めよう！',
      pauseEyebrow: 'ブレーキ中', pauseTitle: 'いちじていし', resume: '▶ つづける', restart: '↻ やりなおす', quit: '⌂ ホームへもどる',
      rotateTitle: 'スマホを横向きにしてね', rotateSub: '横画面にすると大きくきれいに遊べるよ！',
      offlineTitle: '📥 100% オフライン保存',
      offlineChecking: 'チェック中…',
      offlineStatus: (done, total, mb) => `保存ずみ ${done}/${total} ファイル (~${mb} MB)`,
      offlineReadyText: total => `✅ 全 ${total}/${total} 保存完了 — オフラインで遊べます！`,
      offlineDownloading: (done, total, pct) => `ダウンロード中… ${pct}% (${done}/${total})`,
      offlineDownloadBtn: '📥 全データをオフライン保存',
      offlineDoneBtn: '✅ オフライン準備100%完了',
      offlineRetryBtn: '↻ のこりをダウンロード',
      offlineLocalOnly: 'ローカル実行中（オフライン対応）',
      breakEyebrow: 'ティドマスおやすみタイム',
      breakTitle: 'KURIのおべんきょうタイム！',
      breakMsg: n => `${n}回レースしたよ！絵本を読むか Reading Eggs でタマゴを200個あつめてからまた遊ぼうね！`,
      breakTimer: t => `⏳ 自動ロック解除まで：${t}`,
      breakBonus: '🎁 お勉強のあとパパ・ママがPIN解除すると +5 ⚙ ボーナス！',
      breakStreak: n => `⭐ おべんきょう達成：${n}回`,
      breakUnlockBtn: '🔓 保護者ロック解除（PIN）',
      breakHidePinBtn: '▲ PINパッドをとじる',
      breakPinPrompt: '保護者用4けたのPINを入力',
      pinWrong: 'PINがちがいます！もういちど入力してね。',
      pinUnlockToast: n => `🎉 えらいぞKuri！ +5 ⚙ ＆ あと${n}レース遊べるよ！`,
      autoUnlockToast: n => `⏰ 休憩おわり！また${n}レース遊べるよ！`,
      parentTitle: n => `🔒 保護者設定（${n}戦でおやすみ）`,
      parentStatus: (p, l, on) => on ? `${p}/${l} レース • PIN ●●●●` : 'おやすみ制限オフ',
      parentVerifyPh: '4けたPIN',
      parentVerifyBtn: '🔓 ロック解除',
      lblParentLimit: '📚 レース回数でおやすみ制限',
      lblRaceLimit: '🏁 1セットのレース数',
      lblLockDuration: '⏳ おやすみ時間',
      raceLimitPill: n => `${n} レース`,
      lockDurPill: m => m >= 60 ? `${m / 60} 時間` : `${m} 分`,
      newPinPh: '新しい4けたPIN',
      savePinBtn: '💾 PIN変更',
      resetQuotaBtn: n => `↻ カウントを 0/${n} にリセット`,
      pinFormatErr: 'PINは0～9の数字4けたで入力してください。',
      pinSavedOk: '✅ 保護者PINを変更しました！',
      quotaResetOk: '✅ レース回数を0にリセットしました！',
      starterKicker: (i, n) => `🎁 スタート • 最初の1台をえらぼう (${i}/${n})`,
      starterTitle: 'KURIの最初のきかんしゃをえらぼう！',
      starterBanner: '🎁 好きな1台をえらんでスタート！ライバル21台に勝って全員アンロックしよう！',
      starterGo: 'これに決めた！',
      starterChosenToast: (name, n) => `🎉 ${name}でスタート (1/${n})！レースに勝ってなかまを増やそう！`,
      rivalPill: name => `🎯 ライバル挑戦：🔒 ${name}`,
      allUnlockedPill: n => `👑 全 ${n}/${n} 台コンプリート！`,
      lockedChallengeToast: name => `🎯 つぎの対戦相手は ${name}！勝ってアンロックしよう！`,
      lockedFreeToast: name => `🔒 シングルモードで ${name} に勝つと使えるよ！`,
      onlyOneTrainToast: '🔒 まだ1台だけだよ — レースに勝って新しいなかまをゲットしよう！',
      unlockNewBanner: (name, cnt, max) => `🎉 新しいなかまゲット：${name}！ (${cnt}/${max})`,
      unlockAllBanner: max => `👑 おめでとうKURI！全 ${max}/${max} 台コンプリート！`,
      driveNowBtn: '🚂 いますぐ乗る！',
      rematchHint: name => ` 💪 がんばれ！${name}に勝ってアンロックしよう！`,
      resetUnlocksBtn: '↻ 最初の1台からやり直す',
      unlockAllBtn: n => `🔓 全 ${n} 台を解放`,
      resetUnlocksOk: '✅ リセット完了 — 最初の1台をえらんでね！',
      unlockAllOk: n => `✅ 全 ${n}/${n} 台の機関車をアンロックしました！`,
      photoBadge: '📸 フォトフィニッシュ • スロー！',
      photoCloseBadge: '🔥 📸 大接戦フォトフィニッシュ！',
      photoStamp: (name, sec) => `📸 ${name} ゴールイン！ (+${sec}秒)`,
      photoCaption: (t, sec) => `📸 ${t} • +${sec}秒`
    }
  };

  const TRACKS = [
    /* Exclusive Procedural Track #10: Cosmic Rainbow Road */
    { id:'rainbowroad',  name:'Rainbow Road',      groundColor:0x1b1145, music:'assets/audio/music-emily.mp3', isNew:true, isProcedural:true },
    /* 4 Brand-New HD 2025 Closed-Loop Tracks */
    { id:'funneltunnel', name:'Funnel Tunnel',     groundColor:0x4b8d38, music:'assets/audio/music-emily.mp3', isNew:true },
    { id:'roaringfalls', name:'Roaring Falls',     groundColor:0x3b7b48, music:'assets/audio/music-percy.mp3', isNew:true },
    { id:'chillycastle', name:'Chilly Castle',     groundColor:0x627c90, music:'assets/audio/music-toby.mp3',  isNew:true },
    { id:'daringdocks',  name:'Daring Docks',      groundColor:0x4e6778, music:'assets/audio/music-james.mp3', isNew:true },
    /* 5 Reimagined Long HD Classic Sodor Tracks */
    { id:'thomas',       name:'Sodor Countryside', groundColor:0x4d8739, music:'assets/audio/race.mp3',        isNew:false, isProcedural:true },
    { id:'percy',        name:'The Big Bridge',    groundColor:0x3b7b48, music:'assets/audio/music-percy.mp3', isNew:false, isProcedural:true },
    { id:'james',        name:'Brendam Docks',     groundColor:0x58634f, music:'assets/audio/music-james.mp3', isNew:false, isProcedural:true },
    { id:'emily',        name:'The Canyon',        groundColor:0x806444, music:'assets/audio/music-emily.mp3', isNew:false, isProcedural:true },
    { id:'toby',         name:'Castle Run',        groundColor:0x50743a, music:'assets/audio/music-toby.mp3',  isNew:false, isProcedural:true }
  ].map(t => ({ ...t, trackImage:`assets/images/track-${t.id}.jpg` }));
  const TRACK_BY_ID = Object.fromEntries(TRACKS.map(t => [t.id, t]));

  const BOOST_STYLES = {
    fire:    { icon:'🔥', color:'#ff5a1f', hex:0xff5a1f },
    thunder: { icon:'⚡', color:'#25d4ff', hex:0x25d4ff },
    water:   { icon:'🌊', color:'#00c8ff', hex:0x00c8ff },
    wind:    { icon:'🌪️', color:'#4ef278', hex:0x4ef278 },
    star:    { icon:'⭐', color:'#ffe033', hex:0xffe033 }
  };

  const UPGRADE_COSTS = [0, 5, 10, 18, 28];
  const UPGRADE_CONFIG = [
    { key:'start', values:[0, 6, 11, 16, 22], fmt: v => v ? `+${v} ${L('launch')}` : L('std') },
    { key:'steam', values:[9.0, 9.7, 10.4, 11.2, 12.0], fmt: v => `${v.toFixed(1)} ${L('power')}` },
    { key:'boost', values:[18, 20.5, 23, 25.5, 28.5], cooldowns:[3.0, 2.75, 2.5, 2.25, 2.0], fmt: (v, i) => `+${v} / ${[3.0,2.75,2.5,2.25,2.0][i]}s` }
  ];

  const DIFF_ORDER = ['easy', 'normal', 'pro'];
  const DIFFICULTIES = {
    easy:   { id:'easy',   minInterval:0.38, boostChance:0.05, accel:7.5 },
    normal: { id:'normal', minInterval:0.25, boostChance:0.12, accel:9.0 },
    pro:    { id:'pro',    minInterval:0.17, boostChance:0.24, accel:10.5 }
  };

  const DEFAULT_SPEED_MUL = 0.68;
  const LEGACY_SPEED_MAP = { slow: 0.68, medium: 0.84, fast: 1.00 };
  function normalizeSpeedMul(raw) {
    if (raw === null || raw === undefined || String(raw).trim() === '') return null;
    const cleaned = String(raw).trim().replace(',', '.').replace(/%/g, '').trim();
    let num = Number(cleaned);
    if (!Number.isFinite(num) || num <= 0) return null;
    if (num > 2) num = num / 100;
    return Number(clamp(num, 0.25, 1.20).toFixed(2));
  }
  function formatSpeedMul(mul) {
    const m = normalizeSpeedMul(mul) ?? DEFAULT_SPEED_MUL;
    return `${m.toFixed(2)} (${Math.round(m * 100)}%)`;
  }
  function getRaceSpeedProfile() {
    const mul = normalizeSpeedMul(save?.settings?.raceSpeedMul) ?? DEFAULT_SPEED_MUL;
    const freeMul = Number(clamp(mul * 0.65, 0.36, 0.72).toFixed(2));
    return { mul, freeMul };
  }
  // Exact 4 original Go Go Thomas Unity eStuntType motions!
  const STUNT_TYPES = ['barrel_left', 'back_flip', 'barrel_right', 'front_flip'];

  const CHARACTERS = [
    /* Original 2014 engines */
    { id:'thomas',      name:'Thomas',     jaName:'トーマス',       color:'#0ba7e7', dark:'#075c9d', defaultTrack:'thomas', boost:'Steam Boost',     jaBoost:'スチームブースト',       boostType:'water',   boostSfx:'boost-thomas',  whistle:'whistle-thomas', scenic:'left',  isNew:false },
    { id:'percy',       name:'Percy',      jaName:'パーシー',       color:'#32b74b', dark:'#13742d', defaultTrack:'percy',  boost:'Rocket Boost',    jaBoost:'ロケットブースト',       boostType:'wind',    boostSfx:'boost-percy',   whistle:'whistle-percy',  scenic:'right', isNew:false },
    { id:'james',       name:'James',      jaName:'ジェームス',     color:'#ef3539', dark:'#a71428', defaultTrack:'james',  boost:'Firecracker',     jaBoost:'ファイヤークラッカー',   boostType:'fire',    boostSfx:'boost-james',   whistle:'whistle-james',  scenic:'right', isNew:false },
    { id:'emily',       name:'Emily',      jaName:'エミリー',       color:'#8c3ea6', dark:'#52256c', defaultTrack:'emily',  boost:'Lightning Boost', jaBoost:'イナズマブースト',       boostType:'thunder', boostSfx:'boost-emily',   whistle:'whistle-emily',  scenic:'right', isNew:false },
    { id:'toby',        name:'Toby',       jaName:'トビー',         color:'#f0a31d', dark:'#9c5d11', defaultTrack:'toby',   boost:'Rapid Fire',      jaBoost:'スターブースト',         boostType:'star',    boostSfx:'boost-toby',    whistle:'whistle-toby',   scenic:'right', isNew:false },
    /* 17 new 3D engines from 2025.3.2 (defaulting to the 4 brand-new HD 2025 tracks!) */
    { id:'thomas-2025', name:"Thomas '25", jaName:"トーマス '25",   color:'#00b4ff', dark:'#0060a8', defaultTrack:'funneltunnel', boost:'Wheelie Surf',    jaBoost:'ウィリーサーフ',       boostType:'water',   boostSfx:'boost-water',   whistle:'whistle-thomas', scenic:'right', isNew:true },
    { id:'percy-2025',  name:"Percy '25",  jaName:"パーシー '25",   color:'#3cd058', dark:'#168030', defaultTrack:'roaringfalls', boost:'Whirly Wind',     jaBoost:'つむじ風ブースト',     boostType:'wind',    boostSfx:'boost-wind',    whistle:'whistle-percy',  scenic:'right', isNew:true },
    { id:'james-2025',  name:"James '25",  jaName:"ジェームス '25", color:'#ff3b3f', dark:'#a81020', defaultTrack:'daringdocks',  boost:'Flash Fire',      jaBoost:'フラッシュファイヤー', boostType:'fire',    boostSfx:'boost-fire',    whistle:'whistle-james',  scenic:'right', isNew:true },
    { id:'emily-2025',  name:"Emily '25",  jaName:"エミリー '25",   color:'#24a86e', dark:'#0e6642', defaultTrack:'chillycastle', boost:'Thunder Drive',   jaBoost:'サンダードライブ',     boostType:'thunder', boostSfx:'boost-thunder', whistle:'whistle-emily',  scenic:'right', isNew:true },
    { id:'diesel',      name:'Diesel',     jaName:'ディーゼル',     color:'#3a4a58', dark:'#161d24', defaultTrack:'daringdocks',  boost:'Thunder Drive',   jaBoost:'サンダードライブ',     boostType:'thunder', boostSfx:'boost-thunder', whistle:'whistle-diesel', scenic:'right', isNew:true },
    { id:'gordon',      name:'Gordon',     jaName:'ゴードン',       color:'#1565c0', dark:'#0a3470', defaultTrack:'roaringfalls', boost:'Flash Fire',      jaBoost:'フラッシュファイヤー', boostType:'fire',    boostSfx:'boost-fire',    whistle:'whistle-gordon', scenic:'right', isNew:true },
    { id:'hiro',        name:'Hiro',       jaName:'ヒロ',           color:'#3d434d', dark:'#15181e', defaultTrack:'chillycastle', boost:'Thunder Drive',   jaBoost:'サンダードライブ',     boostType:'thunder', boostSfx:'boost-thunder', whistle:'whistle-gordon', scenic:'right', isNew:true },
    { id:'nia',         name:'Nia',        jaName:'ニア',           color:'#f57c00', dark:'#a64500', defaultTrack:'roaringfalls', boost:'Whirly Wind',     jaBoost:'つむじ風ブースト',     boostType:'wind',    boostSfx:'boost-wind',    whistle:'whistle-nia',    scenic:'right', isNew:true },
    { id:'kana',        name:'Kana',       jaName:'カナ',           color:'#9c4dcc', dark:'#5e1f8c', defaultTrack:'funneltunnel', boost:'Thunder Drive',   jaBoost:'サンダードライブ',     boostType:'thunder', boostSfx:'boost-thunder', whistle:'whistle-emily',  scenic:'right', isNew:true },
    { id:'kenji',       name:'Kenji',      jaName:'ケンジ',         color:'#78909c', dark:'#37474f', defaultTrack:'rainbowroad',  boost:'Shooting Star',   jaBoost:'シューティングスター', boostType:'star',    boostSfx:'boost-star',    whistle:'whistle-thomas', scenic:'right', isNew:true },
    { id:'bruno',       name:'Bruno',      jaName:'ブルーノ',       color:'#d83333', dark:'#881515', defaultTrack:'chillycastle', boost:'Wheelie Surf',    jaBoost:'ウィリーサーフ',       boostType:'water',   boostSfx:'boost-water',   whistle:'whistle-toby',   scenic:'right', isNew:true },
    { id:'carly',       name:'Carly',      jaName:'カーリー',       color:'#f4b400', dark:'#9e6d00', defaultTrack:'daringdocks',  boost:'Whirly Wind',     jaBoost:'つむじ風ブースト',     boostType:'wind',    boostSfx:'boost-wind',    whistle:'whistle-diesel', scenic:'right', isNew:true },
    { id:'sandy',       name:'Sandy',      jaName:'サンディー',     color:'#e040a0', dark:'#8e1c61', defaultTrack:'rainbowroad',  boost:'Shooting Star',   jaBoost:'シューティングスター', boostType:'star',    boostSfx:'boost-star',    whistle:'whistle-percy',  scenic:'right', isNew:true },
    { id:'farona',      name:'Farona',     jaName:'ファローナ',     color:'#f0a500', dark:'#995c00', defaultTrack:'chillycastle', boost:'Flash Fire',      jaBoost:'フラッシュファイヤー', boostType:'fire',    boostSfx:'boost-fire',    whistle:'whistle-james',  scenic:'right', isNew:true },
    { id:'frederico',   name:'Frederico',  jaName:'フレデリコ',     color:'#2979ff', dark:'#10439f', defaultTrack:'chillycastle', boost:'Flash Fire',      jaBoost:'フラッシュファイヤー', boostType:'fire',    boostSfx:'boost-fire',    whistle:'whistle-james',  scenic:'right', isNew:true },
    { id:'jiff',        name:'Jiff',       jaName:'ジフ',           color:'#00acc1', dark:'#006064', defaultTrack:'daringdocks',  boost:'Wheelie Surf',    jaBoost:'ウィリーサーフ',       boostType:'water',   boostSfx:'boost-water',   whistle:'whistle-thomas', scenic:'right', isNew:true },
    { id:'riff',        name:'Riff',       jaName:'リフ',           color:'#ec407a', dark:'#9c1949', defaultTrack:'rainbowroad',  boost:'Shooting Star',   jaBoost:'シューティングスター', boostType:'star',    boostSfx:'boost-star',    whistle:'whistle-percy',  scenic:'right', isNew:true }
  ].map(c => ({
    ...c,
    track: TRACK_BY_ID[c.defaultTrack].name,
    trackImage: TRACK_BY_ID[c.defaultTrack].trackImage,
    trainImage:`assets/images/train-${c.id}.png`,
    portraitImage:`assets/images/portrait-${c.id}.png`,
    trophyImage:`assets/images/trophy-${c.id}.png`
  }));

  const CAMERA_MODES = {
    chase: { offset:[-10.6, 4.6, -1.1], lookOffset:[12.0, 2.0, 0.0], fov:64 },
    wide:  { offset:[-20.5, 11.8, -4.5], lookOffset:[14.0, 1.9, 0.0], fov:68 }
  };

  const RACE_LIMIT_OPTIONS = [3, 5, 8, 10];
  const LOCK_DURATION_OPTIONS = [30, 60, 120];
  const defaults = {
    cogs: 0,
    unlocked: [],
    starterPicked: false,
    trophies: Object.fromEntries(CHARACTERS.map(c => [c.id, 0])),
    best: {},
    upgrades: { start:1, steam:1, boost:1 },
    decor: { smoke:'classic', hat:'none', cargo:'none', ownedSmoke:['classic'], ownedHat:['none'], ownedCargo:['none'] },
    racePrefs: { difficulty:'normal', laps:1 },
    settings: { music:true, sound:true, motion:true, fastStart:true, lang:'vi', cameraMode:'chase', weather:'sunny', raceSpeedMul:0.68, raceSpeed:'slow', speedPinMigrated:false, quizEnabled:true, quizMode:'both', mathMin:1, mathMax:50, mathTerms:'2' },
    parentLock: { enabled:true, limit:5, lockMinutes:60, racesPlayed:0, locked:false, lockedUntil:0, pin:'1234', studyCount:0 }
  };

  function loadSave() {
    try {
      const saved = JSON.parse(localStorage.getItem('kurithomas-2-v1') || '{}');
      const mergedSettings = { ...defaults.settings, ...(saved.settings || {}) };
      mergedSettings.lang = ['vi', 'ja', 'en'].includes(mergedSettings.lang) ? mergedSettings.lang : 'vi';
      mergedSettings.cameraMode = mergedSettings.cameraMode === 'wide' ? 'wide' : 'chase';
      if (!WEATHERS[mergedSettings.weather]) mergedSettings.weather = 'sunny';
      let needsSpeedMigrationPersist = false;
      if (!(saved.settings && saved.settings.speedPinMigrated)) {
        mergedSettings.raceSpeedMul = DEFAULT_SPEED_MUL;
        mergedSettings.raceSpeed = 'slow';
        mergedSettings.speedPinMigrated = true;
        needsSpeedMigrationPersist = true;
      } else {
        const parsedMul = normalizeSpeedMul(saved.settings.raceSpeedMul ?? LEGACY_SPEED_MAP[saved.settings.raceSpeed]);
        mergedSettings.raceSpeedMul = parsedMul ?? DEFAULT_SPEED_MUL;
      }
      if (!QUIZ_MODE_ORDER.includes(mergedSettings.quizMode)) mergedSettings.quizMode = 'both';
      mergedSettings.quizEnabled = mergedSettings.quizEnabled !== false;
      const [mLo, mHi] = typeof LAB.normalizeMathRange === 'function'
        ? LAB.normalizeMathRange(mergedSettings.mathMin ?? 1, mergedSettings.mathMax ?? 50)
        : [1, 50];
      mergedSettings.mathMin = mLo; mergedSettings.mathMax = mHi;
      if (!['2', '3', 'mix'].includes(String(mergedSettings.mathTerms))) mergedSettings.mathTerms = '2';
      const mergedDecor = {
        ...defaults.decor, ...(saved.decor || {}),
        ownedSmoke: [...new Set(['classic', ...((saved.decor && saved.decor.ownedSmoke) || [])])],
        ownedHat:   [...new Set(['none',    ...((saved.decor && saved.decor.ownedHat) || [])])],
        ownedCargo: [...new Set(['none',    ...((saved.decor && saved.decor.ownedCargo) || [])])]
      };
      if (!mergedDecor.ownedSmoke.includes(mergedDecor.smoke)) mergedDecor.smoke = 'classic';
      if (!mergedDecor.ownedHat.includes(mergedDecor.hat)) mergedDecor.hat = 'none';
      if (!mergedDecor.ownedCargo.includes(mergedDecor.cargo)) mergedDecor.cargo = 'none';
      const mergedParent = { ...defaults.parentLock, ...(saved.parentLock || {}) };
      if (!/^\d{4}$/.test(String(mergedParent.pin || ''))) mergedParent.pin = '1234';
      mergedParent.limit = clamp(Number(mergedParent.limit) || 5, 1, 20);
      mergedParent.lockMinutes = LOCK_DURATION_OPTIONS.includes(Number(mergedParent.lockMinutes)) ? Number(mergedParent.lockMinutes) : 60;
      mergedParent.racesPlayed = Math.max(0, Number(mergedParent.racesPlayed) || 0);
      mergedParent.studyCount = Math.max(0, Number(mergedParent.studyCount) || 0);
      mergedParent.enabled = mergedParent.enabled !== false;
      mergedParent.lockedUntil = Math.max(0, Number(mergedParent.lockedUntil) || 0);
      if (mergedParent.locked) {
        if (!mergedParent.lockedUntil) mergedParent.lockedUntil = Date.now() + mergedParent.lockMinutes * 60000;
        else if (Date.now() >= mergedParent.lockedUntil) {
          mergedParent.locked = false; mergedParent.lockedUntil = 0; mergedParent.racesPlayed = 0;
        }
      } else if (mergedParent.enabled && mergedParent.racesPlayed >= mergedParent.limit) {
        mergedParent.locked = true;
        mergedParent.lockedUntil = Date.now() + mergedParent.lockMinutes * 60000;
      }
      const validCharIds = new Set(CHARACTERS.map(c => c.id));
      const mergedUnlocked = [...new Set((Array.isArray(saved.unlocked) ? saved.unlocked : []).filter(id => validCharIds.has(id)))];
      const starterPicked = Boolean(saved.starterPicked && mergedUnlocked.length > 0);
      return {
        ...defaults, ...saved,
        unlocked: starterPicked ? mergedUnlocked : [],
        starterPicked,
        trophies: { ...defaults.trophies, ...(saved.trophies || {}) },
        upgrades: { ...defaults.upgrades, ...(saved.upgrades || {}) },
        decor: mergedDecor,
        racePrefs: { ...defaults.racePrefs, ...(saved.racePrefs || {}) },
        settings: mergedSettings,
        parentLock: mergedParent,
        best: { ...(saved.best || {}) },
        _needsPersist: needsSpeedMigrationPersist
      };
    } catch (_) { return typeof structuredClone === 'function' ? structuredClone(defaults) : JSON.parse(JSON.stringify(defaults)); }
  }

  const save = loadSave();
  const L = key => (I18N[save.settings.lang] || I18N.vi)[key] ?? I18N.en[key] ?? key;
  const trackLabel = tr => L(`track_${tr.id}`) || tr.name;
  const charName = c => !c ? '' : (save.settings.lang === 'ja' ? (c.jaName || c.name) : c.name);
  const charBoost = c => !c ? '' : (save.settings.lang === 'ja' ? (c.jaBoost || c.boost) : c.boost);
  const state = { mode:'one', selected:0, p1:0, p2:1, challenger:null, starterPicking:false, pendingMode:null, lastUnlockedIdx:null, trackId:'thomas', manualTrack:false, currentScreen:'bootScreen', openingStarted:false };
  const isEngineUnlocked = id => save.unlocked.includes(id);
  const getUnlockedIndices = () => CHARACTERS.map((c, i) => i).filter(i => save.unlocked.includes(CHARACTERS[i].id));
  const getLockedIndices = (excludeIdx = -1) => CHARACTERS.map((c, i) => i).filter(i => !save.unlocked.includes(CHARACTERS[i].id) && i !== excludeIdx);
  function ensureValidDriver() {
    if (!save.starterPicked) return;
    const pool = getUnlockedIndices();
    if (!pool.length) return;
    if (!pool.includes(state.selected)) state.selected = pool[0];
    if (!pool.includes(state.p1)) state.p1 = pool[0];
    if (!pool.includes(state.p2)) state.p2 = pool.length > 1 ? pool.find(i => i !== state.p1) : pool[0];
  }
  function ensureValidChallenger() {
    const locked = getLockedIndices(state.p1);
    if (!locked.length) { state.challenger = null; return null; }
    if (state.challenger === null || !locked.includes(state.challenger)) {
      state.challenger = locked[Math.floor(Math.random() * locked.length)];
    }
    return state.challenger;
  }
  function unlockEngine(id) {
    if (save.unlocked.includes(id)) return false;
    save.unlocked.push(id);
    storeSave();
    return true;
  }
  ensureValidDriver();
  ensureValidChallenger();
  const getTrack = () => TRACK_BY_ID[state.trackId] || TRACKS[0];
  let race = null;
  let requestTrackPrefetch=()=>{};
  let raceFrame = 0;
  let raceSession = 0;
  let countdownTimers = [];

  function storeSave() {
    try { localStorage.setItem('kurithomas-2-v1', JSON.stringify(save)); } catch (_) {}
  }
  if (save._needsPersist) { delete save._needsPersist; storeSave(); }

  /* Audio from the original APK */
  const audioSources = {
    menu:'assets/audio/menu.mp3', race:'assets/audio/race.mp3', tap:'assets/audio/tap.mp3',
    accelerate:'assets/audio/accelerate.mp3', start:'assets/audio/race-start.mp3', go:'assets/audio/go.mp3',
    boost:'assets/audio/boost.mp3', win:'assets/audio/win.mp3', youWin:'assets/audio/you-win.mp3'
  };
  const music = {
    menu: new Audio(audioSources.menu),
    race: new Audio(audioSources.race)
  };
  music.menu.loop = music.race.loop = true;
  music.menu.volume = .32;
  music.race.volume = .38;
  let currentMusic = null;

  let currentRaceMusicSrc = audioSources.race;
  function setMusic(which, customSrc = null) {
    Object.values(music).forEach(a => { if (a !== music[which]) { a.pause(); a.currentTime = 0; } });
    currentMusic = which || null;
    if (which === 'race' && customSrc && currentRaceMusicSrc !== customSrc) {
      music.race.pause();
      music.race.src = customSrc;
      music.race.currentTime = 0;
      currentRaceMusicSrc = customSrc;
    }
    if (which && save.settings.music) music[which].play().catch(() => {});
  }
  function pauseMusic() { Object.values(music).forEach(a => a.pause()); }
  function resumeMusic() { if (currentMusic && save.settings.music) music[currentMusic].play().catch(() => {}); }
  /* Official Japanese voiceovers extracted from Go Go Thomas 2025.3.2 OBB */
  const JA_AUDIO_MAP = {
    'mainmenu-intro':     'assets/audio/ja/mainmenu-intro.mp3',
    'charselect-intro':   'assets/audio/ja/charselect-intro.mp3',
    'charselect-2p':      'assets/audio/ja/charselect-2p.mp3',
    'select-thomas':      'assets/audio/ja/select-thomas.mp3',
    'select-thomas-2025': 'assets/audio/ja/select-thomas-2025.mp3',
    'select-percy':       'assets/audio/ja/select-percy.mp3',
    'select-percy-2025':  'assets/audio/ja/select-percy-2025.mp3',
    'select-james':       'assets/audio/ja/select-james.mp3',
    'select-james-2025':  'assets/audio/ja/select-james-2025.mp3',
    'select-emily':       'assets/audio/ja/select-emily.mp3',
    'select-emily-2025':  'assets/audio/ja/select-emily-2025.mp3',
    'select-gordon':      'assets/audio/ja/select-gordon.mp3',
    'select-diesel':      'assets/audio/ja/select-diesel.mp3',
    'select-nia':         'assets/audio/ja/select-nia.mp3',
    'youWin':             'assets/audio/ja/you-win.mp3',
    'you-win':            'assets/audio/ja/you-win.mp3',
    'try-again':          'assets/audio/ja/try-again.mp3',
    'countdown-ready':    'assets/audio/ja/countdown-ready.mp3',
    'countdown-3':        'assets/audio/ja/countdown-3.mp3',
    'countdown-2':        'assets/audio/ja/countdown-2.mp3',
    'countdown-1':        'assets/audio/ja/countdown-1.mp3',
    'countdown-go':       'assets/audio/ja/countdown-go.mp3',
    'stunt-1':            'assets/audio/ja/stunt-1.mp3',
    'stunt-2':            'assets/audio/ja/stunt-2.mp3',
    'stunt-3':            'assets/audio/ja/stunt-3.mp3',
    'stunt-4':            'assets/audio/ja/stunt-4.mp3',
    'track-funneltunnel': 'assets/audio/ja/track-funneltunnel.mp3',
    'track-roaringfalls': 'assets/audio/ja/track-roaringfalls.mp3',
    'track-chillycastle': 'assets/audio/ja/track-chillycastle.mp3',
    'track-daringdocks':  'assets/audio/ja/track-daringdocks.mp3',
    'upgrade-start':      'assets/audio/ja/upgrade-start.mp3',
    'upgrade-steam':      'assets/audio/ja/upgrade-steam.mp3',
    'upgrade-boost':      'assets/audio/ja/upgrade-boost.mp3'
  };
  function sfx(name, volume = .8) {
    if (!save.settings.sound) return;
    const jaSrc = save.settings.lang === 'ja' ? JA_AUDIO_MAP[name] : null;
    const src = jaSrc || audioSources[name] || `assets/audio/${name}.mp3`;
    const a = new Audio(src); a.volume = volume; a.play().catch(() => {});
  }
  function voJa(name, volume = .88) {
    if (save.settings.lang === 'ja' && JA_AUDIO_MAP[name]) sfx(name, volume);
  }
  function tapSound() { sfx('tap', .52); }
  function vibrate(pattern) { try { if (save.settings.motion && navigator.vibrate) navigator.vibrate(pattern); } catch (_) {} }
  function canAffordAnyUpgrade() {
    return UPGRADE_CONFIG.some(u => { const lv = save.upgrades[u.key] || 1; return lv < 5 && save.cogs >= UPGRADE_COSTS[lv]; });
  }

  /* Image cache */
  const imageCache = new Map();
  function image(src) {
    if (!imageCache.has(src)) { const im = new Image(); im.src = src; imageCache.set(src, im); }
    return imageCache.get(src);
  }
  TRACKS.forEach(t => image(t.trackImage));
  CHARACTERS.forEach(c => [c.portraitImage].forEach(image));

  function showScreen(id) {
    $$('.screen').forEach(el => el.classList.toggle('active', el.id === id));
    state.currentScreen = id;
  }

  function updateStats() {
    $('#cogTotal').textContent = save.cogs;
    if ($('#unlockedTotal')) $('#unlockedTotal').textContent = save.unlocked.length;
    if ($('#unlockedMax')) $('#unlockedMax').textContent = CHARACTERS.length;
    $('#trophyTotal').textContent = Object.values(save.trophies).reduce((a,b) => a + b, 0);
    const maxEl = $('#trophyMax'); if (maxEl) maxEl.textContent = CHARACTERS.length * 5;
    const pl = save.parentLock;
    const qp = $('#raceQuotaPill');
    if (qp) {
      qp.hidden = !pl.enabled;
      $('#raceQuotaCount').textContent = Math.min(pl.racesPlayed, pl.limit);
      $('#raceQuotaLimit').textContent = pl.limit;
    }
    const canBuy = canAffordAnyUpgrade();
    $$('.upgrade-dot').forEach(dot => { dot.hidden = !canBuy; });
  }

  /* Original startup flow recovered from SplashView, TitleView and IntroView. */
  const openingVideo=$('#openingVideo'),openingAudio=new Audio();let openingDone=null,titleTimer=0,openingFallback=0;
  function stopOpeningMedia(){clearTimeout(openingFallback);openingVideo.pause();openingAudio.pause();openingVideo.onended=null;openingVideo.onerror=null;openingVideo.removeAttribute('src');openingVideo.load()}
  function playOpeningMovie(video,audio,onDone,skippable){
    clearTimeout(titleTimer);stopOpeningMedia();openingDone=onDone;showScreen('movieScreen');$('#movieScreen').classList.toggle('budge-movie',video.includes('budge-splash'));$('#skipOpening').hidden=!skippable;
    openingVideo.src=video;openingVideo.muted=true;openingVideo.currentTime=0;openingAudio.src=audio;openingAudio.currentTime=0;openingAudio.volume=.9;
    let finished=false;const finish=()=>{if(finished)return;finished=true;stopOpeningMedia();onDone()};openingVideo.onended=finish;openingVideo.onerror=finish;openingFallback=setTimeout(finish,video.includes('budge-splash')?12000:90000);
    openingVideo.play().catch(finish);if(save.settings.sound)openingAudio.play().catch(()=>{});
  }
  function openStarterPicker(nextMode = null) {
    state.starterPicking = true;
    state.pendingMode = nextMode;
    state.mode = 'one';
    $('#onePlayerPicker').hidden = false;
    $('#twoPlayerPicker').hidden = true;
    if ($('#heroPills')) $('#heroPills').hidden = true;
    if ($('#starterBanner')) { $('#starterBanner').hidden = false; $('#starterBanner').textContent = L('starterBanner'); }
    if ($('#selectTitle')) $('#selectTitle').textContent = L('starterTitle');
    $('#onePlayerGo').classList.add('starter-go');
    $('#oneGoLabel').textContent = L('starterGo');
    $('.back-to-mode').hidden = !nextMode;
    updateCharacterPicker(false);
    showScreen('selectScreen');
  }
  function enterModeSelect(mode) {
    if (!save.starterPicked) { openStarterPicker(mode); return; }
    state.starterPicking = false;
    state.pendingMode = null;
    state.mode = mode;
    ensureValidDriver();
    ensureValidChallenger();
    const isTwo = state.mode === 'two', isFree = state.mode === 'free';
    if ($('#selectTitle')) $('#selectTitle').textContent = L('selectTitle');
    $('#selectKicker').textContent = isTwo ? L('twoPlayers') : (isFree ? L('freePlayer') : L('onePlayer'));
    $('#onePlayerPicker').hidden = isTwo;
    $('#twoPlayerPicker').hidden = !isTwo;
    if ($('#heroPills')) $('#heroPills').hidden = false;
    if ($('#starterBanner')) $('#starterBanner').hidden = true;
    $('#onePlayerGo').classList.remove('starter-go');
    $('.back-to-mode').hidden = false;
    $('#diffCycleBtn').hidden = isFree;
    $('#lapCycleBtn').hidden = isFree;
    $('#oneGoLabel').textContent = isFree ? L('freeGo') : L('go');
    updateCharacterPicker(false); updateTwoPlayerPicker(false); showScreen('selectScreen');
    voJa(isTwo ? 'charselect-2p' : 'charselect-intro', .86);
  }
  function finishOriginalOpening(){clearTimeout(titleTimer);stopOpeningMedia();setMusic('menu');updateStats();if(!save.starterPicked){openStarterPicker(null);}else{showScreen('modeScreen');}requestTrackPrefetch(CHARACTERS[state.selected],getTrack());checkOfflineStatus();sfx(save.settings.fastStart?(save.settings.lang==='ja'?'mainmenu-intro':'whistle-thomas'):'mainmenu-intro',.85);if(isBreakLocked())openBreakModal()}
  function showOriginalTitle(){showScreen('titleScreen');const introVo=save.settings.lang==='ja'?'assets/audio/ja/intro.mp3':'assets/audio/intro-en.mp3';titleTimer=setTimeout(()=>playOpeningMovie('assets/video/intro.mp4',introVo,finishOriginalOpening,true),3000)}
  $('#bootStart').addEventListener('click',()=>{
    if(state.openingStarted)return;state.openingStarted=true;tapSound();
    if(save.settings.fastStart){ finishOriginalOpening(); }
    else { playOpeningMovie('assets/video/budge-splash.mp4','assets/audio/budge-splash.mp3',showOriginalTitle,false); }
  });
  $('#skipOpening').addEventListener('click',()=>{tapSound();const done=openingDone;stopOpeningMedia();done?.()});

  /* Main navigation */
  $$('.mode-card').forEach(button => button.addEventListener('click', () => {
    tapSound();
    enterModeSelect(button.dataset.mode);
  }));
  $('.back-to-mode').addEventListener('click', () => { tapSound(); state.starterPicking = false; state.pendingMode = null; showScreen('modeScreen'); });

  /* Character selection */
  function buildCharacterStrip() {
    const strip = $('#characterStrip'); strip.innerHTML = '';
    CHARACTERS.forEach((c, index) => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'character-chip' + (c.isNew ? ' is-new' : ''); button.dataset.index = index;
      button.setAttribute('role','option'); button.setAttribute('aria-label',c.name);
      button.innerHTML = `<img src="${c.portraitImage}" alt="${c.name}"><span class="lock-badge" aria-hidden="true">🔒</span>`;
      button.addEventListener('click', () => {
        if (!state.starterPicking && !isEngineUnlocked(c.id)) {
          tapSound();
          if (state.mode === 'one') {
            state.challenger = index;
            updateCharacterPicker(false);
            showToast(L('lockedChallengeToast')(charName(c)), 2600);
          } else {
            showToast(L('lockedFreeToast')(charName(c)), 2600);
          }
          return;
        }
        state.selected = index; state.p1 = index; state.manualTrack = false; tapSound(); updateCharacterPicker(true);
      });
      strip.append(button);
    });
  }
  buildCharacterStrip();

  function syncRivalPill() {
    const btn = $('#rivalChallengeBtn'); if (!btn) return;
    if (state.starterPicking || state.mode !== 'one') { btn.hidden = true; return; }
    btn.hidden = false;
    const chal = ensureValidChallenger();
    const img = $('#rivalMiniImg'), lbl = $('#rivalBtnLabel');
    if (chal === null) {
      btn.classList.add('all-unlocked');
      if (img) img.hidden = true;
      if (lbl) lbl.textContent = L('allUnlockedPill')(CHARACTERS.length);
    } else {
      const rc = CHARACTERS[chal];
      btn.classList.remove('all-unlocked');
      if (img) { img.hidden = false; img.src = rc.portraitImage; img.alt = rc.name; }
      if (lbl) lbl.textContent = L('rivalPill')(charName(rc).toUpperCase());
    }
  }
  $('#rivalChallengeBtn')?.addEventListener('click', () => {
    if (state.starterPicking || state.mode !== 'one') return;
    const locked = getLockedIndices(state.p1);
    if (!locked.length) { tapSound(); showToast(L('allUnlockedPill')(CHARACTERS.length), 2200); return; }
    const curPos = locked.indexOf(state.challenger);
    state.challenger = locked[(curPos + 1) % locked.length];
    tapSound();
    updateCharacterPicker(false);
    const rc = CHARACTERS[state.challenger];
    sfx(`select-${rc.id}`, .85);
    showToast(L('lockedChallengeToast')(charName(rc)), 2300);
  });

  function updateCharacterPicker(withVoice = true) {
    if (!state.starterPicking) ensureValidDriver();
    const c = CHARACTERS[state.selected];
    if (!state.manualTrack) state.trackId = c.defaultTrack;
    const tr = getTrack();
    const card = $('#heroCard'); card.classList.add('switching');
    setTimeout(() => card.classList.remove('switching'), 170);
    card.classList.toggle('show-hero-train', Boolean(c.isNew || tr.id !== c.id));
    $('#heroNewBadge').hidden = !c.isNew;
    const tName = trackLabel(tr);
    $('#heroTrack').src = tr.trackImage; $('#heroTrack').alt = `${tName} track`;
    $('#heroName').textContent = charName(c).toUpperCase(); $('#heroTrackName').textContent = tName.toUpperCase();
    $('#trackBtnLabel').textContent = tName.toUpperCase();
    $('#heroTrain').src = c.trainImage; $('#heroTrain').alt = charName(c);
    const bs = BOOST_STYLES[c.boostType] || BOOST_STYLES.fire;
    $('#heroBoost').textContent = `${bs.icon} ${charBoost(c).toUpperCase()} • ${L('tip_' + (c.boostType || 'fire'))}`;
    if (state.starterPicking) {
      $('#selectKicker').textContent = L('starterKicker')(state.selected + 1, CHARACTERS.length);
      if ($('#selectTitle')) $('#selectTitle').textContent = L('starterTitle');
      if ($('#starterBanner')) $('#starterBanner').textContent = L('starterBanner');
      $('#oneGoLabel').textContent = L('starterGo');
    } else if (state.mode === 'one' || state.mode === 'free') {
      $('#selectKicker').textContent = `${state.mode === 'free' ? L('freePlayer') : L('onePlayer')} • 🔓 ${save.unlocked.length}/${CHARACTERS.length} ${L('trains')}`;
    }
    syncRivalPill();
    $('.select-backdrop').style.backgroundImage = `url("${tr.trackImage}")`;
    $('.engine-nameplate').style.background = `linear-gradient(100deg,${c.color},${c.dark})`;
    const chips = $$('.character-chip');
    chips.forEach((chip,i) => {
      const ch = CHARACTERS[i];
      const locked = !state.starterPicking && !isEngineUnlocked(ch.id);
      const isRival = !state.starterPicking && state.mode === 'one' && i === state.challenger && locked;
      chip.classList.toggle('selected', i === state.selected);
      chip.classList.toggle('is-locked', locked);
      chip.classList.toggle('is-rival', isRival);
      const badge = $('.lock-badge', chip);
      if (badge) badge.textContent = isRival ? '🎯' : '🔒';
      chip.setAttribute('aria-selected', i === state.selected);
    });
    chips[state.selected]?.scrollIntoView({ behavior: withVoice ? 'smooth' : 'auto', inline:'center', block:'nearest' });
    const trophyWrap = $('#heroTrophies'); trophyWrap.innerHTML = '';
    const wonCount = save.trophies[c.id] || 0;
    for (let i=0;i<5;i++) { const pip=document.createElement('i'); if(i < wonCount) pip.className='won'; trophyWrap.append(pip); }
    requestTrackPrefetch(c, tr); if (withVoice) sfx(`select-${c.id}`, .9);
  }
  function cycleTrack() {
    const idx = TRACKS.findIndex(t => t.id === state.trackId);
    state.trackId = TRACKS[(idx + 1) % TRACKS.length].id;
    state.manualTrack = true;
    tapSound();
    voJa(`track-${state.trackId}`, .88);
    if (state.mode === 'one') updateCharacterPicker(false);
    else updateTwoPlayerPicker(false);
  }
  $('#trackCycleBtn').addEventListener('click', cycleTrack);
  $('#twoTrackCycleBtn').addEventListener('click', cycleTrack);
  function syncRacePrefs() {
    const diff = DIFFICULTIES[save.racePrefs.difficulty] || DIFFICULTIES.normal;
    const laps = clamp(save.racePrefs.laps || 1, 1, 3);
    save.racePrefs.difficulty = diff.id; save.racePrefs.laps = laps;
    const lapLabel = `🏁 ${laps} ${laps === 1 ? L('lapWord') : L('lapsWord')}`;
    $('#diffCycleBtn').textContent = L('diff_' + diff.id);
    $('#lapCycleBtn').textContent = lapLabel;
    $('#twoLapCycleBtn').textContent = lapLabel;
  }
  $('#diffCycleBtn').addEventListener('click', () => {
    const i = DIFF_ORDER.indexOf(save.racePrefs.difficulty);
    save.racePrefs.difficulty = DIFF_ORDER[(i + 1) % DIFF_ORDER.length];
    storeSave(); syncRacePrefs(); tapSound();
  });
  function cycleLaps() {
    save.racePrefs.laps = (save.racePrefs.laps % 3) + 1;
    storeSave(); syncRacePrefs(); tapSound();
  }
  $('#lapCycleBtn').addEventListener('click', cycleLaps);
  $('#twoLapCycleBtn').addEventListener('click', cycleLaps);
  function getWeatherObj(id = save.settings.weather) { return WEATHERS[id] || WEATHERS.sunny; }
  function weatherName(w) {
    const lg = save.settings.lang;
    return (lg === 'ja' ? w.ja : (lg === 'en' ? w.en : w.vi)) || w.vi;
  }
  function syncWeatherUI() {
    const w = getWeatherObj();
    const label = `${w.icon} ${weatherName(w)}`;
    if ($('#weatherCycleBtn')) $('#weatherCycleBtn').textContent = label;
    if ($('#twoWeatherCycleBtn')) $('#twoWeatherCycleBtn').textContent = label;
    const btn = $('#weatherButton');
    if (btn) {
      btn.textContent = w.icon;
      btn.classList.remove('w-sunset', 'w-night', 'w-snow');
      if (w.id !== 'sunny') btn.classList.add('w-' + w.id);
      const msg = L('weatherMsg')(w.icon, weatherName(w));
      btn.setAttribute('aria-label', msg); btn.title = msg;
    }
  }
  function cycleWeather() {
    const i = WEATHER_ORDER.indexOf(save.settings.weather);
    save.settings.weather = WEATHER_ORDER[(i + 1) % WEATHER_ORDER.length];
    storeSave(); syncWeatherUI(); tapSound();
    if (race && state.currentScreen === 'raceScreen') {
      threeRace.applyWeather(save.settings.weather);
      const w = getWeatherObj();
      announce(L('weatherMsg')(w.icon, weatherName(w)), 1200);
    }
  }
  $('#weatherCycleBtn')?.addEventListener('click', cycleWeather);
  $('#twoWeatherCycleBtn')?.addEventListener('click', cycleWeather);
  $('#weatherButton')?.addEventListener('click', cycleWeather);
  function cycleSelected(delta) {
    if (state.starterPicking) {
      state.selected = (state.selected + delta + CHARACTERS.length) % CHARACTERS.length;
      state.manualTrack = false;
      tapSound(); updateCharacterPicker(true);
      return;
    }
    const pool = getUnlockedIndices();
    if (pool.length <= 1) {
      tapSound();
      showToast(L('onlyOneTrainToast'), 2400);
      return;
    }
    const pos = Math.max(0, pool.indexOf(state.selected));
    state.selected = pool[(pos + delta + pool.length) % pool.length];
    state.p1 = state.selected;
    state.manualTrack = false;
    tapSound(); updateCharacterPicker(true);
  }
  $('.prev-character').addEventListener('click', () => cycleSelected(-1));
  $('.next-character').addEventListener('click', () => cycleSelected(1));
  $('#onePlayerGo').addEventListener('click', () => {
    tapSound();
    if (state.starterPicking) {
      const chosen = CHARACTERS[state.selected];
      save.starterPicked = true;
      save.unlocked = [chosen.id];
      storeSave();
      state.starterPicking = false;
      state.p1 = state.selected;
      state.p2 = state.selected;
      state.challenger = null;
      ensureValidChallenger();
      updateStats();
      sfx('win', .85);
      setTimeout(() => sfx(chosen.whistle || 'whistle-thomas', .85), 250);
      showToast(L('starterChosenToast')(charName(chosen), CHARACTERS.length), 3600);
      const next = state.pendingMode;
      state.pendingMode = null;
      if (next) enterModeSelect(next);
      else showScreen('modeScreen');
      return;
    }
    state.p1 = state.selected;
    launchWithOptionalQuiz();
  });

  function updateTwoPlayerPicker(withVoice = false, player = 'p1') {
    const pool = getUnlockedIndices();
    if (pool.length === 1) {
      state.p1 = pool[0]; state.p2 = pool[0];
    } else if (pool.length > 1) {
      if (!pool.includes(state.p1)) state.p1 = pool[0];
      if (!pool.includes(state.p2) || state.p1 === state.p2) state.p2 = pool.find(i => i !== state.p1) ?? pool[0];
    } else if (state.p1 === state.p2) {
      state.p2 = (state.p2 + 1) % CHARACTERS.length;
    }
    const p1 = CHARACTERS[state.p1], p2 = CHARACTERS[state.p2];
    if (!state.manualTrack) state.trackId = p1.defaultTrack;
    const tr = getTrack();
    $('#p1Portrait').src = p1.portraitImage; $('#p1Portrait').alt = charName(p1); $('#p1Name').textContent = charName(p1).toUpperCase();
    $('#p2Portrait').src = p2.portraitImage; $('#p2Portrait').alt = charName(p2); $('#p2Name').textContent = charName(p2).toUpperCase();
    $('#twoTrackLabel').textContent = trackLabel(tr).toUpperCase();
    $('.select-backdrop').style.backgroundImage = `url("${tr.trackImage}")`;
    requestTrackPrefetch(p1, tr); if (withVoice) sfx(`select-${CHARACTERS[state[player]].id}`, .9);
  }
  function cyclePlayer(player, delta) {
    const pool = getUnlockedIndices();
    if (pool.length <= 1) {
      tapSound();
      showToast(L('onlyOneTrainToast'), 2400);
      return;
    }
    const other = player === 'p1' ? 'p2' : 'p1';
    if (pool.length === 2) {
      const tmp = state.p1; state.p1 = state.p2; state.p2 = tmp;
      tapSound(); updateTwoPlayerPicker(true, player);
      return;
    }
    let pos = Math.max(0, pool.indexOf(state[player]));
    do { pos = (pos + delta + pool.length) % pool.length; state[player] = pool[pos]; } while (state[player] === state[other]);
    tapSound(); updateTwoPlayerPicker(true, player);
  }
  $('.p1-prev').addEventListener('click', () => cyclePlayer('p1',-1));
  $('.p1-next').addEventListener('click', () => cyclePlayer('p1',1));
  $('.p2-prev').addEventListener('click', () => cyclePlayer('p2',-1));
  $('.p2-next').addEventListener('click', () => cyclePlayer('p2',1));
  $('#twoPlayerGo').addEventListener('click', () => { tapSound(); launchWithOptionalQuiz(); });

  /* Garage Upgrade & Decor Shop (2 Tabs) */
  let activeGarageTab = 'upgrades';
  function setGarageTab(tab) {
    activeGarageTab = tab === 'decor' ? 'decor' : 'upgrades';
    $('#tabUpgradesBtn')?.classList.toggle('active', activeGarageTab === 'upgrades');
    $('#tabDecorBtn')?.classList.toggle('active', activeGarageTab === 'decor');
    if ($('#garageList')) $('#garageList').hidden = activeGarageTab !== 'upgrades';
    if ($('#decorList')) $('#decorList').hidden = activeGarageTab !== 'decor';
    if (activeGarageTab === 'decor') renderDecor(); else renderGarage();
  }
  $('#tabUpgradesBtn')?.addEventListener('click', () => { tapSound(); setGarageTab('upgrades'); });
  $('#tabDecorBtn')?.addEventListener('click', () => { tapSound(); setGarageTab('decor'); });

  function renderDecor() {
    $('#garageCogs').textContent = save.cogs;
    const host = $('#decorList'); if (!host) return;
    host.innerHTML = '';
    const lg = save.settings.lang;
    const itemTitle = it => lg === 'ja' ? (it.ja || it.vi) : (lg === 'en' ? it.en : it.vi);
    const itemDesc  = it => lg === 'ja' ? (it.jaDesc || it.viDesc) : (lg === 'en' ? it.enDesc : it.viDesc);
    const sections = [
      { key:'smoke', ownedKey:'ownedSmoke', title:L('secSmoke'), items:DECOR_SHOP.smoke || [] },
      { key:'hat',   ownedKey:'ownedHat',   title:L('secHat'),   items:DECOR_SHOP.hat || [] },
      { key:'cargo', ownedKey:'ownedCargo', title:L('secCargo'), items:DECOR_SHOP.cargo || [] }
    ];
    sections.forEach(sec => {
      const wrap = document.createElement('div');
      wrap.className = 'decor-section';
      wrap.innerHTML = `<h3>${sec.title}</h3>`;
      const grid = document.createElement('div');
      grid.className = 'decor-grid';
      const owned = save.decor[sec.ownedKey] || [];
      sec.items.forEach(item => {
        const isOwned = owned.includes(item.id);
        const isEquipped = save.decor[sec.key] === item.id;
        const canBuy = save.cogs >= item.cost;
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'decor-card' + (isEquipped ? ' equipped' : (isOwned ? '' : ' locked' + (canBuy ? '' : ' cant-afford')));
        const tagTxt = isEquipped ? L('decorEquipped') : (isOwned ? L('decorEquip') : `⚙ ${item.cost}`);
        card.innerHTML = `<span class="d-ico">${item.icon}</span><span class="d-body"><strong>${itemTitle(item)}</strong><small>${itemDesc(item)}</small><span class="d-tag">${tagTxt}</span></span>`;
        card.addEventListener('click', () => {
          if (isEquipped) return;
          if (isOwned) {
            save.decor[sec.key] = item.id;
            storeSave(); tapSound(); renderDecor();
          } else if (save.cogs >= item.cost) {
            save.cogs -= item.cost;
            save.decor[sec.ownedKey].push(item.id);
            save.decor[sec.key] = item.id;
            storeSave(); updateStats(); renderDecor();
            sfx('sfx-upgrade', .88); vibrate([20, 20, 40]);
          }
        });
        grid.append(card);
      });
      wrap.append(grid);
      host.append(wrap);
    });
  }

  function renderGarage(highlightKey = null) {
    $('#garageCogs').textContent = save.cogs;
    const list = $('#garageList'); list.innerHTML = '';
    UPGRADE_CONFIG.forEach(u => {
      const lv = clamp(save.upgrades[u.key] || 1, 1, 5);
      const isMax = lv >= 5;
      const cost = isMax ? 0 : UPGRADE_COSTS[lv];
      const row = document.createElement('div');
      row.className = 'garage-row' + (highlightKey === u.key ? ' upgraded' : '');
      const pips = Array.from({ length: 5 }, (_, i) => `<i class="${i < lv ? 'filled' : ''}"></i>`).join('');
      const curText = u.fmt(u.values[lv - 1], lv - 1);
      const nextText = isMax ? L('maxed') : `→ ${u.fmt(u.values[lv], lv)}`;
      row.innerHTML = `<div class="garage-info"><strong>${L(`up_${u.key}_t`)} (Lv.${lv})</strong><small>${L(`up_${u.key}_d`)} • ${curText} ${nextText}</small><div class="level-pips">${pips}</div></div>`;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'garage-buy-btn' + (isMax ? ' maxed' : '');
      btn.textContent = isMax ? L('maxBtn') : `⚙ ${cost}`;
      btn.disabled = isMax || save.cogs < cost;
      btn.addEventListener('click', () => {
        if (isMax || save.cogs < cost) return;
        save.cogs -= cost;
        save.upgrades[u.key] = lv + 1;
        storeSave(); updateStats(); renderGarage(u.key);
        sfx('sfx-upgrade', .88); voJa(`upgrade-${u.key}`, .9); vibrate([20, 20, 40]);
      });
      row.append(btn);
      list.append(row);
    });
  }
  function openGarage() { tapSound(); setGarageTab(activeGarageTab); $('#garageModal').hidden = false; }
  $('#homeGarageBtn').addEventListener('click', openGarage);
  $$('.garage-open').forEach(b => b.addEventListener('click', openGarage));

  /* Language & 1-Tap Offline Pre-cacher */
  let offlineDownloading = false;
  let offlineLastState = { ready: false, done: 0, total: 0, mb: IS_MOBILE_GPU ? 34 : 42 };

  function applyLanguage() {
    document.documentElement.lang = save.settings.lang || 'vi';
    const set = (sel, key) => { const el = $(sel); if (el) el.textContent = L(key); };
    set('#bootStartLabel', 'bootStart');
    set('#homeEyebrow', 'homeEyebrow'); set('#homeTitle', 'homeTitle');
    set('#statCogsLabel', 'cogs'); set('#statTrophiesLabel', 'trophies'); set('#statRacesLabel', 'races'); set('#statTrainsLabel', 'trains');
    set('#homeGarageLabel', 'homeGarage');
    set('#freeModeTitle', 'freeModeTitle'); set('#freeModeSub', 'freeModeSub');
    set('#selectTitle', 'selectTitle'); set('#bestTrophiesLabel', 'bestTrophies');
    set('#oneGoLabel', state.mode === 'free' ? 'freeGo' : 'go'); set('#twoGoLabel', 'go');
    set('#p1Ribbon', 'p1Ribbon'); set('#p2Ribbon', 'p2Ribbon');
    set('#p1Hint', 'p1Hint'); set('#p2Hint', 'p2Hint');
    set('#loadingLabel', 'loading');
    $$('.tap-label').forEach(el => { el.textContent = L('tap'); });
    $$('.steam-label').forEach(el => { el.textContent = L('steam'); });
    $$('.stunt-label').forEach(el => { el.textContent = L('stuntBtn'); });
    set('#resTimeLabel', 'resTime'); set('#resCogsLabel', 'resCogs');
    set('#raceAgain', 'raceAgain'); set('#resultGarage', 'resGarage'); set('#resultHome', 'resHome');
    set('#settingsEyebrow', 'settingsEyebrow'); set('#settingsTitle', 'settingsTitle');
    set('#lblMusic', 'lblMusic'); set('#lblSound', 'lblSound'); set('#lblMotion', 'lblMotion');
    set('#lblFastStart', 'lblFastStart'); set('#lblQuizToggle', 'lblQuizToggle');
    set('#lblLang', 'lblLang'); set('#langToggleBtn', 'langBtn');
    const curLang = ['vi', 'ja', 'en'].includes(save.settings.lang) ? save.settings.lang : 'vi';
    $$('#langGroup button').forEach(b => b.classList.toggle('active', b.dataset.lang === curLang));
    set('#fullscreenButton', 'fullscreen'); set('#aboutCopy', 'aboutCopy');
    set('#offlineTitle', 'offlineTitle');
    set('#garageEyebrow', 'garageEyebrow'); set('#garageTitle', 'garageTitle');
    set('#tabUpgradesBtn', 'tabUpgrades'); set('#tabDecorBtn', 'tabDecor');
    set('#garageBalLabel', 'garageBal'); set('#garageHint', 'garageHint');
    set('#pauseEyebrow', 'pauseEyebrow'); set('#pauseTitle', 'pauseTitle');
    set('#resumeButton', 'resume'); set('#finishFreeButton', 'finishFreeBtn'); set('#restartButton', 'restart'); set('#quitRaceButton', 'quit');
    set('#quizTitle', 'quizTitle'); set('#quizSub', 'quizSub'); set('#quizBackBtn', 'quizBack');
    set('#rotateTitle', 'rotateTitle'); set('#rotateSub', 'rotateSub');
    if (state.mode === 'two') $('#selectKicker').textContent = L('twoPlayers');
    syncRacePrefs();
    syncWeatherUI();
    updateCharacterPicker(false);
    updateTwoPlayerPicker(false);
    renderOfflineUI();
    syncCameraButton();
    syncParentUI();
    if (!$('#garageModal').hidden) { if (activeGarageTab === 'decor') renderDecor(); else renderGarage(); }
  }

  function syncCameraButton() {
    const btn = $('#cameraButton'); if (!btn) return;
    const isWide = save.settings.cameraMode === 'wide';
    btn.classList.toggle('is-wide', isWide);
    const label = L(isWide ? 'camWide' : 'camChase');
    btn.setAttribute('aria-label', label);
    btn.title = label;
  }
  function toggleCameraMode() {
    save.settings.cameraMode = save.settings.cameraMode === 'wide' ? 'chase' : 'wide';
    storeSave(); syncCameraButton(); tapSound();
    if (race && state.currentScreen === 'raceScreen') announce(L(save.settings.cameraMode === 'wide' ? 'camWide' : 'camChase'), 1100);
  }
  $('#cameraButton')?.addEventListener('click', toggleCameraMode);

  function renderOfflineUI() {
    const s = offlineLastState;
    const pct = s.total ? Math.round((s.done / s.total) * 100) : 0;
    const bar = $('#offlineProgressBar'), txt = $('#offlineStatusText'), btn = $('#offlineDownloadBtn'), homeBtn = $('#homeOfflineBtn'), homeLbl = $('#homeOfflineLabel');
    if (bar) bar.style.width = `${pct}%`;
    if (homeBtn) homeBtn.classList.toggle('ready', s.ready);
    if (homeLbl) homeLbl.textContent = s.ready ? L('offlineReadyBtn') : (offlineDownloading ? `📥 ${pct}%` : L('offlineBtn'));
    if (!txt || !btn) return;
    if (typeof caches === 'undefined' || !location.protocol.startsWith('http')) {
      txt.textContent = L('offlineLocalOnly');
      if (bar) bar.style.width = '100%';
      btn.textContent = L('offlineDoneBtn'); btn.disabled = true;
      return;
    }
    if (offlineDownloading) {
      txt.textContent = L('offlineDownloading')(s.done, s.total, pct);
      btn.textContent = `⏳ ${pct}%`; btn.disabled = true;
    } else if (s.ready && s.total > 0) {
      txt.textContent = L('offlineReadyText')(s.total);
      btn.textContent = L('offlineDoneBtn'); btn.disabled = true;
    } else if (s.total > 0) {
      txt.textContent = L('offlineStatus')(s.done, s.total, s.mb);
      btn.textContent = s.done > 15 ? L('offlineRetryBtn') : L('offlineDownloadBtn');
      btn.disabled = false;
    } else {
      txt.textContent = L('offlineChecking');
      btn.textContent = L('offlineDownloadBtn'); btn.disabled = false;
    }
  }

  async function getOfflineManifestUrls() {
    const res = await fetch('assets/offline-manifest.json');
    if (!res.ok) throw new Error('manifest unavailable');
    const data = await res.json();
    const urls = [...(data.common || []), ...(IS_MOBILE_GPU ? (data.mobile || []) : (data.desktop || []))];
    return { cacheName: data.version || OFFLINE_CACHE_NAME, urls };
  }

  async function checkOfflineStatus() {
    if (typeof caches === 'undefined' || !location.protocol.startsWith('http')) { renderOfflineUI(); return; }
    try {
      const { cacheName, urls } = await getOfflineManifestUrls();
      const cache = await caches.open(cacheName);
      const keys = await cache.keys();
      const cachedSet = new Set(keys.map(r => new URL(r.url).pathname));
      let done = 0;
      urls.forEach(u => {
        const p = new URL(u, location.href).pathname;
        if (cachedSet.has(p)) done++;
      });
      offlineLastState = { ready: done >= urls.length, done, total: urls.length, mb: IS_MOBILE_GPU ? 34 : 42 };
      renderOfflineUI();
    } catch (_) { renderOfflineUI(); }
  }

  async function downloadAllOffline() {
    if (offlineDownloading || typeof caches === 'undefined' || !location.protocol.startsWith('http')) return;
    offlineDownloading = true; renderOfflineUI();
    try {
      const { cacheName, urls } = await getOfflineManifestUrls();
      const cache = await caches.open(cacheName);
      const keys = await cache.keys();
      const cachedSet = new Set(keys.map(r => new URL(r.url).pathname));
      const missing = [];
      let done = 0;
      urls.forEach(u => {
        const p = new URL(u, location.href).pathname;
        if (cachedSet.has(p)) done++;
        else missing.push(u);
      });
      offlineLastState = { ready: false, done, total: urls.length, mb: IS_MOBILE_GPU ? 34 : 42 };
      renderOfflineUI();
      const BATCH = 8;
      for (let i = 0; i < missing.length; i += BATCH) {
        const slice = missing.slice(i, i + BATCH);
        await Promise.all(slice.map(async u => {
          try {
            const resp = await fetch(u, { cache: 'no-cache' });
            if (resp.ok) { await cache.put(new Request(u), resp); done++; }
          } catch (_) {}
        }));
        offlineLastState.done = done;
        renderOfflineUI();
      }
      offlineLastState.ready = done >= urls.length;
      if (offlineLastState.ready) { sfx('sfx-upgrade', .85); vibrate([25, 25, 45]); }
    } catch (_) {}
    offlineDownloading = false;
    renderOfflineUI();
  }

  $('#offlineDownloadBtn').addEventListener('click', () => { tapSound(); downloadAllOffline(); });
  $('#homeOfflineBtn').addEventListener('click', () => {
    tapSound(); openModal('settingsModal');
    if (!offlineLastState.ready && !offlineDownloading) downloadAllOffline();
  });

  /* Parent 5-Race Study Break (1-Hour Auto-Unlock) & Editable 4-Digit PIN */
  let breakPinBuffer = '';
  let breakAutoTimer = 0;
  let breakTickInterval = 0;
  let toastTimer = 0;
  let parentAdminUnlocked = false;

  function showToast(text, duration = 2800) {
    const el = $('#kuriToast'); if (!el) return;
    clearTimeout(toastTimer);
    el.textContent = text;
    el.classList.add('show');
    toastTimer = setTimeout(() => el.classList.remove('show'), duration);
  }
  function formatCountdown(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    return h > 0 ? `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}` : `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }
  function clearBreakTimer() {
    if (breakTickInterval) { clearInterval(breakTickInterval); breakTickInterval = 0; }
  }
  function autoUnlockBreak(announceUnlock = false) {
    clearBreakTimer();
    const pl = save.parentLock;
    pl.locked = false; pl.lockedUntil = 0; pl.racesPlayed = 0;
    storeSave(); updateStats(); syncParentUI();
    const modal = $('#breakModal');
    if (modal && !modal.hidden) {
      modal.hidden = true;
      resumeMusic();
      if (announceUnlock) {
        sfx('sfx-upgrade', .82); vibrate([20, 20, 40]);
        showToast(L('autoUnlockToast')(pl.limit), 3200);
      }
    }
  }
  function isBreakLocked() {
    const pl = save.parentLock;
    if (!pl || !pl.enabled) return false;
    if (pl.locked) {
      if (pl.lockedUntil > 0 && Date.now() >= pl.lockedUntil) {
        autoUnlockBreak(false);
        return false;
      }
      if (!pl.lockedUntil) {
        pl.lockedUntil = Date.now() + (pl.lockMinutes || 60) * 60000;
        storeSave();
      }
      return true;
    }
    if (pl.racesPlayed >= pl.limit) {
      pl.locked = true;
      pl.lockedUntil = Date.now() + (pl.lockMinutes || 60) * 60000;
      storeSave();
      return true;
    }
    return false;
  }
  function updateBreakCountdownUI() {
    const pl = save.parentLock;
    if (!pl.locked) { clearBreakTimer(); return; }
    const rem = (pl.lockedUntil || 0) - Date.now();
    if (rem <= 0) { autoUnlockBreak(true); return; }
    const el = $('#breakTimer');
    if (el) el.textContent = L('breakTimer')(formatCountdown(rem));
  }
  function renderBreakPinDots() {
    const dots = $$('#breakPinDots i');
    dots.forEach((d, idx) => d.classList.toggle('filled', idx < breakPinBuffer.length));
  }
  function syncParentUI() {
    const pl = save.parentLock;
    const setTxt = (sel, txt) => { const el = $(sel); if (el) el.textContent = txt; };
    setTxt('#breakEyebrow', L('breakEyebrow'));
    setTxt('#breakTitle', L('breakTitle'));
    setTxt('#breakMessage', L('breakMsg')(pl.limit));
    setTxt('#breakBonus', L('breakBonus'));
    setTxt('#breakPinPrompt', L('breakPinPrompt'));
    const rem = Math.max(0, (pl.lockedUntil || (Date.now() + (pl.lockMinutes || 60) * 60000)) - Date.now());
    setTxt('#breakTimer', L('breakTimer')(formatCountdown(rem)));
    const pinArea = $('#breakPinArea');
    setTxt('#breakUnlockToggle', pinArea && !pinArea.hidden ? L('breakHidePinBtn') : L('breakUnlockBtn'));
    const streakEl = $('#breakStreak');
    if (streakEl) {
      streakEl.hidden = !pl.studyCount;
      streakEl.textContent = L('breakStreak')(pl.studyCount);
    }
    setTxt('#parentTitle', L('parentTitle')(pl.limit));
    setTxt('#parentStatusText', L('parentStatus')(Math.min(pl.racesPlayed, pl.limit), pl.limit, pl.enabled));
    const vIn = $('#parentVerifyInput'); if (vIn) vIn.placeholder = L('parentVerifyPh');
    setTxt('#parentVerifyBtn', L('parentVerifyBtn'));
    setTxt('#lblParentLimit', L('lblParentLimit'));
    setTxt('#lblRaceLimit', L('lblRaceLimit'));
    setTxt('#lblLockDuration', L('lblLockDuration'));
    setTxt('#raceLimitCycleBtn', L('raceLimitPill')(pl.limit));
    setTxt('#lockDurationCycleBtn', L('lockDurPill')(pl.lockMinutes || 60));
    const nIn = $('#newPinInput'); if (nIn) nIn.placeholder = L('newPinPh');
    setTxt('#savePinBtn', L('savePinBtn'));
    setTxt('#resetQuotaBtn', L('resetQuotaBtn')(pl.limit));
    setTxt('#resetUnlocksBtn', L('resetUnlocksBtn'));
    setTxt('#unlockAllBtn', L('unlockAllBtn')(CHARACTERS.length));
    setTxt('#lblMathRange', L('lblMathRange'));
    setTxt('#saveMathRangeBtn', L('saveMathRangeBtn'));
    setTxt('#lblMathTerms', L('lblMathTerms'));
    setTxt('#mathTerms2', L('mathTerms2'));
    setTxt('#mathTerms3', L('mathTerms3'));
    setTxt('#mathTermsMix', L('mathTermsMix'));
    const mLo = save.settings.mathMin ?? 1, mHi = save.settings.mathMax ?? 50;
    const mTerms = String(save.settings.mathTerms || '2');
    setTxt('#mathRangePreview', `${mLo} – ${mHi}`);
    if ($('#mathMinInput')) $('#mathMinInput').value = String(mLo);
    if ($('#mathMaxInput')) $('#mathMaxInput').value = String(mHi);
    $$('#mathPresets button').forEach(b => {
      b.classList.toggle('active', Number(b.dataset.min) === mLo && Number(b.dataset.max) === mHi);
    });
    $$('#mathTermsGroup button').forEach(b => {
      b.classList.toggle('active', b.dataset.terms === mTerms);
    });
    const curMul = normalizeSpeedMul(save.settings.raceSpeedMul) ?? DEFAULT_SPEED_MUL;
    const fmtMul = formatSpeedMul(curMul);
    setTxt('#lblRaceSpeedLocked', L('lblRaceSpeedLocked'));
    setTxt('#speedLockedValue', fmtMul);
    if ($('#speedLockedRow')) $('#speedLockedRow').hidden = parentAdminUnlocked;
    setTxt('#lblRaceSpeed', L('lblRaceSpeed'));
    setTxt('#raceSpeedPreview', fmtMul);
    setTxt('#saveRaceSpeedBtn', L('saveRaceSpeedBtn'));
    const spIn = $('#raceSpeedInput');
    if (spIn) {
      spIn.placeholder = L('speedInputPh');
      if (document.activeElement !== spIn) spIn.value = curMul.toFixed(2);
    }
    $$('#raceSpeedPresets button').forEach(b => {
      b.classList.toggle('active', Math.abs(Number(b.dataset.mul) - curMul) < 0.004);
    });
    const tog = $('#parentLockToggle'); if (tog) tog.checked = Boolean(pl.enabled);
  }
  function openBreakModal() {
    if (!isBreakLocked()) return;
    clearTimeout(breakAutoTimer);
    breakPinBuffer = '';
    const pinArea = $('#breakPinArea'), card = $('#breakCard');
    if (pinArea) pinArea.hidden = true;
    if (card) card.classList.remove('pin-open');
    const fb = $('#breakPinFeedback'); if (fb) fb.textContent = '';
    renderBreakPinDots();
    syncParentUI();
    pauseMusic();
    const modal = $('#breakModal'); if (modal) modal.hidden = false;
    clearBreakTimer();
    updateBreakCountdownUI();
    breakTickInterval = setInterval(updateBreakCountdownUI, 500);
  }
  function submitBreakPin() {
    if (breakPinBuffer === save.parentLock.pin) {
      clearBreakTimer();
      save.parentLock.racesPlayed = 0;
      save.parentLock.locked = false;
      save.parentLock.lockedUntil = 0;
      save.parentLock.studyCount = (save.parentLock.studyCount || 0) + 1;
      save.cogs += 5;
      storeSave(); updateStats(); syncParentUI();
      breakPinBuffer = ''; renderBreakPinDots();
      $('#breakModal').hidden = true;
      sfx('win', .88); vibrate([25, 20, 45]);
      resumeMusic();
      showToast(L('pinUnlockToast')(save.parentLock.limit), 3400);
    } else {
      const fb = $('#breakPinFeedback'), dots = $('#breakPinDots');
      if (fb) fb.textContent = L('pinWrong');
      if (dots) { dots.classList.remove('shake'); void dots.offsetWidth; dots.classList.add('shake'); }
      vibrate([35, 25, 35]);
      setTimeout(() => { breakPinBuffer = ''; renderBreakPinDots(); }, 380);
    }
  }
  function pushBreakPinDigit(d) {
    if ($('#breakModal').hidden || $('#breakPinArea').hidden || breakPinBuffer.length >= 4) return;
    breakPinBuffer += String(d);
    const fb = $('#breakPinFeedback'); if (fb) fb.textContent = '';
    renderBreakPinDots();
    tapSound();
    if (breakPinBuffer.length === 4) setTimeout(submitBreakPin, 110);
  }
  $('#breakUnlockToggle')?.addEventListener('click', () => {
    tapSound();
    const pinArea = $('#breakPinArea'), card = $('#breakCard');
    const show = pinArea.hidden;
    pinArea.hidden = !show;
    card?.classList.toggle('pin-open', show);
    breakPinBuffer = ''; renderBreakPinDots();
    const fb = $('#breakPinFeedback'); if (fb) fb.textContent = '';
    syncParentUI();
  });
  $('#breakPinPad')?.addEventListener('click', e => {
    const btn = e.target.closest('button'); if (!btn) return;
    if (btn.dataset.digit !== undefined) pushBreakPinDigit(btn.dataset.digit);
    else if (btn.dataset.act === 'back') { tapSound(); breakPinBuffer = breakPinBuffer.slice(0, -1); renderBreakPinDots(); }
    else if (btn.dataset.act === 'clear') { tapSound(); breakPinBuffer = ''; renderBreakPinDots(); const fb = $('#breakPinFeedback'); if (fb) fb.textContent = ''; }
  });
  window.addEventListener('keydown', e => {
    if ($('#breakModal')?.hidden || $('#breakPinArea')?.hidden) return;
    if (/^Digit[0-9]$/.test(e.code) || /^Numpad[0-9]$/.test(e.code)) { e.preventDefault(); pushBreakPinDigit(e.key); }
    else if (e.code === 'Backspace') { e.preventDefault(); breakPinBuffer = breakPinBuffer.slice(0, -1); renderBreakPinDots(); }
    else if (e.code === 'Escape') { e.preventDefault(); breakPinBuffer = ''; renderBreakPinDots(); }
  });
  function lockParentAdmin() {
    parentAdminUnlocked = false;
    const gate = $('#parentGateRow'), admin = $('#parentAdminArea');
    if (gate) gate.hidden = false;
    if (admin) admin.hidden = true;
    if ($('#parentVerifyInput')) $('#parentVerifyInput').value = '';
    if ($('#newPinInput')) $('#newPinInput').value = '';
    if ($('#parentVerifyMsg')) { $('#parentVerifyMsg').textContent = ''; $('#parentVerifyMsg').classList.remove('ok'); }
    if ($('#parentAdminMsg')) { $('#parentAdminMsg').textContent = ''; $('#parentAdminMsg').classList.remove('ok'); }
    syncParentUI();
  }
  function verifyParentSettings() {
    const raw = ($('#parentVerifyInput')?.value || '').trim();
    const msg = $('#parentVerifyMsg');
    if (raw === save.parentLock.pin) {
      parentAdminUnlocked = true;
      $('#parentGateRow').hidden = true;
      $('#parentAdminArea').hidden = false;
      if (msg) msg.textContent = '';
      tapSound(); syncParentUI();
    } else {
      if (msg) { msg.textContent = L('pinWrong'); msg.classList.remove('ok'); }
      vibrate([30, 20, 30]);
      if ($('#parentVerifyInput')) { $('#parentVerifyInput').value = ''; $('#parentVerifyInput').focus(); }
    }
  }
  $('#parentVerifyBtn')?.addEventListener('click', verifyParentSettings);
  $('#parentVerifyInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') verifyParentSettings(); });
  $('#parentLockToggle')?.addEventListener('change', e => {
    if (!parentAdminUnlocked) return;
    save.parentLock.enabled = e.target.checked;
    if (!save.parentLock.enabled) { save.parentLock.locked = false; save.parentLock.lockedUntil = 0; clearBreakTimer(); }
    else if (save.parentLock.racesPlayed >= save.parentLock.limit) {
      save.parentLock.locked = true;
      save.parentLock.lockedUntil = Date.now() + (save.parentLock.lockMinutes || 60) * 60000;
    }
    storeSave(); updateStats(); syncParentUI(); tapSound();
  });
  $('#raceLimitCycleBtn')?.addEventListener('click', () => {
    if (!parentAdminUnlocked) return;
    const idx = RACE_LIMIT_OPTIONS.indexOf(save.parentLock.limit);
    save.parentLock.limit = RACE_LIMIT_OPTIONS[(idx + 1) % RACE_LIMIT_OPTIONS.length];
    const shouldLock = Boolean(save.parentLock.enabled && save.parentLock.racesPlayed >= save.parentLock.limit);
    save.parentLock.locked = shouldLock;
    save.parentLock.lockedUntil = shouldLock ? (save.parentLock.lockedUntil || Date.now() + (save.parentLock.lockMinutes || 60) * 60000) : 0;
    storeSave(); updateStats(); syncParentUI(); tapSound();
  });
  $('#lockDurationCycleBtn')?.addEventListener('click', () => {
    if (!parentAdminUnlocked) return;
    const idx = LOCK_DURATION_OPTIONS.indexOf(save.parentLock.lockMinutes || 60);
    save.parentLock.lockMinutes = LOCK_DURATION_OPTIONS[(idx + 1) % LOCK_DURATION_OPTIONS.length];
    if (save.parentLock.locked) save.parentLock.lockedUntil = Date.now() + save.parentLock.lockMinutes * 60000;
    storeSave(); syncParentUI(); tapSound();
  });
  $('#savePinBtn')?.addEventListener('click', () => {
    if (!parentAdminUnlocked) return;
    const nextPin = ($('#newPinInput')?.value || '').trim();
    const msg = $('#parentAdminMsg');
    if (!/^\d{4}$/.test(nextPin)) {
      if (msg) { msg.textContent = L('pinFormatErr'); msg.classList.remove('ok'); }
      return;
    }
    save.parentLock.pin = nextPin;
    storeSave(); syncParentUI();
    if ($('#newPinInput')) $('#newPinInput').value = '';
    if (msg) { msg.textContent = L('pinSavedOk'); msg.classList.add('ok'); }
    sfx('sfx-upgrade', .82);
  });
  $('#resetQuotaBtn')?.addEventListener('click', () => {
    if (!parentAdminUnlocked) return;
    clearBreakTimer();
    save.parentLock.racesPlayed = 0;
    save.parentLock.locked = false;
    save.parentLock.lockedUntil = 0;
    storeSave(); updateStats(); syncParentUI();
    const msg = $('#parentAdminMsg');
    if (msg) { msg.textContent = L('quotaResetOk'); msg.classList.add('ok'); }
    sfx('sfx-upgrade', .82);
  });
  $('#resetUnlocksBtn')?.addEventListener('click', () => {
    if (!parentAdminUnlocked) return;
    save.starterPicked = false;
    save.unlocked = [];
    state.selected = 0; state.p1 = 0; state.p2 = 0; state.challenger = null;
    storeSave(); updateStats(); syncParentUI();
    closeModal('settingsModal');
    openStarterPicker(null);
    showToast(L('resetUnlocksOk'), 3000);
    sfx('sfx-upgrade', .82);
  });
  $('#unlockAllBtn')?.addEventListener('click', () => {
    if (!parentAdminUnlocked) return;
    save.starterPicked = true;
    save.unlocked = CHARACTERS.map(c => c.id);
    state.challenger = null;
    storeSave(); updateStats(); syncParentUI(); updateCharacterPicker(false); updateTwoPlayerPicker(false);
    const msg = $('#parentAdminMsg');
    if (msg) { msg.textContent = L('unlockAllOk')(CHARACTERS.length); msg.classList.add('ok'); }
    sfx('win', .88);
  });

  /* Settings */
  function syncSettings() {
    $('#musicToggle').checked = save.settings.music;
    $('#soundToggle').checked = save.settings.sound;
    $('#motionToggle').checked = save.settings.motion;
    $('#fastStartToggle').checked = save.settings.fastStart !== false;
    if ($('#quizToggle')) $('#quizToggle').checked = save.settings.quizEnabled !== false;
    document.body.classList.toggle('no-motion', !save.settings.motion);
    syncParentUI();
  }
  function openModal(id) { syncSettings(); if (id === 'settingsModal') { lockParentAdmin(); checkOfflineStatus(); } $('#'+id).hidden = false; }
  function closeModal(id) { if (id === 'settingsModal') lockParentAdmin(); $('#'+id).hidden = true; }
  $$('.settings-open').forEach(b => b.addEventListener('click', () => { tapSound(); openModal('settingsModal'); }));
  $$('.modal-close').forEach(b => b.addEventListener('click', () => { tapSound(); closeModal(b.dataset.close); }));
  $('#musicToggle').addEventListener('change', e => { save.settings.music=e.target.checked; storeSave(); if(e.target.checked) resumeMusic(); else pauseMusic(); });
  $('#soundToggle').addEventListener('change', e => { save.settings.sound=e.target.checked; storeSave(); if(e.target.checked) tapSound(); });
  $('#motionToggle').addEventListener('change', e => { save.settings.motion=e.target.checked; document.body.classList.toggle('no-motion',!e.target.checked); storeSave(); });
  $('#fastStartToggle').addEventListener('change', e => { save.settings.fastStart=e.target.checked; storeSave(); tapSound(); });
  $('#speedLockedRow')?.addEventListener('click', () => {
    if (parentAdminUnlocked) return;
    const msg = $('#parentVerifyMsg');
    if (msg) { msg.textContent = L('speedPinReq'); msg.classList.remove('ok'); }
    showToast(L('speedPinReq'), 2500);
    vibrate([25, 18, 25]);
    $('#parentVerifyInput')?.focus();
  });
  function applyRaceSpeedMul(rawVal) {
    if (!parentAdminUnlocked) return;
    const msg = $('#parentAdminMsg');
    const parsed = normalizeSpeedMul(rawVal);
    if (parsed === null) {
      if (msg) { msg.textContent = L('speedRangeErr'); msg.classList.remove('ok'); }
      vibrate([25, 18, 25]);
      return;
    }
    save.settings.raceSpeedMul = parsed;
    save.settings.speedPinMigrated = true;
    if ($('#raceSpeedInput')) $('#raceSpeedInput').value = parsed.toFixed(2);
    storeSave(); syncParentUI();
    if (msg) { msg.textContent = L('speedSavedOk')(formatSpeedMul(parsed)); msg.classList.add('ok'); }
    sfx('sfx-upgrade', .82);
  }
  $('#saveRaceSpeedBtn')?.addEventListener('click', () => applyRaceSpeedMul($('#raceSpeedInput')?.value));
  $('#raceSpeedInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') applyRaceSpeedMul($('#raceSpeedInput')?.value); });
  $('#raceSpeedPresets')?.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    applyRaceSpeedMul(b.dataset.mul);
  });
  $('#quizToggle')?.addEventListener('change', e => { if (!parentAdminUnlocked) return; save.settings.quizEnabled=e.target.checked; storeSave(); tapSound(); });
  function applyMathRange(rawMin, rawMax) {
    if (!parentAdminUnlocked) return;
    const msg = $('#parentAdminMsg');
    if (String(rawMin).trim() === '' || String(rawMax).trim() === '' || Number.isNaN(Number(rawMin)) || Number.isNaN(Number(rawMax))) {
      if (msg) { msg.textContent = L('mathRangeErr'); msg.classList.remove('ok'); }
      return;
    }
    const [lo, hi] = typeof LAB.normalizeMathRange === 'function' ? LAB.normalizeMathRange(rawMin, rawMax) : [1, 50];
    save.settings.mathMin = lo; save.settings.mathMax = hi;
    storeSave(); syncParentUI();
    if (msg) { msg.textContent = L('mathRangeSavedOk')(lo, hi); msg.classList.add('ok'); }
    sfx('sfx-upgrade', .82);
  }
  $('#saveMathRangeBtn')?.addEventListener('click', () => applyMathRange($('#mathMinInput')?.value, $('#mathMaxInput')?.value));
  $('#mathMinInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') applyMathRange($('#mathMinInput')?.value, $('#mathMaxInput')?.value); });
  $('#mathMaxInput')?.addEventListener('keydown', e => { if (e.key === 'Enter') applyMathRange($('#mathMinInput')?.value, $('#mathMaxInput')?.value); });
  $('#mathPresets')?.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !parentAdminUnlocked) return;
    applyMathRange(b.dataset.min, b.dataset.max);
  });
  $('#mathTermsGroup')?.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !parentAdminUnlocked) return;
    const t = ['2', '3', 'mix'].includes(b.dataset.terms) ? b.dataset.terms : '2';
    save.settings.mathTerms = t;
    storeSave(); syncParentUI();
    const msg = $('#parentAdminMsg');
    if (msg) { msg.textContent = L('mathTermsSavedOk')(t); msg.classList.add('ok'); }
    sfx('sfx-upgrade', .82);
  });

  /* Mandatory 2-Step Pre-Race Quiz: Step 1 (Typed Math) + Step 2 (400 Vietnamese Pictures, always Vietnamese!). Wrong -> new question! */
  let activeQuiz = null, quizMathBuf = '', quizBusy = false, quizStep = 0, quizToken = 0, quizReturnPause = false;
  function launchWithOptionalQuiz(fromPause = false) {
    if (isBreakLocked()) { openBreakModal(); return; }
    if (!save.settings.quizEnabled || typeof LAB.generateMathQuestion !== 'function' || typeof LAB.generateVietnamesePictureQuestion !== 'function') {
      startRace(false);
      return;
    }
    quizReturnPause = fromPause;
    openStartupQuiz(1);
  }
  function syncQuizStepPills() {
    const sm = $('#qStepMath'), sv = $('#qStepVi');
    if (sm) {
      sm.className = 'q-step ' + (quizStep > 1 ? 'done' : 'active');
      sm.textContent = quizStep > 1 ? L('qStepMathDone') : L('qStepMath');
    }
    if (sv) {
      sv.className = 'q-step ' + (quizStep === 2 ? 'active' : (quizStep > 2 ? 'done' : ''));
      sv.textContent = quizStep > 2 ? L('qStepViDone') : L('qStepVi');
    }
  }
  function openStartupQuiz(step = 1, prevExpr = null) {
    quizToken++;
    quizStep = step;
    quizMathBuf = '';
    quizBusy = false;
    syncQuizStepPills();
    const fb = $('#quizFeedback'); if (fb) { fb.textContent = ''; fb.classList.remove('ok'); }
    const promptBox = $('#quizPromptBox');
    const mathWrap = $('#quizMathPadWrap'), choiceWrap = $('#quizChoicesWrap');
    if (step === 1) {
      const mLo = save.settings.mathMin ?? 1, mHi = save.settings.mathMax ?? 50, mTerms = String(save.settings.mathTerms || '2');
      let q = LAB.generateMathQuestion(mLo, mHi, mTerms);
      for (let i = 0; i < 6 && prevExpr && q.expr === prevExpr; i++) q = LAB.generateMathQuestion(mLo, mHi, mTerms);
      activeQuiz = q;
      $('#quizKindBadge').textContent = L('quizMathBadge')(q.min ?? mLo, q.max ?? mHi, q.terms || 2);
      promptBox.innerHTML = `<span class="q-ico">🧮</span>${activeQuiz.expr} = ?`;
      $('#quizMathExpr').textContent = `${activeQuiz.expr} =`;
      $('.math-answer-box')?.classList.toggle('is-3term', activeQuiz.terms === 3);
      $('#quizMathValue').textContent = '?';
      mathWrap.hidden = false; choiceWrap.hidden = true;
    } else {
      activeQuiz = LAB.generateVietnamesePictureQuestion();
      $('#quizKindBadge').textContent = L('quizViBadge')(activeQuiz.tag);
      promptBox.innerHTML = `<span class="q-ico">${activeQuiz.icon || '🎓'}</span>${activeQuiz.q}`;
      mathWrap.hidden = true; choiceWrap.hidden = false; choiceWrap.innerHTML = '';
      choiceWrap.classList.remove('icon-grid');
      const letters = ['A', 'B', 'C', 'D'];
      activeQuiz.choices.forEach((choice, idx) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'quiz-choice-btn'; b.dataset.idx = idx;
        b.textContent = `${letters[idx]}. ${choice}`;
        b.addEventListener('click', () => resolveChoiceQuiz(idx, b));
        choiceWrap.append(b);
      });
    }
    $('#quizModal').hidden = false;
  }
  function handleQuizResult(won) {
    if (quizBusy || !activeQuiz) return;
    quizBusy = true;
    const tok = quizToken;
    const fb = $('#quizFeedback');
    if (quizStep === 1) {
      if (won) {
        save.cogs += 1; storeSave(); updateStats();
        quizStep = 2; syncQuizStepPills();
        if (fb) { fb.textContent = L('quizMathRight'); fb.classList.add('ok'); }
        sfx('sfx-cog', .82); vibrate([20, 15, 25]);
        setTimeout(() => { if (quizToken === tok && !$('#quizModal').hidden) openStartupQuiz(2); }, 820);
      } else {
        const prevExpr = activeQuiz.expr, ans = activeQuiz.answer;
        if (fb) { fb.textContent = L('quizMathWrong')(prevExpr, ans); fb.classList.remove('ok'); }
        const box = $('.math-answer-box');
        if (box) { box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake'); }
        vibrate([30, 20, 30]);
        setTimeout(() => { if (quizToken === tok && !$('#quizModal').hidden) openStartupQuiz(1, prevExpr); }, 1350);
      }
    } else {
      if (won) {
        save.cogs += 1; storeSave(); updateStats();
        quizStep = 3; syncQuizStepPills();
        if (fb) { fb.textContent = L('quizViRight'); fb.classList.add('ok'); }
        sfx('sfx-upgrade', .88); vibrate([25, 18, 40]);
        setTimeout(() => {
          if (quizToken !== tok) return;
          $('#quizModal').hidden = true; activeQuiz = null; quizBusy = false; quizReturnPause = false;
          startRace(true);
        }, 900);
      } else {
        const rightText = activeQuiz.choices[activeQuiz.ans];
        if (fb) { fb.textContent = L('quizViWrong')(rightText); fb.classList.remove('ok'); }
        vibrate([30, 20, 30]);
        setTimeout(() => { if (quizToken === tok && !$('#quizModal').hidden) openStartupQuiz(2); }, 1350);
      }
    }
  }
  function resolveChoiceQuiz(idx, btnEl) {
    if (quizBusy || !activeQuiz || activeQuiz.kind === 'math') return;
    const right = idx === activeQuiz.ans;
    btnEl.classList.add(right ? 'right' : 'wrong');
    if (!right) $(`.quiz-choice-btn[data-idx="${activeQuiz.ans}"]`)?.classList.add('right');
    handleQuizResult(right);
  }
  function pushQuizDigit(d) {
    if (quizBusy || !activeQuiz || activeQuiz.kind !== 'math' || quizMathBuf.length >= 4) return;
    quizMathBuf += String(d);
    $('#quizMathValue').textContent = quizMathBuf;
    tapSound();
  }
  function submitQuizMath() {
    if (quizBusy || !activeQuiz || activeQuiz.kind !== 'math' || !quizMathBuf.length) return;
    handleQuizResult(Number(quizMathBuf) === Number(activeQuiz.answer));
  }
  $('#quizMathPad')?.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || quizBusy) return;
    if (b.dataset.digit !== undefined) pushQuizDigit(b.dataset.digit);
    else if (b.dataset.act === 'back') { tapSound(); quizMathBuf = quizMathBuf.slice(0, -1); $('#quizMathValue').textContent = quizMathBuf || '?'; }
    else if (b.dataset.act === 'submit') submitQuizMath();
  });
  $('#quizBackBtn')?.addEventListener('click', () => {
    tapSound(); quizToken++; quizBusy = false; activeQuiz = null; $('#quizModal').hidden = true;
    if (quizReturnPause && race && !race.over) $('#pauseModal').hidden = false;
    quizReturnPause = false;
  });
  window.addEventListener('keydown', e => {
    if ($('#quizModal')?.hidden || quizBusy || !activeQuiz) return;
    if (activeQuiz.kind === 'math') {
      if (/^Digit[0-9]$/.test(e.code) || /^Numpad[0-9]$/.test(e.code)) { e.preventDefault(); pushQuizDigit(e.key); }
      else if (e.code === 'Backspace') { e.preventDefault(); quizMathBuf = quizMathBuf.slice(0, -1); $('#quizMathValue').textContent = quizMathBuf || '?'; }
      else if (e.code === 'Enter') { e.preventDefault(); submitQuizMath(); }
    } else if (activeQuiz.kind !== 'math') {
      const m = /^Digit([1-4])$/.exec(e.code) || /^Numpad([1-4])$/.exec(e.code);
      if (m) {
        const idx = Number(m[1]) - 1;
        const btn = $(`.quiz-choice-btn[data-idx="${idx}"]`);
        if (btn) { e.preventDefault(); resolveChoiceQuiz(idx, btn); }
      }
    }
  });
  $('#langGroup')?.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const next = ['vi', 'ja', 'en'].includes(b.dataset.lang) ? b.dataset.lang : 'vi';
    if (save.settings.lang === next) { tapSound(); return; }
    save.settings.lang = next;
    storeSave(); applyLanguage();
    if (next === 'ja') voJa('select-thomas', .88); else tapSound();
  });
  $('#langToggleBtn')?.addEventListener('click', () => {
    const order = ['vi', 'ja', 'en'];
    save.settings.lang = order[(order.indexOf(save.settings.lang) + 1) % order.length];
    storeSave(); tapSound(); applyLanguage();
  });
  $('#fullscreenButton').addEventListener('click', () => {
    tapSound();
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(()=>{});
    else document.exitFullscreen?.();
  });
  syncSettings(); applyLanguage(); updateStats(); checkOfflineStatus();
  if (isBreakLocked()) openBreakModal();

  /* Genuine Three.js race view. The five OBJ files and texture maps are the APK's
     original Unity meshes; the scene, rails, lights, props and effects are live WebGL. */
  class PolylineRoute {
    constructor(points, loopRanges=[], unityJumps=null, unityCams=null){
      this.points=[];points.forEach(p=>{const v=new THREE.Vector3(...p);if(!this.points.length||this.points[this.points.length-1].distanceTo(v)>.002)this.points.push(v)});
      if(this.points.length>=4){
        const d0=this.points[1].clone().sub(this.points[0]);
        const d1=this.points[3].clone().sub(this.points[1]);
        if(d0.lengthSq()>1e-6&&d1.lengthSq()>1e-6&&d0.normalize().dot(d1.normalize())<0)this.points.shift();
      }
      this.lengths=[0];this.tangents=[];this.ups=[];
      for(let i=1;i<this.points.length;i++)this.lengths[i]=this.lengths[i-1]+this.points[i-1].distanceTo(this.points[i]);
      this.length=this.lengths.at(-1)||1;
      for(let i=0;i<this.points.length;i++){
        const a=this.points[Math.max(0,i-1)],b=this.points[Math.min(this.points.length-1,i+1)];
        const tan=b.clone().sub(a);if(tan.lengthSq()<1e-10)tan.set(0,0,1);else tan.normalize();
        this.tangents.push(tan);
      }
      // Parallel-transport (Bishop) up frame inside explicit 360° loops, guaranteed upright elsewhere!
      const worldUp=new THREE.Vector3(0,1,0),q=new THREE.Quaternion();
      const isLoop=i=>{const f=this.lengths[i]/this.length;return loopRanges.some(([a,b])=>f>=a&&f<=b)};
      let u=worldUp.clone().addScaledVector(this.tangents[0],-worldUp.dot(this.tangents[0]));
      if(u.lengthSq()<1e-6)u.set(1,0,0);else u.normalize();
      this.ups.push(u.clone());
      for(let i=1;i<this.points.length;i++){
        q.setFromUnitVectors(this.tangents[i-1],this.tangents[i]);
        u=u.clone().applyQuaternion(q);
        if(isLoop(i)){
          if(Math.abs(this.tangents[i].y)<.78){
            const r=new THREE.Vector3().crossVectors(u,this.tangents[i]);
            if(r.lengthSq()>1e-6){
              r.normalize(); r.y*=.72;
              r.addScaledVector(this.tangents[i],-r.dot(this.tangents[i]));
              if(r.lengthSq()>1e-6){r.normalize();u=new THREE.Vector3().crossVectors(this.tangents[i],r).normalize();}
            }
          }
          if(Math.abs(this.tangents[i].y)<.45&&u.y>.25){
            const flatUp=worldUp.clone().addScaledVector(this.tangents[i],-worldUp.dot(this.tangents[i]));
            if(flatUp.lengthSq()>1e-4){flatUp.normalize();u.lerp(flatUp,.28);}
          }
        }else if(Math.abs(this.tangents[i].y)<.94){
          const flatUp=worldUp.clone().addScaledVector(this.tangents[i],-worldUp.dot(this.tangents[i]));
          if(flatUp.lengthSq()>1e-4){
            flatUp.normalize();
            const ang=Math.acos(clamp(u.dot(flatUp),-1,1));
            if(ang>1e-4){
              const sign=new THREE.Vector3().crossVectors(u,flatUp).dot(this.tangents[i])>=0?1:-1;
              u.applyAxisAngle(this.tangents[i],sign*Math.min(ang,Math.abs(this.tangents[i].y)<.78?.26:.14));
            }
          }
        }
        u.addScaledVector(this.tangents[i],-u.dot(this.tangents[i])).normalize();
        this.ups.push(u.clone());
      }
      for(let pass=0;pass<4;pass++){
        const next=this.ups.map(v=>v.clone());
        for(let i=1;i<this.points.length-1;i++){
          if(isLoop(i))continue;
          next[i].copy(this.ups[i-1]).add(this.ups[i]).add(this.ups[i+1]);
          next[i].addScaledVector(this.tangents[i],-next[i].dot(this.tangents[i]));
          if(next[i].lengthSq()>1e-6)next[i].normalize();else next[i].copy(this.ups[i]);
        }
        this.ups=next;
      }
      this._buildStuntZones(loopRanges, unityJumps, unityCams);
    }
    _sampleDolly(wps, u){
      if(!wps||!wps.length)return null;
      if(wps.length===1)return wps[0].clone();
      const s=clamp(u,0,1)*(wps.length-1);
      const i=Math.min(wps.length-2,Math.floor(s));
      return wps[i].clone().lerp(wps[i+1],s-i);
    }
    _buildStuntZones(loopRanges=[], unityJumps=null, unityCams=null){
      const worldUp=new THREE.Vector3(0,1,0);
      // 1. Explicit 360° vertical loops trimmed cleanly to active non-flat arc
      this.loopZones=[];
      for(const [la,lb] of loopRanges){
        let s=lb,e=la;
        for(let i=0;i<this.points.length;i++){
          const f=this.lengths[i]/this.length;
          if(f>=la&&f<=lb&&(Math.abs(this.tangents[i].y)>.16||this.ups[i].y<.5)){
            if(f<s)s=f; if(f>e)e=f;
          }
        }
        const ls=e>s?Math.max(0,s-.008):la, le=e>s?Math.min(1,e+.008):lb;
        this.loopZones.push({id:`loop:${ls.toFixed(3)}`,start:ls,end:le});
      }
      // 2. Standalone Unity Cinemachine Dolly cameras (e.g. Roaring Falls 1st & 2nd Helix!)
      this.unityCams=(Array.isArray(unityCams)?unityCams:[]).map(c=>({
        ...c, dolly:(c.dolly||[]).map(p=>new THREE.Vector3(p[0],p[1],p[2]))
      }));
      // 3. Use EXACT Unity Jump/Autopilot/Airborne/Dolly/Trick events when present in manifest!
      if(Array.isArray(unityJumps)&&unityJumps.length){
        this.jumpZones=unityJumps.map(j=>{
          const segs=(j.camSegments||[]).map(cs=>({
            start:cs.start, end:cs.end, dolly:(cs.dolly||[]).map(p=>new THREE.Vector3(p[0],p[1],p[2]))
          }));
          const lastCamEnd=segs.length?Math.max(...segs.map(s=>s.end)):j.airEnd;
          const rampStart=Math.min(j.autoStart,j.airStart);
          const rampEnd=Math.max(j.autoEnd,j.airEnd);
          const exitCamEnd=Math.max(rampEnd,lastCamEnd);
          return {
            id:j.id, isUnity:true,
            rampStart, airStart:j.airStart, airEnd:j.airEnd, rampEnd, exitCamEnd,
            sparkStart:j.sparkStart||j.airEnd,
            trickWindows:j.trickWindows||[[j.airStart,j.airEnd]],
            timeScale:j.timeScale||.35,
            airLen:j.airLen||((j.airEnd-j.airStart)*this.length),
            camSegments:segs
          };
        });
        this.stuntZones=[...this.jumpZones,...this.loopZones];
        return;
      }
      // 4. Fallback precision crest-based jump ramp detector for tracks without explicit Unity events
      const n=this.points.length;
      const tys=new Array(n);
      for(let i=0;i<n;i++){
        const a=this.points[Math.max(0,i-2)], b=this.points[Math.min(n-1,i+2)];
        const d=b.clone().sub(a); const L=d.length()||1;
        tys[i]=d.y/L;
      }
      const horizTan=f=>{
        const s=this.segmentAt(clamp(f,0,1)),t=this.tangents[s.i];
        const h=new THREE.Vector3(t.x,0,t.z);
        return h.lengthSq()>.09?h.normalize():null;
      };
      this.jumpZones=[];
      for(let i=5;i<n-5;i++){
        if(!(tys[i-1]>0&&tys[i]<=0))continue;
        const fPeak=this.lengths[i]/this.length;
        if(this.loopZones.some(z=>fPeak>=z.start-.01&&fPeak<=z.end+.01))continue;
        let s=i, maxUp=0, minYBefore=this.points[i].y;
        for(let j=i;j>=0&&this.lengths[i]-this.lengths[j]<150;j--){
          if(tys[j]>maxUp)maxUp=tys[j];
          if(this.points[j].y<minYBefore)minYBefore=this.points[j].y;
          s=j;
          if(maxUp>.35&&tys[j]<.08)break;
        }
        let e=i, minDn=0, minYAfter=this.points[i].y;
        for(let j=i;j<n&&this.lengths[j]-this.lengths[i]<150;j++){
          if(tys[j]<minDn)minDn=tys[j];
          if(this.points[j].y<minYAfter)minYAfter=this.points[j].y;
          e=j;
          if(minDn<-.35&&tys[j]>-.08)break;
        }
        const rise=this.points[i].y-minYBefore, fall=this.points[i].y-minYAfter;
        let takeIdx=i, landIdx=i;
        for(let j=s;j<=i;j++)if(tys[j]>=maxUp*.88){takeIdx=j;break;}
        for(let j=e;j>=i;j--)if(tys[j]<=minDn*.88){landIdx=j;break;}
        const airLen=this.lengths[landIdx]-this.lengths[takeIdx];
        if(maxUp>=.45&&maxUp<=.92&&minDn<=-.45&&minDn>=-.92&&rise>=14&&fall>=14&&airLen>=35&&airLen<=145){
          if(!this.jumpZones.length||fPeak-this.jumpZones[this.jumpZones.length-1].peakF>.05){
            const rampStart=this.lengths[s]/this.length;
            const airStart=this.lengths[takeIdx]/this.length;
            let airEnd=this.lengths[landIdx]/this.length;
            const nextLoop=this.loopZones.find(z=>z.start>airStart&&z.start<airEnd+.02);
            if(nextLoop) airEnd=Math.min(airEnd,Math.max(airStart+.015,nextLoop.start-.004));
            const rampEnd=Math.min(nextLoop?nextLoop.start-.002:1,this.lengths[e]/this.length);
            const exitCamEnd=Math.min(nextLoop?nextLoop.start-.002:1,airEnd+Math.min(.034,38/this.length));
            let entryFwd=null;
            for(const cf of [airStart,rampStart,fPeak,airEnd]){ entryFwd=horizTan(cf); if(entryFwd)break; }
            if(!entryFwd)entryFwd=new THREE.Vector3(0,0,1);
            const baseRight=new THREE.Vector3().crossVectors(entryFwd,worldUp);
            if(baseRight.lengthSq()<1e-4)baseRight.set(1,0,0);else baseRight.normalize();
            this.jumpZones.push({
              id:`jump:${fPeak.toFixed(3)}`, isUnity:false, rampStart, airStart, peakF:fPeak, airEnd, rampEnd, exitCamEnd,
              sparkStart:airEnd, trickWindows:[[airStart,airEnd]], timeScale:.35,
              airLen:(airEnd-airStart)*this.length, entryFwd, baseRight, sideSign:-1
            });
          }
        }
      }
      this.stuntZones=[...this.jumpZones,...this.loopZones];
    }
    getJumpAt(t){
      const f=clamp(t,0,1);
      const sm=x=>{const c=clamp(x,0,1);return c*c*(3-2*c);};
      for(let i=0;i<this.jumpZones.length;i++){
        const z=this.jumpZones[i];
        if(f>=z.rampStart&&f<=z.exitCamEnd){
          let phase='exit', rampU=1, u=1, exitU=0, lip=0;
          if(f<z.airStart){
            phase='ramp';
            rampU=clamp((f-z.rampStart)/Math.max(z.airStart-z.rampStart,1e-4),0,1);
            u=0; lip=sm((rampU-.4)/.6);
          }else if(f<=z.airEnd){
            phase='air';
            u=clamp((f-z.airStart)/Math.max(z.airEnd-z.airStart,1e-4),0,1);
            lip=1;
          }else{
            exitU=clamp((f-z.airEnd)/Math.max(z.exitCamEnd-z.airEnd,1e-4),0,1);
          }
          let activeTrickIdx=-1;
          if(phase==='air'&&z.trickWindows){
            for(let k=0;k<z.trickWindows.length;k++){
              if(f>=z.trickWindows[k][0]&&f<=z.trickWindows[k][1]){ activeTrickIdx=k; break; }
            }
          }
          let dollyPos=null, dollyBlend=0;
          if(z.isUnity&&z.camSegments&&z.camSegments.length){
            const firstStart=z.camSegments[0].start, lastEnd=z.camSegments[z.camSegments.length-1].end;
            for(let k=0;k<z.camSegments.length;k++){
              const cs=z.camSegments[k];
              if(f>=cs.start&&f<=cs.end){
                const su=clamp((f-cs.start)/Math.max(cs.end-cs.start,1e-4),0,1);
                dollyPos=this._sampleDolly(cs.dolly,su);
                const totalSpan=Math.max(lastEnd-firstStart,1e-4);
                const fullU=clamp((f-firstStart)/totalSpan,0,1);
                dollyBlend=sm(fullU/.08)*sm((1-fullU)/.14);
                break;
              }
            }
          }
          return { zone:z, phase, rampU, u, exitU, lip, activeTrickIdx, dollyPos, dollyBlend };
        }
      }
      return null;
    }
    getDollyCamAt(t){
      const f=clamp(t,0,1);
      const sm=x=>{const c=clamp(x,0,1);return c*c*(3-2*c);};
      for(let i=0;i<(this.unityCams||[]).length;i++){
        const c=this.unityCams[i];
        if(f>=c.start&&f<=c.end){
          const u=clamp((f-c.start)/Math.max(c.end-c.start,1e-4),0,1);
          const pos=this._sampleDolly(c.dolly,u);
          if(pos) return { pos, blend:sm(u/.14)*sm((1-u)/.14) };
        }
      }
      return null;
    }
    getLoopAt(t){
      const f=clamp(t,0,1);
      const sm=x=>{const c=clamp(x,0,1);return c*c*(3-2*c);};
      for(let i=0;i<this.loopZones.length;i++){
        const z=this.loopZones[i];
        if(f>=z.start&&f<=z.end){
          const u=clamp((f-z.start)/Math.max(z.end-z.start,1e-4),0,1);
          return { zone:z, u, blend:sm(u/.15)*sm((1-u)/.15) };
        }
      }
      return null;
    }
    isSteepAt(t){
      const f=clamp(t,0,1);
      return Math.abs(this.getTangentAt(f).y)>.44||this.getUpAt(f).y<.78;
    }
    getLength(){return this.length}
    segmentAt(t){const distance=clamp(t,0,1)*this.length;let lo=0,hi=this.lengths.length-1;while(lo+1<hi){const m=(lo+hi)>>1;if(this.lengths[m]<=distance)lo=m;else hi=m}return {i:lo,u:(distance-this.lengths[lo])/Math.max(this.lengths[lo+1]-this.lengths[lo],1e-8)}}
    getPointAt(t){const s=this.segmentAt(t);return this.points[s.i].clone().lerp(this.points[Math.min(s.i+1,this.points.length-1)],s.u)}
    getTangentAt(t){const s=this.segmentAt(t);return this.tangents[s.i].clone().lerp(this.tangents[Math.min(s.i+1,this.points.length-1)],s.u).normalize()}
    getUpAt(t){const s=this.segmentAt(t),tan=this.getTangentAt(t),up=this.ups[s.i].clone().lerp(this.ups[Math.min(s.i+1,this.points.length-1)],s.u);up.addScaledVector(tan,-up.dot(tan));return up.lengthSq()>1e-6?up.normalize():new THREE.Vector3(0,1,0)}
  }

  class ThreeRaceView {
    constructor(host) {
      this.host=host; this.renderer=null; this.scene=null; this.camera=null; this.active=false;
      this.modelCache=new Map();this.trackCache=new Map();this.trackTextureCache=new Map();this.skyboxCache=new Map();
      this.trainRoots={};this.cogMeshes=[];this.obstacleMeshes=[];this.cargoWagons=[];this.fallingGifts=[];this.giftSpawnTimer=0;this.debris=[];this.smoke=[];this.fxParticles=[];this.curves=null;this.syntheticObjects=[];
      this.worldScale=.12;this.loader=null;this.textureLoader=null;this.smokeTexture=null;this.bubbleTexture=null;this.starTexture=null;this.fxTexture=null;this.prefetchTimer=0;this.mobileGPU=IS_MOBILE_GPU;
      this.weatherTintUniform={value:new THREE.Color(1,1,1)};this.rainbowTimeUniform={value:0};this.cosmicAnim=[];this.hemi=null;this.trackSkybox=null;this.trackScenicBg=null;this.nightSkyGroup=null;this.snowPoints=null;this.rainbowIdx=0;
    }
    init() {
      if(this.renderer)return true;
      if(!window.THREE||!THREE.OBJLoader)return false;
      try {
        this.renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});
        this.renderer.setPixelRatio(Math.min(this.mobileGPU?1:2,window.devicePixelRatio||1));
        this.renderer.shadowMap.enabled=!this.mobileGPU;this.renderer.shadowMap.type=THREE.PCFSoftShadowMap;
        this.renderer.outputEncoding=THREE.sRGBEncoding;
        this.renderer.toneMapping=THREE.ACESFilmicToneMapping;this.renderer.toneMappingExposure=this.mobileGPU?1:1.08;
        this.host.appendChild(this.renderer.domElement);
        this.loader=new THREE.OBJLoader();this.textureLoader=new THREE.TextureLoader();if(location.protocol==='file:')this.textureLoader.crossOrigin=undefined;
        this.smokeTexture=this.makeSmokeTexture();this.bubbleTexture=this.makeBubbleTexture();this.starTexture=this.makeStarTexture();this.fxTexture=this.makeFxTexture();
        this.active=true;$('#raceScreen').classList.add('webgl-ready');this.resize();return true;
      } catch(err) { console.warn('Three.js fallback:',err);this.active=false;return false; }
    }
    resize() {
      if(!this.renderer)return;const rect=this.host.getBoundingClientRect(),w=Math.max(1,rect.width),h=Math.max(1,rect.height);
      this.renderer.setSize(w,h,false);if(this.camera){this.camera.aspect=w/h;this.camera.updateProjectionMatrix()}
    }
    seeded(id) {
      let n=[...id].reduce((a,c)=>a+c.charCodeAt(0),317);
      return ()=>{n=(n*1664525+1013904223)>>>0;return n/4294967296};
    }
    start(currentRace) {
      if(!this.init())return Promise.resolve(false);this.buildScene(currentRace);this.resize();return this.trackReadyPromise||Promise.resolve(true);
    }
    prefetch(c,tr){if(!this.init())return;const track=tr||TRACK_BY_ID[c.defaultTrack]||TRACKS[0];clearTimeout(this.prefetchTimer);this.prefetchTimer=setTimeout(()=>{this.loadTrackPrototype(track).catch(()=>{});this.loadEngine(c).catch(()=>{})},220)}
    buildScene(currentRace) {
      this.scene=new THREE.Scene();this.scene.background=new THREE.Color(0x7bc8ed);this.scene.fog=new THREE.Fog(0xa9d8e7,34,120);
      this.camera=new THREE.PerspectiveCamera(46,1,.2,950);this.camera.position.set(9,8,20);
      this.trainRoots={};this.cogMeshes=[];this.obstacleMeshes=[];this.cargoWagons=[];this.fallingGifts=[];this.cosmicAnim=[];this.giftSpawnTimer=.9;this.debris=[];this.smoke=[];this.fxParticles=[];this.curves=null;this.cameraProfile=null;this.chaseCamera=false;this.camPos=null;this.camLook=null;this.camPos2=null;this.camLook2=null;this.originalTrack=null;this.trackCameraReady=false;this.trackSkybox=null;this.trackScenicBg=null;
      const hemi=new THREE.HemisphereLight(0xdff6ff,0x35542b,1.4);this.hemi=hemi;this.scene.add(hemi);
      const sun=new THREE.DirectionalLight(0xfff4d7,2.15);sun.position.set(-20,30,18);sun.castShadow=true;
      sun.shadow.mapSize.set(this.mobileGPU?512:1024,this.mobileGPU?512:1024);sun.shadow.camera.left=-18;sun.shadow.camera.right=18;sun.shadow.camera.top=18;sun.shadow.camera.bottom=-18;this.sun=sun;this.sunTarget=new THREE.Object3D();this.scene.add(this.sunTarget);sun.target=this.sunTarget;this.scene.add(sun);
      this.buildScenicBackground(currentRace.track);
      this.setupWeatherObjects();
      const beforeWorld=new Set(this.scene.children);this.buildWorld(currentRace.track,currentRace.lapLength,currentRace.cogFracs);
      this.syntheticObjects=this.scene.children.filter(o=>!beforeWorld.has(o)&&!this.cogMeshes.includes(o));
      this.buildObstacles(currentRace.track,currentRace.lapLength,currentRace.obsFracs);
      this.addEngine('p1',currentRace.p1.char,-2.45,true);
      this.addEngine('p2',currentRace.p2.char,2.45,false);
      this.buildCargoWagons(save.decor.cargo);
      this.applyWeather(save.settings.weather);
      this.trackReadyPromise=this.loadOriginalTrack(currentRace.track,currentRace.lapLength,currentRace.session);
    }
    buildScenicBackground(c) {
      const im=image(c.trackImage),apply=()=>{
        if(!this.scene||!im.naturalWidth)return;const cv=document.createElement('canvas');cv.width=1024;cv.height=512;
        const cx=cv.getContext('2d'),sx=im.naturalWidth*.2,sw=im.naturalWidth*.68;
        cx.fillStyle='#8fd4f2';cx.fillRect(0,0,cv.width,cv.height);cx.drawImage(im,sx,0,sw,im.naturalHeight,0,0,cv.width,cv.height);
        const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;this.trackScenicBg=tx;
        if((save.settings.weather||'sunny')==='sunny'&&!this.trackSkybox)this.scene.background=tx;
      };if(im.complete)apply();else im.addEventListener('load',apply,{once:true});
    }
    setupWeatherObjects() {
      // Starry night dome + glowing moon
      const ng=new THREE.Group();
      const starCount=this.mobileGPU?220:360, sPos=new Float32Array(starCount*3);
      for(let i=0;i<starCount;i++){
        const theta=Math.random()*Math.PI*2, phi=Math.acos(.12+Math.random()*.88), r=210+Math.random()*60;
        sPos[i*3]=r*Math.sin(phi)*Math.cos(theta); sPos[i*3+1]=r*Math.cos(phi); sPos[i*3+2]=r*Math.sin(phi)*Math.sin(theta);
      }
      const sg=new THREE.BufferGeometry(); sg.setAttribute('position',new THREE.BufferAttribute(sPos,3));
      ng.add(new THREE.Points(sg,new THREE.PointsMaterial({color:0xfffbe0,size:2.4,sizeAttenuation:true,transparent:true,opacity:.92,depthWrite:false})));
      const moon=new THREE.Mesh(new THREE.SphereGeometry(13,18,14),new THREE.MeshBasicMaterial({color:0xfff6cf}));
      moon.position.set(70,125,-140); ng.add(moon);
      ng.visible=false; this.scene.add(ng); this.nightSkyGroup=ng;
      // 3D Falling Snow particles
      const snowN=this.mobileGPU?240:420, pArr=new Float32Array(snowN*3);
      for(let i=0;i<snowN;i++){ pArr[i*3]=(Math.random()-.5)*72; pArr[i*3+1]=Math.random()*40; pArr[i*3+2]=(Math.random()-.5)*72; }
      const snowGeo=new THREE.BufferGeometry(); snowGeo.setAttribute('position',new THREE.BufferAttribute(pArr,3));
      const snowMat=new THREE.PointsMaterial({map:this.smokeTexture,color:0xffffff,size:1.4,transparent:true,opacity:.94,depthWrite:false});
      const snow=new THREE.Points(snowGeo,snowMat); snow.visible=false; snow.frustumCulled=false;
      this.scene.add(snow); this.snowPoints=snow;
    }
    applyWeather(id='sunny') {
      if(!this.scene)return;
      const w=WEATHERS[id]||WEATHERS.sunny;
      const isRainbow=race?.track?.id==='rainbowroad';
      if(isRainbow){
        this.scene.background=this.trackSkybox||new THREE.Color(0x070a24);
        this.scene.fog=null;
        this.weatherTintUniform.value.setRGB(1,1,1);
        if(this.hemi){this.hemi.color.setHex(0xd6e8ff);this.hemi.groundColor.setHex(0x3a2468);this.hemi.intensity=1.45}
        if(this.sun){this.sun.color.setHex(0xfff4e0);this.sun.intensity=1.95}
        if(this.renderer)this.renderer.toneMappingExposure=this.mobileGPU?1.02:1.12;
        if(this.nightSkyGroup)this.nightSkyGroup.visible=false;
        if(this.snowPoints)this.snowPoints.visible=w.id==='snow';
        Object.values(this.trainRoots).forEach(root=>{
          const hl=root?.userData?.headlight; if(!hl)return;
          const lv=w.id==='night'?1.0:.45;
          hl.spot.intensity=lv*7.2; hl.cone.visible=true; hl.cone.material.opacity=lv*.34; hl.bulb.visible=true;
        });
        return;
      }
      if(w.id==='sunny'){
        this.scene.background=this.trackSkybox||this.trackScenicBg||new THREE.Color(w.sky);
        this.scene.fog=this.originalTrack?null:new THREE.Fog(0xa9d8e7,34,120);
        this.weatherTintUniform.value.setRGB(1,1,1);
      }else{
        this.scene.background=new THREE.Color(w.sky);
        this.scene.fog=w.fog?new THREE.FogExp2(w.fog,w.fogDensity):null;
        if(w.id==='sunset')this.weatherTintUniform.value.setRGB(1.12,.78,.62);
        else if(w.id==='night')this.weatherTintUniform.value.setRGB(.26,.34,.56);
        else this.weatherTintUniform.value.setRGB(.92,.96,1.06);
      }
      if(this.hemi){this.hemi.color.setHex(w.hemiSky);this.hemi.groundColor.setHex(w.hemiGround);this.hemi.intensity=w.hemiInt}
      if(this.sun){this.sun.color.setHex(w.sunCol);this.sun.intensity=w.sunInt}
      if(this.renderer)this.renderer.toneMappingExposure=this.mobileGPU?Math.min(1,w.exposure):w.exposure;
      if(this.nightSkyGroup)this.nightSkyGroup.visible=w.id==='night';
      if(this.snowPoints)this.snowPoints.visible=w.id==='snow';
      Object.values(this.trainRoots).forEach(root=>{
        const hl=root?.userData?.headlight; if(!hl)return;
        const lv=w.headlight||0;
        hl.spot.intensity=lv*7.2;
        hl.cone.visible=lv>0; hl.cone.material.opacity=lv*.38;
        hl.bulb.visible=lv>0;
      });
    }
    makeGiftBoxMesh() {
      const g=new THREE.Group();
      const palettes=[[0xe5253c,0xffd740],[0x16a34a,0xff4155],[0xfacc15,0xe5253c],[0x0ea5e9,0xffffff]];
      const [boxCol,ribCol]=palettes[Math.floor(Math.random()*palettes.length)];
      const box=new THREE.Mesh(new THREE.BoxGeometry(1.25,1.25,1.25),new THREE.MeshStandardMaterial({color:boxCol,roughness:.38,emissive:boxCol,emissiveIntensity:.14}));
      g.add(box);
      const ribMat=new THREE.MeshBasicMaterial({color:ribCol});
      g.add(new THREE.Mesh(new THREE.BoxGeometry(1.31,1.31,.24),ribMat));
      g.add(new THREE.Mesh(new THREE.BoxGeometry(.24,1.31,1.31),ribMat));
      const bow=new THREE.Mesh(new THREE.TorusKnotGeometry(.26,.08,24,6),ribMat);
      bow.position.y=.72; g.add(bow);
      // Cute floating snow parachute canopy above the falling present
      const chute=new THREE.Group();
      const dome=new THREE.Mesh(new THREE.SphereGeometry(1.15,12,8,0,Math.PI*2,0,Math.PI/2),new THREE.MeshStandardMaterial({color:0xffffff,emissive:0xdcf2ff,emissiveIntensity:.25,side:THREE.DoubleSide,transparent:true,opacity:.88}));
      dome.position.y=2.25; chute.add(dome);
      const strMat=new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.65});
      [[-.85,0],[.85,0],[0,-.85],[0,.85]].forEach(([x,z])=>{
        const lg=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0,.68,0),new THREE.Vector3(x,2.25,z)]);
        chute.add(new THREE.Line(lg,strMat));
      });
      g.add(chute);
      g.userData.chute=chute;
      return g;
    }
    spawnFallingGift(currentRace) {
      const maxGifts=this.mobileGPU?5:8;
      if(this.fallingGifts.length>=maxGifts)return;
      const lapLen=currentRace.lapLength||720;
      const aheadDist=currentRace.p1.distance+(18+Math.random()*28)*(currentRace.speedScale||1);
      let basePos, rightVec;
      if(this.curves?.p1){
        const t=clamp(aheadDist/lapLen,0,.97);
        basePos=this.curves.p1.getPointAt(t);
        const tan=this.curves.p1.getTangentAt(t), up=this.curves.p1.getUpAt(t);
        rightVec=new THREE.Vector3().crossVectors(up,tan).normalize();
      }else{
        basePos=new THREE.Vector3(-2.45,0,-aheadDist*this.worldScale);
        rightVec=new THREE.Vector3(1,0,0);
      }
      // 65% land right near the rails so Kuri can catch them; 35% drift beside the track for festive scenery
      const lateral=Math.random()<.65?(Math.random()-.5)*2.0:(Math.random()<.5?-1:1)*(3.5+Math.random()*6.5);
      const mesh=this.makeGiftBoxMesh();
      mesh.scale.setScalar(1.3);
      const startY=basePos.y+13+Math.random()*7;
      mesh.position.copy(basePos).addScaledVector(rightVec,lateral);
      mesh.position.y=startY;
      this.scene.add(mesh);
      this.fallingGifts.push({mesh,groundY:basePos.y+.75,vy:-(3.6+Math.random()*1.6),sway:Math.random()*6.28,age:0,landed:false,collected:false});
    }
    burstGiftSparkles(pos) {
      const cols=[0xe5253c,0x16a34a,0xffd740,0x38bdf8,0xffffff];
      const count=this.mobileGPU?14:22;
      for(let i=0;i<count;i++){
        const a=(i/count)*Math.PI*2+Math.random()*.4, spd=5+Math.random()*9;
        const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:this.starTexture||this.fxTexture,color:cols[i%cols.length],transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.98}));
        sp.position.copy(pos).add(new THREE.Vector3(0,.8,0)); sp.scale.setScalar(.95+Math.random()*.45); this.scene.add(sp);
        this.fxParticles.push({sprite:sp,vx:Math.cos(a)*spd,vy:7+Math.random()*9,vz:Math.sin(a)*spd,age:0,life:.92,grav:10.5});
      }
    }
    updateFallingGifts(currentRace,dt,time) {
      const festive=(currentRace.mode==='free'||save.settings.weather==='snow')&&currentRace.running&&!currentRace.paused&&!currentRace.over;
      if(festive){
        this.giftSpawnTimer-=dt;
        if(this.giftSpawnTimer<=0){
          this.giftSpawnTimer=currentRace.mode==='free'?1.45:2.4;
          this.spawnFallingGift(currentRace);
        }
      }
      const p1Root=this.trainRoots.p1;
      this.fallingGifts.forEach(g=>{
        g.age+=dt;
        if(!g.landed){
          g.mesh.position.y+=g.vy*dt;
          g.mesh.position.x+=Math.sin(time*2.2+g.sway)*.9*dt;
          g.mesh.rotation.y+=dt*1.2;
          g.mesh.rotation.z=Math.sin(time*2.4+g.sway)*.16;
          if(g.mesh.position.y<=g.groundY){
            g.mesh.position.y=g.groundY; g.landed=true; g.mesh.rotation.z=0;
            if(g.mesh.userData.chute)g.mesh.userData.chute.visible=false;
          }
        }else{
          g.mesh.rotation.y+=dt*1.8;
          g.mesh.position.y=g.groundY+Math.sin(time*3.2+g.sway)*.16;
        }
        if(!g.collected&&p1Root&&currentRace.running&&g.mesh.position.distanceTo(p1Root.position)<4.5){
          g.collected=true;
          this.burstGiftSparkles(g.mesh.position);
          sfx('sfx-cog',.62); vibrate(20);
          announce(L('giftMsg'),1350);
        }
      });
      this.fallingGifts=this.fallingGifts.filter(g=>{
        if(!g.collected&&g.age<16)return true;
        this.scene.remove(g.mesh);
        return false;
      });
    }
    updateWeather(focus,dt,time) {
      if(this.nightSkyGroup?.visible)this.nightSkyGroup.position.copy(focus);
      if(this.snowPoints?.visible){
        this.snowPoints.position.set(focus.x,focus.y-4,focus.z);
        const pos=this.snowPoints.geometry.attributes.position.array;
        for(let i=0;i<pos.length;i+=3){
          pos[i]+=Math.sin(time*1.3+i)*.9*dt;
          pos[i+1]-=(7.5+(i%5)*.7)*dt;
          pos[i+2]+=Math.cos(time*.9+i)*.6*dt;
          if(pos[i+1]<0)pos[i+1]=40;
        }
        this.snowPoints.geometry.attributes.position.needsUpdate=true;
      }
    }
    ensureOfflineBundle(name){window.__GGT_BUNDLES=window.__GGT_BUNDLES||{};if(window.__GGT_BUNDLES[name])return window.__GGT_BUNDLES[name];const p=new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=`assets/offline/${name}.js`;s.onload=()=>resolve(true);s.onerror=()=>reject(new Error(`Offline bundle failed: ${name}`));document.head.appendChild(s)});window.__GGT_BUNDLES[name]=p;return p}
    async loadJSON(url){const local=window.__GGT_OFFLINE?.[url];if(local&&typeof local==='object')return local;const response=await fetch(url);if(!response.ok)throw new Error(`${url}: ${response.status}`);return response.json()}
    async fetchGzipBytes(url) {
      const encoded=window.__GGT_OFFLINE?.[url];let packed;
      if(typeof encoded==='string'){const binary=atob(encoded),bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);packed=bytes.buffer}
      else{const response=await fetch(url);if(!response.ok)throw new Error(`${url}: ${response.status}`);packed=await response.arrayBuffer()}
      if(typeof DecompressionStream==='function'){const stream=new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'));return new Uint8Array(await new Response(stream).arrayBuffer())}
      if(window.fflate)return window.fflate.gunzipSync(new Uint8Array(packed));
      throw new Error('This browser has no local gzip decoder');
    }
    async fetchGzipText(url){return new TextDecoder().decode(await this.fetchGzipBytes(url))}
    loadTrackTexture(url) {
      if(this.trackTextureCache.has(url))return this.trackTextureCache.get(url);let source=window.__GGT_OFFLINE?.[url]||url,blobURL=null;
      if(typeof source==='string'&&source.startsWith('data:')){const comma=source.indexOf(','),mime=source.slice(5,source.indexOf(';')),binary=atob(source.slice(comma+1)),bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);blobURL=URL.createObjectURL(new Blob([bytes],{type:mime}));source=blobURL}
      const finish=t=>{if(blobURL)URL.revokeObjectURL(blobURL);t.encoding=THREE.sRGBEncoding;t.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());return t};
      const p=location.protocol==='file:'&&source===url?new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>{const t=new THREE.Texture(img);t.needsUpdate=true;resolve(finish(t))};img.onerror=reject;img.src=url}):new Promise((resolve,reject)=>this.textureLoader.load(source,t=>resolve(finish(t)),undefined,e=>{if(blobURL)URL.revokeObjectURL(blobURL);reject(e)}));
      this.trackTextureCache.set(url,p);return p;
    }
    loadSkyboxCube(info){
      if(!info)return Promise.resolve(null);const key=info.material+(this.mobileGPU?'-mobile':'-full');if(this.skyboxCache.has(key))return this.skyboxCache.get(key);const faceSet=this.mobileGPU?info.mobileFaces:info.faces,urls=['right','left','up','down','front','back'].map(face=>faceSet[face]);
      const p=new Promise((resolve,reject)=>{const loader=new THREE.CubeTextureLoader();if(location.protocol==='file:')loader.crossOrigin=undefined;loader.load(urls,cube=>{cube.encoding=THREE.sRGBEncoding;cube.magFilter=THREE.LinearFilter;cube.minFilter=THREE.LinearMipmapLinearFilter;cube.generateMipmaps=true;resolve(cube)},undefined,reject)});this.skyboxCache.set(key,p);return p;
    }
    async makeTrackMaterial(id,info) {
      const entries=Object.entries(info.textures||{}),loaded={};
      await Promise.all(entries.map(async([prop,data])=>{const textureFile=this.mobileGPU&&data.mobileFile?data.mobileFile:data.file,base=await this.loadTrackTexture(`assets/tracks/${textureFile}`),t=base.clone();t.needsUpdate=true;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(data.scale?.[0]||1,data.scale?.[1]||1);t.offset.set(data.offset?.[0]||0,data.offset?.[1]||0);loaded[prop]=t}));
      const rgba=info.colors?._Color||[1,1,1,1],color=new THREE.Color(rgba[0],rgba[1],rgba[2]),shader=info.shader||'Diffuse';
      if(shader==='FirstPass'&&loaded._Control){
        const splats=[0,1,2,3].map(i=>({i,tex:loaded[`_Splat${i}`],cfg:info.textures[`_Splat${i}`]})).filter(x=>x.tex);
        if(splats.length){
          const channels=['r','g','b','a'],uniforms={controlMap:{value:loaded._Control},weatherTint:this.weatherTintUniform};
          let decl='',blend='vec4 mixedColor=vec4(0.0); float totalWeight=0.0;';
          splats.forEach((s,j)=>{uniforms[`splat${j}`]={value:s.tex};uniforms[`scale${j}`]={value:new THREE.Vector2(...(s.cfg.scale||[1,1]))};uniforms[`offset${j}`]={value:new THREE.Vector2(...(s.cfg.offset||[0,0]))};decl+=`uniform sampler2D splat${j}; uniform vec2 scale${j}; uniform vec2 offset${j};`;
            blend+=`float w${j}=control.${channels[s.i]}; mixedColor+=texture2D(splat${j},vUv*scale${j}+offset${j})*w${j}; totalWeight+=w${j};`;});
          blend+=`if(totalWeight<0.001){mixedColor=texture2D(splat0,vUv*scale0+offset0);}else{mixedColor/=totalWeight;}`;
          const mat=new THREE.ShaderMaterial({uniforms,side:THREE.DoubleSide,vertexShader:`varying vec2 vUv; varying vec3 vNormalView; void main(){vUv=uv;vNormalView=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,fragmentShader:`uniform sampler2D controlMap;uniform vec3 weatherTint;${decl}varying vec2 vUv;varying vec3 vNormalView;void main(){vec4 control=texture2D(controlMap,vUv);${blend}float light=.63+.37*max(dot(normalize(vNormalView),normalize(vec3(.35,.8,.55))),0.0);gl_FragColor=vec4(mixedColor.rgb*light*weatherTint,1.0);}`});mat.name=id;return mat;
        }
      }
      const main=loaded._MainTex||loaded['Water fallback']||Object.values(loaded)[0];
      if(id==='Default-Material'&&!main){const m=new THREE.MeshBasicMaterial({name:id,visible:false});return m}
      if(/Water/i.test(shader)||/Water/i.test(info.sourceName||'')){const m=new THREE.MeshPhongMaterial({name:id,map:main||null,color:main?0xffffff:0x319bc0,transparent:true,opacity:.78,shininess:85,side:THREE.DoubleSide,depthWrite:false});return m}
      const alphaBlend=/Alpha-Diffuse|Blend|Transparent/i.test(shader),alphaTest=/AlphaTest/i.test(shader)?(info.floats?._Cutoff??.5):0;
      const m=new THREE.MeshLambertMaterial({name:id,map:main||null,color,transparent:alphaBlend||rgba[3]<.99,opacity:rgba[3],alphaTest,side:alphaBlend||alphaTest?THREE.DoubleSide:THREE.FrontSide,depthWrite:!alphaBlend});return m;
    }
    async loadGeometryChunk(url,mats,readyBytes=null){
      const bytes=await (readyBytes||this.fetchGzipBytes(url)),buffer=bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),view=new DataView(buffer);
      if(view.getUint32(0,false)!==0x47475431)throw new Error(`Invalid GGTB chunk: ${url}`);const headerLength=view.getUint32(4,true),header=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,8,headerLength)));let offset=(8+headerLength+3)&~3;
      const positions=new Float32Array(buffer,offset,header.vertices*3);offset+=positions.byteLength;const normals=new Float32Array(buffer,offset,header.vertices*3);offset+=normals.byteLength;const uvs=new Float32Array(buffer,offset,header.vertices*2);offset+=uvs.byteLength;const indices=new Uint32Array(buffer,offset,header.indices);
      const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));geometry.setAttribute('normal',new THREE.BufferAttribute(normals,3));geometry.setAttribute('uv',new THREE.BufferAttribute(uvs,2));geometry.setIndex(new THREE.BufferAttribute(indices,1));header.groups.forEach(g=>geometry.addGroup(g.start,g.count,g.material));geometry.computeBoundingSphere();
      const materials=header.materials.map(name=>mats[name]||mats.Default);const mesh=new THREE.Mesh(geometry,materials);mesh.name=header.groups[0]?.name||url;mesh.receiveShadow=true;mesh.castShadow=!this.mobileGPU&&header.materials.every(n=>!/HighEnd|LowEnd|Water/i.test(n));return mesh;
    }
    makeCosmicSkyTexture() {
      const cv=document.createElement('canvas'); cv.width=1024; cv.height=512;
      const cx=cv.getContext('2d');
      const bg=cx.createLinearGradient(0,0,0,512);
      bg.addColorStop(0,'#050820'); bg.addColorStop(.45,'#150d3a'); bg.addColorStop(.75,'#0e1b46'); bg.addColorStop(1,'#040718');
      cx.fillStyle=bg; cx.fillRect(0,0,1024,512);
      [[260,170,220,'rgba(175,65,255,.28)'],[740,150,240,'rgba(35,195,255,.25)'],[520,310,280,'rgba(255,75,180,.20)']].forEach(([x,y,r,col])=>{
        const g=cx.createRadialGradient(x,y,10,x,y,r); g.addColorStop(0,col); g.addColorStop(1,'rgba(0,0,0,0)');
        cx.fillStyle=g; cx.fillRect(0,0,1024,512);
      });
      const cols=['#ffffff','#fff4b8','#9be8ff','#ffb8f0'];
      for(let i=0;i<360;i++){
        cx.fillStyle=cols[i%cols.length]; cx.globalAlpha=.45+Math.random()*.55;
        const r=Math.random()<.15?2.2:1.2;
        cx.beginPath(); cx.arc(Math.random()*1024,Math.random()*512,r,0,Math.PI*2); cx.fill();
      }
      cx.globalAlpha=1;
      const tx=new THREE.CanvasTexture(cv); tx.encoding=THREE.sRGBEncoding; return tx;
    }
    makePlanetTexture(kind) {
      const cv=document.createElement('canvas'); cv.width=256; cv.height=128; const cx=cv.getContext('2d');
      if(kind==='earth'){
        cx.fillStyle='#1368c9'; cx.fillRect(0,0,256,128);
        cx.fillStyle='#28b562';
        [[42,46,26,18],[115,38,34,20],[188,68,28,22],[78,86,20,14],[220,34,22,16]].forEach(([x,y,rx,ry])=>{cx.beginPath();cx.ellipse(x,y,rx,ry,.25,0,Math.PI*2);cx.fill()});
        cx.fillStyle='rgba(255,255,255,.55)';
        for(let i=0;i<14;i++){cx.beginPath();cx.ellipse((i*29)%256,14+(i*17)%100,24+i%12,5,0,0,Math.PI*2);cx.fill()}
      }else if(kind==='sun'){
        const g=cx.createLinearGradient(0,0,0,128); g.addColorStop(0,'#fff380'); g.addColorStop(.5,'#ff8c1a'); g.addColorStop(1,'#e63900');
        cx.fillStyle=g; cx.fillRect(0,0,256,128);
        for(let i=0;i<24;i++){cx.fillStyle=i%2?'rgba(255,248,180,.42)':'rgba(255,60,0,.35)';cx.beginPath();cx.arc((i*37)%256,(i*23)%128,8+(i%14),0,Math.PI*2);cx.fill()}
      }else{
        const bands={
          saturn:['#f7d288','#d99848','#f5c678','#b5702d','#ffe2a6','#cf8c3c'],
          purple:['#c066ff','#6b21a8','#e879f9','#4c1d95','#9333ea','#f0abfc'],
          neptune:['#38e8ff','#0284c7','#7dd3fc','#0369a1','#22d3ee','#bae6fd'],
          mars:['#ff7b54','#b93822','#f4a261','#8d2415','#e76f51','#ffd0b5']
        }[kind]||['#88ccff','#3366cc'];
        bands.forEach((col,i)=>{
          cx.fillStyle=col; cx.fillRect(0,Math.floor(i*128/bands.length),256,Math.ceil(128/bands.length)+2);
        });
        for(let i=0;i<16;i++){
          cx.fillStyle='rgba(255,255,255,.16)';
          cx.beginPath(); cx.ellipse((i*41)%256,(i*19)%128,28,4,0,0,Math.PI*2); cx.fill();
        }
      }
      const tx=new THREE.CanvasTexture(cv); tx.encoding=THREE.sRGBEncoding; tx.wrapS=THREE.RepeatWrapping; return tx;
    }
    buildRainbowRoadPrototype() {
      const ctrl=[
        [0,0,0],[0,0,85],[18,8,175],
        [92,26,265],[195,40,295],[298,22,240],
        [355,12,135],[368,24,20],[342,14,-80],
        [280,10,-145],
        [205,10,-145],[179.5,20.5,-149],[169,46,-153],[179.5,71.5,-157],[205,82,-161],[230.5,71.5,-165],[241,46,-169],[230.5,20.5,-173],[205,10,-177],
        [115,10,-178],[20,26,-235],
        [-75,44,-290],[-145,28,-220],[-130,14,-120],
        [-62,8,-55]
      ].map(p=>new THREE.Vector3(...p));
      const curve=new THREE.CatmullRomCurve3(ctrl,true,'centripetal',.5);
      const N=560, spaced=curve.getSpacedPoints(N);
      // Sculpt 2 Cosmic Starlight Sky Jumps (before & after the 360° Cosmic Loop!)
      const rrJumpSpecs=[
        {id:'rr_jump1',autoStart:.19,airStart:.215,airEnd:.257,autoEnd:.282,height:25,timeScale:.33},
        {id:'rr_jump2',autoStart:.74,airStart:.765,airEnd:.807,autoEnd:.832,height:26,timeScale:.33}
      ];
      rrJumpSpecs.forEach(js=>{
        for(let i=0;i<=N;i++){
          const u=i/N;
          if(u>js.autoStart&&u<js.autoEnd){
            const s=(u-js.autoStart)/(js.autoEnd-js.autoStart);
            spaced[i].y+=js.height*.5*(1-Math.cos(Math.PI*2*s));
          }
        }
      });
      const centerRoute=new PolylineRoute(spaced.map(p=>[p.x,p.y,p.z]),[[.48,.68]]);
      const idxToArc=u=>{
        const s=clamp(u,0,1)*N, i0=Math.min(N-1,Math.floor(s)), f=s-i0;
        const l0=centerRoute.lengths[Math.min(i0,centerRoute.lengths.length-1)];
        const l1=centerRoute.lengths[Math.min(i0+1,centerRoute.lengths.length-1)];
        return (l0+(l1-l0)*f)/centerRoute.length;
      };
      const rrJumpZones=rrJumpSpecs.map(js=>{
        const iAuto0=Math.max(1,Math.min(N-4,Math.round(idxToArc(js.autoStart)*N)));
        const iTake=Math.max(iAuto0+1,Math.min(N-3,Math.round(idxToArc(js.airStart)*N)));
        const iLand=Math.max(iTake+2,Math.min(N-2,Math.round(idxToArc(js.airEnd)*N)));
        const iAuto1=Math.max(iLand+1,Math.min(N-1,Math.round(idxToArc(js.autoEnd)*N)));
        return {
          id:js.id, iAuto0, iTake, iLand, iAuto1,
          autoStart:Number((iAuto0/N).toFixed(4)),
          airStart:Number((iTake/N).toFixed(4)),
          airEnd:Number((iLand/N).toFixed(4)),
          autoEnd:Number((iAuto1/N).toFixed(4)),
          timeScale:js.timeScale
        };
      });
      const inGapSeg=i=>rrJumpZones.some(j=>i>=j.iTake&&i<j.iLand);
      const inGapPt=f=>{const idx=f*N;return rrJumpZones.some(j=>idx>j.iTake+.5&&idx<j.iLand-.5);};
      const lane1=[], lane2=[], stations=[];
      for(let i=0;i<=N;i++){
        const t=i/N, p=centerRoute.getPointAt(t), tan=centerRoute.getTangentAt(t), up=centerRoute.getUpAt(t);
        const right=new THREE.Vector3().crossVectors(up,tan).normalize();
        stations.push({p,tan,up,right,t});
        const p1=p.clone().addScaledVector(right,-2.6), p2=p.clone().addScaledVector(right,2.6);
        lane1.push([p1.x,p1.y,p1.z]); lane2.push([p2.x,p2.y,p2.z]);
      }

      const root=new THREE.Group();
      // 1. Extruded 3D Rainbow Road Crystal Deck + Solid Beveled Underside Hull (with open Starlight Jump Chasms!)
      const halfW=5.8, deckPos=[], deckUv=[], deckIdx=[];
      const hullPos=[], hullIdx=[];
      for(let i=0;i<=N;i++){
        const {p,up,right,t}=stations[i];
        const tl=p.clone().addScaledVector(right,-halfW).addScaledVector(up,-.05);
        const tr=p.clone().addScaledVector(right, halfW).addScaledVector(up,-.05);
        const bl=p.clone().addScaledVector(right,-halfW*.78).addScaledVector(up,-.85);
        const br=p.clone().addScaledVector(right, halfW*.78).addScaledVector(up,-.85);
        deckPos.push(tl.x,tl.y,tl.z, tr.x,tr.y,tr.z);
        deckUv.push(0, t*135, 1, t*135);
        hullPos.push(tl.x,tl.y,tl.z, bl.x,bl.y,bl.z, br.x,br.y,br.z, tr.x,tr.y,tr.z);
        if(i<N&&!inGapSeg(i)){
          const a=i*2; deckIdx.push(a,a+1,a+2, a+1,a+3,a+2);
          const h=i*4;
          hullIdx.push(h,h+1,h+4, h+1,h+5,h+4, h+1,h+2,h+5, h+2,h+6,h+5, h+2,h+3,h+6, h+3,h+7,h+6);
        }
      }
      const deckGeo=new THREE.BufferGeometry();
      deckGeo.setAttribute('position',new THREE.Float32BufferAttribute(deckPos,3));
      deckGeo.setAttribute('uv',new THREE.Float32BufferAttribute(deckUv,2));
      deckGeo.setIndex(deckIdx); deckGeo.computeVertexNormals();
      const rainbowMat=new THREE.ShaderMaterial({
        uniforms:{uTime:this.rainbowTimeUniform},
        side:THREE.DoubleSide,
        vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
        fragmentShader:`
          uniform float uTime;
          varying vec2 vUv;
          vec3 rainbowCol(float x){
            vec3 c0=vec3(1.00,0.18,0.34), c1=vec3(1.00,0.54,0.10), c2=vec3(1.00,0.90,0.16);
            vec3 c3=vec3(0.14,0.90,0.44), c4=vec3(0.12,0.82,1.00), c5=vec3(0.28,0.44,1.00), c6=vec3(0.76,0.28,1.00);
            float s=clamp(x,0.0,1.0)*6.0;
            if(s<1.0)return mix(c0,c1,s);
            if(s<2.0)return mix(c1,c2,s-1.0);
            if(s<3.0)return mix(c2,c3,s-2.0);
            if(s<4.0)return mix(c3,c4,s-3.0);
            if(s<5.0)return mix(c4,c5,s-4.0);
            return mix(c5,c6,s-5.0);
          }
          float hash21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
          void main(){
            float u=vUv.x, v=vUv.y;
            float shift=fract(u + sin(v*0.16 - uTime*1.3)*0.032);
            vec3 col=rainbowCol(shift);
            float tile=smoothstep(0.92,1.0,fract(v*1.4)) + smoothstep(0.93,1.0,fract(u*7.0));
            float wave=0.5 + 0.5*sin(v*0.85 - uTime*4.4 + u*6.2831);
            vec2 cell=floor(vec2(u*18.0, v*2.2));
            float rnd=hash21(cell);
            float sparkle=step(0.86,rnd)*pow(0.5+0.5*sin(uTime*6.0 + rnd*25.0), 4.0);
            col += vec3(0.26,0.32,0.46)*tile*0.52 + vec3(0.16,0.20,0.30)*wave + vec3(0.85,0.92,1.0)*sparkle*0.75;
            float edge=step(u,0.055) + step(0.945,u);
            col = mix(col, vec3(1.0,0.97,0.78), clamp(edge,0.0,1.0));
            gl_FragColor=vec4(col,0.96);
          }
        `,
        transparent:true
      });
      root.add(new THREE.Mesh(deckGeo,rainbowMat));
      const hullGeo=new THREE.BufferGeometry();
      hullGeo.setAttribute('position',new THREE.Float32BufferAttribute(hullPos,3));
      hullGeo.setIndex(hullIdx); hullGeo.computeVertexNormals();
      root.add(new THREE.Mesh(hullGeo,new THREE.MeshStandardMaterial({color:0x321c75,emissive:0x1b3d8f,emissiveIntensity:.55,metalness:.4,roughness:.35,side:THREE.DoubleSide})));

      // 2. 4 Glowing Metallic Steel Rails + Instanced Crystal Sleepers & Neon Starlight Posts
      const railMat=new THREE.MeshStandardMaterial({color:0xf2faff,metalness:.78,roughness:.16,emissive:0x4aa8ff,emissiveIntensity:.38,side:THREE.DoubleSide});
      [-3.52,-1.68,1.68,3.52].forEach(off=>{
        const rPos=[], rIdx=[];
        for(let i=0;i<=N;i++){
          const {p,up,right}=stations[i];
          const c=p.clone().addScaledVector(right,off).addScaledVector(up,.15);
          const l=c.clone().addScaledVector(right,-.11), r=c.clone().addScaledVector(right,.11);
          rPos.push(l.x,l.y,l.z, r.x,r.y,r.z);
          if(i<N&&!inGapSeg(i)){const a=i*2; rIdx.push(a,a+1,a+2, a+1,a+3,a+2);}
        }
        const rg=new THREE.BufferGeometry();
        rg.setAttribute('position',new THREE.Float32BufferAttribute(rPos,3));
        rg.setIndex(rIdx); rg.computeVertexNormals();
        root.add(new THREE.Mesh(rg,railMat));
      });
      const basisM=new THREE.Matrix4(), instM=new THREE.Matrix4();
      const sleeperTarget=this.mobileGPU?120:190;
      const sleeperSts=[];
      for(let i=0;i<sleeperTarget;i++){ const f=i/sleeperTarget; if(!inGapPt(f))sleeperSts.push(stations[Math.floor(f*N)]); }
      if(sleeperSts.length){
        const sleepers=new THREE.InstancedMesh(new THREE.BoxGeometry(9.6,.12,.38),new THREE.MeshBasicMaterial({color:0xfff7cc,transparent:true,opacity:.42}),sleeperSts.length);
        sleeperSts.forEach((st,idx)=>{
          instM.makeBasis(st.right,st.up,st.tan).setPosition(st.p.clone().addScaledVector(st.up,.06));
          sleepers.setMatrixAt(idx,instM);
        });
        root.add(sleepers);
      }
      const postTarget=this.mobileGPU?36:56;
      const postSts=[];
      for(let i=0;i<postTarget;i++){ const f=i/postTarget; if(!inGapPt(f))postSts.push(stations[Math.floor(f*N)]); }
      if(postSts.length){
        const posts=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.52,0),new THREE.MeshBasicMaterial({color:0xffffff}),postSts.length*2);
        const postCols=[0xff4f8b,0xffe033,0x38e5ff,0x52f27a,0xb76bff];
        postSts.forEach((st,i)=>{
          [-5.9,5.9].forEach((side,si)=>{
            const col=new THREE.Color(postCols[(i+si)%postCols.length]);
            instM.makeBasis(st.right,st.up,st.tan).setPosition(st.p.clone().addScaledVector(st.right,side).addScaledVector(st.up,1.1));
            posts.setMatrixAt(i*2+si,instM); posts.setColorAt(i*2+si,col);
          });
        });
        root.add(posts);
      }
      // Neon Cosmic Jump Portal Lips & Glowing Starlight Booster Pads!
      const rrChevCv=document.createElement('canvas'); rrChevCv.width=256; rrChevCv.height=512;
      const rcx=rrChevCv.getContext('2d');
      rcx.fillStyle='#1f0b5c'; rcx.fillRect(0,0,256,512);
      for(let k=0;k<4;k++){
        const y=70+k*115; rcx.fillStyle=k%2?'#38f2ff':'#ffe033';
        rcx.beginPath(); rcx.moveTo(22,y+60); rcx.lineTo(128,y); rcx.lineTo(234,y+60); rcx.lineTo(234,y+96); rcx.lineTo(128,y+36); rcx.lineTo(22,y+96); rcx.closePath(); rcx.fill();
      }
      const rrChevMat=new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(rrChevCv),side:THREE.DoubleSide});
      const rrCapMat=new THREE.MeshBasicMaterial({color:0xffe033});
      rrJumpZones.forEach(jz=>{
        const iTake=jz.iTake, iLand=jz.iLand;
        [[iTake,true],[iLand,false]].forEach(([idx,isTake])=>{
          const st=stations[idx];
          const lg=new THREE.Group();
          const bar=new THREE.Mesh(new THREE.BoxGeometry(12.2,.9,.9),rrCapMat);
          bar.position.set(0,-.35,0); lg.add(bar);
          [-6.1,6.1].forEach(sx=>{
            const gem=new THREE.Mesh(new THREE.OctahedronGeometry(1.1,0),new THREE.MeshBasicMaterial({color:isTake?0x38f2ff:0xff59d6}));
            gem.position.set(sx,1.6,0); gem.userData.cosmicSpin=2.6; lg.add(gem);
          });
          lg.position.copy(st.p); lg.quaternion.setFromRotationMatrix(basisM.makeBasis(st.right,st.up,st.tan));
          root.add(lg);
          if(isTake){
            const stP=stations[Math.max(0,idx-3)];
            const pad=new THREE.Mesh(new THREE.PlaneGeometry(9.8,14),rrChevMat); pad.rotation.x=-Math.PI/2;
            const pg=new THREE.Group(); pg.add(pad);
            pg.position.copy(stP.p).addScaledVector(stP.up,.2);
            pg.quaternion.setFromRotationMatrix(basisM.makeBasis(stP.right,stP.up,stP.tan));
            root.add(pg);
          }
        });
      });

      // 3. 1,400+ Multi-Color 3D Cosmic Stars
      const starN=this.mobileGPU?800:1450, sPos=new Float32Array(starN*3), sCol=new Float32Array(starN*3);
      const pal=[new THREE.Color(0xffffff),new THREE.Color(0xfff0a8),new THREE.Color(0x8ae8ff),new THREE.Color(0xff9ce6)];
      for(let i=0;i<starN;i++){
        sPos[i*3]=-340+Math.random()*980; sPos[i*3+1]=-140+Math.random()*420; sPos[i*3+2]=-620+Math.random()*1120;
        const c=pal[i%pal.length]; sCol[i*3]=c.r; sCol[i*3+1]=c.g; sCol[i*3+2]=c.b;
      }
      const sGeo=new THREE.BufferGeometry();
      sGeo.setAttribute('position',new THREE.BufferAttribute(sPos,3));
      sGeo.setAttribute('color',new THREE.BufferAttribute(sCol,3));
      root.add(new THREE.Points(sGeo,new THREE.PointsMaterial({map:this.fxTexture,size:4.2,vertexColors:true,transparent:true,opacity:.95,alphaTest:.05,blending:THREE.AdditiveBlending,depthWrite:false})));

      // 4. 7 Giant Detailed 3D Planets & Moons with Banded Textures + Glowing Sun Corona
      const addPlanet=(x,y,z,rad,kind,em,ringCol=null,spin=.18,haloCol=null)=>{
        const pg=new THREE.Group();
        const body=new THREE.Mesh(new THREE.SphereGeometry(rad,26,18),new THREE.MeshStandardMaterial({map:this.makePlanetTexture(kind),emissive:em,emissiveIntensity:kind==='sun'?.72:.28,roughness:.52}));
        pg.add(body);
        if(ringCol){
          const ring=new THREE.Mesh(new THREE.RingGeometry(rad*1.32,rad*2.15,44),new THREE.MeshBasicMaterial({color:ringCol,side:THREE.DoubleSide,transparent:true,opacity:.74}));
          ring.rotation.x=Math.PI/2.3; ring.rotation.y=.32; pg.add(ring);
          const ring2=new THREE.Mesh(new THREE.RingGeometry(rad*1.58,rad*1.74,44),new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide,transparent:true,opacity:.45}));
          ring2.rotation.copy(ring.rotation); pg.add(ring2);
        }
        if(haloCol){
          const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:this.fxTexture,color:haloCol,transparent:true,opacity:.68,blending:THREE.AdditiveBlending,depthWrite:false}));
          halo.scale.setScalar(rad*4.2); pg.add(halo);
        }
        pg.position.set(x,y,z); pg.userData.cosmicSpin=spin; root.add(pg);
      };
      addPlanet(115,82,395,44,'saturn',0x663806,0xffe49c,.13);
      addPlanet(-145,66,155,34,'earth',0x0a3860,null,.20);
      addPlanet(-95,86,195,9,'mars',0x444444,null,.45);
      addPlanet(195,92,-335,54,'sun',0xff6600,null,.08,0xffb833);
      addPlanet(160,62,65,30,'purple',0x4c107a,0x82f0ff,-.18);
      addPlanet(465,98,-125,34,'neptune',0x0a5368,0xb8f6ff,.24);
      addPlanet(-235,84,-290,28,'mars',0x6e1022,null,-.22);

      // 5. 10 Giant Glowing Neon Star-Gate Arches along the Rainbow Track (cleanly framing jumps & loop!)
      [0.0, 0.09, 0.155, 0.325, 0.43, 0.57, 0.68, 0.71, 0.875, 0.945].forEach((frac, idx)=>{
        const p=centerRoute.getPointAt(frac), tan=centerRoute.getTangentAt(frac), up=centerRoute.getUpAt(frac);
        const right=new THREE.Vector3().crossVectors(up,tan).normalize();
        const ag=new THREE.Group();
        const archCol=idx===0?0xffe033:[0x38e5ff,0xff59d6,0xffe033,0x4ef278,0x9b63ff][idx%5];
        const torus=new THREE.Mesh(new THREE.TorusGeometry(6.6,.36,10,34,Math.PI),new THREE.MeshBasicMaterial({color:archCol}));
        torus.position.y=.4; ag.add(torus);
        const inner=new THREE.Mesh(new THREE.TorusGeometry(6.1,.14,8,34,Math.PI),new THREE.MeshBasicMaterial({color:0xffffff}));
        inner.position.y=.4; ag.add(inner);
        const star=new THREE.Mesh(new THREE.OctahedronGeometry(1.25,0),new THREE.MeshBasicMaterial({color:0xfff059}));
        star.position.y=7.6; star.userData.cosmicSpin=1.9; ag.add(star);
        if(idx===0){
          const cv=document.createElement('canvas'); cv.width=512; cv.height=64; const cx=cv.getContext('2d');
          for(let y=0;y<2;y++)for(let x=0;x<16;x++){cx.fillStyle=(x+y)%2?'#fff':'#1a103d';cx.fillRect(x*32,y*32,32,32)}
          const ban=new THREE.Mesh(new THREE.PlaneGeometry(11.8,1.4),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),side:THREE.DoubleSide}));
          ban.position.set(0,5.7,.1); ag.add(ban);
        }
        ag.position.copy(p);
        ag.quaternion.setFromRotationMatrix(basisM.makeBasis(right,up,tan));
        root.add(ag);
      });

      // 6. 8 Animated Shooting Stars streaking through space
      for(let i=0;i<8;i++){
        const cg=new THREE.Group();
        const head=new THREE.Mesh(new THREE.SphereGeometry(1.0,8,8),new THREE.MeshBasicMaterial({color:0xfffbe0}));
        const tail=new THREE.Mesh(new THREE.ConeGeometry(.82,22,8),new THREE.MeshBasicMaterial({color:i%2?0x7ce8ff:0xffa8e8,transparent:true,opacity:.65}));
        tail.rotation.z=Math.PI/2; tail.position.x=-11; cg.add(head,tail);
        cg.userData.comet={phase:i*1.15, y:75+i*22, z:-420+i*105, speed:95+i*16};
        root.add(cg);
      }

      const worldUp=new THREE.Vector3(0,1,0);
      const ptArr=v=>[Number(v.x.toFixed(2)),Number(v.y.toFixed(2)),Number(v.z.toFixed(2))];
      const rrFrame=(idx,sideSign)=>{
        const t=stations[idx].tan, fwd=new THREE.Vector3(t.x,0,t.z);
        if(fwd.lengthSq()<1e-4)fwd.set(0,0,1);else fwd.normalize();
        const side=new THREE.Vector3().crossVectors(worldUp,fwd).normalize().multiplyScalar(sideSign);
        return {p:stations[idx].p,fwd,side};
      };
      const makeRRJumps=(lanePts,sideSign)=>{
        const lr=new PolylineRoute(lanePts,[[.48,.68]]);
        const lf=idx=>Number((lr.lengths[Math.min(idx,lr.lengths.length-1)]/lr.length).toFixed(4));
        return rrJumpZones.map(jz=>{
          const iMid=Math.round((jz.iTake+jz.iLand)*.5);
          const fTake=rrFrame(jz.iTake,sideSign), fMid=rrFrame(iMid,sideSign), fLand=rrFrame(jz.iLand,sideSign), fExit=rrFrame(jz.iAuto1,sideSign);
          const autoStart=lf(jz.iAuto0), airStart=lf(jz.iTake), airEnd=lf(jz.iLand), autoEnd=lf(jz.iAuto1);
          return {
            id:jz.id, autoStart, autoEnd, airStart, airEnd, sparkStart:airEnd,
            trickWindows:[[Number((airStart+.002).toFixed(4)),Number((airEnd-.006).toFixed(4))]],
            timeScale:jz.timeScale, airLen:Number(((airEnd-airStart)*lr.length).toFixed(1)),
            camSegments:[
              {start:airStart,end:airEnd,dolly:[
                ptArr(fTake.p.clone().addScaledVector(fTake.side,21).addScaledVector(fTake.fwd,-6).addScaledVector(worldUp,6.5)),
                ptArr(fMid.p.clone().addScaledVector(fMid.side,26).addScaledVector(worldUp,7.0)),
                ptArr(fLand.p.clone().addScaledVector(fLand.side,21).addScaledVector(fLand.fwd,7).addScaledVector(worldUp,6.5))
              ]},
              {start:airEnd,end:autoEnd,dolly:[
                ptArr(fLand.p.clone().addScaledVector(fLand.side,17).addScaledVector(fLand.fwd,4).addScaledVector(worldUp,6.5)),
                ptArr(fExit.p.clone().addScaledVector(fExit.side,12).addScaledVector(fExit.fwd,-4).addScaledVector(worldUp,6.5))
              ]}
            ]
          };
        });
      };
      const bar=$('#gameLoading .original-loading-bar i');
      if(bar){bar.style.animation='none';bar.style.width='100%';}
      return { root, manifest:{ lane1, lane2, loopRanges1:[[.48,.68]], loopRanges2:[[.48,.68]], unityJumps1:makeRRJumps(lane1,-1), unityJumps2:makeRRJumps(lane2,1), speedScale:2.35 }, skybox:this.makeCosmicSkyTexture() };
    }
    loadTrackPrototype(c) {
      if(this.trackCache.has(c.id))return this.trackCache.get(c.id);
      if(c.isProcedural){
        const built=c.id==='rainbowroad'?this.buildRainbowRoadPrototype():(window.KURI_HD_TRACKS?.build(this,c.id,PolylineRoute));
        if(built){const promise=Promise.resolve(built);this.trackCache.set(c.id,promise);return promise;}
      }
      const offlineReady=location.protocol==='file:'?this.ensureOfflineBundle(`track-${c.id}`):Promise.resolve();
      const promise=offlineReady.then(()=>this.loadJSON(`assets/tracks/${c.id}/manifest.json`)).then(async manifest=>{
        const mats={},bar=$('#gameLoading .original-loading-bar i'),skyboxPromise=this.loadSkyboxCube(manifest.skybox),chunkBytes=manifest.objects.map(file=>this.fetchGzipBytes(`assets/tracks/${c.id}/${file}`));await Promise.all(Object.entries(manifest.materials).map(async([id,info])=>mats[id]=await this.makeTrackMaterial(id,info)));bar.style.animation='none';bar.style.width='18%';
        const root=new THREE.Group();
        const pending=manifest.objects.map((file,i)=>this.loadGeometryChunk(`assets/tracks/${c.id}/${file}`,mats,chunkBytes[i]));
        for(let i=0;i<pending.length;i++){await new Promise(resolve=>setTimeout(resolve,0));root.add(await pending[i]);bar.style.width=`${18+82*(i+1)/pending.length}%`}
        return {root,manifest,skybox:await skyboxPromise};
      });this.trackCache.set(c.id,promise);return promise;
    }
    loadOriginalTrack(c,target,session) {
      const sceneAtStart=this.scene;
      return this.loadTrackPrototype(c).then(({root,manifest,skybox})=>{
        if(!race||race.session!==session||this.scene!==sceneAtStart)return;
        if(skybox)this.trackSkybox=skybox;const instance=root.clone(true);instance.name=`Original ${c.name} Unity scene`;this.scene.add(instance);this.originalTrack=instance;
        this.cosmicAnim=[];
        if(c.isProcedural)instance.traverse(o=>{if(o.userData?.cosmicSpin||o.userData?.spinZ||o.userData?.bob||o.userData?.comet)this.cosmicAnim.push(o)});
        this.applyWeather(save.settings.weather);
        this.curves={p1:new PolylineRoute(manifest.lane1,manifest.loopRanges1||[],manifest.unityJumps1||null,manifest.unityCams1||null),p2:new PolylineRoute(manifest.lane2,manifest.loopRanges2||[],manifest.unityJumps2||null,manifest.unityCams2||null)};this.orientStuntSides();this.chaseCamera=true;this.camPos=null;this.camLook=null;this.camUp=null;this.camPos2=null;this.camLook2=null;this.camUp2=null;this.camFov1=null;this.camFov2=null;
        const camPreset=CAMERA_MODES[save.settings.cameraMode]||CAMERA_MODES.chase;
        this.cameraProfile=camPreset;this.camera.fov=camPreset.fov;this.camera.updateProjectionMatrix();
        // Train.MoveBy in the APK consumes real path units. Replace the temporary
        // fallback length with the recovered Unity route length, which removes the
        // half-speed feeling caused by normalising every course to 720 units.
        const exactTarget=(this.curves.p1.getLength()+this.curves.p2.getLength())*.5;
        // Keep smashable wooden/rock obstacles off open-air jump chasms & 360° vertical loops across all 10 tracks!
        const safeObsFrac=f=>{
          let cur=f;
          const jzs=this.curves.p1.jumpZones||[], lzs=this.curves.p1.loopZones||[];
          for(let guard=0;guard<4;guard++){
            const hitJ=jzs.find(z=>cur>=z.rampStart-.015&&cur<=z.rampEnd+.015);
            if(hitJ){ cur=Math.min(.95,hitJ.rampEnd+.024); continue; }
            const hitL=lzs.find(z=>cur>=z.start-.012&&cur<=z.end+.012);
            if(hitL){ cur=Math.min(.95,hitL.end+.022); continue; }
            break;
          }
          return cur;
        };
        race.obsFracs=race.obsFracs.map(safeObsFrac);
        race.speedScale=manifest.speedScale||1;race.lapLength=exactTarget;race.target=race.mode==='free'?Infinity:exactTarget*race.laps;race.cogMarks=race.cogFracs.map(x=>exactTarget*x);race.obsMarks=race.obsFracs.map(x=>exactTarget*x);this.syntheticObjects.forEach(o=>o.visible=false);
        this.cogMeshes.forEach((g,i)=>{const mark=race.cogMarks[i];if(mark===undefined){g.visible=false;return;}g.userData.mark=mark;const t=clamp(mark/exactTarget,0,1),p=this.curves.p1.getPointAt(t),up=this.curves.p1.getUpAt(t);g.position.copy(p).addScaledVector(up,2.2);g.userData.basePos=g.position.clone();g.userData.up=up.clone()});
        this.obstacleMeshes.forEach(o=>{const frac=race.obsFracs[o.idx],curve=this.curves[o.who];if(!curve||frac===undefined)return;const p=curve.getPointAt(frac),tan=curve.getTangentAt(frac),up=curve.getUpAt(frac),right=new THREE.Vector3().crossVectors(up,tan).normalize();o.group.position.copy(p).addScaledVector(up,.22);o.group.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right,up,tan))});
        updateRaceControls();
      }).catch(err=>console.warn('Original Unity track fallback:',c.id,err));
    }
    buildWorld(c,target,cogFracs=[.13,.27,.41,.56,.71,.86]) {
      const colors={funneltunnel:0x4b8d38,roaringfalls:0x3b7b48,chillycastle:0x627c90,daringdocks:0x4e6778,thomas:0x4d8739,percy:0x3b7b48,james:0x58634f,emily:0x806444,toby:0x50743a};
      const groundMat=new THREE.MeshStandardMaterial({color:colors[c.id]||0x4d8739,roughness:.98});
      const ground=new THREE.Mesh(new THREE.PlaneGeometry(90,240),groundMat);ground.rotation.x=-Math.PI/2;ground.position.set(0,-.08,-92);ground.receiveShadow=true;this.scene.add(ground);
      const ballastMat=new THREE.MeshStandardMaterial({color:0x8a7765,roughness:1});
      const railMat=new THREE.MeshStandardMaterial({color:0xcbd3d5,metalness:.8,roughness:.28});
      const sleeperMat=new THREE.MeshStandardMaterial({color:0x493225,roughness:.9});
      [-2.45,2.45].forEach(lane=>{
        const bed=new THREE.Mesh(new THREE.BoxGeometry(4.1,.16,220),ballastMat);bed.position.set(lane,.02,-91);bed.receiveShadow=true;this.scene.add(bed);
        [-1.05,1.05].forEach(off=>{const rail=new THREE.Mesh(new THREE.BoxGeometry(.13,.13,220),railMat);rail.position.set(lane+off,.2,-91);rail.castShadow=true;this.scene.add(rail)});
        const geom=new THREE.BoxGeometry(3.6,.13,.28),sleepers=new THREE.InstancedMesh(geom,sleeperMat,112),m=new THREE.Matrix4();
        for(let i=0;i<112;i++){m.makeTranslation(lane,.09,20-i*2);sleepers.setMatrixAt(i,m)}sleepers.receiveShadow=true;this.scene.add(sleepers);
      });
      this.buildScenery(c);
      const finishZ=-target*this.worldScale;this.buildFinish(finishZ);
      cogFracs.forEach(f=>{const mark=target*f;this.buildCog(-2.45,2.2,-mark*this.worldScale,mark)});
    }
    buildScenery(c) {
      const rnd=this.seeded(c.id);for(let i=0;i<42;i++){
        const side=i%2?-1:1,x=side*(7+rnd()*16),z=13-i*3.6-rnd()*4,s=.65+rnd()*1.25;
        if(c.id==='james')this.scene.add(this.makeContainer(x,z,s,i));
        else if(c.id==='emily')this.scene.add(this.makeRock(x,z,s));
        else if(c.id==='toby'&&i%4===0)this.scene.add(this.makeTower(x,z,s));
        else this.scene.add(this.makeTree(x,z,s,c.id==='percy'));
      }
    }
    makeTree(x,z,s,round=false) {
      const g=new THREE.Group(),trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18*s,.25*s,1.5*s,7),new THREE.MeshStandardMaterial({color:0x654223,roughness:1}));trunk.position.y=.7*s;trunk.castShadow=true;g.add(trunk);
      const mat=new THREE.MeshStandardMaterial({color:round?0x277340:0x326b31,roughness:1});
      const crown=new THREE.Mesh(round?new THREE.SphereGeometry(1.05*s,8,6):new THREE.ConeGeometry(1.25*s,3.1*s,8),mat);crown.position.y=round?2.05*s:2.25*s;crown.castShadow=true;g.add(crown);g.position.set(x,0,z);return g;
    }
    makeRock(x,z,s) {const m=new THREE.Mesh(new THREE.DodecahedronGeometry(1.2*s,0),new THREE.MeshStandardMaterial({color:0x765d4e,roughness:1}));m.scale.y=.75;m.position.set(x,.65*s,z);m.rotation.set(Math.random(),Math.random(),Math.random());m.castShadow=true;return m}
    makeContainer(x,z,s,i) {const colors=[0xc53b35,0x2a708c,0xd59b2b,0x507b47],m=new THREE.Mesh(new THREE.BoxGeometry(2.5*s,1.35*s,1.25*s),new THREE.MeshStandardMaterial({color:colors[i%4],roughness:.75,metalness:.12}));m.position.set(x,.7*s,z);m.castShadow=true;return m}
    makeTower(x,z,s) {const g=new THREE.Group(),stone=new THREE.MeshStandardMaterial({color:0x9c8b72,roughness:1}),body=new THREE.Mesh(new THREE.CylinderGeometry(.9*s,1*s,3.3*s,8),stone);body.position.y=1.65*s;body.castShadow=true;g.add(body);const roof=new THREE.Mesh(new THREE.ConeGeometry(1.15*s,1.6*s,8),new THREE.MeshStandardMaterial({color:0x5a3a32,roughness:1}));roof.position.y=4*s;roof.castShadow=true;g.add(roof);g.position.set(x,0,z);return g}
    buildFinish(z) {
      const mat=new THREE.MeshStandardMaterial({color:0xf7f3e9,roughness:.65}),dark=new THREE.MeshStandardMaterial({color:0x263746,roughness:.7});
      [-5.3,5.3].forEach(x=>{const post=new THREE.Mesh(new THREE.BoxGeometry(.38,6,.38),mat);post.position.set(x,3,z);post.castShadow=true;this.scene.add(post)});
      const bar=new THREE.Mesh(new THREE.BoxGeometry(11,.42,.42),dark);bar.position.set(0,5.8,z);bar.castShadow=true;this.scene.add(bar);
      const cv=document.createElement('canvas');cv.width=512;cv.height=64;const cx=cv.getContext('2d');for(let y=0;y<2;y++)for(let x=0;x<16;x++){cx.fillStyle=(x+y)%2?'#fff':'#172936';cx.fillRect(x*32,y*32,32,32)}
      const banner=new THREE.Mesh(new THREE.PlaneGeometry(10.5,1.3),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),side:THREE.DoubleSide}));banner.position.set(0,5.1,z+.23);this.scene.add(banner);
    }
    buildCog(x,y,z,mark) {
      const shape=new THREE.Shape();for(let i=0;i<32;i++){const a=i*Math.PI/16,r=i%2?1:.78;const px=Math.cos(a)*r,py=Math.sin(a)*r;i?shape.lineTo(px,py):shape.moveTo(px,py)}shape.closePath();
      const hole=new THREE.Path();hole.absarc(0,0,.28,0,Math.PI*2,true);shape.holes.push(hole);
      const gear=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:.3,bevelEnabled:true,bevelSize:.07,bevelThickness:.07,bevelSegments:1}),new THREE.MeshStandardMaterial({color:0xffc400,metalness:.55,roughness:.28,emissive:0x7a4500,emissiveIntensity:.22}));
      gear.scale.setScalar(1.18);
      gear.position.set(x,y,z);gear.castShadow=true;gear.userData.mark=mark;gear.userData.basePos=gear.position.clone();gear.userData.up=new THREE.Vector3(0,1,0);this.scene.add(gear);this.cogMeshes.push(gear);
    }
    makeSmokeTexture() {const cv=document.createElement('canvas');cv.width=cv.height=64;const c=cv.getContext('2d'),g=c.createRadialGradient(32,32,2,32,32,30);g.addColorStop(0,'rgba(255,255,255,.9)');g.addColorStop(.45,'rgba(235,240,239,.55)');g.addColorStop(1,'rgba(220,230,230,0)');c.fillStyle=g;c.fillRect(0,0,64,64);return new THREE.CanvasTexture(cv)}
    makeBubbleTexture() {const cv=document.createElement('canvas');cv.width=cv.height=64;const c=cv.getContext('2d');c.beginPath();c.arc(32,32,26,0,Math.PI*2);c.fillStyle='rgba(200,245,255,.22)';c.fill();c.lineWidth=4;c.strokeStyle='rgba(255,255,255,.92)';c.stroke();c.beginPath();c.arc(22,21,6,0,Math.PI*2);c.fillStyle='rgba(255,255,255,.95)';c.fill();return new THREE.CanvasTexture(cv)}
    makeStarTexture() {const cv=document.createElement('canvas');cv.width=cv.height=64;const c=cv.getContext('2d');c.translate(32,32);c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?11:28;i?c.lineTo(Math.cos(a)*r,Math.sin(a)*r):c.moveTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fillStyle='#ffffff';c.fill();return new THREE.CanvasTexture(cv)}
    makeFxTexture() {const cv=document.createElement('canvas');cv.width=cv.height=64;const c=cv.getContext('2d'),g=c.createRadialGradient(32,32,1,32,32,30);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.3,'rgba(255,255,255,.85)');g.addColorStop(.7,'rgba(255,255,255,.25)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,64,64);return new THREE.CanvasTexture(cv)}
    buildObstacles(track,lapLen,obsFracs=[.20,.50,.80]) {
      const theme={
        rainbowroad: {kind:'rocks', colors:[0xff4fd8,0x38e5ff,0xffe033,0xa855f7],sfx:'sfx-smash'},
        funneltunnel:{kind:'leaves',colors:[0xf59e0b,0xea580c,0x84cc16,0xfacc15],sfx:'sfx-leaves'},
        roaringfalls:{kind:'rocks', colors:[0x78716c,0x57534e,0x84cc16,0xa8a29e],sfx:'sfx-smash'},
        chillycastle:{kind:'crates',colors:[0x93c5fd,0xdbeafe,0x64748b,0xb45309],sfx:'sfx-gatecrash'},
        daringdocks: {kind:'crates',colors:[0xb45309,0xd97706,0x78350f,0x0284c7],sfx:'sfx-gatecrash'},
        thomas:{kind:'leaves',colors:[0xf59e0b,0xea580c,0x84cc16,0xfacc15],sfx:'sfx-leaves'},
        percy: {kind:'leaves',colors:[0x22c55e,0xf59e0b,0xeab308,0xd97706],sfx:'sfx-leaves'},
        james: {kind:'crates',colors:[0xb45309,0xd97706,0x78350f],sfx:'sfx-gatecrash'},
        emily: {kind:'rocks', colors:[0x9a6b4c,0x7c5138,0xb88664],sfx:'sfx-smash'},
        toby:  {kind:'crates',colors:[0xd4a348,0xa16207,0x854d0e],sfx:'sfx-gatecrash'}
      }[track.id]||{kind:'leaves',colors:[0xf59e0b,0xea580c],sfx:'sfx-leaves'};
      const fracs=obsFracs;
      ['p1','p2'].forEach((who,li)=>{
        const laneX=li===0?-2.45:2.45;
        fracs.forEach((f,idx)=>{
          const g=new THREE.Group();
          if(theme.kind==='crates'){
            for(let k=0;k<3;k++){
              const m=new THREE.Mesh(new THREE.BoxGeometry(1.15,.95,1.05),new THREE.MeshLambertMaterial({color:theme.colors[k%theme.colors.length]}));
              m.position.set(k===2?0:(k===0?-.6:.6),k===2?1.4:.5,k===2?0:(k===0?.15:-.15));m.rotation.y=(k-1)*.18;g.add(m);
            }
          }else if(theme.kind==='rocks'){
            for(let k=0;k<5;k++){
              const r=.45+(k%3)*.22,m=new THREE.Mesh(new THREE.DodecahedronGeometry(r,0),new THREE.MeshLambertMaterial({color:theme.colors[k%theme.colors.length]}));
              m.position.set((k-2)*.42,r*.75,(k%2?-.28:.28));m.rotation.set(k,k*1.3,0);g.add(m);
            }
          }else{
            for(let k=0;k<7;k++){
              const a=k*1.1,rad=k<2?.2:.85,m=new THREE.Mesh(new THREE.DodecahedronGeometry(.58-(k%2)*.14,0),new THREE.MeshLambertMaterial({color:theme.colors[k%theme.colors.length]}));
              m.scale.set(1.25,.55,1.25);m.position.set(Math.cos(a)*rad,.32+(k<2?.42:0),Math.sin(a)*rad*.7);m.rotation.y=a;g.add(m);
            }
          }
          g.position.set(laneX,.2,-lapLen*f*this.worldScale);
          this.scene.add(g);
          this.obstacleMeshes.push({who,idx,group:g,colors:theme.colors,sfx:theme.sfx});
        });
      });
    }
    smashObstacle(who,idx) {
      const obs=this.obstacleMeshes.find(o=>o.who===who&&o.idx===idx);if(!obs)return null;
      obs.group.visible=false;
      const origin=obs.group.position.clone();
      const count=this.mobileGPU?8:12;
      for(let i=0;i<count;i++){
        const col=obs.colors[i%obs.colors.length];
        const mesh=new THREE.Mesh(new THREE.BoxGeometry(.42,.32,.42),new THREE.MeshLambertMaterial({color:col}));
        mesh.position.copy(origin).add(new THREE.Vector3((Math.random()-.5)*1.4,.4+Math.random()*.7,(Math.random()-.5)*1.2));
        this.scene.add(mesh);
        this.debris.push({mesh,vx:(Math.random()-.5)*14,vy:6+Math.random()*9,vz:(Math.random()-.5)*14,rx:(Math.random()-.5)*12,ry:(Math.random()-.5)*12,age:0});
      }
      return obs.sfx;
    }
    spawnBoostVfx(key,r,dt) {
      const root=this.trainRoots[key];if(!root||this.fxParticles.length>(this.mobileGPU?40:80))return;
      if(Math.random()>Math.min(1,dt*34))return;
      const type=r.char.boostType||'fire';
      const palette={fire:[0xff4500,0xff9900,0xffe033],thunder:[0x25d4ff,0xfff266,0xffffff],water:[0x00c8ff,0x7ce8ff,0xffffff],wind:[0x4ef278,0xb6ffca,0xffffff],star:[0xffe033,0xff66cc,0xffffff]}[type]||[0xffe033];
      const col=palette[Math.floor(Math.random()*palette.length)];
      const mat=new THREE.SpriteMaterial({map:this.fxTexture,color:col,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.92});
      const sp=new THREE.Sprite(mat);
      const back=new THREE.Vector3(0,0,-1).applyQuaternion(root.quaternion),right=new THREE.Vector3(1,0,0).applyQuaternion(root.quaternion);
      const side=(Math.random()-.5)*2.4;
      sp.position.copy(root.position).addScaledVector(back,1.6+Math.random()*1.4).addScaledVector(right,side);
      sp.position.y+=type==='water'?.6+Math.random()*.7:1.2+Math.random()*1.8;
      const sz=type==='star'?.95:.75+Math.random()*.55;sp.scale.set(sz,sz,sz);
      this.scene.add(sp);
      this.fxParticles.push({sprite:sp,vx:back.x*4+right.x*side*(type==='water'?2.4:.8),vy:type==='water'?3.5+Math.random()*2.5:1.5+Math.random()*2.2,vz:back.z*4+right.z*side*(type==='water'?2.4:.8),age:0,life:.52,grav:type==='water'?12:0});
    }
    placeholder(c) {
      const g=new THREE.Group(),mat=new THREE.MeshStandardMaterial({color:c.color,roughness:.52,metalness:.08}),black=new THREE.MeshStandardMaterial({color:0x17222b,roughness:.62});
      const boiler=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.05,3.8,18),mat);boiler.rotation.x=Math.PI/2;boiler.position.set(0,1.55,.4);g.add(boiler);
      const cab=new THREE.Mesh(new THREE.BoxGeometry(2.35,2.8,2.2),mat);cab.position.set(0,1.55,-2);g.add(cab);
      const face=new THREE.Mesh(new THREE.CylinderGeometry(.87,.87,.26,24),new THREE.MeshStandardMaterial({color:0xd8d0c6,roughness:.75}));face.rotation.x=Math.PI/2;face.position.set(0,1.55,2.4);g.add(face);
      [-.95,.95].forEach(x=>[-1.8,.2,1.7].forEach(z=>{const w=new THREE.Mesh(new THREE.CylinderGeometry(.58,.58,.34,16),black);w.rotation.z=Math.PI/2;w.position.set(x,.55,z);g.add(w)}));g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g;
    }
    makeHatMesh(style) {
      if(style==='party'){
        const g=new THREE.Group();
        const cone=new THREE.Mesh(new THREE.ConeGeometry(.62,1.35,14),new THREE.MeshStandardMaterial({color:0xff3b7f,roughness:.45}));
        cone.position.y=.68; g.add(cone);
        const rim=new THREE.Mesh(new THREE.TorusGeometry(.6,.12,8,18),new THREE.MeshStandardMaterial({color:0xffe033,roughness:.35}));
        rim.rotation.x=Math.PI/2; rim.position.y=.08; g.add(rim);
        const pom=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),new THREE.MeshStandardMaterial({color:0x38e5ff,roughness:.3}));
        pom.position.y=1.4; g.add(pom);
        return g;
      }
      if(style==='crown'||style==='gold'){
        const g=new THREE.Group(), goldMat=new THREE.MeshStandardMaterial({color:0xffcf24,metalness:.72,roughness:.22,emissive:0x6e4700,emissiveIntensity:.28});
        const band=new THREE.Mesh(new THREE.CylinderGeometry(.68,.56,.42,14),goldMat);
        band.position.y=.22; g.add(band);
        const jewels=[0xe51b3d,0x19a8ff,0x22d16c,0xe51b3d,0x19a8ff];
        for(let i=0;i<5;i++){
          const a=i*Math.PI*2/5;
          const pt=new THREE.Mesh(new THREE.ConeGeometry(.19,.52,6),goldMat);
          pt.position.set(Math.cos(a)*.56,.62,Math.sin(a)*.56); g.add(pt);
          const gem=new THREE.Mesh(new THREE.SphereGeometry(.11,8,8),new THREE.MeshBasicMaterial({color:jewels[i]}));
          gem.position.set(Math.cos(a)*.65,.24,Math.sin(a)*.65); g.add(gem);
        }
        return g;
      }
      return null;
    }
    attachDecorToEngine(holder, instance, hatStyle) {
      if(!hatStyle||hatStyle==='none')return;
      if(hatStyle==='gold'){
        instance.traverse(part=>{
          if(!part.isMesh||part.userData?.isEye||part.userData?.isEyelid)return;
          const m=part.material.clone();
          m.color=new THREE.Color(0xffd74a);
          if(m.emissive)m.emissive=new THREE.Color(0x4d3000);
          if('shininess' in m){m.shininess=75;m.specular=new THREE.Color(0xfff5b8)}
          part.material=m;
        });
      }
      const hat=this.makeHatMesh(hatStyle);
      if(hat){
        const b=new THREE.Box3().setFromObject(instance);
        hat.position.set(0,Math.max(2.3,b.max.y-.14),-.28);
        holder.add(hat);
      }
    }
    attachHeadlight(root) {
      const targetObj=new THREE.Object3D(); targetObj.position.set(0,.4,26); root.add(targetObj);
      const spot=new THREE.SpotLight(0xfff4c2,0,98,Math.PI/4.8,.48,1.05);
      spot.position.set(0,1.75,2.25); spot.target=targetObj; root.add(spot);
      const bulb=new THREE.Mesh(new THREE.SphereGeometry(.26,10,8),new THREE.MeshBasicMaterial({color:0xfff9d6}));
      bulb.position.set(0,1.72,2.38); bulb.visible=false; root.add(bulb);
      const coneGeo=new THREE.ConeGeometry(3.6,15.5,16,1,true);
      coneGeo.translate(0,-7.75,0); coneGeo.rotateX(-Math.PI/2);
      if(!this.beamTexture){const cv=document.createElement('canvas');cv.width=8;cv.height=64;const cx=cv.getContext('2d'),gr=cx.createLinearGradient(0,0,0,64);gr.addColorStop(0,'rgba(255,246,190,.92)');gr.addColorStop(.55,'rgba(255,240,165,.32)');gr.addColorStop(1,'rgba(255,240,165,0)');cx.fillStyle=gr;cx.fillRect(0,0,8,64);this.beamTexture=new THREE.CanvasTexture(cv)}
      const cone=new THREE.Mesh(coneGeo,new THREE.MeshBasicMaterial({map:this.beamTexture,color:0xfff3b0,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
      cone.position.set(0,1.65,2.35); cone.visible=false; root.add(cone);
      return {spot,bulb,cone};
    }
    makeWagonMesh(kind) {
      const g=new THREE.Group(), wheels=[];
      const chassis=new THREE.Mesh(new THREE.BoxGeometry(2.15,.36,4.05),new THREE.MeshStandardMaterial({color:0x2b3640,roughness:.7}));
      chassis.position.y=.62; chassis.castShadow=true; g.add(chassis);
      const bar=new THREE.Mesh(new THREE.BoxGeometry(.22,.16,.9),new THREE.MeshStandardMaterial({color:0x1b232a,roughness:.8}));
      bar.position.set(0,.58,2.3); g.add(bar);
      const wheelMat=new THREE.MeshStandardMaterial({color:0x1c252e,roughness:.6,metalness:.3});
      [-1.02,1.02].forEach(x=>[-1.25,1.25].forEach(z=>{
        const w=new THREE.Mesh(new THREE.CylinderGeometry(.48,.48,.24,14),wheelMat);
        w.rotation.z=Math.PI/2; w.position.set(x,.48,z); g.add(w); wheels.push(w);
      }));
      if(kind==='coach'){
        const body=new THREE.Mesh(new THREE.BoxGeometry(2.2,1.75,3.85),new THREE.MeshStandardMaterial({color:0xe88b25,roughness:.55}));
        body.position.y=1.65; body.castShadow=true; g.add(body);
        const roof=new THREE.Mesh(new THREE.CylinderGeometry(1.12,1.12,3.95,12,1,false,0,Math.PI),new THREE.MeshStandardMaterial({color:0xf3ebd8,roughness:.65}));
        roof.rotation.z=Math.PI/2; roof.rotation.y=Math.PI/2; roof.position.y=2.45; roof.scale.set(1,.42,1); g.add(roof);
        const winMat=new THREE.MeshBasicMaterial({color:0xfff2a6});
        [-1.12,1.12].forEach(x=>[-1.1,0,1.1].forEach(z=>{const w=new THREE.Mesh(new THREE.PlaneGeometry(.72,.62),winMat);w.position.set(x,1.8,z);w.rotation.y=x>0?Math.PI/2:-Math.PI/2;g.add(w)}));
      }else if(kind==='timber'){
        const wallMat=new THREE.MeshStandardMaterial({color:0x8a5832,roughness:.85});
        const bed=new THREE.Mesh(new THREE.BoxGeometry(2.1,.45,3.8),wallMat); bed.position.y=1.0; g.add(bed);
        const logMat=new THREE.MeshStandardMaterial({color:0x6d4222,roughness:.92});
        [[-.52,1.52],[.52,1.52],[0,2.08]].forEach(([x,y])=>{
          const log=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,3.55,10),logMat);
          log.rotation.x=Math.PI/2; log.position.set(x,y,0); log.castShadow=true; g.add(log);
        });
      }else if(kind==='star'){
        const body=new THREE.Mesh(new THREE.BoxGeometry(2.15,1.25,3.7),new THREE.MeshStandardMaterial({color:0x6a3de8,roughness:.45}));
        body.position.y=1.4; body.castShadow=true; g.add(body);
        const star=new THREE.Mesh(new THREE.OctahedronGeometry(.82,0),new THREE.MeshStandardMaterial({color:0xffe033,emissive:0xff9800,emissiveIntensity:.45,metalness:.5,roughness:.2}));
        star.position.set(0,2.55,0); g.add(star); g.userData.spinProp=star;
      }else{
        const boxMat=new THREE.MeshStandardMaterial({color:0xd9383a,roughness:.55});
        const bed=new THREE.Mesh(new THREE.BoxGeometry(2.15,.82,3.8),boxMat); bed.position.y=1.18; bed.castShadow=true; g.add(bed);
        const gifts=[{c:0xffd43a,r:0xe5253c,x:-.45,z:-.9,s:.85},{c:0x22c96d,r:0xfff176,x:.48,z:-.2,s:.95},{c:0x24b7f1,r:0xff4fa3,x:-.28,z:.85,s:.92}];
        gifts.forEach(gf=>{
          const b=new THREE.Mesh(new THREE.BoxGeometry(gf.s,gf.s,gf.s),new THREE.MeshStandardMaterial({color:gf.c,roughness:.4}));
          b.position.set(gf.x,1.58+gf.s*.5,gf.z); b.rotation.y=.22; g.add(b);
          const rib=new THREE.Mesh(new THREE.BoxGeometry(gf.s+.06,gf.s+.06,.16),new THREE.MeshBasicMaterial({color:gf.r}));
          rib.position.copy(b.position); rib.rotation.y=.22; g.add(rib);
        });
      }
      g.userData.wheels=wheels;
      return g;
    }
    buildCargoWagons(cargoId) {
      this.cargoWagons=[];
      const kinds={gifts:['gift'],coaches:['coach','coach'],partytrain:['timber','gift','star']}[cargoId]||[];
      kinds.forEach((k,idx)=>{
        const w=this.makeWagonMesh(k);
        w.position.set(-2.45,.18,(idx+1)*5.4);
        this.scene.add(w);
        this.cargoWagons.push(w);
      });
    }
    addEngine(key,c,laneX,applyDecor=false) {
      const root=new THREE.Group(),holder=new THREE.Group();root.add(holder);holder.add(this.placeholder(c));
      const bs=BOOST_STYLES[c.boostType]||BOOST_STYLES.fire;
      const glow=new THREE.PointLight(bs.hex,0,12);glow.position.set(0,2.2,1);root.add(glow);
      const aura=new THREE.Mesh(new THREE.TorusGeometry(2.15,.14,8,28),new THREE.MeshBasicMaterial({color:bs.hex,transparent:true,opacity:.78,blending:THREE.AdditiveBlending,depthWrite:false}));
      aura.rotation.x=Math.PI/2;aura.position.set(0,1.5,0);aura.visible=false;root.add(aura);
      const headlight=this.attachHeadlight(root);
      root.userData={holder,glow,aura,headlight,boostType:c.boostType||'fire'};root.position.set(laneX,.18,0);this.scene.add(root);this.trainRoots[key]=root;
      this.loadEngine(c).then(proto=>{
        if(!this.trainRoots[key]||this.trainRoots[key]!==root)return;
        holder.clear();const instance=proto.clone(true);holder.add(instance);root.userData.eyes=[];root.userData.eyelids=[];root.userData.wheels=[];
        instance.traverse(part=>{if(part.userData?.isEye)root.userData.eyes.push(part);if(part.userData?.isEyelid)root.userData.eyelids.push(part);if(part.userData?.isWheel)root.userData.wheels.push(part)});
        if(applyDecor)this.attachDecorToEngine(holder,instance,save.decor.hat);
        this.applyWeather(save.settings.weather);
      }).catch(err=>console.warn('Engine model fallback:',c.id,err));
    }
    loadEngine(c) {
      if(this.modelCache.has(c.id))return this.modelCache.get(c.id);
      const modelReady=location.protocol==='file:'?this.ensureOfflineBundle(`model-${c.id}`):Promise.resolve();
      const promise=modelReady.then(()=>Promise.all([
        this.fetchGzipText(`assets/models/${c.id}.obj.gz`).then(text=>this.loader.parse(text)),
        this.loadTrackTexture(`assets/textures3d/${c.id}.jpg`)
      ])).then(([obj,texture])=>{
        texture.encoding=THREE.sRGBEncoding;texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.magFilter=THREE.LinearFilter;texture.minFilter=THREE.LinearMipmapLinearFilter;texture.generateMipmaps=true;texture.anisotropy=Math.min(this.mobileGPU?4:8,this.renderer.capabilities.getMaxAnisotropy());
        // Unity material is AlphaTest-Diffuse. Lambert lighting and the recovered
        // per-engine tint reproduce that legacy mobile shader more closely than PBR.
        const tint={thomas:0xd9d9d9,james:0xcacaca}[c.id]||0xffffff;
        const material=new THREE.MeshPhongMaterial({map:texture,color:tint,alphaTest:.5,side:THREE.FrontSide,shininess:0,specular:0x000000,flatShading:false});
        obj.traverse(child=>{
          if(!child.isMesh)return;child.geometry.normalizeNormals();child.material=material;child.castShadow=true;child.receiveShadow=true;
          // The APK stores each eyeball as its own mesh. Give it a local pivot so the
          // original textured pupil can glance around during the race.
          if(/^Eye_(Right|Left|Righht|left)/i.test(child.name)){
            child.geometry.computeBoundingBox();const eyeCenter=child.geometry.boundingBox.getCenter(new THREE.Vector3());
            child.geometry.translate(-eyeCenter.x,-eyeCenter.y,-eyeCenter.z);child.position.copy(eyeCenter);child.userData.isEye=true;
          }else if(/^EyeLids/i.test(child.name)){
            child.geometry.computeBoundingBox();const lidCenter=child.geometry.boundingBox.getCenter(new THREE.Vector3());
            child.geometry.translate(-lidCenter.x,-lidCenter.y,-lidCenter.z);child.position.copy(lidCenter);child.userData.isEyelid=true;
          }else if(/^Wheel_\d+/i.test(child.name)){
            child.geometry.computeBoundingBox();const wCenter=child.geometry.boundingBox.getCenter(new THREE.Vector3());
            child.geometry.translate(-wCenter.x,-wCenter.y,-wCenter.z);child.position.copy(wCenter);child.userData.isWheel=true;
          }
        });
        // The prefab hierarchy (including the separate left eye, right eye and eyelid
        // transforms) is baked into the OBJ. Convert the prefab axes once here; the
        // race root then aligns the resulting +Z nose axis to the recovered route tangent.
        obj.rotation.y=Math.PI/2;obj.updateMatrixWorld(true);
        const box=new THREE.Box3().setFromObject(obj),center=box.getCenter(new THREE.Vector3());
        obj.position.x-=center.x;obj.position.y-=box.min.y;obj.position.z-=center.z;
        const pivot=new THREE.Group();pivot.add(obj);return pivot;
      });this.modelCache.set(c.id,promise);return promise;
    }
    spawnSmoke(p) {
      const root=this.trainRoots[p.who];if(!root)return;
      const style=p.who==='p1'?(save.decor.smoke||'classic'):'classic';
      let map=this.smokeTexture, col=0xffffff, op=.68, additive=false, spin=0, wobble=0;
      if(style==='rainbow'){
        const cols=[0xff3b30,0xff9500,0xffcc00,0x34c759,0x00c7be,0x007aff,0xaf52de];
        col=cols[(this.rainbowIdx++)%cols.length]; op=.84;
      }else if(style==='bubbles'){
        map=this.bubbleTexture||this.smokeTexture;
        const cols=[0x8ce8ff,0xffb3e6,0xc2f5ff,0xd6b8ff];
        col=cols[Math.floor(Math.random()*cols.length)]; op=.9; wobble=1.8;
      }else if(style==='stars'){
        map=this.starTexture||this.smokeTexture;
        const cols=[0xffe033,0xff66cc,0x4ce8ff,0xffffff];
        col=cols[Math.floor(Math.random()*cols.length)]; op=.95; additive=true; spin=3.5;
      }
      const mat=new THREE.SpriteMaterial({map,transparent:true,depthWrite:false,color:col,opacity:op,blending:additive?THREE.AdditiveBlending:THREE.NormalBlending});
      const sprite=new THREE.Sprite(mat);
      sprite.position.set(root.position.x+(Math.random()-.5)*.3,root.position.y+3.35,root.position.z+.25);sprite.scale.set(.78,.78,.78);
      this.scene.add(sprite);this.smoke.push({sprite,age:0,drift:p.drift*.002,spin,wobble,phase:Math.random()*6.28});p.spawned3D=true;
    }
    orientStuntSides() {
      if(!this.curves?.p1||!this.curves?.p2)return;
      ['p1','p2'].forEach(key=>{
        const curve=this.curves[key], other=this.curves[key==='p1'?'p2':'p1'];
        (curve.jumpZones||[]).forEach(z=>{
          if(z.isUnity)return;
          const pSelf=curve.getPointAt(z.airStart), pOther=other.getPointAt(z.airStart);
          const toOther=pOther.clone().sub(pSelf);
          z.sideSign=toOther.lengthSq()>.25?(toOther.dot(z.baseRight)>=0?-1:1):(key==='p1'?-1:1);
        });
      });
    }
    computeJumpOrbitCamera(focus, jump, isSplit=false) {
      const worldUp=new THREE.Vector3(0,1,0);
      const fb=isSplit?8:0;
      // Authentic Budge Studios Unity Cinemachine Dolly Camera when available!
      if(jump.zone.isUnity){
        if(jump.dollyPos&&jump.dollyBlend>.01){
          const dist=jump.dollyPos.distanceTo(focus);
          // Telephoto zoom automatically keeps Thomas crisp & hero-sized even from 50-70u waterfall dollies!
          const fov=clamp(58-(Math.max(0,dist-22)*.42),34,58)+fb;
          const look=focus.clone().addScaledVector(worldUp,1.45);
          return { pos:jump.dollyPos, look, fov, blend:jump.dollyBlend, lerpRate:8.5 };
        }
        return null;
      }
      const z=jump.zone, sideAxis=z.baseRight.clone().multiplyScalar(z.sideSign||-1), fwdAxis=z.entryFwd;
      const sm=x=>{const c=clamp(x,0,1);return c*c*(3-2*c);};
      const dm=isSplit?1.18:1.0;
      if(jump.phase==='air'){
        const orbitProg=sm(jump.u/.84);
        const theta=orbitProg*2.14;
        const R=(11.5+8.0*Math.sin(clamp(jump.u*1.08,0,1)*Math.PI*.72))*dm;
        const H=4.5+3.2*Math.sin(jump.u*Math.PI);
        const pos=focus.clone().addScaledVector(fwdAxis,-Math.cos(theta)*R).addScaledVector(sideAxis,Math.sin(theta)*R).addScaledVector(worldUp,H);
        const look=focus.clone().addScaledVector(worldUp,1.25).addScaledVector(fwdAxis,2.6*(1-orbitProg*.75));
        const fov=60+fb+4.5*Math.sin(jump.u*Math.PI);
        return { pos, look, fov, blend:sm(jump.u/.14), lerpRate:11.0 };
      }
      const backProg=sm(jump.exitU);
      const theta=(1-backProg)*2.14;
      const R=(11.5+4.5*(1-backProg))*dm;
      const H=4.5;
      const pos=focus.clone().addScaledVector(fwdAxis,-Math.cos(theta)*R).addScaledVector(sideAxis,Math.sin(theta)*R).addScaledVector(worldUp,H);
      const look=focus.clone().addScaledVector(worldUp,1.5).addScaledVector(fwdAxis,1.5+backProg*8.5);
      return { pos, look, fov:62+fb, blend:1-backProg, lerpRate:9.5 };
    }
    spawnAirTrail(who) {
      const root=this.trainRoots[who]; if(!root||!this.scene||!save.settings.motion)return;
      const mat=new THREE.SpriteMaterial({map:this.smokeTexture||this.fxTexture,color:0xe8f9ff,transparent:true,opacity:.68,blending:THREE.AdditiveBlending,depthWrite:false});
      const sp=new THREE.Sprite(mat);
      const back=new THREE.Vector3(0,1.1,-2.2).applyQuaternion(root.quaternion);
      sp.position.copy(root.position).add(back); sp.scale.setScalar(1.35); this.scene.add(sp);
      this.fxParticles.push({sprite:sp,age:0,life:.52,vx:(Math.random()-.5)*.8,vy:.35,vz:(Math.random()-.5)*.8,grav:0});
    }
    spawnLandingSparks(who) {
      const root=this.trainRoots[who]; if(!root||!this.scene||!save.settings.motion)return;
      const cols=[0xff3b30,0xffe033,0xff9500,0x38b8ff,0xffffff];
      const origin=root.position.clone().add(new THREE.Vector3(0,.4,0));
      for(let i=0;i<(this.mobileGPU?14:26);i++){
        const mat=new THREE.SpriteMaterial({map:this.starTexture||this.fxTexture,color:cols[i%cols.length],transparent:true,opacity:.98,blending:THREE.AdditiveBlending,depthWrite:false});
        const sp=new THREE.Sprite(mat);
        sp.position.copy(origin); sp.scale.setScalar(.55+Math.random()*.65); this.scene.add(sp);
        const ang=Math.random()*Math.PI*2, spd=4+Math.random()*11;
        this.fxParticles.push({sprite:sp,age:0,life:.45+Math.random()*.35,vx:Math.cos(ang)*spd,vy:3.5+Math.random()*8,vz:Math.sin(ang)*spd,grav:18});
      }
    }
    spawnStuntSparkles(who) {
      const root=this.trainRoots[who]; if(!root||!this.scene||!save.settings.motion)return;
      const cols=[0xffe033,0x38e5ff,0xff75c3,0xffffff];
      const origin=root.position.clone().add(new THREE.Vector3(0,1.6,0));
      for(let i=0;i<(this.mobileGPU?10:18);i++){
        const mat=new THREE.SpriteMaterial({map:this.starTexture||this.fxTexture,color:cols[i%cols.length],transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false});
        const sp=new THREE.Sprite(mat);
        sp.position.copy(origin); sp.scale.setScalar(.65+Math.random()*.75); this.scene.add(sp);
        const ang=Math.random()*Math.PI*2, spd=3+Math.random()*8;
        this.fxParticles.push({sprite:sp,age:0,life:.65+Math.random()*.35,vx:Math.cos(ang)*spd,vy:3+Math.random()*7,vz:Math.sin(ang)*spd,grav:8});
      }
    }
    spawnFinishBurst(who) {
      const root=this.trainRoots[who]; if(!root||!this.scene)return;
      const cols=[0xffe033,0xff4d6d,0x38e5ff,0x4ef278,0xb76bff,0xffffff];
      const origin=root.position.clone().add(new THREE.Vector3(0,2.8,0));
      for(let i=0;i<(this.mobileGPU?18:32);i++){
        const mat=new THREE.SpriteMaterial({map:this.starTexture||this.fxTexture,color:cols[i%cols.length],transparent:true,opacity:.98,blending:THREE.AdditiveBlending,depthWrite:false});
        const sp=new THREE.Sprite(mat);
        sp.position.copy(origin); sp.scale.setScalar(.85+Math.random()*.9); this.scene.add(sp);
        const ang=Math.random()*Math.PI*2, spd=4+Math.random()*11;
        this.fxParticles.push({sprite:sp,age:0,life:.85+Math.random()*.5,vx:Math.cos(ang)*spd,vy:5+Math.random()*10,vz:Math.sin(ang)*spd,grav:10});
      }
    }
    render(currentRace,time,dt) {
      if(!this.active||!this.scene||!this.renderer)return;
      this.rainbowTimeUniform.value=time;
      if(this.cosmicAnim.length){
        this.cosmicAnim.forEach(o=>{
          if(o.userData.cosmicSpin)o.rotation.y+=o.userData.cosmicSpin*dt;
          if(o.userData.spinZ)o.rotation.z+=o.userData.spinZ*dt;
          if(o.userData.bob){
            const b=o.userData.bob;
            o.position.y=b.baseY+Math.sin(time*b.speed+b.phase)*b.amp;
          }
          if(o.userData.comet){
            const cm=o.userData.comet, span=560;
            const x=((time*cm.speed+cm.phase*110)%span)-200;
            o.position.set(x, cm.y-x*.06, cm.z);
          }
        });
      }
      const lapLen=currentRace.lapLength||720;
      const isFree=currentRace.mode==='free';
      const lapFrac=d=>d>=(isFree?lapLen:currentRace.target)?1:clamp((d%lapLen)/lapLen,0,1);
      const p1LapDist=currentRace.p1.distance>=(isFree?lapLen:currentRace.target)?lapLen:(currentRace.p1.distance%lapLen);
      const p2LapDist=(!isFree&&currentRace.p2.distance>=currentRace.target)?lapLen:(currentRace.p2.distance%lapLen);
      const center=isFree?p1LapDist:(p1LapDist+p2LapDist)/2,cz=-center*this.worldScale;
      const animateBoostAura=(key,r,root,i)=>{
        const h=root.userData.holder;
        const wheelie=(r.char.boostType==='water'&&r.boostFx>0)?-Math.sin(clamp(r.boostFx/.85,0,1)*Math.PI)*.22:0;
        const bump=r.bumpFx>0?Math.sin(time*55)*r.bumpFx*.16:0;
        // All 4 original Unity eStuntType 360° motions (BARREL_LEFT/RIGHT, BACK_FLIP, FRONT_FLIP) + OnJumpSquashDone!
        const p=r.trickActive?clamp(r.trickProg,0,1):0;
        const eased=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
        const trickAng=r.trickActive?eased*Math.PI*2:0;
        const tt=r.trickType||'barrel_left';
        const trickRoll=r.trickActive?(tt==='barrel_left'?trickAng:(tt==='barrel_right'?-trickAng:0)):0;
        const trickFlip=r.trickActive?(tt==='back_flip'?-trickAng:(tt==='front_flip'?trickAng:0)):0;
        const centerLift=r.trickActive?(1.35*(1-Math.cos(trickAng))+Math.sin(p*Math.PI)*.9):0;
        const sq=r.landBounce>0?Math.sin(clamp(r.landBounce/.34,0,1)*Math.PI):0;
        h.position.y=Math.sin(time*10+i)*Math.min(.08,r.velocity*.002)+centerLift-sq*.22;
        h.scale.set(1+sq*.14, 1-sq*.18, 1+sq*.08);
        h.rotation.z=Math.sin(time*8+i)*Math.min(.015,r.velocity*.0003)+trickRoll;
        h.rotation.x=wheelie+bump+trickFlip;
        root.userData.glow.intensity=r.boostFx*9+(r.trickActive?4:0);
        const aura=root.userData.aura;
        if(aura){
          aura.visible=r.boostFx>0;
          if(r.boostFx>0){
            const s=1+Math.sin(time*18)*.14;aura.scale.set(s,s,1);
            aura.rotation.z=time*(r.char.boostType==='wind'?14:7);
            aura.rotation.x=Math.PI/2+(r.char.boostType==='thunder'?Math.sin(time*38)*.35:0);
            this.spawnBoostVfx(key,r,dt);
          }
        }
      };
      const camMode=save.settings.cameraMode==='wide'?'wide':'chase';
      const isSplit=currentRace.mode==='two'&&!currentRace.photoFinish;
      if(!this._viewSize)this._viewSize=new THREE.Vector2();
      this.renderer.getSize(this._viewSize);
      const vw=Math.max(2,this._viewSize.x), vh=Math.max(1,this._viewSize.y);
      let splitCamP1=null, splitCamP2=null;
      if(this.curves){
        const basisM=new THREE.Matrix4();
        ['p1','p2'].forEach((key,i)=>{
          const r=currentRace[key],root=this.trainRoots[key],curve=this.curves[key];if(!root||!curve)return;
          const t=lapFrac(r.distance),p=curve.getPointAt(t),tangent=curve.getTangentAt(t),up=curve.getUpAt(t);
          const right=new THREE.Vector3().crossVectors(up,tangent).normalize();
          root.position.copy(p).addScaledVector(up,.22);
          root.quaternion.setFromRotationMatrix(basisM.makeBasis(right,up,tangent));
          const simScale=currentRace.timeScale||1;
          animateBoostAura(key,r,root,i);
          if(r.jumpAir&&Math.random()<dt*22)this.spawnAirTrail(key);
          (root.userData.eyes||[]).forEach((eye,j)=>{eye.rotation.y=Math.sin(time*.85+i*.9)*.085;eye.rotation.z=Math.sin(time*.47+j)*.025});const bp=(time+i*1.1)%4.2,blink=bp<.14?Math.sin(bp/.14*Math.PI):0;(root.userData.eyelids||[]).forEach(lid=>lid.scale.y=1+blink*1.35);
          (root.userData.wheels||[]).forEach(w=>{w.rotation.z+=r.velocity*dt*simScale*.48});
        });
        // Articulated 3D Cargo Wagons following P1 along the exact 3D spline
        if(this.cargoWagons.length&&this.curves.p1){
          const p0=this.curves.p1.getPointAt(0),tan0=this.curves.p1.getTangentAt(0),up0=this.curves.p1.getUpAt(0);
          this.cargoWagons.forEach((wg,idx)=>{
            const wDist=currentRace.p1.distance-(idx+1)*5.5;
            let wp,wtan,wup;
            if(wDist<0){ wp=p0.clone().addScaledVector(tan0,wDist); wtan=tan0; wup=up0; }
            else { const wt=lapFrac(wDist); wp=this.curves.p1.getPointAt(wt); wtan=this.curves.p1.getTangentAt(wt); wup=this.curves.p1.getUpAt(wt); }
            const wright=new THREE.Vector3().crossVectors(wup,wtan).normalize();
            wg.position.copy(wp).addScaledVector(wup,.22);
            wg.quaternion.setFromRotationMatrix(basisM.makeBasis(wright,wup,wtan));
            (wg.userData.wheels||[]).forEach(w=>{w.rotation.z+=currentRace.p1.velocity*dt*(currentRace.timeScale||1)*.48});
            if(wg.userData.spinProp)wg.userData.spinProp.rotation.y=time*2.5;
          });
        }
        if(isSplit){
          const worldUp=new THREE.Vector3(0,1,0);
          const buildSplitPlayer=(key,posProp,lookProp,upProp,fovProp)=>{
            const curve=this.curves[key], t=lapFrac(currentRace[key].distance);
            const focus=curve.getPointAt(t), forward=curve.getTangentAt(t), railUp=curve.getUpAt(t);
            const loop=curve.getLoopAt?curve.getLoopAt(t):null;
            const jump=curve.getJumpAt?curve.getJumpAt(t):null;
            const loopB=loop?loop.blend:0;
            const desiredUp=loopB>.01?worldUp.clone().lerp(railUp,loopB).normalize():worldUp.clone();
            const up=loopB>.01?desiredUp:(Math.abs(forward.y)>.86?railUp:worldUp);
            const right=new THREE.Vector3().crossVectors(forward,up);if(right.lengthSq()<1e-4)right.crossVectors(forward,railUp);right.normalize();
            const isWide=camMode==='wide';
            const sideShift=isWide?(key==='p1'?-1.5:1.5):(key==='p1'?-.4:.4);
            let fwdOff=isWide?-18.2:-10.8, upOff=isWide?10.0:4.6;
            if(loopB>.01){ fwdOff=isWide?-19.5:-13.2; upOff=isWide?9.0:5.2; }
            else if(jump&&jump.phase==='ramp'){ fwdOff-=1.8*jump.lip; upOff-=1.2*jump.lip; }
            const desired=focus.clone().addScaledVector(forward,fwdOff).addScaledVector(up,upOff).addScaledVector(right,sideShift);
            const look=focus.clone().addScaledVector(forward,isWide?14:12).addScaledVector(up,1.9);
            let targetFov=isWide?78:74, lerpRate=8.5;
            const dollyCam=(!jump&&curve.getDollyCamAt)?curve.getDollyCamAt(t):null;
            if(jump&&(jump.phase==='air'||jump.phase==='exit'||jump.dollyPos)){
              const jc=this.computeJumpOrbitCamera(focus,jump,true);
              if(jc){
                desired.lerp(jc.pos,jc.blend);
                look.lerp(jc.look,jc.blend);
                targetFov+=(jc.fov-targetFov)*jc.blend;
                lerpRate=jc.lerpRate;
              }else if(jump.zone.isUnity){
                lerpRate=13.5;
              }
            }else if(dollyCam&&dollyCam.blend>.01){
              const dist=dollyCam.pos.distanceTo(focus);
              const dFov=clamp(62-(Math.max(0,dist-22)*.38),38,62)+8;
              desired.lerp(dollyCam.pos,dollyCam.blend);
              look.lerp(focus.clone().addScaledVector(worldUp,1.45),dollyCam.blend);
              targetFov+=(dFov-targetFov)*dollyCam.blend;
              lerpRate=7.5;
            }
            const alpha=this[posProp]?1-Math.exp(-lerpRate*Math.max(dt,.001)):1;
            if(!this[posProp]){this[posProp]=desired.clone();this[lookProp]=look.clone();this[upProp]=desiredUp.clone();this[fovProp]=targetFov;}
            else{this[posProp].lerp(desired,alpha);this[lookProp].lerp(look,alpha);this[upProp].lerp(desiredUp,alpha).normalize();this[fovProp]+=(targetFov-this[fovProp])*alpha;}
            return { pos:this[posProp], look:this[lookProp], up:this[upProp], focus, fov:this[fovProp] };
          };
          splitCamP1=buildSplitPlayer('p1','camPos','camLook','camUp','camFov1');
          splitCamP2=buildSplitPlayer('p2','camPos2','camLook2','camUp2','camFov2');
          this.updateWeather(splitCamP1.focus,dt,time);
          this.updateFallingGifts(currentRace,dt,time);
          this.trackCameraReady=true;
        }else{
          const camT=lapFrac(currentRace.p1.distance), worldUp=new THREE.Vector3(0,1,0);
          let desired, look, targetFov, camLerpRate = 8.5, desiredUp = worldUp.clone();
          let weatherFocus;
          if(currentRace.photoFinish){
            const leadKey=currentRace.winner||(currentRace.p1.distance>=currentRace.p2.distance?'p1':'p2');
            if(currentRace.mode==='two'&&leadKey==='p2'&&!currentRace.photoCamInit&&this.camPos2){
              this.camPos=this.camPos2.clone(); this.camLook=this.camLook2.clone();
              currentRace.photoCamInit=true;
            }
            const leadDist=currentRace[leadKey].distance;
            const leadT=lapFrac(leadDist);
            const pA=this.curves.p1.getPointAt(lapFrac(currentRace.p1.distance));
            const pB=this.curves.p2.getPointAt(lapFrac(currentRace.p2.distance));
            const pLead=this.curves[leadKey].getPointAt(leadT);
            const pairGap=pA.distanceTo(pB);
            const focus=pairGap<18?pLead.clone().lerp(leadKey==='p1'?pB:pA,.32):pLead.clone();
            const forward=this.curves[leadKey].getTangentAt(leadT), railUp=this.curves[leadKey].getUpAt(leadT);
            const up=Math.abs(forward.y)>.86?railUp:worldUp;
            const right=new THREE.Vector3().crossVectors(forward,up);if(right.lengthSq()<1e-4)right.crossVectors(forward,railUp);right.normalize();
            const sweep=currentRace.over?clamp((currentRace.photoElapsed-currentRace.photoCrossedAt)/1.35,0,1):0;
            const sideSign=(leadKey==='p1'?-1:1);
            const fwdOff=currentRace.over?(12.8-sweep*4.2):13.5;
            const sideOff=sideSign*(7.8-sweep*14.5);
            const upOff=currentRace.over?(4.4+sweep*2.2):4.6;
            desired=focus.clone().addScaledVector(forward,fwdOff).addScaledVector(up,upOff).addScaledVector(right,sideOff);
            look=focus.clone().addScaledVector(up,1.8).addScaledVector(forward,currentRace.over?1.0:-1.2);
            targetFov=currentRace.over?50:54;
            camLerpRate=currentRace.over?5.5:11.0;
            weatherFocus=focus;
          }else{
            const a=this.curves.p1.getPointAt(camT),b=this.curves.p2.getPointAt(camT);
            const laneGap=a.distanceTo(b);
            const loop=this.curves.p1.getLoopAt?this.curves.p1.getLoopAt(camT):null;
            const jump=this.curves.p1.getJumpAt?this.curves.p1.getJumpAt(camT):null;
            const loopB=loop?loop.blend:0;
            const focusWeight=(camMode==='chase'||loopB>.01)?0:(laneGap>14?0:(laneGap>9?.45*(1-(laneGap-9)/5):.45));
            const focus=a.clone().lerp(b,focusWeight),forward=this.curves.p1.getTangentAt(camT),railUp=this.curves.p1.getUpAt(camT);
            if(loopB>.01) desiredUp=worldUp.clone().lerp(railUp,loopB).normalize();
            const up=loopB>.01?desiredUp:(Math.abs(forward.y)>.86?railUp:worldUp);
            const right=new THREE.Vector3().crossVectors(forward,up);if(right.lengthSq()<1e-4)right.crossVectors(forward,railUp);right.normalize();
            const cp=CAMERA_MODES[camMode]||CAMERA_MODES.chase,co=cp.offset,cl=cp.lookOffset;
            let fwdOff=co[0], upOff=co[1], sideOff=co[2];
            if(loopB>.01){ fwdOff=camMode==='wide'?-19.5:-13.2; upOff=camMode==='wide'?9.0:5.2; sideOff=0; camLerpRate=10.0; }
            else if(jump&&jump.phase==='ramp'){ fwdOff-=1.8*jump.lip; upOff-=1.2*jump.lip; }
            desired=focus.clone().addScaledVector(forward,fwdOff).addScaledVector(up,upOff).addScaledVector(right,sideOff);
            look=focus.clone().addScaledVector(forward,cl[0]).addScaledVector(up,cl[1]).addScaledVector(right,cl[2]);
            targetFov=cp.fov;
            const dollyCam=(!jump&&this.curves.p1.getDollyCamAt)?this.curves.p1.getDollyCamAt(camT):null;
            if(jump&&(jump.phase==='air'||jump.phase==='exit'||jump.dollyPos)){
              const jc=this.computeJumpOrbitCamera(a,jump,false);
              if(jc){
                desired.lerp(jc.pos,jc.blend);
                look.lerp(jc.look,jc.blend);
                targetFov+=(jc.fov-targetFov)*jc.blend;
                camLerpRate=jc.lerpRate;
              }else if(jump.zone.isUnity){
                camLerpRate=13.5;
              }
            }else if(dollyCam&&dollyCam.blend>.01){
              const dist=dollyCam.pos.distanceTo(a);
              const dFov=clamp(58-(Math.max(0,dist-22)*.38),36,58);
              desired.lerp(dollyCam.pos,dollyCam.blend);
              look.lerp(a.clone().addScaledVector(worldUp,1.45),dollyCam.blend);
              targetFov+=(dFov-targetFov)*dollyCam.blend;
              camLerpRate=7.5;
            }
            weatherFocus=focus;
          }
          this.sun.position.copy(weatherFocus).add(new THREE.Vector3(-25,40,22));this.sunTarget.position.copy(weatherFocus);
          this.updateWeather(weatherFocus,dt,time);
          this.updateFallingGifts(currentRace,dt,time);
          const alpha=this.camPos?1-Math.exp(-camLerpRate*Math.max(dt,.001)):1;
          if(!this.camPos){this.camPos=desired.clone();this.camLook=look.clone();this.camUp=desiredUp.clone();}
          else{this.camPos.lerp(desired,alpha);this.camLook.lerp(look,alpha);this.camUp.lerp(desiredUp,alpha).normalize();}
          this.camera.aspect=vw/vh;
          if(Math.abs(this.camera.fov-targetFov)>.05)this.camera.fov+=(targetFov-this.camera.fov)*alpha;
          this.camera.updateProjectionMatrix();
          this.camera.up.copy(this.camUp);
          this.camera.position.copy(this.camPos);this.camera.lookAt(this.camLook);
          this.trackCameraReady=true;
        }
      }else{
        ['p1','p2'].forEach((key,i)=>{const r=currentRace[key],root=this.trainRoots[key];if(!root)return;const ld=r.distance>=(isFree?lapLen:currentRace.target)?lapLen:(r.distance%lapLen);root.position.z=-ld*this.worldScale;root.position.y=.18+Math.sin(time*10+i)*Math.min(.08,r.velocity*.002);root.rotation.set(0,Math.PI,Math.sin(time*8+i)*Math.min(.015,r.velocity*.0003));animateBoostAura(key,r,root,i);(root.userData.eyes||[]).forEach((eye,j)=>{eye.rotation.y=Math.sin(time*.85+i*.9)*.085;eye.rotation.z=Math.sin(time*.47+j)*.025});const bp=(time+i*1.1)%4.2,blink=bp<.14?Math.sin(bp/.14*Math.PI):0;(root.userData.eyelids||[]).forEach(lid=>lid.scale.y=1+blink*1.35);(root.userData.wheels||[]).forEach(w=>{w.rotation.z+=r.velocity*dt*.48})});
        this.cargoWagons.forEach((wg,idx)=>{wg.position.set(-2.45,.18,-p1LapDist*this.worldScale+(idx+1)*5.4);wg.rotation.set(0,Math.PI,0);(wg.userData.wheels||[]).forEach(w=>{w.rotation.z+=currentRace.p1.velocity*dt*.48})});
        this.updateWeather(new THREE.Vector3(0,2,cz),dt,time);
        this.updateFallingGifts(currentRace,dt,time);
        const isWide=camMode==='wide';
        if(isSplit){
          const z1=-p1LapDist*this.worldScale, z2=-p2LapDist*this.worldScale;
          splitCamP1={ pos:new THREE.Vector3(-2.45,isWide?11.5:6.4,z1+(isWide?21:13.5)), look:new THREE.Vector3(-2.45,1.8,z1-12), focus:new THREE.Vector3(-2.45,1.5,z1), fov:isWide?74:68 };
          splitCamP2={ pos:new THREE.Vector3( 2.45,isWide?11.5:6.4,z2+(isWide?21:13.5)), look:new THREE.Vector3( 2.45,1.8,z2-12), focus:new THREE.Vector3( 2.45,1.5,z2), fov:isWide?74:68 };
        }else{
          this.camera.aspect=vw/vh; this.camera.up.set(0,1,0); this.camera.updateProjectionMatrix();
          this.camera.position.set(isWide?6.2:3.6,isWide?13.6:7.0,cz+(isWide?23.5:14.2));this.camera.lookAt(0,1.9,cz-(isWide?14:11));
        }
      }
      this.cogMeshes.forEach((g,i)=>{g.visible=!currentRace.p1.collectedLap.has(i);g.rotation.z=time*2.6+i;g.rotation.y=Math.sin(time*1.3+i)*.28;if(g.userData.basePos&&g.userData.up)g.position.copy(g.userData.basePos).addScaledVector(g.userData.up,Math.sin(time*3.2+i)*.26)});
      this.obstacleMeshes.forEach(o=>{o.group.visible=!currentRace[o.who].smashedLap.has(o.idx)});
      this.debris.forEach(d=>{d.age+=dt;d.vy-=26*dt;d.mesh.position.x+=d.vx*dt;d.mesh.position.y+=d.vy*dt;d.mesh.position.z+=d.vz*dt;d.mesh.rotation.x+=d.rx*dt;d.mesh.rotation.y+=d.ry*dt;const sc=Math.max(.01,1-d.age/.9);d.mesh.scale.setScalar(sc)});
      this.debris=this.debris.filter(d=>{if(d.age<.9)return true;this.scene.remove(d.mesh);d.mesh.geometry.dispose();d.mesh.material.dispose();return false});
      this.fxParticles.forEach(f=>{f.age+=dt;f.vy-=f.grav*dt;f.sprite.position.x+=f.vx*dt;f.sprite.position.y+=f.vy*dt;f.sprite.position.z+=f.vz*dt;f.sprite.scale.multiplyScalar(1+dt*.6);f.sprite.material.opacity=Math.max(0,.92*(1-f.age/f.life))});
      this.fxParticles=this.fxParticles.filter(f=>{if(f.age<f.life)return true;this.scene.remove(f.sprite);f.sprite.material.dispose();return false});
      currentRace.particles.forEach(p=>{if(!p.spawned3D)this.spawnSmoke(p)});
      this.smoke.forEach(s=>{s.age+=dt;s.sprite.position.y+=dt*1.9;s.sprite.position.x+=s.drift+(s.wobble?Math.sin(time*5+s.phase)*s.wobble*dt:0);s.sprite.position.z+=dt*.35;s.sprite.scale.multiplyScalar(1+dt*.68);if(s.spin)s.sprite.material.rotation+=s.spin*dt;s.sprite.material.opacity=Math.max(0,.78-s.age*.62)});
      this.smoke=this.smoke.filter(s=>{if(s.age<1.22)return true;this.scene.remove(s.sprite);s.sprite.material.dispose();return false});
      currentRace.particles=currentRace.particles.filter(p=>!p.spawned3D);
      if(isSplit&&splitCamP1&&splitCamP2){
        const halfW=Math.floor(vw*.5), rightW=vw-halfW;
        this.renderer.setScissorTest(true);
        // Left viewport: Player 1
        this.renderer.setViewport(0,0,halfW,vh);
        this.renderer.setScissor(0,0,halfW,vh);
        this.camera.aspect=halfW/vh; this.camera.fov=splitCamP1.fov; this.camera.updateProjectionMatrix();
        this.camera.up.copy(splitCamP1.up||new THREE.Vector3(0,1,0));
        this.camera.position.copy(splitCamP1.pos); this.camera.lookAt(splitCamP1.look);
        this.sun.position.copy(splitCamP1.focus).add(new THREE.Vector3(-25,40,22)); this.sunTarget.position.copy(splitCamP1.focus);
        if(this.snowPoints&&this.snowPoints.visible)this.snowPoints.position.set(splitCamP1.focus.x,splitCamP1.focus.y+12,splitCamP1.focus.z);
        if(this.nightSkyGroup&&this.nightSkyGroup.visible)this.nightSkyGroup.position.copy(splitCamP1.focus);
        this.renderer.render(this.scene,this.camera);
        // Right viewport: Player 2
        this.renderer.setViewport(halfW,0,rightW,vh);
        this.renderer.setScissor(halfW,0,rightW,vh);
        this.camera.aspect=rightW/vh; this.camera.fov=splitCamP2.fov; this.camera.updateProjectionMatrix();
        this.camera.up.copy(splitCamP2.up||new THREE.Vector3(0,1,0));
        this.camera.position.copy(splitCamP2.pos); this.camera.lookAt(splitCamP2.look);
        this.sun.position.copy(splitCamP2.focus).add(new THREE.Vector3(-25,40,22)); this.sunTarget.position.copy(splitCamP2.focus);
        if(this.snowPoints&&this.snowPoints.visible)this.snowPoints.position.set(splitCamP2.focus.x,splitCamP2.focus.y+12,splitCamP2.focus.z);
        if(this.nightSkyGroup&&this.nightSkyGroup.visible)this.nightSkyGroup.position.copy(splitCamP2.focus);
        this.renderer.render(this.scene,this.camera);
        this.renderer.setScissorTest(false);
        this.renderer.setViewport(0,0,vw,vh);
      }else{
        this.renderer.setScissorTest(false);
        this.renderer.setViewport(0,0,vw,vh);
        this.renderer.render(this.scene,this.camera);
      }
      if(currentRace.photoCapturePending){
        currentRace.photoCapturePending=false;
        try{ currentRace.photoSnapshot=this.renderer.domElement.toDataURL('image/jpeg',.84); }catch(_){}
      }
    }
  }
  const threeRace=new ThreeRaceView($('#threeRace'));requestTrackPrefetch=(c,tr)=>threeRace.prefetch(c,tr);
  window.addEventListener('resize',()=>threeRace.resize());

  class ThreeResultView {
    constructor(host){this.host=host;this.renderer=null;this.scene=null;this.camera=null;this.model=null;this.eyes=[];this.eyelids=[];this.active=false;this.raf=0}
    init(){if(this.renderer)return;this.renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'high-performance'});this.renderer.setPixelRatio(Math.min(threeRace.mobileGPU?1:2,devicePixelRatio||1));this.renderer.shadowMap.enabled=!threeRace.mobileGPU;this.renderer.outputEncoding=THREE.sRGBEncoding;this.host.appendChild(this.renderer.domElement)}
    resize(){if(!this.renderer)return;const r=this.host.getBoundingClientRect();this.renderer.setSize(Math.max(1,r.width),Math.max(1,r.height),false);if(this.camera){this.camera.aspect=Math.max(1,r.width)/Math.max(1,r.height);this.camera.updateProjectionMatrix()}}
    start(c){this.init();this.scene=new THREE.Scene();this.camera=new THREE.PerspectiveCamera(34,1,.1,100);this.camera.position.set(7,5.2,10);this.camera.lookAt(0,1.35,0);this.scene.add(new THREE.HemisphereLight(0xe8f8ff,0x3d5431,1.55));const sun=new THREE.DirectionalLight(0xfff1d2,2);sun.position.set(-5,10,8);sun.castShadow=true;this.scene.add(sun);const floor=new THREE.Mesh(new THREE.CircleGeometry(5.2,48),new THREE.ShadowMaterial({opacity:.24}));floor.rotation.x=-Math.PI/2;floor.position.y=-.05;floor.receiveShadow=true;this.scene.add(floor);this.model=null;this.eyes=[];this.eyelids=[];this.wheels=[];this.active=true;this.resize();$('#resultScreen').classList.remove('result-3d-ready');
      threeRace.loadEngine(c).then(proto=>{if(!this.active)return;this.model=proto.clone(true);const sz=new THREE.Box3().setFromObject(this.model).getSize(new THREE.Vector3());const fit=Math.min(1,7.4/Math.max(sz.x,sz.y*1.5,sz.z,1));this.model.scale.setScalar(fit);this.model.rotation.y=-.5;this.model.traverse(x=>{if(x.userData?.isEye)this.eyes.push(x);if(x.userData?.isEyelid)this.eyelids.push(x);if(x.userData?.isWheel)this.wheels.push(x)});if(race?.winner==='p1')threeRace.attachDecorToEngine(this.model,this.model,save.decor.hat);this.scene.add(this.model);$('#resultScreen').classList.add('result-3d-ready')}).catch(()=>{});if(!this.raf)this.raf=requestAnimationFrame(t=>this.tick(t))}
    tick(ms){this.raf=requestAnimationFrame(t=>this.tick(t));if(!this.active||!this.scene||state.currentScreen!=='resultScreen')return;const t=ms/1000;if(this.model){this.model.position.y=.08+Math.sin(t*2.2)*.08;this.model.rotation.y=-.5+Math.sin(t*.8)*.08;this.eyes.forEach((e,i)=>{e.rotation.y=Math.sin(t*.9+i)*.09;e.rotation.z=Math.sin(t*.55+i)*.025});const p=t%3.8,b=p<.15?Math.sin(p/.15*Math.PI):0;this.eyelids.forEach(l=>l.scale.y=1+b*1.35);this.wheels.forEach(w=>w.rotation.z+=.025)}this.renderer.render(this.scene,this.camera)}
    stop(){this.active=false;$('#resultScreen').classList.remove('result-3d-ready')}
  }
  const result3D=new ThreeResultView($('#resultThree'));window.addEventListener('resize',()=>result3D.resize());

  /* Race simulation — follows the APK's Player.Update model:
     velocity += tap acceleration (9), distance += velocity*dt, velocity loses velocity*dt each frame.
     Power-up boost is 18 with a 3-second cooldown (from Configurations). */
  const canvas = $('#raceCanvas');
  const ctx = canvas.getContext('2d', { alpha:false });
  let canvasW=0, canvasH=0, dpr=1;
  function resizeCanvas() {
    const r=canvas.getBoundingClientRect(); dpr=Math.min(2,window.devicePixelRatio||1); canvasW=Math.max(1,r.width);canvasH=Math.max(1,r.height);
    canvas.width=Math.round(canvasW*dpr);canvas.height=Math.round(canvasH*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  }
  window.addEventListener('resize',resizeCanvas);

  function makeRacer(charIndex, human=true) {
    return { char:CHARACTERS[charIndex], human, distance:0, velocity:0, acceleration:0, boostReady:true, boostCooldown:0, boostMaxCooldown:3, boostFx:0, bumpFx:0, taps:0,
      lap:1, collectedLap:new Set(), smashedLap:new Set(), combo:0, comboTimer:0, holdTimer:0, starCogs:0, wasBoostReady:true,
      inInertia:false, inertiaVel:0, jumpPhase:null, jumpAir:false, canTrickNow:false, trickWindowKey:null, trickDoneKey:null, trickActive:false, trickDone:false, trickType:'barrel_left', trickProg:0, stuntSeq:0, jumpTricksLanded:0, landBounce:0, aiTriedTrickKey:null,
      inputDeltas:[.5,.5,.5,.5,.5],inputIndex:0,lastInputTime:0 };
  }

  function getTrackFracs(track) {
    if (track?.id === 'rainbowroad') {
      return { cogFracs:[.07,.15,.23,.31,.39,.47,.55,.63,.71,.79,.87,.93], obsFracs:[.12,.27,.43,.60,.75,.90] };
    }
    if (track?.isProcedural) {
      return { cogFracs:[.08,.17,.26,.35,.44,.53,.62,.71,.80,.89], obsFracs:[.14,.32,.50,.68,.84] };
    }
    return track?.isNew
      ? { cogFracs:[.09,.19,.29,.39,.49,.59,.69,.79,.89], obsFracs:[.15,.34,.53,.72,.85] }
      : { cogFracs:[.13,.27,.41,.56,.71,.86], obsFracs:[.20,.50,.80] };
  }

  const heldSteam = { p1:false, p2:false };
  const holdKeys = { p1:new Set(), p2:new Set() };
  function setHeldSteam(who, active) {
    heldSteam[who] = active;
    const btn = $(`.steam-control[data-player="${who}"]`);
    if (btn) btn.classList.toggle('holding', active);
  }
  function clearHeldInputs() {
    holdKeys.p1.clear(); holdKeys.p2.clear();
    setHeldSteam('p1', false); setHeldSteam('p2', false);
  }

  function clearCountdown() { countdownTimers.forEach(clearTimeout); countdownTimers=[]; $('#countdown').textContent=''; }
  function schedule(ms, fn) { const id=setTimeout(fn,ms);countdownTimers.push(id); }
  function countdownPop(text) {
    const el=$('#countdown'); el.textContent=text; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
  }

  function startRace(quizBoost = false, freeTourCarry = null) {
    if (!freeTourCarry && isBreakLocked()) { openBreakModal(); return; }
    clearTimeout(breakAutoTimer);
    if ($('#junctionModal')) $('#junctionModal').hidden = true;
    result3D.stop();clearCountdown();clearHeldInputs();raceSession++; const session=raceSession;
    const isFree = state.mode === 'free';
    if (isFree && !freeTourCarry) {
      save.settings.weather = 'snow';
      storeSave(); syncWeatherUI();
    }
    const tourBuddies = freeTourCarry ? [...(freeTourCarry.tourBuddies || [])] : [];
    let opponentIndex;
    if (state.mode === 'two') {
      opponentIndex = state.p2;
    } else if (isFree) {
      let pool = CHARACTERS.map((_, i) => i).filter(i => i !== state.p1 && !tourBuddies.includes(i));
      if (!pool.length) { tourBuddies.length = 0; pool = CHARACTERS.map((_, i) => i).filter(i => i !== state.p1); }
      opponentIndex = pool[Math.floor(Math.random() * pool.length)];
      tourBuddies.push(opponentIndex);
    } else {
      ensureValidDriver();
      const chal = ensureValidChallenger();
      opponentIndex = chal !== null ? chal : ((state.p1 + 1 + Math.floor(Math.random()*(CHARACTERS.length-1))) % CHARACTERS.length);
    }
    const laps = isFree ? 1 : clamp(save.racePrefs.laps || 1, 1, 3);
    const diff = DIFFICULTIES[save.racePrefs.difficulty] || DIFFICULTIES.normal;
    const track = getTrack();
    const { cogFracs, obsFracs } = getTrackFracs(track);
    const tourVisited = freeTourCarry ? [...freeTourCarry.tourVisited] : [track.id];
    if (!tourVisited.includes(track.id)) tourVisited.push(track.id);
    const startCogs = freeTourCarry ? freeTourCarry.cogs : 0;
    race = {
      session, mode:state.mode, track, laps, diff, lapLength:720, target:isFree?Infinity:720*laps, speedScale:1, quizBoost:Boolean(quizBoost),
      p1:makeRacer(state.p1,true), p2:makeRacer(opponentIndex,state.mode==='two'),
      running:false, paused:false, over:false, elapsed:0, last:performance.now(), aiTimer:.32,
      cogs:startCogs, tourVisited, tourBuddies, tourRewarded:Boolean(freeTourCarry?.tourRewarded), forkChoices:null, forkPrefetched:false, junctionOpen:false,
      photoFinish:false, photoElapsed:0, photoCrossedAt:0, photoSnapshot:null, photoCapturePending:false, photoMarginSec:0, photoClose:false,
      timeScale:1, activeStuntId:null, stuntRealTime:0, lastStuntSfxAt:0,
      cogFracs, obsFracs, cogMarks:cogFracs.map(f=>720*f), obsMarks:obsFracs.map(f=>720*f), particles:[], lastAccelSound:0, winner:null
    };
    syncCameraButton(); syncWeatherUI();
    $('#raceScreen').classList.toggle('two-player', state.mode==='two');
    $('#raceScreen').classList.toggle('free-drive', isFree);
    $('#raceScreen').classList.remove('photo-finish', 'jump-air');
    if($('#photoBadge'))$('#photoBadge').hidden=true;
    if($('#stuntBadge'))$('#stuntBadge').hidden=true;
    if($('#photoStamp'))$('#photoStamp').hidden=true;
    $$('.stunt-control').forEach(b=>{b.hidden=true});
    $$('.boost-control').forEach(b=>{b.hidden=false});
    if($('#photoFlash'))$('#photoFlash').classList.remove('snap');
    if ($('#finishFreeButton')) $('#finishFreeButton').hidden = !isFree;
    $('#p1Marker img').src=race.p1.char.portraitImage;$('#p1Marker img').alt=race.p1.char.name;
    $('#p2Marker img').src=race.p2.char.portraitImage;$('#p2Marker img').alt=race.p2.char.name;
    if($('#splitP1Img')){$('#splitP1Img').src=race.p1.char.portraitImage;$('#splitP1Name').textContent=`P1 • ${charName(race.p1.char).toUpperCase()}`;}
    if($('#splitP2Img')){$('#splitP2Img').src=race.p2.char.portraitImage;$('#splitP2Name').textContent=`P2 • ${charName(race.p2.char).toUpperCase()}`;}
    $('#raceCogCount').textContent=String(startCogs);
    const lapEl=$('#lapBadge'); lapEl.hidden=!isFree&&laps<=1; lapEl.textContent=isFree?`🎄 ${tourVisited.length} / ${TRACKS.length}`:`${L('lapHud')} 1 / ${laps}`;
    $('#p1Combo').hidden=true; $('#p2Combo').hidden=true;
    updateRaceControls();
    showScreen('raceScreen'); resizeCanvas(); const trackReady=threeRace.start(race); setMusic('race', race.track.music);
    if (!raceFrame) raceFrame=requestAnimationFrame(raceLoop);
    const loading=$('#gameLoading'),loadingBar=$('.original-loading-bar i',loading);loadingBar.style.animation='';loadingBar.style.width='';loading.hidden=false;
    Promise.race([trackReady,new Promise(resolve=>setTimeout(resolve,12000))]).then(()=>{
      if(race?.session!==session)return;loading.hidden=true;
      const goLive = () => {
        if(race?.session!==session)return;countdownPop(isFree?L('freeGo'):L('go'));sfx('go',.95);if(!isFree)voJa('countdown-go',.92);race.running=true;race.last=performance.now();
        const startBurst = (UPGRADE_CONFIG[0].values[(save.upgrades.start||1)-1] || 0) + (race.quizBoost ? 24 : 0);
        if(race.quizBoost && !isFree){
          race.p1.acceleration+=startBurst; race.p1.boostFx=1.15;
          if(race.p2.human){race.p2.acceleration+=startBurst; race.p2.boostFx=1.15;}
          const flash=document.createElement('i');flash.className='boost-flash';flash.style.setProperty('--boost-color','#ffe033');$('#raceScreen').append(flash);setTimeout(()=>flash.remove(),520);
          announce(L('quizBoostMsg')(startBurst),1800);
        } else if(startBurst>0 && !isFree){
          race.p1.acceleration+=startBurst; race.p1.boostFx=.45;
          if(race.p2.human){race.p2.acceleration+=startBurst; race.p2.boostFx=.45;}
          announce(L('startBoostMsg')(startBurst),1500);
        } else {
          announce(isFree?L('freeLapMsg')(tourVisited.length, trackLabel(track).toUpperCase(), charName(race.p2.char).toUpperCase()):(state.mode==='one'?L('goHint1P'):L('goHint2P')),2200);
        }
      };
      if (isFree) { schedule(300, goLive); }
      else {
        schedule(250,()=>{if(race?.session===session){countdownPop('3');sfx('start',.85);voJa('countdown-3',.92)}});
        schedule(950,()=>{if(race?.session===session){countdownPop('2');voJa('countdown-2',.92)}});
        schedule(1650,()=>{if(race?.session===session){countdownPop('1');voJa('countdown-1',.92)}});
        schedule(2350, goLive);
      }
    });
  }

  function pickNextForkTracks(curTrackId, visitedList) {
    const others = TRACKS.filter(t => t.id !== curTrackId);
    const unvisited = others.filter(t => !visitedList.includes(t.id));
    const left = unvisited.length >= 1 ? unvisited.splice(Math.floor(Math.random() * unvisited.length), 1)[0] : others[Math.floor(Math.random() * others.length)];
    const remPool = unvisited.length >= 1 ? unvisited : others.filter(t => t.id !== left.id);
    const right = remPool[Math.floor(Math.random() * remPool.length)];
    return [left, right];
  }

  function openJunctionChoice() {
    if (!race || race.mode !== 'free' || race.junctionOpen) return;
    race.junctionOpen = true;
    race.running = false;
    clearHeldInputs();
    const visited = race.tourVisited || [race.track.id];
    const allDone = visited.length >= TRACKS.length;
    if (allDone && !race.tourRewarded) {
      race.tourRewarded = true;
      race.cogs += 10;
      $('#raceCogCount').textContent = String(race.cogs);
      sfx('win', .9); vibrate([35, 20, 55]);
    } else {
      sfx(race.p1.char.whistle || 'whistle-thomas', .85);
    }
    const [leftTr, rightTr] = race.forkChoices || pickNextForkTracks(race.track.id, visited);
    race.forkChoices = [leftTr, rightTr];
    $('#junctionEyebrow').textContent = L('junctionEyebrow')(visited.length, TRACKS.length);
    $('#junctionTitle').textContent = allDone ? L('junctionDoneTitle') : L('junctionTitle');
    $('#junctionSub').textContent = allDone ? L('junctionDoneSub') : L('junctionSub');
    $('#forkLeftDir').textContent = L('forkLeft');
    $('#forkRightDir').textContent = L('forkRight');
    $('#forkLeftImg').src = leftTr.trackImage; $('#forkLeftName').textContent = trackLabel(leftTr).toUpperCase();
    $('#forkLeftNew').textContent = L('forkNew'); $('#forkLeftNew').hidden = visited.includes(leftTr.id);
    $('#forkRightImg').src = rightTr.trackImage; $('#forkRightName').textContent = trackLabel(rightTr).toUpperCase();
    $('#forkRightNew').textContent = L('forkNew'); $('#forkRightNew').hidden = visited.includes(rightTr.id);
    $('#junctionFinishBtn').textContent = L('junctionStop')(race.cogs || 0);
    $('#junctionModal').hidden = false;
  }

  function chooseForkTrack(sideIdx) {
    if (!race || !race.forkChoices) return;
    const chosen = race.forkChoices[sideIdx];
    if (!chosen) return;
    tapSound();
    state.trackId = chosen.id;
    state.manualTrack = true;
    const carry = { cogs: race.cogs, tourVisited: race.tourVisited, tourBuddies: race.tourBuddies, tourRewarded: race.tourRewarded };
    $('#junctionModal').hidden = true;
    startRace(false, carry);
  }
  $('#forkLeftBtn')?.addEventListener('click', () => chooseForkTrack(0));
  $('#forkRightBtn')?.addEventListener('click', () => chooseForkTrack(1));
  $('#junctionFinishBtn')?.addEventListener('click', () => {
    tapSound();
    if (!race) return;
    const earned = race.cogs || 0;
    if (earned > 0) { save.cogs += earned; storeSave(); sfx('win', .85); }
    $('#junctionModal').hidden = true;
    quitRace();
    showToast(L('freeSavedToast')(earned), 3200);
  });

  function announce(text, duration=1000) {
    const el=$('#raceAnnouncement');el.textContent=text;el.classList.add('show');
    const session=race?.session;setTimeout(()=>{if(race?.session===session)el.classList.remove('show')},duration);
  }

  function triggerJumpStunt(who) {
    if(!race?.running||race.paused||race.over)return false;
    const r=race[who]; if(!r||!r.canTrickNow||r.trickActive)return false;
    r.trickActive=true;
    r.trickDoneKey=r.trickWindowKey;
    r.canTrickNow=false;
    r.trickType=STUNT_TYPES[(r.stuntSeq++)%STUNT_TYPES.length];
    r.trickProg=0;
    if(threeRace.active) threeRace.spawnStuntSparkles(who);
    if(r.human){
      sfx('sfx-boost-ready',.72);
      sfx(r.char.whistle||'whistle-thomas',.72);
      voJa(`stunt-${1 + (r.stuntSeq % 4)}`, .9);
      vibrate([20,14,32]);
    }
    updateRaceControls();
    return true;
  }

  function accelerate(who, visualButton=null, fromHold=false) {
    if(!race?.running||race.paused||race.over)return;
    const r=race[who]; if(!r?.human)return;
    if(!fromHold && r.canTrickNow && !r.trickActive){ triggerJumpStunt(who); return; }
    const inputNow=performance.now()/1000;
    const delta=r.lastInputTime?(inputNow-r.lastInputTime):1;
    if(r.lastInputTime){r.inputDeltas[r.inputIndex%5]=clamp(delta,.04,2);r.inputIndex++}
    r.lastInputTime=inputNow;
    const baseAccel = UPGRADE_CONFIG[1].values[(save.upgrades.steam||1)-1] || 9;
    let accelAdd = baseAccel * (fromHold ? 0.92 : 1);
    if(!fromHold){
      r.combo = delta<=.45 ? r.combo+1 : 1;
      r.comboTimer = .6;
      const comboBonus = r.combo>=5 ? Math.min(2.2, (r.combo-4)*.25) : 0;
      accelAdd += comboBonus;
      const comboEl = $(`#${who}Combo`);
      if(comboEl){ if(r.combo>=5){comboEl.hidden=false; comboEl.textContent=`🔥 x${r.combo}`} else comboEl.hidden=true; }
    }
    r.acceleration += accelAdd; r.taps++;
    race.particles.push({who,age:0,size:12+Math.random()*12,drift:(Math.random()-.5)*18});
    const minSoundGap = fromHold ? 185 : 105;
    if(performance.now()-race.lastAccelSound>minSoundGap){sfx(`accelerate-${1+Math.floor(Math.random()*5)}`,fromHold?.32:.42);race.lastAccelSound=performance.now()}
    if(!fromHold){const btn=visualButton||$(`.steam-control[data-player="${who}"]`);btn?.classList.add('pressed');setTimeout(()=>btn?.classList.remove('pressed'),85)}
  }

  function useBoost(who) {
    if(!race?.running||race.paused||race.over)return;
    const r=race[who];if(!r||!r.human)return;
    if(r.jumpAir){ triggerJumpStunt(who); return; }
    if(!r.boostReady)return;
    const bLv = (save.upgrades.boost||1)-1;
    let power = UPGRADE_CONFIG[2].values[bLv] || 18;
    let cd = UPGRADE_CONFIG[2].cooldowns[bLv] || 3;
    const bType = r.char.boostType || 'fire';
    const bs = BOOST_STYLES[bType] || BOOST_STYLES.fire;
    let extraMsg = '';
    if(bType==='fire'){ power*=1.22; }
    else if(bType==='thunder'){ cd*=0.85; }
    else if(bType==='wind'){
      const rival = race[who==='p1'?'p2':'p1'];
      if(rival && Math.abs(rival.distance-r.distance)<58*(race.speedScale||1)){ rival.velocity*=.82; rival.bumpFx=.3; extraMsg=L('gustTag'); }
    } else if(bType==='star'){
      if(r.starCogs<2){ r.starCogs++; race.cogs++; $('#raceCogCount').textContent=race.cogs; extraMsg=L('starTag'); }
    }
    r.acceleration+=power; r.boostReady=false; r.wasBoostReady=false; r.boostCooldown=cd; r.boostMaxCooldown=cd; r.boostFx=.85;
    sfx('boost',.68); if(r.char.boostSfx)sfx(r.char.boostSfx,.88); vibrate([30,20,45]);
    announce(`${bs.icon} ${charName(r.char).toUpperCase()} — ${charBoost(r.char).toUpperCase()}!${extraMsg}`,1250);
    const flash=document.createElement('i');flash.className='boost-flash';flash.style.setProperty('--boost-color',bs.color);$('#raceScreen').append(flash);setTimeout(()=>flash.remove(),520);
    updateRaceControls();
  }

  let lastHornAt = 0;
  function blowHorn(who = 'p1') {
    if(!race||race.paused||race.over)return;
    const now = performance.now(); if (now - lastHornAt < 550) return;
    lastHornAt = now;
    const r = race[who]; if (!r) return;
    sfx(r.char.whistle || 'whistle-thomas', .88);
    vibrate(25);
    for (let i = 0; i < 3; i++) race.particles.push({ who, age:0, size:16, drift:(Math.random()-.5)*24 });
    announce(L('hornMsg')(charName(r.char).toUpperCase()), 900);
  }

  $('#raceControls')?.addEventListener('contextmenu', e => e.preventDefault());
  $$('.steam-control').forEach(b=>{
    const who = b.dataset.player;
    const release = () => { if (!holdKeys[who].size) setHeldSteam(who, false); };
    b.addEventListener('pointerdown', e => {
      e.preventDefault();
      try { b.setPointerCapture(e.pointerId); } catch (_) {}
      setHeldSteam(who, true);
      if (race?.[who]) race[who].holdTimer = 0.22;
      accelerate(who, b, false);
    });
    b.addEventListener('pointerup', release);
    b.addEventListener('pointercancel', release);
    b.addEventListener('lostpointercapture', release);
  });
  $$('.boost-control').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();useBoost(b.dataset.player)}));
  $$('.stunt-control').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();triggerJumpStunt(b.dataset.player)}));
  $$('.horn-control').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();blowHorn(b.dataset.player)}));
  window.addEventListener('keydown', e => {
    if(state.currentScreen!=='raceScreen')return;
    if(['Space','ArrowRight','ArrowDown'].includes(e.code))e.preventDefault();
    if(e.repeat)return;
    if(e.code==='Space'||e.code==='KeyA'){ holdKeys.p1.add(e.code); setHeldSteam('p1', true); if(race?.p1)race.p1.holdTimer=0.22; accelerate('p1',null,false); }
    else if(e.code==='KeyS'||e.code==='KeyW')useBoost('p1');
    else if(e.code==='KeyH'||e.code==='KeyE')blowHorn('p1');
    else if(e.code==='KeyC')toggleCameraMode();
    else if(e.code==='KeyT')cycleWeather();
    else if(e.code==='Enter'||e.code==='KeyL'||e.code==='ArrowRight'){ holdKeys.p2.add(e.code); setHeldSteam('p2', true); if(race?.p2)race.p2.holdTimer=0.22; accelerate('p2',null,false); }
    else if(e.code==='KeyK'||e.code==='ArrowDown')useBoost('p2');
    else if(e.code==='Escape')togglePause(true);
  });
  window.addEventListener('keyup', e => {
    if(e.code==='Space'||e.code==='KeyA'){ holdKeys.p1.delete(e.code); if(!holdKeys.p1.size)setHeldSteam('p1',false); }
    else if(e.code==='Enter'||e.code==='KeyL'||e.code==='ArrowRight'){ holdKeys.p2.delete(e.code); if(!holdKeys.p2.size)setHeldSteam('p2',false); }
  });
  window.addEventListener('blur', clearHeldInputs);

  function updateRacer(r,dt,who,realDt=dt) {
    const isFree = race.mode === 'free';
    const speedCfg = getRaceSpeedProfile();
    const speedMul = isFree ? speedCfg.freeMul : speedCfg.mul;
    const curve = threeRace.curves?.[who];
    const curLapFrac = race.lapLength > 0 ? clamp(((r.distance % race.lapLength) + race.lapLength) % race.lapLength / race.lapLength, 0, 1) : 0;
    const jump = curve?.getJumpAt ? curve.getJumpAt(curLapFrac) : null;
    const loop = curve?.getLoopAt ? curve.getLoopAt(curLapFrac) : null;
    const steepAir = !jump && !loop && curve?.isSteepAt ? curve.isSteepAt(curLapFrac) : false;
    const inJumpMotion = Boolean(jump);
    const onInertia = Boolean(inJumpMotion || loop || steepAir);

    // Track airborne jump phase transitions, multi-trick windows (e.g. Roaring Falls MouthDrop x3!) & landing squash/sparks!
    const wasAir = r.jumpAir;
    const nowAir = Boolean(jump && jump.phase === 'air');
    r.jumpPhase = jump ? jump.phase : null;
    r.jumpAir = nowAir;
    if (nowAir) {
      if (!wasAir) { r.trickActive = false; r.trickDone = false; r.trickProg = 0; r.trickDoneKey = null; r.aiTriedTrickKey = null; r.jumpTricksLanded = 0; }
      const winIdx = jump.activeTrickIdx;
      const winKey = winIdx >= 0 ? `${jump.zone.id}:${winIdx}:${r.lap}` : null;
      r.trickWindowKey = winKey;
      r.canTrickNow = Boolean(winKey && r.trickDoneKey !== winKey && !r.trickActive);
      if (!r.human && r.canTrickNow && r.aiTriedTrickKey !== winKey) {
        r.aiTriedTrickKey = winKey;
        if (Math.random() < 0.72) triggerJumpStunt(who);
      }
      if (r.trickActive) {
        // Complete full 360° trick in ~1.0s real-time, guaranteed upright before touchdown!
        const rate = jump.u > 0.86 ? Math.max(1 / 1.0, (1 - r.trickProg) / 0.12) : (1 / 1.0);
        r.trickProg += realDt * rate;
        if (r.trickProg >= 1) {
          r.trickProg = 1; r.trickActive = false; r.trickDone = true;
          r.jumpTricksLanded = (r.jumpTricksLanded || 0) + 1;
          if (threeRace.active) threeRace.spawnStuntSparkles(who);
        }
      }
    } else {
      r.canTrickNow = false;
      r.trickWindowKey = null;
      if (wasAir) {
        // Touchdown! Red/yellow/blue wheel sparks + cartoon OnJumpSquashDone bounce + 360° stunt bonus!
        let tricks = r.jumpTricksLanded || 0;
        if (r.trickActive && r.trickProg >= 0.5) tricks++;
        const tType = r.trickType || 'barrel_left';
        r.trickActive = false; r.trickProg = 0; r.trickDone = false; r.jumpTricksLanded = 0;
        r.landBounce = 0.34;
        if (threeRace.active) threeRace.spawnLandingSparks(who);
        if (r.human) { sfx('sfx-smash', .42); vibrate(22); }
        if (tricks > 0) {
          r.acceleration += 12 + (tricks - 1) * 4; r.boostFx = Math.max(r.boostFx, .72);
          if (r.human) {
            race.cogs += tricks; $('#raceCogCount').textContent = race.cogs;
            sfx('sfx-cog', .76);
            const msg = tricks > 1 ? L('stuntComboLand')(tricks) : L(tType === 'back_flip' ? 'stuntFlipLand' : (tType === 'front_flip' ? 'stuntFrontLand' : 'stuntRollLand'));
            announce(msg, 1550);
          }
        }
      }
    }
    if (r.landBounce > 0) r.landBounce = Math.max(0, r.landBounce - realDt);

    r.velocity += r.acceleration; r.acceleration = 0;
    if (onInertia) {
      // Carry real momentum through jump ramps, airborne arcs, 360° loops, and steep drops even hands-off!
      const floorVel = isFree ? 19 : (loop ? 28 : 26);
      if (!r.inInertia) {
        r.inInertia = true;
        r.inertiaVel = Math.max(r.velocity, floorVel);
      } else {
        r.inertiaVel = Math.max(r.inertiaVel, r.velocity, floorVel);
      }
      if (isFree) r.velocity = Math.min(r.velocity, r.boostFx > 0 ? 34 : 23);
      r.velocity = Math.max(r.velocity, Math.min(r.inertiaVel, isFree ? 22 : 34));
    } else {
      r.inInertia = false;
      r.inertiaVel = 0;
      if (isFree) r.velocity = Math.min(r.velocity, r.boostFx > 0 ? 34 : 23);
    }

    r.distance += r.velocity * dt * (race.speedScale || 1) * speedMul;
    const dragRate = onInertia ? 0.06 : (isFree ? 0.75 : 1.0);
    const minVelAfterDrag = onInertia ? (isFree ? 19 : 25) : 0;
    r.velocity = Math.max(minVelAfterDrag, r.velocity - r.velocity * dt * dragRate);
    r.boostFx=Math.max(0,r.boostFx-dt);
    r.bumpFx=Math.max(0,r.bumpFx-dt);
    if(r.comboTimer>0){ r.comboTimer-=dt; if(r.comboTimer<=0){ r.combo=0; const el=$(`#${who}Combo`); if(el)el.hidden=true; } }
    if(!r.boostReady){
      r.boostCooldown-=dt;
      if(r.boostCooldown<=0){
        r.boostCooldown=0; r.boostReady=true;
        if(who==='p1' && !r.wasBoostReady){ r.wasBoostReady=true; sfx('sfx-boost-ready',.38); }
      }
    }
  }
  function updateAI(dt) {
    race.aiTimer-=dt;if(race.aiTimer>0)return;
    const ai=race.p2,human=race.p1,lead=human.distance-ai.distance,d=race.diff||DIFFICULTIES.normal;
    ai.acceleration+=d.accel;
    const humanRate=human.inputDeltas.reduce((a,b)=>a+b,0)/human.inputDeltas.length;
    const targetRate = lead>0 ? Math.max(d.minInterval, humanRate*(d.id==='easy'?1.28:d.id==='pro'?.82:1)) : (d.minInterval*(.6+Math.random()*.9));
    race.aiTimer=Math.max(d.minInterval,targetRate);
    if(ai.boostReady&&(lead>(d.id==='easy'?42:18)*(race.speedScale||1)||Math.random()<d.boostChance)){
      ai.acceleration+=d.id==='pro'?21:18; ai.boostReady=false; ai.boostCooldown=3; ai.boostMaxCooldown=3; ai.boostFx=.8;
    }
  }

  function updateRace(dt) {
    if(race.paused)return;
    if(race.over){
      if(race.photoFinish) race.photoElapsed+=dt;
      return;
    }
    if(!race.running)return;
    const isFree = race.mode === 'free';
    const speedCfg = getRaceSpeedProfile();
    let simDt = dt;
    let timeScale = 1;
    if(!isFree){
      const leadDist=Math.max(race.p1.distance,race.p2.distance);
      const finishZone=race.lapLength*.048;
      if(!race.photoFinish && leadDist>=race.target-finishZone && leadDist<race.target && Math.max(race.p1.velocity,race.p2.velocity)>6){
        race.photoFinish=true; race.photoElapsed=0;
        race.photoClose=Math.abs(race.p1.distance-race.p2.distance)<=race.lapLength*.045;
        $('#raceScreen').classList.add('photo-finish');
        const pb=$('#photoBadge');
        if(pb){ pb.textContent=L(race.photoClose?'photoCloseBadge':'photoBadge'); pb.hidden=false; }
        if($('#stuntBadge'))$('#stuntBadge').hidden=true;
        sfx('sfx-boost-ready',.65);
        vibrate([20,15,25]);
      }
      if(race.photoFinish){
        race.photoElapsed+=dt;
        // Slow-motion dilation (0.28x) capped at 1.9s real-time so slow-mo never stalls if button released
        timeScale = race.photoElapsed < 1.9 ? .28 : .75;
        simDt = dt * timeScale;
      }
    }
    if (!race.photoFinish && threeRace.curves && race.lapLength > 0) {
      const lapF = d => clamp(((d % race.lapLength) + race.lapLength) % race.lapLength / race.lapLength, 0, 1);
      const j1 = threeRace.curves.p1?.getJumpAt ? threeRace.curves.p1.getJumpAt(lapF(race.p1.distance)) : null;
      const j2 = race.mode === 'two' && threeRace.curves.p2?.getJumpAt ? threeRace.curves.p2.getJumpAt(lapF(race.p2.distance)) : null;
      const air1 = j1?.phase === 'air' ? { who:'p1', j:j1 } : null;
      const air2 = j2?.phase === 'air' ? { who:'p2', j:j2 } : null;
      const heroAir = air1 || air2;
      const l1 = threeRace.curves.p1?.getLoopAt ? threeRace.curves.p1.getLoopAt(lapF(race.p1.distance)) : null;
      const sb = $('#stuntBadge');
      $('#raceScreen').classList.toggle('jump-air', Boolean(heroAir));
      if (heroAir) {
        const z = heroAir.j.zone, rHero = race[heroAir.who];
        const sid = `${heroAir.who}:${z.id}:${rHero.lap}`;
        if (race.activeStuntId !== sid) {
          race.activeStuntId = sid;
          race.stuntRealTime = 0;
          const nowMs = performance.now();
          if (nowMs - (race.lastStuntSfxAt || 0) > 1200) {
            race.lastStuntSfxAt = nowMs;
            sfx('sfx-lap', .48);
            vibrate(18);
          }
        }
        race.stuntRealTime += dt;
        // Authentic Unity JumpTimeScaleEvent bullet-time calibrated for smooth ~2.6-3.0s airtime (or ~5s for 3-trick MouthDrop!)
        const speedMul = isFree ? speedCfg.freeMul : speedCfg.mul;
        const rawDistPerSec = Math.max(18, rHero.velocity) * (race.speedScale || 1) * speedMul;
        const winCount = (z.trickWindows && z.trickWindows.length) || 1;
        const targetAirSec = winCount > 1 ? 4.8 : (isFree ? 2.6 : 2.75);
        const unityTS = z.timeScale || 0.35;
        const dynamicTS = z.airLen / Math.max(rawDistPerSec * targetAirSec, 1);
        const idealScale = clamp(speedMul < 0.78 ? dynamicTS : Math.min(unityTS, dynamicTS), 0.24, 0.95);
        const sm = x => { const c = clamp(x, 0, 1); return c * c * (3 - 2 * c); };
        const slowEnv = sm(heroAir.j.u / 0.10) * sm((1 - heroAir.j.u) / 0.14);
        const maxSlow = winCount > 1 ? 5.8 : 3.5;
        const capFade = race.stuntRealTime < maxSlow ? 1 : clamp(1 - (race.stuntRealTime - maxSlow) / 0.5, 0, 1);
        timeScale = 1 - (1 - idealScale) * slowEnv * capFade;
        simDt = dt * timeScale;
        if (sb) {
          sb.textContent = L(rHero.canTrickNow ? 'stuntJumpBadge' : 'stuntDoingBadge');
          sb.hidden = heroAir.j.u < 0.04 || heroAir.j.u > 0.96;
        }
      } else if (l1 && l1.blend > 0.2) {
        race.activeStuntId = null; race.stuntRealTime = 0;
        timeScale = 1 - 0.14 * l1.blend;
        simDt = dt * timeScale;
        if (sb) { sb.textContent = L('stuntLoopBadge'); sb.hidden = false; }
      } else {
        race.activeStuntId = null; race.stuntRealTime = 0;
        if (sb && !sb.hidden) sb.hidden = true;
      }
    } else {
      $('#raceScreen').classList.remove('jump-air');
    }
    race.timeScale = timeScale;
    race.elapsed+=simDt;if(race.mode==='one')updateAI(simDt);
    ['p1','p2'].forEach(who=>{
      const r=race[who];
      if(r?.human&&heldSteam[who]){
        r.holdTimer-=simDt;
        if(r.holdTimer<=0){ r.holdTimer=0.22; accelerate(who,null,true); }
      }
    });
    updateRacer(race.p1,simDt,'p1',dt);
    if (isFree) {
      const targetDist = clamp(race.p1.distance + Math.sin(race.elapsed * .65) * 1.4, 0, race.lapLength);
      const prevD = race.p2.distance;
      race.p2.distance += (targetDist - race.p2.distance) * Math.min(1, simDt * 6);
      race.p2.velocity = Math.max(0, (race.p2.distance - prevD) / Math.max(simDt * (race.speedScale || 1) * speedCfg.freeMul, 1e-4));
      race.p2.boostFx = race.p1.boostFx;
      if (race.p2.velocity > 4 && Math.random() < simDt * 2.2) {
        race.particles.push({ who:'p2', age:0, size:12, drift:(Math.random()-.5)*14 });
      }
      race.obsMarks.forEach((mark, idx) => {
        if (race.p2.distance >= mark && !race.p2.smashedLap.has(idx)) {
          race.p2.smashedLap.add(idx);
          threeRace.smashObstacle('p2', idx);
        }
      });
    } else {
      updateRacer(race.p2,simDt,'p2',dt);
    }
    (isFree ? ['p1'] : ['p1','p2']).forEach(who=>{
      const r=race[who];
      if (isFree) {
        if (!race.forkPrefetched && r.distance >= race.lapLength * .62) {
          race.forkPrefetched = true;
          race.forkChoices = pickNextForkTracks(race.track.id, race.tourVisited || [race.track.id]);
          race.forkChoices.forEach(tr => threeRace.loadTrackPrototype(tr).catch(()=>{}));
        }
        if (r.distance >= race.lapLength) {
          r.distance = race.lapLength;
          updateRaceControls();
          openJunctionChoice();
          return;
        }
      } else {
        const curLap=Math.min(race.laps, Math.floor(r.distance/race.lapLength)+1);
        if(curLap>r.lap){
          r.lap=curLap; r.collectedLap.clear(); r.smashedLap.clear();
          if(who==='p1' || (race.mode==='two' && curLap>race.p1.lap)){
            const lapEl=$('#lapBadge'); if(lapEl&&race.laps>1)lapEl.textContent=`${L('lapHud')} ${curLap} / ${race.laps}`;
            const isFinal=curLap===race.laps;
            announce(isFinal?L('finalLap'):L('lapBanner')(curLap,race.laps),1300);
            sfx(isFinal?'sfx-lastlap':'sfx-lap',.85); vibrate(isFinal?[40,30,60]:35);
          }
        }
      }
      const lapDist = r.distance - (r.lap-1)*race.lapLength;
      if(who==='p1'){
        const magnet = ((r.char.boostType==='wind'&&r.boostFx>0)?48:8)*(race.speedScale||1);
        race.cogMarks.forEach((mark,i)=>{
          if(lapDist>=mark-magnet&&!r.collectedLap.has(i)){
            r.collectedLap.add(i);race.cogs++;$('#raceCogCount').textContent=race.cogs;
            sfx('sfx-cog',.7);announce(L('cogMsg'),750);
          }
        });
      }
      race.obsMarks.forEach((mark,idx)=>{
        if(lapDist>=mark&&!r.smashedLap.has(idx)){
          r.smashedLap.add(idx);
          const smashSfx=threeRace.smashObstacle(who,idx);
          if(r.human&&smashSfx)sfx(smashSfx,.65);
          const cleanSmash = isFree || r.boostFx>0 || r.velocity>=26 || r.char.boostType==='water';
          if(r.human&&r.boostFx>0){
            race.cogs++;$('#raceCogCount').textContent=race.cogs;
            announce(L('smashMsg'),900); vibrate([25,15,35]);
          }else if(!cleanSmash){
            r.velocity*=.82; r.bumpFx=.35;
            if(r.human)vibrate(25);
          }
        }
      });
    });
    updateRaceControls();
    if(!isFree&&(race.p1.distance>=race.target||race.p2.distance>=race.target)){
      race.over=true;race.running=false;clearHeldInputs();race.winner=race.p1.distance>=race.p2.distance?'p1':'p2';
      race.photoFinish=true; race.photoCrossedAt=race.photoElapsed;
      const winR=race[race.winner], loseR=race[race.winner==='p1'?'p2':'p1'];
      const spd=Math.max(10,winR.velocity*(race.speedScale||1)*speedCfg.mul);
      race.photoMarginSec=Math.max(.01,Math.min(9.99,Math.abs(winR.distance-loseR.distance)/spd));
      race.photoCapturePending=true;
      $('#raceScreen').classList.add('photo-finish');
      if($('#stuntBadge'))$('#stuntBadge').hidden=true;
      const pb=$('#photoBadge'); if(pb){ pb.textContent=L(race.photoClose?'photoCloseBadge':'photoBadge'); pb.hidden=false; }
      const ps=$('#photoStamp'); if(ps){ ps.textContent=L('photoStamp')(charName(winR.char), race.photoMarginSec.toFixed(2)); ps.hidden=false; }
      const pf=$('#photoFlash');
      if(pf&&save.settings.motion){ pf.classList.remove('snap'); void pf.offsetWidth; pf.classList.add('snap'); }
      if(threeRace.active) threeRace.spawnFinishBurst(race.winner);
      else { try{ race.photoSnapshot=canvas.toDataURL('image/jpeg',.82); }catch(_){} }
      sfx('sfx-cog',.92); sfx(winR.char.whistle||'whistle-thomas',.88);
      vibrate([30,20,55]);
      const session=race.session;
      setTimeout(()=>{
        if(race?.session!==session)return;
        $('#raceScreen').classList.remove('photo-finish');
        if($('#photoBadge'))$('#photoBadge').hidden=true;
        if($('#photoStamp'))$('#photoStamp').hidden=true;
        showResult();
      },1450);
    }
  }

  function updateRaceControls() {
    if(!race)return;
    ['p1','p2'].forEach(who=>{
      const b=$(`.boost-control[data-player="${who}"]`), sb=$(`.stunt-control[data-player="${who}"]`), r=race[who]; if(!b||!r)return;
      const hideBoost = Boolean(r.jumpPhase === 'ramp' || r.jumpAir);
      const showStunt = Boolean(r.human && r.canTrickNow && !r.trickActive && !race.photoFinish);
      b.hidden = hideBoost;
      if(sb) sb.hidden = !showStunt;
      const maxCd=r.boostMaxCooldown||3;
      b.classList.toggle('ready',r.boostReady);$('i',b).style.height=`${r.boostReady?100:clamp(1-r.boostCooldown/maxCd,0,1)*100}%`;
    });
    if (race.mode === 'free') {
      $('#p1Marker').style.left=`${clamp(race.p1.distance/race.lapLength*91,1,91)}%`;
      $('#p2Marker').style.left=`${clamp(race.p2.distance/race.lapLength*91,1,91)}%`;
    } else {
      $('#p1Marker').style.left=`${clamp(race.p1.distance/race.target*91,1,91)}%`;
      $('#p2Marker').style.left=`${clamp(race.p2.distance/race.target*91,1,91)}%`;
      if (race.mode === 'two') {
        const p1Lead = race.p1.distance >= race.p2.distance;
        const r1 = $('#splitP1Rank'), r2 = $('#splitP2Rank');
        if (r1) { r1.textContent = p1Lead ? '🥇 1ST' : '2ND'; r1.classList.toggle('lead', p1Lead); }
        if (r2) { r2.textContent = p1Lead ? '2ND' : '🥇 1ST'; r2.classList.toggle('lead', !p1Lead); }
      }
    }
  }

  function raceLoop(now) {
    raceFrame=requestAnimationFrame(raceLoop);
    if(!race){drawIdle();return}
    const dt=Math.min(.05,Math.max(0,(now-race.last)/1000));race.last=now;
    updateRace(dt);if(threeRace.active)threeRace.render(race,now/1000,dt);else drawRace(now/1000);
  }

  function drawCover(im,sx=0,sy=0,sw=im.naturalWidth,sh=im.naturalHeight) {
    if(!im.complete||!im.naturalWidth)return false;
    const scale=Math.max(canvasW/sw,canvasH/sh),dw=sw*scale,dh=sh*scale;
    ctx.drawImage(im,sx,sy,sw,sh,(canvasW-dw)/2,(canvasH-dh)/2,dw,dh);return true;
  }
  function drawIdle(){ctx.fillStyle='#72c5eb';ctx.fillRect(0,0,canvasW,canvasH)}

  function drawTrackLane(y,scroll,accent) {
    const h=canvasH,railGap=clamp(h*.035,10,25),ballast=clamp(h*.085,25,62);
    const g=ctx.createLinearGradient(0,y-ballast/2,0,y+ballast/2);g.addColorStop(0,'rgba(111,92,76,.85)');g.addColorStop(.5,'rgba(202,185,157,.95)');g.addColorStop(1,'rgba(88,74,65,.9)');
    ctx.fillStyle=g;ctx.fillRect(0,y-ballast/2,canvasW,ballast);
    ctx.fillStyle='#6e452b';const spacing=clamp(canvasW*.055,35,76),off=-(scroll*2.7)%spacing;
    for(let x=off-spacing;x<canvasW+spacing;x+=spacing){ctx.save();ctx.translate(x,y);ctx.rotate(-.08);ctx.fillRect(-5,-ballast*.46,10,ballast*.92);ctx.restore()}
    [y-railGap,y+railGap].forEach(ry=>{ctx.strokeStyle='#392a23';ctx.lineWidth=clamp(h*.016,5,12);ctx.beginPath();ctx.moveTo(0,ry+3);ctx.lineTo(canvasW,ry+3);ctx.stroke();ctx.strokeStyle='#e9e6df';ctx.lineWidth=clamp(h*.006,2,5);ctx.beginPath();ctx.moveTo(0,ry);ctx.lineTo(canvasW,ry);ctx.stroke()});
    ctx.fillStyle=accent;ctx.fillRect(0,y+ballast*.46,canvasW,3);
  }

  function drawGear(x,y,size,alpha=1){
    ctx.save();ctx.translate(x,y);ctx.globalAlpha=alpha;ctx.fillStyle='#ffd329';ctx.strokeStyle='#fff3a1';ctx.lineWidth=3;
    ctx.beginPath();for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?size*.72:size;ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#b97900';ctx.beginPath();ctx.arc(0,0,size*.3,0,Math.PI*2);ctx.fill();ctx.restore();
  }

  function drawRacer(who,laneY,centerDist,time) {
    const r=race[who],im=image(r.char.trainImage);if(!im.complete)return;
    const diff=r.distance-centerDist,x=clamp(canvasW*.5+diff*2.2,canvasW*.14,canvasW*.82);
    const maxH=canvasH*(who==='p1'?.31:.27),scale=Math.min(maxH/im.naturalHeight,canvasW*.29/im.naturalWidth);
    const w=im.naturalWidth*scale,h=im.naturalHeight*scale,bob=Math.sin(time*12+r.distance*.05)*Math.min(3,r.velocity*.05);
    if(r.boostFx>0){ctx.save();ctx.globalAlpha=r.boostFx/.7;const grad=ctx.createRadialGradient(x,laneY,4,x,laneY,w*.75);grad.addColorStop(0,'rgba(255,255,190,.8)');grad.addColorStop(1,'rgba(255,214,0,0)');ctx.fillStyle=grad;ctx.beginPath();ctx.arc(x,laneY,w*.8,0,Math.PI*2);ctx.fill();ctx.restore()}
    ctx.save();ctx.globalAlpha=.35;ctx.fillStyle='#001a28';ctx.beginPath();ctx.ellipse(x,laneY+8,w*.45,h*.11,0,0,Math.PI*2);ctx.fill();ctx.restore();
    ctx.save();ctx.translate(x,laneY-h*.68+bob);ctx.rotate(Math.sin(time*7)*Math.min(.012,r.velocity*.00025));ctx.drawImage(im,-w/2,-h/2,w,h);ctx.restore();
    for(let i=0;i<3&&r.velocity>8;i++){const age=(time*(.55+r.velocity*.003)+i/3)%1;ctx.globalAlpha=(1-age)*.28;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(x-w*.14-age*35,laneY-h*.9-age*42,6+age*15,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;
  }

  function drawRace(time) {
    if(!canvasW||!canvasH)resizeCanvas();const c=race.p1.char,bg=image(race.track.trackImage);
    ctx.fillStyle='#75c8ee';ctx.fillRect(0,0,canvasW,canvasH);
    if(bg.complete&&bg.naturalWidth){
      const sx=bg.naturalWidth*.22,sw=bg.naturalWidth*.68;
      ctx.save();ctx.filter='saturate(.9) contrast(1.05) blur(1px)';drawCover(bg,sx,0,sw,bg.naturalHeight);ctx.restore();
    }
    const horizon=canvasH*.43,ground=ctx.createLinearGradient(0,horizon,0,canvasH);ground.addColorStop(0,'rgba(64,132,53,.78)');ground.addColorStop(.42,'rgba(45,112,43,.92)');ground.addColorStop(1,'#236b36');ctx.fillStyle=ground;ctx.fillRect(0,horizon,canvasW,canvasH-horizon);
    ctx.fillStyle='rgba(255,255,255,.28)';for(let i=0;i<6;i++){const x=((i*260-race.p1.distance*.45)%(canvasW+300))-100;ctx.beginPath();ctx.ellipse(x,horizon-35-(i%2)*22,75,16,0,0,Math.PI*2);ctx.fill()}
    const p2Y=canvasH*.59,p1Y=canvasH*.81,center=(race.p1.distance+race.p2.distance)/2;
    drawTrackLane(p2Y,center,c.color);drawTrackLane(p1Y,center,c.dark);
    race.cogMarks.forEach((mark,i)=>{if(!race.p1.collectedLap.has(i)){const x=canvasW*.5+(mark-center)*2.2;if(x>-40&&x<canvasW+40)drawGear(x,p1Y-canvasH*.11,clamp(canvasH*.026,10,22),.92)}});
    if(race.p2.distance>race.p1.distance){drawRacer('p1',p1Y,center,time);drawRacer('p2',p2Y,center,time)}else{drawRacer('p2',p2Y,center,time);drawRacer('p1',p1Y,center,time)}
    race.particles.forEach(p=>p.age+=1/60);race.particles=race.particles.filter(p=>p.age<1);
  }

  /* Pause and results */
  function togglePause(force=false) {
    if(!race||race.over||state.currentScreen!=='raceScreen')return;
    race.paused=force?!race.paused:!race.paused;
    if(race.paused)clearHeldInputs();
    $('#pauseModal').hidden=!race.paused;
    if(race.paused)pauseMusic();else{race.last=performance.now();resumeMusic()}
  }
  $('#pauseButton').addEventListener('click',()=>togglePause());
  $('#resumeButton').addEventListener('click',()=>{tapSound();togglePause()});
  $('#finishFreeButton')?.addEventListener('click',()=>{
    tapSound();
    if(!race||race.mode!=='free')return;
    const earned = race.cogs || 0;
    if(earned>0){ save.cogs += earned; storeSave(); sfx('win',.85); }
    quitRace();
    showToast(L('freeSavedToast')(earned), 3200);
  });
  $('#restartButton').addEventListener('click',()=>{tapSound();$('#pauseModal').hidden=true;launchWithOptionalQuiz(true)});
  $('#quitRaceButton').addEventListener('click',()=>{tapSound();quitRace()});
  function quitRace(){clearCountdown();clearHeldInputs();raceSession++;race=null;$('#raceScreen').classList.remove('photo-finish','jump-air');if($('#photoBadge'))$('#photoBadge').hidden=true;if($('#stuntBadge'))$('#stuntBadge').hidden=true;$$('.stunt-control').forEach(b=>{b.hidden=true});$$('.boost-control').forEach(b=>{b.hidden=false});if($('#photoStamp'))$('#photoStamp').hidden=true;if($('#photoFlash'))$('#photoFlash').classList.remove('snap');$('#pauseModal').hidden=true;if($('#junctionModal'))$('#junctionModal').hidden=true;$('#gameLoading').hidden=true;setMusic('menu');updateStats();showScreen('modeScreen')}

  function makeConfetti(active=true) {
    const wrap=$('#confetti');wrap.innerHTML='';if(!active||!save.settings.motion)return;
    const colors=['#ffd329','#e82e39','#13a9e7','#20b762','#fff','#8d4bb0'];
    for(let i=0;i<64;i++){const bit=document.createElement('i');bit.style.left=`${Math.random()*100}%`;bit.style.background=colors[i%colors.length];bit.style.setProperty('--fall',`${2.2+Math.random()*2.2}s`);bit.style.setProperty('--delay',`${-Math.random()*3}s`);bit.style.setProperty('--drift',`${(Math.random()-.5)*150}px`);bit.style.setProperty('--rot',`${Math.random()*360}deg`);wrap.append(bit)}
  }

  function formatTime(seconds){const m=Math.floor(seconds/60),s=Math.floor(seconds%60),t=Math.floor((seconds%1)*10);return `${m}:${String(s).padStart(2,'0')}.${t}`}
  function showResult() {
    if(!race)return;clearCountdown();const humanWon=race.winner==='p1',winner=race[race.winner],c=winner.char;
    const key=race.p1.char.id;
    const finishBonus = race.mode==='one' ? (humanWon ? 3 : 1) : 2;
    const cargoObj = (DECOR_SHOP.cargo || []).find(x => x.id === save.decor.cargo);
    const cargoBonus = (race.mode !== 'two' && cargoObj?.bonus) ? cargoObj.bonus : 0;
    const totalEarned = race.cogs + finishBonus + cargoBonus;
    let newlyUnlockedChar = null;
    state.lastUnlockedIdx = null;
    if(race.mode==='one'){
      if(humanWon){
        save.trophies[key]=Math.min(5,(save.trophies[key]||0)+1);
        save.best[key]=Math.min(save.best[key]??Infinity,race.elapsed);
        if(unlockEngine(race.p2.char.id)){
          newlyUnlockedChar = race.p2.char;
          state.lastUnlockedIdx = CHARACTERS.findIndex(x => x.id === newlyUnlockedChar.id);
          state.challenger = null;
          ensureValidChallenger();
        }
      }
      save.cogs+=totalEarned;
    } else save.cogs+=totalEarned;
    if(save.parentLock.enabled){
      save.parentLock.racesPlayed=(save.parentLock.racesPlayed||0)+1;
      if(save.parentLock.racesPlayed>=save.parentLock.limit){
        save.parentLock.locked=true;
        save.parentLock.lockedUntil=Date.now()+(save.parentLock.lockMinutes||60)*60000;
      }
    }
    storeSave();updateStats();syncParentUI();
    $('#resultScreen').style.backgroundImage=`url("${race.track.trackImage}")`;
    $('#resultTrain').src=(newlyUnlockedChar||c).trainImage;$('#resultTrain').alt=(newlyUnlockedChar||c).name;
    $('#resultTrophy').src=c.trophyImage;$('#resultTrophy').alt=`Gold ${c.name} trophy`;
    const pCard=$('#photoFinishCard'), pImg=$('#photoFinishImg'), pCap=$('#photoFinishCaption');
    if(pCard){
      pCard.classList.remove('zoomed');
      if(race.photoSnapshot && race.mode!=='free'){
        pCard.hidden=false;
        if(pImg)pImg.src=race.photoSnapshot;
        if(pCap)pCap.textContent=L('photoCaption')(formatTime(race.elapsed),(race.photoMarginSec||.05).toFixed(2));
      }else{
        pCard.hidden=true;
      }
    }
    const ub = $('#resultUnlockBanner');
    if (ub) {
      if (newlyUnlockedChar) {
        ub.hidden = false;
        $('#unlockBannerImg').src = newlyUnlockedChar.portraitImage;
        $('#unlockBannerImg').alt = charName(newlyUnlockedChar);
        const allDone = save.unlocked.length >= CHARACTERS.length;
        $('#unlockBannerText').textContent = allDone ? L('unlockAllBanner')(CHARACTERS.length) : L('unlockNewBanner')(charName(newlyUnlockedChar), save.unlocked.length, CHARACTERS.length);
        $('#driveUnlockedBtn').textContent = L('driveNowBtn');
      } else {
        ub.hidden = true;
      }
    }
    const upHint = canAffordAnyUpgrade() ? L('upHint') : '';
    const cargoTag = cargoBonus ? L('cargoBonusTag')(cargoBonus) : '';
    const rematchTag = (race.mode==='one' && !humanWon && !isEngineUnlocked(race.p2.char.id)) ? L('rematchHint')(charName(race.p2.char)) : '';
    if(race.mode==='one'){
      $('#resultKicker').textContent=humanWon?L('kickerWin'):L('kickerLose');$('#resultTitle').textContent=humanWon?L('titleWin'):L('titleLose');
      $('#resultSummary').textContent=(humanWon?L('sumWin')(charName(race.p1.char),finishBonus):L('sumLose')(charName(race.p2.char),finishBonus))+cargoTag+rematchTag+upHint;
    } else {
      $('#resultKicker').textContent=L('kickerWin');$('#resultTitle').textContent=race.winner==='p1'?L('p1Wins'):L('p2Wins');$('#resultSummary').textContent=L('sum2P')(charName(c))+upHint;
    }
    $('#resultTime').textContent=formatTime(race.elapsed);$('#resultCogs').textContent=`+${totalEarned}`;
    makeConfetti(race.mode==='two'||humanWon);showScreen('resultScreen');result3D.start(newlyUnlockedChar || c);setMusic(null);sfx('win',.92);
    if(humanWon){vibrate([40,30,60,30,90]);setTimeout(()=>{sfx((newlyUnlockedChar||c).whistle||'youWin',.9);voJa('you-win',.92)},430);}
    else if(race.mode==='one'){setTimeout(()=>voJa('try-again',.9),480);}
    if(isBreakLocked()){
      clearTimeout(breakAutoTimer);
      breakAutoTimer=setTimeout(()=>{ if(isBreakLocked()&&state.currentScreen==='resultScreen') openBreakModal(); }, 2500);
    }
  }
  $('#photoFinishCard')?.addEventListener('click', () => {
    tapSound();
    $('#photoFinishCard')?.classList.toggle('zoomed');
  });
  $('#driveUnlockedBtn')?.addEventListener('click', () => {
    tapSound();
    if (state.lastUnlockedIdx !== null && state.lastUnlockedIdx >= 0) {
      state.selected = state.p1 = state.lastUnlockedIdx;
      state.manualTrack = false;
      ensureValidChallenger();
    }
    launchWithOptionalQuiz();
  });
  $('#raceAgain').addEventListener('click',()=>{tapSound();launchWithOptionalQuiz()});
  $('#resultHome').addEventListener('click',()=>{tapSound();clearTimeout(breakAutoTimer);result3D.stop();race=null;setMusic('menu');updateStats();showScreen('modeScreen');if(isBreakLocked())openBreakModal()});

  document.addEventListener('visibilitychange',()=>{if(document.hidden){clearHeldInputs();if(state.currentScreen==='raceScreen'&&race&&!race.paused&&!race.over)togglePause()}});
  if('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    const hadController = Boolean(navigator.serviceWorker.controller);
    navigator.serviceWorker.register('./sw.js').catch(()=>{});
    if (hadController) {
      let reloaded = false;
      navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded) { reloaded = true; location.reload(); } });
    }
  }
})();
