// Computer Network CH08 data generated from sources/network-raw.json
export const chapter = {
  "id": "ch08",
  "title": {
    "zh": "ARP 與 ICMP",
    "vi": "Giao thức ARP và ICMP"
  },
  "note": {
    "zh": "PDF 原檔未收錄第 8 章兩頁實作練習（arp -a、ping、ping -t），但測驗題仍會考相關指令。",
    "vi": "Bản scan PDF của Chương 8 không bao gồm các trang bài thực hành: 實作練習1：ARP 工具程式 (giữa trang 144 và 145) và 實作練習2：ICMP 工具：PING (giữa trang 147 và 148). Tuy nhiên, nội dung lệnh thực hành (arp -a, ping, ping -t, TTL mặc định 128 trên Windows 10, kiểm thử 127.0.0.1) vẫn được kiểm tra trong đề trắc nghiệm cuối chương."
  },
  "keyPoints": {
    "zh": "重點整理 \n1. ARP 與 ICMP 皆為網路層輔助 IP 的協定；ARP 透過鏈結層廣播的「ARP 要求」與單點傳送的「ARP 答覆」解析同一網路內的 MAC 位址，且會被路由器阻擋而無法跨網路解析。\n2. ARP 快取儲存於電腦主記憶體 (RAM) 中（關機後動態與靜態紀錄皆消失），先查快取再發廣播可減輕網路負擔；動態紀錄具保存期限並會逾時自動刪除，以防範「網路黑洞」。\n3. ICMP 專門用來在 IP 路由過程中「報告錯誤」與進行連線測試，但只負責報告問題，不負責解決問題或重送封包。\n4. 常見 ICMP 封包包含：回應要求與答覆 (Echo Request / Reply)、無法送達目的 (Destination Unreachable)、降低來源端傳送速度 (Source Quench)、重新導向 (Redirect) 與傳送逾時 (Time Exceeded，因 TTL 到達 0 或切割重組逾時觸發)。\n5. 實務診斷上，可用 arp -a 檢視 ARP 快取，用 ping（Windows 10 預設 TTL=128，ping -t 為持續測試）發送 ICMP Echo Request 驗證連線，並可先 ping 同區網 IP 再執行 arp -a 查得其 MAC 位址。",
    "vi": "1. ARP và ICMP đều là giao thức tầng mạng (Network Layer) hỗ trợ cho IP; ARP dùng gói ARP Request (quảng bá tầng liên kết) và ARP Reply (đơn hướng tầng liên kết) để phân giải địa chỉ MAC trong cùng một mạng cục bộ và bị bộ định tuyến (Router) chặn không cho vượt sang mạng khác.\n2. Bộ nhớ đệm ARP (ARP Cache) được lưu trong bộ nhớ chính (RAM) của máy tính (mất sạch cả mục động lẫn mục tĩnh khi tắt máy); hệ thống tra cứu cache trước khi phát quảng bá để giảm tải mạng, đồng thời đặt thời hạn xóa tự động cho mục động nhằm tránh hiện tượng Hố đen mạng (Network Black Hole).\n3. ICMP dùng để báo cáo lỗi (Error Reporting) và kiểm tra kết nối trong quá trình định tuyến IP, nhưng tuân thủ nguyên tắc chỉ báo cáo vấn đề chứ không chịu trách nhiệm sửa lỗi hay gửi lại gói tin.\n4. Các loại gói tin ICMP trọng tâm gồm: Echo Request / Echo Reply (kiểm tra kết nối), Destination Unreachable (không có tuyến đường / không xử lý được giao thức), Source Quench (Router quá tải bộ đệm), Redirect (thông báo đường đi tối ưu hơn) và Time Exceeded (TTL giảm về 0 hoặc quá hạn ghép mảnh).\n5. Trong thực hành Windows, dùng arp -a để xem bảng ARP Cache, dùng ping (TTL mặc định trên Windows 10 là 128; ping -t gửi liên tục Echo Request) để kiểm tra ICMP, và phối hợp ping <IP cùng mạng> rồi arp -a để lấy địa chỉ MAC."
  },
  "concepts": [
    {
      "id": "ch08-c01",
      "no": 1,
      "title": {
        "zh": "網路層輔助協定與 ARP 角色定位 (Auxiliary Network Layer Protocols & Role of ARP)",
        "vi": "Các giao thức hỗ trợ tầng mạng và vai trò của ARP (Auxiliary Network Layer Protocols & Role of ARP)"
      },
      "definition": {
        "zh": "在 TCP/IP 協定組合的網路層中包含 IP、ARP 與 ICMP 三種協定，其中 IP 為核心，而 ARP (Address Resolution Protocol，位址解析協定) 與 ICMP 則屬於輔助 IP 的協定；ARP 負責依據已知的網路層 IP 位址，取得區域網路內目的裝置對應的鏈結層 MAC 位址。",
        "vi": "Trong bộ giao thức TCP/IP (TCP/IP Suite), tầng mạng (Network Layer) gồm 3 giao thức là IP (Internet Protocol), ARP (Address Resolution Protocol) và ICMP (Internet Control Message Protocol), trong đó IP là giao thức chính còn ARP và ICMP đóng vai trò giao thức hỗ trợ (Auxiliary Protocols); ARP phụ trách dựa trên địa chỉ IP (IP Address) ở tầng mạng đã biết để tìm ra địa chỉ MAC (MAC Address) tương ứng ở tầng liên kết dữ liệu (Data Link Layer) trong mạng cục bộ (LAN)."
      },
      "why": {
        "zh": "網路層在傳遞封包時以 IP 位址識別目的裝置，但封包實際向下封裝至鏈結層（如乙太網路）傳送時，必須仰賴鏈結層的 MAC 位址才能識別同一區段內的接收裝置。由於僅憑 IP 位址無法直接在區域網路媒體上定位硬體，因此需要 ARP 協定扮演網路層與鏈結層之間的位址轉換橋樑。",
        "vi": "Khi truyền gói tin (Packet), tầng mạng (Network Layer) dùng địa chỉ IP (IP Address) để định danh thiết bị đích, nhưng khi đóng gói xuống tầng liên kết dữ liệu (Data Link Layer) như Ethernet để truyền thực tế thì bắt buộc phải dùng địa chỉ vật lý MAC (MAC Address). Do chỉ có địa chỉ IP không thể định vị trực tiếp phần cứng trên đường truyền cục bộ, giao thức ARP ra đời làm cầu nối phân giải địa chỉ giữa tầng mạng và tầng liên kết dữ liệu."
      },
      "content": {
        "zh": "• TCP/IP 網路層的三大協定分工\n– IP（網際網路協定）：網路層最主要的協定，負責跨網路封包定址與路徑傳送。\n– ARP（位址解析協定）：輔助 IP 的網路層協定，負責在區域網路內將 IP 位址解析為對應的 MAC 位址。\n– ICMP（網際網路控制訊息協定）：輔助 IP 的網路層協定，負責在路由或傳送發生異常時報告錯誤並支援連線測試。\n• 位址封裝與 ARP 的必然性\n– 鏈結層傳遞封包時，必須利用鏈結層位址（如乙太網路 MAC 位址）識別目的裝置。\n– 網路層傳遞封包時，必須利用網路層位址（如 IP 位址）識別目的裝置。\n– 依 OSI 模型角度，ARP 即是以網路層位址取得對應鏈結層位址的協定；因此在傳送 IP 封包封裝為鏈結層封包之前，必然會使用 ARP。\n\n公式／規則／範例：\n▪ 位址解析方向：已知目的端 IP 位址 → 透過 ARP 解析 → 取得目的端乙太網路 MAC 位址。\n▪ TCP/IP 網路層協定集合 = { IP（主要）, ARP（輔助）, ICMP（輔助） }。",
        "vi": "• Phân công giữa ba giao thức tầng mạng (Network Layer) trong TCP/IP\n– IP (Internet Protocol): Giao thức chính của tầng mạng (Network Layer), đảm nhiệm định địa chỉ (Addressing) và định tuyến (Routing) gói tin liên mạng.\n– ARP (Address Resolution Protocol): Giao thức hỗ trợ IP tại tầng mạng, phụ trách phân giải địa chỉ IP sang địa chỉ MAC (MAC Address) trong mạng cục bộ (LAN).\n– ICMP (Internet Control Message Protocol): Giao thức hỗ trợ IP tại tầng mạng, phụ trách báo cáo lỗi (Error Reporting) khi định tuyến gặp sự cố và hỗ trợ kiểm tra kết nối.\n• Quy trình đóng gói địa chỉ và tính tất yếu của ARP\n– Tầng liên kết dữ liệu (Data Link Layer) khi truyền khung dữ liệu (Frame) bắt buộc dùng địa chỉ tầng liên kết (ví dụ địa chỉ MAC Ethernet) để nhận diện thiết bị đích.\n– Tầng mạng (Network Layer) khi truyền gói tin (Packet) bắt buộc dùng địa chỉ tầng mạng (ví dụ địa chỉ IP) để nhận diện thiết bị đích.\n– Theo mô hình OSI (OSI Model), ARP dùng địa chỉ tầng mạng để lấy địa chỉ tầng liên kết tương ứng; do đó trước khi đóng gói gói tin IP thành khung Ethernet để truyền đi, hệ thống tất yếu phải sử dụng giao thức ARP.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Chiều phân giải địa chỉ: Biết địa chỉ IP đích (Destination IP) → Phân giải qua ARP → Thu được địa chỉ MAC Ethernet đích (Destination MAC).\n▪ Tập giao thức tầng mạng TCP/IP = { IP (chính), ARP (hỗ trợ), ICMP (hỗ trợ) }."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "網路層協定",
              "英文全稱",
              "在 TCP/IP 中的地位",
              "核心職責"
            ],
            "rows": [
              [
                "IP",
                "Internet Protocol",
                "主要協定",
                "負責網路層定址與封包轉送（盡力傳送）"
              ],
              [
                "ARP",
                "Address Resolution Protocol",
                "輔助 IP 的協定",
                "依網路層 IP 位址解析對應的鏈結層 MAC 位址"
              ],
              [
                "ICMP",
                "Internet Control Message Protocol",
                "輔助 IP 的協定",
                "回報 IP 封包傳送與路由異常，並提供連線偵錯測試"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Giao thức tầng mạng",
              "Tên tiếng Anh đầy đủ",
              "Vai trò trong TCP/IP",
              "Chức năng cốt lõi"
            ],
            "rows": [
              [
                "IP",
                "Internet Protocol",
                "Giao thức chính (Primary Protocol)",
                "Định địa chỉ tầng mạng và chuyển tiếp gói tin (Best-Effort)"
              ],
              [
                "ARP",
                "Address Resolution Protocol",
                "Giao thức hỗ trợ IP (Auxiliary Protocol)",
                "Dựa vào địa chỉ IP (IP Address) để phân giải ra địa chỉ MAC (MAC Address)"
              ],
              [
                "ICMP",
                "Internet Control Message Protocol",
                "Giao thức hỗ trợ IP (Auxiliary Protocol)",
                "Báo lỗi truyền/định tuyến gói tin IP và hỗ trợ kiểm tra kết nối"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch08-c02",
      "no": 2,
      "title": {
        "zh": "ARP 運作機制：ARP 要求與 ARP 答覆 (ARP Operation: ARP Request & ARP Reply)",
        "vi": "Cơ chế hoạt động của ARP: ARP Request và ARP Reply (ARP Operation: ARP Request & ARP Reply)"
      },
      "definition": {
        "zh": "由於網路上各裝置的 IP 與 MAC 位址對應關係並未集中記錄在單一資料庫中，ARP 必須透過「ARP 要求」(ARP Request) 廣播詢問與「ARP 答覆」(ARP Reply) 單點回應兩種封包的互動來完成同一網路內的 MAC 位址解析。",
        "vi": "Do ánh xạ giữa địa chỉ IP (IP Address) và địa chỉ MAC (MAC Address) của các thiết bị không được lưu tập trung trong một cơ sở dữ liệu (Database) duy nhất, ARP phải hoàn tất phân giải địa chỉ MAC trong cùng mạng thông qua tương tác giữa hai loại gói tin: Yêu cầu ARP (ARP Request) gửi quảng bá và Trả lời ARP (ARP Reply) gửi đơn hướng."
      },
      "why": {
        "zh": "乙太網路上的主機無法事先得知所有鄰近裝置的硬體 MAC 位址，且早期環境並不存在集中式的全域 IP/MAC 查詢伺服器。為了讓發送端在僅知對方 IP 位址的情況下動態取得正確的 MAC 位址，設計了先全網廣播詢問、再由目標主機單點回覆的 ARP 互動機制。",
        "vi": "Các máy chủ trên mạng Ethernet không thể biết trước địa chỉ MAC phần cứng của toàn bộ thiết bị lân cận và cũng không có máy chủ tra cứu IP/MAC tập trung. Để bên gửi tìm được đúng địa chỉ MAC khi chỉ mới biết IP của đối phương, ARP áp dụng cơ chế hỏi quảng bá (Broadcast) toàn mạng cục bộ rồi chỉ thiết bị đích trả lời đơn hướng (Unicast)."
      },
      "content": {
        "zh": "• ARP 要求 (ARP Request) 的運作方式\n– 當 A 電腦已知 B 電腦的 IP 位址並欲傳送 IP 封包時，會發送 ARP 要求封包。\n– ARP 要求封包在鏈結層屬於「廣播封包」（乙太網路廣播封包），區域網路內的每一部電腦都會接收並處理。\n– 封包內容包含：所要解析的目標 IP 位址（B 的 IP），以及發送端本身（A 電腦）的 IP 位址與 MAC 位址。\n• ARP 答覆 (ARP Reply) 的運作方式\n– 區域網路內所有電腦收到 ARP 要求封包後，皆會與自身的 IP 位址比對，判斷自己是否為解析對象。\n– 僅有符合目標 IP 的 B 電腦會回應 ARP 答覆封包，其中包含 B 電腦的 MAC 位址。\n– 由於 B 電腦已從 ARP 要求封包得知 A 的 IP 與 MAC 位址，ARP 答覆不需廣播，而是以「鏈結層單點傳送」(Unicast) 直接指定 A 電腦的 MAC 位址為目的位址。\n• ARP 的解析範圍限制\n– 路由器 (Router) 會阻擋乙太網路廣播封包，使廣播封包無法跨越至其他網路區段。\n– 因此 ARP 僅能解析「同一網路內」裝置的 MAC 位址，無法直接解析其他網路裝置的 MAC 位址。\n\n公式／規則／範例：\n▪ ARP Request 封包性質：鏈結層廣播（所有區域網路主機皆處理）；攜帶資訊：目標 IP + 發送端 IP + 發送端 MAC。\n▪ ARP Reply 封包性質：鏈結層單點傳送（僅目標主機回應給發送端）；攜帶資訊：目標 MAC 位址。\n▪ 跨網限制：路由器阻擋廣播 → ARP 解析範圍限於同一區域網路內。",
        "vi": "• Cách hoạt động của Yêu cầu ARP (ARP Request)\n– Khi máy A đã biết địa chỉ IP của máy B và muốn gửi gói tin IP cho B, máy A sẽ phát đi gói tin Yêu cầu ARP (ARP Request).\n– Ở tầng liên kết dữ liệu (Data Link Layer), gói tin ARP Request là gói tin quảng bá (Broadcast Packet, tức khung quảng bá Ethernet), nên mọi máy tính trong mạng cục bộ (LAN) đều nhận và xử lý.\n– Nội dung gói tin chứa địa chỉ IP cần phân giải (IP của máy B), đồng thời mang theo địa chỉ IP và địa chỉ MAC của chính máy gửi (máy A).\n• Cách hoạt động của Trả lời ARP (ARP Reply)\n– Tất cả máy tính trong mạng cục bộ (LAN) khi nhận ARP Request đều so sánh với địa chỉ IP của bản thân để xác định xem mình có phải đối tượng cần phân giải hay không.\n– Chỉ máy B có IP trùng khớp mới gửi phản hồi gói tin Trả lời ARP (ARP Reply), trong đó chứa địa chỉ MAC của máy B.\n– Do máy B đã biết IP và MAC của máy A từ gói ARP Request nên gói ARP Reply không cần quảng bá nữa, mà dùng phương thức đơn hướng ở tầng liên kết (Unicast) chỉ định thẳng địa chỉ MAC của máy A làm đích.\n• Phạm vi phân giải của ARP (ARP Resolution Scope)\n– Bộ định tuyến (Router) chặn các gói tin quảng bá Ethernet (Ethernet Broadcast), khiến gói tin ARP Request không thể vượt sang mạng khác.\n– Vì vậy, ARP chỉ phân giải được địa chỉ MAC của các thiết bị trong cùng một mạng cục bộ (Same Network), không thể phân giải địa chỉ MAC ở mạng khác.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Tính chất gói tin ARP Request: Quảng bá tầng liên kết (Broadcast - mọi máy trong LAN xử lý); mang theo IP đích + IP nguồn + MAC nguồn.\n▪ Tính chất gói tin ARP Reply: Đơn hướng tầng liên kết (Unicast - chỉ máy đích trả lời lại máy nguồn); mang theo MAC đích.\n▪ Giới hạn liên mạng: Bộ định tuyến (Router) chặn gói quảng bá → Phạm vi phân giải ARP chỉ giới hạn trong cùng một mạng."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "ARP 要求 (ARP Request)",
              "ARP 答覆 (ARP Reply)"
            ],
            "rows": [
              [
                "發送端與接收端",
                "發送端主機 → 區域網路內所有主機",
                "目標主機 → 原發送端主機"
              ],
              [
                "鏈結層傳送方式",
                "廣播 (Broadcast)",
                "單點傳送 (Unicast)"
              ],
              [
                "封包內關鍵資訊",
                "目標 IP 位址、發送端 IP 位址與 MAC 位址",
                "目標裝置的 MAC 位址"
              ],
              [
                "能否跨越路由器",
                "否，路由器會阻擋乙太網路廣播封包",
                "僅在同一區域網路內回應給發送端"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "Yêu cầu ARP (ARP Request)",
              "Trả lời ARP (ARP Reply)"
            ],
            "rows": [
              [
                "Bên gửi và bên nhận",
                "Máy gửi → Toàn bộ các máy trong mạng cục bộ (LAN)",
                "Máy đích → Máy gửi ban đầu"
              ],
              [
                "Phương thức truyền tầng liên kết",
                "Quảng bá (Broadcast)",
                "Đơn hướng (Unicast)"
              ],
              [
                "Thông tin trọng yếu trong gói tin",
                "IP đích cần tìm, IP và MAC của bên gửi",
                "Địa chỉ MAC (MAC Address) của thiết bị đích"
              ],
              [
                "Khả năng đi qua bộ định tuyến (Router)",
                "Không, Router chặn gói quảng bá Ethernet",
                "Chỉ phản hồi trực tiếp trong nội bộ cùng mạng"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch08-c03",
      "no": 3,
      "title": {
        "zh": "ARP 快取、動態與靜態紀錄及網路黑洞 (ARP Cache, Dynamic/Static Entries & Network Black Hole)",
        "vi": "Bộ nhớ đệm ARP, mục động/tĩnh và Hố đen mạng (ARP Cache, Dynamic/Static Entries & Network Black Hole)"
      },
      "definition": {
        "zh": "ARP 快取 (ARP Cache) 是將常用或近期解析過的 IP/MAC 位址對應紀錄暫存於本機電腦主記憶體 (RAM) 中的區域，依產生方式可分為動態紀錄與靜態紀錄，藉此加速位址解析並減少區域網路上的廣播封包負擔。",
        "vi": "Bộ nhớ đệm ARP (ARP Cache) là vùng lưu tạm các cặp ánh xạ IP/MAC thường dùng hoặc vừa phân giải trong bộ nhớ chính (RAM) của máy tính, gồm hai loại là mục động (Dynamic Entry) và mục tĩnh (Static Entry), giúp tăng tốc phân giải và giảm tải gói tin quảng bá (Broadcast) cho mạng cục bộ."
      },
      "why": {
        "zh": "若每次傳送 IP 封包前都必須發送鏈結層廣播的 ARP 要求封包，大量廣播訊框將迅速消耗區域網路頻寬並造成所有主機的處理負擔。然而單純將解析結果永久快取又會在對方關機或更換網路卡時導致封包送入「網路黑洞」，因此同時設計了具有保存期限的動態紀錄與手動設定的靜態紀錄。",
        "vi": "Nếu trước mỗi lần gửi gói tin IP đều phải phát quảng bá ARP Request, lượng khung quảng bá dày đặc sẽ gây nghẽn băng thông và làm mọi máy trong LAN phải tốn tài nguyên xử lý. Tuy nhiên, nếu lưu vĩnh viễn kết quả cũ thì khi máy đích tắt nguồn hoặc thay card mạng sẽ làm gói tin rơi vào 'Hố đen mạng' (Network Black Hole), nên hệ thống kết hợp mục động có thời hạn sống (Timeout) và mục tĩnh nhập tay."
      },
      "content": {
        "zh": "• ARP 快取的查詢優先順序與儲存特性\n– 每次需要解析 IP 位址時，系統會先搜尋本機 ARP 快取中是否有符合的紀錄；若有則直接使用，找不到時才發出 ARP 要求廣播封包。\n– ARP 快取通常儲存在本機電腦的主記憶體 (RAM) 中，以換取極佳的讀寫效能。\n– 由於儲存於記憶體中，無論是動態紀錄或靜態紀錄，只要電腦關機或重新開機，快取內容全部都會消失。\n• 動態紀錄 (Dynamic Entry) 與網路黑洞\n– 動態紀錄由 ARP 自動產生：每當 ARP 完成一筆 IP/MAC 位址解析，便自動將結果寫入快取供後續重複使用。\n– 網路黑洞 (Network Black Hole)：當 A 電腦快取中仍保有 B 電腦的 MAC 紀錄，但 B 電腦已故障、關機或更換網路卡時，A 仍會依舊紀錄送出封包，導致封包無裝置接收處理而有去無回。\n– 為防範網路黑洞，ARP 快取中的動態紀錄皆設有保存期限（時效），超過期限便會自動刪除，促使系統必要時重新解析。\n• 靜態紀錄 (Static Entry)\n– 使用者已知特定裝置的 IP/MAC 位址對應關係後，可手動將該對應加入 ARP 快取中，稱為靜態紀錄。\n– 靜態紀錄不會因動態時效逾期而自動移除，但同樣儲存於記憶體 (RAM) 中，重新開機後仍會全部消失。\n\n公式／規則／範例：\n▪ 查詢順序：檢查 ARP 快取 → 命中則直接使用；未命中則發送 ARP 要求廣播 → 收到 ARP 答覆後寫入動態紀錄。\n▪ 關機影響：ARP 快取位於 RAM → 關機或重開機後，動態與靜態紀錄皆全部消失。",
        "vi": "• Thứ tự tra cứu và đặc tính lưu trữ của Bộ nhớ đệm ARP (ARP Cache)\n– Trước mỗi lần cần phân giải địa chỉ IP, hệ thống tìm trong ARP Cache trước: nếu có mục khớp thì dùng ngay, chỉ khi không tìm thấy mới phát gói quảng bá ARP Request.\n– ARP Cache thường được lưu trong bộ nhớ chính (RAM, Random Access Memory) của máy tính để đạt tốc độ đọc ghi cao.\n– Do nằm trên bộ nhớ RAM, dù là mục động (Dynamic Entry) hay mục tĩnh (Static Entry), toàn bộ dữ liệu trong ARP Cache đều biến mất hoàn toàn khi tắt máy hoặc khởi động lại.\n• Mục động (Dynamic Entry) và hiện tượng Hố đen mạng (Network Black Hole)\n– Mục động do ARP tự động tạo ra: sau mỗi lần phân giải thành công một cặp IP/MAC, kết quả được lưu vào ARP Cache để tái sử dụng cho các lần sau.\n– Hố đen mạng (Network Black Hole): Khi máy A vẫn còn lưu MAC của máy B trong ARP Cache nhưng máy B đã hỏng, tắt máy hoặc thay card mạng (NIC), máy A không hề biết nên vẫn gửi gói tin đi và gói tin bị mất hút không thiết bị nào xử lý.\n– Để tránh hiện tượng này, các mục động trong ARP Cache phải có thời hạn lưu giữ nhất định; quá thời hạn này mục đó sẽ tự động bị xóa.\n• Mục tĩnh (Static Entry)\n– Khi người dùng đã biết trước ánh xạ IP/MAC của thiết bị nào đó, có thể thêm thủ công vào ARP Cache gọi là mục tĩnh (Static Entry).\n– Mục tĩnh không bị xóa theo thời gian chờ (Timeout) của mục động, nhưng vì cũng lưu trên RAM nên vẫn mất hết khi khởi động lại máy.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Quy trình tra cứu: Kiểm tra ARP Cache → Có thì dùng ngay; Chưa có thì phát quảng bá ARP Request → Nhận ARP Reply và ghi thành mục động (Dynamic Entry).\n▪ Ảnh hưởng khi tắt máy: ARP Cache nằm trong RAM → Tắt/khởi động lại máy sẽ làm mất sạch cả mục động lẫn mục tĩnh."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "動態紀錄 (Dynamic Entry)",
              "靜態紀錄 (Static Entry)"
            ],
            "rows": [
              [
                "產生方式",
                "ARP 運作完成解析後自動寫入",
                "由使用者手動輸入加入"
              ],
              [
                "保存期限",
                "有保存期限，逾時便自動刪除",
                "無自動逾時刪除機制（維持至關機或手動刪除）"
              ],
              [
                "主要用途與風險",
                "減少重複廣播；若過期未清可能引發「網路黑洞」",
                "固定已知的 IP/MAC 對應，節省詢問"
              ],
              [
                "關機／重開機後",
                "全部消失（因存於 RAM）",
                "全部消失（因存於 RAM）"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "Mục động (Dynamic Entry)",
              "Mục tĩnh (Static Entry)"
            ],
            "rows": [
              [
                "Cách tạo lập",
                "ARP tự động ghi vào sau khi phân giải xong",
                "Người dùng thêm vào thủ công (Manual)"
              ],
              [
                "Thời hạn lưu giữ",
                "Có thời hạn (Lifetime), hết hạn tự động xóa",
                "Không tự hết hạn (tồn tại đến khi tắt máy hoặc xóa tay)"
              ],
              [
                "Công dụng và rủi ro",
                "Giảm quảng bá lặp lại; nếu lỗi thời dễ gây Hố đen mạng (Network Black Hole)",
                "Cố định ánh xạ IP/MAC đã biết, không tốn lượt hỏi"
              ],
              [
                "Sau khi tắt / khởi động lại",
                "Biến mất hoàn toàn (lưu trên RAM)",
                "Biến mất hoàn toàn (lưu trên RAM)"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch08-c04",
      "no": 4,
      "title": {
        "zh": "ICMP 協定定位與「報告錯誤、不負責解決」原則 (ICMP Role & Error-Reporting Principle)",
        "vi": "Vai trò của ICMP và nguyên tắc \"Chỉ báo lỗi, không giải quyết\" (ICMP Role & Error-Reporting Principle)"
      },
      "definition": {
        "zh": "ICMP (Internet Control Message Protocol，網際網路控制訊息協定) 是運作於網路層、作為 IP 輔助協定的標準機制，專門用於在 IP 路由與傳送過程中向來源端「報告錯誤」或異常狀況，並支援網管人員進行連線測試；但 ICMP 本身僅負責回報問題，不負責解決問題或重送封包。",
        "vi": "ICMP (Internet Control Message Protocol) là giao thức hoạt động ở tầng mạng (Network Layer) đóng vai trò hỗ trợ cho IP, chuyên dùng để 'báo cáo lỗi' (Error Reporting) hoặc bất thường phát sinh trong quá trình định tuyến IP cho bên gửi, đồng thời hỗ trợ quản trị viên kiểm tra kết nối; tuy nhiên ICMP chỉ báo cáo vấn đề chứ không chịu trách nhiệm khắc phục hay gửi lại gói tin."
      },
      "why": {
        "zh": "IP 協定採用單純將封包送出的無連接傳送設計，當路由器在路徑選擇或轉送過程中遇到斷線、無路徑、緩衝區壅塞或逾時等異常時，IP 本身沒有回報管道讓來源端知曉。因此需要 ICMP 將這些網路層異常狀況打包為 IP 封包回傳給來源端，並讓管理員得以主動偵測網路健康度。",
        "vi": "Giao thức IP hoạt động theo cơ chế chỉ đơn thuần gửi gói tin đi mà không có cơ chế xác nhận hay báo ngược lỗi định tuyến. Khi bộ định tuyến (Router) gặp sự cố như không tìm thấy đường đi, đứt kết nối hoặc quá tải, nguồn phát sẽ không thể tự biết nguyên nhân nếu thiếu kênh phản hồi; do đó ICMP ra đời để truyền thông điệp cảnh báo ở tầng mạng về cho thiết bị nguồn."
      },
      "content": {
        "zh": "• ICMP 的運作層級與封裝方式\n– ICMP 屬於網路層協定，一般視為 IP 的輔助協定，常用來「報告錯誤」。\n– 所有 ICMP 封包都必須封裝在 IP 封包內部進行傳送。\n• 職責邊界：只報告問題，不負責解決\n– 在 IP 路由過程中，主機或路由器一旦發現異常，即可透過 ICMP 回傳相關錯誤資訊給來源端。\n– ICMP 僅負責告知來源端「發生了什麼問題」及相關問題封包的資訊，至於後續要如何修正路由、降低速率或由上層協定（如 TCP）重新送出封包，皆不在 ICMP 的管轄範圍內。\n• 網管偵錯應用\n– 除了路由器與主機被動回報異常外，網管人員亦可透過工具程式主動發出 ICMP 封包，測試網路連線狀態與排解路由問題。\n\n公式／規則／範例：\n▪ 核心原則：ICMP 只負責「報告錯誤／回報狀態」，絕不負責「重送封包」或「解決問題」（確認與重送由傳輸層等上層協定負責）。\n▪ 封裝關係：資料鏈結層訊框 [ IP 表頭 [ ICMP 訊息 ] ]。",
        "vi": "• Vị trí tầng và cách đóng gói của ICMP\n– ICMP là giao thức tầng mạng (Network Layer), thường được xem là giao thức hỗ trợ IP dùng để 'báo cáo lỗi'.\n– Mọi gói tin ICMP đều được đóng gói bên trong phần dữ liệu của gói tin IP (IP Packet) để truyền qua mạng.\n• Giới hạn trách nhiệm: Chỉ báo lỗi, không xử lý khắc phục\n– Trong quá trình định tuyến IP (IP Routing), hễ máy chủ hoặc bộ định tuyến (Router) phát hiện bất thường thì dùng ICMP gửi thông tin về bên gửi.\n– ICMP chỉ có nhiệm vụ thông báo cho bên gửi biết vấn đề đã xảy ra; việc sửa lỗi, thay đổi định tuyến hay yêu cầu gửi lại gói tin (do các giao thức tầng trên như TCP đảm nhận) không thuộc phạm vi quản lý của ICMP.\n• Ứng dụng kiểm tra mạng chủ động\n– Ngoài việc thiết bị mạng tự động báo lỗi, quản trị viên mạng (Network Administrator) có thể dùng các công cụ phần mềm (như PING) chủ động phát gói tin ICMP để kiểm tra kết nối và gỡ lỗi.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Nguyên tắc cốt lõi: ICMP chỉ phụ trách 'báo cáo vấn đề / trạng thái', tuyệt đối không phụ trách 'gửi lại gói tin' hay 'giải quyết sự cố' (xác nhận & gửi lại do tầng trên như TCP thực hiện).\n▪ Cấu trúc đóng gói: Khung tầng liên kết [ Tiêu đề IP (IP Header) [ Thông điệp ICMP ] ]."
      },
      "tables": []
    },
    {
      "id": "ch08-c05",
      "no": 5,
      "title": {
        "zh": "ICMP 回應要求與回應答覆 (ICMP Echo Request & Echo Reply)",
        "vi": "ICMP Yêu cầu phản hồi và Trả lời phản hồi (ICMP Echo Request & Echo Reply)"
      },
      "definition": {
        "zh": "回應要求 (Echo Request) 與回應答覆 (Echo Reply) 是最常見的 ICMP 封包類型，兩者必須以配對方式運作，用以驗證目的主機的存在性、雙方間的 IP 路由以及網路連線是否正常。",
        "vi": "Yêu cầu phản hồi (Echo Request) và Trả lời phản hồi (Echo Reply) là cặp loại gói tin ICMP phổ biến nhất, luôn hoạt động theo từng cặp hỏi–đáp nhằm kiểm tra sự tồn tại của máy đích, trạng thái định tuyến IP (IP Routing) và kết nối mạng giữa hai đầu."
      },
      "why": {
        "zh": "當網路發生故障或剛完成網路設定時，網管人員需要一種快速、跨作業系統且不依賴特定應用程式（如網頁或郵件伺服器）的連通性測試手段。透過一問一答配對的 ICMP Echo 訊息，即可在網路層直接確認端到端雙向路徑是否暢通。",
        "vi": "Khi cấu hình mạng mới hoặc xử lý sự cố mất kết nối, quản trị viên cần một phép thử nhanh ở tầng mạng hoạt động độc lập với các ứng dụng tầng trên (như Web hay Email). Cặp thông điệp Echo Request / Echo Reply cho phép xác nhận trực tiếp đường truyền IP hai chiều từ nguồn tới đích có thông suốt hay không."
      },
      "content": {
        "zh": "• 配對運作步驟\n– 步驟 1：來源端 A 主動發出 ICMP 回應要求 (Echo Request) 封包給目的端 B。\n– 步驟 2：目的端 B 收到回應要求後，被動發出 ICMP 回應答覆 (Echo Reply) 封包回傳給 A。\n• 成功完成配對可驗證的三大事項\n– 由於 ICMP 封包本身包裝於 IP 封包中傳送，能順利收到回應答覆代表：B 裝置確實存在且運作正常。\n– A 與 B 之間的雙向 IP 路由設定正常。\n– A 與 B 之間的網路連線狀況正常。\n\n公式／規則／範例：\n▪ 配對流程：A ──(Echo Request)──▶ B ──(Echo Reply)──▶ A。\n▪ 實務注意：若測試遠端伺服器（如 ping A 伺服器）失敗，可能原因包括目標沒開機、當機或未連上網；但與目標使用何種作業系統（例如是否為 Windows）無關。",
        "vi": "• Quy trình hoạt động theo cặp (Paired Operation)\n– Bước 1: Máy A chủ động gửi gói tin Yêu cầu phản hồi (Echo Request) tới máy B.\n– Bước 2: Máy B sau khi nhận được Echo Request sẽ bị động gửi lại gói tin Trả lời phản hồi (Echo Reply) về cho máy A.\n• Ba điều xác nhận được khi hoàn tất cặp Echo\n– Vì gói tin ICMP được đóng gói dưới dạng gói tin IP để truyền đi, việc nhận thành công Echo Reply giúp máy A khẳng định: Thiết bị B đang tồn tại và hoạt động bình thường.\n– Hệ thống định tuyến IP (IP Routing) hai chiều giữa A và B hoạt động bình thường.\n– Tình trạng kết nối mạng (Network Connection) giữa A và B đang thông suốt bình thường.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Luồng cặp đôi: A ──(Echo Request)──▶ B ──(Echo Reply)──▶ A.\n▪ Lưu ý thực tế: Nếu ping tới một máy chủ bị thất bại, có thể do máy chủ chưa bật, bị treo (Crash) hoặc mất mạng; hoàn toàn không liên quan đến việc máy chủ đó dùng Windows hay hệ điều hành khác."
      },
      "tables": []
    },
    {
      "id": "ch08-c06",
      "no": 6,
      "title": {
        "zh": "ICMP 錯誤回報：無法送達目的與降低來源端傳送速度 (Destination Unreachable & Source Quench)",
        "vi": "ICMP báo lỗi: Không thể đến đích và Giảm tốc độ nguồn phát (Destination Unreachable & Source Quench)"
      },
      "definition": {
        "zh": "當封包因缺乏路由、連線中斷或目的端無法處理上層協定而遭捨棄時，路由器或目的裝置會回傳「無法送達目的」(Destination Unreachable)；當路由器因封包過多造成緩衝區或 CPU 負荷過重時，則會發出「降低來源端傳送速度」(Source Quench) 通知來源端。",
        "vi": "Khi bộ định tuyến không tìm thấy đường đi hoặc thiết bị đích không xử lý được giao thức bên trong gói IP, nó sẽ gửi gói ICMP Không thể đến đích (Destination Unreachable); còn khi bộ định tuyến quá tải do lưu lượng gói IP quá lớn, nó sẽ gửi gói ICMP Giảm tốc độ nguồn phát (Source Quench) về cho thiết bị nguồn."
      },
      "why": {
        "zh": "若封包在半途因找不到路由或遭遇塞車而被默默丟棄，來源端將無從判斷失敗原因或持續以高速發送封包加劇壅塞。透過這兩種 ICMP 錯誤與流量警示封包，來源端得以得知確切的問題封包及壅塞現況並採取因應措施。",
        "vi": "Nếu gói tin IP bị âm thầm hủy bỏ giữa đường do thiếu tuyến đường hoặc nghẽn bộ đệm, thiết bị nguồn sẽ không biết nguyên nhân thất bại và tiếp tục đẩy lưu lượng làm nghẽn mạng nặng hơn. Hai thông điệp ICMP này cung cấp tín hiệu phản hồi tức thời để nguồn phát nhận diện gói tin lỗi hoặc tình trạng tắc nghẽn."
      },
      "content": {
        "zh": "• 無法送達目的 (Destination Unreachable)\n– 情境一（路由器端）：路由器在路由表中找不到合適的路徑，或是連線中斷導致無法將 IP 封包從合適路徑傳出。\n– 情境二（目的裝置端）：目的裝置收到 IP 封包後無法處理，例如無法支援 IP 封包內所裝載的傳輸層協定。\n– 來源端收到無法送達目的封包後，可根據內容識別是哪一個 IP 封包發生問題並決定因應措施（但 ICMP 本身不負責解決）。\n• 降低來源端傳送速度 (Source Quench)\n– 當路由器因來往 IP 封包數量過多、來不及處理時，會向來源端裝置發送 Source Quench 封包。\n– 正式規範文件並未明文規定觸發條件；實作上廠商通常以路由器的 CPU 或緩衝區 (Buffer) 負荷作為衡量標準，例如當緩衝區已滿或使用量達 85%（表示塞車）時便會發出。\n\n公式／規則／範例：\n▪ 路由表查無路徑或連線中斷 → 路由器發出 Destination Unreachable。\n▪ 路由器緩衝區已滿或使用率達 85% → 路由器發出 Source Quench。",
        "vi": "• Không thể đến đích (Destination Unreachable)\n– Trường hợp 1 (Tại Router): Bộ định tuyến không thể chuyển gói tin IP đi tiếp, ví dụ không tìm thấy đường đi phù hợp trong bảng định tuyến (Routing Table) hoặc đường truyền bị đứt.\n– Trường hợp 2 (Tại thiết bị đích): Thiết bị đích không xử lý được gói tin IP nhận được, chẳng hạn không hỗ trợ giao thức tầng truyền tải (Transport Layer Protocol) đóng gói bên trong.\n– Bên nguồn khi nhận gói Destination Unreachable sẽ dựa vào nội dung bên trong để biết gói tin IP nào gặp trục trặc và tự quyết định biện pháp ứng phó.\n• Giảm tốc độ nguồn phát (Source Quench)\n– Khi lượng gói tin IP đi qua quá nhiều khiến bộ định tuyến không kịp xử lý, nó gửi gói ICMP Source Quench về cho thiết bị nguồn.\n– Tài liệu chuẩn không quy định cứng ngưỡng kích hoạt; trong thực tế triển khai, các hãng thường đo tải CPU hoặc bộ đệm (Buffer) của Router, ví dụ khi bộ đệm đầy hoặc mức sử dụng đạt 85% (báo hiệu tắc nghẽn) thì phát gói Source Quench.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Bảng định tuyến không có đường phù hợp hoặc đứt kết nối → Bộ định tuyến gửi Destination Unreachable.\n▪ Bộ đệm (Buffer) của bộ định tuyến đã đầy hoặc đạt ngưỡng tải (ví dụ 85%) → Bộ định tuyến gửi Source Quench."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "ICMP 封包類型",
              "發送者",
              "主要觸發條件",
              "傳達意義"
            ],
            "rows": [
              [
                "回應要求 / 答覆 (Echo Request / Reply)",
                "測試端 / 目標端主機",
                "主動測試連線並配對回應",
                "確認目標存在、路由與連線正常"
              ],
              [
                "無法送達目的 (Destination Unreachable)",
                "路由器或目的裝置",
                "查無路由、連線中斷或無法處理上層協定",
                "通知來源端特定 IP 封包無法傳送或處理"
              ],
              [
                "降低來源端傳送速度 (Source Quench)",
                "路由器",
                "來往封包過多、緩衝區已滿或負荷過高",
                "告知來源端網路塞車以減緩傳送"
              ],
              [
                "重新導向 (Redirect)",
                "路由器",
                "主機所選路徑非路由表中的最佳路徑",
                "通知主機改走較佳的路由器路徑"
              ],
              [
                "傳送逾時 (Time Exceeded)",
                "路由器或目的裝置",
                "封包 TTL 降為 0（收到 TTL=1）或切割重組逾時",
                "通知來源端封包已被丟棄"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Loại gói tin ICMP",
              "Thiết bị phát",
              "Điều kiện kích hoạt chính",
              "Ý nghĩa truyền đạt"
            ],
            "rows": [
              [
                "Echo Request / Echo Reply",
                "Máy kiểm tra / Máy đích",
                "Chủ động kiểm tra kết nối theo cặp hỏi–đáp",
                "Xác nhận máy đích tồn tại, định tuyến và kết nối thông suốt"
              ],
              [
                "Destination Unreachable (Không thể đến đích)",
                "Bộ định tuyến hoặc thiết bị đích",
                "Không tìm thấy đường đi, đứt mạng hoặc không xử lý được giao thức tầng trên",
                "Báo cho nguồn phát biết gói tin IP cụ thể không thể gửi/xử lý"
              ],
              [
                "Source Quench (Giảm tốc độ nguồn phát)",
                "Bộ định tuyến (Router)",
                "Quá nhiều gói tin IP, bộ đệm đầy hoặc tải quá cao",
                "Cảnh báo tắc nghẽn để nguồn phát giảm nhịp độ gửi"
              ],
              [
                "Redirect (Chuyển hướng)",
                "Bộ định tuyến (Router)",
                "Đường đi máy chủ chọn không phải đường tối ưu trong bảng định tuyến",
                "Thông báo cho máy chủ tuyến đường qua Router tốt hơn"
              ],
              [
                "Time Exceeded (Hết thời gian truyền)",
                "Bộ định tuyến hoặc thiết bị đích",
                "Gói tin có TTL giảm về 0 (nhận TTL=1) hoặc ghép mảnh quá thời gian quy định",
                "Báo cho nguồn phát biết gói tin đã bị hủy bỏ"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch08-c07",
      "no": 7,
      "title": {
        "zh": "ICMP 重新導向與傳送逾時 (ICMP Redirect & Time Exceeded)",
        "vi": "ICMP Chuyển hướng và Hết thời gian truyền (ICMP Redirect & Time Exceeded)"
      },
      "definition": {
        "zh": "當路由器發現主機選用的路徑非最佳路徑時，會發出「重新導向」(Redirect) 通知主機改走較佳路徑；當 IP 封包的存活時間 (TTL) 歸零或切割封包在限定時間內未重組完成時，路由器或目的裝置會丟棄封包並回傳「傳送逾時」(Time Exceeded)。",
        "vi": "Khi bộ định tuyến phát hiện đường đi máy chủ đang chọn không phải đường tối ưu, nó gửi gói ICMP Chuyển hướng (Redirect) để báo đường đi tốt hơn; khi thời gian sống (TTL, Time To Live) của gói tin IP cạn về 0 hoặc quá thời gian ghép mảnh tại đích, bộ định tuyến hoặc thiết bị đích sẽ hủy gói tin và gửi về ICMP Hết thời gian truyền (Time Exceeded)."
      },
      "why": {
        "zh": "主機可能因預設路由設定不當或網路拓樸變動而把封包交給次佳路由器，導致多繞遠路；另一方面，錯誤的路由迴圈會讓封包無限循環消耗頻寬，切割封包遺失亦會佔用接收端記憶體。Redirect 與 Time Exceeded 分別解決了次佳路徑通報與無限迴圈／殘缺封包的清理通知需求。",
        "vi": "Do thiết lập cổng mặc định (Default Gateway) chưa tối ưu hoặc thay đổi kết nối, máy chủ có thể đẩy gói tin qua bộ định tuyến đường vòng gây lãng phí; ngoài ra, vòng lặp định tuyến (Routing Loop) có thể khiến gói tin chạy vô tận trên mạng và mảnh phân đoạn bị thất lạc sẽ chiếm giữ bộ nhớ máy đích. Redirect và Time Exceeded xử lý hai tình huống này."
      },
      "content": {
        "zh": "• 重新導向 (Redirect) 的運作情境\n– 範例環境：A 電腦要傳送封包給 B，最佳路徑原為經由 R1 路由器，但因設定不當或連線變動，A 將封包送給 R2 路由器。\n– R2 查詢自身路由表後發現 A 至 B 的最佳路徑應經由 R1，於是 R2 便向 A 發出 ICMP 重新導向封包，通知 A 較佳路徑。\n– 同樣地，R2 僅負責告知 A 問題與較佳路徑資訊，至於 A 電腦如何應變並不屬於 ICMP 的管轄範圍。\n• 傳送逾時 (Time Exceeded) 的兩大觸發原因\n– 原因一（存活時間 TTL 到期）：IP 表頭中的 TTL (Time To Live) 用於防止封包在不當路由架構中永無止境傳送；當路由器收到 TTL = 1 的封包時（轉送前扣減為 0），會將封包丟棄並送出 Time Exceeded 給來源端。\n– 原因二（IP 封包切割重組逾時）：當 IP 封包在傳送過程發生切割，目的裝置必須等待所有片段進行重組；若在指定時間內未收齊全部切割後的封包，目的裝置亦會丟棄並發出 Time Exceeded 給來源端。\n\n公式／規則／範例：\n▪ Redirect 條件：主機 A → 次佳路由器 R2，R2 路由表判斷應經 R1 → R2 回傳 Redirect 給 A。\n▪ Time Exceeded 條件 1：路由器收到 TTL = 1 的 IP 封包 → 丟棄封包並回傳 Time Exceeded。\n▪ Time Exceeded 條件 2：目的端在指定時間內未收齊切割的 IP 封包片段 → 回傳 Time Exceeded。",
        "vi": "• Cơ chế Chuyển hướng (Redirect)\n– Tình huống mẫu: Máy A muốn gửi gói IP tới máy B với đường tối ưu qua Router R1, nhưng do cấu hình sai hoặc biến động mạng nên A gửi nhầm qua Router R2.\n– R2 tra bảng định tuyến của chính mình và thấy đường tốt nhất từ A tới B phải đi qua R1, nên R2 phát gói tin ICMP Redirect về cho máy A để báo tuyến đường tốt hơn.\n– Tương tự các loại ICMP khác, R2 chỉ thông báo vấn đề, còn máy A xử lý hay cập nhật đường đi thế nào không thuộc phạm vi của ICMP.\n• Hai nguyên nhân gây Hết thời gian truyền (Time Exceeded)\n– Nguyên nhân 1 (Hết thời gian sống TTL): Trường TTL (Time To Live) trong tiêu đề IP (IP Header) ngăn gói tin lặp vô tận khi định tuyến sai; khi bộ định tuyến nhận gói IP có TTL = 1, nó hủy bỏ gói tin đó (vì giảm đi 1 sẽ bằng 0) rồi gửi ICMP Time Exceeded về cho nguồn phát.\n– Nguyên nhân 2 (Quá hạn ghép mảnh IP): Khi gói tin IP bị phân mảnh (Fragmentation) dọc đường, thiết bị đích phải đợi đủ các mảnh để ghép lại; nếu quá thời gian quy định vẫn chưa nhận đủ toàn bộ mảnh, thiết bị đích cũng phát ICMP Time Exceeded cho nguồn phát.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Điều kiện Redirect: Máy A gửi qua Router R2, bảng định tuyến R2 chỉ ra đi qua R1 tốt hơn → R2 gửi ICMP Redirect cho A.\n▪ Điều kiện Time Exceeded (1): Router nhận gói IP có TTL = 1 → Hủy gói tin và gửi Time Exceeded về nguồn.\n▪ Điều kiện Time Exceeded (2): Thiết bị đích không nhận đủ các mảnh phân đoạn IP trong thời gian quy định → Gửi Time Exceeded về nguồn."
      },
      "tables": []
    },
    {
      "id": "ch08-c08",
      "no": 8,
      "title": {
        "zh": "ARP 與 ICMP 實務診斷工具指令 (Practical Diagnostic Tools: arp & ping)",
        "vi": "Công cụ chẩn đoán thực hành ARP và ICMP (Practical Diagnostic Tools: arp & ping)"
      },
      "definition": {
        "zh": "在 Windows 系統中，使用者可透過 arp 與 ping 等命令列工具實際檢視與驗證網路層運作：arp -a 用於顯示記憶體中的 ARP 快取對應表，而 ping 則用於發送 ICMP 回應要求封包測試連線與觸發區域網路內的 ARP 位址解析。",
        "vi": "Trên hệ điều hành Windows, người dùng sử dụng hai công cụ dòng lệnh là arp và ping để kiểm chứng lý thuyết tầng mạng: arp -a hiển thị nội dung bộ nhớ đệm ARP (ARP Cache) trong RAM, còn ping phát gói tin ICMP Echo Request để kiểm tra kết nối và kích hoạt phân giải địa chỉ MAC trong mạng cục bộ."
      },
      "why": {
        "zh": "僅靠理論無法在實務現場排查斷線、IP 衝突或區網設備故障；系統內建的 arp 與 ping 工具讓網管人員與學習者能直接觀察 ARP 快取變化、封包存活時間 (TTL) 與即時的雙向 ICMP 回應狀況。",
        "vi": "Khi mạng gặp sự cố thực tế, quản trị viên cần các tiện ích tích hợp sẵn để quan sát trực tiếp bảng ánh xạ IP/MAC đang lưu trong bộ nhớ máy và kiểm tra tính thông suốt hai chiều, giá trị TTL mặc định hay trạng thái bộ giao thức TCP/IP cục bộ."
      },
      "content": {
        "zh": "• ARP 工具常用操作 (arp -a)\n– 在 Windows 執行 arp -a 可檢視目前暫存於系統主記憶體 (RAM) 中的 ARP 快取內容（包含 IP 位址與對應的 MAC 位址及紀錄類型）。\n– 若想知道同一區網內特定 IP（例如 192.168.1.10）的 MAC 位址，標準操作為先執行 ping 192.168.1.10 觸發 ARP 解析，再執行 arp -a 查看結果。\n• PING 工具與 ICMP 測試參數\n– 執行 ping <目的端> 會由 Windows 主動發送 ICMP 回應要求 (Echo Request) 封包，並等待對方的回應答覆 (Echo Reply)。\n– 在 Windows 10 環境中，使用 ping 發出的 Echo Request 封包，其預設 IP TTL 值為 128。\n– 執行 ping -t <目的端> 代表持續不斷地發出 Echo Request 封包（直到使用者手動中斷），常用於長時間監測連線穩定度。\n• 常見的網路測試 ping 目標\n– 常見測試流程包括：ping 127.0.0.1（本機迴路測試）、ping 本機 IP 位址、ping 路由器（預設通訊閘）位址 與 ping 遠端伺服器位址（例如 Web 伺服器 www.flag.com.tw）。\n– 注意：128.0.0.1 並非測試本機或網路連線的標準迴路位址（正確的本機迴路位址為 127.0.0.1）。\n\n公式／規則／範例：\n▪ 查詢區網主機 MAC 步驟：ping 192.168.1.10 → arp -a。\n▪ Windows 10 ping 預設 TTL = 128；ping -t = 持續發送 Echo Request。\n▪ 標準迴路測試位址為 127.0.0.1（而非 128.0.0.1）。",
        "vi": "• Thao tác thực hành với công cụ ARP (arp -a)\n– Trong Windows, chạy lệnh arp -a để xem toàn bộ nội dung bộ nhớ đệm ARP (ARP Cache) đang lưu trên bộ nhớ chính (RAM).\n– Để tra ra địa chỉ MAC của một máy cùng mạng LAN (ví dụ 192.168.1.10), thao tác chuẩn là chạy ping 192.168.1.10 trước để kích hoạt phân giải ARP, sau đó chạy arp -a để xem cặp IP/MAC vừa được ghi nhận.\n• Công cụ PING và các tham số kiểm tra ICMP\n– Lệnh ping <đích> trên Windows phát ra gói tin ICMP Yêu cầu phản hồi (Echo Request) và chờ nhận Trả lời phản hồi (Echo Reply).\n– Trên Windows 10, gói tin Echo Request do lệnh ping phát ra có giá trị TTL mặc định (Default TTL) là 128.\n– Thực thi ping -t <đích> trên Windows dùng để gửi liên tục các gói Echo Request cho đến khi người dùng ngắt thủ công, phục vụ theo dõi độ ổn định đường truyền.\n• Các mục tiêu kiểm thử mạng phổ biến bằng ping\n– Các phép thử chuẩn gồm: ping 127.0.0.1 (kiểm tra vòng lặp cục bộ Loopback), ping <địa chỉ máy cục bộ>, ping <địa chỉ bộ định tuyến / cổng mặc định> và ping <địa chỉ máy chủ Web> (ví dụ www.flag.com.tw).\n– Lưu ý bẫy thi: 128.0.0.1 KHÔNG phải là địa chỉ vòng lặp cục bộ dùng để kiểm thử mạng (địa chỉ Loopback chuẩn là 127.0.0.1).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Các bước tìm địa chỉ MAC của 192.168.1.10: Chạy ping 192.168.1.10 → Sau đó chạy arp -a.\n▪ Giá trị TTL mặc định của ping trên Windows 10 = 128; tùy chọn ping -t = phát liên tục gói Echo Request.\n▪ Địa chỉ vòng lặp cục bộ (Loopback Address) chuẩn là 127.0.0.1 (KHÔNG phải 128.0.0.1)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "指令／操作",
              "所屬協定工具",
              "主要功能與意義"
            ],
            "rows": [
              [
                "arp -a",
                "ARP 工具",
                "顯示目前本機記憶體 (RAM) 中的 ARP 快取對應紀錄"
              ],
              [
                "ping <IP/網域>",
                "ICMP 工具",
                "發送 ICMP Echo Request 並驗證至目標的路由與連線是否正常"
              ],
              [
                "ping -t <IP/網域>",
                "ICMP 工具",
                "在 Windows 下持續不斷發送 Echo Request 封包以測試穩定度"
              ],
              [
                "ping 127.0.0.1",
                "ICMP 工具",
                "測試本機迴路 (Loopback) 與 TCP/IP 協定是否運作正常"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Lệnh / Thao tác",
              "Công cụ giao thức",
              "Chức năng và ý nghĩa chính"
            ],
            "rows": [
              [
                "arp -a",
                "Công cụ ARP",
                "Hiển thị các mục ánh xạ IP/MAC hiện có trong bộ nhớ đệm ARP (RAM)"
              ],
              [
                "ping <IP/Tên miền>",
                "Công cụ ICMP",
                "Gửi ICMP Echo Request để kiểm tra định tuyến và kết nối tới đích"
              ],
              [
                "ping -t <IP/Tên miền>",
                "Công cụ ICMP",
                "Gửi liên tục gói tin ICMP Echo Request trên Windows cho tới khi dừng"
              ],
              [
                "ping 127.0.0.1",
                "Công cụ ICMP",
                "Kiểm tra vòng lặp cục bộ (Loopback) và ngăn xếp TCP/IP trên chính máy tính"
              ]
            ]
          }
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "net-ch08-q001",
      "chapter": "ch08",
      "no": 1,
      "question": {
        "zh": "下列關於 ARP 協定的敘述何者正確？",
        "vi": "下列關於 ARP 協定的敘述何者正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "ARP 是用來根據 MAC 位址找出 IP 位址。",
          "vi": "ARP 是用來根據 MAC 位址找出 IP 位址。"
        },
        {
          "key": "B",
          "zh": "「ARP 要求」封包只會送給目的節點，其它節點並不會收到。",
          "vi": "「ARP 要求」封包只會送給目的節點，其它節點並不會收到。"
        },
        {
          "key": "C",
          "zh": "「ARP 回覆」封包係廣播封包，要求所有節點都回覆 MAC 位址。",
          "vi": "「ARP 回覆」封包係廣播封包，要求所有節點都回覆 MAC 位址。"
        },
        {
          "key": "D",
          "zh": "ARP 快取內的動態紀錄時效，逾時便會消失。",
          "vi": "ARP 快取內的動態紀錄時效，逾時便會消失。"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Sai chiều phân giải: ARP dùng địa chỉ IP (Network Layer) để tìm ra địa chỉ MAC (Data Link Layer), còn tìm IP từ MAC là chức năng của RARP.",
          "vi": "Sai chiều phân giải: ARP dùng địa chỉ IP (Network Layer) để tìm ra địa chỉ MAC (Data Link Layer), còn tìm IP từ MAC là chức năng của RARP."
        },
        "B": {
          "zh": "Sai phương thức truyền: Gói tin 'ARP 要求' (ARP Request) là gói tin quảng bá (Broadcast) ở tầng liên kết dữ liệu nên mọi nút mạng trong cùng LAN đều nhận và xử lý, không phải chỉ gửi riêng cho nút đích.",
          "vi": "Sai phương thức truyền: Gói tin 'ARP 要求' (ARP Request) là gói tin quảng bá (Broadcast) ở tầng liên kết dữ liệu nên mọi nút mạng trong cùng LAN đều nhận và xử lý, không phải chỉ gửi riêng cho nút đích."
        },
        "C": {
          "zh": "Sai phương thức và mục đích: Gói tin 'ARP 回覆' (ARP Reply) là gói tin đơn hướng (Unicast) chỉ do nút đích gửi thẳng về địa chỉ MAC của bên yêu cầu, không phải gói quảng bá.",
          "vi": "Sai phương thức và mục đích: Gói tin 'ARP 回覆' (ARP Reply) là gói tin đơn hướng (Unicast) chỉ do nút đích gửi thẳng về địa chỉ MAC của bên yêu cầu, không phải gói quảng bá."
        },
        "D": {
          "zh": "Theo mục 8-1-2, để tránh hiện tượng Hố đen mạng (Network Black Hole) khi máy đích tắt nguồn hoặc đổi card mạng, các mục động (Dynamic Entry) trong bộ nhớ đệm ARP (ARP Cache) đều có thời hạn lưu giữ nhất định; khi quá thời hạn này, mục đó sẽ tự động bị xóa bỏ.",
          "vi": "Theo mục 8-1-2, để tránh hiện tượng Hố đen mạng (Network Black Hole) khi máy đích tắt nguồn hoặc đổi card mạng, các mục động (Dynamic Entry) trong bộ nhớ đệm ARP (ARP Cache) đều có thời hạn lưu giữ nhất định; khi quá thời hạn này, mục đó sẽ tự động bị xóa bỏ."
        }
      },
      "tip": {
        "zh": "Nhớ nhanh 3 quy tắc vàng của ARP: IP → MAC, Request là Broadcast, Reply là Unicast, và mục động trong Cache có TTL tự xóa.",
        "vi": "Nhớ nhanh 3 quy tắc vàng của ARP: IP → MAC, Request là Broadcast, Reply là Unicast, và mục động trong Cache có TTL tự xóa."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 2 & 3: Cơ chế ARP Request/Reply và ARP Cache",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 2 & 3: Cơ chế ARP Request/Reply và ARP Cache"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q002",
      "chapter": "ch08",
      "no": 2,
      "question": {
        "zh": "在 Windows 應執行何指令以顯示 ARP 快取的內容？",
        "vi": "在 Windows 應執行何指令以顯示 ARP 快取的內容？"
      },
      "options": [
        {
          "key": "A",
          "zh": "arp -l",
          "vi": "arp -l"
        },
        {
          "key": "B",
          "zh": "arp -show",
          "vi": "arp -show"
        },
        {
          "key": "C",
          "zh": "arp -view",
          "vi": "arp -view"
        },
        {
          "key": "D",
          "zh": "arp -a",
          "vi": "arp -a"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "arp -l không phải tham số hiển thị toàn bộ bảng ARP Cache trong công cụ dòng lệnh arp của Windows.",
          "vi": "arp -l không phải tham số hiển thị toàn bộ bảng ARP Cache trong công cụ dòng lệnh arp của Windows."
        },
        "B": {
          "zh": "arp -show là cú pháp bịa đặt, không tồn tại trong lệnh arp của Windows.",
          "vi": "arp -show là cú pháp bịa đặt, không tồn tại trong lệnh arp của Windows."
        },
        "C": {
          "zh": "arp -view là cú pháp không hợp lệ trong tiện ích arp của Windows.",
          "vi": "arp -view là cú pháp không hợp lệ trong tiện ích arp của Windows."
        },
        "D": {
          "zh": "Trong hệ điều hành Windows, lệnh chuẩn để hiển thị toàn bộ các mục ánh xạ IP/MAC hiện đang lưu trong bộ nhớ đệm ARP (ARP Cache) là arp -a (all).",
          "vi": "Trong hệ điều hành Windows, lệnh chuẩn để hiển thị toàn bộ các mục ánh xạ IP/MAC hiện đang lưu trong bộ nhớ đệm ARP (ARP Cache) là arp -a (all)."
        }
      },
      "tip": {
        "zh": "Trên Windows, cứ xem toàn bộ bảng ARP Cache thì dùng arp -a (chữ a viết tắt của all).",
        "vi": "Trên Windows, cứ xem toàn bộ bảng ARP Cache thì dùng arp -a (chữ a viết tắt của all)."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 8: Công cụ chẩn đoán thực hành ARP và ICMP",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 8: Công cụ chẩn đoán thực hành ARP và ICMP"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q003",
      "chapter": "ch08",
      "no": 3,
      "question": {
        "zh": "下列哪個指令會發送 ICMP 封包？",
        "vi": "下列哪個指令會發送 ICMP 封包？"
      },
      "options": [
        {
          "key": "A",
          "zh": "ping",
          "vi": "ping"
        },
        {
          "key": "B",
          "zh": "ipconfig",
          "vi": "ipconfig"
        },
        {
          "key": "C",
          "zh": "arp",
          "vi": "arp"
        },
        {
          "key": "D",
          "zh": "dir",
          "vi": "dir"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Lệnh ping sử dụng giao thức ICMP (Internet Control Message Protocol) bằng cách phát đi gói tin Echo Request (Yêu cầu phản hồi) và chờ nhận Echo Reply để kiểm tra kết nối mạng.",
          "vi": "Lệnh ping sử dụng giao thức ICMP (Internet Control Message Protocol) bằng cách phát đi gói tin Echo Request (Yêu cầu phản hồi) và chờ nhận Echo Reply để kiểm tra kết nối mạng."
        },
        "B": {
          "zh": "ipconfig chỉ dùng để xem và quản lý thông tin cấu hình TCP/IP cục bộ (IP, Subnet Mask, Default Gateway) chứ không phát gói ICMP kiểm tra kết nối.",
          "vi": "ipconfig chỉ dùng để xem và quản lý thông tin cấu hình TCP/IP cục bộ (IP, Subnet Mask, Default Gateway) chứ không phát gói ICMP kiểm tra kết nối."
        },
        "C": {
          "zh": "arp dùng để xem hoặc chỉnh sửa bộ nhớ đệm ARP (liên quan giao thức ARP), không phát gói tin ICMP.",
          "vi": "arp dùng để xem hoặc chỉnh sửa bộ nhớ đệm ARP (liên quan giao thức ARP), không phát gói tin ICMP."
        },
        "D": {
          "zh": "dir là lệnh liệt kê tập tin và thư mục trong ổ đĩa cục bộ trên Windows, không liên quan đến mạng hay ICMP.",
          "vi": "dir là lệnh liệt kê tập tin và thư mục trong ổ đĩa cục bộ trên Windows, không liên quan đến mạng hay ICMP."
        }
      },
      "tip": {
        "zh": "Công cụ thực hành đại diện của ICMP trong chương 8 chính là ping (cặp Echo Request / Echo Reply).",
        "vi": "Công cụ thực hành đại diện của ICMP trong chương 8 chính là ping (cặp Echo Request / Echo Reply)."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 5 & 8: ICMP Echo Request/Reply và công cụ ping",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 5 & 8: ICMP Echo Request/Reply và công cụ ping"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q004",
      "chapter": "ch08",
      "no": 4,
      "question": {
        "zh": "ARP 要求的封包是以何種方式傳送？",
        "vi": "ARP 要求的封包是以何種方式傳送？"
      },
      "options": [
        {
          "key": "A",
          "zh": "視情況而定",
          "vi": "視情況而定"
        },
        {
          "key": "B",
          "zh": "單點傳送",
          "vi": "單點傳送"
        },
        {
          "key": "C",
          "zh": "多點傳送",
          "vi": "多點傳送"
        },
        {
          "key": "D",
          "zh": "廣播",
          "vi": "廣播"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Không đúng vì ARP Request luôn bắt buộc truyền bằng hình thức quảng bá trong LAN để tìm máy có IP tương ứng, không thay đổi tùy tình huống.",
          "vi": "Không đúng vì ARP Request luôn bắt buộc truyền bằng hình thức quảng bá trong LAN để tìm máy có IP tương ứng, không thay đổi tùy tình huống."
        },
        "B": {
          "zh": "Đơn hướng (單點傳送, Unicast) là cách truyền của gói ARP 答覆 (ARP Reply) sau khi đã biết MAC đích, không phải của ARP Request.",
          "vi": "Đơn hướng (單點傳送, Unicast) là cách truyền của gói ARP 答覆 (ARP Reply) sau khi đã biết MAC đích, không phải của ARP Request."
        },
        "C": {
          "zh": "Đa hướng (多點傳送, Multicast) gửi tới một nhóm đăng ký trước; trong khi ARP Request phát tới địa chỉ quảng bá toàn bộ mạng LAN.",
          "vi": "Đa hướng (多點傳送, Multicast) gửi tới một nhóm đăng ký trước; trong khi ARP Request phát tới địa chỉ quảng bá toàn bộ mạng LAN."
        },
        "D": {
          "zh": "Theo mục 8-1-1, khi chưa biết địa chỉ MAC của máy đích, máy gửi phải phát gói tin ARP 要求 (ARP Request) dưới dạng gói tin quảng bá (廣播, Broadcast) ở tầng liên kết dữ liệu tới toàn bộ các máy trong mạng cục bộ.",
          "vi": "Theo mục 8-1-1, khi chưa biết địa chỉ MAC của máy đích, máy gửi phải phát gói tin ARP 要求 (ARP Request) dưới dạng gói tin quảng bá (廣播, Broadcast) ở tầng liên kết dữ liệu tới toàn bộ các máy trong mạng cục bộ."
        }
      },
      "tip": {
        "zh": "Phân biệt dứt khoát: ARP Request = 廣播 (Broadcast); ARP Reply = 單點傳送 (Unicast).",
        "vi": "Phân biệt dứt khoát: ARP Request = 廣播 (Broadcast); ARP Reply = 單點傳送 (Unicast)."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 2: Cơ chế ARP Request và ARP Reply",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 2: Cơ chế ARP Request và ARP Reply"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q005",
      "chapter": "ch08",
      "no": 5,
      "question": {
        "zh": "下列何者可檢視電腦的 arp 快取內容？",
        "vi": "下列何者可檢視電腦的 arp 快取內容？"
      },
      "options": [
        {
          "key": "A",
          "zh": "ping -t",
          "vi": "ping -t"
        },
        {
          "key": "B",
          "zh": "arp -a",
          "vi": "arp -a"
        },
        {
          "key": "C",
          "zh": "net show",
          "vi": "net show"
        },
        {
          "key": "D",
          "zh": "trace -all",
          "vi": "trace -all"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "ping -t dùng để gửi liên tục gói tin ICMP Echo Request kiểm tra kết nối, không hiển thị bảng ARP Cache.",
          "vi": "ping -t dùng để gửi liên tục gói tin ICMP Echo Request kiểm tra kết nối, không hiển thị bảng ARP Cache."
        },
        "B": {
          "zh": "Lệnh arp -a trên dòng lệnh Windows dùng để liệt kê tất cả các mục IP/MAC hiện có trong bộ nhớ đệm ARP (arp 快取).",
          "vi": "Lệnh arp -a trên dòng lệnh Windows dùng để liệt kê tất cả các mục IP/MAC hiện có trong bộ nhớ đệm ARP (arp 快取)."
        },
        "C": {
          "zh": "net show không phải là lệnh kiểm tra bộ nhớ đệm ARP trên Windows.",
          "vi": "net show không phải là lệnh kiểm tra bộ nhớ đệm ARP trên Windows."
        },
        "D": {
          "zh": "trace -all là lệnh không hợp lệ (lệnh truy vết tuyến đường trên Windows là tracert, cũng không dùng để xem ARP Cache).",
          "vi": "trace -all là lệnh không hợp lệ (lệnh truy vết tuyến đường trên Windows là tracert, cũng không dùng để xem ARP Cache)."
        }
      },
      "tip": {
        "zh": "Thấy cụm '檢視 arp 快取內容' (xem nội dung ARP Cache) là chọn ngay arp -a.",
        "vi": "Thấy cụm '檢視 arp 快取內容' (xem nội dung ARP Cache) là chọn ngay arp -a."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 8: Công cụ chẩn đoán thực hành ARP và ICMP",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 8: Công cụ chẩn đoán thực hành ARP và ICMP"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q006",
      "chapter": "ch08",
      "no": 6,
      "question": {
        "zh": "ICMP 協定無法做到下列哪一件工作？",
        "vi": "ICMP 協定無法做到下列哪一件工作？"
      },
      "options": [
        {
          "key": "A",
          "zh": "通知發送端將封包重新導向到較佳路徑。",
          "vi": "通知發送端將封包重新導向到較佳路徑。"
        },
        {
          "key": "B",
          "zh": "通知發送端，所送出的封包因存活時間到達 0 已被丟棄。",
          "vi": "通知發送端，所送出的封包因存活時間到達 0 已被丟棄。"
        },
        {
          "key": "C",
          "zh": "要求發送端重新送出封包。",
          "vi": "要求發送端重新送出封包。"
        },
        {
          "key": "D",
          "zh": "要求接收端送出「回應答覆」（Echo Reply）封包。",
          "vi": "要求接收端送出「回應答覆」（Echo Reply）封包。"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "ICMP làm được việc này thông qua gói tin chuyển hướng ICMP Redirect (重新導向).",
          "vi": "ICMP làm được việc này thông qua gói tin chuyển hướng ICMP Redirect (重新導向)."
        },
        "B": {
          "zh": "ICMP làm được việc này thông qua gói tin hết thời gian truyền ICMP Time Exceeded (傳送逾時) khi TTL về 0.",
          "vi": "ICMP làm được việc này thông qua gói tin hết thời gian truyền ICMP Time Exceeded (傳送逾時) khi TTL về 0."
        },
        "C": {
          "zh": "Theo mục 8-2, ICMP chỉ phụ trách 'báo cáo vấn đề / lỗi' (報告錯誤), còn việc khắc phục sự cố, xác nhận hay yêu cầu gửi lại gói tin (重送封包) thuộc trách nhiệm của các giao thức tầng trên (như TCP) chứ không nằm trong phạm vi của ICMP.",
          "vi": "Theo mục 8-2, ICMP chỉ phụ trách 'báo cáo vấn đề / lỗi' (報告錯誤), còn việc khắc phục sự cố, xác nhận hay yêu cầu gửi lại gói tin (重送封包) thuộc trách nhiệm của các giao thức tầng trên (như TCP) chứ không nằm trong phạm vi của ICMP."
        },
        "D": {
          "zh": "ICMP làm được việc này thông qua việc gửi gói Echo Request để kích thích bên nhận trả về Echo Reply.",
          "vi": "ICMP làm được việc này thông qua việc gửi gói Echo Request để kích thích bên nhận trả về Echo Reply."
        }
      },
      "tip": {
        "zh": "Câu kinh điển của ICMP: 'Chỉ báo lỗi, không giải quyết và không lo gửi lại (重送)'!",
        "vi": "Câu kinh điển của ICMP: 'Chỉ báo lỗi, không giải quyết và không lo gửi lại (重送)'!"
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 4: Vai trò của ICMP và nguyên tắc chỉ báo lỗi",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 4: Vai trò của ICMP và nguyên tắc chỉ báo lỗi"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q007",
      "chapter": "ch08",
      "no": 7,
      "question": {
        "zh": "在 Windows 系統中，ARP 快取存在於何處？",
        "vi": "在 Windows 系統中，ARP 快取存在於何處？"
      },
      "options": [
        {
          "key": "A",
          "zh": "網路設備記憶卡",
          "vi": "網路設備記憶卡"
        },
        {
          "key": "B",
          "zh": "電腦硬碟",
          "vi": "電腦硬碟"
        },
        {
          "key": "C",
          "zh": "系統主記憶體（RAM）",
          "vi": "系統主記憶體（RAM）"
        },
        {
          "key": "D",
          "zh": "雲端硬碟",
          "vi": "雲端硬碟"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "ARP Cache của máy tính Windows lưu trên RAM hệ thống của máy, không lưu trên thẻ nhớ của thiết bị mạng rời.",
          "vi": "ARP Cache của máy tính Windows lưu trên RAM hệ thống của máy, không lưu trên thẻ nhớ của thiết bị mạng rời."
        },
        "B": {
          "zh": "Nếu lưu trên ổ cứng (電腦硬碟) thì tắt máy dữ liệu sẽ không mất, trái với đặc tính biến mất sau khi khởi động lại của ARP Cache.",
          "vi": "Nếu lưu trên ổ cứng (電腦硬碟) thì tắt máy dữ liệu sẽ không mất, trái với đặc tính biến mất sau khi khởi động lại của ARP Cache."
        },
        "C": {
          "zh": "Theo mục 8-1-2, bộ nhớ đệm ARP (ARP Cache) được lưu trong bộ nhớ chính của máy tính (系統主記憶體 RAM) để đạt tốc độ truy xuất nhanh nhất; cũng vì lưu trên RAM nên tắt máy là toàn bộ dữ liệu biến mất.",
          "vi": "Theo mục 8-1-2, bộ nhớ đệm ARP (ARP Cache) được lưu trong bộ nhớ chính của máy tính (系統主記憶體 RAM) để đạt tốc độ truy xuất nhanh nhất; cũng vì lưu trên RAM nên tắt máy là toàn bộ dữ liệu biến mất."
        },
        "D": {
          "zh": "Ổ đĩa đám mây (雲端硬碟) đòi hỏi kết nối mạng và tốc độ chậm, hoàn toàn không dùng để lưu bảng ARP Cache nội bộ.",
          "vi": "Ổ đĩa đám mây (雲端硬碟) đòi hỏi kết nối mạng và tốc độ chậm, hoàn toàn không dùng để lưu bảng ARP Cache nội bộ."
        }
      },
      "tip": {
        "zh": "Bộ nhớ đệm (Cache) sinh ra để truy xuất siêu nhanh → luôn nằm ở RAM (nên tắt máy là mất hết).",
        "vi": "Bộ nhớ đệm (Cache) sinh ra để truy xuất siêu nhanh → luôn nằm ở RAM (nên tắt máy là mất hết)."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 3: Bộ nhớ đệm ARP (ARP Cache)",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 3: Bộ nhớ đệm ARP (ARP Cache)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q008",
      "chapter": "ch08",
      "no": 8,
      "question": {
        "zh": "在 Windows 10 用 ping 發出的 Echo Request 封包的預設 TTL =？",
        "vi": "在 Windows 10 用 ping 發出的 Echo Request 封包的預設 TTL =？"
      },
      "options": [
        {
          "key": "A",
          "zh": "128",
          "vi": "128"
        },
        {
          "key": "B",
          "zh": "24",
          "vi": "24"
        },
        {
          "key": "C",
          "zh": "256",
          "vi": "256"
        },
        {
          "key": "D",
          "zh": "64",
          "vi": "64"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Trong Windows 10 (và các phiên bản Windows hiện đại), giá trị Thời gian sống mặc định (Default TTL) gắn trong tiêu đề IP của gói tin Echo Request khi chạy lệnh ping là 128.",
          "vi": "Trong Windows 10 (và các phiên bản Windows hiện đại), giá trị Thời gian sống mặc định (Default TTL) gắn trong tiêu đề IP của gói tin Echo Request khi chạy lệnh ping là 128."
        },
        "B": {
          "zh": "24 không phải giá trị TTL mặc định của bất kỳ hệ điều hành phổ biến nào.",
          "vi": "24 không phải giá trị TTL mặc định của bất kỳ hệ điều hành phổ biến nào."
        },
        "C": {
          "zh": "256 vượt quá giá trị tối đa của trường TTL 8-bit trong IPv4 (tối đa là 255).",
          "vi": "256 vượt quá giá trị tối đa của trường TTL 8-bit trong IPv4 (tối đa là 255)."
        },
        "D": {
          "zh": "64 là giá trị TTL mặc định thường thấy trên Linux hoặc macOS, không phải trên Windows 10.",
          "vi": "64 là giá trị TTL mặc định thường thấy trên Linux hoặc macOS, không phải trên Windows 10."
        }
      },
      "tip": {
        "zh": "Ghi nhớ bảng TTL mặc định: Windows = 128, Linux/macOS = 64, thiết bị Cisco = 255 (trường TTL 8-bit không bao giờ bằng 256).",
        "vi": "Ghi nhớ bảng TTL mặc định: Windows = 128, Linux/macOS = 64, thiết bị Cisco = 255 (trường TTL 8-bit không bao giờ bằng 256)."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 8: Công cụ chẩn đoán thực hành ARP và ICMP",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 8: Công cụ chẩn đoán thực hành ARP và ICMP"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q009",
      "chapter": "ch08",
      "no": 9,
      "question": {
        "zh": "當路由器找不到合適的路徑來傳送 IP 封包時，可能會發出何類型的 ICMP 封包？",
        "vi": "當路由器找不到合適的路徑來傳送 IP 封包時，可能會發出何類型的 ICMP 封包？"
      },
      "options": [
        {
          "key": "A",
          "zh": "回應要求",
          "vi": "回應要求"
        },
        {
          "key": "B",
          "zh": "回應答覆",
          "vi": "回應答覆"
        },
        {
          "key": "C",
          "zh": "無法送達目的地",
          "vi": "無法送達目的地"
        },
        {
          "key": "D",
          "zh": "傳送逾時",
          "vi": "傳送逾時"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "'回應要求' (Echo Request) là gói tin do máy kiểm tra chủ động gửi đi để dò kết nối, không phải thông báo lỗi không tìm thấy đường đi.",
          "vi": "'回應要求' (Echo Request) là gói tin do máy kiểm tra chủ động gửi đi để dò kết nối, không phải thông báo lỗi không tìm thấy đường đi."
        },
        "B": {
          "zh": "'回應答覆' (Echo Reply) là gói tin phản hồi lại Echo Request khi máy đích tồn tại và kết nối thành công.",
          "vi": "'回應答覆' (Echo Reply) là gói tin phản hồi lại Echo Request khi máy đích tồn tại và kết nối thành công."
        },
        "C": {
          "zh": "Theo mục 8-2-2, khi bộ định tuyến (Router) không tìm thấy đường đi phù hợp trong bảng định tuyến hoặc kết nối bị gián đoạn khiến không thể chuyển tiếp gói tin IP, nó sẽ phát gói tin ICMP '無法送達目的地' (Destination Unreachable) về cho bên gửi.",
          "vi": "Theo mục 8-2-2, khi bộ định tuyến (Router) không tìm thấy đường đi phù hợp trong bảng định tuyến hoặc kết nối bị gián đoạn khiến không thể chuyển tiếp gói tin IP, nó sẽ phát gói tin ICMP '無法送達目的地' (Destination Unreachable) về cho bên gửi."
        },
        "D": {
          "zh": "'傳送逾時' (Time Exceeded) chỉ phát ra khi gói tin hết TTL (TTL=1 tại Router) hoặc quá hạn ghép mảnh phân đoạn, không phải do bảng định tuyến không có đường đi.",
          "vi": "'傳送逾時' (Time Exceeded) chỉ phát ra khi gói tin hết TTL (TTL=1 tại Router) hoặc quá hạn ghép mảnh phân đoạn, không phải do bảng định tuyến không có đường đi."
        }
      },
      "tip": {
        "zh": "Không thấy đường đi trong bảng định tuyến (找不到合適路徑) → Destination Unreachable (無法送達目的地).",
        "vi": "Không thấy đường đi trong bảng định tuyến (找不到合適路徑) → Destination Unreachable (無法送達目的地)."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 6: ICMP Destination Unreachable & Source Quench",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 6: ICMP Destination Unreachable & Source Quench"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q010",
      "chapter": "ch08",
      "no": 10,
      "question": {
        "zh": "ARP 答覆封包具有以下何種特性？",
        "vi": "ARP 答覆封包具有以下何種特性？"
      },
      "options": [
        {
          "key": "A",
          "zh": "鏈結層的單點傳送封包",
          "vi": "鏈結層的單點傳送封包"
        },
        {
          "key": "B",
          "zh": "鏈結層的多點傳送封包",
          "vi": "鏈結層的多點傳送封包"
        },
        {
          "key": "C",
          "zh": "鏈結層的廣播傳送封包",
          "vi": "鏈結層的廣播傳送封包"
        },
        {
          "key": "D",
          "zh": "無此封包",
          "vi": "無此封包"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 8-1-1, vì máy đích B đã lấy được địa chỉ IP và địa chỉ MAC của máy gửi A từ bên trong gói tin ARP Request, nên gói ARP Reply (ARP 答覆) không cần quảng bá mà chỉ định trực tiếp MAC của máy A làm đích — tức là gói tin đơn hướng ở tầng liên kết dữ liệu (鏈結層的單點傳送封包, Unicast).",
          "vi": "Theo mục 8-1-1, vì máy đích B đã lấy được địa chỉ IP và địa chỉ MAC của máy gửi A từ bên trong gói tin ARP Request, nên gói ARP Reply (ARP 答覆) không cần quảng bá mà chỉ định trực tiếp MAC của máy A làm đích — tức là gói tin đơn hướng ở tầng liên kết dữ liệu (鏈結層的單點傳送封包, Unicast)."
        },
        "B": {
          "zh": "ARP Reply không dùng đa hướng (多點傳送, Multicast) vì chỉ trả lời riêng cho một máy gửi duy nhất.",
          "vi": "ARP Reply không dùng đa hướng (多點傳送, Multicast) vì chỉ trả lời riêng cho một máy gửi duy nhất."
        },
        "C": {
          "zh": "Quảng bá tầng liên kết (廣播傳送) là đặc tính của ARP 要求 (ARP Request), không phải ARP 答覆 (ARP Reply).",
          "vi": "Quảng bá tầng liên kết (廣播傳送) là đặc tính của ARP 要求 (ARP Request), không phải ARP 答覆 (ARP Reply)."
        },
        "D": {
          "zh": "Sai vì quá trình ARP bắt buộc gồm đủ hai gói tin là ARP Request và ARP Reply.",
          "vi": "Sai vì quá trình ARP bắt buộc gồm đủ hai gói tin là ARP Request và ARP Reply."
        }
      },
      "tip": {
        "zh": "ARP Request là Broadcast (quảng bá), còn ARP Reply là Unicast (單點傳送) vì đã biết sẵn MAC của người hỏi.",
        "vi": "ARP Request là Broadcast (quảng bá), còn ARP Reply là Unicast (單點傳送) vì đã biết sẵn MAC của người hỏi."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 2: Cơ chế ARP Request và ARP Reply",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 2: Cơ chế ARP Request và ARP Reply"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q011",
      "chapter": "ch08",
      "no": 11,
      "question": {
        "zh": "ARP 與 IP 的關係是？",
        "vi": "ARP 與 IP 的關係是？"
      },
      "options": [
        {
          "key": "A",
          "zh": "ARP 是 IP 的上層協定",
          "vi": "ARP 是 IP 的上層協定"
        },
        {
          "key": "B",
          "zh": "IP 是 ARP 的輔助協定",
          "vi": "IP 是 ARP 的輔助協定"
        },
        {
          "key": "C",
          "zh": "ARP 與 IP 的地位相當",
          "vi": "ARP 與 IP 的地位相當"
        },
        {
          "key": "D",
          "zh": "ARP 是 IP 的輔助協定",
          "vi": "ARP 是 IP 的輔助協定"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "ARP cùng nằm ở tầng mạng (Network Layer) với IP (hoặc làm cầu nối xuống tầng liên kết), không phải giao thức tầng trên (như TCP/UDP) của IP.",
          "vi": "ARP cùng nằm ở tầng mạng (Network Layer) với IP (hoặc làm cầu nối xuống tầng liên kết), không phải giao thức tầng trên (như TCP/UDP) của IP."
        },
        "B": {
          "zh": "Ngược vai trò: IP mới là giao thức chính của tầng mạng, không phải giao thức phụ trợ cho ARP.",
          "vi": "Ngược vai trò: IP mới là giao thức chính của tầng mạng, không phải giao thức phụ trợ cho ARP."
        },
        "C": {
          "zh": "Không tương đương: sách giáo khoa nêu rõ IP là giao thức chính (最主要的), còn ARP và ICMP là giao thức phụ trợ (輔助協定).",
          "vi": "Không tương đương: sách giáo khoa nêu rõ IP là giao thức chính (最主要的), còn ARP và ICMP là giao thức phụ trợ (輔助協定)."
        },
        "D": {
          "zh": "Theo phần mở đầu trang 142, trong tầng mạng (Network Layer) của bộ TCP/IP có 3 giao thức là IP, ARP và ICMP; trong đó IP là giao thức chính, còn ARP và ICMP đều được xem là giao thức hỗ trợ cho IP (IP 的輔助協定).",
          "vi": "Theo phần mở đầu trang 142, trong tầng mạng (Network Layer) của bộ TCP/IP có 3 giao thức là IP, ARP và ICMP; trong đó IP là giao thức chính, còn ARP và ICMP đều được xem là giao thức hỗ trợ cho IP (IP 的輔助協定)."
        }
      },
      "tip": {
        "zh": "Ở tầng mạng: IP là nhân vật chính, ARP và ICMP là hai trợ thủ đắc lực (IP 的輔助協定).",
        "vi": "Ở tầng mạng: IP là nhân vật chính, ARP và ICMP là hai trợ thủ đắc lực (IP 的輔助協定)."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 1: Các giao thức hỗ trợ tầng mạng và vai trò của ARP",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 1: Các giao thức hỗ trợ tầng mạng và vai trò của ARP"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q012",
      "chapter": "ch08",
      "no": 12,
      "question": {
        "zh": "想知道 192.168.1.10 的 MAC 位址，可採用下列哪一種操作？",
        "vi": "想知道 192.168.1.10 的 MAC 位址，可採用下列哪一種操作？"
      },
      "options": [
        {
          "key": "A",
          "zh": "先執行 nslookup 192.168.1.10，後執行 ping 127.0.0.1",
          "vi": "先執行 nslookup 192.168.1.10，後執行 ping 127.0.0.1"
        },
        {
          "key": "B",
          "zh": "先執行 ping 192.168.1.10，後執行 arp -a",
          "vi": "先執行 ping 192.168.1.10，後執行 arp -a"
        },
        {
          "key": "C",
          "zh": "先執行 ipconfig，後執行 net view",
          "vi": "先執行 ipconfig，後執行 net view"
        },
        {
          "key": "D",
          "zh": "先執行 net view，後執行 arp",
          "vi": "先執行 net view，後執行 arp"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "nslookup truy vấn DNS (tên miền ↔ IP) chứ không tìm MAC, còn ping 127.0.0.1 chỉ kiểm tra máy cục bộ nên không sinh ra bản ghi ARP của 192.168.1.10.",
          "vi": "nslookup truy vấn DNS (tên miền ↔ IP) chứ không tìm MAC, còn ping 127.0.0.1 chỉ kiểm tra máy cục bộ nên không sinh ra bản ghi ARP của 192.168.1.10."
        },
        "B": {
          "zh": "Để biết MAC của một máy cùng mạng LAN (192.168.1.10), bước 1 chạy ping 192.168.1.10 khiến máy cục bộ phải thực hiện phân giải ARP lấy MAC của đích và lưu vào ARP Cache; bước 2 chạy arp -a để xem bảng ARP Cache và đọc ra địa chỉ MAC tương ứng.",
          "vi": "Để biết MAC của một máy cùng mạng LAN (192.168.1.10), bước 1 chạy ping 192.168.1.10 khiến máy cục bộ phải thực hiện phân giải ARP lấy MAC của đích và lưu vào ARP Cache; bước 2 chạy arp -a để xem bảng ARP Cache và đọc ra địa chỉ MAC tương ứng."
        },
        "C": {
          "zh": "ipconfig chỉ xem IP của chính máy mình, net view liệt kê tài nguyên chia sẻ NetBIOS, đều không trả về bảng ARP Cache để xem MAC của 192.168.1.10.",
          "vi": "ipconfig chỉ xem IP của chính máy mình, net view liệt kê tài nguyên chia sẻ NetBIOS, đều không trả về bảng ARP Cache để xem MAC của 192.168.1.10."
        },
        "D": {
          "zh": "Chạy riêng lệnh arp không kèm tham số -a chỉ in ra hướng dẫn sử dụng lệnh chứ không hiển thị nội dung ARP Cache.",
          "vi": "Chạy riêng lệnh arp không kèm tham số -a chỉ in ra hướng dẫn sử dụng lệnh chứ không hiển thị nội dung ARP Cache."
        }
      },
      "tip": {
        "zh": "Muốn lấy MAC của IP cùng LAN: ping <IP> trước để nạp Cache → arp -a sau để đọc kết quả.",
        "vi": "Muốn lấy MAC của IP cùng LAN: ping <IP> trước để nạp Cache → arp -a sau để đọc kết quả."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 8: Công cụ chẩn đoán thực hành ARP và ICMP",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 8: Công cụ chẩn đoán thực hành ARP và ICMP"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q013",
      "chapter": "ch08",
      "no": 13,
      "question": {
        "zh": "關於 ARP 要求封包，下列敘述何者錯誤？",
        "vi": "關於 ARP 要求封包，下列敘述何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "區域網路內的電腦都會接收與處理",
          "vi": "區域網路內的電腦都會接收與處理"
        },
        {
          "key": "B",
          "zh": "封包內包含發送端的 IP 位址",
          "vi": "封包內包含發送端的 IP 位址"
        },
        {
          "key": "C",
          "zh": "封包內包含發送端的 MAC 位址",
          "vi": "封包內包含發送端的 MAC 位址"
        },
        {
          "key": "D",
          "zh": "封包內包含路由器的 IP 位址",
          "vi": "封包內包含路由器的 IP 位址"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng theo giáo trình: vì ARP Request là gói quảng bá Ethernet nên mọi máy tính trong LAN đều nhận và kiểm tra xem IP mình có trùng khớp không.",
          "vi": "Đúng theo giáo trình: vì ARP Request là gói quảng bá Ethernet nên mọi máy tính trong LAN đều nhận và kiểm tra xem IP mình có trùng khớp không."
        },
        "B": {
          "zh": "Đúng theo giáo trình: ARP Request mang theo IP của bên gửi để máy đích biết đường nhận diện và điền thông tin trả lời.",
          "vi": "Đúng theo giáo trình: ARP Request mang theo IP của bên gửi để máy đích biết đường nhận diện và điền thông tin trả lời."
        },
        "C": {
          "zh": "Đúng theo giáo trình: ARP Request mang theo MAC của bên gửi để máy đích gửi thẳng ARP Reply dạng đơn hướng (Unicast) về lại mà không cần hỏi ngược.",
          "vi": "Đúng theo giáo trình: ARP Request mang theo MAC của bên gửi để máy đích gửi thẳng ARP Reply dạng đơn hướng (Unicast) về lại mà không cần hỏi ngược."
        },
        "D": {
          "zh": "Theo mục 8-1-1, gói tin ARP Request chứa 3 thông tin địa chỉ cốt lõi: địa chỉ IP cần phân giải (IP máy đích), địa chỉ IP của máy gửi và địa chỉ MAC của máy gửi. Gói tin này KHÔNG chứa trường cố định cho địa chỉ IP của bộ định tuyến (路由器).",
          "vi": "Theo mục 8-1-1, gói tin ARP Request chứa 3 thông tin địa chỉ cốt lõi: địa chỉ IP cần phân giải (IP máy đích), địa chỉ IP của máy gửi và địa chỉ MAC của máy gửi. Gói tin này KHÔNG chứa trường cố định cho địa chỉ IP của bộ định tuyến (路由器)."
        }
      },
      "tip": {
        "zh": "Trong gói ARP Request chỉ có: IP đích cần hỏi + IP gửi + MAC gửi (tuyệt đối không có IP của Router trừ khi đang hỏi chính Router).",
        "vi": "Trong gói ARP Request chỉ có: IP đích cần hỏi + IP gửi + MAC gửi (tuyệt đối không có IP của Router trừ khi đang hỏi chính Router)."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 2: Cơ chế ARP Request và ARP Reply",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 2: Cơ chế ARP Request và ARP Reply"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q014",
      "chapter": "ch08",
      "no": 14,
      "question": {
        "zh": "若 ping www.flag.com.tw 獲得正常回應，代表什麼？",
        "vi": "若 ping www.flag.com.tw 獲得正常回應，代表什麼？"
      },
      "options": [
        {
          "key": "A",
          "zh": "到 www.flag.com.tw 的連線正常",
          "vi": "到 www.flag.com.tw 的連線正常"
        },
        {
          "key": "B",
          "zh": "www.flag.com.tw 存在於相同區域網路",
          "vi": "www.flag.com.tw 存在於相同區域網路"
        },
        {
          "key": "C",
          "zh": "自己電腦的無線網路正常",
          "vi": "自己電腦的無線網路正常"
        },
        {
          "key": "D",
          "zh": "www.flag.com.tw 存在於相同縣市",
          "vi": "www.flag.com.tw 存在於相同縣市"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 8-2-1, khi hoàn tất cặp ICMP Echo Request và Echo Reply (nhận phản hồi bình thường từ www.flag.com.tw), ta xác nhận được máy đích tồn tại, định tuyến IP và kết nối mạng tới www.flag.com.tw đang hoạt động bình thường.",
          "vi": "Theo mục 8-2-1, khi hoàn tất cặp ICMP Echo Request và Echo Reply (nhận phản hồi bình thường từ www.flag.com.tw), ta xác nhận được máy đích tồn tại, định tuyến IP và kết nối mạng tới www.flag.com.tw đang hoạt động bình thường."
        },
        "B": {
          "zh": "Gói tin ICMP được bọc trong IP nên có thể đi qua nhiều bộ định tuyến trên Internet, không chứng tỏ máy chủ nằm trong cùng mạng LAN.",
          "vi": "Gói tin ICMP được bọc trong IP nên có thể đi qua nhiều bộ định tuyến trên Internet, không chứng tỏ máy chủ nằm trong cùng mạng LAN."
        },
        "C": {
          "zh": "Máy tính có thể đang dùng mạng dây (Ethernet) chứ không nhất thiết dùng Wi-Fi; phản hồi ping chỉ chứng minh đường kết nối hiện tại tới đích thông suốt.",
          "vi": "Máy tính có thể đang dùng mạng dây (Ethernet) chứ không nhất thiết dùng Wi-Fi; phản hồi ping chỉ chứng minh đường kết nối hiện tại tới đích thông suốt."
        },
        "D": {
          "zh": "Giao thức IP/ICMP kết nối toàn cầu qua Internet, không giới hạn hay chứng minh vị trí địa lý cùng huyện/thành phố.",
          "vi": "Giao thức IP/ICMP kết nối toàn cầu qua Internet, không giới hạn hay chứng minh vị trí địa lý cùng huyện/thành phố."
        }
      },
      "tip": {
        "zh": "Ping thành công qua tên miền/IP công cộng chỉ kết luận được kết nối & định tuyến tới đích bình thường, không suy ra vị trí địa lý hay loại card mạng.",
        "vi": "Ping thành công qua tên miền/IP công cộng chỉ kết luận được kết nối & định tuyến tới đích bình thường, không suy ra vị trí địa lý hay loại card mạng."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 5: ICMP Echo Request và Echo Reply",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 5: ICMP Echo Request và Echo Reply"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q015",
      "chapter": "ch08",
      "no": 15,
      "question": {
        "zh": "在 IP 封包傳送過程若出現問題，通常用哪一種協定回報？",
        "vi": "在 IP 封包傳送過程若出現問題，通常用哪一種協定回報？"
      },
      "options": [
        {
          "key": "A",
          "zh": "TCP",
          "vi": "TCP"
        },
        {
          "key": "B",
          "zh": "DNS",
          "vi": "DNS"
        },
        {
          "key": "C",
          "zh": "PPP",
          "vi": "PPP"
        },
        {
          "key": "D",
          "zh": "ICMP",
          "vi": "ICMP"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "TCP là giao thức tầng truyền tải (Transport Layer) phụ trách truyền dữ liệu tin cậy giữa ứng dụng (như xác nhận, gửi lại), không phải giao thức báo lỗi định tuyến tầng mạng.",
          "vi": "TCP là giao thức tầng truyền tải (Transport Layer) phụ trách truyền dữ liệu tin cậy giữa ứng dụng (như xác nhận, gửi lại), không phải giao thức báo lỗi định tuyến tầng mạng."
        },
        "B": {
          "zh": "DNS là giao thức tầng ứng dụng dùng để phân giải tên miền sang địa chỉ IP, không dùng để báo lỗi truyền gói IP.",
          "vi": "DNS là giao thức tầng ứng dụng dùng để phân giải tên miền sang địa chỉ IP, không dùng để báo lỗi truyền gói IP."
        },
        "C": {
          "zh": "PPP là giao thức tầng liên kết dữ liệu dùng cho kết nối điểm-điểm (Point-to-Point), không phải giao thức báo lỗi IP.",
          "vi": "PPP là giao thức tầng liên kết dữ liệu dùng cho kết nối điểm-điểm (Point-to-Point), không phải giao thức báo lỗi IP."
        },
        "D": {
          "zh": "Theo mục 8-2, ICMP là giao thức hỗ trợ tầng mạng của IP, chuyên dùng để báo cáo lỗi (報告錯誤) khi phát sinh bất thường trong quá trình truyền và định tuyến gói tin IP.",
          "vi": "Theo mục 8-2, ICMP là giao thức hỗ trợ tầng mạng của IP, chuyên dùng để báo cáo lỗi (報告錯誤) khi phát sinh bất thường trong quá trình truyền và định tuyến gói tin IP."
        }
      },
      "tip": {
        "zh": "Thấy 'IP 封包傳送出現問題 + 回報' (gặp sự cố khi truyền gói IP + báo cáo) là chắc chắn chọn ICMP.",
        "vi": "Thấy 'IP 封包傳送出現問題 + 回報' (gặp sự cố khi truyền gói IP + báo cáo) là chắc chắn chọn ICMP."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 4: Vai trò của ICMP và nguyên tắc chỉ báo lỗi",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 4: Vai trò của ICMP và nguyên tắc chỉ báo lỗi"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q016",
      "chapter": "ch08",
      "no": 16,
      "question": {
        "zh": "收到 ARP 要求封包的電腦會做什麼動作？",
        "vi": "收到 ARP 要求封包的電腦會做什麼動作？"
      },
      "options": [
        {
          "key": "A",
          "zh": "判斷自己是否為要解析的對象",
          "vi": "判斷自己是否為要解析的對象"
        },
        {
          "key": "B",
          "zh": "與子網路遮罩做 AND 運算",
          "vi": "與子網路遮罩做 AND 運算"
        },
        {
          "key": "C",
          "zh": "回應 ACK 封包",
          "vi": "回應 ACK 封包"
        },
        {
          "key": "D",
          "zh": "直接轉送給路由器",
          "vi": "直接轉送給路由器"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo trang 143 (mục 8-1-1), mọi máy tính trong mạng cục bộ khi nhận gói ARP Request đều đem địa chỉ IP mục tiêu trong gói tin đối chiếu với địa chỉ IP của bản thân để xác định xem mình có phải đối tượng cần phân giải hay không.",
          "vi": "Theo trang 143 (mục 8-1-1), mọi máy tính trong mạng cục bộ khi nhận gói ARP Request đều đem địa chỉ IP mục tiêu trong gói tin đối chiếu với địa chỉ IP của bản thân để xác định xem mình có phải đối tượng cần phân giải hay không."
        },
        "B": {
          "zh": "Phép toán AND với mặt nạ mạng con (Subnet Mask) dùng ở tầng mạng để xác định Network ID khi định tuyến IP, không phải thao tác xử lý ARP Request.",
          "vi": "Phép toán AND với mặt nạ mạng con (Subnet Mask) dùng ở tầng mạng để xác định Network ID khi định tuyến IP, không phải thao tác xử lý ARP Request."
        },
        "C": {
          "zh": "ACK là cờ/gói xác nhận của giao thức TCP ở tầng truyền tải; nếu đúng là đối tượng cần hỏi, máy đích sẽ trả lời bằng gói ARP Reply chứ không phải ACK.",
          "vi": "ACK là cờ/gói xác nhận của giao thức TCP ở tầng truyền tải; nếu đúng là đối tượng cần hỏi, máy đích sẽ trả lời bằng gói ARP Reply chứ không phải ACK."
        },
        "D": {
          "zh": "ARP Request là quảng bá tầng liên kết chỉ giới hạn trong LAN và bị bộ định tuyến chặn, các máy nhận không tự ý chuyển tiếp cho Router.",
          "vi": "ARP Request là quảng bá tầng liên kết chỉ giới hạn trong LAN và bị bộ định tuyến chặn, các máy nhận không tự ý chuyển tiếp cho Router."
        }
      },
      "tip": {
        "zh": "Máy trong LAN nhận ARP Request → đối chiếu IP bản thân → đúng thì trả ARP Reply, sai thì bỏ qua.",
        "vi": "Máy trong LAN nhận ARP Request → đối chiếu IP bản thân → đúng thì trả ARP Reply, sai thì bỏ qua."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 2: Cơ chế ARP Request và ARP Reply",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 2: Cơ chế ARP Request và ARP Reply"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q017",
      "chapter": "ch08",
      "no": 17,
      "question": {
        "zh": "ARP 要求封包會被哪種裝置所阻擋？",
        "vi": "ARP 要求封包會被哪種裝置所阻擋？"
      },
      "options": [
        {
          "key": "A",
          "zh": "路由器",
          "vi": "路由器"
        },
        {
          "key": "B",
          "zh": "集線器",
          "vi": "集線器"
        },
        {
          "key": "C",
          "zh": "交換器",
          "vi": "交換器"
        },
        {
          "key": "D",
          "zh": "中繼器",
          "vi": "中繼器"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 8-1-1 (phần 'ARP 的解析範圍'), gói tin ARP Request là gói quảng bá Ethernet ở tầng liên kết dữ liệu; bộ định tuyến (路由器, Router) ngăn cách các miền quảng bá và chặn gói quảng bá Ethernet không cho đi qua sang mạng khác.",
          "vi": "Theo mục 8-1-1 (phần 'ARP 的解析範圍'), gói tin ARP Request là gói quảng bá Ethernet ở tầng liên kết dữ liệu; bộ định tuyến (路由器, Router) ngăn cách các miền quảng bá và chặn gói quảng bá Ethernet không cho đi qua sang mạng khác."
        },
        "B": {
          "zh": "Bộ tập trung (集線器, Hub) hoạt động ở tầng vật lý và đẩy mọi tín hiệu quảng bá ra tất cả các cổng, không chặn ARP.",
          "vi": "Bộ tập trung (集線器, Hub) hoạt động ở tầng vật lý và đẩy mọi tín hiệu quảng bá ra tất cả các cổng, không chặn ARP."
        },
        "C": {
          "zh": "Bộ chuyển mạch (交換器, Switch) tầng 2 tuy tách miền xung đột nhưng vẫn chuyển tiếp khung quảng bá (Broadcast) ra mọi cổng trong cùng VLAN/LAN, không chặn ARP Request.",
          "vi": "Bộ chuyển mạch (交換器, Switch) tầng 2 tuy tách miền xung đột nhưng vẫn chuyển tiếp khung quảng bá (Broadcast) ra mọi cổng trong cùng VLAN/LAN, không chặn ARP Request."
        },
        "D": {
          "zh": "Bộ lặp (中繼器, Repeater) tầng vật lý chỉ khuếch đại và tái tạo tín hiệu điện/quang, hoàn toàn không lọc hay chặn gói quảng bá.",
          "vi": "Bộ lặp (中繼器, Repeater) tầng vật lý chỉ khuếch đại và tái tạo tín hiệu điện/quang, hoàn toàn không lọc hay chặn gói quảng bá."
        }
      },
      "tip": {
        "zh": "Router chặn Broadcast (gồm ARP Request); còn Hub, Repeater và Switch mặc định đều cho Broadcast đi qua.",
        "vi": "Router chặn Broadcast (gồm ARP Request); còn Hub, Repeater và Switch mặc định đều cho Broadcast đi qua."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 2: Phạm vi phân giải của ARP",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 2: Phạm vi phân giải của ARP"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q018",
      "chapter": "ch08",
      "no": 18,
      "question": {
        "zh": "當路由器緩衝區已滿時，會傳送何種類型的 ICMP 封包給來源端？",
        "vi": "當路由器緩衝區已滿時，會傳送何種類型的 ICMP 封包給來源端？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Redirect",
          "vi": "Redirect"
        },
        {
          "key": "B",
          "zh": "Source Quench",
          "vi": "Source Quench"
        },
        {
          "key": "C",
          "zh": "Echo Request",
          "vi": "Echo Request"
        },
        {
          "key": "D",
          "zh": "Time Exceeded",
          "vi": "Time Exceeded"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Redirect (Chuyển hướng) dùng khi Router phát hiện máy chủ đang chọn tuyến đường chưa tối ưu, không phải khi bộ đệm bị đầy.",
          "vi": "Redirect (Chuyển hướng) dùng khi Router phát hiện máy chủ đang chọn tuyến đường chưa tối ưu, không phải khi bộ đệm bị đầy."
        },
        "B": {
          "zh": "Theo mục 8-2-3, khi lượng gói tin IP quá lớn khiến bộ đệm (緩衝區) của Router đầy hoặc mức sử dụng đạt ngưỡng cao (như 85%), Router sẽ gửi gói tin ICMP 'Source Quench' (Giảm tốc độ nguồn phát) về cho thiết bị nguồn.",
          "vi": "Theo mục 8-2-3, khi lượng gói tin IP quá lớn khiến bộ đệm (緩衝區) của Router đầy hoặc mức sử dụng đạt ngưỡng cao (như 85%), Router sẽ gửi gói tin ICMP 'Source Quench' (Giảm tốc độ nguồn phát) về cho thiết bị nguồn."
        },
        "C": {
          "zh": "Echo Request là gói tin chủ động kiểm tra kết nối (dùng trong ping), không phải cảnh báo quá tải bộ đệm.",
          "vi": "Echo Request là gói tin chủ động kiểm tra kết nối (dùng trong ping), không phải cảnh báo quá tải bộ đệm."
        },
        "D": {
          "zh": "Time Exceeded dùng khi gói tin có TTL = 1 tới Router (giảm về 0) hoặc quá thời gian ghép mảnh tại đích, không phải báo đầy bộ đệm.",
          "vi": "Time Exceeded dùng khi gói tin có TTL = 1 tới Router (giảm về 0) hoặc quá thời gian ghép mảnh tại đích, không phải báo đầy bộ đệm."
        }
      },
      "tip": {
        "zh": "Bộ đệm đầy / tắc nghẽn (緩衝區已滿 / 塞車) → Source Quench (giảm tốc nguồn phát).",
        "vi": "Bộ đệm đầy / tắc nghẽn (緩衝區已滿 / 塞車) → Source Quench (giảm tốc nguồn phát)."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 6: ICMP Destination Unreachable & Source Quench",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 6: ICMP Destination Unreachable & Source Quench"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q019",
      "chapter": "ch08",
      "no": 19,
      "question": {
        "zh": "下列何者不屬於網路層協定？",
        "vi": "下列何者不屬於網路層協定？"
      },
      "options": [
        {
          "key": "A",
          "zh": "ICMP",
          "vi": "ICMP"
        },
        {
          "key": "B",
          "zh": "ARP",
          "vi": "ARP"
        },
        {
          "key": "C",
          "zh": "IP",
          "vi": "IP"
        },
        {
          "key": "D",
          "zh": "TCP",
          "vi": "TCP"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "ICMP là giao thức hỗ trợ IP hoạt động ở tầng mạng (Network Layer).",
          "vi": "ICMP là giao thức hỗ trợ IP hoạt động ở tầng mạng (Network Layer)."
        },
        "B": {
          "zh": "ARP trong bộ giao thức TCP/IP được xếp ở tầng mạng (Network Layer) để hỗ trợ IP.",
          "vi": "ARP trong bộ giao thức TCP/IP được xếp ở tầng mạng (Network Layer) để hỗ trợ IP."
        },
        "C": {
          "zh": "IP là giao thức cốt lõi của tầng mạng (Network Layer).",
          "vi": "IP là giao thức cốt lõi của tầng mạng (Network Layer)."
        },
        "D": {
          "zh": "Theo trang 142, 3 giao thức thuộc tầng mạng (網路層) trong bộ TCP/IP là IP, ARP và ICMP; còn TCP (Transmission Control Protocol) thuộc tầng truyền tải (傳輸層, Transport Layer).",
          "vi": "Theo trang 142, 3 giao thức thuộc tầng mạng (網路層) trong bộ TCP/IP là IP, ARP và ICMP; còn TCP (Transmission Control Protocol) thuộc tầng truyền tải (傳輸層, Transport Layer)."
        }
      },
      "tip": {
        "zh": "Bộ 3 tầng mạng TCP/IP trong chương 8: IP, ARP, ICMP; hễ thấy TCP/UDP là tầng truyền tải (Transport Layer).",
        "vi": "Bộ 3 tầng mạng TCP/IP trong chương 8: IP, ARP, ICMP; hễ thấy TCP/UDP là tầng truyền tải (Transport Layer)."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 1: Các giao thức hỗ trợ tầng mạng",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 1: Các giao thức hỗ trợ tầng mạng"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q020",
      "chapter": "ch08",
      "no": 20,
      "question": {
        "zh": "若 ping A 伺服器失敗，所衍生的下列假設何者不適當？",
        "vi": "若 ping A 伺服器失敗，所衍生的下列假設何者不適當？"
      },
      "options": [
        {
          "key": "A",
          "zh": "A 伺服器沒開機",
          "vi": "A 伺服器沒開機"
        },
        {
          "key": "B",
          "zh": "A 伺服器當機",
          "vi": "A 伺服器當機"
        },
        {
          "key": "C",
          "zh": "A 伺服器沒上網",
          "vi": "A 伺服器沒上網"
        },
        {
          "key": "D",
          "zh": "A 伺服器不是用 Windows 系統",
          "vi": "A 伺服器不是用 Windows 系統"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Đây là giả thiết hợp lý: nếu máy chủ chưa bật nguồn thì không thể trả lời Echo Reply.",
          "vi": "Đây là giả thiết hợp lý: nếu máy chủ chưa bật nguồn thì không thể trả lời Echo Reply."
        },
        "B": {
          "zh": "Đây là giả thiết hợp lý: nếu máy chủ bị treo hệ thống (當機) thì không thể phản hồi gói tin ICMP.",
          "vi": "Đây là giả thiết hợp lý: nếu máy chủ bị treo hệ thống (當機) thì không thể phản hồi gói tin ICMP."
        },
        "C": {
          "zh": "Đây là giả thiết hợp lý: nếu máy chủ mất kết nối mạng (沒上網) hoặc đứt đường truyền thì gói Echo Request không tới hoặc Echo Reply không về được.",
          "vi": "Đây là giả thiết hợp lý: nếu máy chủ mất kết nối mạng (沒上網) hoặc đứt đường truyền thì gói Echo Request không tới hoặc Echo Reply không về được."
        },
        "D": {
          "zh": "Giao thức ICMP (Echo Request / Echo Reply) là chuẩn mở của bộ TCP/IP được hỗ trợ trên mọi hệ điều hành (Linux, macOS, Unix, Windows, Router...). Do đó việc ping máy chủ A thất bại không thể suy đoán là do máy chủ A không chạy hệ điều hành Windows.",
          "vi": "Giao thức ICMP (Echo Request / Echo Reply) là chuẩn mở của bộ TCP/IP được hỗ trợ trên mọi hệ điều hành (Linux, macOS, Unix, Windows, Router...). Do đó việc ping máy chủ A thất bại không thể suy đoán là do máy chủ A không chạy hệ điều hành Windows."
        }
      },
      "tip": {
        "zh": "TCP/IP và ICMP hoàn toàn đa nền tảng (Cross-Platform), không phụ thuộc Windows hay Linux.",
        "vi": "TCP/IP và ICMP hoàn toàn đa nền tảng (Cross-Platform), không phụ thuộc Windows hay Linux."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 5: ICMP Echo Request và Echo Reply",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 5: ICMP Echo Request và Echo Reply"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q021",
      "chapter": "ch08",
      "no": 21,
      "question": {
        "zh": "Windows 系統要用何指令發送 ICMP 回應要求封包？",
        "vi": "Windows 系統要用何指令發送 ICMP 回應要求封包？"
      },
      "options": [
        {
          "key": "A",
          "zh": "netsh 指令",
          "vi": "netsh 指令"
        },
        {
          "key": "B",
          "zh": "ping 指令",
          "vi": "ping 指令"
        },
        {
          "key": "C",
          "zh": "nbtstat 指令",
          "vi": "nbtstat 指令"
        },
        {
          "key": "D",
          "zh": "net 指令",
          "vi": "net 指令"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "netsh là công cụ cấu hình giao diện mạng, tường lửa và định tuyến trên Windows, không phải lệnh phát ICMP Echo Request.",
          "vi": "netsh là công cụ cấu hình giao diện mạng, tường lửa và định tuyến trên Windows, không phải lệnh phát ICMP Echo Request."
        },
        "B": {
          "zh": "Trên hệ điều hành Windows, lệnh ping được dùng để chủ động phát ra gói tin ICMP Yêu cầu phản hồi (Echo Request) tới địa chỉ đích và chờ nhận Echo Reply.",
          "vi": "Trên hệ điều hành Windows, lệnh ping được dùng để chủ động phát ra gói tin ICMP Yêu cầu phản hồi (Echo Request) tới địa chỉ đích và chờ nhận Echo Reply."
        },
        "C": {
          "zh": "nbtstat dùng để kiểm tra thống kê giao thức và bảng tên NetBIOS qua TCP/IP, không phát gói ICMP Echo Request.",
          "vi": "nbtstat dùng để kiểm tra thống kê giao thức và bảng tên NetBIOS qua TCP/IP, không phát gói ICMP Echo Request."
        },
        "D": {
          "zh": "net dùng để quản lý tài khoản, dịch vụ và chia sẻ mạng cục bộ trên Windows, không dùng để gửi ICMP Echo Request.",
          "vi": "net dùng để quản lý tài khoản, dịch vụ và chia sẻ mạng cục bộ trên Windows, không dùng để gửi ICMP Echo Request."
        }
      },
      "tip": {
        "zh": "Cứ thấy '發送 ICMP 回應要求封包' (phát gói ICMP Echo Request) là chọn ping.",
        "vi": "Cứ thấy '發送 ICMP 回應要求封包' (phát gói ICMP Echo Request) là chọn ping."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 8: Công cụ chẩn đoán thực hành ARP và ICMP",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 8: Công cụ chẩn đoán thực hành ARP và ICMP"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q022",
      "chapter": "ch08",
      "no": 22,
      "question": {
        "zh": "若路由器收到 TTL = 1 的封包，會做什麼動作？",
        "vi": "若路由器收到 TTL = 1 的封包，會做什麼動作？"
      },
      "options": [
        {
          "key": "A",
          "zh": "轉送到其他路由器",
          "vi": "轉送到其他路由器"
        },
        {
          "key": "B",
          "zh": "加密後送到目的端",
          "vi": "加密後送到目的端"
        },
        {
          "key": "C",
          "zh": "將 TTL 加 1 之後送到目的端",
          "vi": "將 TTL 加 1 之後送到目的端"
        },
        {
          "key": "D",
          "zh": "丟棄此封包，發送 Time Exceed 封包給來源端",
          "vi": "丟棄此封包，發送 Time Exceed 封包給來源端"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Gói tin có TTL = 1 sau khi trừ 1 tại Router đã hết thời gian sống (TTL = 0) nên không được chuyển tiếp sang Router khác nữa.",
          "vi": "Gói tin có TTL = 1 sau khi trừ 1 tại Router đã hết thời gian sống (TTL = 0) nên không được chuyển tiếp sang Router khác nữa."
        },
        "B": {
          "zh": "Bộ định tuyến thông thường chuyển tiếp theo bảng định tuyến IP và hủy gói khi hết TTL, không thực hiện mã hóa (加密) rồi đẩy tới đích.",
          "vi": "Bộ định tuyến thông thường chuyển tiếp theo bảng định tuyến IP và hủy gói khi hết TTL, không thực hiện mã hóa (加密) rồi đẩy tới đích."
        },
        "C": {
          "zh": "TTL luôn bị giảm đi 1 (減 1) ở mỗi chặng Router nhằm chống lặp vô tận, không bao giờ cộng thêm 1.",
          "vi": "TTL luôn bị giảm đi 1 (減 1) ở mỗi chặng Router nhằm chống lặp vô tận, không bao giờ cộng thêm 1."
        },
        "D": {
          "zh": "Theo mục 8-2-5, mỗi bước đi qua bộ định tuyến thì TTL giảm đi 1; do đó khi bộ định tuyến nhận được gói tin IP có TTL = 1 (nếu trừ 1 sẽ thành 0), nó sẽ hủy bỏ gói tin này (丟棄此封包) và gửi gói tin ICMP Time Exceeded (trong đề in là Time Exceed) về cho thiết bị nguồn.",
          "vi": "Theo mục 8-2-5, mỗi bước đi qua bộ định tuyến thì TTL giảm đi 1; do đó khi bộ định tuyến nhận được gói tin IP có TTL = 1 (nếu trừ 1 sẽ thành 0), nó sẽ hủy bỏ gói tin này (丟棄此封包) và gửi gói tin ICMP Time Exceeded (trong đề in là Time Exceed) về cho thiết bị nguồn."
        }
      },
      "tip": {
        "zh": "Nhận TTL = 1 → trừ 1 thành 0 → Router hủy gói (丟棄) + gửi ICMP Time Exceed(ed) về nguồn.",
        "vi": "Nhận TTL = 1 → trừ 1 thành 0 → Router hủy gói (丟棄) + gửi ICMP Time Exceed(ed) về nguồn."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 7: ICMP Redirect và Time Exceeded",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 7: ICMP Redirect và Time Exceeded"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q023",
      "chapter": "ch08",
      "no": 23,
      "question": {
        "zh": "在 Windows 執行 ping -t 指定代表何意？",
        "vi": "在 Windows 執行 ping -t 指定代表何意？"
      },
      "options": [
        {
          "key": "A",
          "zh": "發出 Echo Reply 封包",
          "vi": "發出 Echo Reply 封包"
        },
        {
          "key": "B",
          "zh": "持續發出 Echo Request 封包",
          "vi": "持續發出 Echo Request 封包"
        },
        {
          "key": "C",
          "zh": "發出兩個 Echo Request 封包",
          "vi": "發出兩個 Echo Request 封包"
        },
        {
          "key": "D",
          "zh": "發出 Time Exceeded 封包",
          "vi": "發出 Time Exceeded 封包"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Máy chạy lệnh ping là bên chủ động hỏi nên phát ra Echo Request, còn Echo Reply là gói do máy đích trả lời lại.",
          "vi": "Máy chạy lệnh ping là bên chủ động hỏi nên phát ra Echo Request, còn Echo Reply là gói do máy đích trả lời lại."
        },
        "B": {
          "zh": "Trên Windows, tham số -t trong lệnh ping -t ra lệnh cho công cụ liên tục phát các gói tin ICMP Echo Request tới máy đích (mặc định ping chỉ gửi 4 gói rồi dừng, còn -t chạy liên tục tới khi người dùng nhấn Ctrl+C).",
          "vi": "Trên Windows, tham số -t trong lệnh ping -t ra lệnh cho công cụ liên tục phát các gói tin ICMP Echo Request tới máy đích (mặc định ping chỉ gửi 4 gói rồi dừng, còn -t chạy liên tục tới khi người dùng nhấn Ctrl+C)."
        },
        "C": {
          "zh": "Tham số -t chạy liên tục không giới hạn số gói chứ không chỉ phát đúng 2 gói (muốn chỉ định số gói là -n 2).",
          "vi": "Tham số -t chạy liên tục không giới hạn số gói chứ không chỉ phát đúng 2 gói (muốn chỉ định số gói là -n 2)."
        },
        "D": {
          "zh": "Time Exceeded là thông báo lỗi do bộ định tuyến hoặc đích phát ra khi hết TTL/quá hạn ghép mảnh, không phải gói tin do ping -t chủ động gửi.",
          "vi": "Time Exceeded là thông báo lỗi do bộ định tuyến hoặc đích phát ra khi hết TTL/quá hạn ghép mảnh, không phải gói tin do ping -t chủ động gửi."
        }
      },
      "tip": {
        "zh": "Tham số -t trong Windows ping -t nghĩa là chạy liên tục (持續發出 Echo Request), muốn chỉnh số lần gửi dùng -n.",
        "vi": "Tham số -t trong Windows ping -t nghĩa là chạy liên tục (持續發出 Echo Request), muốn chỉnh số lần gửi dùng -n."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 8: Công cụ chẩn đoán thực hành ARP và ICMP",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 8: Công cụ chẩn đoán thực hành ARP và ICMP"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q024",
      "chapter": "ch08",
      "no": 24,
      "question": {
        "zh": "以下何者不是常見用來測試網路的方式？",
        "vi": "以下何者不是常見用來測試網路的方式？"
      },
      "options": [
        {
          "key": "A",
          "zh": "ping 路由器位址",
          "vi": "ping 路由器位址"
        },
        {
          "key": "B",
          "zh": "ping Web 伺服器位址",
          "vi": "ping Web 伺服器位址"
        },
        {
          "key": "C",
          "zh": "ping 本機位址",
          "vi": "ping 本機位址"
        },
        {
          "key": "D",
          "zh": "ping 128.0.0.1",
          "vi": "ping 128.0.0.1"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "ping 路由器位址 (ping cổng mặc định / Default Gateway) là bước chuẩn để kiểm tra kết nối từ máy cục bộ tới bộ định tuyến.",
          "vi": "ping 路由器位址 (ping cổng mặc định / Default Gateway) là bước chuẩn để kiểm tra kết nối từ máy cục bộ tới bộ định tuyến."
        },
        "B": {
          "zh": "ping Web 伺服器位址 (như www.flag.com.tw) là cách phổ biến để kiểm tra kết nối ra mạng Internet bên ngoài.",
          "vi": "ping Web 伺服器位址 (như www.flag.com.tw) là cách phổ biến để kiểm tra kết nối ra mạng Internet bên ngoài."
        },
        "C": {
          "zh": "ping 本機位址 là bước cơ bản để kiểm tra card mạng và cấu hình IP trên chính máy tính đang thao tác.",
          "vi": "ping 本機位址 là bước cơ bản để kiểm tra card mạng và cấu hình IP trên chính máy tính đang thao tác."
        },
        "D": {
          "zh": "Trong các bước kiểm tra mạng chuẩn, địa chỉ vòng lặp cục bộ (Loopback Address) dùng để kiểm thử ngăn xếp TCP/IP trên máy là 127.0.0.1, KHÔNG phải 128.0.0.1 (128.0.0.1 là một địa chỉ IP lớp B công cộng bình thường, không phải địa chỉ kiểm thử chuẩn).",
          "vi": "Trong các bước kiểm tra mạng chuẩn, địa chỉ vòng lặp cục bộ (Loopback Address) dùng để kiểm thử ngăn xếp TCP/IP trên máy là 127.0.0.1, KHÔNG phải 128.0.0.1 (128.0.0.1 là một địa chỉ IP lớp B công cộng bình thường, không phải địa chỉ kiểm thử chuẩn)."
        }
      },
      "tip": {
        "zh": "Cẩn thận bẫy số học: địa chỉ Loopback để ping kiểm thử máy cục bộ là 127.0.0.1, tuyệt đối không phải 128.0.0.1!",
        "vi": "Cẩn thận bẫy số học: địa chỉ Loopback để ping kiểm thử máy cục bộ là 127.0.0.1, tuyệt đối không phải 128.0.0.1!"
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 8: Công cụ chẩn đoán thực hành ARP và ICMP",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 8: Công cụ chẩn đoán thực hành ARP và ICMP"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch08-q025",
      "chapter": "ch08",
      "no": 25,
      "question": {
        "zh": "關機後 ARP 快取的內容儲存到何處？",
        "vi": "關機後 ARP 快取的內容儲存到何處？"
      },
      "options": [
        {
          "key": "A",
          "zh": "儲存到硬碟",
          "vi": "儲存到硬碟"
        },
        {
          "key": "B",
          "zh": "儲存到隨身碟",
          "vi": "儲存到隨身碟"
        },
        {
          "key": "C",
          "zh": "全部消失",
          "vi": "全部消失"
        },
        {
          "key": "D",
          "zh": "儲存到指定的網路位置",
          "vi": "儲存到指定的網路位置"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Hệ điều hành không ghi bảng ARP Cache xuống ổ cứng (硬碟) khi tắt máy.",
          "vi": "Hệ điều hành không ghi bảng ARP Cache xuống ổ cứng (硬碟) khi tắt máy."
        },
        "B": {
          "zh": "Dữ liệu ARP Cache không bao giờ tự động lưu ra ổ USB (隨身碟).",
          "vi": "Dữ liệu ARP Cache không bao giờ tự động lưu ra ổ USB (隨身碟)."
        },
        "C": {
          "zh": "Theo trang 144 (mục 8-1-2), vì bộ nhớ đệm ARP (ARP Cache) được lưu trong bộ nhớ chính (RAM) của máy tính — là bộ nhớ khả biến (Volatile) — nên dù là mục động hay mục tĩnh, hễ tắt máy hoặc khởi động lại thì toàn bộ nội dung đều biến mất (全部消失).",
          "vi": "Theo trang 144 (mục 8-1-2), vì bộ nhớ đệm ARP (ARP Cache) được lưu trong bộ nhớ chính (RAM) của máy tính — là bộ nhớ khả biến (Volatile) — nên dù là mục động hay mục tĩnh, hễ tắt máy hoặc khởi động lại thì toàn bộ nội dung đều biến mất (全部消失)."
        },
        "D": {
          "zh": "Bảng ARP Cache là thông tin cục bộ của máy và không được sao lưu lên bất kỳ vị trí mạng chỉ định nào khi tắt nguồn.",
          "vi": "Bảng ARP Cache là thông tin cục bộ của máy và không được sao lưu lên bất kỳ vị trí mạng chỉ định nào khi tắt nguồn."
        }
      },
      "tip": {
        "zh": "ARP Cache nằm ở RAM → hễ thấy hỏi sau khi tắt/khởi động lại máy (關機 / 重新開機) là chọn '全部消失' (biến mất hết).",
        "vi": "ARP Cache nằm ở RAM → hễ thấy hỏi sau khi tắt/khởi động lại máy (關機 / 重新開機) là chọn '全部消失' (biến mất hết)."
      },
      "theoryLink": {
        "zh": "Xem Chương 8 (Ch08) – Khái niệm 3: Bộ nhớ đệm ARP (ARP Cache)",
        "vi": "Xem Chương 8 (Ch08) – Khái niệm 3: Bộ nhớ đệm ARP (ARP Cache)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    }
  ]
};
