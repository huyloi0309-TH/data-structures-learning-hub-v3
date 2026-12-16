// Computer Network CH13 data generated from sources/network-raw.json
export const chapter = {
  "id": "ch13",
  "title": {
    "zh": "DHCP 動態主機設定協定",
    "vi": "Giao thức cấu hình máy chủ động DHCP"
  },
  "note": null,
  "keyPoints": {
    "zh": "重點整理 \n1. DHCP（動態主機設定協定）可自動分配 IP 位址與子網路遮罩、預設閘道、DNS 等 TCP/IP 參數，優點為不易出錯、易於維護、用戶端無需繁瑣設定及 IP 可重複使用（不包含加快上網速度）；且無法設定 MAC 位址或檔案存取權限。\n2. DHCP 採傳輸層 UDP 協定，用戶端往伺服器使用 UDP Port 67，伺服器往用戶端使用 UDP Port 68；標準運作四階段為 DHCPDiscover（廣播）→ DHCPOffer → DHCPRequest（廣播）→ DHCPAck（廣播）。收到 Offer 後會先以 ARP 檢查 IP 是否重複，不接受則送出 DHCPDecline，伺服器拒絕請求則送出 DHCPNack。\n3. 路由器會阻隔廣播封包導致跨網段找不到伺服器，須使用 DHCP Relay Agent 將用戶端的 DHCPDiscover 與 DHCPRequest 廣播封包改為單點傳送（Unicast）轉交遠端伺服器；交換器、橋接器、集線器與無線基地台則不阻隔廣播。\n4. 依 RFC 2131 規範，租期超過 1/2（50%）時以單點傳送（Unicast）送出 DHCPRequest 更新租約，超過 7/8（87.5%）仍失敗則改以廣播送出 DHCPRequest；租約到期後不可繼續使用該 IP。實務上「一個子網域只能設定一段 IP 位址（Scope）」，需搭配「排除（Exclude）」保留特定位址。\n5. 在 Windows 中須選擇「自動取得 IP 位址」啟用 DHCP；可使用 ipconfig/all 查看租約使用情形、ipconfig/release 立即取消租約、ipconfig/renew 更新租約。",
    "vi": "1. DHCP (Dynamic Host Configuration Protocol – Giao thức cấu hình máy chủ động) tự động cấp phát IP Address cùng Subnet Mask, Default Gateway, DNS Server; 4 ưu điểm là ít lỗi, dễ bảo trì, giảm cấu hình máy khách và tái sử dụng IP (không gồm tăng tốc độ mạng), đồng thời không cấp phát được MAC Address hay quyền truy cập tập tin.\n2. DHCP dùng giao thức UDP ở tầng giao vận (Transport Layer): Client → Server qua cổng UDP 67, Server → Client qua cổng UDP 68. Quy trình 4 bước (DORA): DHCPDiscover (Broadcast) → DHCPOffer → DHCPRequest (Broadcast) → DHCPAck (Broadcast); kiểm tra trùng IP bằng ARP, từ chối Offer dùng DHCPDecline, máy chủ từ chối Request dùng DHCPNack.\n3. Bộ định tuyến (Router) chặn gói Broadcast nên cần DHCP Relay Agent chuyển gói DHCPDiscover và DHCPRequest của Client thành Unicast tới DHCP Server từ xa; còn Switch, Bridge, Hub và Wireless AP không chặn Broadcast.\n4. Theo RFC 2131, khi dùng quá 1/2 (50%) thời hạn thuê (Lease Time) máy khách gửi Unicast DHCPRequest để gia hạn, quá 7/8 (87.5%) vẫn thất bại sẽ phát Broadcast DHCPRequest; hết hạn thuê thì không được dùng tiếp IP. Một mạng con chỉ cấu hình được 1 dải IP (Scope) và dùng Exclude để loại trừ/giữ chỗ IP.\n5. Trên Windows, chọn 'Tự động nhận địa chỉ IP' để dùng DHCP; dùng lệnh ipconfig/all để xem tình trạng thuê bao, ipconfig/release để hủy thuê bao ngay lập tức và ipconfig/renew để gia hạn."
  },
  "concepts": [
    {
      "id": "ch13-c01",
      "no": 1,
      "title": {
        "zh": "DHCP 基礎原理與租約期限（Dynamic Host Configuration Protocol & Lease Time）",
        "vi": "Nguyên lý cơ bản của DHCP và Thời hạn thuê IP (Dynamic Host Configuration Protocol & Lease Time)"
      },
      "definition": {
        "zh": "DHCP（動態主機設定協定）是一種應用層協定，可在用戶端電腦開機或連上網路時，由 DHCP 伺服器自動且動態地分配尚未使用的 IP 位址與相關 TCP/IP 參數（如子網路遮罩、預設閘道、DNS 伺服器位址等），並賦予該 IP 位址一定的有效使用期間，稱為租約期限（Lease Time）。",
        "vi": "DHCP (Dynamic Host Configuration Protocol – Giao thức cấu hình máy chủ động) là một giao thức tầng ứng dụng (Application Layer) cho phép máy chủ DHCP (DHCP Server) tự động cấp phát động địa chỉ IP (IP Address) chưa sử dụng cùng các tham số TCP/IP liên quan (như mặt nạ mạng con Subnet Mask, cổng mặc định Default Gateway, địa chỉ máy chủ DNS Server) khi máy khách (DHCP Client) khởi động hoặc kết nối mạng, đi kèm một khoảng thời gian sử dụng hợp lệ gọi là thời hạn thuê (Lease Time)."
      },
      "why": {
        "zh": "在 TCP/IP 網路中，每台電腦都必須擁有至少一個唯一的 IP 位址，不可與其他主機重複。若網路規模達到上百台電腦，網路管理員不僅難以人工確保所有 IP 的唯一性，一旦需要變更 DNS 或預設閘道等 TCP/IP 設定，更必須逐台手動修改。為了解決人工指派 IP 容易出錯與維護成本過高的問題，DHCP 應運而生，讓用戶端透過「自動取得 IP 位址」向伺服器申請設定。",
        "vi": "Trong mạng TCP/IP, mỗi máy tính bắt buộc phải có ít nhất một địa chỉ IP duy nhất và không được trùng lặp với máy khác. Khi quy mô mạng lên tới hàng trăm máy tính, quản trị viên mạng rất khó đảm bảo tính duy nhất bằng cách cấu hình thủ công, đồng thời mỗi khi thay đổi thông số DNS hay Default Gateway đều phải sửa trên từng máy. DHCP ra đời để giải quyết triệt để gánh nặng cấu hình thủ công dễ sai sót và tốn công bảo trì này thông qua cơ chế tự động nhận địa chỉ IP (Obtain an IP address automatically)."
      },
      "content": {
        "zh": "• DHCP 的運作核心概念\n– 當 DHCP 用戶端開機時，會以廣播（Broadcast）方式在網路上尋找 DHCP 伺服器並要求指派 IP 位址。\n– DHCP 伺服器收到請求後，會從管理的位址池中挑出尚未被使用的 IP 位址，連同 TCP/IP 設定參數一併傳回給用戶端。\n– 在 Windows 網路設定中，用戶端需選擇「自動取得 IP 位址」與「自動取得 DNS 伺服器位址」以啟用 DHCP 功能。\n• IP 位址的租約期限（Lease Time）\n– 正常情況下，用戶端取得的 IP 位址並不能永久使用（除非伺服器特別保留或設定），皆具有使用期限，即租約期限（Lease Time）。\n– 租約期限長短不一定，依各家 DHCP 伺服器實作與設定而異（例如 Windows Server 預設為 8 天）。\n– 租約期限到期後若未成功續約，用戶端不能再繼續使用該 IP 位址。\n• DHCP 可指派與無法指派的項目\n– 可指派項目：IP 位址、子網路遮罩、預設閘道位址、DNS 伺服器位址、WINS 伺服器及路由器資訊等 TCP/IP 相關參數。\n– 無法指派項目：MAC 位址（屬於網路卡硬體位址）、檔案的存取權限（屬於作業系統或檔案系統權限控管）。\n– 不適合透過 DHCP 取得 IP 的裝置：提供網路服務的「伺服器」（例如 DHCP 伺服器本身至少需設定一個靜態 IP 位址），而用戶端電腦、平板電腦、手機則適合使用 DHCP。\n\n公式／規則／範例：\n▪ Windows Server DHCP 預設租約期限：8 天（實際預設值依各家伺服器而異）。\n▪ 常見企業／家用連網設備（個人電腦、筆電、平板電腦、智慧型手機）皆適合擔任 DHCP 用戶端；伺服器主機則應使用固定（靜態）IP 位址。",
        "vi": "• Cơ chế cốt lõi của DHCP\n– Khi máy khách DHCP (DHCP Client) khởi động, máy sẽ gửi gói tin quảng bá (Broadcast) để tìm kiếm máy chủ DHCP (DHCP Server) và yêu cầu cấp phát địa chỉ IP.\n– Sau khi nhận yêu cầu, máy chủ DHCP sẽ chọn một địa chỉ IP chưa được sử dụng từ dải địa chỉ đang quản lý và gửi trả cùng các tham số cấu hình TCP/IP cho máy khách.\n– Trong cấu hình mạng Windows, máy khách cần chọn tùy chọn tự động nhận địa chỉ IP (Obtain an IP address automatically) và tự động nhận địa chỉ máy chủ DNS (Obtain DNS server address automatically) để kích hoạt DHCP.\n• Thời hạn thuê địa chỉ IP (Lease Time)\n– Trong điều kiện thông thường, địa chỉ IP cấp cho máy khách không được sử dụng vĩnh viễn (trừ khi máy chủ có thiết lập đặc biệt), mà đều có thời hạn sử dụng gọi là thời hạn thuê (Lease Time).\n– Độ dài thời hạn thuê không cố định mà thay đổi tùy theo từng loại máy chủ DHCP (ví dụ: Windows Server mặc định là 8 ngày).\n– Sau khi hết thời hạn thuê (Lease Time) mà không gia hạn thành công, máy khách không được phép tiếp tục sử dụng địa chỉ IP đó.\n• Các thiết lập DHCP có thể và không thể cấp phát\n– Các hạng mục có thể cấp phát: Địa chỉ IP (IP Address), mặt nạ mạng con (Subnet Mask), địa chỉ cổng mặc định (Default Gateway), địa chỉ máy chủ DNS (DNS Server), máy chủ WINS (WINS Server) và thông tin bộ định tuyến (Router).\n– Các hạng mục không thể cấp phát: Địa chỉ vật lý (MAC Address – gắn cứng trên card mạng NIC), quyền truy cập tập tin (File Access Permissions – thuộc cơ chế phân quyền của hệ điều hành).\n– Thiết bị không phù hợp nhận IP qua DHCP: Các máy chủ cung cấp dịch vụ (Server, bao gồm cả chính máy chủ DHCP cần cấu hình ít nhất một địa chỉ IP tĩnh Static IP Address), trong khi máy trạm (Client), máy tính bảng (Tablet) và điện thoại (Smartphone) rất phù hợp dùng DHCP.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Thời hạn thuê mặc định của máy chủ DHCP trên Windows Server: 8 ngày (giá trị mặc định thực tế tùy thuộc vào từng hãng/loại máy chủ DHCP).\n▪ Thiết bị đầu cuối di động hoặc số lượng lớn (PC người dùng, máy tính bảng, điện thoại) phù hợp làm máy khách DHCP (DHCP Client); các máy chủ (Server) nên gán địa chỉ IP tĩnh (Static IP Address)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "項目類別",
              "具體內容",
              "說明"
            ],
            "rows": [
              [
                "DHCP 可提供之設定",
                "IP 位址、子網路遮罩、預設閘道、DNS 伺服器位址",
                "屬於 TCP/IP 網路通訊參數，可由伺服器集中配發"
              ],
              [
                "DHCP 無法提供之設定",
                "MAC 位址、檔案存取權限",
                "MAC 為硬體燒錄位址；存取權限屬系統安全控管"
              ],
              [
                "適合使用 DHCP 之裝置",
                "用戶端電腦、平板電腦、手機",
                "移動性高或數量龐大，適合動態取得 IP"
              ],
              [
                "不適合使用 DHCP 之裝置",
                "各類伺服器（含 DHCP 伺服器本身）",
                "需固定位址供用戶端連線，應設定靜態 IP"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Phân loại hạng mục",
              "Nội dung cụ thể",
              "Giải thích"
            ],
            "rows": [
              [
                "Thông số DHCP có thể cấp phát",
                "Địa chỉ IP (IP Address), Mặt nạ mạng con (Subnet Mask), Cổng mặc định (Default Gateway), Máy chủ DNS (DNS Server)",
                "Thuộc nhóm tham số giao tiếp TCP/IP, cấp phát tập trung từ máy chủ"
              ],
              [
                "Thông số DHCP không thể cấp phát",
                "Địa chỉ MAC (MAC Address), Quyền truy cập tập tin (File Access Permissions)",
                "Địa chỉ MAC gắn liền phần cứng; quyền truy cập do hệ thống bảo mật quản lý"
              ],
              [
                "Thiết bị phù hợp dùng DHCP",
                "Máy khách (Client), Máy tính bảng (Tablet), Điện thoại (Smartphone)",
                "Tính di động cao hoặc số lượng nhiều, phù hợp cấp phát IP động"
              ],
              [
                "Thiết bị không phù hợp dùng DHCP",
                "Máy chủ (Server, bao gồm cả DHCP Server)",
                "Cần địa chỉ cố định để máy khách kết nối ổn định, nên dùng IP tĩnh (Static IP)"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch13-c02",
      "no": 2,
      "title": {
        "zh": "採用 DHCP 服務的四大優點（Benefits of DHCP）",
        "vi": "Bốn ưu điểm khi triển khai dịch vụ DHCP (Benefits of DHCP)"
      },
      "definition": {
        "zh": "在網路中部署 DHCP 伺服器不僅能自動配發 IP 位址，更能大幅提升網路管理效率，其核心優點包括不易出錯、易於維護、用戶端無需繁瑣設定以及 IP 位址可重複使用。",
        "vi": "Việc triển khai máy chủ DHCP (DHCP Server) trong mạng không chỉ giúp cấp phát tự động địa chỉ IP (IP Address) mà còn nâng cao đáng kể hiệu quả quản trị mạng nhờ 4 ưu điểm cốt lõi: ít xảy ra lỗi, dễ bảo trì, máy khách không cần cấu hình phức tạp và tái sử dụng địa chỉ IP."
      },
      "why": {
        "zh": "早期小型區域網路只有十幾台電腦時，管理者尚可依靠紙本紀錄或記憶手動設定每台電腦的 IP；但隨著企業與校園網路主機數量激增，以及行動裝置頻繁進出網路，靜態分配造成 IP 衝突頻傳且大量 IP 被閒置浪費。DHCP 透過集中資料庫追蹤租約並自動回收過期位址，徹底解決了大規模 IP 維護的困境。",
        "vi": "Ở các mạng cục bộ (LAN) nhỏ chỉ vài chục máy, quản trị viên có thể ghi chép tay để cấu hình IP tĩnh (Static IP); nhưng khi số lượng máy tăng nhanh và thiết bị di động ra vào liên tục, việc gán tĩnh dễ gây xung đột IP (IP Conflict) và lãng phí địa chỉ nhàn rỗi. DHCP giải quyết vấn đề này bằng cơ sở dữ liệu theo dõi hợp đồng thuê tập trung và tự động thu hồi địa chỉ hết hạn."
      },
      "content": {
        "zh": "• 四大核心優勢\n– 不易出錯：DHCP 伺服器每出租一個 IP 位址，皆會在資料庫建立對應的租用紀錄，幾乎不會發生 IP 重複租用，且無需人力輸入，可避免人為打字錯誤。\n– 易於維護：除 IP 位址外，還能一併指定 DNS 伺服器與預設閘道等 TCP/IP 參數；日後參數異動時，只需在 DHCP 伺服器修改，即可讓所有用戶端自動更新，大幅降低維護成本。\n– 用戶端不需要繁瑣的設定：只要伺服器設定妥當，用戶端僅需勾選自動取得 IP 位址即可完成全部 TCP/IP 設定，快速又方便。\n– IP 位址可重複使用：當用戶端租約到期或主動取消租約後，伺服器即可回收該 IP 位址並分配給其他用戶端，有效節省 IP 位址用量。\n• 常見考試誤區釐清\n– DHCP 僅負責自動分配與管理網路組態參數，並不會增加實體連線頻寬，因此「加快上網速度」並非採用 DHCP 的優點。\n\n公式／規則／範例：\n▪ 四大優點口訣：不易出錯、易於維護、簡化用戶端設定、IP 可重複使用（注意：不包含「加快上網速度」）。",
        "vi": "• Bốn ưu điểm chính\n– Ít xảy ra lỗi (Error-resistant): Mỗi khi cho thuê một IP, máy chủ DHCP đều ghi nhận vào cơ sở dữ liệu (Database), gần như loại bỏ tình trạng trùng lặp IP và tránh sai sót nhập liệu thủ công của con người.\n– Dễ bảo trì (Easy to maintain): Ngoài địa chỉ IP, DHCP còn chỉ định các tham số TCP/IP (như DNS Server và Default Gateway). Khi cần thay đổi thông số, chỉ cần sửa trên máy chủ DHCP để mọi máy khách tự động cập nhật, tiết kiệm lớn chi phí bảo trì.\n– Máy khách không cần cấu hình rườm rà (Minimal client configuration): Chỉ cần máy chủ cấu hình xong, phía máy khách chỉ việc bật tự động nhận IP là hoàn tất toàn bộ thiết lập TCP/IP nhanh chóng.\n– Địa chỉ IP có thể tái sử dụng (IP Address Reuse): Khi hợp đồng thuê của máy khách hết hạn hoặc bị hủy bỏ (Release), máy chủ thu hồi IP đó để cấp cho máy khách khác, tiết kiệm hiệu quả tài nguyên IP.\n• Lưu ý bẫy đề thi thường gặp\n– DHCP chỉ hỗ trợ cấp phát và quản lý tham số mạng, hoàn toàn không làm tăng băng thông đường truyền nên 'tăng tốc độ lướt web' không phải là ưu điểm của DHCP.\n\nCông thức / Quy tắc / Ví dụ:\n▪ 4 ưu điểm chuẩn của DHCP: Ít lỗi (不重複/無輸入錯誤), Dễ bảo trì (集中修改), Giảm cấu hình phía máy khách, Tái sử dụng IP (không bao gồm tăng tốc độ mạng)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "管理面向",
              "手動設定靜態 IP",
              "採用 DHCP 動態分配"
            ],
            "rows": [
              [
                "IP 衝突風險",
                "高，容易因人工輸入錯誤導致重複",
                "極低，伺服器資料庫自動紀錄租約"
              ],
              [
                "參數變更維護",
                "需逐台電腦修改設定，耗時費力",
                "僅需修改伺服器設定，用戶端自動更新"
              ],
              [
                "用戶端操作",
                "需手動輸入 IP、遮罩、閘道與 DNS",
                "只需選擇「自動取得 IP 位址」"
              ],
              [
                "IP 位址利用率",
                "低，關機或閒置時位址仍被佔用",
                "高，租約到期或釋放後可重複配發"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Khía cạnh quản trị",
              "Cấu hình IP tĩnh thủ công (Static IP)",
              "Cấp phát động qua DHCP (Dynamic Allocation)"
            ],
            "rows": [
              [
                "Nguy cơ xung đột IP (IP Conflict)",
                "Cao, dễ trùng IP do nhập sai thủ công",
                "Rất thấp, máy chủ quản lý bản ghi thuê trong cơ sở dữ liệu"
              ],
              [
                "Bảo trì khi đổi tham số",
                "Phải sửa trực tiếp trên từng máy tính, tốn công sức",
                "Chỉ sửa một lần trên máy chủ DHCP, máy khách tự cập nhật"
              ],
              [
                "Thao tác phía máy khách (Client)",
                "Phải nhập tay IP, Subnet Mask, Default Gateway, DNS",
                "Chỉ cần chọn 'Tự động nhận địa chỉ IP'"
              ],
              [
                "Hiệu suất sử dụng dải IP",
                "Thấp, máy tắt hoặc không dùng vẫn chiếm giữ IP",
                "Cao, IP được thu hồi và tái phân bổ sau khi hết hạn/hủy thuê"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch13-c03",
      "no": 3,
      "title": {
        "zh": "DHCP 運作流程四階段與例外封包（DORA Process & ARP Check）",
        "vi": "Quy trình 4 giai đoạn hoạt động của DHCP và các gói tin ngoại lệ (DORA Process & ARP Check)"
      },
      "definition": {
        "zh": "DHCP 用戶端向伺服器取得 IP 位址並完成 TCP/IP 設定的完整流程共有 4 個標準階段：要求租用（DHCPDiscover）、提供位址（DHCPOffer）、確認租約（DHCPRequest）與同意租約（DHCPAck），並搭配 ARP 位址檢查及拒絕／否決封包（DHCPDecline、DHCPNack）處理異常狀況。",
        "vi": "Quy trình đầy đủ từ lúc máy khách DHCP (DHCP Client) xin thuê địa chỉ IP đến khi hoàn tất cấu hình TCP/IP gồm 4 giai đoạn chuẩn (DORA): Yêu cầu thuê IP (DHCPDiscover), Đề nghị IP khả dụng (DHCPOffer), Xác nhận thuê IP (DHCPRequest) và Chấp thuận thuê IP (DHCPAck), kết hợp kiểm tra trùng IP qua giao thức ARP (Address Resolution Protocol) cùng các gói tin xử lý từ chối (DHCPDecline, DHCPNack)."
      },
      "why": {
        "zh": "由於用戶端在開機初期尚未擁有合法的 IP 位址，不知道網路上有哪些 DHCP 伺服器存在，且同一個區域網路內可能同時存在多台 DHCP 伺服器，因此必須設計一套先以廣播探索、再由用戶端挑選單一提案並公開確認、最後由伺服器正式授權的協商機制，同時防範手動靜態 IP 造成的位址衝突。",
        "vi": "Vì khi mới khởi động máy khách chưa có địa chỉ IP hợp lệ, chưa biết máy chủ DHCP ở đâu và trong mạng có thể tồn tại nhiều máy chủ DHCP cùng lúc, giao thức cần một quy trình thương lượng gồm: phát quảng bá tìm kiếm, nhận đề xuất, chọn lọc kèm công bố công khai để các máy chủ không được chọn giải phóng IP giữ chỗ, và cuối cùng là xác nhận chính thức từ máy chủ được chọn."
      },
      "content": {
        "zh": "• 階段 1：要求租用 IP 位址（DHCPDiscover）\n– 電腦設為 DHCP 用戶端並首次啟動時進入此階段。\n– 用戶端以廣播（Broadcast）方式送出 DHCPDiscover（尋找）封包，要求網路上任一部 DHCP 伺服器提供 IP 租約。\n• 階段 2：提供可租用的 IP 位址（DHCPOffer）\n– 網路上所有收到 DHCPDiscover 封包的 DHCP 伺服器，皆會從各自管理的位址範圍中找出一個可用 IP 位址並設定租約期限。\n– 伺服器將建議參數記錄在 DHCPOffer（提議）封包中，以廣播或單點傳送（使用 Relay Agent 時）的方式傳回給用戶端。\n• 階段 3：確認 IP 租約（DHCPRequest）與 ARP 檢查／DHCPDecline\n– 若用戶端收到多個 DHCPOffer 封包，預設會回應最先收到的那一個，其餘後續收到的不予理會。\n– 用戶端收到建議的 IP 位址後，通常會先以 ARP（Address Resolution Protocol）協定檢查該 IP 是否已被網路上其他主機佔用。\n– 若確認可用且接受參數，用戶端會以廣播方式送出 DHCPRequest（要求）封包，一方面向選定的伺服器申請租約，另一方面通知其他未中選的伺服器不需為其保留位址。\n– 若發現 IP 位址重複或不接受 DHCPOffer 提供的參數（如租期），用戶端會廣播 DHCPDecline（拒絕）封包告知伺服器，並回到階段 1 重新廣播 DHCPDiscover。\n• 階段 4：同意 IP 租約（DHCPAck）與伺服器拒絕（DHCPNack）\n– 被選中的 DHCP 伺服器收到 DHCPRequest 封包後，若同意租用要求，便會廣播 DHCPAck（承認）封包給用戶端，通知可將設定值寫入 TCP/IP 中並開始計算租用時間。\n– 若伺服器無法給予用戶端要求的資訊（例如該 IP 已被佔用或無法滿足要求的租約期限），則會發出 DHCPNack（拒絕承認）封包，用戶端收到後將直接回到階段 1 重新執行流程。\n\n公式／規則／範例：\n▪ 標準四階段順序（DORA）：1. DHCPDiscover → 2. DHCPOffer → 3. DHCPRequest → 4. DHCPAck。\n▪ 異常回退機制：用戶端不接受 Offer（常見因 ARP 偵測到 IP 重複）→ 送出 DHCPDecline 回階段 1；伺服器不同意 Request → 送出 DHCPNack 回階段 1。\n▪ 注意：DHCPAck 是「承認／同意」租約，並非「撤銷」租約；且標準訊息中沒有「DHCPDeny」封包。",
        "vi": "• Giai đoạn 1: Yêu cầu thuê địa chỉ IP (DHCPDiscover)\n– Khi máy tính được đặt làm máy khách DHCP và khởi động lần đầu sẽ bước vào giai đoạn này.\n– Máy khách phát quảng bá (Broadcast) gói tin DHCPDiscover (Tìm kiếm) để yêu cầu bất kỳ máy chủ DHCP nào trên mạng cung cấp hợp đồng thuê IP.\n• Giai đoạn 2: Cung cấp địa chỉ IP khả dụng (DHCPOffer)\n– Mọi máy chủ DHCP nhận được gói DHCPDiscover đều tìm một địa chỉ IP khả dụng trong vùng quản lý của mình và ấn định thời hạn thuê.\n– Máy chủ ghi các thông tin này vào gói tin DHCPOffer (Đề nghị) rồi gửi trả cho máy khách bằng hình thức quảng bá (Broadcast) hoặc truyền đơn hướng (Unicast – khi đi qua Relay Agent).\n• Giai đoạn 3: Xác nhận thuê IP (DHCPRequest) & Kiểm tra ARP / DHCPDecline\n– Nếu nhận được nhiều gói DHCPOffer từ nhiều máy chủ, máy khách mặc định phản hồi gói DHCPOffer đến đầu tiên và bỏ qua các gói đến sau.\n– Trước khi sử dụng, máy khách thường dùng giao thức ARP (Address Resolution Protocol) kiểm tra xem IP được đề nghị đã có thiết bị nào trên mạng chiếm dụng chưa (ví dụ do người khác gán IP tĩnh thủ công trùng lặp).\n– Nếu chấp nhận đề nghị, máy khách gửi quảng bá (Broadcast) gói tin DHCPRequest (Yêu cầu) để xin thuê IP từ máy chủ đã chọn, đồng thời thông báo cho các máy chủ không trúng chọn biết để không phải giữ chỗ IP đó nữa.\n– Nếu phát hiện trùng IP hoặc không đồng ý với tham số trong DHCPOffer, máy khách sẽ gửi quảng bá gói tin DHCPDecline (Từ chối) và quay lại Giai đoạn 1 (gửi lại DHCPDiscover).\n• Giai đoạn 4: Chấp thuận thuê IP (DHCPAck) & Máy chủ từ chối (DHCPNack)\n– Máy chủ DHCP được chọn sau khi nhận gói DHCPRequest, nếu đồng ý cho thuê sẽ phát quảng bá gói tin DHCPAck (Chấp thuận / Acknowledgment) để máy khách ghi tham số vào cấu hình TCP/IP và bắt đầu tính thời gian thuê.\n– Nếu máy chủ không thể đáp ứng yêu cầu (ví dụ IP yêu cầu đã bị chiếm hoặc không cấp được thời hạn thuê theo yêu cầu), máy chủ gửi gói tin DHCPNack (Từ chối chấp thuận / Negative Acknowledgment), buộc máy khách quay về Giai đoạn 1 thực hiện lại từ đầu.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Thứ tự 4 giai đoạn chuẩn (DORA): 1. DHCPDiscover → 2. DHCPOffer → 3. DHCPRequest → 4. DHCPAck.\n▪ Cơ chế quay lại Giai đoạn 1: Máy khách từ chối Offer (thường do ARP phát hiện trùng IP) → gửi DHCPDecline; Máy chủ từ chối Request → gửi DHCPNack.\n▪ Lưu ý bẫy đề thi: DHCPAck là gói tin 'chấp thuận/đồng ý' hợp đồng thuê, tuyệt đối KHÔNG phải gói tin 'thu hồi/hủy bỏ' hợp đồng thuê; ngoài ra chuẩn DHCP không có gói tin tên 'DHCPDeny'."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "封包類型",
              "發送端",
              "接收端",
              "主要用途與後續動作"
            ],
            "rows": [
              [
                "DHCPDiscover",
                "用戶端",
                "所有 DHCP 伺服器（廣播）",
                "階段 1：尋找網路上的 DHCP 伺服器並要求 IP 租約"
              ],
              [
                "DHCPOffer",
                "DHCP 伺服器",
                "用戶端（廣播或經 Relay 單點）",
                "階段 2：提供可用的 IP 位址、租期與 TCP/IP 設定參數"
              ],
              [
                "DHCPRequest",
                "用戶端",
                "所有 DHCP 伺服器（初次為廣播）",
                "階段 3：正式向選定伺服器確認租約，同時通知落選伺服器釋出保留"
              ],
              [
                "DHCPAck",
                "DHCP 伺服器",
                "用戶端（廣播）",
                "階段 4：同意租約，用戶端寫入 TCP/IP 設定並啟動租期計時"
              ],
              [
                "DHCPDecline",
                "用戶端",
                "DHCP 伺服器（廣播）",
                "例外處理：用戶端不接受建議之 IP（多因 ARP 查出重複），退回階段 1"
              ],
              [
                "DHCPNack",
                "DHCP 伺服器",
                "用戶端",
                "例外處理：伺服器拒絕租用請求（如 IP 已佔用），用戶端退回階段 1"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Loại gói tin",
              "Bên gửi",
              "Bên nhận",
              "Mục đích và hành động tiếp theo"
            ],
            "rows": [
              [
                "DHCPDiscover",
                "Máy khách (Client)",
                "Tất cả máy chủ DHCP (Broadcast)",
                "Giai đoạn 1: Tìm kiếm máy chủ DHCP trên mạng và xin thuê IP"
              ],
              [
                "DHCPOffer",
                "Máy chủ (Server)",
                "Máy khách (Broadcast hoặc Unicast qua Relay)",
                "Giai đoạn 2: Đề xuất một IP khả dụng, thời hạn thuê và tham số TCP/IP"
              ],
              [
                "DHCPRequest",
                "Máy khách (Client)",
                "Tất cả máy chủ DHCP (lần đầu dùng Broadcast)",
                "Giai đoạn 3: Xác nhận chọn thuê IP của một máy chủ và báo các máy chủ khác hủy giữ chỗ"
              ],
              [
                "DHCPAck",
                "Máy chủ (Server)",
                "Máy khách (Broadcast)",
                "Giai đoạn 4: Đồng ý cho thuê; máy khách áp dụng cấu hình TCP/IP và bắt đầu đếm Lease Time"
              ],
              [
                "DHCPDecline",
                "Máy khách (Client)",
                "Máy chủ DHCP (Broadcast)",
                "Ngoại lệ: Máy khách từ chối IP được cấp (thường do ARP báo trùng IP), quay lại Giai đoạn 1"
              ],
              [
                "DHCPNack",
                "Máy chủ (Server)",
                "Máy khách",
                "Ngoại lệ: Máy chủ từ chối yêu cầu thuê của máy khách, máy khách quay lại Giai đoạn 1"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch13-c04",
      "no": 4,
      "title": {
        "zh": "DHCP 傳輸層協定與連接埠編號（UDP Ports 67 & 68）",
        "vi": "Giao thức tầng giao vận và số hiệu cổng kết nối của DHCP (UDP Ports 67 & 68)"
      },
      "definition": {
        "zh": "DHCP 封包在傳輸層（Transport Layer）採用無連線的 UDP（User Datagram Protocol）協定進行傳送，且用戶端與伺服器端分別使用固定的標準連接埠編號：用戶端送往伺服器使用 UDP Port 67，伺服器回傳給用戶端使用 UDP Port 68。",
        "vi": "Ở tầng giao vận (Transport Layer), gói tin DHCP sử dụng giao thức UDP (User Datagram Protocol) không hướng kết nối, với cặp số hiệu cổng (Port Number) cố định: gói tin từ máy khách gửi đến máy chủ dùng cổng UDP 67, còn gói tin từ máy chủ gửi về máy khách dùng cổng UDP 68."
      },
      "why": {
        "zh": "用戶端在剛開機申請 IP 位址時，本身尚未擁有有效 IP，無法建立需要點對點三向交握的 TCP 連線，且探索階段必須依賴廣播傳送給區域網路中的所有伺服器。使用輕量級、支援廣播的 UDP 協定並區分伺服器端（67）與用戶端（68）連接埠，能讓未配置 IP 的主機迅速完成封包收發。",
        "vi": "Khi mới khởi động để xin cấp IP, máy khách chưa có địa chỉ IP riêng nên không thể thiết lập phiên kết nối TCP bắt tay ba bước, đồng thời giai đoạn tìm kiếm bắt buộc phải gửi quảng bá (Broadcast) tới toàn bộ mạng cục bộ. Do đó DHCP chọn giao thức UDP gọn nhẹ, hỗ trợ quảng bá và phân tách rạch ròi cổng phía máy chủ (67) với cổng phía máy khách (68)."
      },
      "content": {
        "zh": "• 傳輸層協定選擇\n– DHCP 在傳輸層採用 UDP 協定，而非 TCP、IPX 或 ICMP。\n• 連接埠編號對應方向\n– 用戶端傳送封包給 DHCP 伺服器時：目的連接埠為 UDP 67 Port。\n– DHCP 伺服器傳送封包給用戶端時：目的連接埠為 UDP 68 Port。\n\n公式／規則／範例：\n▪ 記憶法則：用戶端 → 伺服器（UDP 67）；伺服器 → 用戶端（UDP 68）。\n▪ 常見干擾選項對照：UDP 53 為 DNS 使用之連接埠，TCP 80 為 HTTP 使用之連接埠，皆非 DHCP 連接埠。",
        "vi": "• Giao thức tầng giao vận\n– DHCP sử dụng giao thức UDP ở tầng giao vận (Transport Layer), không sử dụng TCP, IPX hay ICMP.\n• Quy ước cổng kết nối theo chiều truyền\n– Máy khách (Client) gửi gói tin tới Máy chủ (Server): gửi tới cổng đích UDP 67.\n– Máy chủ (Server) gửi gói tin tới Máy khách (Client): gửi tới cổng đích UDP 68.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Quy tắc ghi nhớ: Client → Server dùng UDP 67; Server → Client dùng UDP 68.\n▪ Phân biệt các cổng nhiễu thường gặp: UDP 53 thuộc về DNS; TCP 80 thuộc về HTTP."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "傳輸方向",
              "傳輸層協定",
              "目的連接埠編號",
              "備註"
            ],
            "rows": [
              [
                "DHCP 用戶端 → DHCP 伺服器",
                "UDP",
                "67",
                "如 DHCPDiscover、DHCPRequest、DHCPDecline"
              ],
              [
                "DHCP 伺服器 → DHCP 用戶端",
                "UDP",
                "68",
                "如 DHCPOffer、DHCPAck、DHCPNack"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Chiều truyền gói tin",
              "Giao thức tầng giao vận",
              "Cổng đích (Destination Port)",
              "Ví dụ gói tin"
            ],
            "rows": [
              [
                "DHCP Client → DHCP Server",
                "UDP",
                "67",
                "DHCPDiscover, DHCPRequest, DHCPDecline"
              ],
              [
                "DHCP Server → DHCP Client",
                "UDP",
                "68",
                "DHCPOffer, DHCPAck, DHCPNack"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch13-c05",
      "no": 5,
      "title": {
        "zh": "DHCP Relay Agent 轉送代理伺服器與廣播跨網段問題",
        "vi": "Tác nhân chuyển tiếp DHCP Relay Agent và bài toán vượt bộ định tuyến (Cross-Router Relay)"
      },
      "definition": {
        "zh": "DHCP Relay Agent（轉送代理伺服器）是位於區域網路中的代理機制，能攔截本網段用戶端發出的 DHCPDiscover 與 DHCPRequest 廣播封包，將目的位址改為跨網段 DHCP 伺服器的 IP 位址，並改以單點傳送（Unicast）方式穿過路由器轉交給遠端伺服器。",
        "vi": "DHCP Relay Agent (Tác nhân chuyển tiếp / Máy chủ đại lý chuyển tiếp) là thành phần trung gian lắng nghe các gói tin quảng bá DHCPDiscover và DHCPRequest trong mạng cục bộ (LAN), đổi địa chỉ đích thành địa chỉ IP của máy chủ DHCP ở phân mạng khác và chuyển tiếp đi bằng phương thức truyền đơn hướng (Unicast) xuyên qua bộ định tuyến (Router)."
      },
      "why": {
        "zh": "路由器（Router）預設會阻隔廣播封包，使其無法跨越不同的區域網路（子網路）。若 DHCP 用戶端與 DHCP 伺服器分別位於路由器兩側的不同子網路，用戶端的 DHCPDiscover 廣播封包會被路由器擋住，導致用戶端完全找不到 DHCP 伺服器。為避免在每個子網路都架設獨立的 DHCP 伺服器而增加成本，便需要透過 Relay Agent 代為跨網段轉送封包。",
        "vi": "Bộ định tuyến (Router) có đặc tính chặn các gói tin quảng bá (Broadcast) giữa các mạng con khác nhau. Khi máy khách DHCP và máy chủ DHCP nằm ở hai phía khác nhau của một bộ định tuyến, gói tin DHCPDiscover của máy khách bị chặn lại nên không thể tìm thấy máy chủ. Thay vì phải tốn kém dựng máy chủ DHCP riêng ở mọi phân mạng, ta sử dụng DHCP Relay Agent để chuyển đổi gói quảng bá thành gói đơn hướng đi qua bộ định tuyến."
      },
      "content": {
        "zh": "• 網路設備對 DHCP 廣播封包的影響\n– 路由器（Router）工作於網路層，會阻隔廣播封包，因此會使另一端的用戶端找不到 DHCP 伺服器。\n– 集線器（Hub）、橋接器（Bridge）、交換器（Switch）與無線網路基地台（Wireless AP）皆會在同一廣播網域內轉發廣播封包，不會阻擋 DHCP 探索封包。\n• 跨路由器取得 DHCP 服務的兩種解法\n– 方法一：在路由器兩邊的區域網路各架設一部 DHCP 伺服器。\n– 方法二：在用戶端所在的區域網路中啟用 DHCP Relay Agent（轉送代理伺服器），記錄遠端 DHCP 伺服器的 IP 位址。\n• DHCP Relay Agent 運作四步驟\n– 步驟 1：DHCP 用戶端在本地區域網路送出廣播封包（DHCPDiscover 或 DHCPRequest）。\n– 步驟 2：Relay Agent 收到該廣播封包後，將封包的目的 IP 位址修改為遠端 DHCP 伺服器的 IP 位址，改以單點傳送（Unicast）封包穿過路由器送出。\n– 步驟 3：遠端 DHCP 伺服器收到 Relay Agent 送來的單點傳送封包後，處理並將回應傳回給 Relay Agent。\n– 步驟 4：Relay Agent 將 DHCP 伺服器回應的內容以廣播方式通知本地網段的用戶端。\n\n公式／規則／範例：\n▪ 關鍵轉送封包：Relay Agent 處理用戶端送出的「DHCPDiscover」與「DHCPRequest」廣播封包，並以「Unicast（單點傳送）」轉交給遠端 DHCP 伺服器。",
        "vi": "• Ảnh hưởng của các thiết bị mạng tới gói quảng bá DHCP\n– Bộ định tuyến (Router) hoạt động ở tầng mạng và chặn gói tin quảng bá (Broadcast), khiến máy khách không tìm được máy chủ DHCP khác mạng con.\n– Bộ tập trung (Hub), Cầu nối (Bridge), Bộ chuyển mạch (Switch) và Điểm truy cập không dây (Wireless Access Point) đều chuyển tiếp gói tin quảng bá trong cùng miền quảng bá (Broadcast Domain) nên không làm gián đoạn tìm kiếm DHCP.\n• Hai giải pháp khi máy khách và máy chủ bị ngăn cách bởi Router\n– Cách 1: Triển khai máy chủ DHCP ở cả hai phía của bộ định tuyến.\n– Cách 2: Sử dụng DHCP Relay Agent (lưu sẵn địa chỉ IP của máy chủ DHCP phía bên kia bộ định tuyến).\n• Quy trình 4 bước hoạt động của DHCP Relay Agent\n– Bước 1: Máy khách DHCP gửi gói tin quảng bá (DHCPDiscover hoặc DHCPRequest) trong mạng cục bộ.\n– Bước 2: Relay Agent thu nhận gói tin quảng bá, thay đổi địa chỉ IP đích thành địa chỉ IP của máy chủ DHCP từ xa rồi gửi lại dưới dạng gói tin đơn hướng (Unicast) đi qua bộ định tuyến.\n– Bước 3: Máy chủ DHCP nhận gói tin Unicast từ Relay Agent, xử lý và gửi phản hồi trở lại cho Relay Agent.\n– Bước 4: Relay Agent phát quảng bá (Broadcast) nội dung phản hồi của máy chủ DHCP tới máy khách trong mạng cục bộ.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Gói tin Relay Agent xử lý: DHCPDiscover và DHCPRequest (phát quảng bá từ Client); hình thức chuyển tiếp qua Router tới DHCP Server là Unicast (truyền đơn hướng)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "網路裝置",
              "是否阻隔 DHCP 廣播封包",
              "是否需要 DHCP Relay Agent"
            ],
            "rows": [
              [
                "路由器（Router）",
                "是（會阻隔廣播，導致找不到跨網段伺服器）",
                "是（需啟用 Relay Agent 或兩側皆架設伺服器）"
              ],
              [
                "交換器（Switch）",
                "否（同一區域網路內轉發廣播）",
                "否"
              ],
              [
                "橋接器（Bridge）",
                "否（同一廣播網域內轉發廣播）",
                "否"
              ],
              [
                "集線器（Hub）",
                "否（實體層訊號直接廣播至所有埠）",
                "否"
              ],
              [
                "無線網路基地台（AP）",
                "否（橋接無線與有線區域網路廣播）",
                "否"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Thiết bị mạng",
              "Có chặn gói quảng bá DHCP không?",
              "Có cần DHCP Relay Agent không?"
            ],
            "rows": [
              [
                "Bộ định tuyến (Router)",
                "Có (chặn Broadcast giữa các phân mạng khác nhau)",
                "Có (cần Relay Agent hoặc đặt DHCP Server mỗi bên)"
              ],
              [
                "Bộ chuyển mạch (Switch)",
                "Không (chuyển tiếp Broadcast trong cùng LAN)",
                "Không"
              ],
              [
                "Cầu nối (Bridge)",
                "Không (chuyển tiếp Broadcast trong cùng miền)",
                "Không"
              ],
              [
                "Bộ tập trung (Hub)",
                "Không (khuếch đại/phát lại ra mọi cổng)",
                "Không"
              ],
              [
                "Điểm truy cập không dây (Wireless AP)",
                "Không (kết nối chung miền quảng bá LAN)",
                "Không"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch13-c06",
      "no": 6,
      "title": {
        "zh": "DHCP 租約更新機制（Lease Renewal & Rebinding, RFC 2131）",
        "vi": "Cơ chế gia hạn hợp đồng thuê IP (Lease Renewal & Rebinding, RFC 2131)"
      },
      "definition": {
        "zh": "用戶端取得 IP 位址後，必須在租約到期前定期向 DHCP 伺服器要求更新（Renew）租約。依據 RFC 2131 規範，當租用時間達到租約期限的 1/2（50%）與 7/8（87.5%）時，用戶端會發出 DHCPRequest 封包申請續約；若到期仍未更新，則不可再使用該 IP 位址。",
        "vi": "Sau khi nhận IP, máy khách DHCP phải định kỳ gia hạn (Renew) trước khi hết hạn; nếu hợp đồng hết hạn mà chưa gia hạn thành công thì không được phép tiếp tục sử dụng IP đó. Theo chuẩn RFC 2131, máy khách phải gửi gói DHCPRequest xin gia hạn khi thời gian sử dụng vượt quá 1/2 (50%) và 7/8 (87.5%) thời hạn thuê."
      },
      "why": {
        "zh": "若用戶端等到租約完全到期才重新申請 IP，不僅會導致連線瞬間中斷，還可能被伺服器分配到不同的 IP 位址。此外，若原 DHCP 伺服器暫時故障或網路斷線，用戶端需要緩衝時間持續重試，並在最後關頭向其他備援伺服器求援，因此 RFC 2131 設計了兩階段的單點與廣播續約時間點。",
        "vi": "Nếu đợi đến lúc hết hạn hoàn toàn mới xin cấp lại IP, kết nối mạng của người dùng sẽ bị gián đoạn đột ngột và có thể bị đổi sang địa chỉ IP khác. Ngoài ra, trong trường hợp máy chủ DHCP ban đầu tạm ngưng hoạt động, máy khách cần cơ chế thử lại nhiều lần ở nửa thời gian đầu và chuyển sang tìm kiếm máy chủ dự phòng ở cuối chu kỳ thuê."
      },
      "content": {
        "zh": "• RFC 2131 標準續約時間點\n– 第一次更新租約（T1）：當已使用時間超過租約期限的 1/2（50%）時，用戶端會以單點傳送（Unicast）方式直接向原租約之 DHCP 伺服器發送 DHCPRequest 封包要求續約。\n– 第二次更新租約（T2）：若 50% 時無法聯繫原伺服器，當已使用時間超過租約期限的 7/8（87.5%）時，用戶端會再次嘗試續約；若仍無回應，則改以廣播（Broadcast）方式送出 DHCPRequest 封包，向網路上其他可用的 DHCP 伺服器請求服務。\n– 各家廠商在設計產品時未必完全遵守 RFC 2131 的建議值，因此實際更新租約的時間點可能有所不同。\n• Windows Server 預設 8 天租約範例流程\n– Windows Server DHCP 伺服器預設租約期限為 8 天。\n– 超過 4 天（即 8 天的 1/2 = 50%）時：用戶端以單點傳送向原伺服器請求續約；若成功，租期重新恢復為 8 天。\n– 若重試 3 次皆無法取得回應，用戶端繼續使用此租約，直到租用時間超過 7 天（即 8 天的 7/8 = 87.5%）。\n– 超過 7 天時：再度向原伺服器請求續約（一樣重試 3 次）；若仍無法取得續約訊息，便改以廣播方式送出 DHCPRequest 封包尋找其他 DHCP 伺服器。\n\n公式／規則／範例：\n▪ RFC 2131 續約公式：第一次更新（T1）= 租約期限 × 1/2（50%）；第二次更新（T2）= 租約期限 × 7/8（87.5%）。\n▪ Windows Server 範例計算：8 天 × 1/2 = 第 4 天；8 天 × 7/8 = 第 7 天；到期（第 8 天）仍未續約則不得繼續使用該 IP。",
        "vi": "• Các mốc thời gian gia hạn theo chuẩn RFC 2131\n– Lần gia hạn thứ nhất (T1 – 1/2 hay 50% thời hạn thuê): Máy khách gửi gói DHCPRequest bằng phương thức truyền đơn hướng (Unicast) đích danh tới máy chủ DHCP đã cấp IP ban đầu (khác với gói DHCPRequest quảng bá ở Giai đoạn 3 lúc mới xin thuê).\n– Lần gia hạn thứ hai (T2 – 7/8 hay 87.5% thời hạn thuê): Nếu vẫn không liên lạc được với máy chủ cũ, máy khách tiếp tục thử gia hạn; nếu vẫn thất bại thì chuyển sang gửi gói DHCPRequest bằng phương thức quảng bá (Broadcast) để xin phục vụ từ bất kỳ máy chủ DHCP nào khác trên mạng.\n– Lưu ý thực tế: Các hãng sản xuất không nhất thiết phải tuân thủ tuyệt đối khuyến nghị của RFC 2131 nên thời điểm gia hạn ở mỗi sản phẩm có thể khác nhau.\n• Ví dụ minh họa với Windows Server (mặc định 8 ngày)\n– Thời hạn thuê mặc định trên Windows Server là 8 ngày.\n– Khi dùng quá 4 ngày (50% của 8 ngày): Máy khách gửi Unicast yêu cầu gia hạn để khôi phục lại thời hạn thuê 8 ngày. Nếu thử lại 3 lần vẫn không nhận được phản hồi, máy khách tiếp tục dùng IP hiện tại.\n– Khi dùng quá 7 ngày (87.5% của 8 ngày): Máy khách tiếp tục yêu cầu gia hạn với máy chủ cũ (cũng thử lại 3 lần); nếu vẫn không nhận được phản hồi thì chuyển sang phát quảng bá (Broadcast) gói DHCPRequest.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Công thức RFC 2131: Mốc lần đầu (T1) = 1/2 (50%) Lease Time; Mốc lần hai (T2) = 7/8 (87.5%) Lease Time.\n▪ Tính theo ví dụ Windows Server (8 ngày): T1 = 8 × 1/2 = ngày thứ 4; T2 = 8 × 7/8 = ngày thứ 7; Hết ngày thứ 8 nếu chưa gia hạn thì ngừng sử dụng IP."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "發送 DHCPRequest 時機",
              "時間點",
              "封包傳送方式",
              "對象與目的"
            ],
            "rows": [
              [
                "階段 3 初次確認租約",
                "取得 DHCPOffer 後",
                "廣播（Broadcast）",
                "通知選定伺服器與其他落選伺服器"
              ],
              [
                "第一次更新租約（T1）",
                "超過租期 1/2（50%）",
                "單點傳送（Unicast）",
                "指名向原 DHCP 伺服器要求續約（例：第 4 天）"
              ],
              [
                "第二次更新租約（T2）",
                "超過租期 7/8（87.5%）",
                "先重試，失敗後改廣播（Broadcast）",
                "原伺服器失聯時，向所有 DHCP 伺服器請求續約（例：第 7 天）"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Thời điểm gửi DHCPRequest",
              "Mốc thời gian",
              "Phương thức truyền",
              "Đối tượng và mục đích"
            ],
            "rows": [
              [
                "Giai đoạn 3 (lúc mới xin IP)",
                "Ngay sau DHCPOffer",
                "Quảng bá (Broadcast)",
                "Xác nhận chọn 1 máy chủ và báo các máy chủ khác hủy giữ chỗ"
              ],
              [
                "Gia hạn lần 1 (T1)",
                "Vượt quá 1/2 (50%) Lease Time",
                "Đơn hướng (Unicast)",
                "Gửi đích danh tới máy chủ DHCP gốc xin gia hạn (VD: ngày thứ 4)"
              ],
              [
                "Gia hạn lần 2 (T2)",
                "Vượt quá 7/8 (87.5%) Lease Time",
                "Thử lại rồi chuyển Quảng bá (Broadcast)",
                "Khi máy chủ gốc mất liên lạc, tìm máy chủ DHCP khác gia hạn (VD: ngày thứ 7)"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch13-c07",
      "no": 7,
      "title": {
        "zh": "DHCP 伺服器架設、領域與子網域管理原則（Scope, Exclusion & Deployment）",
        "vi": "Triển khai máy chủ DHCP, Phạm vi và nguyên tắc quản lý mạng con (Scope, Exclusion & Deployment)"
      },
      "definition": {
        "zh": "架設 DHCP 伺服器時，Windows Server 將所管理的 IP 位址範圍稱為「領域（Scope / DHCP Scope）」。實務上必須遵守「一個子網域只能設定一段 IP 位址」的原則，若需保留中間特定位址，則應先設定涵蓋整個範圍的領域，再搭配「排除（Exclude）」功能。",
        "vi": "Trong Windows Server, dải địa chỉ IP do máy chủ DHCP quản lý được gọi là Phạm vi (Scope / DHCP Scope). Khi cấu hình thực tế phải tuân thủ nguyên tắc 'một mạng con chỉ được cấu hình một dải địa chỉ IP'; nếu cần chừa lại một đoạn IP ở giữa thì phải khai báo dải lớn bao trùm rồi dùng tính năng Loại trừ (Exclude)."
      },
      "why": {
        "zh": "若管理員試圖在同一子網路下建立兩段分散的位址範圍，會與 DHCP 伺服器的子網路管理結構衝突；同時，網路中常存在需要固定 IP 的印表機或伺服器，若未將其排除於動態分配範圍之外，將引發嚴重的位址衝突。此外，家用分享器或手機熱點等設備也可能內建 DHCP，若範圍重疊同樣會導致重複配發。",
        "vi": "Nếu cho phép tạo nhiều dải IP rời rạc độc lập trong cùng một mạng con (Subnet), việc quản lý phân bổ của máy chủ sẽ trở nên phức tạp và dễ sai sót. Bên cạnh đó, trong mạng luôn có các thiết bị cần IP cố định hoặc tồn tại nhiều thiết bị tích hợp DHCP (như bộ phát Wi-Fi, điểm phát sóng di động), nên cần quy tắc loại trừ và tách biệt vùng cấp phát để tránh cấp trùng IP."
      },
      "content": {
        "zh": "• DHCP 領域（Scope）與「一個子網域只能管理一段 IP」原則\n– 在 Windows Server 中，DHCP 伺服器所管理的 IP 位址範圍稱為「領域（Scope）」，有時特稱為「DHCP 領域（DHCP Scope）」。\n– 核心原則：「一個子網域只能設定一段 IP 位址！」\n– 同子網路不可分段：例如已設定管理 192.168.1.1～192.168.1.100 後，便不能再另外設定管理 192.168.1.200～192.168.1.250，因兩者同屬 192.168.1.X 子網域。\n– 跨子網路可另設領域：若為不同子網路（例如 192.168.2.1～192.168.2.100），則可再新增設定管理。\n• 排除（Exclude）功能之應用\n– 若在同一子網域中必須管理 192.168.1.1～192.168.1.100 與 192.168.1.200～192.168.1.250 兩段位址，應先設定管理 192.168.1.1～192.168.1.250 這一整大段範圍，再設定「排除（Exclude）」192.168.1.101～192.168.1.199。\n– 當需要將特定 IP 位址保留給伺服器或特定主機使用、不讓 DHCP 伺服器出租時，亦會使用「排除」功能。\n• 伺服器架設實務注意事項\n– 架設 DHCP 伺服器的主機本身必須至少設定一個靜態 IP 位址（如 Windows Server 新增角色精靈所提示），並在安裝前先規劃好子網路、領域與排除範圍。\n– 除了伺服器主機外，家中無線分享器（Wireless Router）及智慧型手機充當無線熱點時，皆內建 DHCP 功能。\n– 若同一網路中存在多部主機或裝置同時提供 DHCP 服務，各自配發的 IP 位址範圍絕對不能重疊，以免發生重複配發 IP 的狀況。\n\n公式／規則／範例：\n▪ 分段需求標準解法：總範圍（192.168.1.1～192.168.1.250）＋ 排除範圍（192.168.1.101～192.168.1.199）＝ 實際可出租 1～100 與 200～250。\n▪ 多台 DHCP 伺服器共存條件：各伺服器分配的 IP 位址池不得有重疊區間。",
        "vi": "• Phạm vi DHCP (Scope) và nguyên tắc 'Một mạng con chỉ quản lý một dải IP'\n– Trên Windows Server, dải IP mà máy chủ DHCP quản lý gọi là Phạm vi (Scope) hay Phạm vi DHCP (DHCP Scope).\n– Nguyên tắc bắt buộc: Một mạng con (Subnet) chỉ được thiết lập một đoạn (một dải) địa chỉ IP!\n– Ví dụ cùng mạng con: Đã cấu hình quản lý 192.168.1.1~192.168.1.100 thì không thể cấu hình thêm đoạn 192.168.1.200~192.168.1.250 vì cùng thuộc mạng con 192.168.1.X.\n– Ví dụ khác mạng con: Có thể cấu hình thêm 192.168.2.1~192.168.2.100 vì 192.168.1.X và 192.168.2.X là hai mạng con khác nhau.\n• Tính năng Loại trừ (Exclude)\n– Khi buộc phải quản lý cả hai đoạn 192.168.1.1~192.168.1.100 và 192.168.1.200~192.168.1.250 trên cùng mạng con, cần gộp thiết lập dải lớn 192.168.1.1~192.168.1.250 rồi dùng tính năng Loại trừ (Exclude) đoạn 192.168.1.101~192.168.1.199.\n– Khi muốn giữ lại một số IP nhất định cho máy chủ hoặc thiết bị đặc thù không cho DHCP cấp phát tự động, ta cũng dùng chức năng Loại trừ (Exclude).\n• Lưu ý khi triển khai máy chủ DHCP\n– Máy tính cài đặt vai trò máy chủ DHCP bắt buộc phải cấu hình ít nhất một địa chỉ IP tĩnh (Static IP Address) và nên quy hoạch trước mạng con, Scope và dải Exclude.\n– Ngoài máy chủ chuyên dụng, bộ chia mạng không dây (Wireless Router) tại nhà và điện thoại thông minh khi bật điểm phát Wi-Fi (Hotspot) cũng có sẵn chức năng DHCP.\n– Nếu cùng một mạng có nhiều máy chủ hoặc thiết bị phát DHCP hoạt động song song, dải IP cấp phát của từng thiết bị tuyệt đối không được chồng lấn nhau để tránh cấp trùng IP.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Cách xử lý 2 đoạn IP trong cùng 1 Subnet: Phạm vi tổng (192.168.1.1~192.168.1.250) − Dải loại trừ Exclude (192.168.1.101~192.168.1.199).\n▪ Điều kiện an toàn khi có nhiều DHCP Server: Các dải IP (Scope) cấp phát phải hoàn toàn tách biệt, không trùng lặp."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "設定情境",
              "作法是否可行",
              "正確處理方式"
            ],
            "rows": [
              [
                "同子網路 192.168.1.X 設定兩段獨立範圍",
                "不可行（違反一子網域一段原則）",
                "合併設為單一大段領域，再對中間區段設定「排除（Exclude）」"
              ],
              [
                "不同子網路 192.168.1.X 與 192.168.2.X",
                "可行",
                "可於同一伺服器上分別建立不同子網路的 DHCP 領域"
              ],
              [
                "同網路架設兩台以上 DHCP 伺服器",
                "可行但須規劃",
                "確保兩台伺服器配發的 IP 位址範圍完全不重疊"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tình huống cấu hình",
              "Tính hợp lệ",
              "Cách xử lý đúng chuẩn"
            ],
            "rows": [
              [
                "Tạo 2 dải IP rời nhau trong cùng mạng con 192.168.1.X",
                "Không hợp lệ (vi phạm nguyên tắc 1 mạng con = 1 dải IP)",
                "Gộp thành 1 Scope lớn bao trùm, sau đó cấu hình Exclude cho đoạn ở giữa"
              ],
              [
                "Tạo 2 Scope cho 192.168.1.X và 192.168.2.X",
                "Hợp lệ",
                "Đây là hai mạng con khác nhau nên có thể thiết lập mỗi mạng con 1 Scope"
              ],
              [
                "Triển khai nhiều thiết bị phát DHCP trong cùng mạng",
                "Hợp lệ nếu quy hoạch kỹ",
                "Đảm bảo dải IP phân bổ của các thiết bị không giao nhau/chồng lấn"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch13-c08",
      "no": 8,
      "title": {
        "zh": "Windows 用戶端 DHCP 租約檢視與管理指令（ipconfig Commands）",
        "vi": "Lệnh kiểm tra và quản lý thuê bao DHCP trên Windows (ipconfig Commands)"
      },
      "definition": {
        "zh": "在 Windows 作業系統中，用戶端啟用「自動取得 IP 位址」後，可透過命令提示字元中的 ipconfig 系列指令檢視完整的 DHCP 租約資訊、立即取消（釋放）目前租約或主動重新申請續約。",
        "vi": "Trên hệ điều hành Windows, sau khi bật tùy chọn tự động nhận địa chỉ IP (Obtain an IP address automatically), người dùng có thể sử dụng bộ lệnh ipconfig trong cửa sổ dòng lệnh để kiểm tra chi tiết tình trạng thuê IP, hủy bỏ hợp đồng thuê ngay lập tức hoặc yêu cầu cấp mới/gia hạn."
      },
      "why": {
        "zh": "當網路連線異常、IP 位址更換或管理員調整 DHCP 伺服器參數時，使用者與管理人員需要透過文字命令列工具即時查看目前電腦是否成功向 DHCP 伺服器取得位址、確認租約起訖時間，或在無須重開機的情況下強制釋放舊位址並重新取得新組態。",
        "vi": "Khi khắc phục sự cố mất mạng, chuyển đổi vị trí mạng hoặc sau khi quản trị viên thay đổi cấu hình trên máy chủ DHCP, kỹ thuật viên cần các lệnh dòng lệnh nhanh gọn để xem thời gian hết hạn hợp đồng thuê, xác nhận máy chủ DHCP đang phục vụ hoặc ép giải phóng/làm mới địa chỉ IP mà không cần khởi động lại máy."
      },
      "content": {
        "zh": "• 檢視 DHCP 租約詳細資訊\n– 執行 ipconfig /all（或 ipconfig/all）可顯示完整的網路介面卡設定，包含是否啟用 DHCP、DHCP 伺服器 IP 位址、租約取得時間與租約到期時間等租約使用情形。\n– 單純執行 ipconfig 僅會顯示基本的 IP 位址、子網路遮罩與預設閘道，無法看見詳細的 DHCP 租約期限與伺服器位址。\n• 釋放與更新租約指令\n– 執行 ipconfig /release（或 ipconfig/release）可立即取消（釋放）目前的 DHCP IP 租約，釋出後用戶端 IP 位址將變為無效或空值狀態。\n– 執行 ipconfig /renew（或 ipconfig/renew）可立即向 DHCP 伺服器重新請求並更新 IP 位址租約。\n• 其他網路診斷指令與找不到伺服器的現象\n– ipconfig /flushdns 用於清除本機 DNS 解析快取紀錄，與取消 DHCP 租約無關。\n– ping 用於測試網路連通性；nslookup 用於查詢 DNS 網域名稱解析。\n– 若 Windows 用戶端設為自動取得 IP 位址但網路上找不到 DHCP 伺服器，系統無法取得正常租約（實務上會自動配發 169.254.0.0 網段的位址供區網暫時使用）。\n\n公式／規則／範例：\n▪ 檢視租約使用情形：ipconfig/all\n▪ 立即取消（釋放）租約：ipconfig/release\n▪ 重新申請／更新租約：ipconfig/renew",
        "vi": "• Lệnh xem chi tiết tình trạng thuê bao DHCP\n– Lệnh ipconfig/all (hoặc ipconfig /all): hiển thị đầy đủ thông số cấu hình TCP/IP bao gồm trạng thái bật DHCP, địa chỉ IP của DHCP Server, thời điểm nhận hợp đồng thuê (Lease Obtained) và thời điểm hết hạn (Lease Expires).\n– Lệnh ipconfig thông thường chỉ hiện các thông tin cơ bản (IPv4 Address, Subnet Mask, Default Gateway), không hiển thị chi tiết tình trạng thuê DHCP.\n• Lệnh hủy bỏ và gia hạn hợp đồng thuê\n– Lệnh ipconfig/release (hoặc ipconfig /release): hủy bỏ (giải phóng) ngay lập tức hợp đồng thuê địa chỉ IP hiện tại.\n– Lệnh ipconfig/renew (hoặc ipconfig /renew): gửi yêu cầu xin cấp mới hoặc gia hạn hợp đồng thuê IP từ máy chủ DHCP.\n• Phân biệt với các lệnh mạng khác và trường hợp mất máy chủ DHCP\n– ipconfig/flushdns: dùng để xóa bộ nhớ đệm DNS (DNS Cache), không dùng để hủy hợp đồng thuê DHCP.\n– ping: kiểm tra kết nối mạng ở tầng IP; nslookup: tra cứu phân giải tên miền DNS.\n– Nếu máy khách Windows bật tự động nhận IP nhưng không tìm thấy máy chủ DHCP trên mạng, máy sẽ không nhận được IP hợp lệ từ DHCP (trong Windows thực tế sẽ tự gán dải địa chỉ APIPA 169.254.0.0 để dùng tạm nội bộ).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Xem tình trạng thuê bao DHCP: ipconfig/all\n▪ Hủy ngay hợp đồng thuê IP: ipconfig/release\n▪ Xin gia hạn / nhận lại IP mới: ipconfig/renew"
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "Windows 指令",
              "主要功能說明",
              "是否與 DHCP 租約操作直接相關"
            ],
            "rows": [
              [
                "ipconfig /all",
                "顯示詳細 TCP/IP 設定與 DHCP 租約使用情形（伺服器、租期起訖）",
                "是（檢視完整租約資訊）"
              ],
              [
                "ipconfig /release",
                "立即取消並釋放目前向 DHCP 伺服器租用的 IP 位址",
                "是（取消／釋放租約）"
              ],
              [
                "ipconfig /renew",
                "主動向 DHCP 伺服器要求重新取得或更新 IP 位址租約",
                "是（更新／續約）"
              ],
              [
                "ipconfig",
                "僅顯示基本 IP 位址、子網路遮罩與預設閘道",
                "否（資訊不完整，無法看租約期限）"
              ],
              [
                "ipconfig /flushdns",
                "清除本機 DNS 解析器快取紀錄",
                "否（屬 DNS 快取管理）"
              ],
              [
                "ping / nslookup",
                "ping 測試網路連線狀態；nslookup 查詢 DNS 解析結果",
                "否（屬連線與名稱查詢診斷）"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Lệnh Windows CLI",
              "Chức năng chính",
              "Liên quan trực tiếp tới quản lý thuê bao DHCP"
            ],
            "rows": [
              [
                "ipconfig /all",
                "Hiển thị chi tiết cấu hình mạng và thông tin thuê IP (DHCP Server, hạn thuê)",
                "Có (xem đầy đủ tình trạng thuê)"
              ],
              [
                "ipconfig /release",
                "Hủy bỏ và giải phóng ngay địa chỉ IP đang thuê từ DHCP",
                "Có (hủy hợp đồng thuê ngay lập tức)"
              ],
              [
                "ipconfig /renew",
                "Gửi yêu cầu cấp mới hoặc gia hạn hợp đồng thuê IP",
                "Có (gia hạn / xin cấp lại IP)"
              ],
              [
                "ipconfig",
                "Chỉ hiển thị IP, Subnet Mask và Default Gateway cơ bản",
                "Không đủ (không thấy thông tin Lease Time)"
              ],
              [
                "ipconfig /flushdns",
                "Xóa bộ nhớ đệm phân giải tên miền DNS (DNS Cache)",
                "Không (quản lý DNS Cache)"
              ],
              [
                "ping / nslookup",
                "ping kiểm tra thông mạch mạng; nslookup truy vấn bản ghi DNS",
                "Không (công cụ chẩn đoán kết nối & DNS)"
              ]
            ]
          }
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "net-ch13-q001",
      "chapter": "ch13",
      "no": 1,
      "question": {
        "zh": "DHCP 伺服器所管理的 IP 位址範圍，在 Windows Server 稱為？",
        "vi": "DHCP 伺服器所管理的 IP 位址範圍，在 Windows Server 稱為？"
      },
      "options": [
        {
          "key": "A",
          "zh": "區域（Zone）",
          "vi": "區域（Zone）"
        },
        {
          "key": "B",
          "zh": "網域（Domain）",
          "vi": "網域（Domain）"
        },
        {
          "key": "C",
          "zh": "領域（Scope）",
          "vi": "領域（Scope）"
        },
        {
          "key": "D",
          "zh": "區段（Segment）",
          "vi": "區段（Segment）"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "區域（Zone）là thuật ngữ dùng trong máy chủ DNS (DNS Zone) để quản lý không gian tên miền, không phải phạm vi IP của DHCP.",
          "vi": "區域（Zone）là thuật ngữ dùng trong máy chủ DNS (DNS Zone) để quản lý không gian tên miền, không phải phạm vi IP của DHCP."
        },
        "B": {
          "zh": "網域（Domain）dùng để chỉ tên miền DNS hoặc miền quản trị Active Directory Domain, không phải dải IP DHCP.",
          "vi": "網域（Domain）dùng để chỉ tên miền DNS hoặc miền quản trị Active Directory Domain, không phải dải IP DHCP."
        },
        "C": {
          "zh": "Theo giáo trình mục 13-2 (trang 260), trong máy chủ DHCP của Windows Server, phạm vi/dải địa chỉ IP được quản lý gọi là「領域」(Scope), đôi khi được nhấn mạnh là「DHCP 領域」(DHCP Scope).",
          "vi": "Theo giáo trình mục 13-2 (trang 260), trong máy chủ DHCP của Windows Server, phạm vi/dải địa chỉ IP được quản lý gọi là「領域」(Scope), đôi khi được nhấn mạnh là「DHCP 領域」(DHCP Scope)."
        },
        "D": {
          "zh": "區段（Segment）thường chỉ phân đoạn mạng vật lý hoặc đơn vị dữ liệu tầng giao vận (TCP Segment), không phải tên gọi phạm vi DHCP trong Windows Server.",
          "vi": "區段（Segment）thường chỉ phân đoạn mạng vật lý hoặc đơn vị dữ liệu tầng giao vận (TCP Segment), không phải tên gọi phạm vi DHCP trong Windows Server."
        }
      },
      "tip": {
        "zh": "Nhớ thuật ngữ Windows Server: DHCP dùng Scope (領域), còn DNS mới dùng Zone (區域).",
        "vi": "Nhớ thuật ngữ Windows Server: DHCP dùng Scope (領域), còn DNS mới dùng Zone (區域)."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 7: DHCP 伺服器架設、領域與子網域管理原則 (Scope, Exclusion & Deployment).",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 7: DHCP 伺服器架設、領域與子網域管理原則 (Scope, Exclusion & Deployment)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q002",
      "chapter": "ch13",
      "no": 2,
      "question": {
        "zh": "下列哪種裝置不適合透過 DHCP 取得 IP 位址？",
        "vi": "下列哪種裝置不適合透過 DHCP 取得 IP 位址？"
      },
      "options": [
        {
          "key": "A",
          "zh": "用戶端",
          "vi": "用戶端"
        },
        {
          "key": "B",
          "zh": "伺服器",
          "vi": "伺服器"
        },
        {
          "key": "C",
          "zh": "平板電腦",
          "vi": "平板電腦"
        },
        {
          "key": "D",
          "zh": "手機",
          "vi": "手機"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "用戶端（Client）là đối tượng chính được thiết kế để nhận IP động từ DHCP nhằm giảm công sức cấu hình.",
          "vi": "用戶端（Client）là đối tượng chính được thiết kế để nhận IP động từ DHCP nhằm giảm công sức cấu hình."
        },
        "B": {
          "zh": "Máy chủ（伺服器 – Server）là nơi cung cấp dịch vụ mạng cho các thiết bị khác truy cập nên cần địa chỉ IP cố định（靜態 IP 位址 – Static IP）để máy khách hoặc DNS luôn tìm thấy ổn định; ngay cả trong hướng dẫn cài đặt DHCP Server trên Windows Server (hình 13-5 trang 261) cũng yêu cầu máy chủ phải có ít nhất một IP tĩnh.",
          "vi": "Máy chủ（伺服器 – Server）là nơi cung cấp dịch vụ mạng cho các thiết bị khác truy cập nên cần địa chỉ IP cố định（靜態 IP 位址 – Static IP）để máy khách hoặc DNS luôn tìm thấy ổn định; ngay cả trong hướng dẫn cài đặt DHCP Server trên Windows Server (hình 13-5 trang 261) cũng yêu cầu máy chủ phải có ít nhất một IP tĩnh."
        },
        "C": {
          "zh": "平板電腦（Tablet）thường xuyên di chuyển giữa các mạng Wi-Fi khác nhau nên rất phù hợp nhận IP tự động qua DHCP.",
          "vi": "平板電腦（Tablet）thường xuyên di chuyển giữa các mạng Wi-Fi khác nhau nên rất phù hợp nhận IP tự động qua DHCP."
        },
        "D": {
          "zh": "手機（Smartphone）tương tự máy tính bảng, kết nối linh hoạt nhiều mạng nên luôn dùng DHCP để tự động lấy IP.",
          "vi": "手機（Smartphone）tương tự máy tính bảng, kết nối linh hoạt nhiều mạng nên luôn dùng DHCP để tự động lấy IP."
        }
      },
      "tip": {
        "zh": "Nguyên tắc chung: thiết bị phục vụ (Server) dùng IP tĩnh; thiết bị đầu cuối tiêu dùng (Client, Tablet, Phone) dùng DHCP.",
        "vi": "Nguyên tắc chung: thiết bị phục vụ (Server) dùng IP tĩnh; thiết bị đầu cuối tiêu dùng (Client, Tablet, Phone) dùng DHCP."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 1: Nguyên lý cơ bản của DHCP và Thời hạn thuê IP.",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 1: Nguyên lý cơ bản của DHCP và Thời hạn thuê IP."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q003",
      "chapter": "ch13",
      "no": 3,
      "question": {
        "zh": "在 Windows 執行以下那個指令可立即取消租約？",
        "vi": "在 Windows 執行以下那個指令可立即取消租約？"
      },
      "options": [
        {
          "key": "A",
          "zh": "ipconfig/renew",
          "vi": "ipconfig/renew"
        },
        {
          "key": "B",
          "zh": "ipconfig/flushdns",
          "vi": "ipconfig/flushdns"
        },
        {
          "key": "C",
          "zh": "ipconfig/release",
          "vi": "ipconfig/release"
        },
        {
          "key": "D",
          "zh": "ipconfig/all",
          "vi": "ipconfig/all"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "ipconfig/renew dùng để yêu cầu cấp mới hoặc gia hạn（更新/續約）địa chỉ IP từ máy chủ DHCP, không phải hủy bỏ租約.",
          "vi": "ipconfig/renew dùng để yêu cầu cấp mới hoặc gia hạn（更新/續約）địa chỉ IP từ máy chủ DHCP, không phải hủy bỏ租約."
        },
        "B": {
          "zh": "ipconfig/flushdns dùng để xóa bộ nhớ đệm phân giải tên miền DNS（DNS 快取）, không tác động đến hợp đồng thuê DHCP.",
          "vi": "ipconfig/flushdns dùng để xóa bộ nhớ đệm phân giải tên miền DNS（DNS 快取）, không tác động đến hợp đồng thuê DHCP."
        },
        "C": {
          "zh": "Trong Windows, lệnh ipconfig/release (hay ipconfig /release) thực hiện giải phóng（釋放）và hủy bỏ ngay lập tức hợp đồng thuê địa chỉ IP（租約）hiện tại với máy chủ DHCP (cũng được đề cập ở câu hỏi thực hành số 4 trang 264).",
          "vi": "Trong Windows, lệnh ipconfig/release (hay ipconfig /release) thực hiện giải phóng（釋放）và hủy bỏ ngay lập tức hợp đồng thuê địa chỉ IP（租約）hiện tại với máy chủ DHCP (cũng được đề cập ở câu hỏi thực hành số 4 trang 264)."
        },
        "D": {
          "zh": "ipconfig/all chỉ hiển thị toàn bộ thông tin cấu hình TCP/IP và trạng thái thuê IP chứ không thay đổi hay hủy租約.",
          "vi": "ipconfig/all chỉ hiển thị toàn bộ thông tin cấu hình TCP/IP và trạng thái thuê IP chứ không thay đổi hay hủy租約."
        }
      },
      "tip": {
        "zh": "Phân biệt nhanh cặp lệnh DHCP: release = trả/hủy thuê (thu hồi), renew = xin mới/gia hạn.",
        "vi": "Phân biệt nhanh cặp lệnh DHCP: release = trả/hủy thuê (thu hồi), renew = xin mới/gia hạn."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 8: Lệnh kiểm tra và quản lý thuê bao DHCP trên Windows (ipconfig Commands).",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 8: Lệnh kiểm tra và quản lý thuê bao DHCP trên Windows (ipconfig Commands)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q004",
      "chapter": "ch13",
      "no": 4,
      "question": {
        "zh": "當 DHCP 用戶端與 DHCP 伺服器被甚麼裝置隔開時，DHCP Relay Agent 即可派上用場？",
        "vi": "當 DHCP 用戶端與 DHCP 伺服器被甚麼裝置隔開時，DHCP Relay Agent 即可派上用場？"
      },
      "options": [
        {
          "key": "A",
          "zh": "橋接器 (Bridge)",
          "vi": "橋接器 (Bridge)"
        },
        {
          "key": "B",
          "zh": "交換器 (Switch)",
          "vi": "交換器 (Switch)"
        },
        {
          "key": "C",
          "zh": "集線器 (Hub)",
          "vi": "集線器 (Hub)"
        },
        {
          "key": "D",
          "zh": "路由器 (Router)",
          "vi": "路由器 (Router)"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "橋接器 (Bridge) hoạt động ở tầng liên kết dữ liệu（Data Link Layer）và vẫn chuyển tiếp các khung quảng bá trong cùng miền quảng bá.",
          "vi": "橋接器 (Bridge) hoạt động ở tầng liên kết dữ liệu（Data Link Layer）và vẫn chuyển tiếp các khung quảng bá trong cùng miền quảng bá."
        },
        "B": {
          "zh": "交換器 (Switch) hoạt động ở tầng 2, tự động đẩy gói tin quảng bá ra tất cả các cổng trong cùng VLAN/mạng con nên không chặn DHCPDiscover.",
          "vi": "交換器 (Switch) hoạt động ở tầng 2, tự động đẩy gói tin quảng bá ra tất cả các cổng trong cùng VLAN/mạng con nên không chặn DHCPDiscover."
        },
        "C": {
          "zh": "集線器 (Hub) là thiết bị tầng vật lý（Physical Layer）, khuếch đại và truyền mọi tín hiệu tới tất cả các cổng nên không bao giờ chặn gói quảng bá.",
          "vi": "集線器 (Hub) là thiết bị tầng vật lý（Physical Layer）, khuếch đại và truyền mọi tín hiệu tới tất cả các cổng nên không bao giờ chặn gói quảng bá."
        },
        "D": {
          "zh": "Theo mục「DHCP Relay Agent 的用途」(trang 258), bộ định tuyến（路由器 – Router）ngăn chặn các gói tin quảng bá（廣播封包 – Broadcast）. Khi máy khách DHCP và máy chủ DHCP nằm ở hai mạng cục bộ ở hai bên Router, cần dùng DHCP Relay Agent để chuyển gói quảng bá thành gói đơn hướng（Unicast）đi qua Router.",
          "vi": "Theo mục「DHCP Relay Agent 的用途」(trang 258), bộ định tuyến（路由器 – Router）ngăn chặn các gói tin quảng bá（廣播封包 – Broadcast）. Khi máy khách DHCP và máy chủ DHCP nằm ở hai mạng cục bộ ở hai bên Router, cần dùng DHCP Relay Agent để chuyển gói quảng bá thành gói đơn hướng（Unicast）đi qua Router."
        }
      },
      "tip": {
        "zh": "Cứ thấy 'chặn gói quảng bá (Broadcast)' hoặc 'cần Relay Agent' thì đáp án luôn là Router (路由器).",
        "vi": "Cứ thấy 'chặn gói quảng bá (Broadcast)' hoặc 'cần Relay Agent' thì đáp án luôn là Router (路由器)."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 5: Tác nhân chuyển tiếp DHCP Relay Agent.",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 5: Tác nhân chuyển tiếp DHCP Relay Agent."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q005",
      "chapter": "ch13",
      "no": 5,
      "question": {
        "zh": "DHCP 伺服器無法提供以下哪種設定？",
        "vi": "DHCP 伺服器無法提供以下哪種設定？"
      },
      "options": [
        {
          "key": "A",
          "zh": "IP 位址",
          "vi": "IP 位址"
        },
        {
          "key": "B",
          "zh": "子網路遮罩",
          "vi": "子網路遮罩"
        },
        {
          "key": "C",
          "zh": "DNS 伺服器位址",
          "vi": "DNS 伺服器位址"
        },
        {
          "key": "D",
          "zh": "檔案的存取權限",
          "vi": "檔案的存取權限"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "IP 位址（IP Address）là thông số cơ bản nhất mà máy chủ DHCP cấp phát cho máy khách.",
          "vi": "IP 位址（IP Address）là thông số cơ bản nhất mà máy chủ DHCP cấp phát cho máy khách."
        },
        "B": {
          "zh": "子網路遮罩（Subnet Mask）là tham số TCP/IP bắt buộc đi kèm IP để xác định phần mạng và phần host, luôn được DHCP cấp cùng IP.",
          "vi": "子網路遮罩（Subnet Mask）là tham số TCP/IP bắt buộc đi kèm IP để xác định phần mạng và phần host, luôn được DHCP cấp cùng IP."
        },
        "C": {
          "zh": "DNS 伺服器位址（DNS Server Address）là một trong các tùy chọn DHCP phổ biến (như nêu ở mục 13-1-2 trang 256) giúp máy khách phân giải tên miền.",
          "vi": "DNS 伺服器位址（DNS Server Address）là một trong các tùy chọn DHCP phổ biến (như nêu ở mục 13-1-2 trang 256) giúp máy khách phân giải tên miền."
        },
        "D": {
          "zh": "DHCP chỉ cấp phát các tham số cấu hình mạng TCP/IP cho máy khách; còn quyền truy cập tập tin（檔案的存取權限 – File Access Permissions）thuộc về phân quyền của hệ điều hành, hệ thống tập tin (NTFS/ACL) hoặc máy chủ thư mục, hoàn toàn nằm ngoài phạm vi của DHCP.",
          "vi": "DHCP chỉ cấp phát các tham số cấu hình mạng TCP/IP cho máy khách; còn quyền truy cập tập tin（檔案的存取權限 – File Access Permissions）thuộc về phân quyền của hệ điều hành, hệ thống tập tin (NTFS/ACL) hoặc máy chủ thư mục, hoàn toàn nằm ngoài phạm vi của DHCP."
        }
      },
      "tip": {
        "zh": "DHCP chỉ cấu hình tham số mạng (IP, Subnet Mask, Gateway, DNS...), không can thiệp phần cứng (MAC) hay phân quyền tập tin.",
        "vi": "DHCP chỉ cấu hình tham số mạng (IP, Subnet Mask, Gateway, DNS...), không can thiệp phần cứng (MAC) hay phân quyền tập tin."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 1: Nguyên lý cơ bản của DHCP và Thời hạn thuê IP.",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 1: Nguyên lý cơ bản của DHCP và Thời hạn thuê IP."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q006",
      "chapter": "ch13",
      "no": 6,
      "question": {
        "zh": "下列敘述何者不正確？",
        "vi": "下列敘述何者不正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "DHCP 用戶端利用 DHCPDiscover 封包來找尋 DHCP 伺服器。",
          "vi": "DHCP 用戶端利用 DHCPDiscover 封包來找尋 DHCP 伺服器。"
        },
        {
          "key": "B",
          "zh": "DHCP 伺服器利用 DHCPOffer 封包提供可租用的 IP 位址給 DHCP 用戶端。",
          "vi": "DHCP 伺服器利用 DHCPOffer 封包提供可租用的 IP 位址給 DHCP 用戶端。"
        },
        {
          "key": "C",
          "zh": "DHCP 用戶端利用 DHCPRequest 封包來要求確認租約。",
          "vi": "DHCP 用戶端利用 DHCPRequest 封包來要求確認租約。"
        },
        {
          "key": "D",
          "zh": "DHCP 伺服器利用 DHCPAck 封包撤銷 DHCP 用戶端的租約。",
          "vi": "DHCP 伺服器利用 DHCPAck 封包撤銷 DHCP 用戶端的租約。"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng theo bước 1 (trang 258): máy khách phát quảng bá gói DHCPDiscover（尋找）để tìm máy chủ DHCP.",
          "vi": "Đúng theo bước 1 (trang 258): máy khách phát quảng bá gói DHCPDiscover（尋找）để tìm máy chủ DHCP."
        },
        "B": {
          "zh": "Đúng theo bước 2 (trang 258): máy chủ dùng gói DHCPOffer（提議）để đề xuất địa chỉ IP khả dụng cho máy khách.",
          "vi": "Đúng theo bước 2 (trang 258): máy chủ dùng gói DHCPOffer（提議）để đề xuất địa chỉ IP khả dụng cho máy khách."
        },
        "C": {
          "zh": "Đúng theo bước 3 (trang 259): máy khách phát quảng bá gói DHCPRequest（要求）để xác nhận thuê IP với máy chủ đã chọn.",
          "vi": "Đúng theo bước 3 (trang 259): máy khách phát quảng bá gói DHCPRequest（要求）để xác nhận thuê IP với máy chủ đã chọn."
        },
        "D": {
          "zh": "Phát biểu D sai vì theo mục 13-2 bước 4 (trang 259), DHCPAck（承認 – Acknowledgment）là gói tin máy chủ DHCP gửi để ĐỒNG Ý（同意）cho thuê IP và cho phép máy khách bắt đầu sử dụng cấu hình TCP/IP, hoàn toàn không phải để thu hồi/hủy bỏ（撤銷）hợp đồng thuê.",
          "vi": "Phát biểu D sai vì theo mục 13-2 bước 4 (trang 259), DHCPAck（承認 – Acknowledgment）là gói tin máy chủ DHCP gửi để ĐỒNG Ý（同意）cho thuê IP và cho phép máy khách bắt đầu sử dụng cấu hình TCP/IP, hoàn toàn không phải để thu hồi/hủy bỏ（撤銷）hợp đồng thuê."
        }
      },
      "tip": {
        "zh": "Đọc kỹ động từ: Ack = Acknowledgment (chấp thuận/đồng ý), trái nghĩa hoàn toàn với 撤銷 (thu hồi/hủy).",
        "vi": "Đọc kỹ động từ: Ack = Acknowledgment (chấp thuận/đồng ý), trái nghĩa hoàn toàn với 撤銷 (thu hồi/hủy)."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 3: Quy trình 4 giai đoạn hoạt động của DHCP (DORA Process).",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 3: Quy trình 4 giai đoạn hoạt động của DHCP (DORA Process)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q007",
      "chapter": "ch13",
      "no": 7,
      "question": {
        "zh": "DHCP Relay Agent 將用戶端的要求轉給 DHCP 伺服器時，是用何種方式傳送？",
        "vi": "DHCP Relay Agent 將用戶端的要求轉給 DHCP 伺服器時，是用何種方式傳送？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Unicast",
          "vi": "Unicast"
        },
        {
          "key": "B",
          "zh": "Multicast",
          "vi": "Multicast"
        },
        {
          "key": "C",
          "zh": "Anycast",
          "vi": "Anycast"
        },
        {
          "key": "D",
          "zh": "Broadcast",
          "vi": "Broadcast"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo trang 258, khi Relay Agent nhận được gói tin quảng bá DHCPDiscover hoặc DHCPRequest trong LAN, nó sẽ sửa địa chỉ đích thành địa chỉ IP của máy chủ DHCP ở phía bên kia bộ định tuyến và gửi đi dưới dạng gói tin truyền đơn hướng（單點傳送 – Unicast）để vượt qua Router.",
          "vi": "Theo trang 258, khi Relay Agent nhận được gói tin quảng bá DHCPDiscover hoặc DHCPRequest trong LAN, nó sẽ sửa địa chỉ đích thành địa chỉ IP của máy chủ DHCP ở phía bên kia bộ định tuyến và gửi đi dưới dạng gói tin truyền đơn hướng（單點傳送 – Unicast）để vượt qua Router."
        },
        "B": {
          "zh": "Multicast（群播）truyền tới một nhóm địa chỉ đăng ký trước, không phải cơ chế đổi địa chỉ đích thành IP cụ thể của máy chủ DHCP mà giáo trình mô tả.",
          "vi": "Multicast（群播）truyền tới một nhóm địa chỉ đăng ký trước, không phải cơ chế đổi địa chỉ đích thành IP cụ thể của máy chủ DHCP mà giáo trình mô tả."
        },
        "C": {
          "zh": "Anycast（任播）gửi tới nút gần nhất dùng chung một địa chỉ IP, không dùng trong cơ chế chuyển tiếp Relay Agent tiêu chuẩn.",
          "vi": "Anycast（任播）gửi tới nút gần nhất dùng chung một địa chỉ IP, không dùng trong cơ chế chuyển tiếp Relay Agent tiêu chuẩn."
        },
        "D": {
          "zh": "Broadcast（廣播）là phương thức ban đầu từ máy khách gửi ra LAN; nếu Relay Agent vẫn giữ nguyên Broadcast thì gói tin sẽ tiếp tục bị Router chặn lại.",
          "vi": "Broadcast（廣播）là phương thức ban đầu từ máy khách gửi ra LAN; nếu Relay Agent vẫn giữ nguyên Broadcast thì gói tin sẽ tiếp tục bị Router chặn lại."
        }
      },
      "tip": {
        "zh": "Relay Agent chuyển Broadcast từ Client → thành Unicast để xuyên qua Router tới DHCP Server.",
        "vi": "Relay Agent chuyển Broadcast từ Client → thành Unicast để xuyên qua Router tới DHCP Server."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 5: Tác nhân chuyển tiếp DHCP Relay Agent.",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 5: Tác nhân chuyển tiếp DHCP Relay Agent."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q008",
      "chapter": "ch13",
      "no": 8,
      "question": {
        "zh": "用戶端收到 DHCP 伺服器發出的 DHCPOffer 封包後，通常會先以什麼協定檢查伺服器要出租的 IP 位址是否已被使用？",
        "vi": "用戶端收到 DHCP 伺服器發出的 DHCPOffer 封包後，通常會先以什麼協定檢查伺服器要出租的 IP 位址是否已被使用？"
      },
      "options": [
        {
          "key": "A",
          "zh": "ARP",
          "vi": "ARP"
        },
        {
          "key": "B",
          "zh": "UDP",
          "vi": "UDP"
        },
        {
          "key": "C",
          "zh": "TCP",
          "vi": "TCP"
        },
        {
          "key": "D",
          "zh": "DNS",
          "vi": "DNS"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 13-2 bước 3 (trang 259), khi máy khách nhận được địa chỉ IP được đề nghị trong gói DHCPOffer, máy khách thường dùng giao thức ARP（Address Resolution Protocol）để kiểm tra xem IP đó đã có người khác (ví dụ đặt IP tĩnh thủ công) chiếm dụng hay chưa; nếu trùng sẽ gửi DHCPDecline.",
          "vi": "Theo mục 13-2 bước 3 (trang 259), khi máy khách nhận được địa chỉ IP được đề nghị trong gói DHCPOffer, máy khách thường dùng giao thức ARP（Address Resolution Protocol）để kiểm tra xem IP đó đã có người khác (ví dụ đặt IP tĩnh thủ công) chiếm dụng hay chưa; nếu trùng sẽ gửi DHCPDecline."
        },
        "B": {
          "zh": "UDP（User Datagram Protocol）là giao thức tầng giao vận dùng để đóng gói bản thân các gói tin DHCP, không phải giao thức dò trùng địa chỉ IP trên LAN.",
          "vi": "UDP（User Datagram Protocol）là giao thức tầng giao vận dùng để đóng gói bản thân các gói tin DHCP, không phải giao thức dò trùng địa chỉ IP trên LAN."
        },
        "C": {
          "zh": "TCP（Transmission Control Protocol）là giao thức truyền tin tin cậy hướng kết nối, không được DHCP sử dụng và không dùng để kiểm tra trùng IP tầng LAN.",
          "vi": "TCP（Transmission Control Protocol）là giao thức truyền tin tin cậy hướng kết nối, không được DHCP sử dụng và không dùng để kiểm tra trùng IP tầng LAN."
        },
        "D": {
          "zh": "DNS（Domain Name System）dùng để phân giải giữa tên miền và địa chỉ IP, không thực hiện kiểm tra xung đột IP trong mạng cục bộ.",
          "vi": "DNS（Domain Name System）dùng để phân giải giữa tên miền và địa chỉ IP, không thực hiện kiểm tra xung đột IP trong mạng cục bộ."
        }
      },
      "tip": {
        "zh": "Kiểm tra trùng IP trong LAN trước khi nhận IP (Gratuitous ARP) luôn dùng giao thức ARP.",
        "vi": "Kiểm tra trùng IP trong LAN trước khi nhận IP (Gratuitous ARP) luôn dùng giao thức ARP."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 3: Quy trình 4 giai đoạn hoạt động của DHCP và kiểm tra ARP.",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 3: Quy trình 4 giai đoạn hoạt động của DHCP và kiểm tra ARP."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q009",
      "chapter": "ch13",
      "no": 9,
      "question": {
        "zh": "如果 DHCP 用戶端不接受 DHCP 封包所提供的 IP，會發出哪一種封包？",
        "vi": "如果 DHCP 用戶端不接受 DHCP 封包所提供的 IP，會發出哪一種封包？"
      },
      "options": [
        {
          "key": "A",
          "zh": "DHCPAck",
          "vi": "DHCPAck"
        },
        {
          "key": "B",
          "zh": "DHCPDeny",
          "vi": "DHCPDeny"
        },
        {
          "key": "C",
          "zh": "DHCPNack",
          "vi": "DHCPNack"
        },
        {
          "key": "D",
          "zh": "DHCPDecline",
          "vi": "DHCPDecline"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "DHCPAck là gói tin do MÁY CHỦ gửi để ĐỒNG Ý cấp thuê IP cho máy khách ở bước 4.",
          "vi": "DHCPAck là gói tin do MÁY CHỦ gửi để ĐỒNG Ý cấp thuê IP cho máy khách ở bước 4."
        },
        "B": {
          "zh": "DHCPDeny là tên gọi nhiễu tự đặt trong đề thi, không tồn tại trong chuẩn gói tin DHCP.",
          "vi": "DHCPDeny là tên gọi nhiễu tự đặt trong đề thi, không tồn tại trong chuẩn gói tin DHCP."
        },
        "C": {
          "zh": "DHCPNack là gói tin do MÁY CHỦ DHCP gửi để từ chối yêu cầu DHCPRequest của máy khách ở bước 4, không phải do máy khách phát ra.",
          "vi": "DHCPNack là gói tin do MÁY CHỦ DHCP gửi để từ chối yêu cầu DHCPRequest của máy khách ở bước 4, không phải do máy khách phát ra."
        },
        "D": {
          "zh": "Theo mục 13-2 bước 3 và sơ đồ hình 13-3 (trang 257, 259), nếu máy khách DHCP không chấp nhận IP (hoặc tham số) do gói DHCPOffer cung cấp (thường do trùng IP), máy khách sẽ gửi quảng bá gói DHCPDecline（拒絕）rồi quay lại bước 1.",
          "vi": "Theo mục 13-2 bước 3 và sơ đồ hình 13-3 (trang 257, 259), nếu máy khách DHCP không chấp nhận IP (hoặc tham số) do gói DHCPOffer cung cấp (thường do trùng IP), máy khách sẽ gửi quảng bá gói DHCPDecline（拒絕）rồi quay lại bước 1."
        }
      },
      "tip": {
        "zh": "Phân biệt rõ chiều từ chối: Client từ chối dùng DHCPDecline; Server từ chối dùng DHCPNack.",
        "vi": "Phân biệt rõ chiều từ chối: Client từ chối dùng DHCPDecline; Server từ chối dùng DHCPNack."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 3: Quy trình 4 giai đoạn hoạt động của DHCP và các gói tin ngoại lệ.",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 3: Quy trình 4 giai đoạn hoạt động của DHCP và các gói tin ngoại lệ."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q010",
      "chapter": "ch13",
      "no": 10,
      "question": {
        "zh": "DHCP 用戶端預設在何時第一次更新租約？",
        "vi": "DHCP 用戶端預設在何時第一次更新租約？"
      },
      "options": [
        {
          "key": "A",
          "zh": "租約期限到期時",
          "vi": "租約期限到期時"
        },
        {
          "key": "B",
          "zh": "租約期限的 1/2",
          "vi": "租約期限的 1/2"
        },
        {
          "key": "C",
          "zh": "租約期限的 3/4",
          "vi": "租約期限的 3/4"
        },
        {
          "key": "D",
          "zh": "租約期限的 7/8",
          "vi": "租約期限的 7/8"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Khi租約期限到期時 (hết hạn hoàn toàn), máy khách không còn được phép sử dụng IP đó nữa, quá muộn để bắt đầu gia hạn lần đầu.",
          "vi": "Khi租約期限到期時 (hết hạn hoàn toàn), máy khách không còn được phép sử dụng IP đó nữa, quá muộn để bắt đầu gia hạn lần đầu."
        },
        "B": {
          "zh": "Theo mục「更新租約」(trang 260) trích dẫn chuẩn RFC 2131, mỗi khi thời gian sử dụng vượt quá 1/2 (50%) và 7/8 (87.5%) thời hạn thuê（租約期限）, máy khách phải gửi gói DHCPRequest để xin gia hạn; do đó lần gia hạn ĐẦU TIÊN（第一次）diễn ra ở mốc 1/2 (50%).",
          "vi": "Theo mục「更新租約」(trang 260) trích dẫn chuẩn RFC 2131, mỗi khi thời gian sử dụng vượt quá 1/2 (50%) và 7/8 (87.5%) thời hạn thuê（租約期限）, máy khách phải gửi gói DHCPRequest để xin gia hạn; do đó lần gia hạn ĐẦU TIÊN（第一次）diễn ra ở mốc 1/2 (50%)."
        },
        "C": {
          "zh": "3/4 (75%) không phải là mốc quy định trong chuẩn RFC 2131.",
          "vi": "3/4 (75%) không phải là mốc quy định trong chuẩn RFC 2131."
        },
        "D": {
          "zh": "7/8 (87.5%) là mốc gia hạn LẦN THỨ HAI (T2) nếu lần gia hạn ở mốc 1/2 bị thất bại, không phải lần đầu tiên.",
          "vi": "7/8 (87.5%) là mốc gia hạn LẦN THỨ HAI (T2) nếu lần gia hạn ở mốc 1/2 bị thất bại, không phải lần đầu tiên."
        }
      },
      "tip": {
        "zh": "Hai mốc RFC 2131 phải thuộc lòng: lần 1 (T1) = 1/2 (50%), lần 2 (T2) = 7/8 (87.5%).",
        "vi": "Hai mốc RFC 2131 phải thuộc lòng: lần 1 (T1) = 1/2 (50%), lần 2 (T2) = 7/8 (87.5%)."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 6: Cơ chế gia hạn hợp đồng thuê IP (Lease Renewal & Rebinding).",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 6: Cơ chế gia hạn hợp đồng thuê IP (Lease Renewal & Rebinding)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q011",
      "chapter": "ch13",
      "no": 11,
      "question": {
        "zh": "若 DHCP 伺服器拒絕用戶端申請租用 IP 的 DHCPRequest 封包，會發出哪一種封包？",
        "vi": "若 DHCP 伺服器拒絕用戶端申請租用 IP 的 DHCPRequest 封包，會發出哪一種封包？"
      },
      "options": [
        {
          "key": "A",
          "zh": "DHCPAck",
          "vi": "DHCPAck"
        },
        {
          "key": "B",
          "zh": "DHCPDeny",
          "vi": "DHCPDeny"
        },
        {
          "key": "C",
          "zh": "DHCPNack",
          "vi": "DHCPNack"
        },
        {
          "key": "D",
          "zh": "DHCPDecline",
          "vi": "DHCPDecline"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "DHCPAck dùng khi máy chủ ĐỒNG Ý yêu cầu thuê IP của máy khách.",
          "vi": "DHCPAck dùng khi máy chủ ĐỒNG Ý yêu cầu thuê IP của máy khách."
        },
        "B": {
          "zh": "DHCPDeny không phải tên gói tin hợp lệ trong giao thức DHCP.",
          "vi": "DHCPDeny không phải tên gói tin hợp lệ trong giao thức DHCP."
        },
        "C": {
          "zh": "Theo mục 13-2 bước 4 (trang 259), nếu máy chủ DHCP không thể đáp ứng thông tin máy khách yêu cầu trong gói DHCPRequest (như IP đã bị chiếm hoặc không cấp được thời hạn thuê yêu cầu), máy chủ sẽ phát gói DHCPNack（拒絕承認）.",
          "vi": "Theo mục 13-2 bước 4 (trang 259), nếu máy chủ DHCP không thể đáp ứng thông tin máy khách yêu cầu trong gói DHCPRequest (như IP đã bị chiếm hoặc không cấp được thời hạn thuê yêu cầu), máy chủ sẽ phát gói DHCPNack（拒絕承認）."
        },
        "D": {
          "zh": "DHCPDecline là gói tin do MÁY KHÁCH gửi khi không chấp nhận DHCPOffer của máy chủ, không phải do máy chủ gửi.",
          "vi": "DHCPDecline là gói tin do MÁY KHÁCH gửi khi không chấp nhận DHCPOffer của máy chủ, không phải do máy chủ gửi."
        }
      },
      "tip": {
        "zh": "Nhớ mẹo: Nack = Negative Acknowledgment (máy chủ không chấp thuận yêu cầu DHCPRequest).",
        "vi": "Nhớ mẹo: Nack = Negative Acknowledgment (máy chủ không chấp thuận yêu cầu DHCPRequest)."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 3: Quy trình 4 giai đoạn hoạt động của DHCP và các gói tin ngoại lệ.",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 3: Quy trình 4 giai đoạn hoạt động của DHCP và các gói tin ngoại lệ."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q012",
      "chapter": "ch13",
      "no": 12,
      "question": {
        "zh": "下列何者無法由 DHCP 伺服器設定？",
        "vi": "下列何者無法由 DHCP 伺服器設定？"
      },
      "options": [
        {
          "key": "A",
          "zh": "IP 位址",
          "vi": "IP 位址"
        },
        {
          "key": "B",
          "zh": "MAC 位址",
          "vi": "MAC 位址"
        },
        {
          "key": "C",
          "zh": "DNS 伺服器位址",
          "vi": "DNS 伺服器位址"
        },
        {
          "key": "D",
          "zh": "預設閘道位址",
          "vi": "預設閘道位址"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "IP 位址（IP Address）là nhiệm vụ chính của máy chủ DHCP khi cấp phát cho máy khách.",
          "vi": "IP 位址（IP Address）là nhiệm vụ chính của máy chủ DHCP khi cấp phát cho máy khách."
        },
        "B": {
          "zh": "MAC 位址（Media Access Control Address）là địa chỉ vật lý tầng liên kết dữ liệu（Data Link Layer）được nhà sản xuất ghi cố định trên card mạng (NIC), không phải tham số tầng mạng/TCP-IP nên máy chủ DHCP không thể thiết lập hoặc cấp phát được.",
          "vi": "MAC 位址（Media Access Control Address）là địa chỉ vật lý tầng liên kết dữ liệu（Data Link Layer）được nhà sản xuất ghi cố định trên card mạng (NIC), không phải tham số tầng mạng/TCP-IP nên máy chủ DHCP không thể thiết lập hoặc cấp phát được."
        },
        "C": {
          "zh": "DNS 伺服器位址（DNS Server Address）được máy chủ DHCP cấp kèm theo IP (đã nêu ở mục 13-1-2 trang 256).",
          "vi": "DNS 伺服器位址（DNS Server Address）được máy chủ DHCP cấp kèm theo IP (đã nêu ở mục 13-1-2 trang 256)."
        },
        "D": {
          "zh": "預設閘道位址（Default Gateway Address）cũng là tham số TCP/IP tiêu chuẩn do máy chủ DHCP chỉ định cho máy khách.",
          "vi": "預設閘道位址（Default Gateway Address）cũng là tham số TCP/IP tiêu chuẩn do máy chủ DHCP chỉ định cho máy khách."
        }
      },
      "tip": {
        "zh": "DHCP chỉ cấp tham số phần mềm TCP/IP (IP, Mask, Gateway, DNS), không đổi được địa chỉ phần cứng MAC.",
        "vi": "DHCP chỉ cấp tham số phần mềm TCP/IP (IP, Mask, Gateway, DNS), không đổi được địa chỉ phần cứng MAC."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 1: Nguyên lý cơ bản của DHCP và Thời hạn thuê IP.",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 1: Nguyên lý cơ bản của DHCP và Thời hạn thuê IP."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q013",
      "chapter": "ch13",
      "no": 13,
      "question": {
        "zh": "DHCP 用戶端得到 IP 位址後可以使用多久？",
        "vi": "DHCP 用戶端得到 IP 位址後可以使用多久？"
      },
      "options": [
        {
          "key": "A",
          "zh": "根據 lease time 設定",
          "vi": "根據 lease time 設定"
        },
        {
          "key": "B",
          "zh": "一週",
          "vi": "一週"
        },
        {
          "key": "C",
          "zh": "一個月",
          "vi": "一個月"
        },
        {
          "key": "D",
          "zh": "直到關機",
          "vi": "直到關機"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 13-1-1 (trang 256), mỗi địa chỉ IP cấp cho máy khách DHCP đều có thời hạn sử dụng gọi là thời hạn thuê（租約期限 – Lease Time）, và độ dài thời hạn này phụ thuộc vào thiết lập trên từng máy chủ DHCP.",
          "vi": "Theo mục 13-1-1 (trang 256), mỗi địa chỉ IP cấp cho máy khách DHCP đều có thời hạn sử dụng gọi là thời hạn thuê（租約期限 – Lease Time）, và độ dài thời hạn này phụ thuộc vào thiết lập trên từng máy chủ DHCP."
        },
        "B": {
          "zh": "Một tuần（一週 / 7 ngày）không phải thời hạn cố định áp dụng cho mọi máy chủ DHCP (ví dụ Windows Server mặc định 8 ngày).",
          "vi": "Một tuần（一週 / 7 ngày）không phải thời hạn cố định áp dụng cho mọi máy chủ DHCP (ví dụ Windows Server mặc định 8 ngày)."
        },
        "C": {
          "zh": "Một tháng（一個月）không phải quy định chung của DHCP; thời hạn thực tế tùy thuộc cấu hình lease time.",
          "vi": "Một tháng（一個月）không phải quy định chung của DHCP; thời hạn thực tế tùy thuộc cấu hình lease time."
        },
        "D": {
          "zh": "IP cấp qua DHCP có thể hết hạn ngay cả khi máy chưa tắt nếu không gia hạn kịp, và ngược lại khi tắt/bật lại vẫn có thể giữ nguyên IP nếu lease time chưa hết.",
          "vi": "IP cấp qua DHCP có thể hết hạn ngay cả khi máy chưa tắt nếu không gia hạn kịp, và ngược lại khi tắt/bật lại vẫn có thể giữ nguyên IP nếu lease time chưa hết."
        }
      },
      "tip": {
        "zh": "Thời gian sử dụng IP của DHCP Client luôn phụ thuộc vào thiết lập Lease Time trên server.",
        "vi": "Thời gian sử dụng IP của DHCP Client luôn phụ thuộc vào thiết lập Lease Time trên server."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 1: Nguyên lý cơ bản của DHCP và Thời hạn thuê IP.",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 1: Nguyên lý cơ bản của DHCP và Thời hạn thuê IP."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q014",
      "chapter": "ch13",
      "no": 14,
      "question": {
        "zh": "下列何者不是採用 DHCP 的優點？",
        "vi": "下列何者不是採用 DHCP 的優點？"
      },
      "options": [
        {
          "key": "A",
          "zh": "容易維護",
          "vi": "容易維護"
        },
        {
          "key": "B",
          "zh": "減少用戶端的設定",
          "vi": "減少用戶端的設定"
        },
        {
          "key": "C",
          "zh": "不易出錯",
          "vi": "不易出錯"
        },
        {
          "key": "D",
          "zh": "加快上網速度",
          "vi": "加快上網速度"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "容易維護（dễ bảo trì）là ưu điểm trực tiếp vì chỉ cần sửa tham số trên DHCP Server để mọi máy khách tự cập nhật.",
          "vi": "容易維護（dễ bảo trì）là ưu điểm trực tiếp vì chỉ cần sửa tham số trên DHCP Server để mọi máy khách tự cập nhật."
        },
        "B": {
          "zh": "減少用戶端的設定（giảm thao tác cài đặt phía máy khách）là ưu điểm trực tiếp nhờ chỉ cần chọn tự động nhận IP.",
          "vi": "減少用戶端的設定（giảm thao tác cài đặt phía máy khách）là ưu điểm trực tiếp nhờ chỉ cần chọn tự động nhận IP."
        },
        "C": {
          "zh": "不易出錯（ít xảy ra lỗi）là ưu điểm trực tiếp nhờ cơ sở dữ liệu thuê IP tránh cấp trùng và loại bỏ lỗi nhập tay.",
          "vi": "不易出錯（ít xảy ra lỗi）là ưu điểm trực tiếp nhờ cơ sở dữ liệu thuê IP tránh cấp trùng và loại bỏ lỗi nhập tay."
        },
        "D": {
          "zh": "Theo mục 13-1-2「採用 DHCP 服務的優點」(trang 256), bốn ưu điểm gồm: 不易出錯, 易於維護, 用戶端不需要繁瑣的設定, IP 位址可重複使用. DHCP chỉ tự động cấu hình thông số mạng, không làm tăng băng thông hay tốc độ truyền tải nên「加快上網速度」(tăng tốc độ lên mạng) KHÔNG phải ưu điểm của DHCP.",
          "vi": "Theo mục 13-1-2「採用 DHCP 服務的優點」(trang 256), bốn ưu điểm gồm: 不易出錯, 易於維護, 用戶端不需要繁瑣的設定, IP 位址可重複使用. DHCP chỉ tự động cấu hình thông số mạng, không làm tăng băng thông hay tốc độ truyền tải nên「加快上網速度」(tăng tốc độ lên mạng) KHÔNG phải ưu điểm của DHCP."
        }
      },
      "tip": {
        "zh": "DHCP giúp quản trị dễ dàng và tiết kiệm IP, không hề làm mạng chạy nhanh hơn.",
        "vi": "DHCP giúp quản trị dễ dàng và tiết kiệm IP, không hề làm mạng chạy nhanh hơn."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 2: Bốn ưu điểm khi triển khai dịch vụ DHCP.",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 2: Bốn ưu điểm khi triển khai dịch vụ DHCP."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q015",
      "chapter": "ch13",
      "no": 15,
      "question": {
        "zh": "DHCP 在傳輸層採用哪一種協定？",
        "vi": "DHCP 在傳輸層採用哪一種協定？"
      },
      "options": [
        {
          "key": "A",
          "zh": "TCP",
          "vi": "TCP"
        },
        {
          "key": "B",
          "zh": "UDP",
          "vi": "UDP"
        },
        {
          "key": "C",
          "zh": "IPX",
          "vi": "IPX"
        },
        {
          "key": "D",
          "zh": "ICMP",
          "vi": "ICMP"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "TCP（Transmission Control Protocol）yêu cầu hai đầu phải có IP để bắt tay ba bước và không hỗ trợ truyền quảng bá (Broadcast).",
          "vi": "TCP（Transmission Control Protocol）yêu cầu hai đầu phải có IP để bắt tay ba bước và không hỗ trợ truyền quảng bá (Broadcast)."
        },
        "B": {
          "zh": "Theo trang 259:「DHCP 封包在傳輸層 (Transport Layer) 是採用 UDP 協定。」Do máy khách lúc mới xin IP chưa có địa chỉ IP để bắt tay TCP và cần phát quảng bá nên DHCP sử dụng UDP.",
          "vi": "Theo trang 259:「DHCP 封包在傳輸層 (Transport Layer) 是採用 UDP 協定。」Do máy khách lúc mới xin IP chưa có địa chỉ IP để bắt tay TCP và cần phát quảng bá nên DHCP sử dụng UDP."
        },
        "C": {
          "zh": "IPX（Internetwork Packet Exchange）là giao thức tầng mạng cũ của Novell NetWare, không phải giao thức tầng giao vận của DHCP.",
          "vi": "IPX（Internetwork Packet Exchange）là giao thức tầng mạng cũ của Novell NetWare, không phải giao thức tầng giao vận của DHCP."
        },
        "D": {
          "zh": "ICMP（Internet Control Message Protocol）là giao thức thông báo lỗi và chẩn đoán (như ping) thuộc tầng mạng, không phải giao thức tầng giao vận cho DHCP.",
          "vi": "ICMP（Internet Control Message Protocol）là giao thức thông báo lỗi và chẩn đoán (như ping) thuộc tầng mạng, không phải giao thức tầng giao vận cho DHCP."
        }
      },
      "tip": {
        "zh": "DHCP chạy trên UDP (cổng 67/68), không chạy trên TCP.",
        "vi": "DHCP chạy trên UDP (cổng 67/68), không chạy trên TCP."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 4: Giao thức tầng giao vận và số hiệu cổng kết nối của DHCP.",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 4: Giao thức tầng giao vận và số hiệu cổng kết nối của DHCP."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q016",
      "chapter": "ch13",
      "no": 16,
      "question": {
        "zh": "在 Windows 如何查看租約使用情形？",
        "vi": "在 Windows 如何查看租約使用情形？"
      },
      "options": [
        {
          "key": "A",
          "zh": "ping",
          "vi": "ping"
        },
        {
          "key": "B",
          "zh": "ipconfig/all",
          "vi": "ipconfig/all"
        },
        {
          "key": "C",
          "zh": "ipconfig",
          "vi": "ipconfig"
        },
        {
          "key": "D",
          "zh": "nslookup",
          "vi": "nslookup"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "ping dùng để kiểm tra khả năng kết nối tới một địa chỉ IP/tên miền qua ICMP Echo, không hiển thị thông tin thuê bao DHCP.",
          "vi": "ping dùng để kiểm tra khả năng kết nối tới một địa chỉ IP/tên miền qua ICMP Echo, không hiển thị thông tin thuê bao DHCP."
        },
        "B": {
          "zh": "Trong Windows, lệnh ipconfig/all (hoặc ipconfig /all) hiển thị chi tiết thông tin giao diện mạng, bao gồm trạng thái DHCP Enabled, IP máy chủ DHCP, thời điểm nhận thuê（租約取得）và thời điểm hết hạn（租約到期）, giúp kiểm tra đầy đủ tình trạng sử dụng租約.",
          "vi": "Trong Windows, lệnh ipconfig/all (hoặc ipconfig /all) hiển thị chi tiết thông tin giao diện mạng, bao gồm trạng thái DHCP Enabled, IP máy chủ DHCP, thời điểm nhận thuê（租約取得）và thời điểm hết hạn（租約到期）, giúp kiểm tra đầy đủ tình trạng sử dụng租約."
        },
        "C": {
          "zh": "ipconfig (không có /all) chỉ hiện thông tin ngắn gọn gồm IPv4, Subnet Mask và Default Gateway, không hiện máy chủ DHCP hay thời hạn thuê.",
          "vi": "ipconfig (không có /all) chỉ hiện thông tin ngắn gọn gồm IPv4, Subnet Mask và Default Gateway, không hiện máy chủ DHCP hay thời hạn thuê."
        },
        "D": {
          "zh": "nslookup là công cụ truy vấn máy chủ DNS để phân giải tên miền, không xem được thông tin thuê bao DHCP.",
          "vi": "nslookup là công cụ truy vấn máy chủ DNS để phân giải tên miền, không xem được thông tin thuê bao DHCP."
        }
      },
      "tip": {
        "zh": "Muốn thấy thông tin chi tiết về DHCP Lease Time và DHCP Server trên Windows phải thêm tham số /all.",
        "vi": "Muốn thấy thông tin chi tiết về DHCP Lease Time và DHCP Server trên Windows phải thêm tham số /all."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 8: Lệnh kiểm tra và quản lý thuê bao DHCP trên Windows (ipconfig Commands).",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 8: Lệnh kiểm tra và quản lý thuê bao DHCP trên Windows (ipconfig Commands)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q017",
      "chapter": "ch13",
      "no": 17,
      "question": {
        "zh": "若 DHCP 用戶端不接受伺服器提供的 IP 位址，會送出何種封包？",
        "vi": "若 DHCP 用戶端不接受伺服器提供的 IP 位址，會送出何種封包？"
      },
      "options": [
        {
          "key": "A",
          "zh": "DHCPDecline",
          "vi": "DHCPDecline"
        },
        {
          "key": "B",
          "zh": "DHCPOffer",
          "vi": "DHCPOffer"
        },
        {
          "key": "C",
          "zh": "DHCPRequest",
          "vi": "DHCPRequest"
        },
        {
          "key": "D",
          "zh": "DHCPDiscover",
          "vi": "DHCPDiscover"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 13-2 bước 3 (trang 259), khi máy khách không chấp nhận địa chỉ IP (hoặc tham số) do máy chủ đề xuất trong DHCPOffer (thường do ARP phát hiện IP bị trùng), máy khách sẽ phát quảng bá gói tin DHCPDecline（拒絕）.",
          "vi": "Theo mục 13-2 bước 3 (trang 259), khi máy khách không chấp nhận địa chỉ IP (hoặc tham số) do máy chủ đề xuất trong DHCPOffer (thường do ARP phát hiện IP bị trùng), máy khách sẽ phát quảng bá gói tin DHCPDecline（拒絕）."
        },
        "B": {
          "zh": "DHCPOffer là gói tin do máy chủ DHCP gửi cho máy khách để đề xuất IP, không phải gói máy khách gửi để từ chối.",
          "vi": "DHCPOffer là gói tin do máy chủ DHCP gửi cho máy khách để đề xuất IP, không phải gói máy khách gửi để từ chối."
        },
        "C": {
          "zh": "DHCPRequest là gói tin máy khách gửi khi ĐỒNG Ý và muốn xác nhận thuê IP được đề xuất (hoặc khi gia hạn).",
          "vi": "DHCPRequest là gói tin máy khách gửi khi ĐỒNG Ý và muốn xác nhận thuê IP được đề xuất (hoặc khi gia hạn)."
        },
        "D": {
          "zh": "DHCPDiscover là gói tin máy khách gửi ở giai đoạn 1 để tìm máy chủ DHCP; máy khách chỉ gửi lại DHCPDiscover SAU KHI đã gửi DHCPDecline.",
          "vi": "DHCPDiscover là gói tin máy khách gửi ở giai đoạn 1 để tìm máy chủ DHCP; máy khách chỉ gửi lại DHCPDiscover SAU KHI đã gửi DHCPDecline."
        }
      },
      "tip": {
        "zh": "Câu này hỏi cùng kiến thức với câu 9: Client không nhận IP server đề xuất → gửi DHCPDecline.",
        "vi": "Câu này hỏi cùng kiến thức với câu 9: Client không nhận IP server đề xuất → gửi DHCPDecline."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 3: Quy trình 4 giai đoạn hoạt động của DHCP và các gói tin ngoại lệ.",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 3: Quy trình 4 giai đoạn hoạt động của DHCP và các gói tin ngoại lệ."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q018",
      "chapter": "ch13",
      "no": 18,
      "question": {
        "zh": "下列何者會使 DHCP 用戶端找不到 DHCP 伺服器？",
        "vi": "下列何者會使 DHCP 用戶端找不到 DHCP 伺服器？"
      },
      "options": [
        {
          "key": "A",
          "zh": "路由器",
          "vi": "路由器"
        },
        {
          "key": "B",
          "zh": "交換器",
          "vi": "交換器"
        },
        {
          "key": "C",
          "zh": "無線網路基地台",
          "vi": "無線網路基地台"
        },
        {
          "key": "D",
          "zh": "集線器",
          "vi": "集線器"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo trang 258, bộ định tuyến（路由器 – Router）ngăn chặn các gói tin quảng bá（廣播封包）đi sang mạng con khác. Vì vậy, nếu giữa máy khách và máy chủ DHCP có Router (và không có Relay Agent), gói DHCPDiscover sẽ bị chặn khiến máy khách không tìm thấy máy chủ DHCP.",
          "vi": "Theo trang 258, bộ định tuyến（路由器 – Router）ngăn chặn các gói tin quảng bá（廣播封包）đi sang mạng con khác. Vì vậy, nếu giữa máy khách và máy chủ DHCP có Router (và không có Relay Agent), gói DHCPDiscover sẽ bị chặn khiến máy khách không tìm thấy máy chủ DHCP."
        },
        "B": {
          "zh": "交換器（Switch）chuyển tiếp gói quảng bá tới toàn bộ các cổng trong cùng mạng cục bộ nên không ngăn cản việc tìm DHCP Server.",
          "vi": "交換器（Switch）chuyển tiếp gói quảng bá tới toàn bộ các cổng trong cùng mạng cục bộ nên không ngăn cản việc tìm DHCP Server."
        },
        "C": {
          "zh": "無線網路基地台（Wireless AP）chỉ đóng vai trò cầu nối giữa mạng không dây và mạng LAN có dây, vẫn chuyển tiếp bình thường gói quảng bá DHCP.",
          "vi": "無線網路基地台（Wireless AP）chỉ đóng vai trò cầu nối giữa mạng không dây và mạng LAN có dây, vẫn chuyển tiếp bình thường gói quảng bá DHCP."
        },
        "D": {
          "zh": "集線器（Hub）phát lặp mọi khung dữ liệu ra tất cả cổng vật lý nên gói tin quảng bá vẫn tới được DHCP Server.",
          "vi": "集線器（Hub）phát lặp mọi khung dữ liệu ra tất cả cổng vật lý nên gói tin quảng bá vẫn tới được DHCP Server."
        }
      },
      "tip": {
        "zh": "Router chia tách miền quảng bá (Broadcast Domain) → chặn gói DHCPDiscover.",
        "vi": "Router chia tách miền quảng bá (Broadcast Domain) → chặn gói DHCPDiscover."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 5: Tác nhân chuyển tiếp DHCP Relay Agent và bài toán vượt bộ định tuyến.",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 5: Tác nhân chuyển tiếp DHCP Relay Agent và bài toán vượt bộ định tuyến."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q019",
      "chapter": "ch13",
      "no": 19,
      "question": {
        "zh": "租約期限到期後，所租的 IP 位址能否繼續使用？",
        "vi": "租約期限到期後，所租的 IP 位址能否繼續使用？"
      },
      "options": [
        {
          "key": "A",
          "zh": "不能使用",
          "vi": "不能使用"
        },
        {
          "key": "B",
          "zh": "能繼續使用 1 天",
          "vi": "能繼續使用 1 天"
        },
        {
          "key": "C",
          "zh": "能繼續使用 2 天",
          "vi": "能繼續使用 2 天"
        },
        {
          "key": "D",
          "zh": "能繼續使用 3 天",
          "vi": "能繼續使用 3 天"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục「更新租約」(trang 260):「取得 IP 租約後，DHCP 用戶端必須定期更新 (Renew) 租約，否則當租約到期，就不能再使用此 IP 位址。」Do đó hết hạn thuê thì hoàn toàn không thể tiếp tục sử dụng.",
          "vi": "Theo mục「更新租約」(trang 260):「取得 IP 租約後，DHCP 用戶端必須定期更新 (Renew) 租約，否則當租約到期，就不能再使用此 IP 位址。」Do đó hết hạn thuê thì hoàn toàn không thể tiếp tục sử dụng."
        },
        "B": {
          "zh": "Không có cơ chế gia hạn ân hạn thêm 1 ngày sau khi hợp đồng thuê IP đã hết hạn.",
          "vi": "Không có cơ chế gia hạn ân hạn thêm 1 ngày sau khi hợp đồng thuê IP đã hết hạn."
        },
        "C": {
          "zh": "Giao thức DHCP không cho phép gia hạn hay dùng quá hạn thêm 2 ngày sau khi hết hạn; việc gia hạn phải thực hiện trước khi hết hạn (tại mốc 1/2 và 7/8).",
          "vi": "Giao thức DHCP không cho phép gia hạn hay dùng quá hạn thêm 2 ngày sau khi hết hạn; việc gia hạn phải thực hiện trước khi hết hạn (tại mốc 1/2 và 7/8)."
        },
        "D": {
          "zh": "Không được dùng tiếp 3 ngày sau khi hết hạn thuê vì máy chủ DHCP có quyền thu hồi và cấp địa chỉ IP đó cho thiết bị khác ngay khi hết hạn.",
          "vi": "Không được dùng tiếp 3 ngày sau khi hết hạn thuê vì máy chủ DHCP có quyền thu hồi và cấp địa chỉ IP đó cho thiết bị khác ngay khi hết hạn."
        }
      },
      "tip": {
        "zh": "Hết hạn Lease Time mà chưa gia hạn = ngừng sử dụng ngay lập tức (不能使用).",
        "vi": "Hết hạn Lease Time mà chưa gia hạn = ngừng sử dụng ngay lập tức (不能使用)."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 6: Cơ chế gia hạn hợp đồng thuê IP (Lease Renewal & Rebinding).",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 6: Cơ chế gia hạn hợp đồng thuê IP (Lease Renewal & Rebinding)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q020",
      "chapter": "ch13",
      "no": 20,
      "question": {
        "zh": "根據 RFC 規範，租用時間超過租約期限的多少就應更新租約？",
        "vi": "根據 RFC 規範，租用時間超過租約期限的多少就應更新租約？"
      },
      "options": [
        {
          "key": "A",
          "zh": "50%",
          "vi": "50%"
        },
        {
          "key": "B",
          "zh": "60%",
          "vi": "60%"
        },
        {
          "key": "C",
          "zh": "70%",
          "vi": "70%"
        },
        {
          "key": "D",
          "zh": "80%",
          "vi": "80%"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo trang 260, chuẩn RFC 2131 quy định khi thời gian sử dụng vượt quá 1/2 (tức 50%) và 7/8 (tức 87.5%) thời hạn thuê thì máy khách phải gửi gói DHCPRequest để xin gia hạn hợp đồng thuê（更新租約）.",
          "vi": "Theo trang 260, chuẩn RFC 2131 quy định khi thời gian sử dụng vượt quá 1/2 (tức 50%) và 7/8 (tức 87.5%) thời hạn thuê thì máy khách phải gửi gói DHCPRequest để xin gia hạn hợp đồng thuê（更新租約）."
        },
        "B": {
          "zh": "60% không phải mốc thời gian quy định trong RFC 2131.",
          "vi": "60% không phải mốc thời gian quy định trong RFC 2131."
        },
        "C": {
          "zh": "70% không phải mốc thời gian quy định trong RFC 2131.",
          "vi": "70% không phải mốc thời gian quy định trong RFC 2131."
        },
        "D": {
          "zh": "80% không phải mốc thời gian quy định trong RFC 2131 (mốc thứ hai theo chuẩn là 87.5%, tức 7/8).",
          "vi": "80% không phải mốc thời gian quy định trong RFC 2131 (mốc thứ hai theo chuẩn là 87.5%, tức 7/8)."
        }
      },
      "tip": {
        "zh": "Nhớ quy đổi phân số sang phần trăm: 1/2 = 50% (T1), 7/8 = 87.5% (T2).",
        "vi": "Nhớ quy đổi phân số sang phần trăm: 1/2 = 50% (T1), 7/8 = 87.5% (T2)."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 6: Cơ chế gia hạn hợp đồng thuê IP (Lease Renewal & Rebinding).",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 6: Cơ chế gia hạn hợp đồng thuê IP (Lease Renewal & Rebinding)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q021",
      "chapter": "ch13",
      "no": 21,
      "question": {
        "zh": "DHCP 使用的連接埠編號是？",
        "vi": "DHCP 使用的連接埠編號是？"
      },
      "options": [
        {
          "key": "A",
          "zh": "UDP 67、68",
          "vi": "UDP 67、68"
        },
        {
          "key": "B",
          "zh": "TCP 67、68",
          "vi": "TCP 67、68"
        },
        {
          "key": "C",
          "zh": "UDP 53",
          "vi": "UDP 53"
        },
        {
          "key": "D",
          "zh": "TCP 80",
          "vi": "TCP 80"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo trang 259, gói tin DHCP dùng giao thức UDP: máy khách gửi tới máy chủ qua cổng UDP 67 Port, còn máy chủ gửi tới máy khách qua cổng UDP 68 Port.",
          "vi": "Theo trang 259, gói tin DHCP dùng giao thức UDP: máy khách gửi tới máy chủ qua cổng UDP 67 Port, còn máy chủ gửi tới máy khách qua cổng UDP 68 Port."
        },
        "B": {
          "zh": "Số cổng 67, 68 là đúng nhưng giao thức TCP là sai vì DHCP sử dụng UDP ở tầng giao vận.",
          "vi": "Số cổng 67, 68 là đúng nhưng giao thức TCP là sai vì DHCP sử dụng UDP ở tầng giao vận."
        },
        "C": {
          "zh": "UDP 53 là cổng tiêu chuẩn dùng cho truy vấn DNS (Domain Name System), không phải DHCP.",
          "vi": "UDP 53 là cổng tiêu chuẩn dùng cho truy vấn DNS (Domain Name System), không phải DHCP."
        },
        "D": {
          "zh": "TCP 80 là cổng tiêu chuẩn dùng cho giao thức web HTTP, không phải DHCP.",
          "vi": "TCP 80 là cổng tiêu chuẩn dùng cho giao thức web HTTP, không phải DHCP."
        }
      },
      "tip": {
        "zh": "Nhớ cả giao thức lẫn số cổng: UDP 67 (Server) & UDP 68 (Client).",
        "vi": "Nhớ cả giao thức lẫn số cổng: UDP 67 (Server) & UDP 68 (Client)."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 4: Giao thức tầng giao vận và số hiệu cổng kết nối của DHCP.",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 4: Giao thức tầng giao vận và số hiệu cổng kết nối của DHCP."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q022",
      "chapter": "ch13",
      "no": 22,
      "question": {
        "zh": "Windows 用戶端要啟用 DHCP 功能，自動向 DHCP 伺服器取得 IP 位址，以下敘述何者正確？",
        "vi": "Windows 用戶端要啟用 DHCP 功能，自動向 DHCP 伺服器取得 IP 位址，以下敘述何者正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "必須使用 WiFi 無線網路",
          "vi": "必須使用 WiFi 無線網路"
        },
        {
          "key": "B",
          "zh": "必須使用 169.254.0.0 這段網路位址",
          "vi": "必須使用 169.254.0.0 這段網路位址"
        },
        {
          "key": "C",
          "zh": "必須具有管理員 (administrator) 權限",
          "vi": "必須具有管理員 (administrator) 權限"
        },
        {
          "key": "D",
          "zh": "必須選擇自動取得 IP 位址",
          "vi": "必須選擇自動取得 IP 位址"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "DHCP hoạt động bình thường trên cả mạng có dây（Ethernet）lẫn mạng không dây（Wi-Fi）, không bắt buộc phải dùng Wi-Fi.",
          "vi": "DHCP hoạt động bình thường trên cả mạng có dây（Ethernet）lẫn mạng không dây（Wi-Fi）, không bắt buộc phải dùng Wi-Fi."
        },
        "B": {
          "zh": "Dải địa chỉ 169.254.0.0（APIPA）là địa chỉ hệ điều hành Windows tự cấp tạm khi KHÔNG tìm thấy máy chủ DHCP, không phải điều kiện để bật DHCP.",
          "vi": "Dải địa chỉ 169.254.0.0（APIPA）là địa chỉ hệ điều hành Windows tự cấp tạm khi KHÔNG tìm thấy máy chủ DHCP, không phải điều kiện để bật DHCP."
        },
        "C": {
          "zh": "Hoạt động nhận IP tự động qua DHCP khi khởi động hoặc kết nối mạng diễn ra tự động ở mức hệ thống/dịch vụ, không yêu cầu tài khoản đăng nhập phải có quyền administrator mới sử dụng được DHCP.",
          "vi": "Hoạt động nhận IP tự động qua DHCP khi khởi động hoặc kết nối mạng diễn ra tự động ở mức hệ thống/dịch vụ, không yêu cầu tài khoản đăng nhập phải có quyền administrator mới sử dụng được DHCP."
        },
        "D": {
          "zh": "Theo mục 13-1 và hình 13-1 (trang 255), để máy tính Windows sử dụng chức năng DHCP gửi yêu cầu xin cấp phát IP khi khởi động, trong phần thuộc tính TCP/IPv4 người dùng phải chọn tùy chọn「自動取得 IP 位址」(Obtain an IP address automatically).",
          "vi": "Theo mục 13-1 và hình 13-1 (trang 255), để máy tính Windows sử dụng chức năng DHCP gửi yêu cầu xin cấp phát IP khi khởi động, trong phần thuộc tính TCP/IPv4 người dùng phải chọn tùy chọn「自動取得 IP 位址」(Obtain an IP address automatically)."
        }
      },
      "tip": {
        "zh": "Muốn Windows dùng DHCP thì trong cài đặt IPv4 phải tích vào '自動取得 IP 位址'.",
        "vi": "Muốn Windows dùng DHCP thì trong cài đặt IPv4 phải tích vào '自動取得 IP 位址'."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 1 và Khái niệm 8: Cài đặt tự động nhận IP trên Windows.",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 1 và Khái niệm 8: Cài đặt tự động nhận IP trên Windows."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q023",
      "chapter": "ch13",
      "no": 23,
      "question": {
        "zh": "一般 DHCP 租約的預設時間多長？",
        "vi": "一般 DHCP 租約的預設時間多長？"
      },
      "options": [
        {
          "key": "A",
          "zh": "24 小時",
          "vi": "24 小時"
        },
        {
          "key": "B",
          "zh": "12 小時",
          "vi": "12 小時"
        },
        {
          "key": "C",
          "zh": "永遠",
          "vi": "永遠"
        },
        {
          "key": "D",
          "zh": "不一定，依各家伺服器而定",
          "vi": "不一定，依各家伺服器而定"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "24 小時（1 ngày）chỉ là giá trị mặc định thường gặp ở một số router gia đình, không phải mặc định chung của mọi máy chủ DHCP (ví dụ Windows Server mặc định 8 ngày; lưu ý bộ đáp án PDF ghi nhầm sang phương án này).",
          "vi": "24 小時（1 ngày）chỉ là giá trị mặc định thường gặp ở một số router gia đình, không phải mặc định chung của mọi máy chủ DHCP (ví dụ Windows Server mặc định 8 ngày; lưu ý bộ đáp án PDF ghi nhầm sang phương án này)."
        },
        "B": {
          "zh": "12 小時 cũng chỉ là một cấu hình tùy chọn trên một số thiết bị cụ thể, không phải chuẩn chung.",
          "vi": "12 小時 cũng chỉ là một cấu hình tùy chọn trên một số thiết bị cụ thể, không phải chuẩn chung."
        },
        "C": {
          "zh": "永遠（vĩnh viễn）sai hoàn toàn với nguyên tắc của DHCP vì giáo trình nêu rõ ở trang 256: khi nhận IP từ DHCP thì không thể dùng vĩnh viễn trừ trường hợp cấu hình đặc biệt.",
          "vi": "永遠（vĩnh viễn）sai hoàn toàn với nguyên tắc của DHCP vì giáo trình nêu rõ ở trang 256: khi nhận IP từ DHCP thì không thể dùng vĩnh viễn trừ trường hợp cấu hình đặc biệt."
        },
        "D": {
          "zh": "Theo nội dung giáo trình mục 13-1-1 (trang 256), thời hạn thuê IP (Lease Time) không có một con số mặc định cố định duy nhất mà thay đổi tùy thuộc vào từng hãng/loại máy chủ DHCP（租約期限長短是依各家的 DHCP 伺服器而異）; minh chứng là ở trang 260, Windows Server DHCP mặc định tới 8 ngày, trong khi nhiều thiết bị router gia đình đặt 24 giờ.",
          "vi": "Theo nội dung giáo trình mục 13-1-1 (trang 256), thời hạn thuê IP (Lease Time) không có một con số mặc định cố định duy nhất mà thay đổi tùy thuộc vào từng hãng/loại máy chủ DHCP（租約期限長短是依各家的 DHCP 伺服器而異）; minh chứng là ở trang 260, Windows Server DHCP mặc định tới 8 ngày, trong khi nhiều thiết bị router gia đình đặt 24 giờ."
        }
      },
      "tip": {
        "zh": "Cẩn thận câu này: sách giáo khoa trang 256 nói rõ thời hạn thuê tùy từng máy chủ DHCP (Windows Server là 8 ngày), không cố định 24 giờ như đáp án PDF.",
        "vi": "Cẩn thận câu này: sách giáo khoa trang 256 nói rõ thời hạn thuê tùy từng máy chủ DHCP (Windows Server là 8 ngày), không cố định 24 giờ như đáp án PDF."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 1: Thời hạn thuê địa chỉ IP (Lease Time).",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 1: Thời hạn thuê địa chỉ IP (Lease Time)."
      },
      "needsReview": true,
      "reviewNote": {
        "zh": "Ghi chú đáp án: Bảng đáp án PDF ghi (1), nhưng theo giáo trình trang 256 (mục 13-1-1) thì đáp án là (4).",
        "vi": "Ghi chú đáp án: Bảng đáp án PDF ghi (1), nhưng theo giáo trình trang 256 (mục 13-1-1) thì đáp án là (4)."
      },
      "sourceAnswer": "A"
    },
    {
      "id": "net-ch13-q024",
      "chapter": "ch13",
      "no": 24,
      "question": {
        "zh": "DHCP Relay Agent 會處理以下何種封包？",
        "vi": "DHCP Relay Agent 會處理以下何種封包？"
      },
      "options": [
        {
          "key": "A",
          "zh": "DHCPOffer",
          "vi": "DHCPOffer"
        },
        {
          "key": "B",
          "zh": "DHCPDecline",
          "vi": "DHCPDecline"
        },
        {
          "key": "C",
          "zh": "DHCPAck",
          "vi": "DHCPAck"
        },
        {
          "key": "D",
          "zh": "DHCPDiscover",
          "vi": "DHCPDiscover"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "DHCPOffer là gói tin do máy chủ DHCP tạo ra để phản hồi đề xuất IP (bước 2), không phải gói yêu cầu quảng bá ban đầu từ LAN do Relay Agent đánh chặn chuyển đi.",
          "vi": "DHCPOffer là gói tin do máy chủ DHCP tạo ra để phản hồi đề xuất IP (bước 2), không phải gói yêu cầu quảng bá ban đầu từ LAN do Relay Agent đánh chặn chuyển đi."
        },
        "B": {
          "zh": "DHCPDecline là gói tin máy khách báo từ chối IP khi kiểm tra trùng địa chỉ ở LAN; giáo trình chỉ định nghĩa Relay Agent tiếp nhận DHCPDiscover và DHCPRequest từ máy khách.",
          "vi": "DHCPDecline là gói tin máy khách báo từ chối IP khi kiểm tra trùng địa chỉ ở LAN; giáo trình chỉ định nghĩa Relay Agent tiếp nhận DHCPDiscover và DHCPRequest từ máy khách."
        },
        "C": {
          "zh": "DHCPAck là gói tin do máy chủ DHCP gửi về xác nhận đồng ý thuê ở bước 4, không phải gói yêu cầu ban đầu của máy khách trong định nghĩa trang 258.",
          "vi": "DHCPAck là gói tin do máy chủ DHCP gửi về xác nhận đồng ý thuê ở bước 4, không phải gói yêu cầu ban đầu của máy khách trong định nghĩa trang 258."
        },
        "D": {
          "zh": "Theo mục「DHCP Relay Agent 的用途」(trang 258):「當 Relay Agent 發現區域網路中有 DHCPDiscover 或 DHCPRequest 廣播封包時，它會收下該封包並將封包的目的位址改成 DHCP 伺服器的 IP 位址重新送出」。Trong 4 lựa chọn, DHCPDiscover là gói quảng bá từ máy khách mà Relay Agent trực tiếp thu nhận và chuyển tiếp đi.",
          "vi": "Theo mục「DHCP Relay Agent 的用途」(trang 258):「當 Relay Agent 發現區域網路中有 DHCPDiscover 或 DHCPRequest 廣播封包時，它會收下該封包並將封包的目的位址改成 DHCP 伺服器的 IP 位址重新送出」。Trong 4 lựa chọn, DHCPDiscover là gói quảng bá từ máy khách mà Relay Agent trực tiếp thu nhận và chuyển tiếp đi."
        }
      },
      "tip": {
        "zh": "Theo đúng câu văn trang 258: Relay Agent bắt gói quảng bá DHCPDiscover hoặc DHCPRequest trong LAN để chuyển Unicast sang server.",
        "vi": "Theo đúng câu văn trang 258: Relay Agent bắt gói quảng bá DHCPDiscover hoặc DHCPRequest trong LAN để chuyển Unicast sang server."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 5: Tác nhân chuyển tiếp DHCP Relay Agent.",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 5: Tác nhân chuyển tiếp DHCP Relay Agent."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch13-q025",
      "chapter": "ch13",
      "no": 25,
      "question": {
        "zh": "設定 DHCP 所管理的 IP 位址時，對於同一個子網路可以設定幾段 IP 位址？",
        "vi": "設定 DHCP 所管理的 IP 位址時，對於同一個子網路可以設定幾段 IP 位址？"
      },
      "options": [
        {
          "key": "A",
          "zh": "沒有限制",
          "vi": "沒有限制"
        },
        {
          "key": "B",
          "zh": "一段",
          "vi": "一段"
        },
        {
          "key": "C",
          "zh": "兩段",
          "vi": "兩段"
        },
        {
          "key": "D",
          "zh": "三段",
          "vi": "三段"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "沒有限制 sai hoàn toàn so với quy tắc in đậm ở trang 260 (dù bộ đáp án PDF ghi nhầm chọn phương án này); chỉ khi là các mạng con khác nhau (như 192.168.1.X và 192.168.2.X) mới tạo thêm đoạn khác.",
          "vi": "沒有限制 sai hoàn toàn so với quy tắc in đậm ở trang 260 (dù bộ đáp án PDF ghi nhầm chọn phương án này); chỉ khi là các mạng con khác nhau (như 192.168.1.X và 192.168.2.X) mới tạo thêm đoạn khác."
        },
        "B": {
          "zh": "Theo mục「一個子網域只能管理一段 IP 位址」(trang 260), khi cấu hình dải IP cho máy chủ DHCP phải tuân thủ nguyên tắc:「一個子網域只能設定一段 IP 位址！」(một mạng con chỉ được thiết lập MỘT đoạn địa chỉ IP). Nếu cần hai khoảng rời nhau trong cùng mạng con, phải khai báo một đoạn lớn bao trùm rồi dùng tính năng「排除」(Exclude).",
          "vi": "Theo mục「一個子網域只能管理一段 IP 位址」(trang 260), khi cấu hình dải IP cho máy chủ DHCP phải tuân thủ nguyên tắc:「一個子網域只能設定一段 IP 位址！」(một mạng con chỉ được thiết lập MỘT đoạn địa chỉ IP). Nếu cần hai khoảng rời nhau trong cùng mạng con, phải khai báo một đoạn lớn bao trùm rồi dùng tính năng「排除」(Exclude)."
        },
        "C": {
          "zh": "兩段 sai vì trang 260 nêu ví dụ rõ ràng: không thể cấu hình cùng lúc 192.168.1.1~192.168.1.100 và 192.168.1.200~192.168.1.250 làm 2 đoạn độc lập trong cùng mạng con 192.168.1.X.",
          "vi": "兩段 sai vì trang 260 nêu ví dụ rõ ràng: không thể cấu hình cùng lúc 192.168.1.1~192.168.1.100 và 192.168.1.200~192.168.1.250 làm 2 đoạn độc lập trong cùng mạng con 192.168.1.X."
        },
        "D": {
          "zh": "三段 sai vì giới hạn tối đa cho cùng một mạng con chỉ là một đoạn (một Scope) duy nhất.",
          "vi": "三段 sai vì giới hạn tối đa cho cùng một mạng con chỉ là một đoạn (một Scope) duy nhất."
        }
      },
      "tip": {
        "zh": "Nhớ ngay tiêu đề mục trang 260: '一個子網域只能管理一段 IP 位址' — gặp câu này chọn 一段 và cẩn thận với lỗi in của đáp án PDF.",
        "vi": "Nhớ ngay tiêu đề mục trang 260: '一個子網域只能管理一段 IP 位址' — gặp câu này chọn 一段 và cẩn thận với lỗi in của đáp án PDF."
      },
      "theoryLink": {
        "zh": "Xem Chương 13 (Ch13) – Khái niệm 7: DHCP 伺服器架設、領域與子網域管理原則 (Scope, Exclusion & Deployment).",
        "vi": "Xem Chương 13 (Ch13) – Khái niệm 7: DHCP 伺服器架設、領域與子網域管理原則 (Scope, Exclusion & Deployment)."
      },
      "needsReview": true,
      "reviewNote": {
        "zh": "Ghi chú đáp án: Bảng đáp án PDF ghi (1), nhưng theo giáo trình trang 260 (mục 13-2) thì đáp án là (2).",
        "vi": "Ghi chú đáp án: Bảng đáp án PDF ghi (1), nhưng theo giáo trình trang 260 (mục 13-2) thì đáp án là (2)."
      },
      "sourceAnswer": "A"
    }
  ]
};
