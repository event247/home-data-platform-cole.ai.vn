// Load this script with defer on pages that have a <footer class="footer cole-footer">.
const coleFooter = document.querySelector('.cole-footer');

if (coleFooter) {
  coleFooter.innerHTML = `
    <div class="wrap cole-footer-grid">
      <div class="cole-footer-contact">
        <a class="cole-footer-logo" href="https://cole.vn/">
          <img src="https://cole.vn/client_fe/v2/images/logo-white.png" alt="Cole" width="110" loading="lazy">
        </a>
        <p><strong>Công ty TNHH Edtech Cole</strong><br>
          Tầng 3, Tòa AB Imperia, 203 Nguyễn Huy Tưởng, Phường Thanh Xuân, Hà Nội<br>
          Giấy phép ĐKKD số 0109007268, cấp ngày 29/11/2019 bởi Sở KH&amp;ĐT TP Hà Nội<br>
          Giấy phép đào tạo số 1760-QĐ/SGDĐT Thành phố Hà Nội
        </p>
        <p>Hotline tư vấn doanh nghiệp: <a href="tel:+84813596004">0813 596 004</a><br>
          Hotline: <a href="tel:+84869810635">0869 810 635</a> · <a href="tel:+84862085989">0862 085 989</a><br>
          Giờ hỗ trợ: 8h30–12h và 13h30–18h
        </p>
        <p>Email: <a href="mailto:contact@cole.vn">contact@cole.vn</a><br>
          Trang tin chính thức: <a href="https://cole.vn/">cole.vn</a>
        </p>
        <div class="cole-footer-social">
          <a href="https://www.facebook.com/www.cole.vn"><img src="https://cole.vn/client_fe/v2/images/facebook.png" alt="Facebook" width="26" loading="lazy"></a>
          <a href="https://www.linkedin.com/company/coleedtech/"><img src="https://cole.vn/client_fe/v2/images/linkedin.png" alt="LinkedIn" width="26" loading="lazy"></a>
          <a href="https://www.youtube.com/@coletv2911"><img src="https://cole.vn/client_fe/v2/images/icon-youtube.png" alt="YouTube" width="26" loading="lazy"></a>
          <a href="https://www.tiktok.com/@cole.edu.vn"><img src="https://cole.vn/client_fe/v2/images/icon-tiktok.png" alt="TikTok" width="26" loading="lazy"></a>
        </div>
      </div>
      <div class="cole-footer-links">
        <h2>Về Cole</h2>
        <ul>
          <li><a href="https://cole.vn/gioi-thieu">Giới thiệu về Cole</a></li>
          <li><a href="https://cole.vn/tuyen-dung">Tuyển dụng</a></li>
          <li><a href="https://cole.vn/tin-tuc-su-kien">Tin tức - Sự kiện</a></li>
          <li><a href="https://cole.vn/chuyen-muc/chinh-sach">Chính sách bảo mật và điều khoản dịch vụ</a></li>
        </ul>
      </div>
      <div class="cole-footer-links">
        <h2>Khóa học</h2>
        <ul>
          <li><a href="https://cole.vn/san-pham/khoa-hoc-phan-tich-nghiep-vudi-lam-839">IT Business Analyst Thực Chiến 2026</a></li>
          <li><a href="https://cole.vn/san-pham/khoa-hoc-du-lieu-data-science-895">Data Science Cho Người Mới Bắt Đầu 2026</a></li>
          <li><a href="https://cole.vn/san-pham/data-engineer---data-warehouse-and-data-visualization-915">Data Engineer &amp; Big Data 2026</a></li>
          <li><a href="https://cole.vn/san-pham/khoa-hoc-ai-engineer-942">AI Engineer 2026 – Xây LLM, RAG, Agent Thực Chiến</a></li>
          <li><a href="https://cole.vn/san-pham/khoa-hoc-agentic-vibe-coding">Vibe Coding – Xây App &amp; AI Agent không cần code</a></li>
          <li><a href="https://cole.vn/san-pham/khoa-hoc-machine-learning-in-investment-798">Auto Trading 2026 – Xây PyBot Đầu Tư Tự Động</a></li>
          <li><a href="https://cole.vn/san-pham/khoa-ung-dung-ai-va-nocode-tang-hieu-suat-ca-nhan-878">AI Agents Ứng Dụng Trong Công Việc</a></li>
        </ul>
      </div>
      <div class="cole-footer-links">
        <h2>Hợp tác doanh nghiệp</h2>
        <ul>
          <li><a href="https://cole.vn/dao-tao-doanh-nghiep">Đào tạo doanh nghiệp</a></li>
          <li><a href="https://cole.vn/hop-tac-tuyen-dung">Hợp tác tuyển dụng</a></li>
        </ul>
      </div>
    </div>
  `;
}
