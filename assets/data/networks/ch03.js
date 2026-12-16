// Computer Network CH03 data generated from sources/network-raw.json
export const chapter = {
  "id": "ch03",
  "title": {
    "zh": "有線區域網路—以乙太網路為例",
    "vi": "Mạng cục bộ có dây – Ví dụ với Ethernet"
  },
  "note": null,
  "keyPoints": {
    "zh": "重點整理 \n1. 鏈結層（OSI 第 2 層）負責三大工作：切割為訊框（含定址）、偵錯（如同位元檢查、CRC）及制訂媒介存取控制方法（MAC）。\n2. 傳統乙太網路（IEEE 802.3）採廣播傳輸與競爭式 CSMA/CD：傳前先聽空檔（IFG = 96 Bit Time），傳中偵測碰撞並發送壅塞訊號與隨機指數退讓時間，連續碰撞 16 次則放棄；橋接器/交換器可分割碰撞領域，中繼器/集線器則會擴大碰撞領域。\n3. 乙太網路定址依據出廠燒錄的 6 Bytes MAC 位址（前 3 Bytes 廠商代號、後 3 Bytes 流水號）；訊框資料（Payload）限制為 46–1500 Bytes（總訊框至少 64 Bytes 以確保能偵測遠端碰撞）。\n4. 乙太網路從 10 Mbps 演進至 100M、1G（1000BaseT 為主）、10G（802.3ae 光纖）及 40G/100G（802.3ba-2010），逐步淘汰匯流排與半雙工，並以交換器建立全雙工星狀網路（不再需要 CSMA/CD），同時維持傳統封包格式相容性。\n5. VLAN（IEEE 802.1Q 標準）透過邏輯分群達成三大優點：隔離廣播封包、突破實體位置限制便於管理，以及限制存取提高安全性（但不會提升物理傳輸速率）。",
    "vi": "1. Tầng liên kết dữ liệu (Data Link Layer – tầng 2 OSI) thực hiện 3 nhiệm vụ chính: đóng khung (Framing & định địa chỉ), phát hiện lỗi (Error Detection như Parity Check, CRC) và kiểm soát truy nhập môi trường (Media Access Control).\n2. Ethernet truyền thống (IEEE 802.3) truyền tín hiệu quảng bá (Broadcast) và dùng CSMA/CD cạnh tranh: nghe rảnh đủ IFG = 96 Bit Time mới gửi, vừa gửi vừa dò xung đột để phát Jam Signal và chờ Back-Off Time ngẫu nhiên hàm mũ (bỏ cuộc sau 16 lần); Bridge/Switch chia cắt miền xung đột còn Repeater/Hub làm mở rộng miền xung đột.\n3. Ethernet định địa chỉ bằng địa chỉ MAC 6 Bytes gắn sẵn (3 Bytes đầu là mã hãng đăng ký IEEE, 3 Bytes sau là số sê-ri); dữ liệu khung (Payload) giới hạn 46–1500 Bytes (khung tối thiểu 64 Bytes để dò kịp xung đột).\n4. Ethernet tiến hóa từ 10 Mbps lên 100M, 1G (1000BaseT chủ đạo), 10G (802.3ae cáp quang) và 40G/100G (802.3ba-2010), chuyển sang mạng sao dùng Switch chạy song công toàn phần (Full Duplex) nên không cần CSMA/CD nữa nhưng vẫn giữ tương thích định dạng khung.\n5. VLAN (chuẩn IEEE 802.1Q) giúp cô lập gói tin quảng bá, vượt qua giới hạn vị trí vật lý để dễ quản lý và phân quyền tăng bảo mật (nhưng không làm tăng tốc độ truyền vật lý)."
  },
  "concepts": [
    {
      "id": "ch03-c01",
      "no": 1,
      "title": {
        "zh": "鏈結層的定位與三大核心工作 (Data Link Layer Responsibilities)",
        "vi": "Vị trí và ba nhiệm vụ cốt lõi của tầng liên kết dữ liệu (Data Link Layer Responsibilities)"
      },
      "definition": {
        "zh": "鏈結層（Data Link Layer，OSI 第 2 層）以實體層的位元傳輸為基礎，負責將資料可靠地送達同一傳輸媒介可直接連通的相鄰網路裝置，其核心任務包含切割為訊框、偵錯與制訂媒介存取控制方法。",
        "vi": "Tầng liên kết dữ liệu (Data Link Layer, tầng 2 OSI) hoạt động dựa trên khả năng truyền bit của tầng vật lý (Physical Layer), chịu trách nhiệm đưa dữ liệu một cách tin cậy đến thiết bị mạng kế tiếp nối trực tiếp qua cùng môi trường truyền, gồm ba nhiệm vụ chính: đóng khung (Framing), phát hiện lỗi (Error Detection) và kiểm soát truy nhập môi trường (Media Access Control)."
      },
      "why": {
        "zh": "實體層僅負責將一個個位元轉換成電氣或光學訊號送上傳輸媒介，無法區分訊息的起點與終點、無法辨識傳輸過程是否受雜訊干擾，也無法協調多台裝置同時發言造成的訊號重疊。因此需要在實體層之上建立鏈結層，將原始位元流組織成可管理的區塊並管理共享媒介。",
        "vi": "Tầng vật lý chỉ biến từng bit thành tín hiệu điện hoặc quang đưa lên đường truyền mà không biết điểm đầu/cuối của thông điệp, không kiểm tra được bit có bị nhiễu hay không, và không điều phối được khi nhiều thiết bị phát cùng lúc. Do đó cần tầng liên kết dữ liệu ở phía trên để tổ chức luồng bit thành các khối có cấu trúc và quản lý việc dùng chung đường truyền."
      },
      "content": {
        "zh": "• 切割為訊框 (Framing)\n– 將待傳送的資料分割為適當大小的區塊（稱為「訊框」，Frame），並加上鏈結層表頭與表尾後依序傳送。\n– 以小區塊為單位傳輸可提高效率：接收端不需準備超大暫存區存放整筆資料，且單一區塊出錯時可立即處理，不必等待所有資料收完。\n• 偵錯 (Error Detection)\n– 接收端必須能判斷收到的訊框是否在傳輸過程中因雜訊而發生錯誤。\n– 發現錯誤時可決定處理方式，例如直接丟棄或要求發送方重新傳送。\n• 制訂媒介存取控制方法 (Media Access Control, MAC)\n– 當同一傳輸媒介上連接多個裝置且有兩個以上同時想傳送資料時，必須決定由哪一個裝置發送。\n– 若無協調機制，不同裝置送出的訊號會混雜在一起形成「碰撞」(Collision)，導致訊號無法辨識。\n\n公式／規則／範例：\n▪ OSI 第 1 層實體層（位元轉訊號）→ OSI 第 2 層鏈結層（訊框、定址、偵錯、媒介存取控制）→ OSI 第 3 層網路層。",
        "vi": "• Đóng thành khung dữ liệu (Framing)\n– Chia dữ liệu cần truyền thành các khối có kích thước phù hợp gọi là khung dữ liệu (Frame), rồi thêm phần đầu (Header) và phần đuôi (Trailer) của tầng liên kết để gửi tuần tự.\n– Truyền theo khối nhỏ giúp tăng hiệu quả: bên nhận không cần chuẩn bị bộ đệm (Buffer) quá lớn để chứa toàn bộ dữ liệu và có thể xử lý ngay khi một khối bị lỗi mà không cần chờ nhận hết toàn bộ.\n• Phát hiện lỗi (Error Detection)\n– Bên nhận phải xác định được khung dữ liệu (Frame) thu được có bị sai lệch do nhiễu trên đường truyền hay không.\n– Khi phát hiện lỗi, tầng liên kết quyết định cách xử lý như loại bỏ trực tiếp hoặc yêu cầu bên gửi truyền lại.\n• Quy định phương pháp kiểm soát truy nhập môi trường (Media Access Control, MAC)\n– Khi nhiều thiết bị cùng nối trên một môi trường truyền và có từ hai thiết bị trở lên muốn gửi dữ liệu, phải có cơ chế quyết định thiết bị nào được phép phát.\n– Nếu thiếu điều phối, tín hiệu từ các thiết bị sẽ trộn lẫn vào nhau tạo thành xung đột (Collision), khiến không thể giải mã được.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Tầng 1 OSI – Tầng vật lý (Physical Layer: chuyển bit thành tín hiệu) → Tầng 2 OSI – Tầng liên kết dữ liệu (Data Link Layer: đóng khung, định địa chỉ, phát hiện lỗi, MAC) → Tầng 3 OSI – Tầng mạng (Network Layer)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "鏈結層工作項目",
              "解決的核心問題",
              "乙太網路對應機制"
            ],
            "rows": [
              [
                "切割為訊框 (Framing)",
                "區分資料起訖、減少暫存區需求與局部重傳",
                "前置訊號 + SFD 旗標、表頭/表尾封裝（LLC 負責）"
              ],
              [
                "偵錯 (Error Detection)",
                "偵測傳輸雜訊造成的位元錯誤",
                "訊框尾端 32 位元 CRC 檢核碼（LLC 負責）"
              ],
              [
                "媒介存取控制 (MAC)",
                "避免多裝置同時傳送造成訊號碰撞",
                "CSMA/CD 競爭式存取（MAC 子層負責）"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Nhiệm vụ tầng liên kết dữ liệu (Data Link Layer)",
              "Vấn đề cốt lõi được giải quyết",
              "Cơ chế tương ứng trong Ethernet"
            ],
            "rows": [
              [
                "Đóng khung dữ liệu (Framing)",
                "Phân biệt đầu/cuối dữ liệu, giảm nhu cầu bộ đệm (Buffer) và truyền lại cục bộ",
                "Tín hiệu mở đầu (Preamble) + cờ SFD, đóng gói Header/Trailer (do lớp con LLC phụ trách)"
              ],
              [
                "Phát hiện lỗi (Error Detection)",
                "Phát hiện bit sai lệch do nhiễu truyền dẫn",
                "Mã kiểm tra CRC 32-bit ở cuối khung (do lớp con LLC phụ trách)"
              ],
              [
                "Kiểm soát truy nhập môi trường (Media Access Control, MAC)",
                "Tránh nhiều thiết bị phát cùng lúc gây xung đột (Collision)",
                "Truy nhập cạnh tranh CSMA/CD (do lớp con MAC phụ trách)"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch03-c02",
      "no": 2,
      "title": {
        "zh": "切割訊框與標示頭尾的四種方法 (Framing & Delimiting Methods)",
        "vi": "Đóng khung và bốn phương pháp đánh dấu đầu/cuối khung (Framing & Delimiting Methods)"
      },
      "definition": {
        "zh": "發送端在傳送資料前將資料分割並加上含來源與目的位址的表頭與表尾成為訊框，且必須明確標示訊框的開頭與結尾，使接收端能正確判斷每個訊框的邊界與長度。",
        "vi": "Trước khi truyền, bên gửi cắt dữ liệu thành từng khối nhỏ và gắn phần đầu (Header) chứa địa chỉ nguồn/đích cùng phần đuôi (Trailer) thành một khung (Frame), đồng thời phải đánh dấu rõ ràng điểm bắt đầu và kết thúc để bên nhận đọc đúng ranh giới từng khung."
      },
      "why": {
        "zh": "若只是把位元流連續送到傳輸媒介上，接收端無法得知一個訊框從何處開始、何處結束，也無法處理資料內容本身恰好與標記符號相同的混淆問題。因此演進出了固定長度、長度欄位、特定字元與特定位元樣式等四種頭尾標示方式。",
        "vi": "Nếu chỉ đẩy luồng bit liên tục lên đường truyền, bên nhận không thể biết một khung bắt đầu ở đâu, kết thúc ở đâu, và càng không xử lý được trường hợp nội dung dữ liệu vô tình trùng khớp với ký hiệu đánh dấu. Vì thế mới hình thành bốn phương pháp đánh dấu: độ dài cố định, trường độ dài, ký tự đặc biệt và mẫu bit đặc biệt."
      },
      "content": {
        "zh": "• 固定訊框長度 (Fixed Frame Size)\n– 最簡單的方法：接收端只要偵測到資料傳入，就固定接收預定長度的位元並解析為單一訊框。\n– 缺點：即使僅傳送少量資料，也必須填補成固定長度才能傳送，造成頻寬浪費。\n• 加入長度欄位 (Length Field)\n– 在訊框表頭中加入一個長度欄位，明確記錄資料區的長度（例如 5 bytes）。\n– 接收端讀取表頭的長度值後，依指定長度接收後續資料即可。\n• 以特定字元標示 (Character / Byte Stuffing)\n– 將資料視為一連串 8 位元字元，並選取特定字元作為旗標（flag）來標示訊框開頭與結尾。\n– 若資料本身包含與旗標相同的字元，發送端會在其前方額外加上一個跳脫字元（Escape Character，簡稱 ESC）；接收端看到 ESC 時便將 ESC 丟棄，並把緊接在後的字元視為一般資料字元。\n– 若資料本身包含 ESC 字元，發送端同樣在該 ESC 前再補上一個 ESC 字元；缺點是資料頻繁出現旗標或 ESC 時會大幅增加傳輸量。\n• 以特定位元樣式標示 (Bit Stuffing)\n– 將資料視為一連串位元，選取特定位元樣式當作旗標（常見旗標為 01111110）。\n– 為避免資料中出現 01111110 而被誤判為訊框結尾，發送端每當在資料中遇到先出現 0 再連續出現 5 個 1 時，會自動多補上 1 個 0；接收端收到後再自動刪除連續 5 個 1 之後的 0。\n– 由於每次僅多補 1 個位元，不會像字元填補那樣大幅增加傳輸量。\n\n公式／規則／範例：\n▪ 跳脫字元規則：資料出現 flag → 傳送 ESC + flag；資料出現 ESC → 傳送 ESC + ESC；接收端移除第一個 ESC 並將下一字元視為一般資料。\n▪ 位元填補規則（旗標 01111110）：原始資料 11101111110 → 發送端於「0 + 五個 1」後補 0 → 111011111010 → 接收端刪去五個 1 後的 0 → 還原為 11101111110。",
        "vi": "• Độ dài khung cố định (Fixed Frame Size)\n– Cách đơn giản nhất: hễ phát hiện có dữ liệu đến, bên nhận sẽ đọc đúng một độ dài cố định và tách thành một khung (Frame).\n– Nhược điểm: ngay cả khi gửi lượng dữ liệu rất nhỏ vẫn phải đệm (Padding) cho đủ độ dài cố định, gây lãng phí băng thông (Bandwidth).\n• Thêm trường độ dài (Length Field)\n– Đưa một trường độ dài (Length Field) vào phần đầu khung (Header) để ghi rõ số byte dữ liệu (ví dụ: 5 bytes).\n– Bên nhận đọc giá trị trường độ dài này rồi nhận đúng số byte dữ liệu theo chỉ định.\n• Đánh dấu bằng ký tự đặc biệt (Character / Byte Stuffing)\n– Xem dữ liệu là chuỗi ký tự 8-bit và chọn một ký tự đặc biệt làm cờ (Flag) đánh dấu đầu và cuối khung.\n– Nếu trong dữ liệu có sẵn ký tự trùng với cờ (Flag), bên gửi chèn thêm một ký tự thoát (Escape Character, viết tắt ESC) ngay phía trước; khi thấy ESC, bên nhận bỏ ESC đi và xem ký tự ngay sau đó là ký tự dữ liệu thông thường.\n– Nếu bản thân dữ liệu chứa ký tự ESC, bên gửi lại chèn thêm một ESC khác trước nó; nhược điểm là nếu dữ liệu chứa nhiều cờ hoặc ESC sẽ làm tăng mạnh lưu lượng truyền.\n• Đánh dấu bằng mẫu bit đặc biệt (Bit Stuffing)\n– Xem dữ liệu là một chuỗi bit và chọn một mẫu bit đặc biệt làm cờ (Flag), phổ biến nhất là mẫu 01111110.\n– Để tránh chuỗi 01111110 xuất hiện trong dữ liệu bị nhầm là cuối khung, cứ mỗi khi thấy một bit 0 theo sau bởi 5 bit 1 liên tiếp, bên gửi tự động chèn thêm 1 bit 0 (Bit Stuffing); bên nhận sau đó tự động xóa bit 0 đứng sau 5 bit 1 liên tiếp.\n– Do mỗi lần chỉ thêm đúng 1 bit nên phương pháp này không làm phình to lượng dữ liệu truyền tải.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Quy tắc ký tự thoát (Escape Character, ESC): dữ liệu có flag → gửi ESC + flag; dữ liệu có ESC → gửi ESC + ESC; bên nhận xóa ESC đầu tiên và coi ký tự kế tiếp là dữ liệu thường.\n▪ Quy tắc nhồi bit (Bit Stuffing với cờ 01111110): dữ liệu gốc 11101111110 → bên gửi chèn 0 sau '0 + năm bit 1' → 111011111010 → bên nhận xóa bit 0 sau năm bit 1 → khôi phục lại 11101111110."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "訊框標示方法",
              "核心作法",
              "資料碰撞處理方式",
              "優缺點"
            ],
            "rows": [
              [
                "固定訊框長度",
                "每次收發固定長度訊框",
                "不需額外標記處理",
                "實作最簡單，但小資料需填充、浪費頻寬"
              ],
              [
                "加入長度欄位",
                "表頭記錄資料位元組長度",
                "依長度值讀取資料",
                "長度可變且不浪費頻寬，但長度欄位出錯會影響同步"
              ],
              [
                "以特定字元標示",
                "以特定 8 位元字元（flag）標示頭尾",
                "在旗標或 ESC 前加插跳脫字元（ESC）",
                "邊界明確，但頻繁出現特殊字元時額外開銷大"
              ],
              [
                "以特定位元樣式標示",
                "以特定位元序列（如 01111110）當旗標",
                "於 0 與連續 5 個 1 後自動補 0",
                "每次僅多 1 位元，額外傳輸量極小"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Phương pháp đánh dấu khung (Framing)",
              "Cách thức cốt lõi",
              "Cách xử lý khi dữ liệu trùng cờ",
              "Ưu và nhược điểm"
            ],
            "rows": [
              [
                "Độ dài khung cố định (Fixed Frame Size)",
                "Luôn thu/phát theo một kích thước cố định",
                "Không cần xử lý ký hiệu biên",
                "Đơn giản nhất nhưng phải đệm khi dữ liệu nhỏ, tốn băng thông (Bandwidth)"
              ],
              [
                "Thêm trường độ dài (Length Field)",
                "Ghi độ dài dữ liệu bằng byte trong Header",
                "Đọc đúng số byte theo trường độ dài",
                "Độ dài linh hoạt, không lãng phí băng thông, nhưng dễ mất đồng bộ nếu trường độ dài bị lỗi"
              ],
              [
                "Đánh dấu bằng ký tự đặc biệt (Byte Stuffing)",
                "Dùng ký tự 8-bit làm cờ (Flag) đầu và cuối",
                "Chèn ký tự thoát (Escape Character, ESC) trước Flag hoặc ESC trong dữ liệu",
                "Phân định rõ ràng nhưng tốn nhiều chi phí phụ nếu dữ liệu chứa nhiều ký tự đặc biệt"
              ],
              [
                "Đánh dấu bằng mẫu bit đặc biệt (Bit Stuffing)",
                "Dùng chuỗi bit (như 01111110) làm cờ (Flag)",
                "Tự động chèn thêm 1 bit 0 sau bit 0 và 5 bit 1 liên tiếp",
                "Chỉ tăng thêm 1 bit mỗi lần xuất hiện mẫu trùng, ít tốn lưu lượng"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch03-c03",
      "no": 3,
      "title": {
        "zh": "鏈結層偵錯機制與同位元檢查 (Error Detection & Parity Check)",
        "vi": "Cơ chế phát hiện lỗi và kiểm tra bit chẵn lẻ (Error Detection & Parity Check)"
      },
      "definition": {
        "zh": "偵錯機制是依據原始資料計算出輔助的檢查資料並隨訊框一併傳送，讓接收端能判斷收到的資料是否因雜訊發生錯誤；同位元檢查（Parity Check）是最基礎的偵錯範例，另有 CRC 與 Checksum 等方法。",
        "vi": "Phát hiện lỗi (Error Detection) là việc tính toán dữ liệu phụ trợ từ dữ liệu gốc rồi gửi kèm để bên nhận kiểm tra xem khung có bị sai lệch do nhiễu hay không; kiểm tra chẵn lẻ (Parity Check) là ví dụ cơ bản nhất, bên cạnh CRC và Checksum."
      },
      "why": {
        "zh": "網路訊號在銅線或光纖傳輸時容易受到電磁雜訊干擾而翻轉位元，若錯誤修正（Error Correction）所需演算法與額外資料量過於龐大，多數鏈結層協定選擇以較低成本的「偵錯」搭配重傳機制來確保資料正確性。",
        "vi": "Tín hiệu khi truyền qua dây dẫn hoặc sợi quang dễ bị nhiễu làm đảo bit. Vì việc tự sửa lỗi (Error Correction) đòi hỏi thuật toán phức tạp và lượng dữ liệu phụ trợ rất lớn, phần lớn giao thức tầng liên kết dữ liệu chọn giải pháp phát hiện lỗi (Error Detection) gọn nhẹ kết hợp yêu cầu truyền lại."
      },
      "content": {
        "zh": "• 偵錯與錯誤修正的取捨\n– 雖然接收端能直接修正錯誤（Error Correction）最理想，但實作複雜度與傳輸開銷非常高。\n– 因此許多鏈結層通訊協定只實作偵錯（Error Detection）功能，本質上是以增加少許輔助資料傳輸量來換取偵錯能力。\n• 偶同位元與奇同位元檢查 (Even / Odd Parity Check)\n– 偶同位元（Even Parity）：為原始資料額外添加 1 個檢查位元（Check Bit），使整個送出資料中位元 1 的總個數為偶數。\n– 奇同位元（Odd Parity）：額外添加 1 個檢查位元，使整個送出資料中位元 1 的總個數為奇數。\n– 接收端只要統計收到資料中位元 1 的數量是否維持偶數（或奇數），即可判斷是否出錯。\n• 同位元檢查的限制與其他進階方法\n– 同位元檢查無法偵測「偶數個位元同時出錯」（例如 2 個位元同時翻轉），因為位元 1 的個數奇偶性仍維持不變。\n– 因此同位元檢查只適用於傳輸媒介相當穩定的環境；高可靠度環境會採用偵錯力更強的循環冗餘檢查（Cyclic Redundancy Check, CRC）或總和檢查（Checksum）。\n\n公式／規則／範例：\n▪ 偶同位元範例：原始資料 0110111（有 5 個 1，單數）→ 補檢查位元 1 → 送出 01101111（共 6 個 1，偶數）。\n▪ 漏檢範例：原始資料 00110110（4 個 1，偶數）→ 若前 2 個位元出錯變成 11110110（6 個 1，仍為偶數），同位元檢查無法察覺。",
        "vi": "• Đánh đổi giữa phát hiện lỗi và sửa lỗi\n– Lý tưởng nhất là bên nhận tự sửa lỗi (Error Correction), nhưng độ phức tạp và chi phí băng thông rất cao.\n– Do đó đa số giao thức tầng liên kết chỉ trang bị chức năng phát hiện lỗi (Error Detection), thực chất là đánh đổi thêm một ít dữ liệu phụ trợ để lấy khả năng kiểm tra lỗi.\n• Kiểm tra chẵn và kiểm tra lẻ (Even / Odd Parity Check)\n– Kiểm tra chẵn (Even Parity): thêm 1 bit kiểm tra (Check Bit) sao cho tổng số bit 1 trong chuỗi gửi đi là số chẵn.\n– Kiểm tra lẻ (Odd Parity): thêm 1 bit kiểm tra sao cho tổng số bit 1 trong chuỗi gửi đi là số lẻ.\n– Bên nhận chỉ cần đếm số lượng bit 1 thu được có còn đúng tính chẵn (hoặc lẻ) không để kết luận có lỗi hay không.\n• Hạn chế của Parity Check và các phương pháp mạnh hơn\n– Kiểm tra chẵn lẻ không thể phát hiện khi có số chẵn bit cùng bị lỗi (ví dụ 2 bit cùng đảo giá trị), vì tổng số bit 1 vẫn giữ nguyên tính chẵn/lẻ.\n– Vì vậy Parity Check chỉ dùng ở môi trường truyền rất ổn định; các hệ thống đòi hỏi độ tin cậy cao sẽ dùng kiểm tra dư vòng (Cyclic Redundancy Check, CRC) hoặc kiểm tra tổng (Checksum).\n\nCông thức / Quy tắc / Ví dụ:\n▪ Ví dụ Even Parity: dữ liệu gốc 0110111 (có 5 bit 1 – số lẻ) → thêm bit kiểm tra 1 → gửi đi 01101111 (6 bit 1 – số chẵn).\n▪ Ví dụ bỏ sót lỗi: dữ liệu gốc 00110110 (4 bit 1 – chẵn) → nếu 2 bit đầu bị lỗi thành 11110110 (6 bit 1 – vẫn chẵn), Parity Check không phát hiện được."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "機制類型",
              "檢查原理",
              "主要限制 / 適用場景"
            ],
            "rows": [
              [
                "偶同位元檢查 (Even Parity)",
                "補 1 位元使總共的 1 為偶數個",
                "無法偵測偶數個位元同時出錯，僅適用穩定媒介"
              ],
              [
                "奇同位元檢查 (Odd Parity)",
                "補 1 位元使總共的 1 為奇數個",
                "同樣無法偵測偶數個位元同時出錯"
              ],
              [
                "循環冗餘檢查 (CRC)",
                "以多項式運算產生較長檢核碼（乙太網路用 32 位元 CRC）",
                "偵錯能力強，廣用於乙太網路訊框尾端"
              ],
              [
                "總和檢查 (Checksum)",
                "將資料區段加總後計算檢查值",
                "常見於高層通訊協定偵錯"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Cơ chế kiểm tra lỗi",
              "Nguyên lý hoạt động",
              "Giới hạn / Phạm vi áp dụng"
            ],
            "rows": [
              [
                "Kiểm tra chẵn (Even Parity)",
                "Thêm 1 bit để tổng số bit 1 là số chẵn",
                "Không phát hiện được số chẵn bit cùng sai (như 2 bit), chỉ dùng cho đường truyền ổn định"
              ],
              [
                "Kiểm tra lẻ (Odd Parity)",
                "Thêm 1 bit để tổng số bit 1 là số lẻ",
                "Tương tự không phát hiện được số chẵn bit cùng sai"
              ],
              [
                "Kiểm tra dư vòng (Cyclic Redundancy Check, CRC)",
                "Tính mã kiểm tra theo phép chia đa thức (Ethernet dùng CRC 32-bit)",
                "Khả năng phát hiện lỗi rất cao, dùng phổ biến ở cuối khung Ethernet"
              ],
              [
                "Kiểm tra tổng (Checksum)",
                "Cộng các khối dữ liệu để tạo giá trị kiểm tra",
                "Thường dùng ở các giao thức tầng trên"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch03-c04",
      "no": 4,
      "title": {
        "zh": "媒介存取控制、CSMA/CD 與碰撞領域 (MAC, CSMA/CD & Collision Domain)",
        "vi": "Kiểm soát truy nhập môi trường, CSMA/CD và miền xung đột (MAC, CSMA/CD & Collision Domain)"
      },
      "definition": {
        "zh": "在匯流排或集線器等廣播式共享媒介中，CSMA/CD（載波偵測多重存取／碰撞偵測）透過傳前監聽、邊傳邊測與碰撞後隨機退讓來協調各電腦的發送權；碰撞訊號能到達的範圍即稱為碰撞領域（Collision Domain）。",
        "vi": "Trên môi trường truyền quảng bá dùng chung (Bus hoặc Hub), giao thức CSMA/CD (Carrier Sense Multiple Access/Collision Detection) điều phối quyền phát bằng cách nghe trước khi gửi, vừa gửi vừa nghe và lùi ngẫu nhiên khi xung đột; phạm vi mà tín hiệu nghẽn (Jam Signal) lan tới được gọi là miền xung đột (Collision Domain)."
      },
      "why": {
        "zh": "共享同一條實體線路的多台電腦若同時送出訊號，會破壞彼此的電氣特性造成碰撞而無法解讀資料。早期網路缺乏中心排程機制，必須靠競爭式的 CSMA/CD 協定降低碰撞機率並在發生碰撞後恢復傳輸，同時也需要透過網路設備切分過大的碰撞領域。",
        "vi": "Khi nhiều máy tính nối chung một đường truyền mà cùng phát tín hiệu một lúc, đặc tính điện của các tín hiệu sẽ bị phá hủy tạo ra xung đột (Collision). Mạng đời đầu không có bộ lập lịch trung tâm nên phải dùng CSMA/CD theo cơ chế cạnh tranh (Contention) để giảm xung đột, đồng thời cần thiết bị mạng để chia nhỏ miền xung đột."
      },
      "content": {
        "zh": "• 碰撞與壅塞訊號 (Collision & Jam Signal)\n– 兩台以上裝置同時傳送資料，訊號交會混雜即發生碰撞（Collision）。\n– 偵測到碰撞的電腦立即停止傳送，並送出特殊的「壅塞訊號」（Jam Signal，又稱擁塞訊號或碰撞訊號），通知同一碰撞領域內所有其他電腦暫停並重試。\n• CSMA/CD 競爭式運作流程\n– 先聽後送（載波偵測）：欲傳送訊框前先偵測媒介是否有空檔，且空檔需持續一小段時間（IFG）才開始傳送。\n– 邊傳邊聽（碰撞偵測）：因為遠端裝置可能同時偵測到空檔而發送，傳輸期間仍需持續偵測是否發生碰撞。\n– 碰撞後退讓：若發生碰撞，送出壅塞訊號並等待一段隨機「退讓時間」（Back-Off Time）；該隨機範圍隨碰撞次數呈指數成長，以錯開各裝置重傳時機。\n– 放棄重試上限：若同一訊框連續碰撞達 16 次，便宣告失敗並放棄傳送，同時向上層通知錯誤。\n• 中繼器與橋接器對碰撞領域的影響\n– 中繼器（Repeater）只將收到的訊號原封不動轉送出去、毫無阻擋功能，連壅塞訊號也會轉送到另一端，因此會「擴大」碰撞領域（集線器亦同）。\n– 橋接器（Bridge）連接兩個獨立網路時，會依目的位址判斷是否轉送訊框，收到壅塞訊號時會直接丟棄而不傳到另一邊，因此能「分割（縮小）」碰撞領域，讓兩邊各有一部電腦同時傳送而不互相碰撞。\n\n公式／規則／範例：\n▪ CSMA/CD 流程：偵測空檔 → 空檔持續一段時間 → 送出訊框並持續偵測 → 若無碰撞則完成；若碰撞則送出壅塞訊號 → 檢查是否已碰撞 16 次（是則放棄並通知上層；否則等待指數成長範圍內的隨機 Back-Off Time 後重試）。",
        "vi": "• Xung đột và tín hiệu nghẽn (Collision & Jam Signal)\n– Hai hay nhiều thiết bị truyền dữ liệu đồng thời khiến tín hiệu giao thoa phá hỏng nhau gọi là xung đột (Collision).\n– Máy tính phát hiện xung đột sẽ ngừng phát ngay và gửi một tín hiệu đặc biệt gọi là tín hiệu nghẽn (Jam Signal / Collision Signal) để báo cho mọi máy khác tạm dừng và thử lại sau.\n• Quy trình hoạt động cạnh tranh của CSMA/CD\n– Nghe trước khi nói (Carrier Sense): trước khi gửi khung phải kiểm tra đường truyền có rảnh không và khoảng trống đó phải duy trì đủ một thời gian ngắn (IFG) mới bắt đầu phát.\n– Vừa truyền vừa dò (Collision Detection): do máy ở xa có thể cùng lúc thấy đường truyền rảnh và phát tín hiệu, máy gửi vẫn phải liên tục dò xung đột trong suốt quá trình truyền.\n– Chờ lùi ngẫu nhiên (Back-Off Time): khi xảy ra xung đột, gửi tín hiệu nghẽn rồi chờ một khoảng thời gian lùi ngẫu nhiên (Back-Off Time); khoảng giá trị ngẫu nhiên này tăng theo hàm mũ theo số lần xung đột để tách thời điểm phát lại của các máy.\n– Giới hạn bỏ cuộc: nếu liên tiếp xung đột đủ 16 lần, máy tuyên bố thất bại, hủy truyền và báo lỗi lên tầng trên.\n• Ảnh hưởng của Repeater và Bridge tới miền xung đột\n– Bộ lặp (Repeater) chỉ khuếch đại và chuyển nguyên vẹn mọi tín hiệu sang nhánh bên kia mà không có chức năng chặn, kể cả tín hiệu nghẽn (Jam Signal), nên làm mở rộng miền xung đột (Hub cũng tương tự).\n– Cầu nối (Bridge) dựa vào địa chỉ đích để quyết định có chuyển khung sang nhánh kia không và sẽ loại bỏ tín hiệu nghẽn không cho truyền qua, nhờ vậy chia cắt (thu nhỏ) miền xung đột, cho phép mỗi bên có một máy gửi đồng thời mà không đụng độ.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Lưu đồ CSMA/CD: Kiểm tra đường truyền rảnh → Duy trì rảnh một khoảng thời gian → Gửi khung và dò xung đột → Nếu không xung đột: hoàn tất; Nếu xung đột: phát Jam Signal → Kiểm tra đã đủ 16 lần chưa (Đủ 16 lần: bỏ truyền và báo tầng trên; Chưa đủ: chờ Back-Off Time ngẫu nhiên theo hàm mũ rồi thử lại)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "網路互連裝置",
              "對一般訊框的處理",
              "對壅塞訊號的處理",
              "對碰撞領域的影響"
            ],
            "rows": [
              [
                "中繼器 (Repeater) / 集線器 (Hub)",
                "直接放大並原原本本轉送至另一邊或所有連接埠",
                "同樣轉送到另一邊，迫使全體暫停",
                "擴大碰撞領域（兩邊仍屬同一碰撞領域）"
              ],
              [
                "橋接器 (Bridge) / 交換器 (Switch)",
                "依目的端位址判斷是否需要轉送至另一邊",
                "直接丟棄壅塞訊號，不轉送到另一邊",
                "分割碰撞領域（兩邊可各自獨立傳送不碰撞）"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Thiết bị kết nối mạng",
              "Cách xử lý khung dữ liệu thông thường",
              "Cách xử lý tín hiệu nghẽn (Jam Signal)",
              "Tác động lên miền xung đột (Collision Domain)"
            ],
            "rows": [
              [
                "Bộ lặp (Repeater) / Bộ tập trung (Hub)",
                "Khuếch đại và chuyển nguyên vẹn sang nhánh kia hoặc mọi cổng",
                "Chuyển tiếp luôn sang nhánh kia, buộc cả hai phía tạm dừng",
                "Mở rộng miền xung đột (cả hai phía vẫn chung một miền)"
              ],
              [
                "Cầu nối (Bridge) / Bộ chuyển mạch (Switch)",
                "Kiểm tra địa chỉ đích để quyết định có chuyển tiếp sang nhánh kia hay không",
                "Loại bỏ trực tiếp Jam Signal, không chuyển sang nhánh kia",
                "Chia cắt miền xung đột (hai phía truyền độc lập không gây xung đột)"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch03-c05",
      "no": 5,
      "title": {
        "zh": "乙太網路標準架構、廣播特性與 MAC 定址 (Ethernet Overview, LLC/MAC & MAC Addressing)",
        "vi": "Kiến trúc chuẩn Ethernet, truyền quảng bá và định địa chỉ MAC (Ethernet Overview, LLC/MAC & MAC Addressing)"
      },
      "definition": {
        "zh": "乙太網路（IEEE 802.3）是涵蓋實體層與鏈結層的有線區域網路標準，將鏈結層細分為 LLC 與 MAC 兩個子層，並透過廣播傳訊搭配 6 位元組的硬體 MAC 位址完成裝置定址與收發過濾。",
        "vi": "Ethernet (chuẩn IEEE 802.3) là công nghệ mạng cục bộ có dây bao phủ cả tầng vật lý (Physical Layer) và tầng liên kết dữ liệu (Data Link Layer), chia tầng liên kết thành hai lớp con LLC và MAC, truyền tín hiệu theo kiểu quảng bá (Broadcast) kết hợp địa chỉ phần cứng MAC 6 byte để định địa chỉ (Addressing)."
      },
      "why": {
        "zh": "早年網路技術常為單一廠商私有專利，阻礙不同設備互通；開放標準化後的乙太網路在共享媒介上以廣播方式送出訊號，每個接收端都必須能分辨哪些訊框是給自己的、哪些該丟棄，因此必須制定全球統一識別規則的 MAC 位址來進行鏈結層定址。",
        "vi": "Công nghệ mạng ban đầu thường là độc quyền của từng hãng khiến thiết bị khó tương thích. Khi được chuẩn hóa mở dưới tên IEEE 802.3, Ethernet phát triển bùng nổ trên môi trường truyền quảng bá, đòi hỏi mỗi card mạng phải có mã định danh MAC duy nhất để từng máy biết khung nào dành cho mình và khung nào cần loại bỏ."
      },
      "content": {
        "zh": "• 發展歷程與 IEEE 802.3 規範\n– 最早於 1973 年由全錄（Xerox）發展，後由 DIX 聯盟（DEC、Intel、Xerox）推動成為業界標準並將專利權移交 IEEE 協會，促使各廠商廣泛支援。\n– 1983 年 IEEE 802.3 委員會正式公布 802.3 CSMA/CD 規格，涵蓋實體層與鏈結層規範。\n• 鏈結層兩大子層：LLC 與 MAC\n– 邏輯鏈結控制層（Logical Link Control, LLC）：負責錯誤檢查、切割訊框等鏈結控制功能。\n– 媒介存取控制層（Media Access Control, MAC）：專責媒介存取控制的規格（如 CSMA/CD）。\n• 廣播訊號與 MAC 位址定址 (Addressing)\n– 傳統乙太網路中任一電腦送出的訊號都會廣播至所有相連電腦，各電腦需檢視訊框表頭的目的端位址是否與自身相符，才決定收下處理或拋棄。\n– 每片乙太網路卡出廠時都由硬體製造商燒錄一個 MAC 位址（共 6 Bytes）：前 3 Bytes 為向 IEEE 統一註冊登記的廠商代號，後 3 Bytes 為製造商自行賦予的流水號。\n– 雖理想上全球獨一無二，現實中仍可能重複，但只要同一資料鏈結環境內的 MAC 位址不重覆即可正常運作。\n\n公式／規則／範例：\n▪ MAC 位址結構（6 Bytes / 48 bits）：[前 3 Bytes：IEEE 註冊廠商代號] + [後 3 Bytes：製造商流水號]，例如 0000E8977381。\n▪ 一片乙太網路卡通常只擁有一個由製造商設定的 MAC 位址。",
        "vi": "• Lịch sử chuẩn hóa và tiêu chuẩn IEEE 802.3\n– Phát triển đầu tiên năm 1973 bởi Xerox, sau đó liên minh DIX (DEC, Intel, Xerox) thúc đẩy thành chuẩn công nghiệp và chuyển giao bản quyền cho hiệp hội IEEE nhằm loại bỏ độc quyền hãng.\n– Năm 1983, ủy ban IEEE 802.3 chính thức công bố chuẩn 802.3 CSMA/CD, đặt nền móng cho Ethernet phổ biến toàn cầu; chuẩn này bao gồm cả tầng vật lý và tầng liên kết dữ liệu.\n• Hai lớp con của tầng liên kết: LLC và MAC\n– Lớp con điều khiển liên kết logic (Logical Link Control, LLC): phụ trách kiểm tra lỗi, đóng khung dữ liệu và các tác vụ điều khiển liên kết.\n– Lớp con điều khiển truy nhập môi trường (Media Access Control, MAC): chuyên trách quy chuẩn kiểm soát truy nhập môi trường (như CSMA/CD).\n• Truyền quảng bá (Broadcast) và định địa chỉ MAC (Addressing)\n– Trong Ethernet truyền thống, tín hiệu do một máy phát ra sẽ quảng bá (Broadcast) tới tất cả các máy cùng kết nối; mỗi máy phải đọc địa chỉ đích trong Header khung để quyết định giữ lại xử lý hay hủy bỏ.\n– Mỗi card mạng Ethernet khi xuất xưởng được nhà sản xuất gán sẵn một địa chỉ MAC (6 Bytes): 3 Bytes đầu là mã nhà sản xuất đăng ký thống nhất với IEEE, 3 Bytes sau là số sê-ri do nhà sản xuất tự cấp.\n– Về lý thuyết MAC là duy nhất toàn cầu; trong thực tế dù có thể trùng nhưng miễn không trùng trong cùng một miền liên kết dữ liệu thì mạng vẫn hoạt động bình thường.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Cấu trúc địa chỉ MAC (6 Bytes / 48 bits): [3 Bytes đầu: Mã nhà sản xuất đăng ký với IEEE] + [3 Bytes sau: Số thứ tự của hãng], ví dụ 0000E8977381.\n▪ Mỗi card mạng (NIC) thường chỉ có một địa chỉ MAC duy nhất do nhà sản xuất gắn sẵn."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "鏈結層子層",
              "英文全稱",
              "主要職責"
            ],
            "rows": [
              [
                "LLC 子層",
                "Logical Link Control (邏輯鏈結控制層)",
                "切割訊框、錯誤檢查等邏輯鏈結控制"
              ],
              [
                "MAC 子層",
                "Media Access Control (媒介存取控制層)",
                "制訂媒介存取控制方法（CSMA/CD）與定址存取"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Lớp con tầng liên kết",
              "Tên đầy đủ tiếng Anh",
              "Chức năng chính"
            ],
            "rows": [
              [
                "Lớp con LLC",
                "Logical Link Control",
                "Đóng khung dữ liệu (Framing), kiểm tra lỗi và điều khiển liên kết"
              ],
              [
                "Lớp con MAC",
                "Media Access Control",
                "Quy định phương pháp truy nhập môi trường (CSMA/CD) và định địa chỉ vật lý"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch03-c06",
      "no": 6,
      "title": {
        "zh": "乙太網路訊框格式、IFG 與交換式乙太網路 (Ethernet Frame, IFG & Switched Ethernet)",
        "vi": "Cấu trúc khung Ethernet, khoảng cách IFG và mạng Ethernet chuyển mạch (Ethernet Frame, IFG & Switched Ethernet)"
      },
      "definition": {
        "zh": "IEEE 802.3 乙太網路訊框由前置訊號、SFD 旗標、來源與目的 MAC 位址、類型/長度、46–1500 位元組資料與 4 位元組 CRC 組成；訊框間須保留 96 Bit Time 的 IFG，而交換器的普及使 CSMA/CD 走入歷史。",
        "vi": "Khung Ethernet IEEE 802.3 gồm Preamble, cờ SFD, địa chỉ MAC nguồn/đích, trường loại/độ dài, phần dữ liệu (Payload) 46–1500 bytes và mã kiểm tra CRC 4 bytes; giữa các khung phải chừa khoảng trống IFG bằng 96 Bit Time, và sự phổ biến của Switch đã đưa CSMA/CD vào lịch sử."
      },
      "why": {
        "zh": "接收端在實體層接收曼徹斯特編碼訊號前必須先完成時脈同步並定位訊框起點；同時，受限於早期網路卡記憶體成本（限制最大資料 1500 Bytes）與距離碰撞偵測時間需求（限制最小資料 46 Bytes），才訂出嚴格的訊框長度上下限與訊框間隔（IFG）。",
        "vi": "Bên nhận cần chuỗi bit đồng bộ hóa nhịp xung cho mã hóa Manchester trước khi đọc khung; đồng thời do giá bộ nhớ thập niên đầu đắt đỏ nên giới hạn Payload tối đa 1500 bytes, còn yêu cầu phải phát hiện kịp tín hiệu nghẽn từ đầu dây bên kia trước khi phát xong khung buộc Payload tối thiểu phải đạt 46 bytes (tổng khung ít nhất 64 bytes)."
      },
      "content": {
        "zh": "• 乙太網路訊框欄位結構\n– 前置訊號（Preamble，7 Bytes）：連續 7 個 10101010，搭配曼徹斯特編碼每 bit 都有高低電位切換的特性，讓接收端進行時脈同步。\n– SFD（Start Frame Delimiter，1 Byte）：固定值 10101011，接收端看到最後兩個連續的「11」即知道下一個位元起為訊框內容。\n– 目的位址（6 Bytes）、來源位址（6 Bytes）與類型/長度（2 Bytes）：共 14 Bytes 表頭（不含 Preamble 與 SFD）。\n– 資料（Payload，46–1500 Bytes）與 CRC 檢核碼（4 Bytes）：CRC 為 32 位元檢核碼用於驗證訊框內容是否出錯。\n• 最小與最大訊框長度限制及 IFG\n– 最大資料長度 1500 Bytes：源於乙太網路誕生年代記憶體昂貴，網路裝置無法提供過大暫存區。\n– 最小資料長度 46 Bytes（含表頭與 CRC 共 64 Bytes）：確保最遠距離兩端發生碰撞時，壅塞訊號能在整個訊框送出完畢前傳回發送端，避免發送端誤以為無碰撞。\n– IFG（Interframe Gap，訊框間隔）：偵測媒介空檔並維持傳送間隔的時間長度，乙太網路定義為 96 Bit Time（於 10 Mbps 下為 9.6 微秒 μs），其中 1 Bit Time 為傳送 1 個位元所需的時間。\n• 交換式乙太網路 (Switched Ethernet) 的變革\n– 現代星狀乙太網路改以交換器（Switch）為中心，交換器會依據訊框目的 MAC 位址僅將資料轉送至對應連接埠，不再廣播訊號。\n– 每個連接埠形成各自獨立的碰撞領域；當每個連接埠只接一台裝置時，碰撞領域中僅有單一裝置可隨時發送與接收，因此不再需要 CSMA/CD。\n\n公式／規則／範例：\n▪ 乙太網路訊框總長度（不含 8 Bytes Preamble+SFD）= 6（目的）+ 6（來源）+ 2（類型/長度）+ 46~1500（資料）+ 4（CRC）= 64 ~ 1518 Bytes。\n▪ IFG = 96 Bit Time；於 10 Mbps（10^7 bps）下，1 Bit Time = 0.1 μs，故 IFG = 96 × 0.1 μs = 9.6 μs。",
        "vi": "• Các trường trong khung Ethernet (Ethernet Frame)\n– Tín hiệu mở đầu (Preamble, 7 Bytes): gồm 7 byte 10101010 liên tiếp; nhờ mã hóa Manchester luôn chuyển mức điện áp ở mỗi bit nên giúp bên nhận đồng bộ xung nhịp.\n– Cờ SFD (Start Frame Delimiter, 1 Byte): giá trị cố định 10101011; khi thấy hai bit '11' cuối cùng, bên nhận biết bit kế tiếp là phần đầu nội dung khung.\n– Địa chỉ đích (6 Bytes), Địa chỉ nguồn (6 Bytes) và Loại/Độ dài (2 Bytes): tạo thành phần đầu chuẩn 14 Bytes (không tính Preamble và SFD).\n– Dữ liệu (Payload, 46–1500 Bytes) và Mã kiểm tra CRC (4 Bytes): dùng mã CRC 32-bit ở cuối khung để kiểm tra toàn vẹn dữ liệu.\n• Giới hạn kích thước khung và khoảng cách giữa các khung (IFG)\n– Payload tối đa 1500 Bytes: do thời kỳ đầu Ethernet ra đời bộ nhớ rất đắt, thiết bị mạng không có bộ đệm lớn.\n– Payload tối thiểu 46 Bytes (tổng khung không dưới 64 Bytes): bảo đảm với tốc độ và chiều dài cáp tối đa, bên gửi vẫn nhận kịp tín hiệu nghẽn (Jam Signal) trước khi gửi hết bit cuối cùng của khung.\n– IFG (Interframe Gap): khoảng thời gian trống bắt buộc giữa hai khung liên tiếp để tránh máy khác chen ngang nhầm, được quy định là 96 Bit Time (tương đương 9,6 μs ở tốc độ 10 Mbps), với 1 Bit Time là thời gian truyền 1 bit.\n• Ethernet chuyển mạch (Switched Ethernet) thay thế CSMA/CD\n– Ethernet hiện đại dùng bộ chuyển mạch (Switch) làm trung tâm hình sao, chuyển khung thẳng tới đúng cổng chứa MAC đích thay vì quảng bá ra mọi cổng.\n– Mỗi cổng của Switch là một miền xung đột (Collision Domain) độc lập; khi mỗi cổng chỉ nối một máy tính, miền xung đột chỉ có một thiết bị nên có thể gửi và nhận bất kỳ lúc nào mà không cần CSMA/CD.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Tổng độ dài khung Ethernet chuẩn (không tính 8 Bytes Preamble + SFD) = 6 (Đích) + 6 (Nguồn) + 2 (Loại/Độ dài) + 46~1500 (Payload) + 4 (CRC) = 64 ~ 1518 Bytes.\n▪ IFG = 96 Bit Time; ở tốc độ 10 Mbps (10^7 bps), 1 Bit Time = 0,1 μs → IFG = 96 × 0,1 μs = 9,6 μs."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "訊框欄位",
              "長度 (Bytes)",
              "主要功用"
            ],
            "rows": [
              [
                "前置訊號 (Preamble)",
                "7",
                "7 個 10101010，協助接收端透過曼徹斯特編碼進行同步"
              ],
              [
                "SFD 旗標",
                "1",
                "值為 10101011，以結尾的 11 標註訊框正式開頭"
              ],
              [
                "目的 / 來源位址",
                "6 + 6",
                "記錄接收端與發送端的 MAC 位址（定址）"
              ],
              [
                "類型 / 長度",
                "2",
                "標示上層協定類型或資料長度"
              ],
              [
                "資料 (Payload)",
                "46 ~ 1500",
                "承載上層資料；下限 46 Bytes 確保總長至少 64 Bytes 以偵測碰撞"
              ],
              [
                "CRC 檢核碼",
                "4",
                "32 位元循環冗餘檢查碼，確認訊框內容是否有誤"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Trường trong khung Ethernet",
              "Độ dài (Bytes)",
              "Chức năng chính"
            ],
            "rows": [
              [
                "Preamble (Tín hiệu mở đầu)",
                "7",
                "7 byte 10101010 giúp bên nhận đồng bộ thông qua mã hóa Manchester"
              ],
              [
                "SFD (Start Frame Delimiter)",
                "1",
                "Giá trị 10101011, cặp bit 11 cuối cùng báo hiệu bắt đầu khung"
              ],
              [
                "Địa chỉ đích / Địa chỉ nguồn",
                "6 + 6",
                "Ghi địa chỉ MAC của bên nhận và bên gửi (Addressing)"
              ],
              [
                "Loại / Độ dài (Type/Length)",
                "2",
                "Xác định giao thức tầng trên hoặc độ dài dữ liệu"
              ],
              [
                "Dữ liệu (Payload)",
                "46 ~ 1500",
                "Chứa dữ liệu truyền tải; tối thiểu 46 Bytes để khung đạt ít nhất 64 Bytes phục vụ dò xung đột"
              ],
              [
                "Mã kiểm tra CRC",
                "4",
                "Mã kiểm tra dư vòng 32-bit phát hiện lỗi nội dung khung"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch03-c07",
      "no": 7,
      "title": {
        "zh": "乙太網路的世代演進與規格比較 (Ethernet Evolution: 10M to 100G)",
        "vi": "Sự tiến hóa của Ethernet qua các thế hệ (Ethernet Evolution: 10M to 100G)"
      },
      "definition": {
        "zh": "乙太網路從早期的 10 Mbps（802.3）演進至 100 Mbps（Fast Ethernet）、1 Gbps（Gigabit Ethernet）、10 Gbps（802.3ae）乃至 40/100 Gbps（802.3ba-2010），頻寬大幅提升的同時仍維持封包格式相容性，並逐步淘汰匯流排與半雙工模式。",
        "vi": "Ethernet đã phát triển liên tục từ 10 Mbps (802.3) lên 100 Mbps (Fast Ethernet), 1 Gbps (Gigabit Ethernet), 10 Gbps (802.3ae) và 40/100 Gbps (802.3ba-2010), nâng cao băng thông vượt bậc nhưng vẫn giữ tương thích định dạng khung và chuyển dần sang mô hình Switch song công toàn phần (Full Duplex)."
      },
      "why": {
        "zh": "隨著多媒體與大型資料傳輸需求激增，10 Mbps 共享頻寬已不敷使用；但在提升傳輸速率時，傳送相同 64-byte 最小訊框的時間會變短，若不縮短連線距離或改採交換器全雙工模式，遠端碰撞訊號將無法及時回傳。各世代標準便在相容既有訊框與突破距離/速率限制之間演化。",
        "vi": "Nhu cầu dữ liệu ngày càng lớn khiến mạng 10 Mbps quá tải. Tuy nhiên khi tăng tốc độ truyền lên 10 lần mà giữ nguyên kích thước khung tối thiểu 64 bytes thì thời gian phát khung ngắn đi 10 lần trong khi tốc độ lan truyền tín hiệu trên dây không đổi, buộc các thế hệ sau phải bỏ kiến trúc Bus, rút ngắn chiều dài cáp hoặc bỏ CSMA/CD bằng Switch và Full Duplex."
      },
      "content": {
        "zh": "• 乙太網路命名規則與 10 Mbps 規格\n– 命名格式為「XBaseY」：X 表頻寬（Mbps）、Base 表基頻傳輸（Baseband）、Y 若為數字則表最大傳輸距離（單位 100 公尺），若為字母則表傳輸媒介（如 T 表雙絞線、F 表光纖）。\n– 10 Mbps 包含 10Base5（RG-11 粗同軸電纜，匯流排 500m）、10Base2（RG-58 A/U 細同軸電纜，匯流排 185m）、10BaseT（Cat 3 雙絞線，星狀 100m，RJ-45）與 10BaseF（光纖，星狀 2000m，ST 接頭）。\n– 使用中繼器可延伸銅線總距離（如 10Base5 延至 2500m），但 10BaseF 光纖延伸後最大範圍反而從 2000m 縮為 500m。\n• 100 Mbps 快速乙太網路 (Fast Ethernet)\n– 1995 年 IEEE 發表 100BaseTX（Cat 5 雙絞線 100m）、100BaseT4（Cat 3~5 雙絞線 100m）、100BaseFX（光纖 2/10 公里）；1997 年追加 100BaseT2（Cat 3 雙絞線 100m），其中以 100BaseTX 最普遍。\n– 為與 10 Mbps 相容並保留 64 Bytes 最小訊框長度，因傳輸時間縮短但訊號速度不變，100 Mbps 完全捨棄匯流排拓樸，全面改採星狀網路並縮短單一連線距離（雙絞線 100m），使 CSMA/CD 仍能運作。\n– 提供自動協商（Auto Negotiation）功能，讓不同速率裝置自動協調適當的傳輸速率。\n• 1 Gbps (Gigabit Ethernet) 與 10 Gbps (802.3ae)\n– 1998 年公布 802.3z（1000BaseSX 光纖 275/550m、1000BaseLX 光纖 550/5000m、1000BaseCX 特殊同軸電纜 25m），1999 年追加 802.3ab（1000BaseT，Cat 5e 或 Cat 6 雙絞線 100m，目前市場主流）。\n– Gigabit 乙太網路主要以交換器建立星狀網路，不再需要 CSMA/CD（若用集線器則僅能半雙工，現已淘汰）。\n– 2002 年 6 月通過 802.3ae 10GbE（10 Gbps）：全面改用光纖（單模最遠 40 公里、多模 300 公尺），實體層分 LAN PHY（採用 WDM 分波長多工以 4 束各 2.5 Gbps 雷射光合成 10 Gbps）與 WAN PHY（定義 WIS 子層以相容 SONET），保留原本封包長度格式且「只支援全雙工（Full Duplex）」。\n• 40Gb / 100Gb 乙太網路 (802.3ba-2010) 與後續發展\n– IEEE 802.3 成立 HSSG 研究小組並於 2010 年發表 802.3ba-2010 標準，同時定義 40Gb（4 種規格，距離涵蓋短距離公尺級至 100m、10km）與 100Gb（4 種規格：7m、100m、10km、40km）共 8 種規格。\n– 同樣保留傳統乙太網路封包格式且只支援全雙工；後續更發展出 200Gb、400Gb 及展望 1Tb/1.6Tb 骨幹網路。\n\n公式／規則／範例：\n▪ 命名規則範例：10Base5 = 10 Mbps + 基頻（Baseband）+ 最大區段 5 × 100 = 500 公尺；10BaseT = 10 Mbps + 基頻 + 雙絞線（Twisted Pair）。\n▪ 10GbE LAN PHY 速率計算：單條光纖內以 WDM 同時傳輸 4 束不同波長雷射光 × 每束 2.5 Gbps = 10 Gbps。",
        "vi": "• Quy tắc đặt tên và chuẩn Ethernet 10 Mbps\n– Quy tắc đặt tên 'XBaseY': X là băng thông (Mbps), Base là truyền băng tần gốc (Baseband), Y nếu là số thì chỉ khoảng cách tối đa (đơn vị 100 m), nếu là chữ thì chỉ môi trường truyền (như T là cáp xoắn đôi, F là cáp quang).\n– 10 Mbps gồm: 10Base5 (cáp đồng trục dày RG-11, Bus 500m), 10Base2 (cáp đồng trục mảnh RG-58 A/U, Bus 185m), 10BaseT (cáp xoắn đôi Cat 3, Star 100m, đầu nối RJ-45) và 10BaseF (cáp quang, Star 2000m, đầu nối ST).\n– Dùng Repeater giúp mở rộng tổng phạm vi cáp đồng (như 10Base5 lên 2500m), nhưng riêng cáp quang 10BaseF khi nối mở rộng lại giảm phạm vi tối đa từ 2000m xuống 500m.\n• Ethernet tốc độ cao 100 Mbps (Fast Ethernet)\n– Năm 1995 IEEE công bố 100BaseTX (Cat 5, 100m), 100BaseT4 (Cat 3~5, 100m), 100BaseFX (cáp quang, 2/10 km); năm 1997 bổ sung 100BaseT2 (Cat 3, 100m), trong đó 100BaseTX là phổ biến nhất.\n– Để tương thích 10 Mbps và giữ khung tối thiểu 64 bytes cho CSMA/CD hoạt động đúng dù tốc độ phát nhanh hơn, Fast Ethernet loại bỏ hoàn toàn mô hình Bus, chuyển sang hình sao (Star) và rút ngắn chiều dài đoạn cáp tối đa (100m với cáp xoắn đôi).\n– Hỗ trợ tính năng tự động thương lượng (Auto Negotiation) giúp các thiết bị khác tốc độ tự thỏa thuận tốc độ truyền phù hợp.\n• Gigabit Ethernet (1 Gbps) và 10 Gigabit Ethernet (802.3ae)\n– Năm 1998 công bố 802.3z (1000BaseSX quang 275/550m, 1000BaseLX quang 550/5000m, 1000BaseCX đồng trục đặc biệt 25m); năm 1999 thêm 802.3ab (1000BaseT dùng Cat 5e/Cat 6 dài 100m, hiện là chuẩn chủ đạo trên thị trường).\n– Gigabit Ethernet chủ yếu dùng Switch lập mạng hình sao, không cần CSMA/CD (nếu dùng Hub chỉ chạy bán song công Half Duplex nên thực tế không dùng).\n– Tháng 6/2002 thông qua 802.3ae 10GbE (10 Gbps): chỉ dùng cáp quang (đơn mode tối đa 40 km, đa mode 300 m), chia tầng vật lý thành LAN PHY (dùng WDM ghép 4 tia laser × 2,5 Gbps = 10 Gbps) và WAN PHY (có lớp con WIS tương thích SONET), giữ nguyên định dạng gói tin cũ và chỉ hỗ trợ song công toàn phần (Full Duplex).\n• Ethernet 40Gb / 100Gb (802.3ba-2010) và các chuẩn mới\n– Nhóm HSSG của IEEE 802.3 cho ra mắt chuẩn 802.3ba-2010 vào năm 2010, định nghĩa đồng thời 8 đặc tả cho hai mức tốc độ 40Gb (4 chuẩn, từ tầm ngắn vài mét đến 100m, 10km) và 100Gb (4 chuẩn: 7m, 100m, 10km, 40km).\n– Tiếp tục giữ nguyên định dạng khung truyền thống và chỉ chạy Full Duplex; sau năm 2010 còn tiến lên 200Gb, 400Gb và hướng tới mạng trục 1Tb/1.6Tb.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Ví dụ quy tắc đặt tên: 10Base5 = 10 Mbps + Baseband + 5 × 100 = 500 m; 10BaseT = 10 Mbps + Baseband + cáp xoắn đôi (Twisted Pair).\n▪ Cách đạt 10 Gbps ở 10GbE LAN PHY: dùng ghép kênh phân chia theo bước sóng (WDM) truyền 4 tia laser khác bước sóng trên 1 sợi quang × 2,5 Gbps/tia = 10 Gbps."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "世代與標準",
              "代表規格與線材/接頭",
              "區段最大長度",
              "拓樸與雙工/存取特色"
            ],
            "rows": [
              [
                "10 Mbps (802.3)",
                "10Base5 (RG-11/DB15)、10Base2 (RG-58 A/U/BNC)、10BaseT (Cat 3/RJ-45)、10BaseF (光纖/ST)",
                "500m / 185m / 100m / 2000m",
                "匯流排或星狀，採 CSMA/CD 半雙工（節點上限 100/30/1024/2或33）"
              ],
              [
                "100 Mbps Fast Ethernet",
                "100BaseTX (Cat 5/RJ-45)、100BaseT4 (Cat 3~5/RJ-45)、100BaseFX (光纖/ST,MIC,SC)、100BaseT2 (Cat 3/RJ-45)",
                "100m（雙絞線）/ 2或10公里（光纖）",
                "全面改採星狀網路以縮短距離支援 CSMA/CD，具自動協商功能"
              ],
              [
                "1 Gbps (802.3z / 802.3ab)",
                "1000BaseSX (光纖/SC)、1000BaseLX (光纖/SC)、1000BaseCX (特殊同軸/DB9)、1000BaseT (Cat 5e或6/RJ-45)",
                "275/550m、550/5000m、25m、100m",
                "以交換器為主之星狀網路，無需 CSMA/CD（1000BaseT 為市場主流）"
              ],
              [
                "10 Gbps (802.3ae)",
                "僅光纖（單模光纖、多模光纖）；分 LAN PHY (WDM) 與 WAN PHY (WIS/SONET)",
                "單模 40 公里 / 多模 300 公尺",
                "保留傳統訊框格式，只支援全雙工"
              ],
              [
                "40Gb / 100Gb (802.3ba-2010)",
                "定義 40Gb（4 種）與 100Gb（4 種）共 8 種應用規格",
                "40Gb 最遠 10km；100Gb 涵蓋 7m、100m、10km、40km",
                "保留傳統訊框格式，只支援全雙工"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Thế hệ & Chuẩn",
              "Đặc tả tiêu biểu & Cáp / Đầu nối",
              "Độ dài đoạn tối đa",
              "Mô hình & Đặc điểm truyền dẫn"
            ],
            "rows": [
              [
                "10 Mbps (802.3)",
                "10Base5 (RG-11/DB15), 10Base2 (RG-58 A/U/BNC), 10BaseT (Cat 3/RJ-45), 10BaseF (Quang/ST)",
                "500m / 185m / 100m / 2000m",
                "Bus hoặc Star, dùng CSMA/CD bán song công (tối đa 100/30/1024/2 hoặc 33 nút)"
              ],
              [
                "100 Mbps Fast Ethernet",
                "100BaseTX (Cat 5/RJ-45), 100BaseT4 (Cat 3~5/RJ-45), 100BaseFX (Quang/ST,MIC,SC), 100BaseT2 (Cat 3/RJ-45)",
                "100m (xoắn đôi) / 2 hoặc 10 km (quang)",
                "Chuyển hoàn toàn sang Star để rút ngắn khoảng cách giữ CSMA/CD, có Auto Negotiation"
              ],
              [
                "1 Gbps (802.3z / 802.3ab)",
                "1000BaseSX (Quang/SC), 1000BaseLX (Quang/SC), 1000BaseCX (Đồng trục đặc biệt/DB9), 1000BaseT (Cat 5e hoặc 6/RJ-45)",
                "275/550m, 550/5000m, 25m, 100m",
                "Mạng Star dùng Switch, không cần CSMA/CD (1000BaseT là chuẩn chủ lực)"
              ],
              [
                "10 Gbps (802.3ae)",
                "Chỉ dùng cáp quang (đơn mode, đa mode); chia LAN PHY (WDM) và WAN PHY (WIS/SONET)",
                "Đơn mode 40 km / Đa mode 300 m",
                "Giữ nguyên cấu trúc khung cũ, chỉ hỗ trợ Full Duplex"
              ],
              [
                "40Gb / 100Gb (802.3ba-2010)",
                "Định nghĩa 40Gb (4 chuẩn) và 100Gb (4 chuẩn) – tổng cộng 8 đặc tả",
                "40Gb tới 10 km; 100Gb gồm 7m, 100m, 10km, 40km",
                "Giữ nguyên cấu trúc khung cũ, chỉ hỗ trợ Full Duplex"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch03-c08",
      "no": 8,
      "title": {
        "zh": "虛擬區域網路 (VLAN) 與 IEEE 802.1Q 標準 (Virtual LAN & 802.1Q)",
        "vi": "Mạng cục bộ ảo (VLAN) và chuẩn IEEE 802.1Q (Virtual LAN & 802.1Q)"
      },
      "definition": {
        "zh": "VLAN（Virtual LAN，虛擬區域網路）是交換式技術的進階應用，透過為連接埠、MAC 位址或高層屬性賦予 VLAN ID（識別碼），在邏輯上將單一或多個交換器切分為彼此隔離的虛擬群組。",
        "vi": "VLAN (Virtual LAN, mạng cục bộ ảo) là ứng dụng nâng cao của công nghệ chuyển mạch, gán mã nhận dạng VLAN ID cho cổng kết nối, địa chỉ MAC hoặc thuộc tính tầng trên nhằm phân chia một hoặc nhiều Switch thành các nhóm logic cô lập nhau."
      },
      "why": {
        "zh": "傳統交換器僅能讓連接埠兩兩互傳且所有裝置仍處於同一個廣播領域，當組織規模擴大或部門橫跨不同樓層時，廣播封包會造成嚴重干擾，且實體佈線難以因應人員調動與權限隔離需求。為克服實體拓樸限制並確保跨廠牌交換器互通，IEEE 制訂了 802.1Q 標準。",
        "vi": "Switch truyền thống chỉ cho phép truyền giữa từng cặp cổng nhưng mọi thiết bị vẫn nằm chung một miền quảng bá (Broadcast Domain); khi mạng lớn hoặc nhân sự ngồi rải rác nhiều tầng lầu, gói tin quảng bá gây nhiễu nặng và khó phân quyền bảo mật theo phòng ban. Vì vậy cần VLAN cùng chuẩn IEEE 802.1Q để phân nhóm logic linh hoạt và tương thích đa hãng."
      },
      "content": {
        "zh": "• VLAN 的三大核心功能\n– 隔離廣播封包：賦予交換器連接埠不同的 VLAN ID，廣播封包只會在相同 VLAN ID 的群組內傳送，不同群組不會收到，減少不必要干擾（亦可用網卡 MAC 位址或 IP 位址設定）。\n– 突破實體位置限制，便於管理：無論電腦實體位於哪一棟或哪一樓層，只要屬於相同 VLAN ID 就歸為同一群組，大幅簡化硬體配置與管理。\n– 限制存取，提高安全性：可將交換器分割為不同群組並限制彼此存取權限（例如設定 A 群組無法存取 B 群組，但 C 群組可存取 B 群組）。\n• IEEE 802.1Q 標準與各層實作方式\n– 早期各廠牌交換器的 VLAN 採用私有技術導致無法相容，IEEE 因此提出 802.1Q 標準，只要設備符合此標準即可跨廠牌進行 VLAN 互連。\n– VLAN 本質上針對實體層與鏈結層發展：依交換器連接埠編號設定屬「實體層」實作，依 MAC 位址設定屬「鏈結層」實作。\n– 部分廠商另研發第 3 層以上技術（如依封包類型、IP 位址或 TCP 連接埠分割 VLAN），但屬各廠自研，不同廠牌間不一定相容。\n• 補充：家庭用區域網路替代技術的消長\n– 過去曾有廠商為簡化家庭佈線推出電話線網路 HomePNA 與市電迴路 HomePlug 等技術，但因價格較高未能普及，且在無線網路興起後幾乎全數退出市場。\n\n公式／規則／範例：\n▪ VLAN 並非用來「提升實體傳輸速率」，其核心價值在於隔離廣播、突破實體位置限制與提高存取安全性。\n▪ 跨廠牌交換器 VLAN 互通標準 = IEEE 802.1Q。",
        "vi": "• Ba chức năng chính của VLAN\n– Cô lập gói tin quảng bá (Broadcast): gán VLAN ID cho các cổng trên Switch (hoặc dựa theo địa chỉ MAC, địa chỉ IP), gói quảng bá chỉ lan truyền trong các cổng cùng VLAN ID, giúp giảm nhiễu không cần thiết.\n– Vượt qua giới hạn vị trí vật lý, dễ quản lý: bất kể máy tính đặt ở tầng nào, hễ cùng VLAN ID là thuộc cùng một nhóm, thuận tiện bố trí và quản trị thiết bị.\n– Giới hạn truy cập, nâng cao bảo mật: chia Switch thành nhiều nhóm và thiết lập quyền truy cập giữa các nhóm (ví dụ: nhóm A không được truy cập nhóm B, nhưng nhóm C được truy cập nhóm B).\n• Chuẩn IEEE 802.1Q và các tầng triển khai VLAN\n– Trước đây mỗi hãng dùng kỹ thuật VLAN riêng nên không tương thích; IEEE đã ban hành chuẩn 802.1Q để các Switch khác hãng vẫn kết nối VLAN với nhau được.\n– VLAN vốn phát triển cho tầng vật lý và tầng liên kết: gán VLAN ID theo số hiệu cổng Switch là triển khai ở tầng vật lý (Layer 1), còn theo địa chỉ MAC là triển khai ở tầng liên kết dữ liệu (Layer 2).\n– Một số hãng tự phát triển VLAN ở tầng 3 trở lên (dựa trên loại gói tin, địa chỉ IP, cổng TCP), nhưng vì là công nghệ riêng nên các hãng khác nhau chưa chắc tương thích.\n• Mở rộng: Công nghệ mạng cục bộ gia đình trước đây\n– Từng có các giải pháp tận dụng dây điện thoại (HomePNA) hoặc đường điện dân dụng (HomePlug) để giảm đi dây trong nhà, nhưng do giá cao nên không phổ biến và gần như rút khỏi thị trường khi mạng không dây (Wireless LAN) bùng nổ.\n\nCông thức / Quy tắc / Ví dụ:\n▪ VLAN KHÔNG làm 'tăng tốc độ truyền dẫn vật lý' (Transmission Rate); lợi ích cốt lõi của VLAN là cô lập quảng bá, vượt giới hạn vị trí vật lý và tăng bảo mật truy cập.\n▪ Chuẩn IEEE đảm bảo liên thông VLAN giữa các Switch khác hãng = IEEE 802.1Q."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "VLAN 分群依據",
              "對應 OSI 網路層級",
              "跨廠牌相容性"
            ],
            "rows": [
              [
                "交換器連接埠編號 (Port-based)",
                "第 1 層（實體層實作）",
                "符合 IEEE 802.1Q 可互通"
              ],
              [
                "網路卡 MAC 位址 (MAC-based)",
                "第 2 層（鏈結層實作）",
                "符合 IEEE 802.1Q 可互通"
              ],
              [
                "封包類型、IP 位址、TCP 連接埠",
                "第 3 層以上（廠商各自研發）",
                "不同廠牌間不一定能相容"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí phân nhóm VLAN",
              "Tầng OSI tương ứng",
              "Khả năng tương thích đa hãng"
            ],
            "rows": [
              [
                "Theo số hiệu cổng Switch (Port-based)",
                "Tầng 1 (Tầng vật lý – Physical Layer)",
                "Tương thích nếu hỗ trợ IEEE 802.1Q"
              ],
              [
                "Theo địa chỉ MAC của card mạng (MAC-based)",
                "Tầng 2 (Tầng liên kết dữ liệu – Data Link Layer)",
                "Tương thích nếu hỗ trợ IEEE 802.1Q"
              ],
              [
                "Theo loại gói tin, địa chỉ IP, cổng TCP",
                "Tầng 3 trở lên (do từng hãng tự phát triển)",
                "Không đảm bảo tương thích giữa các hãng khác nhau"
              ]
            ]
          }
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "net-ch03-q001",
      "chapter": "ch03",
      "no": 1,
      "question": {
        "zh": "大多數家庭使用何種裝置來架設星狀乙太網路？",
        "vi": "大多數家庭使用何種裝置來架設星狀乙太網路？"
      },
      "options": [
        {
          "key": "A",
          "zh": "交換器",
          "vi": "交換器"
        },
        {
          "key": "B",
          "zh": "放大器",
          "vi": "放大器"
        },
        {
          "key": "C",
          "zh": "調變器",
          "vi": "調變器"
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
          "zh": "Trong mạng Ethernet hình sao (Star Topology) hiện đại tại gia đình hoặc văn phòng, thiết bị trung tâm phổ biến nhất là bộ chuyển mạch (Switch / 交換器), giúp kết nối các máy tính, cô lập miền xung đột ở từng cổng và đã gần như thay thế hoàn toàn Hub.",
          "vi": "Trong mạng Ethernet hình sao (Star Topology) hiện đại tại gia đình hoặc văn phòng, thiết bị trung tâm phổ biến nhất là bộ chuyển mạch (Switch / 交換器), giúp kết nối các máy tính, cô lập miền xung đột ở từng cổng và đã gần như thay thế hoàn toàn Hub."
        },
        "B": {
          "zh": "Bộ放大器 (Amplifier) là thiết bị tầng vật lý chỉ khuếch đại tín hiệu tương tự (Analog), không có chức năng chuyển mạch hay kết nối mạng sao Ethernet.",
          "vi": "Bộ放大器 (Amplifier) là thiết bị tầng vật lý chỉ khuếch đại tín hiệu tương tự (Analog), không có chức năng chuyển mạch hay kết nối mạng sao Ethernet."
        },
        "C": {
          "zh": "Bộ調變器 (Modulator) dùng để biến đổi tín hiệu số sang tín hiệu tương tự theo sóng mang, không phải thiết bị trung tâm để nối các thiết bị thành mạng sao Ethernet.",
          "vi": "Bộ調變器 (Modulator) dùng để biến đổi tín hiệu số sang tín hiệu tương tự theo sóng mang, không phải thiết bị trung tâm để nối các thiết bị thành mạng sao Ethernet."
        },
        "D": {
          "zh": "Bộ中繼器 (Repeater) chỉ khuếch đại và truyền thẳng tín hiệu ở tầng vật lý giữa hai đoạn cáp, làm mở rộng miền xung đột chứ không dùng làm thiết bị chuyển mạch trung tâm cho mạng sao gia đình hiện nay.",
          "vi": "Bộ中繼器 (Repeater) chỉ khuếch đại và truyền thẳng tín hiệu ở tầng vật lý giữa hai đoạn cáp, làm mở rộng miền xung đột chứ không dùng làm thiết bị chuyển mạch trung tâm cho mạng sao gia đình hiện nay."
        }
      },
      "tip": {
        "zh": "Mạng sao (Star) hiện đại dùng Switch (交換器); Router gia đình cũng thường tích hợp sẵn Switch nhiều cổng LAN.",
        "vi": "Mạng sao (Star) hiện đại dùng Switch (交換器); Router gia đình cũng thường tích hợp sẵn Switch nhiều cổng LAN."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 6: Ethernet chuyển mạch (Switched Ethernet) & Khái niệm 7: 1000BaseT dùng Switch lập mạng hình sao.",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 6: Ethernet chuyển mạch (Switched Ethernet) & Khái niệm 7: 1000BaseT dùng Switch lập mạng hình sao."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q002",
      "chapter": "ch03",
      "no": 2,
      "question": {
        "zh": "若考慮到成本及施工簡易，家庭有線網路適合使用何種媒介？",
        "vi": "若考慮到成本及施工簡易，家庭有線網路適合使用何種媒介？"
      },
      "options": [
        {
          "key": "A",
          "zh": "玻璃纖維光纖",
          "vi": "玻璃纖維光纖"
        },
        {
          "key": "B",
          "zh": "電力線",
          "vi": "電力線"
        },
        {
          "key": "C",
          "zh": "雙絞線",
          "vi": "雙絞線"
        },
        {
          "key": "D",
          "zh": "塑膠光纖",
          "vi": "塑膠光纖"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Cáp quang sợi thủy tinh (玻璃纖維光纖) có băng thông rất cao nhưng chi phí thiết bị thu phát quang đắt đỏ và thi công hàn/bấm đầu nối phức tạp.",
          "vi": "Cáp quang sợi thủy tinh (玻璃纖維光纖) có băng thông rất cao nhưng chi phí thiết bị thu phát quang đắt đỏ và thi công hàn/bấm đầu nối phức tạp."
        },
        "B": {
          "zh": "Đường dây điện (電力線, công nghệ HomePlug) có chi phí bộ chuyển đổi cao nên không phổ biến rộng rãi và đã gần như rút khỏi thị trường.",
          "vi": "Đường dây điện (電力線, công nghệ HomePlug) có chi phí bộ chuyển đổi cao nên không phổ biến rộng rãi và đã gần như rút khỏi thị trường."
        },
        "C": {
          "zh": "Xét về giá thành rẻ và thi công bấm đầu nối RJ-45 đơn giản, cáp xoắn đôi (Twisted Pair / 雙絞線, như Cat 5e/Cat 6 hỗ trợ tới Gigabit Ethernet 1000BaseT) là môi trường truyền phù hợp nhất cho mạng có dây trong gia đình.",
          "vi": "Xét về giá thành rẻ và thi công bấm đầu nối RJ-45 đơn giản, cáp xoắn đôi (Twisted Pair / 雙絞線, như Cat 5e/Cat 6 hỗ trợ tới Gigabit Ethernet 1000BaseT) là môi trường truyền phù hợp nhất cho mạng có dây trong gia đình."
        },
        "D": {
          "zh": "Cáp quang nhựa (塑膠光纖) dù mềm hơn sợi thủy tinh nhưng vẫn cần bộ chuyển đổi quang-điện tốn kém và không phổ biến bằng cáp xoắn đôi.",
          "vi": "Cáp quang nhựa (塑膠光纖) dù mềm hơn sợi thủy tinh nhưng vẫn cần bộ chuyển đổi quang-điện tốn kém và không phổ biến bằng cáp xoắn đôi."
        }
      },
      "tip": {
        "zh": "Cứ nhắc tới LAN gia đình giá rẻ, dễ thi công (RJ-45) là chọn cáp xoắn đôi (雙絞線).",
        "vi": "Cứ nhắc tới LAN gia đình giá rẻ, dễ thi công (RJ-45) là chọn cáp xoắn đôi (雙絞線)."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 7: 1000BaseT dùng cáp xoắn đôi (Cat 5e/Cat 6) là chuẩn chủ đạo & Khái niệm 8: Ghi chú về HomePlug.",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 7: 1000BaseT dùng cáp xoắn đôi (Cat 5e/Cat 6) là chuẩn chủ đạo & Khái niệm 8: Ghi chú về HomePlug."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q003",
      "chapter": "ch03",
      "no": 3,
      "question": {
        "zh": "以光纖做為傳輸媒介的最大效益為：",
        "vi": "以光纖做為傳輸媒介的最大效益為："
      },
      "options": [
        {
          "key": "A",
          "zh": "頻寬提升",
          "vi": "頻寬提升"
        },
        {
          "key": "B",
          "zh": "成本降低",
          "vi": "成本降低"
        },
        {
          "key": "C",
          "zh": "管理方便",
          "vi": "管理方便"
        },
        {
          "key": "D",
          "zh": "施工容易",
          "vi": "施工容易"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Cáp quang (Optical Fiber / 光纖) sử dụng ánh sáng để truyền dẫn với suy hao thấp, là môi trường chủ lực cho các chuẩn tốc độ siêu cao như 10GbE, 40GbE, 100GbE và khoảng cách hàng chục km, nên lợi ích lớn nhất là nâng cao băng thông (Bandwidth / 頻寬提升).",
          "vi": "Cáp quang (Optical Fiber / 光纖) sử dụng ánh sáng để truyền dẫn với suy hao thấp, là môi trường chủ lực cho các chuẩn tốc độ siêu cao như 10GbE, 40GbE, 100GbE và khoảng cách hàng chục km, nên lợi ích lớn nhất là nâng cao băng thông (Bandwidth / 頻寬提升)."
        },
        "B": {
          "zh": "Chi phí cáp quang và thiết bị quang (Transceiver, Switch quang) cao hơn đáng kể so với cáp đồng xoắn đôi, không phải để giảm chi phí.",
          "vi": "Chi phí cáp quang và thiết bị quang (Transceiver, Switch quang) cao hơn đáng kể so với cáp đồng xoắn đôi, không phải để giảm chi phí."
        },
        "C": {
          "zh": "Quản lý mạng chủ yếu phụ thuộc vào Switch, giao thức và VLAN chứ không phải lợi thế riêng của vật liệu cáp quang.",
          "vi": "Quản lý mạng chủ yếu phụ thuộc vào Switch, giao thức và VLAN chứ không phải lợi thế riêng của vật liệu cáp quang."
        },
        "D": {
          "zh": "Cáp quang đòi hỏi kỹ thuật nối/hàn sợi chính xác và tránh bẻ gãy lõi sợi nên thi công khó hơn cáp xoắn đôi.",
          "vi": "Cáp quang đòi hỏi kỹ thuật nối/hàn sợi chính xác và tránh bẻ gãy lõi sợi nên thi công khó hơn cáp xoắn đôi."
        }
      },
      "tip": {
        "zh": "Ưu điểm số một của cáp quang: băng thông cực lớn (頻寬提升) và truyền xa.",
        "vi": "Ưu điểm số một của cáp quang: băng thông cực lớn (頻寬提升) và truyền xa."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 7: 10 Gigabit Ethernet (802.3ae) và 40Gb/100Gb Ethernet sử dụng cáp quang.",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 7: 10 Gigabit Ethernet (802.3ae) và 40Gb/100Gb Ethernet sử dụng cáp quang."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q004",
      "chapter": "ch03",
      "no": 4,
      "question": {
        "zh": "乙太網路的訊框長度不能少於多少 Byte？",
        "vi": "乙太網路的訊框長度不能少於多少 Byte？"
      },
      "options": [
        {
          "key": "A",
          "zh": "32 Bytes",
          "vi": "32 Bytes"
        },
        {
          "key": "B",
          "zh": "64 Bytes",
          "vi": "64 Bytes"
        },
        {
          "key": "C",
          "zh": "16 Bytes",
          "vi": "16 Bytes"
        },
        {
          "key": "D",
          "zh": "128 Bytes",
          "vi": "128 Bytes"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "32 Bytes nhỏ hơn giới hạn tối thiểu 64 Bytes; với tốc độ 10 Mbps và độ dài cáp chuẩn, khung 32 Bytes có thể gửi xong trước khi Jam Signal quay về tới nơi.",
          "vi": "32 Bytes nhỏ hơn giới hạn tối thiểu 64 Bytes; với tốc độ 10 Mbps và độ dài cáp chuẩn, khung 32 Bytes có thể gửi xong trước khi Jam Signal quay về tới nơi."
        },
        "B": {
          "zh": "Theo mục 3-2-1, Ethernet quy định phần dữ liệu (Payload) tối thiểu 46 Bytes; cộng thêm phần đầu 14 Bytes (6 Bytes đích + 6 Bytes nguồn + 2 Bytes loại/độ dài) và 4 Bytes CRC tạo thành chiều dài khung tối thiểu 64 Bytes, nhằm bảo đảm bên gửi kịp nhận tín hiệu nghẽn trước khi phát xong khung nếu xảy ra xung đột ở đầu dây xa nhất.",
          "vi": "Theo mục 3-2-1, Ethernet quy định phần dữ liệu (Payload) tối thiểu 46 Bytes; cộng thêm phần đầu 14 Bytes (6 Bytes đích + 6 Bytes nguồn + 2 Bytes loại/độ dài) và 4 Bytes CRC tạo thành chiều dài khung tối thiểu 64 Bytes, nhằm bảo đảm bên gửi kịp nhận tín hiệu nghẽn trước khi phát xong khung nếu xảy ra xung đột ở đầu dây xa nhất."
        },
        "C": {
          "zh": "16 Bytes quá ngắn, thậm chí chưa đủ chứa 18 Bytes phần Header + CRC chuẩn của khung Ethernet.",
          "vi": "16 Bytes quá ngắn, thậm chí chưa đủ chứa 18 Bytes phần Header + CRC chuẩn của khung Ethernet."
        },
        "D": {
          "zh": "128 Bytes là gấp đôi mức quy định tối thiểu; khung Ethernet hợp lệ chỉ cần tối thiểu 64 Bytes (Payload từ 46 Bytes trở lên).",
          "vi": "128 Bytes là gấp đôi mức quy định tối thiểu; khung Ethernet hợp lệ chỉ cần tối thiểu 64 Bytes (Payload từ 46 Bytes trở lên)."
        }
      },
      "tip": {
        "zh": "Nhớ cặp số vàng của Ethernet: Payload tối thiểu 46 Bytes → Khung tối thiểu 64 Bytes (46 + 14 + 4 = 64).",
        "vi": "Nhớ cặp số vàng của Ethernet: Payload tối thiểu 46 Bytes → Khung tối thiểu 64 Bytes (46 + 14 + 4 = 64)."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 6: Cấu trúc khung Ethernet & Giới hạn kích thước tối thiểu 64 Bytes.",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 6: Cấu trúc khung Ethernet & Giới hạn kích thước tối thiểu 64 Bytes."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q005",
      "chapter": "ch03",
      "no": 5,
      "question": {
        "zh": "下列敘述何者正確？",
        "vi": "下列敘述何者正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "CSMA/CD 方式的基本精神是「輪流使用，避免競爭」",
          "vi": "CSMA/CD 方式的基本精神是「輪流使用，避免競爭」"
        },
        {
          "key": "B",
          "zh": "乙太網路規格中定義了 IFG (Interframe Gap) 的大小為 128 Bit Time",
          "vi": "乙太網路規格中定義了 IFG (Interframe Gap) 的大小為 128 Bit Time"
        },
        {
          "key": "C",
          "zh": "Bit Time 代表傳送 1 Bit 所花費的時間",
          "vi": "Bit Time 代表傳送 1 Bit 所花費的時間"
        },
        {
          "key": "D",
          "zh": "RJ-45 網路接頭有 4 個凹槽和 8 個接點，所以標示為 4P8C",
          "vi": "RJ-45 網路接頭有 4 個凹槽和 8 個接點，所以標示為 4P8C"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "CSMA/CD thuộc phương pháp truy nhập cạnh tranh (Contention / 競爭式) — ai phát trước thì chiếm đường truyền, chứ không phải luân phiên theo lượt để tránh cạnh tranh.",
          "vi": "CSMA/CD thuộc phương pháp truy nhập cạnh tranh (Contention / 競爭式) — ai phát trước thì chiếm đường truyền, chứ không phải luân phiên theo lượt để tránh cạnh tranh."
        },
        "B": {
          "zh": "Chuẩn Ethernet quy định IFG (Interframe Gap) là 96 Bit Time (tương ứng 9,6 μs ở 10 Mbps), không phải 128 Bit Time.",
          "vi": "Chuẩn Ethernet quy định IFG (Interframe Gap) là 96 Bit Time (tương ứng 9,6 μs ở 10 Mbps), không phải 128 Bit Time."
        },
        "C": {
          "zh": "Định nghĩa trong giáo trình (mục 3-2-1): IFG bằng 96 Bit Time, tức là thời gian cần thiết để truyền 96 bit; do đó 1 Bit Time chính là thời gian tiêu tốn để truyền 1 bit (ví dụ ở 10 Mbps, 1 Bit Time = 0,1 μs).",
          "vi": "Định nghĩa trong giáo trình (mục 3-2-1): IFG bằng 96 Bit Time, tức là thời gian cần thiết để truyền 96 bit; do đó 1 Bit Time chính là thời gian tiêu tốn để truyền 1 bit (ví dụ ở 10 Mbps, 1 Bit Time = 0,1 μs)."
        },
        "D": {
          "zh": "Đầu nối mạng RJ-45 có 8 rãnh (Positions) và 8 chân tiếp xúc (Contacts) tương ứng 8 sợi dây xoắn đôi nên được ký hiệu là 8P8C, không phải 4P8C.",
          "vi": "Đầu nối mạng RJ-45 có 8 rãnh (Positions) và 8 chân tiếp xúc (Contacts) tương ứng 8 sợi dây xoắn đôi nên được ký hiệu là 8P8C, không phải 4P8C."
        }
      },
      "tip": {
        "zh": "Bẫy hay gặp: IFG = 96 Bit Time (không phải 128), RJ-45 = 8P8C, CSMA/CD = cạnh tranh (競爭式).",
        "vi": "Bẫy hay gặp: IFG = 96 Bit Time (không phải 128), RJ-45 = 8P8C, CSMA/CD = cạnh tranh (競爭式)."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 4 (CSMA/CD cạnh tranh) & Khái niệm 6 (IFG = 96 Bit Time).",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 4 (CSMA/CD cạnh tranh) & Khái niệm 6 (IFG = 96 Bit Time)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q006",
      "chapter": "ch03",
      "no": 6,
      "question": {
        "zh": "關於乙太網路的 MAC 位址，以下敘述何者正確？",
        "vi": "關於乙太網路的 MAC 位址，以下敘述何者正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "一片網路卡只能有一個 MAC 位址",
          "vi": "一片網路卡只能有一個 MAC 位址"
        },
        {
          "key": "B",
          "zh": "一片網路卡最多能有兩個 MAC 位址",
          "vi": "一片網路卡最多能有兩個 MAC 位址"
        },
        {
          "key": "C",
          "zh": "網路卡出廠時都沒有賦予 MAC 位址",
          "vi": "網路卡出廠時都沒有賦予 MAC 位址"
        },
        {
          "key": "D",
          "zh": "網路卡的 MAC 位址由使用者指定",
          "vi": "網路卡的 MAC 位址由使用者指定"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 3-2-1, mỗi thiết bị Ethernet hoặc mỗi card mạng Ethernet (NIC) lắp trong máy tính đều sở hữu một địa chỉ MAC (48-bit / 6 Bytes) được nhà sản xuất phần cứng thiết lập sẵn khi xuất xưởng để định danh duy nhất.",
          "vi": "Theo mục 3-2-1, mỗi thiết bị Ethernet hoặc mỗi card mạng Ethernet (NIC) lắp trong máy tính đều sở hữu một địa chỉ MAC (48-bit / 6 Bytes) được nhà sản xuất phần cứng thiết lập sẵn khi xuất xưởng để định danh duy nhất."
        },
        "B": {
          "zh": "Theo định nghĩa chuẩn phần cứng, một card mạng chỉ có 1 địa chỉ MAC duy nhất do hãng gắn sẵn, không phải tối đa 2 địa chỉ.",
          "vi": "Theo định nghĩa chuẩn phần cứng, một card mạng chỉ có 1 địa chỉ MAC duy nhất do hãng gắn sẵn, không phải tối đa 2 địa chỉ."
        },
        "C": {
          "zh": "Ngược lại hoàn toàn: nhà sản xuất gắn sẵn địa chỉ MAC ngay từ khi xuất xưởng (3 Bytes mã hãng đăng ký IEEE + 3 Bytes số thứ tự).",
          "vi": "Ngược lại hoàn toàn: nhà sản xuất gắn sẵn địa chỉ MAC ngay từ khi xuất xưởng (3 Bytes mã hãng đăng ký IEEE + 3 Bytes số thứ tự)."
        },
        "D": {
          "zh": "Địa chỉ MAC là địa chỉ vật lý do nhà sản xuất phần cứng thiết lập (khác với địa chỉ IP ở tầng mạng do quản trị viên hoặc DHCP cấp).",
          "vi": "Địa chỉ MAC là địa chỉ vật lý do nhà sản xuất phần cứng thiết lập (khác với địa chỉ IP ở tầng mạng do quản trị viên hoặc DHCP cấp)."
        }
      },
      "tip": {
        "zh": "Phân biệt: Địa chỉ MAC gắn chết vào phần cứng card mạng (1 NIC = 1 MAC khi xuất xưởng), còn IP là địa chỉ logic có thể cấu hình.",
        "vi": "Phân biệt: Địa chỉ MAC gắn chết vào phần cứng card mạng (1 NIC = 1 MAC khi xuất xưởng), còn IP là địa chỉ logic có thể cấu hình."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 5: Định địa chỉ MAC (MAC Addressing).",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 5: Định địa chỉ MAC (MAC Addressing)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q007",
      "chapter": "ch03",
      "no": 7,
      "question": {
        "zh": "跳脫(Escape Character)字元的功用是？",
        "vi": "跳脫(Escape Character)字元的功用是？"
      },
      "options": [
        {
          "key": "A",
          "zh": "將緊接在後的字元視為一般字元",
          "vi": "將緊接在後的字元視為一般字元"
        },
        {
          "key": "B",
          "zh": "將後面的所有字元視為一般字元",
          "vi": "將後面的所有字元視為一般字元"
        },
        {
          "key": "C",
          "zh": "將後面的所有字元加密",
          "vi": "將後面的所有字元加密"
        },
        {
          "key": "D",
          "zh": "將緊接在後的字元視為結束字元",
          "vi": "將緊接在後的字元視為結束字元"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Trong kỹ thuật đóng khung bằng ký tự đặc biệt (mục 3-1-1), khi bên nhận gặp ký tự thoát (Escape Character, ESC), nó sẽ loại bỏ ESC và xem đúng một ký tự đứng ngay liền sau đó là ký tự dữ liệu thông thường chứ không phải cờ kết thúc khung.",
          "vi": "Trong kỹ thuật đóng khung bằng ký tự đặc biệt (mục 3-1-1), khi bên nhận gặp ký tự thoát (Escape Character, ESC), nó sẽ loại bỏ ESC và xem đúng một ký tự đứng ngay liền sau đó là ký tự dữ liệu thông thường chứ không phải cờ kết thúc khung."
        },
        "B": {
          "zh": "ESC chỉ có tác dụng lên đúng 1 ký tự ngay kế sau nó; nếu tác dụng lên toàn bộ các ký tự phía sau thì cờ kết thúc khung thật ở cuối sẽ mất hiệu lực.",
          "vi": "ESC chỉ có tác dụng lên đúng 1 ký tự ngay kế sau nó; nếu tác dụng lên toàn bộ các ký tự phía sau thì cờ kết thúc khung thật ở cuối sẽ mất hiệu lực."
        },
        "C": {
          "zh": "ESC là cơ chế đánh dấu ranh giới khung (Byte Stuffing), hoàn toàn không phải thuật toán mã hóa dữ liệu (Encryption).",
          "vi": "ESC là cơ chế đánh dấu ranh giới khung (Byte Stuffing), hoàn toàn không phải thuật toán mã hóa dữ liệu (Encryption)."
        },
        "D": {
          "zh": "Tác dụng của ESC là ngăn việc hiểu nhầm ký tự ngay sau là cờ kết thúc khung, tức biến nó thành ký tự thường chứ không phải ký tự kết thúc.",
          "vi": "Tác dụng của ESC là ngăn việc hiểu nhầm ký tự ngay sau là cờ kết thúc khung, tức biến nó thành ký tự thường chứ không phải ký tự kết thúc."
        }
      },
      "tip": {
        "zh": "ESC chỉ 'giải thoát' đúng 1 ký tự ngay sau nó (緊接在後的字元), không ảnh hưởng phần còn lại.",
        "vi": "ESC chỉ 'giải thoát' đúng 1 ký tự ngay sau nó (緊接在後的字元), không ảnh hưởng phần còn lại."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 2: Đánh dấu khung bằng ký tự đặc biệt & Ký tự thoát (ESC).",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 2: Đánh dấu khung bằng ký tự đặc biệt & Ký tự thoát (ESC)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q008",
      "chapter": "ch03",
      "no": 8,
      "question": {
        "zh": "碰撞訊號可以到達的範圍稱為？",
        "vi": "碰撞訊號可以到達的範圍稱為？"
      },
      "options": [
        {
          "key": "A",
          "zh": "名稱網域",
          "vi": "名稱網域"
        },
        {
          "key": "B",
          "zh": "碰撞區間",
          "vi": "碰撞區間"
        },
        {
          "key": "C",
          "zh": "碰撞領域",
          "vi": "碰撞領域"
        },
        {
          "key": "D",
          "zh": "碰撞延遲",
          "vi": "碰撞延遲"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "名稱網域 (Domain Name / Namespace) là khái niệm đặt tên miền (như DNS), không liên quan đến xung đột tín hiệu ở tầng liên kết.",
          "vi": "名稱網域 (Domain Name / Namespace) là khái niệm đặt tên miền (như DNS), không liên quan đến xung đột tín hiệu ở tầng liên kết."
        },
        "B": {
          "zh": "碰撞區間 không phải thuật ngữ chuẩn trong sách giáo khoa cho phạm vi lan truyền tín hiệu xung đột.",
          "vi": "碰撞區間 không phải thuật ngữ chuẩn trong sách giáo khoa cho phạm vi lan truyền tín hiệu xung đột."
        },
        "C": {
          "zh": "Theo mục 3-1-3, phạm vi mà tín hiệu nghẽn / tín hiệu xung đột (Jam Signal / Collision Signal) có thể truyền tới được gọi là miền xung đột (Collision Domain / 碰撞領域).",
          "vi": "Theo mục 3-1-3, phạm vi mà tín hiệu nghẽn / tín hiệu xung đột (Jam Signal / Collision Signal) có thể truyền tới được gọi là miền xung đột (Collision Domain / 碰撞領域)."
        },
        "D": {
          "zh": "碰撞延遲 chỉ độ trễ thời gian liên quan đến phát hiện hoặc chờ xung đột, không phải khái niệm phạm vi không gian mạng.",
          "vi": "碰撞延遲 chỉ độ trễ thời gian liên quan đến phát hiện hoặc chờ xung đột, không phải khái niệm phạm vi không gian mạng."
        }
      },
      "tip": {
        "zh": "Tín hiệu xung đột lan tới đâu = Miền xung đột (Collision Domain / 碰撞領域) tới đó.",
        "vi": "Tín hiệu xung đột lan tới đâu = Miền xung đột (Collision Domain / 碰撞領域) tới đó."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 4: Xung đột, Jam Signal và Miền xung đột (Collision Domain).",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 4: Xung đột, Jam Signal và Miền xung đột (Collision Domain)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q009",
      "chapter": "ch03",
      "no": 9,
      "question": {
        "zh": "使用哪一個裝置可以分割碰撞領域？",
        "vi": "使用哪一個裝置可以分割碰撞領域？"
      },
      "options": [
        {
          "key": "A",
          "zh": "橋接器",
          "vi": "橋接器"
        },
        {
          "key": "B",
          "zh": "中繼器",
          "vi": "中繼器"
        },
        {
          "key": "C",
          "zh": "集線器",
          "vi": "集線器"
        },
        {
          "key": "D",
          "zh": "以上皆可",
          "vi": "以上皆可"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 3-1-3, cầu nối (Bridge / 橋接器) đọc địa chỉ đích của khung để quyết định chuyển tiếp và sẽ loại bỏ tín hiệu nghẽn (Jam Signal) thay vì truyền sang phía bên kia, do đó có chức năng chia cắt miền xung đột (Collision Domain).",
          "vi": "Theo mục 3-1-3, cầu nối (Bridge / 橋接器) đọc địa chỉ đích của khung để quyết định chuyển tiếp và sẽ loại bỏ tín hiệu nghẽn (Jam Signal) thay vì truyền sang phía bên kia, do đó có chức năng chia cắt miền xung đột (Collision Domain)."
        },
        "B": {
          "zh": "Bộ lặp (Repeater / 中繼器) chuyển nguyên vẹn cả tín hiệu xung đột sang nhánh bên kia nên làm mở rộng miền xung đột.",
          "vi": "Bộ lặp (Repeater / 中繼器) chuyển nguyên vẹn cả tín hiệu xung đột sang nhánh bên kia nên làm mở rộng miền xung đột."
        },
        "C": {
          "zh": "Bộ tập trung (Hub / 集線器) hoạt động như bộ lặp nhiều cổng ở tầng vật lý, phát tín hiệu và xung đột ra mọi cổng nên tất cả cổng vẫn chung một miền xung đột.",
          "vi": "Bộ tập trung (Hub / 集線器) hoạt động như bộ lặp nhiều cổng ở tầng vật lý, phát tín hiệu và xung đột ra mọi cổng nên tất cả cổng vẫn chung một miền xung đột."
        },
        "D": {
          "zh": "Vì Repeater và Hub đều mở rộng chứ không chia cắt miền xung đột nên 'tất cả đều đúng' là sai.",
          "vi": "Vì Repeater và Hub đều mở rộng chứ không chia cắt miền xung đột nên 'tất cả đều đúng' là sai."
        }
      },
      "tip": {
        "zh": "Tầng 1 (Repeater, Hub) = mở rộng miền xung đột; Tầng 2 (Bridge, Switch) = chia cắt miền xung đột.",
        "vi": "Tầng 1 (Repeater, Hub) = mở rộng miền xung đột; Tầng 2 (Bridge, Switch) = chia cắt miền xung đột."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 4: So sánh Repeater và Bridge đối với miền xung đột.",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 4: So sánh Repeater và Bridge đối với miền xung đột."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q010",
      "chapter": "ch03",
      "no": 10,
      "question": {
        "zh": "乙太網路的最大資料 (Payload) 長度是？",
        "vi": "乙太網路的最大資料 (Payload) 長度是？"
      },
      "options": [
        {
          "key": "A",
          "zh": "1200",
          "vi": "1200"
        },
        {
          "key": "B",
          "zh": "1500",
          "vi": "1500"
        },
        {
          "key": "C",
          "zh": "1514",
          "vi": "1514"
        },
        {
          "key": "D",
          "zh": "1024 Bytes",
          "vi": "1024 Bytes"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "1200 Bytes nhỏ hơn giới hạn MTU/Payload tối đa chuẩn 1500 Bytes của Ethernet.",
          "vi": "1200 Bytes nhỏ hơn giới hạn MTU/Payload tối đa chuẩn 1500 Bytes của Ethernet."
        },
        "B": {
          "zh": "Theo mục 3-2-1, phần dữ liệu (Payload) trong khung Ethernet chuẩn IEEE 802.3 bị giới hạn trong khoảng 46–1500 Bytes; mức tối đa 1500 Bytes được đặt ra do thời kỳ đầu ra đời Ethernet bộ nhớ thiết bị rất đắt đỏ.",
          "vi": "Theo mục 3-2-1, phần dữ liệu (Payload) trong khung Ethernet chuẩn IEEE 802.3 bị giới hạn trong khoảng 46–1500 Bytes; mức tối đa 1500 Bytes được đặt ra do thời kỳ đầu ra đời Ethernet bộ nhớ thiết bị rất đắt đỏ."
        },
        "C": {
          "zh": "1514 Bytes là kích thước gồm 1500 Bytes Payload cộng thêm 14 Bytes Header (6 đích + 6 nguồn + 2 loại/độ dài), không phải riêng độ dài Payload.",
          "vi": "1514 Bytes là kích thước gồm 1500 Bytes Payload cộng thêm 14 Bytes Header (6 đích + 6 nguồn + 2 loại/độ dài), không phải riêng độ dài Payload."
        },
        "D": {
          "zh": "1024 Bytes (1 KB) là lũy thừa của 2 thường gặp ở kích thước bộ đệm/khối đĩa nhưng không phải mức Payload tối đa của Ethernet.",
          "vi": "1024 Bytes (1 KB) là lũy thừa của 2 thường gặp ở kích thước bộ đệm/khối đĩa nhưng không phải mức Payload tối đa của Ethernet."
        }
      },
      "tip": {
        "zh": "Phân biệt kỹ: Payload tối đa = 1500 Bytes; Header + Payload = 1514 Bytes; Khung đầy đủ (thêm 4B CRC) = 1518 Bytes.",
        "vi": "Phân biệt kỹ: Payload tối đa = 1500 Bytes; Header + Payload = 1514 Bytes; Khung đầy đủ (thêm 4B CRC) = 1518 Bytes."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 6: Giới hạn Payload 46–1500 Bytes của khung Ethernet.",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 6: Giới hạn Payload 46–1500 Bytes của khung Ethernet."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q011",
      "chapter": "ch03",
      "no": 11,
      "question": {
        "zh": "目前通常依據哪一種標準來製作雙絞線？",
        "vi": "目前通常依據哪一種標準來製作雙絞線？"
      },
      "options": [
        {
          "key": "A",
          "zh": "EIA/TIA 568A",
          "vi": "EIA/TIA 568A"
        },
        {
          "key": "B",
          "zh": "EIA/TIA 568B",
          "vi": "EIA/TIA 568B"
        },
        {
          "key": "C",
          "zh": "EIA/TIA 232A",
          "vi": "EIA/TIA 232A"
        },
        {
          "key": "D",
          "zh": "EIA/TIA 485",
          "vi": "EIA/TIA 485"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "EIA/TIA 568A đổi vị trí cặp cam và cặp xanh lá so với 568B; thường chỉ kết hợp một đầu 568A với một đầu 568B khi làm cáp chéo (Crossover), ít dùng làm chuẩn bấm cáp thẳng thông thường.",
          "vi": "EIA/TIA 568A đổi vị trí cặp cam và cặp xanh lá so với 568B; thường chỉ kết hợp một đầu 568A với một đầu 568B khi làm cáp chéo (Crossover), ít dùng làm chuẩn bấm cáp thẳng thông thường."
        },
        "B": {
          "zh": "Trong thực hành bấm cáp xoắn đôi Ethernet (cáp thẳng Straight-Through phổ biến hiện nay), chuẩn thứ tự màu dây được sử dụng thông dụng nhất là EIA/TIA 568B (trắng cam, cam, trắng xanh lá, xanh dương, trắng xanh dương, xanh lá, trắng nâu, nâu).",
          "vi": "Trong thực hành bấm cáp xoắn đôi Ethernet (cáp thẳng Straight-Through phổ biến hiện nay), chuẩn thứ tự màu dây được sử dụng thông dụng nhất là EIA/TIA 568B (trắng cam, cam, trắng xanh lá, xanh dương, trắng xanh dương, xanh lá, trắng nâu, nâu)."
        },
        "C": {
          "zh": "EIA/TIA 232A (RS-232) là chuẩn giao tiếp truyền thông nối tiếp (Serial), không phải chuẩn bấm cáp mạng xoắn đôi Ethernet.",
          "vi": "EIA/TIA 232A (RS-232) là chuẩn giao tiếp truyền thông nối tiếp (Serial), không phải chuẩn bấm cáp mạng xoắn đôi Ethernet."
        },
        "D": {
          "zh": "EIA/TIA 485 (RS-485) là chuẩn truyền dẫn nối tiếp vi sai công nghiệp, không phải chuẩn bấm đầu RJ-45 cho cáp xoắn đôi Ethernet.",
          "vi": "EIA/TIA 485 (RS-485) là chuẩn truyền dẫn nối tiếp vi sai công nghiệp, không phải chuẩn bấm đầu RJ-45 cho cáp xoắn đôi Ethernet."
        }
      },
      "tip": {
        "zh": "Bấm cáp mạng LAN thông thường (cáp thẳng) hiện nay mặc định theo chuẩn EIA/TIA 568B ở cả hai đầu.",
        "vi": "Bấm cáp mạng LAN thông thường (cáp thẳng) hiện nay mặc định theo chuẩn EIA/TIA 568B ở cả hai đầu."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Phần thực hành bấm cáp xoắn đôi Ethernet (EIA/TIA 568B).",
        "vi": "Xem Chương 3 (Ch03) – Phần thực hành bấm cáp xoắn đôi Ethernet (EIA/TIA 568B)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q012",
      "chapter": "ch03",
      "no": 12,
      "question": {
        "zh": "乙太網路發送訊號的方式為何？",
        "vi": "乙太網路發送訊號的方式為何？"
      },
      "options": [
        {
          "key": "A",
          "zh": "輪播",
          "vi": "輪播"
        },
        {
          "key": "B",
          "zh": "廣播",
          "vi": "廣播"
        },
        {
          "key": "C",
          "zh": "群播",
          "vi": "群播"
        },
        {
          "key": "D",
          "zh": "單一播送",
          "vi": "單一播送"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "輪播 (phát tuần tự/lần lượt) không phải phương thức truyền vật lý của Ethernet.",
          "vi": "輪播 (phát tuần tự/lần lượt) không phải phương thức truyền vật lý của Ethernet."
        },
        "B": {
          "zh": "Theo mục 3-2-1, đặc tính lớn nhất của mạng Ethernet chuẩn 802.3 truyền thống là tín hiệu được truyền theo cách quảng bá (Broadcast / 廣播): tín hiệu từ một máy phát ra sẽ đi tới mọi máy khác cùng nối trên đường truyền, các máy tự đối chiếu địa chỉ MAC để nhận hoặc hủy.",
          "vi": "Theo mục 3-2-1, đặc tính lớn nhất của mạng Ethernet chuẩn 802.3 truyền thống là tín hiệu được truyền theo cách quảng bá (Broadcast / 廣播): tín hiệu từ một máy phát ra sẽ đi tới mọi máy khác cùng nối trên đường truyền, các máy tự đối chiếu địa chỉ MAC để nhận hoặc hủy."
        },
        "C": {
          "zh": "群播 (Multicast) chỉ gửi tới một nhóm đích đăng ký riêng chứ không mô tả đặc trưng truyền tín hiệu cơ bản của đường truyền Ethernet chia sẻ.",
          "vi": "群播 (Multicast) chỉ gửi tới một nhóm đích đăng ký riêng chứ không mô tả đặc trưng truyền tín hiệu cơ bản của đường truyền Ethernet chia sẻ."
        },
        "D": {
          "zh": "單一播送 (Unicast) chỉ gửi trực tiếp tới một máy duy nhất; trong khi ở mức tín hiệu truyền thông chia sẻ của Ethernet 802.3, tín hiệu lan tới tất cả máy nên phải dựa vào MAC Header để lọc.",
          "vi": "單一播送 (Unicast) chỉ gửi trực tiếp tới một máy duy nhất; trong khi ở mức tín hiệu truyền thông chia sẻ của Ethernet 802.3, tín hiệu lan tới tất cả máy nên phải dựa vào MAC Header để lọc."
        }
      },
      "tip": {
        "zh": "Đặc trưng cốt lõi của Ethernet 802.3 cổ điển: truyền tín hiệu kiểu quảng bá (廣播) + lọc bằng địa chỉ MAC.",
        "vi": "Đặc trưng cốt lõi của Ethernet 802.3 cổ điển: truyền tín hiệu kiểu quảng bá (廣播) + lọc bằng địa chỉ MAC."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 5: Đặc tính truyền tín hiệu quảng bá (Broadcast) trong Ethernet.",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 5: Đặc tính truyền tín hiệu quảng bá (Broadcast) trong Ethernet."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q013",
      "chapter": "ch03",
      "no": 13,
      "question": {
        "zh": "在乙太網路發生碰撞時，會用特定訊號通知大家，該訊號稱為？",
        "vi": "在乙太網路發生碰撞時，會用特定訊號通知大家，該訊號稱為？"
      },
      "options": [
        {
          "key": "A",
          "zh": "擁塞訊號",
          "vi": "擁塞訊號"
        },
        {
          "key": "B",
          "zh": "廣播訊號",
          "vi": "廣播訊號"
        },
        {
          "key": "C",
          "zh": "暫停訊號",
          "vi": "暫停訊號"
        },
        {
          "key": "D",
          "zh": "重置訊號",
          "vi": "重置訊號"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 3-1-3, khi phát hiện xung đột (Collision), máy tính dừng truyền và phát ra một tín hiệu đặc biệt gọi là tín hiệu nghẽn (Jam Signal / 壅塞訊號 hoặc 擁塞訊號, còn gọi là 碰撞訊號) để thông báo mọi máy trong miền xung đột tạm dừng.",
          "vi": "Theo mục 3-1-3, khi phát hiện xung đột (Collision), máy tính dừng truyền và phát ra một tín hiệu đặc biệt gọi là tín hiệu nghẽn (Jam Signal / 壅塞訊號 hoặc 擁塞訊號, còn gọi là 碰撞訊號) để thông báo mọi máy trong miền xung đột tạm dừng."
        },
        "B": {
          "zh": "廣播訊號 là tín hiệu gửi dữ liệu chung tới mọi máy trên mạng, không phải tín hiệu báo hiệu xung đột của CSMA/CD.",
          "vi": "廣播訊號 là tín hiệu gửi dữ liệu chung tới mọi máy trên mạng, không phải tín hiệu báo hiệu xung đột của CSMA/CD."
        },
        "C": {
          "zh": "暫停訊號 (Pause Frame) là cơ chế kiểm soát luồng (Flow Control) ở mạng chuyển mạch song công, khác với Jam Signal báo xung đột.",
          "vi": "暫停訊號 (Pause Frame) là cơ chế kiểm soát luồng (Flow Control) ở mạng chuyển mạch song công, khác với Jam Signal báo xung đột."
        },
        "D": {
          "zh": "重置訊號 (Reset Signal) dùng để khởi tạo lại trạng thái phần cứng/liên kết chứ không phải tín hiệu báo xung đột CSMA/CD.",
          "vi": "重置訊號 (Reset Signal) dùng để khởi tạo lại trạng thái phần cứng/liên kết chứ không phải tín hiệu báo xung đột CSMA/CD."
        }
      },
      "tip": {
        "zh": "Gặp xung đột → phát tín hiệu nghẽn Jam Signal (擁塞訊號 / 壅塞訊號).",
        "vi": "Gặp xung đột → phát tín hiệu nghẽn Jam Signal (擁塞訊號 / 壅塞訊號)."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 4: Xung đột và tín hiệu nghẽn (Jam Signal).",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 4: Xung đột và tín hiệu nghẽn (Jam Signal)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q014",
      "chapter": "ch03",
      "no": 14,
      "question": {
        "zh": "在乙太網路發生碰撞時，各電腦所等待的一段隨機時間稱為？",
        "vi": "在乙太網路發生碰撞時，各電腦所等待的一段隨機時間稱為？"
      },
      "options": [
        {
          "key": "A",
          "zh": "退讓時間 (Back-Off Time)",
          "vi": "退讓時間 (Back-Off Time)"
        },
        {
          "key": "B",
          "zh": "延遲時間 (Delay Time)",
          "vi": "延遲時間 (Delay Time)"
        },
        {
          "key": "C",
          "zh": "輪詢時間 (Polling Time)",
          "vi": "輪詢時間 (Polling Time)"
        },
        {
          "key": "D",
          "zh": "反應時間 (Response Time)",
          "vi": "反應時間 (Response Time)"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 3-1-3, sau khi xảy ra xung đột và phát tín hiệu nghẽn, các thiết bị va chạm phải chờ một khoảng thời gian ngẫu nhiên gọi là thời gian lùi ngẫu nhiên (Back-Off Time / 退讓時間) trước khi tranh quyền gửi lại; khoảng giá trị này tăng theo hàm mũ theo số lần va chạm.",
          "vi": "Theo mục 3-1-3, sau khi xảy ra xung đột và phát tín hiệu nghẽn, các thiết bị va chạm phải chờ một khoảng thời gian ngẫu nhiên gọi là thời gian lùi ngẫu nhiên (Back-Off Time / 退讓時間) trước khi tranh quyền gửi lại; khoảng giá trị này tăng theo hàm mũ theo số lần va chạm."
        },
        "B": {
          "zh": "延遲時間 (Delay Time) là thuật ngữ chung chỉ độ trễ truyền dẫn hoặc xử lý, không phải tên cơ chế chờ ngẫu nhiên của CSMA/CD.",
          "vi": "延遲時間 (Delay Time) là thuật ngữ chung chỉ độ trễ truyền dẫn hoặc xử lý, không phải tên cơ chế chờ ngẫu nhiên của CSMA/CD."
        },
        "C": {
          "zh": "輪詢時間 (Polling Time) dùng trong cơ chế trạm chủ hỏi vòng các trạm con, không dùng trong CSMA/CD cạnh tranh.",
          "vi": "輪詢時間 (Polling Time) dùng trong cơ chế trạm chủ hỏi vòng các trạm con, không dùng trong CSMA/CD cạnh tranh."
        },
        "D": {
          "zh": "反應時間 (Response Time) chỉ thời gian hệ thống phản hồi một yêu cầu, không liên quan tới thuật toán lùi của CSMA/CD.",
          "vi": "反應時間 (Response Time) chỉ thời gian hệ thống phản hồi một yêu cầu, không liên quan tới thuật toán lùi của CSMA/CD."
        }
      },
      "tip": {
        "zh": "CSMA/CD bị đụng độ → lùi lại chờ Back-Off Time (退讓時間).",
        "vi": "CSMA/CD bị đụng độ → lùi lại chờ Back-Off Time (退讓時間)."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 4: Quy trình CSMA/CD và Back-Off Time.",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 4: Quy trình CSMA/CD và Back-Off Time."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q015",
      "chapter": "ch03",
      "no": 15,
      "question": {
        "zh": "乙太網路在定址 (Addressing) 時是根據哪一種位址？",
        "vi": "乙太網路在定址 (Addressing) 時是根據哪一種位址？"
      },
      "options": [
        {
          "key": "A",
          "zh": "IP 位址",
          "vi": "IP 位址"
        },
        {
          "key": "B",
          "zh": "Email 位址",
          "vi": "Email 位址"
        },
        {
          "key": "C",
          "zh": "TCP 位址",
          "vi": "TCP 位址"
        },
        {
          "key": "D",
          "zh": "MAC 位址",
          "vi": "MAC 位址"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Địa chỉ IP (IP 位址) là địa chỉ logic của tầng mạng (Network Layer – tầng 3 OSI), không phải địa chỉ trực tiếp của khung Ethernet tầng 2.",
          "vi": "Địa chỉ IP (IP 位址) là địa chỉ logic của tầng mạng (Network Layer – tầng 3 OSI), không phải địa chỉ trực tiếp của khung Ethernet tầng 2."
        },
        "B": {
          "zh": "Địa chỉ Email (Email 位址) thuộc tầng ứng dụng (Application Layer), dùng cho thư điện tử.",
          "vi": "Địa chỉ Email (Email 位址) thuộc tầng ứng dụng (Application Layer), dùng cho thư điện tử."
        },
        "C": {
          "zh": "TCP là giao thức tầng vận chuyển (Transport Layer – tầng 4) dùng số hiệu cổng (Port Number) chứ không có khái niệm địa chỉ TCP để định tuyến khung Ethernet.",
          "vi": "TCP là giao thức tầng vận chuyển (Transport Layer – tầng 4) dùng số hiệu cổng (Port Number) chứ không có khái niệm địa chỉ TCP để định tuyến khung Ethernet."
        },
        "D": {
          "zh": "Ethernet hoạt động ở tầng liên kết dữ liệu (Data Link Layer – tầng 2 OSI), nên việc định địa chỉ (Addressing) trong Header khung Ethernet sử dụng địa chỉ vật lý MAC (MAC Address / MAC 位址) của card mạng nguồn và đích.",
          "vi": "Ethernet hoạt động ở tầng liên kết dữ liệu (Data Link Layer – tầng 2 OSI), nên việc định địa chỉ (Addressing) trong Header khung Ethernet sử dụng địa chỉ vật lý MAC (MAC Address / MAC 位址) của card mạng nguồn và đích."
        }
      },
      "tip": {
        "zh": "Tầng 2 (Ethernet) dùng MAC; Tầng 3 dùng IP; Tầng 4 dùng Port.",
        "vi": "Tầng 2 (Ethernet) dùng MAC; Tầng 3 dùng IP; Tầng 4 dùng Port."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 5: Định địa chỉ ở tầng liên kết dữ liệu (MAC Address).",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 5: Định địa chỉ ở tầng liên kết dữ liệu (MAC Address)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q016",
      "chapter": "ch03",
      "no": 16,
      "question": {
        "zh": "乙太網路採用的 MAC method 為何？",
        "vi": "乙太網路採用的 MAC method 為何？"
      },
      "options": [
        {
          "key": "A",
          "zh": "CDMA",
          "vi": "CDMA"
        },
        {
          "key": "B",
          "zh": "CSMA/CA",
          "vi": "CSMA/CA"
        },
        {
          "key": "C",
          "zh": "TDMA",
          "vi": "TDMA"
        },
        {
          "key": "D",
          "zh": "CSMA/CD",
          "vi": "CSMA/CD"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "CDMA (Code Division Multiple Access) là kỹ thuật đa truy nhập phân chia theo mã thường dùng trong mạng di động, không phải Ethernet.",
          "vi": "CDMA (Code Division Multiple Access) là kỹ thuật đa truy nhập phân chia theo mã thường dùng trong mạng di động, không phải Ethernet."
        },
        "B": {
          "zh": "CSMA/CA (Collision Avoidance – tránh xung đột) dùng cho mạng cục bộ không dây Wi-Fi (IEEE 802.11) vì thiết bị không dây khó vừa phát vừa nghe xung đột.",
          "vi": "CSMA/CA (Collision Avoidance – tránh xung đột) dùng cho mạng cục bộ không dây Wi-Fi (IEEE 802.11) vì thiết bị không dây khó vừa phát vừa nghe xung đột."
        },
        "C": {
          "zh": "TDMA (Time Division Multiple Access) chia khe thời gian luân phiên cố định, không phải cơ chế cạnh tranh của Ethernet.",
          "vi": "TDMA (Time Division Multiple Access) chia khe thời gian luân phiên cố định, không phải cơ chế cạnh tranh của Ethernet."
        },
        "D": {
          "zh": "Chuẩn Ethernet có dây (IEEE 802.3) sử dụng phương pháp kiểm soát truy nhập môi trường (MAC method) là CSMA/CD (Carrier Sense Multiple Access / Collision Detection – đa truy nhập cảm biến sóng mang có phát hiện xung đột).",
          "vi": "Chuẩn Ethernet có dây (IEEE 802.3) sử dụng phương pháp kiểm soát truy nhập môi trường (MAC method) là CSMA/CD (Carrier Sense Multiple Access / Collision Detection – đa truy nhập cảm biến sóng mang có phát hiện xung đột)."
        }
      },
      "tip": {
        "zh": "Phân biệt dễ nhầm: Có dây Ethernet (802.3) = CSMA/CD (Detection); Không dây Wi-Fi (802.11) = CSMA/CA (Avoidance).",
        "vi": "Phân biệt dễ nhầm: Có dây Ethernet (802.3) = CSMA/CD (Detection); Không dây Wi-Fi (802.11) = CSMA/CA (Avoidance)."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 4: CSMA/CD & Khái niệm 5: Chuẩn IEEE 802.3 CSMA/CD.",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 4: CSMA/CD & Khái niệm 5: Chuẩn IEEE 802.3 CSMA/CD."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q017",
      "chapter": "ch03",
      "no": 17,
      "question": {
        "zh": "IEEE 的哪一個委員會制訂了乙太網路的規格？",
        "vi": "IEEE 的哪一個委員會制訂了乙太網路的規格？"
      },
      "options": [
        {
          "key": "A",
          "zh": "802.11",
          "vi": "802.11"
        },
        {
          "key": "B",
          "zh": "802.5",
          "vi": "802.5"
        },
        {
          "key": "C",
          "zh": "802.3",
          "vi": "802.3"
        },
        {
          "key": "D",
          "zh": "802.15",
          "vi": "802.15"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "IEEE 802.11 là ủy ban chuẩn hóa cho mạng cục bộ không dây (Wireless LAN / Wi-Fi).",
          "vi": "IEEE 802.11 là ủy ban chuẩn hóa cho mạng cục bộ không dây (Wireless LAN / Wi-Fi)."
        },
        "B": {
          "zh": "IEEE 802.5 là chuẩn cho mạng vòng thẻ bài (Token Ring).",
          "vi": "IEEE 802.5 là chuẩn cho mạng vòng thẻ bài (Token Ring)."
        },
        "C": {
          "zh": "Theo mục 3-2, năm 1983 ủy ban IEEE 802.3 chính thức công bố chuẩn 802.3 CSMA/CD, trở thành bộ tiêu chuẩn quy định đặc tả cho mạng Ethernet có dây.",
          "vi": "Theo mục 3-2, năm 1983 ủy ban IEEE 802.3 chính thức công bố chuẩn 802.3 CSMA/CD, trở thành bộ tiêu chuẩn quy định đặc tả cho mạng Ethernet có dây."
        },
        "D": {
          "zh": "IEEE 802.15 là chuẩn cho mạng cá nhân không dây (WPAN, như Bluetooth).",
          "vi": "IEEE 802.15 là chuẩn cho mạng cá nhân không dây (WPAN, như Bluetooth)."
        }
      },
      "tip": {
        "zh": "Bộ số IEEE 802 hay thi: 802.3 = Ethernet, 802.11 = Wi-Fi, 802.1Q = VLAN.",
        "vi": "Bộ số IEEE 802 hay thi: 802.3 = Ethernet, 802.11 = Wi-Fi, 802.1Q = VLAN."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 5: Quá trình chuẩn hóa IEEE 802.3.",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 5: Quá trình chuẩn hóa IEEE 802.3."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q018",
      "chapter": "ch03",
      "no": 18,
      "question": {
        "zh": "MAC 位址的前三個 Byte 代表：",
        "vi": "MAC 位址的前三個 Byte 代表："
      },
      "options": [
        {
          "key": "A",
          "zh": "國家",
          "vi": "國家"
        },
        {
          "key": "B",
          "zh": "廠商",
          "vi": "廠商"
        },
        {
          "key": "C",
          "zh": "年份",
          "vi": "年份"
        },
        {
          "key": "D",
          "zh": "地區",
          "vi": "地區"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Địa chỉ MAC không mã hóa thông tin quốc gia (國家) trong 3 Bytes đầu.",
          "vi": "Địa chỉ MAC không mã hóa thông tin quốc gia (國家) trong 3 Bytes đầu."
        },
        "B": {
          "zh": "Theo mục 3-2-1, địa chỉ MAC dài 6 Bytes: 3 Bytes đầu tiên là mã nhà sản xuất (廠商代號 / OUI) do nhà sản xuất phần cứng đăng ký thống nhất với IEEE; 3 Bytes sau là số thứ tự (流水號) do hãng tự cấp.",
          "vi": "Theo mục 3-2-1, địa chỉ MAC dài 6 Bytes: 3 Bytes đầu tiên là mã nhà sản xuất (廠商代號 / OUI) do nhà sản xuất phần cứng đăng ký thống nhất với IEEE; 3 Bytes sau là số thứ tự (流水號) do hãng tự cấp."
        },
        "C": {
          "zh": "3 Bytes đầu không biểu thị năm sản xuất (年份) của thiết bị.",
          "vi": "3 Bytes đầu không biểu thị năm sản xuất (年份) của thiết bị."
        },
        "D": {
          "zh": "Dù hãng có thể tự quản lý dải số thứ tự theo khu vực tiêu thụ ở nội bộ, nhưng về cấu trúc chuẩn IEEE thì 3 Bytes đầu đại diện cho nhà sản xuất (廠商).",
          "vi": "Dù hãng có thể tự quản lý dải số thứ tự theo khu vực tiêu thụ ở nội bộ, nhưng về cấu trúc chuẩn IEEE thì 3 Bytes đầu đại diện cho nhà sản xuất (廠商)."
        }
      },
      "tip": {
        "zh": "MAC = 6 Bytes = [3 Bytes 廠商 (nhà sản xuất)] + [3 Bytes 流水號 (số sê-ri)].",
        "vi": "MAC = 6 Bytes = [3 Bytes 廠商 (nhà sản xuất)] + [3 Bytes 流水號 (số sê-ri)]."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 5: Cấu trúc 6 Bytes của địa chỉ MAC.",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 5: Cấu trúc 6 Bytes của địa chỉ MAC."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q019",
      "chapter": "ch03",
      "no": 19,
      "question": {
        "zh": "關於同位元檢查，下列敘述何者錯誤？",
        "vi": "關於同位元檢查，下列敘述何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "偶同位元檢查是使結果有偶數個 1",
          "vi": "偶同位元檢查是使結果有偶數個 1"
        },
        {
          "key": "B",
          "zh": "奇同位元檢查是使結果有奇數個 1",
          "vi": "奇同位元檢查是使結果有奇數個 1"
        },
        {
          "key": "C",
          "zh": "可以檢查出所有的錯誤",
          "vi": "可以檢查出所有的錯誤"
        },
        {
          "key": "D",
          "zh": "無法檢查出兩個位元同時錯誤的情形",
          "vi": "無法檢查出兩個位元同時錯誤的情形"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Phát biểu này ĐÚNG: Even Parity thêm bit kiểm tra sao cho tổng số bit 1 là số chẵn.",
          "vi": "Phát biểu này ĐÚNG: Even Parity thêm bit kiểm tra sao cho tổng số bit 1 là số chẵn."
        },
        "B": {
          "zh": "Phát biểu này ĐÚNG: Odd Parity thêm bit kiểm tra sao cho tổng số bit 1 là số lẻ.",
          "vi": "Phát biểu này ĐÚNG: Odd Parity thêm bit kiểm tra sao cho tổng số bit 1 là số lẻ."
        },
        "C": {
          "zh": "Đề bài hỏi phát biểu SAI. Theo mục 3-1-2, kiểm tra chẵn lẻ (Parity Check) không thể phát hiện khi có số chẵn bit bị lỗi (như 2, 4, 6... bit cùng sai), nên phát biểu 'có thể kiểm tra ra tất cả mọi lỗi' (可以檢查出所有的錯誤) là SAI.",
          "vi": "Đề bài hỏi phát biểu SAI. Theo mục 3-1-2, kiểm tra chẵn lẻ (Parity Check) không thể phát hiện khi có số chẵn bit bị lỗi (như 2, 4, 6... bit cùng sai), nên phát biểu 'có thể kiểm tra ra tất cả mọi lỗi' (可以檢查出所有的錯誤) là SAI."
        },
        "D": {
          "zh": "Phát biểu này ĐÚNG: khi 2 bit cùng bị lỗi (số chẵn bit sai), tính chẵn/lẻ của số lượng bit 1 không đổi nên Parity Check bị lọt lỗi.",
          "vi": "Phát biểu này ĐÚNG: khi 2 bit cùng bị lỗi (số chẵn bit sai), tính chẵn/lẻ của số lượng bit 1 không đổi nên Parity Check bị lọt lỗi."
        }
      },
      "tip": {
        "zh": "Đọc kỹ chữ '何者錯誤' (câu nào SAI): Parity Check chỉ bắt được số LẺ bit lỗi, bó tay trước số CHẴN bit lỗi.",
        "vi": "Đọc kỹ chữ '何者錯誤' (câu nào SAI): Parity Check chỉ bắt được số LẺ bit lỗi, bó tay trước số CHẴN bit lỗi."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 3: Kiểm tra bit chẵn lẻ (Parity Check) và hạn chế bỏ sót số chẵn bit lỗi.",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 3: Kiểm tra bit chẵn lẻ (Parity Check) và hạn chế bỏ sót số chẵn bit lỗi."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q020",
      "chapter": "ch03",
      "no": 20,
      "question": {
        "zh": "下列何者不是標示訊框開頭和結尾的方法？",
        "vi": "下列何者不是標示訊框開頭和結尾的方法？"
      },
      "options": [
        {
          "key": "A",
          "zh": "加入長度欄位",
          "vi": "加入長度欄位"
        },
        {
          "key": "B",
          "zh": "用特定字元標示",
          "vi": "用特定字元標示"
        },
        {
          "key": "C",
          "zh": "加入同位元標示",
          "vi": "加入同位元標示"
        },
        {
          "key": "D",
          "zh": "用特定位元樣式標示",
          "vi": "用特定位元樣式標示"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Thêm trường độ dài (加入長度欄位) là một trong 4 phương pháp đánh dấu đầu/cuối khung trong mục 3-1-1.",
          "vi": "Thêm trường độ dài (加入長度欄位) là một trong 4 phương pháp đánh dấu đầu/cuối khung trong mục 3-1-1."
        },
        "B": {
          "zh": "Đánh dấu bằng ký tự đặc biệt (用特定字元標示) là một trong 4 phương pháp đánh dấu đầu/cuối khung.",
          "vi": "Đánh dấu bằng ký tự đặc biệt (用特定字元標示) là một trong 4 phương pháp đánh dấu đầu/cuối khung."
        },
        "C": {
          "zh": "Đề bài hỏi phương pháp KHÔNG phải để đánh dấu đầu/cuối khung. Thêm bit chẵn lẻ (Parity Bit / 同位元) là kỹ thuật phát hiện lỗi (Error Detection), không phải một trong 4 phương pháp đánh dấu biên khung (Framing).",
          "vi": "Đề bài hỏi phương pháp KHÔNG phải để đánh dấu đầu/cuối khung. Thêm bit chẵn lẻ (Parity Bit / 同位元) là kỹ thuật phát hiện lỗi (Error Detection), không phải một trong 4 phương pháp đánh dấu biên khung (Framing)."
        },
        "D": {
          "zh": "Đánh dấu bằng mẫu bit đặc biệt (用特定位元樣式標示, như 01111110) là một trong 4 phương pháp đánh dấu đầu/cuối khung.",
          "vi": "Đánh dấu bằng mẫu bit đặc biệt (用特定位元樣式標示, như 01111110) là một trong 4 phương pháp đánh dấu đầu/cuối khung."
        }
      },
      "tip": {
        "zh": "4 cách đánh dấu đầu/cuối khung: Độ dài cố định, Trường độ dài, Ký tự đặc biệt, Mẫu bit đặc biệt (không có 同位元!).",
        "vi": "4 cách đánh dấu đầu/cuối khung: Độ dài cố định, Trường độ dài, Ký tự đặc biệt, Mẫu bit đặc biệt (không có 同位元!)."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 2: Bốn phương pháp đánh dấu đầu và cuối khung.",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 2: Bốn phương pháp đánh dấu đầu và cuối khung."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q021",
      "chapter": "ch03",
      "no": 21,
      "question": {
        "zh": "RJ-45 網路接頭有幾個接點？",
        "vi": "RJ-45 網路接頭有幾個接點？"
      },
      "options": [
        {
          "key": "A",
          "zh": "8 個",
          "vi": "8 個"
        },
        {
          "key": "B",
          "zh": "6 個",
          "vi": "6 個"
        },
        {
          "key": "C",
          "zh": "4 個",
          "vi": "4 個"
        },
        {
          "key": "D",
          "zh": "12 個",
          "vi": "12 個"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Đầu nối mạng Ethernet RJ-45 chuẩn 8P8C (8 Positions, 8 Contacts) có 8 chân tiếp xúc kim loại (8 個接點) tương ứng với 8 sợi dây (4 cặp xoắn) trong cáp xoắn đôi.",
          "vi": "Đầu nối mạng Ethernet RJ-45 chuẩn 8P8C (8 Positions, 8 Contacts) có 8 chân tiếp xúc kim loại (8 個接點) tương ứng với 8 sợi dây (4 cặp xoắn) trong cáp xoắn đôi."
        },
        "B": {
          "zh": "6 tiếp điểm là loại đầu nối điện thoại RJ-11/RJ-12 (6P4C hoặc 6P6C), không phải đầu nối mạng Ethernet RJ-45.",
          "vi": "6 tiếp điểm là loại đầu nối điện thoại RJ-11/RJ-12 (6P4C hoặc 6P6C), không phải đầu nối mạng Ethernet RJ-45."
        },
        "C": {
          "zh": "4 tiếp điểm thường thấy ở đầu điện thoại RJ-9/RJ-11 (4P4C hoặc 6P4C), dù 10/100BaseT chỉ truyền nhận trên 4 chân nhưng đầu RJ-45 vật lý vẫn có đủ 8 tiếp điểm.",
          "vi": "4 tiếp điểm thường thấy ở đầu điện thoại RJ-9/RJ-11 (4P4C hoặc 6P4C), dù 10/100BaseT chỉ truyền nhận trên 4 chân nhưng đầu RJ-45 vật lý vẫn có đủ 8 tiếp điểm."
        },
        "D": {
          "zh": "Đầu RJ-45 không có cấu trúc 12 chân tiếp xúc.",
          "vi": "Đầu RJ-45 không có cấu trúc 12 chân tiếp xúc."
        }
      },
      "tip": {
        "zh": "RJ-45 = 8P8C → 8 chân tiếp xúc (8 個接點) cho 4 cặp dây (8 sợi).",
        "vi": "RJ-45 = 8P8C → 8 chân tiếp xúc (8 個接點) cho 4 cặp dây (8 sợi)."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Phần thực hành bấm cáp xoắn đôi & Câu 5 phương án D (8P8C).",
        "vi": "Xem Chương 3 (Ch03) – Phần thực hành bấm cáp xoắn đôi & Câu 5 phương án D (8P8C)."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q022",
      "chapter": "ch03",
      "no": 22,
      "question": {
        "zh": "購買 RJ-45 網路接頭時，下列敘述何者正確？",
        "vi": "購買 RJ-45 網路接頭時，下列敘述何者正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "三叉式比較好",
          "vi": "三叉式比較好"
        },
        {
          "key": "B",
          "zh": "雙叉式比較好",
          "vi": "雙叉式比較好"
        },
        {
          "key": "C",
          "zh": "愈便宜愈好",
          "vi": "愈便宜愈好"
        },
        {
          "key": "D",
          "zh": "重量愈輕愈好",
          "vi": "重量愈輕愈好"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Trong thực hành bấm đầu mạng RJ-45, chân đồng mạ vàng loại 3 ngạnh (三叉式) có 3 răng bám chặt vào lõi dây đồng hơn loại 2 ngạnh (雙叉式), giúp tiếp xúc điện ổn định, chắc chắn và ít suy hao hơn.",
          "vi": "Trong thực hành bấm đầu mạng RJ-45, chân đồng mạ vàng loại 3 ngạnh (三叉式) có 3 răng bám chặt vào lõi dây đồng hơn loại 2 ngạnh (雙叉式), giúp tiếp xúc điện ổn định, chắc chắn và ít suy hao hơn."
        },
        "B": {
          "zh": "Chân 2 ngạnh (雙叉式) có ít điểm bám vào lõi dây hơn loại 3 ngạnh nên độ ổn định và độ bám cơ học kém hơn đối với cáp lõi cứng thông dụng.",
          "vi": "Chân 2 ngạnh (雙叉式) có ít điểm bám vào lõi dây hơn loại 3 ngạnh nên độ ổn định và độ bám cơ học kém hơn đối với cáp lõi cứng thông dụng."
        },
        "C": {
          "zh": "Đầu bấm quá rẻ thường dùng lớp mạ mỏng hoặc nhựa kém chất lượng, dễ gãy lẫy và oxy hóa gây mất kết nối.",
          "vi": "Đầu bấm quá rẻ thường dùng lớp mạ mỏng hoặc nhựa kém chất lượng, dễ gãy lẫy và oxy hóa gây mất kết nối."
        },
        "D": {
          "zh": "Trọng lượng nhẹ không phải tiêu chí đánh giá chất lượng dẫn điện hay độ bền của đầu RJ-45.",
          "vi": "Trọng lượng nhẹ không phải tiêu chí đánh giá chất lượng dẫn điện hay độ bền của đầu RJ-45."
        }
      },
      "tip": {
        "zh": "Mua đầu RJ-45 chọn loại chân đồng 3 ngạnh (三叉式) để kẹp chặt lõi dây hơn loại 2 ngạnh.",
        "vi": "Mua đầu RJ-45 chọn loại chân đồng 3 ngạnh (三叉式) để kẹp chặt lõi dây hơn loại 2 ngạnh."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Phần thực hành bấm cáp xoắn đôi bằng đầu nối RJ-45.",
        "vi": "Xem Chương 3 (Ch03) – Phần thực hành bấm cáp xoắn đôi bằng đầu nối RJ-45."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q023",
      "chapter": "ch03",
      "no": 23,
      "question": {
        "zh": "下列何者不是 VLAN 的特點？",
        "vi": "下列何者不是 VLAN 的特點？"
      },
      "options": [
        {
          "key": "A",
          "zh": "提高安全性",
          "vi": "提高安全性"
        },
        {
          "key": "B",
          "zh": "隔離廣播封包",
          "vi": "隔離廣播封包"
        },
        {
          "key": "C",
          "zh": "提升傳輸速率",
          "vi": "提升傳輸速率"
        },
        {
          "key": "D",
          "zh": "不受實體位置限制",
          "vi": "不受實體位置限制"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Nâng cao bảo mật (提高安全性) là một trong 3 đặc điểm chính của VLAN nhờ phân quyền truy cập giữa các nhóm.",
          "vi": "Nâng cao bảo mật (提高安全性) là một trong 3 đặc điểm chính của VLAN nhờ phân quyền truy cập giữa các nhóm."
        },
        "B": {
          "zh": "Cô lập gói tin quảng bá (隔離廣播封包) là chức năng cốt lõi đầu tiên của VLAN giúp giảm nhiễu mạng.",
          "vi": "Cô lập gói tin quảng bá (隔離廣播封包) là chức năng cốt lõi đầu tiên của VLAN giúp giảm nhiễu mạng."
        },
        "C": {
          "zh": "Đề bài hỏi điểm KHÔNG phải đặc trưng của VLAN. Theo mục 3-4, VLAN có 3 công dụng chính là cô lập gói tin quảng bá, vượt giới hạn vị trí vật lý để dễ quản lý và giới hạn truy cập tăng bảo mật; VLAN phân chia logic chứ không làm tăng tốc độ truyền dẫn vật lý (提升傳輸速率) của đường truyền hay cổng Switch.",
          "vi": "Đề bài hỏi điểm KHÔNG phải đặc trưng của VLAN. Theo mục 3-4, VLAN có 3 công dụng chính là cô lập gói tin quảng bá, vượt giới hạn vị trí vật lý để dễ quản lý và giới hạn truy cập tăng bảo mật; VLAN phân chia logic chứ không làm tăng tốc độ truyền dẫn vật lý (提升傳輸速率) của đường truyền hay cổng Switch."
        },
        "D": {
          "zh": "Không bị giới hạn vị trí vật lý (不受實體位置限制) là ưu điểm lớn của VLAN khi gom các máy ở nhiều tầng lầu vào cùng nhóm.",
          "vi": "Không bị giới hạn vị trí vật lý (不受實體位置限制) là ưu điểm lớn của VLAN khi gom các máy ở nhiều tầng lầu vào cùng nhóm."
        }
      },
      "tip": {
        "zh": "VLAN giúp mạng 'gọn – sạch quảng bá – bảo mật – linh hoạt vị trí', KHÔNG làm tăng tốc độ bit của đường truyền.",
        "vi": "VLAN giúp mạng 'gọn – sạch quảng bá – bảo mật – linh hoạt vị trí', KHÔNG làm tăng tốc độ bit của đường truyền."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 8: Ba chức năng cốt lõi của VLAN.",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 8: Ba chức năng cốt lõi của VLAN."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q024",
      "chapter": "ch03",
      "no": 24,
      "question": {
        "zh": "乙太網路的規格涵蓋以下哪一層？",
        "vi": "乙太網路的規格涵蓋以下哪一層？"
      },
      "options": [
        {
          "key": "A",
          "zh": "網路層",
          "vi": "網路層"
        },
        {
          "key": "B",
          "zh": "實體層",
          "vi": "實體層"
        },
        {
          "key": "C",
          "zh": "傳輸層",
          "vi": "傳輸層"
        },
        {
          "key": "D",
          "zh": "應用層",
          "vi": "應用層"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "Tầng mạng (Network Layer / 網路層) xử lý định tuyến và địa chỉ IP (như giao thức IP), nằm phía trên tầng liên kết của Ethernet.",
          "vi": "Tầng mạng (Network Layer / 網路層) xử lý định tuyến và địa chỉ IP (như giao thức IP), nằm phía trên tầng liên kết của Ethernet."
        },
        "B": {
          "zh": "Theo phần Tip mục 3-2-1, các đặc tả của Ethernet bao gồm cả tầng vật lý (Physical Layer / 實體層) và tầng liên kết dữ liệu (Data Link Layer / 鏈結層). Trong 4 đáp án chỉ có tầng vật lý (實體層) nằm trong phạm vi chuẩn Ethernet.",
          "vi": "Theo phần Tip mục 3-2-1, các đặc tả của Ethernet bao gồm cả tầng vật lý (Physical Layer / 實體層) và tầng liên kết dữ liệu (Data Link Layer / 鏈結層). Trong 4 đáp án chỉ có tầng vật lý (實體層) nằm trong phạm vi chuẩn Ethernet."
        },
        "C": {
          "zh": "Tầng vận chuyển (Transport Layer / 傳輸層, như TCP/UDP) không thuộc đặc tả của chuẩn Ethernet.",
          "vi": "Tầng vận chuyển (Transport Layer / 傳輸層, như TCP/UDP) không thuộc đặc tả của chuẩn Ethernet."
        },
        "D": {
          "zh": "Tầng ứng dụng (Application Layer / 應用層, như HTTP/FTP) hoàn toàn độc lập với chuẩn phần cứng Ethernet ở hai tầng dưới.",
          "vi": "Tầng ứng dụng (Application Layer / 應用層, như HTTP/FTP) hoàn toàn độc lập với chuẩn phần cứng Ethernet ở hai tầng dưới."
        }
      },
      "tip": {
        "zh": "Nhớ chắc: Chuẩn Ethernet (802.3) bao phủ đúng 2 tầng dưới cùng: Tầng 1 (實體層) + Tầng 2 (鏈結層).",
        "vi": "Nhớ chắc: Chuẩn Ethernet (802.3) bao phủ đúng 2 tầng dưới cùng: Tầng 1 (實體層) + Tầng 2 (鏈結層)."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 5: Phạm vi hai tầng của chuẩn Ethernet.",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 5: Phạm vi hai tầng của chuẩn Ethernet."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch03-q025",
      "chapter": "ch03",
      "no": 25,
      "question": {
        "zh": "以下何者是 IEEE 為 VLAN 制訂的標準？",
        "vi": "以下何者是 IEEE 為 VLAN 制訂的標準？"
      },
      "options": [
        {
          "key": "A",
          "zh": "802.1X",
          "vi": "802.1X"
        },
        {
          "key": "B",
          "zh": "802.16",
          "vi": "802.16"
        },
        {
          "key": "C",
          "zh": "802.15",
          "vi": "802.15"
        },
        {
          "key": "D",
          "zh": "802.1Q",
          "vi": "802.1Q"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "IEEE 802.1X là chuẩn kiểm soát truy cập mạng dựa trên cổng (Port-based Network Access Control) để xác thực người dùng/thiết bị, không phải chuẩn gắn thẻ VLAN.",
          "vi": "IEEE 802.1X là chuẩn kiểm soát truy cập mạng dựa trên cổng (Port-based Network Access Control) để xác thực người dùng/thiết bị, không phải chuẩn gắn thẻ VLAN."
        },
        "B": {
          "zh": "IEEE 802.16 là chuẩn mạng đô thị không dây băng thông rộng (WiMAX).",
          "vi": "IEEE 802.16 là chuẩn mạng đô thị không dây băng thông rộng (WiMAX)."
        },
        "C": {
          "zh": "IEEE 802.15 là chuẩn mạng cá nhân không dây WPAN (như Bluetooth, ZigBee).",
          "vi": "IEEE 802.15 là chuẩn mạng cá nhân không dây WPAN (như Bluetooth, ZigBee)."
        },
        "D": {
          "zh": "Theo mục 3-4, nhằm giải quyết việc VLAN của các hãng khác nhau không tương thích, IEEE đã đề xuất chuẩn 802.1Q; các Switch tuân thủ chuẩn 802.1Q dù khác hãng vẫn có thể kết nối VLAN với nhau.",
          "vi": "Theo mục 3-4, nhằm giải quyết việc VLAN của các hãng khác nhau không tương thích, IEEE đã đề xuất chuẩn 802.1Q; các Switch tuân thủ chuẩn 802.1Q dù khác hãng vẫn có thể kết nối VLAN với nhau."
        }
      },
      "tip": {
        "zh": "Chuẩn VLAN liên thông đa hãng = IEEE 802.1Q (chữ Q đại diện cho cơ chế gắn tag VLAN).",
        "vi": "Chuẩn VLAN liên thông đa hãng = IEEE 802.1Q (chữ Q đại diện cho cơ chế gắn tag VLAN)."
      },
      "theoryLink": {
        "zh": "Xem Chương 3 (Ch03) – Khái niệm 8: Chuẩn IEEE 802.1Q.",
        "vi": "Xem Chương 3 (Ch03) – Khái niệm 8: Chuẩn IEEE 802.1Q."
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    }
  ]
};
