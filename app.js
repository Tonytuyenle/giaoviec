(function () {
  "use strict";

  const STORAGE_KEY = "corppulse_enterprise_v1";

  const VIEW_META = {
    dashboard: {
      title: "Tổng quan điều hành",
      subtitle: "Theo dõi sức khỏe doanh nghiệp theo OKR, KPI và tiến độ giao việc SMART"
    },
    okr: {
      title: "Quản trị Mục tiêu OKR",
      subtitle: "Liên kết mục tiêu cấp Tập đoàn đến Phòng ban & Key Results đo lường được"
    },
    kpi: {
      title: "Bảng chỉ số KPI",
      subtitle: "Đánh giá hiệu suất vận hành cốt lõi theo trọng số và ngưỡng đạt chuẩn"
    },
    tasks: {
      title: "Giao việc chuẩn SMART",
      subtitle: "Mọi đầu việc đều Cụ thể, Đo lường được, Khả thi, Gắn kết mục tiêu & Có thời hạn"
    },
    reports: {
      title: "Báo cáo & Xuất dữ liệu",
      subtitle: "Báo cáo điều hành tự động, check-in định kỳ và xuất dữ liệu Excel/PDF"
    }
  };

  function getSeedData() {
    return {
      okrs: [
        {
          id: "okr-1",
          title: "Mở rộng thị phần B2B Enterprise và tối ưu doanh thu định kỳ",
          level: "Tập đoàn",
          dept: "Kinh doanh",
          owner: "Trần Thị Lan Anh",
          quarter: "Q4 2026",
          krs: [
            {
              id: "kr-101",
              title: "Đạt doanh thu hợp đồng mới B2B 45 tỷ VNĐ",
              target: 45,
              current: 36.5,
              unit: "tỷ VNĐ",
              confidence: "Đúng tiến độ",
              note: "Đã ký 3 hợp đồng khối ngân hàng trong tháng 11."
            },
            {
              id: "kr-102",
              title: "Nâng tỷ lệ gia hạn hợp đồng (NRR) lên 115%",
              target: 115,
              current: 108,
              unit: "%",
              confidence: "Đúng tiến độ",
              note: "Triển khai gói chăm sóc khách hàng chiến lược."
            },
            {
              id: "kr-103",
              title: "Rút ngắn chu kỳ chốt hợp đồng trung bình xuống 30 ngày",
              target: 30,
              current: 24,
              unit: "điểm tốc độ",
              confidence: "Có rủi ro",
              note: "Khâu thẩm định pháp lý còn chậm 4 ngày so với SLA."
            }
          ]
        },
        {
          id: "okr-2",
          title: "Hiện đại hóa nền tảng số & đảm bảo độ ổn định hệ thống chuẩn 99.95%",
          level: "Tập đoàn",
          dept: "Công nghệ",
          owner: "Nguyễn Minh Tuấn",
          quarter: "Q4 2026",
          krs: [
            {
              id: "kr-201",
              title: "Đạt Uptime hệ thống lõi 99.95% không gián đoạn",
              target: 99.95,
              current: 99.92,
              unit: "%",
              confidence: "Đúng tiến độ",
              note: "Đã hoàn tất chuyển đổi cụm dự phòng đa vùng."
            },
            {
              id: "kr-202",
              title: "Tự động hóa 85% quy trình kiểm thử & phát hành CI/CD",
              target: 85,
              current: 72,
              unit: "%",
              confidence: "Đúng tiến độ",
              note: "Còn 2 service kế toán đang viết test tích hợp."
            }
          ]
        },
        {
          id: "okr-3",
          title: "Tăng cường hiệu quả chuyển đổi Marketing Inbound & thương hiệu tuyển dụng",
          level: "Phòng ban",
          dept: "Marketing",
          owner: "Phạm Thu Hà",
          quarter: "Q4 2026",
          krs: [
            {
              id: "kr-301",
              title: "Tạo 600 khách hàng tiềm năng đạt chuẩn MQL",
              target: 600,
              current: 430,
              unit: "MQL",
              confidence: "Có rủi ro",
              note: "Kênh hội thảo trực tuyến đạt tỷ lệ chuyển đổi cao hơn quảng cáo."
            },
            {
              id: "kr-302",
              title: "Giảm chi phí thu hút khách hàng (CAC) xuống 12 triệu/khách",
              target: 100,
              current: 68,
              unit: "% tối ưu",
              confidence: "Chậm tiến độ",
              note: "Giá thầu từ khóa ngành tài chính tăng 18% trong Q4."
            }
          ]
        },
        {
          id: "okr-4",
          title: "Nâng cao năng lực đội ngũ & tỷ lệ giữ chân nhân sự chủ chốt",
          level: "Phòng ban",
          dept: "Nhân sự",
          owner: "Lê Quốc Bảo",
          quarter: "Q4 2026",
          krs: [
            {
              id: "kr-401",
              title: "100% quản lý cấp trung hoàn thành chứng chỉ quản trị OKR/SMART",
              target: 100,
              current: 92,
              unit: "%",
              confidence: "Đúng tiến độ",
              note: "Còn 2 trưởng nhóm khối vận hành thi đợt cuối."
            }
          ]
        }
      ],
      kpis: [
        {
          id: "kpi-1",
          code: "KPI-KD-01",
          name: "Doanh thu thuần khối Doanh nghiệp (B2B)",
          dept: "Kinh doanh",
          owner: "Trần Thị Lan Anh",
          weight: 30,
          target: 45,
          actual: 36.5,
          unit: "tỷ VNĐ",
          quarter: "Q4 2026"
        },
        {
          id: "kpi-2",
          code: "KPI-KD-02",
          name: "Tỷ lệ giữ chân doanh thu ròng (NRR)",
          dept: "Kinh doanh",
          owner: "Vũ Đức Long",
          weight: 20,
          target: 115,
          actual: 108,
          unit: "%",
          quarter: "Q4 2026"
        },
        {
          id: "kpi-3",
          code: "KPI-CN-01",
          name: "Độ sẵn sàng hệ thống (System Uptime)",
          dept: "Công nghệ",
          owner: "Nguyễn Minh Tuấn",
          weight: 25,
          target: 99.95,
          actual: 99.92,
          unit: "%",
          quarter: "Q4 2026"
        },
        {
          id: "kpi-4",
          code: "KPI-CN-02",
          name: "Tỷ lệ xử lý sự cố mức P1 đúng SLA (< 2 giờ)",
          dept: "Công nghệ",
          owner: "Đỗ Hoàng Hải",
          weight: 15,
          target: 95,
          actual: 97,
          unit: "%",
          quarter: "Q4 2026"
        },
        {
          id: "kpi-5",
          code: "KPI-MKT-01",
          name: "Số lượng Lead chất lượng (MQL)",
          dept: "Marketing",
          owner: "Phạm Thu Hà",
          weight: 20,
          target: 600,
          actual: 430,
          unit: "MQL",
          quarter: "Q4 2026"
        },
        {
          id: "kpi-6",
          code: "KPI-NS-01",
          name: "Tỷ lệ giữ chân nhân sự nòng cốt",
          dept: "Nhân sự",
          owner: "Lê Quốc Bảo",
          weight: 15,
          target: 94,
          actual: 95.5,
          unit: "%",
          quarter: "Q4 2026"
        },
        {
          id: "kpi-7",
          code: "KPI-TC-01",
          name: "Độ chính xác dự báo dòng tiền theo tháng",
          dept: "Tài chính",
          owner: "Ngô Bích Ngọc",
          weight: 20,
          target: 95,
          actual: 86,
          unit: "%",
          quarter: "Q4 2026"
        }
      ],
      tasks: [
        {
          id: "TSK-101",
          title: "Hoàn thiện gói giải pháp & báo giá chuẩn cho khối Ngân hàng",
          dept: "Kinh doanh",
          assignee: "Vũ Đức Long",
          priority: "Khẩn cấp",
          status: "Đang thực hiện",
          progress: 80,
          quarter: "Q4 2026",
          startDate: "2026-11-01",
          deadline: "2026-12-18",
          smart: {
            s: "Xây dựng bộ tài liệu chào thầu, ma trận tính năng và bảng giá 3 cấp độ cho 5 ngân hàng mục tiêu.",
            m: "100% bộ hồ sơ được Ban giám đốc duyệt và gửi tới 5/5 khách hàng.",
            a: "Có sẵn template từ đội giải pháp và 1 chuyên viên tài chính hỗ trợ.",
            r: "KR: Đạt doanh thu hợp đồng mới B2B 45 tỷ VNĐ"
          }
        },
        {
          id: "TSK-102",
          title: "Triển khai cụm Auto-Scaling & diễn tập chuyển đổi dự phòng (DR)",
          dept: "Công nghệ",
          assignee: "Đỗ Hoàng Hải",
          priority: "Cao",
          status: "Hoàn thành",
          progress: 100,
          quarter: "Q4 2026",
          startDate: "2026-10-15",
          deadline: "2026-11-30",
          smart: {
            s: "Cấu hình tự động mở rộng tải trên Kubernetes và chạy diễn tập failover sang vùng dự phòng.",
            m: "Thời gian khôi phục (RTO) < 5 phút, không mất dữ liệu (RPO = 0).",
            a: "Hạ tầng cloud đã cấp hạn mức và có khung bảo trì cuối tuần.",
            r: "KR: Đạt Uptime hệ thống lõi 99.95% không gián đoạn"
          }
        },
        {
          id: "TSK-103",
          title: "Tổ chức chuỗi Webinar chuyển đổi số cho Giám đốc điều hành",
          dept: "Marketing",
          assignee: "Phạm Thu Hà",
          priority: "Cao",
          status: "Chờ duyệt",
          progress: 90,
          quarter: "Q4 2026",
          startDate: "2026-11-10",
          deadline: "2026-12-15",
          smart: {
            s: "Tổ chức 2 buổi hội thảo trực tuyến với 2 diễn giả khách mời ngành sản xuất & bán lẻ.",
            m: "Thu hút tối thiểu 250 người tham dự thực tế và tạo ra 90 MQL.",
            a: "Ngân sách 60 triệu VNĐ đã phê duyệt, nền tảng Zoom Webinar sẵn sàng.",
            r: "KR: Tạo 600 khách hàng tiềm năng đạt chuẩn MQL"
          }
        },
        {
          id: "TSK-104",
          title: "Rà soát và chuẩn hóa quy trình phê duyệt hợp đồng liên phòng ban",
          dept: "Tài chính",
          assignee: "Ngô Bích Ngọc",
          priority: "Trung bình",
          status: "Quá hạn",
          progress: 55,
          quarter: "Q4 2026",
          startDate: "2026-10-20",
          deadline: "2026-12-05",
          smart: {
            s: "Thiết lập SLA phê duyệt tối đa 48 giờ giữa Pháp chế - Tài chính - Kinh doanh trên hệ thống ký số.",
            m: "Giảm thời gian duyệt hợp đồng trung bình từ 6 ngày xuống <= 2 ngày.",
            a: "Đã thống nhất đầu mối với trưởng bộ phận Pháp chế.",
            r: "KR: Rút ngắn chu kỳ chốt hợp đồng trung bình xuống 30 ngày"
          }
        },
        {
          id: "TSK-105",
          title: "Đào tạo & đánh giá năng lực quản trị OKR/SMART đợt 2",
          dept: "Nhân sự",
          assignee: "Lê Quốc Bảo",
          priority: "Trung bình",
          status: "Chờ xử lý",
          progress: 25,
          quarter: "Q4 2026",
          startDate: "2026-12-01",
          deadline: "2026-12-26",
          smart: {
            s: "Tổ chức lớp ôn tập và bài kiểm tra thực hành viết OKR/SMART cho 12 trưởng nhóm mới.",
            m: "100% học viên đạt điểm thực hành >= 80/100.",
            a: "Tài liệu nội bộ và phòng đào tạo đã đặt lịch.",
            r: "KR: 100% quản lý cấp trung hoàn thành chứng chỉ quản trị OKR/SMART"
          }
        }
      ],
      reports: [
        {
          id: "rep-1",
          author: "Trần Thị Lan Anh",
          dept: "Kinh doanh",
          periodType: "Báo cáo Tuần",
          health: "Xanh - Đúng tiến độ",
          date: "2026-12-10",
          highlights: "Hoàn tất ký kết hợp đồng với 2 khách hàng doanh nghiệp trị giá 11.5 tỷ VNĐ; tỷ lệ NRR đạt 108%.",
          blockers: "Quy trình thẩm định điều khoản thanh toán tại phòng Tài chính còn chậm 2-3 ngày.",
          nextPlan: "Đẩy nhanh chốt 2 deal khối ngân hàng trước 20/12 để đạt mốc 42 tỷ VNĐ."
        },
        {
          id: "rep-2",
          author: "Phạm Thu Hà",
          dept: "Marketing",
          periodType: "Báo cáo Tuần",
          health: "Vàng - Cần lưu ý",
          date: "2026-12-09",
          highlights: "Đạt 430/600 MQL; hoàn thành kịch bản và danh sách khách mời cho Webinar Q4.",
          blockers: "Chi phí quảng cáo tìm kiếm cuối năm tăng 18% làm CAC vượt ngưỡng dự kiến.",
          nextPlan: "Chuyển 30% ngân sách sang kênh Webinar và Email Automation cho tệp khách hàng cũ."
        }
      ]
    };
  }

  let state = loadState();
  let currentView = "dashboard";
  let taskViewMode = "list";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.okrs) && Array.isArray(parsed.kpis) && Array.isArray(parsed.tasks)) {
          return parsed;
        }
      }
    } catch (e) {
      console.warn("Không thể đọc dữ liệu lưu trữ, dùng dữ liệu mẫu.", e);
    }
    const seed = getSeedData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  // Helpers
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getFilters() {
    return {
      quarter: document.getElementById("quarterFilter").value,
      dept: document.getElementById("deptFilter").value
    };
  }

  function matchesFilters(item) {
    const { quarter, dept } = getFilters();
    const qOk = quarter === "ALL" || item.quarter === quarter;
    const dOk = dept === "ALL" || item.dept === dept;
    return qOk && dOk;
  }

  function calcKrScore(kr) {
    if (!kr.target || kr.target <= 0) return 0;
    return Math.min(1, Math.max(0, kr.current / kr.target));
  }

  function calcOkrScore(okr) {
    if (!okr.krs || okr.krs.length === 0) return 0;
    const sum = okr.krs.reduce((acc, kr) => acc + calcKrScore(kr), 0);
    return sum / okr.krs.length;
  }

  function calcKpiRate(kpi) {
    if (!kpi.target || kpi.target <= 0) return 0;
    return Math.round((kpi.actual / kpi.target) * 1000) / 10;
  }

  function getKpiStatus(rate) {
    if (rate >= 100) return { label: "Vượt / Đạt chuẩn", cls: "badge-success" };
    if (rate >= 85) return { label: "Đạt ngưỡng", cls: "badge-info" };
    if (rate >= 70) return { label: "Cảnh báo", cls: "badge-warning" };
    return { label: "Không đạt", cls: "badge-danger" };
  }

  function calcSmartScore(smart, deadline) {
    let score = 0;
    if (smart.s && smart.s.trim().length >= 8) score += 20;
    if (smart.m && smart.m.trim().length >= 5) score += 20;
    if (smart.a && smart.a.trim().length >= 5) score += 20;
    if (smart.r && smart.r.trim().length >= 3) score += 20;
    if (deadline) score += 20;
    return score;
  }

  function showToast(message, type = "info") {
    const container = document.getElementById("toastContainer");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3200);
  }

  // Navigation & Modals
  function switchView(viewName) {
    currentView = viewName;
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === viewName);
    });
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("active", sec.id === `view-${viewName}`);
    });
    const meta = VIEW_META[viewName];
    document.getElementById("pageTitle").textContent = meta.title;
    document.getElementById("pageSubtitle").textContent = meta.subtitle;
    document.getElementById("sidebar").classList.remove("open");
    renderCurrentView();
  }

  function openModal(id) {
    document.getElementById(id).classList.remove("hidden");
  }

  function closeModal(id) {
    document.getElementById(id).classList.add("hidden");
  }

  function renderCurrentView() {
    const q = document.getElementById("quarterFilter").value;
    document.getElementById("sidebarPeriodLabel").textContent =
      q === "ALL" ? "Kỳ đánh giá: Tất cả" : `Kỳ đánh giá: ${q}`;

    if (currentView === "dashboard") renderDashboard();
    else if (currentView === "okr") renderOkrView();
    else if (currentView === "kpi") renderKpiView();
    else if (currentView === "tasks") renderTasksView();
    else if (currentView === "reports") renderReportsView();
  }

  // 1. DASHBOARD RENDER
  function renderDashboard() {
    const okrs = state.okrs.filter(matchesFilters);
    const kpis = state.kpis.filter(matchesFilters);
    const tasks = state.tasks.filter(matchesFilters);

    const avgOkr = okrs.length
      ? okrs.reduce((acc, o) => acc + calcOkrScore(o), 0) / okrs.length
      : 0;

    let totalWeight = 0;
    let weightedKpiSum = 0;
    kpis.forEach((k) => {
      const rate = Math.min(120, calcKpiRate(k));
      totalWeight += k.weight;
      weightedKpiSum += rate * k.weight;
    });
    const avgKpi = totalWeight > 0 ? weightedKpiSum / totalWeight : 0;

    const doneTasks = tasks.filter((t) => t.status === "Hoàn thành").length;
    const taskRate = tasks.length ? Math.round((doneTasks / tasks.length) * 100) : 0;

    const overdueTasks = tasks.filter((t) => t.status === "Quá hạn").length;
    const atRiskKrs = okrs.flatMap((o) => o.krs).filter((kr) => kr.confidence !== "Đúng tiến độ").length;

    document.getElementById("dashboardSummaryCards").innerHTML = `
      <div class="stat-card">
        <div class="stat-top">
          <span class="stat-label">Điểm OKR Trung bình</span>
          <span class="badge ${avgOkr >= 0.7 ? "badge-success" : "badge-warning"}">${avgOkr >= 0.7 ? "Đạt chuẩn" : "Cần đẩy mạnh"}</span>
        </div>
        <div class="stat-value">${avgOkr.toFixed(2)} <span style="font-size:14px;color:var(--text-muted)">/ 1.00</span></div>
        <div class="stat-foot">${okrs.length} Objective đang theo dõi</div>
      </div>
      <div class="stat-card">
        <div class="stat-top">
          <span class="stat-label">Hiệu suất KPI (Trọng số)</span>
          <span class="badge ${avgKpi >= 85 ? "badge-success" : "badge-warning"}">${avgKpi.toFixed(1)}%</span>
        </div>
        <div class="stat-value">${avgKpi.toFixed(1)}%</div>
        <div class="stat-foot">Tổng hợp từ ${kpis.length} chỉ số KPI</div>
      </div>
      <div class="stat-card">
        <div class="stat-top">
          <span class="stat-label">Hoàn thành việc SMART</span>
          <span class="badge badge-info">${doneTasks}/${tasks.length} việc</span>
        </div>
        <div class="stat-value">${taskRate}%</div>
        <div class="stat-foot">Tuân thủ định nghĩa 5 tiêu chí SMART</div>
      </div>
      <div class="stat-card">
        <div class="stat-top">
          <span class="stat-label">Điểm nóng Rủi ro</span>
          <span class="badge ${overdueTasks + atRiskKrs > 0 ? "badge-danger" : "badge-success"}">${overdueTasks + atRiskKrs} mục</span>
        </div>
        <div class="stat-value">${overdueTasks + atRiskKrs}</div>
        <div class="stat-foot">${overdueTasks} việc quá hạn · ${atRiskKrs} KR có rủi ro</div>
      </div>
    `;

    // Dept OKR Chart
    const depts = ["Kinh doanh", "Công nghệ", "Marketing", "Nhân sự", "Tài chính"];
    const deptHtml = depts
      .map((d) => {
        const dOkrs = okrs.filter((o) => o.dept === d);
        const score = dOkrs.length
          ? dOkrs.reduce((acc, o) => acc + calcOkrScore(o), 0) / dOkrs.length
          : 0;
        const pct = Math.round(score * 100);
        const fillCls = score >= 0.7 ? "success" : score >= 0.5 ? "warning" : "danger";
        return `
          <div class="bar-row">
            <div class="bar-meta">
              <span>${d} (${dOkrs.length} OKR)</span>
              <span>${score.toFixed(2)} (${pct}%)</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${fillCls}" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
    document.getElementById("deptOkrChart").innerHTML = deptHtml;

    // Task Status Chart
    document.getElementById("totalTasksBadge").textContent = `${tasks.length} việc`;
    const statuses = [
      { name: "Hoàn thành", cls: "success" },
      { name: "Đang thực hiện", cls: "" },
      { name: "Chờ duyệt", cls: "warning" },
      { name: "Chờ xử lý", cls: "" },
      { name: "Quá hạn", cls: "danger" }
    ];
    document.getElementById("taskStatusChart").innerHTML = statuses
      .map((st) => {
        const count = tasks.filter((t) => t.status === st.name).length;
        const pct = tasks.length ? Math.round((count / tasks.length) * 100) : 0;
        return `
          <div class="bar-row">
            <div class="bar-meta">
              <span>${st.name}</span>
              <span>${count} việc (${pct}%)</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill ${st.cls}" style="width:${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");

    // Risk Alerts
    const alerts = [];
    tasks
      .filter((t) => t.status === "Quá hạn")
      .forEach((t) => {
        alerts.push({
          title: `[Quá hạn] ${t.title}`,
          meta: `${t.dept} · Phụ trách: ${t.assignee} · Hạn: ${t.deadline}`,
          badge: "badge-danger",
          badgeText: "Quá hạn"
        });
      });
    okrs.forEach((o) => {
      o.krs
        .filter((kr) => kr.confidence !== "Đúng tiến độ")
        .forEach((kr) => {
          alerts.push({
            title: `[OKR] ${kr.title}`,
            meta: `${o.dept} · ${kr.note || "Cần rà soát lại kế hoạch hành động"}`,
            badge: kr.confidence === "Chậm tiến độ" ? "badge-danger" : "badge-warning",
            badgeText: kr.confidence
          });
        });
    });
    kpis
      .filter((k) => calcKpiRate(k) < 85)
      .forEach((k) => {
        alerts.push({
          title: `[KPI] ${k.code}: ${k.name}`,
          meta: `${k.dept} · Thực đạt ${k.actual}/${k.target} ${k.unit} (${calcKpiRate(k)}%)`,
          badge: "badge-warning",
          badgeText: `${calcKpiRate(k)}%`
        });
      });

    document.getElementById("riskAlertsList").innerHTML = alerts.length
      ? alerts
          .slice(0, 5)
          .map(
            (a) => `
          <div class="alert-item">
            <div>
              <div style="font-weight:600;font-size:13.5px">${escapeHtml(a.title)}</div>
              <div style="font-size:12px;color:var(--text-muted);margin-top:2px">${escapeHtml(a.meta)}</div>
            </div>
            <span class="badge ${a.badge}">${escapeHtml(a.badgeText)}</span>
          </div>
        `
          )
          .join("")
      : `<p style="color:var(--text-muted)">Không có cảnh báo rủi ro nào trong bộ lọc hiện tại.</p>`;

    // Top Performers
    const peopleMap = {};
    tasks.forEach((t) => {
      if (!peopleMap[t.assignee]) {
        peopleMap[t.assignee] = { name: t.assignee, dept: t.dept, total: 0, progressSum: 0, done: 0 };
      }
      peopleMap[t.assignee].total += 1;
      peopleMap[t.assignee].progressSum += Number(t.progress || 0);
      if (t.status === "Hoàn thành") peopleMap[t.assignee].done += 1;
    });

    const performers = Object.values(peopleMap)
      .map((p) => ({ ...p, avg: Math.round(p.progressSum / p.total) }))
      .sort((a, b) => b.avg - a.avg)
      .slice(0, 5);

    document.getElementById("topPerformersList").innerHTML = performers.length
      ? performers
          .map((p) => {
            const initials = p.name
              .split(" ")
              .slice(-2)
              .map((w) => w[0])
              .join("")
              .toUpperCase();
            return `
            <div class="performer-row">
              <div class="performer-info">
                <div class="avatar">${escapeHtml(initials)}</div>
                <div>
                  <div style="font-weight:600;font-size:13.5px">${escapeHtml(p.name)}</div>
                  <div style="font-size:12px;color:var(--text-muted)">${escapeHtml(p.dept)} · Hoàn thành ${p.done}/${p.total} việc</div>
                </div>
              </div>
              <span class="badge ${p.avg >= 80 ? "badge-success" : "badge-info"}">${p.avg}% tiến độ</span>
            </div>
          `;
          })
          .join("")
      : `<p style="color:var(--text-muted)">Chưa có dữ liệu nhân sự.</p>`;
  }

  // 2. OKR VIEW
  function renderOkrView() {
    const okrs = state.okrs.filter(matchesFilters);
    const avgScore = okrs.length
      ? okrs.reduce((acc, o) => acc + calcOkrScore(o), 0) / okrs.length
      : 0;

    document.getElementById("okrSummaryStrip").innerHTML = `
      <span class="pill-info">Tổng số: ${okrs.length} Objectives</span>
      <span class="badge badge-success">Điểm OKR trung bình: ${avgScore.toFixed(2)} / 1.00</span>
    `;

    const container = document.getElementById("okrContainer");
    if (!okrs.length) {
      container.innerHTML = `<div class="card"><div class="card-body">Chưa có Objective nào phù hợp bộ lọc.</div></div>`;
      return;
    }

    container.innerHTML = okrs
      .map((okr) => {
        const score = calcOkrScore(okr);
        const pct = Math.round(score * 100);
        const krsHtml = okr.krs
          .map((kr) => {
            const krPct = Math.round(calcKrScore(kr) * 100);
            const confBadge =
              kr.confidence === "Đúng tiến độ"
                ? "badge-success"
                : kr.confidence === "Có rủi ro"
                ? "badge-warning"
                : "badge-danger";
            return `
              <div class="kr-row">
                <div>
                  <div class="kr-title">${escapeHtml(kr.title)}</div>
                  <div class="kr-note">Check-in: ${escapeHtml(kr.note || "Chưa có ghi chú")}</div>
                </div>
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:600;margin-bottom:4px">
                    <span>${kr.current} / ${kr.target} ${escapeHtml(kr.unit)}</span>
                    <span>${krPct}%</span>
                  </div>
                  <div class="progress-track">
                    <div class="progress-fill ${krPct >= 70 ? "success" : "warning"}" style="width:${krPct}%"></div>
                  </div>
                </div>
                <div><span class="badge ${confBadge}">${escapeHtml(kr.confidence)}</span></div>
                <div>
                  <button class="btn btn-outline btn-sm" onclick="window.appActions.openKrCheckin('${okr.id}','${kr.id}')">Check-in</button>
                </div>
              </div>
            `;
          })
          .join("");

        return `
          <div class="okr-card">
            <div class="okr-header">
              <div>
                <div class="okr-tags">
                  <span class="badge badge-info">${escapeHtml(okr.level)}</span>
                  <span class="badge badge-neutral">${escapeHtml(okr.dept)}</span>
                  <span class="badge badge-neutral">${escapeHtml(okr.quarter)}</span>
                  <span style="font-size:12.5px;color:var(--text-muted)">Phụ trách: <strong>${escapeHtml(okr.owner)}</strong></span>
                </div>
                <div class="okr-title">${escapeHtml(okr.title)}</div>
              </div>
              <div class="okr-score-box">
                <div class="okr-score">${score.toFixed(2)}</div>
                <div style="font-size:12px;color:var(--text-muted)">${pct}% hoàn thành</div>
              </div>
            </div>
            <div class="kr-list">${krsHtml}</div>
          </div>
        `;
      })
      .join("");
  }

  // 3. KPI VIEW
  function renderKpiView() {
    const kpis = state.kpis.filter(matchesFilters);
    const totalWeight = kpis.reduce((acc, k) => acc + Number(k.weight || 0), 0);
    const weightedScore = totalWeight
      ? kpis.reduce((acc, k) => acc + Math.min(120, calcKpiRate(k)) * k.weight, 0) / totalWeight
      : 0;

    document.getElementById("kpiSummaryStrip").innerHTML = `
      <span class="pill-info">${kpis.length} chỉ số KPI</span>
      <span class="badge badge-success">Điểm KPI tổng hợp: ${weightedScore.toFixed(1)}%</span>
      <span class="badge badge-neutral">Tổng trọng số: ${totalWeight}%</span>
    `;

    const tbody = document.getElementById("kpiTableBody");
    if (!kpis.length) {
      tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;color:var(--text-muted)">Không có KPI nào phù hợp bộ lọc.</td></tr>`;
      return;
    }

    tbody.innerHTML = kpis
      .map((k) => {
        const rate = calcKpiRate(k);
        const st = getKpiStatus(rate);
        return `
          <tr>
            <td><strong>${escapeHtml(k.code)}</strong></td>
            <td>
              <div style="font-weight:600">${escapeHtml(k.name)}</div>
              <div style="font-size:12px;color:var(--text-muted)">${escapeHtml(k.dept)} · ${escapeHtml(k.quarter)}</div>
            </td>
            <td>${escapeHtml(k.owner)}</td>
            <td>${k.weight}%</td>
            <td>${k.target} ${escapeHtml(k.unit)}</td>
            <td><strong>${k.actual}</strong> ${escapeHtml(k.unit)}</td>
            <td>
              <div style="font-weight:700">${rate}%</div>
              <div class="progress-track" style="width:80px;margin-top:4px">
                <div class="progress-fill ${rate >= 85 ? "success" : rate >= 70 ? "warning" : "danger"}" style="width:${Math.min(100, rate)}%"></div>
              </div>
            </td>
            <td><span class="badge ${st.cls}">${st.label}</span></td>
            <td>
              <button class="btn btn-outline btn-sm" onclick="window.appActions.editKpi('${k.id}')">Sửa</button>
              <button class="btn-danger-ghost" onclick="window.appActions.deleteKpi('${k.id}')">Xóa</button>
            </td>
          </tr>
        `;
      })
      .join("");
  }

  // 4. SMART TASKS VIEW
  function getFilteredTasks() {
    const search = document.getElementById("taskSearchInput").value.trim().toLowerCase();
    const statusFilter = document.getElementById("taskStatusFilter").value;
    return state.tasks.filter((t) => {
      if (!matchesFilters(t)) return false;
      if (statusFilter !== "ALL" && t.status !== statusFilter) return false;
      if (search) {
        const hay = `${t.id} ${t.title} ${t.assignee} ${t.dept} ${t.smart.r}`.toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });
  }

  function getStatusBadgeClass(status) {
    if (status === "Hoàn thành") return "badge-success";
    if (status === "Đang thực hiện") return "badge-info";
    if (status === "Chờ duyệt") return "badge-warning";
    if (status === "Quá hạn") return "badge-danger";
    return "badge-neutral";
  }

  function renderTasksView() {
    const tasks = getFilteredTasks();
    const listContainer = document.getElementById("tasksListContainer");
    const kanbanContainer = document.getElementById("tasksKanbanContainer");

    if (taskViewMode === "list") {
      listContainer.classList.remove("hidden");
      kanbanContainer.classList.add("hidden");

      if (!tasks.length) {
        listContainer.innerHTML = `<div class="card"><div class="card-body">Chưa có công việc SMART nào phù hợp điều kiện lọc.</div></div>`;
        return;
      }

      listContainer.innerHTML = `<div class="task-card-list">${tasks
        .map((t) => {
          const smartScore = calcSmartScore(t.smart, t.deadline);
          return `
            <div class="task-item">
              <div class="task-item-top">
                <div>
                  <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
                    <span class="badge badge-neutral">${escapeHtml(t.id)}</span>
                    <span class="badge ${getStatusBadgeClass(t.status)}">${escapeHtml(t.status)}</span>
                    <span class="badge badge-info">${escapeHtml(t.priority)}</span>
                    <span class="badge badge-success">SMART ${smartScore}%</span>
                  </div>
                  <div class="task-item-title">${escapeHtml(t.title)}</div>
                </div>
                <div style="display:flex;gap:6px">
                  <button class="btn btn-outline btn-sm" onclick="window.appActions.editTask('${t.id}')">Cập nhật</button>
                  <button class="btn-danger-ghost" onclick="window.appActions.deleteTask('${t.id}')">Xóa</button>
                </div>
              </div>

              <div class="smart-grid-preview">
                <div class="smart-chip"><strong>S · Cụ thể</strong>${escapeHtml(t.smart.s || "—")}</div>
                <div class="smart-chip"><strong>M · Đo lường</strong>${escapeHtml(t.smart.m || "—")}</div>
                <div class="smart-chip"><strong>A · Khả thi</strong>${escapeHtml(t.smart.a || "—")}</div>
                <div class="smart-chip"><strong>R · Liên kết</strong>${escapeHtml(t.smart.r || "—")}</div>
                <div class="smart-chip"><strong>T · Thời hạn</strong>${escapeHtml(t.startDate)} → ${escapeHtml(t.deadline)}</div>
              </div>

              <div class="task-item-foot">
                <div>Phòng ban: <strong>${escapeHtml(t.dept)}</strong> · Phụ trách: <strong>${escapeHtml(t.assignee)}</strong></div>
                <div style="display:flex;align-items:center;gap:10px;min-width:200px">
                  <span>Tiến độ: <strong>${t.progress}%</strong></span>
                  <div class="progress-track" style="flex:1">
                    <div class="progress-fill ${t.progress === 100 ? "success" : ""}" style="width:${t.progress}%"></div>
                  </div>
                </div>
              </div>
            </div>
          `;
        })
        .join("")}</div>`;
    } else {
      listContainer.classList.add("hidden");
      kanbanContainer.classList.remove("hidden");

      const cols = ["Chờ xử lý", "Đang thực hiện", "Chờ duyệt", "Hoàn thành", "Quá hạn"];
      kanbanContainer.innerHTML = cols
        .map((col) => {
          const colTasks = tasks.filter((t) => t.status === col);
          return `
            <div class="kanban-col">
              <div class="kanban-col-head">
                <span>${col}</span>
                <span class="badge badge-neutral">${colTasks.length}</span>
              </div>
              ${colTasks
                .map(
                  (t) => `
                <div class="kanban-card">
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <span class="badge badge-neutral">${escapeHtml(t.id)}</span>
                    <span class="badge badge-info">${escapeHtml(t.priority)}</span>
                  </div>
                  <div class="kanban-card-title">${escapeHtml(t.title)}</div>
                  <div style="font-size:12px;color:var(--text-muted);margin-bottom:8px">
                    ${escapeHtml(t.assignee)} · Hạn ${escapeHtml(t.deadline)}
                  </div>
                  <div class="progress-track" style="margin-bottom:8px">
                    <div class="progress-fill ${t.progress === 100 ? "success" : ""}" style="width:${t.progress}%"></div>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center">
                    <span style="font-size:12px;font-weight:600">${t.progress}%</span>
                    <button class="btn btn-outline btn-sm" onclick="window.appActions.editTask('${t.id}')">Chi tiết</button>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          `;
        })
        .join("");
    }
  }

  // 5. REPORTS VIEW
  function renderReportsView() {
    const okrs = state.okrs.filter(matchesFilters);
    const kpis = state.kpis.filter(matchesFilters);
    const tasks = state.tasks.filter(matchesFilters);
    const { quarter, dept } = getFilters();

    const avgOkr = okrs.length
      ? okrs.reduce((acc, o) => acc + calcOkrScore(o), 0) / okrs.length
      : 0;
    const totalWeight = kpis.reduce((acc, k) => acc + k.weight, 0);
    const avgKpi = totalWeight
      ? kpis.reduce((acc, k) => acc + Math.min(120, calcKpiRate(k)) * k.weight, 0) / totalWeight
      : 0;
    const doneTasks = tasks.filter((t) => t.status === "Hoàn thành").length;
    const overdueTasks = tasks.filter((t) => t.status === "Quá hạn");

    document.getElementById("executiveReportPreview").innerHTML = `
      <div class="exec-header">
        <div>
          <div style="font-size:12px;font-weight:700;color:var(--accent);text-transform:uppercase">Báo cáo Quản trị Điều hành (Executive Report)</div>
          <h2 style="font-size:20px;margin-top:4px">Tập đoàn Công nghệ Việt — ${quarter === "ALL" ? "Toàn năm 2026" : quarter}</h2>
          <div style="font-size:12.5px;color:var(--text-muted)">Phạm vi: ${dept === "ALL" ? "Toàn tập đoàn" : "Phòng " + dept} · Ngày xuất: ${new Date().toLocaleDateString("vi-VN")}</div>
        </div>
        <span class="badge badge-info">Chuẩn SMART · KPI · OKR</span>
      </div>

      <div class="exec-section">
        <h3>1. Tóm tắt Chỉ số Trọng yếu</h3>
        <div class="exec-summary-grid">
          <div class="exec-metric">
            <div style="font-size:12px;color:var(--text-muted)">Điểm OKR Trung bình</div>
            <div style="font-size:20px;font-weight:800">${avgOkr.toFixed(2)} / 1.00</div>
          </div>
          <div class="exec-metric">
            <div style="font-size:12px;color:var(--text-muted)">Hiệu suất KPI Trọng số</div>
            <div style="font-size:20px;font-weight:800">${avgKpi.toFixed(1)}%</div>
          </div>
          <div class="exec-metric">
            <div style="font-size:12px;color:var(--text-muted)">Việc SMART Hoàn thành</div>
            <div style="font-size:20px;font-weight:800">${doneTasks} / ${tasks.length}</div>
          </div>
        </div>
      </div>

      <div class="exec-section">
        <h3>2. Tình hình Thực hiện OKR</h3>
        <ul style="padding-left:18px;display:flex;flex-direction:column;gap:6px">
          ${okrs
            .map(
              (o) =>
                `<li><strong>[${escapeHtml(o.dept)}]</strong> ${escapeHtml(o.title)} — Điểm: <strong>${calcOkrScore(o).toFixed(2)}</strong> (${o.krs.length} Key Results)</li>`
            )
            .join("") || "<li>Không có dữ liệu OKR.</li>"}
        </ul>
      </div>

      <div class="exec-section">
        <h3>3. Các KPI Cần Lưu ý (< 85%) &amp; Công việc Quá hạn</h3>
        <ul style="padding-left:18px;display:flex;flex-direction:column;gap:6px">
          ${kpis
            .filter((k) => calcKpiRate(k) < 85)
            .map((k) => `<li><strong>${escapeHtml(k.code)}</strong> (${escapeHtml(k.name)}): mới đạt ${calcKpiRate(k)}% (${k.actual}/${k.target} ${escapeHtml(k.unit)})</li>`)
            .join("")}
          ${overdueTasks
            .map((t) => `<li><strong>[Quá hạn]</strong> ${escapeHtml(t.title)} — Phụ trách: ${escapeHtml(t.assignee)} (Hạn: ${escapeHtml(t.deadline)})</li>`)
            .join("")}
          ${!kpis.some((k) => calcKpiRate(k) < 85) && !overdueTasks.length ? "<li>Tất cả KPI và công việc SMART đang kiểm soát tốt.</li>" : ""}
        </ul>
      </div>
    `;

    const history = state.reports.filter((r) => dept === "ALL" || r.dept === dept);
    document.getElementById("reportHistoryList").innerHTML = history.length
      ? history
          .map((r) => {
            const hBadge = r.health.startsWith("Xanh")
              ? "badge-success"
              : r.health.startsWith("Vàng")
              ? "badge-warning"
              : "badge-danger";
            return `
              <div class="report-entry">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
                  <div>
                    <strong>${escapeHtml(r.author)}</strong> · <span style="color:var(--text-muted)">${escapeHtml(r.dept)} · ${escapeHtml(r.periodType)}</span>
                  </div>
                  <span class="badge ${hBadge}">${escapeHtml(r.health)}</span>
                </div>
                <div style="font-size:12.5px;margin-bottom:4px"><strong>Kết quả:</strong> ${escapeHtml(r.highlights)}</div>
                ${r.blockers ? `<div style="font-size:12.5px;margin-bottom:4px"><strong>Vướng mắc:</strong> ${escapeHtml(r.blockers)}</div>` : ""}
                <div style="font-size:12.5px"><strong>Kế hoạch tới:</strong> ${escapeHtml(r.nextPlan)}</div>
                <div style="font-size:11.5px;color:var(--text-muted);margin-top:6px">Ngày nộp: ${escapeHtml(r.date)}</div>
              </div>
            `;
          })
          .join("")
      : `<p style="color:var(--text-muted)">Chưa có báo cáo định kỳ nào.</p>`;
  }

  // Populate SMART R link dropdown
  function populateGoalLinkSelect(selectedValue = "") {
    const select = document.getElementById("smartR");
    const options = [];
    state.okrs.forEach((o) => {
      o.krs.forEach((kr) => {
        options.push(`KR: ${kr.title}`);
      });
    });
    state.kpis.forEach((k) => {
      options.push(`KPI: ${k.code} - ${k.name}`);
    });
    select.innerHTML = options
      .map((opt) => `<option value="${escapeHtml(opt)}" ${opt === selectedValue ? "selected" : ""}>${escapeHtml(opt)}</option>`)
      .join("");
  }

  function updateSmartMeter() {
    const smart = {
      s: document.getElementById("smartS").value,
      m: document.getElementById("smartM").value,
      a: document.getElementById("smartA").value,
      r: document.getElementById("smartR").value
    };
    const deadline = document.getElementById("taskDeadline").value;
    const score = calcSmartScore(smart, deadline);
    document.getElementById("smartScorePreview").textContent = `${score}%`;
    const bar = document.getElementById("smartScoreBar");
    bar.style.width = `${score}%`;
    bar.className = `progress-fill ${score >= 80 ? "success" : score >= 60 ? "warning" : "danger"}`;
  }

  // Export CSV (UTF-8 BOM for Vietnamese Excel)
  function downloadCsv(filename, rows) {
    const csvContent =
      "\uFEFF" +
      rows
        .map((row) =>
          row.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(",")
        )
        .join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }

  // Global Actions for inline onclick handlers
  window.appActions = {
    openKrCheckin(okrId, krId) {
      const okr = state.okrs.find((o) => o.id === okrId);
      const kr = okr && okr.krs.find((k) => k.id === krId);
      if (!kr) return;
      document.getElementById("checkinOkrId").value = okrId;
      document.getElementById("checkinKrId").value = krId;
      document.getElementById("krCheckinName").textContent = `${kr.title} (Mục tiêu: ${kr.target} ${kr.unit})`;
      document.getElementById("checkinCurrent").value = kr.current;
      document.getElementById("checkinConfidence").value = kr.confidence;
      document.getElementById("checkinNote").value = kr.note || "";
      openModal("krCheckinModal");
    },

    editKpi(kpiId) {
      const k = state.kpis.find((item) => item.id === kpiId);
      if (!k) return;
      document.getElementById("kpiEditId").value = k.id;
      document.getElementById("kpiCode").value = k.code;
      document.getElementById("kpiDept").value = k.dept;
      document.getElementById("kpiName").value = k.name;
      document.getElementById("kpiOwner").value = k.owner;
      document.getElementById("kpiWeight").value = k.weight;
      document.getElementById("kpiTarget").value = k.target;
      document.getElementById("kpiActual").value = k.actual;
      document.getElementById("kpiUnit").value = k.unit;
      document.getElementById("kpiQuarter").value = k.quarter;
      openModal("kpiModal");
    },

    deleteKpi(kpiId) {
      if (!confirm("Xóa chỉ số KPI này?")) return;
      state.kpis = state.kpis.filter((k) => k.id !== kpiId);
      saveState();
      renderCurrentView();
      showToast("Đã xóa chỉ số KPI.", "warning");
    },

    editTask(taskId) {
      const t = state.tasks.find((item) => item.id === taskId);
      if (!t) return;
      document.getElementById("taskModalTitle").textContent = `Cập nhật công việc ${t.id}`;
      document.getElementById("taskId").value = t.id;
      document.getElementById("taskTitle").value = t.title;
      document.getElementById("taskDept").value = t.dept;
      document.getElementById("taskAssignee").value = t.assignee;
      document.getElementById("taskPriority").value = t.priority;
      document.getElementById("taskStatus").value = t.status;
      document.getElementById("taskProgress").value = t.progress;
      document.getElementById("taskProgressVal").textContent = t.progress;
      document.getElementById("taskQuarter").value = t.quarter;
      document.getElementById("smartS").value = t.smart.s || "";
      document.getElementById("smartM").value = t.smart.m || "";
      document.getElementById("smartA").value = t.smart.a || "";
      populateGoalLinkSelect(t.smart.r || "");
      document.getElementById("taskStartDate").value = t.startDate;
      document.getElementById("taskDeadline").value = t.deadline;
      updateSmartMeter();
      openModal("taskModal");
    },

    deleteTask(taskId) {
      if (!confirm(`Xóa công việc ${taskId}?`)) return;
      state.tasks = state.tasks.filter((t) => t.id !== taskId);
      saveState();
      renderCurrentView();
      showToast("Đã xóa công việc SMART.", "warning");
    }
  };

  // Event Bindings
  function initEvents() {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.dataset.view));
    });

    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
    });

    document.getElementById("quarterFilter").addEventListener("change", renderCurrentView);
    document.getElementById("deptFilter").addEventListener("change", renderCurrentView);

    document.querySelectorAll(".close-modal").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.close));
    });

    // Open new SMART task
    function openNewTaskModal() {
      document.getElementById("taskForm").reset();
      document.getElementById("taskId").value = "";
      document.getElementById("taskModalTitle").textContent = "Giao việc mới theo chuẩn SMART";
      document.getElementById("taskProgress").value = 0;
      document.getElementById("taskProgressVal").textContent = "0";
      const today = new Date().toISOString().slice(0, 10);
      document.getElementById("taskStartDate").value = today;
      populateGoalLinkSelect();
      updateSmartMeter();
      openModal("taskModal");
    }

    document.getElementById("quickAddBtn").addEventListener("click", openNewTaskModal);
    document.getElementById("addTaskBtn").addEventListener("click", openNewTaskModal);

    ["smartS", "smartM", "smartA", "smartR", "taskDeadline"].forEach((id) => {
      document.getElementById(id).addEventListener("input", updateSmartMeter);
    });

    document.getElementById("taskProgress").addEventListener("input", (e) => {
      document.getElementById("taskProgressVal").textContent = e.target.value;
    });

    document.getElementById("taskForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("taskId").value;
      const progress = Number(document.getElementById("taskProgress").value);
      let status = document.getElementById("taskStatus").value;
      if (progress === 100) status = "Hoàn thành";

      const payload = {
        id: id || `TSK-${Math.floor(100 + Math.random() * 900)}`,
        title: document.getElementById("taskTitle").value.trim(),
        dept: document.getElementById("taskDept").value,
        assignee: document.getElementById("taskAssignee").value.trim(),
        priority: document.getElementById("taskPriority").value,
        status,
        progress,
        quarter: document.getElementById("taskQuarter").value,
        startDate: document.getElementById("taskStartDate").value,
        deadline: document.getElementById("taskDeadline").value,
        smart: {
          s: document.getElementById("smartS").value.trim(),
          m: document.getElementById("smartM").value.trim(),
          a: document.getElementById("smartA").value.trim(),
          r: document.getElementById("smartR").value
        }
      };

      if (id) {
        const idx = state.tasks.findIndex((t) => t.id === id);
        if (idx >= 0) state.tasks[idx] = payload;
      } else {
        state.tasks.unshift(payload);
      }

      saveState();
      closeModal("taskModal");
      renderCurrentView();
      showToast("Đã lưu công việc chuẩn SMART.", "success");
    });

    // Task view mode & filters
    document.getElementById("taskSearchInput").addEventListener("input", renderTasksView);
    document.getElementById("taskStatusFilter").addEventListener("change", renderTasksView);
    document.querySelectorAll("[data-task-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        taskViewMode = btn.dataset.taskMode;
        document.querySelectorAll("[data-task-mode]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderTasksView();
      });
    });

    // OKR Modal
    document.getElementById("addOkrBtn").addEventListener("click", () => {
      document.getElementById("okrForm").reset();
      openModal("okrModal");
    });

    document.getElementById("okrForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const newOkr = {
        id: `okr-${Date.now()}`,
        title: document.getElementById("okrTitle").value.trim(),
        level: document.getElementById("okrLevel").value,
        dept: document.getElementById("okrDept").value,
        owner: document.getElementById("okrOwner").value.trim(),
        quarter: document.getElementById("okrQuarter").value,
        krs: [
          {
            id: `kr-${Date.now()}`,
            title: document.getElementById("krTitle").value.trim(),
            target: Number(document.getElementById("krTarget").value),
            current: 0,
            unit: document.getElementById("krUnit").value.trim(),
            confidence: "Đúng tiến độ",
            note: "Mới khởi tạo"
          }
        ]
      };
      state.okrs.unshift(newOkr);
      saveState();
      closeModal("okrModal");
      renderCurrentView();
      showToast("Đã tạo Objective & Key Result mới.", "success");
    });

    // KR Check-in
    document.getElementById("krCheckinForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const okr = state.okrs.find((o) => o.id === document.getElementById("checkinOkrId").value);
      const kr = okr && okr.krs.find((k) => k.id === document.getElementById("checkinKrId").value);
      if (!kr) return;
      kr.current = Number(document.getElementById("checkinCurrent").value);
      kr.confidence = document.getElementById("checkinConfidence").value;
      kr.note = document.getElementById("checkinNote").value.trim();
      saveState();
      closeModal("krCheckinModal");
      renderCurrentView();
      showToast("Đã cập nhật check-in Key Result.", "success");
    });

    // KPI Modal
    document.getElementById("addKpiBtn").addEventListener("click", () => {
      document.getElementById("kpiForm").reset();
      document.getElementById("kpiEditId").value = "";
      openModal("kpiModal");
    });

    document.getElementById("kpiForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const editId = document.getElementById("kpiEditId").value;
      const payload = {
        id: editId || `kpi-${Date.now()}`,
        code: document.getElementById("kpiCode").value.trim().toUpperCase(),
        dept: document.getElementById("kpiDept").value,
        name: document.getElementById("kpiName").value.trim(),
        owner: document.getElementById("kpiOwner").value.trim(),
        weight: Number(document.getElementById("kpiWeight").value),
        target: Number(document.getElementById("kpiTarget").value),
        actual: Number(document.getElementById("kpiActual").value),
        unit: document.getElementById("kpiUnit").value.trim(),
        quarter: document.getElementById("kpiQuarter").value
      };

      if (editId) {
        const idx = state.kpis.findIndex((k) => k.id === editId);
        if (idx >= 0) state.kpis[idx] = payload;
      } else {
        state.kpis.unshift(payload);
      }
      saveState();
      closeModal("kpiModal");
      renderCurrentView();
      showToast("Đã lưu chỉ số KPI.", "success");
    });

    // Submit Report Modal
    document.getElementById("submitReportBtn").addEventListener("click", () => {
      document.getElementById("reportForm").reset();
      openModal("reportModal");
    });

    document.getElementById("reportForm").addEventListener("submit", (e) => {
      e.preventDefault();
      state.reports.unshift({
        id: `rep-${Date.now()}`,
        author: document.getElementById("repAuthor").value.trim(),
        dept: document.getElementById("repDept").value,
        periodType: document.getElementById("repPeriodType").value,
        health: document.getElementById("repHealth").value,
        date: new Date().toISOString().slice(0, 10),
        highlights: document.getElementById("repHighlights").value.trim(),
        blockers: document.getElementById("repBlockers").value.trim(),
        nextPlan: document.getElementById("repNextPlan").value.trim()
      });
      saveState();
      closeModal("reportModal");
      renderCurrentView();
      showToast("Đã gửi báo cáo định kỳ thành công.", "success");
    });

    // Exports & Backup
    document.getElementById("exportKpiCsvBtn").addEventListener("click", () => {
      const rows = [["Mã KPI", "Tên KPI", "Phòng ban", "Phụ trách", "Trọng số (%)", "Mục tiêu", "Thực đạt", "Đơn vị", "Tỷ lệ đạt (%)", "Kỳ"]];
      state.kpis.filter(matchesFilters).forEach((k) => {
        rows.push([k.code, k.name, k.dept, k.owner, k.weight, k.target, k.actual, k.unit, calcKpiRate(k), k.quarter]);
      });
      downloadCsv("bao-cao-kpi.csv", rows);
      showToast("Đã xuất file CSV bảng KPI.", "success");
    });

    document.getElementById("exportTasksCsvBtn").addEventListener("click", () => {
      const rows = [["Mã", "Tên công việc", "Phòng ban", "Người nhận", "Ưu tiên", "Trạng thái", "Tiến độ (%)", "S-Cụ thể", "M-Đo lường", "A-Khả thi", "R-Liên kết", "Bắt đầu", "Hạn chót"]];
      getFilteredTasks().forEach((t) => {
        rows.push([t.id, t.title, t.dept, t.assignee, t.priority, t.status, t.progress, t.smart.s, t.smart.m, t.smart.a, t.smart.r, t.startDate, t.deadline]);
      });
      downloadCsv("giao-viec-smart.csv", rows);
      showToast("Đã xuất file CSV danh sách việc SMART.", "success");
    });

    document.getElementById("printReportBtn").addEventListener("click", () => {
      window.print();
    });

    document.getElementById("exportJsonBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `corppulse-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast("Đã tải xuống bản sao lưu JSON.", "success");
    });

    document.getElementById("importJsonInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(reader.result);
          if (imported && Array.isArray(imported.okrs) && Array.isArray(imported.kpis) && Array.isArray(imported.tasks)) {
            state = imported;
            saveState();
            renderCurrentView();
            showToast("Đã khôi phục dữ liệu từ file JSON.", "success");
          } else {
            showToast("File JSON không đúng cấu trúc dữ liệu.", "warning");
          }
        } catch {
          showToast("Không thể đọc file JSON.", "warning");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    document.getElementById("resetDemoBtn").addEventListener("click", () => {
      if (!confirm("Khôi phục toàn bộ dữ liệu về bộ dữ liệu mẫu tập đoàn?")) return;
      state = getSeedData();
      saveState();
      renderCurrentView();
      showToast("Đã khôi phục dữ liệu mẫu tập đoàn.", "success");
    });
  }

  initEvents();
  renderCurrentView();
})();
