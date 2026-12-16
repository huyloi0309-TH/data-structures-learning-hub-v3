// Computer Network CH09 data generated from sources/network-raw.json
export const chapter = {
  "id": "ch09",
  "title": {
    "zh": "IP 路由",
    "vi": "Định tuyến IP (IP Routing)"
  },
  "note": {
    "zh": "原書本章僅有 18 題測驗題。",
    "vi": ""
  },
  "keyPoints": {
    "zh": "重點整理 \n1. IP 路由（Path Selecting）是在網路間將 IP 封包傳送至目的節點的過程；節點分為主機（無路由功能）與路由器（具路由功能），路由器至少需能解讀 OSI 第 3 層（網路層）資訊、具備 2 個以上介面與路由表。\n2. IP 封包傳遞分為直接傳遞（同網段，不經路由器）與間接傳遞（跨網段，須經路由器）；沿途路由器會將 TTL 減 1（TTL = 1 則丟棄並回傳 ICMP 錯誤），並以 ARP 取得下一站的 MAC 位址。\n3. 路由表包含網路位址、網路遮罩、閘道、介面、成本（常見為躍程數 Hop）五大欄位；單一主機紀錄的遮罩為 255.255.255.255，預設路由為 0.0.0.0 / 0.0.0.0。\n4. 路由器依序執行「目的 IP AND 網路遮罩 → 比對網路位址 → 最長遮罩（最多 1 位元）優先 → 最小成本優先」來選路；找不到符合紀錄時才使用預設路由。\n5. 路由表可採靜態方式（人工以 route 等命令建立，適合小型穩定網路）或動態方式建立；動態協定中，距離向量（RIP）以躍程計費、收斂慢且不適合大型網路，鏈接狀態（OSPF、IS-IS）以 SPF 建立全網樹狀圖且收斂快，跨 ISP 網際網路則使用 BGP。",
    "vi": "1. Định tuyến IP (IP Routing / Path Selecting) là quá trình chuyển gói tin IP qua các mạng tới nút đích; Nút (Node) gồm Máy chủ (Host - không định tuyến) và Bộ định tuyến (Router - có định tuyến, tối thiểu đọc được tầng 3 Tầng mạng - Network Layer, có >= 2 giao diện và bảng định tuyến).\n2. Chuyển giao gói tin IP gồm Truyền trực tiếp (Direct Delivery — cùng mạng, không qua router) và Truyền gián tiếp (Indirect Delivery — khác mạng, phải qua router); router kiểm tra và giảm TTL đi 1 (nếu TTL = 1 thì hủy gói và gửi lỗi ICMP), đồng thời dùng ARP lấy địa chỉ MAC chặng kế tiếp.\n3. Bảng định tuyến (Routing Table) gồm 5 trường cơ bản: Địa chỉ mạng (Network Destination), Mặt nạ mạng (Netmask), Cổng (Gateway), Giao diện (Interface) và Chi phí (Metric / thường là Hop Count); bản ghi cho một máy chủ đơn lẻ dùng Netmask 255.255.255.255, còn Tuyến đường mặc định (Default Route) là 0.0.0.0 / 0.0.0.0.\n4. Quy tắc chọn đường của Router: thực hiện Bitwise AND giữa IP đích và Netmask -> đối chiếu Địa chỉ mạng -> ưu tiên mặt nạ nhiều bit 1 nhất (đường chính xác nhất) -> ưu tiên Metric nhỏ nhất; nếu không khớp bản ghi nào thì dùng Default Route.\n5. Bảng định tuyến có thể lập theo phương thức Tĩnh (Static — nhập tay bằng lệnh route, hợp mạng nhỏ) hoặc Động (Dynamic): RIP dùng Vector khoảng cách (tính theo Hop, hội tụ chậm, không hợp mạng lớn), OSPF và IS-IS dùng Trạng thái liên kết (SPF/Dijkstra, hội tụ nhanh), còn BGP dùng cho định tuyến liên mạng giữa các ISP."
  },
  "concepts": [
    {
      "id": "ch09-c01",
      "no": 1,
      "title": {
        "zh": "IP 路由與網路節點分類 (IP Routing & Network Nodes)",
        "vi": "Định tuyến IP và Phân loại Nút mạng (IP Routing & Network Nodes)"
      },
      "definition": {
        "zh": "IP 路由（IP Routing）是指在網際網路的不同網路之間，為 IP 封包選擇傳輸路徑（Path Selecting）並將封包傳送到目的節點的過程。使用 TCP/IP 協定組合的網路裝置統稱為節點（Node），依是否具備路由功能可進一步區分為主機（Host）與路由器（Router）。",
        "vi": "Định tuyến IP (IP Routing) là quá trình lựa chọn đường truyền (Path Selecting) và chuyển gói tin IP (IP Packet) qua các mạng khác nhau để đến nút đích (Destination Node). Các thiết bị mạng sử dụng bộ giao thức TCP/IP được gọi chung là Nút (Node), và dựa trên việc có chức năng định tuyến hay không sẽ được chia thành Máy chủ (Host) và Bộ định tuyến (Router)."
      },
      "why": {
        "zh": "第 7 章介紹的封包格式與 IP 位址規劃屬於靜態規格，僅能定義封包的結構與位置；但當兩部主機位於不同的區域網路時，封包無法直接在單一網路內送達。為了讓封包能跨越不同網路並準確抵達目的地，必須規範封包在網路之間傳送的動態規格，這就是 IP 路由機制誕生的原因。",
        "vi": "Định dạng gói tin và quy hoạch địa chỉ IP học ở Chương 7 thuộc về đặc tả tĩnh (Static Specification), chỉ mô tả cấu trúc và vị trí của gói tin; tuy nhiên khi hai máy chủ nằm ở các mạng cục bộ (LAN) khác nhau, gói tin không thể tự đi thẳng trong một mạng đơn lẻ. Để gói tin có thể vượt qua nhiều mạng và đến đúng đích, cần có đặc tả động (Dynamic Specification) quy định cách truyền gói tin giữa các mạng — đó chính là lý do cơ chế Định tuyến IP ra đời."
      },
      "content": {
        "zh": "• IP 協定的兩類規格\n– 靜態規格：包含 IP 封包格式與 IP 位址規劃（第 7 章主題）。\n– 動態規格：包含 IP 封包在網路之間傳送的方式，統稱為 IP 路由（IP Routing）。\n– 「路由」即代表「路徑之由來」，白話而言就是路徑選擇（Path Selecting）；除非兩節點位於同一網路內，否則傳送 IP 封包必然會歷經路由過程。\n• 節點、主機與路由器的定義\n– 節點（Node）：使用 TCP/IP 協定組合的網路裝置，包含主機與路由器。\n– 主機（Host）：無路由功能的節點，一般配備網路卡的個人電腦皆可視為主機。\n– 路由器（Router）：具有路由功能的節點（注意：課本明確定義為「路由器」，而非「IP 分享器」）。\n\n公式／規則／範例：\n▪ 節點（Node）＝ 主機（Host，無路由功能）＋ 路由器（Router，具路由功能）",
        "vi": "• Hai loại đặc tả của giao thức IP (IP Protocol)\n– Đặc tả tĩnh (Static Specification): bao gồm định dạng gói tin IP (IP Packet Format) và quy hoạch địa chỉ IP (IP Addressing — chủ đề Chương 7).\n– Đặc tả động (Dynamic Specification): bao gồm cách thức truyền gói tin IP giữa các mạng, gọi chung là Định tuyến IP (IP Routing).\n– \"Định tuyến\" (Routing) có nghĩa là nguồn gốc đường đi, nói đơn giản là lựa chọn đường đi (Path Selecting); trừ trường hợp hai nút nằm trong cùng một mạng, mọi quá trình truyền gói tin IP đều phải đi qua quá trình định tuyến.\n• Định nghĩa Nút (Node), Máy chủ (Host) và Bộ định tuyến (Router)\n– Nút (Node): thiết bị mạng sử dụng bộ giao thức TCP/IP (TCP/IP Protocol Suite), bao gồm cả máy chủ và bộ định tuyến.\n– Máy chủ (Host): nút không có chức năng định tuyến (Routing); máy tính cá nhân gắn card mạng thông thường đều được xem là máy chủ.\n– Bộ định tuyến (Router): nút có chức năng định tuyến (lưu ý: giáo trình định nghĩa chính xác là Bộ định tuyến (Router), không gọi là bộ chia IP (IP Sharing Device)).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Nút (Node) = Máy chủ (Host, không có chức năng định tuyến) + Bộ định tuyến (Router, có chức năng định tuyến)"
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "名詞",
              "英文名稱",
              "定義與特性",
              "常見實例"
            ],
            "rows": [
              [
                "節點",
                "Node",
                "使用 TCP/IP 協定組合的所有網路裝置總稱",
                "個人電腦、伺服器、路由器"
              ],
              [
                "主機",
                "Host",
                "不具備路由功能的 TCP/IP 節點",
                "配備單張網路卡的個人電腦"
              ],
              [
                "路由器",
                "Router",
                "具備路由功能、可跨網路轉送封包的 TCP/IP 節點",
                "硬體路由器、安裝路由軟體之多介面電腦"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Khái niệm",
              "Thuật ngữ tiếng Anh",
              "Định nghĩa và Đặc điểm",
              "Ví dụ phổ biến"
            ],
            "rows": [
              [
                "Nút",
                "Node",
                "Tên gọi chung cho mọi thiết bị mạng dùng bộ giao thức TCP/IP",
                "Máy tính cá nhân, máy chủ, bộ định tuyến"
              ],
              [
                "Máy chủ",
                "Host",
                "Nút TCP/IP không có chức năng định tuyến",
                "Máy tính cá nhân trang bị một card mạng"
              ],
              [
                "Bộ định tuyến",
                "Router",
                "Nút TCP/IP có chức năng định tuyến, chuyển tiếp gói tin liên mạng",
                "Bộ định tuyến phần cứng, máy tính nhiều giao diện cài phần mềm định tuyến"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch09-c02",
      "no": 2,
      "title": {
        "zh": "路由器的特性與主要功能 (Router Characteristics & Functions)",
        "vi": "Đặc tính và Chức năng chính của Bộ định tuyến (Router Characteristics & Functions)"
      },
      "definition": {
        "zh": "路由器是連結多個網路並負責轉送 IP 封包的關鍵裝置，必須具備多網路介面、解讀 OSI 第 3 層（網路層）資訊的能力，以及用以查詢轉送路徑的路由表（Routing Table）。",
        "vi": "Bộ định tuyến (Router) là thiết bị then chốt kết nối nhiều mạng và chịu trách nhiệm chuyển tiếp gói tin IP (IP Packet Forwarding), bắt buộc phải có nhiều giao diện mạng, khả năng đọc hiểu thông tin tầng 3 (Tầng mạng - Network Layer) trong mô hình OSI và sở hữu Bảng định tuyến (Routing Table)."
      },
      "why": {
        "zh": "單一區域網路的範圍與裝置數量有限，早期的交換器或橋接器僅能處理第 2 層（鏈結層）MAC 位址，無法依據第 3 層網路位址跨越不同網段。因此需要具備第 3 層解讀能力與路由表的路由器，來連接異質或獨立網路並協同完成封包轉送。",
        "vi": "Một mạng cục bộ (LAN) đơn lẻ bị giới hạn về phạm vi và số lượng thiết bị, còn bộ chuyển mạch (Switch) hoặc cầu nối (Bridge) chỉ xử lý địa chỉ MAC ở tầng 2 (Tầng liên kết dữ liệu - Data Link Layer) nên không thể dẫn đường qua các phân đoạn mạng khác nhau. Do đó cần đến Bộ định tuyến (Router) có khả năng đọc hiểu tầng 3 và tra cứu bảng định tuyến để liên kết các mạng và phối hợp chuyển tiếp gói tin."
      },
      "content": {
        "zh": "• 路由器的三大必要特性\n– 具有兩個（含）以上的網路介面（例如個人電腦上的網路卡），可連接多個網路或直接連接其他路由器。\n– 至少能解讀封包在 OSI 模型第 3 層（網路層）的資訊，藉以得知目的網路位址。\n– 具有路由表（Routing Table），能依據表內資訊判斷將 IP 封包轉送到哪一個網路並選擇最佳路徑。\n• 個人電腦作為路由器與網路層協定\n– 除了專用硬體路由器外，一般個人電腦只要配備兩張以上網路卡（或內建網路晶片）並安裝合適的路由軟體，即可扮演一部路由器。\n– 網路層常見協定包含 IP 與 IPX，因此路由器可區分為 IP 路由器與 IPX 路由器（高階路由器可同時支援兩者）；在 TCP/IP 環境中討論的皆為 IP 路由器。\n• 路由器的主要功能與實務連線設計\n– 主要功能是轉送 IP 封包：依據封包的目的 IP 位址，為其決定（1）要經過路由器的哪個網路介面送出，以及（2）要送往另一部路由器或直接送給目的節點。\n– 實務上常讓路由器與路由器直接相連（不經由中間區域網路），以避免中間區域網路故障時連帶中斷路由器之間的連通。\n\n公式／規則／範例：\n▪ 路徑決策兩要素：選出「輸出網路介面」＋ 決定「下一部路由器（或直連目的主機）」",
        "vi": "• Ba đặc tính bắt buộc của Bộ định tuyến (Router)\n– Có từ hai (2) Giao diện mạng (Network Interface) trở lên (ví dụ card mạng trên PC) để kết nối nhiều mạng hoặc nối trực tiếp với các bộ định tuyến khác.\n– Tối thiểu phải giải mã được thông tin ở tầng 3 (Tầng mạng - Network Layer) của mô hình OSI (OSI Model) nhằm xác định địa chỉ mạng đích (Destination Network Address).\n– Có Bảng định tuyến (Routing Table) lưu thông tin định tuyến quan trọng để quyết định chuyển tiếp gói tin IP đến mạng nào theo đường đi tối ưu.\n• Máy tính cá nhân làm Router và Giao thức tầng mạng\n– Ngoài bộ định tuyến chuyên dụng do hãng sản xuất, máy tính cá nhân (PC) chỉ cần lắp từ hai card mạng (hoặc chip mạng tích hợp) trở lên và cài phần mềm phù hợp cũng có thể đóng vai trò một Bộ định tuyến (Router).\n– Các giao thức phổ biến ở tầng mạng gồm IP và IPX nên có thể phân thành Bộ định tuyến IP (IP Router) và Bộ định tuyến IPX (IPX Router); trong môi trường TCP/IP của chương này, mọi router được mặc định là IP Router.\n• Chức năng chính và Lưu ý đấu nối thực tế\n– Chức năng chính là chuyển tiếp gói tin IP (Forwarding IP Packets): dựa vào địa chỉ IP đích để chọn (1) giao diện mạng đầu ra của router và (2) gửi tiếp tới một router khác hay gửi thẳng tới nút đích.\n– Trong thực tế thường nối trực tiếp router với router (không đi qua một mạng LAN trung gian) để tránh sự cố ở mạng LAN trung gian làm gián đoạn liên thông giữa các router.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Hai yếu tố khi chọn đường: Chọn \"Giao diện mạng đầu ra (Outgoing Interface)\" + Quyết định \"Chuyển tiếp cho Router kế tiếp (Next-Hop Router) hoặc gửi thẳng nút đích\""
      },
      "tables": []
    },
    {
      "id": "ch09-c03",
      "no": 3,
      "title": {
        "zh": "IP 路由的完整運作過程 (IP Routing Process, TTL & ARP)",
        "vi": "Quy trình Định tuyến IP hoàn chỉnh (IP Routing Process, TTL & ARP)"
      },
      "definition": {
        "zh": "IP 封包從來源主機出發，經由沿途每部路由器逐站轉送至目的主機的過程，需結合路由表查詢、存活時間（TTL）檢查與遞減，以及利用 ARP 取得下一站（Next Hop）網路介面的 MAC 位址。",
        "vi": "Quy trình truyền gói tin IP từ máy chủ nguồn qua từng bộ định tuyến trung gian đến máy chủ đích bao gồm việc tra cứu Bảng định tuyến (Routing Table), kiểm tra và giảm giá trị Thời gian sống (TTL - Time To Live), đồng thời sử dụng giao thức ARP (Address Resolution Protocol) để lấy địa chỉ MAC (MAC Address) của chặng kế tiếp (Next Hop)."
      },
      "why": {
        "zh": "IP 封包在跨網段傳送時，第 3 層的目的 IP 位址能指引最終方向，但第 2 層實體網路仍依賴 MAC 位址進行點對點訊框傳送；同時，若網路設定發生迴圈，封包將無限循環耗盡資源。因此必須透過 ARP 逐段解析下一站 MAC 位址，並以 TTL 限制封包存活時間。",
        "vi": "Khi gói tin IP đi qua nhiều phân đoạn mạng, địa chỉ IP đích ở tầng 3 chỉ ra đích đến cuối cùng nhưng mạng vật lý tầng 2 vẫn cần địa chỉ MAC để truyền khung dữ liệu từng chặng; đồng thời nếu cấu hình mạng tạo vòng lặp, gói tin sẽ chạy vô tận gây cạn kiệt tài nguyên. Vì vậy cần kết hợp ARP để phân giải địa chỉ MAC theo từng chặng và TTL để giới hạn vòng đời gói tin."
      },
      "content": {
        "zh": "• 來源主機（如 A1）的傳送前動作\n– 若目的主機（F1）位於同一區域網路（A 網路）：先以 ARP 取得 F1 的 MAC 位址，作為鏈結層目的位址直接送出。\n– 若 F1 不在同一區域網路：查詢本身路由表並決定送往區域網路的預設閘道（如 R1 路由器），先以 ARP 取得 R1 連接 A 網路介面的 MAC 位址，再將 IP 封包傳送給 R1。\n• 沿途路由器（R1、R2、R3）的處理步驟\n– 步驟 1（檢查 TTL）：讀取 IP 封包表頭的存活時間（TTL）。若 TTL 等於 1，立即停止轉送並發送 ICMP 錯誤訊息通知來源端（A1）；若 TTL 大於 1，則將 TTL 減 1 後繼續處理。\n– 步驟 2（查詢目的 IP）：讀取封包的目的 IP 位址（F1），對照本身的路由表選擇最佳路徑。\n– 步驟 3（直連或再轉送）：若 F1 位於路由器直接連接的網路中（如 R3 連接 F 網路），以 ARP 取得 F1 的 MAC 位址後直接送給 F1；若位於遠端網路，則依路由表找出下一部路由器（如 R1 送給 R2），以 ARP 取得下一部路由器對應介面的 MAC 位址後轉送出去。\n• 路由過程中使用的資訊\n– 會用到：目的端 IP 位址（查路由表）、發送端 IP 位址（TTL 歸零時回報 ICMP 錯誤）、TTL（防迴圈遞減判斷）以及下一站介面的 MAC 位址（透過 ARP 取得）。\n– 不會用到：原始發送端的 MAC 位址（鏈結層 MAC 位址僅在單一區網內有效，跨越路由器後即重新封裝）。\n\n公式／規則／範例：\n▪ TTL = 1 時：路由器停止轉送該封包，並回傳 ICMP Time Exceeded 錯誤訊息給來源端。\n▪ TTL > 1 時：路由器將 TTL 減 1，再依路由表決定輸出介面與下一站位址。",
        "vi": "• Thao tác của máy chủ nguồn (ví dụ A1) trước khi gửi gói tin\n– Nếu máy đích (F1) nằm trong cùng mạng cục bộ (mạng A): A1 dùng ARP để lấy địa chỉ MAC của F1, đặt làm địa chỉ đích ở tầng liên kết dữ liệu (Data Link Layer) rồi gửi thẳng cho F1.\n– Nếu F1 không nằm cùng mạng cục bộ: A1 tra bảng định tuyến để xác định Cổng mặc định (Default Gateway, ví dụ router R1), dùng ARP lấy địa chỉ MAC của giao diện R1 nối với mạng A rồi gửi gói tin IP cho R1.\n• Các bước xử lý tại mỗi Bộ định tuyến trung gian (R1, R2, R3)\n– Bước 1 (Kiểm tra TTL): Đọc thông tin tiêu đề gói tin IP. Nếu Thời gian sống (TTL) bằng 1, dừng chuyển tiếp ngay và gửi thông báo lỗi ICMP (ICMP Error Message) về cho máy nguồn (A1); nếu TTL > 1, giảm TTL đi 1 rồi xử lý tiếp.\n– Bước 2 (Đọc IP đích): Đọc địa chỉ IP đích (F1) trong gói tin và đối chiếu với Bảng định tuyến (Routing Table) của chính router đó để chọn đường đi.\n– Bước 3 (Kết nối trực tiếp hay chuyển tiếp): Nếu F1 nằm trên mạng nối trực tiếp với router (như R3 nối mạng F), dùng ARP lấy địa chỉ MAC của F1 và gửi thẳng; nếu F1 ở mạng từ xa, tra bảng định tuyến để biết router kế tiếp (như R1 chuyển cho R2), dùng ARP lấy địa chỉ MAC giao diện mạng B của R2 rồi chuyển tiếp.\n• Các thông tin được dùng và không dùng trong quá trình định tuyến\n– Thông tin có dùng: Địa chỉ IP đích (tra bảng định tuyến), Địa chỉ IP nguồn (gửi thông báo lỗi ICMP khi TTL = 1), TTL (kiểm tra và giảm dần để chống vòng lặp), và địa chỉ MAC của chặng kế tiếp (lấy qua ARP).\n– Thông tin không dùng: Địa chỉ MAC của máy gửi ban đầu (Sender's MAC Address) — địa chỉ MAC chỉ có giá trị trong phạm vi từng mạng LAN cục bộ và được đóng gói lại ở mỗi chặng qua router.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Khi TTL = 1: Bộ định tuyến ngừng chuyển tiếp gói tin và gửi thông báo lỗi ICMP Time Exceeded về máy nguồn.\n▪ Khi TTL > 1: Bộ định tuyến giảm TTL đi 1, sau đó tra bảng định tuyến để chọn giao diện đầu ra và chặng kế tiếp."
      },
      "tables": []
    },
    {
      "id": "ch09-c04",
      "no": 4,
      "title": {
        "zh": "直接傳遞與間接傳遞 (Direct Delivery vs. Indirect Delivery)",
        "vi": "Truyền trực tiếp và Truyền gián tiếp (Direct Delivery vs. Indirect Delivery)"
      },
      "definition": {
        "zh": "在 IP 路由過程中，依據來源節點與目的節點是否位於同一個網路以及是否需要經過路由器轉送，封包傳遞可分為「直接傳遞」與「間接傳遞」兩種形式。",
        "vi": "Trong quá trình định tuyến IP, tùy vào việc nút nguồn và nút đích có nằm trong cùng một mạng hay không và có cần đi qua bộ định tuyến hay không, việc chuyển giao gói tin được chia thành hai hình thức: Truyền trực tiếp (Direct Delivery) và Truyền gián tiếp (Indirect Delivery)."
      },
      "why": {
        "zh": "同一網路內的主機可直接透過區域網路彼此通訊，無需勞煩路由器介入；但跨網路通訊則必須仰賴路由器中繼。區分這兩種傳遞模式有助於釐清何時僅需本地 ARP 解析、何時需透過閘道轉送。",
        "vi": "Các máy chủ trong cùng một mạng có thể giao tiếp thẳng qua mạng cục bộ mà không cần bộ định tuyến can thiệp, trong khi truyền thông liên mạng bắt buộc phải nhờ bộ định tuyến trung chuyển. Phân biệt hai hình thức này giúp xác định rõ khi nào chỉ cần phân giải ARP nội bộ và khi nào phải chuyển tiếp qua cổng (Gateway)."
      },
      "content": {
        "zh": "• 直接傳遞（Direct Delivery）\n– 指 IP 封包由某個節點傳送至位於「同一網路內」的目的節點。\n– 由於在同一網路內進行，傳遞過程中不會通過任何路由器（例如 A1 傳給同在 A 網路的 A2，或最後一站 R3 傳給 F 網路的 F1）。\n• 間接傳遞（Indirect Delivery）\n– 指 IP 封包由某個節點傳送至位於「不同網路中」的目的節點，必須先將 IP 封包轉送給適當的路由器處理。\n– 例如 A1 傳送封包給遠端 F 網路的 F1 時，A1 → R1 → R2 → R3 皆屬於間接傳遞，直到最後一跳 R3 → F1 才為直接傳遞。\n\n公式／規則／範例：\n▪ 跨網段傳送（A1 → F1）＝ 間接傳遞（A1 → R1 → R2 → R3）＋ 最後一跳直接傳遞（R3 → F1）\n▪ 同網段傳送（A1 → A2）＝ 僅使用直接傳遞，不產生間接傳遞",
        "vi": "• Truyền trực tiếp (Direct Delivery)\n– Là việc truyền gói tin IP từ một nút đến nút đích nằm trong \"cùng một mạng\" (Same Network).\n– Do diễn ra trong cùng một mạng nên quá trình truyền không đi qua bất kỳ bộ định tuyến nào (ví dụ: A1 gửi cho A2 cùng mạng A, hoặc chặng cuối từ R3 gửi cho F1 trong mạng F).\n• Truyền gián tiếp (Indirect Delivery)\n– Là việc truyền gói tin IP từ một nút đến nút đích nằm ở \"mạng khác\" (Different Network), bắt buộc phải chuyển tiếp gói tin IP qua bộ định tuyến phù hợp.\n– Ví dụ khi A1 gửi gói tin cho F1 ở mạng F từ xa: các chặng A1 → R1 → R2 → R3 đều là truyền gián tiếp, chỉ đến chặng cuối R3 → F1 mới là truyền trực tiếp.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Truyền liên mạng (A1 → F1) = Truyền gián tiếp (A1 → R1 → R2 → R3) + Chặng cuối truyền trực tiếp (R3 → F1)\n▪ Truyền nội mạng (A1 → A2) = Chỉ dùng truyền trực tiếp, không phát sinh truyền gián tiếp"
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "直接傳遞 (Direct Delivery)",
              "間接傳遞 (Indirect Delivery)"
            ],
            "rows": [
              [
                "來源與目的位置",
                "位於同一個網路內",
                "位於不同的網路中"
              ],
              [
                "是否經過路由器",
                "不會通過路由器",
                "必須先轉送給適當的路由器"
              ],
              [
                "ARP 解析對象",
                "直接解析目的節點的 MAC 位址",
                "解析下一站路由器（閘道）介面的 MAC 位址"
              ],
              [
                "書中範例",
                "A1 → A2；或 R3 → F1",
                "A1 → R1、R1 → R2、R2 → R3"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "Truyền trực tiếp (Direct Delivery)",
              "Truyền gián tiếp (Indirect Delivery)"
            ],
            "rows": [
              [
                "Vị trí nguồn và đích",
                "Nằm trong cùng một mạng",
                "Nằm ở các mạng khác nhau"
              ],
              [
                "Có qua Bộ định tuyến không",
                "Không đi qua Bộ định tuyến (Router)",
                "Phải chuyển tiếp cho Bộ định tuyến phù hợp"
              ],
              [
                "Đối tượng phân giải ARP",
                "Phân giải trực tiếp địa chỉ MAC của nút đích",
                "Phân giải địa chỉ MAC giao diện của router chặng kế tiếp (Gateway)"
              ],
              [
                "Ví dụ trong giáo trình",
                "A1 → A2; hoặc R3 → F1",
                "A1 → R1, R1 → R2, R2 → R3"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch09-c05",
      "no": 5,
      "title": {
        "zh": "路由表的結構與五大欄位 (Routing Table Fields)",
        "vi": "Cấu trúc và Năm trường của Bảng định tuyến (Routing Table Fields)"
      },
      "definition": {
        "zh": "路由表（Routing Table）是一個小型資料庫，每筆路由紀錄記載通往特定網路或主機的路徑資訊；雖然欄位名稱因廠商與作業系統而異，但基本上包含網路位址、網路遮罩、閘道、介面與成本五大欄位。",
        "vi": "Bảng định tuyến (Routing Table) là một cơ sở dữ liệu nhỏ trong đó mỗi bản ghi (Routing Entry) lưu đường đi tới một mạng hoặc máy chủ; dù tên gọi có thể khác nhau tùy nhà sản xuất và hệ điều hành, về cơ bản luôn gồm 5 trường: Địa chỉ mạng (Network Destination), Mặt nạ mạng (Netmask), Cổng (Gateway), Giao diện (Interface) và Chi phí (Metric)."
      },
      "why": {
        "zh": "路由器連接多個網路後，若沒有系統化的路徑索引表，便無法在收到封包時快速判斷應該從哪一個介面送往哪一部路由器。建立標準化的路由表欄位，讓路由器與作業系統（如 Windows）能一致地管理並查詢所有轉送規則。",
        "vi": "Khi bộ định tuyến kết nối nhiều mạng, nếu không có bảng chỉ mục đường đi được cấu trúc hóa, nó không thể xác định nhanh phải đẩy gói tin ra giao diện nào và tới bộ định tuyến nào. Chuẩn hóa các trường trong bảng định tuyến giúp bộ định tuyến và hệ điều hành (như Windows) quản lý và tra cứu quy tắc chuyển tiếp nhất quán."
      },
      "content": {
        "zh": "• 網路位址（Network Destination）與網路遮罩（Netmask）\n– 兩者必須合併解讀，共同定義目的端 IP 位址的範圍（即目的網路）。\n– 為節省路由表空間，紀錄通常代表整個網路；若要代表單一主機，網路位址須填入該主機的 IP 位址，且網路遮罩欄位須填入 255.255.255.255。\n• 介面（Interface）與閘道（Gateway）\n– 介面（Interface）：記錄路由器本身網路介面的 IP 位址（注意：路由表內不會出現網路卡 MAC 位址），封包將從此指定介面轉送出去。\n– 閘道（Gateway）：記錄封包要轉送至下一部路由器的 IP 位址；若目的網路已直接連接在此路由器上，無須再轉送其他路由器，閘道欄位填入本身網路介面的 IP 位址即可。\n• 成本（Metric）\n– 表示該路徑的成本；若兩筆紀錄的網路位址與網路遮罩相同，路由器會優先挑選成本最小的路徑。\n– 一般預設以到達目的網路所需經過的躍程（Hop）數目作為成本，即封包途中經過的路由器數目；但不同路由協定對成本定義不同（例如 OSPF 會依頻寬、延遲等計算）。\n\n公式／規則／範例：\n▪ 單一主機路由紀錄：網路位址 ＝ 主機 IP（如 203.74.205.250），網路遮罩 ＝ 255.255.255.255\n▪ 躍程數（Hop Count）＝ 封包從來源端到目的端所經過的路由器數目（例：經 2 部路由器，Hop = 2，Metric = 2）",
        "vi": "• Địa chỉ mạng (Network Destination) và Mặt nạ mạng (Netmask)\n– Hai trường này phải được đọc kết hợp với nhau để xác định phạm vi địa chỉ IP đích (tức mạng đích - Destination Network).\n– Để tiết kiệm dung lượng bảng định tuyến, một bản ghi thường đại diện cho cả một mạng; nếu đại diện cho một máy chủ đơn lẻ (Host Route), trường Địa chỉ mạng điền IP của máy chủ đó và trường Mặt nạ mạng điền 255.255.255.255.\n• Giao diện (Interface) và Cổng (Gateway)\n– Giao diện (Interface): lưu địa chỉ IP của chính giao diện mạng trên bộ định tuyến (lưu ý: địa chỉ MAC của card mạng không xuất hiện trong bảng định tuyến); gói tin sẽ được xuất qua giao diện này.\n– Cổng (Gateway): ghi địa chỉ IP của bộ định tuyến chặng kế tiếp; nếu mạng đích đã nối trực tiếp vào bộ định tuyến hiện tại (không cần chuyển cho router khác), trường Gateway điền ngay địa chỉ IP của giao diện mạng cục bộ đó.\n• Chi phí (Metric)\n– Biểu thị chi phí của tuyến đường; nếu có hai bản ghi trùng cả Địa chỉ mạng và Mặt nạ mạng, bộ định tuyến sẽ chọn đường có Chi phí (Metric) nhỏ nhất.\n– Thông thường Metric được đặt bằng số bước nhảy (Hop Count) — tức số lượng bộ định tuyến mà gói tin đi qua từ nguồn đến đích; tuy nhiên các giao thức khác nhau có cách tính khác (ví dụ OSPF tính theo băng thông - Bandwidth, độ trễ - Delay).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Bản ghi cho một máy chủ đơn lẻ: Địa chỉ mạng = IP máy chủ (vd: 203.74.205.250), Mặt nạ mạng = 255.255.255.255\n▪ Số bước nhảy (Hop Count) = Số bộ định tuyến đi qua từ nguồn đến đích (vd: qua 2 router -> Hop = 2, Metric = 2)"
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "欄位名稱",
              "英文名稱",
              "核心作用",
              "填寫重點 / 範例"
            ],
            "rows": [
              [
                "網路位址",
                "Network Destination",
                "與遮罩共同定義目的網路範圍",
                "網段位址（203.74.205.0）或單一主機 IP"
              ],
              [
                "網路遮罩",
                "Netmask",
                "界定網路位址與主機位址的分界",
                "網段（255.255.255.0）或單一主機（255.255.255.255）"
              ],
              [
                "閘道",
                "Gateway",
                "指定封包下一站要送往的路由器 IP",
                "遠端網路填下一站路由器介面 IP；直連網路填本機介面 IP"
              ],
              [
                "介面",
                "Interface",
                "指定路由器本身送出封包的網路介面",
                "填入本機對應介面的 IP 位址（不含 MAC 位址）"
              ],
              [
                "成本",
                "Metric",
                "衡量路徑優先順序的代價指標",
                "常見為躍程數（Hop），數值越小越優先"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tên trường",
              "Thuật ngữ tiếng Anh",
              "Vai trò chính",
              "Cách điền / Ví dụ"
            ],
            "rows": [
              [
                "Địa chỉ mạng",
                "Network Destination",
                "Cùng Netmask xác định phạm vi mạng đích",
                "Địa chỉ mạng (203.74.205.0) hoặc IP máy chủ đơn lẻ"
              ],
              [
                "Mặt nạ mạng",
                "Netmask",
                "Phân định phần mạng và phần máy chủ",
                "Mạng con (255.255.255.0) hoặc máy chủ đơn lẻ (255.255.255.255)"
              ],
              [
                "Cổng",
                "Gateway",
                "Chỉ định IP của router chặng kế tiếp",
                "Mạng từ xa điền IP giao diện router kế; mạng nối thẳng điền IP giao diện bản thân"
              ],
              [
                "Giao diện",
                "Interface",
                "Chỉ định giao diện mạng xuất gói tin của router",
                "Điền địa chỉ IP của giao diện tương ứng (không chứa MAC)"
              ],
              [
                "Chi phí",
                "Metric",
                "Chỉ số đánh giá độ ưu tiên đường đi",
                "Thường là số bước nhảy (Hop), giá trị càng nhỏ càng ưu tiên"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch09-c06",
      "no": 6,
      "title": {
        "zh": "路由器決定路徑的步驟與預設路由 (Path Selection & Default Route)",
        "vi": "Các bước Chọn đường đi và Tuyến đường mặc định (Path Selection & Default Route)"
      },
      "definition": {
        "zh": "當路由器收到 IP 封包時，會依序將目的 IP 位址與每筆路由紀錄的網路遮罩進行位元 AND 運算並比對，再依據最長遮罩優先與最小成本原則挑選最適合的路由紀錄；若全無符合紀錄，則交由預設路由（Default Route）轉送。",
        "vi": "Khi nhận gói tin IP, bộ định tuyến thực hiện phép toán AND theo từng bit (Bitwise AND) giữa địa chỉ IP đích và Mặt nạ mạng của từng bản ghi để đối chiếu, sau đó áp dụng quy tắc ưu tiên mặt nạ dài nhất (nhiều bit 1 nhất) và chi phí nhỏ nhất; nếu không khớp bản ghi nào thì dùng Tuyến đường mặc định (Default Route)."
      },
      "why": {
        "zh": "實務上的路由表可能同時存在多筆涵蓋重疊網段的紀錄（例如同時有 /16 與 /24 網段），或包含完全未列出的網際網路外部位址。為了消除比對歧義並確保未知目的地的封包仍有出口，必須定義嚴謹的位元比對流程、精確度優先規則與預設路由。",
        "vi": "Trong thực tế, bảng định tuyến có thể chứa nhiều bản ghi có dải mạng chồng lấn nhau (ví dụ vừa có /16 vừa có /24), hoặc gặp địa chỉ đích ngoài Internet không được liệt kê cụ thể. Để tránh nhập nhằng khi chọn đường và đảm bảo gói tin đi ra ngoài luôn có lối thoát, cần quy trình tính bit chặt chẽ, quy tắc ưu tiên độ chi tiết và tuyến đường mặc định."
      },
      "content": {
        "zh": "• 路由器選擇路徑的五個步驟\n– 步驟 1：將封包的目的 IP 位址與路由紀錄的網路遮罩進行位元 AND 運算。\n– 步驟 2：將運算結果與該筆紀錄的網路位址比較，若兩者相同代表此紀錄適用。\n– 步驟 3：對路由表中的每一筆紀錄重複步驟 1、2；若找不到任何適用紀錄，則使用「預設路由」，將封包轉送給預設路由器處理。\n– 步驟 4：若有多筆紀錄同時符合，挑選「網路遮罩欄位中最多 1」的紀錄（因為 1 越多代表目的網路規模越小、路徑越精確）。\n– 步驟 5：若網路位址與網路遮罩仍相同，則挑選「成本（Metric）最小」的紀錄。\n• 預設路由（Default Route）的表示法\n– 當路由紀錄的網路位址為 0.0.0.0，且網路遮罩也為 0.0.0.0（即 0.0.0.0/0.0.0.0）時，代表該筆紀錄為預設路由。\n– 任何目的 IP 與 0.0.0.0 做位元 AND 運算結果皆為 0.0.0.0，且因遮罩中 1 的數量為 0（最少），故僅在無其他更精確紀錄符合時才會啟用，通常指向對外連接網際網路或 ISP 的路由器。\n\n公式／規則／範例：\n▪ 位元 AND 運算範例：目的 IP 203.74.205.33 AND 遮罩 255.255.255.224 ＝ 203.74.205.32\n▪ 最長遮罩優先範例：203.74.205.0/24（24 個 1）優先於 203.74.0.0/16（16 個 1）\n▪ 預設路由表示法：網路位址 / 網路遮罩 ＝ 0.0.0.0 / 0.0.0.0",
        "vi": "• Năm bước chọn đường đi của Bộ định tuyến\n– Bước 1: Lấy địa chỉ IP đích của gói tin thực hiện phép toán AND theo từng bit (Bitwise AND) với Mặt nạ mạng (Netmask) của bản ghi định tuyến.\n– Bước 2: So sánh kết quả với trường Địa chỉ mạng (Network Destination); nếu giống nhau nghĩa là bản ghi này phù hợp để chuyển tiếp gói tin.\n– Bước 3: Lặp lại bước 1 và 2 cho mọi bản ghi trong bảng; nếu không tìm thấy bản ghi nào phù hợp, sử dụng Tuyến đường mặc định (Default Route) để chuyển gói tin tới bộ định tuyến mặc định.\n– Bước 4: Nếu có nhiều bản ghi cùng khớp, chọn bản ghi có nhiều bit 1 nhất trong trường Mặt nạ mạng (vì càng nhiều bit 1 thì quy mô mạng đích càng nhỏ, đường đi càng chính xác).\n– Bước 5: Nếu vẫn có bản ghi trùng Địa chỉ mạng và Mặt nạ mạng, chọn bản ghi có Chi phí (Metric) nhỏ nhất.\n• Cách biểu diễn Tuyến đường mặc định (Default Route)\n– Bản ghi có Địa chỉ mạng là 0.0.0.0 và Mặt nạ mạng là 0.0.0.0 (tức 0.0.0.0/0.0.0.0) biểu thị Tuyến đường mặc định (Default Route).\n– Mọi IP đích khi AND với 0.0.0.0 đều cho ra 0.0.0.0 nên luôn khớp ở Bước 1–2, nhưng vì có 0 bit 1 trong mặt nạ (ít nhất) nên chỉ được dùng khi không có tuyến đường cụ thể nào khác phù hợp; thường trỏ ra router kết nối Internet hoặc ISP.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Ví dụ phép Bitwise AND: IP đích 203.74.205.33 AND Mặt nạ 255.255.255.224 = 203.74.205.32\n▪ Ưu tiên mặt nạ dài nhất (Longest Prefix Match): 203.74.205.0/24 (24 bit 1) được ưu tiên hơn 203.74.0.0/16 (16 bit 1)\n▪ Tuyến đường mặc định (Default Route): Địa chỉ mạng / Mặt nạ mạng = 0.0.0.0 / 0.0.0.0"
      },
      "tables": []
    },
    {
      "id": "ch09-c07",
      "no": 7,
      "title": {
        "zh": "靜態路由與動態路由建置方式 (Static vs. Dynamic Routing)",
        "vi": "Định tuyến tĩnh và Định tuyến động (Static Routing vs. Dynamic Routing)"
      },
      "definition": {
        "zh": "路由表的建立方式分為「靜態方式（Static）」與「動態方式（Dynamic）」。靜態路由由網管人員手動輸入路由紀錄，適合小型且穩定的網路；動態路由則由動態路由協定自動建立與維護路由表，適合中大型且多變的網路。",
        "vi": "Có hai cách thiết lập bảng định tuyến: Phương thức tĩnh (Static) do quản trị viên mạng nhập thủ công từng bản ghi (phù hợp mạng nhỏ, ổn định) và Phương thức động (Dynamic) do Giao thức định tuyến động (Dynamic Routing Protocol) tự động xây dựng, bảo trì và tính đường đi tối ưu."
      },
      "why": {
        "zh": "在小型網路中手動設定幾筆路由紀錄相當簡單，但當網路規模持續擴大時，路由表資料會以等比級數暴增，且一旦線路斷線或新增網段，人工維護會變得複雜且極易出錯。為了解決人工維護成本過高與無法自動應變拓樸變化的問題，動態路由機制應運而生。",
        "vi": "Ở mạng quy mô nhỏ, việc cấu hình thủ công vài bản ghi định tuyến rất đơn giản; nhưng khi mạng mở rộng, dữ liệu bảng định tuyến tăng vọt theo cấp số nhân, khiến việc thiết lập và sửa đổi thủ công khi có sự cố trở nên phức tạp và dễ sai sót. Để giải quyết gánh nặng quản trị và tự động thích nghi khi cấu trúc mạng thay đổi, cơ chế định tuyến động đã ra đời."
      },
      "content": {
        "zh": "• 靜態路由（Static Routing）與設定工具\n– 由網管人員手動逐一加入路由紀錄，適用於小型且拓樸穩定的網路環境。\n– 硬體路由器（如 Cisco）：通常以 telnet 連上路由器後，使用 ip route 命令新增路由紀錄。\n– 個人電腦（以 Windows 為例）：可在「路由及遠端存取」中設定，或在命令提示字元執行 route 命令（如 route add/change/delete 手動建立或修改，以及用 ROUTE PRINT 查看路由表）。\n• 動態路由（Dynamic Routing）\n– 採用動態方式建立路由表的網路稱為動態路由網路（Dynamic Routing Network）。\n– 負責自動建立、維護動態路由表，並在多重路徑中自動計算最佳路徑的機制稱為動態路由協定（Dynamic Routing Protocol）。\n– 常見兩大演算法機制為距離向量演算法與鏈接狀態演算法。\n\n公式／規則／範例：\n▪ Cisco 路由器指令：telnet 連線後執行 ip route\n▪ Windows 指令：route（手動新增/修改/刪除靜態路由）、ROUTE PRINT（查看路由表）",
        "vi": "• Định tuyến tĩnh (Static Routing) và Công cụ cấu hình\n– Quản trị viên mạng tự tay thêm từng bản ghi vào bảng định tuyến; phù hợp với mạng quy mô nhỏ và ít thay đổi.\n– Bộ định tuyến phần cứng (như Cisco): thường kết nối qua lệnh telnet rồi dùng lệnh ip route để thêm bản ghi.\n– Máy tính làm router (ví dụ Windows): cấu hình trong Routing and Remote Access hoặc chạy lệnh route tại Command Prompt (thêm, sửa, xóa bản ghi tĩnh, và dùng lệnh ROUTE PRINT để xem bảng định tuyến).\n• Định tuyến động (Dynamic Routing)\n– Mạng thiết lập bảng định tuyến theo cách tự động gọi là Mạng định tuyến động (Dynamic Routing Network).\n– Cơ chế chịu trách nhiệm tự động xây dựng, duy trì bảng định tuyến động và tính toán đường đi tối ưu khi có nhiều tuyến đường gọi là Giao thức định tuyến động (Dynamic Routing Protocol).\n– Hai cơ chế thuật toán phổ biến là Thuật toán Vector khoảng cách và Thuật toán Trạng thái liên kết.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Lệnh trên Router Cisco: kết nối bằng telnet rồi dùng lệnh ip route\n▪ Lệnh trên Windows: route (tạo/sửa/xóa định tuyến tĩnh thủ công), ROUTE PRINT (xem bảng định tuyến)"
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "靜態路由 (Static Routing)",
              "動態路由 (Dynamic Routing)"
            ],
            "rows": [
              [
                "建立與維護方式",
                "網管人員手動逐一輸入與更新",
                "由動態路由協定自動交換、建立與維護"
              ],
              [
                "適用網路規模",
                "小型且拓樸穩定的網路",
                "中大型或具多重路徑的複雜網路"
              ],
              [
                "拓樸變更應變",
                "需人工重新修改設定，反應慢",
                "路由器自動偵測並重新計算最佳路徑"
              ],
              [
                "設定工具與機制",
                "Cisco ip route、Windows route 命令",
                "距離向量演算法（RIP）、鏈接狀態演算法（OSPF）"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "Định tuyến tĩnh (Static Routing)",
              "Định tuyến động (Dynamic Routing)"
            ],
            "rows": [
              [
                "Cách thiết lập và bảo trì",
                "Quản trị viên nhập và cập nhật thủ công từng bản ghi",
                "Giao thức định tuyến động tự động trao đổi và cập nhật"
              ],
              [
                "Quy mô mạng phù hợp",
                "Mạng nhỏ và cấu trúc ổn định",
                "Mạng vừa, lớn hoặc có nhiều tuyến đường dự phòng"
              ],
              [
                "Phản ứng khi thay đổi cấu trúc",
                "Phải sửa tay, phản ứng chậm",
                "Router tự phát hiện và tính lại đường đi tối ưu"
              ],
              [
                "Công cụ / Cơ chế tiêu biểu",
                "Cisco ip route, lệnh route trên Windows",
                "Thuật toán Vector khoảng cách (RIP), Trạng thái liên kết (OSPF)"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch09-c08",
      "no": 8,
      "title": {
        "zh": "動態路由演算法與常見協定 (Distance Vector vs. Link-State & Routing Protocols)",
        "vi": "Thuật toán và Giao thức Định tuyến động: Vector khoảng cách vs. Trạng thái liên kết (Dynamic Routing Algorithms & Protocols)"
      },
      "definition": {
        "zh": "動態路由演算法主要分為「距離向量演算法（Distance Vector Algorithm）」與「鏈接狀態演算法（Link-State Algorithm）」，分別對應如 RIP、OSPF、IS-IS 等內部網路協定，而跨網際網路（如 ISP 之間）則使用邊界閘道協定 BGP。",
        "vi": "Thuật toán định tuyến động chia làm hai nhóm chính: Thuật toán Vector khoảng cách (Distance Vector Algorithm) và Thuật toán Trạng thái liên kết (Link-State Algorithm), tương ứng với các giao thức nội vùng như RIP, OSPF, IS-IS, còn định tuyến liên mạng giữa các ISP sử dụng giao thức BGP (Border Gateway Protocol)."
      },
      "why": {
        "zh": "早期的距離向量演算法雖然運作單純，但僅以路由器數量（躍程）估算成本、忽略頻寬差異，且容易發生路由迴圈、收斂時間長並佔用頻寬。為克服這些限制，後續發展出能掌握全網拓樸與連線品質的鏈接狀態演算法，以及專用於跨自治系統的 BGP。",
        "vi": "Thuật toán Vector khoảng cách tuy đơn giản nhưng chỉ tính chi phí bằng số router (Hop) mà bỏ qua băng thông đường truyền, dễ gây vòng lặp định tuyến (Routing Loop), thời gian hội tụ (Convergence Time) chậm và tốn băng thông do quảng bá định kỳ. Để khắc phục các nhược điểm này ở mạng lớn, Thuật toán Trạng thái liên kết và giao thức liên miền BGP đã được phát triển."
      },
      "content": {
        "zh": "• 距離向量演算法（Distance Vector Algorithm）\n– 運作原理：每部路由器定期將自己的路由表廣播給鄰接路由器，記錄各網路的距離（經過幾個躍程）與向量（經由哪個介面／方向）。\n– 收到廣播的三步驟核對：（1）若為未記錄的新網路則新增；（2）若由同一部路由器發出則更新；（3）若非同一路由器發出，則比對路徑成本，成本較小才更新。\n– 三大缺點：（1）僅以躍程數當成本，未考慮線路頻寬（如 100Mbps 與 1Gbps 視為相同）；（2）故障時易引發「路由迴圈」；（3）收斂時間隨路由器數量增加而大幅延長，且定期廣播佔用網路頻寬，故不適合中、大型網路。\n• 鏈接狀態演算法（Link-State Algorithm / SPF / Dijkstra）\n– 運作原理：每部路由器將所有連接的狀態（連線類型、成本、相鄰路由器）通知其他路由器並向外轉送，使全網每部路由器都能取得所有連線狀態，再以最短路徑優先（SPF, Shortest Path First，又稱 Dijkstra 演算法）建立代表全網地圖的樹狀結構並產生路由表。\n– 優缺點：收斂時間短、拓樸改變時主動通知、較不會產生路由迴圈，且能知道路徑中所有路由器與狀態；但運算較複雜，需要較強的計算能力與較多記憶體空間。\n• 常見動態路由協定分類\n– 距離向量路由協定：RIP（Routing Information Protocol），適用於小型或公司內部網路，不適合大型或跨國網路。\n– 鏈接狀態路由協定：OSPF（Open Shortest Path First，會依頻寬、延遲等因素計算成本）、IS-IS（Intermediate System to Intermediate System）。\n– 網際網路路由協定（如 ISP 之間）：BGP（Border Gateway Protocol）。\n\n公式／規則／範例：\n▪ 距離向量兩要素：距離（Hop 躍程數）＋ 向量（輸出介面方向）\n▪ SPF 演算法 ＝ Shortest Path First ＝ Dijkstra 演算法（依 Edsger Dijkstra 命名）",
        "vi": "• Thuật toán Vector khoảng cách (Distance Vector Algorithm)\n– Nguyên lý: Mỗi bộ định tuyến định kỳ quảng bá (Broadcast) bảng định tuyến của mình cho các router láng giềng để ghi nhận khoảng cách (Distance — số bước nhảy Hop) và hướng đi (Vector — qua giao diện nào).\n– Ba bước đối chiếu khi nhận bản ghi: (1) Chưa có trong bảng thì thêm mới; (2) Do cùng một router phát ra thì cập nhật; (3) Khác router phát thì so sánh chi phí, nếu chi phí nhỏ hơn mới cập nhật.\n– Ba nhược điểm lớn: (1) Chỉ dùng số router làm chi phí mà không xét thuộc tính đường truyền (như 100Mbps hay 1Gbps); (2) Khi đứt kết nối dễ phát sinh \"Vòng lặp định tuyến\" (Routing Loop); (3) Thời gian hội tụ (Convergence Time) tăng mạnh theo số lượng router và quảng bá định kỳ chiếm băng thông, nên không phù hợp cho mạng vừa và lớn.\n• Thuật toán Trạng thái liên kết (Link-State Algorithm / SPF / Dijkstra)\n– Nguyên lý: Mỗi router gửi thông tin trạng thái của mọi kết nối (loại đường dây, chi phí, router kế cận) cho các router khác và lan truyền ra toàn mạng, nhờ đó mọi router đều nắm được trạng thái toàn bộ các liên kết, rồi chạy thuật toán Ưu tiên đường đi ngắn nhất SPF (Shortest Path First — còn gọi là thuật toán Dijkstra) để dựng cây bản đồ mạng và lập bảng định tuyến.\n– Ưu và nhược điểm: Chủ động thông báo ngay khi cấu trúc mạng (Topology) đổi nên thời gian hội tụ ngắn, ít bị vòng lặp định tuyến và biết rõ mọi router trên đường đi; nhược điểm là tính toán phức tạp hơn, đòi hỏi CPU mạnh và nhiều bộ nhớ (Memory).\n• Phân loại các Giao thức định tuyến động (Dynamic Routing Protocols) phổ biến\n– Giao thức Vector khoảng cách: RIP (Routing Information Protocol) — phù hợp mạng nội bộ công ty quy mô nhỏ, không phù hợp mạng lớn hay mạng liên quốc gia.\n– Giao thức Trạng thái liên kết: OSPF (Open Shortest Path First — tính chi phí theo băng thông, độ trễ, v.v.), IS-IS (Intermediate System to Intermediate System).\n– Giao thức định tuyến liên mạng (ví dụ giữa các ISP): BGP (Border Gateway Protocol).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Hai yếu tố của Vector khoảng cách: Khoảng cách (Distance = Hop Count) + Hướng (Vector = Outgoing Interface)\n▪ Thuật toán SPF = Shortest Path First = Thuật toán Dijkstra (đặt theo tên tác giả Edsger Dijkstra)"
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "距離向量演算法 (Distance Vector)",
              "鏈接狀態演算法 (Link-State)"
            ],
            "rows": [
              [
                "代表演算法 / 協定",
                "RIP",
                "OSPF、IS-IS（採用 SPF / Dijkstra 演算法）"
              ],
              [
                "交換資訊內容",
                "定期向鄰居廣播完整路由表",
                "將所有連線狀態（類型、成本、鄰居）擴散至全網"
              ],
              [
                "路由器視野",
                "只知經過哪個介面及幾個躍程，不知經過哪些路由器",
                "掌握全網所有路由器與連線狀態，建構樹狀拓樸"
              ],
              [
                "成本計算依據",
                "躍程數（Hop Count），不考慮頻寬與速度",
                "可依頻寬、延遲等連線屬性計算（如 OSPF）"
              ],
              [
                "收斂速度與迴圈風險",
                "收斂慢，拓樸變動時易引發路由迴圈",
                "拓樸變動主動通知，收斂時間短，不易產生迴圈"
              ],
              [
                "資源需求與適用規模",
                "運作單純、資源需求低；僅適合小型網路",
                "需較高 CPU 與記憶體資源；適合中、大型網路"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "Thuật toán Vector khoảng cách (Distance Vector)",
              "Thuật toán Trạng thái liên kết (Link-State)"
            ],
            "rows": [
              [
                "Thuật toán / Giao thức tiêu biểu",
                "RIP",
                "OSPF, IS-IS (dùng thuật toán SPF / Dijkstra)"
              ],
              [
                "Thông tin trao đổi",
                "Định kỳ quảng bá toàn bộ bảng định tuyến cho láng giềng",
                "Phát tán trạng thái mọi kết nối (loại dây, chi phí, láng giềng) ra toàn mạng"
              ],
              [
                "Tầm nhìn của Router",
                "Chỉ biết đi qua giao diện nào và mấy Hop, không biết đi qua cụ thể những router nào",
                "Biết toàn bộ các router và trạng thái liên kết, dựng cây cấu trúc mạng"
              ],
              [
                "Căn cứ tính chi phí (Metric)",
                "Số bước nhảy (Hop Count), bỏ qua băng thông/tốc độ",
                "Tính theo băng thông, độ trễ và thuộc tính đường truyền (như OSPF)"
              ],
              [
                "Tốc độ hội tụ & Vòng lặp",
                "Hội tụ chậm, dễ xảy ra vòng lặp định tuyến (Routing Loop)",
                "Chủ động báo khi đổi cấu trúc, hội tụ nhanh, hạn chế vòng lặp"
              ],
              [
                "Yêu cầu phần cứng & Quy mô",
                "Đơn giản, ít tốn tài nguyên; chỉ hợp mạng nhỏ",
                "Cần CPU và bộ nhớ lớn hơn; phù hợp mạng vừa và lớn"
              ]
            ]
          }
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "net-ch09-q001",
      "chapter": "ch09",
      "no": 1,
      "question": {
        "zh": "在 Windows 作業系統中可用 route 命令來手動建立路由表內容，此種路由稱為？",
        "vi": "在 Windows 作業系統中可用 route 命令來手動建立路由表內容，此種路由稱為？"
      },
      "options": [
        {
          "key": "A",
          "zh": "即時路由",
          "vi": "即時路由"
        },
        {
          "key": "B",
          "zh": "使用者路由",
          "vi": "使用者路由"
        },
        {
          "key": "C",
          "zh": "快取路由",
          "vi": "快取路由"
        },
        {
          "key": "D",
          "zh": "靜態路由",
          "vi": "靜態路由"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "\"即時路由\" (Định tuyến tức thời) không phải là phân loại phương thức lập bảng định tuyến trong mạng IP; giáo trình chỉ chia thành định tuyến tĩnh (Static) và định tuyến động (Dynamic).",
          "vi": "\"即時路由\" (Định tuyến tức thời) không phải là phân loại phương thức lập bảng định tuyến trong mạng IP; giáo trình chỉ chia thành định tuyến tĩnh (Static) và định tuyến động (Dynamic)."
        },
        "B": {
          "zh": "\"使用者路由\" (Định tuyến người dùng) là thuật ngữ gây nhiễu; dù do người quản trị nhập tay bằng lệnh route, thuật ngữ chuẩn của loại định tuyến này là định tuyến tĩnh (Static Routing).",
          "vi": "\"使用者路由\" (Định tuyến người dùng) là thuật ngữ gây nhiễu; dù do người quản trị nhập tay bằng lệnh route, thuật ngữ chuẩn của loại định tuyến này là định tuyến tĩnh (Static Routing)."
        },
        "C": {
          "zh": "\"快取路由\" (Định tuyến bộ nhớ đệm / Cache Routing) chỉ việc lưu tạm kết quả tra cứu đường đi trong bộ nhớ đệm, không phải tên gọi của cơ chế nhập tay bằng lệnh route.",
          "vi": "\"快取路由\" (Định tuyến bộ nhớ đệm / Cache Routing) chỉ việc lưu tạm kết quả tra cứu đường đi trong bộ nhớ đệm, không phải tên gọi của cơ chế nhập tay bằng lệnh route."
        },
        "D": {
          "zh": "Theo mục 9-3-1 trong giáo trình, định tuyến tĩnh (Static Routing / 靜態路由) là phương thức do quản trị viên mạng nhập thủ công từng bản ghi vào bảng định tuyến (Routing Table). Trong hệ điều hành Windows, quản trị viên có thể mở Command Prompt và chạy lệnh route để thêm, sửa hoặc xóa các bản ghi định tuyến thủ công này.",
          "vi": "Theo mục 9-3-1 trong giáo trình, định tuyến tĩnh (Static Routing / 靜態路由) là phương thức do quản trị viên mạng nhập thủ công từng bản ghi vào bảng định tuyến (Routing Table). Trong hệ điều hành Windows, quản trị viên có thể mở Command Prompt và chạy lệnh route để thêm, sửa hoặc xóa các bản ghi định tuyến thủ công này."
        }
      },
      "tip": {
        "zh": "Hễ thấy từ khóa \"手動建立路由表\" (lập bảng định tuyến thủ công) hoặc lệnh route / ip route là chọn ngay \"靜態路由\" (Static Routing).",
        "vi": "Hễ thấy từ khóa \"手動建立路由表\" (lập bảng định tuyến thủ công) hoặc lệnh route / ip route là chọn ngay \"靜態路由\" (Static Routing)."
      },
      "theoryLink": {
        "zh": "Xem Chương 9 (Ch09) – Khái niệm 7: Định tuyến tĩnh và Định tuyến động (Static Routing vs. Dynamic Routing)",
        "vi": "Xem Chương 9 (Ch09) – Khái niệm 7: Định tuyến tĩnh và Định tuyến động (Static Routing vs. Dynamic Routing)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch09-q002",
      "chapter": "ch09",
      "no": 2,
      "question": {
        "zh": "下面哪一筆記錄是預設路由？（目的位址/網路遮罩）",
        "vi": "下面哪一筆記錄是預設路由？（目的位址/網路遮罩）"
      },
      "options": [
        {
          "key": "A",
          "zh": "0.0.0.0/0.0.0.0",
          "vi": "0.0.0.0/0.0.0.0"
        },
        {
          "key": "B",
          "zh": "255.255.255.255/0.0.0.0",
          "vi": "255.255.255.255/0.0.0.0"
        },
        {
          "key": "C",
          "zh": "255.255.255.0/255.255.255.0",
          "vi": "255.255.255.0/255.255.255.0"
        },
        {
          "key": "D",
          "zh": "0.0.0.0/255.255.255.255",
          "vi": "0.0.0.0/255.255.255.255"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo phần Tip ở mục 9-3-1 (Ví dụ 3), bản ghi có Địa chỉ mạng đích (Network Destination) là 0.0.0.0 và Mặt nạ mạng (Netmask) là 0.0.0.0 (0.0.0.0/0.0.0.0) chính là Tuyến đường mặc định (Default Route / 預設路由). Khi thực hiện phép toán AND theo từng bit giữa bất kỳ địa chỉ IP đích nào với mặt nạ 0.0.0.0, kết quả luôn bằng 0.0.0.0 và khớp với tuyến đường này khi không có bản ghi cụ thể nào khác phù hợp.",
          "vi": "Theo phần Tip ở mục 9-3-1 (Ví dụ 3), bản ghi có Địa chỉ mạng đích (Network Destination) là 0.0.0.0 và Mặt nạ mạng (Netmask) là 0.0.0.0 (0.0.0.0/0.0.0.0) chính là Tuyến đường mặc định (Default Route / 預設路由). Khi thực hiện phép toán AND theo từng bit giữa bất kỳ địa chỉ IP đích nào với mặt nạ 0.0.0.0, kết quả luôn bằng 0.0.0.0 và khớp với tuyến đường này khi không có bản ghi cụ thể nào khác phù hợp."
        },
        "B": {
          "zh": "255.255.255.255/0.0.0.0 đặt địa chỉ đích là địa chỉ quảng bá giới hạn (255.255.255.255), khi lấy IP đích bất kỳ AND với 0.0.0.0 sẽ ra 0.0.0.0 chứ không thể bằng 255.255.255.255.",
          "vi": "255.255.255.255/0.0.0.0 đặt địa chỉ đích là địa chỉ quảng bá giới hạn (255.255.255.255), khi lấy IP đích bất kỳ AND với 0.0.0.0 sẽ ra 0.0.0.0 chứ không thể bằng 255.255.255.255."
        },
        "C": {
          "zh": "255.255.255.0/255.255.255.0 không phải tuyến đường mặc định; địa chỉ đích 255.255.255.0 không phải địa chỉ mạng mặc định và mặt nạ 255.255.255.0 là mặt nạ của mạng lớp C (/24).",
          "vi": "255.255.255.0/255.255.255.0 không phải tuyến đường mặc định; địa chỉ đích 255.255.255.0 không phải địa chỉ mạng mặc định và mặt nạ 255.255.255.0 là mặt nạ của mạng lớp C (/24)."
        },
        "D": {
          "zh": "0.0.0.0/255.255.255.255 dùng mặt nạ toàn bit 1 (255.255.255.255, tức mặt nạ dành cho một máy chủ đơn lẻ), nên chỉ khớp đúng duy nhất địa chỉ 0.0.0.0 chứ không thể hứng mọi IP đích khác.",
          "vi": "0.0.0.0/255.255.255.255 dùng mặt nạ toàn bit 1 (255.255.255.255, tức mặt nạ dành cho một máy chủ đơn lẻ), nên chỉ khớp đúng duy nhất địa chỉ 0.0.0.0 chứ không thể hứng mọi IP đích khác."
        }
      },
      "tip": {
        "zh": "Nhớ quy tắc Tuyến đường mặc định (Default Route): cả Địa chỉ đích và Mặt nạ mạng đều toàn số 0 (0.0.0.0/0.0.0.0).",
        "vi": "Nhớ quy tắc Tuyến đường mặc định (Default Route): cả Địa chỉ đích và Mặt nạ mạng đều toàn số 0 (0.0.0.0/0.0.0.0)."
      },
      "theoryLink": {
        "zh": "Xem Chương 9 (Ch09) – Khái niệm 6: Các bước Chọn đường đi và Tuyến đường mặc định",
        "vi": "Xem Chương 9 (Ch09) – Khái niệm 6: Các bước Chọn đường đi và Tuyến đường mặc định"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch09-q003",
      "chapter": "ch09",
      "no": 3,
      "question": {
        "zh": "距離向量演算法依據何項資訊來推算路徑成本？",
        "vi": "距離向量演算法依據何項資訊來推算路徑成本？"
      },
      "options": [
        {
          "key": "A",
          "zh": "傳輸速度",
          "vi": "傳輸速度"
        },
        {
          "key": "B",
          "zh": "躍程",
          "vi": "躍程"
        },
        {
          "key": "C",
          "zh": "頻寬",
          "vi": "頻寬"
        },
        {
          "key": "D",
          "zh": "線路品質",
          "vi": "線路品質"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "\"傳輸速度\" (Tốc độ truyền) không được thuật toán Vector khoảng cách xem xét; đây chính là nhược điểm được giáo trình nêu rõ (coi đường 100Mbps và 1Gbps ngang nhau miễn cùng số router).",
          "vi": "\"傳輸速度\" (Tốc độ truyền) không được thuật toán Vector khoảng cách xem xét; đây chính là nhược điểm được giáo trình nêu rõ (coi đường 100Mbps và 1Gbps ngang nhau miễn cùng số router)."
        },
        "B": {
          "zh": "Theo mục 9-3-2, Thuật toán Vector khoảng cách (Distance Vector Algorithm / 距離向量演算法) sử dụng số lượng bộ định tuyến mà gói tin phải đi qua — tức số bước nhảy (Hop Count / 躍程) — làm chi phí đường đi (Metric). Mỗi lần trao đổi bảng định tuyến qua một router, chi phí bản ghi được cộng thêm 1.",
          "vi": "Theo mục 9-3-2, Thuật toán Vector khoảng cách (Distance Vector Algorithm / 距離向量演算法) sử dụng số lượng bộ định tuyến mà gói tin phải đi qua — tức số bước nhảy (Hop Count / 躍程) — làm chi phí đường đi (Metric). Mỗi lần trao đổi bảng định tuyến qua một router, chi phí bản ghi được cộng thêm 1."
        },
        "C": {
          "zh": "\"頻寬\" (Băng thông - Bandwidth) là yếu tố được các giao thức Trạng thái liên kết như OSPF dùng để tính chi phí (Metric), không phải của Vector khoảng cách.",
          "vi": "\"頻寬\" (Băng thông - Bandwidth) là yếu tố được các giao thức Trạng thái liên kết như OSPF dùng để tính chi phí (Metric), không phải của Vector khoảng cách."
        },
        "D": {
          "zh": "\"線路品質\" (Chất lượng đường truyền) tương tự độ trễ hay băng thông, thuộc phạm vi cân nhắc của các giao thức như OSPF chứ không được Vector khoảng cách sử dụng.",
          "vi": "\"線路品質\" (Chất lượng đường truyền) tương tự độ trễ hay băng thông, thuộc phạm vi cân nhắc của các giao thức như OSPF chứ không được Vector khoảng cách sử dụng."
        }
      },
      "tip": {
        "zh": "Vector khoảng cách (Distance Vector / RIP) chỉ đếm số router đi qua = 躍程 (Hop); chỉ có Link-State (OSPF) mới xét băng thông, tốc độ và độ trễ.",
        "vi": "Vector khoảng cách (Distance Vector / RIP) chỉ đếm số router đi qua = 躍程 (Hop); chỉ có Link-State (OSPF) mới xét băng thông, tốc độ và độ trễ."
      },
      "theoryLink": {
        "zh": "Xem Chương 9 (Ch09) – Khái niệm 8: Thuật toán và Giao thức Định tuyến động",
        "vi": "Xem Chương 9 (Ch09) – Khái niệm 8: Thuật toán và Giao thức Định tuyến động"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch09-q004",
      "chapter": "ch09",
      "no": 4,
      "question": {
        "zh": "下列何者不會出現在 Windows 的路由表中？",
        "vi": "下列何者不會出現在 Windows 的路由表中？"
      },
      "options": [
        {
          "key": "A",
          "zh": "網路卡 MAC 位址",
          "vi": "網路卡 MAC 位址"
        },
        {
          "key": "B",
          "zh": "成本",
          "vi": "成本"
        },
        {
          "key": "C",
          "zh": "閘道",
          "vi": "閘道"
        },
        {
          "key": "D",
          "zh": "網路遮罩",
          "vi": "網路遮罩"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 9-2-1, bảng định tuyến (Routing Table) cơ bản gồm 5 trường: Địa chỉ mạng (Network Destination), Mặt nạ mạng (Netmask / 網路遮罩), Cổng (Gateway / 閘道), Giao diện (Interface — ghi địa chỉ IP của giao diện mạng trên thiết bị) và Chi phí (Metric / 成本). Bảng định tuyến hoạt động ở tầng mạng (tầng 3) nên không chứa địa chỉ MAC của card mạng (網路卡 MAC 位址); việc phân giải địa chỉ MAC được thực hiện động qua ARP khi chuyển khung dữ liệu ở tầng 2.",
          "vi": "Theo mục 9-2-1, bảng định tuyến (Routing Table) cơ bản gồm 5 trường: Địa chỉ mạng (Network Destination), Mặt nạ mạng (Netmask / 網路遮罩), Cổng (Gateway / 閘道), Giao diện (Interface — ghi địa chỉ IP của giao diện mạng trên thiết bị) và Chi phí (Metric / 成本). Bảng định tuyến hoạt động ở tầng mạng (tầng 3) nên không chứa địa chỉ MAC của card mạng (網路卡 MAC 位址); việc phân giải địa chỉ MAC được thực hiện động qua ARP khi chuyển khung dữ liệu ở tầng 2."
        },
        "B": {
          "zh": "\"成本\" (Metric / Chi phí) là một trong 5 cột cơ bản luôn xuất hiện trong bảng định tuyến (trên Windows ROUTE PRINT hiển thị ở cột Metric).",
          "vi": "\"成本\" (Metric / Chi phí) là một trong 5 cột cơ bản luôn xuất hiện trong bảng định tuyến (trên Windows ROUTE PRINT hiển thị ở cột Metric)."
        },
        "C": {
          "zh": "\"閘道\" (Gateway / Cổng) là cột bắt buộc trong bảng định tuyến để biết địa chỉ IP của bước nhảy kế tiếp (trên Windows hiển thị ở cột Gateway).",
          "vi": "\"閘道\" (Gateway / Cổng) là cột bắt buộc trong bảng định tuyến để biết địa chỉ IP của bước nhảy kế tiếp (trên Windows hiển thị ở cột Gateway)."
        },
        "D": {
          "zh": "\"網路遮罩\" (Netmask / Mặt nạ mạng) luôn có mặt trong bảng định tuyến để kết hợp với Địa chỉ mạng xác định dải mạng đích (trên Windows hiển thị ở cột Netmask).",
          "vi": "\"網路遮罩\" (Netmask / Mặt nạ mạng) luôn có mặt trong bảng định tuyến để kết hợp với Địa chỉ mạng xác định dải mạng đích (trên Windows hiển thị ở cột Netmask)."
        }
      },
      "tip": {
        "zh": "Bảng định tuyến chỉ lưu địa chỉ IP (Network, Netmask, Gateway, Interface IP) và Metric; địa chỉ MAC do bảng ARP (lệnh arp -a) quản lý chứ không nằm trong bảng định tuyến.",
        "vi": "Bảng định tuyến chỉ lưu địa chỉ IP (Network, Netmask, Gateway, Interface IP) và Metric; địa chỉ MAC do bảng ARP (lệnh arp -a) quản lý chứ không nằm trong bảng định tuyến."
      },
      "theoryLink": {
        "zh": "Xem Chương 9 (Ch09) – Khái niệm 5: Cấu trúc và Năm trường của Bảng định tuyến",
        "vi": "Xem Chương 9 (Ch09) – Khái niệm 5: Cấu trúc và Năm trường của Bảng định tuyến"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch09-q005",
      "chapter": "ch09",
      "no": 5,
      "question": {
        "zh": "關於 RIP 協定，下列敘述何者錯誤？",
        "vi": "關於 RIP 協定，下列敘述何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "採用距離向量演算法",
          "vi": "採用距離向量演算法"
        },
        {
          "key": "B",
          "zh": "屬於動態路由協定",
          "vi": "屬於動態路由協定"
        },
        {
          "key": "C",
          "zh": "適用於公司內部網路",
          "vi": "適用於公司內部網路"
        },
        {
          "key": "D",
          "zh": "適用於跨國之間的網際網路",
          "vi": "適用於跨國之間的網際網路"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Phát biểu A đúng: mục 9-3-2 liệt kê rõ RIP là giao thức định tuyến dùng Thuật toán Vector khoảng cách (Distance Vector Routing Protocol).",
          "vi": "Phát biểu A đúng: mục 9-3-2 liệt kê rõ RIP là giao thức định tuyến dùng Thuật toán Vector khoảng cách (Distance Vector Routing Protocol)."
        },
        "B": {
          "zh": "Phát biểu B đúng: RIP là một trong các Giao thức định tuyến động (Dynamic Routing Protocol) tiêu biểu tự động duy trì bảng định tuyến.",
          "vi": "Phát biểu B đúng: RIP là một trong các Giao thức định tuyến động (Dynamic Routing Protocol) tiêu biểu tự động duy trì bảng định tuyến."
        },
        "C": {
          "zh": "Phát biểu C đúng: do quy mô nhỏ và ít router hơn Internet công cộng, RIP phù hợp dùng trong mạng nội bộ công ty quy mô nhỏ hoặc vừa nhỏ.",
          "vi": "Phát biểu C đúng: do quy mô nhỏ và ít router hơn Internet công cộng, RIP phù hợp dùng trong mạng nội bộ công ty quy mô nhỏ hoặc vừa nhỏ."
        },
        "D": {
          "zh": "RIP (Routing Information Protocol) sử dụng Thuật toán Vector khoảng cách (Distance Vector Algorithm), có nhược điểm là thời gian hội tụ (Convergence Time) tăng mạnh khi số router nhiều, dễ phát sinh vòng lặp định tuyến (Routing Loop) và quảng bá định kỳ gây tốn băng thông. Giáo trình khẳng định rõ cơ chế này không phù hợp cho mạng vừa và lớn; còn mạng Internet liên quốc gia (như giữa các ISP) phải dùng giao thức BGP (Border Gateway Protocol), nên phát biểu D nói RIP phù hợp cho mạng Internet liên quốc gia là SAI.",
          "vi": "RIP (Routing Information Protocol) sử dụng Thuật toán Vector khoảng cách (Distance Vector Algorithm), có nhược điểm là thời gian hội tụ (Convergence Time) tăng mạnh khi số router nhiều, dễ phát sinh vòng lặp định tuyến (Routing Loop) và quảng bá định kỳ gây tốn băng thông. Giáo trình khẳng định rõ cơ chế này không phù hợp cho mạng vừa và lớn; còn mạng Internet liên quốc gia (như giữa các ISP) phải dùng giao thức BGP (Border Gateway Protocol), nên phát biểu D nói RIP phù hợp cho mạng Internet liên quốc gia là SAI."
        }
      },
      "tip": {
        "zh": "Nhớ cặp giao thức theo quy mô: RIP = nội bộ nhỏ (Distance Vector); OSPF/IS-IS = mạng vừa & lớn (Link-State); BGP = liên mạng giữa các ISP / quốc gia.",
        "vi": "Nhớ cặp giao thức theo quy mô: RIP = nội bộ nhỏ (Distance Vector); OSPF/IS-IS = mạng vừa & lớn (Link-State); BGP = liên mạng giữa các ISP / quốc gia."
      },
      "theoryLink": {
        "zh": "Xem Chương 9 (Ch09) – Khái niệm 8: Thuật toán và Giao thức Định tuyến động",
        "vi": "Xem Chương 9 (Ch09) – Khái niệm 8: Thuật toán và Giao thức Định tuyến động"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch09-q006",
      "chapter": "ch09",
      "no": 6,
      "question": {
        "zh": "若有兩筆路由記錄的網路位址與網路遮罩相同，則路由器會挑選何者來使用？",
        "vi": "若有兩筆路由記錄的網路位址與網路遮罩相同，則路由器會挑選何者來使用？"
      },
      "options": [
        {
          "key": "A",
          "zh": "成本最大的路徑",
          "vi": "成本最大的路徑"
        },
        {
          "key": "B",
          "zh": "成本最小的路徑",
          "vi": "成本最小的路徑"
        },
        {
          "key": "C",
          "zh": "排列在前面的路徑",
          "vi": "排列在前面的路徑"
        },
        {
          "key": "D",
          "zh": "排列在後面的路徑",
          "vi": "排列在後面的路徑"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "\"成本最大的路徑\" (Đường có chi phí lớn nhất) đi ngược lại nguyên tắc tối ưu hóa định tuyến; chi phí lớn nghĩa là qua nhiều bước nhảy hơn hoặc đường truyền kém hơn.",
          "vi": "\"成本最大的路徑\" (Đường có chi phí lớn nhất) đi ngược lại nguyên tắc tối ưu hóa định tuyến; chi phí lớn nghĩa là qua nhiều bước nhảy hơn hoặc đường truyền kém hơn."
        },
        "B": {
          "zh": "Theo mục 9-2-1 (phần Chi phí) và bước 5 của mục 9-2-2, trường Chi phí (Metric / 成本) đại diện cho giá thành đường truyền. Khi có hai bản ghi định tuyến trùng nhau cả Địa chỉ mạng (Network Destination) và Mặt nạ mạng (Netmask), bộ định tuyến sẽ ưu tiên chọn tuyến đường có Chi phí nhỏ nhất (成本最小的路徑).",
          "vi": "Theo mục 9-2-1 (phần Chi phí) và bước 5 của mục 9-2-2, trường Chi phí (Metric / 成本) đại diện cho giá thành đường truyền. Khi có hai bản ghi định tuyến trùng nhau cả Địa chỉ mạng (Network Destination) và Mặt nạ mạng (Netmask), bộ định tuyến sẽ ưu tiên chọn tuyến đường có Chi phí nhỏ nhất (成本最小的路徑)."
        },
        "C": {
          "zh": "\"排列在前面的路徑\" (Đường xếp ở phía trước) không phải tiêu chí quyết định khi Metric khác nhau; bộ định tuyến so sánh giá trị Metric chứ không chọn bừa theo thứ tự dòng.",
          "vi": "\"排列在前面的路徑\" (Đường xếp ở phía trước) không phải tiêu chí quyết định khi Metric khác nhau; bộ định tuyến so sánh giá trị Metric chứ không chọn bừa theo thứ tự dòng."
        },
        "D": {
          "zh": "\"排列在後面的路徑\" (Đường xếp ở phía sau) không đúng nguyên tắc định tuyến: bộ định tuyến chỉ so sánh giá trị chi phí (Metric) nhỏ nhất chứ không dựa vào vị trí dòng đứng sau trong bảng.",
          "vi": "\"排列在後面的路徑\" (Đường xếp ở phía sau) không đúng nguyên tắc định tuyến: bộ định tuyến chỉ so sánh giá trị chi phí (Metric) nhỏ nhất chứ không dựa vào vị trí dòng đứng sau trong bảng."
        }
      },
      "tip": {
        "zh": "Thứ tự ưu tiên khi nhiều bản ghi cùng khớp: (1) Mặt nạ nhiều bit 1 nhất (dài nhất) -> (2) Chi phí (Metric) nhỏ nhất.",
        "vi": "Thứ tự ưu tiên khi nhiều bản ghi cùng khớp: (1) Mặt nạ nhiều bit 1 nhất (dài nhất) -> (2) Chi phí (Metric) nhỏ nhất."
      },
      "theoryLink": {
        "zh": "Xem Chương 9 (Ch09) – Khái niệm 6: Các bước Chọn đường đi và Tuyến đường mặc định",
        "vi": "Xem Chương 9 (Ch09) – Khái niệm 6: Các bước Chọn đường đi và Tuyến đường mặc định"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch09-q007",
      "chapter": "ch09",
      "no": 7,
      "question": {
        "zh": "以下何者不是路由器的特性？",
        "vi": "以下何者不是路由器的特性？"
      },
      "options": [
        {
          "key": "A",
          "zh": "有多個網路介面",
          "vi": "有多個網路介面"
        },
        {
          "key": "B",
          "zh": "有路由表",
          "vi": "有路由表"
        },
        {
          "key": "C",
          "zh": "有 5dBi 高增益天線",
          "vi": "有 5dBi 高增益天線"
        },
        {
          "key": "D",
          "zh": "能解讀網路層的資訊",
          "vi": "能解讀網路層的資訊"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "\"有多個網路介面\" (Có nhiều giao diện mạng) là đặc tính bắt buộc thứ nhất của Router để kết nối từ hai mạng trở lên.",
          "vi": "\"有多個網路介面\" (Có nhiều giao diện mạng) là đặc tính bắt buộc thứ nhất của Router để kết nối từ hai mạng trở lên."
        },
        "B": {
          "zh": "\"有路由表\" (Có bảng định tuyến) là đặc tính bắt buộc thứ ba giúp Router tra cứu và chọn đường đi tối ưu cho gói tin IP.",
          "vi": "\"有路由表\" (Có bảng định tuyến) là đặc tính bắt buộc thứ ba giúp Router tra cứu và chọn đường đi tối ưu cho gói tin IP."
        },
        "C": {
          "zh": "Theo mục 9-1-1, Bộ định tuyến (Router) có đúng 3 đặc tính cốt lõi: (1) có từ 2 giao diện mạng (Network Interface) trở lên, (2) ít nhất có thể giải mã thông tin ở tầng 3 (Tầng mạng - Network Layer) của mô hình OSI, và (3) có Bảng định tuyến (Routing Table). Đặc điểm \"có ăng-ten độ lợi cao 5dBi\" (5dBi 高增益天線) chỉ là thông số phần cứng tùy chọn của thiết bị phát sóng không dây (Wireless AP), không phải đặc tính bắt buộc của bộ định tuyến.",
          "vi": "Theo mục 9-1-1, Bộ định tuyến (Router) có đúng 3 đặc tính cốt lõi: (1) có từ 2 giao diện mạng (Network Interface) trở lên, (2) ít nhất có thể giải mã thông tin ở tầng 3 (Tầng mạng - Network Layer) của mô hình OSI, và (3) có Bảng định tuyến (Routing Table). Đặc điểm \"có ăng-ten độ lợi cao 5dBi\" (5dBi 高增益天線) chỉ là thông số phần cứng tùy chọn của thiết bị phát sóng không dây (Wireless AP), không phải đặc tính bắt buộc của bộ định tuyến."
        },
        "D": {
          "zh": "\"能解讀網路層的資訊\" (Có thể đọc hiểu thông tin tầng mạng) là đặc tính bắt buộc thứ hai để Router đọc địa chỉ IP đích ở tầng 3.",
          "vi": "\"能解讀網路層的資訊\" (Có thể đọc hiểu thông tin tầng mạng) là đặc tính bắt buộc thứ hai để Router đọc địa chỉ IP đích ở tầng 3."
        }
      },
      "tip": {
        "zh": "3 đặc tính kinh điển của Router trong đề thi: >= 2 giao diện mạng + đọc tầng 3 (Tầng mạng) + có Bảng định tuyến; mọi thông số Wi-Fi/ăng-ten đều là đáp án nhiễu.",
        "vi": "3 đặc tính kinh điển của Router trong đề thi: >= 2 giao diện mạng + đọc tầng 3 (Tầng mạng) + có Bảng định tuyến; mọi thông số Wi-Fi/ăng-ten đều là đáp án nhiễu."
      },
      "theoryLink": {
        "zh": "Xem Chương 9 (Ch09) – Khái niệm 2: Đặc tính và Chức năng chính của Bộ định tuyến",
        "vi": "Xem Chương 9 (Ch09) – Khái niệm 2: Đặc tính và Chức năng chính của Bộ định tuyến"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch09-q008",
      "chapter": "ch09",
      "no": 8,
      "question": {
        "zh": "路由器至少要能解讀 OSI 模型第幾層的資訊？",
        "vi": "路由器至少要能解讀 OSI 模型第幾層的資訊？"
      },
      "options": [
        {
          "key": "A",
          "zh": "實體層",
          "vi": "實體層"
        },
        {
          "key": "B",
          "zh": "鏈結層",
          "vi": "鏈結層"
        },
        {
          "key": "C",
          "zh": "網路層",
          "vi": "網路層"
        },
        {
          "key": "D",
          "zh": "傳輸層",
          "vi": "傳輸層"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "\"實體層\" (Tầng vật lý - Physical Layer, tầng 1) là tầng hoạt động của Bộ lặp tín hiệu (Repeater) và Bộ tập trung (Hub), chỉ xử lý bit/tín hiệu điện.",
          "vi": "\"實體層\" (Tầng vật lý - Physical Layer, tầng 1) là tầng hoạt động của Bộ lặp tín hiệu (Repeater) và Bộ tập trung (Hub), chỉ xử lý bit/tín hiệu điện."
        },
        "B": {
          "zh": "\"鏈結層\" (Tầng liên kết dữ liệu - Data Link Layer, tầng 2) là tầng hoạt động của Cầu nối (Bridge) và Bộ chuyển mạch (Switch), chỉ đọc địa chỉ MAC.",
          "vi": "\"鏈結層\" (Tầng liên kết dữ liệu - Data Link Layer, tầng 2) là tầng hoạt động của Cầu nối (Bridge) và Bộ chuyển mạch (Switch), chỉ đọc địa chỉ MAC."
        },
        "C": {
          "zh": "Theo mục 9-1-1 và phần Trọng tâm ôn tập (重點整理) điểm 2, bộ định tuyến (Router) tối thiểu phải giải mã được thông tin của gói tin ở tầng thứ 3 của mô hình OSI — tức Tầng mạng (Network Layer / 網路層) — để đọc địa chỉ IP/mạng đích và thực hiện định tuyến.",
          "vi": "Theo mục 9-1-1 và phần Trọng tâm ôn tập (重點整理) điểm 2, bộ định tuyến (Router) tối thiểu phải giải mã được thông tin của gói tin ở tầng thứ 3 của mô hình OSI — tức Tầng mạng (Network Layer / 網路層) — để đọc địa chỉ IP/mạng đích và thực hiện định tuyến."
        },
        "D": {
          "zh": "\"傳輸層\" (Tầng giao vận - Transport Layer, tầng 4) xử lý cổng dịch vụ (Port) và giao thức TCP/UDP; bộ định tuyến cơ bản chỉ cần đọc đến tầng 3 (Tầng mạng) là đủ định tuyến IP.",
          "vi": "\"傳輸層\" (Tầng giao vận - Transport Layer, tầng 4) xử lý cổng dịch vụ (Port) và giao thức TCP/UDP; bộ định tuyến cơ bản chỉ cần đọc đến tầng 3 (Tầng mạng) là đủ định tuyến IP."
        }
      },
      "tip": {
        "zh": "Nhớ phân tầng thiết bị OSI: Tầng 1 = Hub/Repeater; Tầng 2 = Switch/Bridge (MAC); Tầng 3 = Router (IP / Tầng mạng).",
        "vi": "Nhớ phân tầng thiết bị OSI: Tầng 1 = Hub/Repeater; Tầng 2 = Switch/Bridge (MAC); Tầng 3 = Router (IP / Tầng mạng)."
      },
      "theoryLink": {
        "zh": "Xem Chương 9 (Ch09) – Khái niệm 2: Đặc tính và Chức năng chính của Bộ định tuyến",
        "vi": "Xem Chương 9 (Ch09) – Khái niệm 2: Đặc tính và Chức năng chính của Bộ định tuyến"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch09-q009",
      "chapter": "ch09",
      "no": 9,
      "question": {
        "zh": "以下何者是路由器的主要功能？",
        "vi": "以下何者是路由器的主要功能？"
      },
      "options": [
        {
          "key": "A",
          "zh": "加密",
          "vi": "加密"
        },
        {
          "key": "B",
          "zh": "解密",
          "vi": "解密"
        },
        {
          "key": "C",
          "zh": "轉送 IP 封包",
          "vi": "轉送 IP 封包"
        },
        {
          "key": "D",
          "zh": "加快傳輸速率",
          "vi": "加快傳輸速率"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "\"加密\" (Mã hóa - Encryption) là chức năng bảo mật (thường thuộc tầng cao hơn hoặc VPN/TLS), không phải chức năng cốt lõi của bộ định tuyến IP.",
          "vi": "\"加密\" (Mã hóa - Encryption) là chức năng bảo mật (thường thuộc tầng cao hơn hoặc VPN/TLS), không phải chức năng cốt lõi của bộ định tuyến IP."
        },
        "B": {
          "zh": "\"解密\" (Giải mã - Decryption) tương tự mã hóa, thuộc tác vụ bảo mật dữ liệu chứ không phải nhiệm vụ chính của bộ định tuyến.",
          "vi": "\"解密\" (Giải mã - Decryption) tương tự mã hóa, thuộc tác vụ bảo mật dữ liệu chứ không phải nhiệm vụ chính của bộ định tuyến."
        },
        "C": {
          "zh": "Theo mục 9-1-2, chức năng chủ yếu nhất của bộ định tuyến (Router) là chuyển tiếp gói tin IP (Forwarding IP Packets / 轉送 IP 封包): dựa vào địa chỉ IP đích trong gói tin để chọn một đường đi tối ưu (qua giao diện mạng nào, gửi tới router kế tiếp hay gửi thẳng tới nút đích).",
          "vi": "Theo mục 9-1-2, chức năng chủ yếu nhất của bộ định tuyến (Router) là chuyển tiếp gói tin IP (Forwarding IP Packets / 轉送 IP 封包): dựa vào địa chỉ IP đích trong gói tin để chọn một đường đi tối ưu (qua giao diện mạng nào, gửi tới router kế tiếp hay gửi thẳng tới nút đích)."
        },
        "D": {
          "zh": "\"加快傳輸速率\" (Tăng tốc độ truyền) không phải chức năng của router; ngược lại, mỗi router đi qua còn tốn thêm thời gian xử lý tra bảng và giảm TTL.",
          "vi": "\"加快傳輸速率\" (Tăng tốc độ truyền) không phải chức năng của router; ngược lại, mỗi router đi qua còn tốn thêm thời gian xử lý tra bảng và giảm TTL."
        }
      },
      "tip": {
        "zh": "Chức năng số 1 của Router luôn là \"轉送 IP 封包\" (Chuyển tiếp gói tin IP) dựa trên IP đích và bảng định tuyến.",
        "vi": "Chức năng số 1 của Router luôn là \"轉送 IP 封包\" (Chuyển tiếp gói tin IP) dựa trên IP đích và bảng định tuyến."
      },
      "theoryLink": {
        "zh": "Xem Chương 9 (Ch09) – Khái niệm 2: Đặc tính và Chức năng chính của Bộ định tuyến",
        "vi": "Xem Chương 9 (Ch09) – Khái niệm 2: Đặc tính và Chức năng chính của Bộ định tuyến"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch09-q010",
      "chapter": "ch09",
      "no": 10,
      "question": {
        "zh": "在路由過程不會用到下列哪一項資訊？",
        "vi": "在路由過程不會用到下列哪一項資訊？"
      },
      "options": [
        {
          "key": "A",
          "zh": "發送端的 MAC 位址",
          "vi": "發送端的 MAC 位址"
        },
        {
          "key": "B",
          "zh": "發送端的 IP 位址",
          "vi": "發送端的 IP 位址"
        },
        {
          "key": "C",
          "zh": "目的端的 IP 位址",
          "vi": "目的端的 IP 位址"
        },
        {
          "key": "D",
          "zh": "TTL",
          "vi": "TTL"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo quy trình định tuyến ở mục 9-1-3: bộ định tuyến cần đọc địa chỉ IP đích (目的端的 IP 位址) để tra bảng định tuyến; kiểm tra và giảm TTL (存活時間) đi 1; nếu TTL = 1 thì dùng địa chỉ IP nguồn (發送端的 IP 位址) để gửi thông báo lỗi ICMP về cho máy gửi; đồng thời dùng ARP để tìm địa chỉ MAC của nút đích hoặc router chặng kế tiếp. Địa chỉ MAC của máy gửi ban đầu (發送端的 MAC 位址) chỉ dùng ở tầng 2 trong phạm vi mạng cục bộ đầu tiên, hoàn toàn không được dùng trong quá trình định tuyến liên mạng.",
          "vi": "Theo quy trình định tuyến ở mục 9-1-3: bộ định tuyến cần đọc địa chỉ IP đích (目的端的 IP 位址) để tra bảng định tuyến; kiểm tra và giảm TTL (存活時間) đi 1; nếu TTL = 1 thì dùng địa chỉ IP nguồn (發送端的 IP 位址) để gửi thông báo lỗi ICMP về cho máy gửi; đồng thời dùng ARP để tìm địa chỉ MAC của nút đích hoặc router chặng kế tiếp. Địa chỉ MAC của máy gửi ban đầu (發送端的 MAC 位址) chỉ dùng ở tầng 2 trong phạm vi mạng cục bộ đầu tiên, hoàn toàn không được dùng trong quá trình định tuyến liên mạng."
        },
        "B": {
          "zh": "\"發送端的 IP 位址\" (Địa chỉ IP nguồn) được dùng khi TTL giảm về 1 (hoặc xảy ra lỗi) để router biết đường gửi trả thông báo lỗi ICMP về cho máy nguồn (như A1).",
          "vi": "\"發送端的 IP 位址\" (Địa chỉ IP nguồn) được dùng khi TTL giảm về 1 (hoặc xảy ra lỗi) để router biết đường gửi trả thông báo lỗi ICMP về cho máy nguồn (như A1)."
        },
        "C": {
          "zh": "\"目的端的 IP 位址\" (Địa chỉ IP đích) là thông tin quan trọng nhất để router đối chiếu với bảng định tuyến (AND với Netmask) nhằm chọn hướng chuyển tiếp.",
          "vi": "\"目的端的 IP 位址\" (Địa chỉ IP đích) là thông tin quan trọng nhất để router đối chiếu với bảng định tuyến (AND với Netmask) nhằm chọn hướng chuyển tiếp."
        },
        "D": {
          "zh": "\"TTL\" (Time To Live / Thời gian sống) được mỗi router kiểm tra và giảm đi 1 ở mỗi bước nhảy để ngăn chặn gói tin lặp vô hạn trên mạng.",
          "vi": "\"TTL\" (Time To Live / Thời gian sống) được mỗi router kiểm tra và giảm đi 1 ở mỗi bước nhảy để ngăn chặn gói tin lặp vô hạn trên mạng."
        }
      },
      "tip": {
        "zh": "Định tuyến IP dựa vào thông tin tầng 3 (IP đích, IP nguồn khi báo lỗi, TTL); địa chỉ MAC nguồn ban đầu mất tác dụng ngay sau khi rời khỏi mạng LAN gốc.",
        "vi": "Định tuyến IP dựa vào thông tin tầng 3 (IP đích, IP nguồn khi báo lỗi, TTL); địa chỉ MAC nguồn ban đầu mất tác dụng ngay sau khi rời khỏi mạng LAN gốc."
      },
      "theoryLink": {
        "zh": "Xem Chương 9 (Ch09) – Khái niệm 3: Quy trình Định tuyến IP hoàn chỉnh",
        "vi": "Xem Chương 9 (Ch09) – Khái niệm 3: Quy trình Định tuyến IP hoàn chỉnh"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch09-q011",
      "chapter": "ch09",
      "no": 11,
      "question": {
        "zh": "Windows TRACERT 收到哪一種封包才會停止繼續發送？",
        "vi": "Windows TRACERT 收到哪一種封包才會停止繼續發送？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Source Quench",
          "vi": "Source Quench"
        },
        {
          "key": "B",
          "zh": "Time Exceeded",
          "vi": "Time Exceeded"
        },
        {
          "key": "C",
          "zh": "Echo Request",
          "vi": "Echo Request"
        },
        {
          "key": "D",
          "zh": "Echo Reply",
          "vi": "Echo Reply"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Source Quench là thông điệp ICMP cũ dùng để cảnh báo nghẽn mạng yêu cầu nguồn giảm tốc độ gửi (đã lỗi thời), không liên quan đến điều kiện dừng của TRACERT.",
          "vi": "Source Quench là thông điệp ICMP cũ dùng để cảnh báo nghẽn mạng yêu cầu nguồn giảm tốc độ gửi (đã lỗi thời), không liên quan đến điều kiện dừng của TRACERT."
        },
        "B": {
          "zh": "Time Exceeded là gói tin do các router trung gian trả về khi TTL giảm về 0; TRACERT dùng nó để nhận diện router trung gian (câu 13) rồi tiếp tục tăng TTL gửi tiếp chứ không dừng tại đây (lưu ý đáp án gốc của PDF bị nhầm sang mục này).",
          "vi": "Time Exceeded là gói tin do các router trung gian trả về khi TTL giảm về 0; TRACERT dùng nó để nhận diện router trung gian (câu 13) rồi tiếp tục tăng TTL gửi tiếp chứ không dừng tại đây (lưu ý đáp án gốc của PDF bị nhầm sang mục này)."
        },
        "C": {
          "zh": "Echo Request là loại gói tin do chính TRACERT chủ động gửi đi để thăm dò đường đi, không phải gói tin phản hồi nhận về từ máy đích.",
          "vi": "Echo Request là loại gói tin do chính TRACERT chủ động gửi đi để thăm dò đường đi, không phải gói tin phản hồi nhận về từ máy đích."
        },
        "D": {
          "zh": "Công cụ TRACERT trên Windows dò đường đi bằng cách gửi các gói tin ICMP Echo Request với giá trị TTL khởi đầu bằng 1 và tăng dần lên 2, 3... Ở mỗi chặng trung gian, bộ định tuyến giảm TTL về 0 và trả về gói ICMP Time Exceeded, giúp TRACERT ghi nhận IP của router đó rồi tiếp tục gửi gói với TTL lớn hơn. Chỉ khi gói Echo Request đến được máy đích cuối cùng, máy đích mới phản hồi gói ICMP Echo Reply (D), báo hiệu đã tới đích để TRACERT dừng gửi tiếp.",
          "vi": "Công cụ TRACERT trên Windows dò đường đi bằng cách gửi các gói tin ICMP Echo Request với giá trị TTL khởi đầu bằng 1 và tăng dần lên 2, 3... Ở mỗi chặng trung gian, bộ định tuyến giảm TTL về 0 và trả về gói ICMP Time Exceeded, giúp TRACERT ghi nhận IP của router đó rồi tiếp tục gửi gói với TTL lớn hơn. Chỉ khi gói Echo Request đến được máy đích cuối cùng, máy đích mới phản hồi gói ICMP Echo Reply (D), báo hiệu đã tới đích để TRACERT dừng gửi tiếp."
        }
      },
      "tip": {
        "zh": "Phân biệt rõ cặp phản hồi của Windows TRACERT: gặp Router trung gian -> nhận Time Exceeded (tiếp tục dò); tới Máy đích -> nhận Echo Reply (dừng lại).",
        "vi": "Phân biệt rõ cặp phản hồi của Windows TRACERT: gặp Router trung gian -> nhận Time Exceeded (tiếp tục dò); tới Máy đích -> nhận Echo Reply (dừng lại)."
      },
      "theoryLink": {
        "zh": "Xem Chương 9 (Ch09) – Khái niệm 3: Quy trình Định tuyến IP hoàn chỉnh (cơ chế TTL = 1 trả về ICMP) và mục lục thực hành TRACERT",
        "vi": "Xem Chương 9 (Ch09) – Khái niệm 3: Quy trình Định tuyến IP hoàn chỉnh (cơ chế TTL = 1 trả về ICMP) và mục lục thực hành TRACERT"
      },
      "needsReview": true,
      "reviewNote": {
        "zh": "Ghi chú đáp án: Bảng đáp án PDF ghi (2), nhưng theo cơ chế chuẩn của lệnh Windows TRACERT (và mục ICMP trang 146–147) thì đáp án là (4).",
        "vi": "Ghi chú đáp án: Bảng đáp án PDF ghi (2), nhưng theo cơ chế chuẩn của lệnh Windows TRACERT (và mục ICMP trang 146–147) thì đáp án là (4)."
      },
      "sourceAnswer": "B"
    },
    {
      "id": "net-ch09-q012",
      "chapter": "ch09",
      "no": 12,
      "question": {
        "zh": "Windows TRECERT 發出下列哪一種封包？",
        "vi": "Windows TRECERT 發出下列哪一種封包？"
      },
      "options": [
        {
          "key": "A",
          "zh": "HTTP",
          "vi": "HTTP"
        },
        {
          "key": "B",
          "zh": "ICMP",
          "vi": "ICMP"
        },
        {
          "key": "C",
          "zh": "FTP",
          "vi": "FTP"
        },
        {
          "key": "D",
          "zh": "ARP",
          "vi": "ARP"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "HTTP (Hypertext Transfer Protocol) là giao thức tầng ứng dụng dùng để truyền tải trang web trên TCP cổng 80/443, không dùng để dò đường định tuyến.",
          "vi": "HTTP (Hypertext Transfer Protocol) là giao thức tầng ứng dụng dùng để truyền tải trang web trên TCP cổng 80/443, không dùng để dò đường định tuyến."
        },
        "B": {
          "zh": "Khác với traceroute trên Unix/Linux mặc định dùng UDP, tiện ích TRACERT (trong đề in nhầm chính tả là TRECERT) của hệ điều hành Windows gửi đi các gói tin ICMP (cụ thể là ICMP Echo Request) kèm giá trị TTL tăng dần từ 1 để dò từng chặng bộ định tuyến trên đường truyền.",
          "vi": "Khác với traceroute trên Unix/Linux mặc định dùng UDP, tiện ích TRACERT (trong đề in nhầm chính tả là TRECERT) của hệ điều hành Windows gửi đi các gói tin ICMP (cụ thể là ICMP Echo Request) kèm giá trị TTL tăng dần từ 1 để dò từng chặng bộ định tuyến trên đường truyền."
        },
        "C": {
          "zh": "FTP (File Transfer Protocol) là giao thức tầng ứng dụng dùng để truyền tập tin trên TCP cổng 20/21, không liên quan đến TRACERT.",
          "vi": "FTP (File Transfer Protocol) là giao thức tầng ứng dụng dùng để truyền tập tin trên TCP cổng 20/21, không liên quan đến TRACERT."
        },
        "D": {
          "zh": "ARP (Address Resolution Protocol) dùng để phân giải địa chỉ IP sang địa chỉ MAC trong phạm vi một mạng cục bộ, không thể vượt qua các bộ định tuyến để dò tuyến đường liên mạng.",
          "vi": "ARP (Address Resolution Protocol) dùng để phân giải địa chỉ IP sang địa chỉ MAC trong phạm vi một mạng cục bộ, không thể vượt qua các bộ định tuyến để dò tuyến đường liên mạng."
        }
      },
      "tip": {
        "zh": "Windows tracert luôn gửi gói ICMP (Echo Request); thấy câu hỏi về giao thức gói tin phát ra của tracert trên Windows chọn ICMP.",
        "vi": "Windows tracert luôn gửi gói ICMP (Echo Request); thấy câu hỏi về giao thức gói tin phát ra của tracert trên Windows chọn ICMP."
      },
      "theoryLink": {
        "zh": "Xem Chương 9 (Ch09) – Khái niệm 3: Quy trình Định tuyến IP hoàn chỉnh (cơ chế TTL & ICMP)",
        "vi": "Xem Chương 9 (Ch09) – Khái niệm 3: Quy trình Định tuyến IP hoàn chỉnh (cơ chế TTL & ICMP)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch09-q013",
      "chapter": "ch09",
      "no": 13,
      "question": {
        "zh": "Windows TRECERT 藉由接收哪一種類型的封包來辨識路由器？",
        "vi": "Windows TRECERT 藉由接收哪一種類型的封包來辨識路由器？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Source Quench",
          "vi": "Source Quench"
        },
        {
          "key": "B",
          "zh": "Time Exceeded",
          "vi": "Time Exceeded"
        },
        {
          "key": "C",
          "zh": "Echo Request",
          "vi": "Echo Request"
        },
        {
          "key": "D",
          "zh": "Echo Reply",
          "vi": "Echo Reply"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Source Quench là thông báo yêu cầu giảm tốc độ gửi khi tắc nghẽn mạng, không dùng để nhận diện bộ định tuyến trong TRACERT.",
          "vi": "Source Quench là thông báo yêu cầu giảm tốc độ gửi khi tắc nghẽn mạng, không dùng để nhận diện bộ định tuyến trong TRACERT."
        },
        "B": {
          "zh": "Khi TRACERT (trong đề in là TRECERT) gửi gói tin ICMP Echo Request với TTL = 1, 2, 3..., bộ định tuyến thứ n trên đường đi sẽ giảm TTL xuống còn 0 (như cơ chế kiểm tra TTL ở mục 9-1-3), hủy gói tin và gửi trả về thông điệp lỗi ICMP Time Exceeded với địa chỉ IP nguồn là chính giao diện của bộ định tuyến đó. Nhờ nhận được gói Time Exceeded này, TRACERT nhận diện được từng bộ định tuyến dọc đường.",
          "vi": "Khi TRACERT (trong đề in là TRECERT) gửi gói tin ICMP Echo Request với TTL = 1, 2, 3..., bộ định tuyến thứ n trên đường đi sẽ giảm TTL xuống còn 0 (như cơ chế kiểm tra TTL ở mục 9-1-3), hủy gói tin và gửi trả về thông điệp lỗi ICMP Time Exceeded với địa chỉ IP nguồn là chính giao diện của bộ định tuyến đó. Nhờ nhận được gói Time Exceeded này, TRACERT nhận diện được từng bộ định tuyến dọc đường."
        },
        "C": {
          "zh": "Echo Request là gói tin do máy chạy TRACERT phát đi, không phải gói tin do các router trung gian trả về.",
          "vi": "Echo Request là gói tin do máy chạy TRACERT phát đi, không phải gói tin do các router trung gian trả về."
        },
        "D": {
          "zh": "Echo Reply chỉ do máy đích cuối cùng trả về khi gói tin đi hết quãng đường và tới nơi, không phải gói tin dùng để nhận diện các router trung gian.",
          "vi": "Echo Reply chỉ do máy đích cuối cùng trả về khi gói tin đi hết quãng đường và tới nơi, không phải gói tin dùng để nhận diện các router trung gian."
        }
      },
      "tip": {
        "zh": "Router trung gian hết TTL -> gửi Time Exceeded -> giúp TRACERT biết IP của router đó; máy đích cuối -> gửi Echo Reply.",
        "vi": "Router trung gian hết TTL -> gửi Time Exceeded -> giúp TRACERT biết IP của router đó; máy đích cuối -> gửi Echo Reply."
      },
      "theoryLink": {
        "zh": "Xem Chương 9 (Ch09) – Khái niệm 3: Quy trình Định tuyến IP hoàn chỉnh (TTL & thông báo lỗi ICMP)",
        "vi": "Xem Chương 9 (Ch09) – Khái niệm 3: Quy trình Định tuyến IP hoàn chỉnh (TTL & thông báo lỗi ICMP)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch09-q014",
      "chapter": "ch09",
      "no": 14,
      "question": {
        "zh": "Windows TRECERT 預設 TTL 的最大值是",
        "vi": "Windows TRECERT 預設 TTL 的最大值是"
      },
      "options": [
        {
          "key": "A",
          "zh": "10",
          "vi": "10"
        },
        {
          "key": "B",
          "zh": "20",
          "vi": "20"
        },
        {
          "key": "C",
          "zh": "30",
          "vi": "30"
        },
        {
          "key": "D",
          "zh": "40",
          "vi": "40"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "10 quá nhỏ đối với nhiều tuyến đường trên Internet công cộng và không phải giá trị mặc định của Windows tracert.",
          "vi": "10 quá nhỏ đối với nhiều tuyến đường trên Internet công cộng và không phải giá trị mặc định của Windows tracert."
        },
        "B": {
          "zh": "20 không phải ngưỡng bước nhảy tối đa mặc định của Windows tracert.",
          "vi": "20 không phải ngưỡng bước nhảy tối đa mặc định của Windows tracert."
        },
        "C": {
          "zh": "Trong Windows, lệnh TRACERT (trong đề in là TRECERT) mặc định số bước nhảy (hop / giá trị TTL) tối đa là 30 (tương ứng tham số -h maximum_hops mặc định bằng 30). Điều này có nghĩa TRACERT chỉ dò tối đa 30 chặng bộ định tuyến nếu chưa nhận được Echo Reply từ đích.",
          "vi": "Trong Windows, lệnh TRACERT (trong đề in là TRECERT) mặc định số bước nhảy (hop / giá trị TTL) tối đa là 30 (tương ứng tham số -h maximum_hops mặc định bằng 30). Điều này có nghĩa TRACERT chỉ dò tối đa 30 chặng bộ định tuyến nếu chưa nhận được Echo Reply từ đích."
        },
        "D": {
          "zh": "40 vượt quá giá trị mặc định 30 hop của Windows tracert (muốn dò 40 chặng phải chỉ định thêm tùy chọn -h 40).",
          "vi": "40 vượt quá giá trị mặc định 30 hop của Windows tracert (muốn dò 40 chặng phải chỉ định thêm tùy chọn -h 40)."
        }
      },
      "tip": {
        "zh": "Ghi nhớ con số mặc định của Windows tracert: tối đa 30 bước nhảy (TTL max = 30).",
        "vi": "Ghi nhớ con số mặc định của Windows tracert: tối đa 30 bước nhảy (TTL max = 30)."
      },
      "theoryLink": {
        "zh": "Xem Chương 9 (Ch09) – Khái niệm 3: Quy trình Định tuyến IP hoàn chỉnh & thực hành TRACERT",
        "vi": "Xem Chương 9 (Ch09) – Khái niệm 3: Quy trình Định tuyến IP hoàn chỉnh & thực hành TRACERT"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch09-q015",
      "chapter": "ch09",
      "no": 15,
      "question": {
        "zh": "下列敘述何者錯誤？",
        "vi": "下列敘述何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "無路由功能的節點稱為主機",
          "vi": "無路由功能的節點稱為主機"
        },
        {
          "key": "B",
          "zh": "有路由功能的節點稱為路由器",
          "vi": "有路由功能的節點稱為路由器"
        },
        {
          "key": "C",
          "zh": "有路由功能的節點稱為 IP 分享器",
          "vi": "有路由功能的節點稱為 IP 分享器"
        },
        {
          "key": "D",
          "zh": "使用 TCP/IP 的網路裝置統稱為節點",
          "vi": "使用 TCP/IP 的網路裝置統稱為節點"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Phát biểu A đúng nguyên văn theo giáo trình: \"主機 (Host)：無路由功能的節點\" (Nút không có chức năng định tuyến gọi là Máy chủ).",
          "vi": "Phát biểu A đúng nguyên văn theo giáo trình: \"主機 (Host)：無路由功能的節點\" (Nút không có chức năng định tuyến gọi là Máy chủ)."
        },
        "B": {
          "zh": "Phát biểu B đúng nguyên văn theo giáo trình: \"路由器 (Router)：具有路由功能的節點\" (Nút có chức năng định tuyến gọi là Bộ định tuyến).",
          "vi": "Phát biểu B đúng nguyên văn theo giáo trình: \"路由器 (Router)：具有路由功能的節點\" (Nút có chức năng định tuyến gọi là Bộ định tuyến)."
        },
        "C": {
          "zh": "Theo khung định nghĩa \"節點、主機與路由器\" ở trang 9-3 (trang 155), nút có chức năng định tuyến được gọi chính xác là \"Bộ định tuyến\" (Router / 路由器), chứ không phải \"IP 分享器\" (bộ chia IP — tên gọi thương mại phổ thông cho thiết bị NAT gia đình). Vì vậy phát biểu C là sai.",
          "vi": "Theo khung định nghĩa \"節點、主機與路由器\" ở trang 9-3 (trang 155), nút có chức năng định tuyến được gọi chính xác là \"Bộ định tuyến\" (Router / 路由器), chứ không phải \"IP 分享器\" (bộ chia IP — tên gọi thương mại phổ thông cho thiết bị NAT gia đình). Vì vậy phát biểu C là sai."
        },
        "D": {
          "zh": "Phát biểu D đúng nguyên văn theo giáo trình: \"節點 (Node)：使用 TCP/IP 協定組合的網路裝置，包含主機和路由器\".",
          "vi": "Phát biểu D đúng nguyên văn theo giáo trình: \"節點 (Node)：使用 TCP/IP 協定組合的網路裝置，包含主機和路由器\"."
        }
      },
      "tip": {
        "zh": "Bám sát định nghĩa chuẩn trong khung trang 155: TCP/IP 裝置 = 節點 (Node); 無路由 = 主機 (Host); 有路由 = 路由器 (Router), không phải IP 分享器.",
        "vi": "Bám sát định nghĩa chuẩn trong khung trang 155: TCP/IP 裝置 = 節點 (Node); 無路由 = 主機 (Host); 有路由 = 路由器 (Router), không phải IP 分享器."
      },
      "theoryLink": {
        "zh": "Xem Chương 9 (Ch09) – Khái niệm 1: Định tuyến IP và Phân loại Nút mạng",
        "vi": "Xem Chương 9 (Ch09) – Khái niệm 1: Định tuyến IP và Phân loại Nút mạng"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch09-q016",
      "chapter": "ch09",
      "no": 16,
      "question": {
        "zh": "在維護一個大型網路的時候，不適合使用下列何者動態路由協定？",
        "vi": "在維護一個大型網路的時候，不適合使用下列何者動態路由協定？"
      },
      "options": [
        {
          "key": "A",
          "zh": "RIP",
          "vi": "RIP"
        },
        {
          "key": "B",
          "zh": "OSPF",
          "vi": "OSPF"
        },
        {
          "key": "C",
          "zh": "BGP",
          "vi": "BGP"
        },
        {
          "key": "D",
          "zh": "IGMP",
          "vi": "IGMP"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 9-3-2, RIP (Routing Information Protocol) là giao thức định tuyến động dùng Thuật toán Vector khoảng cách (Distance Vector Algorithm). Do thời gian hội tụ (Convergence Time) tăng mạnh theo số lượng router, dễ xảy ra vòng lặp định tuyến (Routing Loop) và việc phát quảng bá bảng định tuyến định kỳ tốn nhiều băng thông, giáo trình chỉ rõ cơ chế này không phù hợp cho mạng vừa và lớn (大型網路).",
          "vi": "Theo mục 9-3-2, RIP (Routing Information Protocol) là giao thức định tuyến động dùng Thuật toán Vector khoảng cách (Distance Vector Algorithm). Do thời gian hội tụ (Convergence Time) tăng mạnh theo số lượng router, dễ xảy ra vòng lặp định tuyến (Routing Loop) và việc phát quảng bá bảng định tuyến định kỳ tốn nhiều băng thông, giáo trình chỉ rõ cơ chế này không phù hợp cho mạng vừa và lớn (大型網路)."
        },
        "B": {
          "zh": "OSPF (Open Shortest Path First) là giao thức Trạng thái liên kết (Link-State) dùng thuật toán SPF, hội tụ nhanh và tính chi phí theo băng thông/độ trễ nên rất phù hợp cho mạng quy mô vừa và lớn.",
          "vi": "OSPF (Open Shortest Path First) là giao thức Trạng thái liên kết (Link-State) dùng thuật toán SPF, hội tụ nhanh và tính chi phí theo băng thông/độ trễ nên rất phù hợp cho mạng quy mô vừa và lớn."
        },
        "C": {
          "zh": "BGP (Border Gateway Protocol) là giao thức định tuyến liên mạng dùng giữa các nhà cung cấp dịch vụ (ISP) trên toàn cầu, chuyên dụng cho quy mô mạng cực lớn.",
          "vi": "BGP (Border Gateway Protocol) là giao thức định tuyến liên mạng dùng giữa các nhà cung cấp dịch vụ (ISP) trên toàn cầu, chuyên dụng cho quy mô mạng cực lớn."
        },
        "D": {
          "zh": "IGMP (Internet Group Management Protocol) thực chất là giao thức quản lý nhóm truyền thông đa điểm (Multicast) ở tầng mạng chứ không phải giao thức định tuyến động đơn hướng (Unicast); trong 3 giao thức định tuyến động (RIP, OSPF, BGP) được giáo trình liệt kê ở mục 9-3-2, RIP chính là giao thức không hợp với mạng lớn.",
          "vi": "IGMP (Internet Group Management Protocol) thực chất là giao thức quản lý nhóm truyền thông đa điểm (Multicast) ở tầng mạng chứ không phải giao thức định tuyến động đơn hướng (Unicast); trong 3 giao thức định tuyến động (RIP, OSPF, BGP) được giáo trình liệt kê ở mục 9-3-2, RIP chính là giao thức không hợp với mạng lớn."
        }
      },
      "tip": {
        "zh": "Mạng lớn không dùng RIP (Vector khoảng cách hội tụ chậm, giới hạn hop), mà dùng OSPF / IS-IS (nội miền) hoặc BGP (liên miền).",
        "vi": "Mạng lớn không dùng RIP (Vector khoảng cách hội tụ chậm, giới hạn hop), mà dùng OSPF / IS-IS (nội miền) hoặc BGP (liên miền)."
      },
      "theoryLink": {
        "zh": "Xem Chương 9 (Ch09) – Khái niệm 8: Thuật toán và Giao thức Định tuyến động",
        "vi": "Xem Chương 9 (Ch09) – Khái niệm 8: Thuật toán và Giao thức Định tuyến động"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch09-q017",
      "chapter": "ch09",
      "no": 17,
      "question": {
        "zh": "在 Windows 10/7，用那個指令查看路由表？",
        "vi": "在 Windows 10/7，用那個指令查看路由表？"
      },
      "options": [
        {
          "key": "A",
          "zh": "PING",
          "vi": "PING"
        },
        {
          "key": "B",
          "zh": "TRECERT",
          "vi": "TRECERT"
        },
        {
          "key": "C",
          "zh": "ROUTE PRINT",
          "vi": "ROUTE PRINT"
        },
        {
          "key": "D",
          "zh": "IPCONFIG",
          "vi": "IPCONFIG"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "PING dùng để kiểm tra khả năng kết nối và độ trễ tới một máy chủ đích bằng ICMP Echo Request/Reply, không hiển thị bảng định tuyến.",
          "vi": "PING dùng để kiểm tra khả năng kết nối và độ trễ tới một máy chủ đích bằng ICMP Echo Request/Reply, không hiển thị bảng định tuyến."
        },
        "B": {
          "zh": "TRECERT (viết đúng là TRACERT) dùng để truy vết danh sách các bộ định tuyến mà gói tin đi qua tới máy đích, không xem bảng định tuyến cục bộ.",
          "vi": "TRECERT (viết đúng là TRACERT) dùng để truy vết danh sách các bộ định tuyến mà gói tin đi qua tới máy đích, không xem bảng định tuyến cục bộ."
        },
        "C": {
          "zh": "Trong Windows 10/7, tiện ích dòng lệnh route (như đã giới thiệu ở mục 9-3-1 để thao tác bảng định tuyến) cung cấp tham số ROUTE PRINT (hoặc netstat -r) dùng để in ra toàn bộ nội dung bảng định tuyến hiện hành của máy tính.",
          "vi": "Trong Windows 10/7, tiện ích dòng lệnh route (như đã giới thiệu ở mục 9-3-1 để thao tác bảng định tuyến) cung cấp tham số ROUTE PRINT (hoặc netstat -r) dùng để in ra toàn bộ nội dung bảng định tuyến hiện hành của máy tính."
        },
        "D": {
          "zh": "IPCONFIG dùng để xem cấu hình địa chỉ IP, Subnet Mask và Default Gateway của các card mạng (hoặc DNS với /all), không liệt kê toàn bộ bảng định tuyến.",
          "vi": "IPCONFIG dùng để xem cấu hình địa chỉ IP, Subnet Mask và Default Gateway của các card mạng (hoặc DNS với /all), không liệt kê toàn bộ bảng định tuyến."
        }
      },
      "tip": {
        "zh": "Phân biệt 4 lệnh mạng Windows: ROUTE PRINT = xem bảng định tuyến; TRACERT = dò đường đi; PING = kiểm tra thông mạng; IPCONFIG = xem IP/Mask/Gateway.",
        "vi": "Phân biệt 4 lệnh mạng Windows: ROUTE PRINT = xem bảng định tuyến; TRACERT = dò đường đi; PING = kiểm tra thông mạng; IPCONFIG = xem IP/Mask/Gateway."
      },
      "theoryLink": {
        "zh": "Xem Chương 9 (Ch09) – Khái niệm 7: Định tuyến tĩnh và Định tuyến động",
        "vi": "Xem Chương 9 (Ch09) – Khái niệm 7: Định tuyến tĩnh và Định tuyến động"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch09-q018",
      "chapter": "ch09",
      "no": 18,
      "question": {
        "zh": "路由紀錄若是代表主機時，網路遮罩應填入：",
        "vi": "路由紀錄若是代表主機時，網路遮罩應填入："
      },
      "options": [
        {
          "key": "A",
          "zh": "255.255.255.255",
          "vi": "255.255.255.255"
        },
        {
          "key": "B",
          "zh": "255.255.255.254",
          "vi": "255.255.255.254"
        },
        {
          "key": "C",
          "zh": "255.255.255.0",
          "vi": "255.255.255.0"
        },
        {
          "key": "D",
          "zh": "255.255.255.0",
          "vi": "255.255.255.0"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 9-2-1 (trang 162) và điểm 6 phần Trọng tâm ôn tập (重點整理), khi một bản ghi định tuyến đại diện cho một máy chủ đơn lẻ (Host Route) thay vì cả một mạng, trường Địa chỉ mạng phải điền địa chỉ IP của máy chủ đó và trường Mặt nạ mạng (Netmask) phải điền 255.255.255.255 (tức toàn bộ 32 bit đều là 1, chỉ khớp duy nhất 1 địa chỉ IP).",
          "vi": "Theo mục 9-2-1 (trang 162) và điểm 6 phần Trọng tâm ôn tập (重點整理), khi một bản ghi định tuyến đại diện cho một máy chủ đơn lẻ (Host Route) thay vì cả một mạng, trường Địa chỉ mạng phải điền địa chỉ IP của máy chủ đó và trường Mặt nạ mạng (Netmask) phải điền 255.255.255.255 (tức toàn bộ 32 bit đều là 1, chỉ khớp duy nhất 1 địa chỉ IP)."
        },
        "B": {
          "zh": "255.255.255.254 (/31) chỉ có 31 bit 1 và chừa 1 bit 0 cho phần máy chủ (khớp 2 địa chỉ IP), không đại diện chính xác cho một máy chủ đơn lẻ.",
          "vi": "255.255.255.254 (/31) chỉ có 31 bit 1 và chừa 1 bit 0 cho phần máy chủ (khớp 2 địa chỉ IP), không đại diện chính xác cho một máy chủ đơn lẻ."
        },
        "C": {
          "zh": "255.255.255.0 (/24) là mặt nạ cho cả một mạng con gồm 256 địa chỉ (254 địa chỉ máy chủ khả dụng), không phải mặt nạ cho một máy chủ đơn lẻ (lưu ý sách gốc in trùng hai đáp án C và D giống nhau).",
          "vi": "255.255.255.0 (/24) là mặt nạ cho cả một mạng con gồm 256 địa chỉ (254 địa chỉ máy chủ khả dụng), không phải mặt nạ cho một máy chủ đơn lẻ (lưu ý sách gốc in trùng hai đáp án C và D giống nhau)."
        },
        "D": {
          "zh": "255.255.255.0 giống hệt lựa chọn C do lỗi in ấn trùng lặp trong đề gốc; đây là mặt nạ của một mạng /24 chứ không phải của một máy chủ đơn lẻ (/32).",
          "vi": "255.255.255.0 giống hệt lựa chọn C do lỗi in ấn trùng lặp trong đề gốc; đây là mặt nạ của một mạng /24 chứ không phải của một máy chủ đơn lẻ (/32)."
        }
      },
      "tip": {
        "zh": "Mặt nạ đại diện cho 1 máy chủ đơn lẻ (Host Route /32) luôn là 255.255.255.255; còn Tuyến đường mặc định (/0) luôn là 0.0.0.0.",
        "vi": "Mặt nạ đại diện cho 1 máy chủ đơn lẻ (Host Route /32) luôn là 255.255.255.255; còn Tuyến đường mặc định (/0) luôn là 0.0.0.0."
      },
      "theoryLink": {
        "zh": "Xem Chương 9 (Ch09) – Khái niệm 5: Cấu trúc và Năm trường của Bảng định tuyến",
        "vi": "Xem Chương 9 (Ch09) – Khái niệm 5: Cấu trúc và Năm trường của Bảng định tuyến"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    }
  ]
};
