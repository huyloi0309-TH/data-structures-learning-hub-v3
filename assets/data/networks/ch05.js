// Computer Network CH05 data generated from sources/network-raw.json
export const chapter = {
  "id": "ch05",
  "title": {
    "zh": "廣域網路與用戶迴路",
    "vi": "Mạng diện rộng (WAN) và mạch vòng thuê bao (Local Loop)"
  },
  "note": null,
  "keyPoints": {
    "zh": "重點整理 \n1. 廣域網路（WAN）分為連接用戶與電信機房的「末端用戶」連線，以及機房之間的「傳輸骨幹」連線；其傳輸模式共有電路交換（PSTN）、封包交換（電腦資料傳輸）與細胞交換（ATM）三種。\n2. 實體層骨幹標準包含以 TDM 分時多工為核心的 T-Carrier（T1＝1.544 Mbps、T3＝44.736 Mbps）與 E-Carrier，以及為統一各家高速光纖技術而生的 SONET（美規，OC-1＝51.84 Mbps）／SDH（歐規，STM-1＝OC-3＝155.52 Mbps）。\n3. 鏈結層廣域協定包括改良自 X.25 且省略節點偵錯修錯的 Frame Relay（支援 PVC/SVC、CIR 保證頻寬及 FRAD 路由器串接），以及使用固定 53 Bytes（5B 表頭＋48B 資料）傳輸細胞、具備專屬頻寬與 QoS 保證的 ATM。\n4. 用戶迴路接取技術從沿用電話銅線的 xDSL（ADSL 採 DMT 將 0~1.104 MHz 切為 256 子通道；VDSL 速率高但距離極短；SHDSL 對稱且佔用語音通道）演進至以 ONU 位置區分的光纖迴路 FTTx（FTTC 街角、FTTCab 光化箱、FTTB 大樓、FTTH 住家）。\n5. 虛擬私人網路（VPN）利用「通道技術」（將封包封裝在另一封包內並加密）在公眾網路上實現「公器私用」，依架構分為 Point-to-Network（單機對網路）與 Network-to-Network（網路對網路），個人亦常用於「翻牆」與隱藏真實 IP。",
    "vi": "1. Mạng diện rộng (WAN) gồm kết nối người dùng đầu cuối (End User) tới tổng đài và kết nối đường trục (Backbone) giữa các tổng đài; có 3 chế độ truyền dẫn là chuyển mạch kênh (PSTN), chuyển mạch gói (mạng máy tính số) và chuyển mạch tế bào (ATM).\n2. Các chuẩn tầng vật lý đường trục tiêu biểu gồm T-Carrier dùng TDM (T1 = 1.544 Mbps trên 2 đôi dây xoắn song công toàn phần; T3 = 44.736 Mbps) / E-Carrier, và chuẩn quang đồng bộ SONET (chuẩn Mỹ, OC-1 = 51.84 Mbps) / SDH (chuẩn Âu, STM-1 = OC-3 = 155.52 Mbps).\n3. Các giao thức tầng liên kết dữ liệu WAN gồm Frame Relay (cải tiến từ X.25, bỏ qua dò/sửa lỗi tại nút mạng, dùng PVC/SVC, CIR và Router/FRAD nối LAN) và ATM (Cell cố định 53 Bytes = 5B Header + 48B Payload, có băng thông dành riêng và đảm bảo QoS).\n4. Mạch vòng thuê bao phát triển từ xDSL chạy trên dây đồng điện thoại (ADSL dùng DMT chia 0~1.104 MHz thành 256 kênh với 25 kênh lên / 224 kênh xuống; VDSL đạt 50 Mbps ở cự ly rất ngắn; SHDSL đối xứng và chiếm kênh thoại) lên mạch vòng quang FTTx phân loại theo vị trí ONU (FTTC, FTTCab, FTTB, FTTH).\n5. Mạng riêng ảo (VPN) dùng kỹ thuật đường hầm (Tunneling - đóng gói gói tin trong gói tin và mã hóa) để tạo kênh riêng trên Internet (\"công khí tư dụng\"), có mô hình Point-to-Network và Network-to-Network, đồng thời hỗ trợ cá nhân \"vượt tường lửa\" (翻牆) và ẩn IP."
  },
  "concepts": [
    {
      "id": "ch05-c01",
      "no": 1,
      "title": {
        "zh": "廣域網路架構與傳輸模式 (WAN Architecture & Transmission Modes)",
        "vi": "Kiến trúc mạng diện rộng và các chế độ truyền dẫn (WAN Architecture & Transmission Modes)"
      },
      "definition": {
        "zh": "廣域網路（WAN, Wide Area Network）負責跨越長距離連接不同地區的區域網路或端點，通常向電信公司租賃線路；依資料交換方式可分為電路交換、封包交換與細胞交換三種傳輸模式。",
        "vi": "Mạng diện rộng (WAN - Wide Area Network) đảm nhiệm việc kết nối các mạng cục bộ (LAN) hoặc các điểm đầu cuối qua khoảng cách địa lý xa, thường thuê đường truyền từ công ty viễn thông; theo phương thức chuyển mạch dữ liệu, WAN được chia thành ba chế độ truyền dẫn: chuyển mạch kênh (Circuit Switching), chuyển mạch gói (Packet Switching) và chuyển mạch tế bào (Cell Switching)."
      },
      "why": {
        "zh": "單一區域網路無法涵蓋跨城市或跨國家的通訊距離，企業自行鋪設長途實體纜線成本過高，因此需要透過電信公司的專線與骨幹網路實現遠距互連。此外，早期類比電話使用的電路交換會獨佔實體線路導致資源閒置與阻塞，促使數位網路發展出能多工共享通道的封包交換與固定長度細胞交換技術。",
        "vi": "Một mạng cục bộ đơn lẻ không thể phủ sóng khoảng cách liên thành phố hay xuyên quốc gia, còn việc doanh nghiệp tự kéo cáp đường dài lại quá tốn kém, nên cần dựa vào đường dây thuê riêng (Dedicated/Leased Line) và mạng trục (Backbone) của nhà mạng viễn thông. Bên cạnh đó, chuyển mạch kênh dùng trong mạng điện thoại tương tự truyền thống chiếm dụng đường truyền vật lý gây lãng phí và nghẽn mạch, thúc đẩy mạng số phát triển chuyển mạch gói hỗ trợ ghép kênh và chuyển mạch tế bào có kích thước cố định."
      },
      "content": {
        "zh": "• 末端用戶與傳輸骨幹（End User vs. Backbone）\n– 專線（Dedicated Line）／租線（Leased Line）：電信公司開放給大眾租賃的連線線路，電信機房之間及不同電信公司之間也透過專線互連。\n– 末端用戶（End User）連線：從連線用戶端到電信公司機房之間的廣域網路連線。\n– 傳輸骨幹（Backbone）連線：電信公司機房之間的高頻寬連線；一般也將公司機房內伺服器與伺服器之間具較大頻寬的連線稱為 Backbone 連線。\n• 廣域網路的三種傳輸模式\n– 電路交換（Circuit Switching）：如傳統 PSTN（Public Switched Telephone Network）類比式電話系統，電信交換機在通話期間為雙方建立並獨佔實體連線，通話結束才切斷；若任一段線路被佔滿，其他用戶便無法撥通。\n– 封包交換（Packet Switching，又稱分封交換）：數位式電腦網路所採用，將資料切割為多個長度不定的封包，透過交換器轉送；可在單一傳輸通道上提供多工傳輸（Multiplexing），讓多台電腦「同時」對話。\n– 細胞交換（Cell Switching）：如 ATM 網路系統，為了提高封包傳輸效能而採用特殊固定長度的封包，稱為「傳輸細胞」（Cell）。\n\n公式／規則／範例：\n▪ 廣域網路傳輸模式共 3 種：電路交換（Circuit Switching）、封包交換（Packet Switching）、細胞交換（Cell Switching）。\n▪ 典型應用對應：類比電話 PSTN → 電路交換；一般數位電腦網路／乙太網路 → 封包交換；ATM 網路 → 細胞交換。",
        "vi": "• Người dùng đầu cuối và Đường trục truyền dẫn (End User vs. Backbone)\n– Đường dây thuê riêng (Dedicated Line / Leased Line): Đường truyền do công ty viễn thông cho công chúng thuê; các phòng máy viễn thông và giữa các nhà mạng khác nhau cũng kết nối với nhau bằng đường thuê riêng.\n– Kết nối người dùng đầu cuối (End User Connection): Đường kết nối mạng diện rộng từ thuê bao sử dụng đến phòng máy của công ty viễn thông.\n– Kết nối đường trục truyền dẫn (Backbone Connection): Đường kết nối băng thông lớn giữa các phòng máy viễn thông; thông thường các kết nối băng thông lớn giữa các máy chủ (Server) trong phòng máy công ty cũng được gọi là kết nối Backbone.\n• Ba chế độ truyền dẫn của mạng diện rộng (WAN Transmission Modes)\n– Chuyển mạch kênh (Circuit Switching): Tiêu biểu là hệ thống điện thoại tương tự truyền thống PSTN (Public Switched Telephone Network); tổng đài thiết lập và chiếm dụng riêng một đường vật lý trong suốt cuộc gọi cho đến khi ngắt máy; nếu một đoạn đường truyền bị chiếm hết thì người khác không thể gọi được.\n– Chuyển mạch gói (Packet Switching): Được mạng máy tính số sử dụng, cắt dữ liệu thành nhiều gói tin (Packet) có độ dài không cố định để chuyển qua bộ chuyển mạch (Switch); cho phép ghép kênh (Multiplexing) trên một đường truyền duy nhất giúp nhiều máy tính giao tiếp \"đồng thời\".\n– Chuyển mạch tế bào (Cell Switching): Được mạng ATM sử dụng để nâng cao hiệu năng truyền gói tin bằng cách dùng các gói đặc biệt có độ dài cố định gọi là tế bào truyền dẫn (Cell).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Mạng diện rộng (WAN) có đúng 3 chế độ truyền dẫn: Chuyển mạch kênh (Circuit Switching), Chuyển mạch gói (Packet Switching) và Chuyển mạch tế bào (Cell Switching).\n▪ Ánh xạ ứng dụng tiêu biểu: Điện thoại tương tự PSTN → Chuyển mạch kênh; mạng dữ liệu máy tính số / Ethernet → Chuyển mạch gói; mạng ATM → Chuyển mạch tế bào."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "傳輸模式",
              "傳輸單位",
              "頻寬／線路使用方式",
              "適用對象與優缺點"
            ],
            "rows": [
              [
                "電路交換 (Circuit Switching)",
                "連續類比／實體電路訊號",
                "通話期間獨佔實體線路，結束才釋放",
                "傳統 PSTN 電話系統；連線穩定但線路佔滿時他人無法使用，不適合突發性電腦資料傳輸"
              ],
              [
                "封包交換 (Packet Switching)",
                "長度不定的封包 (Packet)",
                "多用戶在單一通道上多工共享",
                "數位電腦資料傳輸；頻寬利用率高，但大封包可能造成即時影音等待延遲"
              ],
              [
                "細胞交換 (Cell Switching)",
                "固定長度的傳輸細胞 (Cell)",
                "連線導向且每條連線擁有專屬頻寬",
                "ATM 網路；兼顧高速硬體交換與穩定低延遲，適合語音、影像與數據整合傳輸"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Chế độ truyền dẫn (Transmission Mode)",
              "Đơn vị truyền (Transmission Unit)",
              "Cách sử dụng băng thông / đường truyền",
              "Đối tượng áp dụng & Ưu nhược điểm"
            ],
            "rows": [
              [
                "Chuyển mạch kênh (Circuit Switching)",
                "Tín hiệu tương tự liên tục / kênh vật lý",
                "Chiếm dụng riêng đường vật lý suốt cuộc gọi, ngắt mới giải phóng",
                "Hệ thống điện thoại PSTN truyền thống; ổn định nhưng dễ nghẽn khi hết đường, không phù hợp truyền dữ liệu máy tính"
              ],
              [
                "Chuyển mạch gói (Packet Switching)",
                "Gói tin độ dài thay đổi (Variable-length Packet)",
                "Nhiều người dùng ghép kênh chia sẻ chung một kênh truyền",
                "Truyền dữ liệu máy tính số; tận dụng tốt băng thông nhưng gói lớn có thể gây trễ cho âm thanh/video thời gian thực"
              ],
              [
                "Chuyển mạch tế bào (Cell Switching)",
                "Tế bào độ dài cố định (Fixed-length Cell)",
                "Hướng kết nối (Connection-oriented) với băng thông riêng cho từng kết nối",
                "Mạng ATM; vừa chuyển mạch phần cứng tốc độ cao vừa đảm bảo độ trễ thấp, phù hợp tích hợp thoại, video và dữ liệu"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch05-c02",
      "no": 2,
      "title": {
        "zh": "T-Carrier 與 E-Carrier 實體層標準 (T-Carrier & E-Carrier)",
        "vi": "Chuẩn tầng vật lý T-Carrier và E-Carrier (T-Carrier & E-Carrier Physical Layer Standards)"
      },
      "definition": {
        "zh": "T-Carrier（Trunk Carrier，主幹傳輸媒體）是由 AT&T 自 1957 年起發展的數位廣域實體層傳輸技術，利用分時多工（TDM）在單一線路上同時傳遞多通取樣後的數位語音或數據；歐洲與國際電信聯盟則制定對應的 E-Carrier 標準。",
        "vi": "T-Carrier (Trunk Carrier - Phương tiện truyền dẫn đường trục) là công nghệ truyền dẫn WAN tầng vật lý dạng số do AT&T phát triển từ năm 1957, sử dụng kỹ thuật ghép kênh phân chia theo thời gian (TDM - Time-Division Multiplexing) để truyền đồng thời nhiều cuộc gọi thoại số hóa hoặc dữ liệu trên một đường truyền; châu Âu và ITU sử dụng hệ thống tương ứng là E-Carrier."
      },
      "why": {
        "zh": "早期類比電話每通通話都需要一對獨立線路，當跨機房的話務量暴增時，佈線與維護成本急遽上升。為了解決單一線路的容量瓶頸，電信業者將類比語音訊號取樣數位化後，透過分時多工（TDM）合併於同一條主幹傳輸媒體中傳送。",
        "vi": "Ở hệ thống điện thoại tương tự sơ khai, mỗi cuộc gọi đòi hỏi một cặp dây riêng biệt, khiến chi phí kéo cáp và bảo trì tăng vọt khi lưu lượng giữa các tổng đài tăng cao. Để giải quyết nút thắt dung lượng đường trục, các nhà mạng đã lấy mẫu số hóa tín hiệu thoại rồi dùng TDM gộp nhiều kênh vào cùng một đường truyền chính."
      },
      "content": {
        "zh": "• T-Carrier 運作特性與 T1 規格\n– 發展目的：透過數位傳輸與分時多工（TDM）技術，在一條傳輸線路上同時進行多通道即時語音通話，亦可傳送數位數據資料。\n– T1 傳輸速率為 1.544 Mbps，包含 24 個 64 Kbps（DS0）語音頻道。\n– T1 採用兩對雙絞線作為傳輸媒介：一對用來發送資料、另一對用來接收資料，因此支援全雙工（Full-Duplex）傳輸模式。\n• T-Carrier 與 E-Carrier 階層對照\n– T-Carrier 主要用於北美與日本，基本單元 DS0 為 64 Kbps，向上倍增為 T1（1.544 Mbps）、T1C（3.152 Mbps）、T2（6.312 Mbps）、T3（44.736 Mbps，相當於 28 個 T1）、T4（274.176 Mbps）、T5（400.352 Mbps）。\n– T1 與 T1C 使用雙絞線；T2 以上之較高速等級則採用同軸電纜、光纖或微波作為傳輸媒介。\n– E-Carrier 則以 E1（2.048 Mbps，30 個頻道）為基礎，向上擴展為 E2（8.448 Mbps）、E3（34.368 Mbps）、E4（139.264 Mbps）、E5（565.148 Mbps）。\n\n公式／規則／範例：\n▪ DS0 = 64 Kbps；T1 = 24 個語音頻道 = 1.544 Mbps（雙絞線、全雙工、TDM）。\n▪ T1C = 3.152 Mbps（48 頻道，2 個 T1）；T2 = 6.312 Mbps（96 頻道，4 個 T1）；T3 = 44.736 Mbps（672 頻道，28 個 T1）。\n▪ E1 = 2.048 Mbps（30 個頻道）；E3 = 34.368 Mbps（480 個頻道）。",
        "vi": "• Đặc tính hoạt động của T-Carrier và chuẩn T1\n– Mục tiêu phát triển: Dùng truyền dẫn số và ghép kênh phân chia theo thời gian (TDM) để truyền đồng thời nhiều kênh thoại thời gian thực trên một đường dây, đồng thời cũng truyền được dữ liệu số.\n– T1 có tốc độ truyền dẫn (Transmission Rate) 1.544 Mbps, gồm 24 kênh thoại 64 Kbps (DS0).\n– T1 sử dụng hai đôi dây xoắn (Twisted Pair) làm môi trường truyền dẫn: một đôi để phát dữ liệu và một đôi để thu dữ liệu, nên hỗ trợ chế độ truyền song công toàn phần (Full-Duplex).\n• Phân cấp T-Carrier và E-Carrier\n– T-Carrier phổ biến tại Bắc Mỹ và Nhật Bản với đơn vị cơ sở DS0 (64 Kbps), nhân lên thành T1 (1.544 Mbps), T1C (3.152 Mbps), T2 (6.312 Mbps), T3 (44.736 Mbps, tương đương 28 kênh T1), T4 (274.176 Mbps), T5 (400.352 Mbps).\n– T1 và T1C dùng cáp xoắn đôi (Twisted Pair); từ T2 trở lên sử dụng cáp đồng trục (Coaxial Cable), cáp quang (Optical Fiber) hoặc vi sóng (Microwave).\n– E-Carrier bắt đầu từ E1 (2.048 Mbps, 30 kênh), mở rộng lên E2 (8.448 Mbps), E3 (34.368 Mbps), E4 (139.264 Mbps) và E5 (565.148 Mbps).\n\nCông thức / Quy tắc / Ví dụ:\n▪ DS0 = 64 Kbps; T1 = 24 kênh thoại = 1.544 Mbps (cáp xoắn đôi, song công toàn phần Full-Duplex, ghép kênh TDM).\n▪ T1C = 3.152 Mbps (48 kênh, 2× T1); T2 = 6.312 Mbps (96 kênh, 4× T1); T3 = 44.736 Mbps (672 kênh, 28× T1).\n▪ E1 = 2.048 Mbps (30 kênh); E3 = 34.368 Mbps (480 kênh)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "系統標準",
              "等級",
              "訊號等級",
              "傳輸速率",
              "語音頻道數",
              "傳輸媒介"
            ],
            "rows": [
              [
                "T-Carrier (美規)",
                "T1",
                "DS1",
                "1.544 Mbps",
                "24",
                "兩對雙絞線 (全雙工)"
              ],
              [
                "T-Carrier (美規)",
                "T1C",
                "DS1C",
                "3.152 Mbps",
                "48",
                "雙絞線"
              ],
              [
                "T-Carrier (美規)",
                "T2",
                "DS2",
                "6.312 Mbps",
                "96",
                "同軸電纜、光纖、微波"
              ],
              [
                "T-Carrier (美規)",
                "T3",
                "DS3",
                "44.736 Mbps",
                "672 (28 個 T1)",
                "同軸電纜、光纖、微波"
              ],
              [
                "E-Carrier (歐規)",
                "E1",
                "—",
                "2.048 Mbps",
                "30",
                "雙絞線"
              ],
              [
                "E-Carrier (歐規)",
                "E2",
                "—",
                "8.448 Mbps",
                "120",
                "雙絞線"
              ],
              [
                "E-Carrier (歐規)",
                "E3",
                "—",
                "34.368 Mbps",
                "480",
                "同軸電纜、多模光纖、微波"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Hệ thống chuẩn (Standard)",
              "Cấp độ (Level)",
              "Cấp tín hiệu (Signal Level)",
              "Tốc độ truyền (Data Rate)",
              "Số kênh thoại (Channels)",
              "Môi trường truyền (Media)"
            ],
            "rows": [
              [
                "T-Carrier (Chuẩn Mỹ)",
                "T1",
                "DS1",
                "1.544 Mbps",
                "24",
                "2 đôi cáp xoắn đôi (Full-Duplex)"
              ],
              [
                "T-Carrier (Chuẩn Mỹ)",
                "T1C",
                "DS1C",
                "3.152 Mbps",
                "48",
                "Cáp xoắn đôi"
              ],
              [
                "T-Carrier (Chuẩn Mỹ)",
                "T2",
                "DS2",
                "6.312 Mbps",
                "96",
                "Cáp đồng trục, cáp quang, vi sóng"
              ],
              [
                "T-Carrier (Chuẩn Mỹ)",
                "T3",
                "DS3",
                "44.736 Mbps",
                "672 (28× T1)",
                "Cáp đồng trục, cáp quang, vi sóng"
              ],
              [
                "E-Carrier (Chuẩn Âu)",
                "E1",
                "—",
                "2.048 Mbps",
                "30",
                "Cáp xoắn đôi"
              ],
              [
                "E-Carrier (Chuẩn Âu)",
                "E2",
                "—",
                "8.448 Mbps",
                "120",
                "Cáp xoắn đôi"
              ],
              [
                "E-Carrier (Chuẩn Âu)",
                "E3",
                "—",
                "34.368 Mbps",
                "480",
                "Cáp đồng trục, quang đa mốt, vi sóng"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch05-c03",
      "no": 3,
      "title": {
        "zh": "SONET 與 SDH 同步光纖傳輸標準 (SONET/SDH)",
        "vi": "Chuẩn truyền dẫn quang đồng bộ SONET và SDH (SONET/SDH)"
      },
      "definition": {
        "zh": "SONET（Synchronous Optical NETwork，同步光纖網路）與 SDH（Synchronous Digital Hierarchy，同步數位階層）是專為高速光纖骨幹所制定的實體層傳輸標準，兩者技術架構高度相容，常合寫為 SONET/SDH。",
        "vi": "SONET (Synchronous Optical NETwork - Mạng quang đồng bộ) và SDH (Synchronous Digital Hierarchy - Phân cấp số đồng bộ) là hai chuẩn tầng vật lý dành cho mạng đường trục cáp quang tốc độ cao có kiến trúc gần như tương đồng nên thường được viết chung là SONET/SDH."
      },
      "why": {
        "zh": "1984 年 AT&T 因壟斷電信市場遭強制分家後，各家美國電信公司各自發展自家的光纖高速連線技術，導致不同業者的設備與線路之間難以互通。為了解決高速光纖網路銜接與相容問題，Bellcore（現 Telcordia）推出 SONET，隨後國際電信聯盟（ITU）亦以 SONET 為基礎制定出 SDH。",
        "vi": "Sau khi AT&T bị buộc chia tách vào năm 1984 vì độc quyền viễn thông, nhiều hãng viễn thông tự phát triển công nghệ cáp quang tốc độ cao riêng khiến các đường truyền tốc độ cao khó liên thông với nhau. Để kết nối trơn tru các chuẩn quang khác nhau, Bellcore (nay là Telcordia) cho ra mắt SONET, và sau đó Liên minh Viễn thông Quốc tế (ITU) lấy SONET làm nền tảng để ban hành chuẩn SDH."
      },
      "content": {
        "zh": "• 標準起源與區域差異\n– SONET：由 Bellcore 推出，主要用於北美地區，常被稱為「美規」。\n– SDH：由國際電信聯盟（ITU, International Telecommunication Union）以 SONET 為基礎制定，常見於歐洲地區，常被稱為「歐規」。\n– 兩者雖在細節上略有差異，但大部份規格相同，因此實務上常合稱為 SONET/SDH。\n• 傳輸等級與國內固網起跳規格\n– SONET 等級以 OC（Optical Carrier）表示，基本速率 OC-1 為 51.84 Mbps（對應 SDH 的 STM-0）。\n– 國內固網業者提供的高速光纖傳輸服務是從 OC-3（STM-1）的 155.52 Mbps 起跳，未提供低於 OC-3 以下傳輸速率的高速光纖傳輸服務。\n\n公式／規則／範例：\n▪ SONET 基本單位 OC-1 = 51.84 Mbps；OC-n 的速率 = n × 51.84 Mbps（例如 OC-3 = 3 × 51.84 = 155.52 Mbps；OC-48 = 48 × 51.84 = 2488.32 Mbps）。\n▪ SDH 的 STM-1 對應 SONET 的 OC-3（155.52 Mbps），STM-4 對應 OC-12（622.08 Mbps），STM-16 對應 OC-48（2488.32 Mbps）。",
        "vi": "• Nguồn gốc chuẩn và sự khác biệt khu vực\n– SONET: Do công ty Bellcore phát triển, chủ yếu dùng tại Bắc Mỹ nên thường gọi là \"chuẩn Mỹ\".\n– SDH: Do Liên minh Viễn thông Quốc tế (ITU - International Telecommunication Union) xây dựng dựa trên SONET, phổ biến tại châu Âu nên thường gọi là \"chuẩn Âu\".\n– Tuy có vài khác biệt nhỏ nhưng phần lớn quy cách giống nhau nên thường gộp thành SONET/SDH.\n• Các cấp tốc độ và mức khởi điểm của mạng cố định Đài Loan\n– SONET dùng đơn vị OC (Optical Carrier), mức cơ bản OC-1 có tốc độ 51.84 Mbps (tương ứng STM-0 của SDH).\n– Các nhà mạng cố định nội địa tại Đài Loan cung cấp dịch vụ truyền dẫn cáp quang tốc độ cao khởi điểm từ mức OC-3 (STM-1) đạt 155.52 Mbps, không cung cấp dịch vụ quang tốc độ cao dưới mức OC-3.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Đơn vị cơ sở OC-1 = 51.84 Mbps; tốc độ OC-n = n × 51.84 Mbps (ví dụ: OC-3 = 3 × 51.84 = 155.52 Mbps; OC-48 = 48 × 51.84 = 2488.32 Mbps).\n▪ Quy đổi tương ứng: STM-1 = OC-3 (155.52 Mbps); STM-4 = OC-12 (622.08 Mbps); STM-16 = OC-48 (2488.32 Mbps)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "SONET 等級 (美規)",
              "SDH 等級 (歐規)",
              "傳輸速率",
              "相對 OC-1 倍數",
              "相對 OC-3 倍數"
            ],
            "rows": [
              [
                "OC-1",
                "STM-0",
                "51.84 Mbps",
                "1 個 OC-1",
                "1/3 個 OC-3"
              ],
              [
                "OC-3",
                "STM-1",
                "155.52 Mbps",
                "3 個 OC-1",
                "1 個 OC-3"
              ],
              [
                "OC-12",
                "STM-4",
                "622.08 Mbps",
                "12 個 OC-1",
                "4 個 OC-3"
              ],
              [
                "OC-48",
                "STM-16",
                "2488.32 Mbps",
                "48 個 OC-1",
                "16 個 OC-3"
              ],
              [
                "OC-192",
                "STM-64",
                "9953.28 Mbps",
                "192 個 OC-1",
                "64 個 OC-3"
              ],
              [
                "OC-768",
                "STM-256",
                "39813.12 Mbps",
                "768 個 OC-1",
                "256 個 OC-3"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Cấp SONET (Chuẩn Mỹ)",
              "Cấp SDH (Chuẩn Âu)",
              "Tốc độ truyền (Data Rate)",
              "Tỷ lệ so với OC-1",
              "Tỷ lệ so với OC-3"
            ],
            "rows": [
              [
                "OC-1",
                "STM-0",
                "51.84 Mbps",
                "1× OC-1",
                "1/3× OC-3"
              ],
              [
                "OC-3",
                "STM-1",
                "155.52 Mbps",
                "3× OC-1",
                "1× OC-3"
              ],
              [
                "OC-12",
                "STM-4",
                "622.08 Mbps",
                "12× OC-1",
                "4× OC-3"
              ],
              [
                "OC-48",
                "STM-16",
                "2488.32 Mbps",
                "48× OC-1",
                "16× OC-3"
              ],
              [
                "OC-192",
                "STM-64",
                "9953.28 Mbps",
                "192× OC-1",
                "64× OC-3"
              ],
              [
                "OC-768",
                "STM-256",
                "39813.12 Mbps",
                "768× OC-1",
                "256× OC-3"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch05-c04",
      "no": 4,
      "title": {
        "zh": "訊框傳送協定 (Frame Relay)",
        "vi": "Giao thức truyền khung Frame Relay (Frame Relay)"
      },
      "definition": {
        "zh": "訊框傳送（Frame Relay）是廣域網路的鏈結層協定，改良自 1970 年代的 X.25 協定；它省略了節點間的錯誤偵測與修正工作，並透過虛擬連線與約定資訊速率（CIR）提供具成本效益的企業廣域連線。",
        "vi": "Frame Relay (Truyền khung) là giao thức tầng liên kết dữ liệu (Data Link Layer) cho mạng WAN được cải tiến từ giao thức X.25 thập niên 1970; giao thức này loại bỏ việc kiểm tra và sửa lỗi tại các nút trung gian, đồng thời dùng kết nối ảo cùng tốc độ thông tin cam kết (CIR) để kết nối mạng doanh nghiệp với chi phí thấp."
      },
      "why": {
        "zh": "早期的通訊線路品質較差，X.25 協定因此在每個節點加入了繁重的偵錯、重傳與流量控制程序，導致網路傳輸效率低落。隨著光纖與數位線路品質大幅提升，逐站偵錯已成多餘負擔，於是 Frame Relay 應運而生，將錯誤檢查交由終端的高層協定處理，藉以大幅提升傳輸效能。",
        "vi": "Ở thời kỳ đường truyền chất lượng kém, giao thức X.25 phải thực hiện rất nhiều tác vụ kiểm tra lỗi, truyền lại và điều khiển luồng ở từng nút mạng, làm hiệu suất sụt giảm mạnh. Khi chất lượng đường dây số và cáp quang được cải thiện đáng kể, việc kiểm lỗi từng chặng trở nên dư thừa, nên Frame Relay ra đời để đẩy công tác kiểm lỗi về phía thiết bị nhận ở tầng cao hơn và tăng mạnh tốc độ truyền."
      },
      "content": {
        "zh": "• 協定改良與虛擬連線機制\n– 不執行偵錯與修錯：Frame Relay 不在網路節點執行「偵測錯誤與修正錯誤」，改由資料接收端負責檢查，從而大幅提升傳送效能。\n– 虛擬連線（Virtual Connections）：雖無實體固定路徑，但會事先在網狀拓撲的 Frame Relay 節點間定義虛擬路徑。\n– 永久式虛擬連線（PVC, Permanent Virtual Circuit）：預先建立固定通道的連線，可隨時用來傳送資料。\n– 交換式虛擬連線（SVC, Switched Virtual Circuit）：有需要時才建立的臨時性連線。\n– 約定資訊速率（CIR, Committed Information Rate）：申請 PVC 時預先設定的保證頻寬，確保連線至少享有不低於 CIR 的頻寬，不致因其他用戶大量傳輸而下降。\n• 相較傳統專線的優點與 LAN 串接設備\n– 節省遠距傳輸成本：跨地分公司只需各自租用連至當地 Frame Relay 網路節點的短程專線，再搭配 PVC 即可，費用遠低於拉設多條長途專線。\n– 節省長途通信成本並易於擴充：可在數據傳量少時兼送語音訊號；且利用相同硬體即可擴充頻寬。\n– 串接區域網路需使用 FRAD（Frame Relay Assembler/Disassembler）裝置（例如：訊框傳送路由器），負責將乙太網路封包轉換成 Frame Relay 訊框傳送，於目的端再反向還原。\n\n公式／規則／範例：\n▪ Frame Relay 改良自 X.25；不執行「偵測錯誤」與「修正錯誤」，只負責建立虛擬連線（PVC/SVC）、訊框傳送與透過 CIR 保證頻寬。\n▪ 串接兩端乙太網路時，須使用具備 FRAD 功能的「訊框傳送路由器」（Router），不可使用僅作用於實體層的中繼器（Repeater）或傳統乙太網路橋接器（Bridge）。",
        "vi": "• Cải tiến từ X.25 và cơ chế kết nối ảo\n– Không thực hiện phát hiện và sửa lỗi (Error Detection & Correction): Frame Relay bỏ qua bước dò và sửa lỗi trên đường truyền, giao công việc kiểm lỗi về cho đầu nhận, nhờ đó tăng đáng kể hiệu năng truyền dẫn.\n– Kết nối ảo (Virtual Connections): Tuy không có đường vật lý cố định hoàn toàn, nhưng đường dẫn giữa các nút trong mạng lưới Frame Relay được định sẵn trước.\n– Mạch ảo vĩnh viễn (PVC - Permanent Virtual Circuit): Kết nối có đường truyền cố định sẵn, có thể truyền dữ liệu bất cứ lúc nào.\n– Mạch ảo chuyển mạch (SVC - Switched Virtual Circuit): Kết nối tạm thời chỉ được thiết lập khi có nhu cầu.\n– Tốc độ thông tin cam kết (CIR - Committed Information Rate): Băng thông đảm bảo được cấu hình sẵn khi đăng ký PVC, bảo đảm người dùng luôn có tối thiểu mức băng thông CIR dù các thuê bao khác truyền tải lớn.\n• Ưu điểm so với đường thuê riêng và thiết bị nối LAN\n– Tiết kiệm chi phí truyền xa: Các chi nhánh chỉ cần thuê đường truyền ngắn tới nút mạng Frame Relay địa phương kết hợp PVC, rẻ hơn nhiều so với kéo các đường thuê riêng đường dài.\n– Tiết kiệm chi phí thoại đường dài và dễ mở rộng: Có thể tận dụng lúc ít dữ liệu để truyền thoại; mở rộng băng thông dễ dàng trên cùng phần cứng.\n– Kết nối hai mạng LAN qua Frame Relay phải dùng thiết bị FRAD (Frame Relay Assembler/Disassembler), chẳng hạn bộ định tuyến hỗ trợ Frame Relay (Router), để đóng gói gói tin Ethernet thành khung Frame Relay và ngược lại ở đầu đích.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Frame Relay cải tiến từ X.25; KHÔNG thực hiện \"phát hiện lỗi\" (Error Detection), chỉ thiết lập kết nối ảo (PVC/SVC), chuyển tiếp khung (Frame) và đảm bảo băng thông qua CIR.\n▪ Nối hai vùng mạng Ethernet qua Frame Relay phải dùng Bộ định tuyến (Router / FRAD), không dùng bộ lặp (Repeater) hay cầu nối (Bridge) thông thường."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "X.25 協定",
              "Frame Relay (訊框傳送)"
            ],
            "rows": [
              [
                "時代背景與線路品質",
                "1970 年代，早期類比／低品質線路",
                "線路品質已大幅改善，減少冗餘負擔"
              ],
              [
                "錯誤偵測與修正",
                "每一網路節點皆執行偵錯與錯誤修正",
                "不執行偵測錯誤與修正錯誤，交由接收端處理"
              ],
              [
                "連線與頻寬保證",
                "高開銷、效能低",
                "支援 PVC（永久式）與 SVC（交換式）虛擬連線，並提供 CIR 保證頻寬"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "Giao thức X.25",
              "Frame Relay (Truyền khung)"
            ],
            "rows": [
              [
                "Bối cảnh & chất lượng đường truyền",
                "Thập niên 1970, đường truyền tương tự chất lượng thấp",
                "Đường truyền số/quang chất lượng cao, giảm tác vụ dư thừa"
              ],
              [
                "Phát hiện và sửa lỗi",
                "Mỗi nút mạng đều phải kiểm tra và sửa lỗi",
                "Không phát hiện và sửa lỗi trên nút mạng, giao cho đầu nhận"
              ],
              [
                "Kết nối & đảm bảo băng thông",
                "Chi phí xử lý cao, hiệu suất thấp",
                "Hỗ trợ kết nối ảo PVC và SVC, đảm bảo băng thông bằng CIR"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch05-c05",
      "no": 5,
      "title": {
        "zh": "非同步傳輸模式 (ATM, Asynchronous Transfer Mode)",
        "vi": "Chế độ truyền tải không đồng bộ ATM (Asynchronous Transfer Mode)"
      },
      "definition": {
        "zh": "非同步傳輸模式（ATM）是採用細胞交換（Cell Switching）的高速鏈結層廣域／區域網路技術，以固定 53 Bytes 的傳輸細胞（Cell）為單位，提供專屬頻寬、保證頻寬與有限延遲等服務品質（QoS）保證。",
        "vi": "ATM (Asynchronous Transfer Mode) là công nghệ mạng tốc độ cao tầng liên kết dữ liệu áp dụng chuyển mạch tế bào (Cell Switching), sử dụng các tế bào truyền dẫn (Cell) kích thước cố định 53 Bytes nhằm cung cấp băng thông dành riêng, băng thông đảm bảo và giới hạn độ trễ theo yêu cầu chất lượng dịch vụ (QoS)."
      },
      "why": {
        "zh": "傳統封包交換網路使用長度不定的封包，當大型數據封包佔用線路時，會迫使後方的即時影音封包等待，造成畫面掉格與聲音中斷；同時傳統交換器還需逐包檢錯並進行耗時的路由決策。ATM 結合了電路交換的低延遲與封包交換的高彈性，以固定長度小細胞與預先建表的硬體交換解決上述難題。",
        "vi": "Trong mạng chuyển mạch gói truyền thống có độ dài gói thay đổi, các gói dữ liệu lớn làm tắc nghẽn và buộc các gói âm thanh/hình ảnh thời gian thực phải chờ đợi, dẫn đến giật hình và ngắt tiếng; ngoài ra bộ chuyển mạch còn tốn thời gian kiểm lỗi và tìm đường cho từng gói. ATM khắc phục triệt để bằng cách chia nhỏ mọi dữ liệu thành các tế bào cố định 53 Bytes và dùng bảng chuyển đổi dựng sẵn để chuyển mạch phần cứng cực nhanh."
      },
      "content": {
        "zh": "• ATM 網路架構與傳輸細胞格式\n– 組成設備：由 ATM 交換器（ATM Switch）與 ATM 端點（ATM Endpoint，如個人電腦、交換器、路由器）組成。\n– 通訊介面規格：ATM 交換器彼此之間透過 NNI（Network Network Interface）規格溝通；交換器與端點之間則透過 UNI（User Network Interface）規格溝通（兩者表頭格式略有差異）。\n– 傳輸細胞（Cell）長度固定為 53 Bytes：其中表頭（Header）佔 5 Bytes，承載資料（Payload）佔 48 Bytes。\n• 連線建立與 VC 轉換表運作原理\n– 建立連線：傳送端先發出 Setup（要求連線）訊息，內含頻寬大小、單／雙向要求與 QoS（Quality of Service）要求（如傳輸細胞遺失率 Cell Loss Ratio、傳輸細胞延遲時間 Cell Transfer Delay）；若路徑上交換器能滿足條件且接收端同意，則回覆 Connect 訊息，否則回覆 Release（拒絕）訊息。\n– 虛擬通道與路徑識別：端點與交換器間的每段連線稱為虛擬通道（VC, Virtual Channel，以 VCI 識別），多段 VC 串成的端對端連線稱為 VCC（Virtual Channel Connection）；多個 VC 可集合成一個虛擬路徑（VP, Virtual Path，以 VPI 識別）。\n– 快速查表交換：連線建立時各交換器會建立「VC 轉換表」，記錄輸入埠／VPI／VCI 對應的輸出埠／新 VPI／新 VCI；傳輸時只需查表即可在微秒（μs，10⁻⁶ 秒）等級完成交換，遠快於傳統交換器的毫秒（ms，10⁻³ 秒）等級。\n• ATM 的優點、傳輸介質與區域網路應用\n– 六大優點：(1) 減少選擇路徑動作（建線時已建表）；(2) 省略交換器端錯誤檢查與流量控制（改由接收端與高層協定處理）；(3) 固定封包（細胞）長度，避免影音中斷且簡化電路設計；(4) 每條連線擁有專屬頻寬與保證頻寬，不因連線數增加而稀釋；(5) 超高速傳輸（25、51、100、155、622 Mbps 至 10 Gbps）；(6) 支援光纖、同軸電纜、雙絞線（不支援微波）。\n– ATM LAN 與骨幹應用：全套建置 ATM LAN（需 ATM 網路卡、集線器、交換器）價格昂貴（所費不貲），因此實務上常將 ATM 作為骨幹網路（Backbone），用以串接多個既有的乙太網路以兼顧效能與成本。\n\n公式／規則／範例：\n▪ ATM Cell 總長度 = 53 Bytes = 5 Bytes（Header 表頭）＋ 48 Bytes（Payload 資料）。\n▪ ATM Setup 訊息協商內容：頻寬大小、單向或雙向連線、QoS 要求（如 Cell Loss Ratio 傳輸細胞遺失率、Cell Transfer Delay 傳輸細胞延遲時間）；不含設備 IP 位址。\n▪ ATM 支援的傳輸介質：雙絞線、同軸電纜、光纖（課本明確列出此三種，不包含微波）。",
        "vi": "• Kiến trúc mạng ATM và cấu trúc Tế bào (Cell)\n– Thành phần mạng: Gồm bộ chuyển mạch ATM (ATM Switch) và điểm cuối ATM (ATM Endpoint như máy tính cá nhân, Switch, Router).\n– Giao diện chuẩn: Giữa các ATM Switch dùng giao diện NNI (Network Network Interface); giữa Switch và Endpoint dùng giao diện UNI (User Network Interface) với phần tiêu đề (Header) hơi khác nhau.\n– Tế bào truyền dẫn (Cell) cố định 53 Bytes: gồm 5 Bytes tiêu đề (Header) và 48 Bytes tải dữ liệu (Payload).\n• Nguyên lý thiết lập kết nối và bảng chuyển đổi VC\n– Thiết lập kết nối: Máy gửi phát bản tin Setup kèm yêu cầu băng thông (kích thước, đơn hướng/song hướng) và yêu cầu QoS (Quality of Service, như tỷ lệ mất tế bào Cell Loss Ratio, độ trễ truyền tế bào Cell Transfer Delay); nếu đáp ứng được và máy nhận đồng ý sẽ trả về Connect, ngược lại trả về Release.\n– Kênh ảo và đường ảo: Mỗi chặng kết nối gọi là Kênh ảo (VC - Virtual Channel, định danh bởi VCI), chuỗi các VC nối từ đầu đến cuối gọi là VCC (Virtual Channel Connection); nhiều VC gộp thành một Đường ảo (VP - Virtual Path, định danh bởi VPI).\n– Chuyển mạch tra bảng siêu nhanh: Khi thiết lập kết nối, mỗi ATM Switch tạo sẵn \"Bảng chuyển đổi VC\" (VC Translation Table) ánh xạ cổng vào/VPI/VCI sang cổng ra/VPI/VCI mới; nhờ vậy chỉ cần tra bảng với tốc độ cỡ micro-giây (μs, 10⁻⁶ s), nhanh hơn hẳn mili-giây (ms, 10⁻³ s) của Switch truyền thống.\n• Ưu điểm của ATM, môi trường truyền dẫn và ứng dụng LAN\n– 6 ưu điểm nổi bật: (1) Giảm thao tác chọn đường (định tuyến sẵn khi thiết lập kết nối); (2) Bỏ qua kiểm lỗi và điều khiển luồng tại Switch (giao cho đầu nhận và giao thức tầng cao); (3) Kích thước Cell cố định giúp âm thanh/video liên tục không rớt khung và đơn giản hóa mạch phần cứng; (4) Mỗi kết nối có băng thông dành riêng (Dedicated Bandwidth) và băng thông đảm bảo, không bị chia sẻ làm giảm tốc độ như Ethernet; (5) Tốc độ cực cao (25, 51, 100, 155, 622 Mbps đến 10 Gbps); (6) Hỗ trợ cáp quang, cáp đồng trục và cáp xoắn đôi (không hỗ trợ vi sóng).\n– ATM LAN và Mạng trục: Do triển khai toàn bộ ATM LAN (cần card mạng ATM, Hub, Switch ATM) có giá thành đắt đỏ (không hề rẻ), thực tế thường dùng mạng ATM làm đường trục (Backbone) nối các mạng Ethernet sẵn có.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Độ dài ATM Cell = 53 Bytes = 5 Bytes (Header - Tiêu đề) + 48 Bytes (Payload - Dữ liệu).\n▪ Nội dung thương lượng khi Setup kết nối ATM: Kích thước băng thông, kết nối đơn hướng/song hướng, thông số QoS (Cell Loss Ratio, Cell Transfer Delay); KHÔNG thương lượng địa chỉ IP thiết bị.\n▪ Môi trường truyền dẫn ATM hỗ trợ: Cáp xoắn đôi (Twisted Pair), Cáp đồng trục (Coaxial Cable), Cáp quang (Optical Fiber); KHÔNG liệt kê Vi sóng (Microwave)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "乙太網路 (Ethernet)",
              "ATM 網路"
            ],
            "rows": [
              [
                "封包／細胞長度",
                "變動長度（46 ~ 1500 Bytes 資料欄）",
                "固定長度 53 Bytes（5B Header + 48B Payload）"
              ],
              [
                "頻寬分配方式",
                "所有裝置共享頻寬，主機愈多平均頻寬愈少",
                "每條連線擁有專屬頻寬與保證頻寬，總頻寬為各連線累加"
              ],
              [
                "即時影音品質",
                "易受大型封包阻隔造成延遲與掉格",
                "固定大小細胞持續送出，可限制傳輸延遲"
              ],
              [
                "建置成本與應用",
                "設備普及、價格低廉，主流 LAN 技術",
                "設備昂貴（價格不便宜），常作為連接多組乙太網路的骨幹"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "Mạng Ethernet (Ethernet)",
              "Mạng ATM (Asynchronous Transfer Mode)"
            ],
            "rows": [
              [
                "Độ dài đơn vị dữ liệu",
                "Thay đổi (trường dữ liệu 46 ~ 1500 Bytes)",
                "Cố định 53 Bytes (5B Header + 48B Payload)"
              ],
              [
                "Phân bổ băng thông",
                "Tất cả thiết bị chia sẻ chung băng thông, càng nhiều máy càng chậm",
                "Mỗi kết nối có băng thông dành riêng, tổng băng thông bằng tổng các kết nối"
              ],
              [
                "Chất lượng truyền đa phương tiện",
                "Dễ bị gói lớn chèn ép gây giật hình, ngắt âm",
                "Tế bào nhỏ cố định giúp duy trì tốc độ ổn định, giới hạn độ trễ"
              ],
              [
                "Chi phí & Vai trò thực tế",
                "Thiết bị phổ thông, giá rẻ, thống trị LAN",
                "Thiết bị đắt đỏ (không rẻ), thường dùng làm Backbone nối các LAN"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch05-c06",
      "no": 6,
      "title": {
        "zh": "數位用戶迴路技術 (xDSL: ADSL、VDSL、SHDSL、SDSL)",
        "vi": "Công nghệ đường dây thuê bao số (xDSL: ADSL, VDSL, SHDSL, SDSL)"
      },
      "definition": {
        "zh": "數位用戶迴路（DSL, Digital Subscriber Line，統稱 xDSL）利用既有的電話雙絞線用戶迴路（Subscriber Line）進行高速數位資料傳輸，其中最具代表性的是非對稱式的 ADSL 與極高速度但短距離的 VDSL。",
        "vi": "Đường dây thuê bao số (DSL - Digital Subscriber Line, gọi chung là xDSL) tận dụng chính đường dây điện thoại xoắn đôi sẵn có tại nhà thuê bao (Subscriber Line) để truyền dữ liệu số tốc độ cao, nổi bật nhất là chuẩn bất đối xứng ADSL và chuẩn tốc độ rất cao ở cự ly ngắn VDSL."
      },
      "why": {
        "zh": "過去家庭與企業只能利用數據機透過電話線撥接上網，最高速率僅 56 Kbps，遠無法滿足寬頻網際網路時代的需求；然而電信業者難以在短時間內把所有用戶家的銅質電話線全面更換為光纖，因此發展出直接沿用現有電話銅線即可實現寬頻傳輸的 xDSL 技術。",
        "vi": "Trước đây người dùng chỉ có thể dùng modem quay số (Dial-up) qua đường dây điện thoại để kết nối ISP với tốc độ tối đa vỏn vẹn 56 Kbps, quá chậm cho nhu cầu băng thông rộng; nhưng các nhà mạng không thể thay thế toàn bộ dây đồng thành cáp quang trong thời gian ngắn. Do đó họ phát triển xDSL để khai thác dải tần cao trên dây điện thoại có sẵn."
      },
      "content": {
        "zh": "• ADSL（非對稱式數位用戶線路）與 DMT 調變\n– 架構特色：利用現有電話線傳輸，並在用戶端使用「ADSL 分歧器」（Splitter）將傳統電話語音通訊與電腦數位通訊的訊號分開，兩者可共用同一條電話線。\n– DMT（Discrete Multitone，離散多頻）調變技術：將 0 ~ 1.104 MHz 的頻寬切割成 256 個各為 4.3125 KHz 寬的子通道。\n– 通道配置：0 ~ 4 KHz 保留給傳統電話語音；25.875 ~ 138 KHz（25 個通道）用於上行（Upstream）；138 ~ 1104 KHz（224 個通道）用於下行（Downstream）。因下行頻寬（下載）遠大於上行頻寬（上傳），故稱為「非對稱式」。\n– 有效傳輸距離限制約為 4 公里（電信機房至用戶家中）。\n• VDSL 與其他 xDSL 家族技術\n– VDSL（Very High Data Rate DSL）：同樣使用雙絞線可提供高達 50 Mbps 的傳輸速率，但有效距離極短（僅數百公尺）；在台灣主要配合 FTTC／FTTB 光纖架構，負責光化交接箱或大樓電信室到用戶家中的最後一段高速連線。\n– ADSL2+：將 ADSL 頻帶擴充一倍至 2.2 MHz，理論下行可達 24 Mbps、上行可達 3.5 Mbps。\n– SHDSL（Single-Pair High-speed DSL）：使用單銅絞線傳輸，屬於「對稱式」（上行與下行速率相同，最高 2.3 Mbps），且會佔用傳統電話的語音通道（無法與電話共用），已獲 ITU 認可，有時用於供裝企業專線。\n– SDSL（Symmetric DSL）：亦為對稱式（相當於 T1 1.544 Mbps / E1 2.048 Mbps），但屬於廠商專屬技術，未如 ADSL、VDSL、SHDSL 般取得 ITU 標準認可。\n\n公式／規則／範例：\n▪ ADSL DMT 總頻寬：0 ~ 1.104 MHz ÷ 256 個子通道 ＝ 4.3125 KHz／通道。\n▪ ADSL 通道分配：25 個通道上行（25.875 ~ 138 KHz）、224 個通道下行（138 ~ 1104 KHz）、低頻約 4 KHz 給語音。\n▪ xDSL 共同規律：傳輸速率與有效傳輸距離成反比（ADSL 約 4 公里；VDSL 僅數百公尺但速率可達 50 Mbps）。",
        "vi": "• ADSL (Asymmetric DSL) và kỹ thuật điều chế DMT\n– Cơ chế dùng chung đường dây: Sử dụng bộ tách tín hiệu ADSL (ADSL Splitter) để tách biệt tín hiệu thoại điện thoại và tín hiệu dữ liệu máy tính trên cùng một dây đồng.\n– Kỹ thuật điều chế đa âm rời rạc DMT (Discrete Multitone): Chia dải tần 0 ~ 1.104 MHz thành 256 kênh con (Sub-channel), mỗi kênh rộng 4.3125 KHz.\n– Phân bổ kênh: 0 ~ 4 KHz dành cho thoại điện thoại truyền thống; 25.875 ~ 138 KHz (25 kênh) cho luồng lên (Upstream); 138 ~ 1104 KHz (224 kênh) cho luồng xuống (Downstream). Vì băng thông tải xuống lớn hơn hẳn tải lên nên gọi là \"bất đối xứng\" (Asymmetric).\n– Khoảng cách truyền dẫn hiệu quả của ADSL thường giới hạn trong khoảng 4 km (từ tổng đài đến nhà thuê bao).\n• VDSL và các chuẩn xDSL khác\n– VDSL (Very High Data Rate DSL): Đạt tốc độ tới 50 Mbps trên cáp xoắn đôi nhưng cự ly hiệu quả cực ngắn (chỉ vài trăm mét); tại Đài Loan chủ yếu kết hợp với FTTC/FTTB để làm đoạn nối cuối từ tủ quang hoặc phòng máy tòa nhà vào hộ gia đình.\n– ADSL2+: Mở rộng băng thông gấp đôi lên 2.2 MHz, tốc độ lý thuyết tải xuống 24 Mbps và tải lên 3.5 Mbps.\n– SHDSL (Single-Pair High-speed DSL): Truyền đối xứng (tốc độ lên và xuống bằng nhau, tối đa 2.3 Mbps) trên một đôi dây xoắn; chiếm dụng luôn kênh thoại truyền thống nên không thể gọi điện thoại chung đường dây; được chuẩn hóa bởi ITU và hay dùng để lắp đặt đường thuê riêng (Leased Line).\n– SDSL (Symmetric DSL): Cũng truyền đối xứng (1.544 Mbps tương đương T1 / 2.048 Mbps tương đương E1), nhưng là công nghệ độc quyền của hãng sản xuất (không phải chuẩn ITU như ADSL, VDSL, SHDSL).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Phân chia DMT trong ADSL: 0 ~ 1.104 MHz ÷ 256 kênh = 4.3125 KHz/kênh.\n▪ Phân bổ kênh ADSL: 25 kênh Upstream (25.875 ~ 138 KHz), 224 kênh Downstream (138 ~ 1104 KHz), ~4 KHz thấp nhất cho thoại.\n▪ Quy luật chung của xDSL: Tốc độ truyền tỷ lệ nghịch với khoảng cách truyền dẫn hiệu quả (ADSL ~4 km; VDSL vài trăm mét đạt tới 50 Mbps)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "xDSL 技術",
              "上／下行對稱性",
              "最高傳輸速率／特性",
              "與語音共用／標準化"
            ],
            "rows": [
              [
                "ADSL",
                "非對稱式（下載頻寬遠大於上傳）",
                "有效距離約 4 公里，採 DMT 256 子通道",
                "透過分歧器可與電話共用；ITU 標準"
              ],
              [
                "ADSL2+",
                "非對稱式",
                "頻帶擴充至 2.2 MHz；理論下行 24 Mbps / 上行 3.5 Mbps",
                "可與電話共用；ITU 標準"
              ],
              [
                "VDSL",
                "高速（依配置可非對稱／對稱）",
                "雙絞線可達 50 Mbps，但距離僅數百公尺",
                "常搭配 FTTC/FTTB 使用；ITU 標準"
              ],
              [
                "SHDSL",
                "對稱式（上行＝下行）",
                "單銅絞線最高 2.3 Mbps（比 ADSL 下行慢）",
                "會佔用電話語音通道；ITU 標準"
              ],
              [
                "SDSL",
                "對稱式（上行＝下行）",
                "相當於 T1/E1（1.544 / 2.048 Mbps）",
                "廠商專屬技術，非 ITU 標準"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Công nghệ xDSL",
              "Tính đối xứng (Symmetry)",
              "Tốc độ & Cự ly đặc trưng",
              "Dùng chung thoại & Chuẩn ITU"
            ],
            "rows": [
              [
                "ADSL",
                "Bất đối xứng (Băng thông tải xuống > tải lên)",
                "Cự ly ~4 km, điều chế DMT 256 kênh",
                "Dùng chung được với thoại nhờ Splitter; chuẩn ITU"
              ],
              [
                "ADSL2+",
                "Bất đối xứng",
                "Dải tần 2.2 MHz; lý thuyết xuống 24 Mbps / lên 3.5 Mbps",
                "Dùng chung được với thoại; chuẩn ITU"
              ],
              [
                "VDSL",
                "Tốc độ rất cao",
                "Lên tới 50 Mbps trên dây xoắn, cự ly chỉ vài trăm mét",
                "Thường ghép sau FTTC/FTTB; chuẩn ITU"
              ],
              [
                "SHDSL",
                "Đối xứng (Lên = Xuống)",
                "Đơn đôi dây tối đa 2.3 Mbps (chậm hơn chiều xuống ADSL)",
                "Chiếm dụng kênh thoại (không dùng chung thoại); chuẩn ITU"
              ],
              [
                "SDSL",
                "Đối xứng (Lên = Xuống)",
                "Tương đương T1/E1 (1.544 / 2.048 Mbps)",
                "Công nghệ độc quyền của hãng, không phải chuẩn ITU"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch05-c07",
      "no": 7,
      "title": {
        "zh": "光纖用戶迴路架構 (FTTx: FTTC、FTTCab、FTTB、FTTH)",
        "vi": "Kiến trúc mạch vòng quang FTTx (FTTx: FTTC, FTTCab, FTTB, FTTH)"
      },
      "definition": {
        "zh": "FTTx（Fiber To The x，光纖到 x）是以光纖取代傳統銅線作為用戶迴路的高速接取技術，依據光纖迴路用戶端設備（ONU, Optical Network Unit）在網路中佈建的位置不同而分為多種架構。",
        "vi": "FTTx (Fiber To The x - Cáp quang đến x) là tập hợp các kiến trúc truy cập băng thông rộng dùng cáp quang thay thế dây đồng ở mạch vòng thuê bao, được phân loại dựa trên vị trí đặt Đơn vị mạng quang (ONU - Optical Network Unit) trong hệ thống."
      },
      "why": {
        "zh": "傳統 xDSL 受限於銅線衰減與串音干擾，傳輸速率與距離成反比，難以應付數十 Mbps 乃至數百 Mbps 以上的寬頻需求。因此電信業者逐步將光纖向用戶端推進，並依現場建築型態與鋪設成本，發展出由巷口光化箱到大樓機房再到真正光纖到府的漸進式 FTTx 佈建方案。",
        "vi": "Công nghệ xDSL bị giới hạn vật lý bởi suy hao tín hiệu trên cáp đồng khiến tốc độ và khoảng cách tỷ lệ nghịch, khó đáp ứng nhu cầu băng thông siêu cao hiện đại. Do đó các nhà mạng từng bước kéo cáp quang lại gần người dùng hơn, tạo nên nhiều mô hình FTTx phù hợp với từng loại hình khu dân cư và chi phí triển khai."
      },
      "content": {
        "zh": "• 光纖迴路用戶端設備（ONU）的角色\n– ONU（Optical Network Unit）：負責將來自電信業者光纖網路的光訊號轉換成電子訊號，並進行訊號分接等工作。\n– FTTx 中的「x」即代表光纖延伸抵達並設置 ONU 的位置。\n• 四種常見的 FTTx 接取架構\n– FTTC（Fiber To The Curb，光纖到街角）：光纖拉到距離住家約 2、3 百公尺的光化交接箱，再透過 VDSL 接到家中，因此住家內看到的設備是 VDSL 的 VTU-R 數據機。\n– FTTCab（Fiber To The Cabinet，光纖到光化箱）／FTTN（Node）：架構與 FTTC 類似，但主要針對較分散的企業、學校、醫院或偏遠地區，用戶與 ONU 距離較遠（可達 1 公里）；部分文獻亦將 FTTCab 歸類為 FTTC 的一種。\n– FTTB（Fiber To The Building，光纖到社區大樓）：針對集合式或新式大樓，將光纖與 ONU 直接拉到大樓電信室／機房室，再以 VDSL 或乙太網路線連接到各住戶與辦公室。\n– FTTH（Fiber To The Home，光纖到住家）：「真正的」光纖到府服務，從光化交接箱再以光纖直接拉進住家，ONU 就安裝在家中或室外，用戶端再以乙太網路連接使用。\n\n公式／規則／範例：\n▪ FTTx 英文全名記憶：C = Curb（街角）、Cab = Cabinet（光化箱）、N = Node（節點）、B = Building（社區大樓）、H = Home（住家）。\n▪ 判斷考題關鍵：光纖到大樓電信室再轉 VDSL／乙太網路 → FTTB；光纖到街角光化箱再轉 VDSL → FTTC；光纖直接入戶 → FTTH。",
        "vi": "• Vai trò của Đơn vị mạng quang (ONU)\n– ONU (Optical Network Unit): Thiết bị phía người dùng của mạch vòng quang, có chức năng chuyển đổi tín hiệu quang sang tín hiệu điện tử và thực hiện phân nhánh (chia sẻ) đường truyền.\n– Chữ \"x\" trong FTTx biểu thị vị trí điểm cuối mà cáp quang và ONU vươn tới.\n• Bốn mô hình FTTx phổ biến\n– FTTC (Fiber To The Curb - Quang tới lề đường/góc phố): Cáp quang kéo tới tủ phân phối quang (Optical Cabinet) cách nhà 200 ~ 300 m, đoạn cuối vào nhà dùng VDSL (tại nhà đặt modem VTU-R của VDSL).\n– FTTCab (Fiber To The Cabinet - Quang tới tủ quang) / FTTN (Node): Tương tự FTTC nhưng hướng tới doanh nghiệp, trường học, bệnh viện hoặc khu vực dân cư phân tán, khoảng cách từ người dùng tới ONU có thể lên tới 1 km (một số phân loại xếp FTTCab thuộc nhóm FTTC).\n– FTTB (Fiber To The Building - Quang tới tòa nhà): Đối với các tòa nhà chung cư/văn phòng, kéo cáp quang và đặt ONU tại phòng viễn thông (機房室/電信室) của tòa nhà, sau đó dùng VDSL hoặc cáp Ethernet nối đến từng căn hộ, văn phòng.\n– FTTH (Fiber To The Home - Quang tới tận nhà): Dịch vụ quang hóa thực thụ, kéo cáp quang từ tủ quang vào thẳng nhà thuê bao; ONU đặt ngay trong nhà hoặc ngoài tường nhà và người dùng kết nối bằng Ethernet.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Ý nghĩa chữ viết tắt: C = Curb (Góc phố), Cab = Cabinet (Tủ quang), N = Node (Nút mạng), B = Building (Tòa nhà), H = Home (Nhà riêng).\n▪ Mẹo làm bài thi: Quang kéo tới phòng viễn thông tòa nhà rồi đi VDSL/Ethernet vào hộ → FTTB; Quang tới tủ góc phố rồi đi VDSL → FTTC; Quang vào thẳng nhà → FTTH."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "架構名稱",
              "光纖與 ONU 抵達位置",
              "最後一段接取方式",
              "適用情境與距離"
            ],
            "rows": [
              [
                "FTTC (Curb)",
                "距離住家 200~300 公尺的街角光化交接箱",
                "VDSL（家中設 VTU-R 數據機）",
                "一般住宅區常見光纖寬頻架構"
              ],
              [
                "FTTCab / FTTN",
                "集中式光化箱／節點",
                "銅線／xDSL 延伸至用戶",
                "較分散的企業、學校、醫院或偏遠地區（可達 1 公里）"
              ],
              [
                "FTTB (Building)",
                "社區或商業大樓的電信室／機房室",
                "VDSL 或乙太網路",
                "高樓層集合住宅或辦公大樓"
              ],
              [
                "FTTH (Home)",
                "直接拉進住家內（ONU 在家中或室外）",
                "乙太網路直接連接設備",
                "「真正的」光纖到府，頻寬潛力最大"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Mô hình FTTx",
              "Vị trí cáp quang & ONU",
              "Đoạn nối cuối đến thiết bị",
              "Đặc điểm & Phạm vi ứng dụng"
            ],
            "rows": [
              [
                "FTTC (Curb)",
                "Tủ phân phối quang ngoài phố cách nhà 200~300 m",
                "VDSL (Modem VTU-R tại nhà)",
                "Mô hình phổ biến cho khu dân cư đô thị"
              ],
              [
                "FTTCab / FTTN",
                "Tủ quang / Nút mạng tập trung",
                "Đường dây đồng / xDSL",
                "Phục vụ khu vực phân tán (trường học, bệnh viện, vùng xa, tới ~1 km)"
              ],
              [
                "FTTB (Building)",
                "Phòng kỹ thuật viễn thông của tòa nhà",
                "VDSL hoặc cáp Ethernet",
                "Chung cư cao tầng, tòa nhà văn phòng"
              ],
              [
                "FTTH (Home)",
                "Kéo thẳng vào nhà thuê bao",
                "Cáp Ethernet trực tiếp",
                "Quang đến tận nhà thực thụ, băng thông cao nhất"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch05-c08",
      "no": 8,
      "title": {
        "zh": "虛擬私人網路與通道技術 (VPN & Tunneling)",
        "vi": "Mạng riêng ảo và kỹ thuật đường hầm (VPN & Tunneling)"
      },
      "definition": {
        "zh": "虛擬私人網路（VPN, Virtual Private Network）利用通道（Tunneling）與加密技術，在網際網路等公眾網路上建立安全的專屬傳輸管道，讓分散各地的據點或遠端用戶彷彿連成同一座企業內部網路，實現「公器私用」的效果。",
        "vi": "Mạng riêng ảo (VPN - Virtual Private Network) là công nghệ sử dụng kỹ thuật đường hầm (Tunneling) và mã hóa (Encryption) để thiết lập một kênh truyền riêng an toàn ngay trên hạ tầng mạng công cộng (Internet), giúp kết nối các chi nhánh hoặc người dùng từ xa như một mạng nội bộ thống nhất (\"lấy của công dùng cho việc riêng\")."
      },
      "why": {
        "zh": "跨國企業若要連接各地分公司，採用電話撥接不僅速率慢（低於 56 Kbps）且國際電話費高昂；租用國際專線雖穩定卻所費不貲，非一般中小企業所能負擔；若直接透過網際網路互傳資料雖最便宜，卻因網際網路屬於公眾網路而極易洩密。為兼顧低廉成本與資料機密性，結合加密與封包封裝的通道技術及 VPN 因而誕生。",
        "vi": "Để nối mạng giữa trụ sở và chi nhánh ở nước ngoài, phương án quay số điện thoại quá chậm (< 56 Kbps) và cước gọi quốc tế rất cao; phương án thuê đường truyền quốc tế (Leased Line) ổn định nhưng chi phí quá đắt đỏ đối với doanh nghiệp vừa và nhỏ; còn truyền thẳng qua Internet tuy rẻ nhất nhưng lại dễ lộ bí mật kinh doanh trên mạng công cộng. Kỹ thuật đường hầm (Tunneling) kết hợp mã hóa đã giải quyết bài toán này bằng cách vừa tận dụng chi phí rẻ của Internet vừa đảm bảo bảo mật."
      },
      "content": {
        "zh": "• 跨國企業連線方案比較與 VPN 的誕生\n– 電話撥接：架構最簡單，但速度慢（＜ 56 Kbps）且須負擔按時計算的國際電話費。\n– 國際專線：傳輸速率最穩定且成本不隨連線時數變動，但租費極為昂貴。\n– 一般網際網路：只需負擔當地 ISP 費用，成本最低，但無保密性，商業機密暴露風險高。\n– VPN 解決方案：在方案三的低成本基礎上導入通道與加密技術，兼得經濟性與安全性；實務上多為企業使用，稱「虛擬私用網路」更貼切，但習慣仍稱為「虛擬私人網路」。\n• 通道（Tunneling）技術運作原理\n– 核心概念：「將封包封裝在另一個封包內」的技術。\n– 封裝範例：將使用私人 IP 位址的原始企業內部封包，經過壓縮與加密動作後，封裝在一個使用合法公開 IP 位址的新封包內，透過網際網路傳送。\n– 還原解封：到達目的端 VPN 伺服器後，再將外層封包拆解並解密，還原出原始封包送交內部電腦。\n\n公式／規則／範例：\n▪ VPN 主要是利用「通道（Tunneling）技術」來運作，其定義即為「將封包封裝在另一個封包內」（並通常搭配壓縮與加密）。\n▪ VPN 的核心精神：「公器私用」——利用公眾的網際網路建立專屬且加密的虛擬私人通道。",
        "vi": "• So sánh các phương án kết nối liên chi nhánh\n– Quay số điện thoại (Dial-up): Đơn giản nhất nhưng tốc độ chậm (< 56 Kbps) và tốn cước điện thoại quốc tế theo thời gian kết nối.\n– Đường thuê riêng quốc tế (International Leased Line): Tốc độ ổn định, chi phí cố định theo kênh nhưng giá thuê rất đắt.\n– Internet thuần túy: Chỉ trả cước ISP địa phương nên rẻ nhất, nhưng rủi ro lộ thông tin mật trên mạng công cộng cực cao.\n– VPN: Tận dụng hạ tầng Internet giá rẻ kết hợp đường hầm mã hóa, đạt mục tiêu \"dùng hạ tầng công cộng cho mục đích riêng tư\" (公器私用).\n• Nguyên lý kỹ thuật đường hầm (Tunneling)\n– Định nghĩa cốt lõi: \"Đóng gói một gói tin vào bên trong một gói tin khác\" (Encapsulation).\n– Quy trình xử lý: Ví dụ đóng gói gói tin dùng địa chỉ IP riêng (Private IP) vào bên trong gói tin có địa chỉ IP công cộng hợp lệ (Public IP); quá trình đóng gói thường đi kèm thao tác nén (Compression) và mã hóa (Encryption).\n– Giải đóng gói ở đầu nhận: Máy chủ VPN đích nhận gói tin ngoài, giải mã và bóc vỏ để lấy lại gói tin gốc chuyển tiếp vào mạng nội bộ.\n\nCông thức / Quy tắc / Ví dụ:\n▪ VPN chủ yếu dựa trên kỹ thuật Đường hầm (Tunneling), bản chất là đóng gói gói tin này vào bên trong một gói tin khác (thường kèm mã hóa và nén).\n▪ Triết lý VPN: \"Công khí tư dụng\" (公器私用) — mượn hạ tầng Internet công cộng để tạo đường truyền riêng tư bảo mật."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "跨國連線方案",
              "傳輸速率與穩定度",
              "建置與通訊成本",
              "資料保密性"
            ],
            "rows": [
              [
                "電話撥接",
                "極慢（低於 56 Kbps）",
                "需付國際電話費，連線愈久成本愈高",
                "較低，不適合大量內部傳輸"
              ],
              [
                "國際專線",
                "極穩定，可保證頻寬",
                "國際電路租費相當昂貴，中小企業難以負擔",
                "高（實體或電信專屬線路）"
              ],
              [
                "直接透過網際網路",
                "依當地 ISP 頻寬而定",
                "僅付當地 ISP 費用，成本最低",
                "極低（公眾網路，極易洩密）"
              ],
              [
                "VPN（網際網路＋通道加密）",
                "依 ISP 頻寬而定，可滿足日常企業傳輸",
                "僅需當地 ISP 費用與 VPN 設備／服務，最具成本效益",
                "高（透過通道封裝與全程加密保護）"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Phương án kết nối quốc tế",
              "Tốc độ & Độ ổn định",
              "Chi phí vận hành",
              "Mức độ bảo mật"
            ],
            "rows": [
              [
                "Quay số điện thoại (Dial-up)",
                "Rất chậm (< 56 Kbps)",
                "Cước điện thoại quốc tế tính theo giờ, dùng lâu càng đắt",
                "Thấp"
              ],
              [
                "Đường thuê riêng (Leased Line)",
                "Ổn định cao nhất",
                "Rất đắt đỏ, doanh nghiệp vừa và nhỏ khó chi trả",
                "Cao"
              ],
              [
                "Internet không mã hóa",
                "Phụ thuộc băng thông ISP",
                "Rẻ nhất (chỉ trả phí ISP địa phương)",
                "Rất kém (dễ bị nghe lén, lộ bí mật)"
              ],
              [
                "VPN (Internet + Tunneling)",
                "Phụ thuộc ISP, đáp ứng tốt nhu cầu doanh nghiệp",
                "Rẻ (chi phí ISP + máy chủ/dịch vụ VPN)",
                "Cao (đóng gói đường hầm và mã hóa toàn trình)"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch05-c09",
      "no": 9,
      "title": {
        "zh": "VPN 部署架構與個人應用比較 (VPN Architectures & Proxy)",
        "vi": "Mô hình triển khai VPN và so sánh với Proxy (VPN Architectures & Proxy)"
      },
      "definition": {
        "zh": "VPN 在應用架構上分為 Point-to-Network（單機對網路）與 Network-to-Network（網路對網路）兩種；而在個人應用上，VPN 亦常藉由通道偽裝技術突破網路封鎖（俗稱「翻牆」）與隱藏真實 IP，其加密與協定支援範圍與應用層的網頁代理伺服器（Proxy）有所不同。",
        "vi": "Về mặt triển khai ứng dụng, VPN chia làm hai mô hình là Point-to-Network (đơn máy nối mạng) và Network-to-Network (mạng nối mạng); trong sử dụng cá nhân, VPN còn dùng để vượt rào kiểm duyệt (\"vượt tường lửa\") và ẩn IP thật, khác biệt rõ rệt về tầng hoạt động và cơ chế mã hóa so với máy chủ đại diện web (Web Proxy)."
      },
      "why": {
        "zh": "企業遠距辦公的個人電腦與分公司區域網路的互連需求不同：出差員工只需單機連回公司總部，而兩地分公司則需要整個區域網路自動互通，因此區分出兩種 VPN 架構；同時隨著個人隱私意識與跨區存取需求增加，一般使用者也開始透過商業 VPN 或 Proxy 繞過地區限制，亟需釐清兩者在安全與協定層級上的差異。",
        "vi": "Nhu cầu kết nối của nhân viên đi công tác dùng một máy tính cá nhân khác với nhu cầu liên thông tự động toàn bộ hai văn phòng chi nhánh, đòi hỏi hai kiến trúc triển khai VPN riêng biệt. Đồng thời, khi người dùng phổ thông sử dụng cả VPN và Web Proxy để truy cập tài nguyên bị chặn theo vùng, cần phân biệt đúng phạm vi giao thức và tính năng mã hóa của từng công cụ."
      },
      "content": {
        "zh": "• Point-to-Network（Host-to-Network，單機對網路）\n– 適用情境：出差或居家辦公的單一遠端用戶（Point 端）連回公司內部網路（Network 端）。\n– 運作條件：Point 端必須先透過數據機、ADSL 數據機或纜線數據機（Cable Modem）等方式連上 Internet（網際網路），而 Network 端必須架設 VPN 伺服器。\n– 連線效果：一旦建立加密的 VPN 連線後，該遠端用戶如同加入了公司內部網路，可存取內部資源（並非只限用在區域網路）。\n• Network-to-Network（Router-to-Router，網路對網路）\n– 適用情境：連接兩地分公司（例如 A 網路與 B 網路）的整個區域網路。\n– 運作方式：兩端各架設 VPN 伺服器（例如 TP-S 與 KH-S），扮演「安全閘道器」（Security Gateway）的角色；當偵測到有資料要送往對方網路時，便自動要求建立 VPN 連線並加密傳送，無須人為手動操作。\n– 電信業者代管服務：現今電信業者也提供專屬 VPN 網路服務，由業者的網路設備處理封包加密等作業，企業無須自行架設 VPN 伺服器。\n• 個人使用 VPN（「翻牆」）與網頁代理伺服器（Proxy）比較\n– 突破網路限制（「翻牆」／「穿牆」）：例如使用者從中國大陸建立連往日本 VPN 伺服器的加密通道，再由日本 VPN 伺服器轉連至 Facebook 或 Google；管制單位只看到連往日本，目的網站則看到來自日本的連線，是一種利用通道技術達成的偽裝效果。\n– 個人隱私保護：VPN 全程加密且不直接與外部目標接觸，可隱藏真實 IP 位址，甚至連 ISP 都無法追蹤網路動態（如 NordVPN、ExpressVPN、Surfshark、Google VPN）。\n– 與網頁代理伺服器（Proxy）的差異：Proxy 屬於「應用層」的網路服務，原用於快取網頁並減輕網頁伺服器負擔，雖也可協助繞過封鎖，但僅適用於 HTTP、HTTPS 等網頁通訊協定，且並不會特別對所有流量進行加密。\n\n公式／規則／範例：\n▪ Point-to-Network ＝ Host-to-Network（單機對網路）；Network-to-Network ＝ Router-to-Router（網路對網路，VPN 伺服器擔任安全閘道器 Security Gateway）。\n▪ 在中國大陸透過 VPN 突破政府限制連線至受封鎖網站的行為，俗稱為「翻牆」或「穿牆」。",
        "vi": "• Point-to-Network VPN (Host-to-Network / Đơn máy đối mạng)\n– Mục đích: Cho phép người dùng đơn lẻ ở xa (Point) truy cập tài nguyên mạng nội bộ doanh nghiệp (Network).\n– Điều kiện hoạt động: Đầu Point phải kết nối Internet trước (qua modem truyền thống, ADSL hoặc Cable Modem), còn đầu Network phải dựng sẵn máy chủ VPN (VPN Server).\n– Kết quả: Sau khi thiết lập kết nối VPN, máy khách từ xa hoạt động như thể đã gia nhập mạng nội bộ (không phải chỉ dùng giới hạn trong mạng LAN).\n• Network-to-Network VPN (Router-to-Router / Mạng đối mạng)\n– Mục đích: Kết nối trực tiếp toàn bộ mạng LAN của hai văn phòng/chi nhánh (ví dụ mạng A và mạng B).\n– Cơ chế Cổng bảo mật (Security Gateway): Hai máy chủ VPN ở hai đầu (như TP-S và KH-S) đóng vai trò Security Gateway; khi có dữ liệu cần gửi sang mạng bên kia, chúng tự động thiết lập đường hầm VPN mã hóa mà không cần thao tác thủ công.\n– Dịch vụ VPN của nhà mạng: Hiện nay nhà mạng viễn thông cũng cung cấp dịch vụ VPN chuyên dụng, đảm nhận luôn việc mã hóa gói tin thay cho thiết bị tự dựng của doanh nghiệp.\n• VPN cá nhân (\"Vượt tường lửa\") và so sánh với Web Proxy\n– Vượt kiểm duyệt (\"Vượt tường lửa\" - 翻牆 / 穿牆): Khi ở Trung Quốc đại lục muốn truy cập các trang bị chặn như Facebook hoặc Google, người dùng kết nối VPN tới máy chủ ở Nhật Bản; đơn vị kiểm soát chỉ thấy kết nối tới Nhật, còn Facebook thấy kết nối đến từ Nhật (một dạng ngụy trang qua kỹ thuật Tunneling).\n– Ẩn danh & Bảo mật toàn trình: VPN mã hóa toàn bộ lưu lượng và ẩn địa chỉ IP thật khiến ngay cả ISP cũng không theo dõi được (như NordVPN, ExpressVPN, Surfshark, Google VPN).\n– Khác biệt với Web Proxy (網頁代理伺服器): Proxy thuộc tầng Ứng dụng (Application Layer), vốn dùng để lưu đệm (Cache) giảm tải cho máy chủ web; dù cũng giúp tránh bị chặn trang web nhưng chỉ hỗ trợ giao thức web HTTP/HTTPS và không mã hóa đặc biệt toàn bộ lưu lượng như VPN.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Point-to-Network = Host-to-Network (máy đơn ↔ mạng); Network-to-Network = Router-to-Router (hai VPN Server đóng vai trò Security Gateway).\n▪ Hành vi dùng VPN vượt hạn chế chính phủ tại Trung Quốc đại lục để vào Facebook được gọi là \"翻牆\" (vượt tường / leo tường) hoặc \"穿牆\"."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "技術／架構",
              "運作層級或端點",
              "連線建立與適用範圍",
              "加密與協定支援特性"
            ],
            "rows": [
              [
                "Point-to-Network VPN",
                "遠端單機 (Host) ↔ 公司 VPN 伺服器",
                "用戶需先連上 Internet 再主動連線，適合個人遠距存取內網",
                "透過通道技術全程加密資料"
              ],
              [
                "Network-to-Network VPN",
                "安全閘道器 (Router) ↔ 安全閘道器",
                "有跨網資料傳輸需求時自動建立，適合兩地企業區域網路互連",
                "透過通道技術全程加密資料"
              ],
              [
                "網頁代理伺服器 (Proxy)",
                "應用層服務（HTTP / HTTPS）",
                "原設計為快取與減輕網頁伺服器負擔，亦可間接避開網頁封鎖",
                "僅支援 HTTP/HTTPS 網頁協定，且不會特別加密"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Công nghệ / Mô hình",
              "Tầng hoặc Điểm đầu cuối",
              "Cách thiết lập & Phạm vi áp dụng",
              "Mã hóa & Hỗ trợ giao thức"
            ],
            "rows": [
              [
                "Point-to-Network VPN",
                "Máy khách đơn (Host) ↔ VPN Server nội bộ",
                "Phải kết nối Internet trước, phù hợp nhân viên làm việc từ xa",
                "Mã hóa toàn bộ lưu lượng qua đường hầm Tunnel"
              ],
              [
                "Network-to-Network VPN",
                "Security Gateway (Router) ↔ Security Gateway",
                "Tự động thiết lập khi có lưu lượng liên mạng, nối hai LAN",
                "Mã hóa toàn bộ lưu lượng qua đường hầm Tunnel"
              ],
              [
                "Web Proxy (Đại diện web)",
                "Dịch vụ tầng Ứng dụng (Application Layer)",
                "Vốn dùng để giảm tải máy chủ web và lưu đệm trang web",
                "Chỉ hỗ trợ HTTP/HTTPS và không mã hóa đặc biệt như VPN"
              ]
            ]
          }
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "net-ch05-q001",
      "chapter": "ch05",
      "no": 1,
      "question": {
        "zh": "下列何者不是 ATM 網路的特色？",
        "vi": "下列何者不是 ATM 網路的特色？"
      },
      "options": [
        {
          "key": "A",
          "zh": "減少選擇路徑的動作",
          "vi": "減少選擇路徑的動作"
        },
        {
          "key": "B",
          "zh": "價格便宜",
          "vi": "價格便宜"
        },
        {
          "key": "C",
          "zh": "固定封包長度",
          "vi": "固定封包長度"
        },
        {
          "key": "D",
          "zh": "每條連線擁有專屬頻寬",
          "vi": "每條連線擁有專屬頻寬"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng là đặc điểm của ATM: ATM quyết định đường dẫn ngay lúc thiết lập kết nối và ghi vào bảng VC, nên khi truyền chỉ cần tra bảng mà giảm thao tác chọn đường.",
          "vi": "Đúng là đặc điểm của ATM: ATM quyết định đường dẫn ngay lúc thiết lập kết nối và ghi vào bảng VC, nên khi truyền chỉ cần tra bảng mà giảm thao tác chọn đường."
        },
        "B": {
          "zh": "Theo mục 5-3-2, để triển khai mạng ATM cần dùng card mạng ATM, bộ tập trung (Hub) và bộ chuyển mạch (Switch) ATM chuyên dụng có chi phí rất đắt đỏ (所費不貲), nên \"價格便宜\" (Giá thành rẻ) KHÔNG phải đặc điểm của mạng ATM.",
          "vi": "Theo mục 5-3-2, để triển khai mạng ATM cần dùng card mạng ATM, bộ tập trung (Hub) và bộ chuyển mạch (Switch) ATM chuyên dụng có chi phí rất đắt đỏ (所費不貲), nên \"價格便宜\" (Giá thành rẻ) KHÔNG phải đặc điểm của mạng ATM."
        },
        "C": {
          "zh": "Đúng là đặc điểm của ATM: ATM sử dụng các tế bào truyền dẫn (Cell) có độ dài cố định 53 Bytes (5 Bytes tiêu đề + 48 Bytes dữ liệu).",
          "vi": "Đúng là đặc điểm của ATM: ATM sử dụng các tế bào truyền dẫn (Cell) có độ dài cố định 53 Bytes (5 Bytes tiêu đề + 48 Bytes dữ liệu)."
        },
        "D": {
          "zh": "Đúng là đặc điểm của ATM: Khác với Ethernet chia sẻ băng thông, mỗi kết nối trong mạng ATM sở hữu băng thông dành riêng (Dedicated Bandwidth).",
          "vi": "Đúng là đặc điểm của ATM: Khác với Ethernet chia sẻ băng thông, mỗi kết nối trong mạng ATM sở hữu băng thông dành riêng (Dedicated Bandwidth)."
        }
      },
      "tip": {
        "zh": "Nhớ nhược điểm lớn nhất khiến ATM khó phổ cập tới từng máy tính ở mạng LAN là thiết bị cực kỳ đắt đỏ.",
        "vi": "Nhớ nhược điểm lớn nhất khiến ATM khó phổ cập tới từng máy tính ở mạng LAN là thiết bị cực kỳ đắt đỏ."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 5: 非同步傳輸模式 (ATM, Asynchronous Transfer Mode)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 5: 非同步傳輸模式 (ATM, Asynchronous Transfer Mode)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q002",
      "chapter": "ch05",
      "no": 2,
      "question": {
        "zh": "如果將 Frame Relay 網路串接兩區乙太網路，應使用：",
        "vi": "如果將 Frame Relay 網路串接兩區乙太網路，應使用："
      },
      "options": [
        {
          "key": "A",
          "zh": "路由器",
          "vi": "路由器"
        },
        {
          "key": "B",
          "zh": "橋接器",
          "vi": "橋接器"
        },
        {
          "key": "C",
          "zh": "中繼器",
          "vi": "中繼器"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 5-3-1 (hộp \"以訊框傳送網路連接區域網路\"), để nối các mạng cục bộ Ethernet qua mạng Frame Relay, bắt buộc phải dùng thiết bị FRAD (Frame Relay Assembler/Disassembler), chẳng hạn như Bộ định tuyến truyền khung (訊框傳送路由器 - Router), nhằm chuyển đổi gói tin Ethernet sang khung Frame Relay và ngược lại.",
          "vi": "Theo mục 5-3-1 (hộp \"以訊框傳送網路連接區域網路\"), để nối các mạng cục bộ Ethernet qua mạng Frame Relay, bắt buộc phải dùng thiết bị FRAD (Frame Relay Assembler/Disassembler), chẳng hạn như Bộ định tuyến truyền khung (訊框傳送路由器 - Router), nhằm chuyển đổi gói tin Ethernet sang khung Frame Relay và ngược lại."
        },
        "B": {
          "zh": "Cầu nối (Bridge) thông thường chỉ hoạt động ở tầng liên kết dữ liệu giữa các phân đoạn LAN tương thích, không có chức năng FRAD đóng gói chuyển đổi sang khung Frame Relay.",
          "vi": "Cầu nối (Bridge) thông thường chỉ hoạt động ở tầng liên kết dữ liệu giữa các phân đoạn LAN tương thích, không có chức năng FRAD đóng gói chuyển đổi sang khung Frame Relay."
        },
        "C": {
          "zh": "Bộ lặp (Repeater) chỉ là thiết bị tầng vật lý dùng để khuếch đại và tái tạo tín hiệu điện, hoàn toàn không thể xử lý hay chuyển đổi khung/gói tin WAN.",
          "vi": "Bộ lặp (Repeater) chỉ là thiết bị tầng vật lý dùng để khuếch đại và tái tạo tín hiệu điện, hoàn toàn không thể xử lý hay chuyển đổi khung/gói tin WAN."
        }
      },
      "tip": {
        "zh": "Nối LAN qua mạng WAN như Frame Relay luôn cần thiết bị có chức năng chuyển đổi giao thức/khung là Router (FRAD).",
        "vi": "Nối LAN qua mạng WAN như Frame Relay luôn cần thiết bị có chức năng chuyển đổi giao thức/khung là Router (FRAD)."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 4: 訊框傳送協定 (Frame Relay)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 4: 訊框傳送協定 (Frame Relay)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q003",
      "chapter": "ch05",
      "no": 3,
      "question": {
        "zh": "Frame Relay 不執行哪一種動作？",
        "vi": "Frame Relay 不執行哪一種動作？"
      },
      "options": [
        {
          "key": "A",
          "zh": "偵測錯誤",
          "vi": "偵測錯誤"
        },
        {
          "key": "B",
          "zh": "建立連線",
          "vi": "建立連線"
        },
        {
          "key": "C",
          "zh": "傳送",
          "vi": "傳送"
        },
        {
          "key": "D",
          "zh": "保證頻寬",
          "vi": "保證頻寬"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 5-3-1, cải tiến lớn nhất của Frame Relay so với giao thức X.25 là KHÔNG thực hiện tác vụ \"phát hiện lỗi và sửa lỗi\" (偵測錯誤與修正錯誤) trên các nút mạng mà đẩy công việc kiểm lỗi về cho bên nhận xử lý, giúp tăng mạnh hiệu suất truyền.",
          "vi": "Theo mục 5-3-1, cải tiến lớn nhất của Frame Relay so với giao thức X.25 là KHÔNG thực hiện tác vụ \"phát hiện lỗi và sửa lỗi\" (偵測錯誤與修正錯誤) trên các nút mạng mà đẩy công việc kiểm lỗi về cho bên nhận xử lý, giúp tăng mạnh hiệu suất truyền."
        },
        "B": {
          "zh": "Frame Relay có thực hiện thiết lập kết nối ảo (Virtual Connections) gồm PVC và SVC trước khi truyền dữ liệu.",
          "vi": "Frame Relay có thực hiện thiết lập kết nối ảo (Virtual Connections) gồm PVC và SVC trước khi truyền dữ liệu."
        },
        "C": {
          "zh": "Chuyển tiếp và truyền khung (Frame) là chức năng cốt lõi của giao thức Frame Relay.",
          "vi": "Chuyển tiếp và truyền khung (Frame) là chức năng cốt lõi của giao thức Frame Relay."
        },
        "D": {
          "zh": "Frame Relay có cơ chế đảm bảo băng thông tối thiểu thông qua thông số CIR (Committed Information Rate) khi đăng ký PVC.",
          "vi": "Frame Relay có cơ chế đảm bảo băng thông tối thiểu thông qua thông số CIR (Committed Information Rate) khi đăng ký PVC."
        }
      },
      "tip": {
        "zh": "Frame Relay được mệnh danh là bản rút gọn tốc độ cao của X.25 chính vì đã bỏ khâu dò/sửa lỗi tại các nút trung gian.",
        "vi": "Frame Relay được mệnh danh là bản rút gọn tốc độ cao của X.25 chính vì đã bỏ khâu dò/sửa lỗi tại các nút trung gian."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 4: 訊框傳送協定 (Frame Relay)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 4: 訊框傳送協定 (Frame Relay)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q004",
      "chapter": "ch05",
      "no": 4,
      "question": {
        "zh": "Frame Relay 會建立哪一種虛擬連線？",
        "vi": "Frame Relay 會建立哪一種虛擬連線？"
      },
      "options": [
        {
          "key": "A",
          "zh": "專線式虛擬連線",
          "vi": "專線式虛擬連線"
        },
        {
          "key": "B",
          "zh": "永久式虛擬連線",
          "vi": "永久式虛擬連線"
        },
        {
          "key": "C",
          "zh": "定期式虛擬連線",
          "vi": "定期式虛擬連線"
        },
        {
          "key": "D",
          "zh": "計時式虛擬連線",
          "vi": "計時式虛擬連線"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "\"專線式虛擬連線\" là tên gọi nhiễu tự đặt; trong giáo trình đường thuê riêng (專線) và kết nối ảo (PVC/SVC) là hai khái niệm khác nhau.",
          "vi": "\"專線式虛擬連線\" là tên gọi nhiễu tự đặt; trong giáo trình đường thuê riêng (專線) và kết nối ảo (PVC/SVC) là hai khái niệm khác nhau."
        },
        "B": {
          "zh": "Theo mục 5-3-1, mạng Frame Relay hỗ trợ hai loại kết nối ảo là Mạch ảo vĩnh viễn PVC (Permanent Virtual Circuit - 永久式虛擬連線, đường truyền cố định sẵn sàng bất cứ lúc nào) và Mạch ảo chuyển mạch SVC (Switched Virtual Circuit - 交換式虛擬連線). Trong các lựa chọn đưa ra, chỉ có (2) 永久式虛擬連線 là chính xác.",
          "vi": "Theo mục 5-3-1, mạng Frame Relay hỗ trợ hai loại kết nối ảo là Mạch ảo vĩnh viễn PVC (Permanent Virtual Circuit - 永久式虛擬連線, đường truyền cố định sẵn sàng bất cứ lúc nào) và Mạch ảo chuyển mạch SVC (Switched Virtual Circuit - 交換式虛擬連線). Trong các lựa chọn đưa ra, chỉ có (2) 永久式虛擬連線 là chính xác."
        },
        "C": {
          "zh": "\"定期式虛擬連線\" không tồn tại trong chuẩn Frame Relay.",
          "vi": "\"定期式虛擬連線\" không tồn tại trong chuẩn Frame Relay."
        },
        "D": {
          "zh": "\"計時式虛擬連線\" không tồn tại trong chuẩn Frame Relay.",
          "vi": "\"計時式虛擬連線\" không tồn tại trong chuẩn Frame Relay."
        }
      },
      "tip": {
        "zh": "Hai loại kết nối ảo chuẩn của Frame Relay là PVC (永久式虛擬連線) và SVC (交換式虛擬連線).",
        "vi": "Hai loại kết nối ảo chuẩn của Frame Relay là PVC (永久式虛擬連線) và SVC (交換式虛擬連線)."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 4: 訊框傳送協定 (Frame Relay)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 4: 訊框傳送協定 (Frame Relay)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q005",
      "chapter": "ch05",
      "no": 5,
      "question": {
        "zh": "下列何者不是建立 ATM 連線時會溝通的內容？",
        "vi": "下列何者不是建立 ATM 連線時會溝通的內容？"
      },
      "options": [
        {
          "key": "A",
          "zh": "頻寬大小",
          "vi": "頻寬大小"
        },
        {
          "key": "B",
          "zh": "單向或雙向連線",
          "vi": "單向或雙向連線"
        },
        {
          "key": "C",
          "zh": "設備 IP 位址",
          "vi": "設備 IP 位址"
        },
        {
          "key": "D",
          "zh": "傳輸細胞遺失率",
          "vi": "傳輸細胞遺失率"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Kích thước băng thông (頻寬大小) nằm trong yêu cầu băng thông của bản tin Setup ATM.",
          "vi": "Kích thước băng thông (頻寬大小) nằm trong yêu cầu băng thông của bản tin Setup ATM."
        },
        "B": {
          "zh": "Kết nối đơn hướng hay song hướng (單向或雙向連線) cũng là thông số yêu cầu băng thông trong bản tin Setup ATM.",
          "vi": "Kết nối đơn hướng hay song hướng (單向或雙向連線) cũng là thông số yêu cầu băng thông trong bản tin Setup ATM."
        },
        "C": {
          "zh": "Theo mục 5-3-2, khi thiết lập kết nối ATM bằng bản tin Setup, các thông số được thương lượng gồm yêu cầu băng thông (kích thước băng thông, kết nối đơn hướng hay song hướng) và yêu cầu QoS (như tỷ lệ mất tế bào Cell Loss Ratio, độ trễ truyền tế bào Cell Transfer Delay). ATM là công nghệ tầng liên kết dữ liệu nên không thương lượng địa chỉ IP thiết bị trong bản tin Setup.",
          "vi": "Theo mục 5-3-2, khi thiết lập kết nối ATM bằng bản tin Setup, các thông số được thương lượng gồm yêu cầu băng thông (kích thước băng thông, kết nối đơn hướng hay song hướng) và yêu cầu QoS (như tỷ lệ mất tế bào Cell Loss Ratio, độ trễ truyền tế bào Cell Transfer Delay). ATM là công nghệ tầng liên kết dữ liệu nên không thương lượng địa chỉ IP thiết bị trong bản tin Setup."
        },
        "D": {
          "zh": "Tỷ lệ mất tế bào (傳輸細胞遺失率 - Cell Loss Ratio) là một trong các chỉ tiêu QoS được kiểm tra khi thiết lập kết nối ATM.",
          "vi": "Tỷ lệ mất tế bào (傳輸細胞遺失率 - Cell Loss Ratio) là một trong các chỉ tiêu QoS được kiểm tra khi thiết lập kết nối ATM."
        }
      },
      "tip": {
        "zh": "ATM định tuyến bằng VPI/VCI ở tầng 2, hoàn toàn không dùng địa chỉ IP tầng 3 trong thông điệp Setup.",
        "vi": "ATM định tuyến bằng VPI/VCI ở tầng 2, hoàn toàn không dùng địa chỉ IP tầng 3 trong thông điệp Setup."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 5: 非同步傳輸模式 (ATM, Asynchronous Transfer Mode)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 5: 非同步傳輸模式 (ATM, Asynchronous Transfer Mode)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q006",
      "chapter": "ch05",
      "no": 6,
      "question": {
        "zh": "常見的光纖網路接取服務，若光纖是拉到大樓電信室，再以 VDSL 或乙太網路連接到用戶，此種接取方式一般稱為：",
        "vi": "常見的光纖網路接取服務，若光纖是拉到大樓電信室，再以 VDSL 或乙太網路連接到用戶，此種接取方式一般稱為："
      },
      "options": [
        {
          "key": "A",
          "zh": "FTTC",
          "vi": "FTTC"
        },
        {
          "key": "B",
          "zh": "FTTH",
          "vi": "FTTH"
        },
        {
          "key": "C",
          "zh": "FTTB",
          "vi": "FTTB"
        },
        {
          "key": "D",
          "zh": "FTTN",
          "vi": "FTTN"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "FTTC (Fiber To The Curb) kéo cáp quang tới tủ quang ở góc phố cách nhà 200~300 m, chứ không kéo vào phòng viễn thông trong tòa nhà.",
          "vi": "FTTC (Fiber To The Curb) kéo cáp quang tới tủ quang ở góc phố cách nhà 200~300 m, chứ không kéo vào phòng viễn thông trong tòa nhà."
        },
        "B": {
          "zh": "FTTH (Fiber To The Home) kéo cáp quang trực tiếp từ tủ quang vào tận bên trong nhà thuê bao thay vì dừng ở phòng viễn thông tòa nhà rồi chuyển sang VDSL.",
          "vi": "FTTH (Fiber To The Home) kéo cáp quang trực tiếp từ tủ quang vào tận bên trong nhà thuê bao thay vì dừng ở phòng viễn thông tòa nhà rồi chuyển sang VDSL."
        },
        "C": {
          "zh": "Theo mục 5-4-2, khi cáp quang và ONU được kéo tới phòng máy/phòng viễn thông của tòa nhà (大樓機房室/電信室) rồi mới dùng VDSL hoặc mạng Ethernet nối tới từng căn hộ, văn phòng bên trong thì gọi là FTTB (Fiber To The Building - Quang tới tòa nhà).",
          "vi": "Theo mục 5-4-2, khi cáp quang và ONU được kéo tới phòng máy/phòng viễn thông của tòa nhà (大樓機房室/電信室) rồi mới dùng VDSL hoặc mạng Ethernet nối tới từng căn hộ, văn phòng bên trong thì gọi là FTTB (Fiber To The Building - Quang tới tòa nhà)."
        },
        "D": {
          "zh": "FTTN (Fiber To The Node, hay FTTCab) đưa quang tới nút mạng/tủ quang phục vụ các khu vực phân tán có khoảng cách tới 1 km, không phải mô hình chuyên cho tòa nhà.",
          "vi": "FTTN (Fiber To The Node, hay FTTCab) đưa quang tới nút mạng/tủ quang phục vụ các khu vực phân tán có khoảng cách tới 1 km, không phải mô hình chuyên cho tòa nhà."
        }
      },
      "tip": {
        "zh": "Gặp từ khóa \"大樓\" (tòa nhà) chọn ngay chữ B = Building → FTTB.",
        "vi": "Gặp từ khóa \"大樓\" (tòa nhà) chọn ngay chữ B = Building → FTTB."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 7: 光纖用戶迴路架構 (FTTx: FTTC、FTTCab、FTTB、FTTH)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 7: 光纖用戶迴路架構 (FTTx: FTTC、FTTCab、FTTB、FTTH)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q007",
      "chapter": "ch05",
      "no": 7,
      "question": {
        "zh": "ADSL 將 0~1.104MHz 的頻寬分成 256 個頻道，並分別用於電話語音、上行、下行，採用的技術為：",
        "vi": "ADSL 將 0~1.104MHz 的頻寬分成 256 個頻道，並分別用於電話語音、上行、下行，採用的技術為："
      },
      "options": [
        {
          "key": "A",
          "zh": "DMT",
          "vi": "DMT"
        },
        {
          "key": "B",
          "zh": "QAM",
          "vi": "QAM"
        },
        {
          "key": "C",
          "zh": "GSM",
          "vi": "GSM"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 5-4-1, ADSL điển hình sử dụng kỹ thuật điều chế đa âm rời rạc DMT (Discrete Multitone) để chia băng thông 0 ~ 1.104 MHz thành 256 kênh con rộng 4.3125 KHz, phân bổ cho thoại (~4 KHz), 25 kênh tải lên (25.875 ~ 138 KHz) và 224 kênh tải xuống (138 ~ 1104 KHz).",
          "vi": "Theo mục 5-4-1, ADSL điển hình sử dụng kỹ thuật điều chế đa âm rời rạc DMT (Discrete Multitone) để chia băng thông 0 ~ 1.104 MHz thành 256 kênh con rộng 4.3125 KHz, phân bổ cho thoại (~4 KHz), 25 kênh tải lên (25.875 ~ 138 KHz) và 224 kênh tải xuống (138 ~ 1104 KHz)."
        },
        "B": {
          "zh": "QAM (Quadrature Amplitude Modulation) là kỹ thuật điều chế biên độ cầu phương, không phải tên kỹ thuật chia 256 kênh con của ADSL được nêu trong chương này.",
          "vi": "QAM (Quadrature Amplitude Modulation) là kỹ thuật điều chế biên độ cầu phương, không phải tên kỹ thuật chia 256 kênh con của ADSL được nêu trong chương này."
        },
        "C": {
          "zh": "GSM (Global System for Mobile Communications) là chuẩn mạng thông tin di động 2G, không liên quan đến điều chế đường dây thuê bao số ADSL.",
          "vi": "GSM (Global System for Mobile Communications) là chuẩn mạng thông tin di động 2G, không liên quan đến điều chế đường dây thuê bao số ADSL."
        }
      },
      "tip": {
        "zh": "Nhớ cặp thông số kinh điển của ADSL: kỹ thuật DMT chia 0~1.104 MHz thành 256 kênh (25 lên, 224 xuống).",
        "vi": "Nhớ cặp thông số kinh điển của ADSL: kỹ thuật DMT chia 0~1.104 MHz thành 256 kênh (25 lên, 224 xuống)."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 6: 數位用戶迴路技術 (xDSL: ADSL、VDSL、SHDSL、SDSL)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 6: 數位用戶迴路技術 (xDSL: ADSL、VDSL、SHDSL、SDSL)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q008",
      "chapter": "ch05",
      "no": 8,
      "question": {
        "zh": "以下何者是為了銜接各種不同高速光纖連線所推出的技術？",
        "vi": "以下何者是為了銜接各種不同高速光纖連線所推出的技術？"
      },
      "options": [
        {
          "key": "A",
          "zh": "SONET",
          "vi": "SONET"
        },
        {
          "key": "B",
          "zh": "ATM",
          "vi": "ATM"
        },
        {
          "key": "C",
          "zh": "Frame Relay",
          "vi": "Frame Relay"
        },
        {
          "key": "D",
          "zh": "VPN",
          "vi": "VPN"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 5-2-2, sau khi AT&T bị chia tách năm 1984 khiến các hãng viễn thông tự phát triển công nghệ cáp quang riêng khó liên thông với nhau, Bellcore đã cho ra mắt chuẩn SONET (Synchronous Optical NETwork) nhằm kết nối trơn tru các đường truyền cáp quang tốc độ cao khác nhau.",
          "vi": "Theo mục 5-2-2, sau khi AT&T bị chia tách năm 1984 khiến các hãng viễn thông tự phát triển công nghệ cáp quang riêng khó liên thông với nhau, Bellcore đã cho ra mắt chuẩn SONET (Synchronous Optical NETwork) nhằm kết nối trơn tru các đường truyền cáp quang tốc độ cao khác nhau."
        },
        "B": {
          "zh": "ATM là công nghệ chuyển mạch tế bào tầng liên kết dữ liệu hướng tới đa phương tiện và QoS, không phải chuẩn tầng vật lý được tạo ra để thống nhất giao tiếp quang học hậu chia tách AT&T.",
          "vi": "ATM là công nghệ chuyển mạch tế bào tầng liên kết dữ liệu hướng tới đa phương tiện và QoS, không phải chuẩn tầng vật lý được tạo ra để thống nhất giao tiếp quang học hậu chia tách AT&T."
        },
        "C": {
          "zh": "Frame Relay là giao thức chuyển khung tầng liên kết dữ liệu cải tiến từ X.25, không phải chuẩn kết nối các đường quang tốc độ cao.",
          "vi": "Frame Relay là giao thức chuyển khung tầng liên kết dữ liệu cải tiến từ X.25, không phải chuẩn kết nối các đường quang tốc độ cao."
        },
        "D": {
          "zh": "VPN là công nghệ mạng riêng ảo dùng đường hầm mã hóa trên Internet, không liên quan đến chuẩn tầng vật lý cáp quang.",
          "vi": "VPN là công nghệ mạng riêng ảo dùng đường hầm mã hóa trên Internet, không liên quan đến chuẩn tầng vật lý cáp quang."
        }
      },
      "tip": {
        "zh": "Hễ nhắc tới chuẩn hóa và kết nối các đường truyền cáp quang (高速光纖連線) tốc độ cao thì đáp án là SONET (hoặc SDH).",
        "vi": "Hễ nhắc tới chuẩn hóa và kết nối các đường truyền cáp quang (高速光纖連線) tốc độ cao thì đáp án là SONET (hoặc SDH)."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 3: SONET 與 SDH 同步光纖傳輸標準 (SONET/SDH)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 3: SONET 與 SDH 同步光纖傳輸標準 (SONET/SDH)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q009",
      "chapter": "ch05",
      "no": 9,
      "question": {
        "zh": "Frame Relay 改良自哪個通訊協定：",
        "vi": "Frame Relay 改良自哪個通訊協定："
      },
      "options": [
        {
          "key": "A",
          "zh": "ADSL",
          "vi": "ADSL"
        },
        {
          "key": "B",
          "zh": "802.11",
          "vi": "802.11"
        },
        {
          "key": "C",
          "zh": "X.25",
          "vi": "X.25"
        },
        {
          "key": "D",
          "zh": "PPPoE",
          "vi": "PPPoE"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "ADSL là công nghệ truy cập mạch vòng thuê bao số trên dây điện thoại (thuộc nhóm xDSL), không phải tiền thân của Frame Relay.",
          "vi": "ADSL là công nghệ truy cập mạch vòng thuê bao số trên dây điện thoại (thuộc nhóm xDSL), không phải tiền thân của Frame Relay."
        },
        "B": {
          "zh": "IEEE 802.11 là chuẩn mạng cục bộ không dây (Wi-Fi), hoàn toàn không liên quan đến Frame Relay.",
          "vi": "IEEE 802.11 là chuẩn mạng cục bộ không dây (Wi-Fi), hoàn toàn không liên quan đến Frame Relay."
        },
        "C": {
          "zh": "Theo mục 5-3-1, Frame Relay được cải tiến trực tiếp từ giao thức X.25 của thập niên 1970 bằng cách loại bỏ tác vụ phát hiện và sửa lỗi ở các nút mạng trung gian.",
          "vi": "Theo mục 5-3-1, Frame Relay được cải tiến trực tiếp từ giao thức X.25 của thập niên 1970 bằng cách loại bỏ tác vụ phát hiện và sửa lỗi ở các nút mạng trung gian."
        },
        "D": {
          "zh": "PPPoE (Point-to-Point Protocol over Ethernet) là giao thức đóng gói PPP trên Ethernet dùng cho xác thực kết nối thuê bao băng thông rộng.",
          "vi": "PPPoE (Point-to-Point Protocol over Ethernet) là giao thức đóng gói PPP trên Ethernet dùng cho xác thực kết nối thuê bao băng thông rộng."
        }
      },
      "tip": {
        "zh": "X.25 (thập niên 1970) là tiền thân trực tiếp của Frame Relay.",
        "vi": "X.25 (thập niên 1970) là tiền thân trực tiếp của Frame Relay."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 4: 訊框傳送協定 (Frame Relay)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 4: 訊框傳送協定 (Frame Relay)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q010",
      "chapter": "ch05",
      "no": 10,
      "question": {
        "zh": "虛擬私人網路 (VPN) 主要是利用下列何種技術？",
        "vi": "虛擬私人網路 (VPN) 主要是利用下列何種技術？"
      },
      "options": [
        {
          "key": "A",
          "zh": "實體專線技術",
          "vi": "實體專線技術"
        },
        {
          "key": "B",
          "zh": "調變與解調技術",
          "vi": "調變與解調技術"
        },
        {
          "key": "C",
          "zh": "通道 (Tunnel) 技術",
          "vi": "通道 (Tunnel) 技術"
        },
        {
          "key": "D",
          "zh": "封包分割的技術",
          "vi": "封包分割的技術"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "VPN được tạo ra chính là để tránh chi phí đắt đỏ của đường thuê riêng vật lý (實體專線) bằng cách tận dụng mạng Internet công cộng.",
          "vi": "VPN được tạo ra chính là để tránh chi phí đắt đỏ của đường thuê riêng vật lý (實體專線) bằng cách tận dụng mạng Internet công cộng."
        },
        "B": {
          "zh": "Điều chế và giải điều chế (調變與解調) là chức năng của Modem tại tầng vật lý, không phải cơ chế cốt lõi của VPN.",
          "vi": "Điều chế và giải điều chế (調變與解調) là chức năng của Modem tại tầng vật lý, không phải cơ chế cốt lõi của VPN."
        },
        "C": {
          "zh": "Theo mục 5-5-1, VPN chủ yếu dựa vào kỹ thuật đường hầm (Tunneling - 通道技術), tức là đóng gói gói tin gốc vào bên trong một gói tin mới (thường kèm nén và mã hóa) để truyền an toàn qua mạng Internet công cộng.",
          "vi": "Theo mục 5-5-1, VPN chủ yếu dựa vào kỹ thuật đường hầm (Tunneling - 通道技術), tức là đóng gói gói tin gốc vào bên trong một gói tin mới (thường kèm nén và mã hóa) để truyền an toàn qua mạng Internet công cộng."
        },
        "D": {
          "zh": "Phân mảnh gói tin (封包分割) nhằm chia nhỏ gói tin cho phù hợp MTU của đường truyền, không phải cơ chế đóng gói tạo đường hầm của VPN.",
          "vi": "Phân mảnh gói tin (封包分割) nhằm chia nhỏ gói tin cho phù hợp MTU của đường truyền, không phải cơ chế đóng gói tạo đường hầm của VPN."
        }
      },
      "tip": {
        "zh": "Hỏi về kỹ thuật cốt lõi tạo nên VPN thì luôn nhớ ngay: Tunnel / Tunneling (通道技術).",
        "vi": "Hỏi về kỹ thuật cốt lõi tạo nên VPN thì luôn nhớ ngay: Tunnel / Tunneling (通道技術)."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 8: 虛擬私人網路與通道技術 (VPN & Tunneling)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 8: 虛擬私人網路與通道技術 (VPN & Tunneling)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q011",
      "chapter": "ch05",
      "no": 11,
      "question": {
        "zh": "在中國大陸透過 VPN 突破政府限制，連線到 Facebook 網站的行為俗稱為什麼？",
        "vi": "在中國大陸透過 VPN 突破政府限制，連線到 Facebook 網站的行為俗稱為什麼？"
      },
      "options": [
        {
          "key": "A",
          "zh": "黑屏",
          "vi": "黑屏"
        },
        {
          "key": "B",
          "zh": "斷片",
          "vi": "斷片"
        },
        {
          "key": "C",
          "zh": "越獄",
          "vi": "越獄"
        },
        {
          "key": "D",
          "zh": "翻牆",
          "vi": "翻牆"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "\"黑屏\" dùng để chỉ màn hình bị đen do lỗi hiển thị hoặc phần cứng, không phải thuật ngữ vượt kiểm duyệt mạng.",
          "vi": "\"黑屏\" dùng để chỉ màn hình bị đen do lỗi hiển thị hoặc phần cứng, không phải thuật ngữ vượt kiểm duyệt mạng."
        },
        "B": {
          "zh": "\"斷片\" thường chỉ tình trạng mất đoạn ký ức hoặc gián đoạn khung hình video, không liên quan tới VPN.",
          "vi": "\"斷片\" thường chỉ tình trạng mất đoạn ký ức hoặc gián đoạn khung hình video, không liên quan tới VPN."
        },
        "C": {
          "zh": "\"越獄\" (Jailbreak) là thuật ngữ bẻ khóa quyền quản trị trên hệ điều hành iOS của Apple, không phải hành vi vượt tường lửa bằng VPN.",
          "vi": "\"越獄\" (Jailbreak) là thuật ngữ bẻ khóa quyền quản trị trên hệ điều hành iOS của Apple, không phải hành vi vượt tường lửa bằng VPN."
        },
        "D": {
          "zh": "Theo mục \"個人使用 VPN 的時機\" (trang 5-21), hành vi dùng VPN tạo đường hầm sang nước ngoài (ví dụ từ Thượng Hải nối VPN sang Nhật Bản) để vượt qua tường lửa kiểm duyệt của Trung Quốc truy cập Facebook, Google được gọi thông tục là \"翻牆\" (vượt tường) hoặc \"穿牆\".",
          "vi": "Theo mục \"個人使用 VPN 的時機\" (trang 5-21), hành vi dùng VPN tạo đường hầm sang nước ngoài (ví dụ từ Thượng Hải nối VPN sang Nhật Bản) để vượt qua tường lửa kiểm duyệt của Trung Quốc truy cập Facebook, Google được gọi thông tục là \"翻牆\" (vượt tường) hoặc \"穿牆\"."
        }
      },
      "tip": {
        "zh": "Cẩn thận phân biệt \"越獄\" (Jailbreak điện thoại) và \"翻牆\" (vượt tường lửa mạng).",
        "vi": "Cẩn thận phân biệt \"越獄\" (Jailbreak điện thoại) và \"翻牆\" (vượt tường lửa mạng)."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 9: VPN 部署架構與個人應用比較 (VPN Architectures & Proxy)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 9: VPN 部署架構與個人應用比較 (VPN Architectures & Proxy)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q012",
      "chapter": "ch05",
      "no": 12,
      "question": {
        "zh": "下列何者不是代表光纖迴路？",
        "vi": "下列何者不是代表光纖迴路？"
      },
      "options": [
        {
          "key": "A",
          "zh": "FTTH",
          "vi": "FTTH"
        },
        {
          "key": "B",
          "zh": "FTTCab",
          "vi": "FTTCab"
        },
        {
          "key": "C",
          "zh": "HTTB",
          "vi": "HTTB"
        },
        {
          "key": "D",
          "zh": "FTTB",
          "vi": "FTTB"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "FTTH là Fiber To The Home (Quang đến tận nhà).",
          "vi": "FTTH là Fiber To The Home (Quang đến tận nhà)."
        },
        "B": {
          "zh": "FTTCab là Fiber To The Cabinet (Quang đến tủ quang).",
          "vi": "FTTCab là Fiber To The Cabinet (Quang đến tủ quang)."
        },
        "C": {
          "zh": "Mạch vòng quang có ký hiệu chung là FTTx (viết tắt của Fiber To The x - Cáp quang đến x). \"HTTB\" bắt đầu bằng chữ H thay vì F (Fiber), không phải tên chuẩn của kiến trúc mạch vòng quang.",
          "vi": "Mạch vòng quang có ký hiệu chung là FTTx (viết tắt của Fiber To The x - Cáp quang đến x). \"HTTB\" bắt đầu bằng chữ H thay vì F (Fiber), không phải tên chuẩn của kiến trúc mạch vòng quang."
        },
        "D": {
          "zh": "FTTB là Fiber To The Building (Quang đến tòa nhà).",
          "vi": "FTTB là Fiber To The Building (Quang đến tòa nhà)."
        }
      },
      "tip": {
        "zh": "Tất cả chuẩn mạch vòng quang đều phải bắt đầu bằng \"FTT\" (Fiber To The...).",
        "vi": "Tất cả chuẩn mạch vòng quang đều phải bắt đầu bằng \"FTT\" (Fiber To The...)."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 7: 光纖用戶迴路架構 (FTTx: FTTC、FTTCab、FTTB、FTTH)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 7: 光纖用戶迴路架構 (FTTx: FTTC、FTTCab、FTTB、FTTH)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q013",
      "chapter": "ch05",
      "no": 13,
      "question": {
        "zh": "FTTC 的 C 是指？",
        "vi": "FTTC 的 C 是指？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Car",
          "vi": "Car"
        },
        {
          "key": "B",
          "zh": "Company",
          "vi": "Company"
        },
        {
          "key": "C",
          "zh": "Computer",
          "vi": "Computer"
        },
        {
          "key": "D",
          "zh": "Curb",
          "vi": "Curb"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Car (xe hơi) không phải từ viết tắt trong kiến trúc FTTx.",
          "vi": "Car (xe hơi) không phải từ viết tắt trong kiến trúc FTTx."
        },
        "B": {
          "zh": "Company (công ty) không nằm trong danh sách ký hiệu FTTC.",
          "vi": "Company (công ty) không nằm trong danh sách ký hiệu FTTC."
        },
        "C": {
          "zh": "Computer (máy tính) không phải chữ C trong FTTC.",
          "vi": "Computer (máy tính) không phải chữ C trong FTTC."
        },
        "D": {
          "zh": "Theo mục 5-4-2, FTTC là viết tắt của Fiber To The Curb (Quang đến lề đường / góc phố - 街角), trong đó cáp quang kéo tới tủ phân phối cách nhà 200~300 m rồi đi VDSL vào nhà.",
          "vi": "Theo mục 5-4-2, FTTC là viết tắt của Fiber To The Curb (Quang đến lề đường / góc phố - 街角), trong đó cáp quang kéo tới tủ phân phối cách nhà 200~300 m rồi đi VDSL vào nhà."
        }
      },
      "tip": {
        "zh": "Phân biệt: FTTC (Curb - góc phố) vs. FTTCab (Cabinet - tủ quang).",
        "vi": "Phân biệt: FTTC (Curb - góc phố) vs. FTTCab (Cabinet - tủ quang)."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 7: 光纖用戶迴路架構 (FTTx: FTTC、FTTCab、FTTB、FTTH)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 7: 光纖用戶迴路架構 (FTTx: FTTC、FTTCab、FTTB、FTTH)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q014",
      "chapter": "ch05",
      "no": 14,
      "question": {
        "zh": "下列何者不是使用 ATM 網路的優點？",
        "vi": "下列何者不是使用 ATM 網路的優點？"
      },
      "options": [
        {
          "key": "A",
          "zh": "獨佔頻寬",
          "vi": "獨佔頻寬"
        },
        {
          "key": "B",
          "zh": "保證頻寬",
          "vi": "保證頻寬"
        },
        {
          "key": "C",
          "zh": "斷線後自動續傳",
          "vi": "斷線後自動續傳"
        },
        {
          "key": "D",
          "zh": "限制延遲傳輸",
          "vi": "限制延遲傳輸"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng là ưu điểm của ATM: mỗi kết nối sở hữu băng thông riêng, không bị chia sẻ làm giảm tốc độ.",
          "vi": "Đúng là ưu điểm của ATM: mỗi kết nối sở hữu băng thông riêng, không bị chia sẻ làm giảm tốc độ."
        },
        "B": {
          "zh": "Đúng là ưu điểm của ATM: thương lượng và đảm bảo băng thông ngay từ bước Setup kết nối.",
          "vi": "Đúng là ưu điểm của ATM: thương lượng và đảm bảo băng thông ngay từ bước Setup kết nối."
        },
        "C": {
          "zh": "Theo mục 5-3-2 (trang 5-10), mạng ATM có các ưu điểm: truyền tốc độ cao, băng thông độc chiếm/dành riêng (獨佔頻寬), cung cấp băng thông đảm bảo (保證頻寬) và có thể giới hạn độ trễ truyền dẫn (限制延遲傳輸). \"斷線後自動續傳\" (tự động truyền tiếp sau khi đứt kết nối) là tính năng của phần mềm truyền tải tầng ứng dụng (như FTP/HTTP), không phải ưu điểm của ATM.",
          "vi": "Theo mục 5-3-2 (trang 5-10), mạng ATM có các ưu điểm: truyền tốc độ cao, băng thông độc chiếm/dành riêng (獨佔頻寬), cung cấp băng thông đảm bảo (保證頻寬) và có thể giới hạn độ trễ truyền dẫn (限制延遲傳輸). \"斷線後自動續傳\" (tự động truyền tiếp sau khi đứt kết nối) là tính năng của phần mềm truyền tải tầng ứng dụng (như FTP/HTTP), không phải ưu điểm của ATM."
        },
        "D": {
          "zh": "Đúng là ưu điểm của ATM: nhờ tế bào cố định 53 Bytes và QoS (Cell Transfer Delay) nên khống chế được độ trễ.",
          "vi": "Đúng là ưu điểm của ATM: nhờ tế bào cố định 53 Bytes và QoS (Cell Transfer Delay) nên khống chế được độ trễ."
        }
      },
      "tip": {
        "zh": "Bốn từ khóa ưu điểm của ATM mở đầu mục 5-3-2: 高速傳輸, 獨佔頻寬, 保證頻寬, 限制傳輸延遲.",
        "vi": "Bốn từ khóa ưu điểm của ATM mở đầu mục 5-3-2: 高速傳輸, 獨佔頻寬, 保證頻寬, 限制傳輸延遲."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 5: 非同步傳輸模式 (ATM, Asynchronous Transfer Mode)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 5: 非同步傳輸模式 (ATM, Asynchronous Transfer Mode)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q015",
      "chapter": "ch05",
      "no": 15,
      "question": {
        "zh": "一條 T3 連線的傳輸速率為：",
        "vi": "一條 T3 連線的傳輸速率為："
      },
      "options": [
        {
          "key": "A",
          "zh": "3.152",
          "vi": "3.152"
        },
        {
          "key": "B",
          "zh": "6.312",
          "vi": "6.312"
        },
        {
          "key": "C",
          "zh": "44.736 Mpbs。",
          "vi": "44.736 Mpbs。"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "3.152 Mbps là tốc độ truyền dẫn của đường T1C (tương đương 2 đường T1, 48 kênh).",
          "vi": "3.152 Mbps là tốc độ truyền dẫn của đường T1C (tương đương 2 đường T1, 48 kênh)."
        },
        "B": {
          "zh": "6.312 Mbps là tốc độ truyền dẫn của đường T2 (tương đương 4 đường T1, 96 kênh).",
          "vi": "6.312 Mbps là tốc độ truyền dẫn của đường T2 (tương đương 4 đường T1, 96 kênh)."
        },
        "C": {
          "zh": "Theo Bảng 5-1 (T-Carrier 傳輸速率表), đường truyền T3 (tín hiệu DS3) gồm 672 kênh (tương đương 28 đường T1) có tốc độ truyền dẫn là 44.736 Mbps (lưu ý bản in trong sách ghi nhầm đơn vị thành \"Mpbs\").",
          "vi": "Theo Bảng 5-1 (T-Carrier 傳輸速率表), đường truyền T3 (tín hiệu DS3) gồm 672 kênh (tương đương 28 đường T1) có tốc độ truyền dẫn là 44.736 Mbps (lưu ý bản in trong sách ghi nhầm đơn vị thành \"Mpbs\")."
        }
      },
      "tip": {
        "zh": "Học thuộc bộ 4 tốc độ T-Carrier kinh điển: T1 = 1.544, T1C = 3.152, T2 = 6.312, T3 = 44.736 Mbps.",
        "vi": "Học thuộc bộ 4 tốc độ T-Carrier kinh điển: T1 = 1.544, T1C = 3.152, T2 = 6.312, T3 = 44.736 Mbps."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 2: T-Carrier 與 E-Carrier 實體層標準 (T-Carrier & E-Carrier)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 2: T-Carrier 與 E-Carrier 實體層標準 (T-Carrier & E-Carrier)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q016",
      "chapter": "ch05",
      "no": 16,
      "question": {
        "zh": "下列關於SHDSL (Single-Pair High-speed Digital Subscriber Line) 的描述何者有誤？",
        "vi": "下列關於SHDSL (Single-Pair High-speed Digital Subscriber Line) 的描述何者有誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "會佔用傳統電話通訊的語音通道",
          "vi": "會佔用傳統電話通訊的語音通道"
        },
        {
          "key": "B",
          "zh": "上行及下行的速率相同",
          "vi": "上行及下行的速率相同"
        },
        {
          "key": "C",
          "zh": "使用單絞線傳輸",
          "vi": "使用單絞線傳輸"
        },
        {
          "key": "D",
          "zh": "傳輸速率比 ADSL 快",
          "vi": "傳輸速率比 ADSL 快"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Mô tả này ĐÚNG: SHDSL dùng hết kênh thoại truyền thống nên không thể gọi điện thoại chung đường dây như ADSL.",
          "vi": "Mô tả này ĐÚNG: SHDSL dùng hết kênh thoại truyền thống nên không thể gọi điện thoại chung đường dây như ADSL."
        },
        "B": {
          "zh": "Mô tả này ĐÚNG: SHDSL là chuẩn đối xứng (Symmetric), tốc độ tải lên và tải xuống bằng nhau.",
          "vi": "Mô tả này ĐÚNG: SHDSL là chuẩn đối xứng (Symmetric), tốc độ tải lên và tải xuống bằng nhau."
        },
        "C": {
          "zh": "Mô tả này ĐÚNG: Ngay từ tên gọi \"Single-Pair\" đã thể hiện SHDSL truyền trên một đôi dây xoắn đơn (單絞線).",
          "vi": "Mô tả này ĐÚNG: Ngay từ tên gọi \"Single-Pair\" đã thể hiện SHDSL truyền trên một đôi dây xoắn đơn (單絞線)."
        },
        "D": {
          "zh": "Theo mục 5-4-1 (trang 5-17), SHDSL chỉ cung cấp tốc độ tối đa 2.3 Mbps trên một đôi dây xoắn, chậm hơn so với tốc độ tải xuống của ADSL (thường tới 8 Mbps hoặc ADSL2+ tới 24 Mbps), nên phát biểu \"傳輸速率比 ADSL 快\" (Tốc độ truyền nhanh hơn ADSL) là SAI.",
          "vi": "Theo mục 5-4-1 (trang 5-17), SHDSL chỉ cung cấp tốc độ tối đa 2.3 Mbps trên một đôi dây xoắn, chậm hơn so với tốc độ tải xuống của ADSL (thường tới 8 Mbps hoặc ADSL2+ tới 24 Mbps), nên phát biểu \"傳輸速率比 ADSL 快\" (Tốc độ truyền nhanh hơn ADSL) là SAI."
        }
      },
      "tip": {
        "zh": "SHDSL thắng ADSL ở tính đối xứng (upload = download) để cấp đường thuê riêng, nhưng tốc độ tối đa (2.3 Mbps) thì thua chiều download của ADSL.",
        "vi": "SHDSL thắng ADSL ở tính đối xứng (upload = download) để cấp đường thuê riêng, nhưng tốc độ tối đa (2.3 Mbps) thì thua chiều download của ADSL."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 6: 數位用戶迴路技術 (xDSL: ADSL、VDSL、SHDSL、SDSL)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 6: 數位用戶迴路技術 (xDSL: ADSL、VDSL、SHDSL、SDSL)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q017",
      "chapter": "ch05",
      "no": 17,
      "question": {
        "zh": "ATM Cell 的長度為？",
        "vi": "ATM Cell 的長度為？"
      },
      "options": [
        {
          "key": "A",
          "zh": "53 Bytes",
          "vi": "53 Bytes"
        },
        {
          "key": "B",
          "zh": "46 Bytes",
          "vi": "46 Bytes"
        },
        {
          "key": "C",
          "zh": "64 Bytes",
          "vi": "64 Bytes"
        },
        {
          "key": "D",
          "zh": "46 ~ 1500 Bytes",
          "vi": "46 ~ 1500 Bytes"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 5-3-2, mỗi tế bào truyền dẫn (ATM Cell) có độ dài cố định đúng 53 Bytes, gồm 5 Bytes tiêu đề (Header) và 48 Bytes dữ liệu (Payload).",
          "vi": "Theo mục 5-3-2, mỗi tế bào truyền dẫn (ATM Cell) có độ dài cố định đúng 53 Bytes, gồm 5 Bytes tiêu đề (Header) và 48 Bytes dữ liệu (Payload)."
        },
        "B": {
          "zh": "46 Bytes là kích thước tối thiểu của phần dữ liệu (Data) trong khung Ethernet chuẩn, không phải độ dài ATM Cell.",
          "vi": "46 Bytes là kích thước tối thiểu của phần dữ liệu (Data) trong khung Ethernet chuẩn, không phải độ dài ATM Cell."
        },
        "C": {
          "zh": "64 Bytes là độ dài tổng tối thiểu của một khung Ethernet (Ethernet Frame), không phải ATM Cell.",
          "vi": "64 Bytes là độ dài tổng tối thiểu của một khung Ethernet (Ethernet Frame), không phải ATM Cell."
        },
        "D": {
          "zh": "46 ~ 1500 Bytes là dải kích thước thay đổi của trường dữ liệu trong khung Ethernet.",
          "vi": "46 ~ 1500 Bytes là dải kích thước thay đổi của trường dữ liệu trong khung Ethernet."
        }
      },
      "tip": {
        "zh": "Con số bất biến của ATM: 53 Bytes = 5 (Header) + 48 (Payload).",
        "vi": "Con số bất biến của ATM: 53 Bytes = 5 (Header) + 48 (Payload)."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 5: 非同步傳輸模式 (ATM, Asynchronous Transfer Mode)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 5: 非同步傳輸模式 (ATM, Asynchronous Transfer Mode)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q018",
      "chapter": "ch05",
      "no": 18,
      "question": {
        "zh": "ATM 網路不支援哪一種傳輸介質？",
        "vi": "ATM 網路不支援哪一種傳輸介質？"
      },
      "options": [
        {
          "key": "A",
          "zh": "雙絞線",
          "vi": "雙絞線"
        },
        {
          "key": "B",
          "zh": "微波",
          "vi": "微波"
        },
        {
          "key": "C",
          "zh": "同軸電纜",
          "vi": "同軸電纜"
        },
        {
          "key": "D",
          "zh": "光纖",
          "vi": "光纖"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Cáp xoắn đôi (雙絞線) được mạng ATM hỗ trợ làm môi trường truyền dẫn có dây.",
          "vi": "Cáp xoắn đôi (雙絞線) được mạng ATM hỗ trợ làm môi trường truyền dẫn có dây."
        },
        "B": {
          "zh": "Theo mục 5-3-2 (trang 5-14, mục \"支援多種傳輸介質\"), sách giáo khoa nêu rõ mạng ATM có thể sử dụng cáp quang (光纖), cáp đồng trục (同軸電纜) và cáp xoắn đôi (雙絞線) làm môi trường truyền dẫn, KHÔNG hỗ trợ vi sóng (微波).",
          "vi": "Theo mục 5-3-2 (trang 5-14, mục \"支援多種傳輸介質\"), sách giáo khoa nêu rõ mạng ATM có thể sử dụng cáp quang (光纖), cáp đồng trục (同軸電纜) và cáp xoắn đôi (雙絞線) làm môi trường truyền dẫn, KHÔNG hỗ trợ vi sóng (微波)."
        },
        "C": {
          "zh": "Cáp đồng trục (同軸電纜) được mạng ATM hỗ trợ làm môi trường truyền dẫn.",
          "vi": "Cáp đồng trục (同軸電纜) được mạng ATM hỗ trợ làm môi trường truyền dẫn."
        },
        "D": {
          "zh": "Cáp quang (光纖) là môi trường truyền dẫn tốc độ cao tiêu biểu mà ATM hỗ trợ.",
          "vi": "Cáp quang (光纖) là môi trường truyền dẫn tốc độ cao tiêu biểu mà ATM hỗ trợ."
        }
      },
      "tip": {
        "zh": "Môi trường ATM hỗ trợ toàn bộ là cáp hữu tuyến (quang, đồng trục, xoắn đôi), không có môi trường vô tuyến (vi sóng).",
        "vi": "Môi trường ATM hỗ trợ toàn bộ là cáp hữu tuyến (quang, đồng trục, xoắn đôi), không có môi trường vô tuyến (vi sóng)."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 5: 非同步傳輸模式 (ATM, Asynchronous Transfer Mode)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 5: 非同步傳輸模式 (ATM, Asynchronous Transfer Mode)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q019",
      "chapter": "ch05",
      "no": 19,
      "question": {
        "zh": "以下何者不屬於 xDSL 技術？",
        "vi": "以下何者不屬於 xDSL 技術？"
      },
      "options": [
        {
          "key": "A",
          "zh": "ADSL",
          "vi": "ADSL"
        },
        {
          "key": "B",
          "zh": "VDSL",
          "vi": "VDSL"
        },
        {
          "key": "C",
          "zh": "SONET",
          "vi": "SONET"
        },
        {
          "key": "D",
          "zh": "SDSL",
          "vi": "SDSL"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "ADSL (Asymmetric DSL) là công nghệ phổ biến nhất thuộc họ xDSL.",
          "vi": "ADSL (Asymmetric DSL) là công nghệ phổ biến nhất thuộc họ xDSL."
        },
        "B": {
          "zh": "VDSL (Very High Data Rate DSL) là công nghệ tốc độ rất cao cự ly ngắn thuộc họ xDSL.",
          "vi": "VDSL (Very High Data Rate DSL) là công nghệ tốc độ rất cao cự ly ngắn thuộc họ xDSL."
        },
        "C": {
          "zh": "SONET (Synchronous Optical NETwork) là chuẩn tầng vật lý dành cho mạng đường trục cáp quang tốc độ cao (mục 5-2-2), hoàn toàn không thuộc họ công nghệ đường dây thuê bao số xDSL chạy trên cáp đồng.",
          "vi": "SONET (Synchronous Optical NETwork) là chuẩn tầng vật lý dành cho mạng đường trục cáp quang tốc độ cao (mục 5-2-2), hoàn toàn không thuộc họ công nghệ đường dây thuê bao số xDSL chạy trên cáp đồng."
        },
        "D": {
          "zh": "SDSL (Symmetric DSL) là công nghệ truyền đối xứng thuộc họ xDSL.",
          "vi": "SDSL (Symmetric DSL) là công nghệ truyền đối xứng thuộc họ xDSL."
        }
      },
      "tip": {
        "zh": "Tất cả thành viên xDSL đều kết thúc bằng \"DSL\" (Digital Subscriber Line).",
        "vi": "Tất cả thành viên xDSL đều kết thúc bằng \"DSL\" (Digital Subscriber Line)."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 6: 數位用戶迴路技術 (xDSL: ADSL、VDSL、SHDSL、SDSL)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 6: 數位用戶迴路技術 (xDSL: ADSL、VDSL、SHDSL、SDSL)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q020",
      "chapter": "ch05",
      "no": 20,
      "question": {
        "zh": "ADSL 所謂的「非對稱式」傳輸意思是？",
        "vi": "ADSL 所謂的「非對稱式」傳輸意思是？"
      },
      "options": [
        {
          "key": "A",
          "zh": "下載頻寬大於上傳頻寬",
          "vi": "下載頻寬大於上傳頻寬"
        },
        {
          "key": "B",
          "zh": "上傳頻寬大於下載頻寬",
          "vi": "上傳頻寬大於下載頻寬"
        },
        {
          "key": "C",
          "zh": "上傳與下載有相同頻寬",
          "vi": "上傳與下載有相同頻寬"
        },
        {
          "key": "D",
          "zh": "上傳與下載頻寬會動態改變",
          "vi": "上傳與下載頻寬會動態改變"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 5-4-1, ADSL dành 224 kênh con (138 ~ 1104 KHz) cho luồng tải xuống (Downstream) và chỉ 25 kênh con (25.875 ~ 138 KHz) cho luồng tải lên (Upstream). Do băng thông tải xuống lớn hơn hẳn tải lên nên mới gọi là \"bất đối xứng\" (非對稱式).",
          "vi": "Theo mục 5-4-1, ADSL dành 224 kênh con (138 ~ 1104 KHz) cho luồng tải xuống (Downstream) và chỉ 25 kênh con (25.875 ~ 138 KHz) cho luồng tải lên (Upstream). Do băng thông tải xuống lớn hơn hẳn tải lên nên mới gọi là \"bất đối xứng\" (非對稱式)."
        },
        "B": {
          "zh": "Ngược lại hoàn toàn với thực tế của ADSL: người dùng gia đình tải về nhiều hơn tải lên nên chiều xuống luôn lớn hơn chiều lên.",
          "vi": "Ngược lại hoàn toàn với thực tế của ADSL: người dùng gia đình tải về nhiều hơn tải lên nên chiều xuống luôn lớn hơn chiều lên."
        },
        "C": {
          "zh": "Tải lên và tải xuống có băng thông bằng nhau là đặc điểm của chuẩn \"đối xứng\" (Symmetric) như SHDSL hay SDSL.",
          "vi": "Tải lên và tải xuống có băng thông bằng nhau là đặc điểm của chuẩn \"đối xứng\" (Symmetric) như SHDSL hay SDSL."
        },
        "D": {
          "zh": "Tính chất \"bất đối xứng\" chỉ tỷ lệ băng thông cố định theo thiết kế kênh (224 kênh xuống vs. 25 kênh lên), không phải thay đổi động.",
          "vi": "Tính chất \"bất đối xứng\" chỉ tỷ lệ băng thông cố định theo thiết kế kênh (224 kênh xuống vs. 25 kênh lên), không phải thay đổi động."
        }
      },
      "tip": {
        "zh": "Asymmetric = Không cân đối: Download (224 kênh) >> Upload (25 kênh).",
        "vi": "Asymmetric = Không cân đối: Download (224 kênh) >> Upload (25 kênh)."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 6: 數位用戶迴路技術 (xDSL: ADSL、VDSL、SHDSL、SDSL)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 6: 數位用戶迴路技術 (xDSL: ADSL、VDSL、SHDSL、SDSL)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q021",
      "chapter": "ch05",
      "no": 21,
      "question": {
        "zh": "對於通道 (Tunneling) 技術下列敘述何者正確？",
        "vi": "對於通道 (Tunneling) 技術下列敘述何者正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "將封包封裝在另一個封包",
          "vi": "將封包封裝在另一個封包"
        },
        {
          "key": "B",
          "zh": "將封包加密",
          "vi": "將封包加密"
        },
        {
          "key": "C",
          "zh": "將封包拆解為更小封包",
          "vi": "將封包拆解為更小封包"
        },
        {
          "key": "D",
          "zh": "將封包改變表頭內容",
          "vi": "將封包改變表頭內容"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 5-5-1, sách giáo khoa định nghĩa nguyên văn kỹ thuật đường hầm (Tunneling) là kỹ thuật \"đóng gói một gói tin vào bên trong một gói tin khác\" (將封包封裝在另一個封包內), ví dụ gói tin IP riêng được bọc bên trong gói tin IP công cộng hợp lệ.",
          "vi": "Theo mục 5-5-1, sách giáo khoa định nghĩa nguyên văn kỹ thuật đường hầm (Tunneling) là kỹ thuật \"đóng gói một gói tin vào bên trong một gói tin khác\" (將封包封裝在另一個封包內), ví dụ gói tin IP riêng được bọc bên trong gói tin IP công cộng hợp lệ."
        },
        "B": {
          "zh": "Mã hóa (Encryption) là thao tác bảo mật thường được thực hiện kèm theo khi đóng gói đường hầm, chứ bản thân định nghĩa của Tunneling là đóng gói (Encapsulation).",
          "vi": "Mã hóa (Encryption) là thao tác bảo mật thường được thực hiện kèm theo khi đóng gói đường hầm, chứ bản thân định nghĩa của Tunneling là đóng gói (Encapsulation)."
        },
        "C": {
          "zh": "Chia gói tin thành các gói nhỏ hơn là kỹ thuật phân mảnh gói tin (IP Fragmentation), không phải Tunneling.",
          "vi": "Chia gói tin thành các gói nhỏ hơn là kỹ thuật phân mảnh gói tin (IP Fragmentation), không phải Tunneling."
        },
        "D": {
          "zh": "Thay đổi trực tiếp nội dung tiêu đề gói tin (như sửa địa chỉ IP trong Header) là cơ chế của NAT, không phải đóng gói bọc thêm lớp gói tin mới như Tunneling.",
          "vi": "Thay đổi trực tiếp nội dung tiêu đề gói tin (như sửa địa chỉ IP trong Header) là cơ chế của NAT, không phải đóng gói bọc thêm lớp gói tin mới như Tunneling."
        }
      },
      "tip": {
        "zh": "Định nghĩa chính xác của Tunneling là Encapsulation (封裝) — bọc gói tin này trong gói tin khác.",
        "vi": "Định nghĩa chính xác của Tunneling là Encapsulation (封裝) — bọc gói tin này trong gói tin khác."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 8: 虛擬私人網路與通道技術 (VPN & Tunneling)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 8: 虛擬私人網路與通道技術 (VPN & Tunneling)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q022",
      "chapter": "ch05",
      "no": 22,
      "question": {
        "zh": "關於 Point-to-Network VPN 下列敘述何者錯誤？",
        "vi": "關於 Point-to-Network VPN 下列敘述何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Point 端必須連上 Internet",
          "vi": "Point 端必須連上 Internet"
        },
        {
          "key": "B",
          "zh": "Network 端必須架設 VPN 伺服器",
          "vi": "Network 端必須架設 VPN 伺服器"
        },
        {
          "key": "C",
          "zh": "通常會將資料加密後才傳送",
          "vi": "通常會將資料加密後才傳送"
        },
        {
          "key": "D",
          "zh": "只限用在區域網路",
          "vi": "只限用在區域網路"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng: Đầu Point bắt buộc phải nối lên Internet (qua modem, ADSL, Cable Modem) trước mới thiết lập được kết nối VPN.",
          "vi": "Đúng: Đầu Point bắt buộc phải nối lên Internet (qua modem, ADSL, Cable Modem) trước mới thiết lập được kết nối VPN."
        },
        "B": {
          "zh": "Đúng: Đầu Network (mạng nội bộ doanh nghiệp) cần đặt máy chủ VPN để tiếp nhận kết nối từ xa.",
          "vi": "Đúng: Đầu Network (mạng nội bộ doanh nghiệp) cần đặt máy chủ VPN để tiếp nhận kết nối từ xa."
        },
        "C": {
          "zh": "Đúng: Quá trình đóng gói đường hầm của VPN thường mã hóa dữ liệu trước khi gửi qua Internet.",
          "vi": "Đúng: Quá trình đóng gói đường hầm của VPN thường mã hóa dữ liệu trước khi gửi qua Internet."
        },
        "D": {
          "zh": "Theo mục 5-5-2, Point-to-Network VPN cho phép người dùng đơn lẻ ở bên ngoài kết nối qua mạng Internet diện rộng (WAN) vào máy chủ VPN của mạng nội bộ công ty, chứ không hề bị giới hạn chỉ dùng trong mạng cục bộ (區域網路 - LAN).",
          "vi": "Theo mục 5-5-2, Point-to-Network VPN cho phép người dùng đơn lẻ ở bên ngoài kết nối qua mạng Internet diện rộng (WAN) vào máy chủ VPN của mạng nội bộ công ty, chứ không hề bị giới hạn chỉ dùng trong mạng cục bộ (區域網路 - LAN)."
        }
      },
      "tip": {
        "zh": "Mục đích của VPN là kéo dài mạng riêng qua Internet (WAN), nên câu nói \"chỉ giới hạn trong LAN\" chắc chắn sai.",
        "vi": "Mục đích của VPN là kéo dài mạng riêng qua Internet (WAN), nên câu nói \"chỉ giới hạn trong LAN\" chắc chắn sai."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 9: VPN 部署架構與個人應用比較 (VPN Architectures & Proxy)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 9: VPN 部署架構與個人應用比較 (VPN Architectures & Proxy)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q023",
      "chapter": "ch05",
      "no": 23,
      "question": {
        "zh": "下列何者不是 T1 專線的特性？",
        "vi": "下列何者不是 T1 專線的特性？"
      },
      "options": [
        {
          "key": "A",
          "zh": "用雙絞線作為傳輸介質",
          "vi": "用雙絞線作為傳輸介質"
        },
        {
          "key": "B",
          "zh": "傳輸速率 1.544 Gbps",
          "vi": "傳輸速率 1.544 Gbps"
        },
        {
          "key": "C",
          "zh": "採用分時多工 (TDM) 技術",
          "vi": "採用分時多工 (TDM) 技術"
        },
        {
          "key": "D",
          "zh": "支援全雙工傳輸",
          "vi": "支援全雙工傳輸"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng: T1 sử dụng hai đôi dây xoắn (雙絞線) làm môi trường truyền dẫn.",
          "vi": "Đúng: T1 sử dụng hai đôi dây xoắn (雙絞線) làm môi trường truyền dẫn."
        },
        "B": {
          "zh": "Theo mục 5-2-1, tốc độ truyền dẫn của đường thuê riêng T1 là 1.544 Mbps, KHÔNG phải 1.544 Gbps (sai lệch đơn vị tới 1000 lần).",
          "vi": "Theo mục 5-2-1, tốc độ truyền dẫn của đường thuê riêng T1 là 1.544 Mbps, KHÔNG phải 1.544 Gbps (sai lệch đơn vị tới 1000 lần)."
        },
        "C": {
          "zh": "Đúng: T-Carrier nói chung và T1 sử dụng ghép kênh phân chia theo thời gian TDM để ghép 24 kênh thoại trên một đường.",
          "vi": "Đúng: T-Carrier nói chung và T1 sử dụng ghép kênh phân chia theo thời gian TDM để ghép 24 kênh thoại trên một đường."
        },
        "D": {
          "zh": "Đúng: Một đôi dây dùng để phát và một đôi dùng để thu nên T1 hỗ trợ truyền song công toàn phần (Full-Duplex).",
          "vi": "Đúng: Một đôi dây dùng để phát và một đôi dùng để thu nên T1 hỗ trợ truyền song công toàn phần (Full-Duplex)."
        }
      },
      "tip": {
        "zh": "Bẫy đơn vị kinh điển: T1 là 1.544 Mbps (Mega), tuyệt đối không phải Gbps (Giga).",
        "vi": "Bẫy đơn vị kinh điển: T1 là 1.544 Mbps (Mega), tuyệt đối không phải Gbps (Giga)."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 2: T-Carrier 與 E-Carrier 實體層標準 (T-Carrier & E-Carrier)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 2: T-Carrier 與 E-Carrier 實體層標準 (T-Carrier & E-Carrier)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q024",
      "chapter": "ch05",
      "no": 24,
      "question": {
        "zh": "以下何者不是廣域網路的傳輸模式？",
        "vi": "以下何者不是廣域網路的傳輸模式？"
      },
      "options": [
        {
          "key": "A",
          "zh": "封包交換",
          "vi": "封包交換"
        },
        {
          "key": "B",
          "zh": "細胞交換",
          "vi": "細胞交換"
        },
        {
          "key": "C",
          "zh": "電路交換",
          "vi": "電路交換"
        },
        {
          "key": "D",
          "zh": "郵件交換",
          "vi": "郵件交換"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Chuyển mạch gói (封包交換) là chế độ truyền dẫn của các mạng máy tính số hiện đại.",
          "vi": "Chuyển mạch gói (封包交換) là chế độ truyền dẫn của các mạng máy tính số hiện đại."
        },
        "B": {
          "zh": "Chuyển mạch tế bào (細胞交換) là chế độ truyền dẫn dùng gói cố định của mạng ATM.",
          "vi": "Chuyển mạch tế bào (細胞交換) là chế độ truyền dẫn dùng gói cố định của mạng ATM."
        },
        "C": {
          "zh": "Chuyển mạch kênh (電路交換) là chế độ truyền dẫn của mạng điện thoại tương tự PSTN.",
          "vi": "Chuyển mạch kênh (電路交換) là chế độ truyền dẫn của mạng điện thoại tương tự PSTN."
        },
        "D": {
          "zh": "Theo mục 5-1-2, mạng diện rộng (WAN) chỉ áp dụng 3 chế độ truyền dẫn là: Chuyển mạch kênh (電路交換), Chuyển mạch gói (封包交換) và Chuyển mạch tế bào (細胞交換). \"郵件交換\" (chuyển mạch thư tín) là phương án bịa đặt.",
          "vi": "Theo mục 5-1-2, mạng diện rộng (WAN) chỉ áp dụng 3 chế độ truyền dẫn là: Chuyển mạch kênh (電路交換), Chuyển mạch gói (封包交換) và Chuyển mạch tế bào (細胞交換). \"郵件交換\" (chuyển mạch thư tín) là phương án bịa đặt."
        }
      },
      "tip": {
        "zh": "Nhớ bộ 3 chế độ truyền dẫn WAN: 電路 (Circuit), 封包 (Packet), 細胞 (Cell).",
        "vi": "Nhớ bộ 3 chế độ truyền dẫn WAN: 電路 (Circuit), 封包 (Packet), 細胞 (Cell)."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 1: 廣域網路架構與傳輸模式 (WAN Architecture & Transmission Modes)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 1: 廣域網路架構與傳輸模式 (WAN Architecture & Transmission Modes)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch05-q025",
      "chapter": "ch05",
      "no": 25,
      "question": {
        "zh": "下列敘述何者正確？",
        "vi": "下列敘述何者正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "封包交換不能用於資料傳輸",
          "vi": "封包交換不能用於資料傳輸"
        },
        {
          "key": "B",
          "zh": "封包交換適用於資料傳輸",
          "vi": "封包交換適用於資料傳輸"
        },
        {
          "key": "C",
          "zh": "電路交換適用於資料傳輸",
          "vi": "電路交換適用於資料傳輸"
        },
        {
          "key": "D",
          "zh": "細胞交換只適用於短距離傳輸",
          "vi": "細胞交換只適用於短距離傳輸"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Sai ngược lại: Chuyển mạch gói chính là nền tảng truyền dữ liệu của các mạng máy tính số.",
          "vi": "Sai ngược lại: Chuyển mạch gói chính là nền tảng truyền dữ liệu của các mạng máy tính số."
        },
        "B": {
          "zh": "Theo mục 5-1-2, mạng máy tính số hiện đại sử dụng kỹ thuật chuyển mạch gói (封包交換) để truyền dữ liệu số nhằm cho phép nhiều máy tính ghép kênh chia sẻ đường truyền hiệu quả, nên \"封包交換適用於資料傳輸\" là phát biểu ĐÚNG.",
          "vi": "Theo mục 5-1-2, mạng máy tính số hiện đại sử dụng kỹ thuật chuyển mạch gói (封包交換) để truyền dữ liệu số nhằm cho phép nhiều máy tính ghép kênh chia sẻ đường truyền hiệu quả, nên \"封包交換適用於資料傳輸\" là phát biểu ĐÚNG."
        },
        "C": {
          "zh": "Sai: Chuyển mạch kênh (電路交換) vốn dùng cho hệ thống thoại tương tự PSTN, chiếm dụng đường truyền liên tục nên không hiệu quả cho dữ liệu máy tính mang tính đột biến.",
          "vi": "Sai: Chuyển mạch kênh (電路交換) vốn dùng cho hệ thống thoại tương tự PSTN, chiếm dụng đường truyền liên tục nên không hiệu quả cho dữ liệu máy tính mang tính đột biến."
        },
        "D": {
          "zh": "Sai: Chuyển mạch tế bào (ATM) được ứng dụng rộng rãi từ mạng diện rộng WAN đường dài cho tới mạng cục bộ LAN.",
          "vi": "Sai: Chuyển mạch tế bào (ATM) được ứng dụng rộng rãi từ mạng diện rộng WAN đường dài cho tới mạng cục bộ LAN."
        }
      },
      "tip": {
        "zh": "Phân biệt nhanh: Điện thoại PSTN dùng Chuyển mạch kênh; Dữ liệu máy tính dùng Chuyển mạch gói.",
        "vi": "Phân biệt nhanh: Điện thoại PSTN dùng Chuyển mạch kênh; Dữ liệu máy tính dùng Chuyển mạch gói."
      },
      "theoryLink": {
        "zh": "Xem Chương 5 (Ch05) – Khái niệm 1: 廣域網路架構與傳輸模式 (WAN Architecture & Transmission Modes)",
        "vi": "Xem Chương 5 (Ch05) – Khái niệm 1: 廣域網路架構與傳輸模式 (WAN Architecture & Transmission Modes)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    }
  ]
};
