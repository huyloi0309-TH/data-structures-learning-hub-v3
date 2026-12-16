// Computer Network CH15 data generated from sources/network-raw.json
export const chapter = {
  "id": "ch15",
  "title": {
    "zh": "網路管理與安全",
    "vi": "Quản lý mạng và an toàn mạng"
  },
  "note": {
    "zh": "原書本章僅有前 7 頁內容，無課後測驗題。",
    "vi": "Tài liệu gốc chỉ có 7 trang đầu (không có phần bài tập)."
  },
  "keyPoints": {
    "zh": "重點整理 \n1. 網路管理通訊協定分為「遠端組態通訊協定」（如 Telnet、HTTP 與廠商專屬協定，用於設定無螢幕鍵鼠之設備）與「網路監控通訊協定」（如 SNMP 搭配 RMON MIB，即時掌握網路運作狀態）。\n2. SNMP 為使用 UDP 封包的應用層協定，由管理站 (NMS) 端的「管理程式」透過協定指揮受管理裝置內的「管理代理程式」存取樹狀結構的「管理資料庫 (MIB)」；版本包含 v1、加強管理功能的 v2，以及強化安全的 v3。\n3. RMON 並非獨立通訊協定，而是一種標準化的 MIB（仍透過 SNMP 運作），解決廠商專屬 MIB 無法互通及早期 MIB 缺乏網路傳輸狀態的問題，並制定 Alarm（警示）群組供裝置主動回報警告。\n4. 帳號與權限管理分為分散式、認密不認人的「共享層級 (Share Level)」與集中式、認人且由網域伺服器驗證的「使用者層級 (User Level)」；設定權限時應只開放必要權限給必要人員，身負兩種工作角色者應配置兩個不同帳號。",
    "vi": "1. Giao thức quản lý mạng (Network Management Protocol) gồm hai loại: Giao thức cấu hình từ xa (Remote Configuration Protocol - như Telnet, HTTP và giao thức độc quyền để cấu hình thiết bị không có màn hình, bàn phím, chuột) và Giao thức giám sát mạng (Network Monitoring Protocol - như SNMP kết hợp RMON MIB để nắm bắt trạng thái mạng tức thời).\n2. SNMP là giao thức Tầng ứng dụng (Application Layer) dùng gói tin UDP (User Datagram Protocol), gồm Trình quản lý (Manager) trên trạm quản lý (NMS) điều khiển Tác nhân quản lý (Management Agent) truy xuất Cơ sở thông tin quản lý (MIB) dạng cây trên thiết bị được quản lý (Managed Device); gồm 3 phiên bản v1, v2 (tăng cường quản lý) và v3 (tăng cường bảo mật).\n3. RMON (Remote Monitoring) không phải giao thức độc lập mà là một chuẩn MIB (vẫn hoạt động qua SNMP), giải quyết việc MIB độc quyền không tương thích và thiếu thông tin trạng thái truyền tải mạng, đồng thời có nhóm Alarm (Cảnh báo) để thiết bị chủ động gửi cảnh báo khi khớp quy tắc phát hiện.\n4. Quản lý tài khoản và quyền truy cập gồm Cấp độ chia sẻ (Share Level - phân tán, nhận mật khẩu không nhận người) và Cấp độ người dùng (User Level - tập trung, nhận diện theo tài khoản qua máy chủ miền Domain Server); cần chỉ cấp quyền cần thiết cho đúng người và tách hai tài khoản riêng cho người kiêm nhiệm hai vai trò."
  },
  "concepts": [
    {
      "id": "ch15-c01",
      "no": 1,
      "title": {
        "zh": "網路管理概念與遠端組態通訊協定：Telnet 與 HTTP (Network Management & Remote Configuration Protocols: Telnet & HTTP)",
        "vi": "Khái niệm quản lý mạng và giao thức cấu hình từ xa: Telnet và HTTP (Network Management & Remote Configuration Protocols: Telnet & HTTP)"
      },
      "definition": {
        "zh": "網路管理（簡稱網管）是指透過共通的準則與「網路管理通訊協定」，讓網管人員能在自己的電腦上集中管理網路上的各種設備；其中「遠端組態通訊協定」（如 Telnet 與 HTTP）專門用來從遠端連線並查看或修改無螢幕與鍵鼠設備的組態設定。",
        "vi": "Quản lý mạng (Network Management) là việc áp dụng các chuẩn mực chung và Giao thức quản lý mạng (Network Management Protocol) để quản trị viên quản lý tập trung các thiết bị mạng ngay trên máy tính của mình; trong đó Giao thức cấu hình từ xa (Remote Configuration Protocol) như Telnet và HTTP (Hypertext Transfer Protocol) dùng để kết nối từ xa nhằm xem hoặc chỉnh sửa cấu hình cho các thiết bị không có màn hình, bàn phím và chuột."
      },
      "why": {
        "zh": "隨著網路系統高度成長且企業內部常同時擁有多種不同網路系統，各設備的組態設定各不相同，繁瑣的設定與維護反而耗損原有生產力。此外，路由器、防火牆、網路伺服器與網路印表機等設備為節省成本，通常未配備螢幕、鍵盤與滑鼠，因此必須透過遠端組態通訊協定連線進行組態維護。",
        "vi": "Khi hệ thống mạng (Network System) phát triển nhanh và nhiều hệ thống mạng khác nhau cùng tồn tại trong một doanh nghiệp, việc cấu hình và bảo trì từng thiết bị trở nên phức tạp và làm giảm năng suất. Ngoài ra, để tiết kiệm chi phí, các thiết bị như bộ định tuyến (Router), tường lửa (Firewall), máy chủ mạng (Network Server) và máy in mạng (Network Printer) thường không có màn hình, bàn phím và chuột, nên bắt buộc phải dùng giao thức cấu hình từ xa để kết nối từ một máy tính khác."
      },
      "content": {
        "zh": "• 網路管理通訊協定的兩大分類\n– 遠端組態通訊協定：用來從遠端連線至網路設備，查看並修改遠端裝置的組態設定。\n– 網路監控通訊協定：用來從遠端即時監視與掌握整個網路目前的運作狀態。\n• 專屬組態協定與標準遠端組態協定\n– 設備無本機操作介面：路由器、防火牆、網路伺服器與網路印表機等設備在節省成本考量下，並無配備螢幕、鍵盤與滑鼠，必須透過另一台電腦連線才能查看或修改組態設定。\n– 廠商專屬通訊協定：部分廠商生產的網路設備支援專屬的遠端組態通訊協定，網管人員必須使用廠商提供的專屬軟體才能連線管理。\n– 通用標準協定的便利性：支援專屬協定的網路裝置多半還會支援常見的標準應用層協定（如 Telnet 與 HTTP），以利網管人員跨裝置進行組態維護。\n• Telnet 與 HTTP 在遠端組態上的角色\n– Telnet 協定：最常見的遠端組態協定，幾乎所有複雜的網路裝置都支援 Telnet，且幾乎所有作業系統都提供 Telnet 用戶端程式，運作於 OSI 應用層。\n– HTTP 協定：隨著全球資訊網 (WWW) 的迅速崛起，新一代網路裝置除了支援 Telnet 協定外，也陸續支援同屬應用層的 HTTP 協定，讓網管人員在進行組態維護工作時多了一種選擇。\n\n公式／規則／範例：\n▪ OSI 層級歸屬：Telnet、HTTP 與 SNMP 一樣都是 OSI 七層模型的「應用層」通訊協定。\n▪ 需透過遠端組態協定維護的常見設備：路由器 (Router)、防火牆 (Firewall)、網路伺服器 (Network Server)、網路印表機 (Network Printer)。",
        "vi": "• Hai nhóm giao thức quản lý mạng (Network Management Protocol)\n– Giao thức cấu hình từ xa (Remote Configuration Protocol): dùng để kết nối từ xa đến thiết bị mạng nhằm xem và chỉnh sửa cấu hình của thiết bị ở xa.\n– Giao thức giám sát mạng (Network Monitoring Protocol): dùng để theo dõi và nắm bắt trạng thái hoạt động (Operational Status) tức thời của toàn bộ hệ thống mạng từ xa.\n• Giao thức độc quyền (Proprietary Protocol) và giao thức cấu hình từ xa tiêu chuẩn\n– Thiết bị không có giao diện thao tác cục bộ: bộ định tuyến (Router), tường lửa (Firewall), máy chủ mạng (Network Server) và máy in mạng (Network Printer) thường không được trang bị màn hình, bàn phím và chuột để tiết kiệm chi phí, nên phải kết nối từ máy tính khác để cấu hình.\n– Giao thức độc quyền của nhà sản xuất (Proprietary Protocol): một số thiết bị hỗ trợ giao thức cấu hình từ xa riêng, đòi hỏi quản trị viên phải cài đặt phần mềm chuyên dụng (Proprietary Software) do hãng cung cấp mới kết nối được.\n– Sự tiện lợi của giao thức tiêu chuẩn: ngoài giao thức độc quyền, đa số thiết bị mạng còn hỗ trợ các giao thức Tầng ứng dụng (Application Layer) phổ biến như Telnet và HTTP để quản trị viên thuận tiện bảo trì cấu hình.\n• Vai trò của Telnet và HTTP trong cấu hình từ xa (Remote Configuration)\n– Giao thức Telnet: là giao thức cấu hình từ xa phổ biến nhất; hầu hết thiết bị mạng phức tạp đều hỗ trợ Telnet và gần như mọi hệ điều hành (Operating System) đều cung cấp trình khách Telnet (Telnet Client), hoạt động tại Tầng ứng dụng (Application Layer) của mô hình OSI.\n– Giao thức HTTP (Hypertext Transfer Protocol): cùng với sự phát triển nhanh chóng của WWW (World Wide Web), các thiết bị mạng thế hệ mới ngoài Telnet còn lần lượt hỗ trợ giao thức HTTP ở Tầng ứng dụng (Application Layer), giúp quản trị viên có thêm lựa chọn khi bảo trì cấu hình.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Vị trí trong mô hình OSI (Open Systems Interconnection): Telnet, HTTP và SNMP đều là các giao thức thuộc Tầng ứng dụng (Application Layer).\n▪ Các thiết bị thường cần bảo trì qua giao thức cấu hình từ xa (Remote Configuration Protocol): bộ định tuyến (Router), tường lửa (Firewall), máy chủ mạng (Network Server), máy in mạng (Network Printer)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "協定類型",
              "代表協定／軟體",
              "OSI 運作層級",
              "相容性與優點",
              "使用限制"
            ],
            "rows": [
              [
                "廠商專屬遠端組態協定",
                "各廠商專屬組態協定",
                "依廠商設計而定",
                "可針對該廠商設備進行組態維護",
                "網管人員電腦需使用廠商提供的專屬軟體才能連線"
              ],
              [
                "通用遠端組態協定（普及標準）",
                "Telnet",
                "應用層",
                "幾乎所有複雜網路裝置皆支援，且幾乎所有作業系統皆提供 Telnet 用戶端程式",
                "新一代裝置多另搭配 HTTP 協定提供選擇"
              ],
              [
                "通用遠端組態協定（新一代裝置）",
                "HTTP",
                "應用層",
                "隨 WWW 崛起導入新一代網路裝置，為組態維護多提供一種選擇",
                "主要陸續支援於新一代網路裝置"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Loại giao thức",
              "Giao thức / phần mềm đại diện",
              "Tầng OSI hoạt động (OSI Layer)",
              "Tính tương thích và ưu điểm",
              "Giới hạn sử dụng"
            ],
            "rows": [
              [
                "Giao thức cấu hình từ xa độc quyền (Proprietary Protocol)",
                "Giao thức cấu hình riêng của từng hãng",
                "Tùy thiết kế của nhà sản xuất",
                "Hỗ trợ bảo trì cấu hình cho thiết bị của hãng đó",
                "Máy tính quản trị viên phải dùng phần mềm chuyên dụng (Proprietary Software) do hãng cung cấp"
              ],
              [
                "Giao thức cấu hình từ xa phổ thông (chuẩn phổ biến)",
                "Telnet",
                "Tầng ứng dụng (Application Layer)",
                "Hầu hết thiết bị mạng phức tạp đều hỗ trợ và gần như mọi hệ điều hành (OS) đều có trình khách (Client)",
                "Thiết bị thế hệ mới thường tích hợp thêm HTTP để mở rộng lựa chọn"
              ],
              [
                "Giao thức cấu hình từ xa phổ thông (thế hệ mới)",
                "HTTP (Hypertext Transfer Protocol)",
                "Tầng ứng dụng (Application Layer)",
                "Được bổ sung trên thiết bị thế hệ mới theo sự phát triển của WWW, mang lại thêm lựa chọn bảo trì cấu hình",
                "Chủ yếu được hỗ trợ trên các thiết bị mạng thế hệ mới"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch15-c02",
      "no": 2,
      "title": {
        "zh": "網路監控通訊協定與運作架構：SNMP 與 MIB (SNMP & Management Information Base)",
        "vi": "Giao thức giám sát mạng và kiến trúc hoạt động: SNMP và MIB (Simple Network Management Protocol & Management Information Base)"
      },
      "definition": {
        "zh": "SNMP（Simple Network Management Protocol，簡易網路管理協定）是一種使用 UDP 封包的應用層網路監控通訊協定，透過標準化操作與樹狀結構的管理資料庫 (MIB)，讓管理站能統一收集各類受管理裝置的狀態並進行監控與設定。",
        "vi": "SNMP (Simple Network Management Protocol - Giao thức quản lý mạng đơn giản) là giao thức giám sát mạng ở Tầng ứng dụng (Application Layer) sử dụng gói tin UDP (User Datagram Protocol), giúp trạm quản lý (Management Station) thu thập trạng thái và quản lý nhiều thiết bị được quản lý (Managed Device) một cách thống nhất thông qua Cơ sở thông tin quản lý (MIB - Management Information Base) dạng cây."
      },
      "why": {
        "zh": "在網路架構日益龐大的環境中，網管人員需要同時監控許多不同類型的網路設備；若每一種設備都必須採用不同方式監控，將會造成極為沉重的負擔。因此 SNMP 提供統一的標準協定與可匯入設備屬性的 MIB 機制，讓網管人員能即時掌握並管理各設備的運作狀況。",
        "vi": "Trong kiến trúc mạng ngày càng quy mô lớn, quản trị viên phải giám sát nhiều loại thiết bị mạng (Network Device) khác nhau; nếu mỗi thiết bị dùng một cách giám sát riêng sẽ tạo ra gánh nặng lớn và khó nắm bắt kịp thời tình hình hoạt động. Do đó, SNMP được xây dựng như một giao thức thống nhất kết hợp với MIB dạng cây, giúp phần mềm quản lý chỉ cần nhập (import) MIB tương ứng là có thể thu thập thông tin thiết bị đồng bộ."
      },
      "content": {
        "zh": "• SNMP 的核心概念與管理資料庫 (MIB)\n– 統一的監控與管理操作：只要設備支援 SNMP，網管人員就能使用 SNMP 定義的標準操作收集網路設備狀態（例如 MRTG 網管軟體透過 SNMP 收集並記錄流量、CPU 使用率、記憶體統計與線上使用者），甚至修改與管理各設備的設定。\n– 管理資料庫 (MIB, Management Information Base)：由於各項網路設備差異性甚大，不同種類的設備具有不同的 MIB。\n– 樹狀結構屬性：MIB 以樹狀結構儲存設備的屬性，管理端只要匯入該設備的 MIB，就能知道該設備可以取得的資訊。\n• SNMP 運作模型與四大元件\n– 主從關係劃分：在 SNMP 運作模型下，依主從關係區分為「管理站」(Management Station，網管人員的管理站電腦稱為 NMS，Network Management System) 與「受管理裝置」(Managed Device)。\n– 管理程式 (Manager)：存在於網管人員的管理站電腦 (NMS) 上，與操作介面及狀態分析、處理與記錄模組配合運作。\n– 管理代理程式 (Management Agent) 與管理資料庫 (MIB)：兩者皆存在於「受管理裝置」內；受管理裝置會將目前的運作狀態資訊存入 MIB 內。\n– 協定指揮流程：管理程式透過「網路管理通訊協定」(Network Management Protocol) 指揮管理代理程式存取管理資料庫上的資訊。\n• SNMP 協定層級與版本演進\n– 層級與傳輸封包：SNMP 是一個應用層協定，底層使用的是 UDP 封包。\n– 三種版本差異：SNMP 共有 v1、v2、v3 等 3 種版本；v2 主要加強了 v1 不足的管理功能，而 v3 則特別針對安全性進行強化。\n– 實務支援現況：目前支援 SNMP 的設備大多支援 v1 與 v2 版本，比較高階的設備才會支援 SNMP v3 版本。\n\n公式／規則／範例：\n▪ SNMP 運作架構四大元件 = 管理程式 (Manager，位於 NMS) + 管理代理程式 (Management Agent，位於受管理裝置) + 網路管理通訊協定 (Network Management Protocol) + 管理資料庫 (MIB，位於受管理裝置)。\n▪ 協定層級與傳輸規則：SNMP 屬於應用層協定，使用的是 UDP 封包。\n▪ 軟體實例：MRTG 網管軟體使用 SNMP 協定收集並記錄網路設備的流量分析 (Traffic Analysis)、CPU 使用率、記憶體統計 (Memory Statistics) 與線上使用者 (Online Users) 狀態。",
        "vi": "• Khái niệm cốt lõi của SNMP và Cơ sở thông tin quản lý (MIB - Management Information Base)\n– Thao tác giám sát và quản lý thống nhất: chỉ cần thiết bị hỗ trợ SNMP, quản trị viên có thể dùng các thao tác chuẩn của SNMP để thu thập trạng thái thiết bị (ví dụ phần mềm MRTG dùng SNMP ghi nhận lưu lượng, mức dùng CPU, bộ nhớ và số người trực tuyến), thậm chí chỉnh sửa và quản lý cấu hình thiết bị.\n– Cơ sở thông tin quản lý (MIB - Management Information Base): do các thiết bị mạng có sự khác biệt lớn, mỗi loại thiết bị sẽ có một MIB riêng.\n– Thuộc tính cấu trúc dạng cây (Tree Structure): MIB lưu trữ thuộc tính thiết bị theo cấu trúc cây; chỉ cần nhập (import) MIB của thiết bị là biết được các thông tin có thể truy xuất từ thiết bị đó.\n• Mô hình hoạt động của SNMP và bốn thành phần chính\n– Phân chia quan hệ chủ - tớ (Master-Slave): mô hình SNMP phân chia thành Trạm quản lý (Management Station, máy tính trạm quản lý gọi là NMS - Network Management System) và Thiết bị được quản lý (Managed Device).\n– Trình quản lý (Manager): nằm trên máy tính trạm quản lý (NMS), phối hợp với giao diện thao tác và bộ phân tích, xử lý, ghi nhận trạng thái.\n– Tác nhân quản lý (Management Agent) và Cơ sở thông tin quản lý (MIB): cả hai nằm bên trong Thiết bị được quản lý (Managed Device); thiết bị lưu thông tin trạng thái hoạt động hiện tại vào MIB.\n– Luồng điều khiển qua giao thức: Trình quản lý (Manager) dùng Giao thức quản lý mạng (Network Management Protocol) chỉ huy Tác nhân quản lý (Management Agent) truy xuất dữ liệu trên MIB.\n• Đặc tính tầng giao thức và các phiên bản SNMP\n– Tầng giao thức và gói tin: SNMP là giao thức Tầng ứng dụng (Application Layer) và sử dụng gói tin UDP (User Datagram Protocol).\n– Ba phiên bản phát triển: SNMP có 3 phiên bản v1, v2 và v3; trong đó v2 tăng cường các chức năng quản lý còn thiếu của v1, còn v3 đặc biệt tăng cường về bảo mật (Security).\n– Mức độ hỗ trợ trên thiết bị: đa số thiết bị hỗ trợ SNMP hiện nay hỗ trợ phiên bản v1 và v2, còn các thiết bị cao cấp hơn mới hỗ trợ SNMP v3.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Bốn thành phần kiến trúc SNMP = Trình quản lý (Manager, tại NMS) + Tác nhân quản lý (Management Agent, tại thiết bị được quản lý) + Giao thức quản lý mạng (Network Management Protocol) + Cơ sở thông tin quản lý (MIB, tại thiết bị được quản lý).\n▪ Quy tắc tầng và truyền tải: SNMP thuộc Tầng ứng dụng (Application Layer) và sử dụng gói tin UDP (User Datagram Protocol).\n▪ Ví dụ phần mềm thực tế: phần mềm quản trị mạng MRTG sử dụng giao thức SNMP để thu thập và ghi nhận phân tích lưu lượng (Traffic Analysis), mức sử dụng CPU (CPU Utilization), thống kê bộ nhớ (Memory Statistics) và số người dùng trực tuyến (Online Users)."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "SNMP 版本",
              "主要定位與功能強化",
              "設備支援情形"
            ],
            "rows": [
              [
                "SNMP v1",
                "制定基本網路管理操作與運作架構",
                "目前支援 SNMP 的設備大多支援"
              ],
              [
                "SNMP v2",
                "主要加強 v1 不足的管理功能",
                "目前支援 SNMP 的設備大多支援"
              ],
              [
                "SNMP v3",
                "特別針對安全進行強化",
                "比較高階的設備才會支援"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Phiên bản SNMP",
              "Định hướng và cải tiến chính",
              "Tình hình hỗ trợ trên thiết bị"
            ],
            "rows": [
              [
                "SNMP v1",
                "Thiết lập mô hình hoạt động và thao tác quản lý cơ bản",
                "Được hỗ trợ trên đa số thiết bị có SNMP"
              ],
              [
                "SNMP v2",
                "Tăng cường chủ yếu các chức năng quản lý còn hạn chế ở v1",
                "Được hỗ trợ trên đa số thiết bị có SNMP"
              ],
              [
                "SNMP v3",
                "Đặc biệt tăng cường về mặt bảo mật (Security)",
                "Chỉ các thiết bị cao cấp hơn mới hỗ trợ"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch15-c03",
      "no": 3,
      "title": {
        "zh": "遠端監視標準資料庫：RMON (Remote Monitoring)",
        "vi": "Cơ sở thông tin quản lý giám sát từ xa chuẩn: RMON (Remote Monitoring)"
      },
      "definition": {
        "zh": "RMON（Remote Monitoring，遠端監視）並非獨立於 SNMP 之外的新通訊協定，而是管理資料庫 (MIB) 的一種標準規格，使所有網路設備與管理站皆能互通，並補充網路傳輸狀態資訊與主動回報警告訊息的 Alarm（警示）群組。",
        "vi": "RMON (Remote Monitoring - Giám sát từ xa) không phải một giao thức mới tách rời SNMP, mà là một dạng Cơ sở thông tin quản lý (MIB - Management Information Base) tiêu chuẩn giúp mọi thiết bị mạng và trạm quản lý (Management Station) tương thích với nhau, đồng thời bổ sung thông tin trạng thái truyền tải mạng và nhóm Alarm (Cảnh báo) để chủ động gửi thông điệp cảnh báo."
      },
      "why": {
        "zh": "儘管 SNMP 制定了網管的基本運作架構，但規格中並未詳細規定設備 MIB 應包含哪些監控項目，導致許多廠商設計互不相通的專屬 MIB，使管理效率打折扣。此外，早期 MIB 收集的資訊多偏重裝置本身的運作狀態，無法回報實際的網路狀態，因此催生了標準化的 RMON MIB。",
        "vi": "Dù SNMP đã thiết lập mô hình hoạt động cơ bản, quy chuẩn của nó không quy định chi tiết những mục giám sát nào phải có trong MIB, khiến nhiều hãng tự thiết kế MIB độc quyền không tương thích lẫn nhau và làm giảm hiệu quả quản trị. Thêm vào đó, MIB đời đầu chủ yếu tập trung vào trạng thái vận hành của bản thân thiết bị mà không phản ánh được trạng thái mạng thực tế, nên chuẩn RMON MIB được tạo ra để khắc phục."
      },
      "content": {
        "zh": "• RMON 的本質與運作架構\n– 屬於 MIB 而非通訊協定：RMON 是管理資料庫 (MIB) 的一種，在管理站與受管理裝置之間仍使用「SNMP 通訊協定」進行通訊。\n– 架構元件對應：管理站端的「RMON 軟體」與「管理程式」透過「SNMP 通訊協定」，與受管理裝置內的「RMON 管理代理程式」溝通，以存取「RMON 管理資料庫」，再由管理站進行狀態分析、處理與記錄。\n• RMON 解決的三大痛點與功能強化\n– 建立互通的標準 MIB：RMON 制定出一組標準的 MIB，打破廠商專屬 MIB 之間無法互通的限制，讓所有網路設備與管理站皆能互通。\n– 增列網路傳輸狀態資訊：在規格中新增許多有用的網路傳輸狀態資訊，彌補早期 MIB 偏重裝置運作狀態、無法回報實際網路狀態的不足。\n– 制定 Alarm（警示）群組：管理站可透過代理程式預先設定偵測規則；一旦受管理裝置發現網路傳輸狀態符合某個偵測規則，便會主動傳回相對應的警告訊息給管理站。\n\n公式／規則／範例：\n▪ 重要觀念區分：SNMP、Telnet、HTTP 皆為「應用層通訊協定」；RMON 則是「MIB（管理資料庫）的一種」，運作時仍搭配 SNMP 通訊協定。\n▪ Alarm（警示）群組運作規則：管理站透過代理程式設定偵測規則 -> 受管理裝置偵測到網路傳輸狀態符合規則 -> 主動傳回警告訊息給管理站。",
        "vi": "• Bản chất và kiến trúc hoạt động của RMON\n– Là một loại MIB chứ không phải giao thức: RMON là một dạng Cơ sở thông tin quản lý (MIB); quá trình trao đổi dữ liệu giữa trạm quản lý và thiết bị được quản lý vẫn sử dụng giao thức SNMP.\n– Thành phần kiến trúc: ở phía trạm quản lý (Management Station), phần mềm RMON (RMON Software) và trình quản lý (Manager) giao tiếp qua giao thức SNMP với tác nhân quản lý RMON (RMON Management Agent) trên thiết bị được quản lý (Managed Device) để truy xuất cơ sở dữ liệu quản lý RMON (RMON MIB) phục vụ phân tích, xử lý và ghi nhận trạng thái.\n• Ba cải tiến nổi bật của RMON\n– Xây dựng bộ MIB chuẩn tương thích chéo: RMON định nghĩa một bộ MIB tiêu chuẩn, xóa bỏ rào cản không tương thông giữa các MIB độc quyền, giúp tất cả thiết bị mạng và trạm quản lý đều giao tiếp được với nhau.\n– Bổ sung thông tin trạng thái truyền tải mạng (Network Transmission Status): đưa thêm nhiều thông tin hữu ích về lưu lượng truyền dẫn thực tế, khắc phục hạn chế của MIB cũ vốn chỉ chú trọng trạng thái thiết bị.\n– Nhóm Alarm (Cảnh báo) chủ động: trạm quản lý có thể thông qua tác nhân quản lý thiết lập các quy tắc phát hiện (Detection Rules); khi thiết bị được quản lý nhận thấy trạng thái truyền tải mạng thỏa quy tắc đó, nó sẽ chủ động gửi thông điệp cảnh báo (Alert Message) về trạm quản lý.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Phân biệt quan trọng: SNMP, Telnet và HTTP đều là giao thức Tầng ứng dụng (Application Layer); còn RMON là một loại MIB (Management Information Base) và vẫn vận hành thông qua giao thức SNMP.\n▪ Quy trình hoạt động nhóm Alarm (Cảnh báo): Trạm quản lý (Management Station) đặt quy tắc phát hiện qua tác nhân quản lý (Agent) -> Thiết bị phát hiện trạng thái truyền tải mạng khớp quy tắc -> Thiết bị chủ động gửi thông điệp cảnh báo về trạm quản lý."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "早期一般 SNMP MIB",
              "RMON 管理資料庫 (MIB)"
            ],
            "rows": [
              [
                "標準化與互通性",
                "SNMP 未詳細規定監控項目，廠商常設計專屬 MIB，不同 MIB 間無法互通",
                "制定一組標準 MIB，讓所有網路設備與管理站皆能互通"
              ],
              [
                "收集資訊內容",
                "多偏重在裝置本身的運作狀態，無法回報實際網路狀態",
                "增列許多有用的網路傳輸狀態資訊，可反映實際網路狀態"
              ],
              [
                "異常警示機制",
                "仰賴管理站透過協定存取狀態資訊",
                "制定 Alarm（警示）群組，符合偵測規則時由受管理裝置主動傳回警告訊息"
              ],
              [
                "搭配之通訊協定",
                "SNMP 通訊協定",
                "同樣使用 SNMP 通訊協定"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "SNMP MIB thông thường đời đầu",
              "Cơ sở dữ liệu quản lý RMON (RMON MIB)"
            ],
            "rows": [
              [
                "Chuẩn hóa và tính tương thích",
                "SNMP không quy định chi tiết mục giám sát; nhiều hãng tạo MIB độc quyền không tương thích nhau",
                "Xây dựng bộ MIB tiêu chuẩn giúp tất cả thiết bị mạng và trạm quản lý đều tương thích nhau"
              ],
              [
                "Nội dung thông tin thu thập",
                "Chủ yếu thiên về trạng thái hoạt động của bản thân thiết bị, không báo cáo được trạng thái mạng thực tế",
                "Bổ sung nhiều thông tin trạng thái truyền tải mạng (Network Transmission Status) phản ánh tình trạng mạng thực tế"
              ],
              [
                "Cơ chế cảnh báo bất thường",
                "Phụ thuộc vào việc trạm quản lý truy xuất thông tin trạng thái qua giao thức",
                "Có nhóm Alarm (Cảnh báo); thiết bị chủ động gửi thông điệp cảnh báo khi khớp quy tắc phát hiện"
              ],
              [
                "Giao thức truyền tải sử dụng",
                "Giao thức SNMP",
                "Vẫn sử dụng giao thức SNMP"
              ]
            ]
          }
        }
      ]
    },
    {
      "id": "ch15-c04",
      "no": 4,
      "title": {
        "zh": "帳號與權限管理：共享層級與使用者層級 (Account & Permission Management: Share Level & User Level)",
        "vi": "Quản lý tài khoản và quyền truy cập: Cấp độ chia sẻ và Cấp độ người dùng (Account & Permission Management: Share Level & User Level)"
      },
      "definition": {
        "zh": "帳號與權限管理的執行方針是「讓必要的人員存取相關的資源，將不相干的人員排除在外」，主要區分為以密碼為核心的分散式「共享層級」(Share Level)，以及以帳號與網域伺服器驗證為核心的集中式「使用者層級」(User Level)。",
        "vi": "Nguyên tắc thực thi của quản lý tài khoản và quyền truy cập là cho phép người cần thiết truy cập tài nguyên liên quan và loại trừ người không liên quan; gồm hai phương thức là Cấp độ chia sẻ (Share Level - phân tán, chỉ nhận mật khẩu) và Cấp độ người dùng (User Level - tập trung, xác thực theo tài khoản qua máy chủ miền)."
      },
      "why": {
        "zh": "早期的共享層級機制採「認密不認人」的方式，每個資源都須各自設定密碼並通知所有相關人員；一旦修改密碼就得再次通知所有人，且發生安全問題時不易追查是誰洩漏密碼。隨著網路規模逐漸擴大，這種分散模式難以維護與稽核，因而演進為由伺服器集中驗證身分的「使用者層級」安全機制。",
        "vi": "Cơ chế Cấp độ chia sẻ (Share Level) theo kiểu nhận mật khẩu không nhận người đòi hỏi đặt mật khẩu riêng cho từng tài nguyên; mỗi lần đổi mật khẩu phải thông báo lại cho toàn bộ người dùng liên quan và khi có sự cố khó truy tìm người làm lộ mật khẩu. Khi quy mô mạng ngày càng lớn, mô hình phân tán này trở nên bất cập, khiến Cấp độ người dùng (User Level) xác thực tập trung theo tài khoản trở thành xu hướng tất yếu."
      },
      "content": {
        "zh": "• 共享層級 (Share Level) 的管理方式\n– 認密不認人的安全機制：所有網路資源依據某個密碼決定是否提供服務，只要持有正確密碼即可存取，也可依據不同密碼賦予不同的存取權限（如唯讀或可讀寫）。\n– 分散式安全機制：每個網路資源都必須個別設定密碼與存取權限，由各資源端各自控管。\n– 管理上的限制：每當更換密碼時須重新通知所有相關使用者，且發生資料外洩時不易追查密碼外洩源頭。\n• 使用者層級 (User Level) 的管理方式\n– 認人的帳號機制：所有使用者都必須擁有一個帳號，登入後才能使用網路資源，且各個網路資源可依據不同帳號賦予不同的存取權限。\n– 集中式身分驗證：使用者登入帳號時仍須輸入密碼，網域伺服器收到後會檢查密碼是否正確，通過身分驗證程序才能順利登入網域；由於驗證工作統一由伺服器負責，屬於集中式安全機制。\n– 跨平台與主流趨勢：Windows 與 Unix 分享網路資源時皆可採用此機制，且隨著網路規模擴大已成為大勢所趨。\n• 帳號與權限設定原則\n– 最小必要權限原則：只開放必要權限給必要人員，是設定帳號權限時的重點。\n– 職務角色分離：若單一使用者同時身負兩種工作角色，應提供兩個不同的帳號供該使用者運用，避免權限混用。\n\n公式／規則／範例：\n▪ 共享層級範例（圖 15-5）：雷射印表機、C:\\Photo、C:\\MP3 不設密碼時區域網路內所有人皆可使用或讀取；C:\\Secret 設定密碼 MEacEE98 僅可讀取檔案，密碼 eWcVC9eX 可讀取或修改檔案。\n▪ 使用者層級範例（圖 15-6、15-7）：所有登入網域的帳號皆可使用雷射印表機並讀取 C:\\Photo 與 C:\\MP3；C:\\Secret 則依帳號授權，JJones 僅可讀取，Alice 與 Publish1 可讀取並修改。\n▪ 權限管理原則：只開放必要權限給必要人員；同時身負兩種工作角色者，應配置兩個不同帳號。",
        "vi": "• Phương thức quản lý Cấp độ chia sẻ (Share Level)\n– Cơ chế bảo mật nhận mật khẩu không nhận người: mọi tài nguyên mạng dựa vào mật khẩu (Password) để quyết định cung cấp dịch vụ; chỉ cần có mật khẩu đúng là truy cập được, hoặc dùng các mật khẩu khác nhau để cấp quyền khác nhau (như chỉ đọc hay đọc và sửa).\n– Cơ chế bảo mật phân tán (Decentralized Mechanism): từng tài nguyên mạng đều phải thiết lập mật khẩu và quyền truy cập riêng biệt.\n– Hạn chế trong vận hành: mỗi khi đổi mật khẩu phải thông báo lại cho tất cả người dùng liên quan, đồng thời khi xảy ra sự cố rất khó truy vết ai là người đã làm rò rỉ mật khẩu.\n• Phương thức quản lý Cấp độ người dùng (User Level)\n– Cơ chế nhận diện người dùng theo tài khoản: mọi người dùng đều phải có một tài khoản (Account), sau khi đăng nhập mới sử dụng được tài nguyên mạng và mỗi tài nguyên có thể cấp quyền truy cập khác nhau cho từng tài khoản.\n– Xác thực danh tính tập trung (Centralized Authentication): khi đăng nhập tài khoản, người dùng vẫn phải nhập mật khẩu; máy chủ miền (Domain Server) kiểm tra tính đúng đắn của mật khẩu để hoàn tất xác thực danh tính (Authentication) và đăng nhập vào miền (Domain).\n– Nền tảng hỗ trợ và xu hướng: cả Windows và Unix đều có thể áp dụng cơ chế này khi chia sẻ tài nguyên mạng, và đây là xu hướng tất yếu khi mạng mở rộng.\n• Nguyên tắc thiết lập tài khoản và quyền truy cập\n– Chỉ mở quyền cần thiết cho đúng người cần thiết: đây là trọng tâm khi thiết lập quyền hạn cho tài khoản nhằm tránh cấp quyền dư thừa.\n– Tách riêng tài khoản khi kiêm nhiệm vai trò: nếu một người dùng đồng thời đảm nhiệm hai vai trò công việc khác nhau, cần cấp hai tài khoản riêng biệt cho người dùng đó sử dụng.\n\nCông thức / Quy tắc / Ví dụ:\n▪ Ví dụ Cấp độ chia sẻ (Share Level - Hình 15-5): máy in laser, C:\\Photo và C:\\MP3 không đặt mật khẩu nên mọi người trong mạng nội bộ đều dùng/đọc được; thư mục C:\\Secret đặt mật khẩu MEacEE98 chỉ được đọc tệp, mật khẩu eWcVC9eX được đọc hoặc sửa tệp.\n▪ Ví dụ Cấp độ người dùng (User Level - Hình 15-6, 15-7): mọi tài khoản đăng nhập miền (Domain) đều dùng được máy in laser và đọc C:\\Photo, C:\\MP3; riêng C:\\Secret chỉ cho phép tài khoản JJones đọc, còn tài khoản Alice và Publish1 được đọc và sửa.\n▪ Quy tắc phân quyền cốt lõi: chỉ cấp quyền cần thiết cho đúng người cần thiết; người đảm nhiệm hai vai trò công việc cần có hai tài khoản khác nhau."
      },
      "tables": [
        {
          "zh": {
            "headers": [
              "比較項目",
              "共享層級 (Share Level)",
              "使用者層級 (User Level)"
            ],
            "rows": [
              [
                "安全驗證本質",
                "認密碼不認人（只要有正確密碼即可存取）",
                "會認人（所有使用者皆需帳號並通過身分驗證）"
              ],
              [
                "管理架構型態",
                "分散式安全機制（每個網路資源個別設定密碼與權限）",
                "集中式安全機制（統一由網域伺服器負責身分驗證）"
              ],
              [
                "權限分配依據",
                "依據不同密碼提供不同的存取權限",
                "依據不同帳號給予不同的存取權限"
              ],
              [
                "維護性與責任追查",
                "變更密碼需通知所有相關人員；出問題時不易追查是誰洩漏密碼",
                "由網域伺服器集中管控帳號與驗證，適合規模擴大的網路環境"
              ],
              [
                "支援環境與趨勢",
                "適合早期簡易分享，規模擴大後管理困難",
                "Windows 與 Unix 分享網路資源皆可採用，已成為大勢所趨"
              ]
            ]
          },
          "vi": {
            "headers": [
              "Tiêu chí so sánh",
              "Cấp độ chia sẻ (Share Level)",
              "Cấp độ người dùng (User Level)"
            ],
            "rows": [
              [
                "Bản chất xác thực bảo mật",
                "Nhận mật khẩu không nhận người (chỉ cần đúng mật khẩu của tài nguyên)",
                "Nhận diện theo người dùng (mọi người phải có tài khoản và qua bước xác thực danh tính)"
              ],
              [
                "Kiến trúc quản lý",
                "Cơ chế bảo mật phân tán (mỗi tài nguyên tự đặt mật khẩu và quyền riêng)",
                "Cơ chế bảo mật tập trung (máy chủ miền Domain Server thống nhất xác thực)"
              ],
              [
                "Căn cứ phân quyền",
                "Cấp quyền truy cập khác nhau dựa theo từng mật khẩu",
                "Cấp quyền truy cập khác nhau dựa theo từng tài khoản người dùng"
              ],
              [
                "Bảo trì và khả năng truy vết",
                "Đổi mật khẩu phải báo cho tất cả người dùng; khó truy vết người làm lộ mật khẩu",
                "Quản lý tài khoản và xác thực tập trung tại máy chủ miền, phù hợp mạng quy mô lớn"
              ],
              [
                "Nền tảng và xu hướng",
                "Phù hợp chia sẻ nhỏ lẻ ban đầu, khó quản lý khi mạng lớn dần",
                "Windows và Unix đều hỗ trợ khi chia sẻ tài nguyên mạng, là xu hướng tất yếu"
              ]
            ]
          }
        }
      ]
    }
  ],
  "questions": []
};
