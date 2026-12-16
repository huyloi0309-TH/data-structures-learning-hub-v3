// Computer Network CH11 data generated from sources/network-raw.json
export const chapter = {
  "id": "ch11",
  "title": {
    "zh": "UDP 與 TCP",
    "vi": "Giao thức tầng giao vận UDP và TCP"
  },
  "note": null,
  "keyPoints": {
    "zh": "重點整理 \n1. UDP 為非連接式傳輸層協定，僅提供連接埠識別（16 Bits，0~65535；分 Well-Known 0~1023、Registered 1024~49151、Dynamic 49152~65535）與選用之錯誤檢查碼（含 Pseudo Header 雙重確認終點），適合低資源需求或 Multicast / Broadcast 應用。\n2. IP 位址與連接埠編號合稱 Socket Address（簡稱 Socket），用以唯一識別目的地應用程式；Well-Known 連接埠為約定俗成不具強制性，伺服器可自訂連接埠並透過「網址:連接埠」通知用戶端。\n3. TCP 為連接式、可靠之雙向傳輸協定，具備資料確認與重送、流量控制及連線導向三大特性；透過雙邊 Sliding Window 提升效率，並由「目的端」依自身狀況決定 Window Size 來達成流量控制。\n4. TCP 將資料視為 Byte Stream（位元組串流），封包序號代表 TCP Payload 第 1 個 Byte 的編號（第 1 個資料封包為 ISN + 1），回應序號代表期望下一次收到的序號並同時確認先前資料皆已收到。\n5. TCP 連線由兩端 IP 與連接埠定義，建立連線採 3 步驟 Handshaking（SYN → SYN-ACK → ACK）交換雙方 ISN 與 Window Size；中止連線則採 4 步驟（FIN-ACK → ACK → FIN-ACK → ACK），發送端或接收端皆可主動提出終止。",
    "vi": "1. UDP là giao thức tầng giao vận phi kết nối (Connectionless), chỉ cung cấp định danh cổng kết nối (16 Bits, 0~65535; gồm Well-Known 0~1023, Registered 1024~49151, Dynamic 49152~65535) và mã kiểm tra lỗi tùy chọn (kèm Pseudo Header kiểm tra kép đúng đích), phù hợp nhu cầu ít tốn tài nguyên hoặc truyền Multicast / Broadcast.\n2. Địa chỉ IP kết hợp số cổng kết nối gọi là Socket Address (gọi tắt là Socket) để xác định ứng dụng đích; cổng Well-Known mang tính ước lệ không bắt buộc, máy chủ có thể đổi sang cổng khác và thông báo qua dạng «tên_miền:cổng».\n3. TCP là giao thức hướng kết nối, tin cậy và truyền song hướng với 3 đặc tính: xác nhận & gửi lại, điều khiển lưu lượng và hướng kết nối; hiệu năng được tối ưu nhờ Sliding Window hai phía và điều khiển lưu lượng do «đích» quyết định Window Size.\n4. TCP xem dữ liệu là Byte Stream: Sequence Number là chỉ số Byte đầu tiên của TCP Payload (gói dữ liệu đầu dùng ISN + 1), còn Acknowledge Number là số thứ tự kỳ vọng nhận lần tới đồng thời xác nhận các Byte trước đó đã nhận đủ.\n5. Một kết nối TCP được nhận diện bởi IP và Port hai đầu; quá trình thiết lập dùng 3 bước Handshaking (SYN → SYN-ACK → ACK) để trao đổi ISN và Window Size, còn quá trình ngắt kết nối gồm 4 bước (FIN-ACK → ACK → FIN-ACK → ACK) mà cả hai phía đều có thể chủ động khởi xướng."
  },
  "concepts": [
    {
      "id": "ch11-c01",
      "no": 1,
      "title": {
        "zh": "傳輸層角色與 UDP 協定特性 (Transport Layer & UDP)",
        "vi": "Vai trò tầng giao vận (Transport Layer) và đặc điểm giao thức UDP"
      },
      "definition": {
        "zh": "在 DoD 與 OSI 模型中，傳輸層位於網路層（第 3 層）與應用層之間（OSI 第 4 層），負責應用程式之間的端對端通訊，主要工作包含連接埠管理、流量控制、錯誤處理與資料重送。UDP (User Datagram Protocol) 是一種精簡、非連接式 (Connectionless) 的傳輸層協定，僅提供連接埠識別與選用的錯誤檢查碼功能，不具備確認與重送機制。",
        "vi": "Trong mô hình DoD và OSI, tầng giao vận (Transport Layer) nằm giữa tầng mạng (Network Layer - tầng 3) và tầng ứng dụng (Application Layer), chịu trách nhiệm truyền thông đầu cuối giữa các ứng dụng (Application-to-Application) với các nhiệm vụ chính gồm quản lý cổng kết nối (Port Management), điều khiển lưu lượng (Flow Control), xử lý lỗi (Error Handling) và gửi lại dữ liệu (Retransmission). Giao thức UDP (User Datagram Protocol) là giao thức tầng giao vận tối giản, phi kết nối (Connectionless), chỉ cung cấp chức năng cổng kết nối và mã kiểm tra lỗi (Checksum) tùy chọn, không có cơ chế xác nhận và gửi lại."
      },
      "why": {
        "zh": "網路層的 IP 協定僅負責將封包送達目的主機，無法區分主機上同時執行的多個應用程式；若所有應用程式都必須承受建立連線與重送機制的額外開銷，對大量短查詢或一對多傳輸會造成過高的系統資源負擔，因此需要傳輸層提供連接埠管理，並設計輕量的 UDP 供低資源消耗與一對多傳輸使用。",
        "vi": "Giao thức IP ở tầng mạng chỉ đưa gói tin đến đúng máy chủ đích chứ không phân biệt được nhiều ứng dụng đang chạy song song trên cùng một máy; đồng thời nếu mọi ứng dụng đều phải gánh chi phí thiết lập kết nối và xác nhận lại sẽ gây lãng phí tài nguyên cho các truy vấn ngắn hoặc truyền một-nhiều. Do đó tầng giao vận ra đời để quản lý cổng kết nối, và UDP được thiết kế cho các tác vụ nhẹ hoặc truyền đa điểm."
      },
      "content": {
        "zh": "• 傳輸層在網路架構中的核心職責\n– 位於網路層與應用層之間（OSI 第 4 層），負責應用程式之間的資料傳遞。\n– 四大核心工作：連接埠管理、流量控制、錯誤處理與資料重送。\n• UDP (User Datagram Protocol) 的主要特性\n– 表頭僅記錄來源端與目的端連接埠等基本資訊，讓封包正確送達目的應用程式。\n– 屬於非連接式 (Connectionless) 傳送，與 IP 相同皆不事先建立連線，過程單純但可靠性較低。\n– 不具備資料確認 (ACK)、重送與流量控制機制；若傳送過程發生問題，須仰賴上層應用層協定自行處理。\n• 選用 UDP 的三大實務考量\n– 降低對電腦資源的需求：如 DNS 伺服器須面對大量用戶端查詢，若採 TCP 會耗費過多資源，故預設使用 UDP。\n– 應用程式已自行處理完整性或資料不具關鍵性：如路由器週期性交換路由資訊，單次傳送失敗下次仍會再送。\n– 支援多點傳送 (Multicast) 與廣播傳送 (Broadcast)：連接式的 TCP 僅限一對一傳輸，一對多傳送必須使用 UDP。\n\n公式／規則／範例：\n▪ 範例：DNS 查詢（大量短封包且須節省伺服器資源）、路由器週期性交換路由資訊（如 RIP 使用 UDP Port 520）、Multicast / Broadcast 應用皆適合使用 UDP。",
        "vi": "• Trách nhiệm cốt lõi của tầng giao vận (Transport Layer)\n– Nằm giữa tầng mạng (Network Layer) và tầng ứng dụng (Application Layer) — tương ứng tầng 4 trong mô hình OSI (OSI Model).\n– Bốn chức năng chính: quản lý cổng kết nối (Port Management), điều khiển lưu lượng (Flow Control), xử lý lỗi (Error Handling) và gửi lại dữ liệu (Data Retransmission).\n• Các đặc điểm chính của giao thức UDP (User Datagram Protocol)\n– Tiêu đề UDP (UDP Header) chỉ lưu thông tin cổng kết nối nguồn và đích để chuyển gói tin đến đúng ứng dụng.\n– Truyền theo kiểu phi kết nối (Connectionless) giống IP nên quy trình đơn giản nhưng độ tin cậy thấp hơn.\n– Không có cơ chế xác nhận (ACK), gửi lại (Retransmission) hay điều khiển lưu lượng; nếu có lỗi xảy ra phải dựa vào giao thức tầng ứng dụng (Application Layer) xử lý.\n• Ba lý do thực tế khi lựa chọn sử dụng UDP\n– Giảm nhu cầu tài nguyên máy tính: ví dụ máy chủ DNS (DNS Server) phục vụ lượng lớn truy vấn từ máy khách (Client), dùng TCP sẽ tốn nhiều tài nguyên nên mặc định dùng UDP.\n– Ứng dụng tự kiểm tra tính toàn vẹn hoặc dữ liệu không mang tính sống còn: ví dụ bộ định tuyến (Router) trao đổi thông tin định tuyến định kỳ, nếu lần này thất bại thì lần sau vẫn gửi lại.\n– Cần truyền một-nhiều như đa điểm (Multicast) hoặc quảng bá (Broadcast): giao thức hướng kết nối (Connection-Oriented) như TCP chỉ giới hạn ở truyền một-một (One-to-One).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Ví dụ điển hình: truy vấn DNS (nhiều gói ngắn, cần tiết kiệm tài nguyên máy chủ), trao đổi định tuyến định kỳ của Router (RIP dùng UDP Port 520), truyền Multicast / Broadcast đều phù hợp với UDP."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "UDP",
              "TCP"
            ],
            "rows": [
              [
                "連線方式",
                "非連接式 (Connectionless)",
                "連接式 (Connection-Oriented)"
              ],
              [
                "傳輸模式",
                "支援一對一、多點傳送 (Multicast) 及廣播 (Broadcast)",
                "僅限一對一傳輸"
              ],
              [
                "可靠性機制",
                "無確認與重送機制，須由應用層處理",
                "具資料確認與重送機制"
              ],
              [
                "流量控制",
                "無",
                "有（透過雙邊 Sliding Window 調整）"
              ],
              [
                "資源消耗與適用情境",
                "資源需求低、開銷小；適合 DNS、即時/週期性與一對多傳輸",
                "較耗資源但可靠；適合 HTTP、FTP、SMTP 等須確保資料完整之應用"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "UDP",
              "TCP"
            ],
            "rows": [
              [
                "Kiểu kết nối",
                "Phi kết nối (Connectionless)",
                "Hướng kết nối (Connection-Oriented)"
              ],
              [
                "Chế độ truyền",
                "Hỗ trợ một-một, đa điểm (Multicast) và quảng bá (Broadcast)",
                "Chỉ hỗ trợ truyền một-một (One-to-One)"
              ],
              [
                "Cơ chế tin cậy",
                "Không có xác nhận và gửi lại, tầng ứng dụng tự xử lý",
                "Có cơ chế xác nhận (ACK) và gửi lại (Retransmission)"
              ],
              [
                "Điều khiển lưu lượng",
                "Không có",
                "Có (điều chỉnh qua Sliding Window hai phía)"
              ],
              [
                "Mức tiêu tốn tài nguyên & ứng dụng",
                "Ít tốn tài nguyên, chi phí thấp; hợp DNS, dữ liệu định kỳ, một-nhiều",
                "Tốn tài nguyên hơn nhưng tin cậy; hợp HTTP, FTP, SMTP cần toàn vẹn dữ liệu"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch11-c02",
      "no": 2,
      "title": {
        "zh": "連接埠 (Port)、Socket Address 與 IANA 分類原則",
        "vi": "Cổng kết nối (Port), Địa chỉ Socket (Socket Address) và nguyên tắc phân loại của IANA"
      },
      "definition": {
        "zh": "連接埠 (Port) 並非實體接頭，而是傳輸層用來區分同一部主機上不同應用程式的邏輯編號，長度為 16 Bits（範圍 0 至 65535）。將 IP 位址與連接埠編號結合稱為 Socket Address（簡稱 Socket），用以定義 IP 封包最終送達的目的地應用程式。",
        "vi": "Cổng kết nối (Port) không phải đầu cắm vật lý mà là khái niệm logic dùng để phân biệt các ứng dụng trên cùng một máy tính, có độ dài 16 Bits (giá trị từ 0 đến 65535). Kết hợp địa chỉ IP (IP Address) và số hiệu cổng kết nối tạo thành Địa chỉ Socket (Socket Address, gọi tắt là Socket), dùng để xác định chính xác ứng dụng đích nhận gói tin IP."
      },
      "why": {
        "zh": "一部電腦通常只有一個或少數 IP 位址，卻會同時執行多個網路程式（例如同時開啟多個瀏覽器或通訊軟體）。僅憑 IP 位址只能找到該棟大樓（主機），無法辨識要交給哪個窗口（應用程式），因此必須透過傳輸層表頭中的連接埠編號來實現多工分流。",
        "vi": "Một máy tính thường chỉ có một địa chỉ IP nhưng có thể chạy đồng thời nhiều phần mềm mạng (như mở song song nhiều trình duyệt). Chỉ biết địa chỉ IP giống như chỉ biết địa chỉ tòa nhà bưu điện mà không biết quầy giao dịch nào, nên cần số cổng kết nối (Port Number) trong tiêu đề tầng giao vận để phân luồng chính xác đến từng ứng dụng."
      },
      "content": {
        "zh": "• 連接埠與 Socket 的運作概念\n– 應用程式經由 TCP/IP 存取資料時，必須獨佔一個連接埠編號，主機收到封包即可依目的連接埠交由對應程式處理。\n– 每個封包除記錄目的端連接埠外，也會記錄來源端連接埠，以便對方回傳封包。\n– 現實比喻：IP 位址如同郵局建築物地址，連接埠編號如同內部窗口號碼。\n– Tip：Socket 一般有兩種意義，一是指「IP 位址 + 連接埠編號」的 Socket Address，二是指 WinSock 之類的程式設計 API。\n• IANA 連接埠編號三大分類（16 Bits：0~65535）\n– Well-Known 連接埠 (0~1023)：配發給具有對應 RFC 文件的公開伺服器服務使用（如 DNS 為 53、HTTP 為 80）。\n– Registered 連接埠 (1024~49151)：供各軟體公司向 IANA 註冊保留給特定應用程式使用（如暴雪 Blizzard 註冊 1119、1120 供線上遊戲連線）。\n– Dynamic 動態連接埠 (49152~65535)：由用戶端自行動態分配使用（如瀏覽器連線網站時系統隨機分配之來源埠）。\n• 伺服器與用戶端連接埠使用原則及自訂連接埠\n– 用戶端主動發起連線前須先知道伺服器埠號，故伺服器多採用公認的 Well-Known 連接埠；伺服器收到封包後可從表頭得知用戶端埠號，故用戶端無須固定埠號。\n– Well-Known 連接埠屬於「約定俗成」性質，不具強制性；可將 Web 服務改設為自訂埠號（如 2001 或 8086），伺服器仍可正常運作。\n– 改用非預設埠號時，須通知使用者在網址列明確指定埠號（例如 www.f7725.com:8086），亦可藉此減少未授權大眾存取。\n\n公式／規則／範例：\n▪ 連接埠長度：16 Bits，共 2^16 = 65,536 個編號（0 至 65535）。\n▪ 自訂連接埠網址格式：主機名稱:連接埠編號，例如 www.f7725.com:8086。\n▪ 特殊範例：用戶端有時也須使用 Well-Known 連接埠（如 DHCP Client 使用 UDP 68）；部分伺服器須使用 2 個以上連接埠（如 FTP 使用 TCP 20 與 21）。",
        "vi": "• Cơ chế hoạt động của cổng kết nối (Port) và Socket\n– Mỗi ứng dụng truy cập mạng qua TCP/IP phải chiếm dụng một số cổng kết nối (Port Number) riêng để hệ thống phân biệt khi nhận gói tin.\n– Mỗi gói tin đều ghi cả cổng đích lẫn cổng nguồn để bên nhận biết đường phản hồi lại.\n– Ví dụ thực tế: Địa chỉ IP giống địa chỉ tòa nhà bưu điện, số cổng kết nối giống số phòng hoặc số quầy giao dịch bên trong.\n– Tip: Thuật ngữ Socket thường có 2 nghĩa — chỉ Socket Address (IP + Port) hoặc chỉ giao diện lập trình API như WinSock.\n• Ba nhóm phân loại cổng kết nối của IANA (16 Bits: 0~65535)\n– Cổng Well-Known (0~1023): cấp phát cố định cho các ứng dụng máy chủ (Server) phổ biến có tài liệu RFC tương ứng (như DNS là 53, HTTP là 80).\n– Cổng Registered (1024~49151): dành cho các hãng phần mềm đăng ký với IANA (Internet Assigned Numbers Authority) để giữ riêng cho dịch vụ cụ thể (ví dụ Blizzard đăng ký 1119, 1120 cho game trực tuyến).\n– Cổng Dynamic (49152~65535): cổng động do máy khách (Client) tự cấp phát ngẫu nhiên khi mở kết nối (ví dụ trình duyệt web truy cập trang web).\n• Nguyên tắc dùng cổng phía Server / Client và cổng tùy chỉnh\n– Máy khách (Client) chủ động gửi gói tin trước nên phải biết sẵn số cổng của máy chủ (Server) → Server cần dùng cổng Well-Known công ước; ngược lại Server đọc được cổng của Client từ tiêu đề gói tin đến nên Client không cần cố định cổng.\n– Cổng Well-Known mang tính chất «ước lệ thông dụng», không bắt buộc; có thể đổi cổng dịch vụ Web sang số khác (như 2001 hoặc 8086) và máy chủ vẫn hoạt động bình thường.\n– Khi dùng cổng tùy chỉnh phải thông báo cho người dùng nhập rõ cổng trên thanh địa chỉ (ví dụ www.f7725.com:8086), đôi khi cũng là cách hạn chế truy cập công cộng.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Độ dài số cổng (Port Number): 16 Bits, tổng cộng 2^16 = 65.536 giá trị (0 đến 65535).\n▪ Định dạng URL khi đổi cổng: tên_miền:số_cổng, ví dụ www.f7725.com:8086.\n▪ Lưu ý ngoại lệ: đôi khi Client cũng dùng cổng Well-Known (như DHCP Client dùng UDP 68); một số Server dùng từ 2 cổng trở lên (như FTP dùng TCP 20 và 21)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "協定",
              "連接埠編號",
              "應用程式 / 服務",
              "課本備註"
            ],
            "rows": [
              [
                "UDP",
                "53",
                "DNS",
                "預設使用 UDP 降低伺服器資源消耗"
              ],
              [
                "UDP",
                "67 / 68",
                "DHCP Server / DHCP Client",
                "用戶端有時也須使用 Well-Known 連接埠（68）"
              ],
              [
                "UDP",
                "520",
                "RIP",
                "週期性交換路由資訊"
              ],
              [
                "TCP",
                "19",
                "NNTP",
                "表 11-1 所列（註：標準 NNTP 常見為 119，此依課本表 11-1 記載）"
              ],
              [
                "TCP",
                "20 / 21",
                "FTP Data / FTP Control",
                "FTP 伺服器須同時使用 2 個連接埠編號"
              ],
              [
                "TCP",
                "23",
                "Telnet",
                "遠端登入服務"
              ],
              [
                "TCP",
                "25",
                "SMTP",
                "電子郵件傳送"
              ],
              [
                "TCP",
                "80",
                "HTTP",
                "網頁服務"
              ],
              [
                "TCP",
                "110",
                "POP3",
                "電子郵件接收"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Giao thức",
              "Số hiệu cổng (Port)",
              "Ứng dụng / Dịch vụ",
              "Ghi chú trong giáo trình"
            ],
            "rows": [
              [
                "UDP",
                "53",
                "DNS",
                "Mặc định dùng UDP để giảm tải tài nguyên cho máy chủ"
              ],
              [
                "UDP",
                "67 / 68",
                "DHCP Server / DHCP Client",
                "Đôi khi phía máy khách (Client) cũng dùng cổng Well-Known (68)"
              ],
              [
                "UDP",
                "520",
                "RIP",
                "Trao đổi thông tin định tuyến định kỳ"
              ],
              [
                "TCP",
                "19",
                "NNTP",
                "Liệt kê theo Bảng 11-1 giáo trình (lưu ý NNTP chuẩn thường là 119, giữ nguyên theo sách)"
              ],
              [
                "TCP",
                "20 / 21",
                "FTP Data / FTP Control",
                "Máy chủ FTP cần dùng đồng thời 2 số hiệu cổng kết nối"
              ],
              [
                "TCP",
                "23",
                "Telnet",
                "Dịch vụ đăng nhập từ xa"
              ],
              [
                "TCP",
                "25",
                "SMTP",
                "Gửi thư điện tử"
              ],
              [
                "TCP",
                "80",
                "HTTP",
                "Dịch vụ trang web"
              ],
              [
                "TCP",
                "110",
                "POP3",
                "Nhận thư điện tử"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch11-c03",
      "no": 3,
      "title": {
        "zh": "UDP 錯誤檢查碼與 Pseudo Header",
        "vi": "Mã kiểm tra lỗi UDP (UDP Checksum) và Tiêu đề giả (Pseudo Header)"
      },
      "definition": {
        "zh": "UDP 表頭包含一個錯誤檢查碼欄位，該檢查功能為選用（若為降低運算資源需求可不執行，此時欄位填入 0）。當執行錯誤檢查時，除了 UDP 表頭與 UDP 資料外，還會暫時產生一個 Pseudo Header（假表頭）及必要的 Padding 一同納入計算，以確認封包是否送達正確的終點。",
        "vi": "Tiêu đề UDP (UDP Header) có một trường mã kiểm tra lỗi (Checksum), nhưng việc kiểm tra này không bắt buộc (nếu muốn tiết kiệm tài nguyên tính toán chỉ cần điền 0 vào trường này). Khi tính toán Checksum, ngoài phần tiêu đề và dữ liệu UDP, hệ thống còn tạo tạm một Tiêu đề giả (Pseudo Header) cùng phần đệm Padding nếu cần để kiểm tra xem gói tin có đến đúng đích hay không."
      },
      "why": {
        "zh": "僅對 UDP 表頭與資料計算檢查碼，無法偵測出 IP 層表頭在傳送過程中受損而導致封包「誤送至錯誤主機 IP」的情況。加入包含來源與目的 IP 的 Pseudo Header 作為雙重保險，可讓接收端在比對檢查碼時立刻發現錯送並丟棄封包。",
        "vi": "Nếu chỉ tính Checksum trên tiêu đề và dữ liệu UDP, bên nhận sẽ không phát hiện ra lỗi khi tiêu đề IP bị sai lệch khiến gói tin đi nhầm sang một địa chỉ IP máy tính khác. Việc bổ sung Pseudo Header chứa IP nguồn và IP đích đóng vai trò lớp bảo hiểm kép giúp phát hiện ngay gói tin giao nhầm đích và loại bỏ."
      },
      "content": {
        "zh": "• Pseudo Header 的組成欄位\n– 來源位址：IP 表頭中來源端的 IP 位址。\n– 目的位址：IP 表頭中目的端的 IP 位址。\n– 未用欄位：長度為 8 Bits，固定填入 0。\n– 上層協定：IP 表頭中記錄上層協定的編號，UDP 為 17。\n– 封包長度：UDP 表頭中的封包長度欄位。\n• Padding 與跨層介面運作方式\n– 錯誤檢查碼的計算範圍必須是 2 Bytes 的倍數；若總長度非 2 Bytes 倍數，須在最後補上 1 Byte 的 Padding（填補位元組）。\n– UDP 與 IP 之間的介面具備交換資訊的能力，因此 UDP 在計算檢查碼時可取得 IP 表頭中的來源位址、目的位址與上層協定欄位資訊。\n• 傳送端與目的端計算比對流程\n– 步驟 1：來源端暫時將 Pseudo Header 加至 UDP 封包前、必要時於尾端補上 Padding，計算出錯誤檢查碼並填入 UDP 表頭。\n– 步驟 2：計算完畢後立即移除 Pseudo Header 與 Padding，兩者皆不會成為 IP Payload，也不會經網路傳送至目的端。\n– 步驟 3：目的端收到 UDP 封包後，從 IP 表頭讀取相關資訊重新產生 Pseudo Header 與 Padding 並計算檢查碼；若與表頭不符（如誤送至不同 IP），便將封包丟棄。\n\n公式／規則／範例：\n▪ 計算範圍：Pseudo Header + UDP 表頭 + UDP 資料 + Padding（湊足 2 Bytes 倍數）。\n▪ 不執行 UDP 錯誤檢查時：將錯誤檢查碼欄位填入 0。\n▪ Pseudo Header 中的 UDP 協定編號：17。",
        "vi": "• Các trường cấu thành Tiêu đề giả (Pseudo Header)\n– Địa chỉ nguồn (Source Address): địa chỉ IP nguồn lấy từ tiêu đề IP (IP Header).\n– Địa chỉ đích (Destination Address): địa chỉ IP đích lấy từ tiêu đề IP.\n– Trường chưa sử dụng (Unused): độ dài 8 Bits, điền giá trị 0.\n– Giao thức tầng trên (Protocol): mã số giao thức tầng trên trong tiêu đề IP, với UDP là 17.\n– Độ dài gói tin (Length): trường độ dài gói tin trong tiêu đề UDP.\n• Đệm (Padding) và giao tiếp liên tầng\n– Phạm vi tính Checksum bắt buộc phải là bội số của 2 Bytes; nếu tổng độ dài không chia hết cho 2 Bytes thì thêm 1 Byte đệm (Padding) ở cuối.\n– Giao diện giữa UDP và IP có khả năng trao đổi thông tin nên UDP lấy được IP nguồn, IP đích và mã giao thức từ tiêu đề IP để tính Checksum.\n• Quy trình tính toán và đối chiếu ở hai đầu\n– Bước 1: Tại máy nguồn, UDP ghép tạm Pseudo Header và Padding vào gói UDP để tính Checksum rồi ghi vào tiêu đề UDP.\n– Bước 2: Tính xong lập tức xóa bỏ Pseudo Header và Padding — cả hai không trở thành IP Payload và không được truyền qua mạng.\n– Bước 3: Máy đích nhận gói UDP, đọc thông tin từ tiêu đề IP để tự tạo lại Pseudo Header và Padding rồi tính Checksum; nếu không khớp với giá trị trong tiêu đề UDP (ví dụ giao nhầm IP) thì hủy bỏ gói tin.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Phạm vi tính Checksum = Pseudo Header + UDP Header + UDP Data + Padding (đảm bảo bội số của 2 Bytes).\n▪ Khi tắt kiểm tra lỗi UDP: điền 0 vào trường Checksum.\n▪ Mã số giao thức (Protocol Number) của UDP trong Pseudo Header: 17."
      },
      "tables": []
    },
    {
      "id": "ch11-c04",
      "no": 4,
      "title": {
        "zh": "TCP 協定特性與可靠傳輸基礎",
        "vi": "Đặc điểm giao thức TCP và cơ sở truyền tải tin cậy (Reliable Transmission)"
      },
      "definition": {
        "zh": "TCP (Transmission Control Protocol) 是一種連接式、可靠的傳輸層協定。除了連接埠管理外，TCP 提供資料確認與重送、流量控制與連線導向三大機制，確保資料在不穩定的底層網路上仍能完整、正確且有序地送達對方應用程式。",
        "vi": "TCP (Transmission Control Protocol) là giao thức tầng giao vận hướng kết nối (Connection-Oriented) và tin cậy (Reliable). Bên cạnh quản lý cổng kết nối, TCP cung cấp ba đặc tính cốt lõi gồm xác nhận và gửi lại dữ liệu (Acknowledgement & Retransmission), điều khiển lưu lượng (Flow Control) và định hướng kết nối, giúp dữ liệu đến đích toàn vẹn trên nền mạng hạ tầng không tin cậy."
      },
      "why": {
        "zh": "底層的網路層 (IP) 與鏈結層（乙太網路）均採用「不可靠」的傳送機制，來源端盲目送出封包而無法得知目的端是否忙碌、封包是否損毀或遺失。若將所有錯誤檢查與重送責任全交由應用程式開發者自行撰寫（如使用 UDP 時），開發成本極高且容易出錯，因此需要 TCP 在傳輸層統一承擔可靠傳輸的責任。",
        "vi": "Các giao thức tầng dưới như IP hay Ethernet hoạt động theo cơ chế «không tin cậy» (Unreliable), chỉ gửi mù quáng mà không biết máy đích bận, gói tin hỏng hay bị rơi mất. Nếu đẩy toàn bộ việc kiểm tra lỗi và gửi lại cho lập trình viên ứng dụng tự viết (như khi dùng UDP) sẽ rất phức tạp và tốn công sức, vì vậy TCP đảm nhận cơ chế tin cậy ngay tại tầng giao vận."
      },
      "content": {
        "zh": "• 底層不可靠傳輸帶來的兩難與解決之道\n– 底層（IP、乙太網路）維持不可靠機制使實作較為簡單。\n– 方案一：傳輸層維持不可靠 (UDP)，由應用層程式自行設計錯誤檢查與修正功能。\n– 方案二：傳輸層採用可靠傳輸 (TCP)，大幅簡化應用層程式設計，因此 TCP 應用遠比 UDP 廣泛。\n• TCP「可靠」傳輸的三大核心特性\n– 資料確認與重送：來源端透過與目的端溝通確認資料是否收到；若部分資料遺失或逾時未獲確認，即透過重送機制補救。\n– 流量控制 (Flow Control)：考量各電腦軟硬體處理速度差異，視情況動態調整資料送出速度，減少資料流失。\n– 連線導向 (Connection-Oriented)：傳送資料前須先建立 TCP 連線，彼此協調重送、確認與流量控制等參數後才開始傳輸（僅限一對一）。\n\n公式／規則／範例：\n▪ TCP 非內建特性提醒：TCP 提供連線導向、資料確認與重送、流量控制，但「不包含」加密和解密功能。",
        "vi": "• Hai hướng giải quyết khi tầng dưới không tin cậy\n– Tầng dưới (IP, Ethernet) giữ cơ chế không tin cậy giúp việc triển khai phần cứng và định tuyến đơn giản.\n– Cách 1: Tầng giao vận vẫn giữ tính không tin cậy (UDP), buộc ứng dụng ở tầng trên tự thiết kế cơ chế kiểm tra và sửa lỗi.\n– Cách 2: Tầng giao vận cung cấp truyền tải tin cậy (TCP), giúp đơn giản hóa việc viết phần mềm tầng ứng dụng — đây là lý do TCP phổ biến hơn UDP rất nhiều.\n• Ba đặc tính tạo nên độ «tin cậy» của TCP\n– Xác nhận và gửi lại dữ liệu (Data Acknowledgement & Retransmission): bên gửi liên lạc với bên nhận để xác nhận dữ liệu đã tới; nếu thiếu phần nào sẽ gửi lại.\n– Điều khiển lưu lượng (Flow Control): điều chỉnh tốc độ gửi phù hợp với tốc độ xử lý phần cứng/phần mềm khác nhau giữa các máy tính, hạn chế thất thoát dữ liệu.\n– Hướng kết nối (Connection-Oriented): phải thiết lập kết nối TCP (TCP Connection) để thỏa thuận tham số trước khi truyền dữ liệu (chỉ áp dụng truyền một-một).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Lưu ý loại trừ cho bài thi: Đặc tính của TCP gồm hướng kết nối, xác nhận và gửi lại, điều khiển lưu lượng — KHÔNG bao gồm mã hóa và giải mã (Encryption/Decryption)."
      },
      "tables": []
    },
    {
      "id": "ch11-c05",
      "no": 5,
      "title": {
        "zh": "TCP 確認重送模型與 Send / Receive Window (Sliding Window)",
        "vi": "Cơ chế xác nhận, gửi lại và cửa sổ trượt Send / Receive Window (Sliding Window) của TCP"
      },
      "definition": {
        "zh": "TCP 透過發送封包並計時等待對方回傳 ACK 確認封包來實現錯誤恢復；為避免「送一個等一個」造成的嚴重效能浪費，TCP 採用 Sliding Window（滑動窗口）機制，使來源端 (Send Window) 可連續發送多個封包，並由目的端 (Receive Window) 記錄亂序封包與控制連續交付。",
        "vi": "TCP đảm bảo toàn vẹn dữ liệu bằng cách gắn bộ đếm thời gian chờ gói xác nhận ACK và gửi lại khi quá hạn; đồng thời sử dụng kỹ thuật cửa sổ trượt (Sliding Window) gồm Send Window ở bên gửi và Receive Window ở bên nhận để truyền liên tục nhiều gói tin và sắp xếp lại các gói đến không đúng thứ tự."
      },
      "why": {
        "zh": "最單純的確認與重送模型要求來源端每送出一個封包就必須停下來等待 ACK，絕大部分時間都浪費在來回等待上，傳輸效率極差。Sliding Window 讓傳送端在未收到 ACK 前可先連續送出窗口範圍內的多個封包，同時讓接收端能暫存提早抵達的非連續封包，大幅提升頻寬利用率。",
        "vi": "Mô hình xác nhận cơ bản (gửi 1 gói rồi ngồi chờ ACK) làm lãng phí phần lớn thời gian vào việc chờ đợi, khiến hiệu suất truyền cực kỳ thấp. Sliding Window giải quyết nút thắt này bằng cách cho phép gửi gối đầu toàn bộ gói tin nằm trong phạm vi cửa sổ và cho phép bên nhận ghi nhận tạm thời các gói đến trước thứ tự."
      },
      "content": {
        "zh": "• 基本確認與重送機制（停止等待模型）\n– 來源端 A 送出 Packet 1 後啟動計時器等待 B 回應。\n– 目的端 B 收到後回傳 ACK 1；若封包中途遺失，B 不會發送 ACK，A 於預定時間內未收到即判定遺失並重新傳送。\n– 缺點：每次只送一個封包便癡癡等待 ACK，傳輸效率極低。\n• Send Window（傳送窗口）運作方式\n– 傳送開始時，A 可將 Send Window 內的所有封包一次連續送出並分別計時。\n– 當收到最左側封包對應的 ACK（如 ACK 1）後，將該封包標示為完成，並把 Send Window 往右滑動一格，隨即送出新進入窗口的封包。\n• Receive Window（接收窗口）與 Buffer 緩衝區\n– 封包在網路上可能不按原順序到達 B，Receive Window 用於區分「連續收到的封包」與「非連續收到的封包」。\n– 若先收到非 Window 最左側的封包（如先收到 Packet 3），B 僅標示為已收到，不會送出 ACK 也不會移動窗口。\n– 當收到 Window 最左側封包（如 Packet 1）時，發出 ACK 並向右滑動一格；若滑動後新的最左側封包已標示為收到（如收到 Packet 2 後其右側 Packet 3 已在內），則連續發出對應 ACK 並繼續右移，直到最左側為尚未收到的封包為止。\n– 為提高效能，B 只將連續收到的封包先放入緩衝區 (Buffer)，等緩衝區滿了再一次送交上層應用程式。\n\n公式／規則／範例：\n▪ Receive Window 亂序範例：依序收到 Packet 3 → 標記 3（不發 ACK、不右移）；再收到 Packet 1 → 標記 1、發 ACK 1、右移 1 格；再收到 Packet 2 → 標記 2、發 ACK 2 與 ACK 3、右移 2 格。",
        "vi": "• Mô hình xác nhận và gửi lại cơ bản (Dừng và chờ)\n– Nguồn A gửi Packet 1 cho B rồi bắt đầu đếm giờ chờ phản hồi.\n– Đích B nhận được sẽ gửi lại ACK 1; nếu Packet bị mất giữa đường, B không phát ACK và A sau khi hết giờ chờ sẽ tự động gửi lại gói đó.\n– Nhược điểm: mỗi lần chỉ gửi một gói rồi đứng chờ ACK nên hiệu năng rất kém.\n• Hoạt động của Send Window (Cửa sổ gửi)\n– Khi bắt đầu truyền, nguồn A có thể gửi ngay toàn bộ các gói nằm trong phạm vi Send Window và bấm giờ riêng cho từng gói.\n– Khi nhận được ACK của gói ở mép trái nhất (như ACK 1), A đánh dấu gói đó hoàn tất và trượt Send Window sang phải 1 ô để gửi tiếp gói mới lọt vào cửa sổ.\n• Hoạt động của Receive Window (Cửa sổ nhận) và vùng đệm (Buffer)\n– Gói tin qua mạng có thể đến đích không theo đúng thứ tự; Receive Window giúp B phân biệt gói «nhận liên tục» và gói «nhận không liên tục».\n– Nếu nhận gói không nằm ở mép trái nhất của cửa sổ (ví dụ nhận Packet 3 trước), B chỉ đánh dấu đã nhận chứ không gửi ACK và không dịch cửa sổ.\n– Khi nhận được gói ở mép trái nhất (như Packet 1), B phát ACK 1 và trượt sang phải 1 ô; nếu các ô kế tiếp đã được đánh dấu nhận sẵn (như khi nhận Packet 2 mà Packet 3 đã có mặt), B gửi tiếp ACK tương ứng và trượt liền nhiều ô cho tới ô đầu tiên chưa nhận.\n– Để tăng hiệu năng, B đặt các gói liên tục vào bộ đệm (Buffer), đợi đầy Buffer mới chuyển một lần lên tầng ứng dụng.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Ví dụ nhận lệch thứ tự: nhận Packet 3 → đánh dấu 3 (không ACK, không trượt); nhận Packet 1 → đánh dấu 1, gửi ACK 1, trượt phải 1 ô; nhận Packet 2 → đánh dấu 2, gửi ACK 2 và ACK 3, trượt phải 2 ô."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "Send Window（傳送窗口）",
              "Receive Window（接收窗口）"
            ],
            "rows": [
              [
                "所在端點",
                "資料傳送端（來源端）",
                "資料接收端（目的端）"
              ],
              [
                "核心功能",
                "允許在收到 ACK 前連續發送多個封包，提升效率",
                "區分連續與非連續封包、處理亂序到達並決定 Window Size"
              ],
              [
                "滑動條件",
                "收到最左側封包對應的 ACK 確認後向右滑動",
                "收到最左側連續封包並發出 ACK 後向右滑動（可連續跳過已標記封包）"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí",
              "Send Window (Cửa sổ gửi)",
              "Receive Window (Cửa sổ nhận)"
            ],
            "rows": [
              [
                "Vị trí đặt",
                "Phía nguồn gửi dữ liệu (Sender)",
                "Phía đích nhận dữ liệu (Receiver)"
              ],
              [
                "Nhiệm vụ chính",
                "Cho phép gửi liên tiếp nhiều gói trước khi nhận ACK để tăng thông lượng",
                "Theo dõi gói liên tục / không liên tục, xử lý sai thứ tự và quyết định Window Size"
              ],
              [
                "Điều kiện trượt",
                "Khi nhận được ACK xác nhận cho phần tử ở mép trái nhất",
                "Khi nhận được phần tử liên tục ở mép trái nhất và đã phát ACK (có thể trượt qua các ô đã đánh dấu sẵn)"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch11-c06",
      "no": 6,
      "title": {
        "zh": "Window Size 與流量控制 (Flow Control)",
        "vi": "Kích thước cửa sổ (Window Size) và điều khiển lưu lượng (Flow Control)"
      },
      "definition": {
        "zh": "TCP 的流量控制 (Flow Control) 是藉由動態調整 Sliding Window 的寬度（稱為 Window Size）來控制資料傳送速率。Window Size 的數值由接收端（目的端）依據自身軟硬體配備與忙碌狀況決定，並透過 ACK 封包通知傳送端調整其 Send Window 大小。",
        "vi": "Điều khiển lưu lượng (Flow Control) trong TCP được thực hiện bằng cách thay đổi độ rộng của Sliding Window (gọi là Window Size). Giá trị Window Size do thiết bị đích (bên nhận) quyết định dựa trên năng lực và mức độ bận rộn hiện tại của mình, sau đó gửi thông báo qua gói ACK để bên gửi điều chỉnh Send Window tương ứng."
      },
      "why": {
        "zh": "不同電腦的運算能力與當下負載差異很大，若傳送端以固定高速不斷送出封包，處理較慢的接收端會因來不及消化而發生資料溢位或流失；反之若永遠只用極小窗口又會拖累整體速度，因此必須由接收端即時透過 Window Size 回報自身承載能力。",
        "vi": "Các máy tính có cấu hình phần cứng và mức tải khác nhau; nếu bên gửi cứ đẩy dữ liệu ở tốc độ tối đa trong khi bên nhận đang quá tải thì dữ liệu sẽ bị tràn và thất lạc. Ngược lại, giữ cửa sổ quá nhỏ lại làm chậm đường truyền, nên cần bên nhận chủ động điều tiết qua tham số Window Size."
      },
      "content": {
        "zh": "• Window Size 大小對效能與資源的權衡\n– 當 Window Size 變小時，流量變慢；若縮至僅 1 個封包大小，傳輸行為將退化為逐包等待確認，傳輸效率極差。\n– 當 Window Size 變大時，可連續傳送更多封包、流量變快，但相對會耗費較多電腦資源（如記憶體緩衝空間）。\n– 電腦硬體配備不足或處於忙碌狀態時，會傾向採用較小的 Window Size。\n• 目的端主導的動態調整機制\n– Window Size 由「目的端」（接收端）決定，而非來源端、路由器或交換器。\n– 目的端 B 依自身狀況決定 Receive Window 大小，並寫入 ACK 封包的 Window Size 欄位通知來源端 A。\n– A 收到 ACK 後，立即將自身的 Send Window 調整為與該 Window Size 相同的寬度，藉此隨時動態改變傳送速率。\n\n公式／規則／範例：\n▪ 考點規則：Sliding Window 的大小 (Window Size) 由「目的端（接收端）」決定，長度並不固定，會隨目的端負載條件不斷變化。",
        "vi": "• Sự đánh đổi giữa hiệu năng và tài nguyên của Window Size\n– Khi Window Size nhỏ đi, lưu lượng chậm lại; nếu chỉ còn cỡ 1 gói tin thì cơ chế trở lại giống dừng-và-chờ với hiệu suất rất kém.\n– Khi Window Size lớn lên, có thể truyền liên tiếp nhiều gói giúp tốc độ nhanh hơn, nhưng tiêu tốn nhiều tài nguyên máy tính hơn.\n– Khi máy tính cấu hình yếu hoặc đang quá bận xử lý, hệ thống sẽ thu nhỏ Window Size.\n• Cơ chế điều chỉnh động do phía đích quyết định\n– Window Size do «thiết bị đích» (Destination / Receiver) quyết định, không phải thiết bị nguồn, Router hay Switch.\n– Đích B căn cứ tình trạng bản thân để quyết định kích thước Receive Window (độ dài không cố định) rồi đặt giá trị này vào gói ACK gửi cho nguồn A.\n– Nguồn A nhận ACK sẽ chỉnh Send Window về đúng kích thước đó, giúp điều tiết tốc độ truyền theo thời gian thực.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Quy tắc thi cử: Kích thước của Sliding Window (Window Size) do «đích (Destination)» quyết định và có độ dài thay đổi linh hoạt theo tải hệ thống."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "Window Size 變化",
              "資料流量與傳輸效率",
              "系統資源消耗",
              "常見情境"
            ],
            "rows": [
              [
                "Window Size 變小",
                "流量變慢；若為 1 個封包則效率極差",
                "資源消耗較低",
                "目的端硬體配備較差或系統過於忙碌時"
              ],
              [
                "Window Size 變大",
                "可連續傳送多筆資料，流量變快、效率高",
                "耗費較多電腦資源",
                "目的端處理能力充裕、負載較輕時"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Biến động Window Size",
              "Lưu lượng và hiệu suất truyền",
              "Tiêu tốn tài nguyên",
              "Tình huống áp dụng"
            ],
            "rows": [
              [
                "Window Size thu nhỏ",
                "Lưu lượng chậm lại; nếu bằng 1 gói thì hiệu suất cực thấp",
                "Tiêu tốn ít tài nguyên hơn",
                "Máy đích cấu hình yếu hoặc đang xử lý quá bận"
              ],
              [
                "Window Size mở rộng",
                "Gửi liên tiếp nhiều gói, tốc độ nhanh và hiệu quả cao",
                "Tiêu tốn nhiều tài nguyên máy tính hơn",
                "Máy đích còn dư năng lực xử lý và bộ nhớ đệm"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch11-c07",
      "no": 7,
      "title": {
        "zh": "TCP Byte Stream 模型、序號 (Sequence Number) 與回應序號 (Acknowledge Number)",
        "vi": "Mô hình Byte Stream, Số thứ tự (Sequence Number) và Số xác nhận (Acknowledge Number)"
      },
      "definition": {
        "zh": "TCP 將傳送與接收的資料視為連續的位元組串流 (Byte Stream)，而非獨立的訊息串流 (Message Stream)，因此接收端只統計已收到哪些 Byte，不保留原本應用程式寫入的訊息邊界。TCP 表頭中的序號 (Sequence Number) 代表該封包 TCP Payload 第 1 個 Byte 的編號，而回應序號 (Acknowledge Number) 則代表期望自己下一次收到的編號。",
        "vi": "TCP coi dữ liệu truyền nhận là một dòng byte liên tục (Byte Stream) chứ không phải dòng thông điệp rời rạc (Message Stream), nên bên nhận chỉ thống kê số byte đã nhận mà không giữ ranh giới thông điệp. Số thứ tự (Sequence Number) ghi trong tiêu đề TCP là chỉ số của Byte đầu tiên trong phần TCP Payload, còn Số xác nhận (Acknowledge Number) biểu thị số thứ tự mà bên gửi ACK kỳ vọng sẽ nhận được ở lần kế tiếp."
      },
      "why": {
        "zh": "網路傳輸過程中封包可能被分段或合併，若以「封包」或「訊息」編號，接收端將難以精確追蹤重組或局部重送。以每 1 個 Byte 作為最小計量與編號單位，能讓 TCP 靈活打包不同長度的 Payload，並精準定義 Sliding Window 的邊界與確認進度。",
        "vi": "Trên đường truyền, dữ liệu có thể bị chia nhỏ hoặc gộp lại khác với lúc ứng dụng ghi ra; nếu đánh số theo từng gói tin hoặc thông điệp thì rất khó đồng bộ và gửi lại chính xác phần bị thiếu. Đánh số đến từng Byte giúp TCP quản lý ranh giới Sliding Window và xác nhận tiến độ truyền tải một cách chính xác tuyệt đối."
      },
      "content": {
        "zh": "• Byte Stream vs. Message Stream\n– 若先後送出 300 Bytes 與 200 Bytes 兩個訊息：在 Message Stream 角度會被視為兩筆獨立訊息；在 TCP 的 Byte Stream 角度，接收端只知道共收到 500 Bytes，無法分辨是 (300, 200) 或 (150, 100, 250) 分批傳來。\n– Tip：TCP Payload 僅指 TCP 封包的資料部分，不包含 TCP 表頭 (Header)。\n• 序號 (Sequence Number) 的編號規則\n– TCP 序號指「TCP Payload 第 1 個 Byte 的編號」，而非封包本身的編號。\n– 連線開始時傳送端會隨機產生 4 Bytes 長度的初始序號 ISN (Initial Sequence Number)，透過 SYN 同步封包告知對方。\n– 雖然 SYN 封包沒有 Payload，但在實作上會用掉 ISN 這個號碼，因此真正第 1 個資料封包的序號是 ISN + 1。\n– 後續封包序號 = 前一個封包序號 + 前一個封包之 Payload 長度（即等於對方回傳 ACK 中的回應序號）。\n• 回應序號 (Acknowledge Number) 與 Byte 級 Window 邊界\n– 回應序號有雙重意義：(1) 期望自己下一次收到的封包序號；(2) 確認該序號之前的所有 Byte 皆已接收無誤。\n– 以 Byte 為單位定義 Send Window 邊界：Window 最左側 = 收到的 ACK 封包中之「回應序號」；Window 寬度 = 該 ACK 封包中之「Window Size」。\n– Receive Window 最左側則是由接收端預期下一個將收到的 Byte 序號定義，寬度為接收端自身決定的 Window Size。\n\n公式／規則／範例：\n▪ Packet 1 的序號 = ISN + 1；Packet n 的序號 = ACK (n-1) 的回應序號 = Packet (n-1) 序號 + Packet (n-1) Payload 長度。\n▪ 課本範例（設 ISN = 1000，依序傳送 Payload 為 100、200、300 Bytes 的封包）：Packet 1 序號 = 1001 → ACK 1 回應序號 = 1101；Packet 2 序號 = 1101 → ACK 2 回應序號 = 1301；Packet 3 序號 = 1301 → ACK 3 回應序號 = 1601。",
        "vi": "• Byte Stream so với Message Stream\n– Ví dụ B nhận hai thông điệp dài 300 Bytes và 200 Bytes: theo góc nhìn Message Stream đó là 2 thông điệp riêng; nhưng theo Byte Stream của TCP, B chỉ biết đã nhận tổng cộng 500 Bytes chứ không biết được chia theo tỷ lệ (300, 200) hay (150, 100, 250).\n– Tip: «TCP Payload» chỉ phần dữ liệu bên trong gói TCP, không bao gồm phần tiêu đề TCP (TCP Header).\n• Quy tắc đánh Số thứ tự (Sequence Number)\n– Sequence Number là số thứ tự của Byte đầu tiên trong TCP Payload, KHÔNG phải số thứ tự của bản thân gói tin.\n– Khi mới thiết lập kết nối, bên gửi chọn ngẫu nhiên số thứ tự khởi đầu ISN (Initial Sequence Number - dài 4 Bytes) gửi qua gói đồng bộ SYN.\n– Dù gói SYN không mang Payload nhưng về mặt thực thi đã tiêu tốn số ISN, vì vậy Byte đầu tiên của gói dữ liệu thật sự (Packet 1) mang số thứ tự là ISN + 1.\n– Số thứ tự gói tiếp theo = Số thứ tự gói trước + Độ dài Payload gói trước (chính bằng Acknowledge Number trong gói ACK phản hồi).\n• Số xác nhận (Acknowledge Number) và ranh giới Window theo Byte\n– Acknowledge Number mang hai ý nghĩa: (1) Kỳ vọng bản thân lần tới sẽ nhận được gói có Sequence Number bằng giá trị này; (2) Xác nhận mọi Byte có số thứ tự nhỏ hơn giá trị này đã được nhận đầy đủ.\n– Định nghĩa Send Window theo đơn vị Byte: mép trái nhất = Acknowledge Number trong gói ACK nhận được; độ rộng Window = Window Size trong gói ACK đó.\n– Mép trái nhất của Receive Window được xác định bởi số thứ tự Byte tiếp theo mà bên nhận dự kiến nhận, độ rộng do bên nhận tự quyết định.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Sequence Number của Packet 1 = ISN + 1; Sequence Number của Packet n = Acknowledge Number của ACK (n-1) = Seq(Packet n-1) + Payload_Len(Packet n-1).\n▪ Ví dụ giáo trình (ISN = 1000, gửi 3 gói có Payload lần lượt 100, 200, 300 Bytes): Packet 1 có Seq = 1001 → ACK 1 có Ack = 1101; Packet 2 có Seq = 1101 → ACK 2 có Ack = 1301; Packet 3 có Seq = 1301 → ACK 3 có Ack = 1601."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "封包編號",
              "Payload 長度 (Bytes)",
              "封包序號 (Sequence Number)",
              "對應 ACK 回應序號 (Acknowledge Number)"
            ],
            "rows": [
              [
                "SYN 同步封包",
                "0（無 Payload）",
                "1000 (ISN)",
                "0（此時未知對方 ISN）"
              ],
              [
                "Packet 1",
                "100",
                "1001 (ISN + 1)",
                "1101 (1001 + 100)"
              ],
              [
                "Packet 2",
                "200",
                "1101 (1001 + 100)",
                "1301 (1101 + 200)"
              ],
              [
                "Packet 3",
                "300",
                "1301 (1101 + 200)",
                "1601 (1301 + 300)"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tên gói tin",
              "Độ dài Payload (Bytes)",
              "Sequence Number (Số thứ tự)",
              "Acknowledge Number của ACK tương ứng"
            ],
            "rows": [
              [
                "Gói đồng bộ SYN",
                "0 (Không Payload)",
                "1000 (ISN)",
                "0 (Chưa biết ISN của đối phương)"
              ],
              [
                "Packet 1",
                "100",
                "1001 (ISN + 1)",
                "1101 (1001 + 100)"
              ],
              [
                "Packet 2",
                "200",
                "1101 (1001 + 100)",
                "1301 (1101 + 200)"
              ],
              [
                "Packet 3",
                "300",
                "1301 (1101 + 200)",
                "1601 (1301 + 300)"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch11-c08",
      "no": 8,
      "title": {
        "zh": "TCP 雙向傳輸與連線識別",
        "vi": "Truyền song hướng (Bidirectional) và nhận diện kết nối TCP"
      },
      "definition": {
        "zh": "TCP 是全雙工的雙向傳輸協定，一條 TCP 連線相當於兩條反向單向傳輸管道（A→B 與 A←B）的結合，且單一封包表頭可同時夾帶傳送資料與回應確認資訊。每條 TCP 連線是由連線兩端的「IP 位址與連接埠編號」共同唯一定義。",
        "vi": "TCP là giao thức truyền song hướng (Bidirectional), một kết nối TCP có thể hình dung như sự kết hợp của hai đường ống truyền một chiều ngược nhau (A→B và A←B), và mỗi gói tin có thể gánh vai trò kép «vừa gửi vừa xác nhận». Một kết nối TCP được định nghĩa duy nhất bởi địa chỉ IP và số hiệu cổng kết nối ở cả hai đầu."
      },
      "why": {
        "zh": "實際應用（如網頁請求與回應、即時通訊）需要通訊雙方同時互傳資料；若每次回傳 ACK 都必須額外寄送一個空封包，會平白增加網路負載。同時，伺服器必須能用單一服務連接埠（如 Port 80）同時服務成千上萬的連線，因此必須以四元組來區分不同連線。",
        "vi": "Các ứng dụng thực tế luôn đòi hỏi cả hai phía trao đổi dữ liệu qua lại; nếu mỗi lần xác nhận ACK đều phải gửi một gói rỗng riêng thì sẽ làm tăng gấp đôi số lượng gói tin trên mạng. Ngoài ra, một máy chủ (như Web Server cổng 80) cần phục vụ đồng thời nhiều kết nối nên phải dựa vào bộ 4 thông số (IP và Port hai đầu) để phân tách từng phiên kết nối."
      },
      "content": {
        "zh": "• 雙向傳輸管道與「一魚兩吃」封包機制\n– 每條 TCP 連線包含 A→B 與 A←B 兩條獨立方向的管道，因此共有 2 個序號、2 個回應序號、2 個 Send Window 與 2 個 Receive Window。\n– 「傳送兼回應、回應兼傳送」的雙重角色：當 B 要回覆 ACK 給 A 時，可順便將 B 要傳給 A 的資料一併夾帶在同一個 TCP 封包中送出，無須分兩次傳送。\n• TCP 連線的唯一識別方式\n– 一條 TCP 連線由「來源端 IP、來源端連接埠、目的端 IP、目的端連接埠」四個參數共同定義。\n– 即使伺服器使用固定 IP 與固定連接埠（如 Web 伺服器 IP = 168.95.1.83, Port = 80），仍可同時與不同 IP 的用戶端建立連線，或與相同 IP 用戶端開啟的不同連接埠（如 Port 1900 與 Port 1901）建立多條獨立連線。\n– 相對地，伺服器無法同時與「相同 IP 位址且相同 TCP 連接埠」的用戶端建立多條重複連線。\n\n公式／規則／範例：\n▪ 連線識別四元組：(來源 IP, 來源 Port) ↔ (目的 IP, 目的 Port)，任一參數不同即為不同 TCP 連線。\n▪ 每條 TCP 連線的資源組數：2 組序號、2 組回應序號、2 個 Send Window、2 個 Receive Window。",
        "vi": "• Hai đường ống một chiều và gói tin vai trò kép\n– Vì có hai đường ống A→B và A←B, mỗi kết nối TCP sở hữu 2 Sequence Number, 2 Acknowledge Number, 2 Send Window và 2 Receive Window.\n– Cơ chế «một công đôi việc»: khi B cần trả ACK cho A, B có thể kẹp luôn dữ liệu B muốn gửi cho A vào cùng một gói tin TCP mà không cần gửi tách rời.\n• Cách định nghĩa và phân biệt kết nối TCP\n– Một kết nối TCP được xác định bởi bộ 4 giá trị: (IP nguồn, Port nguồn, IP đích, Port đích).\n– Dù máy chủ dùng chung một IP và một Port (ví dụ Web Server Port 80), nó vẫn có thể kết nối đồng thời với nhiều Client khác IP, hoặc với nhiều Port khác nhau của cùng một Client (ví dụ Port 1900 và Port 1901).\n– Ngược lại, máy chủ không thể thiết lập nhiều kết nối riêng biệt với một Client có cùng địa chỉ IP và cùng số hiệu cổng TCP.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Định danh kết nối TCP: (IP nguồn, Port nguồn) ↔ (IP đích, Port đích); chỉ cần khác ít nhất 1 trong 4 giá trị là thành kết nối khác.\n▪ Số lượng tham số trên 1 kết nối TCP: 2 Sequence Number, 2 Acknowledge Number, 2 Send Window, 2 Receive Window."
      },
      "tables": []
    },
    {
      "id": "ch11-c09",
      "no": 9,
      "title": {
        "zh": "TCP 連線建立 (Handshaking) 與連線中止 (Teardown)",
        "vi": "Thiết lập kết nối (Handshaking 3 bước) và ngắt kết nối TCP (4 bước)"
      },
      "definition": {
        "zh": "任何 TCP 資料傳輸皆須先經由「Handshaking（三步驟交握）」建立連線以交換雙方 ISN 與 Window Size；傳輸結束後，任一方皆可主動發起「四步驟連線中止」流程，有序關閉雙向管道並釋放連接埠與記憶體資源。",
        "vi": "Mọi truyền tải TCP phải diễn ra trong một kết nối TCP: quá trình thiết lập kết nối gồm 3 bước gọi là Handshaking (bắt tay 3 bước) nhằm trao đổi ISN và Window Size hai bên; quá trình chấm dứt kết nối gồm 4 bước và bất kỳ bên nào (bên gửi hay bên nhận) cũng có thể chủ động yêu cầu ngắt kết nối để giải phóng cổng và bộ nhớ."
      },
      "why": {
        "zh": "建立連線前雙方並不知道彼此的初始序號 (ISN) 與接收緩衝能力 (Window Size)，也必須確認雙向通訊管道均暢通；而關閉連線時，由於雙向管道可能有一方先傳完、另一方仍有資料未傳完（半關閉狀態），因此需要四個獨立步驟讓兩條單向管道分別安全結束。",
        "vi": "Trước khi gửi dữ liệu, hai bên chưa biết số thứ tự khởi đầu (ISN) cũng như dung lượng cửa sổ nhận (Window Size) của nhau nên cần quy trình bắt tay đồng bộ 3 bước. Khi kết thúc, do hai chiều A→B và A←B độc lập nhau (một bên có thể xong trước trong khi bên kia vẫn còn dữ liệu cần gửi nốt), cần 4 bước để đóng lần lượt từng chiều trước khi giải phóng tài nguyên."
      },
      "content": {
        "zh": "• 建立連線 3 步驟：Handshaking（A 為主動端，B 為被動端）\n– 連線建立須交換兩項關鍵資訊：雙方的 ISN（初始序號）與雙方的 Window Size（不須交換 IP 位址，因 IP 已載於 IP 表頭）。\n– 第 1 步驟（A → B 送出 SYN 同步封包）：沒有 Payload，序號 = ISN(A→B)，回應序號 = 0（因未知 B 的 ISN），SYN Flag 標記，Window Size = Window(A←B)。\n– 第 2 步驟（B → A 回覆 SYN-ACK 封包）：序號 = ISN(A←B)，回應序號 = ISN(A→B) + 1，SYN-ACK Flag 標記，Window Size = Window(A→B)。\n– 第 3 步驟（A → B 送出 ACK 封包）：序號 = ISN(A→B) + 1，回應序號 = ISN(A←B) + 1，ACK Flag 標記，Window Size = Window(A←B)。\n• 中止連線 4 步驟（發送端或接收端皆可主動提出要求）\n– 第 1 步驟（A → B 送出 FIN-ACK 封包）：A 提出中止，序號為最終序號 FSN(A→B)，回應序號為 SN(A←B)，FIN-ACK Flag 表示 A→B 已傳輸完畢並確認先前資料。\n– 第 2 步驟（B → A 回覆 ACK 封包）：序號為 SN(A←B)，回應序號 = FSN(A→B) + 1。此步驟後成功中止 A→B 管道，但 A←B 管道仍可繼續傳送未完資料。\n– 第 3 步驟（B → A 送出 FIN-ACK 封包）：待 B 完成 A←B 傳輸後送出，序號 = FSN(A←B)，回應序號仍為 FSN(A→B) + 1。\n– 第 4 步驟（A → B 回覆 ACK 封包）：序號 = FSN(A→B) + 1，回應序號 = FSN(A←B) + 1，完成後釋放連線佔用之連接埠與記憶體資源。\n\n公式／規則／範例：\n▪ 建立連線記憶口訣：SYN → SYN-ACK → ACK（共 3 步），SYN 封包無 Payload 但序號消耗 1（後續封包為 ISN + 1）。\n▪ 中止連線記憶口訣：FIN-ACK → ACK → FIN-ACK → ACK（共 4 步），建立時有主被動之分，但終止時雙方皆可發起。",
        "vi": "• Thiết lập kết nối 3 bước: Handshaking (A chủ động - Active, B bị động - Passive)\n– Thông tin cần trao đổi khi thiết lập kết nối: ISN của cả hai bên và Window Size của cả hai bên (không cần trao đổi địa chỉ IP vì IP đã có trong gói IP).\n– Bước 1 (A → B gửi gói đồng bộ SYN - Synchronize): không có Payload, Seq = ISN(A→B), Ack = 0 (vì chưa biết ISN của B), cờ SYN, Window Size = Window(A←B).\n– Bước 2 (B → A trả lời gói SYN-ACK): Seq = ISN(A←B), Ack = ISN(A→B) + 1, cờ SYN-ACK, Window Size = Window(A→B).\n– Bước 3 (A → B gửi gói ACK): Seq = ISN(A→B) + 1, Ack = ISN(A←B) + 1, cờ ACK, Window Size = Window(A←B).\n• Chấm dứt kết nối 4 bước (Bên gửi hoặc bên nhận đều có thể khởi xướng)\n– Bước 1 (A → B gửi gói FIN-ACK, FIN viết tắt của Finish): A yêu cầu ngắt kết nối, Seq mang số thứ tự cuối FSN(A→B) (Final Sequence Number), Ack = SN(A←B), cờ FIN-ACK báo chiều A→B đã truyền xong.\n– Bước 2 (B → A trả lời gói ACK): Seq = SN(A←B), Ack = FSN(A→B) + 1. Kết thúc bước này chiều A→B đã đóng, nhưng chiều A←B vẫn thông suốt nếu B còn dữ liệu cần gửi.\n– Bước 3 (B → A gửi gói FIN-ACK): sau khi B gửi xong dữ liệu chiều A←B, gửi FIN-ACK với Seq = FSN(A←B), Ack vẫn bằng FSN(A→B) + 1.\n– Bước 4 (A → B gửi gói ACK): Seq = FSN(A→B) + 1, Ack = FSN(A←B) + 1, hoàn tất giải phóng cổng kết nối và bộ nhớ.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Quy trình thiết lập (3 bước): SYN → SYN-ACK → ACK (gói SYN không Payload nhưng vẫn tiêu tốn 1 đơn vị ISN).\n▪ Quy trình ngắt kết nối (4 bước): FIN-ACK → ACK → FIN-ACK → ACK (khác với thiết lập ở chỗ cả bên gửi lẫn bên nhận đều có thể chủ động ngắt)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "流程階段",
              "步驟數",
              "封包交換順序",
              "主要交換資訊與目的"
            ],
            "rows": [
              [
                "建立連線 (Handshaking)",
                "3 步驟",
                "1. SYN → 2. SYN-ACK → 3. ACK",
                "交換雙方 ISN 與 Window Size，建立 A→B 與 A←B 雙向管道"
              ],
              [
                "中止連線 (Teardown)",
                "4 步驟",
                "1. FIN-ACK → 2. ACK → 3. FIN-ACK → 4. ACK",
                "各自結束單向管道（支援半關閉繼續傳完資料），最後釋放連接埠與記憶體"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Giai đoạn",
              "Số bước",
              "Trình tự gói tin",
              "Mục đích và thông số trao đổi chính"
            ],
            "rows": [
              [
                "Thiết lập kết nối (Handshaking)",
                "3 bước",
                "1. SYN → 2. SYN-ACK → 3. ACK",
                "Trao đổi ISN và Window Size hai phía, mở thông hai chiều A→B và A←B"
              ],
              [
                "Ngắt kết nối (Teardown)",
                "4 bước",
                "1. FIN-ACK → 2. ACK → 3. FIN-ACK → 4. ACK",
                "Đóng lần lượt từng chiều truyền (cho phép gửi nốt dữ liệu chiều còn lại), giải phóng cổng và bộ nhớ"
              ]
            ]
          }
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "net-ch11-q001",
      "chapter": "ch11",
      "no": 1,
      "question": {
        "zh": "建立 TCP 連線的過程稱為？",
        "vi": "建立 TCP 連線的過程稱為？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Talking",
          "vi": "Talking"
        },
        {
          "key": "B",
          "zh": "Synchronizing",
          "vi": "Synchronizing"
        },
        {
          "key": "C",
          "zh": "Negotiating",
          "vi": "Negotiating"
        },
        {
          "key": "D",
          "zh": "Handshaking",
          "vi": "Handshaking"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Talking (trò chuyện) không phải thuật ngữ chuẩn chỉ quy trình thiết lập kết nối TCP.",
          "vi": "Talking (trò chuyện) không phải thuật ngữ chuẩn chỉ quy trình thiết lập kết nối TCP."
        },
        "B": {
          "zh": "Synchronizing (đồng bộ hóa) chỉ hành động của bước đầu tiên (gửi gói SYN - Synchronize), không phải tên gọi của toàn bộ quy trình 3 bước.",
          "vi": "Synchronizing (đồng bộ hóa) chỉ hành động của bước đầu tiên (gửi gói SYN - Synchronize), không phải tên gọi của toàn bộ quy trình 3 bước."
        },
        "C": {
          "zh": "Negotiating (thương lượng) không phải tên thuật ngữ chính thức trong TCP (thường gặp hơn trong PPP hoặc đàm phán tham số chung).",
          "vi": "Negotiating (thương lượng) không phải tên thuật ngữ chính thức trong TCP (thường gặp hơn trong PPP hoặc đàm phán tham số chung)."
        },
        "D": {
          "zh": "Theo mục 11-4-2 của giáo trình, toàn bộ quy trình 3 bước để thiết lập một kết nối TCP (TCP Connection) nhằm trao đổi ISN và Window Size được gọi là «Handshaking» (bắt tay 3 bước / 握手).",
          "vi": "Theo mục 11-4-2 của giáo trình, toàn bộ quy trình 3 bước để thiết lập một kết nối TCP (TCP Connection) nhằm trao đổi ISN và Window Size được gọi là «Handshaking» (bắt tay 3 bước / 握手)."
        }
      },
      "tip": {
        "zh": "Nhớ từ khóa: thiết lập kết nối TCP = Handshaking (3 bước: SYN → SYN-ACK → ACK).",
        "vi": "Nhớ từ khóa: thiết lập kết nối TCP = Handshaking (3 bước: SYN → SYN-ACK → ACK)."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 9: Thiết lập kết nối (Handshaking 3 bước) và ngắt kết nối TCP (4 bước).",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 9: Thiết lập kết nối (Handshaking 3 bước) và ngắt kết nối TCP (4 bước)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q002",
      "chapter": "ch11",
      "no": 2,
      "question": {
        "zh": "回應序號(Acknowledge Sequence Number)的意義是：",
        "vi": "回應序號(Acknowledge Sequence Number)的意義是："
      },
      "options": [
        {
          "key": "A",
          "zh": "自己前次收到的序號",
          "vi": "自己前次收到的序號"
        },
        {
          "key": "B",
          "zh": "期望自己下次收到的序號",
          "vi": "期望自己下次收到的序號"
        },
        {
          "key": "C",
          "zh": "期望對方下次收到的序號",
          "vi": "期望對方下次收到的序號"
        },
        {
          "key": "D",
          "zh": "對方前次收到的序號",
          "vi": "對方前次收到的序號"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Số thứ tự mình nhận được ở lần trước là dữ liệu đã nhận xong, không phải giá trị ghi trong trường Acknowledge Number (vì Acknowledge Number cộng thêm độ dài dữ liệu để trỏ tới Byte tiếp theo).",
          "vi": "Số thứ tự mình nhận được ở lần trước là dữ liệu đã nhận xong, không phải giá trị ghi trong trường Acknowledge Number (vì Acknowledge Number cộng thêm độ dài dữ liệu để trỏ tới Byte tiếp theo)."
        },
        "B": {
          "zh": "Theo mục 11-3-5 (mục 回應序號 Acknowledge Number), nếu X gửi gói có Acknowledge Number = 100 cho Y, điều đó có nghĩa là X «kỳ vọng bản thân mình lần tới sẽ nhận được» gói tin từ Y bắt đầu bằng số thứ tự 100 (đồng thời xác nhận mọi byte nhỏ hơn 100 đã nhận đủ).",
          "vi": "Theo mục 11-3-5 (mục 回應序號 Acknowledge Number), nếu X gửi gói có Acknowledge Number = 100 cho Y, điều đó có nghĩa là X «kỳ vọng bản thân mình lần tới sẽ nhận được» gói tin từ Y bắt đầu bằng số thứ tự 100 (đồng thời xác nhận mọi byte nhỏ hơn 100 đã nhận đủ)."
        },
        "C": {
          "zh": "Gói ACK do mình gửi đi để báo cho đối phương biết «mình» đang chờ nhận Byte nào tiếp theo, không phải nói về thứ tự mà đối phương kỳ vọng nhận.",
          "vi": "Gói ACK do mình gửi đi để báo cho đối phương biết «mình» đang chờ nhận Byte nào tiếp theo, không phải nói về thứ tự mà đối phương kỳ vọng nhận."
        },
        "D": {
          "zh": "Việc đối phương đã nhận được gì được thể hiện qua gói ACK mà đối phương gửi về cho mình, không phải ý nghĩa của Acknowledge Number do mình phát ra.",
          "vi": "Việc đối phương đã nhận được gì được thể hiện qua gói ACK mà đối phương gửi về cho mình, không phải ý nghĩa của Acknowledge Number do mình phát ra."
        }
      },
      "tip": {
        "zh": "Phân biệt chủ thể: ACK là lời nhắn từ bên nhận gửi lại → «kỳ vọng BẢN THÂN (自己) lần tới nhận được» số thứ tự nào.",
        "vi": "Phân biệt chủ thể: ACK là lời nhắn từ bên nhận gửi lại → «kỳ vọng BẢN THÂN (自己) lần tới nhận được» số thứ tự nào."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 7: Mô hình Byte Stream, Số thứ tự (Sequence Number) và Số xác nhận (Acknowledge Number).",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 7: Mô hình Byte Stream, Số thứ tự (Sequence Number) và Số xác nhận (Acknowledge Number)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q003",
      "chapter": "ch11",
      "no": 3,
      "question": {
        "zh": "要求中斷連線的一方送出的第一個封包稱為：",
        "vi": "要求中斷連線的一方送出的第一個封包稱為："
      },
      "options": [
        {
          "key": "A",
          "zh": "FIN-ACK",
          "vi": "FIN-ACK"
        },
        {
          "key": "B",
          "zh": "CLOSE-ACK",
          "vi": "CLOSE-ACK"
        },
        {
          "key": "C",
          "zh": "STOP-ACK",
          "vi": "STOP-ACK"
        },
        {
          "key": "D",
          "zh": "ACK-END",
          "vi": "ACK-END"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 11-4-3 (中止連線), khi một bên chủ động yêu cầu ngắt kết nối TCP, gói tin đầu tiên được gửi đi là gói FIN-ACK (FIN viết tắt của Finish, biểu thị chiều truyền của bên gửi đã hoàn tất và ACK xác nhận dữ liệu đã nhận trước đó).",
          "vi": "Theo mục 11-4-3 (中止連線), khi một bên chủ động yêu cầu ngắt kết nối TCP, gói tin đầu tiên được gửi đi là gói FIN-ACK (FIN viết tắt của Finish, biểu thị chiều truyền của bên gửi đã hoàn tất và ACK xác nhận dữ liệu đã nhận trước đó)."
        },
        "B": {
          "zh": "CLOSE-ACK không tồn tại trong bộ cờ điều khiển (Flags) của tiêu đề TCP.",
          "vi": "CLOSE-ACK không tồn tại trong bộ cờ điều khiển (Flags) của tiêu đề TCP."
        },
        "C": {
          "zh": "STOP-ACK không phải tên gói tin hay cờ chuẩn trong giao thức TCP.",
          "vi": "STOP-ACK không phải tên gói tin hay cờ chuẩn trong giao thức TCP."
        },
        "D": {
          "zh": "ACK-END không tồn tại; TCP dùng cờ FIN (Finish) chứ không dùng END.",
          "vi": "ACK-END không tồn tại; TCP dùng cờ FIN (Finish) chứ không dùng END."
        }
      },
      "tip": {
        "zh": "Cờ kết thúc trong TCP là FIN (Finish) kết hợp ACK → gói mở đầu ngắt kết nối trong giáo trình là FIN-ACK.",
        "vi": "Cờ kết thúc trong TCP là FIN (Finish) kết hợp ACK → gói mở đầu ngắt kết nối trong giáo trình là FIN-ACK."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 9: Thiết lập kết nối (Handshaking 3 bước) và ngắt kết nối TCP (4 bước).",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 9: Thiết lập kết nối (Handshaking 3 bước) và ngắt kết nối TCP (4 bước)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q004",
      "chapter": "ch11",
      "no": 4,
      "question": {
        "zh": "在 Handshaking 過程主動端送出的第一個封包是：",
        "vi": "在 Handshaking 過程主動端送出的第一個封包是："
      },
      "options": [
        {
          "key": "A",
          "zh": "詢問封包",
          "vi": "詢問封包"
        },
        {
          "key": "B",
          "zh": "同步封包",
          "vi": "同步封包"
        },
        {
          "key": "C",
          "zh": "邀請封包",
          "vi": "邀請封包"
        },
        {
          "key": "D",
          "zh": "測試封包",
          "vi": "測試封包"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "詢問封包 (gói hỏi thăm) không phải tên gói SYN trong TCP.",
          "vi": "詢問封包 (gói hỏi thăm) không phải tên gói SYN trong TCP."
        },
        "B": {
          "zh": "Theo mục 11-4-2 (第 1 步驟), trong quy trình Handshaking 3 bước, bên chủ động (Active) gửi gói tin đầu tiên là gói SYN (Synchronize, dịch tiếng Trung là 同步封包 - gói đồng bộ) để thông báo ISN và Window Size khởi đầu.",
          "vi": "Theo mục 11-4-2 (第 1 步驟), trong quy trình Handshaking 3 bước, bên chủ động (Active) gửi gói tin đầu tiên là gói SYN (Synchronize, dịch tiếng Trung là 同步封包 - gói đồng bộ) để thông báo ISN và Window Size khởi đầu."
        },
        "C": {
          "zh": "邀請封包 (gói mời) không phải thuật ngữ của quy trình Handshaking TCP.",
          "vi": "邀請封包 (gói mời) không phải thuật ngữ của quy trình Handshaking TCP."
        },
        "D": {
          "zh": "測試封包 (gói kiểm tra) không phải tên gói tin khởi tạo kết nối TCP.",
          "vi": "測試封包 (gói kiểm tra) không phải tên gói tin khởi tạo kết nối TCP."
        }
      },
      "tip": {
        "zh": "SYN = Synchronize = 同步 (đồng bộ) → 同步封包.",
        "vi": "SYN = Synchronize = 同步 (đồng bộ) → 同步封包."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 9: Thiết lập kết nối (Handshaking 3 bước) và ngắt kết nối TCP (4 bước).",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 9: Thiết lập kết nối (Handshaking 3 bước) và ngắt kết nối TCP (4 bước)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q005",
      "chapter": "ch11",
      "no": 5,
      "question": {
        "zh": "TCP 利用下列何者來控制流量？",
        "vi": "TCP 利用下列何者來控制流量？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Handshaking",
          "vi": "Handshaking"
        },
        {
          "key": "B",
          "zh": "序號",
          "vi": "序號"
        },
        {
          "key": "C",
          "zh": "Receive Window",
          "vi": "Receive Window"
        },
        {
          "key": "D",
          "zh": "無法控制",
          "vi": "無法控制"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Handshaking là quy trình 3 bước dùng để thiết lập kết nối ban đầu, không phải cơ chế điều tiết lưu lượng liên tục trong suốt phiên truyền.",
          "vi": "Handshaking là quy trình 3 bước dùng để thiết lập kết nối ban đầu, không phải cơ chế điều tiết lưu lượng liên tục trong suốt phiên truyền."
        },
        "B": {
          "zh": "序號 (Sequence Number) dùng để đánh dấu vị trí Byte dữ liệu và phát hiện thiếu/trùng lặp, không trực tiếp giới hạn tốc độ gửi.",
          "vi": "序號 (Sequence Number) dùng để đánh dấu vị trí Byte dữ liệu và phát hiện thiếu/trùng lặp, không trực tiếp giới hạn tốc độ gửi."
        },
        "C": {
          "zh": "Theo mục 11-3-4 (Window Size 與流量控制), TCP điều khiển lưu lượng (Flow Control) bằng cách để bên nhận căn cứ tình trạng của mình quyết định kích thước Receive Window (Window Size), rồi gửi thông số này trong gói ACK để bên gửi điều chỉnh tốc độ truyền theo.",
          "vi": "Theo mục 11-3-4 (Window Size 與流量控制), TCP điều khiển lưu lượng (Flow Control) bằng cách để bên nhận căn cứ tình trạng của mình quyết định kích thước Receive Window (Window Size), rồi gửi thông số này trong gói ACK để bên gửi điều chỉnh tốc độ truyền theo."
        },
        "D": {
          "zh": "Sai vì điều khiển lưu lượng (Flow Control) là một trong ba đặc tính cốt lõi của TCP.",
          "vi": "Sai vì điều khiển lưu lượng (Flow Control) là một trong ba đặc tính cốt lõi của TCP."
        }
      },
      "tip": {
        "zh": "Lưu lượng TCP được kiểm soát trực tiếp bởi kích thước cửa sổ nhận (Receive Window / Window Size).",
        "vi": "Lưu lượng TCP được kiểm soát trực tiếp bởi kích thước cửa sổ nhận (Receive Window / Window Size)."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 6: Kích thước cửa sổ (Window Size) và điều khiển lưu lượng (Flow Control).",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 6: Kích thước cửa sổ (Window Size) và điều khiển lưu lượng (Flow Control)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q006",
      "chapter": "ch11",
      "no": 6,
      "question": {
        "zh": "建立連線時無須交換哪一項資訊？",
        "vi": "建立連線時無須交換哪一項資訊？"
      },
      "options": [
        {
          "key": "A",
          "zh": "主動端的 ISN",
          "vi": "主動端的 ISN"
        },
        {
          "key": "B",
          "zh": "主動端的 IP 位址",
          "vi": "主動端的 IP 位址"
        },
        {
          "key": "C",
          "zh": "被動端的 ISN",
          "vi": "被動端的 ISN"
        },
        {
          "key": "D",
          "zh": "主動端的 Window size",
          "vi": "主動端的 Window size"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "ISN của bên chủ động (主動端 ISN) bắt buộc gửi trong gói SYN bước 1 để bên bị động biết số thứ tự khởi đầu chiều A→B.",
          "vi": "ISN của bên chủ động (主動端 ISN) bắt buộc gửi trong gói SYN bước 1 để bên bị động biết số thứ tự khởi đầu chiều A→B."
        },
        "B": {
          "zh": "Theo mục 11-4-2, khi thiết lập kết nối TCP, hai bên phải trao đổi «ISN của hai phía» và «Window Size của hai phía». Địa chỉ IP của bên chủ động nằm ở tiêu đề tầng mạng (IP Header) ngay khi gửi gói tin đi, không phải tham số cần trao đổi trong giao thức bắt tay TCP.",
          "vi": "Theo mục 11-4-2, khi thiết lập kết nối TCP, hai bên phải trao đổi «ISN của hai phía» và «Window Size của hai phía». Địa chỉ IP của bên chủ động nằm ở tiêu đề tầng mạng (IP Header) ngay khi gửi gói tin đi, không phải tham số cần trao đổi trong giao thức bắt tay TCP."
        },
        "C": {
          "zh": "ISN của bên bị động (被動端 ISN) bắt buộc gửi trong gói SYN-ACK bước 2 để bên chủ động biết số thứ tự khởi đầu chiều A←B.",
          "vi": "ISN của bên bị động (被動端 ISN) bắt buộc gửi trong gói SYN-ACK bước 2 để bên chủ động biết số thứ tự khởi đầu chiều A←B."
        },
        "D": {
          "zh": "Window Size của bên chủ động bắt buộc gửi trong gói SYN và ACK để điều khiển tốc độ gửi từ phía bị động.",
          "vi": "Window Size của bên chủ động bắt buộc gửi trong gói SYN và ACK để điều khiển tốc độ gửi từ phía bị động."
        }
      },
      "tip": {
        "zh": "Handshaking chỉ trao đổi 2 cặp thông tin TCP: ISN hai phía và Window Size hai phía; địa chỉ IP là việc của tầng 3.",
        "vi": "Handshaking chỉ trao đổi 2 cặp thông tin TCP: ISN hai phía và Window Size hai phía; địa chỉ IP là việc của tầng 3."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 9: Thiết lập kết nối (Handshaking 3 bước) và ngắt kết nối TCP (4 bước).",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 9: Thiết lập kết nối (Handshaking 3 bước) và ngắt kết nối TCP (4 bước)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q007",
      "chapter": "ch11",
      "no": 7,
      "question": {
        "zh": "關於 Server 建立連線，以下敘述何者錯誤？",
        "vi": "關於 Server 建立連線，以下敘述何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "可以與不同 IP 位址、相同 TCP 連接埠的用戶端建立連線",
          "vi": "可以與不同 IP 位址、相同 TCP 連接埠的用戶端建立連線"
        },
        {
          "key": "B",
          "zh": "可以與相同 IP 位址、相同 TCP 連接埠的用戶端建立連線",
          "vi": "可以與相同 IP 位址、相同 TCP 連接埠的用戶端建立連線"
        },
        {
          "key": "C",
          "zh": "可以與相同 IP 位址、不同 TCP 連接埠的用戶端建立連線",
          "vi": "可以與相同 IP 位址、不同 TCP 連接埠的用戶端建立連線"
        },
        {
          "key": "D",
          "zh": "可以與不同 IP 位址、不同 TCP 連接埠的用戶端建立連線",
          "vi": "可以與不同 IP 位址、不同 TCP 連接埠的用戶端建立連線"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng theo Hình 11-20 (máy A1 IP 203.74.205.111 Port 1800 và máy A2 IP 203.74.205.112 Port 1800 cùng nối tới Server B): khác IP nhưng cùng số Port Client vẫn tạo được 2 kết nối riêng.",
          "vi": "Đúng theo Hình 11-20 (máy A1 IP 203.74.205.111 Port 1800 và máy A2 IP 203.74.205.112 Port 1800 cùng nối tới Server B): khác IP nhưng cùng số Port Client vẫn tạo được 2 kết nối riêng."
        },
        "B": {
          "zh": "Theo mục 11-4-1 (識別連線) và Hình 11-20, một kết nối TCP được định danh bởi bộ 4 (IP nguồn, Port nguồn, IP đích, Port đích). Vì IP và Port của Server cố định (như Port 80), nếu phía Client cũng trùng cả IP lẫn TCP Port thì toàn bộ 4 thông số giống hệt nhau, không thể phân biệt hay mở nhiều kết nối cùng lúc.",
          "vi": "Theo mục 11-4-1 (識別連線) và Hình 11-20, một kết nối TCP được định danh bởi bộ 4 (IP nguồn, Port nguồn, IP đích, Port đích). Vì IP và Port của Server cố định (như Port 80), nếu phía Client cũng trùng cả IP lẫn TCP Port thì toàn bộ 4 thông số giống hệt nhau, không thể phân biệt hay mở nhiều kết nối cùng lúc."
        },
        "C": {
          "zh": "Đúng theo Hình 11-20 (máy A3 IP 203.74.205.113 dùng Port 1900 và Port 1901 cùng nối tới Server B): cùng IP Client nhưng khác số Port vẫn tạo được nhiều kết nối.",
          "vi": "Đúng theo Hình 11-20 (máy A3 IP 203.74.205.113 dùng Port 1900 và Port 1901 cùng nối tới Server B): cùng IP Client nhưng khác số Port vẫn tạo được nhiều kết nối."
        },
        "D": {
          "zh": "Đúng: khi cả IP lẫn Port của Client đều khác thì đương nhiên định danh kết nối hoàn toàn tách biệt.",
          "vi": "Đúng: khi cả IP lẫn Port của Client đều khác thì đương nhiên định danh kết nối hoàn toàn tách biệt."
        }
      },
      "tip": {
        "zh": "Muốn Server phân biệt được nhiều kết nối TCP, phía Client phải khác ít nhất 1 trong 2 yếu tố: IP hoặc Port!",
        "vi": "Muốn Server phân biệt được nhiều kết nối TCP, phía Client phải khác ít nhất 1 trong 2 yếu tố: IP hoặc Port!"
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 8: Truyền song hướng (Bidirectional) và nhận diện kết nối TCP.",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 8: Truyền song hướng (Bidirectional) và nhận diện kết nối TCP."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q008",
      "chapter": "ch11",
      "no": 8,
      "question": {
        "zh": "Well-Known 連接埠編號的範圍是：",
        "vi": "Well-Known 連接埠編號的範圍是："
      },
      "options": [
        {
          "key": "A",
          "zh": "0~255",
          "vi": "0~255"
        },
        {
          "key": "B",
          "zh": "0~1023",
          "vi": "0~1023"
        },
        {
          "key": "C",
          "zh": "0~65535",
          "vi": "0~65535"
        },
        {
          "key": "D",
          "zh": "1024~65535",
          "vi": "1024~65535"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "0~255 là dải giá trị của 1 Byte (8 Bits), không phải phạm vi phân chia của IANA cho cổng Well-Known.",
          "vi": "0~255 là dải giá trị của 1 Byte (8 Bits), không phải phạm vi phân chia của IANA cho cổng Well-Known."
        },
        "B": {
          "zh": "Theo phân loại của IANA ở mục 11-1-1, dải cổng Well-Known (cổng phổ biến đã biết) nằm trong khoảng từ 0 đến 1023 (tổng cộng 1024 số cổng đầu tiên).",
          "vi": "Theo phân loại của IANA ở mục 11-1-1, dải cổng Well-Known (cổng phổ biến đã biết) nằm trong khoảng từ 0 đến 1023 (tổng cộng 1024 số cổng đầu tiên)."
        },
        "C": {
          "zh": "0~65535 là toàn bộ không gian cổng kết nối 16 Bits (gồm cả Well-Known, Registered và Dynamic).",
          "vi": "0~65535 là toàn bộ không gian cổng kết nối 16 Bits (gồm cả Well-Known, Registered và Dynamic)."
        },
        "D": {
          "zh": "1024~65535 là phần còn lại sau Well-Known, bao gồm Registered (1024~49151) và Dynamic (49152~65535).",
          "vi": "1024~65535 là phần còn lại sau Well-Known, bao gồm Registered (1024~49151) và Dynamic (49152~65535)."
        }
      },
      "tip": {
        "zh": "Nhớ 3 mốc IANA: Well-Known = 0~1023, Registered = 1024~49151, Dynamic = 49152~65535.",
        "vi": "Nhớ 3 mốc IANA: Well-Known = 0~1023, Registered = 1024~49151, Dynamic = 49152~65535."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 2: Cổng kết nối (Port), Địa chỉ Socket (Socket Address) và nguyên tắc phân loại của IANA.",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 2: Cổng kết nối (Port), Địa chỉ Socket (Socket Address) và nguyên tắc phân loại của IANA."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q009",
      "chapter": "ch11",
      "no": 9,
      "question": {
        "zh": "下列何者可以終止 TCP 連線？",
        "vi": "下列何者可以終止 TCP 連線？"
      },
      "options": [
        {
          "key": "A",
          "zh": "發送端",
          "vi": "發送端"
        },
        {
          "key": "B",
          "zh": "接收端",
          "vi": "接收端"
        },
        {
          "key": "C",
          "zh": "兩者均可",
          "vi": "兩者均可"
        },
        {
          "key": "D",
          "zh": "兩者均不行",
          "vi": "兩者均不行"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Thiếu vì phía nhận (接收端) cũng hoàn toàn có thể chủ động gửi yêu cầu chấm dứt kết nối.",
          "vi": "Thiếu vì phía nhận (接收端) cũng hoàn toàn có thể chủ động gửi yêu cầu chấm dứt kết nối."
        },
        "B": {
          "zh": "Thiếu vì phía gửi (發送端) cũng có quyền chủ động chấm dứt kết nối.",
          "vi": "Thiếu vì phía gửi (發送端) cũng có quyền chủ động chấm dứt kết nối."
        },
        "C": {
          "zh": "Theo mục 11-4-3 (中止連線), mặc dù khi thiết lập kết nối có phân biệt bên chủ động (Active) và bên bị động (Passive), nhưng khi chấm dứt kết nối thì cả hai phía (發送端 lẫn 接收端) đều có quyền chủ động gửi gói FIN-ACK để yêu cầu ngắt kết nối.",
          "vi": "Theo mục 11-4-3 (中止連線), mặc dù khi thiết lập kết nối có phân biệt bên chủ động (Active) và bên bị động (Passive), nhưng khi chấm dứt kết nối thì cả hai phía (發送端 lẫn 接收端) đều có quyền chủ động gửi gói FIN-ACK để yêu cầu ngắt kết nối."
        },
        "D": {
          "zh": "Sai vì TCP hỗ trợ quy trình ngắt kết nối 4 bước từ bất kỳ đầu nào trong hai phía.",
          "vi": "Sai vì TCP hỗ trợ quy trình ngắt kết nối 4 bước từ bất kỳ đầu nào trong hai phía."
        }
      },
      "tip": {
        "zh": "Thiết lập có chủ động/bị động, nhưng kết thúc thì «cả hai bên đều có thể chủ động» (兩者均可).",
        "vi": "Thiết lập có chủ động/bị động, nhưng kết thúc thì «cả hai bên đều có thể chủ động» (兩者均可)."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 9: Thiết lập kết nối (Handshaking 3 bước) và ngắt kết nối TCP (4 bước).",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 9: Thiết lập kết nối (Handshaking 3 bước) và ngắt kết nối TCP (4 bước)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q010",
      "chapter": "ch11",
      "no": 10,
      "question": {
        "zh": "下面哪一種TCP封包用來啟始 Handshaking？",
        "vi": "下面哪一種TCP封包用來啟始 Handshaking？"
      },
      "options": [
        {
          "key": "A",
          "zh": "ACK",
          "vi": "ACK"
        },
        {
          "key": "B",
          "zh": "SYN",
          "vi": "SYN"
        },
        {
          "key": "C",
          "zh": "SYN-ACK",
          "vi": "SYN-ACK"
        },
        {
          "key": "D",
          "zh": "ISN",
          "vi": "ISN"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "ACK là gói tin ở bước 3 (cuối cùng) của Handshaking để hoàn tất bắt tay.",
          "vi": "ACK là gói tin ở bước 3 (cuối cùng) của Handshaking để hoàn tất bắt tay."
        },
        "B": {
          "zh": "Bước đầu tiên để khởi tạo quá trình Handshaking 3 bước là bên chủ động gửi gói SYN (Synchronize) cho bên bị động.",
          "vi": "Bước đầu tiên để khởi tạo quá trình Handshaking 3 bước là bên chủ động gửi gói SYN (Synchronize) cho bên bị động."
        },
        "C": {
          "zh": "SYN-ACK là gói phản hồi ở bước 2 do bên bị động gửi lại sau khi đã nhận được gói SYN.",
          "vi": "SYN-ACK là gói phản hồi ở bước 2 do bên bị động gửi lại sau khi đã nhận được gói SYN."
        },
        "D": {
          "zh": "ISN (Initial Sequence Number) là giá trị số thứ tự khởi đầu nằm bên trong gói tin, không phải tên một loại gói tin TCP.",
          "vi": "ISN (Initial Sequence Number) là giá trị số thứ tự khởi đầu nằm bên trong gói tin, không phải tên một loại gói tin TCP."
        }
      },
      "tip": {
        "zh": "Thứ tự 3 gói bắt tay: 1. SYN → 2. SYN-ACK → 3. ACK.",
        "vi": "Thứ tự 3 gói bắt tay: 1. SYN → 2. SYN-ACK → 3. ACK."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 9: Thiết lập kết nối (Handshaking 3 bước) và ngắt kết nối TCP (4 bước).",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 9: Thiết lập kết nối (Handshaking 3 bước) và ngắt kết nối TCP (4 bước)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q011",
      "chapter": "ch11",
      "no": 11,
      "question": {
        "zh": "下列哪一組是FTP所使用的 Well-Known 連接埠編號？",
        "vi": "下列哪一組是FTP所使用的 Well-Known 連接埠編號？"
      },
      "options": [
        {
          "key": "A",
          "zh": "20 及 21",
          "vi": "20 及 21"
        },
        {
          "key": "B",
          "zh": "21 及 23",
          "vi": "21 及 23"
        },
        {
          "key": "C",
          "zh": "19 及 20",
          "vi": "19 及 20"
        },
        {
          "key": "D",
          "zh": "23 及 25",
          "vi": "23 及 25"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo Bảng 11-1 trong giáo trình, máy chủ FTP sử dụng đồng thời 2 cổng Well-Known TCP: cổng 20 cho truyền dữ liệu (FTP Data) và cổng 21 cho điều khiển (FTP Control).",
          "vi": "Theo Bảng 11-1 trong giáo trình, máy chủ FTP sử dụng đồng thời 2 cổng Well-Known TCP: cổng 20 cho truyền dữ liệu (FTP Data) và cổng 21 cho điều khiển (FTP Control)."
        },
        "B": {
          "zh": "21 là FTP Control nhưng 23 là cổng của dịch vụ Telnet.",
          "vi": "21 là FTP Control nhưng 23 là cổng của dịch vụ Telnet."
        },
        "C": {
          "zh": "20 là FTP Data nhưng 19 theo Bảng 11-1 là cổng của NNTP (hoặc Chargen theo chuẩn chung), không phải cặp cổng FTP.",
          "vi": "20 là FTP Data nhưng 19 theo Bảng 11-1 là cổng của NNTP (hoặc Chargen theo chuẩn chung), không phải cặp cổng FTP."
        },
        "D": {
          "zh": "23 là cổng Telnet và 25 là cổng SMTP (gửi email), đều không liên quan đến FTP.",
          "vi": "23 là cổng Telnet và 25 là cổng SMTP (gửi email), đều không liên quan đến FTP."
        }
      },
      "tip": {
        "zh": "FTP dùng cặp cổng liền nhau 20 (Data) và 21 (Control).",
        "vi": "FTP dùng cặp cổng liền nhau 20 (Data) và 21 (Control)."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 2: Cổng kết nối (Port), Địa chỉ Socket (Socket Address) và nguyên tắc phân loại của IANA.",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 2: Cổng kết nối (Port), Địa chỉ Socket (Socket Address) và nguyên tắc phân loại của IANA."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q012",
      "chapter": "ch11",
      "no": 12,
      "question": {
        "zh": "何者不是 TCP 封包的特性？",
        "vi": "何者不是 TCP 封包的特性？"
      },
      "options": [
        {
          "key": "A",
          "zh": "連接式 (Connection-Oriented)",
          "vi": "連接式 (Connection-Oriented)"
        },
        {
          "key": "B",
          "zh": "非連接式 (Connectionless)",
          "vi": "非連接式 (Connectionless)"
        },
        {
          "key": "C",
          "zh": "流量控制",
          "vi": "流量控制"
        },
        {
          "key": "D",
          "zh": "資料確認與重送",
          "vi": "資料確認與重送"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "連接式 (Connection-Oriented) là đặc tính cốt lõi của TCP (phải bắt tay lập kết nối trước khi truyền).",
          "vi": "連接式 (Connection-Oriented) là đặc tính cốt lõi của TCP (phải bắt tay lập kết nối trước khi truyền)."
        },
        "B": {
          "zh": "Phi kết nối (Connectionless) là đặc điểm của UDP và IP, hoàn toàn trái ngược với bản chất hướng kết nối (Connection-Oriented) của TCP.",
          "vi": "Phi kết nối (Connectionless) là đặc điểm của UDP và IP, hoàn toàn trái ngược với bản chất hướng kết nối (Connection-Oriented) của TCP."
        },
        "C": {
          "zh": "流量控制 (Flow Control) là đặc tính của TCP thông qua Window Size.",
          "vi": "流量控制 (Flow Control) là đặc tính của TCP thông qua Window Size."
        },
        "D": {
          "zh": "資料確認與重送 (xác nhận và gửi lại) là đặc tính giúp TCP truyền dữ liệu tin cậy.",
          "vi": "資料確認與重送 (xác nhận và gửi lại) là đặc tính giúp TCP truyền dữ liệu tin cậy."
        }
      },
      "tip": {
        "zh": "TCP = Connection-Oriented; UDP & IP = Connectionless.",
        "vi": "TCP = Connection-Oriented; UDP & IP = Connectionless."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 4: Đặc điểm giao thức TCP và cơ sở truyền tải tin cậy (Reliable Transmission).",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 4: Đặc điểm giao thức TCP và cơ sở truyền tải tin cậy (Reliable Transmission)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q013",
      "chapter": "ch11",
      "no": 13,
      "question": {
        "zh": "建立 TCP 連線的雙方，除了 Sliding Window 大小還會交換什麼資訊？",
        "vi": "建立 TCP 連線的雙方，除了 Sliding Window 大小還會交換什麼資訊？"
      },
      "options": [
        {
          "key": "A",
          "zh": "起始序號 ISN",
          "vi": "起始序號 ISN"
        },
        {
          "key": "B",
          "zh": "MTU 大小",
          "vi": "MTU 大小"
        },
        {
          "key": "C",
          "zh": "連接埠編號",
          "vi": "連接埠編號"
        },
        {
          "key": "D",
          "zh": "緩衝區大小",
          "vi": "緩衝區大小"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 11-4-2, mục đích của việc thiết lập kết nối là để hai bên thống nhất các tham số TCP gồm: «ISN của hai phía» (起始序號 ISN) và «Window Size của hai phía» (kích thước Sliding Window).",
          "vi": "Theo mục 11-4-2, mục đích của việc thiết lập kết nối là để hai bên thống nhất các tham số TCP gồm: «ISN của hai phía» (起始序號 ISN) và «Window Size của hai phía» (kích thước Sliding Window)."
        },
        "B": {
          "zh": "MTU (Maximum Transmission Unit) là đơn vị truyền tối đa ở tầng liên kết dữ liệu/tầng mạng, không phải tham số chính thức bắt buộc trao đổi trong mô hình Handshaking của giáo trình.",
          "vi": "MTU (Maximum Transmission Unit) là đơn vị truyền tối đa ở tầng liên kết dữ liệu/tầng mạng, không phải tham số chính thức bắt buộc trao đổi trong mô hình Handshaking của giáo trình."
        },
        "C": {
          "zh": "Số cổng kết nối (連接埠編號) chỉ dùng để định danh ứng dụng nguồn/đích trong tiêu đề mọi gói tin, không phải tham số cần «trao đổi đồng bộ» riêng cho cơ chế truyền TCP như ISN.",
          "vi": "Số cổng kết nối (連接埠編號) chỉ dùng để định danh ứng dụng nguồn/đích trong tiêu đề mọi gói tin, không phải tham số cần «trao đổi đồng bộ» riêng cho cơ chế truyền TCP như ISN."
        },
        "D": {
          "zh": "Kích thước bộ đệm (緩衝區大小) được phản ánh gián tiếp thông qua Window Size chứ không trao đổi thành một tham số tách biệt khác.",
          "vi": "Kích thước bộ đệm (緩衝區大小) được phản ánh gián tiếp thông qua Window Size chứ không trao đổi thành một tham số tách biệt khác."
        }
      },
      "tip": {
        "zh": "Nhớ cặp tham số bắt tay TCP trong sách: 雙方的 ISN + 雙方的 Window Size.",
        "vi": "Nhớ cặp tham số bắt tay TCP trong sách: 雙方的 ISN + 雙方的 Window Size."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 9: Thiết lập kết nối (Handshaking 3 bước) và ngắt kết nối TCP (4 bước).",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 9: Thiết lập kết nối (Handshaking 3 bước) và ngắt kết nối TCP (4 bước)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q014",
      "chapter": "ch11",
      "no": 14,
      "question": {
        "zh": "連接埠編號以幾個 Bit 表示？",
        "vi": "連接埠編號以幾個 Bit 表示？"
      },
      "options": [
        {
          "key": "A",
          "zh": "8 Bits",
          "vi": "8 Bits"
        },
        {
          "key": "B",
          "zh": "16 Bits",
          "vi": "16 Bits"
        },
        {
          "key": "C",
          "zh": "24 Bits",
          "vi": "24 Bits"
        },
        {
          "key": "D",
          "zh": "32 Bits",
          "vi": "32 Bits"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "8 Bits chỉ biểu diễn được 0~255 (256 giá trị), không đủ tới 65535.",
          "vi": "8 Bits chỉ biểu diễn được 0~255 (256 giá trị), không đủ tới 65535."
        },
        "B": {
          "zh": "Theo mục 11-1-1, số hiệu cổng kết nối (Port Number) là một số nguyên dài 16 Bits, cho giá trị từ 0 đến 65535 (2^16 - 1).",
          "vi": "Theo mục 11-1-1, số hiệu cổng kết nối (Port Number) là một số nguyên dài 16 Bits, cho giá trị từ 0 đến 65535 (2^16 - 1)."
        },
        "C": {
          "zh": "24 Bits (0~16.777.215) không phải độ dài trường Port trong tiêu đề UDP hay TCP.",
          "vi": "24 Bits (0~16.777.215) không phải độ dài trường Port trong tiêu đề UDP hay TCP."
        },
        "D": {
          "zh": "32 Bits là độ dài của địa chỉ IPv4 hoặc trường Sequence Number của TCP, không phải độ dài của Port Number.",
          "vi": "32 Bits là độ dài của địa chỉ IPv4 hoặc trường Sequence Number của TCP, không phải độ dài của Port Number."
        }
      },
      "tip": {
        "zh": "Port = 16 Bits (0~65535); Sequence Number TCP = 4 Bytes = 32 Bits; IPv4 = 32 Bits.",
        "vi": "Port = 16 Bits (0~65535); Sequence Number TCP = 4 Bytes = 32 Bits; IPv4 = 32 Bits."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 2: Cổng kết nối (Port), Địa chỉ Socket (Socket Address) và nguyên tắc phân loại của IANA.",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 2: Cổng kết nối (Port), Địa chỉ Socket (Socket Address) và nguyên tắc phân loại của IANA."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q015",
      "chapter": "ch11",
      "no": 15,
      "question": {
        "zh": "請問UDP與TCP位於OSI 模型的哪一層？",
        "vi": "請問UDP與TCP位於OSI 模型的哪一層？"
      },
      "options": [
        {
          "key": "A",
          "zh": "第 1 層(實體層)",
          "vi": "第 1 層(實體層)"
        },
        {
          "key": "B",
          "zh": "第 2 層(鏈結層)",
          "vi": "第 2 層(鏈結層)"
        },
        {
          "key": "C",
          "zh": "第 3 層(網路層)",
          "vi": "第 3 層(網路層)"
        },
        {
          "key": "D",
          "zh": "第 4 層(傳輸層)",
          "vi": "第 4 層(傳輸層)"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Tầng 1 (實體層 / Physical Layer) xử lý tín hiệu điện/quang và truyền bit vật lý, không chứa TCP/UDP.",
          "vi": "Tầng 1 (實體層 / Physical Layer) xử lý tín hiệu điện/quang và truyền bit vật lý, không chứa TCP/UDP."
        },
        "B": {
          "zh": "Tầng 2 (鏈結層 / Data Link Layer) xử lý khung dữ liệu (Frame) và địa chỉ MAC (như Ethernet), không chứa TCP/UDP.",
          "vi": "Tầng 2 (鏈結層 / Data Link Layer) xử lý khung dữ liệu (Frame) và địa chỉ MAC (như Ethernet), không chứa TCP/UDP."
        },
        "C": {
          "zh": "Tầng 3 (網路層 / Network Layer) là tầng của giao thức IP, ICMP, ARP (theo sách), nằm ngay dưới TCP/UDP.",
          "vi": "Tầng 3 (網路層 / Network Layer) là tầng của giao thức IP, ICMP, ARP (theo sách), nằm ngay dưới TCP/UDP."
        },
        "D": {
          "zh": "Theo trang mở đầu chương 11 (Hình minh họa tầng OSI bên lề phải trang 198), UDP và TCP đều là các giao thức thuộc tầng thứ 4 — Tầng giao vận (Transport Layer / 傳輸層).",
          "vi": "Theo trang mở đầu chương 11 (Hình minh họa tầng OSI bên lề phải trang 198), UDP và TCP đều là các giao thức thuộc tầng thứ 4 — Tầng giao vận (Transport Layer / 傳輸層)."
        }
      },
      "tip": {
        "zh": "OSI 7 tầng từ dưới lên: 1. Vật lý → 2. Liên kết dữ liệu → 3. Mạng (IP) → 4. Giao vận (TCP/UDP).",
        "vi": "OSI 7 tầng từ dưới lên: 1. Vật lý → 2. Liên kết dữ liệu → 3. Mạng (IP) → 4. Giao vận (TCP/UDP)."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 1: Vai trò tầng giao vận (Transport Layer) và đặc điểm giao thức UDP.",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 1: Vai trò tầng giao vận (Transport Layer) và đặc điểm giao thức UDP."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q016",
      "chapter": "ch11",
      "no": 16,
      "question": {
        "zh": "關於 Well-known 連接埠編號下列敘述何者錯誤？",
        "vi": "關於 Well-known 連接埠編號下列敘述何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "若用不同的編號伺服器，何伺服器會無法運作",
          "vi": "若用不同的編號伺服器，何伺服器會無法運作"
        },
        {
          "key": "B",
          "zh": "屬於約定俗成性質",
          "vi": "屬於約定俗成性質"
        },
        {
          "key": "C",
          "zh": "沒有強制性",
          "vi": "沒有強制性"
        },
        {
          "key": "D",
          "zh": "不用另行公告連接埠，讓用戶端方便連線",
          "vi": "不用另行公告連接埠，讓用戶端方便連線"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục «使用自訂的伺服器連接埠編號» (trang 201), cổng Well-Known chỉ mang tính ước lệ chứ không bắt buộc; quản trị viên có thể đổi dịch vụ Web từ cổng 80 sang cổng 2001 và máy chủ vẫn hoạt động bình thường (chỉ cần báo cho người dùng biết cổng mới). Vì vậy khẳng định máy chủ sẽ «không thể vận hành» (無法運作) ở phương án A là sai (lưu ý chữ «何» trước «伺服器» là lỗi in nguyên bản của đề thi).",
          "vi": "Theo mục «使用自訂的伺服器連接埠編號» (trang 201), cổng Well-Known chỉ mang tính ước lệ chứ không bắt buộc; quản trị viên có thể đổi dịch vụ Web từ cổng 80 sang cổng 2001 và máy chủ vẫn hoạt động bình thường (chỉ cần báo cho người dùng biết cổng mới). Vì vậy khẳng định máy chủ sẽ «không thể vận hành» (無法運作) ở phương án A là sai (lưu ý chữ «何» trước «伺服器» là lỗi in nguyên bản của đề thi)."
        },
        "B": {
          "zh": "Đúng theo nguyên văn sách: cổng Well-Known mang tính chất «ước lệ thông dụng» (約定俗成).",
          "vi": "Đúng theo nguyên văn sách: cổng Well-Known mang tính chất «ước lệ thông dụng» (約定俗成)."
        },
        "C": {
          "zh": "Đúng theo sách: cổng Well-Known «không có tính cưỡng chế» (不具有強制性).",
          "vi": "Đúng theo sách: cổng Well-Known «không có tính cưỡng chế» (不具有強制性)."
        },
        "D": {
          "zh": "Đúng: vì mọi người đều biết các cổng chuẩn như Web=80, Telnet=23 nên máy chủ không cần thông báo riêng mà Client vẫn kết nối thuận tiện.",
          "vi": "Đúng: vì mọi người đều biết các cổng chuẩn như Web=80, Telnet=23 nên máy chủ không cần thông báo riêng mà Client vẫn kết nối thuận tiện."
        }
      },
      "tip": {
        "zh": "Cổng Well-Known chỉ là quy ước chung chứ KHÔNG bắt buộc về mặt kỹ thuật — đổi cổng vẫn chạy bình thường.",
        "vi": "Cổng Well-Known chỉ là quy ước chung chứ KHÔNG bắt buộc về mặt kỹ thuật — đổi cổng vẫn chạy bình thường."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 2: Cổng kết nối (Port), Địa chỉ Socket (Socket Address) và nguyên tắc phân loại của IANA.",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 2: Cổng kết nối (Port), Địa chỉ Socket (Socket Address) và nguyên tắc phân loại của IANA."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q017",
      "chapter": "ch11",
      "no": 17,
      "question": {
        "zh": "若將自己的網站 www.f7725.com 改用 8086 連接埠，應該通知用戶端執行以下哪一種動作才能連線：",
        "vi": "若將自己的網站 www.f7725.com 改用 8086 連接埠，應該通知用戶端執行以下哪一種動作才能連線："
      },
      "options": [
        {
          "key": "A",
          "zh": "在用戶端的防火牆開放 8086 連接埠",
          "vi": "在用戶端的防火牆開放 8086 連接埠"
        },
        {
          "key": "B",
          "zh": "在網址列輸入 www.f7725.com/8086",
          "vi": "在網址列輸入 www.f7725.com/8086"
        },
        {
          "key": "C",
          "zh": "在網址列輸入 8086@www.f7725.com",
          "vi": "在網址列輸入 8086@www.f7725.com"
        },
        {
          "key": "D",
          "zh": "在網址列輸入 www.f7725.com:8086",
          "vi": "在網址列輸入 www.f7725.com:8086"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Mở cổng trên tường lửa (Firewall) phía máy khách không giúp trình duyệt biết rằng phải gửi yêu cầu HTTP tới cổng 8086 thay vì cổng mặc định 80.",
          "vi": "Mở cổng trên tường lửa (Firewall) phía máy khách không giúp trình duyệt biết rằng phải gửi yêu cầu HTTP tới cổng 8086 thay vì cổng mặc định 80."
        },
        "B": {
          "zh": "Dấu gạch chéo /8086 được trình duyệt hiểu là đường dẫn thư mục/tài nguyên trên máy chủ (vẫn kết nối tới cổng 80 mặc định).",
          "vi": "Dấu gạch chéo /8086 được trình duyệt hiểu là đường dẫn thư mục/tài nguyên trên máy chủ (vẫn kết nối tới cổng 80 mặc định)."
        },
        "C": {
          "zh": "Dấu @ trong URL dùng để ngăn cách thông tin xác thực người dùng (username@host), không dùng để chỉ định số hiệu cổng.",
          "vi": "Dấu @ trong URL dùng để ngăn cách thông tin xác thực người dùng (username@host), không dùng để chỉ định số hiệu cổng."
        },
        "D": {
          "zh": "Theo cú pháp chuẩn của URL khi dịch vụ Web không dùng cổng mặc định 80, người dùng phải nối số hiệu cổng sau tên miền bằng dấu hai chấm «:» → gõ www.f7725.com:8086 trên thanh địa chỉ trình duyệt.",
          "vi": "Theo cú pháp chuẩn của URL khi dịch vụ Web không dùng cổng mặc định 80, người dùng phải nối số hiệu cổng sau tên miền bằng dấu hai chấm «:» → gõ www.f7725.com:8086 trên thanh địa chỉ trình duyệt."
        }
      },
      "tip": {
        "zh": "Chỉ định số Port trong URL luôn dùng dấu hai chấm :, ví dụ host:port.",
        "vi": "Chỉ định số Port trong URL luôn dùng dấu hai chấm :, ví dụ host:port."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 2: Cổng kết nối (Port), Địa chỉ Socket (Socket Address) và nguyên tắc phân loại của IANA.",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 2: Cổng kết nối (Port), Địa chỉ Socket (Socket Address) và nguyên tắc phân loại của IANA."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q018",
      "chapter": "ch11",
      "no": 18,
      "question": {
        "zh": "下列哪一種服務主要使用 UDP 協定？",
        "vi": "下列哪一種服務主要使用 UDP 協定？"
      },
      "options": [
        {
          "key": "A",
          "zh": "DNS",
          "vi": "DNS"
        },
        {
          "key": "B",
          "zh": "Email",
          "vi": "Email"
        },
        {
          "key": "C",
          "zh": "BBS",
          "vi": "BBS"
        },
        {
          "key": "D",
          "zh": "FTP",
          "vi": "FTP"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 11-1 và Bảng 11-1, máy chủ DNS phải xử lý rất nhiều truy vấn từ máy khách nên mặc định dùng UDP (cổng 53) để giảm tiêu tốn tài nguyên máy tính.",
          "vi": "Theo mục 11-1 và Bảng 11-1, máy chủ DNS phải xử lý rất nhiều truy vấn từ máy khách nên mặc định dùng UDP (cổng 53) để giảm tiêu tốn tài nguyên máy tính."
        },
        "B": {
          "zh": "Email (dùng SMTP cổng 25, POP3 cổng 110) cần truyền tải chính xác nội dung thư nên chạy trên TCP.",
          "vi": "Email (dùng SMTP cổng 25, POP3 cổng 110) cần truyền tải chính xác nội dung thư nên chạy trên TCP."
        },
        "C": {
          "zh": "BBS (thường truy cập qua Telnet cổng 23 hoặc SSH) sử dụng giao thức TCP hướng kết nối.",
          "vi": "BBS (thường truy cập qua Telnet cổng 23 hoặc SSH) sử dụng giao thức TCP hướng kết nối."
        },
        "D": {
          "zh": "FTP (cổng 20 và 21) dùng để truyền tệp tin yêu cầu độ toàn vẹn cao nên sử dụng TCP.",
          "vi": "FTP (cổng 20 và 21) dùng để truyền tệp tin yêu cầu độ toàn vẹn cao nên sử dụng TCP."
        }
      },
      "tip": {
        "zh": "Các dịch vụ hay thi dùng UDP: DNS (53), DHCP (67/68), RIP (520).",
        "vi": "Các dịch vụ hay thi dùng UDP: DNS (53), DHCP (67/68), RIP (520)."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 1 và Khái niệm 2 (Bảng 11-1).",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 1 và Khái niệm 2 (Bảng 11-1)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q019",
      "chapter": "ch11",
      "no": 19,
      "question": {
        "zh": "Sliding Windows 的 size 由哪一個裝置決定？",
        "vi": "Sliding Windows 的 size 由哪一個裝置決定？"
      },
      "options": [
        {
          "key": "A",
          "zh": "來源端",
          "vi": "來源端"
        },
        {
          "key": "B",
          "zh": "路由器",
          "vi": "路由器"
        },
        {
          "key": "C",
          "zh": "交換器",
          "vi": "交換器"
        },
        {
          "key": "D",
          "zh": "目的端",
          "vi": "目的端"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "來源端 (bên nguồn) chỉ điều chỉnh Send Window của mình tuân theo giá trị Window Size mà đích báo về, không tự quyết định.",
          "vi": "來源端 (bên nguồn) chỉ điều chỉnh Send Window của mình tuân theo giá trị Window Size mà đích báo về, không tự quyết định."
        },
        "B": {
          "zh": "路由器 (Router) hoạt động ở tầng mạng (tầng 3), không điều khiển kích thước cửa sổ Sliding Window của tầng 4 TCP.",
          "vi": "路由器 (Router) hoạt động ở tầng mạng (tầng 3), không điều khiển kích thước cửa sổ Sliding Window của tầng 4 TCP."
        },
        "C": {
          "zh": "交換器 (Switch) hoạt động ở tầng liên kết dữ liệu (tầng 2), không can thiệp vào tham số Window Size của TCP.",
          "vi": "交換器 (Switch) hoạt động ở tầng liên kết dữ liệu (tầng 2), không can thiệp vào tham số Window Size của TCP."
        },
        "D": {
          "zh": "Theo mục 11-3-4 (trang 214): «那麼，Window Size 是由誰來決定的呢？答案是目的端。» Bên đích căn cứ tình trạng bộ đệm và tải xử lý của mình để quyết định Receive Window, rồi báo lại cho nguồn qua gói ACK.",
          "vi": "Theo mục 11-3-4 (trang 214): «那麼，Window Size 是由誰來決定的呢？答案是目的端。» Bên đích căn cứ tình trạng bộ đệm và tải xử lý của mình để quyết định Receive Window, rồi báo lại cho nguồn qua gói ACK."
        }
      },
      "tip": {
        "zh": "Điều khiển lưu lượng (Flow Control) là bảo vệ bên nhận khỏi bị ngộp → «đích» (目的端) là người quyết định Window Size.",
        "vi": "Điều khiển lưu lượng (Flow Control) là bảo vệ bên nhận khỏi bị ngộp → «đích» (目的端) là người quyết định Window Size."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 6: Kích thước cửa sổ (Window Size) và điều khiển lưu lượng (Flow Control).",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 6: Kích thước cửa sổ (Window Size) và điều khiển lưu lượng (Flow Control)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q020",
      "chapter": "ch11",
      "no": 20,
      "question": {
        "zh": "下列哪一種行為特性，適合用來比喻為 UDP 傳輸：",
        "vi": "下列哪一種行為特性，適合用來比喻為 UDP 傳輸："
      },
      "options": [
        {
          "key": "A",
          "zh": "用手機撥給對方",
          "vi": "用手機撥給對方"
        },
        {
          "key": "B",
          "zh": "用室內電話撥給對方",
          "vi": "用室內電話撥給對方"
        },
        {
          "key": "C",
          "zh": "寄平信給對方",
          "vi": "寄平信給對方"
        },
        {
          "key": "D",
          "zh": "傳真給對方",
          "vi": "傳真給對方"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Gọi điện thoại di động phải quay số để bên kia nhấc máy thiết lập kênh liên lạc trước rồi mới nói chuyện — giống kiểu hướng kết nối của TCP.",
          "vi": "Gọi điện thoại di động phải quay số để bên kia nhấc máy thiết lập kênh liên lạc trước rồi mới nói chuyện — giống kiểu hướng kết nối của TCP."
        },
        "B": {
          "zh": "Gọi điện thoại bàn cũng phải thiết lập cuộc gọi hai chiều trước khi truyền âm thanh — giống TCP.",
          "vi": "Gọi điện thoại bàn cũng phải thiết lập cuộc gọi hai chiều trước khi truyền âm thanh — giống TCP."
        },
        "C": {
          "zh": "Gửi thư thường (寄平信) chỉ việc bỏ thư vào hòm thư mà không cần bắt tay kết nối trước với người nhận, cũng không có giấy báo hay đảm bảo thư chắc chắn đến nơi — hoàn toàn tương đồng với tính chất phi kết nối (Connectionless) và không xác nhận/gửi lại của UDP.",
          "vi": "Gửi thư thường (寄平信) chỉ việc bỏ thư vào hòm thư mà không cần bắt tay kết nối trước với người nhận, cũng không có giấy báo hay đảm bảo thư chắc chắn đến nơi — hoàn toàn tương đồng với tính chất phi kết nối (Connectionless) và không xác nhận/gửi lại của UDP."
        },
        "D": {
          "zh": "Gửi Fax (傳真) phải quay số bắt tay kết nối máy fax bên kia và có xác nhận truyền trang — giống TCP.",
          "vi": "Gửi Fax (傳真) phải quay số bắt tay kết nối máy fax bên kia và có xác nhận truyền trang — giống TCP."
        }
      },
      "tip": {
        "zh": "Gửi thư thường (平信) = phi kết nối, gửi đi không cần hồi âm → UDP; Gọi điện/Fax = bắt tay kết nối → TCP.",
        "vi": "Gửi thư thường (平信) = phi kết nối, gửi đi không cần hồi âm → UDP; Gọi điện/Fax = bắt tay kết nối → TCP."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 1: Vai trò tầng giao vận (Transport Layer) và đặc điểm giao thức UDP.",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 1: Vai trò tầng giao vận (Transport Layer) và đặc điểm giao thức UDP."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q021",
      "chapter": "ch11",
      "no": 21,
      "question": {
        "zh": "電腦收到封包時如何判斷該交給哪一個應用程式？",
        "vi": "電腦收到封包時如何判斷該交給哪一個應用程式？"
      },
      "options": [
        {
          "key": "A",
          "zh": "根據來源端 IP 位址",
          "vi": "根據來源端 IP 位址"
        },
        {
          "key": "B",
          "zh": "根據目的端 IP 位址",
          "vi": "根據目的端 IP 位址"
        },
        {
          "key": "C",
          "zh": "根據傳送路徑",
          "vi": "根據傳送路徑"
        },
        {
          "key": "D",
          "zh": "根據連接埠編號",
          "vi": "根據連接埠編號"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Địa chỉ IP nguồn chỉ cho biết gói tin đến từ máy tính nào trên mạng, không cho biết giao cho ứng dụng nào trên máy nhận.",
          "vi": "Địa chỉ IP nguồn chỉ cho biết gói tin đến từ máy tính nào trên mạng, không cho biết giao cho ứng dụng nào trên máy nhận."
        },
        "B": {
          "zh": "Địa chỉ IP đích chỉ xác định đúng máy tính (như địa chỉ tòa nhà bưu điện), không phân biệt được các ứng dụng bên trong máy đó.",
          "vi": "Địa chỉ IP đích chỉ xác định đúng máy tính (như địa chỉ tòa nhà bưu điện), không phân biệt được các ứng dụng bên trong máy đó."
        },
        "C": {
          "zh": "Đường dẫn truyền (傳送路徑) liên quan tới định tuyến qua các Router ở tầng mạng, không dùng để phân phối gói tin tới ứng dụng nội bộ.",
          "vi": "Đường dẫn truyền (傳送路徑) liên quan tới định tuyến qua các Router ở tầng mạng, không dùng để phân phối gói tin tới ứng dụng nội bộ."
        },
        "D": {
          "zh": "Theo mục 11-1-1 (trang 199), một máy tính có thể chạy nhiều ứng dụng mạng cùng lúc trên một địa chỉ IP; khi nhận được gói tin, hệ thống dựa vào «số hiệu cổng kết nối» (連接埠編號 / Port Number) ghi trong tiêu đề tầng giao vận để giao đúng cho ứng dụng đang giữ cổng đó.",
          "vi": "Theo mục 11-1-1 (trang 199), một máy tính có thể chạy nhiều ứng dụng mạng cùng lúc trên một địa chỉ IP; khi nhận được gói tin, hệ thống dựa vào «số hiệu cổng kết nối» (連接埠編號 / Port Number) ghi trong tiêu đề tầng giao vận để giao đúng cho ứng dụng đang giữ cổng đó."
        }
      },
      "tip": {
        "zh": "IP tìm tới đúng «máy tính»; Port tìm tới đúng «ứng dụng» trong máy tính đó.",
        "vi": "IP tìm tới đúng «máy tính»; Port tìm tới đúng «ứng dụng» trong máy tính đó."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 2: Cổng kết nối (Port), Địa chỉ Socket (Socket Address) và nguyên tắc phân loại của IANA.",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 2: Cổng kết nối (Port), Địa chỉ Socket (Socket Address) và nguyên tắc phân loại của IANA."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q022",
      "chapter": "ch11",
      "no": 22,
      "question": {
        "zh": "下列何者不是 TCP 的特性？",
        "vi": "下列何者不是 TCP 的特性？"
      },
      "options": [
        {
          "key": "A",
          "zh": "流量控制",
          "vi": "流量控制"
        },
        {
          "key": "B",
          "zh": "資料確認和重送",
          "vi": "資料確認和重送"
        },
        {
          "key": "C",
          "zh": "加密和解密",
          "vi": "加密和解密"
        },
        {
          "key": "D",
          "zh": "連線導向",
          "vi": "連線導向"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "流量控制 (Flow Control) là đặc tính của TCP nhờ Sliding Window.",
          "vi": "流量控制 (Flow Control) là đặc tính của TCP nhờ Sliding Window."
        },
        "B": {
          "zh": "資料確認和重送 (xác nhận và gửi lại) là cơ chế tạo nên truyền tải tin cậy của TCP.",
          "vi": "資料確認和重送 (xác nhận và gửi lại) là cơ chế tạo nên truyền tải tin cậy của TCP."
        },
        "C": {
          "zh": "Theo mục 11-2 (trang 204), TCP có 3 đặc tính chính là: xác nhận và gửi lại dữ liệu (資料確認與重送), điều khiển lưu lượng (流量控制) và hướng kết nối (連線導向). TCP truyền dữ liệu dạng Byte Stream thô, không tự thực hiện mã hóa và giải mã (việc mã hóa thuộc giao thức bảo mật như SSL/TLS hoặc tầng ứng dụng).",
          "vi": "Theo mục 11-2 (trang 204), TCP có 3 đặc tính chính là: xác nhận và gửi lại dữ liệu (資料確認與重送), điều khiển lưu lượng (流量控制) và hướng kết nối (連線導向). TCP truyền dữ liệu dạng Byte Stream thô, không tự thực hiện mã hóa và giải mã (việc mã hóa thuộc giao thức bảo mật như SSL/TLS hoặc tầng ứng dụng)."
        },
        "D": {
          "zh": "連線導向 (Connection-Oriented) là đặc tính của TCP khi bắt buộc thiết lập kết nối trước khi truyền.",
          "vi": "連線導向 (Connection-Oriented) là đặc tính của TCP khi bắt buộc thiết lập kết nối trước khi truyền."
        }
      },
      "tip": {
        "zh": "3 đặc tính TCP trong sách: 確認與重送、流量控制、連線導向 — không bao giờ có mã hóa (加密).",
        "vi": "3 đặc tính TCP trong sách: 確認與重送、流量控制、連線導向 — không bao giờ có mã hóa (加密)."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 4: Đặc điểm giao thức TCP và cơ sở truyền tải tin cậy (Reliable Transmission).",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 4: Đặc điểm giao thức TCP và cơ sở truyền tải tin cậy (Reliable Transmission)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q023",
      "chapter": "ch11",
      "no": 23,
      "question": {
        "zh": "TCP 的序號(Sequence Number)代表：",
        "vi": "TCP 的序號(Sequence Number)代表："
      },
      "options": [
        {
          "key": "A",
          "zh": "Payload 的第一個 Byte 的編號",
          "vi": "Payload 的第一個 Byte 的編號"
        },
        {
          "key": "B",
          "zh": "Packet 的第一個 Byte 的編號",
          "vi": "Packet 的第一個 Byte 的編號"
        },
        {
          "key": "C",
          "zh": "Payload 的最後一個 Byte 的編號",
          "vi": "Payload 的最後一個 Byte 的編號"
        },
        {
          "key": "D",
          "zh": "Payload 的第二個 Byte 的編號",
          "vi": "Payload 的第二個 Byte 的編號"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 11-3-5 (trang 215): «TCP 封包內所記錄的序號 (Sequence Number)，是指 TCP Payload 的第 1 個 Byte 的編號，不是封包本身的編號。» (Lưu ý TCP Payload không bao gồm phần tiêu đề TCP).",
          "vi": "Theo mục 11-3-5 (trang 215): «TCP 封包內所記錄的序號 (Sequence Number)，是指 TCP Payload 的第 1 個 Byte 的編號，不是封包本身的編號。» (Lưu ý TCP Payload không bao gồm phần tiêu đề TCP)."
        },
        "B": {
          "zh": "Không tính phần tiêu đề TCP (Header) của Packet mà chỉ tính phần dữ liệu TCP Payload.",
          "vi": "Không tính phần tiêu đề TCP (Header) của Packet mà chỉ tính phần dữ liệu TCP Payload."
        },
        "C": {
          "zh": "Không phải Byte cuối cùng; Byte cuối cùng của Payload có chỉ số là (Seq + độ dài Payload - 1).",
          "vi": "Không phải Byte cuối cùng; Byte cuối cùng của Payload có chỉ số là (Seq + độ dài Payload - 1)."
        },
        "D": {
          "zh": "Không phải Byte thứ hai; phải là Byte đầu tiên (第 1 個 Byte) của Payload.",
          "vi": "Không phải Byte thứ hai; phải là Byte đầu tiên (第 1 個 Byte) của Payload."
        }
      },
      "tip": {
        "zh": "Ghi nhớ nguyên văn: Sequence Number = «TCP Payload» (không gồm Header) + «第 1 個 Byte».",
        "vi": "Ghi nhớ nguyên văn: Sequence Number = «TCP Payload» (không gồm Header) + «第 1 個 Byte»."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 7: Mô hình Byte Stream, Số thứ tự (Sequence Number) và Số xác nhận (Acknowledge Number).",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 7: Mô hình Byte Stream, Số thứ tự (Sequence Number) và Số xác nhận (Acknowledge Number)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q024",
      "chapter": "ch11",
      "no": 24,
      "question": {
        "zh": "關於 Sliding Window 何者敘述錯誤？",
        "vi": "關於 Sliding Window 何者敘述錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "來源端有 Sliding Window",
          "vi": "來源端有 Sliding Window"
        },
        {
          "key": "B",
          "zh": "目的端有 Sliding Window",
          "vi": "目的端有 Sliding Window"
        },
        {
          "key": "C",
          "zh": "來源端不會有 Sliding Window",
          "vi": "來源端不會有 Sliding Window"
        },
        {
          "key": "D",
          "zh": "目的端 Sliding Window 的長度不固定",
          "vi": "目的端 Sliding Window 的長度不固定"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng: bên nguồn có Sliding Window gọi là Send Window (cửa sổ gửi).",
          "vi": "Đúng: bên nguồn có Sliding Window gọi là Send Window (cửa sổ gửi)."
        },
        "B": {
          "zh": "Đúng: bên đích có Sliding Window gọi là Receive Window (cửa sổ nhận).",
          "vi": "Đúng: bên đích có Sliding Window gọi là Receive Window (cửa sổ nhận)."
        },
        "C": {
          "zh": "Theo mục 11-3-3 (Send / Receive Window), cả bên nguồn lẫn bên đích đều có Sliding Window riêng (bên nguồn gọi là Send Window, bên đích gọi là Receive Window). Vì vậy khẳng định bên nguồn «không có» Sliding Window ở phương án C là sai.",
          "vi": "Theo mục 11-3-3 (Send / Receive Window), cả bên nguồn lẫn bên đích đều có Sliding Window riêng (bên nguồn gọi là Send Window, bên đích gọi là Receive Window). Vì vậy khẳng định bên nguồn «không có» Sliding Window ở phương án C là sai."
        },
        "D": {
          "zh": "Đúng theo mục 11-3-4: Receive Window ở bên đích có kích thước thay đổi liên tục tùy theo điều kiện tải hệ thống chứ không cố định.",
          "vi": "Đúng theo mục 11-3-4: Receive Window ở bên đích có kích thước thay đổi liên tục tùy theo điều kiện tải hệ thống chứ không cố định."
        }
      },
      "tip": {
        "zh": "Hai đầu đều có Sliding Window (Send Window & Receive Window), và độ rộng cửa sổ thay đổi linh hoạt để điều khiển lưu lượng.",
        "vi": "Hai đầu đều có Sliding Window (Send Window & Receive Window), và độ rộng cửa sổ thay đổi linh hoạt để điều khiển lưu lượng."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 5 và Khái niệm 6.",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 5 và Khái niệm 6."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch11-q025",
      "chapter": "ch11",
      "no": 25,
      "question": {
        "zh": "以下何者不是 IANA 對於連接埠的分類？",
        "vi": "以下何者不是 IANA 對於連接埠的分類？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Well-Known",
          "vi": "Well-Known"
        },
        {
          "key": "B",
          "zh": "Registered",
          "vi": "Registered"
        },
        {
          "key": "C",
          "zh": "Dynamic",
          "vi": "Dynamic"
        },
        {
          "key": "D",
          "zh": "Public",
          "vi": "Public"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Well-Known (0~1023) là nhóm thứ nhất do IANA phân chia cho các dịch vụ chuẩn phổ biến.",
          "vi": "Well-Known (0~1023) là nhóm thứ nhất do IANA phân chia cho các dịch vụ chuẩn phổ biến."
        },
        "B": {
          "zh": "Registered (1024~49151) là nhóm thứ hai cho các hãng phần mềm đăng ký sử dụng.",
          "vi": "Registered (1024~49151) là nhóm thứ hai cho các hãng phần mềm đăng ký sử dụng."
        },
        "C": {
          "zh": "Dynamic (49152~65535) là nhóm thứ ba dành cho máy khách cấp phát động.",
          "vi": "Dynamic (49152~65535) là nhóm thứ ba dành cho máy khách cấp phát động."
        },
        "D": {
          "zh": "Theo mục 11-1-1 (trang 200), cơ quan IANA chia 65536 cổng kết nối thành 3 nhóm là: Well-Known (0~1023), Registered (1024~49151) và Dynamic (49152~65535). Không có nhóm nào tên là «Public».",
          "vi": "Theo mục 11-1-1 (trang 200), cơ quan IANA chia 65536 cổng kết nối thành 3 nhóm là: Well-Known (0~1023), Registered (1024~49151) và Dynamic (49152~65535). Không có nhóm nào tên là «Public»."
        }
      },
      "tip": {
        "zh": "3 nhóm IANA: Well-Known, Registered, Dynamic — «Public» là bẫy đánh lừa (dễ nhầm với Public IP ở chương trước).",
        "vi": "3 nhóm IANA: Well-Known, Registered, Dynamic — «Public» là bẫy đánh lừa (dễ nhầm với Public IP ở chương trước)."
      },
      "theoryLink": {
        "zh": "Xem Chương 11 (Ch11) – Khái niệm 2: Cổng kết nối (Port), Địa chỉ Socket (Socket Address) và nguyên tắc phân loại của IANA.",
        "vi": "Xem Chương 11 (Ch11) – Khái niệm 2: Cổng kết nối (Port), Địa chỉ Socket (Socket Address) và nguyên tắc phân loại của IANA."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    }
  ]
};
