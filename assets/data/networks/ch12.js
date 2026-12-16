// Computer Network CH12 data generated from sources/network-raw.json
export const chapter = {
  "id": "ch12",
  "title": {
    "zh": "DNS 網域名稱系統",
    "vi": "Hệ thống tên miền DNS"
  },
  "note": null,
  "keyPoints": {
    "zh": "重點整理 \n1. FQDN 由「主機名稱 + 網域名稱 + .」組成（結尾 . 代表根網域），全長不得超過 255 個字元（含 .），單一主機或網域名稱不得超過 63 個字元。\n2. DNS 由伺服器與用戶端組成，取代單機維護困難的 Host File；由 FQDN 查 IP 稱正向名稱查詢／解析，由 IP 查 FQDN 稱反向查詢／解析。\n3. DNS 採 4 層樹狀階層（根網域、頂層網域 ccTLD/gTLD、第二層網域、主機）；伺服器管轄單位為「區域 (Zone)」，區域 <= 網域，且合併網域須具上下層緊鄰隸屬關係。\n4. DNS 伺服器分 3 類：每區域必有且僅有 1 部「主要名稱伺服器」（可寫正本 Zone File）；「次要名稱伺服器」（0 至多部，Zone Transfer 複製為唯讀，供容錯與平衡負載）；「快取伺服器」（不管理區域，加快查詢並節省 WAN 頻寬）。\n5. 查詢先經「本機快取 → Host File → 指定 DNS 區域檔案 → 指定 DNS 快取 → 其他 DNS 伺服器」。用戶端對伺服器採「遞迴查詢」，伺服器間採「反覆查詢」（可設 Forwarder）；常見 7 種資源紀錄為 SOA、NS、A、CNAME、MX（0 最優先）、PTR、HINFO。",
    "vi": "1. FQDN gồm \"Tên máy chủ (Host Name) + Tên miền (Domain Name) + .\" (dấu chấm cuối đại diện cho Root Domain); tổng độ dài tối đa 255 ký tự (gồm \".\"), mỗi nhãn tên máy chủ hoặc tên miền tối đa 63 ký tự.\n2. DNS gồm Máy chủ DNS (DNS Server) và Máy khách DNS (DNS Client), thay thế Tệp Host (Host File) khó bảo trì; tra từ FQDN ra IP gọi là Truy vấn/Phân giải tên xuôi, từ IP ra FQDN gọi là Truy vấn/Phân giải ngược.\n3. DNS tổ chức theo cây phân cấp 4 tầng (Root Domain, TLD ccTLD/gTLD, Second Level Domain, Host); phạm vi quản trị thực tế là Vùng (Zone) với Zone <= Domain và các miền gộp Zone phải trực thuộc trên-dưới liền kề.\n4. 3 loại Máy chủ DNS: mỗi Zone bắt buộc có đúng 1 Primary Name Server (đọc/ghi bản gốc Zone File); có thể có 0 hoặc nhiều Secondary Name Server (sao chép Chỉ đọc qua Zone Transfer để chịu lỗi và cân bằng tải); Caching Only Server không quản lý Zone nhằm tăng tốc tra cứu và tiết kiệm băng thông WAN.\n5. Trình tự tra cứu: Cache cục bộ -> Host File -> Zone File DNS chỉ định -> Cache DNS chỉ định -> Máy chủ DNS khác. Máy khách gửi Truy vấn đệ quy (Recursive Query), giữa các máy chủ dùng Truy vấn lặp (Iterative Query, có thể dùng Forwarder); 7 bản ghi thường gặp là SOA, NS, A, CNAME, MX (0 ưu tiên nhất), PTR, HINFO."
  },
  "concepts": [
    {
      "id": "ch12-c01",
      "no": 1,
      "title": {
        "zh": "主從式網路架構 (Client-Server Network)",
        "vi": "Kiến trúc mạng Khách - Chủ (Client-Server Network)"
      },
      "definition": {
        "zh": "在主從式網路環境中，電腦明確區分為提供服務的「伺服器 (Server)」與請求服務的「用戶端 (Client)」，其中以伺服器為運作核心，負責於區域網路或網際網路上持續提供各種資源與網路服務。",
        "vi": "Trong môi trường mạng Khách - Chủ (Client-Server Network), các máy tính được phân chia rõ ràng thành Máy chủ (Server) cung cấp dịch vụ và Máy khách (Client) yêu cầu dịch vụ; trong đó Máy chủ (Server) là trung tâm vận hành, cung cấp liên tục các tài nguyên và dịch vụ mạng trên mạng cục bộ hoặc Internet."
      },
      "why": {
        "zh": "若所有電腦皆各自為政或無專責主機提供資源，不僅難以集中管理檔案、郵件與查詢服務，也無法保證全天候穩定的服務品質。主從式架構讓管理者只需專注維護伺服器主機，即可讓眾多用戶端共享集中且可靠的服務。",
        "vi": "Nếu mọi máy tính hoạt động độc lập mà không có máy chủ chuyên trách cung cấp tài nguyên, hệ thống sẽ khó quản lý tập trung tệp tin, thư điện tử hay tra cứu tên miền, đồng thời không đảm bảo được chất lượng dịch vụ liên tục 24/7. Kiến trúc Khách - Chủ (Client-Server) giúp quản trị viên chỉ cần tập trung duy trì Máy chủ (Server) để nhiều Máy khách (Client) dùng chung dịch vụ ổn định."
      },
      "content": {
        "zh": "• 伺服器 (Server) 的角色與要求\n– 「伺服器」意指在網路上提供服務的主機，例如提供硬碟空間共享的「檔案伺服器」，以及提供收發信件功能的「郵件伺服器」。\n– 為確保能持續性提供服務，伺服器通常須長時間開機或全天候運作，並依服務需求配備較佳且快速的硬體設備，因此價格較高。\n– 伺服器所採用的作業系統或應用程式常與一般個人電腦不同且較為複雜，管理者須受過專業訓練方能妥善維運。\n• 用戶端 (Client) 與應用程式層定位\n– 用戶端向伺服器發出服務請求並使用伺服器提供的資源，兩者透過 TCP/IP 協定組合的應用層協定進行溝通。\n– 應用層涵蓋 DNS、DHCP、HTTP、SMTP、FTP 等常見協定，多數皆建立在主從式網路架構之上。\n\n公式／規則／範例：\n▪ 課本範例（圖 12-1）：網路上有 A、B、C、D 四部電腦，其中 A、B 為用戶端；C 提供硬碟共享扮演「檔案伺服器」；D 提供郵件收發功能扮演「郵件伺服器」。",
        "vi": "• Vai trò và yêu cầu của Máy chủ (Server)\n– Máy chủ (Server) là máy tính chuyên cung cấp dịch vụ trên mạng, ví dụ Máy chủ tệp (File Server) chia sẻ ổ đĩa cứng và Máy chủ thư (Mail Server) cung cấp chức năng gửi nhận thư.\n– Để đảm bảo cung cấp dịch vụ liên tục, Máy chủ (Server) thường phải bật máy thời gian dài hoặc hoạt động 24/7, được trang bị phần cứng (Hardware) tốt và nhanh hơn nên chi phí đầu tư cũng cao hơn.\n– Hệ điều hành (Operating System) hoặc phần mềm ứng dụng trên Máy chủ (Server) thường phức tạp hơn máy tính cá nhân, đòi hỏi quản trị viên được đào tạo chuyên môn để vận hành.\n• Vai trò Máy khách (Client) và vị trí ở Tầng ứng dụng (Application Layer)\n– Máy khách (Client) gửi yêu cầu và sử dụng tài nguyên do Máy chủ (Server) cung cấp thông qua các giao thức (Protocol) ở Tầng ứng dụng (Application Layer) của bộ giao thức TCP/IP.\n– Tầng ứng dụng (Application Layer) bao gồm các giao thức phổ biến như DNS, DHCP, HTTP, SMTP, FTP; phần lớn đều vận hành trên kiến trúc Khách - Chủ (Client-Server).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Ví dụ giáo trình (Hình 12-1): Mạng có 4 máy A, B, C, D; trong đó A và B là Máy khách (Client), C chia sẻ ổ đĩa cứng đóng vai trò Máy chủ tệp (File Server), D cung cấp gửi nhận thư đóng vai trò Máy chủ thư (Mail Server)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "用戶端 (Client)",
              "伺服器 (Server)"
            ],
            "rows": [
              [
                "主要角色",
                "向伺服器請求並使用網路資源或服務",
                "主動且持續地提供檔案、郵件、名稱解析等服務"
              ],
              [
                "硬體與成本",
                "一般個人電腦等級即可，成本較低",
                "依服務需求配備較佳、較快速的硬體，成本較昂貴"
              ],
              [
                "運作與管理",
                "依使用者需求開關機，操作單純",
                "須長時間開機或全天候運作，軟體較複雜且須專業管理"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "Máy khách (Client)",
              "Máy chủ (Server)"
            ],
            "rows": [
              [
                "Vai trò chính",
                "Gửi yêu cầu và sử dụng tài nguyên, dịch vụ mạng từ máy chủ",
                "Cung cấp chủ động và liên tục các dịch vụ tệp, thư, phân giải tên"
              ],
              [
                "Phần cứng và chi phí",
                "Cấu hình máy tính cá nhân thông thường, chi phí thấp hơn",
                "Trang bị phần cứng cao cấp, tốc độ nhanh hơn, chi phí đắt đỏ"
              ],
              [
                "Vận hành và quản trị",
                "Bật/tắt theo nhu cầu người dùng, thao tác đơn giản",
                "Hoạt động liên tục/toàn thời gian, phần mềm phức tạp cần quản trị chuyên nghiệp"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch12-c02",
      "no": 2,
      "title": {
        "zh": "DNS 基礎觀念與完整網域名稱 (FQDN)",
        "vi": "Khái niệm cơ bản DNS và Tên miền đầy đủ (FQDN)"
      },
      "definition": {
        "zh": "DNS（Domain Name System，網域名稱系統）是將人類易懂易記的主機網域名稱與電腦用於封包定址的 IP 位址相互對應查詢的系統；其中用來唯一識別主機的標準名稱稱為「完整網域名稱」(FQDN, Fully Qualified Domain Name)。",
        "vi": "Hệ thống tên miền (Domain Name System, DNS) giúp ánh xạ qua lại giữa tên miền dễ nhớ đối với con người và Địa chỉ IP (IP Address) dùng để định danh đích đến của Gói tin IP (IP Packet); tên chuẩn dùng để định danh duy nhất một máy chủ gọi là Tên miền đầy đủ (Fully Qualified Domain Name, FQDN)."
      },
      "why": {
        "zh": "IP 封包係以數字組成的 IP 位址來識別目的地，但人類極難記憶大量不直覺的數字位址。為了讓使用者能直接輸入好記的網址名稱進行瀏覽或通訊，同時讓底層網路仍能取得對應的 IP 位址，便需要 DNS 與標準化的 FQDN 命名規範。",
        "vi": "Gói tin IP (IP Packet) sử dụng Địa chỉ IP (IP Address) dạng số để định vị đích đến, nhưng con người rất khó ghi nhớ hàng loạt dãy số không trực quan. Để người dùng có thể nhập tên miền dễ hiểu mà tầng mạng vẫn lấy được Địa chỉ IP tương ứng, DNS và quy chuẩn Tên miền đầy đủ (FQDN) đã ra đời."
      },
      "content": {
        "zh": "• FQDN 的組成結構\n– 標準 FQDN 由「主機名稱」＋「網域名稱」＋「.」所組成，例如『www.flag.com.tw.』。\n– 以『www.flag.com.tw.』為例，『www』是該台 Web 伺服器的主機名稱，『flag.com.tw.』是其所在的網域名稱。\n– 結尾的『.』代表整個 DNS 架構最上層的「根網域 (Root Domain)」，缺少結尾的『.』嚴格而言尚不算標準 FQDN。\n• 長度規範與日常省略原因\n– 整個 FQDN 的總長度不得超過 255 個字元（包含分隔與結尾的『.』）。\n– 不論是主機名稱或是每一層網域名稱，個別長度皆不得超過 63 個字元。\n– 日常輸入網址時多數未加上結尾的『.』仍可正常連線，是因為大部分網路應用程式在解讀名稱時會自動補上『.』，因此實務溝通上常將省略結尾點號的名稱視為 FQDN。\n\n公式／規則／範例：\n▪ FQDN 公式：主機名稱 + 網域名稱 + \".\"（例：www.flag.com.tw.）。\n▪ 長度上限規則：FQDN 總長 <= 255 字元（含 \".\"）；單一主機名稱或網域名稱 <= 63 字元。",
        "vi": "• Cấu trúc của Tên miền đầy đủ (FQDN)\n– FQDN chuẩn gồm: Tên máy chủ (Host Name) + Tên miền (Domain Name) + dấu chấm \".\", ví dụ: \"www.flag.com.tw.\".\n– Trong ví dụ \"www.flag.com.tw.\", \"www\" là Tên máy chủ (Host Name) của máy chủ Web, còn \"flag.com.tw.\" là Tên miền (Domain Name) nơi máy chủ đó tọa lạc.\n– Dấu chấm \".\" ở cuối đại diện cho Miền gốc (Root Domain) ở tầng cao nhất của kiến trúc DNS; thiếu dấu chấm cuối về mặt chuẩn mực chưa phải là FQDN chuẩn.\n• Giới hạn độ dài và lý do thường lược bỏ dấu chấm cuối\n– Tổng độ dài của một FQDN không được vượt quá 255 ký tự (bao gồm các dấu chấm \".\").\n– Cả Tên máy chủ (Host Name) lẫn từng nhãn Tên miền (Domain Name) đều không được vượt quá 63 ký tự.\n– Hằng ngày khi nhập địa chỉ web không có dấu chấm \".\" ở cuối vẫn truy cập được vì đa số ứng dụng mạng tự động bổ sung dấu \".\" khi phân tích tên, nên trong giao tiếp thực tế thường coi dạng lược bỏ dấu chấm cuối như FQDN.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Công thức FQDN: Tên máy chủ (Host Name) + Tên miền (Domain Name) + \".\" (ví dụ: www.flag.com.tw.).\n▪ Quy tắc giới hạn độ dài: Tổng độ dài FQDN <= 255 ký tự (gồm \".\"); mỗi Tên máy chủ hoặc nhãn Tên miền <= 63 ký tự."
      },
      "tables": []
    },
    {
      "id": "ch12-c03",
      "no": 3,
      "title": {
        "zh": "Host File 與 DNS 名稱解析 (Forward & Reverse Resolution)",
        "vi": "Tệp Host (Host File) và Phân giải tên DNS (Forward & Reverse Resolution)"
      },
      "definition": {
        "zh": "在 DNS 出現前係透過單機的 Host File 進行主機名稱與 IP 位址對照；現代 DNS 則由 DNS 伺服器與 DNS 用戶端協作，支援由 FQDN 查詢 IP 位址（正向）與由 IP 位址查詢 FQDN（反向）兩種名稱解析方向。",
        "vi": "Trước khi DNS xuất hiện, việc đối chiếu tên miền và Địa chỉ IP dùng Tệp Host (Host File) cục bộ; DNS hiện đại vận hành nhờ sự phối hợp giữa Máy chủ DNS (DNS Server) và Máy khách DNS (DNS Client), hỗ trợ cả phân giải xuôi (từ FQDN sang IP) lẫn phân giải ngược (từ IP sang FQDN)."
      },
      "why": {
        "zh": "早期的 Host File 屬於單機文字檔案，無法自動分享給其他電腦；只要網際網路上新增主機或變更 IP 位址，就必須手動更新每一台電腦上的 Host File。隨著網路主機數量暴增，單靠 Host File 已完全無法維護，因而發展出集中分散式管理的 DNS 系統。",
        "vi": "Tệp Host (Host File) chỉ là tệp văn bản đơn máy, không thể tự chia sẻ cho máy khác; hễ mạng thêm máy mới hoặc đổi Địa chỉ IP thì phải cập nhật thủ công trên từng máy tính. Khi số lượng máy chủ trên Internet tăng vọt, việc duy trì Host File trở nên bất khả thi, thúc đẩy sự ra đời của hệ thống DNS phân cấp."
      },
      "content": {
        "zh": "• Host File 的格式與現況\n– Host File 的格式僅為「IP 位址與 FQDN 的對照表」，例如：192.168.1.46  mar.flag.com.tw.。\n– 早期主機數量稀少時尚能逐台維護，但現今網路主機數不勝數，已改由 DNS 伺服器取代。\n– Windows 系統仍保留 Host File 並可運作（位於 C:\\Windows\\System32\\Drivers\\etc\\hosts），供特定區域網路或網路遊戲等名稱對照使用；基於安全性考量，修改須具備系統管理員授權。\n• 正向與反向名稱查詢／解析\n– DNS 系統由 DNS 伺服器 (DNS Server) 與 DNS 用戶端 (DNS Client) 組成；使用者輸入 FQDN 後，用戶端向伺服器請求查詢，伺服器比對資料庫後回傳 IP 位址。\n– 「正向名稱查詢 (Forward Name Query)」是指用戶端要求伺服器由 FQDN 查出 IP 位址的動作，一般簡稱名稱查詢。\n– 「正向名稱解析 (Forward Name Resolution)」是指伺服器查出 IP 位址並回傳給用戶端的動作，一般簡稱名稱解析。\n– 「反向名稱查詢 (Reverse Name Query)」是指要求由 IP 位址查詢對應 FQDN 的動作（簡稱反向查詢），伺服器查出並回傳的動作則稱為「反向解析」。\n\n公式／規則／範例：\n▪ Host File 紀錄格式：192.168.1.46 mar.flag.com.tw.\n▪ Windows Host File 路徑：C:\\Windows\\System32\\Drivers\\etc",
        "vi": "• Định dạng và hiện trạng của Tệp Host (Host File)\n– Định dạng Host File rất đơn giản, chỉ gồm bảng đối chiếu IP và FQDN, ví dụ: 192.168.1.46  mar.flag.com.tw..\n– Thời kỳ đầu số lượng máy ít còn quản lý được bằng Host File, nhưng ngày nay đã chuyển sang dùng Máy chủ DNS (DNS Server).\n– Hệ điều hành Windows vẫn giữ Tệp Host tại C:\\Windows\\System32\\Drivers\\etc\\hosts để phục vụ một số trò chơi mạng hoặc đối chiếu tên trong mạng cục bộ (LAN); việc chỉnh sửa đòi hỏi quyền Quản trị viên (Administrator) vì lý do bảo mật.\n• Truy vấn/Phân giải tên xuôi và ngược\n– Hệ thống DNS gồm Máy chủ DNS (DNS Server) và Máy khách DNS (DNS Client); khi người dùng nhập FQDN, Máy khách gửi yêu cầu đến Máy chủ để đối chiếu cơ sở dữ liệu và trả về Địa chỉ IP.\n– Truy vấn tên xuôi (Forward Name Query): hành động Máy khách yêu cầu Máy chủ tìm Địa chỉ IP từ FQDN (gọi tắt là truy vấn tên).\n– Phân giải tên xuôi (Forward Name Resolution): hành động Máy chủ tìm ra Địa chỉ IP và trả về cho Máy khách (gọi tắt là phân giải tên).\n– Truy vấn tên ngược (Reverse Name Query): hành động yêu cầu tìm FQDN từ Địa chỉ IP (gọi tắt là truy vấn ngược), và hành động phản hồi tương ứng của máy chủ gọi là Phân giải ngược (Reverse Resolution).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Định dạng dòng trong Host File: 192.168.1.46 mar.flag.com.tw.\n▪ Đường dẫn Host File trên Windows: C:\\Windows\\System32\\Drivers\\etc"
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "Host File（主機檔案）",
              "DNS（網域名稱系統）"
            ],
            "rows": [
              [
                "儲存與管理方式",
                "單機本地檔案，無法自動分享",
                "由各層級 DNS 伺服器分工管理並提供查詢"
              ],
              [
                "更新與維護成本",
                "任一主機異動須逐台手動更新，擴充性極差",
                "只需更新該管轄區域的 DNS 伺服器，自動對外生效"
              ],
              [
                "適用環境",
                "早期主機極少的網路或特定本機／區網對照",
                "現今龐大的網際網路與企業網路環境"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "Tệp Host (Host File)",
              "Hệ thống DNS (Domain Name System)"
            ],
            "rows": [
              [
                "Cách lưu trữ & quản lý",
                "Tệp cục bộ đơn máy, không tự chia sẻ",
                "Phân công theo nhiều tầng Máy chủ DNS (DNS Server) quản lý"
              ],
              [
                "Chi phí cập nhật",
                "Thay đổi một máy phải sửa thủ công từng máy khác, khó mở rộng",
                "Chỉ cập nhật trên Máy chủ DNS quản lý vùng tương ứng"
              ],
              [
                "Môi trường phù hợp",
                "Mạng thời kỳ đầu ít máy hoặc đối chiếu nội bộ cục bộ",
                "Mạng Internet và mạng doanh nghiệp quy mô lớn hiện nay"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch12-c04",
      "no": 4,
      "title": {
        "zh": "DNS 樹狀階層架構 (DNS Hierarchy & Four Levels)",
        "vi": "Kiến trúc phân cấp hình cây của DNS (DNS Tree Hierarchy)"
      },
      "definition": {
        "zh": "DNS 採用由上而下的樹狀階層式 (Hierarchy) 架構，共劃分為根網域、頂層網域、第二層網域及主機 4 個層級；每個網域至少由一部 DNS 伺服器管轄，只需儲存自身管轄資料並向上層註冊。",
        "vi": "DNS sử dụng kiến trúc phân cấp hình cây (Hierarchy) gồm 4 tầng: Miền gốc (Root Domain), Miền cấp cao nhất (Top Level Domain), Miền cấp hai (Second Level Domain) và Máy chủ (Host); mỗi miền có ít nhất một Máy chủ DNS quản lý, chỉ lưu dữ liệu miền mình và đăng ký lên tầng trên."
      },
      "why": {
        "zh": "若將全球主機的 FQDN 與 IP 對應全數交由單一 DNS 伺服器管理，不僅資料庫查詢時間過長，所有用戶端都必須連線至同一地點（甚至國外）查詢，效能極差且難以確保全球 FQDN 不重複。樹狀階層架構將資料分散管理，既提升查詢效率又保證名稱唯一性。",
        "vi": "Nếu giao toàn bộ việc tra cứu FQDN toàn cầu cho một Máy chủ DNS duy nhất, thời gian tìm kiếm sẽ cực kỳ chậm và mọi truy vấn đều phải kết nối tập trung (thậm chí ra nước ngoài), đồng thời khó bảo đảm tính duy nhất của tên miền. Kiến trúc hình cây giúp phân tán dữ liệu, tăng tốc tra cứu và ngăn trùng lặp FQDN."
      },
      "content": {
        "zh": "• 根網域 (Root Domain)\n– 位於 DNS 樹狀架構的最上層。\n– 當下層任一 DNS 伺服器無法解析某個 DNS 名稱時，可向根網域的 DNS 伺服器尋求協助；只要主機有依規定註冊，理論上從根網域往下層查找必能解析出 IP 位址。\n• 頂層網域 (Top Level Domain, TLD)\n– 國碼頂級網域名稱 (ccTLD, Country Code Top Level Domain)：美國以外多數國家採用 ISO 3166 制定的國碼命名，如 tw（台灣）、jp（日本）、ca（加拿大）；部分線上媒體愛用的 .tv、.fm 亦屬國碼（分別為吐瓦魯與密克羅尼西亞聯邦）。\n– 通用頂級網域名稱 (gTLD, Generic Top Level Domain)：主要以「組織性質」區分（美國雖有 us 國碼但較少使用），如 .com（一般營利機構）、.org（非營利機構）、.edu（教育機構）、.net、.gov、.mil 等。\n– 網域名稱持續演變：台灣自 2000 年起陸續開放中文網域名稱（如商業.tw、政府.tw）、個人網域（idv.tw）、泛用型中英文網域及全中文「.台灣」；ICANN 亦陸續新增 .info、.biz、.app 等 gTLD，並於 2012 年放寬限制允許企業或組織建立專屬網域（如 garena.live）。\n• 第二層網域 (Second Level Domain) 與主機 (Host)\n– 第二層網域可進一步區分組織性質（如 .com.tw.）及向下細分由企業／民眾自由申請自訂的網域名稱（如 .flag.com.tw.）。\n– 在第二層網域中每個網域名稱「必須唯一、不可重複」；例如旗標公司申請了『.flag.com.tw.』後，他方不得再申請同名網域（但可申請 .flag.org.tw. 或 .flag.co.jp.）。\n– 最後一層為「主機 (Host)」，隸屬於第二層網域之下，由各網域管理者自行建立與命名（如 www.flag.com.tw.、ftp.flag.com.tw.），不須向外部網域管理機構註冊。\n\n公式／規則／範例：\n▪ 網域階層由上至下（網址由右至左）：根網域 (.) → 頂層網域 (如 .tw / .com) → 第二層網域 (如 .com.tw / .flag.com.tw) → 主機 (如 www.flag.com.tw.)。\n▪ 註：日本採用 .co 表示營利機構，台灣採用 .com 表示營利機構。",
        "vi": "• Miền gốc (Root Domain)\n– Là tầng cao nhất trong kiến trúc DNS.\n– Khi bất kỳ Máy chủ DNS tầng dưới nào không thể phân giải một tên miền, nó có thể nhờ Máy chủ DNS của Miền gốc (Root Domain) hỗ trợ; về lý thuyết, chỉ cần máy chủ có đăng ký đúng quy định thì tìm từ Miền gốc xuống chắc chắn sẽ phân giải được Địa chỉ IP.\n• Miền cấp cao nhất (Top Level Domain, TLD)\n– Tên miền cấp cao nhất mã quốc gia (ccTLD, Country Code Top Level Domain): đa số quốc gia ngoài Hoa Kỳ dùng mã quốc gia chuẩn ISO 3166 như .tw (Đài Loan), .jp (Nhật Bản), .ca (Canada); các đuôi .tv, .fm mà nhiều trang truyền thông hay dùng cũng là mã quốc gia (Tuvalu và Liên bang Micronesia).\n– Tên miền cấp cao nhất dùng chung (gTLD, Generic Top Level Domain): phân loại theo tính chất tổ chức (Hoa Kỳ ít dùng mã .us mà chủ yếu dùng nhóm này), như .com (tổ chức thương mại/lợi nhuận), .org (phi lợi nhuận), .edu (giáo dục), .net, .gov, .mil.\n– Xu hướng mở rộng: Đài Loan từ năm 2000 lần lượt mở tên miền tiếng Trung, tên miền cá nhân (idv.tw), tên miền tổng quát và đuôi \".台灣\"; tổ chức ICANN cũng bổ sung .info, .biz, .app và từ năm 2012 nới lỏng quy định cho phép doanh nghiệp/tổ chức tạo tên miền riêng (như garena.live).\n• Miền cấp hai (Second Level Domain) và Máy chủ (Host)\n– Miền cấp hai (Second Level Domain) gồm nhóm phân theo tính chất tổ chức (như .com.tw.) và tên miền do tổ chức/cá nhân đăng ký tự đặt phía dưới (như .flag.com.tw.).\n– Ở tầng Miền cấp hai, mỗi tên miền phải là duy nhất và không được trùng lặp (ví dụ công ty Flag đã đăng ký \".flag.com.tw.\" thì đơn vị khác không thể đăng ký lại tên này, dù có thể đăng ký .flag.org.tw. hoặc .flag.co.jp.).\n– Tầng cuối cùng là Máy chủ (Host) trực thuộc Miền cấp hai, do quản trị viên của chính miền đó tự tạo và đặt tên (như www.flag.com.tw., ftp.flag.com.tw.) mà không cần đăng ký với cơ quan quản lý tên miền.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Thứ tự phân cấp từ trên xuống (tương ứng từ phải sang trái trong FQDN): Root Domain (.) -> TLD (.tw / .com) -> Second Level Domain (.com.tw / .flag.com.tw) -> Host (www.flag.com.tw.).\n▪ Lưu ý: Nhật Bản dùng .co cho tổ chức thương mại, còn Đài Loan dùng .com."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "DNS 階層",
              "英文名稱",
              "命名依據與特點",
              "範例"
            ],
            "rows": [
              [
                "1. 根網域",
                "Root Domain",
                "DNS 架構最上層，負責引導下層頂層網域查詢",
                "."
              ],
              [
                "2. 頂層網域",
                "Top Level Domain (TLD)",
                "分國碼 (ccTLD，依 ISO 3166) 與組織性質 (gTLD)",
                ".tw、.jp、.com、.org、.edu"
              ],
              [
                "3. 第二層網域",
                "Second Level Domain",
                "開放申請自訂，同層名稱必須唯一不可重複",
                ".com.tw.、.flag.com.tw."
              ],
              [
                "4. 主機",
                "Host",
                "隸屬第二層網域，由網域管理者自行建立無須註冊",
                "www.flag.com.tw.、ftp.flag.com.tw."
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tầng DNS",
              "Tên tiếng Anh",
              "Cách đặt tên và đặc điểm",
              "Ví dụ"
            ],
            "rows": [
              [
                "1. Miền gốc",
                "Root Domain",
                "Tầng cao nhất của kiến trúc DNS, dẫn hướng tra cứu xuống TLD",
                "."
              ],
              [
                "2. Miền cấp cao nhất",
                "Top Level Domain (TLD)",
                "Chia thành mã quốc gia (ccTLD theo ISO 3166) và tính chất tổ chức (gTLD)",
                ".tw, .jp, .com, .org, .edu"
              ],
              [
                "3. Miền cấp hai",
                "Second Level Domain",
                "Cho phép đăng ký tự đặt, tên cùng tầng phải duy nhất không trùng lặp",
                ".com.tw., .flag.com.tw."
              ],
              [
                "4. Máy chủ",
                "Host",
                "Thuộc Miền cấp hai, quản trị viên nội bộ tự lập không cần đăng ký ngoài",
                "www.flag.com.tw., ftp.flag.com.tw."
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch12-c05",
      "no": 5,
      "title": {
        "zh": "DNS 網域與區域 (Domain vs. Zone)",
        "vi": "Miền và Vùng DNS (Domain vs. Zone)"
      },
      "definition": {
        "zh": "「網域 (Domain)」代表樹狀命名空間中的邏輯分支，而「區域 (Zone)」才是實際指派給單一 DNS 伺服器管理與維護的實體管轄範圍；一個網域可視管理需求切割為一個或多個區域。",
        "vi": "Miền (Domain) là nhánh logic trong không gian tên hình cây, còn Vùng (Zone) mới là phạm vi quản lý thực tế được giao cho một Máy chủ DNS phụ trách; một Miền (Domain) có thể được chia thành một hoặc nhiều Vùng (Zone)."
      },
      "why": {
        "zh": "大型機構的網域底下常包含多個部門子網域，若全數交由同一部 DNS 伺服器管理會造成維護與負載瓶頸。透過「區域 (Zone)」的劃分，管理者可將特定子網域獨立切出委派給其他 DNS 伺服器管轄，同時保留其餘部分由原伺服器管理。",
        "vi": "Các tổ chức lớn thường có nhiều miền con theo phòng ban; nếu dồn tất cả cho một Máy chủ DNS sẽ gây quá tải và khó phân quyền bảo trì. Việc phân chia theo Vùng (Zone) cho phép ủy quyền riêng miền con cho máy chủ khác quản lý độc lập, phần còn lại vẫn thuộc quyền quản lý của máy chủ ban đầu."
      },
      "content": {
        "zh": "• 區域與網域的大小關係\n– 指派 DNS 伺服器的實際管轄範圍時，係以「區域 (Zone)」為單位，而非以整個網域為單位。\n– 若網域下沒有獨立成區域的子網域，則「區域範圍等於網域範圍」（例如 flag 區域＝flag 網域）。\n– 若將子網域（如 sales）單獨指派給另一部伺服器管理成 sales 區域，則原伺服器的 flag 區域管轄範圍為「除了 sales 網域以外的 flag 網域」。\n– 當獨立成區域的子網域愈多，區域與網域的差異愈大；簡言之，區域可能「等於或小於」網域，絕不可能大於網域。\n• 合併成同一區域的條件限制\n– 能被併入同一個區域的網域，必定要有「上下層緊鄰的隸屬關係」。\n– 沒有隸屬關係的同層兄弟網域（例如 product 網域與 finance 網域），不能合併成為同一個區域。\n– 雖有上下層隸屬關係但「並未緊鄰」的網域（例如跳過中間的 product 網域，直接將 flag 網域與 r1 網域合併），同樣不能劃分為同一個區域。\n\n公式／規則／範例：\n▪ 大小關係規則：Zone <= Domain（區域永遠不可能大於網域）。\n▪ 區域合併條件：必須具備「上下層」且「緊鄰」的隸屬關係。",
        "vi": "• Quan hệ kích thước giữa Vùng (Zone) và Miền (Domain)\n– Khi chỉ định phạm vi quản lý cho Máy chủ DNS, đơn vị áp dụng là Vùng (Zone) chứ không phải Miền (Domain).\n– Nếu phía dưới một miền không tách miền con thành vùng riêng thì phạm vi Vùng bằng phạm vi Miền (ví dụ: flag Zone = flag Domain).\n– Nếu tách miền con (như sales) giao cho máy chủ X thành sales Zone, thì flag Zone trên máy chủ Y chỉ quản lý phần \"flag Domain trừ sales Domain\".\n– Càng nhiều miền con tách thành vùng độc lập thì chênh lệch giữa Zone và Domain càng lớn; nói gọn lại, Vùng (Zone) có thể nhỏ hơn hoặc bằng Miền (Domain), tuyệt đối không thể lớn hơn Miền.\n• Điều kiện gộp nhiều miền vào cùng một Vùng (Zone)\n– Các miền muốn gộp chung vào một Vùng (Zone) bắt buộc phải có quan hệ trực thuộc tầng trên - tầng dưới liền kề nhau.\n– Các miền đồng cấp không có quan hệ trực thuộc (ví dụ miền product và miền finance) không thể gộp thành một Vùng.\n– Các miền tuy có quan hệ trên - dưới nhưng không liền kề (ví dụ nhảy cóc qua miền product để gộp trực tiếp miền flag và miền r1) cũng không thể gộp thành một Vùng.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Quy tắc kích thước: Zone <= Domain (Vùng không bao giờ lớn hơn Miền).\n▪ Điều kiện gộp Vùng: Phải có quan hệ trực thuộc tầng trên - dưới và liền kề nhau."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "網域 (Domain)",
              "區域 (Zone)"
            ],
            "rows": [
              [
                "本質",
                "DNS 樹狀架構中的邏輯命名分支",
                "DNS 伺服器實際負責管轄與儲存資料的範圍"
              ],
              [
                "涵蓋範圍",
                "包含該節點及其底下所有子網域",
                "等於或小於網域，不含已委派獨立為其他 Zone 的子網域"
              ],
              [
                "劃分原則",
                "依組織與命名階層邏輯自然延伸",
                "可將具上下層緊鄰隸屬關係的網域併入同一區域"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "Miền (Domain)",
              "Vùng (Zone)"
            ],
            "rows": [
              [
                "Bản chất",
                "Nhánh đặt tên logic trong cây phân cấp DNS",
                "Phạm vi quản trị và lưu trữ dữ liệu thực tế của Máy chủ DNS"
              ],
              [
                "Phạm vi bao phủ",
                "Bao gồm nút đó và toàn bộ miền con bên dưới",
                "Nhỏ hơn hoặc bằng Miền (loại trừ các miền con đã tách Zone riêng)"
              ],
              [
                "Nguyên tắc phân chia",
                "Phân nhánh tự nhiên theo cấu trúc tên miền",
                "Chỉ gộp được các miền trực thuộc trên-dưới liền kề nhau"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch12-c06",
      "no": 6,
      "title": {
        "zh": "DNS 伺服器類型 (Primary, Secondary & Caching Only Servers)",
        "vi": "Các loại Máy chủ DNS (Primary, Secondary & Caching Only Servers)"
      },
      "definition": {
        "zh": "為確保名稱解析不因單一主機當機而中斷，並兼顧容錯、負載平衡與廣域網路頻寬節省，DNS 伺服器分為「主要名稱伺服器」、「次要名稱伺服器」與「快取伺服器」三種類型。",
        "vi": "Để đảm bảo dịch vụ phân giải tên không bị gián đoạn khi một máy gặp sự cố, đồng thời cân bằng tải và tiết kiệm băng thông mạng diện rộng, DNS phân chia thành 3 loại máy chủ: Máy chủ tên chính (Primary Name Server), Máy chủ tên phụ (Secondary Name Server) và Máy chủ chỉ lưu đệm (Caching Only Server)."
      },
      "why": {
        "zh": "若一個區域僅由一部 DNS 伺服器管理，一旦該伺服器當機，區域內用戶端便無法執行名稱解析；若單純放置多部伺服器又會產生「資料以誰為準」的一致性問題，且跨城區同步大量區域檔案會耗費寶貴的廣域網路頻寬。三種伺服器角色正是為了解決上述可用性、一致性與頻寬問題而設計。",
        "vi": "Nếu một Vùng (Zone) chỉ có một Máy chủ DNS, khi máy đó sập thì toàn bộ Máy khách sẽ mất khả năng phân giải tên; nếu đặt nhiều máy mà không phân vai trò thì sẽ nảy sinh xung đột dữ liệu bản gốc, còn đồng bộ qua WAN lại tốn băng thông. Ba loại máy chủ này giải quyết trọn vẹn tính sẵn sàng, tính nhất quán dữ liệu và hiệu quả băng thông."
      },
      "content": {
        "zh": "• 主要名稱伺服器 (Primary Name Server / Master)\n– 儲存區域內各台電腦資料的「正本」，該資料庫通稱為「區域檔案 (Zone File)」。\n– 當區域內的資料有任何變動時，皆須直接寫入主要名稱伺服器的區域檔案。\n– 一個區域必定要有「一部，且只能有一部」主要名稱伺服器。\n• 次要名稱伺服器 (Secondary Name Server / Slave)\n– 會定期向另一部名稱伺服器要求複製區域檔案，此複製動作稱為「區域傳送」或「區域轉送」(Zone Transfer)。\n– 區域傳送成功後，複製過來的區域檔案屬性為「唯讀 (Read Only)」，因此在次要名稱伺服器上不能直接修改區域檔案，也不會回寫給主要名稱伺服器。\n– 一個區域可以「沒有」次要名稱伺服器，或擁有「多部」次要名稱伺服器；多數單位基於容錯 (Fault Tolerance) 與平衡負載考量皆會設立。\n• 快取伺服器 (Caching Only Server)\n– 本身不管理任何區域（沒有區域檔案），但仍可受理 DNS 用戶端的查詢請求。\n– 收到查詢時會向指定的 DNS 伺服器查詢，將結果存於自身快取後回覆用戶端；下次再查詢相同 FQDN 時可直接從快取回答，節省查詢時間。\n– 在總公司與分公司位於不同城市且透過廣域網路 (WAN) 連接的情境下，改用「主要名稱伺服器＋快取伺服器」可避免次要伺服器執行 Zone Transfer 佔用 WAN 頻寬。\n– 注意：重新啟動快取伺服器時會清空所有快取資料，因此剛重啟的初期查詢效率會較差，須待快取累積後效率才會提升。\n\n公式／規則／範例：\n▪ 別稱對照：Primary / Secondary 名稱伺服器又常稱為 Master / Slave 名稱伺服器。\n▪ 數量限制：每一 Zone 必有 1 部 Primary；Secondary 可為 0 部、1 部或多部。",
        "vi": "• Máy chủ tên chính (Primary Name Server / Master)\n– Lưu giữ bản gốc (Master copy) dữ liệu của các máy tính trong vùng; cơ sở dữ liệu này gọi là Tệp vùng (Zone File).\n– Mọi thay đổi dữ liệu trong vùng đều được ghi trực tiếp vào Tệp vùng của Máy chủ tên chính.\n– Mỗi Vùng (Zone) bắt buộc phải có một và chỉ được phép có một Máy chủ tên chính (Primary Name Server).\n• Máy chủ tên phụ (Secondary Name Server / Slave)\n– Định kỳ sao chép Tệp vùng (Zone File) từ một máy chủ tên khác; thao tác sao chép này gọi là Truyền vùng (Zone Transfer).\n– Sau khi truyền vùng thành công, Tệp vùng sao chép về được đặt thuộc tính Chỉ đọc (Read Only), nên không thể chỉnh sửa trực tiếp trên Máy chủ tên phụ và không đồng bộ ngược lại máy chủ chính.\n– Một vùng có thể không có hoặc có nhiều Máy chủ tên phụ; đa số tổ chức thiết lập thêm máy chủ phụ nhằm mục đích chịu lỗi (Fault Tolerance) và cân bằng tải (Load Balancing).\n• Máy chủ chỉ lưu đệm (Caching Only Server)\n– Không quản lý bất kỳ Vùng (Zone) nào nhưng vẫn tiếp nhận yêu cầu truy vấn từ Máy khách DNS (DNS Client).\n– Chuyển tiếp truy vấn lên Máy chủ DNS được chỉ định, lưu kết quả vào bộ nhớ đệm (Cache) của mình rồi trả cho Máy khách; lần sau có truy vấn cùng FQDN sẽ trả lời ngay từ Cache để tiết kiệm thời gian.\n– Khi trụ sở chính và chi nhánh ở khác thành phố nối qua Mạng diện rộng (WAN), dùng mô hình \"Primary + Caching Only\" tránh được việc Truyền vùng (Zone Transfer) gây chiếm dụng Băng thông (Bandwidth) WAN.\n– Lưu ý: khi khởi động lại Caching Only Server, toàn bộ Cache bị xóa sạch nên hiệu suất tra cứu ban đầu sẽ chậm hơn cho đến khi tích lũy đủ dữ liệu đệm.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Tên gọi khác: Primary / Secondary Name Server còn thường được gọi là Master / Slave Name Server.\n▪ Quy định số lượng trên mỗi Zone: Bắt buộc đúng 1 Primary; Secondary có thể là 0, 1 hoặc nhiều máy."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "伺服器類型",
              "是否管理區域檔案",
              "資料讀寫權限",
              "每區域數量限制",
              "主要功能與優點"
            ],
            "rows": [
              [
                "主要名稱伺服器 (Primary)",
                "是（儲存正本 Zone File）",
                "可讀寫（資料變動直接寫入）",
                "必定 1 部且只能 1 部",
                "維護區域資料的唯一權威正本"
              ],
              [
                "次要名稱伺服器 (Secondary)",
                "是（經 Zone Transfer 複製）",
                "唯讀 (Read Only)，不可修改",
                "0 部或多部",
                "提供容錯 (Fault Tolerance) 與平衡負載"
              ],
              [
                "快取伺服器 (Caching Only)",
                "否（不管理任何區域）",
                "無 Zone File，僅暫存查詢快取",
                "不隸屬特定區域限制",
                "加快重複查詢並避免 Zone Transfer 佔用 WAN 頻寬"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Loại máy chủ",
              "Quản lý Zone File",
              "Quyền đọc/ghi dữ liệu",
              "Số lượng mỗi Zone",
              "Vai trò & ưu điểm chính"
            ],
            "rows": [
              [
                "Máy chủ tên chính (Primary)",
                "Có (lưu bản gốc Zone File)",
                "Đọc và ghi (mọi cập nhật ghi trực tiếp vào đây)",
                "Bắt buộc 1 và chỉ 1 máy",
                "Duy trì bản gốc có thẩm quyền duy nhất của vùng"
              ],
              [
                "Máy chủ tên phụ (Secondary)",
                "Có (sao chép qua Zone Transfer)",
                "Chỉ đọc (Read Only), không được sửa",
                "0 hoặc nhiều máy",
                "Chịu lỗi (Fault Tolerance) và cân bằng tải (Load Balancing)"
              ],
              [
                "Máy chủ chỉ lưu đệm (Caching Only)",
                "Không quản lý vùng nào",
                "Không có Zone File, chỉ lưu đệm kết quả",
                "Không phụ thuộc giới hạn Zone",
                "Rút ngắn thời gian tra cứu lặp lại và tránh tốn băng thông WAN do Zone Transfer"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch12-c07",
      "no": 7,
      "title": {
        "zh": "DNS 名稱查詢流程、遞迴／反覆查詢與轉送程式",
        "vi": "Quy trình truy vấn tên DNS, Truy vấn đệ quy/lặp và Bộ chuyển tiếp"
      },
      "definition": {
        "zh": "作業系統的 DNS 解析程式 (Resolver) 在解析 FQDN 時，會依序檢查本機快取、Host File、指定 DNS 伺服器的區域檔案與快取，若仍查無資料才透過伺服器間的查詢取得答案；查詢模式分為用戶端對伺服器的「遞迴查詢」與伺服器間的「反覆查詢」。",
        "vi": "Khi phân giải FQDN, Trình phân giải (Resolver) trên hệ điều hành kiểm tra lần lượt bộ nhớ đệm cục bộ, Tệp Host, tệp vùng và bộ nhớ đệm của Máy chủ DNS chỉ định trước khi hỏi các máy chủ khác; quá trình này kết hợp Truy vấn đệ quy (Recursive Query) giữa máy khách với máy chủ và Truy vấn lặp (Iterative Query) giữa các máy chủ với nhau."
      },
      "why": {
        "zh": "為了降低網路查詢延遲與外部 DNS 伺服器的負擔，主機必須優先利用近端的快取與本機設定檔；而當本地伺服器沒有紀錄時，又必須有一套標準機制能從全球樹狀架構的最頂端逐層問到權威伺服器，並能透過轉送程式兼顧頻寬與安全性。",
        "vi": "Để giảm độ trễ và tránh dồn tải ra bên ngoài, máy tính cần ưu tiên dùng thông tin đã lưu đệm cục bộ; khi không có sẵn, cần một cơ chế chuẩn hóa để máy chủ DNS lần lượt hỏi từ tầng gốc xuống đến máy chủ có thẩm quyền, đồng thời cho phép dùng Bộ chuyển tiếp (Forwarder) để tối ưu băng thông và bảo mật."
      },
      "content": {
        "zh": "• 完整 DNS 解析的 5 個步驟（圖 12-14）\n– 步驟 1：主機上的解析程式先檢查「本機 DNS 快取紀錄」，若有符合資料直接回傳給應用程式。\n– 步驟 2：若本機快取找不到，接著檢查本機的「Host File」。\n– 步驟 3：若仍找不到，則向本機「指定的 DNS 伺服器」請求查詢；該伺服器先檢查此 FQDN 是否在自身管轄的「區域檔案 (Zone File)」內。\n– 步驟 4：若區域檔案中查無資料，指定的 DNS 伺服器會檢查「本身存放的快取」。\n– 步驟 5：若還是找不到，指定的 DNS 伺服器便開始向「其他 DNS 伺服器」查詢（從根網域往下逐層反覆查詢）。\n• 遞迴查詢 (Recursive Query) 與反覆查詢 (Iterative Query)\n– 遞迴查詢：多用於「DNS 用戶端對 DNS 伺服器」的查詢。伺服器收到請求後，若本身無法解析會代為向其他 DNS 伺服器查詢，最終必然回覆用戶端「對應的 IP 位址」或「找不到資料」，絕不會叫用戶端自己去問另一台 DNS 伺服器（只問結果，不理過程）。\n– 反覆查詢：多用於「DNS 伺服器對 DNS 伺服器」之間的查詢。宛如一來一往的對話：被詢問的伺服器若無最終答案，會回覆「下一層 DNS 伺服器的 IP 位址」，由指定伺服器再向該下一層伺服器詢問（例：Root → .tw. → .com.tw. → .flag.com.tw.），直到獲得 IP 或被告知找不到資料。\n• 轉送程式 (Forwarder) 與 Root DNS Server 位址來源\n– 轉送程式 (Forwarder)：基於節省頻寬與安全考量，若不希望內部 DNS 伺服器直接向外詢問根網域，可設定轉送程式將未解析的請求優先導向指定的 Y DNS 伺服器；若 Y 逾時未回應，再依設定決定是否改問根網域伺服器或直接回覆找不到資料。\n– 全球共有 13 部 Root DNS Server（FQDN 為 A.ROOT-SERVERS.NET. 至 M.ROOT-SERVERS.NET.）。每部 DNS 伺服器皆內建特殊檔案記載其 FQDN 與 IP 位址（Windows Server 為 %systemroot%\\system32\\dns\\cache.dns），無須外部協助即可連絡根網域。\n\n公式／規則／範例：\n▪ 完整查詢優先順序：1. 本機 DNS 快取 → 2. 本機 Host File → 3. 指定 DNS 區域檔案 → 4. 指定 DNS 快取 → 5. 其他 DNS 伺服器（反覆查詢）。\n▪ Windows Server 根提示檔路徑：%systemroot%\\system32\\dns\\cache.dns（可自 InterNIC 更新）。",
        "vi": "• 5 bước quy trình phân giải DNS hoàn chỉnh (Hình 12-14)\n– Bước 1: Trình phân giải (Resolver) kiểm tra Bộ nhớ đệm DNS cục bộ (Local DNS Cache) trên máy; nếu có sẽ trả IP ngay cho ứng dụng.\n– Bước 2: Nếu không có trong bộ đệm cục bộ, kiểm tra Tệp Host (Host File) trên máy.\n– Bước 3: Nếu vẫn chưa thấy, gửi yêu cầu đến Máy chủ DNS được chỉ định; máy chủ này kiểm tra xem FQDN có thuộc Tệp vùng (Zone File) do mình quản lý hay không.\n– Bước 4: Nếu không có trong Tệp vùng, Máy chủ DNS được chỉ định tiếp tục kiểm tra Bộ nhớ đệm (Cache) của chính nó.\n– Bước 5: Nếu vẫn không có, Máy chủ DNS được chỉ định bắt đầu hỏi các Máy chủ DNS khác (truy vấn lặp từ Miền gốc xuống).\n• Truy vấn đệ quy (Recursive Query) và Truy vấn lặp (Iterative Query)\n– Truy vấn đệ quy (Recursive Query): thường dùng giữa Máy khách DNS và Máy chủ DNS. Máy chủ nhận yêu cầu sẽ tự đi hỏi máy chủ khác nếu chưa biết, và chắc chắn trả về cho máy khách hoặc Địa chỉ IP tương ứng hoặc thông báo không tìm thấy dữ liệu (tuyệt đối không bảo máy khách tự đi hỏi máy chủ khác).\n– Truy vấn lặp (Iterative Query): thường dùng giữa Máy chủ DNS với Máy chủ DNS. Diễn ra qua lại từng bước: nếu máy chủ được hỏi chưa có kết quả cuối, nó sẽ phản hồi Địa chỉ IP của Máy chủ DNS tầng kế tiếp để máy chủ hỏi tự liên hệ tiếp (ví dụ: Root -> .tw. -> .com.tw. -> .flag.com.tw.) cho đến khi có IP hoặc không tồn tại.\n• Bộ chuyển tiếp (Forwarder) và tệp gợi ý Root DNS Server\n– Bộ chuyển tiếp (Forwarder): vì lý do tiết kiệm băng thông hoặc bảo mật không muốn máy chủ nội bộ hỏi thẳng Root Server, có thể cấu hình chuyển tiếp yêu cầu chưa giải quyết sang Máy chủ DNS Y chỉ định; nếu Y quá thời gian không phản hồi, máy chủ X mới tùy cấu hình hỏi tiếp Root Server hoặc báo lỗi không tìm thấy.\n– Toàn cầu có 13 Máy chủ DNS gốc (Root DNS Server, từ A.ROOT-SERVERS.NET. đến M.ROOT-SERVERS.NET.). Mỗi Máy chủ DNS đều có tệp đặc biệt lưu sẵn FQDN và IP của chúng (trên Windows Server là %systemroot%\\system32\\dns\\cache.dns) để liên hệ trực tiếp không cần trợ giúp ngoài.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Thứ tự ưu tiên tra cứu 5 bước: 1. Cache cục bộ -> 2. Host File -> 3. Zone File của DNS chỉ định -> 4. Cache của DNS chỉ định -> 5. Máy chủ DNS khác (Truy vấn lặp).\n▪ Đường dẫn tệp Root Hints trên Windows Server: %systemroot%\\system32\\dns\\cache.dns (có thể tải bản cập nhật từ InterNIC)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "遞迴查詢 (Recursive Query)",
              "反覆查詢 (Iterative Query)"
            ],
            "rows": [
              [
                "主要發生對象",
                "DNS 用戶端 → 指定的 DNS 伺服器",
                "DNS 伺服器 ↔ 其他各層 DNS 伺服器"
              ],
              [
                "查詢負擔所在",
                "由指定的 DNS 伺服器代為向各方追查到底",
                "由發起查詢的伺服器依指引逐層接續詢問"
              ],
              [
                "查無最終資料時之回應",
                "由伺服器繼續查完，最後只回傳 IP 或「找不到資料」",
                "受詢伺服器回傳「另一部（下一層）DNS 伺服器的 IP 位址」"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "Truy vấn đệ quy (Recursive Query)",
              "Truy vấn lặp (Iterative Query)"
            ],
            "rows": [
              [
                "Đối tượng thường dùng",
                "Máy khách DNS -> Máy chủ DNS được chỉ định",
                "Máy chủ DNS <-> Các Máy chủ DNS khác"
              ],
              [
                "Bên chịu trách nhiệm tra cứu",
                "Máy chủ DNS được chỉ định phải tìm ra kết quả cuối cùng",
                "Máy chủ gửi yêu cầu tự đi hỏi lần lượt từng máy chủ theo gợi ý"
              ],
              [
                "Phản hồi khi chưa có đáp án cuối",
                "Không đẩy trách nhiệm; chỉ trả về IP hoặc báo không tìm thấy",
                "Trả về Địa chỉ IP của một Máy chủ DNS khác (tầng dưới kế tiếp)"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch12-c08",
      "no": 8,
      "title": {
        "zh": "DNS 資源紀錄 (Resource Records, RR)",
        "vi": "Bản ghi tài nguyên DNS (Resource Records, RR)"
      },
      "definition": {
        "zh": "建立 DNS 區域後，必須在區域檔案 (Zone File) 內新增描述網域授權與主機對應關係的紀錄資料，這些資料即稱為「資源紀錄」(Resource Record, RR)。",
        "vi": "Sau khi tạo Vùng (Zone), quản trị viên cần thêm các bản ghi vào Tệp vùng (Zone File) để mô tả quyền hạn quản trị và ánh xạ tên - địa chỉ; những mục dữ liệu này được gọi là Bản ghi tài nguyên (Resource Record, RR)."
      },
      "why": {
        "zh": "網域內除了需要將主機名稱對應到 IP 位址外，還須指明誰是區域管理員與授權伺服器、哪部主機負責收發郵件、同一台主機有哪些別名，以及如何由 IP 反查主機名稱等資訊，因此需要多種標準化類型的資源紀錄來分別記載。",
        "vi": "Ngoài việc ánh xạ FQDN sang Địa chỉ IP, một vùng DNS còn cần khai báo thông tin ủy quyền và người quản trị, chỉ định máy chủ nhận thư điện tử, tạo nhiều bí danh cho cùng một máy chủ vật lý, cũng như hỗ trợ tra cứu ngược từ IP sang tên miền. Vì vậy cần nhiều loại Bản ghi tài nguyên (Resource Record) chuyên biệt."
      },
      "content": {
        "zh": "• 管理與授權相關紀錄 (SOA、NS)\n– SOA (Start of Authority，起始授權)：記錄此區域的授權資訊，包含主要名稱伺服器、區域管理負責人之電子郵件帳號、修改版次、每筆紀錄在快取中存放的時間等。\n– NS (Name Server，名稱伺服器)：用來記錄管轄此區域的名稱伺服器，包含主要名稱伺服器與次要名稱伺服器。\n• 位址對應與別名紀錄 (A、CNAME、PTR)\n– A (Address，位址)：表示 FQDN 所對應的 IP 位址，是進行正向名稱解析時對照的核心資料。\n– CNAME (Canonical Name，別名)：記錄某台主機的別名。當同一部主機同時提供 Web 與 FTP 等多種服務時，可用 CNAME 讓多個不同的 FQDN 連結到同一部主機。\n– PTR (Pointer，反向查詢指標)：進行反向查詢（由 IP 位址查出 FQDN）時所利用的紀錄類型。\n• 郵件交換與主機資訊紀錄 (MX、HINFO)\n– MX (Mail Exchanger，郵件交換器)：設定此網域所使用的郵件伺服器。一個網域可設定多部郵件伺服器，並須指定代表優先順序的數字；數字愈小，優先順序愈高（0 為最高優先順序）。\n– HINFO (Host Information，主機資訊)：儲存某主機的軟硬體資料，例如 CPU 類型、作業系統類型等，於有人查詢時回應。\n\n公式／規則／範例：\n▪ MX 優先順序規則：優先數字愈小，優先順序愈高（0 為最高優先順序）。\n▪ 常見 7 種資源紀錄縮寫：SOA、NS、A、CNAME、MX、PTR、HINFO。",
        "vi": "• Nhóm bản ghi ủy quyền và máy chủ tên (SOA, NS)\n– SOA (Start of Authority - Khởi đầu thẩm quyền): lưu thông tin thẩm quyền của vùng, gồm Máy chủ tên chính, email người phụ trách quản lý vùng, số phiên bản chỉnh sửa và thời gian lưu trong Cache của từng bản ghi.\n– NS (Name Server - Máy chủ tên): liệt kê các Máy chủ tên quản lý vùng này, bao gồm cả Primary Name Server và Secondary Name Server.\n• Nhóm bản ghi ánh xạ địa chỉ và bí danh (A, CNAME, PTR)\n– A (Address - Địa chỉ): biểu diễn Địa chỉ IP tương ứng với FQDN, là dữ liệu đối chiếu cốt lõi khi phân giải tên xuôi.\n– CNAME (Canonical Name - Tên chuẩn / Bí danh): lưu tên bí danh của một máy chủ; khi một máy chủ đảm nhận cả Web lẫn FTP, có thể dùng CNAME để nhiều FQDN khác nhau trỏ về cùng một máy chủ.\n– PTR (Pointer - Con trỏ tra cứu ngược): loại bản ghi dùng khi thực hiện truy vấn ngược (tìm FQDN từ Địa chỉ IP).\n• Nhóm bản ghi thư điện tử và thông tin máy chủ (MX, HINFO)\n– MX (Mail Exchanger - Trình trao đổi thư): chỉ định Máy chủ thư (Mail Server) cho tên miền. Có thể đặt nhiều máy chủ thư kèm chỉ số ưu tiên; số càng nhỏ thì độ ưu tiên càng cao (0 là mức ưu tiên cao nhất).\n– HINFO (Host Information - Thông tin máy chủ): lưu thông tin phần cứng và phần mềm của máy chủ như loại CPU, hệ điều hành để phản hồi khi có truy vấn.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Quy tắc ưu tiên bản ghi MX: Giá trị số càng nhỏ, độ ưu tiên càng cao (0 là ưu tiên cao nhất).\n▪ 7 loại Bản ghi tài nguyên (Resource Record) phổ biến: SOA, NS, A, CNAME, MX, PTR, HINFO."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "紀錄類型",
              "英文全名",
              "中文名稱",
              "主要用途"
            ],
            "rows": [
              [
                "SOA",
                "Start of Authority",
                "起始授權",
                "記錄區域主要伺服器、管理員 Email、修改版次及快取存活時間等授權資訊"
              ],
              [
                "NS",
                "Name Server",
                "名稱伺服器",
                "記錄管轄此區域的主要與次要名稱伺服器"
              ],
              [
                "A",
                "Address",
                "位址",
                "記錄 FQDN 所對應的 IP 位址，用於正向名稱解析"
              ],
              [
                "CNAME",
                "Canonical Name",
                "別名",
                "為同一台主機設定多個 FQDN 別名（如同時擔任 Web 與 FTP 主機）"
              ],
              [
                "MX",
                "Mail Exchanger",
                "郵件交換器",
                "指定網域的郵件伺服器與優先順序（數字愈小愈優先，0 最高）"
              ],
              [
                "PTR",
                "Pointer",
                "反向查詢指標",
                "用於反向查詢，由 IP 位址反查對應的 FQDN"
              ],
              [
                "HINFO",
                "Host Information",
                "主機資訊",
                "儲存主機的 CPU、作業系統等軟硬體資訊"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Loại bản ghi",
              "Tên tiếng Anh",
              "Ý nghĩa tiếng Việt",
              "Công dụng chính"
            ],
            "rows": [
              [
                "SOA",
                "Start of Authority",
                "Khởi đầu thẩm quyền",
                "Lưu máy chủ chính, email quản trị viên, số phiên bản và TTL lưu đệm của vùng"
              ],
              [
                "NS",
                "Name Server",
                "Máy chủ tên",
                "Ghi nhận các Máy chủ tên chính và phụ quản lý vùng"
              ],
              [
                "A",
                "Address",
                "Địa chỉ",
                "Ánh xạ FQDN sang Địa chỉ IP trong phân giải tên xuôi"
              ],
              [
                "CNAME",
                "Canonical Name",
                "Bí danh",
                "Gán nhiều FQDN bí danh cùng trỏ tới một máy chủ (vd: vừa chạy Web vừa chạy FTP)"
              ],
              [
                "MX",
                "Mail Exchanger",
                "Trình trao đổi thư",
                "Chỉ định Mail Server của miền và thứ tự ưu tiên (số nhỏ ưu tiên cao, 0 cao nhất)"
              ],
              [
                "PTR",
                "Pointer",
                "Con trỏ ngược",
                "Dùng cho truy vấn ngược từ Địa chỉ IP sang FQDN"
              ],
              [
                "HINFO",
                "Host Information",
                "Thông tin máy chủ",
                "Lưu thông tin phần mềm, phần cứng (CPU, hệ điều hành) của máy chủ"
              ]
            ]
          }
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "net-ch12-q001",
      "chapter": "ch12",
      "no": 1,
      "question": {
        "zh": "Windows 系統會將查詢過的 FQDN 和 IP 位址儲存在快取 (cache)，若要清除此快取的紀錄，應該用下列哪一個指令？",
        "vi": "Windows 系統會將查詢過的 FQDN 和 IP 位址儲存在快取 (cache)，若要清除此快取的紀錄，應該用下列哪一個指令？"
      },
      "options": [
        {
          "key": "A",
          "zh": "ping",
          "vi": "ping"
        },
        {
          "key": "B",
          "zh": "nslookup",
          "vi": "nslookup"
        },
        {
          "key": "C",
          "zh": "ipconfig /flushdns",
          "vi": "ipconfig /flushdns"
        },
        {
          "key": "D",
          "zh": "ipconfig /all",
          "vi": "ipconfig /all"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "ping dùng gói tin ICMP Echo để kiểm tra khả năng kết nối mạng và độ trễ đến một máy đích, không xóa bộ nhớ đệm DNS.",
          "vi": "ping dùng gói tin ICMP Echo để kiểm tra khả năng kết nối mạng và độ trễ đến một máy đích, không xóa bộ nhớ đệm DNS."
        },
        "B": {
          "zh": "nslookup là công cụ dòng lệnh dùng để truy vấn trực tiếp các bản ghi DNS từ máy chủ DNS, không có chức năng xóa DNS cache của Windows.",
          "vi": "nslookup là công cụ dòng lệnh dùng để truy vấn trực tiếp các bản ghi DNS từ máy chủ DNS, không có chức năng xóa DNS cache của Windows."
        },
        "C": {
          "zh": "Trong Windows, trình phân giải DNS cục bộ (DNS Resolver) lưu tạm các cặp FQDN và IP đã tra cứu vào bộ nhớ đệm (Local DNS Cache). Lệnh ipconfig /flushdns có tác dụng xóa sạch (flush) toàn bộ bộ nhớ đệm phân giải DNS cục bộ này.",
          "vi": "Trong Windows, trình phân giải DNS cục bộ (DNS Resolver) lưu tạm các cặp FQDN và IP đã tra cứu vào bộ nhớ đệm (Local DNS Cache). Lệnh ipconfig /flushdns có tác dụng xóa sạch (flush) toàn bộ bộ nhớ đệm phân giải DNS cục bộ này."
        },
        "D": {
          "zh": "ipconfig /all chỉ hiển thị thông tin cấu hình TCP/IP chi tiết của các card mạng (bao gồm địa chỉ MAC, IP, DHCP, DNS Server), không xóa cache.",
          "vi": "ipconfig /all chỉ hiển thị thông tin cấu hình TCP/IP chi tiết của các card mạng (bao gồm địa chỉ MAC, IP, DHCP, DNS Server), không xóa cache."
        }
      },
      "tip": {
        "zh": "Nhớ cặp lệnh Windows: xem cache là ipconfig /displaydns, xóa cache là ipconfig /flushdns.",
        "vi": "Nhớ cặp lệnh Windows: xem cache là ipconfig /displaydns, xóa cache là ipconfig /flushdns."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 7: Quy trình truy vấn tên DNS (Bước 1: 本機 DNS 快取).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 7: Quy trình truy vấn tên DNS (Bước 1: 本機 DNS 快取)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q002",
      "chapter": "ch12",
      "no": 2,
      "question": {
        "zh": "伺服器查出 IP 位址回報給用戶端的動作稱為？",
        "vi": "伺服器查出 IP 位址回報給用戶端的動作稱為？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Forward Name Check",
          "vi": "Forward Name Check"
        },
        {
          "key": "B",
          "zh": "Forward Name Translation",
          "vi": "Forward Name Translation"
        },
        {
          "key": "C",
          "zh": "Forward Name Resolution",
          "vi": "Forward Name Resolution"
        },
        {
          "key": "D",
          "zh": "Forward Name Query",
          "vi": "Forward Name Query"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Forward Name Check là thuật ngữ gây nhiễu, không có trong định nghĩa chuẩn của giáo trình DNS.",
          "vi": "Forward Name Check là thuật ngữ gây nhiễu, không có trong định nghĩa chuẩn của giáo trình DNS."
        },
        "B": {
          "zh": "Forward Name Translation không phải thuật ngữ được giáo trình dùng cho thao tác máy chủ trả IP về cho máy khách.",
          "vi": "Forward Name Translation không phải thuật ngữ được giáo trình dùng cho thao tác máy chủ trả IP về cho máy khách."
        },
        "C": {
          "zh": "Theo mục 12-2-2 (trang 234) và 重點整理 mục 4 (trang 250), hành động Máy chủ DNS (DNS Server) tìm ra Địa chỉ IP từ FQDN rồi trả về cho Máy khách (Client) gọi là Phân giải tên xuôi (正向名稱解析, Forward Name Resolution), gọi tắt là Phân giải tên (名稱解析).",
          "vi": "Theo mục 12-2-2 (trang 234) và 重點整理 mục 4 (trang 250), hành động Máy chủ DNS (DNS Server) tìm ra Địa chỉ IP từ FQDN rồi trả về cho Máy khách (Client) gọi là Phân giải tên xuôi (正向名稱解析, Forward Name Resolution), gọi tắt là Phân giải tên (名稱解析)."
        },
        "D": {
          "zh": "Forward Name Query (正向名稱查詢) là hành động ngược chiều từ phía Máy khách yêu cầu Máy chủ tra cứu IP từ FQDN, không phải hành động Máy chủ báo kết quả về.",
          "vi": "Forward Name Query (正向名稱查詢) là hành động ngược chiều từ phía Máy khách yêu cầu Máy chủ tra cứu IP từ FQDN, không phải hành động Máy chủ báo kết quả về."
        }
      },
      "tip": {
        "zh": "Phân biệt chủ thể: Client hỏi = Query (查詢); Server tìm ra và trả về = Resolution (解析).",
        "vi": "Phân biệt chủ thể: Client hỏi = Query (查詢); Server tìm ra và trả về = Resolution (解析)."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 3: Host File 與 DNS 名稱解析 (Forward & Reverse Resolution).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 3: Host File 與 DNS 名稱解析 (Forward & Reverse Resolution)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q003",
      "chapter": "ch12",
      "no": 3,
      "question": {
        "zh": "電腦中的 DNS 解析程式收到查詢 FQDN 的要求時，會先向下列何者查詢？",
        "vi": "電腦中的 DNS 解析程式收到查詢 FQDN 的要求時，會先向下列何者查詢？"
      },
      "options": [
        {
          "key": "A",
          "zh": "本機 DNS 快取",
          "vi": "本機 DNS 快取"
        },
        {
          "key": "B",
          "zh": "Host File",
          "vi": "Host File"
        },
        {
          "key": "C",
          "zh": "區域檔案",
          "vi": "區域檔案"
        },
        {
          "key": "D",
          "zh": "指定的 DNS 伺服器",
          "vi": "指定的 DNS 伺服器"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo Hình 12-11 (trang 243) và Hình 12-14 (trang 247), khi Trình phân giải (Resolver) trên máy nhận yêu cầu phân giải FQDN, thứ tự kiểm tra chuẩn luôn bắt đầu ở Bước 1: kiểm tra Bộ nhớ đệm DNS cục bộ (本機 DNS 快取) trước khi đọc Host File hay hỏi máy chủ ngoài.",
          "vi": "Theo Hình 12-11 (trang 243) và Hình 12-14 (trang 247), khi Trình phân giải (Resolver) trên máy nhận yêu cầu phân giải FQDN, thứ tự kiểm tra chuẩn luôn bắt đầu ở Bước 1: kiểm tra Bộ nhớ đệm DNS cục bộ (本機 DNS 快取) trước khi đọc Host File hay hỏi máy chủ ngoài."
        },
        "B": {
          "zh": "Host File là Bước 2, chỉ được kiểm tra sau khi không tìm thấy kết quả trong 本機 DNS 快取.",
          "vi": "Host File là Bước 2, chỉ được kiểm tra sau khi không tìm thấy kết quả trong 本機 DNS 快取."
        },
        "C": {
          "zh": "區域檔案 (Zone File) nằm trên Máy chủ DNS được chỉ định, chỉ được tra cứu ở Bước 3 sau khi cả Cache cục bộ và Host File đều không có.",
          "vi": "區域檔案 (Zone File) nằm trên Máy chủ DNS được chỉ định, chỉ được tra cứu ở Bước 3 sau khi cả Cache cục bộ và Host File đều không có."
        },
        "D": {
          "zh": "指定的 DNS 伺服器 chỉ nhận yêu cầu sau khi máy cục bộ đã kiểm tra xong cả Bước 1 (本機 DNS 快取) và Bước 2 (Host File) mà vẫn không có.",
          "vi": "指定的 DNS 伺服器 chỉ nhận yêu cầu sau khi máy cục bộ đã kiểm tra xong cả Bước 1 (本機 DNS 快取) và Bước 2 (Host File) mà vẫn không có."
        }
      },
      "tip": {
        "zh": "Nhớ trình tự 1-2-3-4-5: Cache máy mình -> Host File máy mình -> Zone File của DNS Server -> Cache của DNS Server -> DNS Server khác.",
        "vi": "Nhớ trình tự 1-2-3-4-5: Cache máy mình -> Host File máy mình -> Zone File của DNS Server -> Cache của DNS Server -> DNS Server khác."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 7: Quy trình truy vấn tên DNS (5 bước phân giải).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 7: Quy trình truy vấn tên DNS (5 bước phân giải)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q004",
      "chapter": "ch12",
      "no": 4,
      "question": {
        "zh": "以下何者為標準的 FQDN？",
        "vi": "以下何者為標準的 FQDN？"
      },
      "options": [
        {
          "key": "A",
          "zh": "vito",
          "vi": "vito"
        },
        {
          "key": "B",
          "zh": "vito@flag.com",
          "vi": "vito@flag.com"
        },
        {
          "key": "C",
          "zh": "vito.flag.com.",
          "vi": "vito.flag.com."
        },
        {
          "key": "D",
          "zh": "vito.flag.com.tw",
          "vi": "vito.flag.com.tw"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "vito mới chỉ là tên máy chủ đơn lẻ (Host Name), thiếu hoàn toàn phần tên miền và dấu chấm gốc.",
          "vi": "vito mới chỉ là tên máy chủ đơn lẻ (Host Name), thiếu hoàn toàn phần tên miền và dấu chấm gốc."
        },
        "B": {
          "zh": "vito@flag.com có ký tự @, đây là định dạng địa chỉ thư điện tử (Email Address) chứ không phải FQDN.",
          "vi": "vito@flag.com có ký tự @, đây là định dạng địa chỉ thư điện tử (Email Address) chứ không phải FQDN."
        },
        "C": {
          "zh": "Theo mục 12-2-1 (trang 233), một Tên miền đầy đủ (FQDN) chuẩn bắt buộc phải gồm 主機名稱 + 網域名稱 + dấu chấm cuối . đại diện cho Miền gốc (Root Domain). Đáp án C (vito.flag.com.) có đầy đủ tên máy chủ, tên miền và dấu chấm . kết thúc.",
          "vi": "Theo mục 12-2-1 (trang 233), một Tên miền đầy đủ (FQDN) chuẩn bắt buộc phải gồm 主機名稱 + 網域名稱 + dấu chấm cuối . đại diện cho Miền gốc (Root Domain). Đáp án C (vito.flag.com.) có đầy đủ tên máy chủ, tên miền và dấu chấm . kết thúc."
        },
        "D": {
          "zh": "vito.flag.com.tw thiếu dấu chấm . ở cuối đại diện cho Root Domain; giáo trình nhấn mạnh chưa có dấu chấm cuối thì chưa tính là FQDN chuẩn.",
          "vi": "vito.flag.com.tw thiếu dấu chấm . ở cuối đại diện cho Root Domain; giáo trình nhấn mạnh chưa có dấu chấm cuối thì chưa tính là FQDN chuẩn."
        }
      },
      "tip": {
        "zh": "Đề hỏi '標準的 FQDN' thì nhất định phải soi dấu chấm . ở tận cùng bên phải!",
        "vi": "Đề hỏi '標準的 FQDN' thì nhất định phải soi dấu chấm . ở tận cùng bên phải!"
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 2: DNS 基礎觀念與完整網域名稱 (FQDN).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 2: DNS 基礎觀念與完整網域名稱 (FQDN)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q005",
      "chapter": "ch12",
      "no": 5,
      "question": {
        "zh": "以下關於次要名稱伺服器的描述，何者有誤？",
        "vi": "以下關於次要名稱伺服器的描述，何者有誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "同一區域中可有多台次要名稱伺服器",
          "vi": "同一區域中可有多台次要名稱伺服器"
        },
        {
          "key": "B",
          "zh": "次要名稱伺服器上的區域檔案是唯讀的",
          "vi": "次要名稱伺服器上的區域檔案是唯讀的"
        },
        {
          "key": "C",
          "zh": "架設次要名稱伺服器具備容錯的優點",
          "vi": "架設次要名稱伺服器具備容錯的優點"
        },
        {
          "key": "D",
          "zh": "會和主要名稱伺服器互相交換區域檔案內容",
          "vi": "會和主要名稱伺服器互相交換區域檔案內容"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng với giáo trình: một Vùng (Zone) có thể không có hoặc có nhiều Máy chủ tên phụ.",
          "vi": "Đúng với giáo trình: một Vùng (Zone) có thể không có hoặc có nhiều Máy chủ tên phụ."
        },
        "B": {
          "zh": "Đúng với giáo trình: sau khi Zone Transfer thành công, tệp vùng trên máy chủ phụ được đặt thuộc tính Chỉ đọc (唯讀, Read Only).",
          "vi": "Đúng với giáo trình: sau khi Zone Transfer thành công, tệp vùng trên máy chủ phụ được đặt thuộc tính Chỉ đọc (唯讀, Read Only)."
        },
        "C": {
          "zh": "Đúng với giáo trình: các đơn vị thường dựng Secondary Name Server để đạt khả năng chịu lỗi (容錯, Fault Tolerance) và cân bằng tải.",
          "vi": "Đúng với giáo trình: các đơn vị thường dựng Secondary Name Server để đạt khả năng chịu lỗi (容錯, Fault Tolerance) và cân bằng tải."
        },
        "D": {
          "zh": "Theo mục 12-3-6 (trang 242), Máy chủ tên phụ (Secondary Name Server) chỉ sao chép một chiều Tệp vùng (Zone File) từ máy chủ khác thông qua Truyền vùng (Zone Transfer) và lưu ở chế độ Chỉ đọc (唯讀). Nó không được phép sửa dữ liệu và không 'trao đổi qua lại' (hai chiều) nội dung tệp vùng với Máy chủ tên chính (Primary Name Server).",
          "vi": "Theo mục 12-3-6 (trang 242), Máy chủ tên phụ (Secondary Name Server) chỉ sao chép một chiều Tệp vùng (Zone File) từ máy chủ khác thông qua Truyền vùng (Zone Transfer) và lưu ở chế độ Chỉ đọc (唯讀). Nó không được phép sửa dữ liệu và không 'trao đổi qua lại' (hai chiều) nội dung tệp vùng với Máy chủ tên chính (Primary Name Server)."
        }
      },
      "tip": {
        "zh": "Zone Transfer là sao chép MỘT CHIỀU từ Primary/nguồn sang Secondary (Read Only), không phải đồng bộ hai chiều.",
        "vi": "Zone Transfer là sao chép MỘT CHIỀU từ Primary/nguồn sang Secondary (Read Only), không phải đồng bộ hai chiều."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 6: Các loại Máy chủ DNS (次要名稱伺服器).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 6: Các loại Máy chủ DNS (次要名稱伺服器)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q006",
      "chapter": "ch12",
      "no": 6,
      "question": {
        "zh": "在傳輸層 (Transport Layer) 傳送 DNS 封包時，預設會採用哪一種通訊協定？",
        "vi": "在傳輸層 (Transport Layer) 傳送 DNS 封包時，預設會採用哪一種通訊協定？"
      },
      "options": [
        {
          "key": "A",
          "zh": "TCP",
          "vi": "TCP"
        },
        {
          "key": "B",
          "zh": "HTTP",
          "vi": "HTTP"
        },
        {
          "key": "C",
          "zh": "DCP",
          "vi": "DCP"
        },
        {
          "key": "D",
          "zh": "UDP",
          "vi": "UDP"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "TCP (cổng 53) chỉ được DNS dùng trong trường hợp đặc biệt như Truyền vùng (Zone Transfer) hoặc khi gói tin phản hồi vượt quá giới hạn kích thước UDP (512 byte), không phải mặc định cho truy vấn thông thường.",
          "vi": "TCP (cổng 53) chỉ được DNS dùng trong trường hợp đặc biệt như Truyền vùng (Zone Transfer) hoặc khi gói tin phản hồi vượt quá giới hạn kích thước UDP (512 byte), không phải mặc định cho truy vấn thông thường."
        },
        "B": {
          "zh": "HTTP là giao thức truyền siêu văn bản ở Tầng ứng dụng (Application Layer), không phải giao thức Tầng giao vận.",
          "vi": "HTTP là giao thức truyền siêu văn bản ở Tầng ứng dụng (Application Layer), không phải giao thức Tầng giao vận."
        },
        "C": {
          "zh": "DCP không phải giao thức truyền tải chuẩn của bộ giao thức TCP/IP.",
          "vi": "DCP không phải giao thức truyền tải chuẩn của bộ giao thức TCP/IP."
        },
        "D": {
          "zh": "Theo chuẩn TCP/IP, các truy vấn DNS thông thường yêu cầu tốc độ nhanh và kích thước gói tin nhỏ nên mặc định sử dụng giao thức UDP (cổng 53) ở Tầng giao vận (Transport Layer).",
          "vi": "Theo chuẩn TCP/IP, các truy vấn DNS thông thường yêu cầu tốc độ nhanh và kích thước gói tin nhỏ nên mặc định sử dụng giao thức UDP (cổng 53) ở Tầng giao vận (Transport Layer)."
        }
      },
      "tip": {
        "zh": "Truy vấn DNS mặc định dùng UDP port 53; chỉ Zone Transfer hoặc gói tin lớn mới chuyển sang TCP port 53.",
        "vi": "Truy vấn DNS mặc định dùng UDP port 53; chỉ Zone Transfer hoặc gói tin lớn mới chuyển sang TCP port 53."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 1 & 7: 應用層定位與 DNS 查詢通訊協定 (UDP 53 預設查詢).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 1 & 7: 應用層定位與 DNS 查詢通訊協定 (UDP 53 預設查詢)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q007",
      "chapter": "ch12",
      "no": 7,
      "question": {
        "zh": "利用 IP 位址來查詢 FQDN 的動作稱為？",
        "vi": "利用 IP 位址來查詢 FQDN 的動作稱為？"
      },
      "options": [
        {
          "key": "A",
          "zh": "遞迴查詢",
          "vi": "遞迴查詢"
        },
        {
          "key": "B",
          "zh": "反覆查詢",
          "vi": "反覆查詢"
        },
        {
          "key": "C",
          "zh": "正向名稱查詢",
          "vi": "正向名稱查詢"
        },
        {
          "key": "D",
          "zh": "反向查詢",
          "vi": "反向查詢"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "遞迴查詢 (Recursive Query) là chế độ truy vấn mà máy chủ DNS nhận nhiệm vụ hỏi hộ cho đến khi có đáp án cuối cho máy khách, không phân loại theo chiều IP -> FQDN.",
          "vi": "遞迴查詢 (Recursive Query) là chế độ truy vấn mà máy chủ DNS nhận nhiệm vụ hỏi hộ cho đến khi có đáp án cuối cho máy khách, không phân loại theo chiều IP -> FQDN."
        },
        "B": {
          "zh": "反覆查詢 (Iterative Query) là chế độ hỏi từng bước giữa các máy chủ DNS (nhận IP máy chủ kế tiếp), không phải tên gọi của thao tác tra IP sang FQDN.",
          "vi": "反覆查詢 (Iterative Query) là chế độ hỏi từng bước giữa các máy chủ DNS (nhận IP máy chủ kế tiếp), không phải tên gọi của thao tác tra IP sang FQDN."
        },
        "C": {
          "zh": "正向名稱查詢 (Forward Name Query) là chiều ngược lại: dùng FQDN để tra cứu Địa chỉ IP.",
          "vi": "正向名稱查詢 (Forward Name Query) là chiều ngược lại: dùng FQDN để tra cứu Địa chỉ IP."
        },
        "D": {
          "zh": "Theo phần Tip ở trang 234, hành động yêu cầu tra cứu ngược từ Địa chỉ IP để tìm ra FQDN tương ứng được gọi là Truy vấn tên ngược (Reverse Name Query), gọi tắt là Truy vấn ngược (反向查詢).",
          "vi": "Theo phần Tip ở trang 234, hành động yêu cầu tra cứu ngược từ Địa chỉ IP để tìm ra FQDN tương ứng được gọi là Truy vấn tên ngược (Reverse Name Query), gọi tắt là Truy vấn ngược (反向查詢)."
        }
      },
      "tip": {
        "zh": "FQDN -> IP là 正向 (Forward); IP -> FQDN là 反向 (Reverse).",
        "vi": "FQDN -> IP là 正向 (Forward); IP -> FQDN là 反向 (Reverse)."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 3: Host File 與 DNS 名稱解析 (反向查詢).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 3: Host File 與 DNS 名稱解析 (反向查詢)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q008",
      "chapter": "ch12",
      "no": 8,
      "question": {
        "zh": "『http://www.flag.com.tw.』中的 com 代表的是？",
        "vi": "『http://www.flag.com.tw.』中的 com 代表的是？"
      },
      "options": [
        {
          "key": "A",
          "zh": "國家",
          "vi": "國家"
        },
        {
          "key": "B",
          "zh": "組織性質",
          "vi": "組織性質"
        },
        {
          "key": "C",
          "zh": "組織名稱",
          "vi": "組織名稱"
        },
        {
          "key": "D",
          "zh": "主機名稱",
          "vi": "主機名稱"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Đại diện cho quốc gia (國家) trong địa chỉ này là .tw (Đài Loan), không phải com.",
          "vi": "Đại diện cho quốc gia (國家) trong địa chỉ này là .tw (Đài Loan), không phải com."
        },
        "B": {
          "zh": "Theo mục 12-3-2 và 12-3-3 (trang 236–238), .com là ký hiệu phân loại theo tính chất tổ chức (組織性質), đại diện cho cơ quan kinh doanh/lợi nhuận (khác với .org phi lợi nhuận hay .edu giáo dục).",
          "vi": "Theo mục 12-3-2 và 12-3-3 (trang 236–238), .com là ký hiệu phân loại theo tính chất tổ chức (組織性質), đại diện cho cơ quan kinh doanh/lợi nhuận (khác với .org phi lợi nhuận hay .edu giáo dục)."
        },
        "C": {
          "zh": "Đại diện cho tên tổ chức (組織名稱) trong địa chỉ này là flag (công ty Flag), không phải com.",
          "vi": "Đại diện cho tên tổ chức (組織名稱) trong địa chỉ này là flag (công ty Flag), không phải com."
        },
        "D": {
          "zh": "Đại diện cho tên máy chủ (主機名稱) trong địa chỉ này là www, không phải com.",
          "vi": "Đại diện cho tên máy chủ (主機名稱) trong địa chỉ này là www, không phải com."
        }
      },
      "tip": {
        "zh": "Tách từng khúc từ phải sang trái của www.flag.com.tw.: . (Root) -> tw (Quốc gia) -> com (Tính chất tổ chức) -> flag (Tên tổ chức) -> www (Tên máy chủ).",
        "vi": "Tách từng khúc từ phải sang trái của www.flag.com.tw.: . (Root) -> tw (Quốc gia) -> com (Tính chất tổ chức) -> flag (Tên tổ chức) -> www (Tên máy chủ)."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 4: DNS 樹狀階層架構 (頂層與第二層網域).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 4: DNS 樹狀階層架構 (頂層與第二層網域)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q009",
      "chapter": "ch12",
      "no": 9,
      "question": {
        "zh": "Windows 解析 FQDN 的第一步是檢查何處？",
        "vi": "Windows 解析 FQDN 的第一步是檢查何處？"
      },
      "options": [
        {
          "key": "A",
          "zh": "DNS 伺服器的 zone file",
          "vi": "DNS 伺服器的 zone file"
        },
        {
          "key": "B",
          "zh": "本機的 Host file",
          "vi": "本機的 Host file"
        },
        {
          "key": "C",
          "zh": "DNS 伺服器的快取紀錄",
          "vi": "DNS 伺服器的快取紀錄"
        },
        {
          "key": "D",
          "zh": "本機的快取紀錄",
          "vi": "本機的快取紀錄"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "DNS 伺服器的 zone file chỉ được kiểm tra ở Bước 3, sau khi đã qua Cache cục bộ và Host File cục bộ.",
          "vi": "DNS 伺服器的 zone file chỉ được kiểm tra ở Bước 3, sau khi đã qua Cache cục bộ và Host File cục bộ."
        },
        "B": {
          "zh": "本機的 Host file là Bước 2, chỉ kiểm tra sau khi 本機的快取紀錄 không có kết quả.",
          "vi": "本機的 Host file là Bước 2, chỉ kiểm tra sau khi 本機的快取紀錄 không có kết quả."
        },
        "C": {
          "zh": "DNS 伺服器的快取紀錄 là Bước 4, chỉ kiểm tra khi Zone File của máy chủ DNS đó không chứa tên miền cần tìm.",
          "vi": "DNS 伺服器的快取紀錄 là Bước 4, chỉ kiểm tra khi Zone File của máy chủ DNS đó không chứa tên miền cần tìm."
        },
        "D": {
          "zh": "Theo quy trình 5 bước trong mục 12-4 (trang 243, 247), khi Windows phân giải FQDN, bước đầu tiên (Bước 1) luôn là kiểm tra bản ghi trong bộ nhớ đệm cục bộ (本機的快取紀錄, Local DNS Cache).",
          "vi": "Theo quy trình 5 bước trong mục 12-4 (trang 243, 247), khi Windows phân giải FQDN, bước đầu tiên (Bước 1) luôn là kiểm tra bản ghi trong bộ nhớ đệm cục bộ (本機的快取紀錄, Local DNS Cache)."
        }
      },
      "tip": {
        "zh": "Luôn kiểm tra 'bộ nhớ đệm trên chính máy mình' (本機的快取紀錄) trước cả Host File.",
        "vi": "Luôn kiểm tra 'bộ nhớ đệm trên chính máy mình' (本機的快取紀錄) trước cả Host File."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 7: Quy trình truy vấn tên DNS (Bước 1).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 7: Quy trình truy vấn tên DNS (Bước 1)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q010",
      "chapter": "ch12",
      "no": 10,
      "question": {
        "zh": "下列何者不是組成 FQDN 的要素：",
        "vi": "下列何者不是組成 FQDN 的要素："
      },
      "options": [
        {
          "key": "A",
          "zh": "主機名稱",
          "vi": "主機名稱"
        },
        {
          "key": "B",
          "zh": "網域名稱",
          "vi": "網域名稱"
        },
        {
          "key": "C",
          "zh": "句號",
          "vi": "句號"
        },
        {
          "key": "D",
          "zh": "逗號",
          "vi": "逗號"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "主機名稱 (Host Name, như www) là thành phần bắt buộc đứng đầu của FQDN.",
          "vi": "主機名稱 (Host Name, như www) là thành phần bắt buộc đứng đầu của FQDN."
        },
        "B": {
          "zh": "網域名稱 (Domain Name, như flag.com.tw) là thành phần bắt buộc xác định miền chứa máy chủ.",
          "vi": "網域名稱 (Domain Name, như flag.com.tw) là thành phần bắt buộc xác định miền chứa máy chủ."
        },
        "C": {
          "zh": "句號 (dấu chấm .) vừa ngăn cách các nhãn vừa kết thúc FQDN để biểu thị Miền gốc (Root Domain).",
          "vi": "句號 (dấu chấm .) vừa ngăn cách các nhãn vừa kết thúc FQDN để biểu thị Miền gốc (Root Domain)."
        },
        "D": {
          "zh": "Theo mục 12-2-1 (trang 232) và 重點整理 mục 1 (trang 250), FQDN được cấu thành từ 主機名稱 + 網域名稱 + . (dấu chấm / 句號). Dấu phẩy (逗號) không nằm trong cấu trúc của FQDN.",
          "vi": "Theo mục 12-2-1 (trang 232) và 重點整理 mục 1 (trang 250), FQDN được cấu thành từ 主機名稱 + 網域名稱 + . (dấu chấm / 句號). Dấu phẩy (逗號) không nằm trong cấu trúc của FQDN."
        }
      },
      "tip": {
        "zh": "FQDN chỉ dùng dấu chấm (句號 .), không bao giờ dùng dấu phẩy (逗號 ,).",
        "vi": "FQDN chỉ dùng dấu chấm (句號 .), không bao giờ dùng dấu phẩy (逗號 ,)."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 2: DNS 基礎觀念與完整網域名稱 (FQDN).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 2: DNS 基礎觀念與完整網域名稱 (FQDN)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q011",
      "chapter": "ch12",
      "no": 11,
      "question": {
        "zh": "下列何者不是 DNS 資源紀錄？",
        "vi": "下列何者不是 DNS 資源紀錄？"
      },
      "options": [
        {
          "key": "A",
          "zh": "A",
          "vi": "A"
        },
        {
          "key": "B",
          "zh": "B",
          "vi": "B"
        },
        {
          "key": "C",
          "zh": "MX",
          "vi": "MX"
        },
        {
          "key": "D",
          "zh": "SOA",
          "vi": "SOA"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "A (Address) là bản ghi tài nguyên chuẩn dùng để ánh xạ FQDN sang địa chỉ IPv4.",
          "vi": "A (Address) là bản ghi tài nguyên chuẩn dùng để ánh xạ FQDN sang địa chỉ IPv4."
        },
        "B": {
          "zh": "Theo mục 12-5 (trang 248–249), các Bản ghi tài nguyên (Resource Record) DNS phổ biến gồm SOA, NS, A, CNAME, MX, PTR, HINFO; không hề tồn tại loại bản ghi mang tên B.",
          "vi": "Theo mục 12-5 (trang 248–249), các Bản ghi tài nguyên (Resource Record) DNS phổ biến gồm SOA, NS, A, CNAME, MX, PTR, HINFO; không hề tồn tại loại bản ghi mang tên B."
        },
        "C": {
          "zh": "MX (Mail Exchanger) là bản ghi tài nguyên chuẩn dùng để chỉ định máy chủ thư điện tử của miền.",
          "vi": "MX (Mail Exchanger) là bản ghi tài nguyên chuẩn dùng để chỉ định máy chủ thư điện tử của miền."
        },
        "D": {
          "zh": "SOA (Start of Authority) là bản ghi tài nguyên chuẩn chứa thông tin thẩm quyền của vùng.",
          "vi": "SOA (Start of Authority) là bản ghi tài nguyên chuẩn chứa thông tin thẩm quyền của vùng."
        }
      },
      "tip": {
        "zh": "Thuộc bộ 7 bản ghi trong sách: SOA, NS, A, CNAME, MX, PTR, HINFO (không có B!).",
        "vi": "Thuộc bộ 7 bản ghi trong sách: SOA, NS, A, CNAME, MX, PTR, HINFO (không có B!)."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 8: Bản ghi tài nguyên DNS (Resource Records).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 8: Bản ghi tài nguyên DNS (Resource Records)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q012",
      "chapter": "ch12",
      "no": 12,
      "question": {
        "zh": "下列何者為 DNS 服務不正常所造成？",
        "vi": "下列何者為 DNS 服務不正常所造成？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Ping 不到網站的 IP 位址",
          "vi": "Ping 不到網站的 IP 位址"
        },
        {
          "key": "B",
          "zh": "Ping 不到網站的網域名稱",
          "vi": "Ping 不到網站的網域名稱"
        },
        {
          "key": "C",
          "zh": "可 Ping 到網站的 IP 位址，Ping 不到網站的網域名稱",
          "vi": "可 Ping 到網站的 IP 位址，Ping 不到網站的網域名稱"
        },
        {
          "key": "D",
          "zh": "可 Ping 到網站的網域名稱，Ping 不到網站的 IP 位址",
          "vi": "可 Ping 到網站的網域名稱，Ping 不到網站的 IP 位址"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Không ping được Địa chỉ IP thường do đứt kết nối mạng, định tuyến lỗi hoặc tường lửa chặn ICMP, không phải lỗi phân giải DNS.",
          "vi": "Không ping được Địa chỉ IP thường do đứt kết nối mạng, định tuyến lỗi hoặc tường lửa chặn ICMP, không phải lỗi phân giải DNS."
        },
        "B": {
          "zh": "Chỉ nói không ping được tên miền chưa loại trừ được khả năng mạng bị mất kết nối hoàn toàn (khi mất mạng thì cũng không ping được cả IP lẫn tên miền); đáp án C chính xác và đầy đủ hơn.",
          "vi": "Chỉ nói không ping được tên miền chưa loại trừ được khả năng mạng bị mất kết nối hoàn toàn (khi mất mạng thì cũng không ping được cả IP lẫn tên miền); đáp án C chính xác và đầy đủ hơn."
        },
        "C": {
          "zh": "Khi vẫn ping được Địa chỉ IP của trang web chứng tỏ kết nối mạng tầng IP/vật lý hoàn toàn bình thường, nhưng lại không ping được bằng tên miền chứng tỏ khâu phân giải tên miền sang IP do dịch vụ DNS đảm nhiệm đang gặp sự cố.",
          "vi": "Khi vẫn ping được Địa chỉ IP của trang web chứng tỏ kết nối mạng tầng IP/vật lý hoàn toàn bình thường, nhưng lại không ping được bằng tên miền chứng tỏ khâu phân giải tên miền sang IP do dịch vụ DNS đảm nhiệm đang gặp sự cố."
        },
        "D": {
          "zh": "Nếu ping được tên miền thì DNS bắt buộc phải phân giải được ra IP rồi mới gửi gói ICMP tới IP đó được, nên tình huống ping được tên miền mà không ping được IP là mâu thuẫn kỹ thuật (trừ khi gõ sai IP).",
          "vi": "Nếu ping được tên miền thì DNS bắt buộc phải phân giải được ra IP rồi mới gửi gói ICMP tới IP đó được, nên tình huống ping được tên miền mà không ping được IP là mâu thuẫn kỹ thuật (trừ khi gõ sai IP)."
        }
      },
      "tip": {
        "zh": "Mẹo chẩn đoán mạng kinh điển: Ping IP được + Ping Domain hỏng = Lỗi DNS!",
        "vi": "Mẹo chẩn đoán mạng kinh điển: Ping IP được + Ping Domain hỏng = Lỗi DNS!"
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 2 & 3: Vai trò ánh xạ FQDN sang IP của DNS.",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 2 & 3: Vai trò ánh xạ FQDN sang IP của DNS."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q013",
      "chapter": "ch12",
      "no": 13,
      "question": {
        "zh": "DNS 架構的最上層稱為？",
        "vi": "DNS 架構的最上層稱為？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Top Level Domain",
          "vi": "Top Level Domain"
        },
        {
          "key": "B",
          "zh": "Root Domain",
          "vi": "Root Domain"
        },
        {
          "key": "C",
          "zh": "First Domain",
          "vi": "First Domain"
        },
        {
          "key": "D",
          "zh": "Top Layer Domain",
          "vi": "Top Layer Domain"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Top Level Domain (頂層網域, TLD) là tầng thứ 2 ngay bên dưới Root Domain (như .tw, .com).",
          "vi": "Top Level Domain (頂層網域, TLD) là tầng thứ 2 ngay bên dưới Root Domain (như .tw, .com)."
        },
        "B": {
          "zh": "Theo mục 12-3-1 (trang 236) và 重點整理 mục 7 (trang 250), tầng cao nhất trên đỉnh kiến trúc cây DNS là Miền gốc (根網域, Root Domain).",
          "vi": "Theo mục 12-3-1 (trang 236) và 重點整理 mục 7 (trang 250), tầng cao nhất trên đỉnh kiến trúc cây DNS là Miền gốc (根網域, Root Domain)."
        },
        "C": {
          "zh": "First Domain không phải tên gọi chuẩn của bất kỳ tầng nào trong kiến trúc DNS.",
          "vi": "First Domain không phải tên gọi chuẩn của bất kỳ tầng nào trong kiến trúc DNS."
        },
        "D": {
          "zh": "Top Layer Domain là tên gây nhiễu nhái theo Top Level Domain, không tồn tại trong chuẩn DNS.",
          "vi": "Top Layer Domain là tên gây nhiễu nhái theo Top Level Domain, không tồn tại trong chuẩn DNS."
        }
      },
      "tip": {
        "zh": "Đừng bị chữ 'Top' trong Top Level Domain đánh lừa: đỉnh cao nhất của cây là Root Domain (.).",
        "vi": "Đừng bị chữ 'Top' trong Top Level Domain đánh lừa: đỉnh cao nhất của cây là Root Domain (.)."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 4: Kiến trúc phân cấp hình cây của DNS (根網域).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 4: Kiến trúc phân cấp hình cây của DNS (根網域)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q014",
      "chapter": "ch12",
      "no": 14,
      "question": {
        "zh": "Zone 的資料變動時會記錄到何處？",
        "vi": "Zone 的資料變動時會記錄到何處？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Secondary Name Server",
          "vi": "Secondary Name Server"
        },
        {
          "key": "B",
          "zh": "Cache Only Server",
          "vi": "Cache Only Server"
        },
        {
          "key": "C",
          "zh": "Global Name Server",
          "vi": "Global Name Server"
        },
        {
          "key": "D",
          "zh": "Primary Name Server",
          "vi": "Primary Name Server"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Secondary Name Server chỉ giữ bản sao Chỉ đọc (Read Only), không cho phép ghi trực tiếp thay đổi dữ liệu Zone.",
          "vi": "Secondary Name Server chỉ giữ bản sao Chỉ đọc (Read Only), không cho phép ghi trực tiếp thay đổi dữ liệu Zone."
        },
        "B": {
          "zh": "Cache Only Server không quản lý bất kỳ Zone nào và không có Zone File.",
          "vi": "Cache Only Server không quản lý bất kỳ Zone nào và không có Zone File."
        },
        "C": {
          "zh": "Global Name Server không phải loại máy chủ quản lý Zone File trong phân loại 3 loại máy chủ DNS của giáo trình.",
          "vi": "Global Name Server không phải loại máy chủ quản lý Zone File trong phân loại 3 loại máy chủ DNS của giáo trình."
        },
        "D": {
          "zh": "Theo mục 12-3-6 (trang 242), Máy chủ tên chính (主要名稱伺服器, Primary Name Server) lưu bản gốc Zone File, nên khi dữ liệu trong Zone có thay đổi thì mọi cập nhật đều phải ghi trực tiếp vào Primary Name Server.",
          "vi": "Theo mục 12-3-6 (trang 242), Máy chủ tên chính (主要名稱伺服器, Primary Name Server) lưu bản gốc Zone File, nên khi dữ liệu trong Zone có thay đổi thì mọi cập nhật đều phải ghi trực tiếp vào Primary Name Server."
        }
      },
      "tip": {
        "zh": "Chỉ duy nhất Primary Name Server (Master) có quyền ghi sửa bản gốc Zone File.",
        "vi": "Chỉ duy nhất Primary Name Server (Master) có quyền ghi sửa bản gốc Zone File."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 6: Các loại Máy chủ DNS (主要名稱伺服器).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 6: Các loại Máy chủ DNS (主要名稱伺服器)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q015",
      "chapter": "ch12",
      "no": 15,
      "question": {
        "zh": "DNS 服務主要在做什麼事情？",
        "vi": "DNS 服務主要在做什麼事情？"
      },
      "options": [
        {
          "key": "A",
          "zh": "FQDN 轉換為 IP 位址",
          "vi": "FQDN 轉換為 IP 位址"
        },
        {
          "key": "B",
          "zh": "FQDN 轉換為 MAC 位址",
          "vi": "FQDN 轉換為 MAC 位址"
        },
        {
          "key": "C",
          "zh": "FQDN 轉換為 Email 位址",
          "vi": "FQDN 轉換為 Email 位址"
        },
        {
          "key": "D",
          "zh": "IP 位址轉換為 MAC 位址",
          "vi": "IP 位址轉換為 MAC 位址"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 12-2 (trang 232, 234), nhiệm vụ cốt lõi của dịch vụ DNS là chuyển đổi Tên miền đầy đủ (FQDN) dễ nhớ thành Địa chỉ IP (IP Address) để các gói tin định tuyến được trên mạng (cũng như hỗ trợ tra ngược từ IP sang FQDN).",
          "vi": "Theo mục 12-2 (trang 232, 234), nhiệm vụ cốt lõi của dịch vụ DNS là chuyển đổi Tên miền đầy đủ (FQDN) dễ nhớ thành Địa chỉ IP (IP Address) để các gói tin định tuyến được trên mạng (cũng như hỗ trợ tra ngược từ IP sang FQDN)."
        },
        "B": {
          "zh": "DNS không ánh xạ trực tiếp FQDN sang địa chỉ vật lý MAC; việc tìm MAC từ IP thuộc nhiệm vụ của giao thức ARP.",
          "vi": "DNS không ánh xạ trực tiếp FQDN sang địa chỉ vật lý MAC; việc tìm MAC từ IP thuộc nhiệm vụ của giao thức ARP."
        },
        "C": {
          "zh": "DNS không chuyển đổi FQDN thành địa chỉ Email (dù bản ghi MX giúp chỉ ra máy chủ nhận mail cho một tên miền).",
          "vi": "DNS không chuyển đổi FQDN thành địa chỉ Email (dù bản ghi MX giúp chỉ ra máy chủ nhận mail cho một tên miền)."
        },
        "D": {
          "zh": "Chuyển đổi Địa chỉ IP sang Địa chỉ MAC là chức năng của giao thức ARP (Address Resolution Protocol), không phải DNS.",
          "vi": "Chuyển đổi Địa chỉ IP sang Địa chỉ MAC là chức năng của giao thức ARP (Address Resolution Protocol), không phải DNS."
        }
      },
      "tip": {
        "zh": "Phân biệt rõ: DNS = FQDN <-> IP; ARP = IP -> MAC.",
        "vi": "Phân biệt rõ: DNS = FQDN <-> IP; ARP = IP -> MAC."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 2 & 3: Khái niệm cơ bản và phân giải tên DNS.",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 2 & 3: Khái niệm cơ bản và phân giải tên DNS."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q016",
      "chapter": "ch12",
      "no": 16,
      "question": {
        "zh": "Secondary Name Server 複製 zone file 的動作稱為：",
        "vi": "Secondary Name Server 複製 zone file 的動作稱為："
      },
      "options": [
        {
          "key": "A",
          "zh": "Zone Copy",
          "vi": "Zone Copy"
        },
        {
          "key": "B",
          "zh": "Zone Duplicate",
          "vi": "Zone Duplicate"
        },
        {
          "key": "C",
          "zh": "Zone Transfer",
          "vi": "Zone Transfer"
        },
        {
          "key": "D",
          "zh": "Zone Backup",
          "vi": "Zone Backup"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Zone Copy không phải thuật ngữ chuẩn trong kỹ thuật DNS.",
          "vi": "Zone Copy không phải thuật ngữ chuẩn trong kỹ thuật DNS."
        },
        "B": {
          "zh": "Zone Duplicate là phương án gây nhiễu, không phải tên giao thức/thao tác DNS.",
          "vi": "Zone Duplicate là phương án gây nhiễu, không phải tên giao thức/thao tác DNS."
        },
        "C": {
          "zh": "Theo mục 12-3-6 (trang 242) và 重點整理 mục 11 (trang 250), thao tác Máy chủ tên phụ (Secondary Name Server) định kỳ sao chép Zone File từ máy chủ tên khác được gọi là Truyền vùng / Chuyển vùng (區域傳送 hoặc 區域轉送, Zone Transfer).",
          "vi": "Theo mục 12-3-6 (trang 242) và 重點整理 mục 11 (trang 250), thao tác Máy chủ tên phụ (Secondary Name Server) định kỳ sao chép Zone File từ máy chủ tên khác được gọi là Truyền vùng / Chuyển vùng (區域傳送 hoặc 區域轉送, Zone Transfer)."
        },
        "D": {
          "zh": "Zone Backup chỉ là cách diễn đạt sao lưu thông thường, không phải thuật ngữ Zone Transfer.",
          "vi": "Zone Backup chỉ là cách diễn đạt sao lưu thông thường, không phải thuật ngữ Zone Transfer."
        }
      },
      "tip": {
        "zh": "Thấy Secondary Name Server sao chép zone file -> chọn ngay Zone Transfer (區域傳送).",
        "vi": "Thấy Secondary Name Server sao chép zone file -> chọn ngay Zone Transfer (區域傳送)."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 6: Các loại Máy chủ DNS (次要名稱伺服器).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 6: Các loại Máy chủ DNS (次要名稱伺服器)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q017",
      "chapter": "ch12",
      "no": 17,
      "question": {
        "zh": "關於 Secondary Name Server 下列何者錯誤？",
        "vi": "關於 Secondary Name Server 下列何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "可以沒有",
          "vi": "可以沒有"
        },
        {
          "key": "B",
          "zh": "可以有兩部以上",
          "vi": "可以有兩部以上"
        },
        {
          "key": "C",
          "zh": "為了容錯會建立多部",
          "vi": "為了容錯會建立多部"
        },
        {
          "key": "D",
          "zh": "可加速查詢速度",
          "vi": "可加速查詢速度"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng với giáo trình: một vùng có thể không thiết lập Secondary Name Server nào (chỉ có 1 Primary).",
          "vi": "Đúng với giáo trình: một vùng có thể không thiết lập Secondary Name Server nào (chỉ có 1 Primary)."
        },
        "B": {
          "zh": "Đúng với giáo trình: một vùng được phép có hai hoặc nhiều Secondary Name Server.",
          "vi": "Đúng với giáo trình: một vùng được phép có hai hoặc nhiều Secondary Name Server."
        },
        "C": {
          "zh": "Đúng với giáo trình: nhiều đơn vị dựng nhiều Secondary Name Server để đảm bảo tính chịu lỗi (Fault Tolerance).",
          "vi": "Đúng với giáo trình: nhiều đơn vị dựng nhiều Secondary Name Server để đảm bảo tính chịu lỗi (Fault Tolerance)."
        },
        "D": {
          "zh": "Theo mục 12-3-6 (trang 242), giáo trình nêu rõ một vùng có thể không có (可以沒有) hoặc có nhiều (擁有多部) Secondary Name Server, và lý do lập nhiều máy là để chịu lỗi (容錯) và cân bằng tải (平衡負載). Còn vai trò 'lưu đệm để tăng tốc độ truy vấn lặp lại' (節省查詢時間) và tránh tốn băng thông WAN được giáo trình gán cho 快取伺服器 (Caching Only Server), không phải mục đích chính của Secondary Name Server.",
          "vi": "Theo mục 12-3-6 (trang 242), giáo trình nêu rõ một vùng có thể không có (可以沒有) hoặc có nhiều (擁有多部) Secondary Name Server, và lý do lập nhiều máy là để chịu lỗi (容錯) và cân bằng tải (平衡負載). Còn vai trò 'lưu đệm để tăng tốc độ truy vấn lặp lại' (節省查詢時間) và tránh tốn băng thông WAN được giáo trình gán cho 快取伺服器 (Caching Only Server), không phải mục đích chính của Secondary Name Server."
        }
      },
      "tip": {
        "zh": "Nhớ đúng phân công trong sách: Secondary = chịu lỗi & cân bằng tải; Caching Only = tăng tốc truy vấn nhờ cache & tiết kiệm băng thông WAN.",
        "vi": "Nhớ đúng phân công trong sách: Secondary = chịu lỗi & cân bằng tải; Caching Only = tăng tốc truy vấn nhờ cache & tiết kiệm băng thông WAN."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 6: Các loại Máy chủ DNS (次要與快取伺服器).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 6: Các loại Máy chủ DNS (次要與快取伺服器)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q018",
      "chapter": "ch12",
      "no": 18,
      "question": {
        "zh": "以 Windows Server 為例，Root DNS Server 的 IP 位址記錄在何檔案？",
        "vi": "以 Windows Server 為例，Root DNS Server 的 IP 位址記錄在何檔案？"
      },
      "options": [
        {
          "key": "A",
          "zh": "hosts.",
          "vi": "hosts."
        },
        {
          "key": "B",
          "zh": "root.dns",
          "vi": "root.dns"
        },
        {
          "key": "C",
          "zh": "dns.root",
          "vi": "dns.root"
        },
        {
          "key": "D",
          "zh": "cache.dns",
          "vi": "cache.dns"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "hosts là tệp ánh xạ IP - FQDN cục bộ trên máy trạm/máy chủ tại drivers\\etc\\hosts, không dùng để lưu danh sách 13 Root DNS Server.",
          "vi": "hosts là tệp ánh xạ IP - FQDN cục bộ trên máy trạm/máy chủ tại drivers\\etc\\hosts, không dùng để lưu danh sách 13 Root DNS Server."
        },
        "B": {
          "zh": "root.dns là tên tệp gây nhiễu, không phải tên tệp mặc định trên Windows Server DNS.",
          "vi": "root.dns là tên tệp gây nhiễu, không phải tên tệp mặc định trên Windows Server DNS."
        },
        "C": {
          "zh": "dns.root là tên tệp gây nhiễu, không phải tên tệp gợi ý gốc mặc định của Windows Server.",
          "vi": "dns.root là tên tệp gây nhiễu, không phải tên tệp gợi ý gốc mặc định của Windows Server."
        },
        "D": {
          "zh": "Theo hộp kiến thức '如何知道 Root DNS Server 的 IP 位址？' (trang 248), trên mỗi Máy chủ DNS đều có tệp đặc biệt lưu FQDN và IP của 13 Root DNS Server; lấy ví dụ trên Windows Server, tệp này nằm tại %systemroot%\\system32\\dns\\cache.dns.",
          "vi": "Theo hộp kiến thức '如何知道 Root DNS Server 的 IP 位址？' (trang 248), trên mỗi Máy chủ DNS đều có tệp đặc biệt lưu FQDN và IP của 13 Root DNS Server; lấy ví dụ trên Windows Server, tệp này nằm tại %systemroot%\\system32\\dns\\cache.dns."
        }
      },
      "tip": {
        "zh": "Đừng thấy chữ 'Root' mà chọn root.dns! Trên Windows Server, tệp chứa IP của Root DNS Server tên là cache.dns.",
        "vi": "Đừng thấy chữ 'Root' mà chọn root.dns! Trên Windows Server, tệp chứa IP của Root DNS Server tên là cache.dns."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 7: Quy trình truy vấn tên DNS (Root Hints / cache.dns).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 7: Quy trình truy vấn tên DNS (Root Hints / cache.dns)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q019",
      "chapter": "ch12",
      "no": 19,
      "question": {
        "zh": "遞迴查詢通常發生在：",
        "vi": "遞迴查詢通常發生在："
      },
      "options": [
        {
          "key": "A",
          "zh": "用戶端對用戶端",
          "vi": "用戶端對用戶端"
        },
        {
          "key": "B",
          "zh": "伺服器對伺服器",
          "vi": "伺服器對伺服器"
        },
        {
          "key": "C",
          "zh": "用戶端對伺服器",
          "vi": "用戶端對伺服器"
        },
        {
          "key": "D",
          "zh": "伺服器內部",
          "vi": "伺服器內部"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Các máy khách (Client) không thực hiện truy vấn phân giải DNS đệ quy lẫn nhau.",
          "vi": "Các máy khách (Client) không thực hiện truy vấn phân giải DNS đệ quy lẫn nhau."
        },
        "B": {
          "zh": "伺服器對伺服器 thường sử dụng Truy vấn lặp (反覆查詢, Iterative Query), không phải Truy vấn đệ quy.",
          "vi": "伺服器對伺服器 thường sử dụng Truy vấn lặp (反覆查詢, Iterative Query), không phải Truy vấn đệ quy."
        },
        "C": {
          "zh": "Theo mục 12-4-1 (trang 244) và 重點整理 mục 12 (trang 250), khi Máy khách DNS (Client) yêu cầu Máy chủ DNS (Server) phân giải tên miền, chế độ thường dùng nhất là Truy vấn đệ quy (遞迴查詢, Recursive Query), tức xảy ra giữa 用戶端對伺服器.",
          "vi": "Theo mục 12-4-1 (trang 244) và 重點整理 mục 12 (trang 250), khi Máy khách DNS (Client) yêu cầu Máy chủ DNS (Server) phân giải tên miền, chế độ thường dùng nhất là Truy vấn đệ quy (遞迴查詢, Recursive Query), tức xảy ra giữa 用戶端對伺服器."
        },
        "D": {
          "zh": "伺服器內部 là thao tác tra Zone File hoặc Cache nội bộ của bản thân máy chủ, không phải chế độ truy vấn giữa hai thực thể mạng.",
          "vi": "伺服器內部 là thao tác tra Zone File hoặc Cache nội bộ của bản thân máy chủ, không phải chế độ truy vấn giữa hai thực thể mạng."
        }
      },
      "tip": {
        "zh": "Ghi nhớ cặp đối xứng: Client -> Server = 遞迴 (Recursive); Server <-> Server = 反覆 (Iterative).",
        "vi": "Ghi nhớ cặp đối xứng: Client -> Server = 遞迴 (Recursive); Server <-> Server = 反覆 (Iterative)."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 7: Truy vấn đệ quy và Truy vấn lặp.",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 7: Truy vấn đệ quy và Truy vấn lặp."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q020",
      "chapter": "ch12",
      "no": 20,
      "question": {
        "zh": "在反覆查詢過程，若某伺服器查不出會回應什麼訊息？",
        "vi": "在反覆查詢過程，若某伺服器查不出會回應什麼訊息？"
      },
      "options": [
        {
          "key": "A",
          "zh": "回應「終止查詢」",
          "vi": "回應「終止查詢」"
        },
        {
          "key": "B",
          "zh": "回應「查詢錯誤」",
          "vi": "回應「查詢錯誤」"
        },
        {
          "key": "C",
          "zh": "回應另一部伺服器的 IP 位址",
          "vi": "回應另一部伺服器的 IP 位址"
        },
        {
          "key": "D",
          "zh": "回應「暫停查詢」",
          "vi": "回應「暫停查詢」"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Máy chủ tầng trên trong truy vấn lặp không ra lệnh '終止查詢', mà cung cấp địa chỉ giới thiệu sang tầng dưới.",
          "vi": "Máy chủ tầng trên trong truy vấn lặp không ra lệnh '終止查詢', mà cung cấp địa chỉ giới thiệu sang tầng dưới."
        },
        "B": {
          "zh": "Nếu tên miền vẫn còn các tầng dưới để tra tiếp thì máy chủ không báo '查詢錯誤', mà giới thiệu IP máy chủ tiếp theo.",
          "vi": "Nếu tên miền vẫn còn các tầng dưới để tra tiếp thì máy chủ không báo '查詢錯誤', mà giới thiệu IP máy chủ tiếp theo."
        },
        "C": {
          "zh": "Theo mục 12-4-2 và Hình 12-12 (trang 244–245), trong quá trình Truy vấn lặp (反覆查詢), khi một máy chủ DNS tầng trên (như Root, .tw., .com.tw.) chưa có IP của máy đích cần tìm, nó sẽ trả lời bằng Địa chỉ IP của máy chủ DNS tầng kế tiếp (回應另一部伺服器的 IP 位址) để máy chủ hỏi tự truy vấn tiếp.",
          "vi": "Theo mục 12-4-2 và Hình 12-12 (trang 244–245), trong quá trình Truy vấn lặp (反覆查詢), khi một máy chủ DNS tầng trên (như Root, .tw., .com.tw.) chưa có IP của máy đích cần tìm, nó sẽ trả lời bằng Địa chỉ IP của máy chủ DNS tầng kế tiếp (回應另一部伺服器的 IP 位址) để máy chủ hỏi tự truy vấn tiếp."
        },
        "D": {
          "zh": "Không có phản hồi '暫停查詢' trong cơ chế Truy vấn lặp của DNS.",
          "vi": "Không có phản hồi '暫停查詢' trong cơ chế Truy vấn lặp của DNS."
        }
      },
      "tip": {
        "zh": "反覆查詢 giống hỏi đường từng chặng: không biết nhà cụ thể thì chỉ sang địa chỉ trạm tiếp theo (回應另一部伺服器的 IP 位址).",
        "vi": "反覆查詢 giống hỏi đường từng chặng: không biết nhà cụ thể thì chỉ sang địa chỉ trạm tiếp theo (回應另一部伺服器的 IP 位址)."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 7: Quy trình Truy vấn lặp (Iterative Query).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 7: Quy trình Truy vấn lặp (Iterative Query)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q021",
      "chapter": "ch12",
      "no": 21,
      "question": {
        "zh": "申請第二層網域的名稱時，下列何者錯誤：",
        "vi": "申請第二層網域的名稱時，下列何者錯誤："
      },
      "options": [
        {
          "key": "A",
          "zh": "可以使用中文",
          "vi": "可以使用中文"
        },
        {
          "key": "B",
          "zh": "英文名稱不可超過 63 個字元",
          "vi": "英文名稱不可超過 63 個字元"
        },
        {
          "key": "C",
          "zh": "必須唯一",
          "vi": "必須唯一"
        },
        {
          "key": "D",
          "zh": "名稱可以重複",
          "vi": "名稱可以重複"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng với thực tế và giáo trình (trang 237): Đài Loan đã mở cho phép đăng ký tên miền tiếng Trung (ví dụ 台網中心.tw, 觀光旅遊.tw).",
          "vi": "Đúng với thực tế và giáo trình (trang 237): Đài Loan đã mở cho phép đăng ký tên miền tiếng Trung (ví dụ 台網中心.tw, 觀光旅遊.tw)."
        },
        "B": {
          "zh": "Đúng với quy chuẩn mục 12-2-1 (trang 233): độ dài từng nhãn tên miền không được vượt quá 63 ký tự.",
          "vi": "Đúng với quy chuẩn mục 12-2-1 (trang 233): độ dài từng nhãn tên miền không được vượt quá 63 ký tự."
        },
        "C": {
          "zh": "Đúng với mục 12-3-3 (trang 239): mỗi tên miền ở tầng này phải duy nhất (必須唯一).",
          "vi": "Đúng với mục 12-3-3 (trang 239): mỗi tên miền ở tầng này phải duy nhất (必須唯一)."
        },
        "D": {
          "zh": "Theo mục 12-3-3 (trang 239), ở tầng Miền cấp hai (Second Level Domain), mỗi tên miền bắt buộc phải duy nhất và tuyệt đối không được phép trùng lặp (不可以重複). Do đó phát biểu '名稱可以重複' là sai.",
          "vi": "Theo mục 12-3-3 (trang 239), ở tầng Miền cấp hai (Second Level Domain), mỗi tên miền bắt buộc phải duy nhất và tuyệt đối không được phép trùng lặp (不可以重複). Do đó phát biểu '名稱可以重複' là sai."
        }
      },
      "tip": {
        "zh": "Hai lựa chọn C (必須唯一) và D (名稱可以重複) đối lập nhau hoàn toàn — đáp án sai chắc chắn là một trong hai, và tên miền thì không thể trùng!",
        "vi": "Hai lựa chọn C (必須唯一) và D (名稱可以重複) đối lập nhau hoàn toàn — đáp án sai chắc chắn là một trong hai, và tên miền thì không thể trùng!"
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 2 & 4: Giới hạn 63 ký tự và tính duy nhất của Miền cấp hai.",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 2 & 4: Giới hạn 63 ký tự và tính duy nhất của Miền cấp hai."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q022",
      "chapter": "ch12",
      "no": 22,
      "question": {
        "zh": "那一種資源紀錄記載郵件伺服器主機？",
        "vi": "那一種資源紀錄記載郵件伺服器主機？"
      },
      "options": [
        {
          "key": "A",
          "zh": "CNAME",
          "vi": "CNAME"
        },
        {
          "key": "B",
          "zh": "MX",
          "vi": "MX"
        },
        {
          "key": "C",
          "zh": "A",
          "vi": "A"
        },
        {
          "key": "D",
          "zh": "PTR",
          "vi": "PTR"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "CNAME (Canonical Name) dùng để khai báo tên bí danh trỏ về một máy chủ khác, không chuyên dùng để chỉ định Mail Server.",
          "vi": "CNAME (Canonical Name) dùng để khai báo tên bí danh trỏ về một máy chủ khác, không chuyên dùng để chỉ định Mail Server."
        },
        "B": {
          "zh": "Theo mục 12-5 (trang 249), bản ghi MX (Mail Exchanger, 郵件交換器) dùng để khai báo máy chủ thư điện tử (Mail Server) phục vụ cho tên miền đó, kèm chỉ số ưu tiên (số càng nhỏ càng ưu tiên).",
          "vi": "Theo mục 12-5 (trang 249), bản ghi MX (Mail Exchanger, 郵件交換器) dùng để khai báo máy chủ thư điện tử (Mail Server) phục vụ cho tên miền đó, kèm chỉ số ưu tiên (số càng nhỏ càng ưu tiên)."
        },
        "C": {
          "zh": "A (Address) chỉ lưu ánh xạ từ FQDN sang Địa chỉ IP, không chỉ định vai trò máy chủ thư.",
          "vi": "A (Address) chỉ lưu ánh xạ từ FQDN sang Địa chỉ IP, không chỉ định vai trò máy chủ thư."
        },
        "D": {
          "zh": "PTR (Pointer) dùng cho truy vấn ngược từ Địa chỉ IP sang FQDN.",
          "vi": "PTR (Pointer) dùng cho truy vấn ngược từ Địa chỉ IP sang FQDN."
        }
      },
      "tip": {
        "zh": "Mail Exchanger = MX — thấy chữ Mail / 郵件伺服器 là chọn MX ngay.",
        "vi": "Mail Exchanger = MX — thấy chữ Mail / 郵件伺服器 là chọn MX ngay."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 8: Bản ghi tài nguyên DNS (MX).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 8: Bản ghi tài nguyên DNS (MX)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q023",
      "chapter": "ch12",
      "no": 23,
      "question": {
        "zh": "在 nslookup 環境，以下那個指令可要求查詢郵件伺服器？",
        "vi": "在 nslookup 環境，以下那個指令可要求查詢郵件伺服器？"
      },
      "options": [
        {
          "key": "A",
          "zh": "set type=a",
          "vi": "set type=a"
        },
        {
          "key": "B",
          "zh": "set type=mx",
          "vi": "set type=mx"
        },
        {
          "key": "C",
          "zh": "set type=soa",
          "vi": "set type=soa"
        },
        {
          "key": "D",
          "zh": "set type=ptr",
          "vi": "set type=ptr"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "set type=a dùng để truy vấn bản ghi A (lấy Địa chỉ IPv4 từ tên miền).",
          "vi": "set type=a dùng để truy vấn bản ghi A (lấy Địa chỉ IPv4 từ tên miền)."
        },
        "B": {
          "zh": "Trong chế độ tương tác của công cụ nslookup, lệnh set type=<loại bản ghi> dùng để chỉ định loại Resource Record muốn truy vấn. Vì máy chủ thư được ghi bằng bản ghi MX (Mail Exchanger), ta nhập set type=mx.",
          "vi": "Trong chế độ tương tác của công cụ nslookup, lệnh set type=<loại bản ghi> dùng để chỉ định loại Resource Record muốn truy vấn. Vì máy chủ thư được ghi bằng bản ghi MX (Mail Exchanger), ta nhập set type=mx."
        },
        "C": {
          "zh": "set type=soa dùng để truy vấn bản ghi SOA (xem thông tin thẩm quyền Start of Authority của vùng).",
          "vi": "set type=soa dùng để truy vấn bản ghi SOA (xem thông tin thẩm quyền Start of Authority của vùng)."
        },
        "D": {
          "zh": "set type=ptr dùng để truy vấn bản ghi PTR (tra cứu ngược từ IP sang tên miền).",
          "vi": "set type=ptr dùng để truy vấn bản ghi PTR (tra cứu ngược từ IP sang tên miền)."
        }
      },
      "tip": {
        "zh": "Liên kết với Câu 22: Mail Server là MX -> trong nslookup gõ set type=mx.",
        "vi": "Liên kết với Câu 22: Mail Server là MX -> trong nslookup gõ set type=mx."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 8: Bản ghi tài nguyên DNS (MX) và mục lục thực hành nslookup.",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 8: Bản ghi tài nguyên DNS (MX) và mục lục thực hành nslookup."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q024",
      "chapter": "ch12",
      "no": 24,
      "question": {
        "zh": "在 Windows 若設定了兩部 DNS 伺服器，下列敘述何者正確？",
        "vi": "在 Windows 若設定了兩部 DNS 伺服器，下列敘述何者正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "每次都會詢問兩部伺服器",
          "vi": "每次都會詢問兩部伺服器"
        },
        {
          "key": "B",
          "zh": "優先詢問「慣用的 DNS 伺服器」",
          "vi": "優先詢問「慣用的 DNS 伺服器」"
        },
        {
          "key": "C",
          "zh": "優先詢問「其他的 DNS 伺服器」",
          "vi": "優先詢問「其他的 DNS 伺服器」"
        },
        {
          "key": "D",
          "zh": "輪流詢問兩部伺服器",
          "vi": "輪流詢問兩部伺服器"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Windows không gửi song song mọi truy vấn đến cả hai máy chủ mỗi lần tra cứu khi máy chủ chính hoạt động bình thường.",
          "vi": "Windows không gửi song song mọi truy vấn đến cả hai máy chủ mỗi lần tra cứu khi máy chủ chính hoạt động bình thường."
        },
        "B": {
          "zh": "Trong phần cấu hình TCP/IP của Windows, hai ô nhập DNS là '慣用的 DNS 伺服器' (Preferred DNS server) và '其他 DNS 伺服器' (Alternate DNS server). Hệ điều hành luôn ưu tiên gửi truy vấn tới 慣用的 DNS 伺服器 trước, chỉ chuyển sang hỏi máy chủ dự phòng khi máy chủ chính không phản hồi hoặc gặp sự cố.",
          "vi": "Trong phần cấu hình TCP/IP của Windows, hai ô nhập DNS là '慣用的 DNS 伺服器' (Preferred DNS server) và '其他 DNS 伺服器' (Alternate DNS server). Hệ điều hành luôn ưu tiên gửi truy vấn tới 慣用的 DNS 伺服器 trước, chỉ chuyển sang hỏi máy chủ dự phòng khi máy chủ chính không phản hồi hoặc gặp sự cố."
        },
        "C": {
          "zh": "其他的 DNS 伺服器 (Alternate) chỉ đóng vai trò dự phòng khi máy chủ ưu tiên thất bại, không được hỏi trước.",
          "vi": "其他的 DNS 伺服器 (Alternate) chỉ đóng vai trò dự phòng khi máy chủ ưu tiên thất bại, không được hỏi trước."
        },
        "D": {
          "zh": "Windows không hỏi luân phiên (round-robin) đều đặn giữa hai máy chủ mà luôn ưu tiên máy chủ Preferred.",
          "vi": "Windows không hỏi luân phiên (round-robin) đều đặn giữa hai máy chủ mà luôn ưu tiên máy chủ Preferred."
        }
      },
      "tip": {
        "zh": "Nhớ đúng tên tiếng Trung phồn thể trên giao diện Windows: 慣用的 DNS 伺服器 (Preferred) luôn được hỏi trước 其他的 DNS 伺服器 (Alternate).",
        "vi": "Nhớ đúng tên tiếng Trung phồn thể trên giao diện Windows: 慣用的 DNS 伺服器 (Preferred) luôn được hỏi trước 其他的 DNS 伺服器 (Alternate)."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 7: Gửi yêu cầu tới 指定的 DNS 伺服器.",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 7: Gửi yêu cầu tới 指定的 DNS 伺服器."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch12-q025",
      "chapter": "ch12",
      "no": 25,
      "question": {
        "zh": "Windows 系統內建用來執行 DNS 查詢的工具程式為：",
        "vi": "Windows 系統內建用來執行 DNS 查詢的工具程式為："
      },
      "options": [
        {
          "key": "A",
          "zh": "ping",
          "vi": "ping"
        },
        {
          "key": "B",
          "zh": "tracert",
          "vi": "tracert"
        },
        {
          "key": "C",
          "zh": "nslookup",
          "vi": "nslookup"
        },
        {
          "key": "D",
          "zh": "pathping",
          "vi": "pathping"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "ping dùng để kiểm tra kết nối và thời gian phản hồi ICMP tới máy đích, không phải công cụ chuyên truy vấn bản ghi DNS.",
          "vi": "ping dùng để kiểm tra kết nối và thời gian phản hồi ICMP tới máy đích, không phải công cụ chuyên truy vấn bản ghi DNS."
        },
        "B": {
          "zh": "tracert dùng để dò đường đi (các bước nhảy router/hop) tới máy đích, không dùng để truy vấn bản ghi DNS.",
          "vi": "tracert dùng để dò đường đi (các bước nhảy router/hop) tới máy đích, không dùng để truy vấn bản ghi DNS."
        },
        "C": {
          "zh": "nslookup (Name Server Lookup) là công cụ dòng lệnh tích hợp sẵn trong Windows (cũng là nội dung bài thực hành 1 nêu ở mục lục trang 230: 實作練習 1：nslookup 工具程式) chuyên dùng để gửi truy vấn kiểm tra bản ghi DNS và chẩn đoán phân giải tên miền.",
          "vi": "nslookup (Name Server Lookup) là công cụ dòng lệnh tích hợp sẵn trong Windows (cũng là nội dung bài thực hành 1 nêu ở mục lục trang 230: 實作練習 1：nslookup 工具程式) chuyên dùng để gửi truy vấn kiểm tra bản ghi DNS và chẩn đoán phân giải tên miền."
        },
        "D": {
          "zh": "pathping kết hợp chức năng của ping và tracert để thống kê mất gói và độ trễ qua từng chặng định tuyến, không phải công cụ truy vấn DNS.",
          "vi": "pathping kết hợp chức năng của ping và tracert để thống kê mất gói và độ trễ qua từng chặng định tuyến, không phải công cụ truy vấn DNS."
        }
      },
      "tip": {
        "zh": "ns = Name Server, lookup = tra cứu -> nslookup là công cụ tra cứu DNS chuẩn của Windows.",
        "vi": "ns = Name Server, lookup = tra cứu -> nslookup là công cụ tra cứu DNS chuẩn của Windows."
      },
      "theoryLink": {
        "zh": "Xem Chương 12 (Ch12) – Khái niệm 8 & Mục lục trang 230 (實作練習 1：nslookup 工具程式).",
        "vi": "Xem Chương 12 (Ch12) – Khái niệm 8 & Mục lục trang 230 (實作練習 1：nslookup 工具程式)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    }
  ]
};
