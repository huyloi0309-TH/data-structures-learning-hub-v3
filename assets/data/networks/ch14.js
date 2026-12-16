// Computer Network CH14 data generated from sources/network-raw.json
export const chapter = {
  "id": "ch14",
  "title": {
    "zh": "網際網路應用",
    "vi": "Các ứng dụng trên Internet"
  },
  "note": null,
  "keyPoints": {
    "zh": "重點整理 \n1. 網際網路源於 1969 年美軍抗毀實驗網路 ARPANET，全程沿用 TCP/IP 協定，並透過 ISP 與骨幹線路普及至全球大眾。\n2. FTP 使用 TCP Port 21（控制）與 Port 20（主動式資料）；主動式會被用戶端防火牆阻擋，被動式改由用戶端主動建立資料連線以穿透防火牆；P2P 則讓節點同時身兼用戶端與伺服器並切塊多源傳輸。\n3. 電子郵件以 SMTP 寄信／轉信、POP3 收信，UA 負責編輯閱讀、MTA 負責轉送，WebMail 則透過 HTTP 在瀏覽器操作；WWW 由 URL（定址）、HTML（超文件標記）與 HTTP（Port 80 傳輸）構成，並以 RWD（HTML + CSS 網格）適應各種螢幕尺寸。\n4. VoIP 將語音數位化為封包傳輸，企業常透過 VoIP 閘道器達成「電話對電話」節費；雲端運算提供經濟與彈性租用優勢，依服務商管理範圍分為 IaaS、PaaS 與 SaaS 三種模式。\n5. 物聯網 (IoT) 核心為「物與物的溝通」，採感測層、網路層、雲端服務層與應用層四層架構；邊緣運算在資料進入雲端前先行即時處理以降低延遲，與雲端運算形成相輔相成的分散式架構而非取代關係。",
    "vi": "1. Internet bắt nguồn từ mạng chống đứt gãy ARPANET (1969) của quân đội Mỹ, dùng thống nhất bộ giao thức TCP/IP và phổ cập ra toàn cầu thông qua ISP cùng các đường trục chính (Backbone).\n2. FTP dùng TCP Port 21 (điều khiển) và Port 20 (dữ liệu chủ động); chế độ bị động (Passive FTP) để máy khách tự mở kết nối dữ liệu nhằm vượt qua tường lửa; còn P2P cho phép mỗi nút vừa làm máy khách vừa làm máy chủ và chia mảnh tệp tải từ nhiều nguồn.\n3. E-mail dùng SMTP để gửi/chuyển tiếp thư, POP3 để nhận thư, UA để đọc/soạn và MTA để chuyển thư, trong khi WebMail dùng HTTP trên trình duyệt; WWW dựa vào URL (định vị), HTML (đánh dấu) và HTTP (Port 80), kết hợp RWD (lưới HTML/CSS) để tự thích nghi kích thước màn hình.\n4. VoIP đóng gói thoại thành gói tin qua Internet và dùng VoIP Gateway cho mô hình Phone-to-Phone tiết kiệm cước; Điện toán đám mây mang lại hiệu quả kinh tế và co giãn linh hoạt qua 3 mô hình IaaS, PaaS và SaaS.\n5. IoT lấy 'giao tiếp giữa vật với vật' làm trọng tâm với kiến trúc 4 tầng (cảm biến, mạng, dịch vụ đám mây, ứng dụng); Điện toán biên xử lý tức thì gần nguồn dữ liệu để giảm trễ và luôn bổ trợ cho Điện toán đám mây chứ không thay thế."
  },
  "concepts": [
    {
      "id": "ch14-c01",
      "no": 1,
      "title": {
        "zh": "網際網路的架構與演進 (ARPANET、TCP/IP 與 ISP)",
        "vi": "Kiến trúc và lịch sử phát triển Internet (ARPANET, TCP/IP & ISP)"
      },
      "definition": {
        "zh": "網際網路 (Internet) 是由政府機構、學校、研究單位、軍事單位及民間企業所建構的多個網路，透過高速且穩定的骨幹線路 (Backbone) 相互連結而成的網際間 (Internetwork) 超大型網路，並統一採用 TCP/IP 通訊協定。",
        "vi": "Internet (網際網路) là một liên mạng (Internetwork) siêu lớn được hình thành từ việc kết nối các mạng của cơ quan chính phủ, trường học, viện nghiên cứu, quân đội và doanh nghiệp tư nhân thông qua các đường truyền trục chính (Backbone) tốc độ cao, ổn định và sử dụng thống nhất bộ giao thức TCP/IP (Transmission Control Protocol / Internet Protocol)."
      },
      "why": {
        "zh": "1960 年代美蘇冷戰期間，美國國防部為了確保戰爭爆發時若部分網路線路或設備損毀，其餘電腦仍能維持通訊，於是成立 ARPA 並於 1969 年在 UCLA 建置實驗性網路 ARPANET。早期僅限軍方、政府與學術研究單位使用，直到網際網路服務提供者 (ISP) 出現後，一般大眾與企業才得以連上網際網路。",
        "vi": "Trong thời kỳ Chiến tranh Lạnh thập niên 1960, Bộ Quốc phòng Hoa Kỳ thành lập ARPA (Advanced Research Projects Agency) và xây dựng mạng thử nghiệm ARPANET tại UCLA năm 1969 để đảm bảo các máy tính còn lại vẫn duy trì kết nối khi một số đường dây hoặc thiết bị bị phá hủy. Ban đầu mạng chỉ phục vụ quân sự và học thuật, cho đến khi Nhà cung cấp dịch vụ Internet (Internet Service Provider, ISP) ra đời mới giúp người dân phổ thông truy cập được Internet."
      },
      "content": {
        "zh": "• 網際網路的源起 (ARPANET)\n– 1960 年代美蘇冷戰背景下，美國國防部成立先進研究計畫署 (ARPA) 研發資訊處理與網路技術。\n– 1969 年第一個實驗性網路 ARPANET 正式出現於美國加州大學洛杉磯分校 (UCLA)，核心設計目標是即使部分線路或設備損毀，其他電腦仍能維持連線。\n– ARPANET 問世後不久，TELNET（遠程通訊網路協定）、FTP（檔案傳輸協定）與 E-mail（電子郵件）等三大應用服務相繼發展出來。\n• 網際網路的組成與通訊協定\n– 全球各地的政府、學術、軍事與企業網路透過快速、穩定的骨幹線路 (Backbone) 彼此互連，形成網際間 (Internetwork) 超大型網路。\n– 由於當年 ARPANET 採用 TCP/IP 通訊協定，沿用至今使整個網際網路皆以 TCP/IP 為核心協定。\n• 網際網路服務提供者 (ISP, Internet Service Provider)\n– ISP 先建立骨幹線路將自身與網際網路連接起來，再透過傳輸線路讓家庭或中小企業用戶經由 ISP 存取網際網路。\n– ISP 的出現使網際網路從研究與軍事機構普及至一般大眾，是促成網際網路興盛的重要關鍵。\n\n公式／規則／範例：\n▪ 1969 年：ARPANET 誕生於 UCLA；早期三大應用為 TELNET、FTP、E-mail。\n▪ 連線架構：家庭或工作場所電腦 → 傳輸線路 → ISP → 骨幹線路 → 網際網路。",
        "vi": "• Nguồn gốc của Internet (ARPANET)\n– Trong bối cảnh Chiến tranh Lạnh thập niên 1960, Bộ Quốc phòng Mỹ thành lập ARPA để nghiên cứu công nghệ xử lý thông tin và mạng.\n– Năm 1969, mạng thử nghiệm đầu tiên ARPANET chính thức xuất hiện tại Đại học UCLA (Univ. of California at Los Angeles) với mục tiêu chịu lỗi khi có chiến tranh (một phần đường dây hỏng vẫn liên lạc được).\n– Chỉ vài năm sau khi ARPANET ra đời, ba dịch vụ ứng dụng đầu tiên lần lượt phát triển gồm: Giao thức mạng viễn thông từ xa (TELNET), Giao thức truyền tệp (File Transfer Protocol, FTP) và Thư điện tử (Electronic Mail, E-mail).\n• Thành phần cấu tạo và giao thức truyền thông\n– Mạng của các tổ chức chính phủ, trường học, viện nghiên cứu, quân sự và doanh nghiệp được nối với nhau bằng các đường trục chính (Backbone) tốc độ cao và ổn định, tạo thành liên mạng (Internetwork).\n– Do ARPANET sử dụng bộ giao thức TCP/IP ngay từ đầu, toàn bộ Internet ngày nay vẫn kế thừa và sử dụng chuẩn TCP/IP.\n• Nhà cung cấp dịch vụ Internet (ISP – Internet Service Provider)\n– ISP xây dựng đường trục chính (Backbone) nối mình vào Internet, sau đó cung cấp đường truyền (Transmission Line) cho hộ gia đình hoặc doanh nghiệp vừa và nhỏ truy cập Internet.\n– Sự xuất hiện của ISP là nhân tố then chốt giúp mọi người đều có thể lên mạng, thúc đẩy Internet phát triển bùng nổ.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Năm 1969: ARPANET ra đời tại UCLA; 3 ứng dụng sơ khai gồm TELNET, FTP, E-mail.\n▪ Mô hình kết nối hộ gia đình/doanh nghiệp: Máy tính gia đình hoặc nơi làm việc → Đường truyền (Transmission Line) → ISP → Đường trục chính (Backbone) → Internet."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "發展階段",
              "建置主體與目的",
              "使用對象",
              "核心通訊協定與特色"
            ],
            "rows": [
              [
                "早期實驗網路 (ARPANET, 1969)",
                "美國國防部 ARPA 為軍事抗毀需求建置",
                "軍事單位、大學、研究機構",
                "採用 TCP/IP，強調部分線路損毀仍可連線"
              ],
              [
                "現代網際網路 (Internet)",
                "各國政府、企業與 ISP 透過骨幹線路互連",
                "透過 ISP 普及至一般家庭與所有大眾",
                "沿用 TCP/IP，承載 WWW、雲端與物聯網等多元應用"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Giai đoạn phát triển",
              "Đơn vị xây dựng & mục tiêu",
              "Đối tượng sử dụng",
              "Giao thức & đặc điểm cốt lõi"
            ],
            "rows": [
              [
                "Mạng thử nghiệm sơ khai (ARPANET, 1969)",
                "ARPA (Bộ Quốc phòng Mỹ) xây dựng cho mục tiêu chống đứt gãy trong chiến tranh",
                "Quân đội, trường đại học, viện nghiên cứu",
                "Sử dụng TCP/IP, chú trọng khả năng duy trì kết nối khi hỏng hóc cục bộ"
              ],
              [
                "Internet hiện đại (Internet)",
                "Chính phủ, doanh nghiệp và ISP kết nối qua đường trục chính (Backbone)",
                "Phổ cập tới mọi hộ gia đình và cá nhân thông qua ISP",
                "Kế thừa TCP/IP, vận hành WWW, điện toán đám mây (Cloud) và IoT"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch14-c02",
      "no": 2,
      "title": {
        "zh": "檔案傳輸協定 (FTP – 主動式與被動式運作)",
        "vi": "Giao thức truyền tệp (FTP – Chế độ Chủ động & Bị động)"
      },
      "definition": {
        "zh": "FTP (File Transfer Protocol，檔案傳輸協定) 是用於在網際網路上進行檔案上傳與下載的應用層協定，運作時會使用 Port 21 進行控制連線與 Port 20 進行資料連線。",
        "vi": "FTP (File Transfer Protocol) là giao thức tầng ứng dụng (Application Layer) dùng để tải lên và tải xuống tệp qua Internet, sử dụng cổng TCP Port 21 cho kết nối điều khiển (Control Connection) và TCP Port 20 cho kết nối dữ liệu (Data Connection)."
      },
      "why": {
        "zh": "早期網路需要一種標準化的機制在主機之間可靠地傳輸大量檔案。然而在傳統主動式 FTP 下，資料連線必須由伺服器主動連向用戶端；當用戶端位於防火牆後方時，外部連入的資料連線會被防火牆阻擋，因此才進一步發展出被動式 FTP。",
        "vi": "Thời kỳ đầu cần một chuẩn đáng tin cậy để truyền tải lượng lớn tệp tin giữa các máy chủ (Server) và máy khách (Client). Tuy nhiên ở chế độ FTP chủ động (Active FTP), máy chủ phải chủ động mở kết nối dữ liệu ngược về phía máy khách; nếu máy khách nằm sau tường lửa (Firewall), kết nối từ ngoài vào sẽ bị chặn, dẫn đến sự ra đời của FTP bị động (Passive FTP)."
      },
      "content": {
        "zh": "• FTP 的雙連線機制\n– FTP 在運作時會使用兩條 TCP 連線：一條負責傳輸控制指令（Port 21），另一條負責傳輸檔案資料（Port 20）。\n– 控制連線在整個 FTP 作業期間隨時保持暢通，直到結束 FTP 軟體才中斷；資料連線則在傳輸檔案時才臨時建立，傳完立即中斷。\n• 主動式 FTP (Active FTP)\n– FTP 伺服器持續偵測 Port 21，用戶端連向伺服器的 Port 21 建立控制連線。\n– 開始下載或傳輸檔案時，FTP 伺服器會使用 Port 20 主動連到用戶端指定的連接埠來建立資料連線。\n– 缺點：若用戶端受到防火牆保護而拒絕外部主動連入的請求，伺服器便無法建立資料連線。\n• 被動式 FTP (Passive FTP)\n– 用戶端與伺服器建立控制連線後，向伺服器要求進入被動模式。\n– FTP 伺服器分配一個專門用來傳送資料的連接埠，並透過控制連線將連接埠編號告知用戶端。\n– 用戶端收到指定的連接埠編號後，由用戶端主動連線到伺服器建立資料連線；由於兩條連線皆由用戶端連向伺服器，即使在防火牆內也能正常運作。\n\n公式／規則／範例：\n▪ FTP 伺服器保留連接埠：TCP Port 21（控制連線）、TCP Port 20（主動式資料連線）。\n▪ 判斷原則：主動/被動是相對於「伺服器是否主動建立資料連線」而言。",
        "vi": "• Cơ chế hai kết nối TCP của FTP\n– FTP sử dụng đồng thời 2 kết nối TCP: một kết nối điều khiển (Control Connection) qua Port 21 và một kết nối dữ liệu (Data Connection) qua Port 20.\n– Kết nối điều khiển (Port 21) luôn duy trì thông suốt trong suốt phiên làm việc; kết nối dữ liệu chỉ được tạo tạm thời khi truyền tệp và ngắt ngay sau khi truyền xong.\n• FTP chủ động (Active FTP)\n– Máy chủ FTP (FTP Server) lắng nghe ở Port 21 để máy khách (Client) kết nối thiết lập kênh điều khiển.\n– Khi tải tệp, máy chủ FTP dùng Port 20 chủ động kết nối tới cổng mà máy khách chỉ định để tạo kênh truyền dữ liệu.\n– Nhược điểm: Nếu máy khách được tường lửa (Firewall) bảo vệ và chặn yêu cầu kết nối từ bên ngoài vào, máy chủ không thể thiết lập kết nối dữ liệu.\n• FTP bị động (Passive FTP)\n– Sau khi thiết lập kết nối điều khiển (Port 21), máy khách gửi yêu cầu chuyển sang chế độ bị động (Passive Mode).\n– Máy chủ FTP cấp phát một cổng chuyên dùng để truyền dữ liệu và gửi số hiệu cổng này cho máy khách thông qua kênh điều khiển.\n– Máy khách nhận số cổng rồi tự chủ động kết nối tới máy chủ để mở kênh dữ liệu; vì cả hai kết nối đều do máy khách khởi tạo ra ngoài nên vẫn hoạt động bình thường sau tường lửa.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Cổng mặc định của máy chủ FTP: TCP Port 21 (kết nối điều khiển), TCP Port 20 (kết nối dữ liệu ở chế độ chủ động).\n▪ Quy tắc ghi nhớ: 'Chủ động' hay 'Bị động' xét theo vai trò của máy chủ (Server) khi thiết lập kết nối dữ liệu."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "主動式 FTP (Active FTP)",
              "被動式 FTP (Passive FTP)"
            ],
            "rows": [
              [
                "控制連線建立方",
                "用戶端連向伺服器 Port 21",
                "用戶端連向伺服器 Port 21"
              ],
              [
                "資料連線建立方",
                "伺服器使用 Port 20 主動連向用戶端",
                "用戶端主動連向伺服器指定的資料連接埠"
              ],
              [
                "用戶端防火牆影響",
                "容易被用戶端防火牆阻擋外部連入",
                "兩條連線皆由用戶端發起，可穿透用戶端防火牆"
              ],
              [
                "適用情境",
                "用戶端無嚴格連入防火牆限制時",
                "用戶端位於防火牆或 NAT 後方時（現代最常用）"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "FTP chủ động (Active FTP)",
              "FTP bị động (Passive FTP)"
            ],
            "rows": [
              [
                "Bên tạo kết nối điều khiển",
                "Máy khách (Client) nối tới Port 21 của máy chủ",
                "Máy khách (Client) nối tới Port 21 của máy chủ"
              ],
              [
                "Bên tạo kết nối dữ liệu",
                "Máy chủ dùng Port 20 chủ động nối về máy khách",
                "Máy khách chủ động nối tới cổng dữ liệu do máy chủ chỉ định"
              ],
              [
                "Ảnh hưởng của tường lửa (Firewall)",
                "Dễ bị tường lửa phía máy khách chặn kết nối vào",
                "Cả hai kênh đều do máy khách nối ra nên vượt qua tường lửa máy khách"
              ],
              [
                "Tình huống áp dụng",
                "Máy khách không bị tường lửa chặn chiều vào",
                "Máy khách nằm sau tường lửa hoặc NAT (phổ biến hiện nay)"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch14-c03",
      "no": 3,
      "title": {
        "zh": "點對點檔案交換技術 (P2P – Peer-to-Peer)",
        "vi": "Công nghệ chia sẻ tệp ngang hàng (P2P – Peer-to-Peer)"
      },
      "definition": {
        "zh": "P2P (Peer-to-Peer) 是一種讓所有使用者的電腦 (Peers) 同時扮演用戶端與伺服器角色的分散式網路架構，彼此直接分享資源並可同時從多個來源下載同一檔案的不同區塊。",
        "vi": "P2P (Peer-to-Peer) là kiến trúc mạng phân tán cho phép máy tính của mọi người dùng (gọi là các Peer) đồng thời đóng cả hai vai trò là máy khách (Client) và máy chủ (Server), chia sẻ trực tiếp tài nguyên và tải các phần của cùng một tệp từ nhiều nguồn khác nhau."
      },
      "why": {
        "zh": "傳統 FTP 採用集中式伺服器架構，所有使用者都必須向同一部伺服器下載檔案，頻寬與流量負荷集中於伺服器；為了分散下載負擔並加速大型檔案的散佈，因而發展出由用戶彼此共享與協作的 P2P 技術。",
        "vi": "Mô hình FTP truyền thống dồn toàn bộ tải băng thông và lưu lượng tải xuống lên một máy chủ tập trung. Để phân tán tải mạng và tăng tốc độ phát tán tệp dung lượng lớn, công nghệ P2P ra đời giúp người dùng chia sẻ trực tiếp với nhau theo cơ chế chia nhỏ tệp."
      },
      "content": {
        "zh": "• P2P 的運作原理與優勢\n– 使用者執行 P2P 軟體後，電腦可同時分享自己的檔案與下載他人提供的檔案。\n– P2P 會將檔案切割為多個固定大小的單元（例如 A1、A2、A3），任何電腦只要下載完其中一個單元，即使尚未下載完整檔案，也能立刻提供該單元給其他用戶下載。\n– 同一檔案的不同單元可同時從多個來源電腦下載，大幅加快下載與檔案散佈速度。\n– 實務上 P2P 架構常搭配目錄式的索引伺服器協助用戶端查詢檔案所在位置，但檔案本身並非由伺服器提供下載。\n• 法律與資訊安全問題\n– 著作權侵權：高效率傳輸導致未授權的音樂、影片等著作物容易透過 P2P 非法散佈，立法院於 2007 年 6 月三讀通過《著作權法》修正案，增訂「P2P 條款」以取締違法 P2P 平臺。\n– 機密外洩風險：若使用者不熟悉 P2P 軟體設定，可能誤將電腦內的私密或公務機密檔案公開分享給所有人下載。\n• P2P 的延伸應用與比特幣 (Bitcoin)\n– 即時通訊與分散式運算：早期 Skype 曾採用類 P2P 直接連線（現已轉為雲端架構）；大型研究計畫（尋找疾病基因、全球暖化、搜尋外星訊號）也透過全球用戶電腦進行分散式協同運算。\n– 數位貨幣比特幣：結合 P2P 網路與金鑰加密技術，無統一發行機構，總量上限為 2,100 萬枚（預計 2140 年生產完畢）；所有交易紀錄由眾多用戶共同保存而難以竄改，但因錢包具高匿名性而易被用於非法交易。\n\n公式／規則／範例：\n▪ 比特幣總量上限：2,100 萬枚，預計 2140 年全數「生產」完畢。\n▪ 切塊共享特性：甲可同時向乙下載 A1、向丙下載 A2；丙雖未下載完完整檔案，仍可分享已取得的單元。",
        "vi": "• Nguyên lý hoạt động và ưu thế của P2P\n– Khi chạy phần mềm P2P, mỗi máy tính (Peer) vừa có thể tải tệp từ người khác vừa chia sẻ tệp của mình cho cộng đồng.\n– Tệp tin được chia cắt thành nhiều đơn vị/mảnh kích thước cố định (ví dụ A1, A2, A3); ngay khi một máy tải xong dù chỉ một mảnh, máy đó đã có thể chia sẻ mảnh đó cho người khác mà không cần đợi tải hết toàn bộ tệp.\n– Một máy có thể tải đồng thời các mảnh khác nhau của cùng một tệp từ nhiều nguồn (Peers) khác nhau, giúp tăng tốc độ tải xuống.\n– Kiến trúc P2P thường vẫn có máy chủ đóng vai trò như 'danh bạ/mục lục' (Directory Server) để chỉ dẫn máy khách nối tới máy nào có tệp, chứ máy chủ không trực tiếp cung cấp tệp tải về.\n• Vấn đề pháp lý và an toàn thông tin (Security)\n– Vi phạm bản quyền (Copyright): Việc chia sẻ tệp lớn dễ dàng dẫn đến phát tán trái phép nhạc, phim bản quyền; tại Đài Loan năm 2007 đã thông qua điều khoản P2P ('P2P 條款') trong Luật Bản quyền để xử lý nền tảng vi phạm.\n– Rò rỉ dữ liệu mật: Người dùng không rành cấu hình phần mềm P2P có thể vô tình chia sẻ công khai thư mục chứa tài liệu cá nhân hoặc bí mật cơ quan/quân sự.\n• Ứng dụng mở rộng của P2P và Bitcoin\n– Gọi thoại và tính toán phân tán (Distributed Computing): Skype thời kỳ đầu dùng P2P kết nối trực tiếp (hiện chuyển sang dịch vụ đám mây); nhiều dự án khoa học lớn dùng máy tính toàn cầu tính toán phân tán (tìm gen bệnh, nghiên cứu nóng lên toàn cầu, tìm tín hiệu ngoài hành tinh).\n– Tiền kỹ thuật số Bitcoin: Kết hợp mạng P2P và mã hóa khóa (Key Encryption), không có cơ quan phát hành tập trung, tổng cung tối đa 21 triệu (2,100萬) Bitcoin (dự kiến khai thác hết vào năm 2140); sổ cái giao dịch lưu ở mọi người dùng nên khó bị sửa đổi, nhưng tính ẩn danh cao khiến nó dễ bị lợi dụng cho giao dịch bất hợp pháp.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Tổng cung tối đa của Bitcoin: 21 triệu đồng (2,100 萬枚), dự kiến hoàn tất sản xuất vào năm 2140.\n▪ Cơ chế chia mảnh: Máy A có thể tải mảnh A1 từ B và mảnh A2 từ C cùng lúc; dù C mới tải xong A1 vẫn có thể phát lại A1 cho máy khác."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "傳統 FTP（主從式）",
              "P2P（點對點）"
            ],
            "rows": [
              [
                "節點角色",
                "伺服器與用戶端角色分明",
                "每個節點 (Peer) 同時扮演用戶端與伺服器"
              ],
              [
                "檔案資料來源",
                "集中由 FTP 伺服器提供下載",
                "由網路上其他使用者電腦分散提供"
              ],
              [
                "下載機制",
                "通常從單一伺服器下載完整檔案",
                "將檔案切割成固定單元，可從多來源同時下載"
              ],
              [
                "目錄伺服器的角色",
                "伺服器直接儲存並傳送檔案",
                "僅負責記錄與告知哪台電腦擁有檔案，不提供檔案下載"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "FTP truyền thống (Client-Server)",
              "P2P (Mạng ngang hàng)"
            ],
            "rows": [
              [
                "Vai trò các nút",
                "Phân tách rõ Máy chủ (Server) và Máy khách (Client)",
                "Mỗi nút (Peer) vừa là Máy khách vừa là Máy chủ"
              ],
              [
                "Nguồn dữ liệu tệp",
                "Tải tập trung từ máy chủ FTP",
                "Tải phân tán từ máy tính của nhiều người dùng khác"
              ],
              [
                "Cơ chế tải tệp",
                "Thường tải trọn tệp từ một máy chủ",
                "Cắt tệp thành các mảnh cố định, tải song song từ nhiều nguồn"
              ],
              [
                "Vai trò máy chủ (nếu có)",
                "Lưu trữ và trực tiếp truyền tải tệp",
                "Chỉ làm danh mục chỉ đường nơi có tệp, không trực tiếp phát tệp"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch14-c04",
      "no": 4,
      "title": {
        "zh": "電子郵件系統與協定 (SMTP、POP3 與 WebMail)",
        "vi": "Hệ thống thư điện tử và giao thức (SMTP, POP3 & WebMail)"
      },
      "definition": {
        "zh": "電子郵件 (E-mail) 透過使用者代理程式 (UA) 與郵件傳送代理程式 (MTA) 協同運作，主要使用 SMTP 協定負責寄信與轉信、POP3 協定負責收信，並可透過 WebMail 經由 HTTP 網頁介面隨時存取信件。",
        "vi": "Thư điện tử (Electronic Mail, E-mail) vận hành dựa trên tác nhân người dùng (User Agent, UA) và tác nhân chuyển thư (Mail Transfer Agent, MTA), trong đó giao thức SMTP dùng để gửi/chuyển thư, POP3 dùng để nhận thư, còn WebMail cho phép đọc và gửi thư qua trình duyệt bằng giao thức HTTP."
      },
      "why": {
        "zh": "為了在非同步的情況下於網際網路傳遞商業與個人訊息，需要一套標準的寄送、轉送與儲存收取機制。然而傳統 POP3 需將郵件下載至特定電腦才能閱讀，使用者無法隨處檢視信件，因此催生了結合 HTTP 網頁伺服器的 WebMail 服務。",
        "vi": "Để trao đổi thư từ bất đồng bộ trên Internet cần các giao thức chuẩn hóa việc gửi, chuyển tiếp giữa các máy chủ và lưu trữ chờ người nhận lấy về. Tuy nhiên, việc dùng POP3 tải thư về máy cá nhân khiến người dùng bị ràng buộc vào một máy tính cố định; vì vậy WebMail ra đời kết hợp máy chủ web và HTTP giúp xử lý email trên mọi thiết bị có trình duyệt."
      },
      "content": {
        "zh": "• 電子郵件的系統元件與協定\n– UA (User Agent，使用者代理程式)：供使用者閱讀與編輯郵件的軟體，如 Windows Live Mail、Outlook。\n– MTA (Mail Transfer Agent，郵件傳送代理程式)：負責傳送 (Send)、接收 (Receive) 與轉送 (Relay / Forward) 郵件的伺服器程式。\n– SMTP (Simple Mail Transfer Protocol)：專門用來寄信與在 MTA 之間轉送信件的協定。\n– POP3 (Post Office Protocol - Version 3)：專門用來從郵件伺服器電子信箱（硬碟儲存空間）收信的協定。\n• 同主機與跨主機寄信流程\n– 同主機收發（小明寄給小華）：小明用 UA 以 SMTP 將信傳給 MTA1，MTA1 將郵件放入小華的電子信箱，小華再使用 UA 以 POP3 從 MTA1 取得郵件。\n– 跨主機轉信（小明寄給小威）：因小威屬於 MTA2，MTA1 收到信後須經由 SMTP 轉送給 MTA2，再由 MTA2 放入小威的信箱供其收取。\n• WebMail 的運作架構\n– 由網頁伺服器在後端透過 SMTP/POP3 與 MTA 溝通，負責傳送與接收郵件。\n– 在前端則透過 HTTP 協定將郵件操作介面呈現在使用者的網頁瀏覽器上。\n– 優點：只要使用具備瀏覽器的電腦、智慧型手機或平板電腦即可收發郵件，無須另外安裝郵件軟體。\n\n公式／規則／範例：\n▪ 每天全球電子郵件往來量：約 2,000 億封。\n▪ 跨伺服器寄信路徑：寄件者 UA --(SMTP)--> MTA1 --(SMTP 轉送)--> MTA2 --(POP3)--> 收件者 UA。",
        "vi": "• Các thành phần và giao thức cốt lõi của E-mail\n– UA (User Agent – Tác nhân người dùng): Phần mềm hỗ trợ soạn thảo và đọc thư như Windows Live Mail, Outlook.\n– MTA (Mail Transfer Agent – Tác nhân chuyển thư): Máy chủ đảm nhận việc gửi (Send), nhận (Receive) và chuyển tiếp (Relay / Forward) thư điện tử.\n– SMTP (Simple Mail Transfer Protocol): Giao thức chuyên dùng để gửi thư từ UA lên MTA và chuyển tiếp thư giữa các MTA.\n– POP3 (Post Office Protocol - Version 3): Giao thức thuần túy dùng để nhận/tải thư từ hộp thư (không gian ổ cứng trên máy chủ MTA) về UA.\n• Quy trình gửi nhận cùng máy chủ và khác máy chủ\n– Cùng máy chủ (Tiểu Minh gửi Tiểu Hoa): Tiểu Minh dùng UA gửi thư qua SMTP đến MTA1; MTA1 đặt thư vào hộp thư của Tiểu Hoa; Tiểu Hoa dùng UA kết nối qua POP3 tới MTA1 để lấy thư.\n– Khác máy chủ (Tiểu Minh gửi Tiểu Uy): Vì hộp thư Tiểu Uy nằm trên MTA2, MTA1 sau khi nhận thư phải chuyển tiếp (Forward/Relay) qua SMTP sang MTA2, rồi MTA2 mới đưa vào hộp thư Tiểu Uy.\n• Kiến trúc hoạt động của WebMail\n– Ở phía sau (Backend), máy chủ Web (Web Server) giao tiếp với MTA bằng SMTP/POP3 để gửi và nhận thư.\n– Ở phía người dùng (Frontend), máy chủ Web dùng giao thức HTTP cung cấp giao diện trang web cho trình duyệt thao tác.\n– Ưu điểm: Chỉ cần trình duyệt trên máy tính, điện thoại thông minh (Smartphone) hoặc máy tính bảng (Tablet) là có thể dùng email mà không cần cài phần mềm thư riêng.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Lưu lượng trung bình toàn cầu: khoảng 200 tỷ (2,000 億) email mỗi ngày.\n▪ Luồng gửi thư liên máy chủ: UA người gửi --(SMTP)--> MTA1 --(SMTP chuyển tiếp)--> MTA2 --(POP3)--> UA người nhận."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "協定 / 元件",
              "英文全名",
              "在電子郵件系統中的用途"
            ],
            "rows": [
              [
                "SMTP",
                "Simple Mail Transfer Protocol",
                "用於用戶端寄信至 MTA，以及 MTA 之間轉送郵件"
              ],
              [
                "POP3",
                "Post Office Protocol - Version 3",
                "純粹用於用戶端從 MTA 電子信箱收信下載"
              ],
              [
                "HTTP (於 WebMail)",
                "Hyper Text Transfer Protocol",
                "WebMail 讓使用者透過瀏覽器以 HTTP 閱讀與操作郵件"
              ],
              [
                "UA / MTA",
                "User Agent / Mail Transfer Agent",
                "UA 負責編輯與閱讀郵件；MTA 負責傳送、接收與轉送郵件"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Giao thức / Thành phần",
              "Tên đầy đủ tiếng Anh",
              "Chức năng trong hệ thống E-mail"
            ],
            "rows": [
              [
                "SMTP",
                "Simple Mail Transfer Protocol",
                "Gửi thư từ người dùng lên MTA và chuyển tiếp thư giữa các MTA"
              ],
              [
                "POP3",
                "Post Office Protocol - Version 3",
                "Thuần túy dùng để nhận/tải thư từ hộp thư trên MTA về máy khách"
              ],
              [
                "HTTP (trong WebMail)",
                "Hyper Text Transfer Protocol",
                "Cho phép người dùng đọc và thao tác email qua trình duyệt web"
              ],
              [
                "UA / MTA",
                "User Agent / Mail Transfer Agent",
                "UA giúp người dùng soạn và đọc thư; MTA chịu trách nhiệm gửi, nhận và chuyển tiếp thư"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch14-c05",
      "no": 5,
      "title": {
        "zh": "全球資訊網與核心三要素 (WWW、URL、HTML、HTTP)",
        "vi": "Mạng lưới toàn cầu và ba trụ cột (WWW, URL, HTML, HTTP)"
      },
      "definition": {
        "zh": "全球資訊網 (WWW, World Wide Web) 是以超文件 (Hyper Text Document) 連結分散於世界各地網路資源的資訊共享系統，其運作仰賴 URL 標示位址、HTML 編寫文件與連結，以及 HTTP 負責傳輸資源。",
        "vi": "Mạng lưới toàn cầu (World Wide Web, WWW) là hệ thống chia sẻ tài nguyên dựa trên siêu văn bản (Hyper Text Document) liên kết các tài liệu phân tán toàn cầu, vận hành dựa trên 3 yếu tố: URL định vị tài nguyên, HTML định dạng tài liệu/liên kết và HTTP truyền tải dữ liệu."
      },
      "why": {
        "zh": "1989 年 3 月以前，研究人員若要參考或引用他人報告中的圖表，必須親自前往圖書館或重新繪製，既費時且來源修改後無法同步更新。歐洲粒子物理實驗室 (CERN) 的伯納斯李 (Tim Berners-Lee) 為促成物理學者資源共享與分工合作，發明了 WWW 並放棄專利權。",
        "vi": "Trước tháng 3/1989, khi muốn tham khảo báo cáo hoặc biểu đồ của nhóm nghiên cứu khác, các nhà khoa học phải đến thư viện, sao chép thủ công hoặc vẽ lại, rất tốn công và không tự động cập nhật khi bản gốc thay đổi. Tim Berners-Lee tại CERN (European Laboratory for Particle Physics) đã phát minh ra WWW nhằm tạo không gian thông tin chung để chia sẻ tài nguyên, đồng thời từ bỏ bản quyền sáng chế giúp WWW phổ biến toàn cầu."
      },
      "content": {
        "zh": "• URL (Universal Resource Locator，統一資源定位器)\n– 俗稱網址 (Web Address)，用來標示資源在網路上的確切位址，由「傳輸協定」、「主機位址」、「Port 編號」與「路徑」組成。\n– 例如 http://www.flag.com.tw:80/index.asp：http:// 代表使用 HTTP 協定（若為 FTP 則為 ftp://）；www.flag.com.tw 透過 DNS 解析為 IP 位址；:80 為 HTTP 預設連接埠（可省略）；/index.asp 為根資料夾下的檔案路徑（若只填資料夾則預設開啟 index.html、index.php 或 index.asp）。\n• HTML (Hyper Text Markup Language，超文件標記語言)\n– 以成對的標籤編寫網頁內容與結構，稱之為 HTML 文件或網頁 (Web Page)。\n– 基本標籤：<html>...</html> 含括整份文件；<head>...</head> 放置文件表頭與屬性（如 big5 編碼）；<body>...</body> 放置實際呈現內容。\n– 內容標籤：<p>...</p> 表示文字段落、<img>...</img> 嵌入外部圖片資源、<a>...</a> 建立超連結指向其他網址。\n• HTTP (Hyper Text Transfer Protocol，超文件傳輸協定)\n– 瀏覽器（用戶端）與網頁伺服器溝通的語言，用於傳送文字、圖片、聲音與視訊等資料。\n– 網頁伺服器持續偵測指定連接埠（預設 TCP Port 80），用戶端先建立 TCP 連線後，以文字指令向伺服器請求指定路徑的檔案並於瀏覽器呈現結果。\n\n公式／規則／範例：\n▪ URL 結構：傳輸協定://主機位址:Port編號/路徑檔名（如 http://www.flag.com.tw:80/index.asp，Port 80 可省略）。\n▪ 歷史重點：1989 年 3 月由 CERN 的 Tim Berners-Lee 提出，動機為「資源分享」，並放棄專利。",
        "vi": "• URL (Universal Resource Locator – Bộ định vị tài nguyên thống nhất)\n– Thường gọi là địa chỉ Web (Web Address), gồm 4 phần: giao thức truyền tải, địa chỉ máy chủ, số cổng (Port) và đường dẫn (Path).\n– Ví dụ http://www.flag.com.tw:80/index.asp: 'http://' chỉ giao thức HTTP (hoặc 'ftp://' cho FTP); 'www.flag.com.tw' được dịch qua DNS thành địa chỉ IP; ':80' là cổng mặc định của HTTP (có thể lược bỏ); '/index.asp' là tệp ở thư mục gốc (nếu chỉ ghi thư mục sẽ lấy tệp mặc định như index.html, index.php, index.asp).\n• HTML (Hyper Text Markup Language – Ngôn ngữ đánh dấu siêu văn bản)\n– Dùng các cặp thẻ (Tags) để biên soạn tài liệu HTML hay còn gọi là trang web (Web Page).\n– Cấu trúc cơ bản: <html>...</html> bao toàn bộ tệp; <head>...</head> khai báo tiêu đề và thuộc tính như bảng mã ký tự (ví dụ big5); <body>...</body> chứa nội dung hiển thị.\n– Thẻ nội dung tiêu biểu: <p>...</p> (đoạn văn bản), <img>...</img> (nhúng hình ảnh từ URL), <a>...</a> (siêu liên kết – Hyperlink).\n• HTTP (Hyper Text Transfer Protocol – Giao thức truyền tải siêu văn bản)\n– Là ngôn ngữ giao tiếp dạng lệnh văn bản giữa trình duyệt (Browser) và máy chủ Web (Web Server) để truyền văn bản, hình ảnh, âm thanh, video.\n– Máy chủ Web lắng nghe mặc định ở cổng TCP Port 80; trình duyệt thiết lập kết nối TCP trước rồi gửi yêu cầu HTTP lấy tệp về hiển thị.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Cấu trúc URL: Giao thức://Địa chỉ máy chủ:Port/Đường dẫn (ví dụ http://www.flag.com.tw:80/index.asp; Port 80 mặc định có thể bỏ qua).\n▪ Dữ liệu lịch sử: Tháng 3/1989 tại CERN do Tim Berners-Lee đề xuất với động cơ ban đầu là 'chia sẻ tài nguyên' (資源分享)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "WWW 三大關鍵要素",
              "全名與中文譯名",
              "主要功能"
            ],
            "rows": [
              [
                "URL",
                "Universal Resource Locator（統一資源定位器）",
                "標示網路資源所在的協定、主機位置、Port 與檔案路徑"
              ],
              [
                "HTML",
                "Hyper Text Markup Language（超文件標記語言）",
                "利用成對標籤撰寫網頁內容、編碼屬性及資源超連結"
              ],
              [
                "HTTP",
                "Hyper Text Transfer Protocol（超文件傳輸協定）",
                "定義瀏覽器與網頁伺服器之間（預設 Port 80）以文字指令傳輸資源的規則"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Thành phần cốt lõi của WWW",
              "Tên đầy đủ tiếng Anh",
              "Vai trò chính"
            ],
            "rows": [
              [
                "URL",
                "Universal Resource Locator",
                "Định vị chính xác tài nguyên qua giao thức, tên miền, cổng Port và đường dẫn"
              ],
              [
                "HTML",
                "Hyper Text Markup Language",
                "Dùng cặp thẻ để soạn nội dung trang web, thuộc tính mã hóa và liên kết tới tài nguyên khác"
              ],
              [
                "HTTP",
                "Hyper Text Transfer Protocol",
                "Quy định cách trình duyệt và máy chủ Web (mặc định Port 80) trao đổi dữ liệu qua kết nối TCP"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch14-c06",
      "no": 6,
      "title": {
        "zh": "響應式網頁設計 (RWD – Responsive Web Design)",
        "vi": "Thiết kế web đáp ứng (RWD – Responsive Web Design)"
      },
      "definition": {
        "zh": "RWD（回應式／響應式網頁設計）是一種透過 HTML 與 CSS 網格設計，使同一份網頁版面能依據使用者裝置的螢幕尺寸大小自動調整排列方式的網頁開發技術。",
        "vi": "RWD (Responsive Web Design – Thiết kế web đáp ứng/tương thích) là phương pháp thiết kế sử dụng HTML và CSS dạng lưới linh hoạt để bố cục trang web tự động điều chỉnh theo kích thước màn hình thiết bị của người xem."
      },
      "why": {
        "zh": "隨著平板電腦與智慧型手機普及，傳統專為大型電腦螢幕設計的網頁在小螢幕上會出現版面錯亂與難以點選的問題。若為手機另外開發專用網頁或專用 App，會大幅增加開發與維護成本，因此 Ethan Marcotte 於 2011 年提出 RWD 以低成本提供單一網頁跨裝置瀏覽體驗。",
        "vi": "Khi người dùng chuyển sang lướt web trên máy tính bảng và điện thoại thông minh có màn hình nhỏ hơn nhiều so với máy tính để bàn, trang web bản PC bị vỡ bố cục và khó thao tác. Việc làm thêm bản web riêng cho di động hoặc viết ứng dụng (App) riêng làm tăng chi phí phát triển và bảo trì; vì vậy năm 2011 Ethan Marcotte đề xuất RWD để dùng một trang web duy nhất cho mọi thiết bị."
      },
      "content": {
        "zh": "• RWD 的運作表現\n– 開發人員只需維護一份網頁程式碼，網頁會依裝置螢幕寬度自動重排版面，使用者無須手動切換版本。\n– 以五個區塊為例：在電腦螢幕可呈現兩層並排；到平板螢幕縮減為三層排列；到更窄的手機螢幕則自動變成單欄五層垂直排列。\n• RWD 網格設計與核心技巧\n– 設計基礎必須熟悉 HTML 與 CSS，將網頁元素視為可浮動排列的方格 (Grid)。\n– 實務三大核心技巧包含流動網格 (Fluid Grid)、流動圖片 (Fluid Images) 與媒體查詢 (Media Query)，藉此依視窗尺寸動態調整排版與元件比例。\n\n公式／規則／範例：\n▪ 提出者與年份：2011 年由 Ethan Marcotte 提出。\n▪ 核心技術：以 HTML 與 CSS 為基礎，並非捨棄 HTML/CSS；三大技巧為 Fluid Grid、Fluid Images、Media Query。",
        "vi": "• Cách hoạt động của RWD\n– Nhà phát triển chỉ cần xây dựng một trang web duy nhất, bố cục sẽ tự động biến đổi theo chiều rộng màn hình mà người dùng không cần chuyển đổi thủ công.\n– Ví dụ với 5 khối nội dung: màn hình máy tính hiển thị 2 tầng ngang; màn hình máy tính bảng tự chuyển thành 3 tầng; màn hình điện thoại hẹp tự xếp thành 5 tầng dọc.\n• Thiết kế lưới (Grid) và kỹ thuật cốt lõi\n– RWD đòi hỏi nắm vững HTML và CSS (không phải loại bỏ HTML/CSS), xem các thành phần trang web như những ô lưới (Grid) trôi nổi có thể sắp xếp lại.\n– Ba kỹ thuật kinh điển của thiết kế RWD gồm: Lưới linh hoạt (Fluid Grid), Hình ảnh linh hoạt (Fluid Images) và Truy vấn phương tiện (Media Query).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Tác giả & năm ra đời: Ethan Marcotte, năm 2011.\n▪ Kỹ thuật đặc trưng: Xây dựng trên nền HTML và CSS; 3 kỹ thuật nền tảng là Fluid Grid, Fluid Images và Media Query."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "解決方案",
              "開發與維護成本",
              "使用者操作體驗"
            ],
            "rows": [
              [
                "獨立開發手機版網頁或專用 App",
                "高（須維護多套程式碼與版本）",
                "需切換網址或額外下載安裝 App"
              ],
              [
                "RWD 響應式網頁設計",
                "較低（只需開發並維護單一網頁）",
                "依電腦、平板、手機螢幕尺寸自動調整版面"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Giải pháp đa thiết bị",
              "Chi phí phát triển & bảo trì",
              "Trải nghiệm người dùng"
            ],
            "rows": [
              [
                "Làm trang web di động riêng hoặc App riêng",
                "Cao (phải phát triển và cập nhật nhiều phiên bản)",
                "Phải chuyển sang trang mobile hoặc cài đặt App"
              ],
              [
                "Thiết kế web đáp ứng (RWD)",
                "Thấp hơn (chỉ duy trì một mã nguồn HTML/CSS)",
                "Bố cục tự động co giãn và sắp xếp lại theo kích thước màn hình"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch14-c07",
      "no": 7,
      "title": {
        "zh": "網路語音通訊與遠端視訊 (VoIP 與 VoIP 閘道器)",
        "vi": "Thoại qua giao thức Internet và hội nghị video từ xa (VoIP & VoIP Gateway)"
      },
      "definition": {
        "zh": "VoIP (Voice over Internet Protocol) 是將傳統類比語音訊號數位化並封裝成封包，經由網際網路傳輸以進行低成本語音通話與遠端視訊會議的通訊技術。",
        "vi": "VoIP (Voice over Internet Protocol) là công nghệ số hóa tín hiệu giọng nói thành các gói tin (Packet) và truyền qua Internet thay cho mạng điện thoại truyền thống, đồng thời là nền tảng cho các ứng dụng họp video trực tuyến hiện đại."
      },
      "why": {
        "zh": "隨著數位傳輸技術普及，透過網際網路傳輸的成本遠低於傳統電信電路交換通話。為了降低長途與跨國通話費用，並讓一般使用者即使不使用電腦與耳麥也能直接以傳統電話透過網路通話，業界進一步發展出 VoIP 閘道器 (VoIP Gateway)。",
        "vi": "Nhờ công nghệ truyền dẫn số phát triển, chi phí truyền dữ liệu qua Internet rẻ hơn nhiều so với mạng viễn thông truyền thống. Tuy nhiên, việc phải bật máy tính, đeo tai nghe micro mới gọi được khá bất tiện với người dùng phổ thông; do đó các hãng đã chế tạo cổng chuyển đổi VoIP (VoIP Gateway) để gọi trực tiếp bằng điện thoại thông thường."
      },
      "content": {
        "zh": "• VoIP 的四種常見應用模式\n– 電腦對電腦 (PC-to-PC)：安裝 Skype 等軟體並登入帳號，透過耳機與麥克風免費交談，缺點是雙方都須使用電腦。\n– 行動裝置對行動裝置 (Mobile-to-Mobile)：在行動寬頻與智慧型手機上直接以 LINE、WeChat 或 Skype 等 App 進行免費網路通話。\n– 電腦對電話 (PC-to-Phone)：透過如 SkypeOut 等業者服務，將 VoIP 封包轉換為語音訊號撥打一般市話、手機或國際電話，須付費但比傳統電話便宜。\n– 電話對電話 (Phone-to-Phone)：兩端皆使用一般電話，藉由發送端與接收端的 VoIP 閘道器在語音訊號與 VoIP 封包之間進行轉換，跨國企業常用此方式大幅節省電話費。\n• VoIP 閘道器與現代遠端視訊\n– VoIP 閘道器 (VoIP Gateway) 是一部負責「語音訊號與 VoIP 封包之間轉換」的小型專用電腦，是企業級網路電話不可或缺的設備。\n– 隨著頻寬與技術提升，微軟 Teams、Google Meet、Zoom 與 LINE 等即時多人視訊會議，技術上仍沿用 VoIP 封包傳輸的概念，廣義上亦屬於 VoIP 應用。\n\n公式／規則／範例：\n▪ 電話對電話流程：發話端電話 → VoIP 閘道器（語音轉 VoIP 封包）→ 網際網路 → VoIP 閘道器（VoIP 封包轉語音）→ 受話端電話。",
        "vi": "• Bốn mô hình ứng dụng VoIP phổ biến\n– Máy tính tới Máy tính (PC-to-PC): Cài phần mềm như Skype, đăng nhập tài khoản và dùng tai nghe/micro nói chuyện miễn phí; nhược điểm là cả hai bên phải dùng máy tính.\n– Thiết bị di động tới Thiết bị di động (Mobile-to-Mobile): Dùng ứng dụng như LINE, WeChat, Skype trên điện thoại thông minh qua băng thông rộng di động.\n– Máy tính tới Điện thoại (PC-to-Phone): Tiêu biểu như SkypeOut, nhà cung cấp chuyển đổi gói tin VoIP thành tín hiệu thoại gửi tới số máy bàn, di động hoặc quốc tế (có thu phí nhưng rẻ hơn cước truyền thống).\n– Điện thoại tới Điện thoại (Phone-to-Phone): Hai đầu đều dùng điện thoại thường, thông qua VoIP Gateway ở hai phía để chuyển đổi giữa tín hiệu thoại và gói tin VoIP qua Internet; giúp doanh nghiệp đa quốc gia tiết kiệm đáng kể cước điện thoại.\n• VoIP Gateway và hội nghị video từ xa (Video Conferencing)\n– VoIP Gateway (Cổng chuyển đổi VoIP) là một máy tính cỡ nhỏ chuyên thực hiện việc chuyển đổi qua lại giữa tín hiệu thoại và gói tin VoIP.\n– Các công cụ họp video nhiều người như Microsoft Teams, Google Meet, Zoom hay LINE về mặt kỹ thuật vẫn kế thừa khái niệm truyền gói tin VoIP nên theo nghĩa rộng cũng thuộc ứng dụng VoIP.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Luồng Phone-to-Phone: Điện thoại gửi → VoIP Gateway (thoại → gói tin VoIP) → Internet → VoIP Gateway (gói tin VoIP → thoại) → Điện thoại nhận."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "VoIP 應用模式",
              "發送與接收設備",
              "轉換機制",
              "費用與便利性"
            ],
            "rows": [
              [
                "PC-to-PC",
                "電腦 ↔ 電腦（須耳機麥克風）",
                "軟體直接封裝傳送",
                "多數免費，但雙方皆須開電腦"
              ],
              [
                "Mobile-to-Mobile",
                "智慧型手機 App ↔ 手機 App",
                "比照 PC-to-PC 連線架構",
                "多數免費，依賴行動寬頻普及"
              ],
              [
                "PC-to-Phone",
                "電腦 → 一般市話 / 手機",
                "業者機房將 VoIP 封包轉為語音訊號",
                "須付通話費，但較傳統國際電話便宜"
              ],
              [
                "Phone-to-Phone",
                "傳統電話 ↔ 傳統電話",
                "兩端皆透過 VoIP 閘道器轉換",
                "操作同一般電話，跨國企業可節省可觀話費"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Mô hình VoIP",
              "Thiết bị hai đầu",
              "Cơ chế chuyển đổi",
              "Chi phí & đặc điểm"
            ],
            "rows": [
              [
                "PC-to-PC",
                "Máy tính ↔ Máy tính",
                "Phần mềm đóng gói truyền trực tiếp",
                "Đa số miễn phí, bất tiện vì phải bật máy tính"
              ],
              [
                "Mobile-to-Mobile",
                "Ứng dụng di động ↔ Ứng dụng di động",
                "Kiến trúc tương tự PC-to-PC",
                "Miễn phí qua Internet di động (LINE, WeChat, Skype)"
              ],
              [
                "PC-to-Phone",
                "Máy tính → Điện thoại bàn / Di động",
                "Hệ thống nhà cung cấp đổi gói VoIP sang tín hiệu thoại",
                "Trả phí thấp hơn cước điện thoại truyền thống"
              ],
              [
                "Phone-to-Phone",
                "Điện thoại ↔ Điện thoại",
                "Dùng VoIP Gateway ở hai đầu chuyển đổi tín hiệu",
                "Thao tác như gọi thường, doanh nghiệp tiết kiệm cước lớn"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch14-c08",
      "no": 8,
      "title": {
        "zh": "雲端運算與服務模式 (Cloud Computing – IaaS、PaaS、SaaS)",
        "vi": "Điện toán đám mây và các mô hình dịch vụ (Cloud Computing – IaaS, PaaS, SaaS)"
      },
      "definition": {
        "zh": "雲端運算 (Cloud Computing) 是將運算資源、儲存空間與應用程式置於網際網路（圖示常以雲朵代表）上，讓使用者只要能連線至 Internet 即可依需求存取並彈性租用所需運算服務的架構。",
        "vi": "Điện toán đám mây (Cloud Computing) là mô hình đưa toàn bộ tài nguyên tính toán, lưu trữ và dữ liệu lên Internet (thường vẽ biểu tượng đám mây – Cloud), cho phép người dùng sử dụng tài nguyên từ xa chỉ cần có kết nối Internet."
      },
      "why": {
        "zh": "企業若自行建置大型機房、購買高效能硬體與招募大量維運人力，成本極高；此外，面對運動賽事直播等突發性流量高峰，自購設備在平時會造成嚴重閒置浪費。雲端運算因此提供「經濟效益」與「彈性租用資源」兩大優勢。",
        "vi": "Doanh nghiệp tự đầu tư phần cứng, bảo trì máy chủ và thuê nhân sự vận hành tốn rất nhiều chi phí; hơn nữa khi gặp sự kiện đột biến (như phát sóng giải thể thao lớn), việc tự mua thiết bị cho lưu lượng đỉnh sẽ gây lãng phí nhàn rỗi vào ngày thường. Điện toán đám mây giải quyết bài toán này nhờ hiệu quả kinh tế và khả năng thuê tài nguyên co giãn linh hoạt."
      },
      "content": {
        "zh": "• 雲端運算的兩大優勢\n– 經濟效益：節省大量硬體建置、維修費用與龐大維運人力，讓企業專注於核心事業。\n– 彈性租用資源：遇重大事件或尖峰流量時可即時提升頻寬與運算等級，結束後再調回原本等級，避免硬體閒置。\n• 三大雲端服務模式\n– IaaS (Infrastructure as a Service，基礎架構即服務)：服務商透過虛擬化技術提供運算能力、儲存空間與網路環境等基礎建設；客戶自行管理作業系統、資料庫、伺服器軟體與應用程式（代表：Amazon AWS EC2、S3）。\n– PaaS (Platform as a Service，平台即服務)：服務商一併管理作業系統、資料庫、伺服器軟體與程式語言執行環境，租用戶只需專注開發與管理資料及應用程式（代表：Google App Engine、Microsoft Azure）。\n– SaaS (Software as a Service，軟體即服務)：透過瀏覽器直接使用雲端服務商提供的完整應用軟體，從底層網路到應用程式皆由服務商管理（代表：Gmail、Dropbox）。\n• XaaS (Everything as a Service，一切皆服務)\n– 隨雲端技術多樣化，衍生出 HaaS（硬體即服務）、DaaS（桌面即服務）、Storage as a Service (SaaS)、CaaS（通訊即服務）等各式服務模式。\n\n公式／規則／範例：\n▪ 租用戶自行管理範圍遞減：非雲端（全部 8 層） → IaaS（管理 OS 以上 5 層） → PaaS（管理資料與應用程式 2 層） → SaaS（全部交由服務商管理）。",
        "vi": "• Hai lợi ích chính của điện toán đám mây\n– Hiệu quả kinh tế (Economic Benefits): Tiết kiệm chi phí đầu tư, sửa chữa phần cứng và nhân lực vận hành để doanh nghiệp tập trung vào nghiệp vụ cốt lõi.\n– Thuê tài nguyên linh hoạt (Elastic Scaling): Dễ dàng nâng cấp băng thông và năng lực tính toán khi lưu lượng tăng đột biến rồi hạ xuống khi hết cao điểm.\n• Ba mô hình dịch vụ đám mây cốt lõi\n– IaaS (Infrastructure as a Service – Hạ tầng như một dịch vụ): Nhà cung cấp quản lý mạng, lưu trữ và năng lực tính toán ảo hóa; khách hàng tự quản lý hệ điều hành (OS), cơ sở dữ liệu (Database), máy chủ, dữ liệu và ứng dụng (ví dụ: Amazon AWS EC2, S3).\n– PaaS (Platform as a Service – Nền tảng như một dịch vụ): Nhà cung cấp quản lý từ hạ tầng đến OS, Database, phần mềm máy chủ và môi trường chạy ngôn ngữ lập trình; khách hàng chỉ tập trung phát triển ứng dụng và quản lý dữ liệu (ví dụ: Google App Engine, Microsoft Azure).\n– SaaS (Software as a Service – Phần mềm như một dịch vụ): Người dùng dùng trực tiếp phần mềm qua trình duyệt thay cho phần mềm cài đặt cục bộ; nhà cung cấp quản lý toàn bộ các tầng (ví dụ: Gmail, Dropbox).\n• Mở rộng thành XaaS (Everything as a Service)\n– Cùng với sự đa dạng hóa dịch vụ còn xuất hiện các khái niệm như HaaS (Hardware as a Service), DaaS (Desktop as a Service), Storage as a Service (SaaS), CaaS (Communications as a Service).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Phạm vi người thuê tự quản lý giảm dần: Không đám mây (tự quản lý cả 8 tầng) → IaaS (quản lý 5 tầng từ OS trở lên) → PaaS (quản lý Dữ liệu & Ứng dụng) → SaaS (nhà cung cấp quản lý toàn bộ)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "管理層級（由上至下）",
              "非雲端模式",
              "IaaS 模式",
              "PaaS 模式",
              "SaaS 模式"
            ],
            "rows": [
              [
                "應用程式 / 資料",
                "租用戶自行管理",
                "租用戶自行管理",
                "租用戶自行管理",
                "雲端服務商管理"
              ],
              [
                "伺服器 / 資料庫 / 作業系統",
                "租用戶自行管理",
                "租用戶自行管理",
                "雲端服務商管理",
                "雲端服務商管理"
              ],
              [
                "運算能力 / 儲存空間 / 網路",
                "租用戶自行管理",
                "雲端服務商管理",
                "雲端服務商管理",
                "雲端服務商管理"
              ],
              [
                "代表服務實例",
                "企業自建機房",
                "Amazon AWS EC2、S3",
                "Google App Engine、Azure",
                "Gmail、Dropbox"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Các tầng quản lý (từ trên xuống)",
              "Mô hình phi đám mây",
              "Mô hình IaaS",
              "Mô hình PaaS",
              "Mô hình SaaS"
            ],
            "rows": [
              [
                "Ứng dụng (Applications) / Dữ liệu (Data)",
                "Người dùng tự quản lý",
                "Người thuê tự quản lý",
                "Người thuê tự quản lý",
                "Nhà cung cấp đám mây quản lý"
              ],
              [
                "Máy chủ (Servers) / CSDL (Database) / Hệ điều hành (OS)",
                "Người dùng tự quản lý",
                "Người thuê tự quản lý",
                "Nhà cung cấp đám mây quản lý",
                "Nhà cung cấp đám mây quản lý"
              ],
              [
                "Năng lực tính toán / Lưu trữ / Mạng",
                "Người dùng tự quản lý",
                "Nhà cung cấp đám mây quản lý",
                "Nhà cung cấp đám mây quản lý",
                "Nhà cung cấp đám mây quản lý"
              ],
              [
                "Ví dụ tiêu biểu",
                "Phòng máy tự xây dựng",
                "Amazon AWS EC2, S3",
                "Google App Engine, Microsoft Azure",
                "Gmail, Dropbox"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch14-c09",
      "no": 9,
      "title": {
        "zh": "物聯網、智聯網與邊緣運算 (IoT、AIoT 與 Edge Computing)",
        "vi": "Internet vạn vật, AIoT và Điện toán biên (IoT, AIoT & Edge Computing)"
      },
      "definition": {
        "zh": "物聯網 (IoT) 強調「物與物的溝通」，由人訂定規則後讓具備感測與連網能力的裝置自行溝通與處理；為解決大量感測資料全部上傳雲端所造成的延遲與負荷，進一步結合於資料來源端附近先行即時運算的邊緣運算 (Edge Computing)。",
        "vi": "Internet vạn vật (IoT – Internet of Things) tập trung vào 'giao tiếp giữa vật với vật' (物與物的溝通) theo quy tắc con người đặt sẵn; còn Điện toán biên (Edge Computing) là mô hình xử lý dữ liệu ngay gần nguồn phát sinh (tại tầng cảm biến/tầng mạng IoT) trước khi đưa lên đám mây nhằm giảm độ trễ và giảm tải cho máy chủ đám mây."
      },
      "why": {
        "zh": "在傳統網際網路時代，每台電腦前都需要人來操作並下達指令；IoT 讓物件能自動協作（如智慧運輸、空氣盒子、智慧冰箱）。然而數以百億計的 IoT 感測器若將巨量資料全數送往雲端運算再回傳，會造成嚴重網路延遲與雲端伺服器過載，因此需要在靠近感測器的邊緣端先進行即時處理。",
        "vi": "Ở kỷ nguyên Internet truyền thống, mỗi máy tính cần có người ngồi trước điều khiển và ra lệnh; IoT giúp các thiết bị tự động giao tiếp và thực thi tác vụ. Tuy nhiên, nếu hàng chục tỷ thiết bị IoT gửi toàn bộ dữ liệu khổng lồ lên đám mây xử lý rồi mới phản hồi sẽ gây độ trễ lớn và quá tải máy chủ đám mây, nên cần điện toán biên xử lý tức thời ngay tại chỗ."
      },
      "content": {
        "zh": "• 物聯網 (IoT) 四層架構與應用實例\n– 感測層 (Sensing Layer)：藉由溫度、濕度、亮度、氣體、加速度、碰撞等感測器擷取資訊並解讀送至網路層。\n– 網路層 (Network Layer)：判斷下層傳來資訊應在本地採取動作（如濕度過高啟動除濕機），或透過 ADSL、光纖、LTE、3G 等管道送往雲端（如入侵警報送 110）。\n– 雲端服務層 (Cloud Service Layer)：提供搜尋引擎、網路硬碟、WebMail、社群網站與 SCADA 等雲端服務。\n– 應用層 (Application Layer)：涵蓋健康管理、居家照護、智能電網、醫療網路、環境監控；實例如高速公路 ITS 與資訊可變標誌 (CMS)、大台北公車動態資訊、RFID 智慧冰箱、工研院與訊舟合作的 EdiGreen 空氣盒子。\n• AIoT 智聯網與無線感測網路 (WSN)\n– AIoT（智聯網／智慧物聯網）：將人工智慧結合 IoT，大幅擴展感測能力（如網路攝影機升級人臉與車牌辨識、麥克風直接語音辨識），並減少工廠監控的人工介入。\n– WSN（無線感測網路）常採用網狀拓樸 (Mesh Topology) 使感測節點互相中繼無線傳輸資料，提升環境適應力與容錯能力。\n• 邊緣運算 (Edge Computing) 與邊緣節點分類\n– 定義：在物聯網網路層或盡量靠近資料來源端、資料尚未進入雲端前即先行處理的運算，可將反應時間從 1 秒縮短至 0.001 秒並減輕雲端負擔。\n– 邊緣裝置 (Edge Device)：整合運算晶片與感測器或智慧型機台，直接於第一線判斷動作（如玻璃切割檢測機台、NVIDIA Jetson Nano 70×45 mm 模組每秒可進行五千億次影像辨識運算）。\n– 邊緣伺服器 (Edge Server)：部署於生產線或倉庫現場的工業用 PC 或小型刀鋒伺服器，須耐受較差環境且 24 小時運作，即使網路中斷、沒有資料中心支援時仍須能獨立運作。\n• 邊緣運算的挑戰與與雲端之關係\n– 節點管理與資安挑戰：全球 IoT 裝置數量龐大（估計從 164 億個成長至 2025 年 300 多億個）且作業系統、處理器與連線方式異質多樣，遠端部署更新與防護（不在雲端 IDC 防火牆保護內）極具挑戰。\n– 定位關係：邊緣運算無法取代每秒執行數十兆次運算的雲端伺服器，兩者是「相輔相成」的分散式架構——高複雜、非即時工作交給雲端；單純、即時工作交由邊緣處理。\n\n公式／規則／範例：\n▪ 邊緣裝置反應時間改善實例：從 1 秒降至 0.001 秒。\n▪ 核心觀念：物聯網重點＝「物與物的溝通」；邊緣運算與雲端運算＝「相輔相成、互不取代」。",
        "vi": "• Kiến trúc 4 tầng và ứng dụng của IoT\n– Tầng cảm biến (Sensing Layer): Thu thập dữ liệu môi trường (nhiệt độ, độ ẩm, ánh sáng, khí gas, gia tốc, va chạm, tiệm cận...) qua các cảm biến (Sensor) rồi giải mã gửi lên tầng mạng.\n– Tầng mạng (Network Layer): Xử lý và quyết định hành động tại chỗ (ví dụ độ ẩm cao tự bật máy hút ẩm) hoặc truyền qua ADSL, cáp quang, LTE, 3G lên đám mây (ví dụ phát hiện xâm nhập báo về 110).\n– Tầng dịch vụ đám mây (Cloud Service Layer): Cung cấp công cụ tìm kiếm, lưu trữ đám mây, WebMail, mạng xã hội, SCADA.\n– Tầng ứng dụng (Application Layer): Quản lý sức khỏe, lưới điện thông minh, giám sát môi trường, giao thông thông minh (ITS & biển báo CMS cao tốc, xe buýt động Đài Bắc, tủ lạnh RFID, hộp đo không khí EdiGreen).\n• AIoT (Trí tuệ vạn vật) và Mạng cảm biến không dây (WSN)\n– AIoT (Artificial Intelligence of Things): Kết hợp AI với IoT giúp mở rộng năng lực cảm biến (camera nhận diện khuôn mặt/biển số, micro nhận diện giọng nói) và tự động hóa giám sát dây chuyền sản xuất.\n– Mạng cảm biến không dây (WSN – Wireless Sensor Network): Thường sử dụng tô-pô dạng lưới (Mesh Topology) để các nút cảm biến liên kết và truyền tiếp dữ liệu không dây với độ tin cậy cao.\n• Điện toán biên (Edge Computing) & Phân loại nút biên\n– Khái niệm: Xử lý dữ liệu ngay tại tầng mạng hoặc sát nguồn dữ liệu trước khi vào đám mây, giúp rút ngắn thời gian phản hồi (ví dụ từ 1 giây xuống còn 0,001 giây).\n– Thiết bị biên (Edge Device): Tích hợp chip xử lý với cảm biến hoặc máy móc thông minh ở tuyến đầu (ví dụ máy cắt kính kiểm tra lỗi, mô-đun NVIDIA Jetson Nano kích thước 70×45 mm đạt 500 tỷ phép tính nhận diện ảnh/giây).\n– Máy chủ biên (Edge Server): Máy tính công nghiệp hoặc máy chủ phiến cỡ nhỏ đặt ngay tại xưởng/kho bãi, chịu được môi trường khắc nghiệt, chạy 24/7 và vẫn phải vận hành độc lập được khi mất kết nối mạng tới trung tâm dữ liệu.\n• Thách thức của điện toán biên và mối quan hệ với đám mây\n– Quản lý và bảo mật nút biên (Edge Node): Số lượng thiết bị IoT rất lớn (ước tính 16,4 tỷ lên hơn 30 tỷ vào năm 2025) với hệ điều hành và vi xử lý đa dạng; lại nằm ngoài vùng bảo vệ tường lửa của trung tâm dữ liệu đám mây (IDC) nên khó quản trị và bảo mật.\n– Mối quan hệ bổ trợ: Điện toán biên KHÔNG thể thay thế điện toán đám mây; hai công nghệ bổ trợ lẫn nhau (tác vụ phức tạp, không cần tức thời giao cho đám mây; tác vụ đơn giản, cần phản hồi tức thì xử lý ngay tại biên).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Cải thiện độ trễ ở thiết bị biên: thời gian phản hồi giảm từ 1 giây xuống 0,001 giây.\n▪ Nguyên tắc trọng tâm: Trọng tâm IoT là 'giao tiếp giữa vật với vật' (物與物的溝通); Điện toán biên và Điện toán đám mây bổ trợ cho nhau chứ không thay thế nhau."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "邊緣運算 (Edge Computing)",
              "雲端運算 (Cloud Computing)"
            ],
            "rows": [
              [
                "運算位置",
                "靠近資料來源端（物聯網感測層／網路層）",
                "遠端網際網路資料中心 (IDC)"
              ],
              [
                "反應延遲時間",
                "極短（即時處理，可縮短至毫秒級如 0.001 秒）",
                "較長（需經網路上傳雲端運算後再回傳）"
              ],
              [
                "適合處理的任務",
                "相對單純、要求即時反應的工作",
                "高度複雜、大規模儲存與非即時性分析"
              ],
              [
                "斷線獨立運作能力",
                "邊緣節點（如邊緣伺服器）斷線時仍須獨立運作",
                "需依賴網路連線才能存取雲端資源"
              ],
              [
                "資安防護環境",
                "暴露於作業現場，不在雲端防火牆範圍內，防護難度高",
                "位於雲端資料中心，受防火牆等資安設施重重保護"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "Điện toán biên (Edge Computing)",
              "Điện toán đám mây (Cloud Computing)"
            ],
            "rows": [
              [
                "Vị trí xử lý",
                "Sát nguồn dữ liệu (tầng cảm biến / tầng mạng IoT)",
                "Trung tâm dữ liệu (IDC) từ xa trên Internet"
              ],
              [
                "Độ trễ phản hồi",
                "Rất thấp (xử lý tức thời ở mức mili-giây, vd 0,001 giây)",
                "Cao hơn (phải truyền dữ liệu lên đám mây rồi chờ phản hồi)"
              ],
              [
                "Loại tác vụ phù hợp",
                "Tác vụ đơn giản, yêu cầu phản ứng thời gian thực",
                "Tác vụ phức tạp cao, lưu trữ lớn, phân tích không đòi hỏi tức thì"
              ],
              [
                "Khả năng chạy khi mất mạng",
                "Nút biên (như Edge Server) phải tự hoạt động độc lập được khi đứt mạng",
                "Phụ thuộc kết nối mạng để truy cập tài nguyên đám mây"
              ],
              [
                "Môi trường bảo mật",
                "Nằm phân tán tại hiện trường, ngoài phạm vi tường lửa đám mây",
                "Đặt trong IDC được bảo vệ nhiều lớp bằng tường lửa"
              ]
            ]
          }
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "net-ch14-q001",
      "chapter": "ch14",
      "no": 1,
      "question": {
        "zh": "哪一個服務不屬於社群網路服務？",
        "vi": "哪一個服務不屬於社群網路服務？"
      },
      "options": [
        {
          "key": "A",
          "zh": "PTT",
          "vi": "PTT"
        },
        {
          "key": "B",
          "zh": "氣象局天氣預報",
          "vi": "氣象局天氣預報"
        },
        {
          "key": "C",
          "zh": "Facebook",
          "vi": "Facebook"
        },
        {
          "key": "D",
          "zh": "微博",
          "vi": "微博"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "PTT (批踢踢實業坊) là hệ thống diễn đàn BBS/cộng đồng trực tuyến lớn tại Đài Loan cho phép người dùng đăng bài và thảo luận tương tác.",
          "vi": "PTT (批踢踢實業坊) là hệ thống diễn đàn BBS/cộng đồng trực tuyến lớn tại Đài Loan cho phép người dùng đăng bài và thảo luận tương tác."
        },
        "B": {
          "zh": "「氣象局天氣預報」(Dự báo thời tiết của Cục Khí tượng) là dịch vụ cung cấp thông tin khí tượng một chiều, không phải dịch vụ mạng xã hội (Social Network Service) dùng để kết nối, trao đổi và tương tác cộng đồng giữa người dùng.",
          "vi": "「氣象局天氣預報」(Dự báo thời tiết của Cục Khí tượng) là dịch vụ cung cấp thông tin khí tượng một chiều, không phải dịch vụ mạng xã hội (Social Network Service) dùng để kết nối, trao đổi và tương tác cộng đồng giữa người dùng."
        },
        "C": {
          "zh": "Facebook là nền tảng mạng xã hội (Social Networking Site) phổ biến hàng đầu thế giới.",
          "vi": "Facebook là nền tảng mạng xã hội (Social Networking Site) phổ biến hàng đầu thế giới."
        },
        "D": {
          "zh": "微博 (Weibo) là nền tảng tiểu blog/mạng xã hội phổ biến để kết nối và chia sẻ thông tin.",
          "vi": "微博 (Weibo) là nền tảng tiểu blog/mạng xã hội phổ biến để kết nối và chia sẻ thông tin."
        }
      },
      "tip": {
        "zh": "Phân biệt dịch vụ thông tin công cộng một chiều (dự báo thời tiết) với các nền tảng tương tác cộng đồng (BBS, mạng xã hội).",
        "vi": "Phân biệt dịch vụ thông tin công cộng một chiều (dự báo thời tiết) với các nền tảng tương tác cộng đồng (BBS, mạng xã hội)."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 9: Tầng dịch vụ đám mây (雲端服務層) đề cập mạng xã hội (社群網站) là dịch vụ tương tác phổ biến trên Internet.",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 9: Tầng dịch vụ đám mây (雲端服務層) đề cập mạng xã hội (社群網站) là dịch vụ tương tác phổ biến trên Internet."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q002",
      "chapter": "ch14",
      "no": 2,
      "question": {
        "zh": "POP3 的主要用途是：",
        "vi": "POP3 的主要用途是："
      },
      "options": [
        {
          "key": "A",
          "zh": "收信",
          "vi": "收信"
        },
        {
          "key": "B",
          "zh": "寄信",
          "vi": "寄信"
        },
        {
          "key": "C",
          "zh": "轉信",
          "vi": "轉信"
        },
        {
          "key": "D",
          "zh": "掃毒",
          "vi": "掃毒"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 14-3-1 của giáo trình, POP3 (Post Office Protocol - Version 3) là giao thức chuyên dùng để nhận/tải thư (收信) từ hộp thư trên máy chủ MTA về phần mềm thư của người dùng (UA).",
          "vi": "Theo mục 14-3-1 của giáo trình, POP3 (Post Office Protocol - Version 3) là giao thức chuyên dùng để nhận/tải thư (收信) từ hộp thư trên máy chủ MTA về phần mềm thư của người dùng (UA)."
        },
        "B": {
          "zh": "寄信 (gửi thư) sử dụng giao thức SMTP (Simple Mail Transfer Protocol), không phải POP3.",
          "vi": "寄信 (gửi thư) sử dụng giao thức SMTP (Simple Mail Transfer Protocol), không phải POP3."
        },
        "C": {
          "zh": "轉信 (chuyển tiếp thư giữa các MTA) cũng sử dụng giao thức SMTP.",
          "vi": "轉信 (chuyển tiếp thư giữa các MTA) cũng sử dụng giao thức SMTP."
        },
        "D": {
          "zh": "掃毒 (quét virus) là chức năng của phần mềm bảo mật/diệt virus, không phải công dụng của giao thức POP3.",
          "vi": "掃毒 (quét virus) là chức năng của phần mềm bảo mật/diệt virus, không phải công dụng của giao thức POP3."
        }
      },
      "tip": {
        "zh": "Nhớ cặp đôi kinh điển của E-mail: SMTP = Gửi/Chuyển thư (Send/Forward), POP3 = Nhận thư (Receive).",
        "vi": "Nhớ cặp đôi kinh điển của E-mail: SMTP = Gửi/Chuyển thư (Send/Forward), POP3 = Nhận thư (Receive)."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 4: Hệ thống thư điện tử và giao thức (SMTP, POP3 & WebMail).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 4: Hệ thống thư điện tử và giao thức (SMTP, POP3 & WebMail)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q003",
      "chapter": "ch14",
      "no": 3,
      "question": {
        "zh": "以下關於 FTP 的說明何者錯誤？",
        "vi": "以下關於 FTP 的說明何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "主動式的 FTP 及使用戶端在防火牆內也可正常運作",
          "vi": "主動式的 FTP 及使用戶端在防火牆內也可正常運作"
        },
        {
          "key": "B",
          "zh": "FTP 伺服器會使用編號 21 的連接埠等待用戶端連線",
          "vi": "FTP 伺服器會使用編號 21 的連接埠等待用戶端連線"
        },
        {
          "key": "C",
          "zh": "被動式的 FTP 不論是控制連線或是資料連線都是由用戶端建立連線",
          "vi": "被動式的 FTP 不論是控制連線或是資料連線都是由用戶端建立連線"
        },
        {
          "key": "D",
          "zh": "用戶端可在建立控制連線後要求進入被動模式",
          "vi": "用戶端可在建立控制連線後要求進入被動模式"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Phát biểu A sai vì trong chế độ FTP chủ động (Active FTP), máy chủ FTP dùng Port 20 chủ động mở kết nối dữ liệu ngược về phía máy khách; khi máy khách nằm sau tường lửa (Firewall), tường lửa sẽ chặn kết nối từ bên ngoài vào khiến FTP chủ động không thể truyền dữ liệu. (Lưu ý: đề in nguyên văn chữ '及使用戶端' là lỗi chính tả của '即使用戶端').",
          "vi": "Phát biểu A sai vì trong chế độ FTP chủ động (Active FTP), máy chủ FTP dùng Port 20 chủ động mở kết nối dữ liệu ngược về phía máy khách; khi máy khách nằm sau tường lửa (Firewall), tường lửa sẽ chặn kết nối từ bên ngoài vào khiến FTP chủ động không thể truyền dữ liệu. (Lưu ý: đề in nguyên văn chữ '及使用戶端' là lỗi chính tả của '即使用戶端')."
        },
        "B": {
          "zh": "Đúng: Máy chủ FTP luôn lắng nghe tại Port 21 để chờ máy khách kết nối thiết lập kênh điều khiển.",
          "vi": "Đúng: Máy chủ FTP luôn lắng nghe tại Port 21 để chờ máy khách kết nối thiết lập kênh điều khiển."
        },
        "C": {
          "zh": "Đúng: Ở FTP bị động (Passive FTP), cả kết nối điều khiển (Port 21) và kết nối dữ liệu đều do máy khách chủ động mở tới máy chủ.",
          "vi": "Đúng: Ở FTP bị động (Passive FTP), cả kết nối điều khiển (Port 21) và kết nối dữ liệu đều do máy khách chủ động mở tới máy chủ."
        },
        "D": {
          "zh": "Đúng: Sau khi thiết lập kết nối điều khiển qua Port 21, máy khách có thể yêu cầu máy chủ chuyển sang chế độ bị động (Passive Mode).",
          "vi": "Đúng: Sau khi thiết lập kết nối điều khiển qua Port 21, máy khách có thể yêu cầu máy chủ chuyển sang chế độ bị động (Passive Mode)."
        }
      },
      "tip": {
        "zh": "Đề hỏi câu SAI: Active FTP bị chặn bởi tường lửa phía Client; chỉ Passive FTP mới hoạt động bình thường sau tường lửa Client.",
        "vi": "Đề hỏi câu SAI: Active FTP bị chặn bởi tường lửa phía Client; chỉ Passive FTP mới hoạt động bình thường sau tường lửa Client."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 2: Giao thức truyền tệp (FTP – Chế độ Chủ động & Bị động).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 2: Giao thức truyền tệp (FTP – Chế độ Chủ động & Bị động)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q004",
      "chapter": "ch14",
      "no": 4,
      "question": {
        "zh": "關於網際網路下列敘述何者錯誤？",
        "vi": "關於網際網路下列敘述何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "使用 TCP/IP 協定",
          "vi": "使用 TCP/IP 協定"
        },
        {
          "key": "B",
          "zh": "前身是 ARPANET 網路",
          "vi": "前身是 ARPANET 網路"
        },
        {
          "key": "C",
          "zh": "初期是由民間組織所建立，後來移交給學校管理",
          "vi": "初期是由民間組織所建立，後來移交給學校管理"
        },
        {
          "key": "D",
          "zh": "最初是為了軍事用途而建立",
          "vi": "最初是為了軍事用途而建立"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng: Internet kế thừa ARPANET và sử dụng thống nhất bộ giao thức TCP/IP.",
          "vi": "Đúng: Internet kế thừa ARPANET và sử dụng thống nhất bộ giao thức TCP/IP."
        },
        "B": {
          "zh": "Đúng: Tiền thân của Internet là mạng thử nghiệm ARPANET ra đời năm 1969 tại UCLA.",
          "vi": "Đúng: Tiền thân của Internet là mạng thử nghiệm ARPANET ra đời năm 1969 tại UCLA."
        },
        "C": {
          "zh": "Phát biểu C sai vì tiền thân của Internet là ARPANET (1969), được thành lập bởi cơ quan ARPA thuộc Bộ Quốc phòng Hoa Kỳ (quân đội chính phủ) cho mục đích quân sự thời Chiến tranh Lạnh, không phải do tổ chức dân sự/tư nhân (民間組織) xây dựng ban đầu.",
          "vi": "Phát biểu C sai vì tiền thân của Internet là ARPANET (1969), được thành lập bởi cơ quan ARPA thuộc Bộ Quốc phòng Hoa Kỳ (quân đội chính phủ) cho mục đích quân sự thời Chiến tranh Lạnh, không phải do tổ chức dân sự/tư nhân (民間組織) xây dựng ban đầu."
        },
        "D": {
          "zh": "Đúng: Mục tiêu ban đầu mang tính quân sự là vẫn duy trì liên lạc khi một phần mạng bị phá hủy trong chiến tranh.",
          "vi": "Đúng: Mục tiêu ban đầu mang tính quân sự là vẫn duy trì liên lạc khi một phần mạng bị phá hủy trong chiến tranh."
        }
      },
      "tip": {
        "zh": "ARPANET = Bộ Quốc phòng Mỹ (quân sự + học thuật), tuyệt đối không phải do tổ chức tư nhân/dân sự khởi lập.",
        "vi": "ARPANET = Bộ Quốc phòng Mỹ (quân sự + học thuật), tuyệt đối không phải do tổ chức tư nhân/dân sự khởi lập."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 1: Kiến trúc và lịch sử phát triển Internet (ARPANET, TCP/IP & ISP).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 1: Kiến trúc và lịch sử phát triển Internet (ARPANET, TCP/IP & ISP)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q005",
      "chapter": "ch14",
      "no": 5,
      "question": {
        "zh": "傳送電子郵件時應該使用以下哪一種協定？",
        "vi": "傳送電子郵件時應該使用以下哪一種協定？"
      },
      "options": [
        {
          "key": "A",
          "zh": "SMTP",
          "vi": "SMTP"
        },
        {
          "key": "B",
          "zh": "POP3",
          "vi": "POP3"
        },
        {
          "key": "C",
          "zh": "FTP",
          "vi": "FTP"
        },
        {
          "key": "D",
          "zh": "HTTP",
          "vi": "HTTP"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 14-3-1, SMTP (Simple Mail Transfer Protocol) là giao thức tiêu chuẩn dùng để gửi và chuyển tiếp thư điện tử (傳送電子郵件).",
          "vi": "Theo mục 14-3-1, SMTP (Simple Mail Transfer Protocol) là giao thức tiêu chuẩn dùng để gửi và chuyển tiếp thư điện tử (傳送電子郵件)."
        },
        "B": {
          "zh": "POP3 dùng để nhận/tải thư từ hộp thư máy chủ về, không dùng để gửi thư.",
          "vi": "POP3 dùng để nhận/tải thư từ hộp thư máy chủ về, không dùng để gửi thư."
        },
        "C": {
          "zh": "FTP (File Transfer Protocol) là giao thức truyền tải tệp tin.",
          "vi": "FTP (File Transfer Protocol) là giao thức truyền tải tệp tin."
        },
        "D": {
          "zh": "HTTP (Hyper Text Transfer Protocol) là giao thức truyền tải trang web trên WWW (WebMail chỉ dùng HTTP giữa trình duyệt và máy chủ web, còn truyền thư vẫn dùng SMTP).",
          "vi": "HTTP (Hyper Text Transfer Protocol) là giao thức truyền tải trang web trên WWW (WebMail chỉ dùng HTTP giữa trình duyệt và máy chủ web, còn truyền thư vẫn dùng SMTP)."
        }
      },
      "tip": {
        "zh": "Nhớ chữ S trong SMTP = Simple / Send (gửi thư).",
        "vi": "Nhớ chữ S trong SMTP = Simple / Send (gửi thư)."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 4: Hệ thống thư điện tử và giao thức (SMTP, POP3 & WebMail).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 4: Hệ thống thư điện tử và giao thức (SMTP, POP3 & WebMail)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q006",
      "chapter": "ch14",
      "no": 6,
      "question": {
        "zh": "發明 WWW 的最初動機是為了：",
        "vi": "發明 WWW 的最初動機是為了："
      },
      "options": [
        {
          "key": "A",
          "zh": "資訊保密",
          "vi": "資訊保密"
        },
        {
          "key": "B",
          "zh": "資源分享",
          "vi": "資源分享"
        },
        {
          "key": "C",
          "zh": "高速下載",
          "vi": "高速下載"
        },
        {
          "key": "D",
          "zh": "多媒體播放",
          "vi": "多媒體播放"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "資訊保密 (bảo mật thông tin) không phải mục tiêu khởi thủy của WWW; ngược lại WWW hướng đến không gian thông tin mở và chia sẻ chung.",
          "vi": "資訊保密 (bảo mật thông tin) không phải mục tiêu khởi thủy của WWW; ngược lại WWW hướng đến không gian thông tin mở và chia sẻ chung."
        },
        "B": {
          "zh": "Theo mục 14-4 và 14-4-1, Tim Berners-Lee tại CERN phát minh ra WWW năm 1989 với động cơ ban đầu là giúp các nhà nghiên cứu vật lý phân tán khắp thế giới có thể chia sẻ tài nguyên (資源分享) và phân công hợp tác hiệu quả thông qua siêu liên kết.",
          "vi": "Theo mục 14-4 và 14-4-1, Tim Berners-Lee tại CERN phát minh ra WWW năm 1989 với động cơ ban đầu là giúp các nhà nghiên cứu vật lý phân tán khắp thế giới có thể chia sẻ tài nguyên (資源分享) và phân công hợp tác hiệu quả thông qua siêu liên kết."
        },
        "C": {
          "zh": "高速下載 (tải xuống tốc độ cao) là ưu thế của công nghệ như P2P hay băng thông rộng, không phải động cơ tạo ra WWW.",
          "vi": "高速下載 (tải xuống tốc độ cao) là ưu thế của công nghệ như P2P hay băng thông rộng, không phải động cơ tạo ra WWW."
        },
        "D": {
          "zh": "多媒體播放 (phát đa phương tiện) chỉ xuất hiện khi web phát triển về sau, ban đầu CERN tập trung chia sẻ tài liệu và biểu đồ nghiên cứu.",
          "vi": "多媒體播放 (phát đa phương tiện) chỉ xuất hiện khi web phát triển về sau, ban đầu CERN tập trung chia sẻ tài liệu và biểu đồ nghiên cứu."
        }
      },
      "tip": {
        "zh": "Từ khóa gắn liền với Tim Berners-Lee và CERN khi tạo ra WWW là 「資源分享 / 資源共享」(chia sẻ tài nguyên).",
        "vi": "Từ khóa gắn liền với Tim Berners-Lee và CERN khi tạo ra WWW là 「資源分享 / 資源共享」(chia sẻ tài nguyên)."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 5: Mạng lưới toàn cầu và ba trụ cột (WWW, URL, HTML, HTTP).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 5: Mạng lưới toàn cầu và ba trụ cột (WWW, URL, HTML, HTTP)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q007",
      "chapter": "ch14",
      "no": 7,
      "question": {
        "zh": "哪一種上網方式的媒介不經電話線？",
        "vi": "哪一種上網方式的媒介不經電話線？"
      },
      "options": [
        {
          "key": "A",
          "zh": "撥接",
          "vi": "撥接"
        },
        {
          "key": "B",
          "zh": "ADSL",
          "vi": "ADSL"
        },
        {
          "key": "C",
          "zh": "纜線數據機",
          "vi": "纜線數據機"
        },
        {
          "key": "D",
          "zh": "FTTC",
          "vi": "FTTC"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "撥接 (Dial-up) sử dụng modem quay số trực tiếp trên đường dây điện thoại truyền thống.",
          "vi": "撥接 (Dial-up) sử dụng modem quay số trực tiếp trên đường dây điện thoại truyền thống."
        },
        "B": {
          "zh": "ADSL (Asymmetric Digital Subscriber Line) truyền dữ liệu băng thông rộng trên chính đường dây điện thoại đồng sẵn có.",
          "vi": "ADSL (Asymmetric Digital Subscriber Line) truyền dữ liệu băng thông rộng trên chính đường dây điện thoại đồng sẵn có."
        },
        "C": {
          "zh": "「纜線數據機」(Cable Modem) sử dụng đường dây cáp đồng trục của truyền hình cáp (有線電視同軸電纜) để truy cập Internet chứ không đi qua đường dây điện thoại (電話線).",
          "vi": "「纜線數據機」(Cable Modem) sử dụng đường dây cáp đồng trục của truyền hình cáp (有線電視同軸電纜) để truy cập Internet chứ không đi qua đường dây điện thoại (電話線)."
        },
        "D": {
          "zh": "FTTC (Fiber To The Curb) đưa cáp quang tới tủ ngoài đường phố, đoạn cuối vào hộ gia đình thường vẫn tận dụng đường dây điện thoại/cáp đồng sẵn có.",
          "vi": "FTTC (Fiber To The Curb) đưa cáp quang tới tủ ngoài đường phố, đoạn cuối vào hộ gia đình thường vẫn tận dụng đường dây điện thoại/cáp đồng sẵn có."
        }
      },
      "tip": {
        "zh": "Cable Modem (纜線數據機) đi qua mạng truyền hình cáp, còn Dial-up và ADSL đi qua đường dây điện thoại.",
        "vi": "Cable Modem (纜線數據機) đi qua mạng truyền hình cáp, còn Dial-up và ADSL đi qua đường dây điện thoại."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 1: ISP & đường truyền truy cập (kết hợp kiến thức đường truyền truy cập Internet).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 1: ISP & đường truyền truy cập (kết hợp kiến thức đường truyền truy cập Internet)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q008",
      "chapter": "ch14",
      "no": 8,
      "question": {
        "zh": "透過瀏覽器使用雲端服務商提供的軟體，這種服務模式稱為？",
        "vi": "透過瀏覽器使用雲端服務商提供的軟體，這種服務模式稱為？"
      },
      "options": [
        {
          "key": "A",
          "zh": "SaaS",
          "vi": "SaaS"
        },
        {
          "key": "B",
          "zh": "PaaS",
          "vi": "PaaS"
        },
        {
          "key": "C",
          "zh": "IaaS",
          "vi": "IaaS"
        },
        {
          "key": "D",
          "zh": "BaaS",
          "vi": "BaaS"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 14-6, SaaS (Software as a Service – Phần mềm như một dịch vụ) là mô hình người dùng sử dụng phần mềm do nhà cung cấp đám mây vận hành thông qua trình duyệt (瀏覽器) thay cho ứng dụng cài trên máy cục bộ (như Gmail, Dropbox).",
          "vi": "Theo mục 14-6, SaaS (Software as a Service – Phần mềm như một dịch vụ) là mô hình người dùng sử dụng phần mềm do nhà cung cấp đám mây vận hành thông qua trình duyệt (瀏覽器) thay cho ứng dụng cài trên máy cục bộ (như Gmail, Dropbox)."
        },
        "B": {
          "zh": "PaaS (Platform as a Service) cung cấp nền tảng hệ điều hành, cơ sở dữ liệu và môi trường chạy để khách hàng phát triển ứng dụng.",
          "vi": "PaaS (Platform as a Service) cung cấp nền tảng hệ điều hành, cơ sở dữ liệu và môi trường chạy để khách hàng phát triển ứng dụng."
        },
        "C": {
          "zh": "IaaS (Infrastructure as a Service) cung cấp hạ tầng phần cứng ảo hóa như máy ảo, lưu trữ và mạng.",
          "vi": "IaaS (Infrastructure as a Service) cung cấp hạ tầng phần cứng ảo hóa như máy ảo, lưu trữ và mạng."
        },
        "D": {
          "zh": "BaaS (Backend as a Service) không phải một trong 3 mô hình đám mây cơ bản (IaaS, PaaS, SaaS) được định nghĩa trong chương này.",
          "vi": "BaaS (Backend as a Service) không phải một trong 3 mô hình đám mây cơ bản (IaaS, PaaS, SaaS) được định nghĩa trong chương này."
        }
      },
      "tip": {
        "zh": "Thấy '透過瀏覽器使用軟體' (dùng phần mềm qua trình duyệt) → chọn ngay SaaS (Software as a Service).",
        "vi": "Thấy '透過瀏覽器使用軟體' (dùng phần mềm qua trình duyệt) → chọn ngay SaaS (Software as a Service)."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 8: Điện toán đám mây và các mô hình dịch vụ (Cloud Computing – IaaS, PaaS, SaaS).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 8: Điện toán đám mây và các mô hình dịch vụ (Cloud Computing – IaaS, PaaS, SaaS)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q009",
      "chapter": "ch14",
      "no": 9,
      "question": {
        "zh": "WebMail 使用以下哪一種協定閱讀電子郵件？",
        "vi": "WebMail 使用以下哪一種協定閱讀電子郵件？"
      },
      "options": [
        {
          "key": "A",
          "zh": "SMTP",
          "vi": "SMTP"
        },
        {
          "key": "B",
          "zh": "POP3",
          "vi": "POP3"
        },
        {
          "key": "C",
          "zh": "FTP",
          "vi": "FTP"
        },
        {
          "key": "D",
          "zh": "HTTP",
          "vi": "HTTP"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "SMTP dùng để gửi/chuyển tiếp thư giữa UA và MTA hoặc giữa các MTA, không phải giao thức trình duyệt dùng để hiển thị WebMail.",
          "vi": "SMTP dùng để gửi/chuyển tiếp thư giữa UA và MTA hoặc giữa các MTA, không phải giao thức trình duyệt dùng để hiển thị WebMail."
        },
        "B": {
          "zh": "POP3 dùng cho phần mềm thư cục bộ (như Outlook) tải thư trực tiếp từ MTA về máy, không phải giao thức duyệt WebMail.",
          "vi": "POP3 dùng cho phần mềm thư cục bộ (như Outlook) tải thư trực tiếp từ MTA về máy, không phải giao thức duyệt WebMail."
        },
        "C": {
          "zh": "FTP là giao thức truyền tải tệp tin, không liên quan đến việc đọc thư trên WebMail.",
          "vi": "FTP là giao thức truyền tải tệp tin, không liên quan đến việc đọc thư trên WebMail."
        },
        "D": {
          "zh": "Theo mục 14-3-2 và Hình 14-10, WebMail sử dụng máy chủ Web giao tiếp với MTA ở phía sau, còn phía người dùng tương tác qua trình duyệt bằng giao thức HTTP để đọc và thao tác thư điện tử.",
          "vi": "Theo mục 14-3-2 và Hình 14-10, WebMail sử dụng máy chủ Web giao tiếp với MTA ở phía sau, còn phía người dùng tương tác qua trình duyệt bằng giao thức HTTP để đọc và thao tác thư điện tử."
        }
      },
      "tip": {
        "zh": "WebMail = Web + Mail → giao tiếp với trình duyệt của người dùng chắc chắn dùng HTTP.",
        "vi": "WebMail = Web + Mail → giao tiếp với trình duyệt của người dùng chắc chắn dùng HTTP."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 4: Hệ thống thư điện tử và giao thức (WebMail).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 4: Hệ thống thư điện tử và giao thức (WebMail)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q010",
      "chapter": "ch14",
      "no": 10,
      "question": {
        "zh": "瀏覽網頁時使用以下哪一種協定？",
        "vi": "瀏覽網頁時使用以下哪一種協定？"
      },
      "options": [
        {
          "key": "A",
          "zh": "SMTP",
          "vi": "SMTP"
        },
        {
          "key": "B",
          "zh": "POP3",
          "vi": "POP3"
        },
        {
          "key": "C",
          "zh": "FTP",
          "vi": "FTP"
        },
        {
          "key": "D",
          "zh": "HTTP",
          "vi": "HTTP"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "SMTP là giao thức dùng để gửi và chuyển tiếp thư điện tử.",
          "vi": "SMTP là giao thức dùng để gửi và chuyển tiếp thư điện tử."
        },
        "B": {
          "zh": "POP3 là giao thức dùng để nhận/tải thư điện tử về máy khách.",
          "vi": "POP3 là giao thức dùng để nhận/tải thư điện tử về máy khách."
        },
        "C": {
          "zh": "FTP là giao thức chuyên dùng để truyền tải tệp tin.",
          "vi": "FTP là giao thức chuyên dùng để truyền tải tệp tin."
        },
        "D": {
          "zh": "Theo mục 14-4-2, HTTP (Hyper Text Transfer Protocol) là giao thức giao tiếp giữa trình duyệt và máy chủ Web để tải và hiển thị nội dung trang web.",
          "vi": "Theo mục 14-4-2, HTTP (Hyper Text Transfer Protocol) là giao thức giao tiếp giữa trình duyệt và máy chủ Web để tải và hiển thị nội dung trang web."
        }
      },
      "tip": {
        "zh": "Duyệt web (瀏覽網頁) luôn gắn liền với HTTP (hoặc HTTPS).",
        "vi": "Duyệt web (瀏覽網頁) luôn gắn liền với HTTP (hoặc HTTPS)."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 5: Mạng lưới toàn cầu và ba trụ cột (WWW, URL, HTML, HTTP).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 5: Mạng lưới toàn cầu và ba trụ cột (WWW, URL, HTML, HTTP)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q011",
      "chapter": "ch14",
      "no": 11,
      "question": {
        "zh": "FTP 使用哪幾個連接埠？",
        "vi": "FTP 使用哪幾個連接埠？"
      },
      "options": [
        {
          "key": "A",
          "zh": "TCP 80",
          "vi": "TCP 80"
        },
        {
          "key": "B",
          "zh": "TCP 20、21",
          "vi": "TCP 20、21"
        },
        {
          "key": "C",
          "zh": "TCP 25、26",
          "vi": "TCP 25、26"
        },
        {
          "key": "D",
          "zh": "UDP 20、21",
          "vi": "UDP 20、21"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "TCP 80 là cổng mặc định của giao thức HTTP (dịch vụ Web), không phải FTP.",
          "vi": "TCP 80 là cổng mặc định của giao thức HTTP (dịch vụ Web), không phải FTP."
        },
        "B": {
          "zh": "Theo mục 14-2-1, FTP sử dụng 2 kết nối TCP: Port 21 cho kết nối điều khiển (Control Connection) và Port 20 cho kết nối dữ liệu (Data Connection).",
          "vi": "Theo mục 14-2-1, FTP sử dụng 2 kết nối TCP: Port 21 cho kết nối điều khiển (Control Connection) và Port 20 cho kết nối dữ liệu (Data Connection)."
        },
        "C": {
          "zh": "TCP 25 là cổng chuẩn của SMTP; Port 26 không phải cổng chuẩn của FTP.",
          "vi": "TCP 25 là cổng chuẩn của SMTP; Port 26 không phải cổng chuẩn của FTP."
        },
        "D": {
          "zh": "FTP cần truyền tải tệp tin tin cậy nên chạy trên TCP, không dùng giao thức không kết nối UDP.",
          "vi": "FTP cần truyền tải tệp tin tin cậy nên chạy trên TCP, không dùng giao thức không kết nối UDP."
        }
      },
      "tip": {
        "zh": "Cẩn thận bẫy giao thức tầng vận chuyển: FTP là TCP 20, 21 (không phải UDP 20, 21).",
        "vi": "Cẩn thận bẫy giao thức tầng vận chuyển: FTP là TCP 20, 21 (không phải UDP 20, 21)."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 2: Giao thức truyền tệp (FTP – Chế độ Chủ động & Bị động).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 2: Giao thức truyền tệp (FTP – Chế độ Chủ động & Bị động)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q012",
      "chapter": "ch14",
      "no": 12,
      "question": {
        "zh": "被動式 FTP 表示：",
        "vi": "被動式 FTP 表示："
      },
      "options": [
        {
          "key": "A",
          "zh": "伺服器主動與用戶端建立控制連線",
          "vi": "伺服器主動與用戶端建立控制連線"
        },
        {
          "key": "B",
          "zh": "用戶端主動與伺服器建立資料連線",
          "vi": "用戶端主動與伺服器建立資料連線"
        },
        {
          "key": "C",
          "zh": "伺服器主動與用戶端建立資料連線",
          "vi": "伺服器主動與用戶端建立資料連線"
        },
        {
          "key": "D",
          "zh": "用戶端主動與伺服器建立控制連線",
          "vi": "用戶端主動與伺服器建立控制連線"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Sai: Trong cả FTP chủ động lẫn bị động, kết nối điều khiển luôn do máy khách mở tới Port 21 của máy chủ, không phải máy chủ mở tới máy khách.",
          "vi": "Sai: Trong cả FTP chủ động lẫn bị động, kết nối điều khiển luôn do máy khách mở tới Port 21 của máy chủ, không phải máy chủ mở tới máy khách."
        },
        "B": {
          "zh": "Điểm đặc trưng phân biệt FTP bị động (Passive FTP) với FTP chủ động là ở kết nối dữ liệu: máy chủ cấp cổng và báo qua kênh điều khiển, sau đó máy khách chủ động kết nối tới máy chủ để thiết lập kênh dữ liệu (用戶端主動與伺服器建立資料連線).",
          "vi": "Điểm đặc trưng phân biệt FTP bị động (Passive FTP) với FTP chủ động là ở kết nối dữ liệu: máy chủ cấp cổng và báo qua kênh điều khiển, sau đó máy khách chủ động kết nối tới máy chủ để thiết lập kênh dữ liệu (用戶端主動與伺服器建立資料連線)."
        },
        "C": {
          "zh": "Sai: Máy chủ chủ động mở kết nối dữ liệu về phía máy khách là đặc trưng của FTP chủ động (Active FTP).",
          "vi": "Sai: Máy chủ chủ động mở kết nối dữ liệu về phía máy khách là đặc trưng của FTP chủ động (Active FTP)."
        },
        "D": {
          "zh": "Không phải điểm phân biệt của chế độ bị động: Máy khách mở kết nối điều khiển xảy ra ở cả FTP chủ động và bị động.",
          "vi": "Không phải điểm phân biệt của chế độ bị động: Máy khách mở kết nối điều khiển xảy ra ở cả FTP chủ động và bị động."
        }
      },
      "tip": {
        "zh": "Phân biệt Active vs Passive FTP bằng kết nối DỮ LIỆU (資料連線): Active = Server nối về Client; Passive = Client nối lên Server.",
        "vi": "Phân biệt Active vs Passive FTP bằng kết nối DỮ LIỆU (資料連線): Active = Server nối về Client; Passive = Client nối lên Server."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 2: Giao thức truyền tệp (FTP – Chế độ Chủ động & Bị động).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 2: Giao thức truyền tệp (FTP – Chế độ Chủ động & Bị động)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q013",
      "chapter": "ch14",
      "no": 13,
      "question": {
        "zh": "以下對於各協定的敘述何者有誤？",
        "vi": "以下對於各協定的敘述何者有誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "POP3 協定純粹是用來收信",
          "vi": "POP3 協定純粹是用來收信"
        },
        {
          "key": "B",
          "zh": "SMTP 協定可用來寄信",
          "vi": "SMTP 協定可用來寄信"
        },
        {
          "key": "C",
          "zh": "FTP 不只是協定，現在也已成為『檔案傳輸服務』的代名詞",
          "vi": "FTP 不只是協定，現在也已成為『檔案傳輸服務』的代名詞"
        },
        {
          "key": "D",
          "zh": "Java 語言也是HTTP 協定中的一部份",
          "vi": "Java 語言也是HTTP 協定中的一部份"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng: POP3 chuyên dùng để nhận/tải thư từ hộp thư trên máy chủ về máy khách.",
          "vi": "Đúng: POP3 chuyên dùng để nhận/tải thư từ hộp thư trên máy chủ về máy khách."
        },
        "B": {
          "zh": "Đúng: SMTP là giao thức chuyên dùng để gửi và chuyển tiếp thư điện tử.",
          "vi": "Đúng: SMTP là giao thức chuyên dùng để gửi và chuyển tiếp thư điện tử."
        },
        "C": {
          "zh": "Đúng: FTP vừa là tên giao thức (File Transfer Protocol), vừa thường được gọi chung để chỉ dịch vụ truyền tải tệp.",
          "vi": "Đúng: FTP vừa là tên giao thức (File Transfer Protocol), vừa thường được gọi chung để chỉ dịch vụ truyền tải tệp."
        },
        "D": {
          "zh": "Phát biểu D sai vì Java là một ngôn ngữ lập trình hướng đối tượng, hoàn toàn không phải một phần của giao thức truyền tải siêu văn bản HTTP (Hyper Text Transfer Protocol).",
          "vi": "Phát biểu D sai vì Java là một ngôn ngữ lập trình hướng đối tượng, hoàn toàn không phải một phần của giao thức truyền tải siêu văn bản HTTP (Hyper Text Transfer Protocol)."
        }
      },
      "tip": {
        "zh": "HTTP là giao thức truyền văn bản/tài nguyên trên Web, không bao gồm ngôn ngữ lập trình như Java.",
        "vi": "HTTP là giao thức truyền văn bản/tài nguyên trên Web, không bao gồm ngôn ngữ lập trình như Java."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 2, 4 và 5 (FTP, SMTP/POP3 và HTTP).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 2, 4 và 5 (FTP, SMTP/POP3 và HTTP)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q014",
      "chapter": "ch14",
      "no": 14,
      "question": {
        "zh": "下列何者是電子郵件系統中的 User Agent？",
        "vi": "下列何者是電子郵件系統中的 User Agent？"
      },
      "options": [
        {
          "key": "A",
          "zh": "PowerPoint",
          "vi": "PowerPoint"
        },
        {
          "key": "B",
          "zh": "Outlook",
          "vi": "Outlook"
        },
        {
          "key": "C",
          "zh": "Word",
          "vi": "Word"
        },
        {
          "key": "D",
          "zh": "Excel",
          "vi": "Excel"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "PowerPoint là phần mềm trình chiếu văn phòng, không phải phần mềm gửi/nhận email.",
          "vi": "PowerPoint là phần mềm trình chiếu văn phòng, không phải phần mềm gửi/nhận email."
        },
        "B": {
          "zh": "UA (User Agent – Tác nhân người dùng) là phần mềm giúp người dùng đọc và soạn thảo thư điện tử; Microsoft Outlook là trình khách email (E-mail Client) tiêu biểu đóng vai trò User Agent.",
          "vi": "UA (User Agent – Tác nhân người dùng) là phần mềm giúp người dùng đọc và soạn thảo thư điện tử; Microsoft Outlook là trình khách email (E-mail Client) tiêu biểu đóng vai trò User Agent."
        },
        "C": {
          "zh": "Word là phần mềm soạn thảo văn bản văn phòng, không phải User Agent của hệ thống email.",
          "vi": "Word là phần mềm soạn thảo văn bản văn phòng, không phải User Agent của hệ thống email."
        },
        "D": {
          "zh": "Excel là phần mềm bảng tính văn phòng, không phải User Agent của hệ thống email.",
          "vi": "Excel là phần mềm bảng tính văn phòng, không phải User Agent của hệ thống email."
        }
      },
      "tip": {
        "zh": "User Agent (UA) = Phần mềm đọc/viết email (Outlook, Windows Live Mail, Thunderbird).",
        "vi": "User Agent (UA) = Phần mềm đọc/viết email (Outlook, Windows Live Mail, Thunderbird)."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 4: Hệ thống thư điện tử và giao thức (UA & MTA).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 4: Hệ thống thư điện tử và giao thức (UA & MTA)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q015",
      "chapter": "ch14",
      "no": 15,
      "question": {
        "zh": "RWD 網頁設計方式的特點是",
        "vi": "RWD 網頁設計方式的特點是"
      },
      "options": [
        {
          "key": "A",
          "zh": "加速網頁的存取速度",
          "vi": "加速網頁的存取速度"
        },
        {
          "key": "B",
          "zh": "對網頁加密",
          "vi": "對網頁加密"
        },
        {
          "key": "C",
          "zh": "網頁版面會隨著螢幕尺寸而自動改變",
          "vi": "網頁版面會隨著螢幕尺寸而自動改變"
        },
        {
          "key": "D",
          "zh": "捨棄 HTML 和 CSS的限制，改用新的網頁設計語言",
          "vi": "捨棄 HTML 和 CSS的限制，改用新的網頁設計語言"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "RWD giải quyết vấn đề hiển thị đa kích thước màn hình, không phải công nghệ tăng tốc độ truy xuất mạng.",
          "vi": "RWD giải quyết vấn đề hiển thị đa kích thước màn hình, không phải công nghệ tăng tốc độ truy xuất mạng."
        },
        "B": {
          "zh": "Mã hóa trang web là nhiệm vụ của HTTPS/SSL/TLS, không phải chức năng của RWD.",
          "vi": "Mã hóa trang web là nhiệm vụ của HTTPS/SSL/TLS, không phải chức năng của RWD."
        },
        "C": {
          "zh": "Theo mục 14-4-3, đặc điểm cốt lõi của RWD (Responsive Web Design) là bố cục trang web tự động điều chỉnh/thay đổi theo kích thước màn hình thiết bị (máy tính, máy tính bảng, điện thoại) mà không cần tạo phiên bản riêng.",
          "vi": "Theo mục 14-4-3, đặc điểm cốt lõi của RWD (Responsive Web Design) là bố cục trang web tự động điều chỉnh/thay đổi theo kích thước màn hình thiết bị (máy tính, máy tính bảng, điện thoại) mà không cần tạo phiên bản riêng."
        },
        "D": {
          "zh": "Sai hoàn toàn: Giáo trình nhấn mạnh muốn làm RWD bắt buộc phải nắm vững HTML và CSS, không hề loại bỏ chúng.",
          "vi": "Sai hoàn toàn: Giáo trình nhấn mạnh muốn làm RWD bắt buộc phải nắm vững HTML và CSS, không hề loại bỏ chúng."
        }
      },
      "tip": {
        "zh": "RWD = 'Responsive' (Đáp ứng theo kích thước màn hình) và xây dựng trên nền HTML + CSS.",
        "vi": "RWD = 'Responsive' (Đáp ứng theo kích thước màn hình) và xây dựng trên nền HTML + CSS."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 6: Thiết kế web đáp ứng (RWD – Responsive Web Design).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 6: Thiết kế web đáp ứng (RWD – Responsive Web Design)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q016",
      "chapter": "ch14",
      "no": 16,
      "question": {
        "zh": "WWW 服務採用哪一種傳輸協定",
        "vi": "WWW 服務採用哪一種傳輸協定"
      },
      "options": [
        {
          "key": "A",
          "zh": "FTP",
          "vi": "FTP"
        },
        {
          "key": "B",
          "zh": "ICMP",
          "vi": "ICMP"
        },
        {
          "key": "C",
          "zh": "UDP",
          "vi": "UDP"
        },
        {
          "key": "D",
          "zh": "HTTP",
          "vi": "HTTP"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "FTP là giao thức truyền tệp tin chuyên dụng, không phải giao thức chính của dịch vụ WWW.",
          "vi": "FTP là giao thức truyền tệp tin chuyên dụng, không phải giao thức chính của dịch vụ WWW."
        },
        "B": {
          "zh": "ICMP (Internet Control Message Protocol) là giao thức tầng mạng dùng để báo lỗi và kiểm tra kết nối (như lệnh ping).",
          "vi": "ICMP (Internet Control Message Protocol) là giao thức tầng mạng dùng để báo lỗi và kiểm tra kết nối (như lệnh ping)."
        },
        "C": {
          "zh": "UDP (User Datagram Protocol) là giao thức tầng vận chuyển không kết nối, trong khi HTTP chạy trên nền TCP.",
          "vi": "UDP (User Datagram Protocol) là giao thức tầng vận chuyển không kết nối, trong khi HTTP chạy trên nền TCP."
        },
        "D": {
          "zh": "Theo mục 14-4-2, ba yếu tố cốt lõi của WWW gồm URL, HTML và giao thức truyền tải HTTP (Hyper Text Transfer Protocol).",
          "vi": "Theo mục 14-4-2, ba yếu tố cốt lõi của WWW gồm URL, HTML và giao thức truyền tải HTTP (Hyper Text Transfer Protocol)."
        }
      },
      "tip": {
        "zh": "WWW = URL + HTML + HTTP.",
        "vi": "WWW = URL + HTML + HTTP."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 5: Mạng lưới toàn cầu và ba trụ cột (WWW, URL, HTML, HTTP).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 5: Mạng lưới toàn cầu và ba trụ cột (WWW, URL, HTML, HTTP)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q017",
      "chapter": "ch14",
      "no": 17,
      "question": {
        "zh": "下列何者不是雲端運算的服務模式？",
        "vi": "下列何者不是雲端運算的服務模式？"
      },
      "options": [
        {
          "key": "A",
          "zh": "IaaS",
          "vi": "IaaS"
        },
        {
          "key": "B",
          "zh": "PaaS",
          "vi": "PaaS"
        },
        {
          "key": "C",
          "zh": "ZaaS",
          "vi": "ZaaS"
        },
        {
          "key": "D",
          "zh": "SaaS",
          "vi": "SaaS"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "IaaS (Infrastructure as a Service) là mô hình cung cấp hạ tầng ảo hóa (như AWS EC2/S3).",
          "vi": "IaaS (Infrastructure as a Service) là mô hình cung cấp hạ tầng ảo hóa (như AWS EC2/S3)."
        },
        "B": {
          "zh": "PaaS (Platform as a Service) là mô hình cung cấp nền tảng phát triển và chạy ứng dụng (như Google App Engine, Azure).",
          "vi": "PaaS (Platform as a Service) là mô hình cung cấp nền tảng phát triển và chạy ứng dụng (như Google App Engine, Azure)."
        },
        "C": {
          "zh": "Theo mục 14-6, ba mô hình dịch vụ điện toán đám mây tiêu chuẩn gồm IaaS, PaaS và SaaS (mở rộng có XaaS, HaaS, DaaS, CaaS); không có mô hình tên là 'ZaaS'.",
          "vi": "Theo mục 14-6, ba mô hình dịch vụ điện toán đám mây tiêu chuẩn gồm IaaS, PaaS và SaaS (mở rộng có XaaS, HaaS, DaaS, CaaS); không có mô hình tên là 'ZaaS'."
        },
        "D": {
          "zh": "SaaS (Software as a Service) là mô hình cung cấp phần mềm sử dụng qua trình duyệt (như Gmail, Dropbox).",
          "vi": "SaaS (Software as a Service) là mô hình cung cấp phần mềm sử dụng qua trình duyệt (như Gmail, Dropbox)."
        }
      },
      "tip": {
        "zh": "3 chữ cái đầu kinh điển của đám mây: I-P-S (IaaS, PaaS, SaaS).",
        "vi": "3 chữ cái đầu kinh điển của đám mây: I-P-S (IaaS, PaaS, SaaS)."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 8: Điện toán đám mây và các mô hình dịch vụ (Cloud Computing – IaaS, PaaS, SaaS).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 8: Điện toán đám mây và các mô hình dịch vụ (Cloud Computing – IaaS, PaaS, SaaS)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q018",
      "chapter": "ch14",
      "no": 18,
      "question": {
        "zh": "物聯網的重點在於：",
        "vi": "物聯網的重點在於："
      },
      "options": [
        {
          "key": "A",
          "zh": "物與物的溝通",
          "vi": "物與物的溝通"
        },
        {
          "key": "B",
          "zh": "人與物的溝通",
          "vi": "人與物的溝通"
        },
        {
          "key": "C",
          "zh": "人與人的溝通",
          "vi": "人與人的溝通"
        },
        {
          "key": "D",
          "zh": "人與電腦的溝通",
          "vi": "人與電腦的溝通"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 14-7-1 của giáo trình: '物聯網的一大特色是物與物的溝通' — trọng tâm của IoT là để các đồ vật tự động giao tiếp với nhau (物與物的溝通) theo quy tắc con người đã định sẵn mà nhiều việc không cần con người can thiệp trực tiếp.",
          "vi": "Theo mục 14-7-1 của giáo trình: '物聯網的一大特色是物與物的溝通' — trọng tâm của IoT là để các đồ vật tự động giao tiếp với nhau (物與物的溝通) theo quy tắc con người đã định sẵn mà nhiều việc không cần con người can thiệp trực tiếp."
        },
        "B": {
          "zh": "人與物的溝通 (giao tiếp người với vật) chỉ là phần thiết lập quy tắc hoặc xem kết quả đầu ra, không phải trọng tâm chính của IoT.",
          "vi": "人與物的溝通 (giao tiếp người với vật) chỉ là phần thiết lập quy tắc hoặc xem kết quả đầu ra, không phải trọng tâm chính của IoT."
        },
        "C": {
          "zh": "人與人的溝通 (giao tiếp người với người) là trọng tâm của mạng xã hội, điện thoại, email.",
          "vi": "人與人的溝通 (giao tiếp người với người) là trọng tâm của mạng xã hội, điện thoại, email."
        },
        "D": {
          "zh": "人與電腦的溝通 (giao tiếp người với máy tính) là đặc trưng của kỷ nguyên Internet truyền thống khi mỗi máy tính đều cần người ngồi thao tác ra lệnh.",
          "vi": "人與電腦的溝通 (giao tiếp người với máy tính) là đặc trưng của kỷ nguyên Internet truyền thống khi mỗi máy tính đều cần người ngồi thao tác ra lệnh."
        }
      },
      "tip": {
        "zh": "IoT = Internet of Things → trọng tâm nằm ở chữ 'Things': 物與物的溝通 (vật giao tiếp với vật).",
        "vi": "IoT = Internet of Things → trọng tâm nằm ở chữ 'Things': 物與物的溝通 (vật giao tiếp với vật)."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 9: Internet vạn vật, AIoT và Điện toán biên (IoT, AIoT & Edge Computing).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 9: Internet vạn vật, AIoT và Điện toán biên (IoT, AIoT & Edge Computing)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q019",
      "chapter": "ch14",
      "no": 19,
      "question": {
        "zh": "下列何者屬於 WSN 的特點？",
        "vi": "下列何者屬於 WSN 的特點？"
      },
      "options": [
        {
          "key": "A",
          "zh": "連接到研究室",
          "vi": "連接到研究室"
        },
        {
          "key": "B",
          "zh": "使用光纖網路",
          "vi": "使用光纖網路"
        },
        {
          "key": "C",
          "zh": "使用風力發電",
          "vi": "使用風力發電"
        },
        {
          "key": "D",
          "zh": "使用網狀拓樸",
          "vi": "使用網狀拓樸"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "WSN triển khai ở nhiều môi trường thực tế (rừng, nông nghiệp, nhà máy...), không cố định phải nối đến phòng thí nghiệm.",
          "vi": "WSN triển khai ở nhiều môi trường thực tế (rừng, nông nghiệp, nhà máy...), không cố định phải nối đến phòng thí nghiệm."
        },
        "B": {
          "zh": "WSN là mạng cảm biến KHÔNG DÂY (Wireless), không dùng cáp quang (光纖網路) để nối giữa các nút cảm biến.",
          "vi": "WSN là mạng cảm biến KHÔNG DÂY (Wireless), không dùng cáp quang (光纖網路) để nối giữa các nút cảm biến."
        },
        "C": {
          "zh": "Các nút WSN thường chạy bằng pin công suất thấp hoặc pin mặt trời nhỏ, không đặc trưng bằng điện gió (風力發電).",
          "vi": "Các nút WSN thường chạy bằng pin công suất thấp hoặc pin mặt trời nhỏ, không đặc trưng bằng điện gió (風力發電)."
        },
        "D": {
          "zh": "WSN (Wireless Sensor Network – Mạng cảm biến không dây) thường sử dụng tô-pô dạng lưới (網狀拓樸 / Mesh Topology) để các nút cảm biến tự động liên kết, chuyển tiếp dữ liệu không dây đa bước (multi-hop) và nâng cao khả năng chịu lỗi.",
          "vi": "WSN (Wireless Sensor Network – Mạng cảm biến không dây) thường sử dụng tô-pô dạng lưới (網狀拓樸 / Mesh Topology) để các nút cảm biến tự động liên kết, chuyển tiếp dữ liệu không dây đa bước (multi-hop) và nâng cao khả năng chịu lỗi."
        }
      },
      "tip": {
        "zh": "WSN (Mạng cảm biến không dây) gắn liền với Mesh Topology (網狀拓樸) để các cảm biến tự chuyển tiếp tin cậy.",
        "vi": "WSN (Mạng cảm biến không dây) gắn liền với Mesh Topology (網狀拓樸) để các cảm biến tự chuyển tiếp tin cậy."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 9: AIoT và Mạng cảm biến không dây (WSN).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 9: AIoT và Mạng cảm biến không dây (WSN)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q020",
      "chapter": "ch14",
      "no": 20,
      "question": {
        "zh": "下列敘述何者錯誤？",
        "vi": "下列敘述何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "邊緣運算是不依賴雲端伺服器的運算",
          "vi": "邊緣運算是不依賴雲端伺服器的運算"
        },
        {
          "key": "B",
          "zh": "邊緣運算的發展與物聯網有密切的關係",
          "vi": "邊緣運算的發展與物聯網有密切的關係"
        },
        {
          "key": "C",
          "zh": "邊緣裝置泛指有運算能力，而且接近資料來源的裝置",
          "vi": "邊緣裝置泛指有運算能力，而且接近資料來源的裝置"
        },
        {
          "key": "D",
          "zh": "邊緣運算必須隨時與雲端伺服器保持連線，一旦中斷就無法執行運算",
          "vi": "邊緣運算必須隨時與雲端伺服器保持連線，一旦中斷就無法執行運算"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng: Điện toán biên xử lý dữ liệu ngay trước khi vào đám mây nên có thể tính toán không phụ thuộc máy chủ đám mây.",
          "vi": "Đúng: Điện toán biên xử lý dữ liệu ngay trước khi vào đám mây nên có thể tính toán không phụ thuộc máy chủ đám mây."
        },
        "B": {
          "zh": "Đúng: Sự phát triển của điện toán biên gắn liền với nhu cầu giảm trễ và giảm tải cho số lượng khổng lồ cảm biến IoT.",
          "vi": "Đúng: Sự phát triển của điện toán biên gắn liền với nhu cầu giảm trễ và giảm tải cho số lượng khổng lồ cảm biến IoT."
        },
        "C": {
          "zh": "Đúng: Thiết bị biên (Edge Device) là thiết bị có năng lực tính toán đặt ở tuyến đầu gần nguồn dữ liệu.",
          "vi": "Đúng: Thiết bị biên (Edge Device) là thiết bị có năng lực tính toán đặt ở tuyến đầu gần nguồn dữ liệu."
        },
        "D": {
          "zh": "Phát biểu D sai vì theo mục 14-7-4 (trang 293), các nút biên như máy chủ biên (Edge Server) và thiết bị biên vẫn phải có khả năng hoạt động độc lập (獨立運作) ngay cả khi mạng bị gián đoạn và không có dữ liệu phân tích từ trung tâm dữ liệu đám mây.",
          "vi": "Phát biểu D sai vì theo mục 14-7-4 (trang 293), các nút biên như máy chủ biên (Edge Server) và thiết bị biên vẫn phải có khả năng hoạt động độc lập (獨立運作) ngay cả khi mạng bị gián đoạn và không có dữ liệu phân tích từ trung tâm dữ liệu đám mây."
        }
      },
      "tip": {
        "zh": "Điểm mạnh sống còn của điện toán biên là đứt mạng nối Cloud vẫn tự xử lý tức thời tại chỗ được!",
        "vi": "Điểm mạnh sống còn của điện toán biên là đứt mạng nối Cloud vẫn tự xử lý tức thời tại chỗ được!"
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 9: Điện toán biên (Edge Computing) & Phân loại nút biên.",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 9: Điện toán biên (Edge Computing) & Phân loại nút biên."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q021",
      "chapter": "ch14",
      "no": 21,
      "question": {
        "zh": "VoIP 閘道器 (VoIP Gateway) 的功用是執行？",
        "vi": "VoIP 閘道器 (VoIP Gateway) 的功用是執行？"
      },
      "options": [
        {
          "key": "A",
          "zh": "語音訊號與 Email 封包的轉換",
          "vi": "語音訊號與 Email 封包的轉換"
        },
        {
          "key": "B",
          "zh": "語音訊號與 FTP 封包的轉換",
          "vi": "語音訊號與 FTP 封包的轉換"
        },
        {
          "key": "C",
          "zh": "語音訊號與 IP 封包的轉換",
          "vi": "語音訊號與 IP 封包的轉換"
        },
        {
          "key": "D",
          "zh": "語音訊號與 VoIP 封包的轉換",
          "vi": "語音訊號與 VoIP 封包的轉換"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Sai: Email không truyền theo cơ chế thoại thời gian thực của VoIP Gateway.",
          "vi": "Sai: Email không truyền theo cơ chế thoại thời gian thực của VoIP Gateway."
        },
        "B": {
          "zh": "Sai: FTP là giao thức truyền tệp tin, không liên quan đến chuyển đổi tín hiệu thoại.",
          "vi": "Sai: FTP là giao thức truyền tệp tin, không liên quan đến chuyển đổi tín hiệu thoại."
        },
        "C": {
          "zh": "Mặc dù gói tin VoIP bản chất chạy trên nền IP (và đáp án PDF liệt kê C), sách giáo khoa định nghĩa chính xác công dụng của VoIP Gateway là chuyển đổi '語音訊號與 VoIP 封包' (tín hiệu thoại và gói tin VoIP) nên D sát nguyên văn sách nhất.",
          "vi": "Mặc dù gói tin VoIP bản chất chạy trên nền IP (và đáp án PDF liệt kê C), sách giáo khoa định nghĩa chính xác công dụng của VoIP Gateway là chuyển đổi '語音訊號與 VoIP 封包' (tín hiệu thoại và gói tin VoIP) nên D sát nguyên văn sách nhất."
        },
        "D": {
          "zh": "Theo mục 14-5 (trang 284) trong sách giáo khoa, VoIP Gateway (cổng chuyển đổi VoIP) là một máy tính nhỏ đảm nhận công việc chuyển đổi giữa tín hiệu thoại và gói tin VoIP ('負責語音訊號與 VoIP 封包之間的轉換工作') để hai đầu có thể dùng điện thoại thường liên lạc qua Internet.",
          "vi": "Theo mục 14-5 (trang 284) trong sách giáo khoa, VoIP Gateway (cổng chuyển đổi VoIP) là một máy tính nhỏ đảm nhận công việc chuyển đổi giữa tín hiệu thoại và gói tin VoIP ('負責語音訊號與 VoIP 封包之間的轉換工作') để hai đầu có thể dùng điện thoại thường liên lạc qua Internet."
        }
      },
      "tip": {
        "zh": "Gặp câu này cần nhớ nguyên văn sách giáo khoa (tr. 284) là '語音訊號與 VoIP 封包之間的轉換', đồng thời lưu ý đáp án in sẵn của PDF ghi C.",
        "vi": "Gặp câu này cần nhớ nguyên văn sách giáo khoa (tr. 284) là '語音訊號與 VoIP 封包之間的轉換', đồng thời lưu ý đáp án in sẵn của PDF ghi C."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 7: Thoại qua giao thức Internet và hội nghị video từ xa (VoIP & VoIP Gateway).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 7: Thoại qua giao thức Internet và hội nghị video từ xa (VoIP & VoIP Gateway)."
      },
      "needsReview": true,
      "reviewNote": {
        "zh": "Ghi chú đáp án: Bảng đáp án PDF ghi (3), nhưng theo giáo trình trang 284 (mục 14-5) thì đáp án là (4).",
        "vi": "Ghi chú đáp án: Bảng đáp án PDF ghi (3), nhưng theo giáo trình trang 284 (mục 14-5) thì đáp án là (4)."
      },
      "sourceAnswer": "C"
    },
    {
      "id": "net-ch14-q022",
      "chapter": "ch14",
      "no": 22,
      "question": {
        "zh": "下列何者是網狀拓樸的特點？",
        "vi": "下列何者是網狀拓樸的特點？"
      },
      "options": [
        {
          "key": "A",
          "zh": "每個節點與相鄰的所有節點連線",
          "vi": "每個節點與相鄰的所有節點連線"
        },
        {
          "key": "B",
          "zh": "無線傳輸",
          "vi": "無線傳輸"
        },
        {
          "key": "C",
          "zh": "傳輸速率最快",
          "vi": "傳輸速率最快"
        },
        {
          "key": "D",
          "zh": "容錯性不佳",
          "vi": "容錯性不佳"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Trong tô-pô dạng lưới (Mesh Topology / 網狀拓樸), mỗi nút mạng được kết nối với các nút lân cận (hoặc tất cả các nút khác), tạo ra nhiều đường dẫn dự phòng giữa các nút.",
          "vi": "Trong tô-pô dạng lưới (Mesh Topology / 網狀拓樸), mỗi nút mạng được kết nối với các nút lân cận (hoặc tất cả các nút khác), tạo ra nhiều đường dẫn dự phòng giữa các nút."
        },
        "B": {
          "zh": "Sai: Tô-pô dạng lưới có thể dùng cả kết nối có dây lẫn không dây, không chỉ giới hạn ở truyền dẫn không dây.",
          "vi": "Sai: Tô-pô dạng lưới có thể dùng cả kết nối có dây lẫn không dây, không chỉ giới hạn ở truyền dẫn không dây."
        },
        "C": {
          "zh": "Sai: Tốc độ truyền phụ thuộc vào môi trường vật lý và băng thông đường truyền, tô-pô lưới không mặc nhiên nhanh nhất (thậm chí truyền đa bước có thể tăng độ trễ).",
          "vi": "Sai: Tốc độ truyền phụ thuộc vào môi trường vật lý và băng thông đường truyền, tô-pô lưới không mặc nhiên nhanh nhất (thậm chí truyền đa bước có thể tăng độ trễ)."
        },
        "D": {
          "zh": "Sai: Nhờ có nhiều đường nối giữa các nút, tô-pô lưới có khả năng chịu lỗi (容錯性) rất CAO chứ không phải kém.",
          "vi": "Sai: Nhờ có nhiều đường nối giữa các nút, tô-pô lưới có khả năng chịu lỗi (容錯性) rất CAO chứ không phải kém."
        }
      },
      "tip": {
        "zh": "Mesh Topology (網狀拓樸) = các nút nối nhiều hướng với nút lân cận → nhiều đường dự phòng → chịu lỗi cao.",
        "vi": "Mesh Topology (網狀拓樸) = các nút nối nhiều hướng với nút lân cận → nhiều đường dự phòng → chịu lỗi cao."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 9: Mạng cảm biến không dây (WSN) sử dụng tô-pô dạng lưới.",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 9: Mạng cảm biến không dây (WSN) sử dụng tô-pô dạng lưới."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q023",
      "chapter": "ch14",
      "no": 23,
      "question": {
        "zh": "下列哪一項服務的資料來源不是伺服器？",
        "vi": "下列哪一項服務的資料來源不是伺服器？"
      },
      "options": [
        {
          "key": "A",
          "zh": "FTP",
          "vi": "FTP"
        },
        {
          "key": "B",
          "zh": "P2P",
          "vi": "P2P"
        },
        {
          "key": "C",
          "zh": "WWW",
          "vi": "WWW"
        },
        {
          "key": "D",
          "zh": "電子郵件",
          "vi": "電子郵件"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Sai: FTP lấy tệp từ máy chủ FTP (FTP Server).",
          "vi": "Sai: FTP lấy tệp từ máy chủ FTP (FTP Server)."
        },
        "B": {
          "zh": "Theo mục 14-2-2 (hình 14-5 và Tip trang 271), trong P2P (Peer-to-Peer), các máy tính người dùng trực tiếp chia sẻ tệp cho nhau; ngay cả khi có máy chủ mục lục hỗ trợ tìm kiếm thì dữ liệu tệp cũng không lấy từ máy chủ mà đến từ các Peer khác.",
          "vi": "Theo mục 14-2-2 (hình 14-5 và Tip trang 271), trong P2P (Peer-to-Peer), các máy tính người dùng trực tiếp chia sẻ tệp cho nhau; ngay cả khi có máy chủ mục lục hỗ trợ tìm kiếm thì dữ liệu tệp cũng không lấy từ máy chủ mà đến từ các Peer khác."
        },
        "C": {
          "zh": "Sai: WWW lấy tài liệu HTML và tài nguyên từ máy chủ Web (Web Server).",
          "vi": "Sai: WWW lấy tài liệu HTML và tài nguyên từ máy chủ Web (Web Server)."
        },
        "D": {
          "zh": "Sai: Thư điện tử (E-mail) được lưu trữ và lấy từ hộp thư trên máy chủ thư (MTA).",
          "vi": "Sai: Thư điện tử (E-mail) được lưu trữ và lấy từ hộp thư trên máy chủ thư (MTA)."
        }
      },
      "tip": {
        "zh": "FTP, WWW, E-mail đều theo mô hình Client-Server (lấy dữ liệu từ Server); riêng P2P lấy dữ liệu từ các máy người dùng (Peers).",
        "vi": "FTP, WWW, E-mail đều theo mô hình Client-Server (lấy dữ liệu từ Server); riêng P2P lấy dữ liệu từ các máy người dùng (Peers)."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 3: Công nghệ chia sẻ tệp ngang hàng (P2P – Peer-to-Peer).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 3: Công nghệ chia sẻ tệp ngang hàng (P2P – Peer-to-Peer)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q024",
      "chapter": "ch14",
      "no": 24,
      "question": {
        "zh": "下列何者不是 RWD 網頁設計方式的技巧？",
        "vi": "下列何者不是 RWD 網頁設計方式的技巧？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Fluid Grid",
          "vi": "Fluid Grid"
        },
        {
          "key": "B",
          "zh": "Media Query",
          "vi": "Media Query"
        },
        {
          "key": "C",
          "zh": "Fluid Images",
          "vi": "Fluid Images"
        },
        {
          "key": "D",
          "zh": "Fluid Dynamics",
          "vi": "Fluid Dynamics"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Fluid Grid (lưới linh hoạt/lỏng) là một trong 3 kỹ thuật nền tảng của RWD giúp bố cục co giãn theo tỷ lệ.",
          "vi": "Fluid Grid (lưới linh hoạt/lỏng) là một trong 3 kỹ thuật nền tảng của RWD giúp bố cục co giãn theo tỷ lệ."
        },
        "B": {
          "zh": "Media Query (truy vấn phương tiện trong CSS) là kỹ thuật cốt lõi của RWD để kiểm tra kích thước màn hình và áp dụng kiểu hiển thị tương ứng.",
          "vi": "Media Query (truy vấn phương tiện trong CSS) là kỹ thuật cốt lõi của RWD để kiểm tra kích thước màn hình và áp dụng kiểu hiển thị tương ứng."
        },
        "C": {
          "zh": "Fluid Images (hình ảnh linh hoạt) là kỹ thuật giúp kích thước ảnh tự co giãn gọn trong khung lưới của RWD.",
          "vi": "Fluid Images (hình ảnh linh hoạt) là kỹ thuật giúp kích thước ảnh tự co giãn gọn trong khung lưới của RWD."
        },
        "D": {
          "zh": "'Fluid Dynamics' (động lực học chất lưu / 流體力學) là khái niệm vật lý – kỹ thuật cơ khí, hoàn toàn không phải kỹ thuật thiết kế web đáp ứng (RWD).",
          "vi": "'Fluid Dynamics' (động lực học chất lưu / 流體力學) là khái niệm vật lý – kỹ thuật cơ khí, hoàn toàn không phải kỹ thuật thiết kế web đáp ứng (RWD)."
        }
      },
      "tip": {
        "zh": "3 trụ cột kỹ thuật của RWD: Fluid Grid + Fluid Images + Media Query (loại ngay Fluid Dynamics – cơ học chất lưu).",
        "vi": "3 trụ cột kỹ thuật của RWD: Fluid Grid + Fluid Images + Media Query (loại ngay Fluid Dynamics – cơ học chất lưu)."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 6: Thiết kế web đáp ứng (RWD – Responsive Web Design).",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 6: Thiết kế web đáp ứng (RWD – Responsive Web Design)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch14-q025",
      "chapter": "ch14",
      "no": 25,
      "question": {
        "zh": "下列何者錯誤？",
        "vi": "下列何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "邊緣裝置的數量與日俱增",
          "vi": "邊緣裝置的數量與日俱增"
        },
        {
          "key": "B",
          "zh": "邊緣裝置的運算能力愈來愈強",
          "vi": "邊緣裝置的運算能力愈來愈強"
        },
        {
          "key": "C",
          "zh": "邊緣運算即將取代雲端運算",
          "vi": "邊緣運算即將取代雲端運算"
        },
        {
          "key": "D",
          "zh": "邊緣運算可以應用在物聯網",
          "vi": "邊緣運算可以應用在物聯網"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng: Số lượng thiết bị IoT/thiết bị biên tăng nhảy vọt (từ 16,4 tỷ lên hơn 30 tỷ vào năm 2025).",
          "vi": "Đúng: Số lượng thiết bị IoT/thiết bị biên tăng nhảy vọt (từ 16,4 tỷ lên hơn 30 tỷ vào năm 2025)."
        },
        "B": {
          "zh": "Đúng: Nhờ tiến bộ công nghệ chip (như NVIDIA Jetson Nano), năng lực tính toán của thiết bị biên ngày càng mạnh.",
          "vi": "Đúng: Nhờ tiến bộ công nghệ chip (như NVIDIA Jetson Nano), năng lực tính toán của thiết bị biên ngày càng mạnh."
        },
        "C": {
          "zh": "Phát biểu C sai vì theo mục 14-7-4 (trang 294), giáo trình khẳng định rõ: '邊緣運算不可能取代雲端運算，兩者不是互相競爭，而是相輔相成！' (Điện toán biên không thể thay thế điện toán đám mây, hai bên bổ trợ lẫn nhau trong kiến trúc phân tán).",
          "vi": "Phát biểu C sai vì theo mục 14-7-4 (trang 294), giáo trình khẳng định rõ: '邊緣運算不可能取代雲端運算，兩者不是互相競爭，而是相輔相成！' (Điện toán biên không thể thay thế điện toán đám mây, hai bên bổ trợ lẫn nhau trong kiến trúc phân tán)."
        },
        "D": {
          "zh": "Đúng: Điện toán biên ra đời gắn liền với IoT để xử lý dữ liệu ngay tại tầng mạng hoặc sát tầng cảm biến.",
          "vi": "Đúng: Điện toán biên ra đời gắn liền với IoT để xử lý dữ liệu ngay tại tầng mạng hoặc sát tầng cảm biến."
        }
      },
      "tip": {
        "zh": "Nhớ nguyên tắc vàng: Edge Computing và Cloud Computing '相輔相成' (bổ trợ nhau), không bao giờ thay thế nhau.",
        "vi": "Nhớ nguyên tắc vàng: Edge Computing và Cloud Computing '相輔相成' (bổ trợ nhau), không bao giờ thay thế nhau."
      },
      "theoryLink": {
        "zh": "Xem Chương 14 (Ch14) – Khái niệm 9: Thách thức của điện toán biên và mối quan hệ với đám mây.",
        "vi": "Xem Chương 14 (Ch14) – Khái niệm 9: Thách thức của điện toán biên và mối quan hệ với đám mây."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    }
  ]
};
