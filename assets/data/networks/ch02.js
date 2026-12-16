// Computer Network CH02 data generated from sources/network-raw.json
export const chapter = {
  "id": "ch02",
  "title": {
    "zh": "數據通訊與傳輸媒介",
    "vi": "Truyền thông dữ liệu và môi trường truyền dẫn"
  },
  "note": null,
  "keyPoints": {
    "zh": "重點整理 \n1. 實體層負責將資料依媒介特性轉為訊號（銅線傳電流、光纖傳光訊號、無線傳電磁波）；數位資料／訊號具最小分階單位且不連續，因此抗雜訊與抗失真能力優於連續變化的類比訊號。\n2. 基頻傳輸直接控制電位狀態（如 NRZ、RZ、NRZI 及每位元強制跳變以內建時序的曼徹斯特／差動式曼徹斯特）；寬頻傳輸則透過調變器改變正弦載波的振幅 (ASK)、頻率 (FSK)、相位 (PSK) 或兩者結合 (QAM = PSK + ASK)，再由解調器分離還原。\n3. 類比「訊號頻寬」為最高與最低頻率之差（單位 Hz），網路「頻寬」為理論最大傳輸速率（單位 bps），實際有效速率則為「流通量 (Throughput)」；多工技術藉切分頻率 (FDM／保護帶)、光波長 (WDM) 或時槽 (同步／統計式 TDM) 讓多用戶共享媒介。\n4. 雙絞線藉由「兩兩對絞」抵銷電磁場干擾（對絞愈多抗干擾愈佳），分為無遮蔽式 (UTP，便宜普及) 與遮蔽式 (STP，抗干擾佳但較貴），主流規格為 Cat 6 (250 MHz)。\n5. 光纖由玻璃軸芯、低折射率被覆層與外皮構成，分為長距離高速的單模式 (SMF，5～10 μm) 與短距離的多模式 (MMF，50～100 μm)，具高速、抗 EMI 與高安全性優點但架設昂貴；無線電磁波恆以光速行進，頻率愈高則穿透力愈低、距離愈短。",
    "vi": "1. Tầng vật lý (Physical Layer) chuyển đổi dữ liệu thành tín hiệu phù hợp môi trường truyền (cáp đồng truyền dòng điện, cáp quang truyền ánh sáng, không dây truyền sóng điện từ); dữ liệu/tín hiệu số (Digital) có đơn vị phân bậc nhỏ nhất và phân bố rời rạc nên chống nhiễu tốt hơn tín hiệu tương tự (Analog).\n2. Truyền băng cơ bản (Baseband) điều khiển trực tiếp điện áp (NRZ, RZ, NRZI, và Manchester/Differential Manchester luôn đảo mức ở mỗi bit để tự đồng bộ); truyền băng rộng (Broadband) điều chế biên độ (ASK), tần số (FSK), pha (PSK) hoặc kết hợp (QAM = PSK + ASK) trên sóng mang hình sin rồi giải điều chế ở bên nhận.\n3. Băng thông tín hiệu tương tự tính bằng hiệu tần số (Hz), băng thông mạng là tốc độ tối đa lý thuyết (bps), còn tốc độ thực tế là Thông lượng (Throughput); kỹ thuật ghép kênh chia sẻ đường truyền qua tần số (FDM với dải bảo vệ Guard Band), bước sóng quang (WDM) hoặc khe thời gian (TDM đồng bộ / thống kê).\n4. Cáp xoắn đôi (Twisted Pair) xoắn từng cặp để triệt tiêu nhiễu điện từ (EMI), xoắn càng nhiều chống nhiễu càng tốt; gồm loại UTP (không bọc chống nhiễu, rẻ, phổ biến nhất) và STP (có bọc kim loại chống nhiễu tốt nhưng đắt), phổ biến chuẩn Cat 6 (250 MHz).\n5. Cáp quang gồm lõi thủy tinh (Core), lớp phản xạ chiết suất thấp (Cladding) và vỏ ngoài (Coating), chia thành đơn mode (SMF, 5–10 μm, đi xa) và đa mode (MMF, 50–100 μm, cự ly ngắn), tốc độ cao và miễn nhiễm EMI nhưng chi phí lắp đặt cao; sóng điện từ luôn truyền với vận tốc ánh sáng, tần số càng cao thì xuyên vật cản càng kém và cự ly càng ngắn."
  },
  "concepts": [
    {
      "id": "ch02-c01",
      "no": 1,
      "title": {
        "zh": "實體層的工作與傳輸訊號類型 (Physical Layer & Signal Types)",
        "vi": "Chức năng tầng vật lý và các loại tín hiệu truyền dẫn (Physical Layer & Signal Types)"
      },
      "definition": {
        "zh": "OSI 第 1 層「實體層 (Physical Layer)」的核心任務，是將要傳輸的資料依照傳輸媒介 (Media) 的物理特性轉換成對應的「訊號 (Signal)」送入媒介；接收端再從傳輸媒介讀入訊號並還原成原始資料。",
        "vi": "Nhiệm vụ cốt lõi của Tầng vật lý (Physical Layer – Tầng 1 trong mô hình OSI) là chuyển đổi dữ liệu cần truyền thành Tín hiệu (Signal) phù hợp với đặc tính vật lý của Môi trường truyền dẫn (Transmission Media) rồi đưa vào đường truyền; ở phía thu, tầng này đọc tín hiệu từ môi trường truyền dẫn và khôi phục lại thành dữ liệu ban đầu."
      },
      "why": {
        "zh": "不同實體傳輸媒介無法直接理解上層的邏輯位元 0 與 1，且各自能承載的物理現象不同（例如銅線只能傳導電流、光纖只能傳遞光波）。因此需要實體層統一負責「資料與物理訊號之間的雙向轉換」，讓上層協定不必關心底層媒介差異。",
        "vi": "Các môi trường truyền dẫn vật lý không thể trực tiếp hiểu các bit logic 0 và 1 ở tầng trên, đồng thời mỗi loại môi trường chỉ truyền tải được một dạng hiện tượng vật lý khác nhau (dây đồng dẫn dòng điện, sợi quang truyền ánh sáng). Vì vậy cần Tầng vật lý đảm nhiệm việc chuyển đổi hai chiều giữa dữ liệu và tín hiệu vật lý, giúp các giao thức tầng trên không phải phụ thuộc vào phần cứng đường truyền."
      },
      "content": {
        "zh": "• 實體層資料傳輸四步驟\n– 步驟 1（傳送端）：將待傳送的資料轉換成對應媒介的物理訊號。\n– 步驟 2（傳送端）：將轉換後的訊號送入傳輸媒介。\n– 步驟 3（接收端）：從傳輸媒介中讀入或接收訊號。\n– 步驟 4（接收端）：將接收到的訊號還原成原始資料。\n• 三大傳輸媒介與承載訊號\n– 銅質纜線 (Copper Cable)：承載「電流」訊號。\n– 光纖纜線 (Optical Fiber)：承載「光」訊號。\n– 無線通訊 (Wireless Communication)：在空氣中傳遞「電磁波」訊號。\n– 儘管各媒介承載的訊號類型與物理特性各異，將資料轉換為訊號的核心脈絡大致相同。\n\n公式／規則／範例：\n▪ 銅質纜線 → 電流訊號；光纖纜線 → 光訊號；無線通訊 → 電磁波訊號。",
        "vi": "• 4 bước truyền dữ liệu tại Tầng vật lý (Physical Layer)\n– Bước 1 (Bên gửi – Sender): Chuyển đổi dữ liệu thành tín hiệu vật lý tương ứng với môi trường.\n– Bước 2 (Bên gửi – Sender): Đưa tín hiệu vừa chuyển đổi vào môi trường truyền dẫn.\n– Bước 3 (Bên nhận – Receiver): Đọc hoặc thu nhận tín hiệu từ môi trường truyền dẫn.\n– Bước 4 (Bên nhận – Receiver): Khôi phục tín hiệu thu được trở lại thành dữ liệu ban đầu.\n• 3 loại môi trường truyền dẫn và tín hiệu tương ứng\n– Cáp đồng (Copper Cable): Mang tín hiệu dòng điện (Electric Current Signal).\n– Cáp quang (Optical Fiber): Mang tín hiệu ánh sáng (Light Signal).\n– Truyền thông không dây (Wireless Communication): Truyền tín hiệu sóng điện từ (Electromagnetic Wave Signal) trong không khí.\n– Mặc dù mỗi môi trường mang loại tín hiệu và đặc tính vật lý khác nhau, quy trình chuyển đổi dữ liệu thành tín hiệu đều tuân theo mạch logic chung.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Cáp đồng → Tín hiệu dòng điện (Electric Current); Cáp quang → Tín hiệu ánh sáng (Light); Không dây → Sóng điện từ (Electromagnetic Wave)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "傳輸媒介類型",
              "承載訊號類型",
              "傳送端轉換動作",
              "接收端還原動作"
            ],
            "rows": [
              [
                "銅質纜線（雙絞線、同軸電纜）",
                "電流訊號",
                "將資料轉換為電流／電位訊號送入纜線",
                "讀入電流訊號並還原成資料"
              ],
              [
                "光纖纜線",
                "光訊號",
                "將資料轉換為光波訊號送入光纖",
                "讀入光訊號並還原成資料"
              ],
              [
                "無線通訊（空氣）",
                "電磁波訊號",
                "透過天線送出電磁波訊號",
                "透過天線接收電磁波並回復為電流與資料"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Loại môi trường truyền dẫn",
              "Loại tín hiệu mang theo",
              "Thao tác chuyển đổi ở bên gửi",
              "Thao tác khôi phục ở bên nhận"
            ],
            "rows": [
              [
                "Cáp đồng (Twisted Pair, Coaxial Cable)",
                "Tín hiệu dòng điện (Current Signal)",
                "Chuyển dữ liệu thành tín hiệu dòng điện/điện áp đưa vào cáp",
                "Đọc tín hiệu dòng điện và khôi phục thành dữ liệu"
              ],
              [
                "Cáp quang (Optical Fiber)",
                "Tín hiệu ánh sáng (Light Signal)",
                "Chuyển dữ liệu thành xung ánh sáng đưa vào sợi quang",
                "Đọc tín hiệu ánh sáng và khôi phục thành dữ liệu"
              ],
              [
                "Truyền thông không dây (Air)",
                "Sóng điện từ (Electromagnetic Wave)",
                "Phát sóng điện từ ra không trung qua ăng-ten (Antenna)",
                "Thu sóng điện từ qua ăng-ten và chuyển lại thành dòng điện, dữ liệu"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch02-c02",
      "no": 2,
      "title": {
        "zh": "數位與類比資料／訊號 (Digital vs. Analog Data & Signals)",
        "vi": "Dữ liệu & Tín hiệu Số vs. Tương tự (Digital vs. Analog Data & Signals)"
      },
      "definition": {
        "zh": "「數位 (Digital)」資料或訊號的值與狀態為可計數的有限個數，具有最小分階單位；「類比 (Analog)」資料或訊號的值與狀態則在連續範圍內變化，具有無限多種可能而無法細數。",
        "vi": "Dữ liệu/tín hiệu Số (Digital) có tập giá trị hoặc trạng thái hữu hạn, đếm được và có đơn vị phân bậc nhỏ nhất; ngược lại, dữ liệu/tín hiệu Tương tự (Analog) biến thiên trong một dải liên tục với vô số khả năng không thể đếm hết."
      },
      "why": {
        "zh": "早期電話等類比通訊直接以連續電流模擬聲音震動，但長距離傳輸時容易因雜訊與失真而累積誤差、難以完全復原。將資料與訊號數位化為有限分階狀態後，接收端只需判斷離散門檻即可濾除小幅度雜訊，大幅提升傳輸可靠度。",
        "vi": "Truyền thông tương tự đời đầu (như điện thoại truyền thống) dùng dòng điện biến thiên liên tục theo dao động âm thanh, nên khi truyền xa rất dễ bị nhiễu (Noise) và méo dạng (Distortion) tích tụ khó khôi phục nguyên vẹn. Việc số hóa thành các mức rời rạc giúp bên nhận chỉ cần đối chiếu ngưỡng phân bậc để lọc bỏ nhiễu nhỏ, nâng cao độ tin cậy."
      },
      "content": {
        "zh": "• 數位資料與類比資料的本質差異\n– 數位資料 (Digital Data)：由可計數的資訊元素組成，有最小分階單位且沒有更小的中間值，呈現「不連續的分布」（繪製成圖為不連續的分散線段）。\n– 類比資料 (Analog Data)：由不可數的連續範圍組成，刻度之間存在無限多種可能值，資料沒有分階，呈現「平滑的連續分布」（繪製成圖為平滑的連續線）。\n• 數位訊號與類比訊號的抗雜訊能力\n– 數位訊號 (Digital Signal)：訊號狀態為可計數的有限類型（例如以 +1V 與 -1V 高低電位分別代表數位資料 0 與 1）。\n– 類比訊號 (Analog Signal)：訊號狀態隨物理量連續變化（例如傳統電話中電流大小隨聲音震動而有無限多種變動）。\n– 抗雜訊優勢：由於數位訊號有明確分階，傳送 +1V 時若中途混入 -0.1V 雜訊變成 +0.9V，接收端仍會判定為 +1V，無形中過濾掉雜訊影響；因此數位訊號抗雜訊與抗失真能力較類比訊號佳。\n\n公式／規則／範例：\n▪ 數位範例（電子溫度計）：最小分階單位 0.1 度，範圍 0～50 度，共有 0、0.1、0.2、…、49.9、50 共 501 種讀數（另有電子錶、耳溫槍）。\n▪ 類比範例（傳統水銀溫度計）：刻度間存在 24.1、24.11、24.1112 等無限多種可能（另有傳統電話電流、AM/FM 廣播訊號）。\n▪ 抗雜訊範例：傳送端送出 +1V，中途混入 -0.1V 雜訊成為 +0.9V，接收端仍視為 +1V 並還原原始數位訊號。",
        "vi": "• Khác biệt bản chất giữa Dữ liệu số (Digital Data) và Dữ liệu tương tự (Analog Data)\n– Dữ liệu số (Digital Data): Cấu thành từ các phần tử thông tin đếm được, có đơn vị phân bậc nhỏ nhất và không có giá trị trung gian nhỏ hơn, tạo phân bố rời rạc (Discrete Distribution – vẽ đồ thị là các đoạn rời rạc).\n– Dữ liệu tương tự (Analog Data): Cấu thành từ dải giá trị liên tục không đếm được, giữa hai vạch chia luôn tồn tại vô hạn giá trị khả dĩ, không phân bậc, tạo phân bố liên tục trơn (Smooth Continuous Line).\n• Khả năng chống nhiễu của Tín hiệu số (Digital Signal) và Tín hiệu tương tự (Analog Signal)\n– Tín hiệu số (Digital Signal): Trạng thái tín hiệu có số lượng hữu hạn đếm được (ví dụ dùng 2 mức điện áp +1V và -1V lần lượt biểu diễn bit 0 và 1).\n– Tín hiệu tương tự (Analog Signal): Trạng thái tín hiệu biến đổi liên tục (ví dụ cường độ dòng điện trong hệ thống điện thoại truyền thống biến đổi vô hạn theo rung động âm thanh).\n– Ưu thế chống nhiễu (Noise Immunity): Nhờ tín hiệu số có phân bậc rõ ràng, nếu bên gửi phát +1V và bị nhiễu -0.1V làm tụt xuống +0.9V, bên nhận vẫn nhận diện là +1V, vô hình trung lọc bỏ tác động của nhiễu tốt hơn tín hiệu tương tự.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Ví dụ Dữ liệu số (Digital Data): Nhiệt kế điện tử (Electronic Thermometer) có bước nhảy nhỏ nhất 0.1°C, dải đo 0–50°C → chỉ có đúng 501 giá trị (0, 0.1, …, 50); ngoài ra còn có đồng hồ điện tử, súng đo nhiệt độ tai (Ear Thermometer).\n▪ Ví dụ Dữ liệu tương tự (Analog Data): Nhiệt kế thủy ngân truyền thống (Mercury Thermometer) có thể nhận vô số giá trị giữa hai vạch như 24.1, 24.11, 24.1112; ngoài ra còn có dòng điện thoại truyền thống, đài phát thanh AM/FM.\n▪ Ví dụ chống nhiễu: Phát +1V + nhiễu (-0.1V) = +0.9V → bên nhận vẫn hiểu là +1V và khôi phục đúng tín hiệu số ban đầu."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "數位 (Digital)",
              "類比 (Analog)"
            ],
            "rows": [
              [
                "數值／狀態集合",
                "可計數的有限個數，有最小分階單位",
                "連續範圍內無限多種可能，無法細數"
              ],
              [
                "中間值存在與否",
                "無更小的中間元素",
                "任兩刻度間仍存在無限多個中間元素"
              ],
              [
                "時間分布圖形",
                "不連續的分散線段",
                "平滑的連續曲線"
              ],
              [
                "抗雜訊與失真能力",
                "較佳（可依分階電位過濾小幅雜訊）",
                "較差（雜訊會直接疊加於連續波形上）"
              ],
              [
                "課本實例",
                "電子溫度計、電子錶、耳溫槍、+1V/-1V 電位訊號",
                "傳統水銀溫度計、傳統電話電流、AM/FM 廣播電台"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "Số (Digital)",
              "Tương tự (Analog)"
            ],
            "rows": [
              [
                "Tập giá trị / trạng thái",
                "Hữu hạn, đếm được, có đơn vị phân bậc nhỏ nhất",
                "Liên tục với vô hạn giá trị khả dĩ, không đếm được"
              ],
              [
                "Giá trị trung gian",
                "Không tồn tại phần tử trung gian nhỏ hơn",
                "Luôn tồn tại vô số giá trị giữa hai vạch chia"
              ],
              [
                "Đồ thị phân bố theo thời gian",
                "Các đoạn rời rạc, không liên tục (Discrete)",
                "Đường cong liên tục trơn mượt (Continuous)"
              ],
              [
                "Khả năng chống nhiễu & méo",
                "Tốt hơn (dựa vào ngưỡng phân bậc để lọc nhiễu nhỏ)",
                "Kém hơn (nhiễu cộng trực tiếp vào dạng sóng liên tục)"
              ],
              [
                "Ví dụ trong giáo trình",
                "Nhiệt kế điện tử, đồng hồ điện tử, nhiệt kế đo tai, tín hiệu +1V/-1V",
                "Nhiệt kế thủy ngân, điện thoại truyền thống, đài phát thanh AM/FM"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch02-c03",
      "no": 3,
      "title": {
        "zh": "基頻傳輸、寬頻傳輸與調變／解調變 (Baseband vs. Broadband, Modulation & Demodulation)",
        "vi": "Truyền dẫn Băng cơ bản, Băng rộng và Điều chế / Giải điều chế (Baseband vs. Broadband, Modulation & Demodulation)"
      },
      "definition": {
        "zh": "實體層的訊號傳輸分為兩大類：「基頻 (Baseband) 傳輸」是直接控制訊號狀態（如電位高低）；「寬頻 (Broadband) 傳輸」則是先產生正弦波作為「載波 (Carrier)」，藉由改變載波的物理特性來承載資料，抵達接收端後再將資料與載波分離。",
        "vi": "Phương thức truyền tín hiệu chia làm hai nhóm lớn: Truyền dẫn băng cơ bản (Baseband Transmission) điều khiển trực tiếp trạng thái tín hiệu (như mức điện áp cao/thấp); Truyền dẫn băng rộng (Broadband Transmission) điều khiển trạng thái của Sóng mang (Carrier Wave) hình sin để mang dữ liệu đi xa rồi tách ra ở phía thu."
      },
      "why": {
        "zh": "單純直接改變電位高低的基頻訊號難以有效利用無線電頻譜或在長距離類比通道中分頻共存。透過高頻正弦波作為載波並進行調變，就能把資料載送到空氣或特定頻帶中傳輸，並允許不同頻道的訊號同時傳送而不互相混雜。",
        "vi": "Tín hiệu băng cơ bản chỉ đổi điện áp trực tiếp khó tận dụng hiệu quả phổ vô tuyến hoặc ghép nhiều kênh cùng lúc trên kênh truyền tương tự đường dài. Khi sử dụng sóng sin tần số cao làm sóng mang và điều biến các đặc tính vật lý của nó, dữ liệu có thể truyền qua không gian hoặc chia thành nhiều kênh độc lập."
      },
      "content": {
        "zh": "• 基頻傳輸與寬頻傳輸的區別\n– 基頻傳輸 (Baseband)：直接控制訊號狀態；以銅質纜線為例，傳送端直接改變電位高低送出脈衝，接收端直接依電位狀態還原資料。\n– 寬頻傳輸 (Broadband)：控制載波訊號狀態；以正弦波作為載波（用來載送資料的電波），將資料加入載波中一齊送出，再由接收端與基準正弦波比較後取出資料。\n– 名詞辨析：市場上 ISP 廣告的「寬頻上網」指傳輸速率較快（英文對應 Wideband），與實體層透過載波調變的寬頻 (Broadband) 屬於不同概念。\n• 調變與解調變的運作流程\n– 調變 (Modulation)：將資料加入載波（改變正弦波的振幅、頻率或相位）的動作，由「調變器 (Modulator)」執行。\n– 解調變 (Demodulation)：將資料與載波分離、過濾物理特性變動並還原資料的動作，由「解調器 (Demodulator)」執行。\n– 調變輸入類型：調變未必只是數位轉類比，也可以是類比轉類比；例如 AM 與 FM 廣播電台皆是將類比聲音訊號加入載波中，輸出仍為類比訊號。\n\n公式／規則／範例：\n▪ 寬頻傳送 4 步驟：1. 載波產生器輸出正弦波 → 2. 調變器依資料改變正弦波物理特性並送出 → 3. 解調器將收到的訊號與正弦波比較過濾變動 → 4. 還原出原始資料。",
        "vi": "• Phân biệt Truyền dẫn băng cơ bản (Baseband) và Băng rộng (Broadband)\n– Truyền dẫn băng cơ bản (Baseband): Điều khiển trực tiếp trạng thái tín hiệu; ví dụ trên cáp đồng, bộ phát thay đổi trực tiếp điện áp cao/thấp và bộ thu đọc thẳng mức điện áp để khôi phục dữ liệu.\n– Truyền dẫn băng rộng (Broadband): Điều khiển trạng thái Sóng mang (Carrier Wave – sóng điện từ hình sin dùng để chuyên chở dữ liệu); dữ liệu được ghép vào sóng mang gửi đi, tới đích được tách ra khỏi sóng mang.\n– Lưu ý thuật ngữ: Từ 'băng rộng' trong quảng cáo internet (Wideband – tốc độ truyền nhanh) khác với khái niệm Broadband (truyền bằng sóng mang điều chế) ở Tầng vật lý.\n• Quy trình Điều chế (Modulation) và Giải điều chế (Demodulation)\n– Điều chế (Modulation): Hành động đưa dữ liệu vào sóng mang (làm biến đổi biên độ, tần số hoặc pha của sóng sin), thực hiện bởi Bộ điều chế (Modulator).\n– Giải điều chế (Demodulation): Hành động tách dữ liệu khỏi sóng mang bằng cách so sánh tín hiệu thu được với sóng sin chuẩn để lọc ra sự biến đổi, thực hiện bởi Bộ giải điều chế (Demodulator).\n– Loại tín hiệu đầu vào: Điều chế không nhất thiết chỉ chuyển tín hiệu số sang tương tự, mà còn có thể chuyển tương tự sang tương tự (ví dụ đài phát thanh AM và FM đưa tín hiệu âm thanh tương tự vào sóng mang, kết quả vẫn là tín hiệu tương tự).\n\nCông thức / Quy tắc / Ví dụ:\n▪ 4 bước truyền băng rộng (Broadband): 1. Bộ tạo sóng mang xuất sóng sin → 2. Modulator thay đổi đặc tính vật lý sóng sin theo dữ liệu → 3. Demodulator so sánh tín hiệu nhận được với sóng sin chuẩn → 4. Khôi phục dữ liệu gốc."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "基頻傳輸 (Baseband)",
              "寬頻傳輸 (Broadband)"
            ],
            "rows": [
              [
                "核心運作方式",
                "直接控制訊號狀態（如電位高低）",
                "控制載波 (Carrier) 正弦波的物理特性"
              ],
              [
                "是否使用載波",
                "否",
                "是（以正弦波作為載波）"
              ],
              [
                "關鍵硬體／程式元件",
                "傳送器、接收器",
                "載波產生器、調變器 (Modulator)、解調器 (Demodulator)"
              ],
              [
                "常見應用／技術",
                "NRZ、RZ、NRZI、曼徹斯特編碼",
                "ASK、FSK、PSK、QAM、AM/FM 廣播"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "Truyền dẫn băng cơ bản (Baseband)",
              "Truyền dẫn băng rộng (Broadband)"
            ],
            "rows": [
              [
                "Cơ chế cốt lõi",
                "Điều khiển trực tiếp trạng thái tín hiệu (điện áp cao/thấp)",
                "Điều khiển đặc tính vật lý của Sóng mang (Carrier Wave)"
              ],
              [
                "Sử dụng sóng mang",
                "Không",
                "Có (dùng sóng sin làm sóng mang)"
              ],
              [
                "Thành phần thực thi chính",
                "Bộ phát (Transmitter), Bộ thu (Receiver)",
                "Bộ tạo sóng mang, Bộ điều chế (Modulator), Bộ giải điều chế (Demodulator)"
              ],
              [
                "Kỹ thuật / Ứng dụng tiêu biểu",
                "NRZ, RZ, NRZI, Manchester",
                "ASK, FSK, PSK, QAM, phát thanh AM/FM"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch02-c04",
      "no": 4,
      "title": {
        "zh": "基頻編碼技術 (Baseband Encoding: NRZ, RZ, NRZI, Manchester, Differential Manchester)",
        "vi": "Kỹ thuật mã hóa băng cơ bản (Baseband Encoding: NRZ, RZ, NRZI, Manchester, Differential Manchester)"
      },
      "definition": {
        "zh": "利用二階訊號（高電位與低電位兩種邏輯狀態）將二進位資料 0 與 1 轉換為基頻脈衝波形的五種經典編碼規則：NRZ、RZ、NRZI、曼徹斯特 (Manchester) 與差動式曼徹斯特 (Differential Manchester)。",
        "vi": "Năm quy tắc mã hóa dùng tín hiệu hai mức (Two-level Signal: điện áp cao và điện áp thấp) để biểu diễn chuỗi bit 0 và 1 ở chế độ băng cơ bản gồm: NRZ, RZ, NRZI, Manchester và Differential Manchester."
      },
      "why": {
        "zh": "最原始的 NRZ 直接以高／低電位代表 1／0，但在連續出現多個 0 或 1 時電位長期不變，接收端容易遺失位元邊界而發生取樣錯位。因此工程師陸續設計出 RZ、NRZI，進而發展出每個位元中央皆強制跳變電位的曼徹斯特系列編碼以內建時序同步資訊。",
        "vi": "Phương pháp sơ khai nhất là NRZ gán trực tiếp mức cao/thấp cho 1/0, nhưng khi gặp chuỗi dài các bit 0 hoặc 1 giống nhau thì điện áp đứng yên, khiến bên nhận dễ mất đồng bộ ranh giới bit và lấy mẫu sai. Do đó các kỹ thuật RZ, NRZI và đặc biệt là dòng mã hóa Manchester (luôn đảo mức điện áp ở giữa mỗi bit) ra đời để nhúng sẵn tín hiệu đồng bộ thời gian."
      },
      "content": {
        "zh": "• 非強制中點跳變編碼：NRZ、RZ、NRZI\n– NRZ (Nonreturn-To-Zero，不歸零)：最原始的基頻傳輸方式；1 = 高電位，0 = 低電位。\n– RZ (Return-To-Zero，回歸零)：1 = 前半個週期保持高電位，後半個週期降到低電位；0 = 全週期維持低電位。\n– NRZI (Nonreturn-To-Zero-Inverted，不回歸零反轉)：以是否轉換電位判斷；1 = 變換電位狀態（高變低或低變高），0 = 不變換電位狀態。\n• 自帶時序同步編碼：曼徹斯特與差動式曼徹斯特\n– 曼徹斯特 (Manchester)：固定在每個位元中變換電位狀態；1 = 由低電位轉變到高電位 (↑)，0 = 由高電位轉變到低電位 (↓)。\n– 差動式曼徹斯特 (Differential Manchester)：沿襲曼徹斯特固定在每個位元中變換電位狀態的作法，但依與前一位元變化方向的差異編碼；1 = 顛倒前一個位元的變化方向（如前一個由高變低，則改為由低變高），0 = 維持前一個位元的變化方向（如前一個由高變低，則仍由高變低）。\n\n公式／規則／範例：\n▪ NRZ：1=高、0=低。\n▪ RZ：1=前半高後半低、0=低。\n▪ NRZI：1=電位反轉、0=電位不變。\n▪ Manchester：1=低→高 (↑)、0=高→低 (↓)。\n▪ Differential Manchester：1=變化方向與前一位元相反、0=變化方向與前一位元相同。",
        "vi": "• Các mã không bắt buộc đảo mức giữa mọi bit: NRZ, RZ, NRZI\n– NRZ (Nonreturn-To-Zero): Phương thức băng cơ bản sơ khai nhất; bit 1 = điện áp cao, bit 0 = điện áp thấp.\n– RZ (Return-To-Zero): Bit 1 = nửa chu kỳ đầu giữ điện áp cao, nửa chu kỳ sau hạ về điện áp thấp; bit 0 = giữ nguyên điện áp thấp.\n– NRZI (Nonreturn-To-Zero-Inverted): Mã hóa theo sự chuyển đổi điện áp; bit 1 = đảo trạng thái điện áp (cao xuống thấp hoặc thấp lên cao), bit 0 = giữ nguyên không đổi điện áp.\n• Các mã tự đồng bộ (Self-clocking): Manchester & Differential Manchester\n– Manchester: Cố định luôn chuyển đổi trạng thái điện áp trong mỗi bit; bit 1 = chuyển từ thấp lên cao (↑), bit 0 = chuyển từ cao xuống thấp (↓).\n– Differential Manchester: Kế thừa việc chuyển đổi điện áp cố định trong mỗi bit, nhưng xét theo chiều biến đổi của bit trước đó; bit 1 = đảo ngược chiều biến đổi của bit trước (ví dụ bit trước từ cao xuống thấp thì bit này từ thấp lên cao), bit 0 = giữ nguyên chiều biến đổi của bit trước.\n\nCông thức / Quy tắc / Ví dụ:\n▪ NRZ: 1 = cao, 0 = thấp.\n▪ RZ: 1 = nửa đầu cao nửa sau thấp, 0 = thấp.\n▪ NRZI: 1 = đảo điện áp, 0 = không đổi điện áp.\n▪ Manchester: 1 = thấp → cao (↑), 0 = cao → thấp (↓).\n▪ Differential Manchester: 1 = ngược chiều chuyển đổi của bit trước, 0 = cùng chiều chuyển đổi với bit trước."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "編碼技術",
              "位元 1 的定義",
              "位元 0 的定義",
              "每位元固定電位變換（自含時序）"
            ],
            "rows": [
              [
                "NRZ（不歸零）",
                "高電位",
                "低電位",
                "無"
              ],
              [
                "RZ（回歸零）",
                "前半週期高電位，後半週期降回低電位",
                "低電位",
                "僅傳送 1 時前半高轉後半低"
              ],
              [
                "NRZI（不回歸零反轉）",
                "變換電位狀態",
                "不變換電位狀態",
                "僅傳送 1 時反轉電位"
              ],
              [
                "Manchester（曼徹斯特）",
                "由低電位轉變到高電位 (↑)",
                "由高電位轉變到低電位 (↓)",
                "有（每個位元皆變換）"
              ],
              [
                "Differential Manchester（差動式曼徹斯特）",
                "顛倒前一位元的變化方向",
                "維持前一位元的變化方向",
                "有（每個位元皆變換）"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Kỹ thuật mã hóa",
              "Quy tắc cho bit 1",
              "Quy tắc cho bit 0",
              "Chuyển mức cố định ở mọi bit (tự đồng bộ)"
            ],
            "rows": [
              [
                "NRZ (Nonreturn-To-Zero)",
                "Điện áp cao",
                "Điện áp thấp",
                "Không"
              ],
              [
                "RZ (Return-To-Zero)",
                "Nửa chu kỳ đầu cao, nửa sau hạ xuống thấp",
                "Điện áp thấp",
                "Chỉ khi truyền bit 1"
              ],
              [
                "NRZI (Nonreturn-To-Zero-Inverted)",
                "Đảo trạng thái điện áp",
                "Không đổi trạng thái điện áp",
                "Chỉ khi truyền bit 1"
              ],
              [
                "Manchester",
                "Từ điện áp thấp chuyển lên cao (↑)",
                "Từ điện áp cao chuyển xuống thấp (↓)",
                "Có (mọi bit đều chuyển mức)"
              ],
              [
                "Differential Manchester",
                "Đảo ngược chiều chuyển mức của bit trước",
                "Duy trì cùng chiều chuyển mức với bit trước",
                "Có (mọi bit đều chuyển mức)"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch02-c05",
      "no": 5,
      "title": {
        "zh": "寬頻調變技術 (Broadband Modulation: ASK, FSK, PSK, QAM)",
        "vi": "Kỹ thuật điều chế băng rộng (Broadband Modulation: ASK, FSK, PSK, QAM)"
      },
      "definition": {
        "zh": "寬頻傳輸藉由改變載波正弦波的「振幅 (Amplitude)」、「頻率 (Frequency)」或「相位 (Phase)」三種基本物理特性來編碼資料；數位載波調變主要包含 ASK、FSK、PSK，以及結合兩者的綜合調變技術 QAM。",
        "vi": "Truyền dẫn băng rộng mã hóa dữ liệu bằng cách thay đổi 3 đặc tính vật lý cơ bản của sóng mang hình sin: Biên độ (Amplitude), Tần số (Frequency) và Pha (Phase); tương ứng với các kỹ thuật số hóa ASK, FSK, PSK và kỹ thuật kết hợp QAM."
      },
      "why": {
        "zh": "單一物理特性的二階調變（如 ASK、FSK、BPSK）每個訊號僅能傳遞 1 個位元，且純粹切分太多相位的 16-PSK 因相鄰相位差距過小導致錯誤率過高。為在有限頻帶內大幅提升單一訊號承載的位元數並兼顧正確率，遂結合振幅與相位變化的 QAM 調變技術。",
        "vi": "Các kỹ thuật điều chế nhị phân đơn lẻ (ASK, FSK, BPSK) chỉ truyền được 1 bit trên mỗi ký hiệu tín hiệu, còn việc chia pha quá dày như 16-PSK khiến khoảng cách pha quá hẹp và tỷ lệ lỗi tăng vọt. Kỹ thuật QAM kết hợp đồng thời cả biên độ và pha giúp tăng mạnh số bit mỗi sóng mang truyền tải mà vẫn kiểm soát được sai số."
      },
      "content": {
        "zh": "• 三種基本載波調變技術\n– 振幅調變 (AM)／振幅偏移鍵制 (ASK, Amplitude Shift Keying)：控制載波振幅強弱，最簡單方式為振幅較弱代表 0、振幅較強代表 1。\n– 頻率調變 (FM)／頻率偏移鍵制 (FSK, Frequency Shift Keying)：控制載波頻率高低，頻率較低代表 0、頻率較高代表 1。\n– 相位調變 (PM)／相位偏移鍵制 (PSK, Phase Shift Keying)：控制波形在特定時間點的角度偏移量 (Shift) 來表示資料。\n• PSK 進階家族：BPSK、DBPSK、QPSK 與高階 PSK\n– BPSK (Binary PSK)：與原始載波比較，相位偏移 0° 代表 1，相位偏移 180° 代表 0。\n– DBPSK (Differential BPSK，差動式 BPSK)：相對於上一個訊號的相位偏移量，相位偏移 180° 表示 1，相位偏移 0° 表示 0。\n– QPSK (Quadrature PSK) 與 DQPSK：將相位細分為 4 種（例如 45°=11、135°=01、225°=00、315°=10，各相差 90°），單一訊號可傳遞 2 位元，傳輸資料量為 BPSK 的兩倍；DQPSK 為其差動版本。\n– 8-PSK／16-PSK：8-PSK 有 8 種相位偏移（每訊號 3 bits）；16-PSK 每訊號 4 bits，但因相位變化間距太小導致錯誤率過高而極少使用。\n• 正交振幅調變技術 (QAM, Quadrature Amplitude Modulation)\n– 綜合型調變：同時結合 ASK 與 PSK（同時控制載波的「振幅強度」與「相位偏移量」），讓單一載波訊號代表更多位元。\n– 常見規格與權衡：常見有 16-QAM、64-QAM、256-QAM，最新規格達 1024-QAM；相較 16-PSK 錯誤率低，但因須同時檢測相位與振幅，增加了 QAM 解調器的硬體複雜度。\n\n公式／規則／範例：\n▪ 載波三大基本調變特性：振幅 (AM/ASK)、頻率 (FM/FSK)、相位 (PM/PSK)。\n▪ QAM = PSK + ASK（同時調變相位偏移量與振幅強度）。\n▪ 單訊號位元數：BPSK = 1 bit；QPSK = 2 bits（BPSK 的 2 倍）；8-PSK = 3 bits；16-PSK = 4 bits。",
        "vi": "• 3 kỹ thuật điều chế sóng mang cơ bản\n– Điều chế biên độ (AM) / Khóa dịch biên độ (ASK – Amplitude Shift Keying): Điều khiển độ lớn biên độ sóng mang; cách đơn giản nhất là biên độ yếu biểu diễn 0, biên độ mạnh biểu diễn 1.\n– Điều chế tần số (FM) / Khóa dịch tần số (FSK – Frequency Shift Keying): Điều khiển tần số sóng mang; tần số thấp biểu diễn 0, tần số cao biểu diễn 1.\n– Điều chế pha (PM) / Khóa dịch pha (PSK – Phase Shift Keying): Điều khiển độ dịch pha (Phase Shift) tại các thời điểm của dạng sóng để biểu diễn bit.\n• Họ kỹ thuật PSK: BPSK, DBPSK, QPSK và PSK bậc cao\n– BPSK (Binary PSK): So với sóng mang gốc, dịch pha 0° đại diện cho 1 và dịch pha 180° đại diện cho 0.\n– DBPSK (Differential BPSK): So với tín hiệu liền trước đó, dịch pha 180° biểu diễn 1 và dịch pha 0° biểu diễn 0.\n– QPSK (Quadrature PSK) & DQPSK: Chia làm 4 mức pha cách nhau 90° (45°=11, 135°=01, 225°=00, 315°=10), giúp 1 tín hiệu truyền được 2 bit (tốc độ gấp đôi BPSK); DQPSK là phiên bản vi sai của QPSK.\n– 8-PSK / 16-PSK: 8-PSK có 8 mức pha (3 bits/tín hiệu); 16-PSK truyền 4 bits/tín hiệu nhưng ít được dùng vì khoảng cách giữa các pha quá nhỏ gây tỷ lệ lỗi quá cao.\n• Điều chế biên độ cầu phương (QAM – Quadrature Amplitude Modulation)\n– Điều chế tổng hợp: QAM = PSK + ASK, đồng thời điều khiển cả 'cường độ biên độ' (Amplitude) lẫn 'độ dịch pha' (Phase Shift) để một sóng mang đại diện cho nhiều bit hơn.\n– Các chuẩn phổ biến và đánh đổi: Gồm 16-QAM, 64-QAM, 256-QAM và mới hơn là 1024-QAM; khắc phục nhược điểm sai số cao của 16-PSK trở lên nhưng làm tăng độ phức tạp cho Bộ giải điều chế (Demodulator) do phải đo đồng thời cả pha và biên độ.\n\nCông thức / Quy tắc / Ví dụ:\n▪ 3 đặc tính vật lý của sóng mang có thể điều chế: Biên độ (AM/ASK), Tần số (FM/FSK), Pha (PM/PSK).\n▪ Công thức cấu thành: QAM = PSK + ASK (kết hợp pha và biên độ).\n▪ Số bit trên mỗi tín hiệu: BPSK = 1 bit; QPSK = 2 bits (gấp 2 lần BPSK); 8-PSK = 3 bits; 16-PSK = 4 bits."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "調變技術",
              "控制的載波物理特性",
              "數位訊號對照／分階方式",
              "優缺點與備註"
            ],
            "rows": [
              [
                "ASK (AM)",
                "振幅 (Amplitude)",
                "較弱振幅 = 0、較強振幅 = 1",
                "實作簡單，易受振幅雜訊影響"
              ],
              [
                "FSK (FM)",
                "頻率 (Frequency)",
                "較低頻率 = 0、較高頻率 = 1",
                "抗振幅雜訊較佳"
              ],
              [
                "BPSK / DBPSK",
                "相位 (Phase)",
                "BPSK：0°=1、180°=0；DBPSK：相對前訊號轉 180°=1、0°=0",
                "每訊號傳送 1 bit"
              ],
              [
                "QPSK / DQPSK",
                "相位 (Phase)",
                "45°=11、135°=01、225°=00、315°=10（間隔 90°）",
                "每訊號傳送 2 bits，資料量為 BPSK 的 2 倍"
              ],
              [
                "QAM",
                "相位 + 振幅 (PSK + ASK)",
                "同時結合振幅強度與相位偏移（16/64/256/1024-QAM）",
                "克服高階 PSK 錯誤率過高問題，但解調器複雜度較高"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Kỹ thuật điều chế",
              "Đặc tính sóng mang điều khiển",
              "Quy ước mức tín hiệu số",
              "Đặc điểm & đánh đổi"
            ],
            "rows": [
              [
                "ASK (AM)",
                "Biên độ (Amplitude)",
                "Biên độ nhỏ = 0, biên độ lớn = 1",
                "Đơn giản nhưng dễ bị ảnh hưởng bởi nhiễu biên độ"
              ],
              [
                "FSK (FM)",
                "Tần số (Frequency)",
                "Tần số thấp = 0, tần số cao = 1",
                "Kháng nhiễu biên độ tốt hơn ASK"
              ],
              [
                "BPSK / DBPSK",
                "Pha (Phase)",
                "BPSK: 0°=1, 180°=0; DBPSK: lệch 180°=1, 0°=0 so với trước",
                "Mỗi tín hiệu truyền 1 bit"
              ],
              [
                "QPSK / DQPSK",
                "Pha (Phase)",
                "45°=11, 135°=01, 225°=00, 315°=10 (lệch nhau 90°)",
                "Mỗi tín hiệu truyền 2 bits, dung lượng gấp đôi BPSK"
              ],
              [
                "QAM",
                "Pha + Biên độ (PSK + ASK)",
                "Kết hợp đa mức biên độ và góc pha (16/64/256/1024-QAM)",
                "Ít lỗi hơn 16-PSK+, nhưng bộ giải điều chế phức tạp hơn"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch02-c06",
      "no": 6,
      "title": {
        "zh": "時序同步與閒置狀態偵測 (Timing Synchronization & Idle Detection)",
        "vi": "Đồng bộ thời gian và trạng thái nhàn rỗi (Timing Synchronization & Idle Detection)"
      },
      "definition": {
        "zh": "接收端欲正確將實體訊號還原為位元資料，必須掌握兩項關鍵資訊：「從哪個時間點開始偵測訊號邏輯狀態」與「傳輸一個位元所佔用的時間」。透過閒置狀態定義與「同步 (Synchronization)」機制，確保收送雙方時鐘一致。",
        "vi": "Để bên nhận khôi phục chính xác dữ liệu từ tín hiệu, hệ thống phải xác định được hai yếu tố: 'thời điểm bắt đầu dò trạng thái logic' và 'thời lượng chiếm dụng để truyền 1 bit'. Cơ chế Trạng thái nhàn rỗi (Idle State) và Đồng bộ (Synchronization) bảo đảm nhịp thời gian giữa bên gửi và bên nhận trùng khớp."
      },
      "why": {
        "zh": "若收送雙方沒有一致的時間基準，即使只存在極微小的時脈誤差，長期累積後取樣時間點就會偏離（例如發送端比接收端快 1%，送出 100 個位元時接收端只收到 99 個位元），造成漏收位元與解譯錯誤（失之毫釐，差之千里）。",
        "vi": "Nếu đồng hồ giữa bên gửi và bên nhận không đồng nhất, chỉ cần sai lệch rất nhỏ tích lũy qua thời gian sẽ khiến điểm lấy mẫu (Sampling Point) bị trôi (ví dụ bên gửi nhanh hơn 1% khi dùng NRZ: gửi 100 bit nhưng bên nhận chỉ thấy 99 bit), dẫn đến thiếu bit và giải mã sai dữ liệu ('sai một ly, đi một dặm')."
      },
      "content": {
        "zh": "• 起始點偵測：閒置 (Idle) 狀態\n– 不傳送資料時，傳輸媒介處於定義好的「閒置 (Idle) 狀態」。\n– 要傳送資料時媒介便進入「資料傳輸狀態」，接收端由此確認起始時間點並開始偵測邏輯狀態。\n• 時間一致性：兩大同步方式\n– 獨立時脈訊號同步：利用另一條線路傳送「時脈 (Clock) 訊號」，如同彈鋼琴所用的節拍器提供穩定拍子，使發送端與接收端據以計時而保持一致。\n– 資料訊號混入時序訊號（自同步編碼）：如「曼徹斯特」與「差動式曼徹斯特」固定在每個位元中變換電位狀態，接收端可藉此持續修正取樣時序；不具此功能的傳輸方式（如 NRZ）則須另外同步。\n\n公式／規則／範例：\n▪ 時序誤差範例：採用 NRZ 且發送端時脈比接收端快 1% 時，發送端送出 100 個位元，接收端僅以為收到 99 個位元，且取樣點走偏導致資料錯譯（圖 2-22 示意送出 24 bits 時接收端僅取樣到 21 bits）。",
        "vi": "• Xác định điểm bắt đầu: Trạng thái nhàn rỗi (Idle State)\n– Khi không truyền dữ liệu, môi trường truyền dẫn được đặt ở trạng thái nhàn rỗi (Idle State).\n– Khi bắt đầu truyền, đường truyền chuyển sang trạng thái truyền dữ liệu (Data Transmission State) để bên nhận bắt đầu dò tín hiệu.\n• Thống nhất thời lượng bit: Hai phương thức đồng bộ (Synchronization)\n– Đồng bộ bằng đường tín hiệu xung nhịp riêng (Clock Signal): Dùng một đường dây khác truyền tín hiệu xung nhịp (Clock) đóng vai trò như máy đánh nhịp (Metronome) cung cấp nhịp chuẩn cho cả hai đầu.\n– Trộn tín hiệu định thời vào dữ liệu (Self-clocking): Các mã hóa như Manchester và Differential Manchester luôn chuyển mức điện áp trong mỗi bit, giúp bên nhận tự hiệu chỉnh thời điểm lấy mẫu; các mã không có tính năng này (như NRZ) phải dùng cơ chế đồng bộ ngoài.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Ví dụ lệch nhịp NRZ: Nếu đồng hồ bên gửi nhanh hơn bên nhận 1%, khi gửi 100 bit bên nhận chỉ tưởng nhận được 99 bit và các điểm lấy mẫu lệch dần gây sai toàn bộ chuỗi (Hình 2-22 minh họa gửi 24 bits nhưng nhận 21 bits)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "同步機制",
              "運作原理",
              "適用編碼與特性"
            ],
            "rows": [
              [
                "獨立時脈線 (Clock Signal)",
                "另設一條線路專責傳送固定節拍的時脈訊號",
                "適用於本身無時序修正功能的編碼（如 NRZ）"
              ],
              [
                "內嵌時序訊號（自同步編碼）",
                "在每個位元週期內強制變換電位，讓接收端自動校準取樣點",
                "曼徹斯特 (Manchester)、差動式曼徹斯特 (Differential Manchester)"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Phương thức đồng bộ",
              "Nguyên lý hoạt động",
              "Áp dụng cho loại mã hóa nào"
            ],
            "rows": [
              [
                "Đường xung nhịp riêng (Clock Signal)",
                "Truyền tín hiệu Clock nhịp cố định trên một đường dây độc lập",
                "Cần thiết cho các mã hóa không tự mang xung nhịp (như NRZ)"
              ],
              [
                "Nhúng thông tin định thời (Self-clocking)",
                "Bắt buộc đổi trạng thái điện áp ở mỗi bit để bên nhận tự căn chỉnh nhịp lấy mẫu",
                "Manchester và Differential Manchester"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch02-c07",
      "no": 7,
      "title": {
        "zh": "頻寬、傳輸效率與多工存取 (Bandwidth, Throughput & Multiplexing: FDM, WDM, TDM)",
        "vi": "Băng thông, Thông lượng và Kỹ thuật ghép kênh (Bandwidth, Throughput & Multiplexing: FDM, WDM, TDM)"
      },
      "definition": {
        "zh": "「頻寬 (Bandwidth)」在類比通訊中指訊號頻率變動範圍（單位 Hz），在網路傳輸中則指理論最大資料速率（單位 bps），而實際達成速率稱為「傳輸效率／流通量 (Throughput)」。「多工 (Multiplexing)」則是將大容量媒介切分給多個用戶同時傳送資料的技術，主要包含分頻多工 (FDM)、分波長多工 (WDM) 與分時多工 (TDM)。",
        "vi": "Băng thông (Bandwidth) trong truyền thông tương tự là dải biến thiên tần số (đơn vị Hz), còn trong mạng số là tốc độ truyền tối đa lý thuyết (đơn vị bps), phân biệt với tốc độ truyền thực tế là Thông lượng (Throughput). Ghép kênh (Multiplexing) là kỹ thuật chia sẻ một môi trường truyền băng thông lớn cho nhiều người dùng cùng truyền đồng thời qua FDM, WDM hoặc TDM."
      },
      "why": {
        "zh": "高頻寬的傳輸媒介（如骨幹光纖或高速幹線）若只供單一用戶獨佔使用會造成資源浪費；透過多工器與解多工器依頻率、波長或時間切分媒介，即可讓多位用戶共享同一條高頻寬線路而互不干擾。",
        "vi": "Các đường truyền có băng thông lớn sẽ bị lãng phí nghiêm trọng nếu chỉ phục vụ một kết nối đơn lẻ. Nhờ bộ ghép kênh (Multiplexer) và bộ tách kênh (Demultiplexer) phân chia tài nguyên theo tần số, bước sóng hoặc khe thời gian, nhiều luồng dữ liệu có thể cùng đi trên một đường truyền vật lý."
      },
      "content": {
        "zh": "• 訊號頻寬 vs. 網路頻寬與流通量\n– 訊號頻寬：類比訊號的最高頻率減去最低頻率，單位為赫茲 (Hertz, Hz)；所佔頻寬愈大，愈能傳輸高品質訊號（圖 2-24 排序：標準電話 < AM 收音機 < FM 收音機 < 電視）。\n– 網路頻寬 (Bandwidth)：數位網路理論上可達到的最大傳輸資料量，單位為 bps (Bits Per Second)，理論最大值亦稱「線速速率 (Wire Speed)」。\n– 傳輸效率／流通量 (Throughput)：網路實際運作時所能達到的有效傳輸速率（例如 100BaseTX 頻寬為 100 Mbps，實際 Throughput 可能僅約 70 Mbps）。\n• 三大幹線共享技術：FDM、WDM 與 TDM\n– 分頻多工 (FDM, Frequency Division Multiplexing)：將大頻寬切割成多個較窄的通道 (Channel) 同時傳送不同用戶訊號；為避免相鄰通道干擾，通道間會保留空隙稱為「保護帶 (Guard Band)」。\n– 分波長多工 (WDM, Wavelength Division Multiplexing)：運用在光纖上的分頻多工，以不同光波長切出多個獨立頻道。\n– 分時多工 (TDM, Time Division Multiplexing)：將時間切割成「時槽 (Time Slot)」，由多工器收集各用戶資料後輪流傳輸；可細分為固定分配時槽（即使無資料也佔用）的「同步分時多工 (Synchronous TDM)」，以及依傳輸量或優先順序動態配置時槽的「非同步／統計式分時多工 (Asynchronous / Statistic TDM)」。\n• TDM/FDM 與 TDMA/FDMA 的差異\n– TDM/FDM（多工）：透過多工器與解多工器善用傳輸媒介，讓多個來源的訊號得以在共享媒介上同時傳輸。\n– TDMA/FDMA（多重存取）：多個用戶直接共用同一傳輸媒介時，分配各用戶使用媒介的時機或頻段，避免同時傳送導致訊號混雜無法解析。\n\n公式／規則／範例：\n▪ 類比訊號頻寬公式：頻寬 = 最高頻率 − 最低頻率（Hz）。例：90 MHz ～ 92 MHz 無線電波，頻寬 = 92 − 90 = 2 MHz。\n▪ 類比頻寬實例：AM 單音聲道頻寬 = 5 kHz；FM 單音聲道頻寬 = 15 kHz（故音質：電視 > FM > AM > 標準電話）。\n▪ 網路頻寬 vs. Throughput 範例：100BaseTX 頻寬 = 100 Mbps（Wire Speed），實際 Throughput = 70 Mbps。",
        "vi": "• Băng thông tín hiệu (Signal Bandwidth) vs. Băng thông mạng (Network Bandwidth) & Thông lượng (Throughput)\n– Băng thông tín hiệu: Hiệu giữa tần số cao nhất và tần số thấp nhất của tín hiệu tương tự, đơn vị Hertz (Hz); băng thông càng lớn thì chất lượng tín hiệu truyền tải càng cao (Thứ tự Hình 2-24: Điện thoại chuẩn < Đài AM < Đài FM < Truyền hình).\n– Băng thông mạng: Lượng dữ liệu tối đa lý thuyết truyền được mỗi giây, đơn vị bps (Bits Per Second), mức tối đa lý thuyết còn gọi là Tốc độ dây dẫn (Wire Speed).\n– Thông lượng / Hiệu suất truyền tải (Throughput): Tốc độ truyền dữ liệu thực tế đạt được trên mạng (ví dụ mạng 100BaseTX có Bandwidth = 100 Mbps nhưng Throughput thực tế có thể chỉ đạt 70 Mbps).\n• Ba kỹ thuật ghép kênh chính: FDM, WDM và TDM\n– Ghép kênh phân chia theo tần số (FDM – Frequency Division Multiplexing): Cắt băng thông lớn thành nhiều kênh nhỏ (Channel) để truyền đồng thời; giữa các kênh đặt khoảng trống gọi là Dải bảo vệ (Guard Band) để tránh nhiễu xuyên kênh.\n– Ghép kênh phân chia theo bước sóng (WDM – Wavelength Division Multiplexing): Chính là FDM áp dụng trên sợi quang bằng cách dùng nhiều bước sóng ánh sáng khác nhau.\n– Ghép kênh phân chia theo thời gian (TDM – Time Division Multiplexing): Cắt thời gian thành các Khe thời gian (Time Slot) và truyền luân phiên cho từng người dùng; gồm TDM đồng bộ (Synchronous TDM – cấp khe cố định, không có dữ liệu vẫn chiếm khe) và TDM bất đồng bộ / thống kê (Asynchronous / Statistic TDM – cấp khe động theo lưu lượng hoặc độ ưu tiên).\n• Phân biệt TDM/FDM với TDMA/FDMA\n– TDM/FDM (Ghép kênh – Multiplexing): Dùng bộ ghép kênh gộp nhiều nguồn tín hiệu truyền đồng thời nhằm tận dụng tối đa môi trường truyền dẫn.\n– TDMA/FDMA (Đa truy nhập – Multiple Access): Khi nhiều người dùng trực tiếp dùng chung một môi trường, kỹ thuật này phân bổ thời điểm hoặc dải tần được phép phát để tránh xung đột lẫn nhau.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Công thức băng thông tín hiệu tương tự: Bandwidth = f_max − f_min (Hz). Ví dụ: Sóng 90 MHz – 92 MHz có băng thông = 92 − 90 = 2 MHz.\n▪ Ví dụ băng thông âm thanh: Đài AM đơn âm = 5 kHz; Đài FM đơn âm = 15 kHz (Chất lượng: TV > FM > AM > Điện thoại).\n▪ Ví dụ mạng số: 100BaseTX có Bandwidth (Wire Speed) = 100 Mbps, Throughput thực tế = 70 Mbps."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "多工技術",
              "切分維度",
              "防止干擾／閒置浪費機制",
              "典型應用媒介"
            ],
            "rows": [
              [
                "分頻多工 (FDM)",
                "頻率（將大頻寬切割為多個小頻寬通道）",
                "通道之間保留「保護帶 (Guard Band)」",
                "寬頻有線／無線通道、類比載波系統"
              ],
              [
                "分波長多工 (WDM)",
                "光波長（光纖上的分頻多工）",
                "不同波長光束互不干擾",
                "光纖骨幹（如 BT 實驗 28 頻道 × 400 Mbps = 11.2 Tbps）"
              ],
              [
                "同步分時多工 (Synchronous TDM)",
                "時間（固定時槽 Time Slot）",
                "各用戶固定佔用專屬時槽（無資料亦佔用）",
                "固定速率數位線路"
              ],
              [
                "統計式分時多工 (Statistic / Asynchronous TDM)",
                "時間（動態時槽 Time Slot）",
                "依傳送量與優先順序動態配置時槽，改善效能",
                "資料封包或突發流量網路"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Kỹ thuật ghép kênh",
              "Tiêu chí phân chia",
              "Cơ chế chống nhiễu / tối ưu khe trống",
              "Môi trường ứng dụng tiêu biểu"
            ],
            "rows": [
              [
                "FDM (Frequency Division Multiplexing)",
                "Tần số (chia băng thông lớn thành nhiều kênh nhỏ)",
                "Chèn Dải bảo vệ (Guard Band) giữa các kênh liền kề",
                "Đường truyền băng rộng, sóng vô tuyến, hệ thống sóng mang"
              ],
              [
                "WDM (Wavelength Division Multiplexing)",
                "Bước sóng ánh sáng (FDM trên sợi quang)",
                "Các bước sóng quang học độc lập không giao thoa",
                "Mạng trục cáp quang (thí nghiệm BT: 28 kênh × 400 Mbps = 11.2 Tbps)"
              ],
              [
                "Synchronous TDM (TDM đồng bộ)",
                "Thời gian (Time Slot cố định)",
                "Mỗi người dùng giữ cố định một khe (kể cả khi không gửi dữ liệu)",
                "Kênh truyền số tốc độ cố định"
              ],
              [
                "Statistic / Asynchronous TDM (TDM thống kê)",
                "Thời gian (Time Slot động)",
                "Phân bổ khe động theo lưu lượng hoặc mức ưu tiên",
                "Mạng gói dữ liệu có lưu lượng biến thiên"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch02-c08",
      "no": 8,
      "title": {
        "zh": "有線傳輸媒介：同軸電纜、雙絞線與光纖 (Wired Media: Coaxial, Twisted Pair & Fiber)",
        "vi": "Môi trường truyền dẫn hữu tuyến: Cáp đồng trục, Cáp xoắn đôi và Cáp quang (Wired Media)"
      },
      "definition": {
        "zh": "有線區域網路常見的實體傳輸媒介包含早期採用的「同軸電纜 (Coaxial Cable)」、目前應用最廣的「雙絞線 (Twisted Pair)」，以及具備極高傳輸速率與抗干擾能力的「光纖 (Optical Fiber)」。",
        "vi": "Ba loại môi trường truyền dẫn có dây được đề cập gồm: Cáp đồng trục (Coaxial Cable) dùng ở mạng LAN đời đầu, Cáp xoắn đôi (Twisted Pair) phổ biến nhất hiện nay và Cáp quang (Optical Fiber) có tốc độ truyền dẫn vượt trội."
      },
      "why": {
        "zh": "早期區域網路採用的同軸電纜因頻寬較小且重量笨重，已逐漸被價格低廉、佈線彈性佳的雙絞線取代；而面對更長距離、超高頻寬及強電磁干擾環境，銅線會受到電場干擾與速度瓶頸限制，因而必須改用純淨玻璃或塑膠傳光的「光纖」。",
        "vi": "Cáp đồng trục đời đầu băng thông nhỏ và cồng kềnh nên đã bị thay thế bởi cáp xoắn đôi giá rẻ, dễ thi công; tuy nhiên cáp đồng vẫn dễ bị nhiễu điện từ (EMI) và giới hạn tốc độ ở khoảng cách xa, thúc đẩy việc sử dụng cáp quang truyền tín hiệu ánh sáng với băng thông cực lớn."
      },
      "content": {
        "zh": "• 同軸電纜 (Coaxial Cable)\n– 早期區域網路所採用（如 RG58 等規格），但因頻寬較小且重量較重，目前已遭淘汰，市面上極少見到以同軸電纜架設的區域網路。\n• 雙絞線 (Twisted Pair)：結構、分類與線材等級\n– 對絞原理：由成對外覆絕緣材料的銅線兩兩對絞而成；兩條導線產生之電場相互抵銷，可降低電磁干擾 (EMI)，對絞次數愈多，抗干擾效果愈好。\n– 兩大類型：無遮蔽式雙絞線 (UTP) 在絞線與外皮間無遮蔽層，價格較低、使用率遠高於 STP；遮蔽式雙絞線 (STP) 夾有鋁箔或金屬遮蔽層，抑制外來 EMI 較佳、外觀較粗且價格昂貴（注意：並無「半遮蔽式」分類）。\n– 電話線亦屬雙絞線（僅 1 對至多 2 對絞線即足以傳輸語音）；區域網路主流線材為 Cat 6 (250 MHz)，另有 Cat 7 (600 MHz) 與 2016 年底通過的 Cat 8 (1600～2000 MHz)。\n– 雙絞線優缺點：便宜、頻寬大、佈線彈性好；但相較同軸電纜較不耐用且較容易受電磁干擾。\n• 光纖 (Optical Fiber)：構造、類型與優缺點\n– 三層構造：軸芯 (Core，通常為玻璃材質，傳送光波訊號)、被覆層 (Cladding，折射率「低」的物質，於接觸面反射光訊號)、外皮 (Coating，不透光材質，隔絕外在干擾並保護脆弱軸芯)。\n– 兩大類型：單模式光纖 (SMF) 軸芯細（約 5～10 微米），適合長距離、效能極佳但價格昂貴；多模式光纖 (MMF) 軸芯粗（約 50～100 微米），適合短距離、價格較低且效率略低於 SMF。\n– 三大優點：傳輸速度快（通常達 2 Gbps 以上，如中華電信光世代 1Gbps/600Mbps，英國 BT Group WDM 實驗達 11.2 Tbps）、抗電磁干擾（光波幾乎不受 EMI 影響）、傳輸安全性高（電磁場極小不易竊聽，截斷需熔接或研磨極易被發現）。\n– 缺點：製作光纖接頭較麻煩、架設不易，且相關設備價格昂貴，不適合一般小型區域網路。\n\n公式／規則／範例：\n▪ 單位換算：1 微米 (μm) = 10⁻⁶ 公尺。\n▪ 表 2-1 雙絞線等級與頻寬：Cat 3 (16 MHz)、Cat 4 (20 MHz)、Cat 5 (100 MHz)、Cat 5e (100 MHz)、Cat 6 (250 MHz)、Cat 7 (600 MHz)、Cat 8 (1600 MHz ～ 2000 MHz)。\n▪ 區域網路傳輸介質包含光纖、同軸電纜、雙絞線；USB 連接線並非區域網路傳輸介質。",
        "vi": "• Cáp đồng trục (Coaxial Cable)\n– Từng được dùng trong mạng LAN đời đầu (như chuẩn RG58), nhưng do băng thông nhỏ và trọng lượng nặng nên đã bị loại thải khỏi thị trường mạng LAN hiện đại.\n• Cáp xoắn đôi (Twisted Pair): Nguyên lý xoắn, phân loại UTP/STP và cấp hạng\n– Nguyên lý xoắn từng cặp (Twisting): Hai dây đồng bọc cách điện xoắn vào nhau để từ trường phát sinh triệt tiêu lẫn nhau, giảm nhiễu điện từ (EMI – Electromagnetic Interference); số vòng xoắn càng nhiều thì khả năng chống nhiễu càng tốt.\n– Hai phân loại cấu trúc: UTP (Unshielded Twisted Pair – không bọc chống nhiễu) không có lớp giấy bạc/kim loại nên giá rẻ và tỷ lệ sử dụng cao hơn rất nhiều; STP (Shielded Twisted Pair – có bọc chống nhiễu) có thêm lớp lá nhôm/kim loại giữa lõi xoắn và vỏ ngoài giúp kháng EMI tốt hơn, dây dày hơn và đắt hơn (lưu ý: không có loại 'bán chống nhiễu').\n– Dây điện thoại cũng là cáp xoắn đôi (chỉ cần 1–2 cặp dây cho thoại); cáp mạng LAN phổ biến nhất hiện nay là Cat 6 (250 MHz), cao hơn có Cat 7 (600 MHz) và Cat 8 (1600–2000 MHz, chuẩn thông qua cuối năm 2016).\n– Ưu/nhược điểm cáp xoắn đôi: Rẻ, băng thông lớn, linh hoạt khi đi dây; nhưng kém bền và dễ chịu ảnh hưởng EMI hơn so với cáp đồng trục/cáp quang.\n• Cáp quang (Optical Fiber): Cấu tạo 3 lớp, phân loại SMF/MMF và ưu nhược điểm\n– Cấu tạo 3 lớp: Lõi sợi (Core – thường bằng thủy tinh tinh khiết dẫn sóng ánh sáng), Lớp vỏ phản xạ (Cladding – vật liệu có chiết suất 'thấp' giúp phản xạ ánh sáng tại mặt tiếp xúc với lõi), Vỏ bọc ngoài (Coating – vật liệu không thấu quang giúp cách ly nhiễu ngoài và bảo vệ lõi dễ gãy).\n– Hai loại sợi quang: Sợi quang đơn mode (SMF – Single Mode Fiber) có đường kính lõi nhỏ (5–10 μm), truyền khoảng cách xa, hiệu năng cực tốt nhưng đắt; Sợi quang đa mode (MMF – Multi Mode Fiber) có lõi rộng (50–100 μm), truyền khoảng cách ngắn, giá thấp hơn và hiệu suất thấp hơn SMF.\n– 3 ưu điểm lớn: Tốc độ cực nhanh (thường trên 2 Gbps, ví dụ gói HiNet 1Gbps/600Mbps hoặc thí nghiệm BT Group 250 km đạt 11.2 Tbps với WDM), Kháng nhiễu điện từ (EMI Immunity), Độ bảo mật truyền dẫn cao (từ trường cực nhỏ khó nghe lén, nếu cắt trộm phải hàn/mài nối lại nên rất dễ bị phát hiện).\n– Nhược điểm: Làm đầu nối phức tạp, khó thi công lắp đặt và thiết bị mạng quang đắt đỏ, không phù hợp cho mạng LAN quy mô nhỏ thông thường.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Quy đổi đơn vị: 1 Micrometer (μm) = 10⁻⁶ mét.\n▪ Bảng 2-1 Cấp hạng cáp xoắn đôi: Cat 3 (16 MHz), Cat 4 (20 MHz), Cat 5 (100 MHz), Cat 5e (100 MHz), Cat 6 (250 MHz), Cat 7 (600 MHz), Cat 8 (1600–2000 MHz).\n▪ Môi trường truyền mạng LAN gồm: Cáp quang, Cáp đồng trục, Cáp xoắn đôi (Cáp nối USB không phải môi trường truyền mạng LAN)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "媒介／規格類型",
              "核心構造／代表特性",
              "傳輸頻寬／距離表現",
              "抗 EMI 能力與成本考量"
            ],
            "rows": [
              [
                "無遮蔽式雙絞線 (UTP)",
                "成對銅線兩兩對絞，無鋁箔／金屬遮蔽層",
                "Cat 6 達 250 MHz（短中距離 LAN 主流）",
                "抗干擾靠對絞；價格低廉、普及率極高"
              ],
              [
                "遮蔽式雙絞線 (STP)",
                "絞線與外皮間夾有鋁箔或金屬遮蔽層",
                "可達高頻寬等級，品質較佳",
                "抗外來 EMI 較佳；線材較粗、價格較昂貴"
              ],
              [
                "單模式光纖 (SMF)",
                "玻璃軸芯直徑約 5～10 μm + 低折射率被覆層",
                "極高速率（Gbps～Tbps）、適合長距離傳輸",
                "幾乎完全抗 EMI 與高安全性；價格與架設成本最高"
              ],
              [
                "多模式光纖 (MMF)",
                "軸芯直徑約 50～100 μm + 低折射率被覆層",
                "高速率、適合短距離傳輸（效率略低於 SMF）",
                "抗 EMI 且安全性高；成本低於 SMF 但仍高於雙絞線"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Loại cáp / Chuẩn",
              "Cấu tạo lõi & lớp bảo vệ",
              "Băng thông / Cự ly",
              "Kháng EMI & Chi phí"
            ],
            "rows": [
              [
                "Cáp xoắn đôi UTP (Unshielded Twisted Pair)",
                "Các cặp dây đồng bọc cách điện xoắn đôi, không có lớp bọc kim loại",
                "Cat 6 đạt 250 MHz (chuẩn LAN phổ biến nhất)",
                "Chống nhiễu nhờ xoắn đôi; giá rẻ, độ phổ biến rất cao"
              ],
              [
                "Cáp xoắn đôi STP (Shielded Twisted Pair)",
                "Có thêm lớp lá nhôm / lưới kim loại bọc ngoài các cặp xoắn",
                "Băng thông cao, chất lượng truyền ổn định",
                "Chống EMI ngoài tốt hơn UTP; dây to hơn, giá đắt hơn"
              ],
              [
                "Cáp quang đơn mode (SMF)",
                "Lõi thủy tinh 5–10 μm + lớp Cladding chiết suất thấp + vỏ ngoài",
                "Tốc độ cực cao (Gbps–Tbps), chuyên truyền đường dài",
                "Miễn nhiễm EMI, bảo mật cao; giá và chi phí lắp đặt cao nhất"
              ],
              [
                "Cáp quang đa mode (MMF)",
                "Lõi 50–100 μm + lớp Cladding chiết suất thấp + vỏ ngoài",
                "Tốc độ cao, truyền cự ly ngắn (hiệu suất thấp hơn SMF)",
                "Miễn nhiễm EMI, bảo mật cao; rẻ hơn SMF nhưng đắt hơn cáp đồng"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch02-c09",
      "no": 9,
      "title": {
        "zh": "無線傳輸媒介與電磁波特性 (Wireless Media & Electromagnetic Wave Characteristics)",
        "vi": "Môi trường truyền dẫn vô tuyến và đặc tính sóng điện từ (Wireless Media & EM Waves)"
      },
      "definition": {
        "zh": "無線網路以電磁波作為傳輸媒介，透過天線將電流轉換為電磁波發射至空氣中，並於接收端回復為電流訊號。所有電磁波皆以光速行進，但不同頻帶具有截然不同的物理傳播特性與法規管制。",
        "vi": "Mạng không dây sử dụng Sóng điện từ (Electromagnetic Wave) làm môi trường truyền dẫn; ăng-ten (Antenna) chuyển dòng điện thành sóng điện từ phát vào không gian và đầu thu chuyển ngược lại thành tín hiệu điện. Mọi sóng điện từ đều truyền đi với vận tốc ánh sáng (Speed of Light), nhưng tính chất xuyên vật cản và quy định tần số khác nhau theo từng băng tần."
      },
      "why": {
        "zh": "有線佈線受限於實體空間與線材施工成本，行動裝置亦無法連接實體纜線。利用開放空間中的電磁波即可實現無線傳輸，但同時也必須應對頻譜管制、同頻頻道干擾及障礙物反射等物理限制。",
        "vi": "Hệ thống dây dẫn bị giới hạn bởi chi phí kéo cáp và không đáp ứng được thiết bị di động. Sóng điện từ cho phép truyền dữ liệu trong không gian mở không cần dây nối vật lý, nhưng đồng thời đòi hỏi cơ chế quản lý phổ tần và xử lý nhiễu đồng kênh cũng như phản xạ đa đường."
      },
      "content": {
        "zh": "• 電磁波的物理傳播特性\n– 傳播速度：電磁波不論頻率高低，皆以「光速」傳遞（非音速）。\n– 頻率與距離關係：頻率越高的電磁波，對障礙物的穿越性越低、傳播路徑越趨於直線，且傳送距離越短。\n– 電磁波頻譜 (圖 2-31)：依頻率由低到高包含無線電廣播 (AM/FM/電視 VHF/UHF，約 10⁶～10⁹ Hz)、微波 (Microwaves，約 10⁹～10¹¹ Hz)、紅外線 (Infra-red，約 10¹¹～10¹⁴ Hz)、可見光、紫外線 (UV) 與 X-光。\n• 無線網路頻帶與公用 (ISM) 頻帶管制\n– 無線網路主要使用微波頻帶中靠左側的 1 GHz ～ 5 GHz 頻率範圍。\n– 須申請執照頻帶：行動通訊網路須由領有執照的行動通訊服務商架設與提供服務。\n– 免申請公用頻帶：家用無線網路多採用 2.4 GHz（2.4000～2.4835 GHz）或 5 GHz 等無須申請即可使用的公用頻帶；2.4 GHz 原規劃予工業、科學及醫療 (ISM, Industrial, Scientific and Medical) 領域使用。\n– 台灣屬於 ISM 的公用頻帶還包含 40.66 MHz（40.66～40.70 MHz）與 5.8 GHz（5.725～5.875 GHz）等。\n• 開放空間無線傳輸的兩大挑戰\n– 頻道干擾：在公開空間傳輸，可能會有其他裝置使用相同頻帶而互相干擾。\n– 多路徑反射衰減：電磁波遇到障礙物會產生反射，使同一訊號在不同時間多次到達接收端，影響接收品質。\n\n公式／規則／範例：\n▪ 台灣 ISM 免申請公用頻帶：2.4 GHz (2.4000～2.4835 GHz)、40.66 MHz (40.66～40.70 MHz)、5.8 GHz (5.725～5.875 GHz)，以及家用 Wi-Fi 常用之 5 GHz。\n▪ 電磁波鐵律：頻率 ↑ → 穿透力 ↓、越趨直線傳播、傳送距離 ↓；速度永遠為光速。",
        "vi": "• Đặc tính vật lý của Sóng điện từ (Electromagnetic Wave)\n– Vận tốc truyền: Bất kể tần số cao hay thấp, sóng điện từ luôn truyền với vận tốc ánh sáng (không phải vận tốc âm thanh).\n– Quan hệ giữa tần số và đường truyền: Tần số càng cao thì khả năng xuyên vật cản càng kém, đường truyền càng tiến gần về đường thẳng (Line-of-Sight) và cự ly truyền càng ngắn.\n– Phổ sóng điện từ (Hình 2-31): Từ tần số thấp đến cao gồm Phát thanh AM/FM & Truyền hình VHF/UHF (10⁶–10⁹ Hz), Vi ba (Microwaves, 10⁹–10¹¹ Hz), Hồng ngoại (Infra-red, 10¹¹–10¹⁴ Hz), Ánh sáng khả kiến, Tia cực tím (UV) và Tia X.\n• Băng tần mạng không dây và Băng tần công cộng ISM\n– Mạng không dây chủ yếu sử dụng phần bên trái của dải vi ba trong khoảng 1 GHz ～ 5 GHz.\n– Băng tần phải xin giấy phép (Licensed Band): Mạng thông tin di động do các nhà mạng được cấp phép triển khai và cung cấp dịch vụ.\n– Băng tần công cộng miễn cấp phép (Unlicensed / ISM Band): Mạng không dây gia đình dùng 2.4 GHz (2.4000–2.4835 GHz) hoặc 5 GHz; trong đó 2.4 GHz vốn quy hoạch cho lĩnh vực Công nghiệp, Khoa học và Y tế (ISM – Industrial, Scientific and Medical).\n– Tại Đài Loan, các băng tần công cộng ISM còn gồm 40.66 MHz (40.66–40.70 MHz) và 5.8 GHz (5.725–5.875 GHz).\n• Hai thách thức khi truyền trong không gian mở\n– Nhiễu kênh (Channel Interference): Do truyền trong không gian công cộng nên dễ bị thiết bị khác dùng cùng dải tần gây nhiễu.\n– Phản xạ vật cản (Multipath Reflection): Sóng điện từ gặp vật cản bị phản xạ khiến cùng một tín hiệu đến đầu thu nhiều lần tại các thời điểm khác nhau, làm giảm chất lượng thu nhận.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Các băng tần công cộng ISM tại Đài Loan: 2.4 GHz (2.4000–2.4835 GHz), 40.66 MHz (40.66–40.70 MHz), 5.8 GHz (5.725–5.875 GHz) cùng băng 5 GHz cho Wi-Fi gia đình.\n▪ Quy luật sóng điện từ: Tần số ↑ → Khả năng xuyên vật cản ↓, truyền thẳng hơn, khoảng cách truyền ↓; tốc độ luôn bằng vận tốc ánh sáng."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "頻帶／應用類別",
              "主要頻率範圍",
              "使用限制",
              "傳播特性與典型用途"
            ],
            "rows": [
              [
                "AM/FM 廣播、電視 (VHF/UHF)",
                "約 10⁶ ～ 10⁹ Hz",
                "依國家無線電法規核配執照",
                "頻率較低、繞射／穿越性較強、傳送距離較遠"
              ],
              [
                "家用無線網路公用頻帶 (ISM)",
                "2.4 GHz / 5 GHz / 5.8 GHz / 40.66 MHz",
                "免申請執照（任何人可自購設備架設）",
                "位於微波頻帶左側（1～5 GHz 為主），須注意同頻干擾與反射"
              ],
              [
                "行動通訊網路頻帶",
                "專用無線電／微波頻段",
                "須申請政府執照（由電信業者建設營運）",
                "具專屬頻譜保護，較少受非授權設備同頻干擾"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Dải tần / Loại hình",
              "Phạm vi tần số chính",
              "Quy định cấp phép",
              "Đặc tính truyền dẫn & ứng dụng"
            ],
            "rows": [
              [
                "Phát thanh AM/FM, Truyền hình (VHF/UHF)",
                "Khoảng 10⁶ ～ 10⁹ Hz",
                "Cấp phép theo quy định viễn thông quốc gia",
                "Tần số thấp hơn vi ba, xuyên vật cản tốt và truyền xa hơn"
              ],
              [
                "Băng tần công cộng mạng không dây (ISM)",
                "2.4 GHz / 5 GHz / 5.8 GHz / 40.66 MHz",
                "Miễn xin phép (ai cũng có thể tự mua thiết bị lắp đặt)",
                "Thuộc vùng trái dải vi ba (1–5 GHz), dễ gặp nhiễu đồng kênh và phản xạ"
              ],
              [
                "Băng tần mạng thông tin di động",
                "Các băng tần vô tuyến / vi ba chuyên dụng",
                "Bắt buộc xin giấy phép (do nhà mạng được cấp phép vận hành)",
                "Được bảo hộ phổ tần riêng, ít bị thiết bị tự do gây nhiễu"
              ]
            ]
          }
        }
      ]
    }
  ],
  "questions": [
    {
      "id": "net-ch02-q001",
      "chapter": "ch02",
      "no": 1,
      "question": {
        "zh": "下列何者不是多工技術？",
        "vi": "下列何者不是多工技術？"
      },
      "options": [
        {
          "key": "A",
          "zh": "分頻多工(FDM)",
          "vi": "分頻多工(FDM)"
        },
        {
          "key": "B",
          "zh": "分時多工(TDM)",
          "vi": "分時多工(TDM)"
        },
        {
          "key": "C",
          "zh": "分波長多工(WDM)",
          "vi": "分波長多工(WDM)"
        },
        {
          "key": "D",
          "zh": "分域多工",
          "vi": "分域多工"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "分頻多工 (Frequency Division Multiplexing, FDM) là kỹ thuật ghép kênh có thật, cắt băng thông thành các kênh tần số nhỏ kèm dải bảo vệ.",
          "vi": "分頻多工 (Frequency Division Multiplexing, FDM) là kỹ thuật ghép kênh có thật, cắt băng thông thành các kênh tần số nhỏ kèm dải bảo vệ."
        },
        "B": {
          "zh": "分時多工 (Time Division Multiplexing, TDM) là kỹ thuật ghép kênh có thật, chia thời gian thành các khe (Time Slot) truyền luân phiên.",
          "vi": "分時多工 (Time Division Multiplexing, TDM) là kỹ thuật ghép kênh có thật, chia thời gian thành các khe (Time Slot) truyền luân phiên."
        },
        "C": {
          "zh": "分波長多工 (Wavelength Division Multiplexing, WDM) là kỹ thuật ghép kênh có thật, chính là FDM áp dụng trên sợi quang theo từng bước sóng.",
          "vi": "分波長多工 (Wavelength Division Multiplexing, WDM) là kỹ thuật ghép kênh có thật, chính là FDM áp dụng trên sợi quang theo từng bước sóng."
        },
        "D": {
          "zh": "Trong mục 2-3-7 của giáo trình, các kỹ thuật ghép kênh (Multiplexing) gồm Ghép kênh phân chia theo tần số (Frequency Division Multiplexing, FDM), Ghép kênh phân chia theo thời gian (Time Division Multiplexing, TDM) và Ghép kênh phân chia theo bước sóng (Wavelength Division Multiplexing, WDM – ứng dụng FDM trên cáp quang). Không có khái niệm \"分域多工\".",
          "vi": "Trong mục 2-3-7 của giáo trình, các kỹ thuật ghép kênh (Multiplexing) gồm Ghép kênh phân chia theo tần số (Frequency Division Multiplexing, FDM), Ghép kênh phân chia theo thời gian (Time Division Multiplexing, TDM) và Ghép kênh phân chia theo bước sóng (Wavelength Division Multiplexing, WDM – ứng dụng FDM trên cáp quang). Không có khái niệm \"分域多工\"."
        }
      },
      "tip": {
        "zh": "Nhớ bộ ba ghép kênh trong Ch02: FDM (tần số), TDM (thời gian), WDM (bước sóng quang) — thấy \"分域\" là đáp án nhiễu.",
        "vi": "Nhớ bộ ba ghép kênh trong Ch02: FDM (tần số), TDM (thời gian), WDM (bước sóng quang) — thấy \"分域\" là đáp án nhiễu."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 7: Băng thông, Thông lượng và Kỹ thuật ghép kênh (Multiplexing)",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 7: Băng thông, Thông lượng và Kỹ thuật ghép kênh (Multiplexing)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q002",
      "chapter": "ch02",
      "no": 2,
      "question": {
        "zh": "FM 調變技術改變的是載波的：",
        "vi": "FM 調變技術改變的是載波的："
      },
      "options": [
        {
          "key": "A",
          "zh": "振幅",
          "vi": "振幅"
        },
        {
          "key": "B",
          "zh": "頻率",
          "vi": "頻率"
        },
        {
          "key": "C",
          "zh": "相位特性",
          "vi": "相位特性"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "振幅 (Amplitude – Biên độ) là đặc tính bị thay đổi trong kỹ thuật điều chế biên độ AM hoặc ASK, không phải FM.",
          "vi": "振幅 (Amplitude – Biên độ) là đặc tính bị thay đổi trong kỹ thuật điều chế biên độ AM hoặc ASK, không phải FM."
        },
        "B": {
          "zh": "FM là viết tắt của Frequency Modulation (頻率調變 – Điều chế tần số). Kỹ thuật này giữ nguyên biên độ và điều khiển trực tiếp tần số (Frequency) của sóng mang (Carrier Wave) để truyền tải dữ liệu.",
          "vi": "FM là viết tắt của Frequency Modulation (頻率調變 – Điều chế tần số). Kỹ thuật này giữ nguyên biên độ và điều khiển trực tiếp tần số (Frequency) của sóng mang (Carrier Wave) để truyền tải dữ liệu."
        },
        "C": {
          "zh": "相位特性 (Phase – Pha) là đặc tính bị thay đổi trong kỹ thuật điều chế pha PM hoặc PSK, không phải FM.",
          "vi": "相位特性 (Phase – Pha) là đặc tính bị thay đổi trong kỹ thuật điều chế pha PM hoặc PSK, không phải FM."
        }
      },
      "tip": {
        "zh": "Ghi nhớ chữ đầu tiếng Anh: AM = Amplitude (biên độ), FM = Frequency (tần số), PM = Phase (pha).",
        "vi": "Ghi nhớ chữ đầu tiếng Anh: AM = Amplitude (biên độ), FM = Frequency (tần số), PM = Phase (pha)."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 5: Kỹ thuật điều chế băng rộng (ASK, FSK, PSK, QAM)",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 5: Kỹ thuật điều chế băng rộng (ASK, FSK, PSK, QAM)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q003",
      "chapter": "ch02",
      "no": 3,
      "question": {
        "zh": "關於類比訊號的頻寬，下列敘述何者正確？",
        "vi": "關於類比訊號的頻寬，下列敘述何者正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "AM 廣播的頻寬比 FM 廣播的頻寬大",
          "vi": "AM 廣播的頻寬比 FM 廣播的頻寬大"
        },
        {
          "key": "B",
          "zh": "電話的頻寬比 AM 廣播大",
          "vi": "電話的頻寬比 AM 廣播大"
        },
        {
          "key": "C",
          "zh": "AM 廣播的頻寬比電話的頻寬大",
          "vi": "AM 廣播的頻寬比電話的頻寬大"
        },
        {
          "key": "D",
          "zh": "FM 廣播的頻寬比類比電視的頻寬大",
          "vi": "FM 廣播的頻寬比類比電視的頻寬大"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Sai vì băng thông đơn âm của AM chỉ là 5 kHz, nhỏ hơn nhiều so với 15 kHz của FM.",
          "vi": "Sai vì băng thông đơn âm của AM chỉ là 5 kHz, nhỏ hơn nhiều so với 15 kHz của FM."
        },
        "B": {
          "zh": "Sai vì điện thoại chuẩn nằm ở mức băng thông thấp nhất trong Hình 2-24, nhỏ hơn AM (5 kHz).",
          "vi": "Sai vì điện thoại chuẩn nằm ở mức băng thông thấp nhất trong Hình 2-24, nhỏ hơn AM (5 kHz)."
        },
        "C": {
          "zh": "Theo Hình 2-24 và mục 2-3-6 trong giáo trình, thứ tự băng thông tín hiệu từ thấp đến cao là: Điện thoại chuẩn (標準電話) < Đài phát thanh AM (AM 收音機, kênh đơn âm 5 kHz) < Đài phát thanh FM (FM 收音機, kênh đơn âm 15 kHz) < Truyền hình (電視). Do đó băng thông của phát thanh AM lớn hơn băng thông điện thoại.",
          "vi": "Theo Hình 2-24 và mục 2-3-6 trong giáo trình, thứ tự băng thông tín hiệu từ thấp đến cao là: Điện thoại chuẩn (標準電話) < Đài phát thanh AM (AM 收音機, kênh đơn âm 5 kHz) < Đài phát thanh FM (FM 收音機, kênh đơn âm 15 kHz) < Truyền hình (電視). Do đó băng thông của phát thanh AM lớn hơn băng thông điện thoại."
        },
        "D": {
          "zh": "Sai vì truyền hình (電視) chiếm băng thông cao nhất trong thang đo Hình 2-24, lớn hơn đài FM.",
          "vi": "Sai vì truyền hình (電視) chiếm băng thông cao nhất trong thang đo Hình 2-24, lớn hơn đài FM."
        }
      },
      "tip": {
        "zh": "Thuộc thứ tự bậc thang Hình 2-24: Điện thoại < AM (5 kHz) < FM (15 kHz) < Truyền hình.",
        "vi": "Thuộc thứ tự bậc thang Hình 2-24: Điện thoại < AM (5 kHz) < FM (15 kHz) < Truyền hình."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 7: Băng thông, Thông lượng và Kỹ thuật ghép kênh",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 7: Băng thông, Thông lượng và Kỹ thuật ghép kênh"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q004",
      "chapter": "ch02",
      "no": 4,
      "question": {
        "zh": "將資料與載波分離的動作稱為？",
        "vi": "將資料與載波分離的動作稱為？"
      },
      "options": [
        {
          "key": "A",
          "zh": "調變",
          "vi": "調變"
        },
        {
          "key": "B",
          "zh": "解調變",
          "vi": "解調變"
        },
        {
          "key": "C",
          "zh": "加密",
          "vi": "加密"
        },
        {
          "key": "D",
          "zh": "解密",
          "vi": "解密"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "調變 (Modulation) là thao tác ngược lại: đưa dữ liệu vào sóng mang tại bên gửi.",
          "vi": "調變 (Modulation) là thao tác ngược lại: đưa dữ liệu vào sóng mang tại bên gửi."
        },
        "B": {
          "zh": "Theo mục 2-3-2 trong giáo trình, hành động ghép dữ liệu vào sóng mang gọi là Điều chế (調變 – Modulation), còn hành động tách dữ liệu ra khỏi sóng mang ở phía thu gọi là Giải điều chế (解調變 – Demodulation).",
          "vi": "Theo mục 2-3-2 trong giáo trình, hành động ghép dữ liệu vào sóng mang gọi là Điều chế (調變 – Modulation), còn hành động tách dữ liệu ra khỏi sóng mang ở phía thu gọi là Giải điều chế (解調變 – Demodulation)."
        },
        "C": {
          "zh": "加密 (Encryption – Mã hóa bảo mật) là biến đổi dữ liệu thành bản mã để bảo vệ bí mật, không liên quan tách sóng mang.",
          "vi": "加密 (Encryption – Mã hóa bảo mật) là biến đổi dữ liệu thành bản mã để bảo vệ bí mật, không liên quan tách sóng mang."
        },
        "D": {
          "zh": "解密 (Decryption – Giải mã bảo mật) là khôi phục bản rõ từ bản mã bảo mật, không phải tách dữ liệu khỏi sóng mang vật lý.",
          "vi": "解密 (Decryption – Giải mã bảo mật) là khôi phục bản rõ từ bản mã bảo mật, không phải tách dữ liệu khỏi sóng mang vật lý."
        }
      },
      "tip": {
        "zh": "Phân biệt cặp từ: đưa vào sóng mang = 調變 (Modulation), tách khỏi sóng mang = 解調變 (Demodulation); không nhầm với 加密/解密.",
        "vi": "Phân biệt cặp từ: đưa vào sóng mang = 調變 (Modulation), tách khỏi sóng mang = 解調變 (Demodulation); không nhầm với 加密/解密."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 3: Truyền dẫn Băng cơ bản, Băng rộng và Điều chế / Giải điều chế",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 3: Truyền dẫn Băng cơ bản, Băng rộng và Điều chế / Giải điều chế"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q005",
      "chapter": "ch02",
      "no": 5,
      "question": {
        "zh": "銅質纜線傳送的是：",
        "vi": "銅質纜線傳送的是："
      },
      "options": [
        {
          "key": "A",
          "zh": "電流",
          "vi": "電流"
        },
        {
          "key": "B",
          "zh": "電磁波",
          "vi": "電磁波"
        },
        {
          "key": "C",
          "zh": "光訊號",
          "vi": "光訊號"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 2-1 và Hình 2-1 trong giáo trình, cáp đồng (銅質纜線 – như cáp xoắn đôi, cáp đồng trục) chuyên chở tín hiệu dòng điện (電流訊號).",
          "vi": "Theo mục 2-1 và Hình 2-1 trong giáo trình, cáp đồng (銅質纜線 – như cáp xoắn đôi, cáp đồng trục) chuyên chở tín hiệu dòng điện (電流訊號)."
        },
        "B": {
          "zh": "電磁波 (Electromagnetic Wave) là tín hiệu được truyền trong không khí ở truyền thông không dây (Wireless), không phải tín hiệu chính trong cáp đồng.",
          "vi": "電磁波 (Electromagnetic Wave) là tín hiệu được truyền trong không khí ở truyền thông không dây (Wireless), không phải tín hiệu chính trong cáp đồng."
        },
        "C": {
          "zh": "光訊號 (Light Signal) là tín hiệu được truyền bên trong lõi thủy tinh/nhựa của cáp quang (Optical Fiber).",
          "vi": "光訊號 (Light Signal) là tín hiệu được truyền bên trong lõi thủy tinh/nhựa của cáp quang (Optical Fiber)."
        }
      },
      "tip": {
        "zh": "Nhớ nhanh 3 cặp môi trường–tín hiệu: Cáp đồng ↔ Dòng điện; Cáp quang ↔ Ánh sáng; Không dây ↔ Sóng điện từ.",
        "vi": "Nhớ nhanh 3 cặp môi trường–tín hiệu: Cáp đồng ↔ Dòng điện; Cáp quang ↔ Ánh sáng; Không dây ↔ Sóng điện từ."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 1: Chức năng tầng vật lý và các loại tín hiệu truyền dẫn",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 1: Chức năng tầng vật lý và các loại tín hiệu truyền dẫn"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q006",
      "chapter": "ch02",
      "no": 6,
      "question": {
        "zh": "關於光纖網路，下列敘述何者錯誤？",
        "vi": "關於光纖網路，下列敘述何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "架設成本通常比較高",
          "vi": "架設成本通常比較高"
        },
        {
          "key": "B",
          "zh": "單模式光纖的軸芯較細",
          "vi": "單模式光纖的軸芯較細"
        },
        {
          "key": "C",
          "zh": "多模式光纖的軸芯較粗",
          "vi": "多模式光纖的軸芯較粗"
        },
        {
          "key": "D",
          "zh": "被覆層通常用高折射率的物質以利高速傳輸",
          "vi": "被覆層通常用高折射率的物質以利高速傳輸"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng: Thiết bị mạng quang đắt tiền và việc làm đầu nối phức tạp nên chi phí lắp đặt cao.",
          "vi": "Đúng: Thiết bị mạng quang đắt tiền và việc làm đầu nối phức tạp nên chi phí lắp đặt cao."
        },
        "B": {
          "zh": "Đúng: Sợi quang đơn mode (SMF) có đường kính lõi nhỏ, khoảng 5–10 μm.",
          "vi": "Đúng: Sợi quang đơn mode (SMF) có đường kính lõi nhỏ, khoảng 5–10 μm."
        },
        "C": {
          "zh": "Đúng: Sợi quang đa mode (MMF) có đường kính lõi lớn hơn nhiều, khoảng 50–100 μm.",
          "vi": "Đúng: Sợi quang đa mode (MMF) có đường kính lõi lớn hơn nhiều, khoảng 50–100 μm."
        },
        "D": {
          "zh": "Theo mục 2-4-2, lớp phản xạ Cladding (被覆層) phải làm từ vật liệu có chiết suất THẤP (折射率低的物質) hơn lõi (Core) để khi ánh sáng truyền trong lõi gặp mặt tiếp xúc sẽ xảy ra phản xạ toàn phần. Vì vậy câu nói dùng vật liệu chiết suất cao là SAI.",
          "vi": "Theo mục 2-4-2, lớp phản xạ Cladding (被覆層) phải làm từ vật liệu có chiết suất THẤP (折射率低的物質) hơn lõi (Core) để khi ánh sáng truyền trong lõi gặp mặt tiếp xúc sẽ xảy ra phản xạ toàn phần. Vì vậy câu nói dùng vật liệu chiết suất cao là SAI."
        }
      },
      "tip": {
        "zh": "Bẫy kinh điển về cáp quang: Cladding (被覆層) phải có chiết suất THẤP (低折射率), không phải cao!",
        "vi": "Bẫy kinh điển về cáp quang: Cladding (被覆層) phải có chiết suất THẤP (低折射率), không phải cao!"
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 8: Môi trường truyền dẫn hữu tuyến (Cáp quang)",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 8: Môi trường truyền dẫn hữu tuyến (Cáp quang)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q007",
      "chapter": "ch02",
      "no": 7,
      "question": {
        "zh": "下列何者不是寬頻調變技術？",
        "vi": "下列何者不是寬頻調變技術？"
      },
      "options": [
        {
          "key": "A",
          "zh": "頻率調變",
          "vi": "頻率調變"
        },
        {
          "key": "B",
          "zh": "相位調變",
          "vi": "相位調變"
        },
        {
          "key": "C",
          "zh": "振幅調變",
          "vi": "振幅調變"
        },
        {
          "key": "D",
          "zh": "差動式調變",
          "vi": "差動式調變"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "頻率調變 (Frequency Modulation, FM / FSK) là một trong 3 kỹ thuật điều chế sóng mang cơ bản.",
          "vi": "頻率調變 (Frequency Modulation, FM / FSK) là một trong 3 kỹ thuật điều chế sóng mang cơ bản."
        },
        "B": {
          "zh": "相位調變 (Phase Modulation, PM / PSK) là một trong 3 kỹ thuật điều chế sóng mang cơ bản.",
          "vi": "相位調變 (Phase Modulation, PM / PSK) là một trong 3 kỹ thuật điều chế sóng mang cơ bản."
        },
        "C": {
          "zh": "振幅調變 (Amplitude Modulation, AM / ASK) là một trong 3 kỹ thuật điều chế sóng mang cơ bản.",
          "vi": "振幅調變 (Amplitude Modulation, AM / ASK) là một trong 3 kỹ thuật điều chế sóng mang cơ bản."
        },
        "D": {
          "zh": "Theo mục 2-3-4 và phần Tổng kết (重點整理 điểm 12), điều chế băng rộng điều khiển 3 đặc tính vật lý của sóng mang là Biên độ (振幅調變), Tần số (頻率調變) và Pha (相位調變). Không có một nhóm kỹ thuật điều chế cơ bản độc lập tên là \"差動式調變\" (chỉ có 差動式曼徹斯特 ở băng cơ bản hoặc DBPSK/DQPSK là biến thể của điều chế pha).",
          "vi": "Theo mục 2-3-4 và phần Tổng kết (重點整理 điểm 12), điều chế băng rộng điều khiển 3 đặc tính vật lý của sóng mang là Biên độ (振幅調變), Tần số (頻率調變) và Pha (相位調變). Không có một nhóm kỹ thuật điều chế cơ bản độc lập tên là \"差動式調變\" (chỉ có 差動式曼徹斯特 ở băng cơ bản hoặc DBPSK/DQPSK là biến thể của điều chế pha)."
        }
      },
      "tip": {
        "zh": "Điều chế sóng mang chỉ xoay quanh 3 đặc tính: 振幅 (Biên độ), 頻率 (Tần số), 相位 (Pha) và QAM kết hợp biên độ + pha.",
        "vi": "Điều chế sóng mang chỉ xoay quanh 3 đặc tính: 振幅 (Biên độ), 頻率 (Tần số), 相位 (Pha) và QAM kết hợp biên độ + pha."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 5: Kỹ thuật điều chế băng rộng (ASK, FSK, PSK, QAM)",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 5: Kỹ thuật điều chế băng rộng (ASK, FSK, PSK, QAM)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q008",
      "chapter": "ch02",
      "no": 8,
      "question": {
        "zh": "關於光纖，下列敘述何者錯誤？",
        "vi": "關於光纖，下列敘述何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "常見的材質是塑膠或玻璃纖維",
          "vi": "常見的材質是塑膠或玻璃纖維"
        },
        {
          "key": "B",
          "zh": "單模式光纖的軸芯較細",
          "vi": "單模式光纖的軸芯較細"
        },
        {
          "key": "C",
          "zh": "多模式光纖的軸芯較粗",
          "vi": "多模式光纖的軸芯較粗"
        },
        {
          "key": "D",
          "zh": "被覆層通常用高折射率的物質以利高速傳輸",
          "vi": "被覆層通常用高折射率的物質以利高速傳輸"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng: Giáo trình nêu rõ chất liệu cáp quang là sợi thủy tinh (玻璃纖維) hoặc nhựa (塑膠) độ tinh khiết cao.",
          "vi": "Đúng: Giáo trình nêu rõ chất liệu cáp quang là sợi thủy tinh (玻璃纖維) hoặc nhựa (塑膠) độ tinh khiết cao."
        },
        "B": {
          "zh": "Đúng: Cáp quang đơn mode (SMF) có lõi nhỏ khoảng 5–10 μm.",
          "vi": "Đúng: Cáp quang đơn mode (SMF) có lõi nhỏ khoảng 5–10 μm."
        },
        "C": {
          "zh": "Đúng: Cáp quang đa mode (MMF) có lõi rộng khoảng 50–100 μm.",
          "vi": "Đúng: Cáp quang đa mode (MMF) có lõi rộng khoảng 50–100 μm."
        },
        "D": {
          "zh": "Tương tự câu 6, theo mục 2-4-2, lớp Cladding (被覆層) phải dùng vật liệu chiết suất THẤP (折射率低的物質) để tạo phản xạ tại bề mặt tiếp xúc với lõi (Core). Phát biểu nói dùng chất chiết suất cao là SAI.",
          "vi": "Tương tự câu 6, theo mục 2-4-2, lớp Cladding (被覆層) phải dùng vật liệu chiết suất THẤP (折射率低的物質) để tạo phản xạ tại bề mặt tiếp xúc với lõi (Core). Phát biểu nói dùng chất chiết suất cao là SAI."
        }
      },
      "tip": {
        "zh": "Đề bài đổi phương án A so với câu 6 nhưng vẫn giữ bẫy ở phương án D: 被覆層 = 折射率低.",
        "vi": "Đề bài đổi phương án A so với câu 6 nhưng vẫn giữ bẫy ở phương án D: 被覆層 = 折射率低."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 8: Môi trường truyền dẫn hữu tuyến (Cáp quang)",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 8: Môi trường truyền dẫn hữu tuyến (Cáp quang)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q009",
      "chapter": "ch02",
      "no": 9,
      "question": {
        "zh": "下列何者是訊號的傳輸方式？",
        "vi": "下列何者是訊號的傳輸方式？"
      },
      "options": [
        {
          "key": "A",
          "zh": "寬頻傳輸",
          "vi": "寬頻傳輸"
        },
        {
          "key": "B",
          "zh": "公頻傳輸",
          "vi": "公頻傳輸"
        },
        {
          "key": "C",
          "zh": "低頻傳輸",
          "vi": "低頻傳輸"
        },
        {
          "key": "D",
          "zh": "高頻傳輸",
          "vi": "高頻傳輸"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 2-3 và phần Tổng kết (điểm 7–8), phương thức truyền tín hiệu chia thành hai loại lớn là Truyền dẫn băng cơ bản (基頻傳輸 – Baseband) và Truyền dẫn băng rộng (寬頻傳輸 – Broadband).",
          "vi": "Theo mục 2-3 và phần Tổng kết (điểm 7–8), phương thức truyền tín hiệu chia thành hai loại lớn là Truyền dẫn băng cơ bản (基頻傳輸 – Baseband) và Truyền dẫn băng rộng (寬頻傳輸 – Broadband)."
        },
        "B": {
          "zh": "\"公頻傳輸\" là thuật ngữ bịa đặt, trong giáo trình chỉ có 基頻 (Baseband) và 寬頻 (Broadband).",
          "vi": "\"公頻傳輸\" là thuật ngữ bịa đặt, trong giáo trình chỉ có 基頻 (Baseband) và 寬頻 (Broadband)."
        },
        "C": {
          "zh": "\"低頻傳輸\" chỉ mô tả dải tần thấp, không phải tên phân loại phương thức truyền tín hiệu trong mục 2-3.",
          "vi": "\"低頻傳輸\" chỉ mô tả dải tần thấp, không phải tên phân loại phương thức truyền tín hiệu trong mục 2-3."
        },
        "D": {
          "zh": "\"高頻傳輸\" chỉ mô tả dải tần cao, không phải tên phân loại phương thức truyền tín hiệu trong mục 2-3.",
          "vi": "\"高頻傳輸\" chỉ mô tả dải tần cao, không phải tên phân loại phương thức truyền tín hiệu trong mục 2-3."
        }
      },
      "tip": {
        "zh": "Hai phương thức truyền tín hiệu chuẩn của Ch02 luôn là 基頻傳輸 (Baseband) và 寬頻傳輸 (Broadband).",
        "vi": "Hai phương thức truyền tín hiệu chuẩn của Ch02 luôn là 基頻傳輸 (Baseband) và 寬頻傳輸 (Broadband)."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 3: Truyền dẫn Băng cơ bản, Băng rộng và Điều chế / Giải điều chế",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 3: Truyền dẫn Băng cơ bản, Băng rộng và Điều chế / Giải điều chế"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q010",
      "chapter": "ch02",
      "no": 10,
      "question": {
        "zh": "以下哪一種傳輸媒介的傳輸速率最大？",
        "vi": "以下哪一種傳輸媒介的傳輸速率最大？"
      },
      "options": [
        {
          "key": "A",
          "zh": "RG58",
          "vi": "RG58"
        },
        {
          "key": "B",
          "zh": "單模光纖",
          "vi": "單模光纖"
        },
        {
          "key": "C",
          "zh": "RS232",
          "vi": "RS232"
        },
        {
          "key": "D",
          "zh": "USB 線",
          "vi": "USB 線"
        }
      ],
      "answer": "B",
      "optionAnalysis": {
        "A": {
          "zh": "RG58 là loại cáp đồng trục mảnh đời cũ dùng cho mạng LAN cổ điển, băng thông và tốc độ nhỏ hơn rất nhiều so với cáp quang.",
          "vi": "RG58 là loại cáp đồng trục mảnh đời cũ dùng cho mạng LAN cổ điển, băng thông và tốc độ nhỏ hơn rất nhiều so với cáp quang."
        },
        "B": {
          "zh": "Sợi quang đơn mode (單模光纖 – Single Mode Fiber, SMF) truyền bằng tia sáng trong lõi rất mảnh (5–10 μm), đạt hiệu năng truyền dẫn cực cao ở mức Gbps đến hàng Tbps (như mục 2-4-2 nêu cáp quang thường đạt trên 2 Gbps và WDM lên tới 11.2 Tbps), vượt xa mọi loại cáp đồng hay dây giao tiếp thiết bị ngoại vi.",
          "vi": "Sợi quang đơn mode (單模光纖 – Single Mode Fiber, SMF) truyền bằng tia sáng trong lõi rất mảnh (5–10 μm), đạt hiệu năng truyền dẫn cực cao ở mức Gbps đến hàng Tbps (như mục 2-4-2 nêu cáp quang thường đạt trên 2 Gbps và WDM lên tới 11.2 Tbps), vượt xa mọi loại cáp đồng hay dây giao tiếp thiết bị ngoại vi."
        },
        "C": {
          "zh": "RS232 là chuẩn cổng nối tiếp (Serial) tốc độ rất thấp (mức kbps), không thể so với cáp quang.",
          "vi": "RS232 là chuẩn cổng nối tiếp (Serial) tốc độ rất thấp (mức kbps), không thể so với cáp quang."
        },
        "D": {
          "zh": "USB 線 là cáp kết nối thiết bị ngoại vi tầm ngắn, tốc độ thấp hơn năng lực truyền dẫn Gbps–Tbps của cáp quang đơn mode.",
          "vi": "USB 線 là cáp kết nối thiết bị ngoại vi tầm ngắn, tốc độ thấp hơn năng lực truyền dẫn Gbps–Tbps của cáp quang đơn mode."
        }
      },
      "tip": {
        "zh": "Trong các môi trường truyền dẫn, Cáp quang (đặc biệt là 單模光纖 SMF) luôn có tốc độ lớn nhất.",
        "vi": "Trong các môi trường truyền dẫn, Cáp quang (đặc biệt là 單模光纖 SMF) luôn có tốc độ lớn nhất."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 8: Môi trường truyền dẫn hữu tuyến (Cáp quang)",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 8: Môi trường truyền dẫn hữu tuyến (Cáp quang)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q011",
      "chapter": "ch02",
      "no": 11,
      "question": {
        "zh": "在調變技術中、用來載送資料的正弦波稱為？",
        "vi": "在調變技術中、用來載送資料的正弦波稱為？"
      },
      "options": [
        {
          "key": "A",
          "zh": "干擾波",
          "vi": "干擾波"
        },
        {
          "key": "B",
          "zh": "合成波",
          "vi": "合成波"
        },
        {
          "key": "C",
          "zh": "載波",
          "vi": "載波"
        },
        {
          "key": "D",
          "zh": "輸送波。",
          "vi": "輸送波。"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "干擾波 là sóng gây nhiễu làm sai lệch tín hiệu, hoàn toàn trái nghĩa với sóng mang.",
          "vi": "干擾波 là sóng gây nhiễu làm sai lệch tín hiệu, hoàn toàn trái nghĩa với sóng mang."
        },
        "B": {
          "zh": "合成波 là sóng tổng hợp từ nhiều thành phần sóng, không phải thuật ngữ chuẩn chỉ sóng sin mang dữ liệu.",
          "vi": "合成波 là sóng tổng hợp từ nhiều thành phần sóng, không phải thuật ngữ chuẩn chỉ sóng sin mang dữ liệu."
        },
        "C": {
          "zh": "Theo mục 2-3-2 và phần Tổng kết (điểm 10), sóng hình sin dùng để chuyên chở dữ liệu trong truyền dẫn băng rộng được gọi là Sóng mang (載波 – Carrier Wave).",
          "vi": "Theo mục 2-3-2 và phần Tổng kết (điểm 10), sóng hình sin dùng để chuyên chở dữ liệu trong truyền dẫn băng rộng được gọi là Sóng mang (載波 – Carrier Wave)."
        },
        "D": {
          "zh": "輸送波 là cách đặt tên gây nhiễu theo nghĩa tiếng Hán, giáo trình dùng chính xác từ 載波 (Carrier).",
          "vi": "輸送波 là cách đặt tên gây nhiễu theo nghĩa tiếng Hán, giáo trình dùng chính xác từ 載波 (Carrier)."
        }
      },
      "tip": {
        "zh": "Nhớ đúng thuật ngữ: Sóng mang = 載波 (Carrier Wave), dùng \"載\" (chở) chứ không phải \"輸\".",
        "vi": "Nhớ đúng thuật ngữ: Sóng mang = 載波 (Carrier Wave), dùng \"載\" (chở) chứ không phải \"輸\"."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 3: Truyền dẫn Băng cơ bản, Băng rộng và Điều chế / Giải điều chế",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 3: Truyền dẫn Băng cơ bản, Băng rộng và Điều chế / Giải điều chế"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q012",
      "chapter": "ch02",
      "no": 12,
      "question": {
        "zh": "下列關於雙絞線的敘述，何者為非？",
        "vi": "下列關於雙絞線的敘述，何者為非？"
      },
      "options": [
        {
          "key": "A",
          "zh": "雙絞線『兩兩對絞』可降低傳送訊號時產生的電磁場的干擾",
          "vi": "雙絞線『兩兩對絞』可降低傳送訊號時產生的電磁場的干擾"
        },
        {
          "key": "B",
          "zh": "雙絞線對絞的次數愈多，抗干擾的效果愈好",
          "vi": "雙絞線對絞的次數愈多，抗干擾的效果愈好"
        },
        {
          "key": "C",
          "zh": "雙絞線是由成對外覆絕緣材料的銅線對絞而成",
          "vi": "雙絞線是由成對外覆絕緣材料的銅線對絞而成"
        },
        {
          "key": "D",
          "zh": "雙絞線一般分為無遮蔽式、半遮蔽式和遮蔽式 3 種",
          "vi": "雙絞線一般分為無遮蔽式、半遮蔽式和遮蔽式 3 種"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng: Xoắn từng cặp giúp từ trường hai dây triệt tiêu nhau, giảm nhiễu điện từ (EMI).",
          "vi": "Đúng: Xoắn từng cặp giúp từ trường hai dây triệt tiêu nhau, giảm nhiễu điện từ (EMI)."
        },
        "B": {
          "zh": "Đúng: Số vòng xoắn càng nhiều thì hiệu quả chống nhiễu càng cao.",
          "vi": "Đúng: Số vòng xoắn càng nhiều thì hiệu quả chống nhiễu càng cao."
        },
        "C": {
          "zh": "Đúng: Đây là định nghĩa chuẩn trong mục 2-4-1 về cấu tạo của cáp xoắn đôi.",
          "vi": "Đúng: Đây là định nghĩa chuẩn trong mục 2-4-1 về cấu tạo của cáp xoắn đôi."
        },
        "D": {
          "zh": "Theo mục 2-4-1 và phần Tổng kết (điểm 16), xét về cấu trúc tổng thể, cáp xoắn đôi chỉ chia thành 2 loại: Không bọc chống nhiễu (無遮蔽式雙絞線 – UTP) và Có bọc chống nhiễu (遮蔽式雙絞線 – STP). Không có loại \"半遮蔽式\" (bán chống nhiễu) như phương án D nêu, nên D sai.",
          "vi": "Theo mục 2-4-1 và phần Tổng kết (điểm 16), xét về cấu trúc tổng thể, cáp xoắn đôi chỉ chia thành 2 loại: Không bọc chống nhiễu (無遮蔽式雙絞線 – UTP) và Có bọc chống nhiễu (遮蔽式雙絞線 – STP). Không có loại \"半遮蔽式\" (bán chống nhiễu) như phương án D nêu, nên D sai."
        }
      },
      "tip": {
        "zh": "Chú ý từ khóa đếm số loại: Cáp xoắn đôi chỉ có 2 loại (UTP & STP), không có \"半遮蔽式\".",
        "vi": "Chú ý từ khóa đếm số loại: Cáp xoắn đôi chỉ có 2 loại (UTP & STP), không có \"半遮蔽式\"."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 8: Môi trường truyền dẫn hữu tuyến (Cáp xoắn đôi)",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 8: Môi trường truyền dẫn hữu tuyến (Cáp xoắn đôi)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q013",
      "chapter": "ch02",
      "no": 13,
      "question": {
        "zh": "下列何者是訊號傳輸時可行的時序同步方式？",
        "vi": "下列何者是訊號傳輸時可行的時序同步方式？"
      },
      "options": [
        {
          "key": "A",
          "zh": "用時脈訊號同步",
          "vi": "用時脈訊號同步"
        },
        {
          "key": "B",
          "zh": "混入絕對時間碼",
          "vi": "混入絕對時間碼"
        },
        {
          "key": "C",
          "zh": "混入時序訊號，依相同電位判斷",
          "vi": "混入時序訊號，依相同電位判斷"
        },
        {
          "key": "D",
          "zh": "發送前先校對時間",
          "vi": "發送前先校對時間"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 2-3-5, một trong hai cách đồng bộ phổ biến là dùng đường dây riêng để truyền Tín hiệu xung nhịp (時脈訊號 – Clock Signal), hoạt động như máy đánh nhịp giúp bên gửi và bên nhận đồng nhất thời gian.",
          "vi": "Theo mục 2-3-5, một trong hai cách đồng bộ phổ biến là dùng đường dây riêng để truyền Tín hiệu xung nhịp (時脈訊號 – Clock Signal), hoạt động như máy đánh nhịp giúp bên gửi và bên nhận đồng nhất thời gian."
        },
        "B": {
          "zh": "Sai: Tự đồng bộ nhúng thông tin chuyển mức điện áp (như Manchester), không nhúng \"mã thời gian tuyệt đối\" (絕對時間碼).",
          "vi": "Sai: Tự đồng bộ nhúng thông tin chuyển mức điện áp (như Manchester), không nhúng \"mã thời gian tuyệt đối\" (絕對時間碼)."
        },
        "C": {
          "zh": "Sai: Mã hóa Manchester/Differential Manchester đồng bộ nhờ luôn \"biến đổi trạng thái điện áp\" (變換電位狀態) ở mỗi bit, không phải \"依相同電位判斷\".",
          "vi": "Sai: Mã hóa Manchester/Differential Manchester đồng bộ nhờ luôn \"biến đổi trạng thái điện áp\" (變換電位狀態) ở mỗi bit, không phải \"依相同電位判斷\"."
        },
        "D": {
          "zh": "Sai: Chỉ đối chiếu đồng hồ trước khi gửi không giải quyết được sai số trôi nhịp (Clock Drift) tích lũy liên tục trong lúc truyền dài.",
          "vi": "Sai: Chỉ đối chiếu đồng hồ trước khi gửi không giải quyết được sai số trôi nhịp (Clock Drift) tích lũy liên tục trong lúc truyền dài."
        }
      },
      "tip": {
        "zh": "Đồng bộ thời gian trong Ch02 chỉ có 2 cách: dùng đường 時脈 (Clock) riêng, hoặc dùng mã hóa tự đổi電位 ở mỗi bit (Manchester).",
        "vi": "Đồng bộ thời gian trong Ch02 chỉ có 2 cách: dùng đường 時脈 (Clock) riêng, hoặc dùng mã hóa tự đổi電位 ở mỗi bit (Manchester)."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 6: Đồng bộ thời gian và trạng thái nhàn rỗi",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 6: Đồng bộ thời gian và trạng thái nhàn rỗi"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q014",
      "chapter": "ch02",
      "no": 14,
      "question": {
        "zh": "測量訊號頻寬的單位是：",
        "vi": "測量訊號頻寬的單位是："
      },
      "options": [
        {
          "key": "A",
          "zh": "Hz",
          "vi": "Hz"
        },
        {
          "key": "B",
          "zh": "bps",
          "vi": "bps"
        },
        {
          "key": "C",
          "zh": "KB",
          "vi": "KB"
        },
        {
          "key": "D",
          "zh": "Byte",
          "vi": "Byte"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 2-3-6 và phần Tổng kết (điểm 13), Băng thông tín hiệu (訊號頻寬 – trong truyền thông tương tự, bằng tần số cao nhất trừ tần số thấp nhất) được đo bằng đơn vị Hertz (赫茲 – Hz).",
          "vi": "Theo mục 2-3-6 và phần Tổng kết (điểm 13), Băng thông tín hiệu (訊號頻寬 – trong truyền thông tương tự, bằng tần số cao nhất trừ tần số thấp nhất) được đo bằng đơn vị Hertz (赫茲 – Hz)."
        },
        "B": {
          "zh": "bps (Bits Per Second) là đơn vị đo Băng thông mạng / Tốc độ truyền dữ liệu số (網路頻寬 / 傳輸速率), không phải Băng thông tín hiệu tương tự.",
          "vi": "bps (Bits Per Second) là đơn vị đo Băng thông mạng / Tốc độ truyền dữ liệu số (網路頻寬 / 傳輸速率), không phải Băng thông tín hiệu tương tự."
        },
        "C": {
          "zh": "KB (Kilobyte) là đơn vị đo dung lượng dữ liệu/bộ nhớ, không dùng đo băng thông tín hiệu.",
          "vi": "KB (Kilobyte) là đơn vị đo dung lượng dữ liệu/bộ nhớ, không dùng đo băng thông tín hiệu."
        },
        "D": {
          "zh": "Byte là đơn vị đo kích thước dữ liệu (1 Byte = 8 bits), không phải đơn vị tần số hay băng thông.",
          "vi": "Byte là đơn vị đo kích thước dữ liệu (1 Byte = 8 bits), không phải đơn vị tần số hay băng thông."
        }
      },
      "tip": {
        "zh": "Đọc kỹ 2 chữ đầu: \"訊號\"頻寬 → Hz; còn \"網路\"頻寬 / tốc độ truyền → bps.",
        "vi": "Đọc kỹ 2 chữ đầu: \"訊號\"頻寬 → Hz; còn \"網路\"頻寬 / tốc độ truyền → bps."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 7: Băng thông, Thông lượng và Kỹ thuật ghép kênh",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 7: Băng thông, Thông lượng và Kỹ thuật ghép kênh"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q015",
      "chapter": "ch02",
      "no": 15,
      "question": {
        "zh": "一般家庭用的電話是採用下列何種傳輸模式？",
        "vi": "一般家庭用的電話是採用下列何種傳輸模式？"
      },
      "options": [
        {
          "key": "A",
          "zh": "單工",
          "vi": "單工"
        },
        {
          "key": "B",
          "zh": "半雙工",
          "vi": "半雙工"
        },
        {
          "key": "C",
          "zh": "全雙工。",
          "vi": "全雙工。"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "單工 (Simplex – Đơn công) chỉ truyền một chiều cố định (như radio, TV phát quảng bá), không thể nói chuyện hai chiều.",
          "vi": "單工 (Simplex – Đơn công) chỉ truyền một chiều cố định (như radio, TV phát quảng bá), không thể nói chuyện hai chiều."
        },
        "B": {
          "zh": "半雙工 (Half-Duplex – Bán song công) truyền được hai chiều nhưng tại một thời điểm chỉ một bên được phát (như bộ đàm Walkie-Talkie), khác với điện thoại nói nghe cùng lúc.",
          "vi": "半雙工 (Half-Duplex – Bán song công) truyền được hai chiều nhưng tại một thời điểm chỉ một bên được phát (như bộ đàm Walkie-Talkie), khác với điện thoại nói nghe cùng lúc."
        },
        "C": {
          "zh": "Khi gọi điện thoại gia đình thông thường, cả hai người ở hai đầu dây đều có thể nói và nghe cùng một lúc (truyền nhận dữ liệu hai chiều đồng thời), đây chính là chế độ truyền Song công toàn phần (全雙工 – Full-Duplex).",
          "vi": "Khi gọi điện thoại gia đình thông thường, cả hai người ở hai đầu dây đều có thể nói và nghe cùng một lúc (truyền nhận dữ liệu hai chiều đồng thời), đây chính là chế độ truyền Song công toàn phần (全雙工 – Full-Duplex)."
        }
      },
      "tip": {
        "zh": "Nhớ ví dụ kinh điển 3 chế độ: TV/Radio = Đơn công; Bộ đàm = Bán song công; Điện thoại = Toàn song công (全雙工).",
        "vi": "Nhớ ví dụ kinh điển 3 chế độ: TV/Radio = Đơn công; Bộ đàm = Bán song công; Điện thoại = Toàn song công (全雙工)."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 1 & 2: Truyền thông dữ liệu và tín hiệu điện thoại",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 1 & 2: Truyền thông dữ liệu và tín hiệu điện thoại"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q016",
      "chapter": "ch02",
      "no": 16,
      "question": {
        "zh": "下列何者不是電磁波的特性？",
        "vi": "下列何者不是電磁波的特性？"
      },
      "options": [
        {
          "key": "A",
          "zh": "以音速行進",
          "vi": "以音速行進"
        },
        {
          "key": "B",
          "zh": "以光速行進",
          "vi": "以光速行進"
        },
        {
          "key": "C",
          "zh": "頻率越高，傳送距離越短",
          "vi": "頻率越高，傳送距離越短"
        },
        {
          "key": "D",
          "zh": "2.4 GHz 是屬於公用頻帶",
          "vi": "2.4 GHz 是屬於公用頻帶"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 2-5, sóng điện từ bất kể tần số cao hay thấp đều truyền đi với VẬN TỐC ÁNH SÁNG (以光速傳遞), không phải vận tốc âm thanh (以音速行進). Do đó A là phát biểu sai.",
          "vi": "Theo mục 2-5, sóng điện từ bất kể tần số cao hay thấp đều truyền đi với VẬN TỐC ÁNH SÁNG (以光速傳遞), không phải vận tốc âm thanh (以音速行進). Do đó A là phát biểu sai."
        },
        "B": {
          "zh": "Đúng: Mọi sóng điện từ đều di chuyển với vận tốc ánh sáng.",
          "vi": "Đúng: Mọi sóng điện từ đều di chuyển với vận tốc ánh sáng."
        },
        "C": {
          "zh": "Đúng: Sóng điện từ tần số càng cao thì khả năng xuyên vật cản càng kém, truyền càng thẳng và khoảng cách truyền càng ngắn.",
          "vi": "Đúng: Sóng điện từ tần số càng cao thì khả năng xuyên vật cản càng kém, truyền càng thẳng và khoảng cách truyền càng ngắn."
        },
        "D": {
          "zh": "Đúng: Băng tần 2.4 GHz (2.4000–2.4835 GHz) vốn dành cho ISM và là băng tần công cộng miễn xin phép.",
          "vi": "Đúng: Băng tần 2.4 GHz (2.4000–2.4835 GHz) vốn dành cho ISM và là băng tần công cộng miễn xin phép."
        }
      },
      "tip": {
        "zh": "Sóng điện từ (kể cả sóng Wi-Fi, radio) luôn đi với tốc độ ÁNH SÁNG (光速), đừng bị đánh lừa bởi \"音速\".",
        "vi": "Sóng điện từ (kể cả sóng Wi-Fi, radio) luôn đi với tốc độ ÁNH SÁNG (光速), đừng bị đánh lừa bởi \"音速\"."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 9: Môi trường truyền dẫn vô tuyến và đặc tính sóng điện từ",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 9: Môi trường truyền dẫn vô tuyến và đặc tính sóng điện từ"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q017",
      "chapter": "ch02",
      "no": 17,
      "question": {
        "zh": "關於類比訊號的頻寬，下列敘述何者錯誤？",
        "vi": "關於類比訊號的頻寬，下列敘述何者錯誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "是指訊號頻率的變動範圍",
          "vi": "是指訊號頻率的變動範圍"
        },
        {
          "key": "B",
          "zh": "通常是用最高頻率減去最低頻率",
          "vi": "通常是用最高頻率減去最低頻率"
        },
        {
          "key": "C",
          "zh": "單位是 bps",
          "vi": "單位是 bps"
        },
        {
          "key": "D",
          "zh": "頻寬愈大，愈能傳輸高品質的訊號",
          "vi": "頻寬愈大，愈能傳輸高品質的訊號"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng: Băng thông tương tự đúng là dải biến thiên tần số của tín hiệu.",
          "vi": "Đúng: Băng thông tương tự đúng là dải biến thiên tần số của tín hiệu."
        },
        "B": {
          "zh": "Đúng: Công thức tính là tần số cao nhất trừ tần số thấp nhất (f_max − f_min).",
          "vi": "Đúng: Công thức tính là tần số cao nhất trừ tần số thấp nhất (f_max − f_min)."
        },
        "C": {
          "zh": "Theo mục 2-3-6 và phần Tổng kết (điểm 13), đơn vị của băng thông tín hiệu tương tự (類比訊號的頻寬) là Hertz (Hz), không phải bps (bps là đơn vị đo băng thông/tốc độ dữ liệu của mạng số). Vì vậy C sai.",
          "vi": "Theo mục 2-3-6 và phần Tổng kết (điểm 13), đơn vị của băng thông tín hiệu tương tự (類比訊號的頻寬) là Hertz (Hz), không phải bps (bps là đơn vị đo băng thông/tốc độ dữ liệu của mạng số). Vì vậy C sai."
        },
        "D": {
          "zh": "Đúng: Giáo trình mục 2-3-6 và điểm 14 Tổng kết nêu rõ băng thông chiếm dụng càng lớn thì tín hiệu truyền được có chất lượng càng cao.",
          "vi": "Đúng: Giáo trình mục 2-3-6 và điểm 14 Tổng kết nêu rõ băng thông chiếm dụng càng lớn thì tín hiệu truyền được có chất lượng càng cao."
        }
      },
      "tip": {
        "zh": "Thấy \"類比訊號的頻寬\" đi với \"bps\" là sai ngay — phải là \"Hz\".",
        "vi": "Thấy \"類比訊號的頻寬\" đi với \"bps\" là sai ngay — phải là \"Hz\"."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 7: Băng thông, Thông lượng và Kỹ thuật ghép kênh",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 7: Băng thông, Thông lượng và Kỹ thuật ghép kênh"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q018",
      "chapter": "ch02",
      "no": 18,
      "question": {
        "zh": "關於分頻多工，下列敘述何者正確？",
        "vi": "關於分頻多工，下列敘述何者正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "將多個小頻寬整合成一個大頻寬",
          "vi": "將多個小頻寬整合成一個大頻寬"
        },
        {
          "key": "B",
          "zh": "會用到交換器",
          "vi": "會用到交換器"
        },
        {
          "key": "C",
          "zh": "將大頻寬切割成多個小頻寬",
          "vi": "將大頻寬切割成多個小頻寬"
        },
        {
          "key": "D",
          "zh": "必須在 1GHz 以上才能使用",
          "vi": "必須在 1GHz 以上才能使用"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Sai: FDM thực hiện việc chia (cắt) một băng thông lớn thành nhiều kênh hẹp, không phải gộp nhiều băng thông nhỏ thành một luồng đơn.",
          "vi": "Sai: FDM thực hiện việc chia (cắt) một băng thông lớn thành nhiều kênh hẹp, không phải gộp nhiều băng thông nhỏ thành một luồng đơn."
        },
        "B": {
          "zh": "Sai: Ghép kênh sử dụng Bộ ghép kênh (多工器 – Multiplexer) và Bộ tách kênh (解多工器 – Demultiplexer), không phải Thiết bị chuyển mạch (交換器 – Switch).",
          "vi": "Sai: Ghép kênh sử dụng Bộ ghép kênh (多工器 – Multiplexer) và Bộ tách kênh (解多工器 – Demultiplexer), không phải Thiết bị chuyển mạch (交換器 – Switch)."
        },
        "C": {
          "zh": "Theo mục 2-3-7, Ghép kênh phân chia theo tần số (分頻多工 – FDM) là kỹ thuật cắt băng thông lớn của môi trường truyền dẫn thành nhiều kênh nhỏ (較窄的通道) kèm dải bảo vệ để truyền đồng thời tín hiệu của nhiều người dùng.",
          "vi": "Theo mục 2-3-7, Ghép kênh phân chia theo tần số (分頻多工 – FDM) là kỹ thuật cắt băng thông lớn của môi trường truyền dẫn thành nhiều kênh nhỏ (較窄的通道) kèm dải bảo vệ để truyền đồng thời tín hiệu của nhiều người dùng."
        },
        "D": {
          "zh": "Sai: FDM không bị giới hạn phải từ 1 GHz trở lên mới dùng được (ví dụ phát thanh/điện thoại tần số thấp hơn nhiều vẫn dùng FDM).",
          "vi": "Sai: FDM không bị giới hạn phải từ 1 GHz trở lên mới dùng được (ví dụ phát thanh/điện thoại tần số thấp hơn nhiều vẫn dùng FDM)."
        }
      },
      "tip": {
        "zh": "FDM = Cắt 大頻寬 thành nhiều 小頻寬 bằng 多工器 (Multiplexer), ngăn nhiễu bằng 保護帶 (Guard Band).",
        "vi": "FDM = Cắt 大頻寬 thành nhiều 小頻寬 bằng 多工器 (Multiplexer), ngăn nhiễu bằng 保護帶 (Guard Band)."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 7: Băng thông, Thông lượng và Kỹ thuật ghép kênh",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 7: Băng thông, Thông lượng và Kỹ thuật ghép kênh"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q019",
      "chapter": "ch02",
      "no": 19,
      "question": {
        "zh": "何謂數位資料何者有誤？",
        "vi": "何謂數位資料何者有誤？"
      },
      "options": [
        {
          "key": "A",
          "zh": "類比資料由不可數的資訊元素所組成",
          "vi": "類比資料由不可數的資訊元素所組成"
        },
        {
          "key": "B",
          "zh": "數位資料由可數的資訊元素所組成",
          "vi": "數位資料由可數的資訊元素所組成"
        },
        {
          "key": "C",
          "zh": "數位資料的元素之間可存在無限多種可能",
          "vi": "數位資料的元素之間可存在無限多種可能"
        },
        {
          "key": "D",
          "zh": "數位資料有一個最小的分階單位",
          "vi": "數位資料有一個最小的分階單位"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Đúng: Dữ liệu tương tự biến thiên liên tục nên gồm các phần tử thông tin không thể đếm hết.",
          "vi": "Đúng: Dữ liệu tương tự biến thiên liên tục nên gồm các phần tử thông tin không thể đếm hết."
        },
        "B": {
          "zh": "Đúng: Dữ liệu số gồm tập giá trị hữu hạn có thể đếm được.",
          "vi": "Đúng: Dữ liệu số gồm tập giá trị hữu hạn có thể đếm được."
        },
        "C": {
          "zh": "Theo mục 2-2-1 và phần Tổng kết (điểm 2–5), dữ liệu số có đơn vị phân bậc nhỏ nhất và KHÔNG có giá trị trung gian nhỏ hơn; ngược lại, dữ liệu TƯƠNG TỰ (類比資料) mới có vô hạn khả năng giữa hai phần tử/vạch chia. Do đó phương án C sai.",
          "vi": "Theo mục 2-2-1 và phần Tổng kết (điểm 2–5), dữ liệu số có đơn vị phân bậc nhỏ nhất và KHÔNG có giá trị trung gian nhỏ hơn; ngược lại, dữ liệu TƯƠNG TỰ (類比資料) mới có vô hạn khả năng giữa hai phần tử/vạch chia. Do đó phương án C sai."
        },
        "D": {
          "zh": "Đúng: Dữ liệu số luôn có một đơn vị phân bậc nhỏ nhất (ví dụ 0.1°C ở nhiệt kế điện tử).",
          "vi": "Đúng: Dữ liệu số luôn có một đơn vị phân bậc nhỏ nhất (ví dụ 0.1°C ở nhiệt kế điện tử)."
        }
      },
      "tip": {
        "zh": "Thấy \"無限多種可能\" (vô số khả năng) hoặc \"連續\" là đặc trưng của 類比 (Analog), không bao giờ là 數位 (Digital).",
        "vi": "Thấy \"無限多種可能\" (vô số khả năng) hoặc \"連續\" là đặc trưng của 類比 (Analog), không bao giờ là 數位 (Digital)."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 2: Dữ liệu & Tín hiệu Số vs. Tương tự",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 2: Dữ liệu & Tín hiệu Số vs. Tương tự"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q020",
      "chapter": "ch02",
      "no": 20,
      "question": {
        "zh": "何者屬於類比訊號或類比裝置？",
        "vi": "何者屬於類比訊號或類比裝置？"
      },
      "options": [
        {
          "key": "A",
          "zh": "電子錶",
          "vi": "電子錶"
        },
        {
          "key": "B",
          "zh": "耳溫槍",
          "vi": "耳溫槍"
        },
        {
          "key": "C",
          "zh": "FM 廣播電台",
          "vi": "FM 廣播電台"
        },
        {
          "key": "D",
          "zh": "以上皆是",
          "vi": "以上皆是"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "電子錶 (đồng hồ điện tử) hiển thị các bước nhảy thời gian rời rạc đếm được nên thuộc thiết bị số (Digital).",
          "vi": "電子錶 (đồng hồ điện tử) hiển thị các bước nhảy thời gian rời rạc đếm được nên thuộc thiết bị số (Digital)."
        },
        "B": {
          "zh": "耳溫槍 (súng đo nhiệt độ tai điện tử) đọc giá trị theo bước chia nhỏ nhất (như 0.1°C) nên thuộc thiết bị số (Digital).",
          "vi": "耳溫槍 (súng đo nhiệt độ tai điện tử) đọc giá trị theo bước chia nhỏ nhất (như 0.1°C) nên thuộc thiết bị số (Digital)."
        },
        "C": {
          "zh": "Theo ghi chú Tip ở mục 2-3-2 (trang 2-7), đài phát thanh AM và FM (FM 廣播電台) đưa tín hiệu âm thanh tương tự vào sóng mang và tín hiệu phát ra vẫn là Tín hiệu tương tự (類比訊號).",
          "vi": "Theo ghi chú Tip ở mục 2-3-2 (trang 2-7), đài phát thanh AM và FM (FM 廣播電台) đưa tín hiệu âm thanh tương tự vào sóng mang và tín hiệu phát ra vẫn là Tín hiệu tương tự (類比訊號)."
        },
        "D": {
          "zh": "Vì A và B đều là thiết bị số nên \"以上皆是\" là sai.",
          "vi": "Vì A và B đều là thiết bị số nên \"以上皆是\" là sai."
        }
      },
      "tip": {
        "zh": "Các thiết bị hiển thị chữ số điện tử (電子錶, 電子溫度計, 耳溫槍) là Digital; còn đài phát thanh AM/FM truyền thống là Analog.",
        "vi": "Các thiết bị hiển thị chữ số điện tử (電子錶, 電子溫度計, 耳溫槍) là Digital; còn đài phát thanh AM/FM truyền thống là Analog."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 2 & 3: Dữ liệu Tương tự và Điều chế AM/FM",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 2 & 3: Dữ liệu Tương tự và Điều chế AM/FM"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q021",
      "chapter": "ch02",
      "no": 21,
      "question": {
        "zh": "關於雙絞線，下列敘述何者正確？",
        "vi": "關於雙絞線，下列敘述何者正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "區分為 UTP 與 STP",
          "vi": "區分為 UTP 與 STP"
        },
        {
          "key": "B",
          "zh": "STP 抗干擾的能力比較差",
          "vi": "STP 抗干擾的能力比較差"
        },
        {
          "key": "C",
          "zh": "UTP 的價格比 STP 貴",
          "vi": "UTP 的價格比 STP 貴"
        },
        {
          "key": "D",
          "zh": "STP 普及率比較高",
          "vi": "STP 普及率比較高"
        }
      ],
      "answer": "A",
      "optionAnalysis": {
        "A": {
          "zh": "Theo mục 2-4-1 và phần Tổng kết (điểm 16), cáp xoắn đôi được chia thành hai loại là Không bọc chống nhiễu (UTP) và Có bọc chống nhiễu (STP). Do đó phương án A hoàn toàn chính xác.",
          "vi": "Theo mục 2-4-1 và phần Tổng kết (điểm 16), cáp xoắn đôi được chia thành hai loại là Không bọc chống nhiễu (UTP) và Có bọc chống nhiễu (STP). Do đó phương án A hoàn toàn chính xác."
        },
        "B": {
          "zh": "Sai: STP có thêm lớp lá nhôm/kim loại chống nhiễu nên khả năng kháng nhiễu điện từ (EMI) TỐT HƠN UTP.",
          "vi": "Sai: STP có thêm lớp lá nhôm/kim loại chống nhiễu nên khả năng kháng nhiễu điện từ (EMI) TỐT HƠN UTP."
        },
        "C": {
          "zh": "Sai: UTP không có lớp bọc chống nhiễu nên giá RẺ HƠN STP.",
          "vi": "Sai: UTP không có lớp bọc chống nhiễu nên giá RẺ HƠN STP."
        },
        "D": {
          "zh": "Sai: Nhờ giá thành thấp, UTP có tỷ lệ phổ biến sử dụng cao hơn rất nhiều so với STP.",
          "vi": "Sai: Nhờ giá thành thấp, UTP có tỷ lệ phổ biến sử dụng cao hơn rất nhiều so với STP."
        }
      },
      "tip": {
        "zh": "Nhớ quy luật chữ S (Shielded = Có giáp bọc): STP = đắt hơn, chống nhiễu tốt hơn, ít phổ biến hơn; UTP = ngược lại.",
        "vi": "Nhớ quy luật chữ S (Shielded = Có giáp bọc): STP = đắt hơn, chống nhiễu tốt hơn, ít phổ biến hơn; UTP = ngược lại."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 8: Môi trường truyền dẫn hữu tuyến (Cáp xoắn đôi)",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 8: Môi trường truyền dẫn hữu tuyến (Cáp xoắn đôi)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q022",
      "chapter": "ch02",
      "no": 22,
      "question": {
        "zh": "QAM 調變技術等於：",
        "vi": "QAM 調變技術等於："
      },
      "options": [
        {
          "key": "A",
          "zh": "ASK+FSK",
          "vi": "ASK+FSK"
        },
        {
          "key": "B",
          "zh": "FSK+PSK",
          "vi": "FSK+PSK"
        },
        {
          "key": "C",
          "zh": "PSK+ASK",
          "vi": "PSK+ASK"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Sai vì QAM không sử dụng điều chế tần số (FSK), mà điều khiển pha (PSK) và biên độ (ASK).",
          "vi": "Sai vì QAM không sử dụng điều chế tần số (FSK), mà điều khiển pha (PSK) và biên độ (ASK)."
        },
        "B": {
          "zh": "Sai vì QAM kết hợp pha (PSK) và biên độ (ASK), không sử dụng tần số (FSK).",
          "vi": "Sai vì QAM kết hợp pha (PSK) và biên độ (ASK), không sử dụng tần số (FSK)."
        },
        "C": {
          "zh": "Theo mục 2-3-4 (trang 2-15), Điều chế biên độ cầu phương (Quadrature Amplitude Modulation – QAM) là kỹ thuật tổng hợp kết hợp giữa ASK và PSK, điều khiển đồng thời cả \"cường độ biên độ\" (Amplitude) lẫn \"độ dịch pha\" (Phase Shift) của sóng mang.",
          "vi": "Theo mục 2-3-4 (trang 2-15), Điều chế biên độ cầu phương (Quadrature Amplitude Modulation – QAM) là kỹ thuật tổng hợp kết hợp giữa ASK và PSK, điều khiển đồng thời cả \"cường độ biên độ\" (Amplitude) lẫn \"độ dịch pha\" (Phase Shift) của sóng mang."
        }
      },
      "tip": {
        "zh": "QAM = Amplitude + Phase (Quadrature Amplitude Modulation) → chắc chắn là PSK + ASK, không dính dáng FSK.",
        "vi": "QAM = Amplitude + Phase (Quadrature Amplitude Modulation) → chắc chắn là PSK + ASK, không dính dáng FSK."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 5: Kỹ thuật điều chế băng rộng (QAM)",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 5: Kỹ thuật điều chế băng rộng (QAM)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q023",
      "chapter": "ch02",
      "no": 23,
      "question": {
        "zh": "下列何者不是區域網路會用到的傳輸介質？",
        "vi": "下列何者不是區域網路會用到的傳輸介質？"
      },
      "options": [
        {
          "key": "A",
          "zh": "光纖",
          "vi": "光纖"
        },
        {
          "key": "B",
          "zh": "同軸電纜",
          "vi": "同軸電纜"
        },
        {
          "key": "C",
          "zh": "雙絞線",
          "vi": "雙絞線"
        },
        {
          "key": "D",
          "zh": "USB 連接線",
          "vi": "USB 連接線"
        }
      ],
      "answer": "D",
      "optionAnalysis": {
        "A": {
          "zh": "光纖 (Cáp quang) được dùng trong mạng LAN tốc độ cao và đường trục liên kết các tầng/tòa nhà.",
          "vi": "光纖 (Cáp quang) được dùng trong mạng LAN tốc độ cao và đường trục liên kết các tầng/tòa nhà."
        },
        "B": {
          "zh": "同軸電纜 (Cáp đồng trục) là môi trường truyền dẫn được dùng trong mạng LAN đời đầu.",
          "vi": "同軸電纜 (Cáp đồng trục) là môi trường truyền dẫn được dùng trong mạng LAN đời đầu."
        },
        "C": {
          "zh": "雙絞線 (Cáp xoắn đôi) là môi trường truyền dẫn phổ biến nhất trong mạng LAN hiện nay.",
          "vi": "雙絞線 (Cáp xoắn đôi) là môi trường truyền dẫn phổ biến nhất trong mạng LAN hiện nay."
        },
        "D": {
          "zh": "Theo mục 2-4, các môi trường truyền dẫn hữu tuyến dùng cho mạng LAN (區域網路) gồm Cáp đồng trục (đời đầu), Cáp xoắn đôi (phổ biến nhất) và Cáp quang (tốc độ cao/đường trục). Dây kết nối USB (USB 連接線) dùng để kết nối thiết bị ngoại vi với máy tính, không phải môi trường truyền dẫn mạng LAN.",
          "vi": "Theo mục 2-4, các môi trường truyền dẫn hữu tuyến dùng cho mạng LAN (區域網路) gồm Cáp đồng trục (đời đầu), Cáp xoắn đôi (phổ biến nhất) và Cáp quang (tốc độ cao/đường trục). Dây kết nối USB (USB 連接線) dùng để kết nối thiết bị ngoại vi với máy tính, không phải môi trường truyền dẫn mạng LAN."
        }
      },
      "tip": {
        "zh": "Mạng LAN hữu tuyến chỉ có 3 loại dây: 雙絞線, 光纖, 同軸電纜 — USB là dây ngoại vi.",
        "vi": "Mạng LAN hữu tuyến chỉ có 3 loại dây: 雙絞線, 光纖, 同軸電纜 — USB là dây ngoại vi."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 8: Môi trường truyền dẫn hữu tuyến",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 8: Môi trường truyền dẫn hữu tuyến"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q024",
      "chapter": "ch02",
      "no": 24,
      "question": {
        "zh": "執行解調變動作的裝置稱為？",
        "vi": "執行解調變動作的裝置稱為？"
      },
      "options": [
        {
          "key": "A",
          "zh": "伺服器",
          "vi": "伺服器"
        },
        {
          "key": "B",
          "zh": "交換器",
          "vi": "交換器"
        },
        {
          "key": "C",
          "zh": "解調器",
          "vi": "解調器"
        },
        {
          "key": "D",
          "zh": "解密器",
          "vi": "解密器"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "伺服器 (Server – Máy chủ) là máy tính cung cấp dịch vụ mạng ở tầng ứng dụng/hệ thống, không phải tên thiết bị giải điều chế.",
          "vi": "伺服器 (Server – Máy chủ) là máy tính cung cấp dịch vụ mạng ở tầng ứng dụng/hệ thống, không phải tên thiết bị giải điều chế."
        },
        "B": {
          "zh": "交換器 (Switch – Thiết bị chuyển mạch) là thiết bị chuyển tiếp khung dữ liệu ở Tầng liên kết dữ liệu (Tầng 2), không làm nhiệm vụ giải điều chế sóng mang.",
          "vi": "交換器 (Switch – Thiết bị chuyển mạch) là thiết bị chuyển tiếp khung dữ liệu ở Tầng liên kết dữ liệu (Tầng 2), không làm nhiệm vụ giải điều chế sóng mang."
        },
        "C": {
          "zh": "Theo mục 2-3-2 (trang 2-7), thiết bị hoặc chương trình thực hiện thao tác giải điều chế (tách dữ liệu khỏi sóng mang) được gọi là Bộ giải điều chế (解調器 – Demodulator).",
          "vi": "Theo mục 2-3-2 (trang 2-7), thiết bị hoặc chương trình thực hiện thao tác giải điều chế (tách dữ liệu khỏi sóng mang) được gọi là Bộ giải điều chế (解調器 – Demodulator)."
        },
        "D": {
          "zh": "解密器 là bộ giải mã mật mã học (Decryption), dùng giải mã bản mã chứ không tách sóng mang vật lý.",
          "vi": "解密器 là bộ giải mã mật mã học (Decryption), dùng giải mã bản mã chứ không tách sóng mang vật lý."
        }
      },
      "tip": {
        "zh": "Đối chiếu tên gọi: 解調變 (Demodulation) → 解調器 (Demodulator), chú ý phân biệt với 解密器.",
        "vi": "Đối chiếu tên gọi: 解調變 (Demodulation) → 解調器 (Demodulator), chú ý phân biệt với 解密器."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 3: Truyền dẫn Băng cơ bản, Băng rộng và Điều chế / Giải điều chế",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 3: Truyền dẫn Băng cơ bản, Băng rộng và Điều chế / Giải điều chế"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    },
    {
      "id": "net-ch02-q025",
      "chapter": "ch02",
      "no": 25,
      "question": {
        "zh": "關於網路線的選擇，下列敘述何者正確？",
        "vi": "關於網路線的選擇，下列敘述何者正確？"
      },
      "options": [
        {
          "key": "A",
          "zh": "長距離傳輸應採用 UTP",
          "vi": "長距離傳輸應採用 UTP"
        },
        {
          "key": "B",
          "zh": "要省錢應採用光纖",
          "vi": "要省錢應採用光纖"
        },
        {
          "key": "C",
          "zh": "要避免電磁干擾應採用光纖",
          "vi": "要避免電磁干擾應採用光纖"
        },
        {
          "key": "D",
          "zh": "要容易架設應採用光纖",
          "vi": "要容易架設應採用光纖"
        }
      ],
      "answer": "C",
      "optionAnalysis": {
        "A": {
          "zh": "Sai: Truyền cự ly dài cần suy hao thấp và băng thông lớn nên phải dùng cáp quang (đặc biệt là đơn mode SMF), không phải UTP.",
          "vi": "Sai: Truyền cự ly dài cần suy hao thấp và băng thông lớn nên phải dùng cáp quang (đặc biệt là đơn mode SMF), không phải UTP."
        },
        "B": {
          "zh": "Sai: Thiết bị và chi phí thi công cáp quang đắt đỏ; muốn tiết kiệm chi phí phải chọn cáp xoắn đôi không bọc chống nhiễu UTP.",
          "vi": "Sai: Thiết bị và chi phí thi công cáp quang đắt đỏ; muốn tiết kiệm chi phí phải chọn cáp xoắn đôi không bọc chống nhiễu UTP."
        },
        "C": {
          "zh": "Theo mục 2-4-2, một trong ba ưu điểm lớn nhất của Cáp quang (光纖) là khả năng kháng nhiễu điện từ (抗電磁干擾) vì truyền bằng sóng ánh sáng nên hầu như không bị từ trường hay nhiễu điện từ bên ngoài tác động.",
          "vi": "Theo mục 2-4-2, một trong ba ưu điểm lớn nhất của Cáp quang (光纖) là khả năng kháng nhiễu điện từ (抗電磁干擾) vì truyền bằng sóng ánh sáng nên hầu như không bị từ trường hay nhiễu điện từ bên ngoài tác động."
        },
        "D": {
          "zh": "Sai: Làm đầu nối cáp quang phức tạp nên thi công khó (架設不易); muốn dễ thi công linh hoạt phải chọn cáp xoắn đôi.",
          "vi": "Sai: Làm đầu nối cáp quang phức tạp nên thi công khó (架設不易); muốn dễ thi công linh hoạt phải chọn cáp xoắn đôi."
        }
      },
      "tip": {
        "zh": "Tóm tắt chọn dây: Tiết kiệm & dễ kéo dây → UTP; Đi xa & chống EMI tuyệt đối & bảo mật cao → Cáp quang.",
        "vi": "Tóm tắt chọn dây: Tiết kiệm & dễ kéo dây → UTP; Đi xa & chống EMI tuyệt đối & bảo mật cao → Cáp quang."
      },
      "theoryLink": {
        "zh": "Xem Chương 2 (Ch02) – Khái niệm 8: Môi trường truyền dẫn hữu tuyến (Cáp quang)",
        "vi": "Xem Chương 2 (Ch02) – Khái niệm 8: Môi trường truyền dẫn hữu tuyến (Cáp quang)"
      },
      "needsReview": false,
      "reviewNote": null,
      "sourceAnswer": null
    }
  ]
};
