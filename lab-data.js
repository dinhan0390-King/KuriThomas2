window.KURI_LAB = (() => {
  'use strict';

  const WEATHER_ORDER = ['sunny', 'sunset', 'night', 'snow'];
  const WEATHERS = {
    sunny:  { id:'sunny',  icon:'☀️', vi:'NẮNG ĐẸP',  ja:'はれ',     en:'SUNNY',  sky:0x7bc8ed, fog:null,     fogDensity:0,      hemiSky:0xdff6ff, hemiGround:0x35542b, hemiInt:1.4,  sunCol:0xfff4d7, sunInt:2.15, headlight:0,    exposure:1.08 },
    sunset: { id:'sunset', icon:'🌅', vi:'HOÀNG HÔN', ja:'ゆうやけ', en:'SUNSET', sky:0xf5844e, fog:0xf2875c, fogDensity:0.0038, hemiSky:0xffcba4, hemiGround:0x4b2442, hemiInt:1.25, sunCol:0xff8f40, sunInt:2.3,  headlight:0.55, exposure:1.02 },
    night:  { id:'night',  icon:'🌙', vi:'BAN ĐÊM',   ja:'よる',     en:'NIGHT',  sky:0x071329, fog:0x091933, fogDensity:0.0052, hemiSky:0x36548c, hemiGround:0x0c1526, hemiInt:0.62, sunCol:0x7aa4e8, sunInt:0.55, headlight:1.0,  exposure:0.96 },
    snow:   { id:'snow',   icon:'❄️', vi:'TUYẾT RƠI', ja:'ゆき',     en:'SNOW',   sky:0x89c4eb, fog:0xcce3f5, fogDensity:0.0014, hemiSky:0xeaf6ff, hemiGround:0x668299, hemiInt:1.5,  sunCol:0xf0f8ff, sunInt:1.85, headlight:0.25, exposure:1.06 }
  };

  const DECOR_SHOP = {
    smoke: [
      { id:'classic', icon:'☁️', cost:0,  vi:'Khói Trắng',    ja:'しろいけむり',   en:'Classic Steam',  viDesc:'Khói hơi nước cổ điển',              jaDesc:'いつもの白い蒸気けむり',             enDesc:'Original white steam puffs' },
      { id:'rainbow', icon:'🌈', cost:8,  vi:'Khói Cầu Vồng', ja:'にじいろけむり', en:'Rainbow Smoke',  viDesc:'Phun khói 7 sắc cầu vồng rực rỡ',   jaDesc:'7色のにじいろ煙がふわふわ！',        enDesc:'Vibrant 7-color rainbow puffs' },
      { id:'bubbles', icon:'🫧', cost:10, vi:'Khói Bong Bóng',ja:'シャボンだま',   en:'Bubble Trail',   viDesc:'Bong bóng xà phòng lấp lánh bay lên',jaDesc:'きらきらシャボン玉がとんでいくよ',   enDesc:'Shimmering floating soap bubbles' },
      { id:'stars',   icon:'✨', cost:12, vi:'Khói Ngôi Sao', ja:'きらきらスター', en:'Starlight Puff', viDesc:'Ngôi sao lấp lánh phát sáng theo tàu',jaDesc:'ひかるお星さまのトレイル',          enDesc:'Glowing golden & neon star trail' }
    ],
    hat: [
      { id:'none',  icon:'🚂', cost:0,  vi:'Nguyên Bản',       ja:'オリジナル',     en:'Original',     viDesc:'Dáng đầu tàu chuẩn nguyên gốc',           jaDesc:'いつものカッコいい姿',               enDesc:'Classic engine look' },
      { id:'party', icon:'🎉', cost:8,  vi:'Mũ Sinh Nhật',     ja:'パーティーぼうし',en:'Party Hat',    viDesc:'Đội mũ tiệc sọc màu có quả bông vàng',    jaDesc:'カラフルなパーティーとんがり帽子',   enDesc:'Colorful striped party hat' },
      { id:'crown', icon:'👑', cost:10, vi:'Vương Miện Vàng',  ja:'おうごんの王冠', en:'Royal Crown',  viDesc:'Vương miện vua đường ray nạm ngọc 3D',    jaDesc:'宝石つき3Dゴールデン王冠',           enDesc:'3D golden crown with jewels' },
      { id:'gold',  icon:'✨', cost:18, vi:'Tàu Vàng Hoàng Kim',ja:'ゴールデン機関車',en:'Golden Engine',viDesc:'Ánh kim hoàng kim + vương miện phát sáng',jaDesc:'ピカピカの黄金ボディ＋王冠',         enDesc:'Metallic gold shine + crown' }
    ],
    cargo: [
      { id:'none',       icon:'➖', cost:0,  count:0, bonus:0, vi:'Không Kéo Toa',        ja:'貨車なし',              en:'Engine Only',         viDesc:'Chạy nhẹ không kéo thêm toa',                   jaDesc:'機関車だけで軽やかに走るよ',             enDesc:'Solo engine run' },
      { id:'gifts',      icon:'🎁', cost:6,  count:1, bonus:1, vi:'Toa Quà & Kẹo (+1 ⚙)', ja:'プレゼント貨車 (+1 ⚙)', en:'Gift Car (+1 ⚙)',     viDesc:'Kéo 1 toa đầy hộp quà thắt nơ (+1 ⚙ về đích)', jaDesc:'プレゼントいっぱいの貨車 (+1 ⚙ゴール)', enDesc:'Pulls 1 festive gift wagon (+1 ⚙ finish)' },
      { id:'coaches',    icon:'🚃', cost:12, count:2, bonus:2, vi:'2 Toa Khách (+2 ⚙)',   ja:'客車2両 (+2 ⚙)',        en:'2 Coaches (+2 ⚙)',    viDesc:'Kéo 2 toa hành khách Annie & Clarabel (+2 ⚙)', jaDesc:'アニー＆クララベル風の客車2両 (+2 ⚙)', enDesc:'Pulls 2 classic passenger coaches (+2 ⚙)' },
      { id:'partytrain', icon:'🎪', cost:18, count:3, bonus:3, vi:'Đoàn Tàu 3 Toa (+3 ⚙)',ja:'スペシャル3両 (+3 ⚙)',  en:'3-Car Express (+3 ⚙)',viDesc:'Kéo 3 toa: Gỗ + Quà + Sao băng (+3 ⚙ về đích)',jaDesc:'木材＋プレゼント＋流れ星の3両 (+3 ⚙)', enDesc:'3 wagons: Timber + Gifts + Star (+3 ⚙)' }
    ]
  };

  const CATEGORY_PROMPTS = {
    animal:  { tag:'ĐỘNG VẬT',    q:'Đây là con vật gì nhỉ?' },
    fruit:   { tag:'TRÁI CÂY',    q:'Đây là quả / rau củ gì nhỉ?' },
    food:    { tag:'MÓN ĂN',      q:'Đây là món ăn gì nhỉ?' },
    drink:   { tag:'ĐỒ UỐNG',     q:'Hình này là gì nhỉ?' },
    vehicle: { tag:'PHƯƠNG TIỆN', q:'Đây là phương tiện gì nhỉ?' },
    nature:  { tag:'THIÊN NHIÊN', q:'Hình thiên nhiên này là gì?' },
    place:   { tag:'ĐỊA ĐIỂM',    q:'Đây là nơi nào nhỉ?' },
    object:  { tag:'ĐỒ VẬT',      q:'Đây là đồ vật gì nhỉ?' },
    clothes: { tag:'TRANG PHỤC',  q:'Hình này là đồ gì nhỉ?' },
    play:    { tag:'VUI CHƠI',    q:'Hình này là gì nhỉ?' }
  };

  /* 400 unique Vietnamese picture-to-word items for Kuri */
  const VIETNAMESE_PICTURE_BANK = [["🐶","Con chó","animal"],["🐱","Con mèo","animal"],["🐭","Con chuột","animal"],["🐹","Chuột ham-xtơ","animal"],["🐰","Con thỏ","animal"],["🦊","Con cáo","animal"],["🐻","Con gấu","animal"],["🐼","Gấu trúc","animal"],["🐨","Gấu túi Koala","animal"],["🐯","Con hổ","animal"],["🦁","Sư tử","animal"],["🐮","Con bò","animal"],["🐷","Con lợn","animal"],["🐸","Con ếch","animal"],["🐵","Con khỉ","animal"],["🐔","Con gà","animal"],["🐧","Chim cánh cụt","animal"],["🐦","Con chim","animal"],["🐤","Gà con","animal"],["🦆","Con vịt","animal"],["🦅","Đại bàng","animal"],["🦉","Con cú mèo","animal"],["🦇","Con dơi","animal"],["🐺","Chó sói","animal"],["🐴","Con ngựa","animal"],["🦄","Kỳ lân","animal"],["🐝","Con ong","animal"],["🐛","Con sâu","animal"],["🦋","Con bướm","animal"],["🐌","Ốc sên","animal"],["🐞","Bọ rùa","animal"],["🐜","Con kiến","animal"],["🦗","Con dế","animal"],["🕷️","Con nhện","animal"],["🦂","Bọ cạp","animal"],["🐢","Con rùa","animal"],["🐍","Con rắn","animal"],["🦎","Thằn lằn","animal"],["🦖","Khủng long bạo chúa","animal"],["🦕","Khủng long cổ dài","animal"],["🐙","Bạch tuộc","animal"],["🦑","Con mực","animal"],["🦐","Con tôm","animal"],["🦞","Tôm hùm","animal"],["🦀","Con cua","animal"],["🐡","Cá nóc","animal"],["🐠","Cá cảnh","animal"],["🐟","Con cá","animal"],["🐬","Cá heo","animal"],["🐳","Cá voi","animal"],["🦈","Cá mập","animal"],["🐊","Cá sấu","animal"],["🦓","Ngựa vằn","animal"],["🦒","Hươu cao cổ","animal"],["🐘","Con voi","animal"],["🦛","Hà mã","animal"],["🦏","Tê giác","animal"],["🐪","Lạc đà","animal"],["🦘","Chuột túi","animal"],["🐐","Con dê","animal"],["🐑","Con cừu","animal"],["🦌","Con hươu","animal"],["🐓","Gà trống","animal"],["🦃","Gà tây","animal"],["🦚","Con công","animal"],["🦜","Con vẹt","animal"],["🦢","Thiên nga","animal"],["🦩","Chim hồng hạc","animal"],["🕊️","Chim bồ câu","animal"],["🦝","Gấu mèo","animal"],["🦫","Hải ly","animal"],["🦦","Rái cá","animal"],["🦥","Con lười","animal"],["🦔","Con nhím","animal"],["🐿️","Con sóc","animal"],["🦭","Hải cẩu","animal"],["🦟","Con muỗi","animal"],["🪲","Bọ cánh cứng","animal"],["🪱","Con giun","animal"],["🐚","Vỏ ốc","animal"],["🪼","Con sứa","animal"],["🐃","Con trâu","animal"],["🍎","Quả táo đỏ","fruit"],["🍏","Quả táo xanh","fruit"],["🍐","Quả lê","fruit"],["🍊","Quả cam","fruit"],["🍋","Quả chanh","fruit"],["🍌","Quả chuối","fruit"],["🍉","Dưa hấu","fruit"],["🍇","Chùm nho","fruit"],["🍓","Dâu tây","fruit"],["🫐","Việt quất","fruit"],["🍈","Dưa lưới","fruit"],["🍒","Quả anh đào","fruit"],["🍑","Quả đào","fruit"],["🥭","Quả xoài","fruit"],["🍍","Quả dứa","fruit"],["🥥","Quả dừa","fruit"],["🥝","Quả kiwi","fruit"],["🍅","Cà chua","fruit"],["🍆","Cà tím","fruit"],["🥑","Quả bơ","fruit"],["🥦","Súp lơ xanh","fruit"],["🥬","Rau cải","fruit"],["🥒","Dưa chuột","fruit"],["🌶️","Quả ớt","fruit"],["🫑","Ớt chuông","fruit"],["🌽","Bắp ngô","fruit"],["🥕","Củ cà rốt","fruit"],["🫒","Quả ô liu","fruit"],["🧄","Củ tỏi","fruit"],["🧅","Củ hành tây","fruit"],["🥔","Khoai tây","fruit"],["🍠","Khoai lang","fruit"],["🥜","Đậu phộng","fruit"],["🌰","Hạt dẻ","fruit"],["🍄","Cây nấm","fruit"],["🫛","Đậu Hà Lan","fruit"],["🫚","Củ gừng","fruit"],["🫘","Hạt đậu","fruit"],["🥗","Đĩa rau trộn","fruit"],["🌾","Bông lúa","fruit"],["🍞","Bánh mì lát","food"],["🥐","Bánh sừng bò","food"],["🥖","Bánh mì dài","food"],["🥨","Bánh quy xoắn","food"],["🥞","Bánh kếp","food"],["🧇","Bánh quế","food"],["🧀","Phô mai","food"],["🍖","Đùi thịt","food"],["🍗","Đùi gà rán","food"],["🥩","Miếng thịt bò","food"],["🥓","Thịt xông khói","food"],["🍔","Bánh hăm-bơ-gơ","food"],["🍟","Khoai tây chiên","food"],["🍕","Bánh pi-da","food"],["🌭","Bánh mì xúc xích","food"],["🥪","Bánh kẹp","food"],["🌮","Bánh ta-cô","food"],["🥚","Quả trứng","food"],["🍳","Trứng ốp la","food"],["🍲","Nồi canh nóng","food"],["🥣","Bát cháo","food"],["🍿","Bỏng ngô","food"],["🧈","Miếng bơ","food"],["🧂","Lọ muối","food"],["🍱","Hộp cơm","food"],["🍘","Bánh gạo","food"],["🍙","Cơm nắm","food"],["🍚","Bát cơm trắng","food"],["🍛","Cơm cà ri","food"],["🍜","Bát mì nóng","food"],["🍝","Mì Ý","food"],["🍣","Su-shi","food"],["🍤","Tôm chiên xù","food"],["🥟","Bánh bao hấp","food"],["🍦","Kem ốc quế","food"],["🍧","Đá bào","food"],["🍨","Ly kem mát","food"],["🍩","Bánh vòng đô-nứt","food"],["🍪","Bánh quy sô-cô-la","food"],["🎂","Bánh sinh nhật","food"],["🍰","Miếng bánh ngọt","food"],["🧁","Bánh cúp-kết","food"],["🍫","Thanh sô-cô-la","food"],["🍬","Viên kẹo ngọt","food"],["🍭","Kẹo mút","food"],["🥛","Ly sữa tươi","drink"],["🍼","Bình sữa","drink"],["☕","Cốc cà phê","drink"],["🍵","Tách trà xanh","drink"],["🧃","Hộp nước ép","drink"],["🥤","Ly nước có ống hút","drink"],["🧋","Trà sữa trân châu","drink"],["🧊","Viên nước đá","drink"],["🍯","Hũ mật ong","drink"],["🍮","Bánh flan","drink"],["🥧","Bánh nướng táo","drink"],["🍽️","Đĩa và dao dĩa","drink"],["🥢","Đôi đũa","drink"],["🥄","Cái thìa","drink"],["🍴","Dao và nĩa","drink"],["🫖","Ấm pha trà","drink"],["🚂","Tàu hỏa hơi nước","vehicle"],["🚃","Toa tàu hỏa","vehicle"],["🚄","Tàu cao tốc","vehicle"],["🚆","Tàu điện","vehicle"],["🚇","Tàu điện ngầm","vehicle"],["🚋","Xe điện mặt đất","vehicle"],["🚌","Xe buýt","vehicle"],["🚑","Xe cứu thương","vehicle"],["🚒","Xe cứu hỏa","vehicle"],["🚓","Xe cảnh sát","vehicle"],["🚕","Xe ta-xi","vehicle"],["🚗","Xe ô tô con","vehicle"],["🚙","Xe ô tô gia đình","vehicle"],["🚚","Xe tải chở hàng","vehicle"],["🚜","Máy cày nông trại","vehicle"],["🏎️","Xe đua tốc độ","vehicle"],["🏍️","Xe mô tô","vehicle"],["🛵","Xe tay ga","vehicle"],["🚲","Xe đạp","vehicle"],["🛴","Xe trượt có tay cầm","vehicle"],["🛹","Ván trượt","vehicle"],["🛼","Giày trượt pa-tanh","vehicle"],["🚁","Máy bay trực thăng","vehicle"],["✈️","Máy bay","vehicle"],["🚀","Tên lửa vũ trụ","vehicle"],["🛸","Đĩa bay","vehicle"],["⛵","Thuyền buồm","vehicle"],["🛶","Thuyền chèo","vehicle"],["🚤","Ca nô cao tốc","vehicle"],["🚢","Tàu thủy lớn","vehicle"],["⚓","Mỏ neo tàu","vehicle"],["⛽","Trạm đổ xăng","vehicle"],["🚦","Đèn giao thông","vehicle"],["🚧","Biển chắn công trình","vehicle"],["🛞","Bánh xe ô tô","vehicle"],["🛟","Phao cứu sinh","vehicle"],["🚠","Cáp treo lên núi","vehicle"],["🪂","Dù lượn trên trời","vehicle"],["🛰️","Vệ tinh vũ trụ","vehicle"],["🚐","Xe chở khách nhỏ","vehicle"],["☀️","Mặt trời","nature"],["🌙","Mặt trăng khuyết","nature"],["🌕","Trăng tròn","nature"],["⭐","Ngôi sao vàng","nature"],["🌟","Ngôi sao lấp lánh","nature"],["🌠","Sao băng","nature"],["☁️","Đám mây trắng","nature"],["⛅","Nắng có mây","nature"],["🌧️","Mây mưa","nature"],["⛈️","Mưa có sấm sét","nature"],["⚡","Tia chớp","nature"],["❄️","Bông tuyết","nature"],["⛄","Người tuyết","nature"],["🌈","Cầu vồng","nature"],["🌪️","Cơn lốc xoáy","nature"],["🌊","Sóng biển","nature"],["🔥","Ngọn lửa","nature"],["💧","Giọt nước","nature"],["🌍","Trái đất","nature"],["🌋","Núi lửa","nature"],["⛰️","Ngọn núi","nature"],["🏔️","Núi phủ tuyết","nature"],["🏝️","Hòn đảo nhỏ","nature"],["🏜️","Sa mạc cát","nature"],["🌸","Hoa anh đào","nature"],["🌹","Hoa hồng đỏ","nature"],["🌺","Hoa dâm bụt","nature"],["🌻","Hoa hướng dương","nature"],["🌼","Hoa cúc vàng","nature"],["🌷","Hoa tu-líp","nature"],["💐","Bó hoa tươi","nature"],["🪷","Hoa sen hồng","nature"],["🌱","Cây mầm non","nature"],["🪴","Chậu cây cảnh","nature"],["🌲","Cây thông xanh","nature"],["🌳","Cây cổ thụ","nature"],["🌴","Cây dừa biển","nature"],["🌵","Cây xương rồng","nature"],["🍀","Cỏ bốn lá","nature"],["🍁","Lá phong đỏ","nature"],["🏠","Ngôi nhà nhỏ","place"],["🏡","Nhà có vườn cây","place"],["🏢","Tòa nhà cao tầng","place"],["🏥","Bệnh viện","place"],["🏫","Trường học","place"],["🏰","Lâu đài cổ tích","place"],["🏯","Lâu đài Nhật Bản","place"],["🏟️","Sân vận động","place"],["🎡","Vòng đu quay","place"],["🎢","Tàu lượn siêu tốc","place"],["🎠","Ngựa gỗ vòng quay","place"],["⛺","Lều cắm trại","place"],["🌉","Cây cầu đêm","place"],["🗽","Tượng đài tự do","place"],["🗼","Tháp cao","place"],["⛲","Đài phun nước","place"],["🏭","Nhà máy","place"],["🏦","Ngân hàng","place"],["🏨","Khách sạn","place"],["🏪","Cửa hàng tiện lợi","place"],["🏛️","Bảo tàng cổ","place"],["⛪","Nhà thờ","place"],["⛩️","Cổng đền màu đỏ","place"],["🚉","Nhà ga tàu hỏa","place"],["🛤️","Đường ray tàu hỏa","place"],["🛣️","Đường cao tốc","place"],["🏖️","Bãi biển nắng vàng","place"],["🏞️","Công viên thiên nhiên","place"],["🎪","Rạp xiếc","place"],["🛝","Cầu trượt công viên","place"],["📚","Chồng sách","object"],["📖","Quyển sách mở","object"],["📓","Quyển vở ghi chép","object"],["✏️","Cây bút chì","object"],["🖊️","Cây bút mực","object"],["🖍️","Bút sáp màu","object"],["🖌️","Cọ vẽ tranh","object"],["📏","Thước kẻ thẳng","object"],["✂️","Cái kéo","object"],["📎","Kẹp giấy","object"],["📌","Đinh ghim","object"],["🎒","Ba lô đi học","object"],["🔍","Kính lúp","object"],["🔬","Kính hiển vi","object"],["🔭","Kính thiên văn","object"],["🧭","La bàn chỉ hướng","object"],["⏰","Đồng hồ báo thức","object"],["⌚","Đồng hồ đeo tay","object"],["⏳","Đồng hồ cát","object"],["📅","Tờ lịch","object"],["💡","Bóng đèn sáng","object"],["🔦","Đèn pin","object"],["🕯️","Ngọn nến","object"],["🔑","Chìa khóa vàng","object"],["🔒","Ổ khóa","object"],["🔔","Cái chuông vàng","object"],["📣","Cái loa cầm tay","object"],["☎️","Điện thoại bàn","object"],["📱","Điện thoại thông minh","object"],["💻","Máy tính xách tay","object"],["🖥️","Máy tính để bàn","object"],["📷","Máy ảnh","object"],["🎥","Máy quay phim","object"],["📺","Chiếc ti vi","object"],["📻","Đài ra-đi-ô","object"],["🔋","Viên pin","object"],["🧲","Nam châm hút sắt","object"],["🔨","Cái búa","object"],["🔧","Cờ lê sửa tàu","object"],["🪜","Cái thang leo","object"],["🧹","Cây chổi quét nhà","object"],["🛏️","Chiếc giường ngủ","object"],["👓","Kính mắt","clothes"],["🕶️","Kính râm đi nắng","clothes"],["🥽","Kính bơi","clothes"],["👔","Áo sơ mi cà vạt","clothes"],["👕","Áo phông","clothes"],["👖","Quần dài","clothes"],["🧣","Khăn quàng cổ","clothes"],["🧤","Đôi găng tay","clothes"],["🧥","Áo khoác ấm","clothes"],["🧦","Đôi tất chân","clothes"],["👗","Chiếc váy đẹp","clothes"],["🩳","Quần đùi","clothes"],["👟","Giày thể thao","clothes"],["🥾","Giày leo núi","clothes"],["🩴","Dép tông đi biển","clothes"],["👑","Vương miện vàng","clothes"],["👒","Mũ rộng vành","clothes"],["🎩","Mũ ảo thuật","clothes"],["🎓","Mũ tốt nghiệp","clothes"],["🧢","Mũ lưỡi trai","clothes"],["⛑️","Mũ bảo hộ","clothes"],["👜","Túi xách tay","clothes"],["☂️","Cái ô che mưa","clothes"],["💍","Chiếc nhẫn đẹp","clothes"],["💎","Viên kim cương","clothes"],["🪥","Bàn chải đánh răng","clothes"],["🧼","Cục xà phòng","clothes"],["🧽","Miếng bọt biển","clothes"],["🪞","Chiếc gương soi","clothes"],["🎀","Chiếc nơ màu hồng","clothes"],["⚽","Quả bóng đá","play"],["🏀","Quả bóng rổ","play"],["🏈","Bóng bầu dục","play"],["⚾","Quả bóng chày","play"],["🎾","Quả bóng quần vợt","play"],["🏐","Quả bóng chuyền","play"],["🏓","Vợt bóng bàn","play"],["🏸","Vợt cầu lông","play"],["🥊","Găng tay đấm bốc","play"],["🎯","Bia bắn phi tiêu","play"],["🎳","Bóng bô-ling","play"],["🪁","Cánh diều bay cao","play"],["🪀","Đồ chơi yô-yô","play"],["🧸","Gấu bông","play"],["🪆","Búp bê gỗ","play"],["🧩","Mảnh ghép hình","play"],["🎲","Con xúc xắc","play"],["♟️","Quân cờ vua","play"],["🎈","Quả bóng bay","play"],["🎁","Hộp quà có nơ","play"],["🎉","Pháo giấy chúc mừng","play"],["🎊","Quả cầu lễ hội","play"],["🎆","Pháo hoa rực rỡ","play"],["🏆","Chiếc cúp vàng","play"],["🥇","Huy chương vàng","play"],["🎨","Bảng pha màu vẽ","play"],["🎵","Nốt nhạc","play"],["🎤","Mi-crô ca hát","play"],["🎧","Tai nghe nhạc","play"],["🎸","Đàn ghi-ta","play"],["🎹","Phím đàn pi-a-nô","play"],["🎺","Cái kèn đồng","play"],["🎻","Đàn vi-ô-lông","play"],["🥁","Cái trống gõ","play"],["🎷","Kèn sắc-xô-phôn","play"]];

  const BY_CAT = {};
  VIETNAMESE_PICTURE_BANK.forEach((entry, idx) => {
    const cat = entry[2];
    if (!BY_CAT[cat]) BY_CAT[cat] = [];
    BY_CAT[cat].push(idx);
  });

  function randInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function normalizeMathRange(minVal, maxVal) {
    let lo = Math.round(Number(minVal));
    let hi = Math.round(Number(maxVal));
    if (!Number.isFinite(lo)) lo = 1;
    if (!Number.isFinite(hi)) hi = 50;
    lo = Math.max(0, Math.min(999, lo));
    hi = Math.max(0, Math.min(999, hi));
    if (lo > hi) [lo, hi] = [hi, lo];
    if (hi <= lo) hi = Math.min(999, lo + 1);
    return [lo, hi];
  }

  function generateMathQuestion(minVal = 1, maxVal = 50, termsMode = '2') {
    const [lo, hi] = normalizeMathRange(minVal, maxVal);
    const useThree = termsMode === '3' || (termsMode === 'mix' && Math.random() < 0.5);
    const minOp = lo === 0 && hi >= 2 ? 1 : lo;
    if (useThree) {
      // Child-friendly 3-term arithmetic: NEVER negative mid-step or final answer, and stays within [lo, hi] when feasible!
      const patterns = [];
      if (minOp * 3 <= hi) patterns.push('++', '++');
      else patterns.push('++');
      patterns.push('+-', '-+');
      if (hi - minOp * 2 >= minOp) patterns.push('--');
      const pat = patterns[randInt(0, patterns.length - 1)];
      let a, b, c, op1, op2, answer;
      if (pat === '++') {
        op1 = '+'; op2 = '+';
        if (minOp * 3 <= hi) {
          const sum = randInt(minOp * 3, hi);
          const rem = sum - minOp * 3;
          const k1 = randInt(0, rem), k2 = randInt(0, rem);
          const loCut = Math.min(k1, k2), hiCut = Math.max(k1, k2);
          a = minOp + loCut;
          b = minOp + (hiCut - loCut);
          c = minOp + (rem - hiCut);
        } else {
          a = randInt(lo, hi); b = randInt(lo, hi); c = randInt(lo, hi);
        }
        answer = a + b + c;
      } else if (pat === '+-') {
        op1 = '+'; op2 = '−';
        if (minOp * 2 <= hi) {
          const midSum = randInt(minOp * 2, hi);
          const rem = midSum - minOp * 2;
          const split = randInt(0, rem);
          a = minOp + split;
          b = minOp + (rem - split);
        } else {
          a = randInt(lo, hi); b = randInt(lo, hi);
        }
        const mid = a + b;
        const maxC = Math.min(hi, mid);
        c = randInt(Math.min(minOp, maxC), Math.max(Math.min(minOp, maxC), maxC));
        answer = mid - c;
      } else if (pat === '-+') {
        op1 = '−'; op2 = '+';
        const minA = Math.min(hi, lo + 1);
        a = randInt(minA, hi);
        const bLo = Math.min(minOp, a);
        const bHi = Math.max(bLo, a - (a > bLo ? 1 : 0));
        b = randInt(bLo, bHi);
        const mid = a - b;
        if (mid + minOp <= hi) {
          c = randInt(minOp, Math.max(minOp, hi - mid));
        } else {
          c = randInt(lo, hi);
        }
        answer = mid + c;
      } else {
        op1 = '−'; op2 = '−';
        a = randInt(Math.min(hi, minOp * 2 + 1), hi);
        const sub = randInt(minOp * 2, a);
        const rem = sub - minOp * 2;
        const split = randInt(0, rem);
        b = minOp + split;
        c = minOp + (rem - split);
        answer = a - b - c;
      }
      return { kind:'math', terms:3, a, b, c, op:op1, op2, answer:String(answer), expr:`${a} ${op1} ${b} ${op2} ${c}`, min:lo, max:hi };
    }
    const isAdd = Math.random() < 0.55;
    let a, b, answer, op;
    if (isAdd) {
      op = '+';
      if (lo * 2 <= hi) {
        const maxA = Math.max(minOp, hi - minOp);
        a = randInt(minOp, maxA);
        const maxB = Math.max(minOp, hi - a);
        b = randInt(minOp, maxB);
        answer = a + b;
      } else {
        a = randInt(lo, hi);
        b = randInt(lo, hi);
        answer = a + b;
      }
    } else {
      op = '−';
      const minA = Math.min(hi, lo + 1);
      a = randInt(minA, hi);
      const minB = lo === 0 && a >= 2 ? 1 : lo;
      const maxB = Math.max(minB, a - (a > minB ? 1 : 0));
      b = randInt(minB, maxB);
      answer = a - b;
    }
    return { kind:'math', terms:2, a, b, op, answer:String(answer), expr:`${a} ${op} ${b}`, min:lo, max:hi };
  }

  const recentVi = [];
  function generateVietnamesePictureQuestion() {
    let idx = randInt(0, VIETNAMESE_PICTURE_BANK.length - 1);
    for (let tries = 0; tries < 30 && recentVi.includes(idx); tries++) {
      idx = randInt(0, VIETNAMESE_PICTURE_BANK.length - 1);
    }
    recentVi.push(idx);
    if (recentVi.length > 60) recentVi.shift();

    const [icon, word, cat] = VIETNAMESE_PICTURE_BANK[idx];
    const meta = CATEGORY_PROMPTS[cat] || { tag:'NHÌN HÌNH', q:'Hình này là gì nhỉ?' };

    const pool = (BY_CAT[cat] || []).filter(i => i !== idx);
    const distractors = [];
    const usedWords = new Set([word]);
    while (distractors.length < 3 && pool.length) {
      const pickPos = randInt(0, pool.length - 1);
      const candIdx = pool.splice(pickPos, 1)[0];
      const candWord = VIETNAMESE_PICTURE_BANK[candIdx][1];
      if (!usedWords.has(candWord)) {
        usedWords.add(candWord);
        distractors.push(candWord);
      }
    }
    while (distractors.length < 3) {
      const candWord = VIETNAMESE_PICTURE_BANK[randInt(0, VIETNAMESE_PICTURE_BANK.length - 1)][1];
      if (!usedWords.has(candWord)) {
        usedWords.add(candWord);
        distractors.push(candWord);
      }
    }

    const choices = [word, ...distractors];
    for (let i = choices.length - 1; i > 0; i--) {
      const j = randInt(0, i);
      [choices[i], choices[j]] = [choices[j], choices[i]];
    }
    const ans = choices.indexOf(word);
    return { kind:'vietnamese', tag:meta.tag, icon, q:meta.q, choices, ans, iconChoices:false };
  }

  function pickQuizQuestion(mode = 'both', minVal = 1, maxVal = 50, termsMode = '2') {
    const useMath = mode === 'math' ? true : (mode === 'vietnamese' ? false : Math.random() < 0.5);
    return useMath ? generateMathQuestion(minVal, maxVal, termsMode) : generateVietnamesePictureQuestion();
  }

  return { WEATHER_ORDER, WEATHERS, DECOR_SHOP, VIETNAMESE_PICTURE_BANK, normalizeMathRange, generateMathQuestion, generateVietnamesePictureQuestion, pickQuizQuestion };
})();
