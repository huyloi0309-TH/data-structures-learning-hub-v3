// Computer Network CH07 data generated from sources/network-raw.json
export const chapter = {
  "id": "ch07",
  "title": {
    "zh": "IP 基礎與定址",
    "vi": "Nền tảng IP và định địa chỉ (IP Addressing)"
  },
  "note": null,
  "keyPoints": {
    "zh": "重點整理 \n1. 網路層兩大核心功能為「定址（Addressing）」與「路由（Routing）」；IP 採用非連接式傳送並提供封包傳送及切割重組服務，當封包長度超過鏈結層 MTU（如乙太網路 1500 Bytes）時須切割，再由目的端依識別碼、Flags 與 Fragment Offset 重組，同時以 TTL（每經路由器減 1，歸零即丟棄）防止封包無限流浪。\n2. IP 封包依目的位址區分為單點傳送（Unicast，網際網路最常見）、廣播傳送（Broadcast，位址主機位元全 1 或 255.255.255.255）與多點傳送（Multicast，送至指定群組）。\n3. IPv4（32 Bits，點分十進位 4 段各 0～255）由網路位址與主機位址組成；Class A/B/C/D/E 依前導位元（0、10、110、1110、1111）區分；主機位元全 0 代表本網路、全 1 代表廣播、127.X.Y.Z 為 Loopback，並保留 10.0.0.0/8、172.16.0.0–172.31.255.255、192.168.0.0/16 作為私人 IP。\n4. 子網路切割向主機位址借用 n Bits 可切出 2ⁿ 個子網路，剩餘 h Bits 每網段可用主機數為 2ʰ - 2；子網路遮罩由連續的 1 與連續的 0 組成（如 /24 為 255.255.255.0），用以標示網路與主機位址分界。\n5. CIDR（超網路）透過較短遮罩合併連續且數量為 2 冪方數的 Class C 網路以減少浪費；NAT／NAPT（IP 偽裝）則藉由改寫 IP 與追蹤 TCP/UDP 連接埠編號讓多個私人 IP 共用合法 IP，但會增加主機運算負擔且無法處理部分加密協定（如 IPSec）。",
    "vi": "1. Hai chức năng chính của Tầng mạng (Network Layer) là Định địa chỉ (Addressing) và Định tuyến (Routing); IP truyền theo cơ chế phi kết nối (Connectionless), cung cấp dịch vụ truyền gói tin và phân mảnh/tái lắp ráp khi gói tin vượt quá MTU của Tầng liên kết dữ liệu (như Ethernet 1500 Bytes), đồng thời dùng TTL (mỗi qua 1 Router giảm 1, về 0 thì hủy) để tránh lặp vô tận.\n2. Theo địa chỉ đích, gói tin IP có 3 chế độ truyền: Truyền đơn điểm (Unicast – phổ biến nhất trên Internet), Truyền quảng bá (Broadcast – gửi tới toàn bộ mạng đích) và Truyền đa điểm (Multicast – gửi tới một nhóm thiết bị chỉ định).\n3. Địa chỉ IPv4 (32 Bits, 4 số thập phân 0–255) gồm Network ID và Host ID; các lớp Class A/B/C/D/E phân biệt qua bit dẫn đầu (0, 10, 110, 1110, 1111); Host ID toàn 0 chỉ mạng này, toàn 1 chỉ quảng bá, dải 127.X.Y.Z là Loopback, và 3 dải 10.0.0.0/8, 172.16.0.0–172.31.255.255, 192.168.0.0/16 là Private IP.\n4. Chia mạng con (Subnetting) mượn n bit từ Host ID tạo 2ⁿ mạng con với 2ʰ - 2 Host khả dụng mỗi mạng con; Mặt nạ mạng con (Subnet Mask) gồm chuỗi bit 1 liên tiếp và chuỗi bit 0 liên tiếp (vd /24 tương ứng 255.255.255.0) giúp phân định ranh giới Network ID và Host ID.\n5. CIDR (Supernet) dùng mặt nạ ngắn hơn để gộp các mạng Class C liên tiếp có số lượng là lũy thừa của 2 nhằm chống lãng phí IP; NAT/NAPT (IP Masquerade) viết lại IP và theo dõi cổng TCP/UDP để nhiều Private IP dùng chung IP hợp lệ, nhưng làm tăng tải thiết bị NAT và không tương thích với một số giao thức mã hóa như IPSec."
  },
  "concepts": [
    {
      "id": "ch07-c01",
      "no": 1,
      "title": {
        "zh": "網路層功能與 IP 基礎（定址、路由與非連接式傳送）",
        "vi": "Chức năng Tầng mạng (Network Layer) và nền tảng IP (Định địa chỉ, Định tuyến & Truyền phi kết nối)"
      },
      "definition": {
        "zh": "網際網路協定（Internet Protocol, IP）位於 DoD 模型的網路層（相當於 OSI 模型的網路層），是整個 TCP/IP 協定組合的運作核心；對上承載傳輸層協定封包（如 TCP、UDP），對下將 IP 封包交由鏈結層透過乙太網路等技術傳送，核心職責包含定址（Addressing）、路由（Routing）以及非連接式封包傳送與切割重組。",
        "vi": "Giao thức Liên mạng (Internet Protocol, IP) nằm tại Tầng mạng (Network Layer) của mô hình DoD (tương đương Tầng mạng trong mô hình OSI) và là hạt nhân vận hành của bộ giao thức TCP/IP; phía trên nó chuyên chở gói tin của các giao thức tầng giao vận (như TCP, UDP), phía dưới đưa gói tin IP xuống Tầng liên kết dữ liệu (Data Link Layer) để truyền qua Ethernet hoặc các công nghệ khác, đảm nhận hai dịch vụ chính là truyền gói tin và phân mảnh/tái lắp ráp."
      },
      "why": {
        "zh": "實體層與鏈結層僅能處理單一區域網路內的訊框傳遞，無法跨越由多種異質網路組成的網際網路將訊息送達遠端裝置。為解決跨網路識別裝置位置與決定轉送路徑的問題，網路層制定了統一的邏輯定址與路由機制，並採用簡化的非連接式傳送以提高路由器轉送效率。",
        "vi": "Tầng vật lý (Physical Layer) và Tầng liên kết dữ liệu (Data Link Layer) chỉ truyền được khung dữ liệu (Frame) trong phạm vi một mạng cục bộ, không thể đưa thông điệp đi xuyên qua liên mạng gồm nhiều mạng dị thể. Để định danh thiết bị trên toàn cầu và quyết định đường đi giữa các mạng, tầng mạng cần cơ chế định địa chỉ logic thống nhất, định tuyến qua các bộ định tuyến, kết hợp truyền phi kết nối để tối giản quy trình và tăng hiệu suất chuyển tiếp."
      },
      "content": {
        "zh": "• 網路層兩大核心功能\n– 定址（Addressing）：賦予網路裝置獨一無二的名稱或邏輯位址（IP Address），作為封包尋址依據。\n– 路由（Routing）：由路由器（Router）負責選擇路徑，決定 IP 封包在各個區域網路之間的傳送路徑。\n• IP 定址基本原則與分配管理機構\n– 唯一性原則：使用 IP 的網路裝置至少須具備一個獨一無二的 IP 位址；同一裝置可擁有多個不同的 IP 位址，但同一個 IP 位址不可重複指派給兩部（含）以上裝置，否則會產生位址衝突。\n– 連續性與層級分配：實務上會儘量將連續的 IP 位址集合在一起以利封包路由；全球最高管理單位為 ICANN，實際分配由轄下 IANA 執行，再授權各區域與國家公正單位。\n– 台灣分配體系：台灣地區由 TWNIC（財團法人台灣網路資訊中心）負責管理，將 IP 位址分配給各 ISP（網際網路服務供應商）；一般個人或企業須向 ISP 申請，TWNIC 不受理個別申請。\n• 非連接式（Connectionless）傳送特性\n– 傳送 IP 封包前，來源端與目的端無須事先建立連線，亦不理會目的端狀態，只管將封包逐一送出。\n– 如同寄送平信，確認封包是否送達或內容是否正確是由上層協定（例如 TCP）負責檢查。\n– 優點為簡化傳送程序、提高傳輸效率，且較容易在路由器間透過 IP 路由機制運作。\n\n公式／規則／範例：\n▪ IP 提供的兩項主要服務：（1）IP 封包的傳送；（2）IP 封包的切割與重組。\n▪ 全球 IP 分配階層：ICANN → IANA → 國家／區域機構（台灣為 TWNIC）→ ISP → 個人／企業用戶。",
        "vi": "• Hai chức năng cốt lõi của Tầng mạng (Network Layer)\n– Định địa chỉ (Addressing): Cấp cho mỗi thiết bị mạng một tên hoặc địa chỉ logic duy nhất (IP Address) để nhận diện đích đến.\n– Định tuyến (Routing): Bộ định tuyến (Router) đảm nhiệm việc chọn đường đi, quyết định lộ trình truyền gói tin IP giữa các mạng với nhau.\n• Nguyên tắc định địa chỉ IP và hệ thống cơ quan cấp phát\n– Nguyên tắc duy nhất: Mọi thiết bị dùng IP phải có ít nhất một địa chỉ IP (IP Address) duy nhất; một thiết bị có thể sở hữu nhiều địa chỉ IP khác nhau, nhưng không được gán trùng một địa chỉ IP cho từ hai thiết bị trở lên (sẽ gây xung đột địa chỉ).\n– Phân bổ liên tục và phân cấp: Địa chỉ IP được quy hoạch liên tiếp theo vùng để thuận tiện định tuyến; cơ quan cao nhất toàn cầu là ICANN, việc cấp phát thực tế do IANA trực thuộc thực hiện qua các tổ chức khu vực/quốc gia.\n– Hệ thống tại Đài Loan: TWNIC (Taiwan Network Information Center) nhận ủy quyền cấp phát IP cho các Nhà cung cấp dịch vụ Internet (ISP); cá nhân hoặc doanh nghiệp phải đăng ký qua ISP vì TWNIC không tiếp nhận hồ sơ lẻ.\n• Đặc tính truyền phi kết nối (Connectionless)\n– Khi truyền gói tin IP, bên gửi và bên nhận không cần thiết lập kết nối trước và bên gửi không cần quan tâm trạng thái bên nhận mà chỉ đẩy từng gói tin đi.\n– Tương tự gửi thư thường (bưu chính), việc kiểm tra gói tin có đến nơi hay đúng dữ liệu không do giao thức tầng trên (như TCP) đảm nhiệm.\n– Ưu điểm là đơn giản hóa quy trình, nâng cao hiệu suất truyền tải và rất phù hợp với cơ chế chuyển tiếp từng chặng của định tuyến IP (IP Routing).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Hai dịch vụ chính của IP: (1) Truyền gói tin IP (IP Packet Delivery); (2) Phân mảnh và tái lắp ráp gói tin IP (Fragmentation & Reassembly).\n▪ Hệ thống phân cấp cấp phát IP: ICANN → IANA → Cơ quan quốc gia/khu vực (tại Đài Loan là TWNIC) → ISP → Người dùng cá nhân/doanh nghiệp."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "非連接式（Connectionless）",
              "連接式（Connection-Oriented）"
            ],
            "rows": [
              [
                "代表協定",
                "IP（網路層）",
                "TCP（傳輸層）"
              ],
              [
                "傳送前程序",
                "無須事先建立連線即可直接傳送",
                "來源端與目的端須先建立連線才可傳輸資料"
              ],
              [
                "送達確認責任",
                "不負責確認是否送達，交由上層協定檢查",
                "協定本身負責確保資料可靠送達"
              ],
              [
                "生活類比與優點",
                "如同寄平信；流程簡單、傳輸效率高、利於路由器轉送",
                "如同打電話／確認回執；傳輸可靠但建立程序較繁複"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "Truyền phi kết nối (Connectionless)",
              "Truyền hướng kết nối (Connection-Oriented)"
            ],
            "rows": [
              [
                "Giao thức tiêu biểu",
                "IP (Tầng mạng - Network Layer)",
                "TCP (Tầng giao vận - Transport Layer)"
              ],
              [
                "Thủ tục trước khi truyền",
                "Không cần thiết lập kết nối trước, gửi ngay",
                "Hai bên phải thiết lập kết nối trước khi truyền dữ liệu"
              ],
              [
                "Trách nhiệm xác nhận nhận tin",
                "Không kiểm tra việc tới đích, giao cho tầng trên xử lý",
                "Giao thức tự kiểm tra và đảm bảo dữ liệu tới đích chính xác"
              ],
              [
                "Liên hệ thực tế & ưu điểm",
                "Như gửi thư thường; quy trình gọn nhẹ, hiệu suất cao, dễ định tuyến",
                "Như gọi điện thoại/thư bảo đảm; tin cậy cao nhưng thủ tục phức tạp hơn"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch07-c02",
      "no": 2,
      "title": {
        "zh": "IP 封包切割與重組暨最大傳輸單位（MTU）",
        "vi": "Phân mảnh, Tái lắp ráp gói tin IP (Fragmentation & Reassembly) và MTU"
      },
      "definition": {
        "zh": "每種鏈結層技術都有所能承載的最大資料長度限制，稱為最大傳輸單位（Maximum Transmission Unit, MTU）；當 IP 封包長度大於沿途鏈結層所允許的 MTU 時，必須進行封包切割（Fragmentation），待抵達目的端後再執行重組（Reassembly）。",
        "vi": "Mỗi công nghệ Tầng liên kết dữ liệu (Data Link Layer) đều có giới hạn kích thước dữ liệu tải tối đa gọi là Đơn vị truyền tải tối đa (Maximum Transmission Unit, MTU); khi kích thước gói tin IP lớn hơn MTU cho phép của mạng liên kết chặng kế tiếp, gói tin buộc phải được phân mảnh (Fragmentation) thành các đoạn nhỏ hơn để truyền đi rồi tái lắp ráp (Reassembly) lại ở thiết bị đích."
      },
      "why": {
        "zh": "IP 封包在網際網路路由途中可能經過多種不同的鏈結層網路（例如從 MTU 為 9180 位元組的 ATM 網路進入 MTU 為 1500 位元組的乙太網路）。若沒有切割與重組機制，較大的 IP 封包將無法裝入小 MTU 的鏈結層訊框中，導致封包無法跨異質網路順利傳遞。",
        "vi": "Trong quá trình định tuyến, gói tin IP có thể đi qua nhiều mạng dùng các công nghệ liên kết khác nhau (ví dụ phát từ mạng ATM có MTU 9180 Bytes đi vào mạng Ethernet có MTU chỉ 1500 Bytes). Nếu không có cơ chế phân mảnh và tái lắp ráp, gói tin quá khổ sẽ không thể đóng gói vừa khung dữ liệu (Frame) của mạng có MTU nhỏ hơn và bị tắc nghẽn không truyền qua được."
      },
      "content": {
        "zh": "• MTU（最大傳輸單位）的意義\n– 指該種鏈結層技術所能傳輸的最大承載資料（Payload）長度。\n– 不同鏈結層技術擁有各自不同的 MTU 上限。\n• 切割與重組的運作流程\n– 切割時機：當待傳送的 IP 封包長度大於鏈結層所允許的最大 Payload（MTU）時執行切割。\n– 分割與重組分工：在路由途中由路由器（或發送端）將過大的封包切割成較小片段；最後統一由目的端裝置依表頭資訊重組還原為原始 IP 封包。\n\n公式／規則／範例：\n▪ 實例：從 ATM 網路（MTU = 9180 Bytes）發出的 9180 Bytes IP 封包，若途經乙太網路（MTU = 1500 Bytes），便會因封包過大而必須切割後才能在乙太網路上傳輸。",
        "vi": "• Ý nghĩa của Đơn vị truyền tải tối đa (MTU)\n– Là độ dài dữ liệu tải tối đa (Maximum Payload) mà công nghệ Tầng liên kết dữ liệu (Data Link Layer) đó có thể chuyên chở.\n– Mỗi công nghệ liên kết dữ liệu có một mức MTU chuẩn riêng biệt.\n• Quy trình phân mảnh và tái lắp ráp\n– Thời điểm phân mảnh: Xảy ra khi độ dài gói tin IP lớn hơn kích thước Payload tối đa (MTU) mà Tầng liên kết dữ liệu cho phép.\n– Phân công xử lý: Bộ định tuyến (Router) hoặc thiết bị gửi thực hiện cắt nhỏ gói tin khi gặp mạng có MTU nhỏ; thiết bị đích chịu trách nhiệm thu thập các mảnh và tái lắp ráp (Reassembly) thành gói tin gốc.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Ví dụ sách giáo khoa: Gói tin IP dài 9180 Bytes phát từ mạng ATM (MTU = 9180 Bytes) khi đi qua mạng Ethernet (MTU = 1500 Bytes) sẽ gặp trở ngại quá khổ và buộc phải phân mảnh để truyền tiếp."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "鏈結層技術",
              "最大傳輸單位（MTU）",
              "備註"
            ],
            "rows": [
              [
                "乙太網路（Ethernet）",
                "1500 Bytes",
                "最常見區域網路技術"
              ],
              [
                "FDDI",
                "4352 Bytes",
                "光纖分散式資料介面"
              ],
              [
                "X.25",
                "1600 Bytes",
                "早期分封交換廣域網路"
              ],
              [
                "ATM",
                "9180 Bytes",
                "非同步傳輸模式"
              ],
              [
                "802.11",
                "2304 Bytes",
                "無線區域網路（不含加密位元）"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Công nghệ Tầng liên kết dữ liệu",
              "Đơn vị truyền tải tối đa (MTU)",
              "Ghi chú"
            ],
            "rows": [
              [
                "Ethernet (乙太網路)",
                "1500 Bytes",
                "Công nghệ mạng LAN phổ biến nhất"
              ],
              [
                "FDDI",
                "4352 Bytes",
                "Giao diện dữ liệu phân tán sợi quang"
              ],
              [
                "X.25",
                "1600 Bytes",
                "Mạng WAN chuyển mạch gói đời đầu"
              ],
              [
                "ATM (Asynchronous Transfer Mode)",
                "9180 Bytes",
                "Chế độ truyền bất đồng bộ"
              ],
              [
                "IEEE 802.11",
                "2304 Bytes",
                "Mạng không dây WLAN (chưa tính bit mã hóa)"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch07-c03",
      "no": 3,
      "title": {
        "zh": "IP 表頭結構與關鍵欄位",
        "vi": "Cấu trúc tiêu đề IP (IP Header) và các trường trọng yếu"
      },
      "definition": {
        "zh": "IP 封包由「IP 表頭（Header）」與「IP 承載資料（Payload）」兩部分組成；IP 表頭記錄了目的位址、來源位址、上層協定編號、封包識別碼、切割重組資訊與存活時間（TTL）等關鍵控制資訊，Payload 則裝載上層協定（如 TCP、UDP）的封包。",
        "vi": "Gói tin IP gồm hai phần chính là Tiêu đề IP (IP Header) và Dữ liệu tải IP (IP Payload); IP Header chứa toàn bộ thông tin điều khiển thiết yếu như địa chỉ đích, địa chỉ nguồn, mã giao thức tầng trên, mã định danh gói tin, thông tin phân mảnh và thời gian sống (TTL), còn IP Payload chứa gói tin của giao thức tầng trên (như TCP hoặc UDP)."
      },
      "why": {
        "zh": "在非連接式且動態路由的網路環境中，路由器與接收端需要充足的輔助資訊才能完成封包轉遞、還原錯序或被切割的封包、將資料正確交付給對應的上層協定，並防止故障路由導致封包在網路中無限迴圈而耗盡頻寬。",
        "vi": "Vì IP truyền theo kiểu phi kết nối và các gói tin có thể đi theo những tuyến đường khác nhau hoặc bị cắt nhỏ trên đường đi, bên nhận và các bộ định tuyến cần các trường thông tin chuẩn hóa trong tiêu đề để xác định đích đến, biết giao lại dữ liệu cho giao thức tầng trên nào, ghép đúng thứ tự mảnh gói tin, đồng thời tiêu hủy gói tin bị kẹt vòng lặp vĩnh viễn."
      },
      "content": {
        "zh": "• 定址與上層分派欄位\n– 目的位址（Destination Address, 32 Bits）：記錄目的端 IP 位址，是路由過程中最重要的依據。\n– 來源位址（Source Address, 32 Bits）：記錄來源端 IP 位址，供目的端回覆時使用。\n– 上層協定（Protocol, 8 Bits）：記錄 IP Payload 所載送的上層協定數值編號，讓目的端知道應交由何種上層協定處理。\n• 識別、排序與切割重組欄位\n– IP 封包識別碼（Identification, 16 Bits）：由來源端決定並依封包發出順序遞增 1（如 2001、2002、2003…）；可用於判斷錯序封包的原始順序，更是封包切割與重組時的關鍵辨識依據。\n– 切割與重組相關資訊：記錄於識別碼欄位之後的 Flags（3 Bits，含 Reserved、Don't Fragment、More Fragments）與 Fragment Offset（13 Bits）欄位中。\n• 存活時間（Time to Live, TTL）\n– 為 8 位元欄位（可設定值範圍為 1～255），用來限制 IP 封包在路由器之間傳送的次數，避免封包因路由異常而在網路中永遠流浪。\n– 不同作業系統預設初始值不同，例如 Windows 預設為 128，Linux 預設為 64（可自行修改）。\n– 封包每經過一部路由器，路由器就會將 TTL 值減 1；當路由器收到 TTL 為 1 的封包時，先減 1 使 TTL 變為 0，隨即直接丟棄該封包不再轉送。\n\n公式／規則／範例：\n▪ Windows 預設 TTL = 128；經過第 1 部路由器後變為 127，第 2 部變為 126，依此類推；當路由器收到 TTL = 1 的封包並減 1 成為 0 時即予以丟棄。\n▪ TTL 欄位長度為 8 Bits，可修改的數值最小為 1、最大為 255。",
        "vi": "• Các trường định địa chỉ và phân loại tầng trên\n– Địa chỉ đích (Destination Address, 32 Bits): Ghi địa chỉ IP của thiết bị đích, là thông tin quan trọng nhất để bộ định tuyến chuyển tiếp gói tin.\n– Địa chỉ nguồn (Source Address, 32 Bits): Ghi địa chỉ IP của thiết bị nguồn để bên đích biết đường phản hồi.\n– Giao thức tầng trên (Protocol, 8 Bits): Mã số 8 bit cho biết bên trong IP Payload đang chở gói tin của giao thức tầng trên nào (ví dụ ICMP, TCP, UDP).\n• Các trường định danh, sắp xếp và phân mảnh\n– Mã định danh gói tin (Identification, 16 Bits): Do thiết bị nguồn sinh ra và tăng dần thêm 1 theo thứ tự phát (ví dụ 2001, 2002, 2003…); dùng để khôi phục thứ tự gốc khi gói tin đến lệch thứ tự và làm cơ sở nhận diện khi phân mảnh/tái lắp ráp.\n– Thông tin phân mảnh & tái lắp ráp: Được lưu trong trường Cờ hiệu (Flags, 3 Bits) và Độ lệch mảnh (Fragment Offset, 13 Bits) ngay sau trường Identification.\n• Thời gian sống (Time to Live, TTL)\n– Trường 8 Bits (giá trị có thể chỉnh từ 1 đến 255) dùng để giới hạn số lần gói tin IP được truyền qua các bộ định tuyến, tránh tình trạng gói tin \"đi lạc\" vĩnh viễn trên mạng.\n– Giá trị khởi tạo mặc định tùy hệ điều hành: Windows mặc định 128, Linux mặc định 64 (người dùng có thể tự thay đổi).\n– Mỗi khi đi qua một bộ định tuyến (Router), giá trị TTL bị trừ đi 1; khi Router nhận được gói tin có TTL = 1, nó trừ 1 thành TTL = 0 và lập tức hủy bỏ (Drop) gói tin chứ không chuyển tiếp nữa.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Ví dụ TTL: Gói tin từ Windows (TTL = 128) qua Router 1 còn 127, qua Router 2 còn 126... Nếu Router nhận gói tin có TTL = 1 → trừ 1 thành 0 → hủy gói tin ngay lập tức.\n▪ Độ dài trường TTL là 8 Bits nên giá trị cấu hình hợp lệ tối thiểu là 1 và tối đa là 255."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "協定編號（Protocol）",
              "上層協定名稱",
              "說明"
            ],
            "rows": [
              [
                "1",
                "ICMP",
                "網際網路控制訊息協定（補助 IP 運作）"
              ],
              [
                "6",
                "TCP",
                "傳輸控制協定（連接式傳輸層協定）"
              ],
              [
                "17",
                "UDP",
                "使用者資料包協定（非連接式傳輸層協定）"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Mã số giao thức (Protocol Number)",
              "Tên giao thức (Protocol Name)",
              "Vai trò"
            ],
            "rows": [
              [
                "1",
                "ICMP",
                "Giao thức thông báo điều khiển liên mạng (hỗ trợ IP)"
              ],
              [
                "6",
                "TCP",
                "Giao thức điều khiển truyền vận (hướng kết nối)"
              ],
              [
                "17",
                "UDP",
                "Giao thức gói dữ liệu người dùng (phi kết nối)"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch07-c04",
      "no": 4,
      "title": {
        "zh": "IP 封包的三大傳送模式（Unicast、Broadcast、Multicast）",
        "vi": "Ba chế độ truyền gói tin IP (Unicast, Broadcast, Multicast)"
      },
      "definition": {
        "zh": "IP 封包的來源位址必定為單一裝置，但目的位址可代表單一或多個裝置；依據目的位址的對象範圍，IP 封包區分為單點傳送（Unicast）、廣播傳送（Broadcast）與多點傳送（Multicast）三種傳送模式。",
        "vi": "Trong tiêu đề IP, địa chỉ nguồn luôn chỉ đại diện cho một thiết bị, nhưng địa chỉ đích có thể đại diện cho một hoặc nhiều thiết bị; căn cứ vào phạm vi đối tượng của địa chỉ đích, việc truyền gói tin IP được chia thành 3 chế độ: Truyền đơn điểm (Unicast), Truyền quảng bá (Broadcast) và Truyền đa điểm (Multicast)."
      },
      "why": {
        "zh": "網際網路通訊不僅有一對一的資料存取，也存在區域網路內尋找鄰近裝置（如 ARP）或同時向特定群組傳遞即時影音的需求。若僅有單點傳送，向多部指定裝置傳遞相同資料會重複消耗頻寬；若一律使用廣播傳送，則會波及同網段內所有不相關的裝置，因此需要依情境區分三種模式。",
        "vi": "Ngoài giao tiếp 1-1 thông thường, mạng còn cần cơ chế gửi thông báo cho toàn bộ máy trong cùng mạng cục bộ (như ARP) hoặc phát luồng dữ liệu thời gian thực đến một nhóm máy chỉ định. Nếu dùng Unicast lặp lại nhiều lần sẽ lãng phí băng thông, còn dùng Broadcast lại làm phiền các thiết bị không liên quan, vì vậy cần phân tách rõ ba chế độ truyền này."
      },
      "content": {
        "zh": "• 單點傳送（Unicast）\n– 一對一的傳送模式，目的位址代表單一目的裝置，僅該裝置會處理此封包。\n– 網際網路上傳送的 IP 封包絕大多數屬於單點傳送封包。\n• 廣播傳送（Broadcast）\n– 一對全體的一對多傳送模式，目的位址代表某一個網路而非單一裝置，該網路內的所有裝置都會收到並處理此封包。\n– 部分協定必須透過廣播運作（例如 ARP），因此區域網路內無可避免會有廣播封包，但須小心使用以免波及全體裝置。\n– 層級區分：乙太網路廣播位於第 2 層（鏈結層），IP 廣播位於第 3 層（網路層），不可混淆。\n• 多點傳送（Multicast）\n– 介於單點與廣播之間的一對多傳送模式，目的位址代表「一群指定的裝置」，僅屬於該群組的裝置會收到此封包。\n– 適合傳送即時共享資訊，如召開網路會議、傳送即時股市資訊、播放串流影音（Streaming Video）。\n– 區域網路內較易實現；若要在網際網路上跨網傳送，沿途所有路由器都必須支援相關協定，這是多點傳送面臨較大的困難。\n\n公式／規則／範例：\n▪ 情境比較：傳送資料給網路上 10 部指定裝置（全網共 20 部）時，用 Unicast 須重覆傳送 10 次而浪費頻寬；用 Broadcast 會讓全部 20 部都處理封包而干擾無關裝置；用 Multicast 則可只傳一份給該 10 部指定裝置。",
        "vi": "• Truyền đơn điểm (Unicast)\n– Chế độ truyền 1-1: địa chỉ đích đại diện cho duy nhất một thiết bị, chỉ thiết bị đó xử lý gói tin.\n– Phần lớn các gói tin IP lưu thông trên Internet đều là gói tin Unicast.\n• Truyền quảng bá (Broadcast)\n– Chế độ truyền 1-tất cả trong một mạng: địa chỉ đích đại diện cho toàn bộ một mạng chứ không phải một máy đơn lẻ, nên mọi thiết bị trong mạng đó đều nhận và xử lý.\n– Một số giao thức bắt buộc dùng quảng bá (như ARP), nhưng cần cẩn trọng vì quảng bá ảnh hưởng đến toàn bộ thiết bị trong mạng.\n– Phân biệt tầng hoạt động: Quảng bá Ethernet nằm ở Tầng 2 (Data Link Layer), còn quảng bá IP nằm ở Tầng 3 (Network Layer).\n• Truyền đa điểm (Multicast)\n– Chế độ trung gian giữa Unicast và Broadcast (1-một nhóm chỉ định): gói tin chỉ gửi tới các thiết bị thuộc cùng một nhóm định danh.\n– Phù hợp truyền thông tin chia sẻ thời gian thực như họp trực tuyến, bảng giá chứng khoán trực tiếp, phát video trực tuyến (Streaming Video).\n– Dễ triển khai trong mạng LAN, nhưng để truyền xuyên Internet thì mọi bộ định tuyến dọc đường đều phải hỗ trợ các giao thức Multicast tương ứng (khó khăn lớn nhất).\n\nCông thức / Quy tắc / Ví dụ:\n▪ So sánh tình huống: Cần gửi cùng một dữ liệu cho 10 máy chỉ định trong mạng có 20 máy → Unicast phải gửi lặp 10 lần (tốn băng thông); Broadcast làm cả 20 máy đều phải xử lý (ảnh hưởng 10 máy không liên quan); Multicast chỉ gửi 1 lần tới đúng 10 máy trong nhóm."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "傳送模式",
              "對應關係",
              "接收處理對象",
              "典型應用與特性"
            ],
            "rows": [
              [
                "單點傳送（Unicast）",
                "一對一",
                "單一指定目的裝置",
                "網際網路上絕大多數封包（網頁瀏覽、檔案傳輸等）"
              ],
              [
                "廣播傳送（Broadcast）",
                "一對全網路",
                "指定網路內的全部裝置",
                "ARP 等區域網路探索協定；易波及不相關裝置"
              ],
              [
                "多點傳送（Multicast）",
                "一對特定群組",
                "屬於同一指定群組的多部裝置",
                "網路會議、即時股市、串流影音；跨網須沿途路由器支援"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Chế độ truyền",
              "Quan hệ gửi–nhận",
              "Đối tượng nhận và xử lý",
              "Ứng dụng & đặc điểm"
            ],
            "rows": [
              [
                "Truyền đơn điểm (Unicast)",
                "1 đối 1 (One-to-One)",
                "Duy nhất một thiết bị đích",
                "Chiếm đa số gói tin trên Internet (duyệt web, tải file...)"
              ],
              [
                "Truyền quảng bá (Broadcast)",
                "1 đối toàn mạng",
                "Tất cả thiết bị trong mạng chỉ định",
                "Cần thiết cho ARP...; dễ gây ảnh hưởng toàn bộ thiết bị trong LAN"
              ],
              [
                "Truyền đa điểm (Multicast)",
                "1 đối một nhóm chỉ định",
                "Các thiết bị đăng ký thuộc nhóm đó",
                "Họp trực tuyến, chứng khoán, Streaming Video; xuyên Internet cần Router dọc đường hỗ trợ"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch07-c05",
      "no": 5,
      "title": {
        "zh": "IPv4 位址表示法、IPv4 與 IPv6 比較暨等級式架構（Class A–E）",
        "vi": "Biểu diễn địa chỉ IPv4, So sánh IPv4/IPv6 và Phân lớp địa chỉ (Class A–E)"
      },
      "definition": {
        "zh": "IPv4 位址是由 32 Bits 組成的二進位數字，為便於閱讀通常分為 4 段 8 Bits 並以十進位與點號隔開表示；位址內部結構包含「網路位址（Network ID）」與「主機位址（Host ID）」兩部分，早期為配合不同規模網路需求與路由效率，依前導位元劃分為 Class A 至 Class E 五種等級（Classful）。",
        "vi": "Địa chỉ IPv4 gồm 32 Bits nhị phân được chia thành 4 đoạn 8 Bits và chuyển sang hệ thập phân ngăn cách bằng dấu chấm (mỗi đoạn từ 0–255); bên trong địa chỉ gồm hai phần là Địa chỉ mạng (Network ID) và Địa chỉ máy chủ (Host ID), và theo thiết kế ban đầu được chia thành 5 lớp từ Class A đến Class E dựa trên các bit dẫn đầu (Leading Bits)."
      },
      "why": {
        "zh": "純粹的 32 位元二進位數字難以記憶與抄寫，且早期 IP 路由並非以單一裝置為單位，而是以整個「網路」為基本轉送單位。因此必須將 IP 區分為網路位址與主機位址，並依網路大小設計不同長度的等級（Class）；然而 32 位元的位址空間終究有限，促成了 128 位元 IPv6 的制定。",
        "vi": "Chuỗi 32 bit 0/1 rất khó ghi nhớ hay chép lại nên cần dạng thập phân chấm; đồng thời vì định tuyến IP hoạt động theo đơn vị từng mạng chứ không theo từng máy riêng lẻ nên địa chỉ phải mang cả thông tin mạng lẫn máy chủ, và được phân thành các lớp kích thước lớn–vừa–nhỏ. Tuy nhiên không gian 32 bit vẫn quá hữu hạn trước bùng nổ Internet, dẫn tới sự ra đời của IPv6 128 bit."
      },
      "content": {
        "zh": "• 點分十進位表示法與 IPv4 / IPv6 位址空間\n– 將 32 Bits 切分為 4 段各 8 Bits（每個位元組十進位範圍為 0～255），轉換成十進位後以「.」隔開（如 203.74.205.111）。\n– IPv4 使用 32 Bits，理論上共有 2³² = 4,294,967,296（將近 43 億）個位址組合，面對全球需求已不敷使用。\n– IPv6（第 6 版 IP）採用 128 Bits，共有 2¹²⁸ 個位址組合，可提供極為充裕的位址空間。\n• IP 位址的雙層結構\n– 網路位址（Network ID）：位於 IP 位址前端，用來識別裝置所屬的網路（網段），IP 路由即依據 Network ID 決定將封包轉送至哪個網路。\n– 主機位址（Host ID）：位於 IP 位址後端，用來識別同一網段上個別的網路裝置；同一網段內的裝置擁有相同的 Network ID，彼此間以 Host ID 區分。\n• 等級式（Classful）分類與前導位元規則\n– Class A：前導位元為 0（第 1 位元組 < 128），網路位址 8 Bits、主機位址 24 Bits；共有 2⁷ = 128 個網路，每個網路可容納 2²⁴ = 16,777,216 個主機位址，多已分配給早期參與 ARPAnet 之機構，一般單位無法申請。\n– Class B：前導位元為二進位 10（128 ≤ 第 1 位元組 < 192，即 128.0.0.0～191.255.255.255），網路位址 16 Bits、主機位址 16 Bits；每個網路可容納 2¹⁶ = 65,536 個主機位址，常配給大型企業或 ISP。\n– Class C：前導位元為二進位 110（192 ≤ 第 1 位元組 < 224，即 192.0.0.0～223.255.255.255），網路位址 24 Bits、主機位址 8 Bits；每個網路可容納 2⁸ = 256 個主機位址，常配給小型網路。\n– 特殊等級：Class D 前導位元為 1110，專用於多點傳送（Multicast）；Class E 前導位元為 1111，保留未用。\n\n公式／規則／範例：\n▪ 快速判斷等級：觀察 IPv4 第 1 個十進位數字 → < 128 為 Class A；128～191 為 Class B；192～223 為 Class C。\n▪ 每組八位元組（Octet）範圍為 0～255，若任一段出現 ≥ 256 的數值（如 10.10.10.256）即為錯誤的 IPv4 位址。",
        "vi": "• Cách viết thập phân chấm (Dotted Decimal) và không gian IPv4 / IPv6\n– Chia 32 Bits thành 4 octet (mỗi đoạn 8 Bits), đổi mỗi octet sang số thập phân (0–255) và nối bằng dấu chấm (ví dụ 203.74.205.111).\n– IPv4 dùng 32 Bits, lý thuyết có 2³² = 4.294.967.296 (gần 4,3 tỷ) tổ hợp địa chỉ và đang đứng trước nguy cơ cạn kiệt.\n– IPv6 (phiên bản IP thứ 6) dùng 128 Bits, cung cấp không gian khổng lồ 2¹²⁸ địa chỉ.\n• Cấu trúc hai phần của địa chỉ IP\n– Địa chỉ mạng (Network ID): Phần đầu của IP, định danh mạng (phân đoạn mạng - Network Segment) chứa thiết bị; bộ định tuyến dựa vào Network ID để chuyển gói tin tới đúng mạng.\n– Địa chỉ máy chủ (Host ID): Phần sau của IP, dùng để phân biệt từng thiết bị riêng lẻ nằm trong cùng một Network ID.\n• Hệ thống phân lớp (Classful Addressing) và bit dẫn đầu (Leading Bits)\n– Class A: Bit dẫn đầu là 0 (octet đầu < 128), 8 Bits Network ID / 24 Bits Host ID; có 2⁷ = 128 mạng, mỗi mạng tối đa 2²⁴ = 16.777.216 Host ID (chủ yếu cấp cho cơ quan/tổ chức tham gia ARPAnet đời đầu).\n– Class B: 2 bit dẫn đầu là 10 nhị phân (128 ≤ octet đầu < 192, từ 128.0.0.0 đến 191.255.255.255), 16 Bits Network ID / 16 Bits Host ID; mỗi mạng 2¹⁶ = 65.536 Host ID (thường cấp cho doanh nghiệp lớn hoặc ISP).\n– Class C: 3 bit dẫn đầu là 110 nhị phân (192 ≤ octet đầu < 224, từ 192.0.0.0 đến 223.255.255.255), 24 Bits Network ID / 8 Bits Host ID; mỗi mạng 2⁸ = 256 Host ID (cấp cho mạng nhỏ).\n– Các lớp đặc biệt: Class D có bit dẫn đầu 1110 dùng riêng cho Multicast; Class E có bit dẫn đầu 1111 được giữ lại chưa sử dụng.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Nhận diện nhanh theo số đầu tiên: < 128 → Class A; 128–191 → Class B; 192–223 → Class C.\n▪ Mỗi đoạn 8 bit chỉ có giá trị từ 0 đến 255; nếu xuất hiện số ≥ 256 (như 10.10.10.256) thì đó là địa chỉ IPv4 sai."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "位址等級",
              "前導位元",
              "第 1 位元組範圍",
              "Network ID / Host ID 長度",
              "單一網路主機位址總數（理論值）"
            ],
            "rows": [
              [
                "Class A",
                "0",
                "0～127（< 128）",
                "8 Bits / 24 Bits",
                "2²⁴ = 16,777,216"
              ],
              [
                "Class B",
                "10",
                "128～191",
                "16 Bits / 16 Bits",
                "2¹⁶ = 65,536"
              ],
              [
                "Class C",
                "110",
                "192～223",
                "24 Bits / 8 Bits",
                "2⁸ = 256"
              ],
              [
                "Class D",
                "1110",
                "224～239",
                "專用於多點傳送（Multicast）",
                "—"
              ],
              [
                "Class E",
                "1111",
                "240～255",
                "保留未用",
                "—"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Lớp địa chỉ (Class)",
              "Bit dẫn đầu (Leading Bits)",
              "Phạm vi Octet đầu",
              "Độ dài Network ID / Host ID",
              "Số Host ID lý thuyết mỗi mạng"
            ],
            "rows": [
              [
                "Class A",
                "0",
                "0–127 (< 128)",
                "8 Bits / 24 Bits",
                "2²⁴ = 16.777.216"
              ],
              [
                "Class B",
                "10",
                "128–191",
                "16 Bits / 16 Bits",
                "2¹⁶ = 65.536"
              ],
              [
                "Class C",
                "110",
                "192–223",
                "24 Bits / 8 Bits",
                "2⁸ = 256"
              ],
              [
                "Class D",
                "1110",
                "224–239",
                "Dành riêng cho Multicast",
                "—"
              ],
              [
                "Class E",
                "1111",
                "240–255",
                "Dự trữ chưa sử dụng (Reserved)",
                "—"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch07-c06",
      "no": 6,
      "title": {
        "zh": "特殊 IP 位址（本網路、廣播、Loopback 與私人 IP 位址）",
        "vi": "Các địa chỉ IP đặc biệt (This network, Broadcast, Loopback và Private IP)"
      },
      "definition": {
        "zh": "在數學排列組合出的 2³² 個 IPv4 位址中，部分特定位元組合具有保留用途，不可指派給一般主機介面使用，包含代表網路本身的位址、廣播位址、本機迴路測試（Loopback）位址以及僅供內部網路使用的私人 IP 位址（Private IP Address）。",
        "vi": "Trong tổng số 2³² tổ hợp địa chỉ IPv4, một số giá trị được dành riêng cho các mục đích vận hành đặc biệt và không thể gán cho thiết bị thông thường, bao gồm địa chỉ mạng, địa chỉ quảng bá, địa chỉ lặp nội bộ (Loopback) và các dải địa chỉ IP riêng tư (Private IP Address)."
      },
      "why": {
        "zh": "網路運作需要表達「整個網段」、「向本網路或特定網路全體廣播」以及「在未連接實體網路卡時自我測試本機 TCP/IP 堆疊」等特殊語意；此外，許多不直接連上網際網路的內部網路也使用 TCP/IP 協定，若讓它們任意占用公開位址將造成衝突與浪費，因而劃設了私人 IP 區段。",
        "vi": "Giao thức mạng cần cách biểu diễn \"toàn bộ mạng này\", \"gửi quảng bá cho mọi máy\", hoặc \"tự kiểm tra ngăn xếp TCP/IP cục bộ mà không đẩy gói tin ra đường truyền vật lý\"; ngoài ra các mạng nội bộ dùng TCP/IP nhưng không nối trực tiếp Internet cần dải địa chỉ riêng để tránh trùng lặp và tiết kiệm kho IP công cộng."
      },
      "content": {
        "zh": "• 全 0 與全 1 的特殊保留意義\n– 主機位址全為 0：代表「這個網路（This network）」，例如 203.74.205.0 代表該 Class C 網路本身。\n– 主機位址全為 1：代表「對該網路的廣播位址（Directed Broadcast）」，例如對 203.74.205.0 網路送出目的地為 203.74.205.255 的封包，該網路上所有裝置皆會收到並處理（若沿途路由器支援，跨網亦能送達）。\n– 網路與主機位址皆為 1（255.255.255.255）：稱為「Limited」或「Local」廣播封包，僅限於所在區域網路內部接收，路由器不會轉發。\n• Loopback（迴路測試）位址\n– 佔用 Class A 的最後一個網路位址（前導位元 0 後的其餘網路位址位元皆為 1），即 127.X.Y.Z 整段，其中以 127.0.0.1 最常被使用。\n– 用來測試本機電腦的 TCP/IP 協定堆疊；目的地為 Loopback 位址的封包不會送到實體網路上，而是直接交由系統的 Loopback 驅動程式處理。\n• 私人 IP 位址（Private IP Address）\n– 在 Class A、B、C 中分別保留一段位址，供不直接連線至網際網路的內部網路自行使用。\n– 當 IP 封包的目的位址為私人 IP 位址時，網際網路上的路由器不會放行此種封包，因此私人 IP 無法直接在網際網路上定址流通（須透過 NAT 轉譯）。\n\n公式／規則／範例：\n▪ 實際可分配給主機的 IP 位址數量，必須扣除主機位址全為 0（網路位址）與全為 1（廣播位址）兩個保留位址，故實際可用數 = 2^h - 2。",
        "vi": "• Ý nghĩa đặc biệt của Host ID toàn 0 và toàn 1\n– Host ID toàn là 0: Đại diện cho \"Mạng này (This network)\", ví dụ 203.74.205.0 đại diện cho chính mạng Class C đó.\n– Host ID toàn là 1: Đại diện cho \"Quảng bá (Broadcast)\" tới toàn bộ thiết bị trong mạng đó (ví dụ gửi tới 203.74.205.255 sẽ tới mọi máy thuộc mạng 203.74.205.0; nếu các Router dọc đường hỗ trợ thì máy ở mạng khác cũng gửi được).\n– Cả Network ID và Host ID đều là 1 (255.255.255.255): Gọi là quảng bá giới hạn / cục bộ (Limited / Local Broadcast), phạm vi chỉ giới hạn trong chính mạng LAN hiện tại.\n• Địa chỉ Loopback (Kiểm tra nội bộ)\n– Chiếm toàn bộ Network ID cuối cùng của Class A (bit dẫn đầu là 0, các bit Network ID còn lại đều là 1), tức dải 127.X.Y.Z, trong đó 127.0.0.1 được dùng phổ biến nhất.\n– Dùng để kiểm tra giao thức TCP/IP ngay trên máy cục bộ; gói tin gửi tới địa chỉ Loopback sẽ không đi ra mạng vật lý mà do trình điều khiển Loopback của hệ thống tự xử lý.\n• Địa chỉ IP riêng tư (Private IP Address)\n– Được dành riêng trong cả ba lớp Class A, B, C để các mạng nội bộ không kết nối trực tiếp Internet tự sử dụng.\n– Bộ định tuyến trên Internet sẽ không cho phép gói tin mang địa chỉ đích là Private IP đi qua, nên Private IP không thể tự kết nối trực tiếp ra tài nguyên Internet.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Quy tắc tính số IP thực tế cấp được cho thiết bị: Phải trừ đi 2 địa chỉ đặc biệt (Host ID toàn 0 làm địa chỉ mạng và Host ID toàn 1 làm địa chỉ quảng bá), nên số Host khả dụng = 2^h - 2."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "特殊位址類別",
              "位址形式或範圍",
              "核心用途與路由限制"
            ],
            "rows": [
              [
                "本網路位址（This network）",
                "主機位址全為 0（如 203.74.205.0）",
                "識別該網段本身，不可配給單一主機"
              ],
              [
                "特定網路廣播位址",
                "主機位址全為 1（如 203.74.205.255）",
                "對指定網路內所有裝置廣播"
              ],
              [
                "Local / Limited 廣播",
                "255.255.255.255",
                "僅限對本機所在區域網路進行廣播"
              ],
              [
                "Loopback 位址",
                "127.X.Y.Z（最常用 127.0.0.1）",
                "測試本機 TCP/IP，封包不送出實體網路"
              ],
              [
                "Class A 私人 IP",
                "10.0.0.0 ～ 10.255.255.255",
                "內部網路專用，網際網路路由器不放行"
              ],
              [
                "Class B 私人 IP",
                "172.16.0.0 ～ 172.31.255.255",
                "內部網路專用，網際網路路由器不放行"
              ],
              [
                "Class C 私人 IP",
                "192.168.0.0 ～ 192.168.255.255",
                "內部網路專用，網際網路路由器不放行"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Loại địa chỉ đặc biệt",
              "Dạng thức / Dải địa chỉ",
              "Công dụng & giới hạn định tuyến"
            ],
            "rows": [
              [
                "Mạng này (This network)",
                "Host ID toàn bit 0 (vd: 203.74.205.0)",
                "Đại diện cho cả phân đoạn mạng, không gán cho máy trạm"
              ],
              [
                "Quảng bá tới mạng chỉ định",
                "Host ID toàn bit 1 (vd: 203.74.205.255)",
                "Gửi tới tất cả thiết bị thuộc mạng đích đó"
              ],
              [
                "Quảng bá cục bộ (Local / Limited)",
                "255.255.255.255",
                "Chỉ quảng bá trong phạm vi mạng LAN hiện tại"
              ],
              [
                "Địa chỉ Loopback",
                "127.X.Y.Z (thường dùng 127.0.0.1)",
                "Kiểm tra TCP/IP nội bộ, không đi ra card mạng vật lý"
              ],
              [
                "Private IP – Class A",
                "10.0.0.0 ～ 10.255.255.255",
                "Dùng trong mạng nội bộ, Router Internet không chuyển tiếp"
              ],
              [
                "Private IP – Class B",
                "172.16.0.0 ～ 172.31.255.255",
                "Dùng trong mạng nội bộ, Router Internet không chuyển tiếp"
              ],
              [
                "Private IP – Class C",
                "192.168.0.0 ～ 192.168.255.255",
                "Dùng trong mạng nội bộ, Router Internet không chuyển tiếp"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch07-c07",
      "no": 7,
      "title": {
        "zh": "子網路切割與子網路遮罩（Subnetting & Subnet Mask）",
        "vi": "Chia mạng con (Subnetting) và Mặt nạ mạng con (Subnet Mask)"
      },
      "definition": {
        "zh": "子網路（Subnet）是透過從主機位址借用前幾位元作為子網路位址，將單一大型 Class 網路在企業內部切分為多個較小的獨立網段；子網路遮罩（Subnet Mask）則是長度為 32 Bits、由連續的 1 跟上連續的 0 組成的輔助數值，用來讓裝置與路由器明確辨識 IP 位址中網路位址（含子網路）與主機位址的分界。",
        "vi": "Mạng con (Subnet) là kỹ thuật \"mượn\" một số bit đầu của phần Host ID làm địa chỉ mạng con (Subnet ID) để chia một mạng Class lớn thành nhiều mạng nhỏ hơn bên trong doanh nghiệp; Mặt nạ mạng con (Subnet Mask) là chuỗi 32 Bits gồm các bit 1 liên tiếp theo sau bởi các bit 0 liên tiếp dùng để đánh dấu ranh giới giữa Network ID (gồm cả Subnet ID) và Host ID."
      },
      "why": {
        "zh": "傳統 Class A/B/C 三種等級過於僵化：若將一個 Class B（65536 個位址）全數連入同一實體網路會造成廣播風暴與效能低落，若僅連接數十台電腦又造成嚴重浪費。此外，切割後 IP 前導位元並未改變，路由器無法再僅憑前導位元判斷網路位址長度，因此必須透過子網路遮罩來標示正確的位元分界。",
        "vi": "Thiết kế phân lớp A/B/C quá cứng nhắc: nếu nối cả 65.536 máy vào một mạng Class B duy nhất sẽ khiến hiệu năng sụt giảm nghiêm trọng, còn chỉ nối vài chục máy lại gây lãng phí cực lớn. Mặt khác, sau khi chia mạng con, các bit dẫn đầu của IP không đổi nên bộ định tuyến không thể tự suy ra độ dài Network ID mới chỉ từ bit dẫn đầu, do đó bắt buộc phải có Subnet Mask đi kèm để xác định ranh giới."
      },
      "content": {
        "zh": "• 子網路切割原理與運算規則\n– 從不變的原網路位址之後，向主機位址「借用」前 n 個位元作為子網路位址，即可形成 2ⁿ 個子網路。\n– 剩餘主機位址長度為 h Bits 時，每個子網路理論上共有 2ʰ 個位址，扣除主機位址不得全為 0 或 1 後，實際可用主機數為 2ʰ - 2 台。\n– 早期限制與現代實務：早期實作規定子網路位址亦不得全為 0 或 1（故須減 2 且不可只借 1 Bit），但目前多數軟硬體已無此限制，全 0 或全 1 的子網路位址皆可接受。\n– 切割彈性與外部透明性：已切出的子網路可再借位元進一步細分；所有切割設定皆在企業內部完成，須在內部路由器定義各子網路路由紀錄，但遠端網際網路路由器無須知道企業內部如何切割。\n• 子網路遮罩（Subnet Mask）規範與記法\n– 長度固定為 32 Bits，必須由「一串連續的 1」接上「一串連續的 0」組成（不可出現不連續的 1 或 0）。\n– 必須與 IP 位址配對使用才有意義：遮罩的 1 對應至 IP 的網路位址（含子網路），0 對應至主機位址。\n– 斜線記法（Prefix Notation）：如 168.95.192.1/21，「/21」表示子網路遮罩有 21 個連續的 1（即 255.255.248.0）。\n– 預設對應遮罩：Class A 為 255.0.0.0（/8）、Class B 為 255.255.0.0（/16）、Class C 為 255.255.255.0（/24）。\n\n公式／規則／範例：\n▪ 借位公式：借用 n 個主機位元 → 最多切出 2ⁿ 個子網路；剩餘 h 個主機位元 → 每個子網路可用主機 IP 數 = 2ʰ - 2（注意：借位後若僅剩 h = 1 Bit，2¹ - 2 = 0，實際上不可行）。\n▪ 實例計算 1（求網路位址）：IP = 192.168.1.134、遮罩 = 255.255.255.248 → 最後一組 .134 (10000110) 與 .248 (11111000) 比對，前 5 Bits 為子網路位址 10000，故所屬子網路位址為 192.168.1.128。\n▪ 實例計算 2（判斷可用性）：遮罩 255.255.255.224 下的 205.64.75.223 → .223 (11011111) 前 3 Bits 為子網路 110，後 5 Bits 主機位址全為 1，屬廣播位址，非設備可用 IP。\n▪ 實例計算 3（求子網路數與主機數）：Class B 網路 132.114.0.0 配遮罩 255.255.252.0 → 第 3 位元組借用 6 Bits（252 = 11111100₂），可切出 2⁶ = 64 個子網路；主機位元剩 2 + 8 = 10 Bits，每子網路可用 2¹⁰ - 2 = 1022 台主機。\n▪ 實例計算 4（反推遮罩）：Class C 網路至少須切出 13 個子網路 → 因 2³ = 8 < 13 < 2⁴ = 16，至少須借 4 Bits，遮罩為 255.255.255.240。",
        "vi": "• Nguyên lý chia mạng con và quy tắc tính toán\n– Giữ nguyên Network ID gốc, mượn n bit đầu của Host ID làm Subnet ID sẽ chia được thành 2ⁿ mạng con.\n– Nếu phần Host ID còn lại h Bits, mỗi mạng con có tổng cộng 2ʰ địa chỉ; trừ đi 2 địa chỉ toàn 0 và toàn 1, số IP thực tế cấp được cho thiết bị là 2ʰ - 2.\n– Hạn chế đời đầu và thực tế hiện nay: Trước đây Subnet ID cũng không được toàn 0 hoặc toàn 1 (nên không dùng được n = 1 bit), nhưng phần mềm và phần cứng hiện đại đa số đã bỏ hạn chế này và chấp nhận Subnet ID toàn 0 hoặc toàn 1.\n– Chia tiếp và tính trong suốt với bên ngoài: Mạng con có thể tiếp tục mượn thêm bit để chia nhỏ hơn; mọi thiết lập chia mạng con chỉ nằm nội bộ doanh nghiệp (cần khai báo bảng định tuyến trên các Router nội bộ), còn các Router bên ngoài Internet không cần biết cấu trúc chia bên trong.\n• Đặc điểm Mặt nạ mạng con (Subnet Mask) và ký hiệu gạch chéo\n– Độ dài đúng 32 Bits, bắt buộc cấu tạo bởi một dãy bit 1 liên tiếp rồi đến một dãy bit 0 liên tiếp (không được phép có bit 1 hay bit 0 ngắt quãng).\n– Chỉ có ý nghĩa khi đi cặp với địa chỉ IP: bit 1 của mặt nạ ánh xạ vào phần Network ID (kể cả Subnet ID), bit 0 ánh xạ vào phần Host ID.\n– Ký hiệu tiền tố (Prefix): Ví dụ 168.95.192.1/21 với con số 21 biểu thị số lượng bit 1 trong Subnet Mask (tức 255.255.248.0).\n– Mặt nạ mặc định của các lớp: Class A là 255.0.0.0 (/8), Class B là 255.255.0.0 (/16), Class C là 255.255.255.0 (/24).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Công thức cốt lõi: Mượn n bit làm Subnet ID → tạo 2ⁿ mạng con; còn h bit cho Host ID → mỗi mạng con có 2ʰ - 2 Host khả dụng (lưu ý nếu chỉ còn h = 1 bit thì 2¹ - 2 = 0 nên không khả thi).\n▪ Ví dụ 1 (Tìm địa chỉ mạng con): Máy có IP 192.168.1.134, Mask 255.255.255.248 → đổi octet cuối: 134 = 10000110₂ và 248 = 11111000₂ → 5 bit đầu là Subnet ID (10000) nên địa chỉ mạng con là 192.168.1.128.\n▪ Ví dụ 2 (Kiểm tra IP khả dụng): Mask 255.255.255.224 với IP 205.64.75.223 → 223 = 11011111₂ (3 bit Subnet = 110, 5 bit Host = 11111 toàn 1) → là địa chỉ Broadcast, không dùng gán cho thiết bị được.\n▪ Ví dụ 3 (Tính số mạng con và số Host): Mạng Class B 132.114.0.0 với Mask 255.255.252.0 → octet thứ 3 là 252 = 11111100₂ (mượn 6 bits) → chia tối đa 2⁶ = 64 mạng con; còn lại 2 + 8 = 10 bits Host → mỗi mạng con có 2¹⁰ - 2 = 1022 máy chủ.\n▪ Ví dụ 4 (Tìm Mask từ số mạng con cần thiết): Mạng Class C cần ít nhất 13 mạng con → vì 2³ = 8 < 13 < 2⁴ = 16 nên phải mượn ít nhất 4 bits → Mask là 255.255.255.240."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "等級（預設主機位元）",
              "借用子網路位元數 n",
              "產生子網路數（2ⁿ）",
              "每子網路理論位址數",
              "每子網路實際可用主機數（2ʰ - 2）"
            ],
            "rows": [
              [
                "Class B（16 Bits）",
                "2 Bits",
                "4",
                "16,384",
                "16,382"
              ],
              [
                "Class B（16 Bits）",
                "3 Bits",
                "8",
                "8,192",
                "8,190"
              ],
              [
                "Class C（8 Bits）",
                "2 Bits（/26，.192）",
                "4",
                "64",
                "62"
              ],
              [
                "Class C（8 Bits）",
                "3 Bits（/27，.224）",
                "8",
                "32",
                "30"
              ],
              [
                "Class C（8 Bits）",
                "4 Bits（/28，.240）",
                "16",
                "16",
                "14"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Lớp mạng (Số bit Host gốc)",
              "Số bit mượn n",
              "Số mạng con tạo thành (2ⁿ)",
              "Tổng số địa chỉ mỗi mạng con",
              "Số Host khả dụng thực tế (2ʰ - 2)"
            ],
            "rows": [
              [
                "Class B (16 Bits)",
                "2 Bits",
                "4",
                "16.384",
                "16.382"
              ],
              [
                "Class B (16 Bits)",
                "3 Bits",
                "8",
                "8.192",
                "8.190"
              ],
              [
                "Class C (8 Bits)",
                "2 Bits (/26, .192)",
                "4",
                "64",
                "62"
              ],
              [
                "Class C (8 Bits)",
                "3 Bits (/27, .224)",
                "8",
                "32",
                "30"
              ],
              [
                "Class C (8 Bits)",
                "4 Bits (/28, .240)",
                "16",
                "16",
                "14"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch07-c08",
      "no": 8,
      "title": {
        "zh": "無等級 IP 位址與超網路由（CIDR / Supernet）",
        "vi": "Định tuyến liên miền không phân lớp và Siêu mạng (CIDR / Supernet)"
      },
      "definition": {
        "zh": "無等級網域間路由（Classless Inter-Domain Routing, CIDR），又稱超網路（Supernet），是一種捨棄傳統 A/B/C 固定邊界、改以子網路遮罩彈性定義較短或任意長度網路位址的 IP 劃分方式，可將多個連續的 Class C 網路合併為單一網段，或精準切分出任意符合需求大小的位址區塊。",
        "vi": "Định tuyến liên miền không phân lớp (Classless Inter-Domain Routing, CIDR), còn gọi là Siêu mạng (Supernet), là phương thức phân chia địa chỉ IP loại bỏ ranh giới cứng của Class A/B/C để dùng Subnet Mask định nghĩa phần Network ID có độ dài linh hoạt hơn, cho phép gộp nhiều mạng Class C liên tiếp thành một khối hoặc cấp phát dải IP sát với nhu cầu thực tế."
      },
      "why": {
        "zh": "隨著網際網路普及，需求介於 Class C（256 個）與 Class B（65536 個）之間的中型企業被迫申請 Class B 位址（如需要 1500 個 IP 卻浪費超過 64000 個），導致 Class B 面臨嚴重缺貨危機而 Class C 卻成長緩慢。CIDR 透過合併多個連續 Class C 位址取代分配整個 Class B，大幅減少 IPv4 位址空間的浪費。",
        "vi": "Khi mạng cá nhân và doanh nghiệp bùng nổ, các công ty cần khoảng vài nghìn IP (lớn hơn mức 256 của Class C nhưng nhỏ hơn rất nhiều so với 65.536 của Class B) buộc phải xin cấp Class B, khiến phần lớn địa chỉ bị bỏ phí và đẩy kho Class B tới bờ vực cạn kiệt trong khi Class C vẫn dư dả. CIDR ra đời để gộp nhiều mạng Class C liên tiếp cấp cho các đơn vị này nhằm tiết kiệm tối đa không gian IPv4."
      },
      "content": {
        "zh": "• CIDR 合併網路的兩項必要條件\n– 用來合併的 Class C 網路位址在數值上必然是「連續的」。\n– 用來合併的 Class C 網路位址數目必然是「2 的冪方數」（例如 2、4、8、16 個）。\n• 子網路（Subnet）與超網路（Supernet）的異同\n– 技術本質相同：兩者皆使用子網路遮罩重新定義網路位址長度，可說是一體的兩面。\n– 方向差異：子網路定義「較長」的網路位址以切割網路；超網路（CIDR）定義「較短」的網路位址以合併多個網路，並在實作上可彈性分配任意前綴長度（例如 /21、/30）。\n• CIDR 主機可用規則\n– CIDR 仍須遵守主機位址不得全為 0 或全為 1 的規則；例如 /30 網段雖有 2² = 4 個位址，但實際可用主機位址僅 2 個。\n\n公式／規則／範例：\n▪ 實例：企業需 1500 個 IP 位址 → 合併 203.74.200.0 ～ 203.74.207.0 共 8 個連續 Class C 網路，表示為 203.74.200.0/21（遮罩 255.255.248.0），提供 2¹¹ = 2048 個位址（扣頭尾共 2046 可用），成功省下 1 個 Class B 空間。\n▪ 極簡分配實例：ISP 分配 128.211.176.212/30 給只有兩部電腦的個人公司，僅提供 4 - 2 = 2 個可用主機位址。",
        "vi": "• Hai điều kiện bắt buộc khi gộp mạng Class C theo CIDR\n– Các địa chỉ mạng Class C đem gộp bắt buộc phải liên tiếp nhau.\n– Số lượng mạng Class C đem gộp bắt buộc phải là lũy thừa của 2 (như 2, 4, 8, 16 mạng).\n• Quan hệ giữa Mạng con (Subnet) và Siêu mạng (Supernet)\n– Cùng bản chất kỹ thuật: Cả hai đều dùng Subnet Mask để định nghĩa lại độ dài Network ID, như hai mặt của một đồng xu.\n– Khác hướng áp dụng: Subnet định nghĩa Network ID dài hơn để chia nhỏ mạng, còn CIDR/Supernet định nghĩa Network ID ngắn hơn để gộp mạng, và có thể áp dụng linh hoạt cho mọi dải IP (ví dụ /21 hoặc /30).\n• Quy tắc Host khả dụng trong CIDR\n– CIDR vẫn tuân thủ quy tắc không dùng Host ID toàn 0 và toàn 1; ví dụ dải /30 có 2² = 4 địa chỉ nhưng thực tế chỉ dùng được 2 địa chỉ cho thiết bị.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Ví dụ gộp mạng: Doanh nghiệp Y cần 1500 IP → gộp 8 mạng Class C liên tiếp từ 203.74.200.0 đến 203.74.207.0 thành 203.74.200.0/21 (Mask 255.255.248.0), cấp 2¹¹ = 2048 địa chỉ (2046 khả dụng), tiết kiệm trọn vẹn 1 mạng Class B.\n▪ Ví dụ chia nhỏ linh hoạt: ISP cấp 128.211.176.212/30 cho công ty nhỏ chỉ có 2 máy tính (chỉ 4 - 2 = 2 địa chỉ Host khả dụng)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較面向",
              "子網路（Subnet）",
              "超網路（Supernet / CIDR）"
            ],
            "rows": [
              [
                "網路位址長度變化",
                "利用遮罩定義「較長」的網路位址",
                "利用遮罩定義「較短」的網路位址"
              ],
              [
                "主要目的",
                "將單一較大網路切割為 2、4、8、16 等 2 冪方數個子網路",
                "將 2、4、8、16 等連續小網路合併為一個較大的網段"
              ],
              [
                "解決的問題",
                "內部網段過大造成管理困難與效能低落",
                "Class B 位址枯竭與空間浪費，讓全球 IP 分配更具彈性"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Khía cạnh so sánh",
              "Mạng con (Subnet)",
              "Siêu mạng (Supernet / CIDR)"
            ],
            "rows": [
              [
                "Thay đổi độ dài Network ID",
                "Dùng mặt nạ định nghĩa Network ID \"dài hơn\"",
                "Dùng mặt nạ định nghĩa Network ID \"ngắn hơn\""
              ],
              [
                "Mục đích thao tác",
                "Chia mạng hiện có thành 2, 4, 8, 16... mạng con",
                "Gộp 2, 4, 8, 16... mạng liên tiếp thành một mạng lớn"
              ],
              [
                "Vấn đề giải quyết",
                "Tránh miền quảng bá quá lớn và tăng tính quản trị nội bộ",
                "Giải cứu tình trạng cạn kiệt Class B và phân bổ IPv4 linh hoạt"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch07-c09",
      "no": 9,
      "title": {
        "zh": "網路位址轉譯（NAT 與 NAPT / IP 偽裝）",
        "vi": "Dịch địa chỉ mạng (NAT và NAPT / IP Masquerade)"
      },
      "definition": {
        "zh": "網路位址轉譯（Network Address Translation / Translator, NAT）於 1994 年正式發表，是架設於內部私人網路與外部網際網路邊界的位址轉換技術；其中最普遍的改良形式 NAPT（Network Address Port Translation，又稱 IP 偽裝 IP Masquerade）能透過記錄 TCP/UDP 連接埠編號，讓眾多使用私人 IP 的裝置共用少數甚至單一合法公共 IP 上網。",
        "vi": "Dịch địa chỉ mạng (Network Address Translation / Translator, NAT), công bố chính thức năm 1994, là kỹ thuật chuyển đổi giữa địa chỉ IP riêng tư (Private IP) nội bộ và địa chỉ IP hợp lệ công cộng (Public/Legal IP) tại thiết bị biên; dạng phổ biến nhất hiện nay là NAPT (Network Address Port Translation, còn gọi là IP Masquerade - ngụy trang IP) dùng số cổng (Port) TCP/UDP để cho phép nhiều máy dùng Private IP dùng chung một địa chỉ IP hợp lệ."
      },
      "why": {
        "zh": "企業或家庭用戶所能向 ISP 申請到的合法公共 IP 位址數量非常有限，無法讓所有內部裝置各自擁有一個合法 IP。透過結合無法直接在網際網路流通的私人 IP 與邊界 NAT 設備的位址／連接埠轉譯機制，大幅延續了 IPv4 的可用壽命。",
        "vi": "Số lượng địa chỉ IP hợp lệ mà doanh nghiệp hay hộ gia đình xin được từ ISP rất có hạn, không đủ gán riêng cho từng thiết bị. Kết hợp dải Private IP nội bộ với cơ chế chuyển đổi địa chỉ và cổng tại thiết bị NAT (như bộ chia mạng băng thông rộng hoặc tính năng chia sẻ kết nối trên hệ điều hành) đã giúp giải quyết bài toán thiếu hụt địa chỉ IPv4."
      },
      "content": {
        "zh": "• NAT 的三種運作類型\n– 靜態 NAT（Static NAT）：1 個私人 IP 固定對應 1 個合法 IP，私人 IP 與合法 IP 數量相同（如 10 對 10），通常基於安全隔離需求而設。\n– 動態 NAT（Dynamic NAT）：1 個私人 IP 對應 1 個不固定的合法 IP（如 20 人共用 15 個合法 IP）；上網時臨時配發，若池內合法 IP 用盡，後續裝置便無法上網。\n– NAPT（Network Address Port Translation）：動態 NAT 的改良，利用記錄 TCP/UDP 連接埠（Port）編號，讓多個私人 IP 共用同一個合法 IP，又稱為「IP 偽裝（IP Masquerade）」，是目前寬頻分享器最普遍提供的 NAT 功能。\n• NAPT 封包轉換原理與實作\n– 硬體／軟體架構：NAT 主機通常連接內部私人 IP 網段與外部合法 IP 網段（也可利用軟體模擬虛擬網路卡，例如 Windows 的 WAN Miniport 與 ICS 網際網路連線共用，或家用寬頻／無線分享器）。\n– 對外送出封包：NAT 主機將封包的來源私人 IP 改寫為 NAT 的合法 IP，並以本機產生的 NAT 連接埠取代原來源連接埠（建立「私人 IP：原 Port ↔ NAT Port」對應紀錄）。\n– 對內接收封包：外部伺服器回傳封包至 NAT 合法 IP 與 NAT 連接埠後，NAT 主機查詢對應表，將目的 IP 與目的連接埠還原回該用戶端原本的私人 IP 與應用程式連接埠。\n• NAT 的使用限制與注意事項\n– 僅適用 TCP/UDP 應用程式：因仰賴 TCP/UDP 連接埠編號辨識對應主機，必須使用 TCP/UDP 協定的應用程式才能透過 NAPT 連線。\n– 無法使用某些加密協定：若封包經過 IPSec 等協定加密，會使 NAT 機制無法辨識加密後的封包內容，導致無法執行轉譯與遞送。\n– 增加 NAT 主機運算負擔：必須持續追蹤並記錄大量 TCP/UDP 連接埠與私人 IP 的對應關係，多台電腦同時上網會消耗 NAT 主機不少運算資源。\n\n公式／規則／範例：\n▪ 課本實例流程：用戶端 (192.168.0.200:5000) → 存取 Web 伺服器 (203.74.253.1:80) → NAT 主機記錄「NAT Port 6000 ↔ 192.168.0.200:5000」，將來源改寫為 (63.192.168.1:6000) 送出 → Web 回傳至 (63.192.168.1:6000) → NAT 查表還原目的地為 (192.168.0.200:5000) 交給用戶端。",
        "vi": "• Ba loại hình triển khai NAT\n– NAT tĩnh (Static NAT): 1 Private IP ánh xạ cố định vào 1 IP hợp lệ (số lượng 2 bên bằng nhau, vd 10 đối 10), thường dùng khi cần bảo mật/cách ly.\n– NAT động (Dynamic NAT): 1 Private IP ánh xạ vào 1 IP hợp lệ không cố định từ nhóm IP dùng chung (vd 20 nhân viên dùng chung 15 IP hợp lệ); khi 15 IP đều đang bận thì máy thứ 16 không thể lên mạng.\n– NAPT (Network Address Port Translation): Cải tiến từ Dynamic NAT bằng cách ghi nhớ số cổng (Port) TCP/UDP, giúp nhiều Private IP dùng chung một IP hợp lệ duy nhất (còn gọi là IP Masquerade); hầu hết thiết bị chia mạng hiện nay đều dùng cơ chế này.\n• Nguyên lý hoạt động của NAPT và mô hình triển khai\n– Cấu trúc giao diện: Máy NAT nối với mạng nội bộ (Private IP) và mạng ngoài (IP hợp lệ); có thể dùng 2 card mạng vật lý hoặc card mạng ảo giả lập bằng phần mềm (như WAN Miniport và tính năng ICS - Internet Connection Sharing trên Windows, hoặc bộ chia sẻ băng thông rộng gia đình).\n– Chiều gửi ra ngoài: Máy NAT đổi Source IP từ Private IP sang IP hợp lệ của máy NAT, đồng thời gán một NAT Port đại diện cho cặp (Private IP nguồn : Port nguồn gốc).\n– Chiều nhận từ ngoài về: Khi máy chủ ngoài trả gói tin về IP hợp lệ và NAT Port đó, máy NAT tra bảng ánh xạ để đổi Destination IP và Destination Port về lại đúng máy nội bộ ban đầu.\n• Hạn chế và lưu ý khi sử dụng NAT\n– Chỉ hỗ trợ ứng dụng dùng TCP/UDP: Vì NAPT dựa vào số cổng (Port) TCP/UDP để phân biệt từng máy khách trong mạng LAN.\n– Không dùng được với một số giao thức mã hóa: Các giao thức mã hóa gói tin như IPSec khiến cơ chế NAT không đọc được nội dung bên trong nên không thể dịch và chuyển tiếp gói tin.\n– Tăng tải tính toán cho máy NAT: Thiết bị NAT phải liên tục ghi chép và theo dõi bảng ánh xạ giữa số cổng TCP/UDP và các Private IP, tiêu tốn nhiều tài nguyên khi có đông máy truy cập cùng lúc.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Luồng minh họa NAPT: Máy khách (192.168.0.200:5000) truy cập Web Server (203.74.253.1:80) → Máy NAT ghi ánh xạ NAT Port 6000 ↔ 192.168.0.200:5000, đổi nguồn thành (63.192.168.1:6000) gửi đi → Web Server trả về (63.192.168.1:6000) → Máy NAT tra bảng đổi đích thành (192.168.0.200:5000) trả về máy khách."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "NAT 類型",
              "私人 IP 與合法 IP 對應方式",
              "是否依賴連接埠（Port）記錄",
              "特性與應用場景"
            ],
            "rows": [
              [
                "靜態 NAT（Static NAT）",
                "一對一固定對應（數量須相同）",
                "否",
                "不會節省 IP 數量，主要用於安全隔離需求"
              ],
              [
                "動態 NAT（Dynamic NAT）",
                "一對一不固定對應（共用合法 IP 池）",
                "否",
                "適合不會全員同時上網的環境；合法 IP 用盡即無法上網"
              ],
              [
                "NAPT（IP 偽裝）",
                "多對一共用單一或少數合法 IP",
                "是（記錄 TCP/UDP 連接埠編號）",
                "最省合法 IP，目前寬頻分享器與作業系統預設採用的形式"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Loại NAT",
              "Cách ánh xạ Private IP ↔ IP hợp lệ",
              "Có theo dõi số cổng (Port) không?",
              "Đặc điểm và phạm vi áp dụng"
            ],
            "rows": [
              [
                "NAT tĩnh (Static NAT)",
                "1-1 cố định (số lượng bằng nhau)",
                "Không",
                "Không tiết kiệm số lượng IP, chủ yếu phục vụ nhu cầu bảo mật"
              ],
              [
                "NAT động (Dynamic NAT)",
                "1-1 không cố định (cấp từ bể IP hợp lệ)",
                "Không",
                "Phù hợp nơi ít khi truy cập đồng thời; hết IP hợp lệ sẽ nghẽn kết nối"
              ],
              [
                "NAPT (IP Masquerade)",
                "Nhiều-1 (dùng chung 1 hoặc ít IP hợp lệ)",
                "Có (ghi nhận số cổng TCP/UDP)",
                "Tiết kiệm IP tối đa; là chuẩn mặc định trên Router/chia mạng gia đình"
              ]
            ]
          }
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "net-ch07-q001",
      "chapter": "ch07",
      "no": 1,
      "question": {
        "zh": "何者不是 IP 封包的傳送模式？",
        "vi": "何者不是 IP 封包的傳送模式？"
      },
      "options": [
        {
          "key": "A",
          "zh": "單點傳送",
          "vi": "單點傳送"
        },
        {
          "key": "B",
          "zh": "訊框傳送",
          "vi": "訊框傳送"
        },
        {
          "key": "C",
          "zh": "廣播傳送",
          "vi": "廣播傳送"
        },
        {
          "key": "D",
          "zh": "多點傳送",
          "vi": "多點傳送"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "\"單點傳送\" (Unicast) là chế độ truyền 1-1 cơ bản và phổ biến nhất của gói tin IP trên Internet.",
          "vi": "\"單點傳送\" (Unicast) là chế độ truyền 1-1 cơ bản và phổ biến nhất của gói tin IP trên Internet."
        },
        "B": {
          "zh": "Theo mục 7-2 của sách giáo khoa, gói tin IP chỉ có 3 chế độ truyền dựa theo địa chỉ đích gồm: Truyền đơn điểm (Unicast / 單點傳送), Truyền quảng bá (Broadcast / 廣播傳送) và Truyền đa điểm (Multicast / 多點傳送). \"訊框傳送\" (truyền khung dữ liệu - Frame) thuộc khái niệm của Tầng liên kết dữ liệu (Data Link Layer), không phải chế độ truyền gói tin IP.",
          "vi": "Theo mục 7-2 của sách giáo khoa, gói tin IP chỉ có 3 chế độ truyền dựa theo địa chỉ đích gồm: Truyền đơn điểm (Unicast / 單點傳送), Truyền quảng bá (Broadcast / 廣播傳送) và Truyền đa điểm (Multicast / 多點傳送). \"訊框傳送\" (truyền khung dữ liệu - Frame) thuộc khái niệm của Tầng liên kết dữ liệu (Data Link Layer), không phải chế độ truyền gói tin IP."
        },
        "C": {
          "zh": "\"廣播傳送\" (Broadcast) là chế độ truyền 1-tất cả thiết bị trong cùng một mạng của gói tin IP (ví dụ phục vụ ARP).",
          "vi": "\"廣播傳送\" (Broadcast) là chế độ truyền 1-tất cả thiết bị trong cùng một mạng của gói tin IP (ví dụ phục vụ ARP)."
        },
        "D": {
          "zh": "\"多點傳送\" (Multicast) là chế độ truyền gói tin IP tới một nhóm thiết bị chỉ định (họp trực tuyến, streaming).",
          "vi": "\"多點傳送\" (Multicast) là chế độ truyền gói tin IP tới một nhóm thiết bị chỉ định (họp trực tuyến, streaming)."
        }
      },
      "tip": {
        "zh": "Khung dữ liệu (訊框 / Frame) là đơn vị của Tầng 2 (Data Link Layer), không phải chế độ truyền ở Tầng 3 (IP).",
        "vi": "Khung dữ liệu (訊框 / Frame) là đơn vị của Tầng 2 (Data Link Layer), không phải chế độ truyền ở Tầng 3 (IP)."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 4: Ba chế độ truyền gói tin IP (Unicast, Broadcast, Multicast).",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 4: Ba chế độ truyền gói tin IP (Unicast, Broadcast, Multicast)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q002",
      "chapter": "ch07",
      "no": 2,
      "question": {
        "zh": "IP 封包需要切割和重組的原因是？",
        "vi": "IP 封包需要切割和重組的原因是？"
      },
      "options": [
        {
          "key": "A",
          "zh": "鏈結層的 MTU 不同",
          "vi": "鏈結層的 MTU 不同"
        },
        {
          "key": "B",
          "zh": "鏈結層的傳輸介質不同",
          "vi": "鏈結層的傳輸介質不同"
        },
        {
          "key": "C",
          "zh": "網路層的位址不同",
          "vi": "網路層的位址不同"
        },
        {
          "key": "D",
          "zh": "網路層的延遲太久",
          "vi": "網路層的延遲太久"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 7-1-2, mỗi công nghệ Tầng liên kết dữ liệu (Data Link Layer) có Đơn vị truyền tải tối đa (MTU) khác nhau (ví dụ ATM là 9180 Bytes còn Ethernet chỉ 1500 Bytes). Khi gói tin IP từ mạng có MTU lớn đi qua mạng có MTU nhỏ hơn, nó phải được phân mảnh (切割) cho vừa kích thước tải tối đa rồi mới tái lắp ráp (重組) tại đích.",
          "vi": "Theo mục 7-1-2, mỗi công nghệ Tầng liên kết dữ liệu (Data Link Layer) có Đơn vị truyền tải tối đa (MTU) khác nhau (ví dụ ATM là 9180 Bytes còn Ethernet chỉ 1500 Bytes). Khi gói tin IP từ mạng có MTU lớn đi qua mạng có MTU nhỏ hơn, nó phải được phân mảnh (切割) cho vừa kích thước tải tối đa rồi mới tái lắp ráp (重組) tại đích."
        },
        "B": {
          "zh": "Sự khác biệt về môi trường truyền dẫn vật lý (cáp đồng, cáp quang, sóng vô tuyến) không trực tiếp buộc phải cắt nhỏ gói tin IP nếu giới hạn kích thước khung đủ lớn.",
          "vi": "Sự khác biệt về môi trường truyền dẫn vật lý (cáp đồng, cáp quang, sóng vô tuyến) không trực tiếp buộc phải cắt nhỏ gói tin IP nếu giới hạn kích thước khung đủ lớn."
        },
        "C": {
          "zh": "Địa chỉ tầng mạng (IP Address) khác nhau được xử lý bằng định tuyến (Routing) hoặc NAT, không phải nguyên nhân gây phân mảnh gói tin.",
          "vi": "Địa chỉ tầng mạng (IP Address) khác nhau được xử lý bằng định tuyến (Routing) hoặc NAT, không phải nguyên nhân gây phân mảnh gói tin."
        },
        "D": {
          "zh": "Độ trễ tầng mạng (Delay) lớn ảnh hưởng đến thời gian truyền hoặc timeout, không dẫn đến việc cắt nhỏ gói tin IP.",
          "vi": "Độ trễ tầng mạng (Delay) lớn ảnh hưởng đến thời gian truyền hoặc timeout, không dẫn đến việc cắt nhỏ gói tin IP."
        }
      },
      "tip": {
        "zh": "Nhớ từ khóa gắn liền với \"切割和重組\" (Fragmentation & Reassembly) chính là \"鏈結層的 MTU\" (Maximum Transmission Unit).",
        "vi": "Nhớ từ khóa gắn liền với \"切割和重組\" (Fragmentation & Reassembly) chính là \"鏈結層的 MTU\" (Maximum Transmission Unit)."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 2: Phân mảnh, Tái lắp ráp gói tin IP và MTU.",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 2: Phân mảnh, Tái lắp ráp gói tin IP và MTU."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q003",
      "chapter": "ch07",
      "no": 3,
      "question": {
        "zh": "下列何者是錯誤的 IPv4 位址？",
        "vi": "下列何者是錯誤的 IPv4 位址？"
      },
      "options": [
        {
          "key": "A",
          "zh": "168.95.192.1",
          "vi": "168.95.192.1"
        },
        {
          "key": "B",
          "zh": "127.0.0.1",
          "vi": "127.0.0.1"
        },
        {
          "key": "C",
          "zh": "10.10.10.256",
          "vi": "10.10.10.256"
        },
        {
          "key": "D",
          "zh": "214.120.22.10",
          "vi": "214.120.22.10"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "168.95.192.1 có cả 4 đoạn nằm trong [0, 255], là địa chỉ IPv4 Class B hợp lệ.",
          "vi": "168.95.192.1 có cả 4 đoạn nằm trong [0, 255], là địa chỉ IPv4 Class B hợp lệ."
        },
        "B": {
          "zh": "127.0.0.1 có cả 4 đoạn nằm trong [0, 255], là địa chỉ Loopback hợp lệ dùng kiểm tra TCP/IP nội bộ.",
          "vi": "127.0.0.1 có cả 4 đoạn nằm trong [0, 255], là địa chỉ Loopback hợp lệ dùng kiểm tra TCP/IP nội bộ."
        },
        "C": {
          "zh": "Địa chỉ IPv4 gồm 32 Bits chia thành 4 đoạn 8 Bits; mỗi đoạn biểu diễn giá trị thập phân từ 0 đến 255 (2⁸ - 1). Trong đáp án C (10.10.10.256), đoạn cuối có giá trị 256 vượt quá giới hạn 255 nên đây là địa chỉ IPv4 không hợp lệ.",
          "vi": "Địa chỉ IPv4 gồm 32 Bits chia thành 4 đoạn 8 Bits; mỗi đoạn biểu diễn giá trị thập phân từ 0 đến 255 (2⁸ - 1). Trong đáp án C (10.10.10.256), đoạn cuối có giá trị 256 vượt quá giới hạn 255 nên đây là địa chỉ IPv4 không hợp lệ."
        },
        "D": {
          "zh": "214.120.22.10 có cả 4 đoạn nằm trong [0, 255], là địa chỉ IPv4 Class C hợp lệ.",
          "vi": "214.120.22.10 có cả 4 đoạn nằm trong [0, 255], là địa chỉ IPv4 Class C hợp lệ."
        }
      },
      "tip": {
        "zh": "Gặp câu hỏi địa chỉ IPv4 sai, kiểm tra ngay xem có đoạn nào >= 256 hoặc có nhiều/ít hơn 4 đoạn không.",
        "vi": "Gặp câu hỏi địa chỉ IPv4 sai, kiểm tra ngay xem có đoạn nào >= 256 hoặc có nhiều/ít hơn 4 đoạn không."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 5: Biểu diễn địa chỉ IPv4 và Phân lớp địa chỉ.",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 5: Biểu diễn địa chỉ IPv4 và Phân lớp địa chỉ."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q004",
      "chapter": "ch07",
      "no": 4,
      "question": {
        "zh": "以下敘述何者錯誤？",
        "vi": "以下敘述何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "NAT 可以解決 IPv4 位址不足的問題",
          "vi": "NAT 可以解決 IPv4 位址不足的問題"
        },
        {
          "key": "B",
          "zh": "坊間販售的寬頻分享器都具有 NAT 功能",
          "vi": "坊間販售的寬頻分享器都具有 NAT 功能"
        },
        {
          "key": "C",
          "zh": "因為 NAPT 記錄了封包編號，所以可以讓多個私人 IP 位址共用一個合法 IP 位址",
          "vi": "因為 NAPT 記錄了封包編號，所以可以讓多個私人 IP 位址共用一個合法 IP 位址"
        },
        {
          "key": "D",
          "zh": "可以用軟體模擬出 NAT 功能",
          "vi": "可以用軟體模擬出 NAT 功能"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng: NAT giúp tái sử dụng dải Private IP trong nội bộ, trực tiếp giải quyết bài toán thiếu hụt địa chỉ IPv4.",
          "vi": "Đúng: NAT giúp tái sử dụng dải Private IP trong nội bộ, trực tiếp giải quyết bài toán thiếu hụt địa chỉ IPv4."
        },
        "B": {
          "zh": "Đúng: Sách giáo khoa nêu rõ các bộ chia sẻ băng thông rộng/không dây bán trên thị trường hiện nay đều tích hợp chức năng NAT (NAPT) và bộ chuyển mạch.",
          "vi": "Đúng: Sách giáo khoa nêu rõ các bộ chia sẻ băng thông rộng/không dây bán trên thị trường hiện nay đều tích hợp chức năng NAT (NAPT) và bộ chuyển mạch."
        },
        "C": {
          "zh": "Theo mục 7-7, NAPT (Network Address Port Translation) cho phép nhiều Private IP dùng chung một IP hợp lệ là nhờ ghi nhận \"số cổng (連接埠 / Port) TCP/UDP\" chứ không phải \"số hiệu gói tin (封包編號)\". Vì vậy phát biểu ở C là sai.",
          "vi": "Theo mục 7-7, NAPT (Network Address Port Translation) cho phép nhiều Private IP dùng chung một IP hợp lệ là nhờ ghi nhận \"số cổng (連接埠 / Port) TCP/UDP\" chứ không phải \"số hiệu gói tin (封包編號)\". Vì vậy phát biểu ở C là sai."
        },
        "D": {
          "zh": "Đúng: Có thể dùng phần mềm mô phỏng card mạng ảo để thực hiện NAT (ví dụ tính năng ICS / WAN Miniport trên Windows).",
          "vi": "Đúng: Có thể dùng phần mềm mô phỏng card mạng ảo để thực hiện NAT (ví dụ tính năng ICS / WAN Miniport trên Windows)."
        }
      },
      "tip": {
        "zh": "Chú ý chữ P trong NAPT là \"Port\" (連接埠編號), rất hay bị đề thi đánh tráo thành \"封包編號\" (Packet ID/Number).",
        "vi": "Chú ý chữ P trong NAPT là \"Port\" (連接埠編號), rất hay bị đề thi đánh tráo thành \"封包編號\" (Packet ID/Number)."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 9: Dịch địa chỉ mạng (NAT và NAPT / IP Masquerade).",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 9: Dịch địa chỉ mạng (NAT và NAPT / IP Masquerade)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q005",
      "chapter": "ch07",
      "no": 5,
      "question": {
        "zh": "168.95.192.1/24 的子網路遮罩是？",
        "vi": "168.95.192.1/24 的子網路遮罩是？"
      },
      "options": [
        {
          "key": "A",
          "zh": "255.255.255.0",
          "vi": "255.255.255.0"
        },
        {
          "key": "B",
          "zh": "255.255.248.0",
          "vi": "255.255.248.0"
        },
        {
          "key": "C",
          "zh": "255.255.255.255",
          "vi": "255.255.255.255"
        },
        {
          "key": "D",
          "zh": "255.255.0.0",
          "vi": "255.255.0.0"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Ký hiệu \"/24\" cho biết Subnet Mask có 24 bit 1 liên tiếp ở đầu và 8 bit 0 ở cuối: 11111111.11111111.11111111.00000000. Đổi sang hệ thập phân tương ứng là 255.255.255.0.",
          "vi": "Ký hiệu \"/24\" cho biết Subnet Mask có 24 bit 1 liên tiếp ở đầu và 8 bit 0 ở cuối: 11111111.11111111.11111111.00000000. Đổi sang hệ thập phân tương ứng là 255.255.255.0."
        },
        "B": {
          "zh": "255.255.248.0 là 11111111.11111111.11111000.00000000, tương ứng với ký hiệu /21 (21 bit 1).",
          "vi": "255.255.248.0 là 11111111.11111111.11111000.00000000, tương ứng với ký hiệu /21 (21 bit 1)."
        },
        "C": {
          "zh": "255.255.255.255 là 32 bit 1 liên tiếp, tương ứng với ký hiệu /32.",
          "vi": "255.255.255.255 là 32 bit 1 liên tiếp, tương ứng với ký hiệu /32."
        },
        "D": {
          "zh": "255.255.0.0 là 16 bit 1 liên tiếp và 16 bit 0, tương ứng với ký hiệu /16.",
          "vi": "255.255.0.0 là 16 bit 1 liên tiếp và 16 bit 0, tương ứng với ký hiệu /16."
        }
      },
      "tip": {
        "zh": "Mỗi cụm 255 ứng với 8 bit 1; do đó /24 = 8 + 8 + 8 = ba cụm 255 (255.255.255.0), không phụ thuộc IP phía trước là lớp A, B hay C.",
        "vi": "Mỗi cụm 255 ứng với 8 bit 1; do đó /24 = 8 + 8 + 8 = ba cụm 255 (255.255.255.0), không phụ thuộc IP phía trước là lớp A, B hay C."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 7: Chia mạng con và Mặt nạ mạng con (Subnet Mask).",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 7: Chia mạng con và Mặt nạ mạng con (Subnet Mask)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q006",
      "chapter": "ch07",
      "no": 6,
      "question": {
        "zh": "以下哪一個是 Class C 的私人 IP 位址？",
        "vi": "以下哪一個是 Class C 的私人 IP 位址？"
      },
      "options": [
        {
          "key": "A",
          "zh": "172.28.168.2",
          "vi": "172.28.168.2"
        },
        {
          "key": "B",
          "zh": "168.195.1.2",
          "vi": "168.195.1.2"
        },
        {
          "key": "C",
          "zh": "192.169.255.2",
          "vi": "192.169.255.2"
        },
        {
          "key": "D",
          "zh": "192.168.1.2",
          "vi": "192.168.1.2"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "172.28.168.2 nằm trong dải 172.16.0.0 ～ 172.31.255.255, là Private IP thuộc Class B chứ không phải Class C.",
          "vi": "172.28.168.2 nằm trong dải 172.16.0.0 ～ 172.31.255.255, là Private IP thuộc Class B chứ không phải Class C."
        },
        "B": {
          "zh": "168.195.1.2 có octet đầu là 168 (thuộc Class B) và là địa chỉ IP công cộng (Public IP).",
          "vi": "168.195.1.2 có octet đầu là 168 (thuộc Class B) và là địa chỉ IP công cộng (Public IP)."
        },
        "C": {
          "zh": "192.169.255.2 có octet thứ hai là 169 (khác 168), nên đây là địa chỉ Class C công cộng (Public IP), không phải Private IP.",
          "vi": "192.169.255.2 có octet thứ hai là 169 (khác 168), nên đây là địa chỉ Class C công cộng (Public IP), không phải Private IP."
        },
        "D": {
          "zh": "Theo mục 7-4-3, dải Private IP của Class C là 192.168.0.0 ～ 192.168.255.255. Địa chỉ 192.168.1.2 nằm gọn trong dải này.",
          "vi": "Theo mục 7-4-3, dải Private IP của Class C là 192.168.0.0 ～ 192.168.255.255. Địa chỉ 192.168.1.2 nằm gọn trong dải này."
        }
      },
      "tip": {
        "zh": "Học thuộc 3 dải Private IP: Class A (10.x.x.x), Class B (172.16.x.x – 172.31.x.x), Class C (192.168.x.x).",
        "vi": "Học thuộc 3 dải Private IP: Class A (10.x.x.x), Class B (172.16.x.x – 172.31.x.x), Class C (192.168.x.x)."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 6: Các địa chỉ IP đặc biệt (Private IP).",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 6: Các địa chỉ IP đặc biệt (Private IP)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q007",
      "chapter": "ch07",
      "no": 7,
      "question": {
        "zh": "在以下何種時機必須切割 IP 封包？",
        "vi": "在以下何種時機必須切割 IP 封包？"
      },
      "options": [
        {
          "key": "A",
          "zh": "當 IP 封包被加密時。",
          "vi": "當 IP 封包被加密時。"
        },
        {
          "key": "B",
          "zh": "當發送端使用私人 IP 位址時。",
          "vi": "當發送端使用私人 IP 位址時。"
        },
        {
          "key": "C",
          "zh": "當 IP 封包長度大於鏈結層所允許的最大 Payload 時。",
          "vi": "當 IP 封包長度大於鏈結層所允許的最大 Payload 時。"
        },
        {
          "key": "D",
          "zh": "當接收端的 IP 位址為廣播位址時。",
          "vi": "當接收端的 IP 位址為廣播位址時。"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Mã hóa gói tin IP (như IPSec) ảnh hưởng đến khả năng đọc nội dung của NAT chứ không phải điều kiện kích hoạt phân mảnh theo MTU.",
          "vi": "Mã hóa gói tin IP (như IPSec) ảnh hưởng đến khả năng đọc nội dung của NAT chứ không phải điều kiện kích hoạt phân mảnh theo MTU."
        },
        "B": {
          "zh": "Khi bên gửi dùng Private IP để ra Internet, thiết bị biên chỉ cần thực hiện dịch địa chỉ (NAT), không phải cắt nhỏ gói tin.",
          "vi": "Khi bên gửi dùng Private IP để ra Internet, thiết bị biên chỉ cần thực hiện dịch địa chỉ (NAT), không phải cắt nhỏ gói tin."
        },
        "C": {
          "zh": "Theo mục 7-1-2, độ dài dữ liệu tải (Payload) tối đa mà một công nghệ Tầng liên kết dữ liệu (Data Link Layer) cho phép gọi là MTU. Khi độ dài gói tin IP lớn hơn MTU (Payload tối đa cho phép của tầng liên kết), gói tin bắt buộc phải được phân mảnh (切割).",
          "vi": "Theo mục 7-1-2, độ dài dữ liệu tải (Payload) tối đa mà một công nghệ Tầng liên kết dữ liệu (Data Link Layer) cho phép gọi là MTU. Khi độ dài gói tin IP lớn hơn MTU (Payload tối đa cho phép của tầng liên kết), gói tin bắt buộc phải được phân mảnh (切割)."
        },
        "D": {
          "zh": "Gói tin gửi tới địa chỉ quảng bá (Broadcast) chỉ làm mọi thiết bị trong mạng đích nhận xử lý gói tin, không tự sinh nhu cầu phân mảnh nếu kích thước không vượt MTU.",
          "vi": "Gói tin gửi tới địa chỉ quảng bá (Broadcast) chỉ làm mọi thiết bị trong mạng đích nhận xử lý gói tin, không tự sinh nhu cầu phân mảnh nếu kích thước không vượt MTU."
        }
      },
      "tip": {
        "zh": "\"最大 Payload\" chính là định nghĩa của MTU trong sách; thấy lớn hơn MTU/Payload tối đa của Tầng liên kết là chọn phân mảnh ngay.",
        "vi": "\"最大 Payload\" chính là định nghĩa của MTU trong sách; thấy lớn hơn MTU/Payload tối đa của Tầng liên kết là chọn phân mảnh ngay."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 2: Phân mảnh, Tái lắp ráp gói tin IP và MTU.",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 2: Phân mảnh, Tái lắp ráp gói tin IP và MTU."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q008",
      "chapter": "ch07",
      "no": 8,
      "question": {
        "zh": "下列敘述何者錯誤？",
        "vi": "下列敘述何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "TTL 用來避免封包永遠在網路流浪",
          "vi": "TTL 用來避免封包永遠在網路流浪"
        },
        {
          "key": "B",
          "zh": "封包識別碼用在封包的切割和重組",
          "vi": "封包識別碼用在封包的切割和重組"
        },
        {
          "key": "C",
          "zh": "TTL 用來加快傳輸效能",
          "vi": "TTL 用來加快傳輸效能"
        },
        {
          "key": "D",
          "zh": "封包識別碼用於分割與重組的辨識",
          "vi": "封包識別碼用於分割與重組的辨識"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng: Sách giáo khoa nêu rõ TTL giúp tránh gói tin \"永世不得超生 / 永遠流浪\" trên mạng.",
          "vi": "Đúng: Sách giáo khoa nêu rõ TTL giúp tránh gói tin \"永世不得超生 / 永遠流浪\" trên mạng."
        },
        "B": {
          "zh": "Đúng: Mã định danh (Identification) giúp nhận diện các mảnh thuộc cùng một gói tin gốc trong quá trình cắt và ghép lại.",
          "vi": "Đúng: Mã định danh (Identification) giúp nhận diện các mảnh thuộc cùng một gói tin gốc trong quá trình cắt và ghép lại."
        },
        "C": {
          "zh": "Theo mục 7-1-3, TTL (Time to Live) dùng để giới hạn số bước nhảy qua Router nhằm tránh việc gói tin bị lặp vô tận (\"永遠在網路流浪\"), hoàn toàn không có tác dụng \"tăng tốc hiệu năng truyền tải (加快傳輸效能)\". Do đó C là phát biểu sai.",
          "vi": "Theo mục 7-1-3, TTL (Time to Live) dùng để giới hạn số bước nhảy qua Router nhằm tránh việc gói tin bị lặp vô tận (\"永遠在網路流浪\"), hoàn toàn không có tác dụng \"tăng tốc hiệu năng truyền tải (加快傳輸效能)\". Do đó C là phát biểu sai."
        },
        "D": {
          "zh": "Đúng: Mã định danh (Identification) dùng để phân biệt và ghép nối các mảnh cùng gói tin khi thực hiện phân mảnh và tái lắp ráp.",
          "vi": "Đúng: Mã định danh (Identification) dùng để phân biệt và ghép nối các mảnh cùng gói tin khi thực hiện phân mảnh và tái lắp ráp."
        }
      },
      "tip": {
        "zh": "Cẩn thận đọc kỹ yêu cầu \"何者錯誤\" (câu nào SAI): TTL chỉ để giới hạn số hop và hủy gói tin lạc, không làm mạng chạy nhanh hơn.",
        "vi": "Cẩn thận đọc kỹ yêu cầu \"何者錯誤\" (câu nào SAI): TTL chỉ để giới hạn số hop và hủy gói tin lạc, không làm mạng chạy nhanh hơn."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 3: Cấu trúc tiêu đề IP (IP Header) và các trường trọng yếu.",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 3: Cấu trúc tiêu đề IP (IP Header) và các trường trọng yếu."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q009",
      "chapter": "ch07",
      "no": 9,
      "question": {
        "zh": "當 IP 位址的主機位址全為 1 時代表什麼意思？",
        "vi": "當 IP 位址的主機位址全為 1 時代表什麼意思？"
      },
      "options": [
        {
          "key": "A",
          "zh": "私人 IP 位址",
          "vi": "私人 IP 位址"
        },
        {
          "key": "B",
          "zh": "對於該網路的廣播封包",
          "vi": "對於該網路的廣播封包"
        },
        {
          "key": "C",
          "zh": "禁止使用的 IP 位址",
          "vi": "禁止使用的 IP 位址"
        },
        {
          "key": "D",
          "zh": "Loopback 位址",
          "vi": "Loopback 位址"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Private IP được quy định theo các dải 10.x.x.x, 172.16–31.x.x, 192.168.x.x chứ không phải quy tắc Host ID toàn 1.",
          "vi": "Private IP được quy định theo các dải 10.x.x.x, 172.16–31.x.x, 192.168.x.x chứ không phải quy tắc Host ID toàn 1."
        },
        "B": {
          "zh": "Theo mục 7-4-3, khi phần Host ID (主機位址) toàn bộ là bit 1 (ví dụ 203.74.205.255 trong mạng 203.74.205.0/24), địa chỉ đó đại diện cho tất cả các thiết bị trong mạng, tức là gói tin quảng bá đối với mạng đó (對於該網路的廣播封包 / Directed Broadcast).",
          "vi": "Theo mục 7-4-3, khi phần Host ID (主機位址) toàn bộ là bit 1 (ví dụ 203.74.205.255 trong mạng 203.74.205.0/24), địa chỉ đó đại diện cho tất cả các thiết bị trong mạng, tức là gói tin quảng bá đối với mạng đó (對於該網路的廣播封包 / Directed Broadcast)."
        },
        "C": {
          "zh": "Đây là địa chỉ đặc biệt dùng cho mục đích Broadcast hợp lệ (chỉ không gán làm địa chỉ cho một máy trạm đơn lẻ), không phải địa chỉ bị cấm sử dụng chung.",
          "vi": "Đây là địa chỉ đặc biệt dùng cho mục đích Broadcast hợp lệ (chỉ không gán làm địa chỉ cho một máy trạm đơn lẻ), không phải địa chỉ bị cấm sử dụng chung."
        },
        "D": {
          "zh": "Địa chỉ Loopback là dải 127.X.Y.Z (Network ID cuối cùng của Class A), không phải Host ID toàn 1 của mọi mạng.",
          "vi": "Địa chỉ Loopback là dải 127.X.Y.Z (Network ID cuối cùng của Class A), không phải Host ID toàn 1 của mọi mạng."
        }
      },
      "tip": {
        "zh": "Nhớ nhanh cặp quy tắc: Host ID toàn 0 = \"網路位址\" (This network); Host ID toàn 1 = \"廣播位址\" (Broadcast).",
        "vi": "Nhớ nhanh cặp quy tắc: Host ID toàn 0 = \"網路位址\" (This network); Host ID toàn 1 = \"廣播位址\" (Broadcast)."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 6: Các địa chỉ IP đặc biệt.",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 6: Các địa chỉ IP đặc biệt."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q010",
      "chapter": "ch07",
      "no": 10,
      "question": {
        "zh": "關於位址，下列敘述何者錯誤？",
        "vi": "關於位址，下列敘述何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Internet 上的 IP 位址必須獨一無二",
          "vi": "Internet 上的 IP 位址必須獨一無二"
        },
        {
          "key": "B",
          "zh": "一個裝置可以有多個 IP 位址",
          "vi": "一個裝置可以有多個 IP 位址"
        },
        {
          "key": "C",
          "zh": "台灣的 IP 位址由 TWNIC 分配",
          "vi": "台灣的 IP 位址由 TWNIC 分配"
        },
        {
          "key": "D",
          "zh": "若沒有 IP 位址，用手機號碼也能上網",
          "vi": "若沒有 IP 位址，用手機號碼也能上網"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng: Các thiết bị trên Internet đều phải có địa chỉ IP độc nhất (獨一無二), không được gán trùng lặp.",
          "vi": "Đúng: Các thiết bị trên Internet đều phải có địa chỉ IP độc nhất (獨一無二), không được gán trùng lặp."
        },
        "B": {
          "zh": "Đúng: Sách giáo khoa khẳng định có thể gán nhiều địa chỉ IP duy nhất khác nhau cho cùng một thiết bị mạng (ví dụ máy có nhiều card mạng/giao diện).",
          "vi": "Đúng: Sách giáo khoa khẳng định có thể gán nhiều địa chỉ IP duy nhất khác nhau cho cùng một thiết bị mạng (ví dụ máy có nhiều card mạng/giao diện)."
        },
        "C": {
          "zh": "Đúng: Tại Đài Loan, TWNIC (財團法人台灣網路資訊中心) được ủy quyền phân bổ địa chỉ IP cho các ISP.",
          "vi": "Đúng: Tại Đài Loan, TWNIC (財團法人台灣網路資訊中心) được ủy quyền phân bổ địa chỉ IP cho các ISP."
        },
        "D": {
          "zh": "Theo mục 7-1-1, mọi thiết bị mạng muốn dùng giao thức IP trên Internet bắt buộc phải có ít nhất một địa chỉ IP duy nhất để định danh và nhận gói tin; chỉ có số điện thoại di động mà không được cấp phát địa chỉ IP thì không thể giao tiếp trên Internet. Vì vậy D sai.",
          "vi": "Theo mục 7-1-1, mọi thiết bị mạng muốn dùng giao thức IP trên Internet bắt buộc phải có ít nhất một địa chỉ IP duy nhất để định danh và nhận gói tin; chỉ có số điện thoại di động mà không được cấp phát địa chỉ IP thì không thể giao tiếp trên Internet. Vì vậy D sai."
        }
      },
      "tip": {
        "zh": "Điện thoại di động muốn truy cập Internet qua 4G/5G vẫn phải được nhà mạng cấp phát địa chỉ IP.",
        "vi": "Điện thoại di động muốn truy cập Internet qua 4G/5G vẫn phải được nhà mạng cấp phát địa chỉ IP."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 1: Chức năng Tầng mạng và nền tảng IP.",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 1: Chức năng Tầng mạng và nền tảng IP."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q011",
      "chapter": "ch07",
      "no": 11,
      "question": {
        "zh": "關於 IP 路由，下列敘述何者正確？",
        "vi": "關於 IP 路由，下列敘述何者正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "決定傳輸速率",
          "vi": "決定傳輸速率"
        },
        {
          "key": "B",
          "zh": "決定加密解密方式",
          "vi": "決定加密解密方式"
        },
        {
          "key": "C",
          "zh": "決定傳輸路徑",
          "vi": "決定傳輸路徑"
        },
        {
          "key": "D",
          "zh": "決定壓縮方式",
          "vi": "決定壓縮方式"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Tốc độ truyền (傳輸速率) phụ thuộc vào công nghệ Tầng vật lý/liên kết dữ liệu và băng thông đường truyền, không do IP Routing quyết định.",
          "vi": "Tốc độ truyền (傳輸速率) phụ thuộc vào công nghệ Tầng vật lý/liên kết dữ liệu và băng thông đường truyền, không do IP Routing quyết định."
        },
        "B": {
          "zh": "Mã hóa/giải mã thuộc chức năng bảo mật (Tầng trình diễn hoặc IPSec/TLS), không phải chức năng của IP Routing.",
          "vi": "Mã hóa/giải mã thuộc chức năng bảo mật (Tầng trình diễn hoặc IPSec/TLS), không phải chức năng của IP Routing."
        },
        "C": {
          "zh": "Theo trang đầu Chương 7 và mục 7-1-1, Định tuyến (Routing / IP 路由) là cơ chế do các bộ định tuyến (Router) thực hiện nhằm \"quyết định đường truyền (決定傳輸路徑)\" để gói tin IP đi qua từng mạng tới đúng đích.",
          "vi": "Theo trang đầu Chương 7 và mục 7-1-1, Định tuyến (Routing / IP 路由) là cơ chế do các bộ định tuyến (Router) thực hiện nhằm \"quyết định đường truyền (決定傳輸路徑)\" để gói tin IP đi qua từng mạng tới đúng đích."
        },
        "D": {
          "zh": "Nén dữ liệu (壓縮) thường thực hiện ở tầng trình diễn hoặc tầng ứng dụng, không phải nhiệm vụ của định tuyến IP.",
          "vi": "Nén dữ liệu (壓縮) thường thực hiện ở tầng trình diễn hoặc tầng ứng dụng, không phải nhiệm vụ của định tuyến IP."
        }
      },
      "tip": {
        "zh": "Định nghĩa cốt lõi: Định địa chỉ (定址) = cấp địa chỉ cho thiết bị; Định tuyến (路由) = chọn đường truyền gói tin.",
        "vi": "Định nghĩa cốt lõi: Định địa chỉ (定址) = cấp địa chỉ cho thiết bị; Định tuyến (路由) = chọn đường truyền gói tin."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 1: Chức năng Tầng mạng và nền tảng IP.",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 1: Chức năng Tầng mạng và nền tảng IP."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q012",
      "chapter": "ch07",
      "no": 12,
      "question": {
        "zh": "Class B 網路的子網路遮罩若為 255.255.224.0，代表主機位址長度為何？",
        "vi": "Class B 網路的子網路遮罩若為 255.255.224.0，代表主機位址長度為何？"
      },
      "options": [
        {
          "key": "A",
          "zh": "8 Bits",
          "vi": "8 Bits"
        },
        {
          "key": "B",
          "zh": "10 Bits",
          "vi": "10 Bits"
        },
        {
          "key": "C",
          "zh": "13 Bit",
          "vi": "13 Bit"
        },
        {
          "key": "D",
          "zh": "16 Bits",
          "vi": "16 Bits"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "8 Bits là độ dài Host ID của mạng Class C mặc định (Mask 255.255.255.0).",
          "vi": "8 Bits là độ dài Host ID của mạng Class C mặc định (Mask 255.255.255.0)."
        },
        "B": {
          "zh": "10 Bits tương ứng với Mask 255.255.252.0 (22 bit 1, 10 bit 0).",
          "vi": "10 Bits tương ứng với Mask 255.255.252.0 (22 bit 1, 10 bit 0)."
        },
        "C": {
          "zh": "Đổi Subnet Mask 255.255.224.0 sang nhị phân: 11111111.11111111.11100000.00000000 (vì 224 = 128 + 64 + 32 = 11100000₂). Tổng số bit 1 là 8 + 8 + 3 = 19 Bits (phần Network + Subnet ID), nên số bit 0 còn lại cho Host ID là 32 - 19 = 13 Bits (hay 5 bit ở octet thứ 3 + 8 bit ở octet thứ 4 = 13 Bits).",
          "vi": "Đổi Subnet Mask 255.255.224.0 sang nhị phân: 11111111.11111111.11100000.00000000 (vì 224 = 128 + 64 + 32 = 11100000₂). Tổng số bit 1 là 8 + 8 + 3 = 19 Bits (phần Network + Subnet ID), nên số bit 0 còn lại cho Host ID là 32 - 19 = 13 Bits (hay 5 bit ở octet thứ 3 + 8 bit ở octet thứ 4 = 13 Bits)."
        },
        "D": {
          "zh": "16 Bits là độ dài Host ID của mạng Class B khi chưa chia mạng con (Mask mặc định 255.255.0.0).",
          "vi": "16 Bits là độ dài Host ID của mạng Class B khi chưa chia mạng con (Mask mặc định 255.255.0.0)."
        }
      },
      "tip": {
        "zh": "Cách tính nhanh: 256 - 224 = 32 = 2⁵ → còn 5 bit 0 ở octet thứ 3, cộng thêm 8 bit 0 ở octet cuối = 13 bit Host ID.",
        "vi": "Cách tính nhanh: 256 - 224 = 32 = 2⁵ → còn 5 bit 0 ở octet thứ 3, cộng thêm 8 bit 0 ở octet cuối = 13 bit Host ID."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 7: Chia mạng con và Mặt nạ mạng con (Subnet Mask).",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 7: Chia mạng con và Mặt nạ mạng con (Subnet Mask)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q013",
      "chapter": "ch07",
      "no": 13,
      "question": {
        "zh": "MTU 代表什麼意義？",
        "vi": "MTU 代表什麼意義？"
      },
      "options": [
        {
          "key": "A",
          "zh": "鏈結層的最大表頭長度",
          "vi": "鏈結層的最大表頭長度"
        },
        {
          "key": "B",
          "zh": "鏈結層的最大 Payload 長度",
          "vi": "鏈結層的最大 Payload 長度"
        },
        {
          "key": "C",
          "zh": "鏈結層的最大傳輸速率",
          "vi": "鏈結層的最大傳輸速率"
        },
        {
          "key": "D",
          "zh": "鏈結層的最小 Payload 長度",
          "vi": "鏈結層的最小 Payload 長度"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "MTU đo giới hạn kích thước phần dữ liệu tải (Payload), không phải độ dài tiêu đề (Header) của tầng liên kết.",
          "vi": "MTU đo giới hạn kích thước phần dữ liệu tải (Payload), không phải độ dài tiêu đề (Header) của tầng liên kết."
        },
        "B": {
          "zh": "Theo mục 7-1-2, MTU (Maximum Transmission Unit / 最大傳輸單位) là \"độ dài dữ liệu tải tối đa (最大承載資料 / Payload 長度)\" mà công nghệ Tầng liên kết dữ liệu (Data Link Layer) đó có thể truyền tải trong một khung dữ liệu.",
          "vi": "Theo mục 7-1-2, MTU (Maximum Transmission Unit / 最大傳輸單位) là \"độ dài dữ liệu tải tối đa (最大承載資料 / Payload 長度)\" mà công nghệ Tầng liên kết dữ liệu (Data Link Layer) đó có thể truyền tải trong một khung dữ liệu."
        },
        "C": {
          "zh": "Tốc độ truyền tối đa (最大傳輸速率) là băng thông (Bandwidth, đơn vị bps), không phải MTU (đơn vị Bytes).",
          "vi": "Tốc độ truyền tối đa (最大傳輸速率) là băng thông (Bandwidth, đơn vị bps), không phải MTU (đơn vị Bytes)."
        },
        "D": {
          "zh": "MTU là viết tắt của Maximum (tối đa), không phải Minimum (tối thiểu).",
          "vi": "MTU là viết tắt của Maximum (tối đa), không phải Minimum (tối thiểu)."
        }
      },
      "tip": {
        "zh": "Nhớ đúng cụm từ sách giáo khoa: MTU = 鏈結層的最大承載資料（Payload）長度.",
        "vi": "Nhớ đúng cụm từ sách giáo khoa: MTU = 鏈結層的最大承載資料（Payload）長度."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 2: Phân mảnh, Tái lắp ráp gói tin IP và MTU.",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 2: Phân mảnh, Tái lắp ráp gói tin IP và MTU."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q014",
      "chapter": "ch07",
      "no": 14,
      "question": {
        "zh": "乙太網路的 MTU 為：",
        "vi": "乙太網路的 MTU 為："
      },
      "options": [
        {
          "key": "A",
          "zh": "1500 Bytes",
          "vi": "1500 Bytes"
        },
        {
          "key": "B",
          "zh": "1024 Bytes",
          "vi": "1024 Bytes"
        },
        {
          "key": "C",
          "zh": "256 Bytes",
          "vi": "256 Bytes"
        },
        {
          "key": "D",
          "zh": "4096 Bytes",
          "vi": "4096 Bytes"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo Bảng 7-1 trong sách giáo khoa (trang 108), Đơn vị truyền tải tối đa (MTU) của mạng Ethernet (乙太網路) là 1500 Bytes.",
          "vi": "Theo Bảng 7-1 trong sách giáo khoa (trang 108), Đơn vị truyền tải tối đa (MTU) của mạng Ethernet (乙太網路) là 1500 Bytes."
        },
        "B": {
          "zh": "1024 Bytes (1 KB) là bội số nhị phân thường dùng cho kích thước bộ nhớ, không phải MTU chuẩn của Ethernet.",
          "vi": "1024 Bytes (1 KB) là bội số nhị phân thường dùng cho kích thước bộ nhớ, không phải MTU chuẩn của Ethernet."
        },
        "C": {
          "zh": "256 Bytes nhỏ hơn rất nhiều so với giới hạn Payload 1500 Bytes của Ethernet.",
          "vi": "256 Bytes nhỏ hơn rất nhiều so với giới hạn Payload 1500 Bytes của Ethernet."
        },
        "D": {
          "zh": "4096 Bytes không khớp chuẩn Ethernet (FDDI là 4352 Bytes, 802.11 là 2304 Bytes).",
          "vi": "4096 Bytes không khớp chuẩn Ethernet (FDDI là 4352 Bytes, 802.11 là 2304 Bytes)."
        }
      },
      "tip": {
        "zh": "Con số kinh điển bắt buộc phải nhớ trong Bảng 7-1: MTU của Ethernet (乙太網路) = 1500 Bytes.",
        "vi": "Con số kinh điển bắt buộc phải nhớ trong Bảng 7-1: MTU của Ethernet (乙太網路) = 1500 Bytes."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 2: Phân mảnh, Tái lắp ráp gói tin IP và MTU.",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 2: Phân mảnh, Tái lắp ráp gói tin IP và MTU."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q015",
      "chapter": "ch07",
      "no": 15,
      "question": {
        "zh": "IP 封包識別碼由那個裝置產生？",
        "vi": "IP 封包識別碼由那個裝置產生？"
      },
      "options": [
        {
          "key": "A",
          "zh": "接收端",
          "vi": "接收端"
        },
        {
          "key": "B",
          "zh": "路由器",
          "vi": "路由器"
        },
        {
          "key": "C",
          "zh": "集線器",
          "vi": "集線器"
        },
        {
          "key": "D",
          "zh": "來源端",
          "vi": "來源端"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Thiết bị nhận (接收端) chỉ đọc Identification để sắp xếp lại thứ tự hoặc ghép mảnh gói tin chứ không sinh ra nó.",
          "vi": "Thiết bị nhận (接收端) chỉ đọc Identification để sắp xếp lại thứ tự hoặc ghép mảnh gói tin chứ không sinh ra nó."
        },
        "B": {
          "zh": "Bộ định tuyến (路由器) giữ nguyên Identification của gói tin gốc khi chuyển tiếp hoặc khi cắt thành các mảnh (cùng Identification để đích nhận diện).",
          "vi": "Bộ định tuyến (路由器) giữ nguyên Identification của gói tin gốc khi chuyển tiếp hoặc khi cắt thành các mảnh (cùng Identification để đích nhận diện)."
        },
        "C": {
          "zh": "Bộ tập trung (Hub / 集線器) là thiết bị Tầng 1 (Vật lý), không đọc hay chỉnh sửa thông tin tiêu đề gói tin IP.",
          "vi": "Bộ tập trung (Hub / 集線器) là thiết bị Tầng 1 (Vật lý), không đọc hay chỉnh sửa thông tin tiêu đề gói tin IP."
        },
        "D": {
          "zh": "Theo mục 7-1-3, trường Mã định danh gói tin IP (IP 封包識別碼 / Identification) do \"thiết bị nguồn (來源端)\" quyết định và tự động tăng thêm 1 theo thứ tự phát các gói tin IP.",
          "vi": "Theo mục 7-1-3, trường Mã định danh gói tin IP (IP 封包識別碼 / Identification) do \"thiết bị nguồn (來源端)\" quyết định và tự động tăng thêm 1 theo thứ tự phát các gói tin IP."
        }
      },
      "tip": {
        "zh": "Identification được đánh số tăng dần ngay từ lúc \"來源端\" (bên gửi) tạo gói tin IP.",
        "vi": "Identification được đánh số tăng dần ngay từ lúc \"來源端\" (bên gửi) tạo gói tin IP."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 3: Cấu trúc tiêu đề IP (IP Header) và các trường trọng yếu.",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 3: Cấu trúc tiêu đề IP (IP Header) và các trường trọng yếu."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q016",
      "chapter": "ch07",
      "no": 16,
      "question": {
        "zh": "下列何者方式可解決 IPv4 位址不夠用的問題？",
        "vi": "下列何者方式可解決 IPv4 位址不夠用的問題？"
      },
      "options": [
        {
          "key": "A",
          "zh": "使用 VPN 功能",
          "vi": "使用 VPN 功能"
        },
        {
          "key": "B",
          "zh": "使用 NAT 功能",
          "vi": "使用 NAT 功能"
        },
        {
          "key": "C",
          "zh": "使用 WiFi 上網",
          "vi": "使用 WiFi 上網"
        },
        {
          "key": "D",
          "zh": "使用 4G 上網",
          "vi": "使用 4G 上網"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "VPN (Mạng riêng ảo) giải quyết vấn đề bảo mật đường hầm kết nối từ xa qua mạng công cộng, không giải quyết thiếu hụt IPv4.",
          "vi": "VPN (Mạng riêng ảo) giải quyết vấn đề bảo mật đường hầm kết nối từ xa qua mạng công cộng, không giải quyết thiếu hụt IPv4."
        },
        "B": {
          "zh": "Theo mục 7-7, công nghệ NAT (Network Address Translation, đặc biệt là NAPT) cho phép hàng loạt thiết bị dùng Private IP trong mạng nội bộ chia sẻ một hoặc ít Public IP để truy cập Internet, qua đó giải quyết tình trạng thiếu hụt địa chỉ IPv4 và kéo dài tuổi thọ của IPv4.",
          "vi": "Theo mục 7-7, công nghệ NAT (Network Address Translation, đặc biệt là NAPT) cho phép hàng loạt thiết bị dùng Private IP trong mạng nội bộ chia sẻ một hoặc ít Public IP để truy cập Internet, qua đó giải quyết tình trạng thiếu hụt địa chỉ IPv4 và kéo dài tuổi thọ của IPv4."
        },
        "C": {
          "zh": "WiFi là công nghệ truy cập không dây Tầng 1–2 (IEEE 802.11), thiết bị kết nối WiFi vẫn cần cấp địa chỉ IP.",
          "vi": "WiFi là công nghệ truy cập không dây Tầng 1–2 (IEEE 802.11), thiết bị kết nối WiFi vẫn cần cấp địa chỉ IP."
        },
        "D": {
          "zh": "4G là công nghệ truyền dẫn di động, mỗi thuê bao kết nối dữ liệu vẫn tiêu thụ địa chỉ IP từ nhà mạng.",
          "vi": "4G là công nghệ truyền dẫn di động, mỗi thuê bao kết nối dữ liệu vẫn tiêu thụ địa chỉ IP từ nhà mạng."
        }
      },
      "tip": {
        "zh": "Ba giải pháp tiết kiệm/giải quyết thiếu hụt IPv4 trong Chương 7: Subnetting, CIDR và NAT/NAPT (cộng thêm IPv6 dài hạn).",
        "vi": "Ba giải pháp tiết kiệm/giải quyết thiếu hụt IPv4 trong Chương 7: Subnetting, CIDR và NAT/NAPT (cộng thêm IPv6 dài hạn)."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 9: Dịch địa chỉ mạng (NAT và NAPT / IP Masquerade).",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 9: Dịch địa chỉ mạng (NAT và NAPT / IP Masquerade)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q017",
      "chapter": "ch07",
      "no": 17,
      "question": {
        "zh": "下列哪一個不是 IP 封包的傳送模式？",
        "vi": "下列哪一個不是 IP 封包的傳送模式？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Unicast",
          "vi": "Unicast"
        },
        {
          "key": "B",
          "zh": "Broadcast",
          "vi": "Broadcast"
        },
        {
          "key": "C",
          "zh": "Multicat",
          "vi": "Multicat"
        },
        {
          "key": "D",
          "zh": "SingleCast",
          "vi": "SingleCast"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Unicast (單點傳送) là chế độ truyền 1-1 chuẩn của gói tin IP.",
          "vi": "Unicast (單點傳送) là chế độ truyền 1-1 chuẩn của gói tin IP."
        },
        "B": {
          "zh": "Broadcast (廣播傳送) là chế độ truyền 1-toàn mạng chuẩn của gói tin IP.",
          "vi": "Broadcast (廣播傳送) là chế độ truyền 1-toàn mạng chuẩn của gói tin IP."
        },
        "C": {
          "zh": "\"Multicat\" là lỗi in ấn của \"Multicast\" (多點傳送) – chế độ truyền 1-nhóm chỉ định của gói tin IP.",
          "vi": "\"Multicat\" là lỗi in ấn của \"Multicast\" (多點傳送) – chế độ truyền 1-nhóm chỉ định của gói tin IP."
        },
        "D": {
          "zh": "Theo mục 7-2, 3 chế độ truyền của gói tin IP bằng tiếng Anh là Unicast, Broadcast và Multicast (trong đề in nhầm chữ C thành \"Multicat\"). Không tồn tại chế độ nào gọi là \"SingleCast\", nên D là đáp án đúng theo ý định đề thi.",
          "vi": "Theo mục 7-2, 3 chế độ truyền của gói tin IP bằng tiếng Anh là Unicast, Broadcast và Multicast (trong đề in nhầm chữ C thành \"Multicat\"). Không tồn tại chế độ nào gọi là \"SingleCast\", nên D là đáp án đúng theo ý định đề thi."
        }
      },
      "tip": {
        "zh": "Truyền đơn điểm tiếng Anh luôn là \"Unicast\", tuyệt đối không phải \"SingleCast\" (đây là bẫy dịch word-by-word từ 單點).",
        "vi": "Truyền đơn điểm tiếng Anh luôn là \"Unicast\", tuyệt đối không phải \"SingleCast\" (đây là bẫy dịch word-by-word từ 單點)."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 4: Ba chế độ truyền gói tin IP (Unicast, Broadcast, Multicast).",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 4: Ba chế độ truyền gói tin IP (Unicast, Broadcast, Multicast)."
      },
      "needsReview": true,
      "reviewNote": {
        "zh": "Ghi chú lỗi in ấn bản gốc: phương án (3) in thiếu chữ 's' thành \"Multicat\" (Multicast); không ảnh hưởng đến đáp án D.",
        "vi": "Ghi chú lỗi in ấn bản gốc: phương án (3) in thiếu chữ 's' thành \"Multicat\" (Multicast); không ảnh hưởng đến đáp án D."
      },
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q018",
      "chapter": "ch07",
      "no": 18,
      "question": {
        "zh": "網際網路流動的 IP 封包，大多數屬於哪一種封包？",
        "vi": "網際網路流動的 IP 封包，大多數屬於哪一種封包？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Broadcast 封包",
          "vi": "Broadcast 封包"
        },
        {
          "key": "B",
          "zh": "Unicast 封包",
          "vi": "Unicast 封包"
        },
        {
          "key": "C",
          "zh": "Anycast 封包",
          "vi": "Anycast 封包"
        },
        {
          "key": "D",
          "zh": "Multicast 封包",
          "vi": "Multicast 封包"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Broadcast thường bị giới hạn trong mạng cục bộ (LAN) và các Router Internet mặc định không chuyển tiếp gói tin Local Broadcast.",
          "vi": "Broadcast thường bị giới hạn trong mạng cục bộ (LAN) và các Router Internet mặc định không chuyển tiếp gói tin Local Broadcast."
        },
        "B": {
          "zh": "Theo mục 7-2-1 (trang 111), sách giáo khoa nêu rõ: \"Trong các gói tin truyền trên Internet, tuyệt đại đa số là gói tin IP truyền đơn điểm (Unicast 封包)\" vì phần lớn giao tiếp mạng là giữa một máy khách và một máy chủ cụ thể.",
          "vi": "Theo mục 7-2-1 (trang 111), sách giáo khoa nêu rõ: \"Trong các gói tin truyền trên Internet, tuyệt đại đa số là gói tin IP truyền đơn điểm (Unicast 封包)\" vì phần lớn giao tiếp mạng là giữa một máy khách và một máy chủ cụ thể."
        },
        "C": {
          "zh": "Anycast được dùng cho một số dịch vụ phân tán đặc thù (như DNS gốc/CDN), không phải đa số lưu lượng thông thường và không nằm trong 3 chế độ chính của Ch07.",
          "vi": "Anycast được dùng cho một số dịch vụ phân tán đặc thù (như DNS gốc/CDN), không phải đa số lưu lượng thông thường và không nằm trong 3 chế độ chính của Ch07."
        },
        "D": {
          "zh": "Multicast xuyên Internet đòi hỏi mọi Router dọc đường hỗ trợ nên tỷ lệ ứng dụng thực tế ít hơn nhiều so với Unicast.",
          "vi": "Multicast xuyên Internet đòi hỏi mọi Router dọc đường hỗ trợ nên tỷ lệ ứng dụng thực tế ít hơn nhiều so với Unicast."
        }
      },
      "tip": {
        "zh": "Câu khẳng định nguyên văn ở mục 7-2-1: Internet trên mạng chủ yếu là Unicast (單點傳送).",
        "vi": "Câu khẳng định nguyên văn ở mục 7-2-1: Internet trên mạng chủ yếu là Unicast (單點傳送)."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 4: Ba chế độ truyền gói tin IP (Unicast, Broadcast, Multicast).",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 4: Ba chế độ truyền gói tin IP (Unicast, Broadcast, Multicast)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q019",
      "chapter": "ch07",
      "no": 19,
      "question": {
        "zh": "IPv4 的位址區分為哪兩個部分？",
        "vi": "IPv4 的位址區分為哪兩個部分？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Network ID 和 Point ID",
          "vi": "Network ID 和 Point ID"
        },
        {
          "key": "B",
          "zh": "LAN ID 和 Point ID",
          "vi": "LAN ID 和 Point ID"
        },
        {
          "key": "C",
          "zh": "WAN ID 和 Point ID",
          "vi": "WAN ID 和 Point ID"
        },
        {
          "key": "D",
          "zh": "Network ID 和 Host ID",
          "vi": "Network ID 和 Host ID"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Không có khái niệm \"Point ID\" trong cấu trúc địa chỉ IPv4.",
          "vi": "Không có khái niệm \"Point ID\" trong cấu trúc địa chỉ IPv4."
        },
        "B": {
          "zh": "Địa chỉ IPv4 không dùng thuật ngữ \"LAN ID\" hay \"Point ID\".",
          "vi": "Địa chỉ IPv4 không dùng thuật ngữ \"LAN ID\" hay \"Point ID\"."
        },
        "C": {
          "zh": "Địa chỉ IPv4 không dùng thuật ngữ \"WAN ID\" hay \"Point ID\".",
          "vi": "Địa chỉ IPv4 không dùng thuật ngữ \"WAN ID\" hay \"Point ID\"."
        },
        "D": {
          "zh": "Theo mục 7-4-1, địa chỉ IPv4 32 Bits được cấu thành từ hai phần: Địa chỉ mạng (網路位址 / Network ID) ở phía trước để định danh mạng và Địa chỉ máy chủ (主機位址 / Host ID) ở phía sau để định danh từng thiết bị trong mạng đó.",
          "vi": "Theo mục 7-4-1, địa chỉ IPv4 32 Bits được cấu thành từ hai phần: Địa chỉ mạng (網路位址 / Network ID) ở phía trước để định danh mạng và Địa chỉ máy chủ (主機位址 / Host ID) ở phía sau để định danh từng thiết bị trong mạng đó."
        }
      },
      "tip": {
        "zh": "Cặp thuật ngữ chuẩn luôn là Network ID (網路位址) + Host ID (主機位址).",
        "vi": "Cặp thuật ngữ chuẩn luôn là Network ID (網路位址) + Host ID (主機位址)."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 5: Biểu diễn địa chỉ IPv4 và Phân lớp địa chỉ.",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 5: Biểu diễn địa chỉ IPv4 và Phân lớp địa chỉ."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q020",
      "chapter": "ch07",
      "no": 20,
      "question": {
        "zh": "下列敘述何者正確？",
        "vi": "下列敘述何者正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "路由器收到 IP 封包後，會將 TTL 值歸零。",
          "vi": "路由器收到 IP 封包後，會將 TTL 值歸零。"
        },
        {
          "key": "B",
          "zh": "路由器收到 IP 封包後，會將 TTL 值減 1。",
          "vi": "路由器收到 IP 封包後，會將 TTL 值減 1。"
        },
        {
          "key": "C",
          "zh": "路由器不會收到 TTL 值等於 1 的 IP 封包。",
          "vi": "路由器不會收到 TTL 值等於 1 的 IP 封包。"
        },
        {
          "key": "D",
          "zh": "路由器會過濾 TTL 值大於或等於 1 的封包。",
          "vi": "路由器會過濾 TTL 值大於或等於 1 的封包。"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Router chỉ trừ TTL đi 1 chứ không đặt TTL về 0 ngay lập tức (nếu đặt về 0 thì gói tin chỉ đi được đúng 1 chặng là bị hủy hết).",
          "vi": "Router chỉ trừ TTL đi 1 chứ không đặt TTL về 0 ngay lập tức (nếu đặt về 0 thì gói tin chỉ đi được đúng 1 chặng là bị hủy hết)."
        },
        "B": {
          "zh": "Theo mục 7-1-3, mỗi khi gói tin IP đi qua một bộ định tuyến (Router), Router sẽ giảm giá trị TTL trong tiêu đề IP đi 1 (將 TTL 值減 1); nếu kết quả giảm xuống bằng 0 thì Router mới hủy bỏ gói tin.",
          "vi": "Theo mục 7-1-3, mỗi khi gói tin IP đi qua một bộ định tuyến (Router), Router sẽ giảm giá trị TTL trong tiêu đề IP đi 1 (將 TTL 值減 1); nếu kết quả giảm xuống bằng 0 thì Router mới hủy bỏ gói tin."
        },
        "C": {
          "zh": "Router hoàn toàn có thể nhận được gói tin có TTL = 1 (ví dụ sau 127 chặng từ gói tin TTL gốc 128); khi nhận TTL = 1 nó sẽ trừ 1 thành 0 rồi mới hủy.",
          "vi": "Router hoàn toàn có thể nhận được gói tin có TTL = 1 (ví dụ sau 127 chặng từ gói tin TTL gốc 128); khi nhận TTL = 1 nó sẽ trừ 1 thành 0 rồi mới hủy."
        },
        "D": {
          "zh": "Router chuyển tiếp gói tin có TTL sau khi trừ vẫn ≥ 1 (tức TTL nhận vào ≥ 2), chứ không lọc bỏ gói tin có TTL ≥ 1.",
          "vi": "Router chuyển tiếp gói tin có TTL sau khi trừ vẫn ≥ 1 (tức TTL nhận vào ≥ 2), chứ không lọc bỏ gói tin có TTL ≥ 1."
        }
      },
      "tip": {
        "zh": "Quy tắc TTL: Qua 1 Router → trừ 1; TTL biến thành 0 → hủy bỏ (Drop).",
        "vi": "Quy tắc TTL: Qua 1 Router → trừ 1; TTL biến thành 0 → hủy bỏ (Drop)."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 3: Cấu trúc tiêu đề IP (IP Header) và các trường trọng yếu.",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 3: Cấu trúc tiêu đề IP (IP Header) và các trường trọng yếu."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q021",
      "chapter": "ch07",
      "no": 21,
      "question": {
        "zh": "切割為子網路時，是借用哪種位址的一部分當作子網路位址？",
        "vi": "切割為子網路時，是借用哪種位址的一部分當作子網路位址？"
      },
      "options": [
        {
          "key": "A",
          "zh": "網路位址",
          "vi": "網路位址"
        },
        {
          "key": "B",
          "zh": "主機位址",
          "vi": "主機位址"
        },
        {
          "key": "C",
          "zh": "廣播位址",
          "vi": "廣播位址"
        },
        {
          "key": "D",
          "zh": "私人 IP 位址",
          "vi": "私人 IP 位址"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Địa chỉ mạng (網路位址) đã được cấp cố định cho doanh nghiệp, không thể tự ý thay đổi hay mượn từ đó để chia nhỏ (nếu rút ngắn Network ID là gộp siêu mạng CIDR).",
          "vi": "Địa chỉ mạng (網路位址) đã được cấp cố định cho doanh nghiệp, không thể tự ý thay đổi hay mượn từ đó để chia nhỏ (nếu rút ngắn Network ID là gộp siêu mạng CIDR)."
        },
        "B": {
          "zh": "Theo mục 7-5-1, vì phần Địa chỉ mạng (Network ID) do tổ chức quản lý cấp phát là cố định không thể tự ý thay đổi, nên khi chia mạng con (Subnetting) bắt buộc phải \"mượn\" một vài bit đầu của Địa chỉ máy chủ (主機位址 / Host ID) làm địa chỉ mạng con (Subnet ID).",
          "vi": "Theo mục 7-5-1, vì phần Địa chỉ mạng (Network ID) do tổ chức quản lý cấp phát là cố định không thể tự ý thay đổi, nên khi chia mạng con (Subnetting) bắt buộc phải \"mượn\" một vài bit đầu của Địa chỉ máy chủ (主機位址 / Host ID) làm địa chỉ mạng con (Subnet ID)."
        },
        "C": {
          "zh": "Địa chỉ quảng bá (廣播位址) là một giá trị đặc biệt (Host ID toàn 1), không phải một trường bit độc lập để mượn chia mạng con.",
          "vi": "Địa chỉ quảng bá (廣播位址) là một giá trị đặc biệt (Host ID toàn 1), không phải một trường bit độc lập để mượn chia mạng con."
        },
        "D": {
          "zh": "Private IP là phân loại dải địa chỉ dùng nội bộ, không phải thành phần cấu trúc bit bên trong một IP để đi mượn bit.",
          "vi": "Private IP là phân loại dải địa chỉ dùng nội bộ, không phải thành phần cấu trúc bit bên trong một IP để đi mượn bit."
        }
      },
      "tip": {
        "zh": "Nhớ nguyên tắc chia Subnet: Network ID giữ nguyên → mượn bit đầu của Host ID (主機位址).",
        "vi": "Nhớ nguyên tắc chia Subnet: Network ID giữ nguyên → mượn bit đầu của Host ID (主機位址)."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 7: Chia mạng con (Subnetting) và Mặt nạ mạng con (Subnet Mask).",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 7: Chia mạng con (Subnetting) và Mặt nạ mạng con (Subnet Mask)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q022",
      "chapter": "ch07",
      "no": 22,
      "question": {
        "zh": "關於子網路遮罩，下列敘述何者正確？",
        "vi": "關於子網路遮罩，下列敘述何者正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "由連續的 1 和連續的 0 所組成",
          "vi": "由連續的 1 和連續的 0 所組成"
        },
        {
          "key": "B",
          "zh": "由不連續的 1 和連續的 0 所組成",
          "vi": "由不連續的 1 和連續的 0 所組成"
        },
        {
          "key": "C",
          "zh": "由連續的 1 和不連續的 0 所組成",
          "vi": "由連續的 1 和不連續的 0 所組成"
        },
        {
          "key": "D",
          "zh": "由連續的 1 和不連續的 0 所組成",
          "vi": "由連續的 1 和不連續的 0 所組成"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 7-5-2, Mặt nạ mạng con (Subnet Mask) dài 32 Bits và bắt buộc phải được cấu thành từ \"một chuỗi bit 1 liên tiếp theo sau bởi một chuỗi bit 0 liên tiếp\" (由連續的 1 和連續的 0 所組成), nhằm phân tách rành mạch phần Network ID (ứng với bit 1) và Host ID (ứng với bit 0).",
          "vi": "Theo mục 7-5-2, Mặt nạ mạng con (Subnet Mask) dài 32 Bits và bắt buộc phải được cấu thành từ \"một chuỗi bit 1 liên tiếp theo sau bởi một chuỗi bit 0 liên tiếp\" (由連續的 1 和連續的 0 所組成), nhằm phân tách rành mạch phần Network ID (ứng với bit 1) và Host ID (ứng với bit 0)."
        },
        "B": {
          "zh": "Bit 1 không liên tiếp (ví dụ 11111111.00011111...) là sai quy chuẩn Subnet Mask được nêu rõ trong sách giáo khoa.",
          "vi": "Bit 1 không liên tiếp (ví dụ 11111111.00011111...) là sai quy chuẩn Subnet Mask được nêu rõ trong sách giáo khoa."
        },
        "C": {
          "zh": "Bit 0 không liên tiếp đồng nghĩa có bit 1 xen vào phía sau, vi phạm quy tắc Subnet Mask (lưu ý trong sách in phương án C và D bị lặp chữ giống hệt nhau).",
          "vi": "Bit 0 không liên tiếp đồng nghĩa có bit 1 xen vào phía sau, vi phạm quy tắc Subnet Mask (lưu ý trong sách in phương án C và D bị lặp chữ giống hệt nhau)."
        },
        "D": {
          "zh": "Giống phương án C (lỗi in lặp của đề gốc), bit 0 không liên tiếp là cấu trúc mặt nạ không hợp lệ.",
          "vi": "Giống phương án C (lỗi in lặp của đề gốc), bit 0 không liên tiếp là cấu trúc mặt nạ không hợp lệ."
        }
      },
      "tip": {
        "zh": "Subnet Mask chuẩn luôn là toàn bộ bit 1 dồn hết về bên trái, toàn bộ bit 0 dồn hết về bên phải.",
        "vi": "Subnet Mask chuẩn luôn là toàn bộ bit 1 dồn hết về bên trái, toàn bộ bit 0 dồn hết về bên phải."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 7: Chia mạng con (Subnetting) và Mặt nạ mạng con (Subnet Mask).",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 7: Chia mạng con (Subnetting) và Mặt nạ mạng con (Subnet Mask)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q023",
      "chapter": "ch07",
      "no": 23,
      "question": {
        "zh": "下列何者是 NAT 的限制之一？",
        "vi": "下列何者是 NAT 的限制之一？"
      },
      "options": [
        {
          "key": "A",
          "zh": "不支援超過 128 個節點",
          "vi": "不支援超過 128 個節點"
        },
        {
          "key": "B",
          "zh": "不能使用部分加密協定",
          "vi": "不能使用部分加密協定"
        },
        {
          "key": "C",
          "zh": "不支援超過 64 個節點",
          "vi": "不支援超過 64 個節點"
        },
        {
          "key": "D",
          "zh": "不適用於企業網路",
          "vi": "不適用於企業網路"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "NAT không có giới hạn cứng là 128 nút mạng (chỉ tiêu tốn tài nguyên xử lý của máy NAT khi nhiều máy truy cập cùng lúc).",
          "vi": "NAT không có giới hạn cứng là 128 nút mạng (chỉ tiêu tốn tài nguyên xử lý của máy NAT khi nhiều máy truy cập cùng lúc)."
        },
        "B": {
          "zh": "Theo mục 7-7-2 (Những lưu ý về NAT), một trong hai hạn chế lớn của NAT là \"không thể sử dụng một số giao thức mã hóa (無法使用某些加密協定)\", chẳng hạn IPSec, vì sau khi gói tin bị mã hóa thì cơ chế NAT không thể nhận diện nội dung gói tin để tiến hành chuyển dịch và chuyển tiếp.",
          "vi": "Theo mục 7-7-2 (Những lưu ý về NAT), một trong hai hạn chế lớn của NAT là \"không thể sử dụng một số giao thức mã hóa (無法使用某些加密協定)\", chẳng hạn IPSec, vì sau khi gói tin bị mã hóa thì cơ chế NAT không thể nhận diện nội dung gói tin để tiến hành chuyển dịch và chuyển tiếp."
        },
        "C": {
          "zh": "NAT không có giới hạn cứng là 64 nút mạng.",
          "vi": "NAT không có giới hạn cứng là 64 nút mạng."
        },
        "D": {
          "zh": "NAT được ứng dụng cực kỳ rộng rãi trong cả mạng gia đình lẫn mạng doanh nghiệp (企業網路) để tiết kiệm IP hợp lệ.",
          "vi": "NAT được ứng dụng cực kỳ rộng rãi trong cả mạng gia đình lẫn mạng doanh nghiệp (企業網路) để tiết kiệm IP hợp lệ."
        }
      },
      "tip": {
        "zh": "Hai nhược điểm của NAT ở mục 7-7-2: (1) Không dùng được với một số giao thức mã hóa như IPSec; (2) Tăng tải tính toán cho máy chủ NAT.",
        "vi": "Hai nhược điểm của NAT ở mục 7-7-2: (1) Không dùng được với một số giao thức mã hóa như IPSec; (2) Tăng tải tính toán cho máy chủ NAT."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 9: Dịch địa chỉ mạng (NAT và NAPT / IP Masquerade).",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 9: Dịch địa chỉ mạng (NAT và NAPT / IP Masquerade)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q024",
      "chapter": "ch07",
      "no": 24,
      "question": {
        "zh": "NAPT 也被稱為？",
        "vi": "NAPT 也被稱為？"
      },
      "options": [
        {
          "key": "A",
          "zh": "IP 擴充",
          "vi": "IP 擴充"
        },
        {
          "key": "B",
          "zh": "IP 加密",
          "vi": "IP 加密"
        },
        {
          "key": "C",
          "zh": "IP 隱藏",
          "vi": "IP 隱藏"
        },
        {
          "key": "D",
          "zh": "IP 偽裝",
          "vi": "IP 偽裝"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Không có thuật ngữ \"IP 擴充\" dùng để gọi NAPT.",
          "vi": "Không có thuật ngữ \"IP 擴充\" dùng để gọi NAPT."
        },
        "B": {
          "zh": "NAPT không thực hiện mã hóa (加密) dữ liệu gói tin IP.",
          "vi": "NAPT không thực hiện mã hóa (加密) dữ liệu gói tin IP."
        },
        "C": {
          "zh": "Mặc dù NAT che giấu địa chỉ nội bộ nhưng tên gọi chuyên môn tương đương của NAPT là \"IP 偽裝\" (IP Masquerade), không phải \"IP 隱藏\".",
          "vi": "Mặc dù NAT che giấu địa chỉ nội bộ nhưng tên gọi chuyên môn tương đương của NAPT là \"IP 偽裝\" (IP Masquerade), không phải \"IP 隱藏\"."
        },
        "D": {
          "zh": "Theo mục 7-7 (trang 131), sách giáo khoa nêu trực tiếp: NAPT cho phép nhiều Private IP dùng chung một IP hợp lệ thông qua việc ghi nhận số cổng (Port), và nó còn được gọi là \"IP 偽裝\" (IP Masquerade - Ngụy trang IP).",
          "vi": "Theo mục 7-7 (trang 131), sách giáo khoa nêu trực tiếp: NAPT cho phép nhiều Private IP dùng chung một IP hợp lệ thông qua việc ghi nhận số cổng (Port), và nó còn được gọi là \"IP 偽裝\" (IP Masquerade - Ngụy trang IP)."
        }
      },
      "tip": {
        "zh": "Nhớ tên tiếng Anh tương đương: NAPT = IP Masquerade = IP 偽裝.",
        "vi": "Nhớ tên tiếng Anh tương đương: NAPT = IP Masquerade = IP 偽裝."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 9: Dịch địa chỉ mạng (NAT và NAPT / IP Masquerade).",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 9: Dịch địa chỉ mạng (NAT và NAPT / IP Masquerade)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch07-q025",
      "chapter": "ch07",
      "no": 25,
      "question": {
        "zh": "當我的電腦顯示「Windows 偵測到位址衝突」視窗時，代表以下何者？",
        "vi": "當我的電腦顯示「Windows 偵測到位址衝突」視窗時，代表以下何者？"
      },
      "options": [
        {
          "key": "A",
          "zh": "我已剔除別人使用中的 IP 位址",
          "vi": "我已剔除別人使用中的 IP 位址"
        },
        {
          "key": "B",
          "zh": "別人向我要求使用相同的 IP 位址",
          "vi": "別人向我要求使用相同的 IP 位址"
        },
        {
          "key": "C",
          "zh": "有人跟我使用相同的 IP 位址",
          "vi": "有人跟我使用相同的 IP 位址"
        },
        {
          "key": "D",
          "zh": "系統禁止使用此 IP 位址",
          "vi": "系統禁止使用此 IP 位址"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Thông báo xung đột chỉ cảnh báo hai máy đang trùng IP khiến việc liên lạc gặp lỗi, không phải hành động đá/loại bỏ máy kia.",
          "vi": "Thông báo xung đột chỉ cảnh báo hai máy đang trùng IP khiến việc liên lạc gặp lỗi, không phải hành động đá/loại bỏ máy kia."
        },
        "B": {
          "zh": "Các máy trạm không gửi yêu cầu \"xin dùng trùng IP\" với nhau; xung đột xảy ra do cấu hình tĩnh trùng hoặc lỗi cấp phát.",
          "vi": "Các máy trạm không gửi yêu cầu \"xin dùng trùng IP\" với nhau; xung đột xảy ra do cấu hình tĩnh trùng hoặc lỗi cấp phát."
        },
        "C": {
          "zh": "Theo nguyên tắc định địa chỉ IP duy nhất ở mục 7-1-1, mỗi thiết bị trong cùng mạng phải có một địa chỉ IP độc nhất và không được gán trùng lặp cho hai thiết bị trở lên. Khi Windows hiện thông báo \"偵測到位址衝突\" (Phát hiện xung đột địa chỉ), điều đó có nghĩa là đang có một thiết bị khác trong mạng sử dụng trùng địa chỉ IP với máy của bạn.",
          "vi": "Theo nguyên tắc định địa chỉ IP duy nhất ở mục 7-1-1, mỗi thiết bị trong cùng mạng phải có một địa chỉ IP độc nhất và không được gán trùng lặp cho hai thiết bị trở lên. Khi Windows hiện thông báo \"偵測到位址衝突\" (Phát hiện xung đột địa chỉ), điều đó có nghĩa là đang có một thiết bị khác trong mạng sử dụng trùng địa chỉ IP với máy của bạn."
        },
        "D": {
          "zh": "Nếu hệ thống cấm dùng IP sai cú pháp thì sẽ báo lỗi nhập liệu ngay lúc cấu hình, không phải lỗi \"偵測到位址衝突\" trên mạng.",
          "vi": "Nếu hệ thống cấm dùng IP sai cú pháp thì sẽ báo lỗi nhập liệu ngay lúc cấu hình, không phải lỗi \"偵測到位址衝突\" trên mạng."
        }
      },
      "tip": {
        "zh": "Xung đột địa chỉ IP (IP Address Conflict) = trong cùng mạng đang có 2 thiết bị dùng chung 1 địa chỉ IP.",
        "vi": "Xung đột địa chỉ IP (IP Address Conflict) = trong cùng mạng đang có 2 thiết bị dùng chung 1 địa chỉ IP."
      },
      "theoryLink": {
        "zh": "Xem Chương 7 (Ch07) – Khái niệm 1: Chức năng Tầng mạng và nền tảng IP.",
        "vi": "Xem Chương 7 (Ch07) – Khái niệm 1: Chức năng Tầng mạng và nền tảng IP."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    }
  ]
};
