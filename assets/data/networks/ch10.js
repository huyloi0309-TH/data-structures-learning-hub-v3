// Computer Network CH10 data generated from sources/network-raw.json
export const chapter = {
  "id": "ch10",
  "title": {
    "zh": "IPv6 的發展",
    "vi": "Sự phát triển của IPv6"
  },
  "note": null,
  "keyPoints": {
    "zh": "重點整理 \n1. 改用 IPv6 四大優勢：提供 2^128 不虞匱乏的位址、具自動設定 (Auto-Configuration) 機制、整合 IPSec 提升保密性、固定 40 Bytes 表頭（8 欄位，Hop Limit 相當於 TTL）提升路由效率。\n2. IPv6 位址長 128 bits，分為 8 段、每段 16 bits 以冒號 (:) 分隔；每段開頭的 0 可省略，連續全 0 區段可用雙冒號 (::) 簡寫且全位址僅能出現一次；常以「位址/首碼長度」表示。\n3. IPv6 三大類型：Unicast（一對一，唯一可作來源位址，含 Global「001」、Site-Local「FEC0::/10」、Link-Local「FE80::/10」、IPv4-Compatible）、Multicast（前 8 bits「11111111」+ 112 bits Group ID，整合廣播）、Anycast（僅配給路由器，送至最近或最低成本節點）。\n4. Stateless 自動設定五步驟：先以 FE80 為暫時首碼 → MAC 插入 FFFE 並反相左起第 7 位元產生 EUI-64 介面位址 → 送出「邀請芳鄰」執行 DAD 重複偵測 → 送出「邀請路由器」取得「路由器公告」新首碼取代 FE80。\n5. IPv4 已進入後耗盡期，需透過 Dual Stack、Translation 與 IPv6 in IPv4 Tunneling（搭配 Tunnel Broker 分派公開 IPv6 位址）等過渡方案平滑升級；Windows 10 可用 ping ::1 測試本機 IPv6 運作。",
    "vi": "1. Bốn ưu điểm của IPv6: Nguồn địa chỉ 2^128 dồi dào, cơ chế tự động cấu hình (Auto-Configuration), tích hợp bảo mật IPSec và tiêu đề cố định 40 Bytes (8 trường, Hop Limit tương đương TTL) giúp định tuyến nhanh hơn.\n2. Địa chỉ IPv6 dài 128-bit chia thành 8 đoạn 16-bit ngăn cách bằng dấu hai chấm (:); bỏ được số 0 đứng đầu mỗi đoạn, thay thế các đoạn 0 liên tiếp bằng dấu :: (chỉ dùng tối đa một lần); viết kèm tiền tố dạng \"Địa chỉ/Độ dài tiền tố\".\n3. Ba loại địa chỉ IPv6: Unicast (1-to-1, duy nhất làm địa chỉ nguồn, gồm Global \"001\", Site-Local \"FEC0::/10\", Link-Local \"FE80::/10\", IPv4-Compatible), Multicast (8-bit đầu \"11111111\" + 112-bit Group ID, gộp cả Broadcast), Anycast (chỉ cấp cho Router, giao đến nút gần nhất/chi phí thấp nhất).\n4. Năm bước Stateless Auto-Configuration: Lấy FE80 làm tiền tố tạm → chuyển MAC sang EUI-64 (chèn FFFE, đảo bit thứ 7) tạo Interface ID → gửi Neighbor Solicitation kiểm tra trùng lặp (DAD) → gửi Router Solicitation để nhận Router Advertisement lấy tiền tố mới thay thế FE80.\n5. Trong giai đoạn chuyển tiếp IPv4 sang IPv6 sử dụng Dual Stack, Translation và IPv6 in IPv4 Tunneling (với Tunnel Broker cấp phát địa chỉ IPv6 công khai cho người dùng); trên Windows 10 dùng lệnh ping ::1 để kiểm tra hoạt động IPv6 cục bộ."
  },
  "concepts": [
    {
      "id": "ch10-c01",
      "no": 1,
      "title": {
        "zh": "為何改用 IPv6 與導入障礙 (Why Migrate to IPv6 & Adoption Barriers)",
        "vi": "Lý do chuyển sang IPv6 và rào cản triển khai (Why Migrate to IPv6 & Adoption Barriers)"
      },
      "definition": {
        "zh": "IPv6 (Internet Protocol version 6) 是取代 IPv4 的新一代網際網路協定，提供高達 2^128 個位址、自動設定機制、整合 IPSec 加密驗證與固定長度表頭，以解決 IPv4 位址不足與效能限制；但全面導入仍面臨硬體升級與軟體改寫的障礙。",
        "vi": "IPv6 (Internet Protocol version 6) là giao thức thế hệ mới thay thế IPv4, cung cấp tới 2^128 địa chỉ, cơ chế tự động cấu hình, tích hợp mã hóa/xác thực IPSec và tiêu đề cố định nhằm khắc phục tình trạng cạn kiệt địa chỉ và tối ưu hiệu năng định tuyến của IPv4; tuy nhiên quá trình triển khai toàn diện vẫn gặp rào cản về nâng cấp phần cứng và viết lại phần mềm."
      },
      "why": {
        "zh": "最初設計 IPv4 時網路環境主要由大型主機組成，位址消耗緩慢。隨著個人電腦、行動裝置與各類連網設備暴增，32 位元的 IPv4 位址急遽消耗且表頭長度不固定影響路由器處理速度，因此誕生了 128 位元的 IPv6。",
        "vi": "Khi thiết kế IPv4 ban đầu, mạng chủ yếu gồm các máy chủ lớn nên tốc độ tiêu thụ địa chỉ chậm. Khi máy tính cá nhân, thiết bị di động và thiết bị kết nối mạng bùng nổ, không gian địa chỉ 32-bit của IPv4 nhanh chóng cạn kiệt và độ dài tiêu đề biến thiên làm giảm tốc độ xử lý của bộ định tuyến, dẫn tới sự ra đời của IPv6 128-bit."
      },
      "content": {
        "zh": "• 改用 IPv6 的四大核心優勢\n– 提供不虞匱乏的位址數量：理論上可提供 2^128（約 3.4 × 10^38）個位址；地球總表面積約 5.1 × 10^14 平方公尺（含海洋），平均地表每平方公尺可分配約 6.67 × 10^23 個 IPv6 位址。\n– 具有自動設定 (Auto-Configuration) 機制：無須人工設定，電腦即可自動向路由器取得 IPv6 位址，如同 IP 版的隨插即用 (Plug-and-Play)。\n– 保密性更佳：整合 IPSec (IP Security) 加密協定，可對傳送資料內容加密並執行身份驗證，確保封包未遭竄改且非他人冒名傳送。\n– 提升路由 (Routing) 效率：IPv6 表頭長度固定為 40 Bytes 且僅有 8 個欄位，相較 IPv4 的 20～60 Bytes（14 個欄位），路由器可省去判斷表頭長度的動作而加快轉送速率；其中的躍程限制 (Hop Limit) 欄位功能相當於 IPv4 的存活時間 (TTL)。\n• 推廣與全面支援 IPv6 的實際障礙\n– 網路層設備與軟體升級成本高：必須更換或升級舊有的路由器、第 3 層交換器 (L3 Switch) 與防火牆，甚至需要修改或改寫應用程式。\n– 第 2 層交換器 (L2 Switch) 的角色：L2 交換器運作於 OSI 鏈結層（第 2 層），依據實體 MAC 位址轉送訊框，並非依據網路層 IP 位址，因此公司全面支援 IPv6 時不一定需要更換 L2 交換器。\n– L3 交換器 (Layer 3 Switch) 特性：運作於網路層（第 3 層），每個連接埠連接一個子網路並分析目的 IP 位址交換封包，功能較路由器簡化（通常僅處理單一協定、無法橋接至廣域網路），主要用於企業內部切割子網路。\n– 應用服務仍不足：雖然台灣主要 ISP 已提供試用服務，但純 IPv6 網路上的應用服務仍不夠普及。\n\n公式／規則／範例：\n▪ IPv6 位址總數 = 2^128 ≈ 3.4 × 10^38 個；地球表面積約 5.1 × 10^14 m^2，每平方公尺約可分配 6.67 × 10^23 個位址。\n▪ 表頭比較規則：IPv4 表頭長度不固定（20～60 Bytes，14 個欄位）；IPv6 表頭長度固定為 40 Bytes，欄位減為 8 個。\n▪ 欄位對應：IPv6 封包的「躍程限制 (Hop Limit)」相當於 IPv4 的「TTL (Time to Live)」。",
        "vi": "• Bốn ưu điểm cốt lõi khi chuyển sang IPv6\n– Cung cấp lượng địa chỉ dồi dào (Abundant Address Space): Về lý thuyết IPv6 cung cấp 2^128 (khoảng 3,4 × 10^38) địa chỉ; với tổng diện tích bề mặt Trái Đất khoảng 5,1 × 10^14 m^2 (gồm cả đại dương), trung bình mỗi mét vuông được cấp khoảng 6,67 × 10^23 địa chỉ IPv6.\n– Có cơ chế tự động cấu hình (Auto-Configuration): Máy tính tự động nhận địa chỉ IPv6 từ bộ định tuyến (Router) mà không cần cấu hình thủ công, tương tự tính năng cắm là chạy (Plug-and-Play) ở tầng IP.\n– Bảo mật tốt hơn (Enhanced Security): Tích hợp sẵn giao thức mã hóa IPSec (IP Security), vừa mã hóa nội dung dữ liệu vừa xác thực danh tính, đảm bảo gói tin (Packet) không bị sửa đổi hay giả mạo.\n– Nâng cao hiệu suất định tuyến (Routing Efficiency): Tiêu đề (Header) IPv6 cố định 40 Bytes và chỉ có 8 trường, so với tiêu đề biến thiên 20–60 Bytes (14 trường) của IPv4, giúp bộ định tuyến bỏ qua bước kiểm tra độ dài tiêu đề và xử lý nhanh hơn; trường giới hạn bước nhảy (Hop Limit) tương đương với thời gian sống (TTL - Time to Live) trong IPv4.\n• Rào cản thực tế khi phổ biến và hỗ trợ toàn diện IPv6\n– Chi phí nâng cấp thiết bị mạng và phần mềm: Phải thay thế hoặc nâng cấp bộ định tuyến (Router), thiết bị chuyển mạch lớp 3 (L3 Switch), tường lửa (Firewall) cũ và thậm chí viết lại phần mềm ứng dụng (Application Software).\n– Vai trò của thiết bị chuyển mạch lớp 2 (L2 Switch): L2 Switch hoạt động ở tầng liên kết dữ liệu (Data Link Layer - Layer 2) dựa trên địa chỉ vật lý MAC, không xử lý địa chỉ IP tầng mạng, nên khi doanh nghiệp hỗ trợ IPv6 không nhất thiết phải thay hoặc nâng cấp L2 Switch.\n– Đặc điểm của L3 Switch (Layer 3 Switch): Hoạt động ở tầng mạng (Network Layer - Layer 3), mỗi cổng nối một mạng con (Subnet) và phân tích địa chỉ IP đích để chuyển gói tin; chức năng đơn giản hơn Router (thường chỉ xử lý một giao thức, không bắc cầu ra mạng diện rộng WAN), chủ yếu dùng để chia mạng con nội bộ doanh nghiệp.\n– Dịch vụ ứng dụng còn ít: Dù các nhà cung cấp dịch vụ Internet (ISP) lớn tại Đài Loan có cung cấp dịch vụ dùng thử IPv6 nhưng số lượng dịch vụ trên nền IPv6 chưa nhiều nên mức độ phổ biến còn hạn chế.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Tổng số địa chỉ IPv6 = 2^128 ≈ 3,4 × 10^38; diện tích Trái Đất ≈ 5,1 × 10^14 m^2 → trung bình ≈ 6,67 × 10^23 địa chỉ/m^2.\n▪ Quy tắc tiêu đề (Header): IPv4 có độ dài không cố định (20–60 Bytes, 14 trường); IPv6 cố định 40 Bytes, rút gọn còn 8 trường.\n▪ Tương đương trường tiêu đề: Giới hạn bước nhảy (Hop Limit) của IPv6 tương đương với TTL (Time to Live) của IPv4."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "IPv4",
              "IPv6"
            ],
            "rows": [
              [
                "位址長度與數量",
                "32 位元（理論 2^32 ≈ 42 億多，實際可用約 35 億）",
                "128 位元（理論 2^128 ≈ 3.4 × 10^38）"
              ],
              [
                "表頭長度與欄位數",
                "不固定（20～60 Bytes），共 14 個欄位",
                "固定 40 Bytes，簡化為 8 個欄位"
              ],
              [
                "路由處理效率",
                "需判斷表頭長度，負擔較重",
                "表頭長度固定，省去判斷長度動作，效率較高"
              ],
              [
                "位址設定方式",
                "手動設定或依賴 DHCP 伺服器",
                "內建自動設定 (Auto-Configuration / Plug-and-Play)"
              ],
              [
                "安全性設計",
                "未強制內建，需額外搭配 IPSec",
                "整合 IPSec 加密與身份驗證協定"
              ],
              [
                "存活時間欄位",
                "TTL (Time to Live)",
                "躍程限制 (Hop Limit)"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "IPv4",
              "IPv6"
            ],
            "rows": [
              [
                "Độ dài & số lượng địa chỉ",
                "32-bit (lý thuyết 2^32 ≈ hơn 4,2 tỷ; khả dụng thực tế ≈ 3,5 tỷ)",
                "128-bit (lý thuyết 2^128 ≈ 3,4 × 10^38)"
              ],
              [
                "Độ dài tiêu đề (Header) & số trường",
                "Không cố định (20–60 Bytes), 14 trường",
                "Cố định 40 Bytes, rút gọn còn 8 trường"
              ],
              [
                "Hiệu suất định tuyến (Routing)",
                "Phải kiểm tra độ dài tiêu đề, tốn tài nguyên hơn",
                "Tiêu đề cố định, bỏ qua bước kiểm tra độ dài nên nhanh hơn"
              ],
              [
                "Cách cấp phát địa chỉ",
                "Cấu hình thủ công hoặc phụ thuộc máy chủ DHCP (DHCP Server)",
                "Tích hợp tự động cấu hình (Auto-Configuration / Plug-and-Play)"
              ],
              [
                "Thiết kế bảo mật",
                "Không tích hợp bắt buộc, cần cấu hình thêm IPSec",
                "Tích hợp sẵn IPSec để mã hóa và xác thực danh tính"
              ],
              [
                "Trường đếm bước nhảy / thời gian sống",
                "TTL (Time to Live)",
                "Giới hạn bước nhảy (Hop Limit)"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch10-c02",
      "no": 2,
      "title": {
        "zh": "IPv6 位址表示法與簡寫規則 (IPv6 Address Notation & Compression Rules)",
        "vi": "Cách biểu diễn địa chỉ IPv6 và quy tắc viết gọn (IPv6 Address Notation & Compression Rules)"
      },
      "definition": {
        "zh": "IPv6 位址總長 128 位元 (bits)，表示時將其區分為 8 段 (Segment)，每段由 16 位元（即 4 個 16 進位數字 0～F）組成，各段之間以冒號 (:) 分隔，並可搭配省略開頭 0 與雙冒號 (::) 規則進行簡寫。",
        "vi": "Địa chỉ IPv6 dài 128-bit, khi biểu diễn được chia thành 8 đoạn (Segment), mỗi đoạn gồm 16-bit (tương ứng 4 chữ số thập lục phân 0–F), ngăn cách nhau bằng dấu hai chấm (:), kết hợp quy tắc bỏ số 0 đứng đầu và dấu hai chấm kép (::) để rút gọn."
      },
      "why": {
        "zh": "長達 128 位元的二進位數字難以閱讀與記憶，若沿用 IPv4 的十進位點分法亦會造成混淆且過於冗長，因此採用 16 進位分段與簡寫規範，並在 CIDR 式表示法中加入「/首碼長度」以明確劃分位址結構。",
        "vi": "Chuỗi 128-bit nhị phân rất dài và khó đọc; nếu áp dụng cách viết thập phân chấm như IPv4 sẽ dễ gây nhầm lẫn và vẫn quá dài. Vì vậy cộng đồng mạng thống nhất cách chia 8 đoạn thập lục phân (Hexadecimal) kèm quy tắc nén và ký hiệu chiều dài tiền tố (Prefix Length)."
      },
      "content": {
        "zh": "• 標準 16 進位分段格式\n– 格式為 WXYZ:WXYZ:WXYZ:WXYZ:WXYZ:WXYZ:WXYZ:WXYZ，共 8 段。\n– 每段長度為 16 bits，W、X、Y、Z 皆為 16 進位數字（0～9、A～F，不分大小寫）。\n– 特別測試位址：在 Windows 10 環境可使用指令「ping ::1」測試本機 IPv6 迴環 (Loopback) 協定是否正常運作（功能等同 IPv4 的 127.0.0.1）。\n• 兩大簡寫規則與限制\n– 省略每段開頭的 0：每一段前導的 0 可以省略不寫（不可省略末尾的 0），例如 0C12 簡化為 C12、000A 簡化為 A、0020 簡化為 20、0000 簡化為 0。\n– 雙冒號 (::) 簡寫：代表其中包含連續、數量不固定的全 0 區段（每段 W、X、Y、Z 皆為 0）。\n– 雙冒號唯一性限制：為了避免還原位址時產生歧義（無法判斷兩處各自代表幾段 0），在同一個 IPv6 位址中，「::」最多只能出現一次。\n• 首碼表示法 (Prefix Notation)\n– 在 128 bits 的 IPv6 位址中，通常前 N bits 為首碼 (Prefix)，其餘 128-N bits 為後續識別欄位。\n– 常見寫法為「IPv6 位址/首碼長度」，例如 12AB::3456:0A0C/3（首碼長度為 3 bits）或 fe80::3254/10（首碼長度為 10 bits）。\n– 首碼長度並非固定不變，而是必須視 IPv6 位址的類型 (Type) 而定。\n\n公式／規則／範例：\n▪ 合法簡寫範例 1：BCE9:0000:0000:0000:0000:0000:0000:5A4D → 簡寫為 BCE9::5A4D。\n▪ 合法簡寫範例 2：3A9D:0020:0001:0008:0000:0200:0000:000D（若最後三段為 0000:0000:0000:000D）→ 3A9D:0020:0001:0008:0000:0000:0000:000D 可簡寫為 3A9D:20:1:8::D。\n▪ 不合法範例 1（雙冒號出現兩次）：4567::678::acd 或 1234::5678::ABCD → 無效，因無法確定兩處各省略幾段 0。\n▪ 不合法範例 2（非 16 進位字元）：fe00:0CFG::ffe → 無效，因為 G 不是合法的 16 進位數字 (0～F)。\n▪ 合法範例：fe80::c118:90c3:d73b:5284（全為合法 16 進位字元，且僅使用一次 ::，省略中間 3 段 0000）。",
        "vi": "• Định dạng chia đoạn thập lục phân chuẩn\n– Cấu trúc dạng WXYZ:WXYZ:WXYZ:WXYZ:WXYZ:WXYZ:WXYZ:WXYZ gồm đúng 8 đoạn (Segment).\n– Mỗi đoạn dài 16-bit, các ký tự W, X, Y, Z là chữ số hệ thập lục phân (Hexadecimal) từ 0–9 và A–F (không phân biệt hoa thường).\n– Địa chỉ kiểm thử đặc biệt: Trên Windows 10 có thể chạy lệnh \"ping ::1\" để kiểm tra địa chỉ vòng lặp (Loopback Address) IPv6 xem giao thức có hoạt động bình thường hay không (tương đương 127.0.0.1 của IPv4).\n• Hai quy tắc viết gọn và giới hạn bắt buộc\n– Lược bỏ số 0 ở đầu mỗi đoạn (Leading Zeros): Các số 0 đứng đầu mỗi đoạn có thể bỏ qua (tuyệt đối không bỏ số 0 ở cuối đoạn), ví dụ 0C12 rút gọn thành C12, 000A thành A, 0020 thành 20, 0000 thành 0.\n– Viết gọn bằng dấu hai chấm kép (:: - Double Colon): Đại diện cho các đoạn toàn số 0 liên tiếp có số lượng không cố định.\n– Quy tắc duy nhất cho dấu :: : Để tránh mơ hồ khi khôi phục địa chỉ đầy đủ, trong một địa chỉ IPv6, ký hiệu \"::\" chỉ được phép xuất hiện tối đa một lần.\n• Cách biểu diễn kèm tiền tố (Prefix Notation)\n– Trong 128-bit của địa chỉ IPv6, thường có N bit đầu là tiền tố (Prefix) và 128-N bit còn lại là phần định danh phía sau.\n– Cách viết phổ biến là \"Địa chỉ IPv6/Độ dài tiền tố\" (IPv6 Address/Prefix Length), ví dụ 12AB::3456:0A0C/3 (tiền tố dài 3-bit) hoặc fe80::3254/10 (tiền tố dài 10-bit).\n– Độ dài tiền tố không cố định mà phụ thuộc vào loại địa chỉ (Type) của IPv6.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Ví dụ rút gọn hợp lệ 1: BCE9:0000:0000:0000:0000:0000:0000:5A4D → viết gọn thành BCE9::5A4D.\n▪ Ví dụ rút gọn hợp lệ 2: 3A9D:0020:0001:0008:0000:0000:0000:000D → viết gọn thành 3A9D:20:1:8::D.\n▪ Ví dụ không hợp lệ 1 (xuất hiện hai lần ::): 4567::678::acd hoặc 1234::5678::ABCD → sai quy chuẩn vì không thể xác định mỗi chỗ rút gọn bao nhiêu đoạn 0.\n▪ Ví dụ không hợp lệ 2 (sai hệ cơ số 16): fe00:0CFG::ffe → sai vì chữ G không nằm trong hệ thập lục phân (0–F).\n▪ Ví dụ hợp lệ: fe80::c118:90c3:d73b:5284 (chỉ chứa ký tự hệ 16 hợp lệ và chỉ dùng một dấu :: đại diện cho 3 đoạn 0000 ở giữa)."
      },
      "tables": []
    },
    {
      "id": "ch10-c03",
      "no": 3,
      "title": {
        "zh": "IPv6 位址三大類型與 Global / IPv4-Compatible Unicast (IPv6 Address Types & Global Unicast)",
        "vi": "Ba loại địa chỉ IPv6 và Unicast dạng Global / IPv4-Compatible (IPv6 Address Types & Global Unicast)"
      },
      "definition": {
        "zh": "IPv6 位址依傳送方式區分為單點傳送 (Unicast)、多點傳送 (Multicast) 與任播 (Anycast) 三大類型；其中 Unicast 用於單一節點對單一節點的資料傳送，並區分為 Global、Site-Local、Link-Local 與 IPv4-Compatible 四種型態。",
        "vi": "Địa chỉ IPv6 được chia thành ba loại chính: đơn hướng (Unicast), đa hướng (Multicast) và bất kỳ hướng (Anycast); trong đó Unicast dùng để truyền dữ liệu một nút tới một nút và được chia thành 4 dạng: Global, Site-Local, Link-Local và IPv4-Compatible."
      },
      "why": {
        "zh": "網路通訊同時存在一對一、一對多與尋找最近伺服器等不同需求；IPv6 取消易造成區域網路風暴的廣播 (Broadcast)，將位址明確劃分為三大類型，並為 Unicast 設計對應公網、私網、單一鏈結與過渡相容的四種型態。",
        "vi": "Truyền thông mạng cần đáp ứng nhiều mô hình từ kết nối điểm-điểm, gửi nhóm đến định hướng nút gần nhất; IPv6 loại bỏ quảng bá (Broadcast) gây nghẽn mạng cục bộ để phân tách rõ 3 loại địa chỉ, đồng thời thiết kế 4 dạng Unicast cho mạng công cộng, mạng nội bộ, liên kết cục bộ và tương thích IPv4."
      },
      "content": {
        "zh": "• 節點、介面與三大位址類型\n– 節點 (Node) 指可擁有 IP 位址的裝置（如電腦、路由器、L3 交換器）；介面 (Interface) 則可視為實體或軟體模擬的網路卡（典型 IPv6 節點可有多個介面與多個 IPv6 位址）。\n– 三大位址類型：Unicast（一對一，唯一可作為封包來源位址）、Multicast（一對多，整合 IPv4 多點與廣播）、Anycast（一對最近節點，不可作為來源位址）。\n• Global Unicast 位址\n– 結構：前 3 bits 為首碼 (Prefix)，內容固定為「001」，最後 64 bits 為介面位址 (Interface ID)。\n– Interface ID 的功用如同 IPv4 的主機位址 (Host ID)。\n– Global IPv6 位址功用如同 IPv4 的合法／公開位址 (Legal / Public Address)，通常以 2 或 3 開頭，在全世界具有唯一性，不允許位址重複。\n• IPv4-Compatible Unicast 位址\n– 沒有首碼 (Prefix) 與介面位址 (Interface ID) 的劃分。\n– 結構為在原本 32 bits 的 IPv4 位址前面，補上 96 bits 的 0（共 128 bits）。\n\n公式／規則／範例：\n▪ Global Unicast 位址結構：Prefix (3 bits，固定 001) + 中間路由欄位 (61 bits) + Interface ID (64 bits) = 128 bits。\n▪ 來源位址規則：只有 Unicast 位址可以當作 IPv6 封包的來源位址 (Source Address)。\n▪ IPv4-Compatible 位址結構：96 bits 的 0 + 32 bits 的 IPv4 位址。",
        "vi": "• Khái niệm nút (Node), giao diện (Interface) và 3 loại địa chỉ\n– Nút (Node) chỉ chung các thiết bị có thể mang địa chỉ IP (như máy tính, bộ định tuyến Router, thiết bị chuyển mạch L3 Switch); Giao diện (Interface) tương ứng với card mạng vật lý hoặc card mạng giả lập bằng phần mềm (một nút IPv6 điển hình có thể có nhiều giao diện và nhiều địa chỉ IPv6).\n– Ba loại địa chỉ: Unicast (một đối một, là loại duy nhất có thể làm địa chỉ nguồn), Multicast (một đối nhiều, gộp Multicast và Broadcast của IPv4), Anycast (đến một nút gần nhất, không thể làm địa chỉ nguồn).\n• Địa chỉ Global Unicast\n– Cấu trúc: 3 bit đầu là tiền tố (Prefix) cố định giá trị \"001\", 64 bit cuối cùng là định danh giao diện (Interface ID - Interface IDentifier).\n– Chức năng của Interface ID tương đương với định danh máy chủ (Host ID) trong IPv4.\n– Địa chỉ Global IPv6 có vai trò như địa chỉ hợp pháp / công cộng (Legal / Public Address) trong IPv4, thường bắt đầu bằng số 2 hoặc 3, có tính duy nhất trên toàn cầu và không được phép trùng lặp.\n• Địa chỉ IPv4-Compatible Unicast\n– Không phân chia thành tiền tố (Prefix) hay định danh giao diện (Interface ID).\n– Cấu trúc gồm 96 bit giá trị 0 đứng trước, nối tiếp bởi 32 bit địa chỉ IPv4 nguyên bản (tổng cộng 128-bit).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Cấu trúc Global Unicast: Prefix (3-bit cố định 001) + phần định tuyến giữa (61-bit) + Interface ID (64-bit) = 128-bit.\n▪ Quy tắc địa chỉ nguồn (Source Address): Chỉ địa chỉ Unicast mới được dùng làm địa chỉ nguồn trong gói tin IPv6.\n▪ Cấu trúc IPv4-Compatible: 96-bit số 0 + 32-bit địa chỉ IPv4."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "位址類型",
              "傳送模式",
              "首碼 (Prefix) 特徵",
              "可否作為來源位址",
              "主要用途"
            ],
            "rows": [
              [
                "Unicast",
                "單一節點對單一節點（一對一）",
                "依型態而定（Global 為 001、Site-Local 為 FEC0::/10、Link-Local 為 FE80::/10）",
                "可以（唯一允許）",
                "一般端點對端點通訊"
              ],
              [
                "Multicast",
                "單一節點對多個節點（一對多）",
                "前 8 bits 固定為 11111111 (FF00::/8)，後 112 bits 為 Group ID",
                "不可",
                "整合 IPv4 Multicast 與 Broadcast 功能"
              ],
              [
                "Anycast",
                "傳送給距離最近或成本最低的單一節點",
                "首碼長度不固定 (N bits)，其餘 128-N bits 全為 0",
                "不可",
                "僅分配給路由器，作為最鄰近服務節點導向"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Loại địa chỉ",
              "Mô hình truyền",
              "Đặc điểm tiền tố (Prefix)",
              "Có thể làm địa chỉ nguồn?",
              "Mục đích sử dụng chính"
            ],
            "rows": [
              [
                "Unicast",
                "Một nút tới một nút (1-to-1)",
                "Tùy dạng (Global: 001; Site-Local: FEC0::/10; Link-Local: FE80::/10)",
                "Có (duy nhất được phép)",
                "Truyền thông điểm-điểm thông thường"
              ],
              [
                "Multicast",
                "Một nút tới nhiều nút (1-to-Many)",
                "8 bit đầu cố định 11111111 (FF00::/8), 112 bit cuối là Group ID",
                "Không",
                "Thay thế cả Multicast và Broadcast của IPv4"
              ],
              [
                "Anycast",
                "Gửi tới một nút gần nhất hoặc chi phí thấp nhất",
                "Độ dài tiền tố N không cố định, 128-N bit còn lại toàn số 0",
                "Không",
                "Chỉ cấp cho Router để hướng lưu lượng tới nút gần nhất"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch10-c04",
      "no": 4,
      "title": {
        "zh": "Site-Local 與 Link-Local Unicast 位址 (Site-Local & Link-Local Unicast Addresses)",
        "vi": "Địa chỉ Unicast dạng Site-Local và Link-Local (Site-Local & Link-Local Unicast Addresses)"
      },
      "definition": {
        "zh": "Site-Local 與 Link-Local 是 Unicast 家族中專供局部範圍使用的兩類位址：Site-Local 相當於企業內部網路使用的私人位址 (FEC0::/10)，而 Link-Local 則相當於單一網路區段使用的 APIPA 位址 (FE80::/10)，兩者封包皆不能通過路由器。",
        "vi": "Site-Local và Link-Local là hai dạng Unicast dành cho phạm vi cục bộ: Site-Local tương đương địa chỉ riêng nội bộ doanh nghiệp (FEC0::/10), còn Link-Local tương đương địa chỉ APIPA trong một phân đoạn mạng đơn lẻ (FE80::/10); gói tin mang hai loại địa chỉ này đều không thể đi qua bộ định tuyến (Router)."
      },
      "why": {
        "zh": "並非所有裝置都需要向全球公開通訊，企業內網測試或區域網路自動定址都需要不透過路由器向外轉送的區域性位址空間，以避免位址浪費並支援無路由器或尚未取得全域首碼時的本機鏈結通訊。",
        "vi": "Không phải mọi thiết bị đều cần giao tiếp ra Internet công cộng; mạng nội bộ doanh nghiệp hoặc cơ chế tự cấp địa chỉ cục bộ khi chưa có Router cần các dải địa chỉ bị chặn tại Router để tránh rò rỉ ra ngoài và hỗ trợ tự động cấu hình ban đầu."
      },
      "content": {
        "zh": "• Site-Local IPv6 位址\n– 結構：前 10 bits 為首碼，內容固定為「1111111011」，接著間隔 38 bits 的 0、16 bits 的子網路位址 (Subnet ID)，最後為 64 bits 的介面位址 (Interface ID)。\n– 表示習慣：因前 16 bits 為 1111111011000000（相當於 16 進位 FEC0），常以「FEC0::/10」泛指 Site-Local 位址（嚴謹說法為以 FEC0 開頭、首碼長度 10 bits）。\n– 用途與現況：功用如同 IPv4 的私人位址 (Private Address)，僅限企業內部網路 (Intranet) 使用，封包不能通過路由器；但 RFC 4291 已將其註明為 Deprecated（已過時），可能逐漸被停用。\n• Link-Local IPv6 位址\n– 結構：前 10 bits 為首碼，內容固定為「1111111010」，接著為連續 54 bits 的 0，最後 64 bits 為介面位址 (Interface ID)。\n– 表示習慣：常以「FE80::/10」泛指 Link-Local IPv6 位址。\n– 用途：功用如同 IPv4 的 APIPA 位址 (169.254.X.X)，僅在一個特定的網路區段內使用，封包不能通過路由器；同時也是自動設定機制初始階段必定採用的暫時首碼。\n\n公式／規則／範例：\n▪ Site-Local 位址結構：Prefix 10 bits (1111111011) + 38 bits (0) + 16 bits (Subnet ID) + 64 bits (Interface ID) = 128 bits，泛指寫法 FEC0::/10。\n▪ Link-Local 位址結構：Prefix 10 bits (1111111010) + 54 bits (0) + 64 bits (Interface ID) = 128 bits，泛指寫法 FE80::/10。",
        "vi": "• Địa chỉ Site-Local IPv6\n– Cấu trúc: 10 bit đầu là tiền tố cố định \"1111111011\", tiếp theo là 38 bit số 0, 16 bit định danh mạng con (Subnet ID) và cuối cùng là 64 bit định danh giao diện (Interface ID).\n– Cách gọi phổ biến: Vì 16 bit đầu là 1111111011000000 (tương đương FEC0 hệ 16), tài liệu thường dùng \"FEC0::/10\" để chỉ chung Site-Local (nói chặt chẽ là bắt đầu bằng FEC0 với tiền tố dài 10-bit).\n– Công dụng và tình trạng: Tương tự địa chỉ riêng (Private Address) của IPv4, chỉ dùng trong mạng nội bộ doanh nghiệp (Intranet), không qua được Router; nhưng RFC 4291 đã đánh dấu là lỗi thời (Deprecated) nên có thể bị ngừng dùng dần.\n• Địa chỉ Link-Local IPv6\n– Cấu trúc: 10 bit đầu là tiền tố cố định \"1111111010\", theo sau là 54 bit số 0 liên tiếp và 64 bit cuối là định danh giao diện (Interface ID).\n– Cách gọi phổ biến: Thường dùng \"FE80::/10\" để chỉ chung địa chỉ Link-Local IPv6.\n– Công dụng: Tương tự địa chỉ APIPA (169.254.X.X) của IPv4, chỉ hoạt động trong một phân đoạn mạng (Link/Segment) cụ thể và không qua được Router; đồng thời là tiền tố tạm thời bắt buộc ở bước đầu của quá trình tự động cấu hình (Auto-Configuration).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Cấu trúc Site-Local: 10-bit Prefix (1111111011) + 38-bit (0) + 16-bit (Subnet ID) + 64-bit (Interface ID) = 128-bit; ký hiệu chung FEC0::/10.\n▪ Cấu trúc Link-Local: 10-bit Prefix (1111111010) + 54-bit (0) + 64-bit (Interface ID) = 128-bit; ký hiệu chung FE80::/10."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "Unicast 型態",
              "首碼 (Prefix) 與開頭",
              "位址結構切割",
              "IPv4 對應概念",
              "能否通過路由器與備註"
            ],
            "rows": [
              [
                "Global",
                "前 3 bits 固定 001（2 或 3 開頭）",
                "3 bits Prefix + 61 bits + 64 bits Interface ID",
                "Legal / Public Address",
                "可通過路由器，全球唯一"
              ],
              [
                "Site-Local",
                "前 10 bits 固定 1111111011 (FEC0::/10)",
                "10 bits Prefix + 38 bits 0 + 16 bits Subnet ID + 64 bits Interface ID",
                "Private Address（企業內網）",
                "不可通過路由器；RFC 4291 標記為已過時 (Deprecated)"
              ],
              [
                "Link-Local",
                "前 10 bits 固定 1111111010 (FE80::/10)",
                "10 bits Prefix + 54 bits 0 + 64 bits Interface ID",
                "APIPA (169.254.X.X)",
                "不可通過路由器；用於單一區段與 Auto-Configuration 初期"
              ],
              [
                "IPv4-Compatible",
                "無首碼與 Interface ID",
                "96 bits 0 + 32 bits IPv4 位址",
                "IPv4 嵌入式相容格式",
                "用於 IPv4/IPv6 相容表示"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Dạng Unicast",
              "Tiền tố (Prefix) & ký tự đầu",
              "Cấu trúc phân chia bit",
              "Khái niệm tương đương IPv4",
              "Khả năng qua Router & ghi chú"
            ],
            "rows": [
              [
                "Global",
                "3 bit đầu cố định 001 (đầu 2 hoặc 3)",
                "3-bit Prefix + 61-bit + 64-bit Interface ID",
                "Legal / Public Address",
                "Qua được Router, duy nhất toàn cầu"
              ],
              [
                "Site-Local",
                "10 bit đầu cố định 1111111011 (FEC0::/10)",
                "10-bit Prefix + 38-bit 0 + 16-bit Subnet ID + 64-bit Interface ID",
                "Private Address (mạng Intranet)",
                "Không qua được Router; RFC 4291 ghi chú Deprecated (lỗi thời)"
              ],
              [
                "Link-Local",
                "10 bit đầu cố định 1111111010 (FE80::/10)",
                "10-bit Prefix + 54-bit 0 + 64-bit Interface ID",
                "APIPA (169.254.X.X)",
                "Không qua được Router; dùng nội bộ phân đoạn & bước đầu Auto-Config"
              ],
              [
                "IPv4-Compatible",
                "Không có Prefix và Interface ID",
                "96-bit số 0 + 32-bit địa chỉ IPv4",
                "Định dạng nhúng IPv4",
                "Dùng để biểu diễn tương thích IPv4"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch10-c05",
      "no": 5,
      "title": {
        "zh": "Multicast 與 Anycast 位址 (Multicast & Anycast Addresses)",
        "vi": "Địa chỉ Multicast và Anycast (Multicast & Anycast Addresses)"
      },
      "definition": {
        "zh": "IPv6 的 Multicast 位址整合了 IPv4 的多點傳送與廣播功能，用於一對多的群組傳輸；而 Anycast 為 IPv6 新增類型，允許多個節點共用同一位址，但封包僅會送往距離最近或成本最低的單一節點。",
        "vi": "Địa chỉ Multicast trong IPv6 gộp cả truyền đa điểm (Multicast) và quảng bá (Broadcast) của IPv4 để truyền dữ liệu một-tới-nhiều; trong khi Anycast là loại địa chỉ mới cho phép nhiều nút dùng chung một địa chỉ nhưng gói tin chỉ được giao đến một nút gần nhất hoặc có chi phí thấp nhất."
      },
      "why": {
        "zh": "IPv4 的廣播封包會佔用同區段所有主機的處理資源，因此 IPv6 將廣播併入更有選擇性的 Multicast；同時為支援就近存取高可用服務（如多台負載分擔路由器），新增了 Anycast 定址機制。",
        "vi": "Gói tin Broadcast trong IPv4 làm tất cả máy trong cùng phân đoạn phải xử lý gây lãng phí tài nguyên, nên IPv6 hợp nhất vào Multicast có chọn lọc hơn; đồng thời để hỗ trợ định tuyến đến máy chủ/bộ định tuyến gần nhất một cách tự nhiên, IPv6 bổ sung loại Anycast."
      },
      "content": {
        "zh": "• Multicast 位址結構與特性\n– 功能整合：結合 IPv4 的多點傳送 (Multicast) 與廣播傳送 (Broadcast)，適用於單一節點對多個節點的資料傳送。\n– 位址結構：前 8 bits 為首碼 (Prefix)，內容固定為「11111111」（即 FF 開頭），接著 8 bits 控制資訊，最後 112 bits 為「群組位址」(Group ID, Group IDentifier)。\n• Anycast 位址結構與限制\n– 新增類型與運作方式：多個節點可使用同一個 Anycast 位址，但傳送給此位址的封包只會送達其中一個節點——依據路由表判斷距離最近或成本最低者。\n– 使用限制：以目前應用而言，Anycast 位址只能分配給路由器，不能分配給一般電腦使用，且絕對不能作為封包的發送端（來源）位址。\n– 位址結構：首碼長度不固定 (N bits)，首碼以外的剩餘位元 (128-N bits) 全部填 0。\n\n公式／規則／範例：\n▪ Multicast 結構：前 8 bits 固定為 11111111 (FF) + 中間 8 bits + 後 112 bits Group ID（總計 128 bits）。\n▪ Anycast 結構：N bits Prefix + (128-N) bits 全為 0；不可作來源位址，不可配給一般電腦。",
        "vi": "• Cấu trúc và đặc điểm địa chỉ Multicast\n– Hợp nhất chức năng: Kết hợp cả Multicast và Broadcast của IPv4, dùng cho truyền dữ liệu từ một nút đến nhiều nút.\n– Cấu trúc bit: 8 bit đầu là tiền tố (Prefix) cố định giá trị \"11111111\" (bắt đầu bằng FF), tiếp theo 8 bit thông tin cờ/phạm vi, và 112 bit cuối cùng là định danh nhóm (Group ID - Group IDentifier).\n• Cấu trúc và giới hạn của địa chỉ Anycast\n– Loại địa chỉ mới và cơ chế hoạt động: Nhiều nút có thể dùng chung một địa chỉ Anycast, nhưng gói tin gửi tới địa chỉ này không gửi cho tất cả mà chỉ gửi tới một nút có khoảng cách gần nhất hoặc chi phí thấp nhất (dựa theo bảng định tuyến - Routing Table).\n– Giới hạn áp dụng: Hiện tại địa chỉ Anycast chỉ được cấp phát cho bộ định tuyến (Router), không cấp cho máy tính thông thường và không được phép dùng làm địa chỉ nguồn (bên gửi).\n– Cấu trúc bit: Độ dài tiền tố N không cố định, toàn bộ 128-N bit ngoài phần tiền tố đều bằng 0.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Cấu trúc Multicast: 8-bit đầu cố định 11111111 (FF) + 8-bit giữa + 112-bit Group ID (tổng 128-bit).\n▪ Cấu trúc Anycast: N-bit Prefix + (128-N)-bit toàn số 0; cấm dùng làm địa chỉ nguồn và không cấp cho PC."
      },
      "tables": []
    },
    {
      "id": "ch10-c06",
      "no": 6,
      "title": {
        "zh": "IPv6 自動設定機制 (Stateless Auto-Configuration) 與 EUI-64 轉換",
        "vi": "Cơ chế tự động cấu hình IPv6 (Stateless Auto-Configuration) và chuyển đổi EUI-64"
      },
      "definition": {
        "zh": "IPv6 內建無須手動輸入參數即可取得位址的自動設定 (Auto-Configuration) 機制，分為需搭配 DHCP 伺服器的 Stateful 與無須伺服器的 Stateless 兩種；Stateless 模式透過 FE80 暫時首碼、EUI-64 介面位址轉換、DAD 重複偵測與路由器公告完成組態。",
        "vi": "IPv6 tích hợp cơ chế tự động cấu hình (Auto-Configuration) gồm hai dạng: Stateful (phối hợp máy chủ DHCP) và Stateless (không cần DHCP hay cấu hình tay); cơ chế Stateless sử dụng tiền tố tạm FE80, chuyển đổi EUI-64 tạo Interface ID, kiểm tra trùng lặp DAD và nhận tiền tố mới từ Router Advertisement."
      },
      "why": {
        "zh": "在 IPv4 時代，若使用者未正確設定 IP 位址、子網路遮罩與預設閘道，TCP/IP 協定便無法正常運作。IPv6 為了達成「隨插即用」並減輕網路管理負擔，設計了能直接向路由器取得首碼並自我組裝位址的機制。",
        "vi": "Ở thời kỳ IPv4, nếu người dùng không cấu hình đúng địa chỉ IP, mặt nạ mạng con (Subnet Mask) và cổng mặc định (Default Gateway) thì TCP/IP không hoạt động được. IPv6 thiết kế Auto-Configuration giúp thiết bị tự lắp ghép địa chỉ và lấy tham số mạng từ Router theo kiểu cắm là chạy."
      },
      "content": {
        "zh": "• Stateful 與 Stateless 的差異\n– Stateful 自動設定：需配合 DHCP 伺服器取得位址與設定資訊。\n– Stateless 自動設定：無須 DHCP 伺服器，也無須任何手動設定，由網卡與路由器互動自動完成（共 5 步驟）。\n• EUI-64 介面位址產生方式 (步驟 2)\n– 乙太網路傳統 MAC 位址為 48 bits（前 24 bits 廠商代號 + 後 24 bits 流水號）；IEEE 另制定將流水號擴充為 40 bits、總長 64 bits 的 EUI-64 (Extended Unique Identifier) 格式。\n– 轉換三步驟：(1) 將 48 bits MAC 從中間拆開；(2) 在廠商代號與流水號之間插入 16 bits 的「FFFE」；(3) 將從最左邊數過來第 7 個 bit 做補數運算（0 變 1、1 變 0）。\n– 實務補充：目前 Windows 作業系統預設改採隨機 (Randomly) 方式產生介面位址。\n• Stateless 自動設定完整五步驟\n– 步驟 1（以 FE80 作為首碼）：先以 Link-Local 的 FE80 作為暫時首碼。\n– 步驟 2（產生介面位址）：將 MAC 轉為 EUI-64（或隨機產生）作為 64 bits 介面位址，與首碼組成暫時 IPv6 位址（稱為 addr1）。\n– 步驟 3（偵測重複位址 DAD, Duplicate Address Detection）：以 addr1 為目的位址送出「邀請芳鄰」(Neighbor Solicitation) 封包；若收到「芳鄰公告」(Neighbor Advertisement) 回應，代表位址已被佔用，須停止自動設定並停用 (Disable) 該網卡改由人工設定；若無回應，即可使用 addr1。\n– 步驟 4（送出邀請路由器封包）：送出「邀請路由器」(Router Solicitation) 封包，強迫路由器立即回應「路由器公告」(Router Advertisement) 封包（內含新首碼與預設閘道 Default Gateway 資訊）。\n– 步驟 5（取得新首碼取代 FE80）：以路由器公告的新首碼取代原先的 FE80，產生可用來連接外部網際網路的正式 IPv6 位址。\n\n公式／規則／範例：\n▪ EUI-64 轉換規則：48-bit MAC (24-bit 廠商代號 + 24-bit 流水號) → 中間插入 FFFE → 左起第 7 個 bit 反相（0↔1）→ 成為 64-bit Interface ID。\n▪ DAD 封包名稱：偵測重複位址送出「邀請芳鄰 (Neighbor Solicitation)」，衝突時對方回應「芳鄰公告 (Neighbor Advertisement)」。\n▪ 路由器互動封包：主機送出「邀請路由器 (Router Solicitation)」，路由器回應「路由器公告 (Router Advertisement)」提供新首碼與預設閘道。",
        "vi": "• Phân biệt Stateful và Stateless Auto-Configuration\n– Stateful Auto-Configuration: Cần phối hợp với máy chủ DHCP (DHCP Server) để cấp phát địa chỉ và thông số.\n– Stateless Auto-Configuration: Không cần máy chủ DHCP và cũng không cần cấu hình thủ công, tự động hoàn tất qua quy trình 5 bước.\n• Cách tạo Interface ID theo chuẩn EUI-64 (Bước 2)\n– Địa chỉ MAC Ethernet truyền thống dài 48-bit (24-bit mã nhà sản xuất + 24-bit số sê-ri); IEEE định nghĩa thêm chuẩn EUI-64 (Extended Unique Identifier) dài 64-bit mở rộng số sê-ri lên 40-bit.\n– Ba bước chuyển đổi MAC sang EUI-64: (1) Tách đôi địa chỉ MAC 48-bit; (2) Chèn chuỗi 16-bit \"FFFE\" vào chính giữa; (3) Đảo bit (lấy bù nhị phân: 0 thành 1, 1 thành 0) tại bit thứ 7 tính từ trái sang.\n– Ghi chú thực tế: Hiện nay hệ điều hành Windows mặc định dùng phương pháp sinh ngẫu nhiên (Randomly) để tạo Interface ID.\n• Quy trình 5 bước Stateless Auto-Configuration\n– Bước 1 (Dùng FE80 làm tiền tố): Sử dụng tiền tố Link-Local FE80 làm tiền tố tạm thời ban đầu.\n– Bước 2 (Tạo Interface ID): Chuyển MAC thành EUI-64 (hoặc sinh ngẫu nhiên) để ghép với FE80 tạo thành địa chỉ IPv6 tạm (gọi là addr1).\n– Bước 3 (Phát hiện địa chỉ trùng lặp - DAD, Duplicate Address Detection): Máy gửi gói tin truy vấn láng giềng / mời láng giềng (Neighbor Solicitation) tới chính địa chỉ addr1; nếu nhận được phản hồi thông báo láng giềng (Neighbor Advertisement) tức là addr1 đã có máy khác dùng, phải dừng Auto-Config và vô hiệu hóa (Disable) card mạng để cấu hình thủ công; nếu không có phản hồi thì addr1 hợp lệ.\n– Bước 4 (Gửi gói tin mời bộ định tuyến - Router Solicitation): Máy gửi gói tin Router Solicitation để yêu cầu Router phản hồi ngay gói tin thông báo bộ định tuyến (Router Advertisement) chứa thông tin tiền tố (Prefix) và cổng mặc định (Default Gateway).\n– Bước 5 (Thay thế FE80 bằng tiền tố mới): Lấy tiền tố mới từ Router Advertisement thay thế cho FE80, tạo ra địa chỉ IPv6 thực sự dùng để kết nối ra mạng bên ngoài (Internet).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Quy tắc chuyển đổi EUI-64: 48-bit MAC (24-bit mã hãng + 24-bit sê-ri) → chèn FFFE vào giữa → đảo bit thứ 7 từ trái sang (0↔1) → thành 64-bit Interface ID.\n▪ Gói tin DAD: Gửi gói tin Neighbor Solicitation (邀請芳鄰); nếu trùng địa chỉ sẽ nhận gói tin Neighbor Advertisement (芳鄰公告).\n▪ Gói tin lấy cấu hình từ Router: Gửi Router Solicitation (邀請路由器) để ép Router trả về Router Advertisement (路由器公告) chứa Prefix và Default Gateway."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "自動設定步驟",
              "主要動作與使用封包",
              "結果與異常處理"
            ],
            "rows": [
              [
                "1. 以 FE80 為首碼",
                "採用 Link-Local 首碼 FE80::/10",
                "作為設定初期的暫時首碼"
              ],
              [
                "2. 產生介面位址",
                "由 48-bit MAC 轉 EUI-64（插入 FFFE、第 7 位元補數）或隨機產生",
                "與首碼組成暫時位址 addr1"
              ],
              [
                "3. 偵測重複位址 (DAD)",
                "以 addr1 為目的送出「邀請芳鄰」(Neighbor Solicitation)",
                "若收到「芳鄰公告」則停用網卡改手動；無回應則確認可用"
              ],
              [
                "4. 送出邀請路由器",
                "主動送出「邀請路由器」(Router Solicitation) 封包",
                "強迫路由器立即回覆「路由器公告」(Router Advertisement)"
              ],
              [
                "5. 取代 FE80 首碼",
                "擷取路由器公告中的新首碼與預設閘道資訊",
                "取代 FE80 成為連接外部網路的真正 IPv6 位址"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Bước Auto-Configuration",
              "Hành động chính & gói tin sử dụng",
              "Kết quả và xử lý ngoại lệ"
            ],
            "rows": [
              [
                "1. Dùng FE80 làm tiền tố",
                "Gán tiền tố Link-Local FE80::/10",
                "Làm tiền tố tạm thời ở giai đoạn khởi đầu"
              ],
              [
                "2. Tạo Interface ID",
                "Từ MAC 48-bit sang EUI-64 (chèn FFFE, đảo bit thứ 7) hoặc sinh ngẫu nhiên",
                "Ghép thành địa chỉ IPv6 tạm addr1"
              ],
              [
                "3. Phát hiện trùng lặp (DAD)",
                "Gửi Neighbor Solicitation tới đích addr1",
                "Có Neighbor Advertisement trả về → tắt card mạng, đặt tay; không có → dùng được addr1"
              ],
              [
                "4. Gửi Router Solicitation",
                "Gửi gói tin mời bộ định tuyến (Router Solicitation)",
                "Ép Router trả ngay gói tin Router Advertisement"
              ],
              [
                "5. Thay thế tiền tố FE80",
                "Nhận Prefix mới và Default Gateway từ Router Advertisement",
                "Thay FE80 thành địa chỉ IPv6 chính thức ra mạng ngoài"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch10-c07",
      "no": 7,
      "title": {
        "zh": "IPv4 位址耗盡現況、階層式管理與台灣建置 (IPv4 Exhaustion, Allocation Hierarchy & Taiwan Deployment)",
        "vi": "Thực trạng cạn kiệt IPv4, phân cấp cấp phát và hạ tầng IPv6 tại Đài Loan (IPv4 Exhaustion, Allocation Hierarchy & Taiwan Deployment)"
      },
      "definition": {
        "zh": "IPv4 理論 2^32 個位址因保留用途與切割浪費實際遠少於 42 億，負責全球分派的 IANA 已於 2011 年將可用位址發放完畢；台灣則自 2001 年起由政府設立工作小組積極推動 IPv6 建置與認證。",
        "vi": "Không gian lý thuyết 2^32 địa chỉ IPv4 sau khi trừ phần dành riêng và hao phí phân mảnh mạng con chỉ còn khoảng vài trăm triệu địa chỉ thực dùng; cơ quan cấp phát cao nhất IANA đã cạn kiệt nguồn IPv4 từ năm 2011, thúc đẩy Đài Loan và các nước đẩy mạnh hạ tầng IPv6."
      },
      "why": {
        "zh": "雖然業界曾提出啟用 Class E 或回收閒置空間等補救方案，但無法解決根本的位址空間不足且舊設備不相容；唯有透過階層式管理機制盤點耗盡情況並由各國政府推動 IPv6 建設，才能因應新一代網路需求。",
        "vi": "Các đề xuất chắp vá như mở khóa dải Class E hay thu hồi địa chỉ chưa định tuyến không giải quyết được tận gốc nhu cầu địa chỉ và không tương thích thiết bị cũ; nắm rõ mô hình phân cấp IANA–RIR–NIR và lộ trình của Đài Loan giúp lý giải vì sao việc chuyển đổi lên IPv6 là tất yếu."
      },
      "content": {
        "zh": "• IPv4 位址實際可用量與耗盡時程\n– 數量落差：IPv4 理論有 2^32（約 42 億多）個位址，扣除保留或無法使用後約 35 億個；再依 RFC 3194 主機密度比率估算，因申請過大區塊或子網路未填滿所產生的浪費，實際被用到的位址可能僅約 2.5 億多個。\n– IANA 耗盡：2011 年 2 月 IANA 將最後 5 組 /24 位址平分給 5 大 RIR，對 IANA 而言可分配的 IPv4 位址已正式耗盡。\n– RIR 緊縮期 (Final /8)：亞太區 APNIC 最早於 2011 年 4 月 15 日進入僅剩一組 /8 的階段，其他 RIR 也於 2015 年初陸續進入 Final /8 階段（每次申請最多發放 /22，即 1024 個位址），僅非洲 AfriNIC 較寬裕。\n– 治標提案的限制：曾有提議開放 Class E（前導位元 1111）或回收未出現於路由表的已申請空間，但舊裝置不支援 Class E，且皆屬治標不治本。\n• IP 位址階層式分派架構\n– 最高層 IANA → 分配給五大區域性網際網路註冊中心 (RIR, Regional Internet Registry)：AfriNIC（非洲）、APNIC（亞太）、ARIN（北美）、LACNIC（中南美）、RIPE NCC（歐洲與中東）。\n– RIR → 分配給國家級網際網路註冊中心 (NIR, National Internet Registry)，例如台灣的「財團法人台灣網路資訊中心」(TWNIC)。\n– NIR → 分派給申請的使用者（ISP、企業、組織），或再經由地方性網際網路註冊中心 (LIR, Local Internet Registry) 分派。\n• 台灣的 IPv6 建設成果\n– 政策推動：台灣於 2001 年 10 月 26 日行政院 NICI 綜合業務組會議決議成立「IPv6 推動工作小組」，擬定「我國 IPv6 建置發展計畫」，涵蓋基礎建設、研究發展、標準測試、應用推廣四大項。\n– 認證與採購支持：至 2023 年 7 月台灣獲得 IPv6 Ready Logo Phase-2 金牌認證的單位已有 404 家（全球第 4），且政府機關採購網路設備已將支援 IPv6 納入需求。\n\n公式／規則／範例：\n▪ IP 位址分派階層：IANA → RIR（如 APNIC）→ NIR（如台灣 TWNIC）→ LIR / ISP → 終端使用者。\n▪ Final /8 配額限制：進入 Final /8 階段後，申請 IPv4 位址的組織每次最多僅能獲發 /22（即 2^10 = 1024 個）位址。",
        "vi": "• Số lượng khả dụng và tiến trình cạn kiệt IPv4\n– Chênh lệch lý thuyết và thực tế: Lý thuyết IPv4 có 2^32 (hơn 4,2 tỷ) địa chỉ, trừ các dải dành riêng còn khoảng 3,5 tỷ; theo ước tính tỷ lệ mật độ máy chủ trong tài liệu RFC 3194, lượng địa chỉ thực sự được sử dụng chỉ khoảng hơn 250 triệu do lãng phí khi xin dư hoặc chia mạng con.\n– Cạn kiệt ở cấp IANA: Tháng 2/2011, IANA chia đều 5 khối /24 cuối cùng cho 5 RIR, đánh dấu việc IANA không còn địa chỉ IPv4 để cấp phát.\n– Giai đoạn Final /8 tại các RIR: APNIC (khu vực Châu Á - Thái Bình Dương) bước vào giai đoạn chỉ còn một khối /8 sớm nhất vào ngày 15/04/2011, các RIR khác cũng bước vào giai đoạn \"Final /8\" vào đầu năm 2015 (mỗi tổ chức xin cấp tối đa chỉ nhận được một khối /22 = 1024 địa chỉ), chỉ còn AfriNIC (Châu Phi) tương đối dư dả hơn.\n– Hạn chế của giải pháp tình thế: Đề xuất dùng lớp Class E (bit đầu 1111) không khả thi vì nhiều thiết bị mạng đang chạy không hỗ trợ; thu hồi không gian chưa xuất hiện trên bảng định tuyến cũng chỉ giải quyết phần ngọn.\n• Kiến trúc phân cấp cấp phát địa chỉ IP\n– Cấp cao nhất IANA → cấp phát cho 5 trung tâm đăng ký Internet khu vực (RIR - Regional Internet Registry): AfriNIC (Châu Phi), APNIC (Châu Á - Thái Bình Dương), ARIN (Bắc Mỹ), LACNIC (Trung và Nam Mỹ), RIPE NCC (Châu Âu & Trung Đông).\n– RIR → cấp cho trung tâm đăng ký Internet quốc gia (NIR - National Internet Registry), ví dụ TWNIC (財團法人台灣網路資訊中心) của Đài Loan.\n– NIR → phân phối cho người dùng đăng ký (ISP, doanh nghiệp, tổ chức) hoặc qua trung tâm đăng ký Internet địa phương (LIR - Local Internet Registry).\n• Thành quả triển khai IPv6 của Đài Loan\n– Chính sách nhà nước: Ngày 26/10/2001, Viện Hành chính Đài Loan (NICI) quyết nghị thành lập \"Nhóm công tác thúc đẩy IPv6\" (IPv6 推動工作小組) và xây dựng kế hoạch phát triển theo 4 mảng: hạ tầng, nghiên cứu phát triển, kiểm thử chuẩn và phổ biến ứng dụng.\n– Kết quả đạt được: Tính đến tháng 7/2023 có 404 đơn vị tại Đài Loan đạt chứng nhận vàng IPv6 Ready Logo Phase-2 (đứng thứ 4 toàn cầu), và các cơ quan chính phủ đã đưa yêu cầu hỗ trợ IPv6 vào tiêu chuẩn mua sắm thiết bị mạng.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Chuỗi phân cấp cấp phát IP: IANA → RIR (như APNIC) → NIR (như TWNIC) → LIR / ISP → Người dùng cuối.\n▪ Giới hạn cấp phát giai đoạn Final /8: Mỗi lần tổ chức xin cấp IPv4 chỉ được nhận tối đa khối /22 (2^10 = 1024 địa chỉ)."
      },
      "tables": []
    },
    {
      "id": "ch10-c08",
      "no": 8,
      "title": {
        "zh": "IPv4 過渡至 IPv6 方案與 Tunneling 技術 (Transition Mechanisms & Tunneling)",
        "vi": "Giải pháp chuyển tiếp IPv4 sang IPv6 và kỹ thuật Tunneling (Transition Mechanisms & Tunneling)"
      },
      "definition": {
        "zh": "在 IPv4 與 IPv6 長期共存的過渡期，主要透過雙堆疊 (Dual Stack)、協定轉譯 (Translation) 與通道技術 (Tunneling) 讓兩種網路互通；其中 IPv6 in IPv4 Tunneling 藉由將 IPv6 封包封裝於 IPv4 封包中，穿越僅支援 IPv4 的路由器。",
        "vi": "Trong giai đoạn quá độ tồn tại song song IPv4 và IPv6, ba nhóm giải pháp chính gồm Dual Stack (chồng giao thức kép), Translation (biên dịch giao thức) và Tunneling (đường hầm); trong đó IPv6 in IPv4 Tunneling đóng gói toàn bộ gói tin IPv6 vào trong gói tin IPv4 để xuyên qua các bộ định tuyến chỉ hỗ trợ IPv4."
      },
      "why": {
        "zh": "現存網路設備與使用者龐大，無法在一夕之間將全球路由器與裝置全數升級為純 IPv6；只要傳輸路徑中存在任何一台僅支援 IPv4 的路由器，純 IPv6 封包便無法通過，因此需要過渡共存機制。",
        "vi": "Hạ tầng hiện hữu và số lượng người dùng IPv4 quá lớn nên không thể chuyển đổi đồng loạt sang IPv6 ngay lập tức. Chỉ cần trên đường truyền có một bộ định tuyến chỉ nhận diện gói tin IPv4 thì gói tin IPv6 thuần túy sẽ không đi qua được, đòi hỏi các cơ chế chuyển tiếp trung gian."
      },
      "content": {
        "zh": "• 三大過渡方案分類\n– 雙堆疊 (Dual Stack)：網路與作業系統設備同時支援 IPv4 與 IPv6（如 Windows 7、Windows 8、Windows 10 等皆支援），使用者可直接連線 IPv6 網路，待日後環境成熟再移除 IPv4。\n– 協定轉譯 (Translation)：相當於 IPv4 與 IPv6 網路間的翻譯橋樑，將 IPv4 封包轉譯成 IPv6 封包，反向時則將 IPv6 封包轉回 IPv4 封包。\n– 通道技術 (Tunneling)：將整個完整的 IPv6 封包當作酬載，外面加上 IPv4 表頭封裝後經由 IPv4 網路傳送；抵達 IPv4/IPv6 交界路由器時，再將 IPv4 表頭拆掉並還原為原始 IPv6 封包繼續傳送。\n• IPv6 in IPv4 Tunnel Broker 運作流程\n– 步驟 1：具備 Dual Stack 的用戶端安裝 Tunnel Broker 用戶端軟體，先透過 IPv4 上網向 Tunnel Broker（通道代理伺服器）要求並取得公開的 IPv6 位址與通道設定資訊。\n– 步驟 2：Tunnel Broker 將該組通道設定資訊通知 IPv6 通道伺服器（路由器）。\n– 步驟 3：用戶端與通道伺服器依據設定完成通道建立，用戶端即可經由 IPv4 網路存取 IPv6 網際網路。\n\n公式／規則／範例：\n▪ IPv6 in IPv4 封裝原理：原 IPv6 封包 → 進入 IPv4 網路前加上 IPv4 表頭 → 離開 IPv4 網路到達交界路由器後移除 IPv4 表頭 → 還原 IPv6 封包。\n▪ Tunnel Broker 職責區分：Tunnel Broker 負責「分派公開 IPv6 位址與通道設定給用戶端」並「通知通道伺服器」，而非直接替每個資料封包進行加密。",
        "vi": "• Ba nhóm giải pháp chuyển tiếp chính\n– Dual Stack (Chồng giao thức kép): Thiết bị mạng và hệ điều hành (như Windows 7, Windows 8, Windows 10) hỗ trợ đồng thời cả IPv4 và IPv6 để kết nối trực tiếp mạng IPv6; khi thời cơ chín muồi chỉ cần gỡ bỏ IPv4 để thành mạng IPv6 thuần túy.\n– Translation (Biên dịch giao thức): Đóng vai trò cầu nối giữa mạng IPv4 và IPv6, dịch gói tin IPv4 sang IPv6 khi gửi vào mạng IPv6 và dịch ngược từ IPv6 về IPv4 ở chiều ngược lại.\n– Tunneling (Kỹ thuật đường hầm): Đóng gói nguyên vẹn gói tin IPv6 vào bên trong gói tin IPv4 để truyền qua mạng IPv4; khi tới bộ định tuyến ranh giới IPv4/IPv6, tiêu đề IPv4 được gỡ bỏ để trả lại gói tin IPv6 ban đầu.\n• Quy trình hoạt động của IPv6 in IPv4 Tunnel Broker\n– Bước 1: Máy khách (Client) có Dual Stack cài đặt phần mềm Tunnel Broker Client; khi kết nối Internet bằng IPv4 sẽ liên hệ Tunnel Broker (máy chủ đại lý đường hầm) để xin cấp địa chỉ IPv6 công khai và thông số thiết lập đường hầm.\n– Bước 2: Tunnel Broker thông báo thông số thiết lập đường hầm này tới máy chủ đường hầm IPv6 (Tunnel Server - Router).\n– Bước 3: Máy khách và máy chủ đường hầm hoàn tất thiết lập và tạo thành đường hầm (Tunnel), giúp máy khách truy cập được mạng IPv6 xuyên qua mạng IPv4.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Nguyên lý đóng gói IPv6 in IPv4: Gói tin IPv6 → gắn thêm tiêu đề IPv4 để đi qua mạng IPv4 → tới Router biên giới gỡ tiêu đề IPv4 → khôi phục gói tin IPv6 tiếp tục truyền.\n▪ Phân biệt vai trò Tunnel Broker: Chức năng chính là cấp phát địa chỉ IPv6 công khai cùng thông số đường hầm cho Client và báo cho Tunnel Server (không phải mã hóa gói tin IPv6)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "過渡方案",
              "運作原理",
              "適用情境與特點"
            ],
            "rows": [
              [
                "雙堆疊 (Dual Stack)",
                "設備與系統同時運行 IPv4 與 IPv6 雙協定堆疊",
                "目前多數作業系統支援，成熟後拿掉 IPv4 即為純 IPv6 網路"
              ],
              [
                "協定轉譯 (Translation)",
                "在邊界進行 IPv4 與 IPv6 封包格式雙向轉譯",
                "連接純 IPv4 與純 IPv6 網路間的橋樑"
              ],
              [
                "通道技術 (Tunneling)",
                "將完整 IPv6 封包封裝在 IPv4 封包內傳送",
                "穿過中間僅支援 IPv4 的骨幹路由器（如 ISP 的 Tunnel Broker 服務）"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Giải pháp chuyển tiếp",
              "Nguyên lý hoạt động",
              "Tình huống áp dụng & đặc điểm"
            ],
            "rows": [
              [
                "Dual Stack (Chồng kép)",
                "Thiết bị và hệ điều hành chạy song song cả IPv4 và IPv6",
                "Đa số hệ điều hành hiện đại hỗ trợ; sau này bỏ IPv4 sẽ thành IPv6 thuần túy"
              ],
              [
                "Translation (Biên dịch)",
                "Chuyển đổi định dạng gói tin hai chiều giữa IPv4 và IPv6",
                "Làm cầu nối giữa mạng thuần IPv4 và mạng thuần IPv6"
              ],
              [
                "Tunneling (Đường hầm)",
                "Đóng gói toàn bộ gói tin IPv6 vào trong gói tin IPv4",
                "Đi xuyên qua các Router lõi chỉ hỗ trợ IPv4 (ví dụ dịch vụ Tunnel Broker của ISP)"
              ]
            ]
          }
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "net-ch10-q001",
      "chapter": "ch10",
      "no": 1,
      "question": {
        "zh": "IPv6 位址是由多少 Bits 所組成？",
        "vi": "IPv6 位址是由多少 Bits 所組成？"
      },
      "options": [
        {
          "key": "A",
          "zh": "128 Bits",
          "vi": "128 Bits"
        },
        {
          "key": "B",
          "zh": "64 Bits",
          "vi": "64 Bits"
        },
        {
          "key": "C",
          "zh": "256 Bits",
          "vi": "256 Bits"
        },
        {
          "key": "D",
          "zh": "512 Bits",
          "vi": "512 Bits"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 10-1 và 10-2 trong giáo trình, địa chỉ IPv6 có độ dài 128 bits (cho lý thuyết 2^128 địa chỉ, chia thành 8 đoạn × 16 bits).",
          "vi": "Theo mục 10-1 và 10-2 trong giáo trình, địa chỉ IPv6 có độ dài 128 bits (cho lý thuyết 2^128 địa chỉ, chia thành 8 đoạn × 16 bits)."
        },
        "B": {
          "zh": "64 Bits chỉ là độ dài của phần định danh giao diện (Interface ID) hoặc chuẩn EUI-64, không phải toàn bộ địa chỉ IPv6.",
          "vi": "64 Bits chỉ là độ dài của phần định danh giao diện (Interface ID) hoặc chuẩn EUI-64, không phải toàn bộ địa chỉ IPv6."
        },
        "C": {
          "zh": "256 Bits là kích thước khóa phổ biến trong mã hóa đối xứng (như AES-256), không phải độ dài địa chỉ IPv6.",
          "vi": "256 Bits là kích thước khóa phổ biến trong mã hóa đối xứng (như AES-256), không phải độ dài địa chỉ IPv6."
        },
        "D": {
          "zh": "512 Bits không phải độ dài chuẩn của địa chỉ IPv6 (địa chỉ IPv6 cố định 128 bits).",
          "vi": "512 Bits không phải độ dài chuẩn của địa chỉ IPv6 (địa chỉ IPv6 cố định 128 bits)."
        }
      },
      "tip": {
        "zh": "Nhớ nhanh: IPv4 = 32 bits, IPv6 tăng gấp 4 lần độ dài bit lên 128 bits.",
        "vi": "Nhớ nhanh: IPv4 = 32 bits, IPv6 tăng gấp 4 lần độ dài bit lên 128 bits."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 2: Cách biểu diễn địa chỉ IPv6 và quy tắc viết gọn",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 2: Cách biểu diễn địa chỉ IPv6 và quy tắc viết gọn"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q002",
      "chapter": "ch10",
      "no": 2,
      "question": {
        "zh": "IPv6 位址的 Prefix 佔幾個位元？",
        "vi": "IPv6 位址的 Prefix 佔幾個位元？"
      },
      "options": [
        {
          "key": "A",
          "zh": "根據版本而定",
          "vi": "根據版本而定"
        },
        {
          "key": "B",
          "zh": "根據加密與否而定",
          "vi": "根據加密與否而定"
        },
        {
          "key": "C",
          "zh": "根據目的地位址而定",
          "vi": "根據目的地位址而定"
        },
        {
          "key": "D",
          "zh": "根據 Type 而定",
          "vi": "根據 Type 而定"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "IPv6 bản thân đã là phiên bản 6 cố định; độ dài Prefix không phụ thuộc vào phiên bản giao thức.",
          "vi": "IPv6 bản thân đã là phiên bản 6 cố định; độ dài Prefix không phụ thuộc vào phiên bản giao thức."
        },
        "B": {
          "zh": "Việc có mã hóa IPSec hay không ảnh hưởng đến phần tiêu đề mở rộng bảo mật, không quyết định số bit Prefix của địa chỉ IPv6.",
          "vi": "Việc có mã hóa IPSec hay không ảnh hưởng đến phần tiêu đề mở rộng bảo mật, không quyết định số bit Prefix của địa chỉ IPv6."
        },
        "C": {
          "zh": "Số bit Prefix được quy định theo loại địa chỉ (Type) như Unicast, Multicast, Anycast chứ không thay đổi tùy theo từng địa chỉ đích cụ thể.",
          "vi": "Số bit Prefix được quy định theo loại địa chỉ (Type) như Unicast, Multicast, Anycast chứ không thay đổi tùy theo từng địa chỉ đích cụ thể."
        },
        "D": {
          "zh": "Theo mục 10-3 trong giáo trình (trang 182), độ dài của tiền tố (Prefix) trong địa chỉ IPv6 không cố định mà phụ thuộc vào loại địa chỉ (Type): chẳng hạn Global Unicast dùng 3 bits, Site-Local và Link-Local dùng 10 bits, Multicast dùng 8 bits, còn Anycast có độ dài tiền tố không cố định.",
          "vi": "Theo mục 10-3 trong giáo trình (trang 182), độ dài của tiền tố (Prefix) trong địa chỉ IPv6 không cố định mà phụ thuộc vào loại địa chỉ (Type): chẳng hạn Global Unicast dùng 3 bits, Site-Local và Link-Local dùng 10 bits, Multicast dùng 8 bits, còn Anycast có độ dài tiền tố không cố định."
        }
      },
      "tip": {
        "zh": "Câu hỏi trực tiếp từ đoạn kết mục 10-3: \"至於首碼長度到底是多少 bit 呢？這必須視位址的類型 (Type) 而定。\"",
        "vi": "Câu hỏi trực tiếp từ đoạn kết mục 10-3: \"至於首碼長度到底是多少 bit 呢？這必須視位址的類型 (Type) 而定。\""
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 2 & 3: Cách biểu diễn địa chỉ IPv6 và Ba loại địa chỉ IPv6",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 2 & 3: Cách biểu diễn địa chỉ IPv6 và Ba loại địa chỉ IPv6"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q003",
      "chapter": "ch10",
      "no": 3,
      "question": {
        "zh": "如何簡化 IPv6 位址？",
        "vi": "如何簡化 IPv6 位址？"
      },
      "options": [
        {
          "key": "A",
          "zh": "每一段開頭的 0 可省略不寫",
          "vi": "每一段開頭的 0 可省略不寫"
        },
        {
          "key": "B",
          "zh": "每一段末尾的 0 可省略不寫",
          "vi": "每一段末尾的 0 可省略不寫"
        },
        {
          "key": "C",
          "zh": "每一段開頭的 1 可省略不寫",
          "vi": "每一段開頭的 1 可省略不寫"
        },
        {
          "key": "D",
          "zh": "每一段末尾的 1 可省略不寫",
          "vi": "每一段末尾的 1 可省略不寫"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo quy tắc viết gọn IPv6 tại mục 10-2, các số 0 đứng đầu mỗi đoạn 16-bit (Leading Zeros) có thể lược bỏ không viết, ví dụ 0C12 rút gọn thành C12, 000A rút gọn thành A.",
          "vi": "Theo quy tắc viết gọn IPv6 tại mục 10-2, các số 0 đứng đầu mỗi đoạn 16-bit (Leading Zeros) có thể lược bỏ không viết, ví dụ 0C12 rút gọn thành C12, 000A rút gọn thành A."
        },
        "B": {
          "zh": "Không được bỏ số 0 ở cuối đoạn vì sẽ làm sai lệch giá trị thập lục phân (ví dụ 0200 nếu bỏ 0 ở cuối thành 2 sẽ thành 0002).",
          "vi": "Không được bỏ số 0 ở cuối đoạn vì sẽ làm sai lệch giá trị thập lục phân (ví dụ 0200 nếu bỏ 0 ở cuối thành 2 sẽ thành 0002)."
        },
        "C": {
          "zh": "Số 1 ở đầu đoạn mang giá trị có nghĩa nên tuyệt đối không thể lược bỏ.",
          "vi": "Số 1 ở đầu đoạn mang giá trị có nghĩa nên tuyệt đối không thể lược bỏ."
        },
        "D": {
          "zh": "Số 1 ở cuối đoạn quyết định trực tiếp giá trị số học của đoạn nên không được phép bỏ.",
          "vi": "Số 1 ở cuối đoạn quyết định trực tiếp giá trị số học của đoạn nên không được phép bỏ."
        }
      },
      "tip": {
        "zh": "Chỉ bỏ được số 0 ở ĐẦU mỗi đoạn (ví dụ 0020 → 20), tuyệt đối không bỏ 0 ở cuối hoặc bỏ số 1.",
        "vi": "Chỉ bỏ được số 0 ở ĐẦU mỗi đoạn (ví dụ 0020 → 20), tuyệt đối không bỏ 0 ở cuối hoặc bỏ số 1."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 2: Cách biểu diễn địa chỉ IPv6 và quy tắc viết gọn",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 2: Cách biểu diễn địa chỉ IPv6 và quy tắc viết gọn"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q004",
      "chapter": "ch10",
      "no": 4,
      "question": {
        "zh": "IPv6 位址的 Interface ID, 其功用如同 IPv4 的：",
        "vi": "IPv6 位址的 Interface ID, 其功用如同 IPv4 的："
      },
      "options": [
        {
          "key": "A",
          "zh": "Network ID",
          "vi": "Network ID"
        },
        {
          "key": "B",
          "zh": "Host ID",
          "vi": "Host ID"
        },
        {
          "key": "C",
          "zh": "Group ID",
          "vi": "Group ID"
        },
        {
          "key": "D",
          "zh": "VLAN ID",
          "vi": "VLAN ID"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Network ID trong IPv4 dùng để xác định mạng con, tương ứng với phần Prefix / Subnet ID ở phía trước chứ không phải Interface ID.",
          "vi": "Network ID trong IPv4 dùng để xác định mạng con, tương ứng với phần Prefix / Subnet ID ở phía trước chứ không phải Interface ID."
        },
        "B": {
          "zh": "Theo mục 10-3-1 trong giáo trình, 64 bit cuối của địa chỉ Unicast là Interface ID (Interface IDentifier - định danh giao diện), có công dụng tương đương với Host ID (định danh máy chủ) trong IPv4 để phân biệt từng giao diện mạng trên một đường mạng.",
          "vi": "Theo mục 10-3-1 trong giáo trình, 64 bit cuối của địa chỉ Unicast là Interface ID (Interface IDentifier - định danh giao diện), có công dụng tương đương với Host ID (định danh máy chủ) trong IPv4 để phân biệt từng giao diện mạng trên một đường mạng."
        },
        "C": {
          "zh": "Group ID là phần 112 bit cuối của địa chỉ Multicast IPv6 để định danh nhóm nhận tin, không phải Interface ID trong Unicast.",
          "vi": "Group ID là phần 112 bit cuối của địa chỉ Multicast IPv6 để định danh nhóm nhận tin, không phải Interface ID trong Unicast."
        },
        "D": {
          "zh": "VLAN ID là mã định danh mạng LAN ảo ở tầng liên kết dữ liệu (L2 / chuẩn IEEE 802.1Q), không thuộc cấu trúc địa chỉ IPv6.",
          "vi": "VLAN ID là mã định danh mạng LAN ảo ở tầng liên kết dữ liệu (L2 / chuẩn IEEE 802.1Q), không thuộc cấu trúc địa chỉ IPv6."
        }
      },
      "tip": {
        "zh": "Interface ID (64-bit cuối của Unicast) = Host ID trong IPv4; còn Prefix + Subnet tương ứng phần mạng.",
        "vi": "Interface ID (64-bit cuối của Unicast) = Host ID trong IPv4; còn Prefix + Subnet tương ứng phần mạng."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 3: Ba loại địa chỉ IPv6 và Unicast dạng Global",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 3: Ba loại địa chỉ IPv6 và Unicast dạng Global"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q005",
      "chapter": "ch10",
      "no": 5,
      "question": {
        "zh": "何種位址可以當 IPv6 封包中的來源位址？",
        "vi": "何種位址可以當 IPv6 封包中的來源位址？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Multicast",
          "vi": "Multicast"
        },
        {
          "key": "B",
          "zh": "Unicast",
          "vi": "Unicast"
        },
        {
          "key": "C",
          "zh": "Anycast",
          "vi": "Anycast"
        },
        {
          "key": "D",
          "zh": "以上均可",
          "vi": "以上均可"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Multicast đại diện cho một nhóm nhiều nút nhận tin, không xác định một nguồn gửi đơn lẻ nên không được làm địa chỉ nguồn.",
          "vi": "Multicast đại diện cho một nhóm nhiều nút nhận tin, không xác định một nguồn gửi đơn lẻ nên không được làm địa chỉ nguồn."
        },
        "B": {
          "zh": "Trong IPv6, chỉ địa chỉ Unicast đại diện cho đúng một giao diện gửi duy nhất nên mới có thể dùng làm địa chỉ nguồn (Source Address) trong gói tin IPv6.",
          "vi": "Trong IPv6, chỉ địa chỉ Unicast đại diện cho đúng một giao diện gửi duy nhất nên mới có thể dùng làm địa chỉ nguồn (Source Address) trong gói tin IPv6."
        },
        "C": {
          "zh": "Giáo trình mục 10-3-3 nêu rõ địa chỉ Anycast được nhiều nút dùng chung và \"không thể làm địa chỉ bên gửi\" (不能作為發送端的位址).",
          "vi": "Giáo trình mục 10-3-3 nêu rõ địa chỉ Anycast được nhiều nút dùng chung và \"không thể làm địa chỉ bên gửi\" (不能作為發送端的位址)."
        },
        "D": {
          "zh": "Vì cả Multicast và Anycast đều bị cấm làm địa chỉ nguồn nên phương án này sai.",
          "vi": "Vì cả Multicast và Anycast đều bị cấm làm địa chỉ nguồn nên phương án này sai."
        }
      },
      "tip": {
        "zh": "Chỉ duy nhất Unicast (1 đối 1) được làm Source Address; Multicast và Anycast chỉ làm Destination Address.",
        "vi": "Chỉ duy nhất Unicast (1 đối 1) được làm Source Address; Multicast và Anycast chỉ làm Destination Address."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 3 & 5: Unicast, Multicast và Anycast",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 3 & 5: Unicast, Multicast và Anycast"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q006",
      "chapter": "ch10",
      "no": 6,
      "question": {
        "zh": "IPv6 封包中的躍程限制 (Hop Limit), 相當於 IPv4 的：",
        "vi": "IPv6 封包中的躍程限制 (Hop Limit), 相當於 IPv4 的："
      },
      "options": [
        {
          "key": "A",
          "zh": "TTL",
          "vi": "TTL"
        },
        {
          "key": "B",
          "zh": "TOS",
          "vi": "TOS"
        },
        {
          "key": "C",
          "zh": "Flags",
          "vi": "Flags"
        },
        {
          "key": "D",
          "zh": "Protocol",
          "vi": "Protocol"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Trong tiêu đề gói tin IPv6, trường giới hạn bước nhảy (Hop Limit) giảm đi 1 đơn vị mỗi khi gói tin đi qua một bộ định tuyến và gói tin bị hủy khi bằng 0 để tránh lặp vô hạn — chức năng hoàn toàn tương đương với trường TTL (Time to Live) trong tiêu đề IPv4.",
          "vi": "Trong tiêu đề gói tin IPv6, trường giới hạn bước nhảy (Hop Limit) giảm đi 1 đơn vị mỗi khi gói tin đi qua một bộ định tuyến và gói tin bị hủy khi bằng 0 để tránh lặp vô hạn — chức năng hoàn toàn tương đương với trường TTL (Time to Live) trong tiêu đề IPv4."
        },
        "B": {
          "zh": "TOS (Type of Service) trong IPv4 dùng để chỉ định độ ưu tiên/chất lượng dịch vụ (tương ứng với Traffic Class trong IPv6, không phải Hop Limit).",
          "vi": "TOS (Type of Service) trong IPv4 dùng để chỉ định độ ưu tiên/chất lượng dịch vụ (tương ứng với Traffic Class trong IPv6, không phải Hop Limit)."
        },
        "C": {
          "zh": "Flags trong IPv4 dùng để điều khiển phân mảnh gói tin (IPv6 loại bỏ phân mảnh tại Router nên không dùng cờ này trong tiêu đề chính).",
          "vi": "Flags trong IPv4 dùng để điều khiển phân mảnh gói tin (IPv6 loại bỏ phân mảnh tại Router nên không dùng cờ này trong tiêu đề chính)."
        },
        "D": {
          "zh": "Protocol trong IPv4 cho biết giao thức tầng trên (như TCP, UDP), tương ứng với trường Next Header trong IPv6 chứ không phải Hop Limit.",
          "vi": "Protocol trong IPv4 cho biết giao thức tầng trên (như TCP, UDP), tương ứng với trường Next Header trong IPv6 chứ không phải Hop Limit."
        }
      },
      "tip": {
        "zh": "Nhớ bảng quy đổi trường Header IPv4 ↔ IPv6: TTL ↔ Hop Limit, Protocol ↔ Next Header, TOS ↔ Traffic Class.",
        "vi": "Nhớ bảng quy đổi trường Header IPv4 ↔ IPv6: TTL ↔ Hop Limit, Protocol ↔ Next Header, TOS ↔ Traffic Class."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 1: Lý do chuyển sang IPv6 (so sánh tiêu đề IPv4 và IPv6)",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 1: Lý do chuyển sang IPv6 (so sánh tiêu đề IPv4 và IPv6)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q007",
      "chapter": "ch10",
      "no": 7,
      "question": {
        "zh": "公司網路若要全面支援 IPv6, 下列何者不一定需要？",
        "vi": "公司網路若要全面支援 IPv6, 下列何者不一定需要？"
      },
      "options": [
        {
          "key": "A",
          "zh": "可能要更換或升級路由器",
          "vi": "可能要更換或升級路由器"
        },
        {
          "key": "B",
          "zh": "可能要更換或升級 L2 交換器",
          "vi": "可能要更換或升級 L2 交換器"
        },
        {
          "key": "C",
          "zh": "可能要更換或修改應用程式",
          "vi": "可能要更換或修改應用程式"
        },
        {
          "key": "D",
          "zh": "可能要更換或升級防火牆",
          "vi": "可能要更換或升級防火牆"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Router hoạt động ở tầng mạng (Layer 3), bắt buộc phải hỗ trợ định tuyến gói tin IPv6 nên cần nâng cấp hoặc thay mới.",
          "vi": "Router hoạt động ở tầng mạng (Layer 3), bắt buộc phải hỗ trợ định tuyến gói tin IPv6 nên cần nâng cấp hoặc thay mới."
        },
        "B": {
          "zh": "Theo mục 10-1 (trang 181), để dùng IPv6 cần nâng cấp Router, L3 Switch, Firewall và sửa lại phần mềm ứng dụng. Thiết bị chuyển mạch lớp 2 (L2 Switch) hoạt động ở tầng liên kết dữ liệu (Data Link Layer) dựa trên địa chỉ MAC, không đọc địa chỉ IP nên không nhất thiết phải thay thế hay nâng cấp.",
          "vi": "Theo mục 10-1 (trang 181), để dùng IPv6 cần nâng cấp Router, L3 Switch, Firewall và sửa lại phần mềm ứng dụng. Thiết bị chuyển mạch lớp 2 (L2 Switch) hoạt động ở tầng liên kết dữ liệu (Data Link Layer) dựa trên địa chỉ MAC, không đọc địa chỉ IP nên không nhất thiết phải thay thế hay nâng cấp."
        },
        "C": {
          "zh": "Ứng dụng mạng nếu lập trình cứng cho địa chỉ IPv4 32-bit sẽ phải sửa đổi hoặc thay mới để tương thích IPv6 128-bit.",
          "vi": "Ứng dụng mạng nếu lập trình cứng cho địa chỉ IPv4 32-bit sẽ phải sửa đổi hoặc thay mới để tương thích IPv6 128-bit."
        },
        "D": {
          "zh": "Tường lửa (Firewall) kiểm tra và lọc gói tin tầng mạng/vận chuyển nên cần nâng cấp để nhận diện và bảo vệ lưu lượng IPv6.",
          "vi": "Tường lửa (Firewall) kiểm tra và lọc gói tin tầng mạng/vận chuyển nên cần nâng cấp để nhận diện và bảo vệ lưu lượng IPv6."
        }
      },
      "tip": {
        "zh": "Phân biệt kỹ L2 Switch (tầng 2, dùng MAC → không cần nâng cấp cho IPv6) và L3 Switch (tầng 3, dùng IP → phải nâng cấp).",
        "vi": "Phân biệt kỹ L2 Switch (tầng 2, dùng MAC → không cần nâng cấp cho IPv6) và L3 Switch (tầng 3, dùng IP → phải nâng cấp)."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 1: Rào cản triển khai IPv6 và vai trò của L2/L3 Switch",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 1: Rào cản triển khai IPv6 và vai trò của L2/L3 Switch"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q008",
      "chapter": "ch10",
      "no": 8,
      "question": {
        "zh": "下列何項是 IPv6 in IPv4 Tunnel Broker 的功能",
        "vi": "下列何項是 IPv6 in IPv4 Tunnel Broker 的功能"
      },
      "options": [
        {
          "key": "A",
          "zh": "將 IPv6 封包加密",
          "vi": "將 IPv6 封包加密"
        },
        {
          "key": "B",
          "zh": "將用戶端的 IPv6 封包加上 IPv4 表頭",
          "vi": "將用戶端的 IPv6 封包加上 IPv4 表頭"
        },
        {
          "key": "C",
          "zh": "分派公開的 IPv6 位址給用戶端",
          "vi": "分派公開的 IPv6 位址給用戶端"
        },
        {
          "key": "D",
          "zh": "將用戶端的 IPv4 封包加上 IPv6 表頭",
          "vi": "將用戶端的 IPv4 封包加上 IPv6 表頭"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Tunnel Broker chỉ thực hiện việc điều phối cấp phát địa chỉ IPv6 và thông tin đường hầm, không làm nhiệm vụ mã hóa gói tin (việc mã hóa là chức năng của IPSec).",
          "vi": "Tunnel Broker chỉ thực hiện việc điều phối cấp phát địa chỉ IPv6 và thông tin đường hầm, không làm nhiệm vụ mã hóa gói tin (việc mã hóa là chức năng của IPSec)."
        },
        "B": {
          "zh": "Việc đóng gói (thêm tiêu đề IPv4 vào gói tin IPv6) được thực hiện giữa máy khách (Client) và máy chủ đường hầm (Tunnel Server / Router) khi truyền dữ liệu, không phải chức năng quản lý của Tunnel Broker.",
          "vi": "Việc đóng gói (thêm tiêu đề IPv4 vào gói tin IPv6) được thực hiện giữa máy khách (Client) và máy chủ đường hầm (Tunnel Server / Router) khi truyền dữ liệu, không phải chức năng quản lý của Tunnel Broker."
        },
        "C": {
          "zh": "Theo mục 10-5-3 (trang 192), trong mô hình IPv6 in IPv4 Tunnel Broker, người dùng kết nối qua IPv4 để yêu cầu Tunnel Broker cấp phát địa chỉ mạng IPv6 công khai cùng thông số đường hầm, sau đó Tunnel Broker thông báo thông số này cho máy chủ đường hầm (Tunnel Server) thiết lập kết nối.",
          "vi": "Theo mục 10-5-3 (trang 192), trong mô hình IPv6 in IPv4 Tunnel Broker, người dùng kết nối qua IPv4 để yêu cầu Tunnel Broker cấp phát địa chỉ mạng IPv6 công khai cùng thông số đường hầm, sau đó Tunnel Broker thông báo thông số này cho máy chủ đường hầm (Tunnel Server) thiết lập kết nối."
        },
        "D": {
          "zh": "Kỹ thuật này là IPv6 in IPv4 (đưa IPv6 đi qua hạ tầng IPv4), tức là gói IPv6 nằm trong IPv4, hoàn toàn ngược lại với việc gắn tiêu đề IPv6 lên gói IPv4.",
          "vi": "Kỹ thuật này là IPv6 in IPv4 (đưa IPv6 đi qua hạ tầng IPv4), tức là gói IPv6 nằm trong IPv4, hoàn toàn ngược lại với việc gắn tiêu đề IPv6 lên gói IPv4."
        }
      },
      "tip": {
        "zh": "Tunnel Broker = \"đại lý môi giới\" cấp địa chỉ IPv6 công khai + cấu hình đường hầm cho Client và báo cho Tunnel Server.",
        "vi": "Tunnel Broker = \"đại lý môi giới\" cấp địa chỉ IPv6 công khai + cấu hình đường hầm cho Client và báo cho Tunnel Server."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 8: Giải pháp chuyển tiếp IPv4 sang IPv6 và kỹ thuật Tunneling",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 8: Giải pháp chuyển tiếp IPv4 sang IPv6 và kỹ thuật Tunneling"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q009",
      "chapter": "ch10",
      "no": 9,
      "question": {
        "zh": "以 FE80 開頭的 IPv6 位址是屬於何種型態？",
        "vi": "以 FE80 開頭的 IPv6 位址是屬於何種型態？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Global",
          "vi": "Global"
        },
        {
          "key": "B",
          "zh": "Site-local",
          "vi": "Site-local"
        },
        {
          "key": "C",
          "zh": "Lnk-local",
          "vi": "Lnk-local"
        },
        {
          "key": "D",
          "zh": "IPv4-Compatible",
          "vi": "IPv4-Compatible"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Global IPv6 có 3 bit đầu là 001, thường bắt đầu bằng chữ số 2 hoặc 3 chứ không phải FE80.",
          "vi": "Global IPv6 có 3 bit đầu là 001, thường bắt đầu bằng chữ số 2 hoặc 3 chứ không phải FE80."
        },
        "B": {
          "zh": "Site-Local IPv6 có 10 bit đầu là 1111111011, bắt đầu bằng FEC0 (FEC0::/10) chứ không phải FE80.",
          "vi": "Site-Local IPv6 có 10 bit đầu là 1111111011, bắt đầu bằng FEC0 (FEC0::/10) chứ không phải FE80."
        },
        "C": {
          "zh": "Theo mục 10-3-1, địa chỉ Link-Local IPv6 (trong đề in là \"Lnk-local\") có 10 bit đầu là 1111111010, thường được viết tắt tổng quát là FE80::/10 nên mọi địa chỉ bắt đầu bằng FE80 thuộc dạng Link-Local.",
          "vi": "Theo mục 10-3-1, địa chỉ Link-Local IPv6 (trong đề in là \"Lnk-local\") có 10 bit đầu là 1111111010, thường được viết tắt tổng quát là FE80::/10 nên mọi địa chỉ bắt đầu bằng FE80 thuộc dạng Link-Local."
        },
        "D": {
          "zh": "IPv4-Compatible có 96 bit đầu toàn số 0 đứng trước 32 bit IPv4, không bắt đầu bằng FE80.",
          "vi": "IPv4-Compatible có 96 bit đầu toàn số 0 đứng trước 32 bit IPv4, không bắt đầu bằng FE80."
        }
      },
      "tip": {
        "zh": "Cặp dễ nhầm: FE80 = Link-Local (số 8 = Link); FEC0 = Site-Local (chữ C = Site/Company).",
        "vi": "Cặp dễ nhầm: FE80 = Link-Local (số 8 = Link); FEC0 = Site-Local (chữ C = Site/Company)."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 4: Địa chỉ Unicast dạng Site-Local và Link-Local",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 4: Địa chỉ Unicast dạng Site-Local và Link-Local"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q010",
      "chapter": "ch10",
      "no": 10,
      "question": {
        "zh": "IPv6整合了哪一種加密協定，提供更好的保密性？",
        "vi": "IPv6整合了哪一種加密協定，提供更好的保密性？"
      },
      "options": [
        {
          "key": "A",
          "zh": "SSL",
          "vi": "SSL"
        },
        {
          "key": "B",
          "zh": "SSH",
          "vi": "SSH"
        },
        {
          "key": "C",
          "zh": "IPSec",
          "vi": "IPSec"
        },
        {
          "key": "D",
          "zh": "VPN",
          "vi": "VPN"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "SSL (Secure Sockets Layer) hoạt động ở tầng phía trên tầng vận chuyển (thường bảo mật cho HTTP thành HTTPS), không phải giao thức tích hợp gốc trong IPv6.",
          "vi": "SSL (Secure Sockets Layer) hoạt động ở tầng phía trên tầng vận chuyển (thường bảo mật cho HTTP thành HTTPS), không phải giao thức tích hợp gốc trong IPv6."
        },
        "B": {
          "zh": "SSH (Secure Shell) là giao thức tầng ứng dụng dùng để điều khiển/truyền tệp an toàn từ xa, không được tích hợp làm chuẩn tầng mạng của IPv6.",
          "vi": "SSH (Secure Shell) là giao thức tầng ứng dụng dùng để điều khiển/truyền tệp an toàn từ xa, không được tích hợp làm chuẩn tầng mạng của IPv6."
        },
        "C": {
          "zh": "Theo mục 10-1 (trang 180), IPv6 tích hợp sẵn giao thức mã hóa IPSec (IP Security) ở tầng mạng, giúp vừa mã hóa nội dung dữ liệu truyền tải vừa xác thực danh tính.",
          "vi": "Theo mục 10-1 (trang 180), IPv6 tích hợp sẵn giao thức mã hóa IPSec (IP Security) ở tầng mạng, giúp vừa mã hóa nội dung dữ liệu truyền tải vừa xác thực danh tính."
        },
        "D": {
          "zh": "VPN (Virtual Private Network) là khái niệm/công nghệ mạng riêng ảo (thường triển khai dựa trên IPSec hoặc giao thức đường hầm), không phải tên giao thức mã hóa tích hợp trong IPv6.",
          "vi": "VPN (Virtual Private Network) là khái niệm/công nghệ mạng riêng ảo (thường triển khai dựa trên IPSec hoặc giao thức đường hầm), không phải tên giao thức mã hóa tích hợp trong IPv6."
        }
      },
      "tip": {
        "zh": "IPv6 tích hợp IPSec (IP Security) ngay ở tầng mạng để mã hóa và xác thực gói tin.",
        "vi": "IPv6 tích hợp IPSec (IP Security) ngay ở tầng mạng để mã hóa và xác thực gói tin."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 1: Lý do chuyển sang IPv6",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 1: Lý do chuyển sang IPv6"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q011",
      "chapter": "ch10",
      "no": 11,
      "question": {
        "zh": "假設某個位址為「fe80::3254/10」，其中的「10」代表何意？",
        "vi": "假設某個位址為「fe80::3254/10」，其中的「10」代表何意？"
      },
      "options": [
        {
          "key": "A",
          "zh": "網路遮罩為 10 Bits",
          "vi": "網路遮罩為 10 Bits"
        },
        {
          "key": "B",
          "zh": "首碼(Prefix)長度為 10 Bits",
          "vi": "首碼(Prefix)長度為 10 Bits"
        },
        {
          "key": "C",
          "zh": "Interface ID 為 10 Bits",
          "vi": "Interface ID 為 10 Bits"
        },
        {
          "key": "D",
          "zh": "Group ID 為 10 BIts",
          "vi": "Group ID 為 10 BIts"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "IPv6 không gọi khái niệm độ dài phần mạng sau dấu \"/\" là mặt nạ mạng (網路遮罩 - khái niệm của IPv4) mà gọi là độ dài tiền tố (Prefix Length).",
          "vi": "IPv6 không gọi khái niệm độ dài phần mạng sau dấu \"/\" là mặt nạ mạng (網路遮罩 - khái niệm của IPv4) mà gọi là độ dài tiền tố (Prefix Length)."
        },
        "B": {
          "zh": "Theo mục 10-3 (trang 182), IPv6 sử dụng ký hiệu \"Địa chỉ IPv6/Độ dài tiền tố\" (IPv6 位址/首碼長度), do đó \"/10\" trong \"fe80::3254/10\" có nghĩa là độ dài tiền tố (Prefix) bằng 10 Bits.",
          "vi": "Theo mục 10-3 (trang 182), IPv6 sử dụng ký hiệu \"Địa chỉ IPv6/Độ dài tiền tố\" (IPv6 位址/首碼長度), do đó \"/10\" trong \"fe80::3254/10\" có nghĩa là độ dài tiền tố (Prefix) bằng 10 Bits."
        },
        "C": {
          "zh": "Interface ID trong địa chỉ Unicast có độ dài cố định là 64 Bits (không phải 10 Bits).",
          "vi": "Interface ID trong địa chỉ Unicast có độ dài cố định là 64 Bits (không phải 10 Bits)."
        },
        "D": {
          "zh": "Group ID chỉ xuất hiện trong địa chỉ Multicast (FF00::/8) và có độ dài là 112 Bits, không phải 10 Bits.",
          "vi": "Group ID chỉ xuất hiện trong địa chỉ Multicast (FF00::/8) và có độ dài là 112 Bits, không phải 10 Bits."
        }
      },
      "tip": {
        "zh": "Thấy dấu \"/N\" sau địa chỉ IPv6 là đọc ngay: 首碼 (Prefix) 長度為 N Bits.",
        "vi": "Thấy dấu \"/N\" sau địa chỉ IPv6 là đọc ngay: 首碼 (Prefix) 長度為 N Bits."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 2: Cách biểu diễn địa chỉ IPv6 (Prefix Notation)",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 2: Cách biểu diễn địa chỉ IPv6 (Prefix Notation)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q012",
      "chapter": "ch10",
      "no": 12,
      "question": {
        "zh": "IPSec 的功用是？",
        "vi": "IPSec 的功用是？"
      },
      "options": [
        {
          "key": "A",
          "zh": "將封包加密",
          "vi": "將封包加密"
        },
        {
          "key": "B",
          "zh": "防止封包遺失",
          "vi": "防止封包遺失"
        },
        {
          "key": "C",
          "zh": "替封包加上 IPv4 表頭",
          "vi": "替封包加上 IPv4 表頭"
        },
        {
          "key": "D",
          "zh": "提升路由效率",
          "vi": "提升路由效率"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 10-1 (trang 180), IPSec (IP Security) là giao thức bảo mật giúp mã hóa nội dung dữ liệu trong gói tin (將封包加密) và thực hiện xác thực danh tính để chống giả mạo và sửa đổi trái phép.",
          "vi": "Theo mục 10-1 (trang 180), IPSec (IP Security) là giao thức bảo mật giúp mã hóa nội dung dữ liệu trong gói tin (將封包加密) và thực hiện xác thực danh tính để chống giả mạo và sửa đổi trái phép."
        },
        "B": {
          "zh": "Chống mất gói tin và đảm bảo truyền tin cậy là nhiệm vụ của giao thức tầng vận chuyển như TCP (thông qua xác nhận và truyền lại), không phải IPSec.",
          "vi": "Chống mất gói tin và đảm bảo truyền tin cậy là nhiệm vụ của giao thức tầng vận chuyển như TCP (thông qua xác nhận và truyền lại), không phải IPSec."
        },
        "C": {
          "zh": "Gắn thêm tiêu đề IPv4 vào gói tin IPv6 là cơ chế đóng gói của kỹ thuật Tunneling (IPv6 in IPv4), không phải chức năng của IPSec.",
          "vi": "Gắn thêm tiêu đề IPv4 vào gói tin IPv6 là cơ chế đóng gói của kỹ thuật Tunneling (IPv6 in IPv4), không phải chức năng của IPSec."
        },
        "D": {
          "zh": "Nâng cao hiệu suất định tuyến trong IPv6 là nhờ tiêu đề cố định 40 Bytes và ít trường hơn, không phải do IPSec (thực tế mã hóa còn tăng tính toán).",
          "vi": "Nâng cao hiệu suất định tuyến trong IPv6 là nhờ tiêu đề cố định 40 Bytes và ít trường hơn, không phải do IPSec (thực tế mã hóa còn tăng tính toán)."
        }
      },
      "tip": {
        "zh": "IPSec = IP Security → mã hóa gói tin (封包加密) + xác thực danh tính (身份驗證).",
        "vi": "IPSec = IP Security → mã hóa gói tin (封包加密) + xác thực danh tính (身份驗證)."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 1: Lý do chuyển sang IPv6",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 1: Lý do chuyển sang IPv6"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q013",
      "chapter": "ch10",
      "no": 13,
      "question": {
        "zh": "IPv6 的 Auto-Configuration 可以向什麼裝置取得位址？",
        "vi": "IPv6 的 Auto-Configuration 可以向什麼裝置取得位址？"
      },
      "options": [
        {
          "key": "A",
          "zh": "DNS 伺服器",
          "vi": "DNS 伺服器"
        },
        {
          "key": "B",
          "zh": "路由器",
          "vi": "路由器"
        },
        {
          "key": "C",
          "zh": "VPN 伺服器",
          "vi": "VPN 伺服器"
        },
        {
          "key": "D",
          "zh": "L2 交換器",
          "vi": "L2 交換器"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Máy chủ DNS (DNS Server) chỉ làm nhiệm vụ phân giải tên miền sang địa chỉ IP, không cấp phát tiền tố hay địa chỉ IPv6.",
          "vi": "Máy chủ DNS (DNS Server) chỉ làm nhiệm vụ phân giải tên miền sang địa chỉ IP, không cấp phát tiền tố hay địa chỉ IPv6."
        },
        "B": {
          "zh": "Theo mục 10-1 và 10-4, cơ chế tự động cấu hình không trạng thái (Stateless Auto-Configuration) cho phép máy tính tự động gửi Router Solicitation tới bộ định tuyến (Router) để nhận tiền tố qua Router Advertisement và hình thành địa chỉ IPv6.",
          "vi": "Theo mục 10-1 và 10-4, cơ chế tự động cấu hình không trạng thái (Stateless Auto-Configuration) cho phép máy tính tự động gửi Router Solicitation tới bộ định tuyến (Router) để nhận tiền tố qua Router Advertisement và hình thành địa chỉ IPv6."
        },
        "C": {
          "zh": "Máy chủ VPN dùng cho kết nối đường hầm mạng riêng ảo từ xa, không phải thiết bị mặc định cấp tiền tố Auto-Configuration trong mạng LAN.",
          "vi": "Máy chủ VPN dùng cho kết nối đường hầm mạng riêng ảo từ xa, không phải thiết bị mặc định cấp tiền tố Auto-Configuration trong mạng LAN."
        },
        "D": {
          "zh": "L2 Switch hoạt động ở tầng liên kết dữ liệu (tầng 2), không hiểu giao thức tầng 3 nên không gửi thông báo tiền tố IPv6 (Router Advertisement).",
          "vi": "L2 Switch hoạt động ở tầng liên kết dữ liệu (tầng 2), không hiểu giao thức tầng 3 nên không gửi thông báo tiền tố IPv6 (Router Advertisement)."
        }
      },
      "tip": {
        "zh": "Trong Stateless Auto-Configuration, thiết bị cung cấp tiền tố để tạo địa chỉ IPv6 chính là 路由器 (Router).",
        "vi": "Trong Stateless Auto-Configuration, thiết bị cung cấp tiền tố để tạo địa chỉ IPv6 chính là 路由器 (Router)."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 6: Cơ chế tự động cấu hình IPv6 (Stateless Auto-Configuration)",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 6: Cơ chế tự động cấu hình IPv6 (Stateless Auto-Configuration)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q014",
      "chapter": "ch10",
      "no": 14,
      "question": {
        "zh": "下列何者不是推廣 IPv6 的困難之一？",
        "vi": "下列何者不是推廣 IPv6 的困難之一？"
      },
      "options": [
        {
          "key": "A",
          "zh": "要獲得聯合國支持",
          "vi": "要獲得聯合國支持"
        },
        {
          "key": "B",
          "zh": "要更新路由器",
          "vi": "要更新路由器"
        },
        {
          "key": "C",
          "zh": "要更新應用程式",
          "vi": "要更新應用程式"
        },
        {
          "key": "D",
          "zh": "要更新防火牆",
          "vi": "要更新防火牆"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 10-1 (trang 181), các khó khăn kỹ thuật và chi phí khi triển khai IPv6 gồm phải cập nhật/thay mới Router, L3 Switch, tường lửa (Firewall) và viết lại/cập nhật phần mềm ứng dụng; việc \"xin sự ủng hộ của Liên Hợp Quốc (聯合國)\" hoàn toàn không phải rào cản kỹ thuật hay điều kiện triển khai IPv6.",
          "vi": "Theo mục 10-1 (trang 181), các khó khăn kỹ thuật và chi phí khi triển khai IPv6 gồm phải cập nhật/thay mới Router, L3 Switch, tường lửa (Firewall) và viết lại/cập nhật phần mềm ứng dụng; việc \"xin sự ủng hộ của Liên Hợp Quốc (聯合國)\" hoàn toàn không phải rào cản kỹ thuật hay điều kiện triển khai IPv6."
        },
        "B": {
          "zh": "Cập nhật Router là một trong những trở ngại tốn kém thực sự được nêu trong sách giáo khoa.",
          "vi": "Cập nhật Router là một trong những trở ngại tốn kém thực sự được nêu trong sách giáo khoa."
        },
        "C": {
          "zh": "Cập nhật/viết lại ứng dụng để tương thích địa chỉ 128-bit cũng là một khó khăn lớn được sách đề cập.",
          "vi": "Cập nhật/viết lại ứng dụng để tương thích địa chỉ 128-bit cũng là một khó khăn lớn được sách đề cập."
        },
        "D": {
          "zh": "Cập nhật tường lửa (Firewall) là yêu cầu bắt buộc gây tốn kém khi chuyển đổi sang IPv6.",
          "vi": "Cập nhật tường lửa (Firewall) là yêu cầu bắt buộc gây tốn kém khi chuyển đổi sang IPv6."
        }
      },
      "tip": {
        "zh": "Đọc kỹ chữ \"不是\" (KHÔNG phải): nâng cấp Router, L3 Switch, Firewall, phần mềm đều là khó khăn thật; Liên Hợp Quốc chỉ là đáp án gây nhiễu.",
        "vi": "Đọc kỹ chữ \"不是\" (KHÔNG phải): nâng cấp Router, L3 Switch, Firewall, phần mềm đều là khó khăn thật; Liên Hợp Quốc chỉ là đáp án gây nhiễu."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 1: Rào cản triển khai IPv6",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 1: Rào cản triển khai IPv6"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q015",
      "chapter": "ch10",
      "no": 15,
      "question": {
        "zh": "下列何者是正確的 IPv6 位址表示法",
        "vi": "下列何者是正確的 IPv6 位址表示法"
      },
      "options": [
        {
          "key": "A",
          "zh": "fe00:0CFG::ffe",
          "vi": "fe00:0CFG::ffe"
        },
        {
          "key": "B",
          "zh": "4567::678::acd",
          "vi": "4567::678::acd"
        },
        {
          "key": "C",
          "zh": "169.254.111.23",
          "vi": "169.254.111.23"
        },
        {
          "key": "D",
          "zh": "fe80::c118:90c3:d73b:5284",
          "vi": "fe80::c118:90c3:d73b:5284"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Sai vì \"0CFG\" chứa ký tự \"G\" không thuộc hệ thập lục phân (chỉ cho phép 0–9 và A–F).",
          "vi": "Sai vì \"0CFG\" chứa ký tự \"G\" không thuộc hệ thập lục phân (chỉ cho phép 0–9 và A–F)."
        },
        "B": {
          "zh": "Sai vì dấu hai chấm kép \"::\" xuất hiện tới 2 lần, vi phạm quy tắc duy nhất của IPv6.",
          "vi": "Sai vì dấu hai chấm kép \"::\" xuất hiện tới 2 lần, vi phạm quy tắc duy nhất của IPv6."
        },
        "C": {
          "zh": "Sai vì đây là địa chỉ IPv4 dạng thập phân phân tách bằng dấu chấm (dải APIPA 169.254.X.X), không phải IPv6.",
          "vi": "Sai vì đây là địa chỉ IPv4 dạng thập phân phân tách bằng dấu chấm (dải APIPA 169.254.X.X), không phải IPv6."
        },
        "D": {
          "zh": "Địa chỉ \"fe80::c118:90c3:d73b:5284\" tuân thủ hoàn toàn chuẩn IPv6: các đoạn đều là chữ số thập lục phân hợp lệ (0–9, a–f), mỗi đoạn không quá 4 ký tự, phân tách bằng dấu \":\" và chỉ sử dụng dấu \"::\" đúng một lần (đại diện cho 3 đoạn 0000 ở giữa).",
          "vi": "Địa chỉ \"fe80::c118:90c3:d73b:5284\" tuân thủ hoàn toàn chuẩn IPv6: các đoạn đều là chữ số thập lục phân hợp lệ (0–9, a–f), mỗi đoạn không quá 4 ký tự, phân tách bằng dấu \":\" và chỉ sử dụng dấu \"::\" đúng một lần (đại diện cho 3 đoạn 0000 ở giữa)."
        }
      },
      "tip": {
        "zh": "Kiểm tra địa chỉ IPv6 hợp lệ qua 3 bước: chỉ có 0–F, dấu \"::\" tối đa 1 lần, tổng số đoạn ≤ 8.",
        "vi": "Kiểm tra địa chỉ IPv6 hợp lệ qua 3 bước: chỉ có 0–F, dấu \"::\" tối đa 1 lần, tổng số đoạn ≤ 8."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 2: Cách biểu diễn địa chỉ IPv6 và quy tắc viết gọn",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 2: Cách biểu diễn địa chỉ IPv6 và quy tắc viết gọn"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q016",
      "chapter": "ch10",
      "no": 16,
      "question": {
        "zh": "將 IPv4 升級到 IPv6 的主要原因是？",
        "vi": "將 IPv4 升級到 IPv6 的主要原因是？"
      },
      "options": [
        {
          "key": "A",
          "zh": "IPv6 比較省電環保",
          "vi": "IPv6 比較省電環保"
        },
        {
          "key": "B",
          "zh": "IPv4 已經被駭客破解",
          "vi": "IPv4 已經被駭客破解"
        },
        {
          "key": "C",
          "zh": "IPv4 位址即將不夠用",
          "vi": "IPv4 位址即將不夠用"
        },
        {
          "key": "D",
          "zh": "IPv4 將在 2020 年被禁用",
          "vi": "IPv4 將在 2020 年被禁用"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "IPv6 không được thiết kế với mục tiêu chính là tiết kiệm điện hay bảo vệ môi trường.",
          "vi": "IPv6 không được thiết kế với mục tiêu chính là tiết kiệm điện hay bảo vệ môi trường."
        },
        "B": {
          "zh": "IPv4 thiếu bảo mật tích hợp sẵn nhưng không phải do \"đã bị hacker bẻ khóa hoàn toàn\" mà phải đổi sang IPv6.",
          "vi": "IPv4 thiếu bảo mật tích hợp sẵn nhưng không phải do \"đã bị hacker bẻ khóa hoàn toàn\" mà phải đổi sang IPv6."
        },
        "C": {
          "zh": "Theo phần mở đầu chương 10 và mục 10-5-1, nguyên nhân cốt lõi nhất thúc đẩy việc nâng cấp từ IPv4 lên IPv6 là sự bùng nổ thiết bị kết nối mạng khiến nguồn địa chỉ IPv4 32-bit sắp cạn kiệt (không đủ dùng).",
          "vi": "Theo phần mở đầu chương 10 và mục 10-5-1, nguyên nhân cốt lõi nhất thúc đẩy việc nâng cấp từ IPv4 lên IPv6 là sự bùng nổ thiết bị kết nối mạng khiến nguồn địa chỉ IPv4 32-bit sắp cạn kiệt (không đủ dùng)."
        },
        "D": {
          "zh": "Không hề có quy định cấm sử dụng IPv4 vào năm 2020; thực tế IPv4 và IPv6 vẫn cùng tồn tại song song lâu dài.",
          "vi": "Không hề có quy định cấm sử dụng IPv4 vào năm 2020; thực tế IPv4 và IPv6 vẫn cùng tồn tại song song lâu dài."
        }
      },
      "tip": {
        "zh": "Động lực số 1 của IPv6: giải quyết triệt để bài toán cạn kiệt địa chỉ IPv4 (2^32 → 2^128).",
        "vi": "Động lực số 1 của IPv6: giải quyết triệt để bài toán cạn kiệt địa chỉ IPv4 (2^32 → 2^128)."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 1 & 7: Lý do chuyển sang IPv6 và Thực trạng cạn kiệt IPv4",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 1 & 7: Lý do chuyển sang IPv6 và Thực trạng cạn kiệt IPv4"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q017",
      "chapter": "ch10",
      "no": 17,
      "question": {
        "zh": "IPv6 位址的雙冒號「::」代表：",
        "vi": "IPv6 位址的雙冒號「::」代表："
      },
      "options": [
        {
          "key": "A",
          "zh": "連續且數量不定的 1",
          "vi": "連續且數量不定的 1"
        },
        {
          "key": "B",
          "zh": "連續且數量固定的 1",
          "vi": "連續且數量固定的 1"
        },
        {
          "key": "C",
          "zh": "連續且數量不定的 0",
          "vi": "連續且數量不定的 0"
        },
        {
          "key": "D",
          "zh": "連續且數量固定的 0",
          "vi": "連續且數量固定的 0"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Dấu \"::\" dùng để nén các đoạn toàn số 0, không dùng để đại diện cho số 1.",
          "vi": "Dấu \"::\" dùng để nén các đoạn toàn số 0, không dùng để đại diện cho số 1."
        },
        "B": {
          "zh": "Sai cả hai điểm: đại diện cho số 0 (không phải 1) và số lượng đoạn không cố định (không phải cố định).",
          "vi": "Sai cả hai điểm: đại diện cho số 0 (không phải 1) và số lượng đoạn không cố định (không phải cố định)."
        },
        "C": {
          "zh": "Theo mục 10-2 (trang 182), ký hiệu dấu hai chấm kép \"::\" biểu thị các đoạn toàn số 0 liên tiếp với số lượng không cố định (連續、數量不固定的 0), số đoạn bị lược bỏ được suy ra từ tổng 8 đoạn của địa chỉ.",
          "vi": "Theo mục 10-2 (trang 182), ký hiệu dấu hai chấm kép \"::\" biểu thị các đoạn toàn số 0 liên tiếp với số lượng không cố định (連續、數量不固定的 0), số đoạn bị lược bỏ được suy ra từ tổng 8 đoạn của địa chỉ."
        },
        "D": {
          "zh": "Sai ở chữ \"cố định\": số lượng đoạn 0 mà \"::\" thay thế tùy thuộc vào số đoạn còn lại trong từng địa chỉ (miễn tổng đủ 8 đoạn).",
          "vi": "Sai ở chữ \"cố định\": số lượng đoạn 0 mà \"::\" thay thế tùy thuộc vào số đoạn còn lại trong từng địa chỉ (miễn tổng đủ 8 đoạn)."
        }
      },
      "tip": {
        "zh": "Nhớ đúng nguyên văn sách: 雙冒號「::」= 連續、數量不固定的 0 (liên tiếp và số lượng KHÔNG cố định các số 0).",
        "vi": "Nhớ đúng nguyên văn sách: 雙冒號「::」= 連續、數量不固定的 0 (liên tiếp và số lượng KHÔNG cố định các số 0)."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 2: Cách biểu diễn địa chỉ IPv6 và quy tắc viết gọn",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 2: Cách biểu diễn địa chỉ IPv6 và quy tắc viết gọn"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q018",
      "chapter": "ch10",
      "no": 18,
      "question": {
        "zh": "Unicast 適用於以下哪一種傳送方式：",
        "vi": "Unicast 適用於以下哪一種傳送方式："
      },
      "options": [
        {
          "key": "A",
          "zh": "一對多",
          "vi": "一對多"
        },
        {
          "key": "B",
          "zh": "一對一",
          "vi": "一對一"
        },
        {
          "key": "C",
          "zh": "多對一",
          "vi": "多對一"
        },
        {
          "key": "D",
          "zh": "多對多",
          "vi": "多對多"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Một đối nhiều (一對多) là mô hình của Multicast (hoặc Broadcast trong IPv4), không phải Unicast.",
          "vi": "Một đối nhiều (一對多) là mô hình của Multicast (hoặc Broadcast trong IPv4), không phải Unicast."
        },
        "B": {
          "zh": "Theo mục 10-3-1, Unicast trong IPv6 giống với mô hình truyền Unicast của IPv4, áp dụng cho việc truyền dữ liệu từ một nút duy nhất tới một nút duy nhất (一對一 / 1-to-1).",
          "vi": "Theo mục 10-3-1, Unicast trong IPv6 giống với mô hình truyền Unicast của IPv4, áp dụng cho việc truyền dữ liệu từ một nút duy nhất tới một nút duy nhất (一對一 / 1-to-1)."
        },
        "C": {
          "zh": "Nhiều đối một (多對一) không phải định nghĩa của truyền thông Unicast.",
          "vi": "Nhiều đối một (多對一) không phải định nghĩa của truyền thông Unicast."
        },
        "D": {
          "zh": "Nhiều đối nhiều (多對多) không phải mô hình truyền của địa chỉ Unicast.",
          "vi": "Nhiều đối nhiều (多對多) không phải mô hình truyền của địa chỉ Unicast."
        }
      },
      "tip": {
        "zh": "Tiền tố tiếng Anh \"Uni-\" nghĩa là đơn/một → Unicast = Một đối Một (一對一).",
        "vi": "Tiền tố tiếng Anh \"Uni-\" nghĩa là đơn/một → Unicast = Một đối Một (一對一)."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 3: Ba loại địa chỉ IPv6 và Unicast",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 3: Ba loại địa chỉ IPv6 và Unicast"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q019",
      "chapter": "ch10",
      "no": 19,
      "question": {
        "zh": "下列何者不是 Global IPv6 的特性？",
        "vi": "下列何者不是 Global IPv6 的特性？"
      },
      "options": [
        {
          "key": "A",
          "zh": "允許位址重複",
          "vi": "允許位址重複"
        },
        {
          "key": "B",
          "zh": "如同 IPv4 的 Public IP address",
          "vi": "如同 IPv4 的 Public IP address"
        },
        {
          "key": "C",
          "zh": "前 3 bit 為 Prefix",
          "vi": "前 3 bit 為 Prefix"
        },
        {
          "key": "D",
          "zh": "全世界唯一",
          "vi": "全世界唯一"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 10-3-1 (trang 183), địa chỉ Global IPv6 mang tính duy nhất trên toàn cầu, các nút khác không thể có cùng địa chỉ với nhau, nên \"cho phép trùng lặp địa chỉ\" (允許位址重複) là phát biểu sai.",
          "vi": "Theo mục 10-3-1 (trang 183), địa chỉ Global IPv6 mang tính duy nhất trên toàn cầu, các nút khác không thể có cùng địa chỉ với nhau, nên \"cho phép trùng lặp địa chỉ\" (允許位址重複) là phát biểu sai."
        },
        "B": {
          "zh": "Đúng với sách giáo khoa: Global IPv6 có công dụng giống địa chỉ hợp pháp / Public IP address của IPv4.",
          "vi": "Đúng với sách giáo khoa: Global IPv6 có công dụng giống địa chỉ hợp pháp / Public IP address của IPv4."
        },
        "C": {
          "zh": "Đúng với sách giáo khoa: Global IPv6 có 3 bit đầu làm Prefix với nội dung cố định là \"001\".",
          "vi": "Đúng với sách giáo khoa: Global IPv6 có 3 bit đầu làm Prefix với nội dung cố định là \"001\"."
        },
        "D": {
          "zh": "Đúng với sách giáo khoa: Global IPv6 có tính duy nhất trên toàn thế giới (全世界唯一).",
          "vi": "Đúng với sách giáo khoa: Global IPv6 có tính duy nhất trên toàn thế giới (全世界唯一)."
        }
      },
      "tip": {
        "zh": "Global = toàn cầu → duy nhất toàn cầu (全世界唯一), tuyệt đối KHÔNG cho phép trùng lặp.",
        "vi": "Global = toàn cầu → duy nhất toàn cầu (全世界唯一), tuyệt đối KHÔNG cho phép trùng lặp."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 3: Địa chỉ Global Unicast",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 3: Địa chỉ Global Unicast"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q020",
      "chapter": "ch10",
      "no": 20,
      "question": {
        "zh": "Link-Local IPv6 位址的開頭以下哪個正確：",
        "vi": "Link-Local IPv6 位址的開頭以下哪個正確："
      },
      "options": [
        {
          "key": "A",
          "zh": "FFF0",
          "vi": "FFF0"
        },
        {
          "key": "B",
          "zh": "FEC0",
          "vi": "FEC0"
        },
        {
          "key": "C",
          "zh": "FE80",
          "vi": "FE80"
        },
        {
          "key": "D",
          "zh": "FF80",
          "vi": "FF80"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "FFF0 bắt đầu bằng FF (11111111), thuộc dải địa chỉ Multicast chứ không phải Link-Local.",
          "vi": "FFF0 bắt đầu bằng FF (11111111), thuộc dải địa chỉ Multicast chứ không phải Link-Local."
        },
        "B": {
          "zh": "FEC0 là phần mở đầu của địa chỉ Site-Local Unicast (FEC0::/10), không phải Link-Local.",
          "vi": "FEC0 là phần mở đầu của địa chỉ Site-Local Unicast (FEC0::/10), không phải Link-Local."
        },
        "C": {
          "zh": "Theo mục 10-3-1 (trang 184), địa chỉ Link-Local IPv6 có 10 bit đầu là 1111111010 (nếu xét 16 bit đầu với 6 bit sau bằng 0 sẽ là FE80) và được gọi chung là FE80::/10.",
          "vi": "Theo mục 10-3-1 (trang 184), địa chỉ Link-Local IPv6 có 10 bit đầu là 1111111010 (nếu xét 16 bit đầu với 6 bit sau bằng 0 sẽ là FE80) và được gọi chung là FE80::/10."
        },
        "D": {
          "zh": "FF80 bắt đầu bằng FF (11111111), thuộc dải địa chỉ Multicast chứ không phải Link-Local.",
          "vi": "FF80 bắt đầu bằng FF (11111111), thuộc dải địa chỉ Multicast chứ không phải Link-Local."
        }
      },
      "tip": {
        "zh": "Gặp Link-Local chọn ngay FE80; gặp Site-Local chọn FEC0; gặp Multicast bắt đầu bằng FF.",
        "vi": "Gặp Link-Local chọn ngay FE80; gặp Site-Local chọn FEC0; gặp Multicast bắt đầu bằng FF."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 4: Địa chỉ Unicast dạng Site-Local và Link-Local",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 4: Địa chỉ Unicast dạng Site-Local và Link-Local"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q021",
      "chapter": "ch10",
      "no": 21,
      "question": {
        "zh": "在 Auto-Configuration 初始階段，Prefix 必定是：",
        "vi": "在 Auto-Configuration 初始階段，Prefix 必定是："
      },
      "options": [
        {
          "key": "A",
          "zh": "FFCC",
          "vi": "FFCC"
        },
        {
          "key": "B",
          "zh": "FFC0",
          "vi": "FFC0"
        },
        {
          "key": "C",
          "zh": "FE80",
          "vi": "FE80"
        },
        {
          "key": "D",
          "zh": "FF00",
          "vi": "FF00"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "FFCC bắt đầu bằng FF thuộc dải Multicast, không dùng làm tiền tố giao diện ở giai đoạn đầu Auto-Configuration.",
          "vi": "FFCC bắt đầu bằng FF thuộc dải Multicast, không dùng làm tiền tố giao diện ở giai đoạn đầu Auto-Configuration."
        },
        "B": {
          "zh": "FFC0 bắt đầu bằng FF thuộc dải Multicast, không phải tiền tố Link-Local.",
          "vi": "FFC0 bắt đầu bằng FF thuộc dải Multicast, không phải tiền tố Link-Local."
        },
        "C": {
          "zh": "Theo bước 1 của quy trình Auto-Configuration (trang 186–187), khi mới bật giao thức IPv6, card mạng luôn lấy FE80 (tiền tố của Link-Local IPv6) làm tiền tố tạm thời ban đầu trước khi nhận tiền tố mới từ Router.",
          "vi": "Theo bước 1 của quy trình Auto-Configuration (trang 186–187), khi mới bật giao thức IPv6, card mạng luôn lấy FE80 (tiền tố của Link-Local IPv6) làm tiền tố tạm thời ban đầu trước khi nhận tiền tố mới từ Router."
        },
        "D": {
          "zh": "FF00 là tiền tố tổng quát của dải Multicast, không thể gán làm địa chỉ Unicast tạm thời cho card mạng.",
          "vi": "FF00 là tiền tố tổng quát của dải Multicast, không thể gán làm địa chỉ Unicast tạm thời cho card mạng."
        }
      },
      "tip": {
        "zh": "Bước 1 của Auto-Configuration trong Hình 10-8 ghi rõ: \"1. 以『FE80』作為首碼\".",
        "vi": "Bước 1 của Auto-Configuration trong Hình 10-8 ghi rõ: \"1. 以『FE80』作為首碼\"."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 6: Quy trình 5 bước Stateless Auto-Configuration",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 6: Quy trình 5 bước Stateless Auto-Configuration"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q022",
      "chapter": "ch10",
      "no": 22,
      "question": {
        "zh": "在 Auto-Configuration 過程最後從何處獲得連接外部網路的新 IPv6 位址？",
        "vi": "在 Auto-Configuration 過程最後從何處獲得連接外部網路的新 IPv6 位址？"
      },
      "options": [
        {
          "key": "A",
          "zh": "DNS 伺服器",
          "vi": "DNS 伺服器"
        },
        {
          "key": "B",
          "zh": "路由器",
          "vi": "路由器"
        },
        {
          "key": "C",
          "zh": "DHCP 伺服器",
          "vi": "DHCP 伺服器"
        },
        {
          "key": "D",
          "zh": "交換器",
          "vi": "交換器"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "DNS Server chỉ dịch tên miền sang IP, không cấp tiền tố mạng trong Auto-Configuration.",
          "vi": "DNS Server chỉ dịch tên miền sang IP, không cấp tiền tố mạng trong Auto-Configuration."
        },
        "B": {
          "zh": "Theo bước 4 và bước 5 của mục 10-4 (trang 188), máy tính gửi gói tin Router Solicitation tới bộ định tuyến (Router) và nhận lại gói tin Router Advertisement chứa tiền tố mới cùng cổng mặc định (Default Gateway), dùng tiền tố này thay thế FE80 để tạo ra địa chỉ IPv6 chính thức kết nối ra mạng ngoài.",
          "vi": "Theo bước 4 và bước 5 của mục 10-4 (trang 188), máy tính gửi gói tin Router Solicitation tới bộ định tuyến (Router) và nhận lại gói tin Router Advertisement chứa tiền tố mới cùng cổng mặc định (Default Gateway), dùng tiền tố này thay thế FE80 để tạo ra địa chỉ IPv6 chính thức kết nối ra mạng ngoài."
        },
        "C": {
          "zh": "Mục 10-4 trình bày cơ chế Stateless Auto-Configuration không cần tới DHCP Server; nếu dùng DHCP Server là cơ chế Stateful riêng (chương 13).",
          "vi": "Mục 10-4 trình bày cơ chế Stateless Auto-Configuration không cần tới DHCP Server; nếu dùng DHCP Server là cơ chế Stateful riêng (chương 13)."
        },
        "D": {
          "zh": "Switch (đặc biệt L2 Switch) chỉ chuyển tiếp khung dữ liệu chứ không phát gói tin Router Advertisement chứa tiền tố kết nối mạng ngoài.",
          "vi": "Switch (đặc biệt L2 Switch) chỉ chuyển tiếp khung dữ liệu chứ không phát gói tin Router Advertisement chứa tiền tố kết nối mạng ngoài."
        }
      },
      "tip": {
        "zh": "Stateless Auto-Configuration không dùng DHCP; máy nhận Prefix mới từ 路由器 (Router) qua gói Router Advertisement.",
        "vi": "Stateless Auto-Configuration không dùng DHCP; máy nhận Prefix mới từ 路由器 (Router) qua gói Router Advertisement."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 6: Quy trình 5 bước Stateless Auto-Configuration",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 6: Quy trình 5 bước Stateless Auto-Configuration"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q023",
      "chapter": "ch10",
      "no": 23,
      "question": {
        "zh": "為了偵測 IPv6 位址是否重複，會送出何者封包？",
        "vi": "為了偵測 IPv6 位址是否重複，會送出何者封包？"
      },
      "options": [
        {
          "key": "A",
          "zh": "網路芳鄰",
          "vi": "網路芳鄰"
        },
        {
          "key": "B",
          "zh": "ARP",
          "vi": "ARP"
        },
        {
          "key": "C",
          "zh": "邀請芳鄰",
          "vi": "邀請芳鄰"
        },
        {
          "key": "D",
          "zh": "ICMP",
          "vi": "ICMP"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "\"網路芳鄰\" (Network Neighborhood) là tính năng chia sẻ mạng của Windows, không phải tên gói tin của IPv6 DAD.",
          "vi": "\"網路芳鄰\" (Network Neighborhood) là tính năng chia sẻ mạng của Windows, không phải tên gói tin của IPv6 DAD."
        },
        "B": {
          "zh": "ARP (Address Resolution Protocol) là giao thức phân giải địa chỉ MAC của IPv4; IPv6 không dùng ARP mà dùng cơ chế Neighbor Discovery.",
          "vi": "ARP (Address Resolution Protocol) là giao thức phân giải địa chỉ MAC của IPv4; IPv6 không dùng ARP mà dùng cơ chế Neighbor Discovery."
        },
        "C": {
          "zh": "Theo bước 3 (DAD - Duplicate Address Detection) ở mục 10-4 (trang 188), máy tính lấy địa chỉ addr1 của mình làm địa chỉ đích và gửi ra gói tin \"邀請芳鄰\" (Neighbor Solicitation) để kiểm tra xem có máy nào khác trong cùng phân đoạn phản hồi \"芳鄰公告\" (Neighbor Advertisement) hay không.",
          "vi": "Theo bước 3 (DAD - Duplicate Address Detection) ở mục 10-4 (trang 188), máy tính lấy địa chỉ addr1 của mình làm địa chỉ đích và gửi ra gói tin \"邀請芳鄰\" (Neighbor Solicitation) để kiểm tra xem có máy nào khác trong cùng phân đoạn phản hồi \"芳鄰公告\" (Neighbor Advertisement) hay không."
        },
        "D": {
          "zh": "ICMP là tên họ giao thức chung (IPv6 dùng ICMPv6 làm nền tảng), quá rộng và không phải tên cụ thể của gói tin DAD được nêu trong giáo trình.",
          "vi": "ICMP là tên họ giao thức chung (IPv6 dùng ICMPv6 làm nền tảng), quá rộng và không phải tên cụ thể của gói tin DAD được nêu trong giáo trình."
        }
      },
      "tip": {
        "zh": "Hỏi gói tin DAD chọn \"邀請芳鄰\" (Neighbor Solicitation); gói tin đáp lại nếu trùng chọn \"芳鄰公告\" (Neighbor Advertisement).",
        "vi": "Hỏi gói tin DAD chọn \"邀請芳鄰\" (Neighbor Solicitation); gói tin đáp lại nếu trùng chọn \"芳鄰公告\" (Neighbor Advertisement)."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 6: Quy trình 5 bước Stateless Auto-Configuration (Bước 3 - DAD)",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 6: Quy trình 5 bước Stateless Auto-Configuration (Bước 3 - DAD)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q024",
      "chapter": "ch10",
      "no": 24,
      "question": {
        "zh": "下列敘述何者錯誤？",
        "vi": "下列敘述何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "Tunneling 是從 IPv4 過渡到 IPv6 的方法",
          "vi": "Tunneling 是從 IPv4 過渡到 IPv6 的方法"
        },
        {
          "key": "B",
          "zh": "Windows 7 支援 IPv6",
          "vi": "Windows 7 支援 IPv6"
        },
        {
          "key": "C",
          "zh": "Windows 8 支援 Dual Stack",
          "vi": "Windows 8 支援 Dual Stack"
        },
        {
          "key": "D",
          "zh": "在台灣 IPv6 尚未獲得政府支持",
          "vi": "在台灣 IPv6 尚未獲得政府支持"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng: Tunneling là một trong 3 phương án chuyển tiếp chính từ IPv4 sang IPv6 cùng với Dual Stack và Translation.",
          "vi": "Đúng: Tunneling là một trong 3 phương án chuyển tiếp chính từ IPv4 sang IPv6 cùng với Dual Stack và Translation."
        },
        "B": {
          "zh": "Đúng: Windows 7 (cùng các hệ điều hành hiện đại) đều hỗ trợ IPv6.",
          "vi": "Đúng: Windows 7 (cùng các hệ điều hành hiện đại) đều hỗ trợ IPv6."
        },
        "C": {
          "zh": "Đúng: Windows 8 hỗ trợ Dual Stack (chạy đồng thời IPv4 và IPv6) như nêu ở mục 10-5-3.",
          "vi": "Đúng: Windows 8 hỗ trợ Dual Stack (chạy đồng thời IPv4 và IPv6) như nêu ở mục 10-5-3."
        },
        "D": {
          "zh": "Theo mục 10-5-2 (trang 191), Đài Loan đã thành lập \"Nhóm công tác thúc đẩy IPv6\" từ ngày 26/10/2001 dưới sự chủ trì của Viện Hành chính (NICI), ban hành kế hoạch phát triển và đưa yêu cầu IPv6 vào quy chuẩn mua sắm thiết bị của cơ quan chính phủ. Do đó câu \"chưa nhận được sự ủng hộ của chính phủ tại Đài Loan\" là sai.",
          "vi": "Theo mục 10-5-2 (trang 191), Đài Loan đã thành lập \"Nhóm công tác thúc đẩy IPv6\" từ ngày 26/10/2001 dưới sự chủ trì của Viện Hành chính (NICI), ban hành kế hoạch phát triển và đưa yêu cầu IPv6 vào quy chuẩn mua sắm thiết bị của cơ quan chính phủ. Do đó câu \"chưa nhận được sự ủng hộ của chính phủ tại Đài Loan\" là sai."
        }
      },
      "tip": {
        "zh": "Nhớ mốc 2001 chính phủ Đài Loan đã lập nhóm thúc đẩy IPv6 và yêu cầu mua sắm công phải hỗ trợ IPv6.",
        "vi": "Nhớ mốc 2001 chính phủ Đài Loan đã lập nhóm thúc đẩy IPv6 và yêu cầu mua sắm công phải hỗ trợ IPv6."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 7 & 8: Hạ tầng IPv6 tại Đài Loan và giải pháp chuyển tiếp",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 7 & 8: Hạ tầng IPv6 tại Đài Loan và giải pháp chuyển tiếp"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch10-q025",
      "chapter": "ch10",
      "no": 25,
      "question": {
        "zh": "在 Windows 10 要測試 IPv6 是否正常運作，應執行下列哪一個指令",
        "vi": "在 Windows 10 要測試 IPv6 是否正常運作，應執行下列哪一個指令"
      },
      "options": [
        {
          "key": "A",
          "zh": "ipconfig /refresh",
          "vi": "ipconfig /refresh"
        },
        {
          "key": "B",
          "zh": "ping ::1",
          "vi": "ping ::1"
        },
        {
          "key": "C",
          "zh": "ping 127.0.0.1",
          "vi": "ping 127.0.0.1"
        },
        {
          "key": "D",
          "zh": "tracert/ipv6",
          "vi": "tracert/ipv6"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "\"ipconfig /refresh\" không phải cú pháp hợp lệ của lệnh ipconfig trên Windows (Windows dùng /renew hoặc /release để xin lại IP từ DHCP, không dùng để kiểm tra IPv6 chạy ổn định hay chưa).",
          "vi": "\"ipconfig /refresh\" không phải cú pháp hợp lệ của lệnh ipconfig trên Windows (Windows dùng /renew hoặc /release để xin lại IP từ DHCP, không dùng để kiểm tra IPv6 chạy ổn định hay chưa)."
        },
        "B": {
          "zh": "Địa chỉ \"::1\" (viết đầy đủ là 0000:0000:0000:0000:0000:0000:0000:0001) là địa chỉ vòng lặp (Loopback Address) của IPv6; chạy lệnh \"ping ::1\" trong Windows 10 sẽ kiểm tra ngăn xếp giao thức IPv6 cục bộ có hoạt động bình thường hay không.",
          "vi": "Địa chỉ \"::1\" (viết đầy đủ là 0000:0000:0000:0000:0000:0000:0000:0001) là địa chỉ vòng lặp (Loopback Address) của IPv6; chạy lệnh \"ping ::1\" trong Windows 10 sẽ kiểm tra ngăn xếp giao thức IPv6 cục bộ có hoạt động bình thường hay không."
        },
        "C": {
          "zh": "\"ping 127.0.0.1\" là lệnh kiểm tra địa chỉ vòng lặp (Loopback) của IPv4, không kiểm tra được ngăn xếp IPv6.",
          "vi": "\"ping 127.0.0.1\" là lệnh kiểm tra địa chỉ vòng lặp (Loopback) của IPv4, không kiểm tra được ngăn xếp IPv6."
        },
        "D": {
          "zh": "\"tracert/ipv6\" là cú pháp sai (trong Windows phải dùng \"tracert -6 <đích>\" để truy vết tuyến đường IPv6).",
          "vi": "\"tracert/ipv6\" là cú pháp sai (trong Windows phải dùng \"tracert -6 <đích>\" để truy vết tuyến đường IPv6)."
        }
      },
      "tip": {
        "zh": "Địa chỉ Loopback: IPv4 là 127.0.0.1, còn IPv6 là ::1 (gồm 127 bit 0 và bit cuối là 1).",
        "vi": "Địa chỉ Loopback: IPv4 là 127.0.0.1, còn IPv6 là ::1 (gồm 127 bit 0 và bit cuối là 1)."
      },
      "theoryLink": {
        "zh": "Xem Chương 10 (Ch10) – Khái niệm 2: Cách biểu diễn địa chỉ IPv6 (địa chỉ kiểm thử ::1)",
        "vi": "Xem Chương 10 (Ch10) – Khái niệm 2: Cách biểu diễn địa chỉ IPv6 (địa chỉ kiểm thử ::1)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    }
  ]
};
