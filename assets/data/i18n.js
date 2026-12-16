// Bilingual UI strings (繁體中文 + Tiếng Việt). Pages use data-i18n="key".
export const ui = {
  'site.title': { zh: '資料結構學習站', vi: 'Trang học Cấu trúc dữ liệu' },
  'nav.home': { zh: '首頁', vi: 'Trang chủ' },
  'nav.modules': { zh: '課程', vi: 'Bài học' },
  'nav.playground': { zh: '遊樂場', vi: 'Thực hành tự do' },
  'nav.practice': { zh: '練習', vi: 'Luyện tập' },
  'nav.glossary': { zh: '詞彙表', vi: 'Thuật ngữ' },
  'nav.label': { zh: '主選單', vi: 'Menu chính' },
  'skip': { zh: '跳到主要內容', vi: 'Bỏ qua, đến nội dung chính' },

  'lang.label': { zh: '語言', vi: 'Ngôn ngữ' },
  'lang.both': { zh: '中文 + Việt', vi: '中文 + Việt' },
  'lang.zh': { zh: '中文', vi: '中文' },
  'lang.vi': { zh: 'Việt', vi: 'Việt' },

  'status.planned': { zh: '即將推出', vi: 'Sắp ra mắt' },
  'status.in-progress': { zh: '製作中', vi: 'Đang làm' },
  'status.done': { zh: '已完成', vi: 'Đã xong' },
  'pages.label': { zh: '教材頁碼', vi: 'Trang sách' },

  'home.title': { zh: '用圖像學資料結構', vi: 'Học cấu trúc dữ liệu bằng hình ảnh' },
  'home.stat.modules': { zh: '個單元', vi: 'chương' },
  'home.stat.lessons': { zh: '堂課', vi: 'bài học' },
  'home.stat.questions': { zh: '道試題', vi: 'câu trắc nghiệm' },
  'home.lead': {
    zh: '從零開始,用圖解、動畫和練習題,看懂資料結構與基本演算法。',
    vi: 'Bắt đầu từ con số 0, hiểu cấu trúc dữ liệu và thuật toán cơ bản qua sơ đồ, hoạt ảnh và bài tập.'
  },
  'home.flow': { zh: '學習流程', vi: 'Quy trình học' },
  'home.flow.learn': { zh: '學習', vi: 'Học' },
  'home.flow.observe': { zh: '觀察', vi: 'Quan sát' },
  'home.flow.practice': { zh: '練習', vi: 'Thực hành' },
  'home.flow.test': { zh: '測驗', vi: 'Kiểm tra' },
  'home.flow.review': { zh: '複習', vi: 'Ôn tập' },
  'home.goals': { zh: '學習目標', vi: 'Mục tiêu' },
  'home.goal1': { zh: '用簡單的話解釋每個概念', vi: 'Giải thích mỗi khái niệm bằng lời đơn giản' },
  'home.goal2': { zh: '看見資料如何被存放與改變', vi: 'Nhìn thấy dữ liệu được lưu và thay đổi ra sao' },
  'home.goal3': { zh: '把理論連到真實生活的應用', vi: 'Nối lý thuyết với ứng dụng thực tế' },
  'home.goal4': { zh: '用 127 題教材試題檢查自己', vi: 'Tự kiểm tra với 127 câu trắc nghiệm từ giáo trình' },
  'home.roadmap': { zh: '學習路線', vi: 'Lộ trình học' },
  'home.start': { zh: '查看所有課程', vi: 'Xem tất cả bài học' },

  'modules.title': { zh: '課程列表', vi: 'Danh sách bài học' },
  'modules.jump': { zh: '快速跳到單元', vi: 'Nhảy nhanh đến chương' },
  'modules.progress': { zh: '已完成', vi: 'Đã xong' },
  'modules.lead': {
    zh: '6 個單元,共 24 堂課。尚未完成的課程會標示「即將推出」。',
    vi: '6 chương, 24 bài. Bài chưa làm xong được ghi "Sắp ra mắt".'
  },

  'soon.title': { zh: '此區即將推出', vi: 'Khu vực này sắp ra mắt' },
  'soon.text': {
    zh: '這個功能會在後續階段完成。請先到「課程」查看目前的內容。',
    vi: 'Tính năng này sẽ được hoàn thành ở giai đoạn sau. Hãy xem mục "Bài học" trước.'
  },

  'footer.text': {
    zh: '資料來源:「資料結構 — 使用 C 語言」教材整理。',
    vi: 'Nguồn nội dung: tổng hợp từ giáo trình "Cấu trúc dữ liệu – dùng ngôn ngữ C".'
  },

  'quiz.title': { zh: '線上練習與模擬測驗', vi: 'Luyện tập & Thi thử trắc nghiệm' },
  'quiz.lead': {
    zh: '收錄 127 題教材原題（雙語解析），支援立即回饋練習與計時模擬考。',
    vi: 'Gồm đủ 127 câu trắc nghiệm gốc từ giáo trình (có lời giải song ngữ), hỗ trợ Luyện tập và Thi thử tính giờ.'
  },
  'quiz.aiNote': { zh: 'AI 生成答案', vi: 'Đáp án do AI tạo' },
  'quiz.aiSupplement': { zh: 'AI 補充題', vi: 'Câu bổ sung' },
  'quiz.reviewWarn': {
    zh: '原題可能有掃描模糊或印誤，答案僅供參考。',
    vi: 'Đề có thể lỗi/mờ, đáp án mang tính tham khảo.'
  },
  'quiz.scope': { zh: '選擇範圍', vi: 'Chọn phạm vi' },
  'quiz.scope.all': { zh: '全部 127 題原題', vi: 'Toàn bộ 127 câu gốc' },
  'quiz.scope.module': { zh: '依單元（章節）', vi: 'Theo chương' },
  'quiz.scope.topic': { zh: '依主題（課別）', vi: 'Theo chủ đề (bài học)' },
  'quiz.scope.wrong': { zh: '只練曾答錯的題目', vi: 'Chỉ câu đã làm sai' },
  'quiz.scope.flagged': { zh: '只練已標記的題目', vi: 'Chỉ câu đã đánh dấu' },
  'quiz.mode': { zh: '作答模式', vi: 'Chế độ làm bài' },
  'quiz.mode.practice': { zh: '練習模式（即時顯示對錯與解析）', vi: 'Luyện tập (hiện ngay đúng/sai & giải thích)' },
  'quiz.mode.exam': { zh: '模擬測驗（計時、交卷後統一計分）', vi: 'Thi thử (đếm ngược, chấm khi nộp bài)' },
  'quiz.count': { zh: '題數', vi: 'Số câu' },
  'quiz.count.all': { zh: '全部', vi: 'Toàn bộ' },
  'quiz.shuffleQ': { zh: '隨機打亂題目順序', vi: 'Trộn thứ tự câu hỏi' },
  'quiz.shuffleO': { zh: '隨機打亂選項順序（自動對應答案）', vi: 'Trộn thứ tự phương án A–D' },
  'quiz.start': { zh: '開始作答', vi: 'Bắt đầu làm bài' },
  'quiz.emptyPool': { zh: '目前選擇的範圍沒有題目。', vi: 'Phạm vi đang chọn chưa có câu hỏi nào.' },
  'quiz.prev': { zh: '上一題', vi: 'Câu trước' },
  'quiz.next': { zh: '下一題', vi: 'Câu tiếp' },
  'quiz.submit': { zh: '交卷計分', vi: 'Nộp bài' },
  'quiz.flag': { zh: '標記複習', vi: 'Đánh dấu xem lại' },
  'quiz.flagged': { zh: '已標記', vi: 'Đã đánh dấu' },
  'quiz.viewTheory': { zh: '查看對應理論', vi: 'Xem lý thuyết' },
  'quiz.theorySoon': { zh: '理論頁即將推出', vi: 'Bài lý thuyết sắp ra mắt' },
  'quiz.correct': { zh: '答對了！', vi: 'Chính xác!' },
  'quiz.wrong': { zh: '答錯了', vi: 'Chưa đúng' },
  'quiz.correctAnswer': { zh: '正確答案', vi: 'Đáp án đúng' },
  'quiz.yourAnswer': { zh: '你的選擇', vi: 'Bạn chọn' },
  'quiz.unanswered': { zh: '未作答', vi: 'Chưa chọn' },
  'quiz.explanation': { zh: '題目解析', vi: 'Giải thích' },
  'quiz.submitWarn': {
    zh: '還有未作答的題目，確定要現在交卷嗎？',
    vi: 'Vẫn còn câu chưa làm. Bạn chắc chắn muốn nộp bài ngay?'
  },
  'quiz.confirmYes': { zh: '確定交卷', vi: 'Xác nhận nộp' },
  'quiz.confirmNo': { zh: '繼續作答', vi: 'Làm tiếp' },
  'quiz.resultTitle': { zh: '測驗結果', vi: 'Kết quả bài làm' },
  'quiz.score': { zh: '得分', vi: 'Điểm số' },
  'quiz.accuracy': { zh: '正確率', vi: 'Tỉ lệ đúng' },
  'quiz.elapsed': { zh: '用時', vi: 'Thời gian' },
  'quiz.breakdown': { zh: '各單元／主題表現', vi: 'Thống kê theo chương / chủ đề' },
  'quiz.wrongList': { zh: '錯題與未答檢討', vi: 'Danh sách câu sai & chưa làm' },
  'quiz.allCorrect': { zh: '太棒了！全部答對！', vi: 'Tuyệt vời! Bạn trả lời đúng toàn bộ!' },
  'quiz.retryWrong': { zh: '重練錯題', vi: 'Làm lại câu sai' },
  'quiz.retryAll': { zh: '重新測驗', vi: 'Làm lại toàn bộ' },
  'quiz.backSetup': { zh: '返回設定', vi: 'Về trang chọn đề' },
  'quiz.progressTitle': { zh: '你的學習進度', vi: 'Tiến độ của bạn' },
  'quiz.statDone': { zh: '已練題數', vi: 'Câu đã làm' },
  'quiz.statWrong': { zh: '待複習錯題', vi: 'Câu đang sai' },
  'quiz.statFlagged': { zh: '已標記題目', vi: 'Câu đánh dấu' },
  'quiz.statBest': { zh: '最高正確率', vi: 'Điểm cao nhất' },
  'quiz.history': { zh: '最近測驗紀錄', vi: 'Lịch sử các lần làm bài' },
  'quiz.noHistory': { zh: '尚無測驗紀錄。', vi: 'Chưa có lịch sử làm bài.' },
  'quiz.resetBtn': { zh: '清除所有進度', vi: 'Xoá tiến độ' },
  'quiz.resetAsk': {
    zh: '確定要清除所有作答紀錄、錯題與標記嗎？此動作無法復原。',
    vi: 'Bạn chắc chắn muốn xoá toàn bộ tiến độ, câu sai và đánh dấu? Không thể hoàn tác.'
  },
  'quiz.resetYes': { zh: '確定清除', vi: 'Xác nhận xoá' },
  'quiz.resetNo': { zh: '取消', vi: 'Huỷ' },
  'quiz.shortcuts': {
    zh: '鍵盤快捷鍵：1–4 或 A–D 選答案 · Enter / → 下一題 · ← 上一題',
    vi: 'Phím tắt: 1–4 hoặc A–D chọn đáp án · Enter / → câu tiếp · ← câu trước'
  },

  'lesson.sec.definition': { zh: '一、概念定義與核心特色', vi: '1. Định nghĩa & Đặc điểm cốt lõi' },
  'lesson.sec.visual': { zh: '二、視覺圖解與互動模擬', vi: '2. Minh họa trực quan & Tương tác từng bước' },
  'lesson.sec.code': { zh: '三、範例程式碼與逐行註解', vi: '3. Code mẫu & Chú thích từng dòng' },
  'lesson.sec.comparison': { zh: '四、重點比較與複雜度分析', vi: '4. Bảng so sánh & Độ phức tạp' },
  'lesson.sec.apps': { zh: '五、真實世界應用', vi: '5. Ứng dụng thực tế' },
  'lesson.sec.quiz': { zh: '六、隨堂測驗與複習', vi: '6. Quiz nhỏ cuối bài' },
  'lesson.incomplete': { zh: '內容不完整（教材缺頁）', vi: 'Nội dung chưa đầy đủ (thiếu trang scan)' },
  'lesson.doTopicQuiz': { zh: '前往本主題完整練習', vi: 'Làm quiz chủ đề này' },
  'lesson.openPlayground': { zh: '在遊樂場自由實驗', vi: 'Mở trong Thực hành tự do' },
  'lesson.prev': { zh: '上一課', vi: 'Bài trước' },
  'lesson.next': { zh: '下一課', vi: 'Bài tiếp theo' },
  'lesson.backModules': { zh: '返回課程列表', vi: 'Về danh sách bài học' },
  'lesson.complexity.op': { zh: '操作 / 演算法', vi: 'Thao tác / Thuật toán' },
  'lesson.complexity.time': { zh: '時間複雜度', vi: 'Thời gian' },
  'lesson.complexity.space': { zh: '空間複雜度', vi: 'Không gian' },
  'lesson.complexity.note': { zh: '說明', vi: 'Ghi chú' },

  'sim.reset': { zh: '重置', vi: 'Đặt lại' },
  'sim.back': { zh: '上一步', vi: 'Lùi' },
  'sim.next': { zh: '下一步', vi: 'Tiếp' },
  'sim.play': { zh: '自動播放', vi: 'Tự động' },
  'sim.pause': { zh: '暫停', vi: 'Tạm dừng' },
  'sim.run': { zh: '執行模擬', vi: 'Chạy mô phỏng' },
  'sim.random': { zh: '隨機資料', vi: 'Ngẫu nhiên' },
  'sim.speed': { zh: '速度', vi: 'Tốc độ' },
  'sim.shortcuts': { zh: '快捷鍵：← 上一步 · → 下一步 · 空白鍵 播放/暫停', vi: 'Phím tắt: ← Lùi · → Tiếp · Space Chạy/Dừng' },

  'playground.title': { zh: '互動遊樂場', vi: 'Thực hành tự do (Playground)' },
  'playground.lead': {
    zh: '集中體驗全部 6 個單元的視覺化模擬器，自由輸入資料並逐步觀察內部變化。',
    vi: 'Trải nghiệm tập trung toàn bộ mô phỏng trực quan của 6 chương, tự nhập dữ liệu và chạy từng bước.'
  },
  'playground.choose': { zh: '選擇要實驗的結構或演算法', vi: 'Chọn cấu trúc hoặc thuật toán muốn thử' },

  'glossary.title': { zh: '中越英雙語詞彙表', vi: 'Bảng thuật ngữ Trung – Việt – Anh' },
  'glossary.lead': {
    zh: '支援以繁體中文、越南文或英文即時搜尋資料結構與演算法專有名詞。',
    vi: 'Tìm kiếm nhanh thuật ngữ Cấu trúc dữ liệu & Giải thuật bằng cả 3 ngôn ngữ Trung, Việt, Anh.'
  },
  'glossary.search': { zh: '搜尋詞彙（中文 / Việt / English）', vi: 'Tìm thuật ngữ (Trung / Việt / Anh)' },
  'glossary.empty': { zh: '找不到符合的詞彙。', vi: 'Không tìm thấy thuật ngữ phù hợp.' }
};
