// Computer Network chapter registry & dynamic loader (generated from sources/network-raw.json)
export const networkChapters = [
  {
    "id": "ch01",
    "number": 1,
    "title": {
      "zh": "網路基本概念",
      "vi": "Khái niệm cơ bản về mạng máy tính"
    },
    "conceptCount": 8,
    "questionCount": 25,
    "incomplete": true,
    "note": {
      "zh": "原書缺少第 1-1 至 1-9 頁（本區收錄第 1-10 至 1-31 頁）。",
      "vi": "Tài liệu gốc thiếu các trang đầu 1-1 → 1-9 (chương này gồm trang 1-10 → 1-31)."
    }
  },
  {
    "id": "ch02",
    "number": 2,
    "title": {
      "zh": "數據通訊與傳輸媒介",
      "vi": "Truyền thông dữ liệu và môi trường truyền dẫn"
    },
    "conceptCount": 9,
    "questionCount": 25,
    "incomplete": false,
    "note": null
  },
  {
    "id": "ch03",
    "number": 3,
    "title": {
      "zh": "有線區域網路—以乙太網路為例",
      "vi": "Mạng cục bộ có dây – Ví dụ với Ethernet"
    },
    "conceptCount": 8,
    "questionCount": 25,
    "incomplete": false,
    "note": null
  },
  {
    "id": "ch05",
    "number": 5,
    "title": {
      "zh": "廣域網路與用戶迴路",
      "vi": "Mạng diện rộng (WAN) và mạch vòng thuê bao (Local Loop)"
    },
    "conceptCount": 9,
    "questionCount": 25,
    "incomplete": false,
    "note": null
  },
  {
    "id": "ch07",
    "number": 7,
    "title": {
      "zh": "IP 基礎與定址",
      "vi": "Nền tảng IP và định địa chỉ (IP Addressing)"
    },
    "conceptCount": 9,
    "questionCount": 25,
    "incomplete": false,
    "note": null
  },
  {
    "id": "ch08",
    "number": 8,
    "title": {
      "zh": "ARP 與 ICMP",
      "vi": "Giao thức ARP và ICMP"
    },
    "conceptCount": 8,
    "questionCount": 25,
    "incomplete": false,
    "note": {
      "zh": "PDF 原檔未收錄第 8 章兩頁實作練習（arp -a、ping、ping -t），但測驗題仍會考相關指令。",
      "vi": "Bản scan PDF của Chương 8 không bao gồm các trang bài thực hành: 實作練習1：ARP 工具程式 (giữa trang 144 và 145) và 實作練習2：ICMP 工具：PING (giữa trang 147 và 148). Tuy nhiên, nội dung lệnh thực hành (arp -a, ping, ping -t, TTL mặc định 128 trên Windows 10, kiểm thử 127.0.0.1) vẫn được kiểm tra trong đề trắc nghiệm cuối chương."
    }
  },
  {
    "id": "ch09",
    "number": 9,
    "title": {
      "zh": "IP 路由",
      "vi": "Định tuyến IP (IP Routing)"
    },
    "conceptCount": 8,
    "questionCount": 18,
    "incomplete": true,
    "note": {
      "zh": "原書本章僅附 18 題選擇題（其餘章節為 25 題）。",
      "vi": "Tài liệu gốc chương này chỉ có 18 câu trắc nghiệm (các chương khác 25 câu)."
    }
  },
  {
    "id": "ch10",
    "number": 10,
    "title": {
      "zh": "IPv6 的發展",
      "vi": "Sự phát triển của IPv6"
    },
    "conceptCount": 8,
    "questionCount": 25,
    "incomplete": false,
    "note": null
  },
  {
    "id": "ch11",
    "number": 11,
    "title": {
      "zh": "UDP 與 TCP",
      "vi": "Giao thức tầng giao vận UDP và TCP"
    },
    "conceptCount": 9,
    "questionCount": 25,
    "incomplete": false,
    "note": null
  },
  {
    "id": "ch12",
    "number": 12,
    "title": {
      "zh": "DNS 網域名稱系統",
      "vi": "Hệ thống tên miền DNS"
    },
    "conceptCount": 8,
    "questionCount": 25,
    "incomplete": false,
    "note": null
  },
  {
    "id": "ch13",
    "number": 13,
    "title": {
      "zh": "DHCP 動態主機設定協定",
      "vi": "Giao thức cấu hình máy chủ động DHCP"
    },
    "conceptCount": 8,
    "questionCount": 25,
    "incomplete": false,
    "note": null
  },
  {
    "id": "ch14",
    "number": 14,
    "title": {
      "zh": "網際網路應用",
      "vi": "Các ứng dụng trên Internet"
    },
    "conceptCount": 9,
    "questionCount": 25,
    "incomplete": false,
    "note": null
  },
  {
    "id": "ch15",
    "number": 15,
    "title": {
      "zh": "網路管理與安全",
      "vi": "Quản lý mạng và an toàn mạng"
    },
    "conceptCount": 4,
    "questionCount": 0,
    "incomplete": true,
    "note": {
      "zh": "原書僅含前 7 頁理論內容，無課後選擇題。",
      "vi": "Tài liệu gốc chỉ có 7 trang đầu phần lý thuyết, không có câu trắc nghiệm."
    }
  }
];

export const networkChaptersById = Object.fromEntries(networkChapters.map(c => [c.id, c]));

const cache = new Map();
export async function loadNetworkChapter(id) {
  if (!networkChaptersById[id]) throw new Error(`Unknown network chapter: ${id}`);
  if (!cache.has(id)) {
    cache.set(id, import(`./${id}.js`).then(m => m.chapter));
  }
  return cache.get(id);
}
