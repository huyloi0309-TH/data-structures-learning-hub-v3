// Computer Network CH01 data generated from sources/network-raw.json
export const chapter = {
  "id": "ch01",
  "title": {
    "zh": "網路基本概念",
    "vi": "Khái niệm cơ bản về mạng máy tính"
  },
  "note": {
    "zh": "原書缺少第 1-1 至 1-9 頁。",
    "vi": "Tài liệu gốc không có trang 1-1 đến 1-9."
  },
  "keyPoints": {
    "zh": "重點整理 \n1. 網路依規模分為個人網路 (PAN)、區域網路 (LAN，約 2 公里內)、都會網路 (MAN)、廣域網路 (WAN) 與網際網路 (Internet)，目的在於分享檔案、訊息與週邊裝置等網路資源。\n2. DoD 模型將 TCP/IP 協定組合 (規格散見於 RFC 文件) 分為連結層、網路層（定址與選徑：IP）、傳輸層（切割編號、流量控制、偵錯：TCP/UDP）與應用層（HTTP/FTP/SMTP/POP3），並具備分工明確、對等交談與逐層負責的優點。\n3. OSI 七層模型由下而上為實體層、鏈結層、網路層、傳輸層、會議層、表達層（負責編碼、壓縮與加解密）、應用層；其中 OSI 第 1、2 層對應 DoD 連結層，第 5、6、7 層對應 DoD 應用層，傳輸與網路層名稱功能皆相同。\n4. 資料傳送時逐層加上表頭稱為封裝 (Encapsulation)，連結層封包稱為訊框 (Frame)；四大網路拓樸中，匯流排一線到底但易故障碰撞，星狀以交換器取代集線器消除碰撞成為 LAN 主流，環狀採令牌 (Token) 無碰撞但單點故障即癱瘓，網狀具多路徑高容錯但佈線成本高。\n5. SDN (軟體定義網路) 將控制層獨立由 SDN 控制器集中管理（不代表不需硬體設備），透過南向 API（如 OpenFlow）指揮資料層設備、北向 API（多為 RESTful API）對接應用層，大幅提升大型資料中心與企業網路的彈性與傳輸效率。",
    "vi": "1. Mạng máy tính phân theo quy mô gồm PAN, LAN (~2 km trở lại), MAN, WAN và Internet, nhằm chia sẻ tài nguyên mạng (Network Resources) như tệp tin, thông điệp và thiết bị ngoại vi.\n2. Mô hình DoD chia bộ giao thức TCP/IP (đặc tả trong tài liệu RFC) thành 4 tầng: Liên kết (Link), Mạng (Network: định địa chỉ & chọn đường như IP), Truyền tải (Transport: cắt đánh số, điều khiển lưu lượng, xử lý lỗi như TCP/UDP) và Ứng dụng (Application: HTTP/FTP/SMTP/POP3), với 3 ưu điểm: phân công rõ ràng, giao tiếp ngang hàng và xử lý tuần tự từng tầng.\n3. Mô hình OSI 7 tầng từ dưới lên gồm: Vật lý (Physical), Liên kết dữ liệu (Data Link), Mạng (Network), Truyền tải (Transport), Phiên (Session), Trình diễn (Presentation – mã hóa/nén/định dạng) và Ứng dụng (Application); trong đó Tầng 1–2 OSI tương ứng DoD Link Layer, Tầng 5–7 OSI tương ứng DoD Application Layer.\n4. Quá trình gắn thêm Header qua từng tầng gọi là đóng gói (Encapsulation) và gói tin tầng liên kết gọi là Khung (Frame); trong 4 topology cơ bản, Bus dễ đứt/xung đột, Star dùng Switch thay Hub để hết xung đột và thành chuẩn LAN nhỏ, Ring dùng Token tránh xung đột nhưng dễ tê liệt khi hỏng nút/tuyến, Mesh nhiều đường nối nên chịu lỗi tốt nhưng tốn cáp.\n5. SDN (Software-Defined Network) tách tầng điều khiển về SDN Controller tập trung (vẫn cần thiết bị phần cứng ở tầng dữ liệu), dùng Southbound API (như OpenFlow) điều khiển thiết bị và Northbound API (theo RESTful API) phục vụ ứng dụng, phù hợp cho trung tâm dữ liệu và doanh nghiệp lớn."
  },
  "concepts": [
    {
      "id": "ch01-c01",
      "no": 1,
      "title": {
        "zh": "網路資源共享與規模分類 (PAN / LAN / MAN / WAN / Internet)",
        "vi": "Chia sẻ tài nguyên mạng và Phân loại theo quy mô (PAN / LAN / MAN / WAN / Internet)"
      },
      "definition": {
        "zh": "電腦透過網路連結彼此分享檔案、訊息、週邊裝置與應用程式等網路資源，並可依地理涵蓋規模大小區分為個人網路 (PAN)、區域網路 (LAN)、都會網路 (MAN)、廣域網路 (WAN) 與網際網路 (Internet)。",
        "vi": "Các máy tính kết nối qua mạng để chia sẻ tài nguyên mạng (Network Resources) như tệp tin, thông điệp, thiết bị ngoại vi và ứng dụng; đồng thời được phân loại theo quy mô địa lý thành mạng cá nhân (PAN), mạng cục bộ (LAN), mạng đô thị (MAN), mạng diện rộng (WAN) và mạng liên mạng toàn cầu (Internet)."
      },
      "why": {
        "zh": "早期單機電腦的運算能力、檔案與印表機等週邊資源彼此孤立，無法跨裝置共用。為了讓不同距離與規模的裝置能有效共享資源並採用合適的連線設備與成本規劃，遂依涵蓋範圍建立網路規模分類標準。",
        "vi": "Ở thời kỳ đầu, năng lực tính toán, tệp tin và thiết bị ngoại vi như máy in của từng máy tính đơn lẻ bị cô lập, không thể dùng chung giữa các thiết bị. Để các thiết bị ở các khoảng cách khác nhau có thể chia sẻ tài nguyên hiệu quả và lựa chọn hạ tầng phù hợp chi phí, cần có chuẩn phân loại mạng theo phạm vi bao phủ."
      },
      "content": {
        "zh": "• 網路核心目的與資源類型\n– 透過網路連線讓多部電腦之間分享網路資源。\n– 常見網路資源包括檔案、訊息、週邊裝置（如印表機）與應用程式等。\n• 依規模大小之五類網路\n– 個人網路 (PAN, Personal Area Network)：極短距離之個人裝置互連，例如手機透過藍牙 (Bluetooth) 連線至筆記型電腦。\n– 區域網路 (LAN, Local Area Network)：通常指在同一層樓或同一棟建築物內的網路，涵蓋範圍約在 2 公里以內，設備成本低廉，個人亦能負擔建構。\n– 都會網路 (MAN, Metropolitan Area Network)：涵蓋範圍在一個都市內的網路。\n– 廣域網路 (WAN, Wide Area Network)：涵蓋範圍可跨越都市、國家甚至洲界的網路。\n– 網際網路 (Internet)：連結全球各地網路的跨國大型網際網路，主要採用 TCP/IP 協定組合。\n\n公式／規則／範例：\n▪ 規模大小順序：PAN（個人網路）< LAN（區域網路，約 2 公里內）< MAN（都會網路，都市範圍）< WAN（廣域網路，跨國／跨洲）< Internet（網際網路）。\n▪ 應用實例：個人透過手機的藍牙 (Bluetooth) 連線至筆記型電腦，屬於個人網路 (PAN)。",
        "vi": "• Mục đích cốt lõi và các loại tài nguyên mạng\n– Kết nối nhiều máy tính qua mạng nhằm chia sẻ tài nguyên mạng (Network Resources).\n– Các tài nguyên mạng phổ biến gồm tệp tin (Files), thông điệp (Messages), thiết bị ngoại vi (Peripherals như máy in) và ứng dụng (Applications).\n• Năm loại mạng phân chia theo quy mô\n– Mạng cá nhân (PAN, Personal Area Network): kết nối các thiết bị cá nhân ở cự ly rất ngắn, ví dụ điện thoại di động kết nối Bluetooth tới máy tính xách tay.\n– Mạng cục bộ (LAN, Local Area Network): thường chỉ mạng trong cùng một tầng lầu hoặc cùng một tòa nhà, phạm vi khoảng trong vòng 2 km; chi phí thiết bị rẻ, cá nhân cũng có thể tự đầu tư xây dựng.\n– Mạng đô thị (MAN, Metropolitan Area Network): mạng có phạm vi bao phủ trong một thành phố.\n– Mạng diện rộng (WAN, Wide Area Network): mạng có phạm vi trải rộng liên thành phố, quốc gia thậm chí xuyên lục địa.\n– Mạng Internet (Internet): hệ thống liên mạng toàn cầu kết nối các mạng khắp nơi trên thế giới, sử dụng chủ yếu bộ giao thức TCP/IP (TCP/IP Suite).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Thứ tự quy mô từ nhỏ đến lớn: PAN (Personal Area Network) < LAN (Local Area Network, trong ~2 km) < MAN (Metropolitan Area Network, phạm vi đô thị) < WAN (Wide Area Network, liên quốc gia / liên châu lục) < Internet.\n▪ Ví dụ thực tế: Kết nối điện thoại qua Bluetooth với laptop được xếp vào mạng cá nhân (PAN)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "網路類型",
              "英文全稱",
              "涵蓋範圍",
              "典型特性與實例"
            ],
            "rows": [
              [
                "個人網路 (PAN)",
                "Personal Area Network",
                "個人週邊極短距離",
                "手機藍牙連線筆電等個人裝置"
              ],
              [
                "區域網路 (LAN)",
                "Local Area Network",
                "同層樓或同一建築（約 2 公里內）",
                "範圍小、設備便宜、個人可負擔建構"
              ],
              [
                "都會網路 (MAN)",
                "Metropolitan Area Network",
                "單一都市範圍內",
                "連結同一城市內的區域網路"
              ],
              [
                "廣域網路 (WAN)",
                "Wide Area Network",
                "跨越都市、國家或洲界",
                "遠距離跨區傳輸骨幹"
              ],
              [
                "網際網路 (Internet)",
                "Internet",
                "全球互連網路",
                "採用 TCP/IP 協定組合與 RFC 規範"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Loại mạng",
              "Tên tiếng Anh",
              "Phạm vi bao phủ",
              "Đặc điểm & Ví dụ tiêu biểu"
            ],
            "rows": [
              [
                "Mạng cá nhân (PAN)",
                "Personal Area Network",
                "Cự ly rất ngắn quanh người dùng",
                "Điện thoại kết nối Bluetooth với laptop"
              ],
              [
                "Mạng cục bộ (LAN)",
                "Local Area Network",
                "Cùng tầng hoặc tòa nhà (~2 km trở lại)",
                "Phạm vi nhỏ, thiết bị rẻ, cá nhân đủ khả năng tự xây dựng"
              ],
              [
                "Mạng đô thị (MAN)",
                "Metropolitan Area Network",
                "Trong phạm vi một đô thị",
                "Liên kết các mạng LAN trong cùng thành phố"
              ],
              [
                "Mạng diện rộng (WAN)",
                "Wide Area Network",
                "Liên thành phố, quốc gia hoặc châu lục",
                "Đường trục truyền dẫn khoảng cách xa"
              ],
              [
                "Internet",
                "Internet",
                "Liên mạng toàn cầu",
                "Dùng bộ giao thức TCP/IP (TCP/IP Suite) và tài liệu RFC"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch01-c02",
      "no": 2,
      "title": {
        "zh": "DoD 四層網路模型與 TCP/IP 協定組合 (DoD Model & TCP/IP Suite)",
        "vi": "Mô hình mạng 4 tầng DoD và Bộ giao thức TCP/IP (DoD Model & TCP/IP Suite)"
      },
      "definition": {
        "zh": "DoD 模型 (Department of Defense Model) 是為網際網路所採用的 TCP/IP 協定組合 (TCP/IP Suite) 量身訂做的 4 層網路架構，包含連結層、網路層、傳輸層與應用層。",
        "vi": "Mô hình DoD (Department of Defense Model) là kiến trúc mạng 4 tầng được thiết kế riêng cho bộ giao thức TCP/IP (TCP/IP Suite) của Internet, bao gồm: Tầng liên kết (Link Layer), Tầng mạng (Network Layer), Tầng truyền tải (Transport Layer) và Tầng ứng dụng (Application Layer)."
      },
      "why": {
        "zh": "網路通訊需要處理實體訊號、跨網定址、流量與錯誤控制以及應用程式互動等截然不同的工作；若將所有功能寫在單一程式中將極度龐雜且難以維護。透過 DoD 四層架構分工，各層專注於自身任務，並將開放的 TCP/IP 規格紀錄於 RFC (Request for Comments) 文件中供全球實作互通。",
        "vi": "Truyền thông mạng phải xử lý nhiều tác vụ khác biệt hoàn toàn như truyền tín hiệu vật lý, định địa chỉ liên mạng, điều khiển luồng và lỗi, cũng như tương tác ứng dụng; viết tất cả vào một khối phần mềm duy nhất sẽ quá cồng kềnh và khó bảo trì. Nhờ phân tầng theo mô hình DoD 4 tầng, mỗi tầng chỉ lo phần việc chuyên môn và các đặc tả TCP/IP mở được lưu trong tài liệu RFC (Request for Comments) để toàn cầu tương thích."
      },
      "content": {
        "zh": "• TCP/IP 協定組合的意義與規格文件\n– 口語所謂的 TCP/IP 通訊協定，實質上代表「TCP/IP 協定組合」(TCP/IP Suite)，是一組協定的統稱，而非僅指 TCP 與 IP 兩種協定。\n– TCP/IP 協定組合的各項技術規格散見於 RFC (Request for Comments) 文件中。\n• DoD 四層架構與各層核心工作\n– 連結層 (Link Layer)：負責相鄰節點間的實際傳輸工作，對應實體連線與媒介存取。\n– 網路層 (Network Layer)：包含 2 項工作——「定址」（每個網路裝置須有獨一無二的名稱或位址）與「選擇傳送路徑」（考量線路品質、可靠度、使用率、頻寬等因素選出最佳路徑）；TCP/IP 中的 IP（以及 ARP、OSPF、ICMP）屬於網路層。\n– 傳輸層 (Transport Layer)：利用網路層功能將資料可靠送達目的地，包含 3 項工作——「切割資料並編定序號」（避免資料過長導致傳輸失敗並利於接收端重組）、「控制資料流量」（在網路壅塞 Congestion 時通知傳送端暫停或恢復）與「偵錯與錯誤處理」（關注整條路徑的傳輸錯誤，獨立於連結層）；TCP 與 UDP 屬於傳輸層。\n– 應用層 (Application Layer)：因應資料內容進行實際應用面的工作，例如網頁伺服器回傳網頁或瀏覽器顯示畫面；常見協定包括 FTP（檔案傳輸）、SMTP/POP3（電子郵件）、HTTP（網頁瀏覽）、Telnet 等，在實作上常化身為 Google Chrome、Mozilla Firefox、Outlook 等應用程式。\n\n公式／規則／範例：\n▪ 網路層 2 項工作：定址 + 選擇傳送路徑（代表協定：IP、ARP、OSPF、ICMP）。\n▪ 傳輸層 3 項工作：切割資料並編定序號 + 控制資料流量（壅塞控制）+ 偵錯與錯誤處理（代表協定：TCP、UDP）。\n▪ 應用層代表協定：FTP、SMTP、POP3、HTTP、Telnet。",
        "vi": "• Ý nghĩa của bộ giao thức TCP/IP và tài liệu đặc tả\n– Khi nói thông thường về giao thức TCP/IP, ý nghĩa thực chất là \"Bộ giao thức TCP/IP\" (TCP/IP Suite) — đại diện cho một nhóm nhiều giao thức, chứ không chỉ riêng hai giao thức TCP và IP.\n– Đặc tả kỹ thuật của bộ giao thức TCP/IP được công bố rải rác trong các tài liệu RFC (Request for Comments).\n• Kiến trúc 4 tầng DoD và nhiệm vụ cốt lõi từng tầng\n– Tầng liên kết (Link Layer): phụ trách công việc truyền dẫn thực tế giữa các nút liền kề, gồm kết nối vật lý và kiểm soát truy cập môi trường truyền.\n– Tầng mạng (Network Layer): gồm 2 nhiệm vụ — \"Định địa chỉ\" (Addressing: mỗi thiết bị mạng phải có tên hoặc địa chỉ duy nhất) và \"Chọn đường truyền\" (Routing: xét chất lượng đường truyền, độ tin cậy, mức sử dụng, băng thông Bandwidth để chọn tuyến tối ưu); IP (cùng ARP, OSPF, ICMP) thuộc tầng này.\n– Tầng truyền tải (Transport Layer): dùng dịch vụ tầng mạng để đưa dữ liệu tới đích tin cậy, gồm 3 nhiệm vụ — \"Phân mảnh và đánh số thứ tự\" (Segmentation & Sequencing: cắt dữ liệu lớn để tránh lỗi truyền và ghép lại ở bên nhận), \"Điều khiển lưu lượng\" (Flow Control: báo tạm dừng/tiếp tục khi nghẽn mạng Congestion) và \"Phát hiện & xử lý lỗi\" (Error Detection & Handling: giám sát lỗi toàn tuyến, độc lập với tầng liên kết); TCP và UDP thuộc tầng này.\n– Tầng ứng dụng (Application Layer): thực hiện nghiệp vụ ứng dụng theo nội dung dữ liệu như máy chủ web trả trang web hoặc trình duyệt hiển thị nội dung; gồm FTP (truyền tệp), SMTP/POP3 (thư điện tử), HTTP (duyệt web), Telnet, thường hiện diện qua các phần mềm như Chrome, Firefox, Outlook.\n\nCông thức / Quy tắc / Ví dụ:\n▪ 2 nhiệm vụ của Tầng mạng (Network Layer): Định địa chỉ (Addressing) + Chọn đường truyền (Routing) — giao thức tiêu biểu: IP, ARP, OSPF, ICMP.\n▪ 3 nhiệm vụ của Tầng truyền tải (Transport Layer): Phân mảnh & đánh số thứ tự (Segmentation & Sequencing) + Điều khiển lưu lượng (Flow/Congestion Control) + Phát hiện & xử lý lỗi toàn tuyến (Error Detection & Handling) — giao thức tiêu biểu: TCP, UDP.\n▪ Giao thức tiêu biểu của Tầng ứng dụng (Application Layer): FTP, SMTP, POP3, HTTP, Telnet."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "DoD 層級",
              "主要職責",
              "對應 TCP/IP 協定範例"
            ],
            "rows": [
              [
                "應用層 (Application Layer)",
                "處理實際應用程式資料與服務互動",
                "HTTP, FTP, SMTP, POP3, Telnet"
              ],
              [
                "傳輸層 (Transport Layer)",
                "切割資料並編定序號、控制資料流量、端對端偵錯與錯誤處理",
                "TCP, UDP"
              ],
              [
                "網路層 (Network Layer)",
                "定址、考量頻寬與品質選擇最佳傳送路徑",
                "IP, ARP, OSPF, ICMP"
              ],
              [
                "連結層 (Link Layer)",
                "相鄰節點間的實際資料傳輸與媒體存取",
                "LLC, MAC, 實體連線"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tầng trong mô hình DoD",
              "Chức năng chính",
              "Giao thức TCP/IP tương ứng"
            ],
            "rows": [
              [
                "Tầng ứng dụng (Application Layer)",
                "Xử lý dữ liệu và tương tác ứng dụng thực tế cho người dùng",
                "HTTP, FTP, SMTP, POP3, Telnet"
              ],
              [
                "Tầng truyền tải (Transport Layer)",
                "Cắt dữ liệu & đánh số thứ tự, điều khiển lưu lượng, phát hiện & xử lý lỗi toàn tuyến",
                "TCP, UDP"
              ],
              [
                "Tầng mạng (Network Layer)",
                "Định địa chỉ và chọn đường truyền tối ưu theo băng thông, chất lượng",
                "IP, ARP, OSPF, ICMP"
              ],
              [
                "Tầng liên kết (Link Layer)",
                "Truyền dữ liệu thực tế giữa các nút kề nhau và truy cập môi trường truyền",
                "LLC, MAC, kết nối vật lý"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch01-c03",
      "no": 3,
      "title": {
        "zh": "分層架構運作方式：資料封裝 (Encapsulation) 與分層優點",
        "vi": "Cơ chế vận hành phân tầng: Đóng gói dữ liệu (Encapsulation) và Ưu điểm phân tầng"
      },
      "definition": {
        "zh": "在分層網路架構中，資料由傳送端最上層逐層往下傳送，每經過一層便加上該層專用的表頭 (Header)（於連結層亦可能加上表尾 Trailer），此過程稱為資料封裝 (Encapsulation)；接收端與中間路由器則逐層拆解表頭並處理。",
        "vi": "Trong kiến trúc phân tầng, dữ liệu đi từ tầng cao nhất của bên gửi xuống dần các tầng dưới; mỗi khi qua một tầng đều được gắn thêm phần đầu (Header) chuyên dụng của tầng đó (tầng liên kết có thể gắn thêm phần đuôi Trailer), quá trình này gọi là đóng gói dữ liệu (Encapsulation)."
      },
      "why": {
        "zh": "不同層級（如應用程式、端對端傳輸、跨路由器選徑、相鄰線路傳送）各自需要不同的控制資訊。若沒有封裝機制與嚴格的層級界線，中繼路由器就必須解析應用程式內容，且單一層修改會牽動整個系統；分層封裝讓每一層只需讀寫自己的表頭即可完成任務。",
        "vi": "Mỗi tầng (ứng dụng, truyền tải đầu-cuối, định tuyến liên mạng, truyền trên cáp cục bộ) đòi hỏi thông tin điều khiển riêng. Nếu không có cơ chế đóng gói và ranh giới tầng rõ ràng, bộ định tuyến trung gian phải đọc cả nội dung ứng dụng và thay đổi một tầng sẽ làm sụp đổ toàn bộ hệ thống; đóng gói phân tầng giúp mỗi tầng chỉ đọc/ghi đúng Header của mình."
      },
      "content": {
        "zh": "• 封裝與基本術語\n– 表頭 (Header)：每一層在原始資料前端附加的該層專用控制資訊（如同為信件套上信封）。\n– 表尾 (Trailer)：在連結層除了表頭之外，還會在資料尾部加上部分資訊。\n– 資料承載 (Payload)：封裝前的原始資料；上層傳給下層的封包，對下層而言即成為下層的 Payload。\n– 封包 (Packet) 與訊框 (Frame)：封裝後的資料通稱為封包；在連結層資料以訊框方式傳送，故連結層的封包通常稱為「訊框」(Frame)。\n• 電腦 X 傳送資料至網頁伺服器 Y 的 10 步驟流程\n– 步驟 1：資料由電腦 X 的瀏覽器產生，往下到達傳輸層。\n– 步驟 2：傳輸層視狀況分割資料，加上註記「送往對方網頁伺服器」的表頭後送達網路層。\n– 步驟 3：網路層加上註記「目的地是 Y」的表頭，並判斷下一站為路由器 A，往下要求連結層送給路由器 A。\n– 步驟 4：連結層加上「下一站是路由器 A」的表頭，透過纜線送至路由器 A。\n– 步驟 5–7：路由器 A 拆除連結層表頭送往網路層，網路層查得目的地 Y 需往路由器 C 送，再經連結層封裝送往路由器 C，依序經路由器 D 轉送。\n– 步驟 8–10：路由器 D 發現目的地 Y 與其直接連接，送至伺服器 Y；Y 拆除連結層表頭後，網路層確認目的地為自己並去除網路層表頭送往傳輸層（步驟 9），傳輸層重組資料並解讀表頭後交給網頁伺服器程式（步驟 10）。\n• 分層架構的三大優點\n– 分工合作，責任明確：各層工作範圍清楚且不重疊，發生問題時容易判斷歸屬哪一層。\n– 對等交談 (Peer-to-Peer Communication)：同一層之間如同直接對話，傳送端第 N 層只需關心接收端第 N 層是否正確解讀，無須操心對方的第 N-1 或 N+1 層如何運作。\n– 逐層處理，層層負責：第 N 層收到第 N-1 層或第 N+1 層傳來的資料時，必定先妥善處理完畢再向上或向下傳遞，可信賴相鄰層已完成該做的工作。（註：分層並不代表會「加速傳遞」）。\n\n公式／規則／範例：\n▪ 封裝原則：下層將上層傳入的完整資料視為 Payload，再套上該層 Header（連結層另有 Trailer）。\n▪ 關鍵圖例對應（圖 1-11）：步驟 ② = 傳輸層分割資料並加表頭送往網路層；步驟 ③ = 網路層加上「目的地是伺服器 Y」表頭；步驟 ④ = 連結層加上「下一站是路由器 A」表頭並送出；步驟 ⑨ = 伺服器 Y 去除網路層表頭送往傳輸層；步驟 ⑩ = 傳輸層將重組資料送給網頁伺服器程式。",
        "vi": "• Khái niệm đóng gói và các thuật ngữ cơ bản\n– Phần đầu (Header): thông tin điều khiển riêng mà mỗi tầng gắn vào phía trước dữ liệu (giống như lồng thêm phong bì cho lá thư).\n– Phần đuôi (Trailer): ở tầng liên kết, ngoài Header còn gắn thêm thông tin ở cuối dữ liệu.\n– Tải trọng dữ liệu (Payload): dữ liệu gốc trước khi đóng gói; gói tin tầng trên truyền xuống sẽ trở thành Payload cho tầng dưới đóng gói tiếp.\n– Gói tin (Packet) và Khung dữ liệu (Frame): dữ liệu sau đóng gói gọi chung là Packet; tại tầng liên kết, dữ liệu truyền theo dạng khung nên thường gọi gói tin tầng liên kết là \"Khung\" (Frame).\n• Quy trình 10 bước truyền dữ liệu từ Máy tính X đến Máy chủ Web Y\n– Bước 1: Dữ liệu phát sinh từ trình duyệt trên máy tính X, chuyển xuống Tầng truyền tải (Transport Layer).\n– Bước 2: Tầng truyền tải cắt dữ liệu (nếu cần), gắn Header ghi chú \"gửi tới máy chủ web bên kia\" rồi đưa xuống Tầng mạng (Network Layer).\n– Bước 3: Tầng mạng gắn Header ghi chú \"đích đến là máy chủ Y\", xác định bước kế tiếp cần qua Bộ định tuyến A (Router A) rồi chuyển xuống Tầng liên kết (Link Layer).\n– Bước 4: Tầng liên kết gắn thêm Header \"trạm kế tiếp là Router A\" và truyền qua dây cáp tới Router A.\n– Bước 5–7: Router A bóc Header tầng liên kết để đưa lên tầng mạng, xác định đích Y cần qua Router C, rồi đóng gói lại tầng liên kết gửi qua Router C và tiếp tục tới Router D.\n– Bước 8–10: Router D thấy đích Y kết nối trực tiếp với mình nên chuyển tới máy chủ Y; Y gỡ Header tầng liên kết, tầng mạng nhận ra đích là chính mình nên gỡ Header tầng mạng và chuyển lên tầng truyền tải (Bước 9), tầng truyền tải ghép lại dữ liệu và giao cho chương trình máy chủ web (Bước 10).\n• Ba ưu điểm của kiến trúc phân tầng\n– Phân công hợp tác, trách nhiệm rõ ràng (Clear Division of Labor): phạm vi từng tầng tách bạch không chồng chéo, dễ khoanh vùng tầng nào gặp sự cố.\n– Giao tiếp ngang hàng (Peer-to-Peer Communication): tầng N bên gửi chỉ cần quan tâm tầng N bên nhận có nhận và hiểu đúng dữ liệu hay không, không cần bận tâm tầng N-1 hay N+1 của đối phương.\n– Xử lý tuần tự từng tầng (Layer-by-Layer Responsibility): tầng N xử lý hoàn tất dữ liệu nhận từ tầng N-1 hoặc N+1 rồi mới chuyển tiếp, tin tưởng các tầng kề đã hoàn thành đúng nhiệm vụ. (Lưu ý: phân tầng không có tác dụng \"tăng tốc truyền tải\").\n\nCông thức / Quy tắc / Ví dụ:\n▪ Nguyên tắc đóng gói (Encapsulation): Tầng dưới coi toàn bộ gói tin tầng trên đưa xuống là Payload, rồi bọc thêm Header (và Trailer ở tầng liên kết).\n▪ Đối chiếu sơ đồ hình 1-11: Bước ② = Tầng truyền tải phân mảnh & gắn Header đưa xuống Tầng mạng; Bước ③ = Tầng mạng gắn Header \"đích đến là máy chủ Y\"; Bước ④ = Tầng liên kết gắn Header \"trạm kế tiếp là Router A\" và gửi đi; Bước ⑨ = Máy chủ Y gỡ Header tầng mạng gửi lên Tầng truyền tải; Bước ⑩ = Tầng truyền tải giao dữ liệu đã ghép cho ứng dụng Web Server."
      },
      "tables": []
    },
    {
      "id": "ch01-c04",
      "no": 4,
      "title": {
        "zh": "OSI 七層參考模型與 DoD 模型對照 (OSI 7-Layer Model vs. DoD Model)",
        "vi": "Mô hình tham chiếu 7 tầng OSI và Đối chiếu với DoD (OSI 7-Layer Model vs. DoD Model)"
      },
      "definition": {
        "zh": "國際標準組織 (ISO) 於 1984 年發表的開放系統互連模型 (OSI Model, Open Systems Interconnection Model)，將網路系統細分為由下而上的 7 層架構，作為全球最具影響力的網路參考範本。",
        "vi": "Mô hình OSI (Open Systems Interconnection Model) do Tổ chức Tiêu chuẩn Hóa Quốc tế (ISO) công bố năm 1984, chia toàn bộ hệ thống mạng thành kiến trúc 7 tầng từ dưới lên, là mô hình tham chiếu (Reference Model) nổi tiếng và có tầm ảnh hưởng nhất."
      },
      "why": {
        "zh": "雖然 DoD 模型為 TCP/IP 量身訂做且實作簡單有效率，但在早期異質網路互連與教學需求下，業界需要一套職責劃分更精細、能清晰定義實體媒介規格以及會談與資料格式編碼的通用參考架構，OSI 七層模型因此誕生。",
        "vi": "Dù mô hình DoD được thiết kế riêng cho TCP/IP với ưu điểm đơn giản và hiệu quả khi triển khai, ngành công nghiệp mạng và đào tạo vẫn cần một chuẩn tham chiếu tổng quát phân tách chi tiết hơn — đặc biệt là tách riêng đặc tả vật lý, quản lý phiên hội thoại và chuẩn hóa mã hóa/nén/mã mật dữ liệu."
      },
      "content": {
        "zh": "• OSI 七層架構由下而上順序\n– 第 1 層 實體層 (Physical Layer)：負責與傳輸介質直接相關的部分，包含傳輸介質與接頭規格，以及如何將數位資料轉換成光、電訊號。\n– 第 2 層 鏈結層 (Data Link Layer)：負責實際傳輸工作，包括同步、偵錯以及制訂媒體存取方法 (MAC Method) 等。\n– 第 3 層 網路層 (Network Layer)：位於鏈結層之上、傳輸層之下，負責定址與路徑選擇。\n– 第 4 層 傳輸層 (Transport Layer)：負責端對端切割重組、流量控制與錯誤處理。\n– 第 5 層 會議層 (Session Layer)：負責通訊雙方在正式傳輸前的溝通，例如決定全雙工或半雙工模式、如何發起與結束傳輸等規則。\n– 第 6 層 表達層 (Presentation Layer)：負責資料格式轉換，例如文字編碼（Unicode 或 Big5）、整數位元組長度與高低位元組順序、資料壓縮以提升效率，以及資料加密與解密以防竊取。\n– 第 7 層 應用層 (Application Layer)：直接面向使用者應用程式提供網路服務。\n• OSI 模型與 DoD 模型兩大差異與對照\n– 差異一：DoD 模型的「連結層」在 OSI 模型中細分為第 1 層「實體層」與第 2 層「鏈結層」。\n– 差異二：OSI 模型在傳輸層之上多出了第 5 層「會議層」與第 6 層「表達層」；DoD 模型的「應用層」則涵蓋了 OSI 的第 5、6、7 三層（實務上許多應用程式已涵蓋會議與表達功能，使第 5–7 層分界較模糊）。\n– 共同層級：DoD 與 OSI 的「網路層」與「傳輸層」不僅功能相同，連名稱也完全一致。\n– 實務與學習定位：DoD 模型實作簡單有效率；OSI 模型則有助釐清各層職責，且許多網路產品依 OSI 分層命名（如「第 2 層交換器」即運作於鏈結層）。本書後續綜合兩者，採用實體層、鏈結層、網路層、傳輸層、應用層構成的 5 層架構說明。\n\n公式／規則／範例：\n▪ 對應關係口訣：DoD 連結層 ＝ OSI 第 1 層（實體層）＋ 第 2 層（鏈結層）；DoD 應用層 ＝ OSI 第 5、6、7 層（會議、表達、應用層）。\n▪ 高頻考點：加密與解密屬於 OSI「表達層」(第 6 層)；同步、偵錯、MAC 屬於「鏈結層」(第 2 層)，不屬於連結層的工作是「加密」。",
        "vi": "• 7 tầng của mô hình OSI theo thứ tự từ dưới lên\n– Tầng 1 – Tầng vật lý (Physical Layer): phụ trách phần liên quan trực tiếp đến môi trường truyền, gồm quy cách cáp/đầu nối và cách chuyển đổi dữ liệu số thành tín hiệu quang, điện.\n– Tầng 2 – Tầng liên kết dữ liệu (Data Link Layer): phụ trách truyền dẫn thực tế gồm đồng bộ (Synchronization), phát hiện lỗi (Error Detection) và quy định phương pháp truy cập môi trường (MAC Method).\n– Tầng 3 – Tầng mạng (Network Layer): nằm trên tầng liên kết dữ liệu và dưới tầng truyền tải, phụ trách định địa chỉ và chọn đường.\n– Tầng 4 – Tầng truyền tải (Transport Layer): phụ trách phân mảnh/ghép nối đầu-cuối, kiểm soát lưu lượng và xử lý lỗi.\n– Tầng 5 – Tầng phiên (Session Layer): điều phối giao tiếp giữa hai bên trước khi truyền chính thức, như chọn chế độ song công (Full-Duplex) hay bán song công (Half-Duplex), cách khởi tạo và kết thúc phiên truyền.\n– Tầng 6 – Tầng trình diễn (Presentation Layer): phụ trách định dạng dữ liệu như bảng mã ký tự (Unicode hay Big5), kích thước/thứ tự byte số nguyên, nén dữ liệu (Compression) tăng hiệu suất và mã hóa/giải mã (Encryption/Decryption) chống nghe lén.\n– Tầng 7 – Tầng ứng dụng (Application Layer): trực tiếp cung cấp dịch vụ mạng cho ứng dụng người dùng.\n• Hai khác biệt chính và bảng đối chiếu OSI với DoD\n– Khác biệt 1: Tầng liên kết (Link Layer) của DoD được tách thành Tầng 1 Vật lý (Physical Layer) và Tầng 2 Liên kết dữ liệu (Data Link Layer) trong OSI.\n– Khác biệt 2: OSI bổ sung thêm Tầng 5 Phiên (Session Layer) và Tầng 6 Trình diễn (Presentation Layer); còn Tầng ứng dụng của DoD gộp cả 3 tầng 5, 6, 7 của OSI (thực tế nhiều ứng dụng mạnh đã kiêm luôn chức năng phiên và trình diễn nên ranh giới 3 tầng trên cùng khá mờ).\n– Điểm chung: Tầng mạng (Network Layer) và Tầng truyền tải (Transport Layer) ở cả OSI và DoD không chỉ giống chức năng mà còn trùng tên gọi.\n– Vai trò học tập & thực tế: DoD tối ưu cho triển khai; OSI giúp làm rõ trách nhiệm từng tầng và nhiều thiết bị được đặt tên theo OSI (ví dụ \"Layer 2 Switch\" hoạt động ở Tầng 2 Liên kết dữ liệu). Các chương sau của sách kết hợp cả hai thành mô hình 5 tầng (Vật lý, Liên kết, Mạng, Truyền tải, Ứng dụng).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Quy tắc ánh xạ: DoD Link Layer = OSI Tầng 1 (Physical) + Tầng 2 (Data Link); DoD Application Layer = OSI Tầng 5, 6, 7 (Session, Presentation, Application).\n▪ Điểm hay thi: Mã hóa & giải mã (Encryption/Decryption) thuộc Tầng trình diễn (Presentation Layer – Tầng 6) của OSI; đồng bộ, phát hiện lỗi, quy định MAC thuộc Tầng liên kết (Data Link / Link Layer) — mã hóa KHÔNG thuộc Tầng liên kết."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "OSI 模型 (7 層)",
              "DoD 模型 (4 層)",
              "本書綜合架構 (5 層)",
              "代表協定／設備層級"
            ],
            "rows": [
              [
                "第 7 層：應用層 (Application)",
                "應用層",
                "應用層",
                "HTTP, FTP, SMTP, POP3, Telnet"
              ],
              [
                "第 6 層：表達層 (Presentation)",
                "（併入 DoD 應用層）",
                "（併入應用層）",
                "編碼 (Unicode/Big5)、壓縮、加解密"
              ],
              [
                "第 5 層：會議層 (Session)",
                "（併入 DoD 應用層）",
                "（併入應用層）",
                "全雙工／半雙工協調、建立與結束會談"
              ],
              [
                "第 4 層：傳輸層 (Transport)",
                "傳輸層",
                "傳輸層",
                "TCP, UDP"
              ],
              [
                "第 3 層：網路層 (Network)",
                "網路層",
                "網路層",
                "IP, ARP, OSPF, ICMP"
              ],
              [
                "第 2 層：鏈結層 (Data Link)",
                "連結層",
                "鏈結層",
                "LLC, MAC；第 2 層交換器"
              ],
              [
                "第 1 層：實體層 (Physical)",
                "（併入 DoD 連結層）",
                "實體層",
                "實體纜線、接頭、光電訊號、中繼器"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Mô hình OSI (7 tầng)",
              "Mô hình DoD (4 tầng)",
              "Kiến trúc 5 tầng của sách",
              "Giao thức / Thiết bị tiêu biểu"
            ],
            "rows": [
              [
                "Tầng 7: Tầng ứng dụng (Application)",
                "Tầng ứng dụng (Application)",
                "Tầng ứng dụng",
                "HTTP, FTP, SMTP, POP3, Telnet"
              ],
              [
                "Tầng 6: Tầng trình diễn (Presentation)",
                "(Gộp vào DoD Application)",
                "(Gộp vào Tầng ứng dụng)",
                "Mã hóa ký tự (Unicode/Big5), nén, mã hóa/giải mã"
              ],
              [
                "Tầng 5: Tầng phiên (Session)",
                "(Gộp vào DoD Application)",
                "(Gộp vào Tầng ứng dụng)",
                "Thỏa thuận Full/Half-Duplex, khởi tạo & kết thúc phiên"
              ],
              [
                "Tầng 4: Tầng truyền tải (Transport)",
                "Tầng truyền tải (Transport)",
                "Tầng truyền tải",
                "TCP, UDP"
              ],
              [
                "Tầng 3: Tầng mạng (Network)",
                "Tầng mạng (Network)",
                "Tầng mạng",
                "IP, ARP, OSPF, ICMP"
              ],
              [
                "Tầng 2: Tầng liên kết dữ liệu (Data Link)",
                "Tầng liên kết (Link)",
                "Tầng liên kết",
                "LLC, MAC; Layer 2 Switch"
              ],
              [
                "Tầng 1: Tầng vật lý (Physical)",
                "(Gộp vào DoD Link)",
                "Tầng vật lý",
                "Cáp mạng, đầu nối, tín hiệu quang/điện, Repeater"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch01-c05",
      "no": 5,
      "title": {
        "zh": "匯流排網路拓樸與中繼器 (Bus Topology & Repeater)",
        "vi": "Cấu trúc liên kết mạng Bus và Bộ lặp tín hiệu (Bus Topology & Repeater)"
      },
      "definition": {
        "zh": "網路拓樸 (Topology) 是依據多部電腦連線後所構成的幾何形狀來分類的網路布局；其中匯流排 (Bus) 網路是「以一條共用的網路線來連接所有電腦」，具有一線到底的特性，並可搭配中繼器 (Repeater) 延長傳輸距離。",
        "vi": "Cấu trúc liên kết mạng (Topology) là cách phân loại mạng dựa trên hình dạng hình học khi kết nối nhiều máy tính; trong đó mạng Bus (Bus Topology) dùng \"một đường dây mạng dùng chung nối tất cả các máy tính\", mang tính chất một đường thẳng xuyên suốt và có thể dùng Bộ lặp (Repeater) để kéo dài cự ly truyền."
      },
      "why": {
        "zh": "在早期缺乏多埠交換設備且硬體昂貴的年代，人們需要一種成本最低、只需網路線、接頭與網路卡即可將多台電腦串接共享資源的佈線方式，因而盛行匯流排拓樸。",
        "vi": "Ở giai đoạn đầu khi chưa có thiết bị chuyển mạch đa cổng và phần cứng còn đắt đỏ, người ta cần một cách đi dây (Cabling) chi phí thấp nhất, chỉ cần mua đủ dây cáp, đầu nối và card mạng (NIC) là có thể nối nhiều máy tính chia sẻ tài nguyên."
      },
      "content": {
        "zh": "• 匯流排網路結構與優點\n– 微觀上是由許多段較短的網路線銜接而成，巨觀上則如同一條共用的主幹纜線。\n– 優點：成本低廉、佈線簡單；只要備妥網路線、接頭與網路卡，無須額外集中式網路設備即可架設。\n• 匯流排網路缺點與淘汰原因\n– 單點斷線即全面癱瘓：任一段線路故障就會造成整條線路中斷、整個網路癱瘓，且故障點必須逐段追查，十分麻煩。\n– 擴充或拆機影響營運：加入或移走電腦時必須移除相連接的該段網路線，導致網路暫時中斷。\n– 訊號碰撞 (Collision)：所有電腦共用同一條纜線，若兩部電腦同時發送資料會互相干擾，必須仰賴額外機制處理。上述缺點使匯流排網路幾乎已從網路舞台消失。\n• 中繼器 (Repeater) 的功用\n– 訊號在纜線中傳遞會隨距離增長而衰減。\n– 中繼器用來連接兩段網路線，將一端收到的訊號重新整理並「恢復訊號強度」後再從另一端送出，使訊號得以傳遞得更遠（並非降低訊號強度）。\n\n公式／規則／範例：\n▪ 佈線 (Cabling)：在實體有線網路時代，實體纜線的分佈配置稱為「佈線」。\n▪ 中繼器考點：中繼器是「增強／恢復」衰減的訊號，而非降低訊號強度。",
        "vi": "• Cấu trúc và ưu điểm của mạng Bus\n– Ở góc độ vi mô được ghép từ nhiều đoạn cáp ngắn nối tiếp, nhưng ở góc độ vĩ mô hoạt động như một đường trục duy nhất.\n– Ưu điểm: chi phí thấp, đi dây (Cabling) đơn giản; chỉ cần dây mạng, đầu nối và card mạng, không cần thêm thiết bị mạng trung tâm nào khác.\n• Nhược điểm và lý do mạng Bus bị đào thải\n– Đứt một đoạn là sập toàn mạng: chỉ cần một đoạn cáp hỏng sẽ làm đứt mạch và tê liệt toàn bộ mạng, việc dò tìm lỗi phải kiểm tra từng đoạn rất bất tiện.\n– Thêm hoặc bớt máy gây gián đoạn: muốn gắn thêm hay tháo một máy tính phải tháo đoạn cáp nối tương ứng, khiến mạng tạm ngưng hoạt động.\n– Xung đột tín hiệu (Collision): mọi máy gắn trực tiếp lên cùng một dây nên nếu hai máy gửi đồng thời sẽ nhiễu lẫn nhau (Collision), đòi hỏi cơ chế xử lý bổ sung. Các nhược điểm này khiến mạng Bus gần như biến mất.\n• Chức năng của Bộ lặp tín hiệu (Repeater)\n– Tín hiệu truyền trên dây bị suy hao dần khi khoảng cách tăng lên.\n– Bộ lặp (Repeater) nối giữa hai đoạn cáp để tái tạo và \"khôi phục cường độ tín hiệu\" nhận được ở một đầu rồi phát tiếp sang đầu kia giúp truyền đi xa hơn (KHÔNG phải để giảm cường độ tín hiệu).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Đi dây (Cabling): việc bố trí phân bổ các đoạn cáp vật lý trong mạng có dây được gọi là \"đi dây\" (Cabling).\n▪ Lưu ý thi: Bộ lặp (Repeater) dùng để khôi phục/khuếch đại tín hiệu bị suy yếu, không phải làm giảm cường độ tín hiệu để tránh nhiễu."
      },
      "tables": []
    },
    {
      "id": "ch01-c06",
      "no": 6,
      "title": {
        "zh": "星狀網路拓樸與集線器、交換器演進 (Star Topology: Hub vs. Switch)",
        "vi": "Cấu trúc liên kết mạng Sao: Bộ tập trung (Hub) và Bộ chuyển mạch (Switch)"
      },
      "definition": {
        "zh": "星狀 (Star) 網路是以集線器 (Hub) 或交換器 (Switch) 作為中心節點，向周圍電腦呈放射狀連線的網路拓樸，已成為目前小型區域網路的主流趨勢。",
        "vi": "Mạng Sao (Star Topology) là cấu trúc lấy Bộ tập trung (Hub) hoặc Bộ chuyển mạch (Switch) làm trung tâm, tỏa các kết nối hình tia tới từng máy tính, và hiện là xu hướng chủ đạo cho mạng cục bộ (LAN) quy mô nhỏ."
      },
      "why": {
        "zh": "為了解決匯流排網路「一段線路斷裂導致全網癱瘓、故障難以追查、增減電腦造成斷線」的致命缺點，網路設計改採集中式裝置連接各台主機；而集線器的廣播效能瓶頸又進一步促使交換器取代集線器。",
        "vi": "Để khắc phục các điểm yếu chí mạng của mạng Bus (hỏng một đoạn sập cả mạng, khó dò lỗi, thêm bớt máy làm gián đoạn mạng), kiến trúc chuyển sang nối từng máy vào một thiết bị trung tâm; sau đó nhược điểm quảng bá gây nghẽn của Hub lại thúc đẩy sự thay thế hoàn toàn bằng Switch."
      },
      "content": {
        "zh": "• 星狀網路的優點與缺點\n– 優點 1：局部線路故障只會影響該局部連線，不會導致整個網路癱瘓（除非中心僅有一部交換器或集線器且該設備本身故障）。\n– 優點 2：追查故障點非常方便，透過交換器（或集線器）上的連接埠燈號即可快速判別問題所在。\n– 優點 3：新增或減少電腦時，不會造成其餘網路中斷。\n– 缺點：需額外花費購買交換器或集線器，但因目前設備價格已相當低廉，影響不大。\n• 從集線器 (Hub) 演進到交換器 (Switch)\n– 集線器 (Hub)：將任一連接埠收到的資料「廣播」到所有其他連接埠，各裝置收到後再自行判斷是否為給自己的資料（否則丟棄）；與匯流排一樣會產生碰撞 (Collision) 與額外網路負擔，降低效能。\n– 交換器 (Switch)：如同集線器的進化版，運作於 OSI 第 2 層（鏈結層），會記錄各連接埠所連接的裝置；收到資料時只會從「對應的目標連接埠」送出，不會廣播到其他無關連接埠。\n– 市場現況：集線器幾乎已遭淘汰且市面上難買到，目前家庭與企業有線網路多以交換器為主（大多數 WiFi 路由器亦內建交換器功能），採用交換器的星狀網路也不再需要處理碰撞問題。\n\n公式／規則／範例：\n▪ 設備演進原則：中繼器 (Repeater) 單純強化訊號延長距離 -> 集線器 (Hub) 多埠廣播轉發但效能低 -> 交換器 (Switch) 記錄連接埠對應裝置並精準轉送，已取代集線器。",
        "vi": "• Ưu điểm và nhược điểm của mạng Sao\n– Ưu điểm 1: Lỗi đường dây cục bộ chỉ ảnh hưởng khu vực cục bộ, không làm tê liệt toàn mạng (trừ trường hợp cả mạng chỉ có một Switch/Hub duy nhất và chính thiết bị trung tâm đó bị hỏng).\n– Ưu điểm 2: Dò tìm điểm lỗi rất thuận tiện nhờ quan sát đèn tín hiệu trên cổng kết nối (Port) của Switch/Hub.\n– Ưu điểm 3: Thêm hoặc bớt máy tính không làm gián đoạn phần còn lại của mạng.\n– Nhược điểm: Tốn thêm chi phí mua Switch/Hub, nhưng do giá thiết bị hiện nay rất rẻ nên ảnh hưởng không đáng kể.\n• Quá trình Switch thay thế Hub\n– Bộ tập trung (Hub): nhận dữ liệu từ một cổng sẽ \"quảng bá\" (Broadcast) ra tất cả các cổng còn lại; mọi thiết bị phải tự kiểm tra xem có phải dữ liệu gửi cho mình không (không phải thì bỏ đi), gây xung đột (Collision) và gánh nặng băng thông, làm giảm hiệu năng mạng.\n– Bộ chuyển mạch (Switch): là bản nâng cấp của Hub (hoạt động ở Tầng 2 – Data Link Layer), ghi nhớ thiết bị gắn trên từng cổng (Port); khi nhận dữ liệu chỉ đẩy ra đúng cổng đích tương ứng mà không gửi sang cổng khác.\n– Hiện trạng: Hub gần như đã biến mất khỏi thị trường; mạng gia đình có dây hiện nay chủ yếu dùng Switch (đa số Bộ định tuyến WiFi / WiFi Router cũng tích hợp chức năng Switch) và mạng Sao dùng Switch không còn phải xử lý xung đột (Collision).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Chuỗi tiến hóa thiết bị: Repeater (khôi phục tín hiệu) -> Hub (quảng bá mọi cổng, hiệu năng thấp) -> Switch (ghi nhớ thiết bị theo cổng và chuyển đúng đích, đã thay thế Hub)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "中繼器 (Repeater)",
              "集線器 (Hub)",
              "交換器 (Switch)"
            ],
            "rows": [
              [
                "主要功能",
                "連接兩段纜線，重新整理並恢復訊號強度",
                "將任一埠收到的訊號廣播至所有其他連接埠",
                "記錄各埠連接的裝置，僅將資料送往目標對應連接埠"
              ],
              [
                "適用拓樸",
                "匯流排網路延伸距離",
                "早期星狀網路",
                "現代星狀網路（目前有線 LAN 主流）"
              ],
              [
                "碰撞與效能",
                "無法隔離碰撞",
                "會發生碰撞，廣播造成額外網路負擔、效能低",
                "不會對無關埠廣播，可避免碰撞，效能高"
              ],
              [
                "目前地位",
                "特定長距離佈線用途",
                "幾乎已淘汰，市面上難買到",
                "已完全取代集線器，常內建於 WiFi 路由器中"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "Bộ lặp (Repeater)",
              "Bộ tập trung (Hub)",
              "Bộ chuyển mạch (Switch)"
            ],
            "rows": [
              [
                "Chức năng chính",
                "Nối hai đoạn cáp, tái tạo và khôi phục cường độ tín hiệu",
                "Quảng bá tín hiệu nhận từ một cổng ra tất cả cổng khác",
                "Ghi nhớ thiết bị ở từng cổng, chỉ chuyển dữ liệu ra đúng cổng đích"
              ],
              [
                "Topology tiêu biểu",
                "Kéo dài cự ly mạng Bus",
                "Mạng Sao (Star) thời kỳ đầu",
                "Mạng Sao (Star) hiện đại (chủ đạo trong LAN có dây)"
              ],
              [
                "Xung đột & Hiệu năng",
                "Không tách miền xung đột",
                "Xảy ra xung đột (Collision), quảng bá gây tải thừa, hiệu năng thấp",
                "Không quảng bá ra cổng thừa, tránh xung đột, hiệu năng cao"
              ],
              [
                "Vị thế hiện nay",
                "Dùng cho kéo dài tuyến cáp đặc thù",
                "Gần như bị đào thải, khó tìm mua",
                "Đã thay thế Hub, thường tích hợp sẵn trong WiFi Router"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch01-c07",
      "no": 7,
      "title": {
        "zh": "環狀、網狀與混合式網路拓樸 (Ring, Mesh & Hybrid Topologies)",
        "vi": "Cấu trúc liên kết mạng Vòng, mạng Lưới và mạng Hỗn hợp (Ring, Mesh & Hybrid Topologies)"
      },
      "definition": {
        "zh": "除了匯流排與星狀網路外，基本網路拓樸還包含將電腦首尾相接且具順序性的環狀 (Ring) 網路、節點間具有多條連線路徑的網狀 (Mesh) 網路，以及結合多種拓樸的混合式網路 (Hybrid)。",
        "vi": "Bên cạnh mạng Bus và mạng Sao, các cấu trúc liên kết cơ bản còn gồm mạng Vòng (Ring Topology) nối các máy thành vòng tròn truyền tuần tự, mạng Lưới (Mesh Topology) có nhiều đường nối giữa các nút, và mạng Hỗn hợp (Hybrid Topology) kết hợp nhiều cấu trúc lại với nhau."
      },
      "why": {
        "zh": "匯流排與集線器式星狀網路容易發生訊號碰撞，而單一路徑拓樸一旦斷線就可能使節點成為孤島；因此發展出以令牌輪流傳輸避免碰撞的環狀網路，以及透過多重路徑提供高容錯能力的網狀網路與實務混合架構。",
        "vi": "Mạng Bus và mạng Sao dùng Hub dễ bị xung đột tín hiệu (Collision), còn các mạng chỉ có một đường nối duy nhất khiến nút mạng dễ bị cô lập khi đứt cáp; do đó mạng Ring ra đời với cơ chế thẻ bài (Token) chống xung đột, còn mạng Mesh cung cấp nhiều tuyến dự phòng để đạt độ chịu lỗi (Fault Tolerance) cao."
      },
      "content": {
        "zh": "• 環狀網路 (Ring)\n– 結構與傳輸：所有電腦連成一個環並依位置順序編號，資料以「接力」方式逐一傳遞，不能跳過中間電腦。\n– 優點：電腦必須先取得「令牌」(Token) 才能傳送資料，且令牌只有一張並按序輪流傳遞，因此「不會發生訊號碰撞」。\n– 缺點：軟硬體設備成本較高影響普及性；若任一線路或節點故障，整個環狀網路便會癱瘓（雖可架設備援線路避免單一線路故障，但節點本身故障時仍會癱瘓）。\n• 網狀網路 (Mesh)\n– 結構與傳輸：每個節點之間可以有多條連結路徑（例如 A 到 C 可走 A→C、A→B→C 或 A→D→C）。\n– 優點：最大優點是「容錯」(Fault Tolerance)，當其中一條路徑中斷時，仍可改循其他路徑傳輸，節點不會成為孤島。\n– 缺點：傳輸路徑多代表佈線成本較高；但隨著線材與設備降價，目前不少 ISP、學校與大型企業採用網狀架構以避免全面斷線。（註：網狀網路並不需要「必須使用交換器」）。\n• 混合式網路 (Hybrid)\n– 實務佈線中往往不會只用單一拓樸，而是將多種基本拓樸組合而成，例如以光纖節點構成含備援線路的環狀骨幹，再於各節點下方連接星狀區域網路。\n\n公式／規則／範例：\n▪ 易混淆考點：環狀網路「不會發生訊號碰撞」是其優點而非缺點；網狀網路核心特性為「多條路徑、高容錯、佈線成本高」，並非必須使用交換器。",
        "vi": "• Mạng Vòng (Ring Topology)\n– Cấu trúc & truyền dẫn: Các máy tính nối thành một vòng tròn (Ring) và đánh số thứ tự; dữ liệu truyền theo kiểu \"tiếp sức\" (Relay) qua từng máy theo thứ tự, không thể nhảy cóc qua máy trung gian.\n– Ưu điểm: Máy muốn gửi phải giành được \"thẻ bài\" (Token) — chỉ có một thẻ bài duy nhất luân chuyển theo thứ tự nên \"không xảy ra vấn đề xung đột tín hiệu\" (No Collision).\n– Nhược điểm: Chi phí phần cứng/phần mềm cao làm hạn chế mức độ phổ biến; nếu một tuyến dây hoặc một nút bị hỏng thì toàn mạng sẽ tê liệt (dù có thể thêm đường dự phòng Backup Line để tránh đứt cáp, nhưng nếu hỏng ngay nút mạng thì toàn mạng vẫn sập).\n• Mạng Lưới (Mesh Topology)\n– Cấu trúc & truyền dẫn: Giữa các nút mạng có thể có nhiều đường kết nối khác nhau (ví dụ từ A tới C có thể đi A→C, A→B→C hoặc A→D→C).\n– Ưu điểm: Lớn nhất là khả năng \"chịu lỗi\" (Fault Tolerance) — khi một đường truyền bị đứt vẫn có thể đi vòng qua đường khác, không bị biến thành ốc đảo cô lập như Bus hay Star.\n– Nhược điểm: Nhiều đường nối đồng nghĩa chi phí đi dây cao; tuy nhiên nhờ giá cáp và thiết bị giảm qua từng năm, nhiều ISP, trường học và doanh nghiệp lớn chọn mạng Mesh để tránh nguy cơ mất kết nối toàn diện. (Lưu ý: mạng Mesh KHÔNG bắt buộc phải sử dụng Switch).\n• Mạng Hỗn hợp (Hybrid Topology)\n– Trong triển khai thực tế ít khi chỉ dùng đơn thuần một loại topology mà thường kết hợp nhiều dạng cơ bản, ví dụ dùng mạng Ring cáp quang có đường dự phòng làm trục chính, nối xuống các cụm mạng Star cục bộ.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Điểm dễ nhầm trong đề thi: \"Không có xung đột tín hiệu\" là ƯU điểm của mạng Vòng (Ring), không phải nhược điểm; đặc trưng của mạng Lưới (Mesh) là nhiều đường nối, có khả năng chịu lỗi (Fault Tolerance) và chi phí đi dây cao — không phải \"bắt buộc dùng Switch\"."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "拓樸類型",
              "連線結構",
              "優點",
              "缺點"
            ],
            "rows": [
              [
                "匯流排 (Bus)",
                "共用一條主幹網路線連接所有電腦",
                "成本低廉、佈線簡單、不需額外設備",
                "單點斷線全網癱瘓、難查修、增減設備會斷線、會碰撞"
              ],
              [
                "星狀 (Star)",
                "以集線器／交換器為中心向四周放射",
                "局部故障不影響全網、燈號易查修、增減電腦不斷線",
                "需購買中心設備（採用交換器後已無碰撞，為小型 LAN 主流）"
              ],
              [
                "環狀 (Ring)",
                "節點串成封閉圓環，資料依序接力傳遞",
                "採用令牌 (Token) 輪流傳送，不會發生訊號碰撞",
                "軟硬體成本高、任一節點或線路故障即全網癱瘓（備援線僅防斷線）"
              ],
              [
                "網狀 (Mesh)",
                "節點間存在多條連結路徑",
                "具備高度容錯 (Fault Tolerance) 能力，單一路徑斷線仍可繞道",
                "佈線與路徑成本高（常見於 ISP、學校、企業骨幹）"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Loại Topology",
              "Cấu trúc kết nối",
              "Ưu điểm",
              "Nhược điểm"
            ],
            "rows": [
              [
                "Mạng Bus (Bus)",
                "Dùng chung một tuyến cáp chính nối mọi máy",
                "Chi phí thấp, đi dây đơn giản, không cần thiết bị phụ",
                "Đứt một đoạn sập toàn mạng, khó dò lỗi, thêm/bớt máy gây gián đoạn, dễ xung đột"
              ],
              [
                "Mạng Sao (Star)",
                "Tỏa hình tia từ Hub/Switch ở trung tâm",
                "Lỗi cục bộ không sập cả mạng, dễ dò lỗi qua đèn cổng, thêm/bớt máy không gián đoạn",
                "Tốn chi phí mua thiết bị trung tâm (dùng Switch đã hết xung đột, là xu hướng LAN nhỏ)"
              ],
              [
                "Mạng Vòng (Ring)",
                "Nối thành vòng khép kín, truyền tiếp sức theo thứ tự",
                "Dùng thẻ bài (Token) luân phiên nên không xảy ra xung đột tín hiệu",
                "Chi phí thiết bị cao, hỏng một nút hoặc một tuyến là tê liệt toàn mạng (dây dự phòng chỉ đỡ đứt cáp)"
              ],
              [
                "Mạng Lưới (Mesh)",
                "Mỗi nút có nhiều đường nối tới các nút khác",
                "Khả năng chịu lỗi (Fault Tolerance) cao, đứt một tuyến vẫn đi đường khác",
                "Chi phí đi dây và thiết bị cao (thường dùng ở ISP, trường học, doanh nghiệp)"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch01-c08",
      "no": 8,
      "title": {
        "zh": "軟體定義網路 (SDN, Software-Defined Network)",
        "vi": "Mạng định nghĩa bằng phần mềm (SDN, Software-Defined Network)"
      },
      "definition": {
        "zh": "SDN (Software-Defined Network) 是將傳統網路設備原本綁在一起的「控制功能」抽離出來，改由集中的 SDN 控制器以軟體方式統一管理所有網路設備（涵蓋 OSI 第 2 層至第 7 層），讓網路設備單純負責資料轉送的新一代網路架構。",
        "vi": "SDN (Software-Defined Network) là kiến trúc tách rời giao diện điều khiển vốn gắn chặt trong từng thiết bị mạng truyền thống, giao cho bộ điều khiển tập trung (SDN Controller) quản lý bằng phần mềm trên phạm vi từ Tầng 2 đến Tầng 7 của OSI, còn các thiết bị mạng chỉ đơn thuần thực hiện chuyển tiếp dữ liệu."
      },
      "why": {
        "zh": "傳統遵照 OSI 或 DoD 的分散式架構在面對多元網路應用時產生三大問題：不同協定須反覆判讀解析封包導致傳輸效率不彰、各廠商設備操控介面互異使管理人員須學習多種設定環境，以及過度依賴實體硬體佈線而缺乏架構調整彈性。",
        "vi": "Kiến trúc phân tán truyền thống (OSI/DoD) gặp 3 vấn đề khi dịch vụ mạng ngày càng đa dạng: các ứng dụng dùng nhiều giao thức khác nhau khiến thiết bị phải lặp đi lặp lại việc đọc/phân tích gói tin làm giảm hiệu suất; mỗi hãng thiết kế cách vận hành riêng khiến quản trị viên phải học nhiều môi trường cấu hình; và hạ tầng phụ thuộc nặng vào phần cứng nên thay đổi kiến trúc rất tốn kém, thiếu linh hoạt."
      },
      "content": {
        "zh": "• 傳統分散式網路面臨的三個問題\n– 資料傳輸過程須反覆進行封包判讀與解析，增加資料流量與複雜度，傳輸效率不彰。\n– 各設備完成任務的方式由廠商自行設計，調整傳輸機制須學習各種不同的操作設定環境。\n– 高度依賴硬體設備架設，更改網路架構須大費周章更動硬體線路或設定，缺乏彈性。\n• SDN 核心運作與三層架構\n– 控制權集中：將操控介面獨立至「SDN 控制器」，所有網路設備支援標準控制指令或協定；控制器掌握全域狀況並規劃最佳路徑，網路設備則單純負責資料傳輸（注意：仍需購買硬體設備，並非用軟體模擬全部硬體）。\n– 管理範圍與應用：對應 OSI 第 2 至第 7 層皆在 SDN 控制器管理範圍內；已成機房建置標準（如國科會政府網際服務網 GSN 升級計畫），並衍生出軟體定義儲存 (SDS) 與軟體定義資料中心 (SDDC) 等 SDx 概念。\n– SDN 三層架構（與 OSI 分層意義不同）：由下而上分為「資料層」（網路設備）、「控制層」（SDN 控制器或控制軟體）與「應用層」（應用程式）。\n– 兩大介面：控制層往下控制網路設備的指令稱為「南向 API」(Southbound API，目前以 OpenFlow 協定最普及，但尚未完全統一)；控制層往上提供應用層服務請求的介面稱為「北向 API」(Northbound API，大致遵循 RESTful API 設計準則)。\n• SDN 目前限制與適用情境\n– 溝通標準尚未完全底定、支援設備尚未普及且價格仍高，加上管理 SDN 需要一定技術基礎，因此主要適用於大型資料中心或大型雲端服務機房（及大型企業網路）；一般小型或家庭環境仍以現有架構較合適。\n\n公式／規則／範例：\n▪ API 方向記憶：南向 API (Southbound API) ＝ 控制器 ⇄ 網路設備（代表協定：OpenFlow）；北向 API (Northbound API) ＝ 控制器 ⇄ 應用程式（設計準則：RESTful API）。\n▪ REST 定義：Resource Representational State Transfer（資源表現層狀態轉換），是以 HTTP 協定提供網路服務的軟體設計準則，嚴格來說並非某種標準或協定。\n▪ 關鍵觀念釐清：SDN 並未取代硬體設備，也未更動原有 OSI 架構，而是在既有架構下透過軟體集中控制重新規劃傳輸路徑。",
        "vi": "• Ba hạn chế của kiến trúc mạng phân tán truyền thống\n– Phải lặp lại thao tác đọc và phân tích gói tin cho nhiều giao thức khác nhau, làm tăng lưu lượng, độ phức tạp và giảm hiệu suất truyền.\n– Cách thực thi nhiệm vụ do từng hãng thiết kế riêng, muốn tinh chỉnh cơ chế truyền phải học nhiều môi trường cấu hình khác nhau.\n– Phụ thuộc chặt vào thiết bị phần cứng, mỗi lần đổi kiến trúc mạng phải sửa dây hoặc cấu hình phần cứng rất vất vả và thiếu linh hoạt.\n• Cơ chế SDN và kiến trúc 3 tầng\n– Tách biệt điều khiển & chuyển tiếp: Bộ điều khiển SDN (SDN Controller) nắm toàn cảnh mạng và vạch tuyến truyền tối ưu, quản lý thiết bị hỗ trợ lệnh chuẩn thuộc OSI Tầng 2–7; thiết bị mạng chỉ thuần túy chuyển dữ liệu (Lưu ý: SDN KHÔNG dùng phần mềm mô phỏng tất cả để khỏi mua phần cứng).\n– Phạm vi ứng dụng & mở rộng: SDN đã là chuẩn xây dựng phòng máy chủ (ví dụ dự án nâng cấp Mạng Dịch vụ Chính phủ GSN tại Đài Loan) và mở rộng thành lưu trữ định nghĩa bằng phần mềm (SDS) hay trung tâm dữ liệu định nghĩa bằng phần mềm (SDDC).\n– Kiến trúc 3 tầng SDN (khác ý nghĩa phân tầng của OSI): từ dưới lên gồm Tầng dữ liệu (Data Plane – thiết bị mạng), Tầng điều khiển (Control Plane – SDN Controller) và Tầng ứng dụng (Application Plane – ứng dụng).\n– Hai giao diện API: Giao diện điều khiển thiết bị mạng từ bộ điều khiển gọi là API hướng Nam (Southbound API, phổ biến nhất hiện nay là giao thức OpenFlow dù chưa thống nhất hoàn toàn); giao diện phục vụ yêu cầu tầng ứng dụng gọi là API hướng Bắc (Northbound API, thường thiết kế theo chuẩn mực RESTful API).\n• Hạn chế hiện tại và đối tượng phù hợp\n– Chuẩn giao tiếp SDN chưa hoàn toàn cố định, thiết bị hỗ trợ chưa phổ cập rộng và giá còn cao, đồng thời đòi hỏi kỹ năng quản trị nhất định; vì vậy phù hợp với trung tâm dữ liệu lớn, phòng máy đám mây hoặc mạng doanh nghiệp lớn, còn đa số môi trường nhỏ vẫn dùng kiến trúc hiện hữu.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Ghi nhớ hướng API: Southbound API (hướng Nam) = Controller ⇄ Thiết bị mạng (tiêu biểu: OpenFlow); Northbound API (hướng Bắc) = Controller ⇄ Ứng dụng (tiêu biểu: RESTful API).\n▪ Định nghĩa REST: Resource Representational State Transfer — cách thức cung cấp dịch vụ mạng qua giao thức HTTP; xét chặt chẽ không phải một chuẩn hay giao thức mà là nguyên tắc thiết kế phần mềm.\n▪ Chú ý dễ sai: SDN KHÔNG loại bỏ thiết bị phần cứng và KHÔNG thay đổi cấu trúc 7 tầng OSI gốc, mà chỉ tái quy hoạch cách truyền dẫn dữ liệu trên nền hạ tầng sẵn có."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "SDN 架構層級",
              "組成元件",
              "互動介面與代表技術"
            ],
            "rows": [
              [
                "應用層 (Application Plane)",
                "各類網路應用程式與服務請求",
                "透過北向 API (Northbound API)，多遵循 RESTful API 設計"
              ],
              [
                "控制層 (Control Plane)",
                "SDN 控制器／控制軟體（管理 OSI 第 2–7 層）",
                "向上對接北向 API，向下透過南向 API 指揮設備"
              ],
              [
                "資料層 (Data Plane)",
                "實際轉送封包的實體網路設備",
                "接收南向 API (Southbound API) 指令，以 OpenFlow 協定最普及"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tầng trong kiến trúc SDN",
              "Thành phần đảm nhiệm",
              "Giao diện & Công nghệ tiêu biểu"
            ],
            "rows": [
              [
                "Tầng ứng dụng (Application Plane)",
                "Các ứng dụng mạng và yêu cầu dịch vụ",
                "Giao tiếp qua Northbound API, thường thiết kế theo RESTful API"
              ],
              [
                "Tầng điều khiển (Control Plane)",
                "SDN Controller / phần mềm điều khiển (quản lý OSI Tầng 2–7)",
                "Kết nối Northbound API lên trên và Southbound API xuống dưới"
              ],
              [
                "Tầng dữ liệu (Data Plane)",
                "Các thiết bị mạng phần cứng thuần túy chuyển tiếp gói tin",
                "Nhận lệnh qua Southbound API, phổ biến nhất là OpenFlow"
              ]
            ]
          }
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "net-ch01-q001",
      "chapter": "ch01",
      "no": 1,
      "question": {
        "zh": "通常將連結層的封包稱為：",
        "vi": "通常將連結層的封包稱為："
      },
      "options": [
        {
          "key": "A",
          "zh": "區段(segment)",
          "vi": "區段(segment)"
        },
        {
          "key": "B",
          "zh": "資料報(datagram)",
          "vi": "資料報(datagram)"
        },
        {
          "key": "C",
          "zh": "表頭(header)",
          "vi": "表頭(header)"
        },
        {
          "key": "D",
          "zh": "訊框(frame)",
          "vi": "訊框(frame)"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "區段 (Segment) là tên gọi đơn vị dữ liệu của tầng truyền tải (Transport Layer), đặc biệt dùng cho giao thức TCP.",
          "vi": "區段 (Segment) là tên gọi đơn vị dữ liệu của tầng truyền tải (Transport Layer), đặc biệt dùng cho giao thức TCP."
        },
        "B": {
          "zh": "資料報 (Datagram) thường dùng để chỉ đơn vị dữ liệu của tầng mạng (IP datagram) hoặc gói tin UDP ở tầng truyền tải, không phải tên gọi gói tin của tầng liên kết.",
          "vi": "資料報 (Datagram) thường dùng để chỉ đơn vị dữ liệu của tầng mạng (IP datagram) hoặc gói tin UDP ở tầng truyền tải, không phải tên gọi gói tin của tầng liên kết."
        },
        "C": {
          "zh": "表頭 (Header) là phần thông tin điều khiển được gắn ở đầu gói tin mỗi tầng khi đóng gói (Encapsulation), không phải tên gọi cả gói tin tầng liên kết.",
          "vi": "表頭 (Header) là phần thông tin điều khiển được gắn ở đầu gói tin mỗi tầng khi đóng gói (Encapsulation), không phải tên gọi cả gói tin tầng liên kết."
        },
        "D": {
          "zh": "Theo trang 1-14 của giáo trình, dữ liệu ở tầng liên kết (連結層 / Data Link Layer) được truyền đi dưới dạng khung nên gói tin tại tầng liên kết thường được gọi là \"訊框\" (Frame).",
          "vi": "Theo trang 1-14 của giáo trình, dữ liệu ở tầng liên kết (連結層 / Data Link Layer) được truyền đi dưới dạng khung nên gói tin tại tầng liên kết thường được gọi là \"訊框\" (Frame)."
        }
      },
      "tip": {
        "zh": "Ghi nhớ tên đơn vị dữ liệu theo tầng: Tầng liên kết = Frame (訊框), Tầng mạng = Packet (封包), Tầng truyền tải = Segment (區段).",
        "vi": "Ghi nhớ tên đơn vị dữ liệu theo tầng: Tầng liên kết = Frame (訊框), Tầng mạng = Packet (封包), Tầng truyền tải = Segment (區段)."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 3: Cơ chế vận hành phân tầng & Đóng gói dữ liệu (Encapsulation)",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 3: Cơ chế vận hành phân tầng & Đóng gói dữ liệu (Encapsulation)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q002",
      "chapter": "ch01",
      "no": 2,
      "question": {
        "zh": "下列何者不屬於 DoD 的四層模型？",
        "vi": "下列何者不屬於 DoD 的四層模型？"
      },
      "options": [
        {
          "key": "A",
          "zh": "會議層",
          "vi": "會議層"
        },
        {
          "key": "B",
          "zh": "網路層",
          "vi": "網路層"
        },
        {
          "key": "C",
          "zh": "連結層",
          "vi": "連結層"
        },
        {
          "key": "D",
          "zh": "傳輸層",
          "vi": "傳輸層"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Mô hình 4 tầng của DoD chỉ gồm: 連結層 (Link Layer), 網路層 (Network Layer), 傳輸層 (Transport Layer) và 應用層 (Application Layer). \"會議層\" (Session Layer – Tầng phiên) là tầng thứ 5 của mô hình 7 tầng OSI, không tồn tại tách riêng trong DoD (chức năng của nó đã gộp vào Application Layer của DoD).",
          "vi": "Mô hình 4 tầng của DoD chỉ gồm: 連結層 (Link Layer), 網路層 (Network Layer), 傳輸層 (Transport Layer) và 應用層 (Application Layer). \"會議層\" (Session Layer – Tầng phiên) là tầng thứ 5 của mô hình 7 tầng OSI, không tồn tại tách riêng trong DoD (chức năng của nó đã gộp vào Application Layer của DoD)."
        },
        "B": {
          "zh": "網路層 (Network Layer) là tầng thứ 2 từ dưới lên trong mô hình 4 tầng DoD.",
          "vi": "網路層 (Network Layer) là tầng thứ 2 từ dưới lên trong mô hình 4 tầng DoD."
        },
        "C": {
          "zh": "連結層 (Link Layer) là tầng dưới cùng trong mô hình 4 tầng DoD.",
          "vi": "連結層 (Link Layer) là tầng dưới cùng trong mô hình 4 tầng DoD."
        },
        "D": {
          "zh": "傳輸層 (Transport Layer) là tầng thứ 3 từ dưới lên trong mô hình 4 tầng DoD.",
          "vi": "傳輸層 (Transport Layer) là tầng thứ 3 từ dưới lên trong mô hình 4 tầng DoD."
        }
      },
      "tip": {
        "zh": "Thấy \"會議層\" (Session) hoặc \"表達層\" (Presentation) hoặc \"實體層\" (Physical) thì đều là tầng của OSI, không có tên tách riêng trong DoD.",
        "vi": "Thấy \"會議層\" (Session) hoặc \"表達層\" (Presentation) hoặc \"實體層\" (Physical) thì đều là tầng của OSI, không có tên tách riêng trong DoD."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 2 & 4: Mô hình 4 tầng DoD và đối chiếu với OSI",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 2 & 4: Mô hình 4 tầng DoD và đối chiếu với OSI"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q003",
      "chapter": "ch01",
      "no": 3,
      "question": {
        "zh": "關於網路裝置，下列敘述何者正確？",
        "vi": "關於網路裝置，下列敘述何者正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "目前家庭有線網路大多使用交換器",
          "vi": "目前家庭有線網路大多使用交換器"
        },
        {
          "key": "B",
          "zh": "集線器功能強大但是比較貴，所以逐漸被淘汰",
          "vi": "集線器功能強大但是比較貴，所以逐漸被淘汰"
        },
        {
          "key": "C",
          "zh": "中繼器用來降低訊號強度，以避免干擾",
          "vi": "中繼器用來降低訊號強度，以避免干擾"
        },
        {
          "key": "D",
          "zh": "因為星狀網路需要額外採購交換器，導致成本較高，現在已經被匯流排網路取代",
          "vi": "因為星狀網路需要額外採購交換器，導致成本較高，現在已經被匯流排網路取代"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo trang 1-21, bộ chuyển mạch (交換器 / Switch) đã thay thế hoàn toàn bộ tập trung (集線器 / Hub), giá thành hiện rất rẻ và mạng Sao (Star) sử dụng Switch đã trở thành xu hướng chủ đạo trong các mạng có dây gia đình và văn phòng nhỏ.",
          "vi": "Theo trang 1-21, bộ chuyển mạch (交換器 / Switch) đã thay thế hoàn toàn bộ tập trung (集線器 / Hub), giá thành hiện rất rẻ và mạng Sao (Star) sử dụng Switch đã trở thành xu hướng chủ đạo trong các mạng có dây gia đình và văn phòng nhỏ."
        },
        "B": {
          "zh": "Sai hoàn toàn: Hub (集線器) bị đào thải vì hoạt động kiểu quảng bá (Broadcast) gây xung đột và giảm hiệu năng mạng, chứ không phải vì \"chức năng mạnh nhưng đắt\".",
          "vi": "Sai hoàn toàn: Hub (集線器) bị đào thải vì hoạt động kiểu quảng bá (Broadcast) gây xung đột và giảm hiệu năng mạng, chứ không phải vì \"chức năng mạnh nhưng đắt\"."
        },
        "C": {
          "zh": "Sai ngược: Bộ lặp (中繼器 / Repeater) dùng để khôi phục/tăng cường độ tín hiệu bị suy hao khi truyền xa, không phải \"giảm cường độ tín hiệu\".",
          "vi": "Sai ngược: Bộ lặp (中繼器 / Repeater) dùng để khôi phục/tăng cường độ tín hiệu bị suy hao khi truyền xa, không phải \"giảm cường độ tín hiệu\"."
        },
        "D": {
          "zh": "Sai ngược: Mạng Sao (Star) dùng Switch đã thay thế mạng Bus (匯流排網路), còn mạng Bus gần như đã biến mất vì dễ đứt toàn mạng và dễ xung đột.",
          "vi": "Sai ngược: Mạng Sao (Star) dùng Switch đã thay thế mạng Bus (匯流排網路), còn mạng Bus gần như đã biến mất vì dễ đứt toàn mạng và dễ xung đột."
        }
      },
      "tip": {
        "zh": "Kiểm tra kỹ chiều lịch sử và chức năng thiết bị: Star/Switch thay thế Bus/Hub; Repeater luôn làm mạnh lại tín hiệu chứ không làm yếu đi.",
        "vi": "Kiểm tra kỹ chiều lịch sử và chức năng thiết bị: Star/Switch thay thế Bus/Hub; Repeater luôn làm mạnh lại tín hiệu chứ không làm yếu đi."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 5 & 6: Mạng Bus, Repeater, Hub và Switch",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 5 & 6: Mạng Bus, Repeater, Hub và Switch"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q004",
      "chapter": "ch01",
      "no": 4,
      "question": {
        "zh": "關於交換器，下列敘述何者錯誤？",
        "vi": "關於交換器，下列敘述何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "用來將一個大網路切割為兩個小網路",
          "vi": "用來將一個大網路切割為兩個小網路"
        },
        {
          "key": "B",
          "zh": "會將收到的訊號廣播到每一個連接埠",
          "vi": "會將收到的訊號廣播到每一個連接埠"
        },
        {
          "key": "C",
          "zh": "已經取代集線器",
          "vi": "已經取代集線器"
        },
        {
          "key": "D",
          "zh": "大多數 WiFi 路由器具有交換器功能",
          "vi": "大多數 WiFi 路由器具有交換器功能"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng với thực tế hoạt động của Switch (phân tách miền xung đột/phân đoạn mạng lớn thành các đoạn nhỏ nối theo từng cổng).",
          "vi": "Đúng với thực tế hoạt động của Switch (phân tách miền xung đột/phân đoạn mạng lớn thành các đoạn nhỏ nối theo từng cổng)."
        },
        "B": {
          "zh": "Đề hỏi phát biểu SAI về Switch (交換器). Việc quảng bá tín hiệu nhận được ra mọi cổng kết nối (廣播到每一個連接埠) là đặc tính của Hub (集線器), còn Switch ghi nhớ thiết bị ở từng cổng và chỉ truyền dữ liệu ra đúng cổng đích tương ứng.",
          "vi": "Đề hỏi phát biểu SAI về Switch (交換器). Việc quảng bá tín hiệu nhận được ra mọi cổng kết nối (廣播到每一個連接埠) là đặc tính của Hub (集線器), còn Switch ghi nhớ thiết bị ở từng cổng và chỉ truyền dữ liệu ra đúng cổng đích tương ứng."
        },
        "C": {
          "zh": "Đúng theo trang 1-20–1-21: Switch đã thay thế Hub trên thị trường.",
          "vi": "Đúng theo trang 1-20–1-21: Switch đã thay thế Hub trên thị trường."
        },
        "D": {
          "zh": "Đúng thực tế: đa số WiFi Router gia đình đều tích hợp sẵn các cổng LAN đóng vai trò Switch.",
          "vi": "Đúng thực tế: đa số WiFi Router gia đình đều tích hợp sẵn các cổng LAN đóng vai trò Switch."
        }
      },
      "tip": {
        "zh": "Phân biệt ngay Hub và Switch: Hub = Broadcast mọi cổng (dễ xung đột); Switch = ghi nhớ thiết bị và chuyển đúng cổng đích.",
        "vi": "Phân biệt ngay Hub và Switch: Hub = Broadcast mọi cổng (dễ xung đột); Switch = ghi nhớ thiết bị và chuyển đúng cổng đích."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 6: Mạng Sao và sự tiến hóa từ Hub lên Switch",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 6: Mạng Sao và sự tiến hóa từ Hub lên Switch"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q005",
      "chapter": "ch01",
      "no": 5,
      "question": {
        "zh": "下列何者不是網狀網路的特性？",
        "vi": "下列何者不是網狀網路的特性？"
      },
      "options": [
        {
          "key": "A",
          "zh": "必須使用交換器",
          "vi": "必須使用交換器"
        },
        {
          "key": "B",
          "zh": "每個節點之間有多條連結路徑",
          "vi": "每個節點之間有多條連結路徑"
        },
        {
          "key": "C",
          "zh": "具有容錯功能",
          "vi": "具有容錯功能"
        },
        {
          "key": "D",
          "zh": "佈線成本較高",
          "vi": "佈線成本較高"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 1-3-4 (trang 1-23), mạng Lưới (網狀網路 / Mesh Topology) không có yêu cầu \"bắt buộc phải sử dụng Switch\" (必須使用交換器) — đó là đặc trưng thiết bị trung tâm của mạng Sao (Star), không phải của mạng Mesh.",
          "vi": "Theo mục 1-3-4 (trang 1-23), mạng Lưới (網狀網路 / Mesh Topology) không có yêu cầu \"bắt buộc phải sử dụng Switch\" (必須使用交換器) — đó là đặc trưng thiết bị trung tâm của mạng Sao (Star), không phải của mạng Mesh."
        },
        "B": {
          "zh": "Là đặc tính chính của mạng Mesh: giữa mỗi cặp nút có thể có nhiều đường liên kết (多條連結路徑).",
          "vi": "Là đặc tính chính của mạng Mesh: giữa mỗi cặp nút có thể có nhiều đường liên kết (多條連結路徑)."
        },
        "C": {
          "zh": "Là ưu điểm lớn nhất của mạng Mesh: khả năng chịu lỗi (容錯 / Fault Tolerance), đứt một tuyến vẫn đi đường khác.",
          "vi": "Là ưu điểm lớn nhất của mạng Mesh: khả năng chịu lỗi (容錯 / Fault Tolerance), đứt một tuyến vẫn đi đường khác."
        },
        "D": {
          "zh": "Là nhược điểm của mạng Mesh: vì nhiều đường truyền nên chi phí đi dây (佈線成本) khá cao.",
          "vi": "Là nhược điểm của mạng Mesh: vì nhiều đường truyền nên chi phí đi dây (佈線成本) khá cao."
        }
      },
      "tip": {
        "zh": "Thấy \"bắt buộc dùng Hub/Switch ở trung tâm\" thì đó là mạng Sao (Star), không phải mạng Lưới (Mesh).",
        "vi": "Thấy \"bắt buộc dùng Hub/Switch ở trung tâm\" thì đó là mạng Sao (Star), không phải mạng Lưới (Mesh)."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 7: Mạng Vòng, mạng Lưới (Mesh) và mạng Hỗn hợp",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 7: Mạng Vòng, mạng Lưới (Mesh) và mạng Hỗn hợp"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q006",
      "chapter": "ch01",
      "no": 6,
      "question": {
        "zh": "下列敘述何者正確？",
        "vi": "下列敘述何者正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "FTP 屬於網路層的協定",
          "vi": "FTP 屬於網路層的協定"
        },
        {
          "key": "B",
          "zh": "HTTP 屬於網路層的協定",
          "vi": "HTTP 屬於網路層的協定"
        },
        {
          "key": "C",
          "zh": "POP3 電子郵件協定屬於應用層的協定",
          "vi": "POP3 電子郵件協定屬於應用層的協定"
        },
        {
          "key": "D",
          "zh": "SMTP 電子郵件協定屬於會議層的協定",
          "vi": "SMTP 電子郵件協定屬於會議層的協定"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Sai vì FTP thuộc Tầng ứng dụng (Application Layer), không phải Tầng mạng (Network Layer).",
          "vi": "Sai vì FTP thuộc Tầng ứng dụng (Application Layer), không phải Tầng mạng (Network Layer)."
        },
        "B": {
          "zh": "Sai vì HTTP thuộc Tầng ứng dụng (Application Layer), không phải Tầng mạng.",
          "vi": "Sai vì HTTP thuộc Tầng ứng dụng (Application Layer), không phải Tầng mạng."
        },
        "C": {
          "zh": "Theo trang 1-12 của sách, các giao thức FTP (truyền tệp), SMTP/POP3 (thư điện tử) và HTTP (duyệt web) trong TCP/IP đều là giao thức thuộc Tầng ứng dụng (應用層 / Application Layer).",
          "vi": "Theo trang 1-12 của sách, các giao thức FTP (truyền tệp), SMTP/POP3 (thư điện tử) và HTTP (duyệt web) trong TCP/IP đều là giao thức thuộc Tầng ứng dụng (應用層 / Application Layer)."
        },
        "D": {
          "zh": "Sai vì SMTP là giao thức TCP/IP thuộc Tầng ứng dụng (Application Layer), không phải Tầng phiên (會議層 / Session Layer).",
          "vi": "Sai vì SMTP là giao thức TCP/IP thuộc Tầng ứng dụng (Application Layer), không phải Tầng phiên (會議層 / Session Layer)."
        }
      },
      "tip": {
        "zh": "Nhớ nhanh các giao thức quen mặt người dùng (HTTP, FTP, SMTP, POP3, Telnet) đều nằm ở Tầng ứng dụng.",
        "vi": "Nhớ nhanh các giao thức quen mặt người dùng (HTTP, FTP, SMTP, POP3, Telnet) đều nằm ở Tầng ứng dụng."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 2: Mô hình DoD và các giao thức TCP/IP từng tầng",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 2: Mô hình DoD và các giao thức TCP/IP từng tầng"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q007",
      "chapter": "ch01",
      "no": 7,
      "question": {
        "zh": "OSI 模型將加密與解密定義為哪一層的工作？",
        "vi": "OSI 模型將加密與解密定義為哪一層的工作？"
      },
      "options": [
        {
          "key": "A",
          "zh": "網路層",
          "vi": "網路層"
        },
        {
          "key": "B",
          "zh": "傳輸層",
          "vi": "傳輸層"
        },
        {
          "key": "C",
          "zh": "表達層",
          "vi": "表達層"
        },
        {
          "key": "D",
          "zh": "應用層",
          "vi": "應用層"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "網路層 (Network Layer) phụ trách định địa chỉ (Addressing) và chọn đường truyền (Routing).",
          "vi": "網路層 (Network Layer) phụ trách định địa chỉ (Addressing) và chọn đường truyền (Routing)."
        },
        "B": {
          "zh": "傳輸層 (Transport Layer) phụ trách cắt dữ liệu, đánh số thứ tự, điều khiển lưu lượng và phát hiện/xử lý lỗi.",
          "vi": "傳輸層 (Transport Layer) phụ trách cắt dữ liệu, đánh số thứ tự, điều khiển lưu lượng và phát hiện/xử lý lỗi."
        },
        "C": {
          "zh": "Theo trang 1-16 của sách, Tầng trình diễn (表達層 / Presentation Layer – Tầng 6 OSI) phụ trách định dạng dữ liệu như bảng mã ký tự (Unicode/Big5), nén dữ liệu tăng hiệu suất và mã hóa/giải mã (加密與解密) để chống bị đánh cắp.",
          "vi": "Theo trang 1-16 của sách, Tầng trình diễn (表達層 / Presentation Layer – Tầng 6 OSI) phụ trách định dạng dữ liệu như bảng mã ký tự (Unicode/Big5), nén dữ liệu tăng hiệu suất và mã hóa/giải mã (加密與解密) để chống bị đánh cắp."
        },
        "D": {
          "zh": "應用層 (Application Layer) phụ trách tương tác nghiệp vụ trực tiếp cho ứng dụng người dùng cuối, không phải tầng định nghĩa mã hóa/nén chuẩn của OSI.",
          "vi": "應用層 (Application Layer) phụ trách tương tác nghiệp vụ trực tiếp cho ứng dụng người dùng cuối, không phải tầng định nghĩa mã hóa/nén chuẩn của OSI."
        }
      },
      "tip": {
        "zh": "Bộ ba từ khóa của 表達層 (Presentation Layer): Định dạng/mã hóa ký tự (Format/Encoding) + Nén (Compression) + Mã hóa/Giải mã (Encryption/Decryption).",
        "vi": "Bộ ba từ khóa của 表達層 (Presentation Layer): Định dạng/mã hóa ký tự (Format/Encoding) + Nén (Compression) + Mã hóa/Giải mã (Encryption/Decryption)."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 4: Mô hình tham chiếu 7 tầng OSI",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 4: Mô hình tham chiếu 7 tầng OSI"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q008",
      "chapter": "ch01",
      "no": 8,
      "question": {
        "zh": "在 DoD 模型中下列何者不屬於連結層的工作？",
        "vi": "在 DoD 模型中下列何者不屬於連結層的工作？"
      },
      "options": [
        {
          "key": "A",
          "zh": "偵錯",
          "vi": "偵錯"
        },
        {
          "key": "B",
          "zh": "同步",
          "vi": "同步"
        },
        {
          "key": "C",
          "zh": "加密",
          "vi": "加密"
        },
        {
          "key": "D",
          "zh": "制訂 MAC Method",
          "vi": "制訂 MAC Method"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "偵錯 (Error Detection – phát hiện lỗi giữa hai nút liền kề) là công việc của tầng liên kết.",
          "vi": "偵錯 (Error Detection – phát hiện lỗi giữa hai nút liền kề) là công việc của tầng liên kết."
        },
        "B": {
          "zh": "同步 (Synchronization) được liệt kê trực tiếp trong nhiệm vụ của tầng liên kết ở trang 1-16.",
          "vi": "同步 (Synchronization) được liệt kê trực tiếp trong nhiệm vụ của tầng liên kết ở trang 1-16."
        },
        "C": {
          "zh": "Theo trang 1-16, công việc của tầng liên kết gồm đồng bộ (同步), phát hiện lỗi (偵錯) và quy định phương pháp truy cập môi trường (制訂媒體存取方法 / MAC Method). Còn mã hóa (加密) là công việc của Tầng trình diễn (OSI) / Tầng ứng dụng (DoD), KHÔNG thuộc Tầng liên kết.",
          "vi": "Theo trang 1-16, công việc của tầng liên kết gồm đồng bộ (同步), phát hiện lỗi (偵錯) và quy định phương pháp truy cập môi trường (制訂媒體存取方法 / MAC Method). Còn mã hóa (加密) là công việc của Tầng trình diễn (OSI) / Tầng ứng dụng (DoD), KHÔNG thuộc Tầng liên kết."
        },
        "D": {
          "zh": "制訂 MAC Method (quy định phương pháp truy cập môi trường – Media Access Control) là nhiệm vụ của tầng liên kết.",
          "vi": "制訂 MAC Method (quy định phương pháp truy cập môi trường – Media Access Control) là nhiệm vụ của tầng liên kết."
        }
      },
      "tip": {
        "zh": "Liên kết câu 7 & 8: Mã hóa (加密) luôn thuộc Tầng trình diễn (OSI) hoặc Tầng ứng dụng (DoD), không nằm ở Tầng liên kết.",
        "vi": "Liên kết câu 7 & 8: Mã hóa (加密) luôn thuộc Tầng trình diễn (OSI) hoặc Tầng ứng dụng (DoD), không nằm ở Tầng liên kết."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 4: Nhiệm vụ của Tầng liên kết và Tầng trình diễn",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 4: Nhiệm vụ của Tầng liên kết và Tầng trình diễn"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q009",
      "chapter": "ch01",
      "no": 9,
      "question": {
        "zh": "關於 OSI 模型，下列敘述何者正確？",
        "vi": "關於 OSI 模型，下列敘述何者正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "最底層是鏈結層",
          "vi": "最底層是鏈結層"
        },
        {
          "key": "B",
          "zh": "最上層是會議層",
          "vi": "最上層是會議層"
        },
        {
          "key": "C",
          "zh": "網路層在傳輸層之上",
          "vi": "網路層在傳輸層之上"
        },
        {
          "key": "D",
          "zh": "鏈結層在網路層之下",
          "vi": "鏈結層在網路層之下"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Sai vì tầng dưới cùng (Tầng 1) là 實體層 (Physical Layer), không phải 鏈結層 (Tầng 2).",
          "vi": "Sai vì tầng dưới cùng (Tầng 1) là 實體層 (Physical Layer), không phải 鏈結層 (Tầng 2)."
        },
        "B": {
          "zh": "Sai vì tầng trên cùng (Tầng 7) là 應用層 (Application Layer), không phải 會議層 (Tầng 5).",
          "vi": "Sai vì tầng trên cùng (Tầng 7) là 應用層 (Application Layer), không phải 會議層 (Tầng 5)."
        },
        "C": {
          "zh": "Sai vì 網路層 (Tầng 3) nằm dưới 傳輸層 (Tầng 4), không phải ở trên.",
          "vi": "Sai vì 網路層 (Tầng 3) nằm dưới 傳輸層 (Tầng 4), không phải ở trên."
        },
        "D": {
          "zh": "Thứ tự 7 tầng OSI từ dưới lên (trang 1-15) là: 1. 實體層 (Physical) -> 2. 鏈結層 (Data Link) -> 3. 網路層 (Network) -> 4. 傳輸層 (Transport) -> 5. 會議層 (Session) -> 6. 表達層 (Presentation) -> 7. 應用層 (Application). Do đó Tầng 2 (鏈結層) nằm ngay dưới Tầng 3 (網路層).",
          "vi": "Thứ tự 7 tầng OSI từ dưới lên (trang 1-15) là: 1. 實體層 (Physical) -> 2. 鏈結層 (Data Link) -> 3. 網路層 (Network) -> 4. 傳輸層 (Transport) -> 5. 會議層 (Session) -> 6. 表達層 (Presentation) -> 7. 應用層 (Application). Do đó Tầng 2 (鏈結層) nằm ngay dưới Tầng 3 (網路層)."
        }
      },
      "tip": {
        "zh": "Học thuộc thứ tự 1→7 của OSI từ dưới lên: Vật lý → Liên kết → Mạng → Truyền tải → Phiên → Trình diễn → Ứng dụng.",
        "vi": "Học thuộc thứ tự 1→7 của OSI từ dưới lên: Vật lý → Liên kết → Mạng → Truyền tải → Phiên → Trình diễn → Ứng dụng."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 4: Thứ tự 7 tầng trong mô hình OSI",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 4: Thứ tự 7 tầng trong mô hình OSI"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q010",
      "chapter": "ch01",
      "no": 10,
      "question": {
        "zh": "區域網路可涵蓋的範圍大約在：",
        "vi": "區域網路可涵蓋的範圍大約在："
      },
      "options": [
        {
          "key": "A",
          "zh": "2 公里內",
          "vi": "2 公里內"
        },
        {
          "key": "B",
          "zh": "2-10 公里",
          "vi": "2-10 公里"
        },
        {
          "key": "C",
          "zh": "10 公里以上",
          "vi": "10 公里以上"
        },
        {
          "key": "D",
          "zh": "沒有範圍限制",
          "vi": "沒有範圍限制"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo phân loại quy mô mạng (trang 1-27 tóm tắt là cùng tầng hoặc cùng tòa nhà, và theo chuẩn giáo trình Đài Loan ở phần đầu chương), mạng cục bộ (區域網路 / LAN) có phạm vi bao phủ nhỏ, khoảng trong vòng 2 km trở lại (2 公里內).",
          "vi": "Theo phân loại quy mô mạng (trang 1-27 tóm tắt là cùng tầng hoặc cùng tòa nhà, và theo chuẩn giáo trình Đài Loan ở phần đầu chương), mạng cục bộ (區域網路 / LAN) có phạm vi bao phủ nhỏ, khoảng trong vòng 2 km trở lại (2 公里內)."
        },
        "B": {
          "zh": "Khoảng 2–10 km (hoặc phạm vi một thành phố) thường tương ứng với mạng đô thị (MAN), lớn hơn phạm vi LAN thông thường.",
          "vi": "Khoảng 2–10 km (hoặc phạm vi một thành phố) thường tương ứng với mạng đô thị (MAN), lớn hơn phạm vi LAN thông thường."
        },
        "C": {
          "zh": "Trên 10 km (liên thành phố, quốc gia, châu lục) là phạm vi của mạng diện rộng (WAN).",
          "vi": "Trên 10 km (liên thành phố, quốc gia, châu lục) là phạm vi của mạng diện rộng (WAN)."
        },
        "D": {
          "zh": "Không giới hạn phạm vi là đặc trưng của Internet liên mạng toàn cầu, không phải LAN.",
          "vi": "Không giới hạn phạm vi là đặc trưng của Internet liên mạng toàn cầu, không phải LAN."
        }
      },
      "tip": {
        "zh": "Mốc khoảng cách chuẩn khi thi mạng tại Đài Loan: LAN <= 2 km (trong cùng tòa nhà/khuôn viên).",
        "vi": "Mốc khoảng cách chuẩn khi thi mạng tại Đài Loan: LAN <= 2 km (trong cùng tòa nhà/khuôn viên)."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 1: Phân loại mạng theo quy mô (PAN / LAN / MAN / WAN)",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 1: Phân loại mạng theo quy mô (PAN / LAN / MAN / WAN)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q011",
      "chapter": "ch01",
      "no": 11,
      "question": {
        "zh": "下列何者不是環狀網路的缺點？",
        "vi": "下列何者不是環狀網路的缺點？"
      },
      "options": [
        {
          "key": "A",
          "zh": "環狀網路的軟硬體設備成本較高",
          "vi": "環狀網路的軟硬體設備成本較高"
        },
        {
          "key": "B",
          "zh": "不會有訊號碰撞的問題",
          "vi": "不會有訊號碰撞的問題"
        },
        {
          "key": "C",
          "zh": "任一線路或節點故障，則整個網路便會癱瘓",
          "vi": "任一線路或節點故障，則整個網路便會癱瘓"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Chi phí phần cứng/phần mềm cao (軟硬體設備成本較高) được liệt kê đúng là nhược điểm của mạng Ring ở trang 1-22.",
          "vi": "Chi phí phần cứng/phần mềm cao (軟硬體設備成本較高) được liệt kê đúng là nhược điểm của mạng Ring ở trang 1-22."
        },
        "B": {
          "zh": "Theo trang 1-22, mạng Vòng (環狀網路 / Ring Topology) dùng cơ chế thẻ bài (Token) luân chuyển tuần tự nên \"không xảy ra vấn đề xung đột tín hiệu\" (不會有訊號碰撞的問題) — đây là ƯU điểm của mạng Ring, không phải nhược điểm.",
          "vi": "Theo trang 1-22, mạng Vòng (環狀網路 / Ring Topology) dùng cơ chế thẻ bài (Token) luân chuyển tuần tự nên \"không xảy ra vấn đề xung đột tín hiệu\" (不會有訊號碰撞的問題) — đây là ƯU điểm của mạng Ring, không phải nhược điểm."
        },
        "C": {
          "zh": "Hỏng bất kỳ tuyến cáp hay nút nào làm tê liệt toàn mạng (任一線路或節點故障，則整個網路便會癱瘓) được liệt kê đúng là nhược điểm của mạng Ring ở trang 1-22.",
          "vi": "Hỏng bất kỳ tuyến cáp hay nút nào làm tê liệt toàn mạng (任一線路或節點故障，則整個網路便會癱瘓) được liệt kê đúng là nhược điểm của mạng Ring ở trang 1-22."
        }
      },
      "tip": {
        "zh": "Đọc kỹ câu hỏi phủ định \"不是...缺點\" (không phải nhược điểm) = tìm ƯU điểm của mạng Ring (Token → không xung đột).",
        "vi": "Đọc kỹ câu hỏi phủ định \"不是...缺點\" (không phải nhược điểm) = tìm ƯU điểm của mạng Ring (Token → không xung đột)."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 7: Ưu và nhược điểm của mạng Vòng (Ring Topology)",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 7: Ưu và nhược điểm của mạng Vòng (Ring Topology)"
      },
      "needsReview": true,
      "reviewNote": {
        "zh": "Ghi chú lỗi in ấn bản gốc: trang 1-29 chỉ in 3 lựa chọn (1)–(3), thiếu lựa chọn (4); không ảnh hưởng đến đáp án B.",
        "vi": "Ghi chú lỗi in ấn bản gốc: trang 1-29 chỉ in 3 lựa chọn (1)–(3), thiếu lựa chọn (4); không ảnh hưởng đến đáp án B."
      },
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q012",
      "chapter": "ch01",
      "no": 12,
      "question": {
        "zh": "以下關於網路的敘述，何者為是？",
        "vi": "以下關於網路的敘述，何者為是？"
      },
      "options": [
        {
          "key": "A",
          "zh": "依網路規模大小區分，區域 < 廣域 < 都會",
          "vi": "依網路規模大小區分，區域 < 廣域 < 都會"
        },
        {
          "key": "B",
          "zh": "區域網路和廣域網路沒有明顯的界定，因此有些人在分類時會忽略廣域網路，只分為區域網路和都會網路兩類",
          "vi": "區域網路和廣域網路沒有明顯的界定，因此有些人在分類時會忽略廣域網路，只分為區域網路和都會網路兩類"
        },
        {
          "key": "C",
          "zh": "都會網路為規模最大的網路，可跨越城市連結",
          "vi": "都會網路為規模最大的網路，可跨越城市連結"
        },
        {
          "key": "D",
          "zh": "區域網路因範圍小、設備便宜，個人也能夠負擔建構的費用",
          "vi": "區域網路因範圍小、設備便宜，個人也能夠負擔建構的費用"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Sai thứ tự quy mô: đúng phải là 區域 (LAN) < 都會 (MAN) < 廣域 (WAN).",
          "vi": "Sai thứ tự quy mô: đúng phải là 區域 (LAN) < 都會 (MAN) < 廣域 (WAN)."
        },
        "B": {
          "zh": "Sai vì khi giản lược phân loại người ta có thể bỏ qua MAN, chứ không bao giờ bỏ qua WAN (廣域網路) là loại mạng liên quốc gia/châu lục.",
          "vi": "Sai vì khi giản lược phân loại người ta có thể bỏ qua MAN, chứ không bao giờ bỏ qua WAN (廣域網路) là loại mạng liên quốc gia/châu lục."
        },
        "C": {
          "zh": "Sai vì mạng quy mô lớn nhất vượt ranh giới thành phố/quốc gia là 廣域網路 (WAN) / Internet, không phải 都會網路 (MAN).",
          "vi": "Sai vì mạng quy mô lớn nhất vượt ranh giới thành phố/quốc gia là 廣域網路 (WAN) / Internet, không phải 都會網路 (MAN)."
        },
        "D": {
          "zh": "Mạng cục bộ (區域網路 / LAN) có phạm vi nhỏ (trong tầng lầu hoặc tòa nhà) và chi phí thiết bị như Switch, dây mạng, WiFi Router rất rẻ nên cá nhân hoàn toàn đủ khả năng tự xây dựng.",
          "vi": "Mạng cục bộ (區域網路 / LAN) có phạm vi nhỏ (trong tầng lầu hoặc tòa nhà) và chi phí thiết bị như Switch, dây mạng, WiFi Router rất rẻ nên cá nhân hoàn toàn đủ khả năng tự xây dựng."
        }
      },
      "tip": {
        "zh": "Nhớ đúng thứ tự quy mô: PAN < LAN < MAN < WAN < Internet.",
        "vi": "Nhớ đúng thứ tự quy mô: PAN < LAN < MAN < WAN < Internet."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 1: Phân loại mạng theo quy mô",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 1: Phân loại mạng theo quy mô"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q013",
      "chapter": "ch01",
      "no": 13,
      "question": {
        "zh": "下列關於 DoD 網路模型的敘述，何者為是？",
        "vi": "下列關於 DoD 網路模型的敘述，何者為是？"
      },
      "options": [
        {
          "key": "A",
          "zh": "DoD 網路模型共分為七層",
          "vi": "DoD 網路模型共分為七層"
        },
        {
          "key": "B",
          "zh": "DoD 網路模型和 OSI 網路模型有各自的架構，但仍能互相對應",
          "vi": "DoD 網路模型和 OSI 網路模型有各自的架構，但仍能互相對應"
        },
        {
          "key": "C",
          "zh": "通訊雙方可從網路模型中各自挑選協定，就可以順利溝通",
          "vi": "通訊雙方可從網路模型中各自挑選協定，就可以順利溝通"
        },
        {
          "key": "D",
          "zh": "DoD 模型的傳輸層中，最具代表性的是 IP 通訊協定",
          "vi": "DoD 模型的傳輸層中，最具代表性的是 IP 通訊協定"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Sai vì mô hình DoD chỉ có 4 tầng; mô hình có 7 tầng là OSI.",
          "vi": "Sai vì mô hình DoD chỉ có 4 tầng; mô hình có 7 tầng là OSI."
        },
        "B": {
          "zh": "Nguyên văn trang 1-17 ghi rõ: \"雖然 DoD 模型與 OSI 模型各有自己的架構，但是大體上兩者仍能互相對應\" (Tuy mô hình DoD và OSI có kiến trúc riêng nhưng nhìn chung vẫn có thể đối chiếu tương ứng với nhau).",
          "vi": "Nguyên văn trang 1-17 ghi rõ: \"雖然 DoD 模型與 OSI 模型各有自己的架構，但是大體上兩者仍能互相對應\" (Tuy mô hình DoD và OSI có kiến trúc riêng nhưng nhìn chung vẫn có thể đối chiếu tương ứng với nhau)."
        },
        "C": {
          "zh": "Sai vì hai bên giao tiếp ngang hàng (對等交談) phải sử dụng CÙNG giao thức tương thích ở mỗi tầng, không thể mỗi bên tự chọn tùy ý khác nhau.",
          "vi": "Sai vì hai bên giao tiếp ngang hàng (對等交談) phải sử dụng CÙNG giao thức tương thích ở mỗi tầng, không thể mỗi bên tự chọn tùy ý khác nhau."
        },
        "D": {
          "zh": "Sai vì IP là giao thức tiêu biểu của Tầng mạng (網路層); ở Tầng truyền tải (傳輸層) của DoD tiêu biểu là TCP và UDP.",
          "vi": "Sai vì IP là giao thức tiêu biểu của Tầng mạng (網路層); ở Tầng truyền tải (傳輸層) của DoD tiêu biểu là TCP và UDP."
        }
      },
      "tip": {
        "zh": "DoD = 4 tầng (đối chiếu được với OSI 7 tầng); IP ở Tầng mạng, TCP/UDP ở Tầng truyền tải.",
        "vi": "DoD = 4 tầng (đối chiếu được với OSI 7 tầng); IP ở Tầng mạng, TCP/UDP ở Tầng truyền tải."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 4: Đối chiếu mô hình OSI và DoD",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 4: Đối chiếu mô hình OSI và DoD"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q014",
      "chapter": "ch01",
      "no": 14,
      "question": {
        "zh": "下列何者不屬於 DoD 模型的優點？",
        "vi": "下列何者不屬於 DoD 模型的優點？"
      },
      "options": [
        {
          "key": "A",
          "zh": "對等交談",
          "vi": "對等交談"
        },
        {
          "key": "B",
          "zh": "分工合作",
          "vi": "分工合作"
        },
        {
          "key": "C",
          "zh": "加速傳遞",
          "vi": "加速傳遞"
        },
        {
          "key": "D",
          "zh": "逐層處理",
          "vi": "逐層處理"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "對等交談 (giao tiếp ngang hàng giữa cùng tầng N) là một trong 3 ưu điểm chính được nêu trong sách.",
          "vi": "對等交談 (giao tiếp ngang hàng giữa cùng tầng N) là một trong 3 ưu điểm chính được nêu trong sách."
        },
        "B": {
          "zh": "分工合作 (phân công hợp tác, trách nhiệm rõ ràng) là một trong 3 ưu điểm chính được nêu trong sách.",
          "vi": "分工合作 (phân công hợp tác, trách nhiệm rõ ràng) là một trong 3 ưu điểm chính được nêu trong sách."
        },
        "C": {
          "zh": "Theo trang 1-14, 1-15 và mục 8 trang 1-27, ba ưu điểm của kiến trúc phân tầng DoD là: 分工合作，責任明確 (phân công hợp tác rõ ràng), 對等交談 (giao tiếp ngang hàng) và 逐層處理，層層負責 (xử lý tuần tự từng tầng). Phân tầng giúp dễ bảo trì và mở rộng chứ KHÔNG giúp \"tăng tốc truyền tải\" (加速傳遞), thậm chí còn thêm chi phí đóng gói Header.",
          "vi": "Theo trang 1-14, 1-15 và mục 8 trang 1-27, ba ưu điểm của kiến trúc phân tầng DoD là: 分工合作，責任明確 (phân công hợp tác rõ ràng), 對等交談 (giao tiếp ngang hàng) và 逐層處理，層層負責 (xử lý tuần tự từng tầng). Phân tầng giúp dễ bảo trì và mở rộng chứ KHÔNG giúp \"tăng tốc truyền tải\" (加速傳遞), thậm chí còn thêm chi phí đóng gói Header."
        },
        "D": {
          "zh": "逐層處理 (xử lý tuần tự từng tầng, tầng nào lo việc tầng đó) là một trong 3 ưu điểm chính được nêu trong sách.",
          "vi": "逐層處理 (xử lý tuần tự từng tầng, tầng nào lo việc tầng đó) là một trong 3 ưu điểm chính được nêu trong sách."
        }
      },
      "tip": {
        "zh": "Nhớ đúng 3 ưu điểm phân tầng trong 重點整理 mục 8: 分工合作 + 對等交談 + 逐層處理; \"tăng tốc truyền\" luôn là đáp án bẫy sai.",
        "vi": "Nhớ đúng 3 ưu điểm phân tầng trong 重點整理 mục 8: 分工合作 + 對等交談 + 逐層處理; \"tăng tốc truyền\" luôn là đáp án bẫy sai."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 3: Ba ưu điểm của kiến trúc phân tầng",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 3: Ba ưu điểm của kiến trúc phân tầng"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q015",
      "chapter": "ch01",
      "no": 15,
      "question": {
        "zh": "在 DoD 模型中下列何者不屬於傳輸層的工作？",
        "vi": "在 DoD 模型中下列何者不屬於傳輸層的工作？"
      },
      "options": [
        {
          "key": "A",
          "zh": "控制資料流量",
          "vi": "控制資料流量"
        },
        {
          "key": "B",
          "zh": "偵錯與錯誤處理",
          "vi": "偵錯與錯誤處理"
        },
        {
          "key": "C",
          "zh": "切割資料並編定序號",
          "vi": "切割資料並編定序號"
        },
        {
          "key": "D",
          "zh": "選擇傳送路徑",
          "vi": "選擇傳送路徑"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "控制資料流量 (Flow/Congestion Control) là nhiệm vụ thứ 2 của Tầng truyền tải.",
          "vi": "控制資料流量 (Flow/Congestion Control) là nhiệm vụ thứ 2 của Tầng truyền tải."
        },
        "B": {
          "zh": "偵錯與錯誤處理 (Error Detection & Handling trên toàn tuyến) là nhiệm vụ thứ 3 của Tầng truyền tải.",
          "vi": "偵錯與錯誤處理 (Error Detection & Handling trên toàn tuyến) là nhiệm vụ thứ 3 của Tầng truyền tải."
        },
        "C": {
          "zh": "切割資料並編定序號 (Segmentation & Sequencing) là nhiệm vụ thứ 1 của Tầng truyền tải.",
          "vi": "切割資料並編定序號 (Segmentation & Sequencing) là nhiệm vụ thứ 1 của Tầng truyền tải."
        },
        "D": {
          "zh": "Theo trang 1-10 và 1-11: Tầng truyền tải (傳輸層 / Transport Layer) có đúng 3 việc là cắt dữ liệu & đánh số thứ tự (切割資料並編定序號), điều khiển lưu lượng (控制資料流量) và phát hiện/xử lý lỗi (偵錯與錯誤處理). Việc \"chọn đường truyền\" (選擇傳送路徑 / Routing) thuộc về Tầng mạng (網路層 / Network Layer).",
          "vi": "Theo trang 1-10 và 1-11: Tầng truyền tải (傳輸層 / Transport Layer) có đúng 3 việc là cắt dữ liệu & đánh số thứ tự (切割資料並編定序號), điều khiển lưu lượng (控制資料流量) và phát hiện/xử lý lỗi (偵錯與錯誤處理). Việc \"chọn đường truyền\" (選擇傳送路徑 / Routing) thuộc về Tầng mạng (網路層 / Network Layer)."
        }
      },
      "tip": {
        "zh": "Tầng mạng = 2 việc (Định địa chỉ + Chọn đường); Tầng truyền tải = 3 việc (Cắt & đánh số + Điều khiển lưu lượng + Xử lý lỗi).",
        "vi": "Tầng mạng = 2 việc (Định địa chỉ + Chọn đường); Tầng truyền tải = 3 việc (Cắt & đánh số + Điều khiển lưu lượng + Xử lý lỗi)."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 2: Nhiệm vụ của Tầng mạng và Tầng truyền tải trong mô hình DoD",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 2: Nhiệm vụ của Tầng mạng và Tầng truyền tải trong mô hình DoD"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q016",
      "chapter": "ch01",
      "no": 16,
      "question": {
        "zh": "TCP/UDP 協定屬於 OSI 模型的哪一層？",
        "vi": "TCP/UDP 協定屬於 OSI 模型的哪一層？"
      },
      "options": [
        {
          "key": "A",
          "zh": "網路層",
          "vi": "網路層"
        },
        {
          "key": "B",
          "zh": "應用層",
          "vi": "應用層"
        },
        {
          "key": "C",
          "zh": "鏈結層",
          "vi": "鏈結層"
        },
        {
          "key": "D",
          "zh": "傳輸層",
          "vi": "傳輸層"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "網路層 (Network Layer) chứa IP, ARP, OSPF, ICMP — không chứa TCP/UDP.",
          "vi": "網路層 (Network Layer) chứa IP, ARP, OSPF, ICMP — không chứa TCP/UDP."
        },
        "B": {
          "zh": "應用層 (Application Layer) chứa HTTP, FTP, SMTP, POP3, Telnet.",
          "vi": "應用層 (Application Layer) chứa HTTP, FTP, SMTP, POP3, Telnet."
        },
        "C": {
          "zh": "鏈結層 (Data Link Layer) chứa các chuẩn LLC, MAC.",
          "vi": "鏈結層 (Data Link Layer) chứa các chuẩn LLC, MAC."
        },
        "D": {
          "zh": "Theo trang 1-11 và hình 1-13 trang 1-17, cả hai giao thức TCP và UDP đều nằm ở Tầng truyền tải (傳輸層 / Transport Layer) trong cả mô hình DoD lẫn mô hình OSI (vì hai tầng này tương ứng 1-1 giữa DoD và OSI).",
          "vi": "Theo trang 1-11 và hình 1-13 trang 1-17, cả hai giao thức TCP và UDP đều nằm ở Tầng truyền tải (傳輸層 / Transport Layer) trong cả mô hình DoD lẫn mô hình OSI (vì hai tầng này tương ứng 1-1 giữa DoD và OSI)."
        }
      },
      "tip": {
        "zh": "Cứ thấy TCP hoặc UDP là chọn ngay 傳輸層 (Transport Layer), bất kể đề hỏi theo DoD hay OSI.",
        "vi": "Cứ thấy TCP hoặc UDP là chọn ngay 傳輸層 (Transport Layer), bất kể đề hỏi theo DoD hay OSI."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 2 & 4: Giao thức TCP/UDP ở Tầng truyền tải",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 2 & 4: Giao thức TCP/UDP ở Tầng truyền tải"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q017",
      "chapter": "ch01",
      "no": 17,
      "question": {
        "zh": "下列何者不是網際網路所使用的協定？",
        "vi": "下列何者不是網際網路所使用的協定？"
      },
      "options": [
        {
          "key": "A",
          "zh": "TCP",
          "vi": "TCP"
        },
        {
          "key": "B",
          "zh": "SMTP",
          "vi": "SMTP"
        },
        {
          "key": "C",
          "zh": "POP3",
          "vi": "POP3"
        },
        {
          "key": "D",
          "zh": "APP",
          "vi": "APP"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "TCP (Transmission Control Protocol) là giao thức cốt lõi ở Tầng truyền tải của Internet.",
          "vi": "TCP (Transmission Control Protocol) là giao thức cốt lõi ở Tầng truyền tải của Internet."
        },
        "B": {
          "zh": "SMTP (Simple Mail Transfer Protocol) là giao thức gửi email ở Tầng ứng dụng của Internet.",
          "vi": "SMTP (Simple Mail Transfer Protocol) là giao thức gửi email ở Tầng ứng dụng của Internet."
        },
        "C": {
          "zh": "POP3 (Post Office Protocol v3) là giao thức nhận email ở Tầng ứng dụng của Internet.",
          "vi": "POP3 (Post Office Protocol v3) là giao thức nhận email ở Tầng ứng dụng của Internet."
        },
        "D": {
          "zh": "TCP (giao thức truyền tải), SMTP (giao thức gửi thư điện tử) và POP3 (giao thức nhận thư điện tử) đều là các giao thức tiêu chuẩn của Internet trong bộ TCP/IP. Còn \"APP\" là viết tắt của Application (ứng dụng / phần mềm ứng dụng), không phải tên giao thức mạng (đừng nhầm với ARP là Address Resolution Protocol).",
          "vi": "TCP (giao thức truyền tải), SMTP (giao thức gửi thư điện tử) và POP3 (giao thức nhận thư điện tử) đều là các giao thức tiêu chuẩn của Internet trong bộ TCP/IP. Còn \"APP\" là viết tắt của Application (ứng dụng / phần mềm ứng dụng), không phải tên giao thức mạng (đừng nhầm với ARP là Address Resolution Protocol)."
        }
      },
      "tip": {
        "zh": "Cẩn thận bẫy chữ cái gần giống: ARP (có thật, ở Tầng mạng) vs APP (Application – không phải giao thức).",
        "vi": "Cẩn thận bẫy chữ cái gần giống: ARP (có thật, ở Tầng mạng) vs APP (Application – không phải giao thức)."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 2: Bộ giao thức TCP/IP",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 2: Bộ giao thức TCP/IP"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q018",
      "chapter": "ch01",
      "no": 18,
      "question": {
        "zh": "TCP/IP 協定組合的規格散見於何種文件？",
        "vi": "TCP/IP 協定組合的規格散見於何種文件？"
      },
      "options": [
        {
          "key": "A",
          "zh": "RFC",
          "vi": "RFC"
        },
        {
          "key": "B",
          "zh": "OSI",
          "vi": "OSI"
        },
        {
          "key": "C",
          "zh": "IEEE",
          "vi": "IEEE"
        },
        {
          "key": "D",
          "zh": "IETF",
          "vi": "IETF"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Các đặc tả kỹ thuật của bộ giao thức TCP/IP được xuất bản và lưu hành rộng rãi dưới dạng tài liệu RFC (Request for Comments). Đề hỏi \"loại tài liệu nào\" (何種文件) nên đáp án chính xác là RFC.",
          "vi": "Các đặc tả kỹ thuật của bộ giao thức TCP/IP được xuất bản và lưu hành rộng rãi dưới dạng tài liệu RFC (Request for Comments). Đề hỏi \"loại tài liệu nào\" (何種文件) nên đáp án chính xác là RFC."
        },
        "B": {
          "zh": "OSI là mô hình tham chiếu mạng 7 tầng do ISO phát hành, không phải tên tài liệu đặc tả của TCP/IP.",
          "vi": "OSI là mô hình tham chiếu mạng 7 tầng do ISO phát hành, không phải tên tài liệu đặc tả của TCP/IP."
        },
        "C": {
          "zh": "IEEE là tổ chức tiêu chuẩn kỹ thuật điện – điện tử (nổi tiếng với chuẩn LAN/Wi-Fi như IEEE 802.3, 802.11), không phải tên loại tài liệu đặc tả TCP/IP.",
          "vi": "IEEE là tổ chức tiêu chuẩn kỹ thuật điện – điện tử (nổi tiếng với chuẩn LAN/Wi-Fi như IEEE 802.3, 802.11), không phải tên loại tài liệu đặc tả TCP/IP."
        },
        "D": {
          "zh": "IETF (Internet Engineering Task Force) là tổ chức chuyên trách phát triển và ban hành tiêu chuẩn Internet, không phải tên \"loại tài liệu\" (RFC mới là tên văn bản/tài liệu).",
          "vi": "IETF (Internet Engineering Task Force) là tổ chức chuyên trách phát triển và ban hành tiêu chuẩn Internet, không phải tên \"loại tài liệu\" (RFC mới là tên văn bản/tài liệu)."
        }
      },
      "tip": {
        "zh": "Phân biệt tổ chức và tài liệu: IETF là tổ chức ban hành, còn RFC (Request for Comments) mới là tên loại tài liệu đặc tả TCP/IP.",
        "vi": "Phân biệt tổ chức và tài liệu: IETF là tổ chức ban hành, còn RFC (Request for Comments) mới là tên loại tài liệu đặc tả TCP/IP."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 2: Bộ giao thức TCP/IP và tài liệu RFC",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 2: Bộ giao thức TCP/IP và tài liệu RFC"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q019",
      "chapter": "ch01",
      "no": 19,
      "question": {
        "zh": "個人透過手機的藍牙連線到筆記型電腦，這算是建立何種網路？",
        "vi": "個人透過手機的藍牙連線到筆記型電腦，這算是建立何種網路？"
      },
      "options": [
        {
          "key": "A",
          "zh": "LAN",
          "vi": "LAN"
        },
        {
          "key": "B",
          "zh": "PAN",
          "vi": "PAN"
        },
        {
          "key": "C",
          "zh": "MAN",
          "vi": "MAN"
        },
        {
          "key": "D",
          "zh": "WAN",
          "vi": "WAN"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "LAN (Mạng cục bộ) thường phủ phạm vi một tầng lầu, một tòa nhà hoặc khuôn viên (tới ~2 km).",
          "vi": "LAN (Mạng cục bộ) thường phủ phạm vi một tầng lầu, một tòa nhà hoặc khuôn viên (tới ~2 km)."
        },
        "B": {
          "zh": "Kết nối Bluetooth giữa các thiết bị cá nhân ở cự ly rất ngắn (như điện thoại và máy tính xách tay của một người dùng) thuộc loại Mạng cá nhân (PAN – Personal Area Network).",
          "vi": "Kết nối Bluetooth giữa các thiết bị cá nhân ở cự ly rất ngắn (như điện thoại và máy tính xách tay của một người dùng) thuộc loại Mạng cá nhân (PAN – Personal Area Network)."
        },
        "C": {
          "zh": "MAN (Mạng đô thị) phủ phạm vi một thành phố.",
          "vi": "MAN (Mạng đô thị) phủ phạm vi một thành phố."
        },
        "D": {
          "zh": "WAN (Mạng diện rộng) phủ phạm vi liên thành phố, quốc gia hoặc châu lục.",
          "vi": "WAN (Mạng diện rộng) phủ phạm vi liên thành phố, quốc gia hoặc châu lục."
        }
      },
      "tip": {
        "zh": "Bluetooth / thiết bị đeo / kết nối thiết bị cá nhân tầm ngắn = PAN (Personal Area Network).",
        "vi": "Bluetooth / thiết bị đeo / kết nối thiết bị cá nhân tầm ngắn = PAN (Personal Area Network)."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 1: Phân loại mạng theo quy mô (PAN)",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 1: Phân loại mạng theo quy mô (PAN)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q020",
      "chapter": "ch01",
      "no": 20,
      "question": {
        "zh": "關於 SDN，下列敘述何者錯誤？",
        "vi": "關於 SDN，下列敘述何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "改變網路架構時比較有彈性",
          "vi": "改變網路架構時比較有彈性"
        },
        {
          "key": "B",
          "zh": "可以用軟體模擬所有功能，所以毋須購買硬體設備",
          "vi": "可以用軟體模擬所有功能，所以毋須購買硬體設備"
        },
        {
          "key": "C",
          "zh": "透過 SDN 控制器來控制所有網路裝置",
          "vi": "透過 SDN 控制器來控制所有網路裝置"
        },
        {
          "key": "D",
          "zh": "可以應用在大型企業的網路",
          "vi": "可以應用在大型企業的網路"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng: SDN cho phép cấu hình linh hoạt kiến trúc mạng bằng phần mềm mà không cần đi lại dây cáp phần cứng.",
          "vi": "Đúng: SDN cho phép cấu hình linh hoạt kiến trúc mạng bằng phần mềm mà không cần đi lại dây cáp phần cứng."
        },
        "B": {
          "zh": "Đề hỏi phát biểu SAI về SDN (trang 1-25–1-26). SDN tách phần điều khiển lên SDN Controller bằng phần mềm, còn các thiết bị mạng phần cứng ở tầng dữ liệu (資料層) vẫn phải có để trực tiếp chuyển tiếp gói tin — sách thậm chí nhấn mạnh thiết bị hỗ trợ SDN giá vẫn cao, hoàn toàn không phải \"không cần mua thiết bị phần cứng\".",
          "vi": "Đề hỏi phát biểu SAI về SDN (trang 1-25–1-26). SDN tách phần điều khiển lên SDN Controller bằng phần mềm, còn các thiết bị mạng phần cứng ở tầng dữ liệu (資料層) vẫn phải có để trực tiếp chuyển tiếp gói tin — sách thậm chí nhấn mạnh thiết bị hỗ trợ SDN giá vẫn cao, hoàn toàn không phải \"không cần mua thiết bị phần cứng\"."
        },
        "C": {
          "zh": "Đúng: điểm đột phá của SDN là dùng SDN Controller điều khiển tập trung mọi thiết bị mạng qua chuẩn chung.",
          "vi": "Đúng: điểm đột phá của SDN là dùng SDN Controller điều khiển tập trung mọi thiết bị mạng qua chuẩn chung."
        },
        "D": {
          "zh": "Đúng: SDN phù hợp và đang được ứng dụng tại các trung tâm dữ liệu lớn, phòng máy đám mây và mạng doanh nghiệp lớn.",
          "vi": "Đúng: SDN phù hợp và đang được ứng dụng tại các trung tâm dữ liệu lớn, phòng máy đám mây và mạng doanh nghiệp lớn."
        }
      },
      "tip": {
        "zh": "SDN = điều khiển phần mềm + vẫn cần thiết bị phần cứng chuyển gói tin (KHÔNG phải ảo hóa bỏ hết phần cứng).",
        "vi": "SDN = điều khiển phần mềm + vẫn cần thiết bị phần cứng chuyển gói tin (KHÔNG phải ảo hóa bỏ hết phần cứng)."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 8: Mạng định nghĩa bằng phần mềm (SDN)",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 8: Mạng định nghĩa bằng phần mềm (SDN)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q021",
      "chapter": "ch01",
      "no": 21,
      "question": {
        "zh": "第 ② 步驟執行什麼工作？",
        "vi": "第 ② 步驟執行什麼工作？"
      },
      "options": [
        {
          "key": "A",
          "zh": "分割資料",
          "vi": "分割資料"
        },
        {
          "key": "B",
          "zh": "加上「目的地是伺服器 Y」的表頭",
          "vi": "加上「目的地是伺服器 Y」的表頭"
        },
        {
          "key": "C",
          "zh": "建立連線",
          "vi": "建立連線"
        },
        {
          "key": "D",
          "zh": "加密",
          "vi": "加密"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Trong sơ đồ trang 1-30 (và giải thích bước 2 trang 1-13), mũi tên ② đi từ Tầng truyền tải (傳輸層) xuống Tầng mạng (網路層) trên máy tính X. Tại bước này, tầng truyền tải thực hiện cắt dữ liệu (分割資料) và gắn Header của tầng truyền tải trước khi chuyển xuống tầng mạng.",
          "vi": "Trong sơ đồ trang 1-30 (và giải thích bước 2 trang 1-13), mũi tên ② đi từ Tầng truyền tải (傳輸層) xuống Tầng mạng (網路層) trên máy tính X. Tại bước này, tầng truyền tải thực hiện cắt dữ liệu (分割資料) và gắn Header của tầng truyền tải trước khi chuyển xuống tầng mạng."
        },
        "B": {
          "zh": "Gắn Header ghi chú \"目的地是伺服器 Y\" (đích là máy chủ Y) là việc của Tầng mạng ở bước ③, không phải bước ②.",
          "vi": "Gắn Header ghi chú \"目的地是伺服器 Y\" (đích là máy chủ Y) là việc của Tầng mạng ở bước ③, không phải bước ②."
        },
        "C": {
          "zh": "Thiết lập phiên/kết nối trước khi truyền không phải bước được mô tả tại mũi tên ② trong hình 1-11.",
          "vi": "Thiết lập phiên/kết nối trước khi truyền không phải bước được mô tả tại mũi tên ② trong hình 1-11."
        },
        "D": {
          "zh": "Mã hóa (加密) là chức năng tầng trình diễn/ứng dụng, không phải thao tác ở mũi tên ②.",
          "vi": "Mã hóa (加密) là chức năng tầng trình diễn/ứng dụng, không phải thao tác ở mũi tên ②."
        }
      },
      "tip": {
        "zh": "Đối chiếu vị trí mũi tên trên hình: ① (App→Transport), ② (Transport→Network = cắt dữ liệu), ③ (Network→Link), ④ (Link X→Router A).",
        "vi": "Đối chiếu vị trí mũi tên trên hình: ① (App→Transport), ② (Transport→Network = cắt dữ liệu), ③ (Network→Link), ④ (Link X→Router A)."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 3: Quy trình 10 bước truyền dữ liệu (Hình 1-11)",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 3: Quy trình 10 bước truyền dữ liệu (Hình 1-11)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q022",
      "chapter": "ch01",
      "no": 22,
      "question": {
        "zh": "第 ③ 步驟執行什麼工作？",
        "vi": "第 ③ 步驟執行什麼工作？"
      },
      "options": [
        {
          "key": "A",
          "zh": "分割資料",
          "vi": "分割資料"
        },
        {
          "key": "B",
          "zh": "加上「目的地是伺服器 Y」的表頭",
          "vi": "加上「目的地是伺服器 Y」的表頭"
        },
        {
          "key": "C",
          "zh": "建立連線",
          "vi": "建立連線"
        },
        {
          "key": "D",
          "zh": "加密",
          "vi": "加密"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Cắt dữ liệu (分割資料) là việc của Tầng truyền tải ở bước ②.",
          "vi": "Cắt dữ liệu (分割資料) là việc của Tầng truyền tải ở bước ②."
        },
        "B": {
          "zh": "Mũi tên ③ trên sơ đồ đi từ Tầng mạng (網路層) xuống Tầng liên kết (連結層) tại máy tính X. Theo bước 3 trang 1-13, tầng mạng gắn thêm Header ghi chú \"目的地是 Y\" (加上「目的地是伺服器 Y」的表頭), xác định đường đi qua Router A rồi đưa xuống tầng liên kết.",
          "vi": "Mũi tên ③ trên sơ đồ đi từ Tầng mạng (網路層) xuống Tầng liên kết (連結層) tại máy tính X. Theo bước 3 trang 1-13, tầng mạng gắn thêm Header ghi chú \"目的地是 Y\" (加上「目的地是伺服器 Y」的表頭), xác định đường đi qua Router A rồi đưa xuống tầng liên kết."
        },
        "C": {
          "zh": "Thiết lập kết nối (建立連線) không phải thao tác của Tầng mạng tại bước ③.",
          "vi": "Thiết lập kết nối (建立連線) không phải thao tác của Tầng mạng tại bước ③."
        },
        "D": {
          "zh": "Mã hóa (加密) không thực hiện tại Tầng mạng ở bước ③.",
          "vi": "Mã hóa (加密) không thực hiện tại Tầng mạng ở bước ③."
        }
      },
      "tip": {
        "zh": "Tầng mạng giữ địa chỉ đích cuối cùng (Server Y), nên mũi tên ③ từ Tầng mạng đi xuống là gắn Header \"đích đến là máy chủ Y\".",
        "vi": "Tầng mạng giữ địa chỉ đích cuối cùng (Server Y), nên mũi tên ③ từ Tầng mạng đi xuống là gắn Header \"đích đến là máy chủ Y\"."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 3: Quy trình 10 bước truyền dữ liệu (Hình 1-11)",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 3: Quy trình 10 bước truyền dữ liệu (Hình 1-11)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q023",
      "chapter": "ch01",
      "no": 23,
      "question": {
        "zh": "第 ④ 步驟執行什麼工作？",
        "vi": "第 ④ 步驟執行什麼工作？"
      },
      "options": [
        {
          "key": "A",
          "zh": "重新建立連線",
          "vi": "重新建立連線"
        },
        {
          "key": "B",
          "zh": "加上「下一站是路由器 A」的表頭",
          "vi": "加上「下一站是路由器 A」的表頭"
        },
        {
          "key": "C",
          "zh": "送往連結層",
          "vi": "送往連結層"
        },
        {
          "key": "D",
          "zh": "加密",
          "vi": "加密"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Tầng liên kết tại bước ④ không thực hiện \"thiết lập lại kết nối\" (重新建立連線).",
          "vi": "Tầng liên kết tại bước ④ không thực hiện \"thiết lập lại kết nối\" (重新建立連線)."
        },
        "B": {
          "zh": "Mũi tên ④ trên sơ đồ đi từ Tầng liên kết (連結層) của máy X qua dây cáp sang Tầng liên kết của Router A. Theo bước 4 trang 1-13, tầng liên kết gắn thêm Header chỉ định trạm kế tiếp là Router A (加上「下一站是路由器 A」的表頭) rồi truyền qua cáp đến Router A.",
          "vi": "Mũi tên ④ trên sơ đồ đi từ Tầng liên kết (連結層) của máy X qua dây cáp sang Tầng liên kết của Router A. Theo bước 4 trang 1-13, tầng liên kết gắn thêm Header chỉ định trạm kế tiếp là Router A (加上「下一站是路由器 A」的表頭) rồi truyền qua cáp đến Router A."
        },
        "C": {
          "zh": "Đưa xuống tầng liên kết (送往連結層) là hành động ở bước ③ (từ tầng mạng xuống tầng liên kết), còn bước ④ là từ tầng liên kết truyền sang Router A.",
          "vi": "Đưa xuống tầng liên kết (送往連結層) là hành động ở bước ③ (từ tầng mạng xuống tầng liên kết), còn bước ④ là từ tầng liên kết truyền sang Router A."
        },
        "D": {
          "zh": "Mã hóa (加密) không phải việc của tầng liên kết tại bước ④.",
          "vi": "Mã hóa (加密) không phải việc của tầng liên kết tại bước ④."
        }
      },
      "tip": {
        "zh": "Phân biệt Header Tầng mạng (đích cuối: Server Y) và Header Tầng liên kết (chặng kế tiếp/hop-by-hop: Router A).",
        "vi": "Phân biệt Header Tầng mạng (đích cuối: Server Y) và Header Tầng liên kết (chặng kế tiếp/hop-by-hop: Router A)."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 3: Quy trình 10 bước truyền dữ liệu (Hình 1-11)",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 3: Quy trình 10 bước truyền dữ liệu (Hình 1-11)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q024",
      "chapter": "ch01",
      "no": 24,
      "question": {
        "zh": "第 ⑨ 步驟執行什麼工作？",
        "vi": "第 ⑨ 步驟執行什麼工作？"
      },
      "options": [
        {
          "key": "A",
          "zh": "分割資料",
          "vi": "分割資料"
        },
        {
          "key": "B",
          "zh": "加上「目的地是伺服器 Y」的表頭",
          "vi": "加上「目的地是伺服器 Y」的表頭"
        },
        {
          "key": "C",
          "zh": "建立連線",
          "vi": "建立連線"
        },
        {
          "key": "D",
          "zh": "去除網路層表頭，送往傳輸層",
          "vi": "去除網路層表頭，送往傳輸層"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Cắt dữ liệu (分割資料) diễn ra ở phía máy gửi (bước ②), còn bên nhận thực hiện ghép lại.",
          "vi": "Cắt dữ liệu (分割資料) diễn ra ở phía máy gửi (bước ②), còn bên nhận thực hiện ghép lại."
        },
        "B": {
          "zh": "Gắn Header đích Y là việc ở phía gửi (bước ③); phía nhận ở bước ⑨ phải GỠ Header ra.",
          "vi": "Gắn Header đích Y là việc ở phía gửi (bước ③); phía nhận ở bước ⑨ phải GỠ Header ra."
        },
        "C": {
          "zh": "Thiết lập kết nối không phải thao tác mở gói đi lên ở mũi tên ⑨.",
          "vi": "Thiết lập kết nối không phải thao tác mở gói đi lên ở mũi tên ⑨."
        },
        "D": {
          "zh": "Mũi tên ⑨ trên sơ đồ nằm ở phía máy chủ nhận Y, đi ngược từ Tầng mạng (網路層) lên Tầng truyền tải (傳輸層). Theo bước 9 trang 1-14, máy chủ Y đọc Header tầng mạng thấy đích cuối là chính mình nên gỡ bỏ Header tầng mạng rồi đưa lên tầng truyền tải (去除網路層表頭，送往傳輸層).",
          "vi": "Mũi tên ⑨ trên sơ đồ nằm ở phía máy chủ nhận Y, đi ngược từ Tầng mạng (網路層) lên Tầng truyền tải (傳輸層). Theo bước 9 trang 1-14, máy chủ Y đọc Header tầng mạng thấy đích cuối là chính mình nên gỡ bỏ Header tầng mạng rồi đưa lên tầng truyền tải (去除網路層表頭，送往傳輸層)."
        }
      },
      "tip": {
        "zh": "Bên gửi đi XUỐNG = gắn (加上) Header; bên nhận đi LÊN = gỡ (去除) Header.",
        "vi": "Bên gửi đi XUỐNG = gắn (加上) Header; bên nhận đi LÊN = gỡ (去除) Header."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 3: Quy trình 10 bước truyền dữ liệu (Hình 1-11)",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 3: Quy trình 10 bước truyền dữ liệu (Hình 1-11)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch01-q025",
      "chapter": "ch01",
      "no": 25,
      "question": {
        "zh": "第 ⑩ 步驟執行什麼工作？",
        "vi": "第 ⑩ 步驟執行什麼工作？"
      },
      "options": [
        {
          "key": "A",
          "zh": "分割資料",
          "vi": "分割資料"
        },
        {
          "key": "B",
          "zh": "將資料送給網頁伺服器程式",
          "vi": "將資料送給網頁伺服器程式"
        },
        {
          "key": "C",
          "zh": "建立連線",
          "vi": "建立連線"
        },
        {
          "key": "D",
          "zh": "加密",
          "vi": "加密"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Cắt dữ liệu (分割資料) xảy ra ở bước ② tại bên gửi, không phải bước cuối cùng ở bên nhận.",
          "vi": "Cắt dữ liệu (分割資料) xảy ra ở bước ② tại bên gửi, không phải bước cuối cùng ở bên nhận."
        },
        "B": {
          "zh": "Mũi tên ⑩ là bước cuối cùng ở phía máy chủ nhận Y, đi từ Tầng truyền tải (傳輸層) lên chương trình Máy chủ Web (網頁伺服器). Theo bước 10 trang 1-14, sau khi ghép các đoạn dữ liệu và đọc Header tầng truyền tải, tầng truyền tải chuyển dữ liệu cho chương trình máy chủ web (將資料送給網頁伺服器程式).",
          "vi": "Mũi tên ⑩ là bước cuối cùng ở phía máy chủ nhận Y, đi từ Tầng truyền tải (傳輸層) lên chương trình Máy chủ Web (網頁伺服器). Theo bước 10 trang 1-14, sau khi ghép các đoạn dữ liệu và đọc Header tầng truyền tải, tầng truyền tải chuyển dữ liệu cho chương trình máy chủ web (將資料送給網頁伺服器程式)."
        },
        "C": {
          "zh": "Không phải thao tác thiết lập kết nối mới.",
          "vi": "Không phải thao tác thiết lập kết nối mới."
        },
        "D": {
          "zh": "Không phải thao tác mã hóa.",
          "vi": "Không phải thao tác mã hóa."
        }
      },
      "tip": {
        "zh": "Mũi tên ⑩ chạm đỉnh trên cùng ở bên nhận = giao dữ liệu hoàn chỉnh cho ứng dụng đích (Web Server).",
        "vi": "Mũi tên ⑩ chạm đỉnh trên cùng ở bên nhận = giao dữ liệu hoàn chỉnh cho ứng dụng đích (Web Server)."
      },
      "theoryLink": {
        "zh": "Xem Chương 1 (Ch01) – Khái niệm 3: Quy trình 10 bước truyền dữ liệu (Hình 1-11)",
        "vi": "Xem Chương 1 (Ch01) – Khái niệm 3: Quy trình 10 bước truyền dữ liệu (Hình 1-11)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    }
  ]
};
