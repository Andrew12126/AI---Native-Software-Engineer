/**
 * AI-Native SWE Career Hub — Verified Dataset (2025–2026)
 *
 * Lưu ý cập nhật:
 * - Toàn bộ dữ liệu được tách riêng tại file này để nhóm dễ dàng chỉnh sửa nội dung
 *   (ví dụ: cập nhật bộ Mini-Quiz 5 câu hoặc FAQ từ thành viên phụ trách Chương 3)
 *   mà không cần chạm vào mã xử lý giao diện trong app.js.
 */

(function attachCareerHubData(globalScope) {
  'use strict';

  const CAREER_HUB_DATA = Object.freeze({
    homeCards: Object.freeze([
      {
        route: 'so-sanh',
        badge: 'Trang 01',
        title: 'So sánh nghề & Công cụ',
        desc: 'Khác biệt giữa Software Engineer truyền thống và AI-Native SWE cùng 4 lớp công cụ cốt lõi.'
      },
      {
        route: 'thi-truong',
        badge: 'Trang 02',
        title: 'Thị trường & Thu nhập',
        desc: 'Số liệu 2025–2026 từ GitHub Octoverse, ITviec, Stack Overflow, DORA và mức lương theo thâm niên.'
      },
      {
        route: 'lo-trinh',
        badge: 'Trang 03',
        title: 'Lộ trình 4 năm & CTĐT LHU',
        desc: 'Đối chiếu 5 trụ cột PLO1–PLO5 với học phần thật (150 tín chỉ) và 3 khoảng trống kỹ năng.'
      },
      {
        route: 'ky-nang',
        badge: 'Trang 04',
        title: 'Checklist 12 kỹ năng',
        desc: 'Tự đánh dấu năng lực hiện có để đo phần trăm sẵn sàng theo 4 nhóm kỹ năng trọng tâm.'
      },
      {
        route: 'quiz',
        badge: 'Trang 05',
        title: 'Mini-Quiz 5 câu',
        desc: 'Kiểm tra nhận thức nghề nghiệp qua 5 tình huống thực tế và nhận gợi ý cho học kỳ tới.'
      },
      {
        route: 'faq',
        badge: 'Trang 06',
        title: 'Hỏi đáp thường gặp (FAQ)',
        desc: 'Giải đáp các hiểu lầm phổ biến của sinh viên năm nhất và hỗ trợ tìm kiếm tiếng Việt không dấu.'
      }
    ]),

    comparisons: Object.freeze([
      {
        id: 'daily-work',
        category: 'quy-trinh',
        categoryLabel: 'Quy trình',
        aspect: 'Trọng tâm công việc hằng ngày',
        traditional: 'Viết tay phần lớn mã nguồn lặp lại (boilerplate), tra cứu tài liệu thủ công và tự gỡ từng lỗi cú pháp.',
        aiNative: 'Viết đặc tả rõ ràng, điều phối công cụ AI sinh mã theo mô-đun, tập trung vào thiết kế kiến trúc, xử lý logic nghiệp vụ khó và review chất lượng [3].'
      },
      {
        id: 'code-review',
        category: 'chat-luong',
        categoryLabel: 'Chất lượng',
        aspect: 'Kiểm duyệt & Kiểm thử mã nguồn',
        traditional: 'Review chủ yếu mã do đồng đội viết; tập trung vào quy chuẩn code style và logic quen thuộc.',
        aiNative: 'Kiểm duyệt lượng mã lớn do AI sinh ra: phát hiện "ảo giác" thư viện, lỗ hổng bảo mật, hiệu năng kém và viết bộ test tự động cho dữ liệu biên [4].'
      },
      {
        id: 'language-typing',
        category: 'ky-thuat',
        categoryLabel: 'Kỹ thuật',
        aspect: 'Lựa chọn ngôn ngữ & Hệ thống kiểu',
        traditional: 'Ưu tiên ngôn ngữ linh hoạt (JS/Python động) để làm nguyên mẫu nhanh, chấp nhận kiểm tra kiểu muộn.',
        aiNative: 'Ưu tiên ngôn ngữ có hệ thống kiểu chặt (TypeScript, Java, Go, Python có type hints) để làm "lưới an toàn" bắt lỗi mã do AI sinh [4].'
      },
      {
        id: 'product-feature',
        category: 'ky-thuat',
        categoryLabel: 'Kỹ thuật',
        aspect: 'Tích hợp năng lực AI vào sản phẩm',
        traditional: 'Xây dựng chức năng phần mềm xác định (input cố định → output cố định theo luật cứng).',
        aiNative: 'Tích hợp API mô hình ngôn ngữ lớn (LLM), chuẩn hóa đầu ra JSON, kiểm soát độ trễ, chi phí token và cơ chế dự phòng khi AI trả lời sai.'
      },
      {
        id: 'accountability',
        category: 'chat-luong',
        categoryLabel: 'Chất lượng',
        aspect: 'Trách nhiệm với hệ thống',
        traditional: 'Chịu trách nhiệm cho từng dòng code mình tự gõ ra.',
        aiNative: 'Vẫn chịu trách nhiệm 100% về bảo mật, độ tin cậy và khả năng bảo trì của toàn bộ mã nguồn, kể cả phần do AI đề xuất [3].'
      },
      {
        id: 'collaboration',
        category: 'quy-trinh',
        categoryLabel: 'Quy trình',
        aspect: 'Kỹ năng giao tiếp & Phân rã bài toán',
        traditional: 'Nhận yêu cầu từ PM/BA và trao đổi trực tiếp trong đội kỹ thuật.',
        aiNative: 'Phải phân rã yêu cầu nghiệp vụ thành ngữ cảnh và ràng buộc đủ chặt để cả đồng đội lẫn AI hiểu chính xác, tránh sinh ra sản phẩm lệch mục tiêu [3].'
      }
    ]),

    tools: Object.freeze([
      {
        group: 'AI Coding Assistants',
        name: 'Cursor, GitHub Copilot, Claude Code',
        desc: 'Hỗ trợ sinh mã theo ngữ cảnh cả dự án, tái cấu trúc (refactor) và gợi ý unit test theo đặc tả.'
      },
      {
        group: 'Nền tảng phần mềm & Kiểu chặt',
        name: 'Git/GitHub, TypeScript, Python, SQL',
        desc: 'Quản lý phiên bản, tạo hợp đồng kiểu dữ liệu chặt để ngăn lỗi âm thầm trong mã nguồn AI sinh [4].'
      },
      {
        group: 'Tích hợp LLM & API',
        name: 'OpenAI / Gemini API, REST, JSON Schema',
        desc: 'Kết nối mô hình ngôn ngữ vào ứng dụng web/mobile, kiểm soát định dạng dữ liệu và xử lý ngoại lệ.'
      },
      {
        group: 'Kiểm thử & Triển khai',
        name: 'Automated Tests, GitHub Actions, Docker',
        desc: 'Tự động hóa kiểm thử hồi quy, phát hiện lỗi bảo mật và đóng gói triển khai ổn định lên môi trường thật.'
      }
    ]),

    marketKpis: Object.freeze([
      {
        value: '17,9 tỷ',
        label: 'Lượt push code trên GitHub năm 2026',
        source: 'GitHub Octoverse 2026 — vượt tổng năm 2024 và 2025 cộng lại [1].'
      },
      {
        value: '> 40%',
        label: 'Pull Request bắt đầu từ bản nháp AI Agent',
        source: 'GitHub Octoverse 2026 — tăng từ 17% (03/2026) lên >40% (09/2026) [1].'
      },
      {
        value: '~73%',
        label: 'Doanh nghiệp IT Việt Nam đã ứng dụng AI',
        source: 'Báo cáo Lương & Thị trường IT Việt Nam — ITviec 2025–2026 [2].'
      },
      {
        value: 'Chỉ 5,4%',
        label: 'Doanh nghiệp tin tuyệt đối đầu ra AI không cần kiểm tra',
        source: 'ITviec 2025–2026 — chứng minh kỹ năng kiểm duyệt của kỹ sư là không thể thay thế [2].'
      }
    ]),

    salaryBands: Object.freeze([
      { label: 'Dưới 1 năm kinh nghiệm (Fresher / Intern lên Junior)', value: 12.4, max: 45 },
      { label: '1 – 2 năm kinh nghiệm (Junior)', value: 25.35, max: 45 },
      { label: '3 – 4 năm kinh nghiệm (Mid-level)', value: 30.1, max: 45 },
      { label: 'Mức trung vị chung Back-end Developer', value: 37.8, max: 45 }
    ]),

    hiringSignals: Object.freeze([
      'Thị trường IT Việt Nam 2025–2026 chuyển từ tuyển ồ ạt sang tuyển chọn lọc, ưu tiên ứng viên tạo ra năng suất thực tế [2].',
      'Khảo sát toàn cầu củng cố cùng xu hướng: 84% lập trình viên dùng hoặc dự định dùng AI (Stack Overflow 2025), ~90% chuyên gia dùng hằng ngày (DORA 2025), nhưng chỉ 29%–33% tin vào độ chính xác tuyệt đối [6], [7].',
      'Hội thảo IAB 2026 của Khoa CNTT ĐH Lạc Hồng nhấn mạnh doanh nghiệp cần sinh viên nắm chắc chuyên ngành để kiểm chứng và kiểm soát kết quả AI tạo ra [8].',
      'Ứng viên biết dùng công cụ AI để tăng tốc nhưng giải thích được mọi dòng code, dùng ngôn ngữ kiểu chặt và viết test tự động được đánh giá rất cao [2], [3], [4].'
    ]),

    roadmap: Object.freeze([
      {
        year: 1,
        yearLabel: 'Năm 1 (37 TC)',
        plo: 'PLO1',
        ploLabel: 'PLO1: Toán, Khoa học & Thuật toán',
        title: 'Xây nền tư duy lập trình & công cụ chuẩn',
        courses: ['Nhập môn Công nghệ thông tin (1 TC)', 'Nhập môn lập trình (2 TC)', 'Kỹ thuật lập trình (2 TC)', 'Toán cao cấp 1 (4 TC)', 'Xác suất thống kê (2 TC)'],
        outcome: 'Thành thạo cấu trúc điều khiển, hàm, mảng; không phụ thuộc AI để viết các bài toán nền tảng.',
        action: 'Tự giải tối thiểu 50 bài tập lập trình cơ bản trước khi dùng AI gợi ý tối ưu.'
      },
      {
        year: 1,
        yearLabel: 'Năm 1 (37 TC)',
        plo: 'PLO5',
        ploLabel: 'PLO5: Làm việc nhóm & Quản lý dự án',
        title: 'Làm quen Git, mã nguồn mở & thiết kế giao diện',
        courses: ['Phần mềm mã nguồn mở (2 TC)', 'Nhập môn Phát triển dự án kỹ thuật (2 TC)', 'Thiết kế UI/UX (2 TC)', 'Mạng máy tính (2 TC)'],
        outcome: 'Biết quản lý mã nguồn bằng Git/GitHub, làm việc nhóm có bảng tiến độ và hiểu luồng Web cơ bản.',
        action: 'Tạo tài khoản GitHub cá nhân, đưa bài tập và đồ án năm nhất lên repo có README rõ ràng.'
      },
      {
        year: 2,
        yearLabel: 'Năm 2 (46 TC)',
        plo: 'PLO1',
        ploLabel: 'PLO1: Toán, Khoa học & Thuật toán',
        title: 'Làm chủ Cấu trúc dữ liệu, Giải thuật & OOP',
        courses: ['Toán rời rạc (3 TC)', 'Cấu trúc dữ liệu và giải thuật (3 TC)', 'Lập trình hướng đối tượng (3 TC)'],
        outcome: 'Đọc hiểu độ phức tạp thuật toán, phân tích thiết kế lớp sạch để kiểm duyệt được mã nguồn do AI sinh.',
        action: 'Luyện đọc code người khác/AI sinh và giải thích độ phức tạp thời gian – bộ nhớ.'
      },
      {
        year: 2,
        yearLabel: 'Năm 2 (46 TC)',
        plo: 'PLO2',
        ploLabel: 'PLO2: Thiết kế hệ thống & CSDL',
        title: 'Thiết kế CSDL & phát triển Front-End chuẩn hóa',
        courses: ['Cơ sở dữ liệu (3 TC)', 'Hệ quản trị CSDL (3 TC)', 'Lập trình Front-End (2 TC)', 'Kiến tập (2 TC)'],
        outcome: 'Thiết kế lược đồ CSDL quan hệ chuẩn, xây giao diện web tương tác và quan sát quy trình doanh nghiệp thực tế.',
        action: 'Hoàn thiện 1 sản phẩm Web có lưu trữ dữ liệu và tách bạch rõ tầng giao diện – dữ liệu.'
      },
      {
        year: 3,
        yearLabel: 'Năm 3 (36 TC)',
        plo: 'PLO2',
        ploLabel: 'PLO2: Thiết kế hệ thống & CSDL',
        title: 'Xây dựng ứng dụng Full-Stack & kiến trúc mô-đun',
        courses: ['Lập trình Back-End (3 TC)', 'Phân tích thiết kế hệ thống hướng đối tượng (3 TC)', 'Lập trình ứng dụng web (3 TC)', 'Lập trình ứng dụng di động (3 TC)'],
        outcome: 'Xây dựng REST API hoàn chỉnh, phân tầng kiến trúc rõ ràng và tích hợp được API mô hình ngôn ngữ vào ứng dụng.',
        action: 'Thực hiện 1 đồ án Web/Mobile tích hợp LLM API có kiểm soát lỗi đầu vào và giới hạn chi phí.'
      },
      {
        year: 3,
        yearLabel: 'Năm 3 (36 TC)',
        plo: 'PLO3',
        ploLabel: 'PLO3: Giao tiếp kỹ thuật & Tài liệu',
        title: 'Nền tảng Python AI & năng lực tiếng Anh kỹ thuật',
        courses: ['Lập trình Python cho học máy (2 TC - tự chọn)', 'Nguyên lý thống kê (2 TC)', 'English 5 & English 6 (8 TC)'],
        outcome: 'Đọc trực tiếp tài liệu kỹ thuật gốc tiếng Anh của hãng công nghệ và hiểu nền tảng học máy cơ bản.',
        action: 'Viết tài liệu đặc tả kỹ thuật (spec) và README dự án bằng tiếng Anh/tiếng Việt chuẩn học thuật.'
      },
      {
        year: 4,
        yearLabel: 'Năm 4 (31 TC)',
        plo: 'PLO4',
        ploLabel: 'PLO4: Kiểm thử, Đo lường & Đánh giá',
        title: 'Kiểm thử chất lượng, triển khai VPS & ứng dụng AI',
        courses: ['Kiểm thử và đảm bảo chất lượng phần mềm (3 TC)', 'Quản trị website trên VPS (2 TC)', 'Trí tuệ nhân tạo (3 TC - tự chọn)'],
        outcome: 'Thiết lập kịch bản kiểm thử tự động cho dữ liệu biên, đo độ tin cậy hệ thống và tự triển khai lên server thật.',
        action: 'Áp dụng quy trình kiểm thử đơn vị (Unit Test) và kiểm tra bảo mật trước mọi lần merge code.'
      },
      {
        year: 4,
        yearLabel: 'Năm 4 (31 TC)',
        plo: 'PLO5',
        ploLabel: 'PLO5: Làm việc nhóm & Quản lý dự án',
        title: 'Phát triển ứng dụng tổng hợp, Thực tập & Tốt nghiệp',
        courses: ['Phát triển ứng dụng (9 TC)', 'Thực tập (2 TC)', 'Tốt nghiệp (8 TC)', 'English 7 (4 TC)'],
        outcome: 'Hoàn thiện hồ sơ dự án thực chiến, đủ năng lực ứng tuyển vị trí Thực tập sinh / Junior AI-Native SWE.',
        action: 'Chuẩn bị portfolio 2–3 dự án deploy live có lịch sử commit sạch và luyện phỏng vấn giải thích kiến trúc.'
      }
    ]),

    skillGaps: Object.freeze([
      {
        tag: 'Khoảng trống 01',
        title: 'Điều phối AI Coding & Context Engineering',
        desc: 'CTĐT chính khóa chưa có môn chuyên biệt về quy trình dùng Cursor, GitHub Copilot, Claude Code hay thiết kế prompt 5 thành phần cho mã nguồn lớn.',
        bridge: 'Cách bù đắp: Tự thực hành quy trình Spec → Prompt → Review → Test ngay từ các đồ án môn học năm 1–2.'
      },
      {
        tag: 'Khoảng trống 02',
        title: 'Tích hợp LLM API & Kiểm chứng ảo giác AI',
        desc: 'Các môn AI tự chọn (HK6–7) thiên về nền tảng học máy; kỹ năng gọi LLM API, ép cấu trúc JSON và kiểm chứng sai số thực tế cần tự cập nhật.',
        bridge: 'Cách bù đắp: Đọc tài liệu chính thức của OpenAI/Google Gemini và xây 1 mini-project có xử lý lỗi & fallback.'
      },
      {
        tag: 'Khoảng trống 03',
        title: 'CI/CD, Kiểm thử tự động & Type-Safety',
        desc: 'Môn Kiểm thử phần mềm nằm ở HK7 (năm 4), trong khi AI-Native SWE cần thói quen viết test và dùng ngôn ngữ kiểu chặt sớm hơn nhiều [4].',
        bridge: 'Cách bù đắp: Dùng GitHub Actions chạy test tự động và học sớm TypeScript hoặc type hints trong Python.'
      }
    ]),

    checklistGroups: Object.freeze([
      {
        id: 'foundation',
        title: '1. Nền tảng Phần mềm & Git',
        items: [
          { id: 'sk-1', text: 'Nắm vững cấu trúc điều khiển, hàm, mảng và tư duy giải thuật cơ bản.' },
          { id: 'sk-2', text: 'Sử dụng thành thạo Git cơ bản (clone, branch, commit, pull request) trên GitHub.' },
          { id: 'sk-3', text: 'Hiểu nguyên lý Web/API (HTML/CSS/JS, JSON, HTTP request/response).' }
        ]
      },
      {
        id: 'ai-workflow',
        title: '2. Điều phối công cụ AI sinh mã',
        items: [
          { id: 'sk-4', text: 'Viết được Prompt đủ 5 thành phần (Vai trò, Bối cảnh, Nhiệm vụ, Ràng buộc, Định dạng).' },
          { id: 'sk-5', text: 'Biết chia nhỏ bài toán lớn thành từng mô-đun rõ ràng trước khi giao AI hỗ trợ.' },
          { id: 'sk-6', text: 'Từng dùng ít nhất 1 trợ lý lập trình AI (Copilot, Cursor, Gemini, ChatGPT) để học và gỡ lỗi.' }
        ]
      },
      {
        id: 'verification',
        title: '3. Kiểm duyệt, Kiểm thử & Bảo mật',
        items: [
          { id: 'sk-7', text: 'Luôn đọc hiểu và giải thích được từng đoạn mã AI tạo ra trước khi đưa vào dự án.' },
          { id: 'sk-8', text: 'Biết kiểm thử với dữ liệu rỗng, dữ liệu sai định dạng hoặc giá trị biên.' },
          { id: 'sk-9', text: 'Không đưa mật khẩu, API key hay dữ liệu nhạy cảm vào prompt hoặc commit công khai.' }
        ]
      },
      {
        id: 'career-readiness',
        title: '4. Giao tiếp, Tiếng Anh & Hồ sơ nghề nghiệp',
        items: [
          { id: 'sk-10', text: 'Đọc hiểu được tài liệu kỹ thuật chính thức bằng tiếng Anh (Docs, GitHub Blog).' },
          { id: 'sk-11', text: 'Có ít nhất 1 dự án chạy ổn định, deploy công khai và trình bày rõ ràng trên GitHub.' },
          { id: 'sk-12', text: 'Có Kế hoạch học tập 4 năm (PLP) với chỉ số đo được cụ thể theo từng năm.' }
        ]
      }
    ]),

    /*
     * BỘ MINI-QUIZ 5 CÂU & FAQ (dễ cập nhật khi nhận bản chốt từ Chương 3)
     */
    quizQuestions: Object.freeze([
      {
        id: 'q1',
        question: 'Câu 1: Khi AI sinh ra một đoạn mã chạy được ngay, hành động đúng chuẩn của một AI-Native Software Engineer là gì?',
        options: [
          { label: 'Chép nguyên vào dự án để tiết kiệm thời gian, chỉ sửa khi chương trình bị sập.', score: 1 },
          { label: 'Đọc lướt qua tên hàm, thấy hợp lý thì nộp bài.', score: 2 },
          { label: 'Đọc hiểu logic, kiểm tra trường hợp biên/lỗi bảo mật và viết test xác minh trước khi tích hợp.', score: 3 }
        ]
      },
      {
        id: 'q2',
        question: 'Câu 2: Theo bạn, vai trò nào mô tả chính xác nhất công việc của AI-Native Software Engineer?',
        options: [
          { label: 'Chỉ cần giỏi gõ câu lệnh (prompt) là thay thế hoàn toàn kiến thức lập trình và CSDL.', score: 1 },
          { label: 'Tập trung huấn luyện mô hình mạng nơ-ron lõi từ đầu bằng toán học chuyên sâu.', score: 2 },
          { label: 'Làm chủ kiến trúc phần mềm, điều phối công cụ AI sinh mã, kiểm duyệt chất lượng và tích hợp LLM vào sản phẩm.', score: 3 }
        ]
      },
      {
        id: 'q3',
        question: 'Câu 3: Khi AI đưa ra một con số thống kê thị trường rất thuyết phục kèm tên một báo cáo nổi tiếng, bạn sẽ xử lý thế nào?',
        options: [
          { label: 'Dùng ngay vào báo cáo vì mô hình AI lớn thường đã học từ dữ liệu chuẩn.', score: 1 },
          { label: 'Hỏi lại chính AI xem con số đó có đúng không, nếu AI xác nhận thì tin dùng.', score: 2 },
          { label: 'Mở trực tiếp báo cáo gốc và đối chiếu chéo ít nhất 2 nguồn uy tín để loại trừ "ảo giác" AI.', score: 3 }
        ]
      },
      {
        id: 'q4',
        question: 'Câu 4: Tại sao các chuyên gia khuyến khích dùng ngôn ngữ có hệ thống kiểu chặt (như TypeScript) trong kỷ nguyên AI sinh mã [4]?',
        options: [
          { label: 'Vì ngôn ngữ kiểu chặt giúp AI chạy nhanh hơn về mặt phần cứng.', score: 1 },
          { label: 'Vì mã nguồn dài hơn nên trông chuyên nghiệp hơn trong báo cáo.', score: 2 },
          { label: 'Vì hệ thống kiểu chặt đóng vai trò lưới an toàn tự động phát hiện sai lệch dữ liệu ở mã do AI sinh.', score: 3 }
        ]
      },
      {
        id: 'q5',
        question: 'Câu 5: Là sinh viên năm 1–2 ngành CNTT LHU muốn theo hướng AI-Native SWE, ưu tiên số 1 ngay học kỳ tới nên là gì?',
        options: [
          { label: 'Dùng AI làm hộ toàn bộ bài tập Nhập môn lập trình để tập trung học công cụ mới.', score: 1 },
          { label: 'Học dàn trải cùng lúc 5–6 framework AI phức tạp dù chưa vững Git và Cấu trúc dữ liệu.', score: 2 },
          { label: 'Củng cố nền tảng lập trình, CSDL, Git và dùng AI như trợ giảng phản biện/review mã cho các dự án nhỏ.', score: 3 }
        ]
      }
    ]),

    faqs: Object.freeze([
      {
        id: 'faq-1',
        question: 'AI-Native Software Engineer khác gì với AI Research Scientist hay AI Agent Architect?',
        answer: 'AI Research Scientist tập trung nghiên cứu toán học và huấn luyện mô hình lõi từ đầu; AI Agent Architect chuyên thiết kế hệ thống đa tác nhân phức tạp tự động hóa nghiệp vụ. Trong khi đó, AI-Native Software Engineer vẫn là kỹ sư phát triển phần mềm (Web/App/Backend) nhưng làm chủ công cụ AI trong toàn bộ vòng đời thiết kế, sinh mã, kiểm thử và tích hợp LLM API vào sản phẩm thực tế.'
      },
      {
        id: 'faq-2',
        question: 'AI đã viết được phần lớn mã nguồn thì sinh viên CNTT có cần học kỹ lập trình cơ bản nữa không?',
        answer: 'Càng cần học kỹ hơn. Theo báo cáo ITviec 2025–2026 [2], dù khoảng 73% doanh nghiệp Việt Nam đã ứng dụng AI nhưng chỉ 5,4% tin tưởng tuyệt đối vào kết quả AI không cần kiểm tra. Nếu không vững cấu trúc dữ liệu, CSDL và kiến trúc hệ thống, bạn sẽ không thể phát hiện lỗi logic hay lỗ hổng bảo mật trong mã AI sinh ra.'
      },
      {
        id: 'faq-3',
        question: 'Học ngành CNTT không giỏi Toán nghiên cứu sâu có theo được nghề AI-Native SWE không?',
        answer: 'Hoàn toàn có thể. Vị trí AI-Native SWE ở cấp Intern/Junior/Mid không yêu cầu chứng minh công thức huấn luyện mạng nơ-ron sâu. Bạn chỉ cần nắm chắc Toán nền tảng trong CTĐT (Toán rời rạc, Xác suất thống kê) kết hợp tư duy logic, kỹ thuật phần mềm và khả năng kiểm thử đánh giá đầu ra.'
      },
      {
        id: 'faq-4',
        question: 'Mức lương khởi điểm của lập trình viên tại Việt Nam hiện nay khoảng bao nhiêu?',
        answer: 'Theo Báo cáo Lương IT Việt Nam 2025–2026 của ITviec [2], mức lương trung vị nhóm Back-end Developer dưới 1 năm kinh nghiệm khoảng 12,4 triệu VNĐ/tháng, 1–2 năm đạt khoảng 25,35 triệu VNĐ/tháng, 3–4 năm đạt 30,1 triệu VNĐ/tháng và mức trung vị toàn nhóm là 37,8 triệu VNĐ/tháng (biến động tùy năng lực, ngoại ngữ và quy mô công ty).'
      },
      {
        id: 'faq-5',
        question: 'Chương trình đào tạo ngành CNTT ĐH Lạc Hồng hỗ trợ sinh viên chuẩn bị những gì cho nghề này?',
        answer: 'Khung CTĐT 150 tín chỉ chuẩn ABET của Khoa CNTT LHU [5] trang bị trọn vẹn nền tảng phần mềm cốt lõi: Nhập môn lập trình, Phần mềm mã nguồn mở, Cấu trúc dữ liệu & Giải thuật, OOP, CSDL, Front-End/Back-End, Phát triển ứng dụng (9 TC), Kiểm thử & Đảm bảo chất lượng phần mềm và các học phần tự chọn Python học máy / Trí tuệ nhân tạo.'
      },
      {
        id: 'faq-6',
        question: 'Sinh viên năm nhất nên bắt đầu dự án đầu tiên như thế nào để ghi điểm khi đi thực tập?',
        answer: 'Hãy bắt đầu bằng một ứng dụng web hoặc công cụ nhỏ giải quyết vấn đề thật (như trang web định hướng nghề nghiệp này), lưu toàn bộ lịch sử commit rõ ràng trên GitHub, viết README dễ hiểu, có bộ test kiểm tra dữ liệu sai/biên và tự giải thích được kiến trúc dự án mà không cần đọc thuộc lòng.'
      }
    ]),

    references: Object.freeze([
      {
        id: 1,
        text: 'GitHub Staff, "Octoverse: Commits, pushes, reach new highs in 2026 as developers build with agents," The GitHub Blog, Oct. 28, 2026.',
        url: 'https://github.blog/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/'
      },
      {
        id: 2,
        text: 'ITviec, "Báo cáo Lương IT & Thị trường tuyển dụng IT Việt Nam 2025–2026," ITviec, 2025–2026.',
        url: 'https://itviec.com/bao-cao/luong-it-va-thi-truong-tuyen-dung-it-vietnam'
      },
      {
        id: 3,
        text: 'E. Kalliamvakou, "The new identity of a developer: What changes and what doesn\'t in the AI era," The GitHub Blog, Dec. 8, 2025.',
        url: 'https://github.blog/news-insights/octoverse/the-new-identity-of-a-developer-what-changes-and-what-doesnt-in-the-ai-era/'
      },
      {
        id: 4,
        text: 'C. Williams, "Why AI is pushing developers toward typed languages," The GitHub Blog, Jan. 8, 2026.',
        url: 'https://github.blog/ai-and-ml/llms/why-ai-is-pushing-developers-toward-typed-languages/'
      },
      {
        id: 5,
        text: 'Khoa Công nghệ Thông tin – Trường Đại học Lạc Hồng, "Chương trình đào tạo Ngành Công nghệ Thông tin (Mã ngành 7.48.02.01) chuẩn ABET – 150 tín chỉ," Đồng Nai, 2026.',
        url: 'https://lhu.edu.vn/'
      },
      {
        id: 6,
        text: 'Stack Overflow, "2025 Stack Overflow Developer Survey — AI," Stack Overflow, 2025.',
        url: 'https://survey.stackoverflow.co/2025/ai'
      },
      {
        id: 7,
        text: 'DORA (Google Cloud), "2025 State of AI-assisted Software Development," DORA Research, 2025.',
        url: 'https://dora.dev/research/2025/'
      },
      {
        id: 8,
        text: 'Khoa Công nghệ Thông tin – Trường Đại học Lạc Hồng, "Doanh nghiệp cần gì ở sinh viên thời AI? Hội thảo IAB 2026 định hình năng lực đào tạo các ngành CNTT – AI – TMĐT – Truyền thông đa phương tiện," Feb. 3, 2026.',
        url: 'https://cs.lhu.edu.vn/358/51006/Doanh-nghiep-can-gi-o-sinh-vien-thoi-AI-Hoi-thao-IAB-2026-dinh-hinh-nang-luc-dao-tao-cac-nganh-CNTT-AI-TMDT-Truyen-thong-da-phuong-tien.html'
      }
    ])
  });

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CAREER_HUB_DATA;
  } else {
    globalScope.CAREER_HUB_DATA = CAREER_HUB_DATA;
  }
})(typeof window !== 'undefined' ? window : globalThis);
