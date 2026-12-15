/*
 * NỘI DUNG SONG NGỮ
 * - Sửa nội dung trang tại file này, không cần sửa HTML.
 * - Chỗ nào có [[...]] là nội dung mẫu, cần thay bằng thông tin thật từ CV.
 *   (Trên trang, các chỗ này được tô vàng để dễ nhận ra.)
 */
const CONTENT = {
  vi: {
    meta: {
      title: "Lê Bá Thông | Trưởng phòng IT",
      description: "Lê Bá Thông - Trưởng phòng IT, phân tích và lập trình phần mềm doanh nghiệp, quản trị hệ thống."
    },
    nav: {
      about: "Giới thiệu", experience: "Kinh nghiệm", projects: "Dự án",
      skills: "Kỹ năng", education: "Học vấn", contact: "Liên hệ"
    },
    hero: {
      hello: "Xin chào, tôi là",
      viewProjects: "Xem dự án",
      downloadCv: "Tải CV (PDF)"
    },
    contact: {
      text: "Tôi luôn sẵn sàng trao đổi về cơ hội hợp tác và công việc mới. Hãy liên hệ qua các kênh dưới đây."
    },
    profile: {
      name: "Lê Bá Thông",
      title: "Trưởng phòng IT · Lập trình phần mềm doanh nghiệp",
      summary: "[[Tóm tắt 2–3 câu: số năm kinh nghiệm, thế mạnh chính, giá trị mang lại cho doanh nghiệp.]]"
    },
    about: [
      "[[Đoạn 1: giới thiệu bản thân, lĩnh vực đang làm, vai trò hiện tại tại Bita's.]]",
      "[[Đoạn 2: thế mạnh về phân tích yêu cầu, lập trình phần mềm, quản trị server và dữ liệu.]]"
    ],
    facts: [
      { label: "Vị trí hiện tại", value: "Trưởng phòng IT" },
      { label: "Công ty", value: "Công ty CP Sản Xuất Hàng Tiêu Dùng Bình Tân (Bita's)" },
      { label: "Kinh nghiệm", value: "[[x năm]]" },
      { label: "Khu vực", value: "[[TP. Hồ Chí Minh]]" }
    ],
    experience: [
      {
        period: "[[MM/YYYY]] – Nay",
        role: "Trưởng phòng IT",
        org: "Công ty CP Sản Xuất Hàng Tiêu Dùng Bình Tân (Bita's)",
        points: [
          "Quản lý phòng IT, tiếp nhận và phân tích yêu cầu sử dụng phần mềm từ các phòng ban.",
          "Phân tích chức năng và lập trình phần mềm nội bộ.",
          "Cấu hình, dựng server và quản lý sao lưu dữ liệu.",
          "[[Thành tích cụ thể, có số liệu nếu có.]]"
        ]
      },
      {
        period: "[[MM/YYYY – MM/YYYY]]",
        role: "[[Chức danh trước đó]]",
        org: "[[Tên công ty]]",
        points: ["[[Mô tả công việc / thành tích]]"]
      }
    ],
    projects: [
      {
        name: "[[Tên dự án 1]]",
        role: "[[Vai trò: Phân tích, Lập trình, Quản lý dự án...]]",
        desc: "[[Bài toán doanh nghiệp, phần mềm giải quyết gì, ai sử dụng.]]",
        result: "[[Kết quả: tiết kiệm thời gian, số người dùng...]]",
        tech: ["C#", ".NET", "SQL Server"],
        link: ""
      },
      {
        name: "[[Tên dự án 2]]",
        role: "[[Vai trò]]",
        desc: "[[Mô tả]]",
        result: "[[Kết quả]]",
        tech: ["[[Công nghệ]]"],
        link: ""
      },
      {
        name: "Website CV cá nhân",
        role: "Thiết kế & Lập trình",
        desc: "Trang giới thiệu bản thân song ngữ Việt/Anh, viết bằng HTML, CSS và JavaScript thuần.",
        result: "",
        tech: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
        link: "https://lebathong.cv"
      }
    ],
    skills: [
      { group: "Lập trình & Cơ sở dữ liệu", items: ["C# / .NET", "SQL Server", "HTML / CSS / JavaScript", "[[Khác]]"] },
      { group: "Hệ thống & Hạ tầng", items: ["Cấu hình, dựng server", "Sao lưu & phục hồi dữ liệu", "[[Khác]]"] },
      { group: "Phân tích & Quản lý", items: ["Thu thập, phân tích yêu cầu", "Phân tích chức năng phần mềm", "Quản lý phòng IT"] },
      { group: "Công cụ", items: ["Visual Studio", "Visual Studio Code", "SQL Server Management Studio", "Excel / Google Sheets"] }
    ],
    education: [
      {
        period: "[[YYYY]] – Nay",
        role: "Thạc sĩ Khoa học máy tính (đang học)",
        org: "Trường Đại học Công nghệ Thông tin",
        points: ["[[Hướng nghiên cứu, ví dụ: Trí tuệ nhân tạo]]"]
      },
      {
        period: "[[YYYY – YYYY]]",
        role: "[[Bằng cử nhân / kỹ sư]]",
        org: "[[Tên trường]]",
        points: []
      }
    ],
    contacts: [
      { label: "Email", href: "mailto:[[email]]" },
      { label: "LinkedIn", href: "[[https://linkedin.com/in/...]]" },
      { label: "GitHub", href: "[[https://github.com/...]]" }
    ]
  },

  en: {
    meta: {
      title: "Le Ba Thong | IT Manager",
      description: "Le Ba Thong - IT Manager, enterprise software analysis and development, system administration."
    },
    nav: {
      about: "About", experience: "Experience", projects: "Projects",
      skills: "Skills", education: "Education", contact: "Contact"
    },
    hero: {
      hello: "Hi, I'm",
      viewProjects: "View projects",
      downloadCv: "Download CV (PDF)"
    },
    contact: {
      text: "I'm always open to discussing new opportunities and collaborations. Feel free to reach out."
    },
    profile: {
      name: "Le Ba Thong",
      title: "IT Manager · Enterprise Software Developer",
      summary: "[[2–3 sentence summary: years of experience, key strengths, value delivered.]]"
    },
    about: [
      "[[Paragraph 1: who you are, your field, current role at Bita's.]]",
      "[[Paragraph 2: strengths in requirements analysis, software development, server and data management.]]"
    ],
    facts: [
      { label: "Current role", value: "IT Manager" },
      { label: "Company", value: "Binh Tan Consumer Goods Manufacturing JSC (Bita's)" },
      { label: "Experience", value: "[[x years]]" },
      { label: "Location", value: "[[Ho Chi Minh City]]" }
    ],
    experience: [
      {
        period: "[[MM/YYYY]] – Present",
        role: "IT Manager",
        org: "Binh Tan Consumer Goods Manufacturing JSC (Bita's)",
        points: [
          "Lead the IT department; gather and analyze software requirements from business units.",
          "Design functional specifications and develop in-house software.",
          "Configure and deploy servers; manage data backup.",
          "[[Specific achievement, with numbers if available.]]"
        ]
      },
      {
        period: "[[MM/YYYY – MM/YYYY]]",
        role: "[[Previous title]]",
        org: "[[Company]]",
        points: ["[[Responsibilities / achievements]]"]
      }
    ],
    projects: [
      {
        name: "[[Project 1]]",
        role: "[[Role: Analysis, Development, Project lead...]]",
        desc: "[[Business problem, what the software does, who uses it.]]",
        result: "[[Outcome: time saved, number of users...]]",
        tech: ["C#", ".NET", "SQL Server"],
        link: ""
      },
      {
        name: "[[Project 2]]",
        role: "[[Role]]",
        desc: "[[Description]]",
        result: "[[Outcome]]",
        tech: ["[[Tech]]"],
        link: ""
      },
      {
        name: "Personal CV website",
        role: "Design & Development",
        desc: "Bilingual (Vietnamese/English) personal site built with plain HTML, CSS and JavaScript.",
        result: "",
        tech: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
        link: "https://lebathong.cv"
      }
    ],
    skills: [
      { group: "Programming & Databases", items: ["C# / .NET", "SQL Server", "HTML / CSS / JavaScript", "[[Other]]"] },
      { group: "Systems & Infrastructure", items: ["Server setup & configuration", "Data backup & recovery", "[[Other]]"] },
      { group: "Analysis & Management", items: ["Requirements gathering & analysis", "Software functional analysis", "IT team management"] },
      { group: "Tools", items: ["Visual Studio", "Visual Studio Code", "SQL Server Management Studio", "Excel / Google Sheets"] }
    ],
    education: [
      {
        period: "[[YYYY]] – Present",
        role: "M.Sc. in Computer Science (in progress)",
        org: "University of Information Technology",
        points: ["[[Research focus, e.g. Artificial Intelligence]]"]
      },
      {
        period: "[[YYYY – YYYY]]",
        role: "[[Bachelor's / Engineer's degree]]",
        org: "[[University]]",
        points: []
      }
    ],
    contacts: [
      { label: "Email", href: "mailto:[[email]]" },
      { label: "LinkedIn", href: "[[https://linkedin.com/in/...]]" },
      { label: "GitHub", href: "[[https://github.com/...]]" }
    ]
  }
};
