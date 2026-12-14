import React from 'react';
import {
  ArrowLeft,
  Award,
  Building2,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Users,
  Wrench,
  Quote,
  Globe,
  MessageCircle,
} from 'lucide-react';
import { COMPANY } from '../data/company';
import { ActiveModal } from '../types';

interface AboutCompanyViewProps {
  onGoHome: () => void;
  onSelectCategory: (catId: string) => void;
  onOpenModal: (modal: ActiveModal) => void;
}

const BUSINESS_MILESTONES = [
  {
    year: 'Từ năm 1996',
    title: 'Phân phối Thiết bị Văn phòng Chính hãng',
    desc: 'Máy photocopy các loại, máy fax, máy chiếu, máy hủy tài liệu, máy in laser, bảng điện tử cùng hệ thống mực in và mực photo chính hãng.',
  },
  {
    year: 'Từ năm 1996',
    title: 'Dịch vụ Bảo hành & Bảo trì Toàn phần',
    desc: 'Cung cấp trọn bộ 5 dịch vụ chuẩn hãng: Bảo trì định kỳ, Bảo trì có thiết bị thay thế, Bảo trì khẩn cấp hệ thống, Bảo hành tận nơi và Bảo hành ủy quyền.',
  },
  {
    year: 'Từ năm 1998',
    title: 'Phân phối Máy tính & Hạ tầng CNTT',
    desc: 'Cung cấp máy tính để bàn đồng bộ, máy tính xách tay doanh nghiệp (HP, Dell) và hệ thống máy chủ (Server) cho cơ quan, tập đoàn.',
  },
  {
    year: 'Từ năm 2000',
    title: 'Thiết bị Ngoại vi, Lắp ráp & Sửa chữa Tin học',
    desc: 'Phân phối máy in laser, máy in sổ ngân hàng Olivetti, máy scan tài liệu và triển khai trung tâm sửa chữa – lắp ráp điện tử tin học.',
  },
  {
    year: 'Từ năm 2002',
    title: 'Tư vấn CNTT, Viễn thông & Vật tư Chính hãng',
    desc: 'Đại lý thiết bị bưu chính viễn thông, tư vấn giải pháp CNTT, phân phối máy tính khoa học cùng vật tư linh kiện chính hãng Xerox, Panasonic, Katun.',
  },
];

const TESTIMONIALS = [
  {
    name: 'Ông Phan Quốc Thái',
    role: 'Cục Trưởng Cục Hậu Cần – Tổng Cục An Ninh',
    quote:
      'Tôi đánh giá rất cao chất lượng sản phẩm cũng như dịch vụ tại Công ty Tân Hồng Hà. Với mỗi nhu cầu, chúng tôi được tư vấn và sử dụng các sản phẩm chính hãng, đảm bảo rõ nguồn gốc, xuất xứ cùng các cam kết cần thiết. Bên cạnh đó, chúng tôi rất tin tưởng và hài lòng với trình độ tay nghề kỹ thuật và các chương trình hậu mãi tốt.',
  },
  {
    name: 'Ông Yamazato Kazutoshi',
    role: 'Đại diện Công ty TNHH Panasonic System Networks Việt Nam',
    quote:
      'Hợp tác với Công ty Tân Hồng Hà nhiều năm, chúng tôi cảm nhận sâu sắc về phong cách làm việc vô cùng chuyên nghiệp và tận tâm với khách hàng. Bất kỳ cơ hội nào có thể hợp tác, chúng tôi đều lựa chọn sản phẩm và dịch vụ của Tân Hồng Hà.',
  },
  {
    name: 'Ông Watanabe Michiyuki',
    role: 'Giám đốc Công ty TNHH Phụ tùng Xe máy – Ô tô Showa Việt Nam',
    quote:
      'Chúng tôi rất tin tưởng các dòng sản phẩm máy photocopy, máy in, máy fax được cung cấp bởi Công ty Tân Hồng Hà. Tân Hồng Hà cung cấp đa dạng sản phẩm chất lượng cao của các hãng nổi tiếng cùng đội ngũ cán bộ kỹ thuật chuyên nghiệp, tận tụy với khách hàng.',
  },
  {
    name: 'Ông Nguyễn Văn Quang',
    role: 'Đại diện Công ty TNHH Panasonic System Networks Việt Nam',
    quote:
      'Chúng tôi rất hài lòng với khả năng đáp ứng khách hàng, trình độ tay nghề kỹ thuật và chế độ hậu mãi tận tâm tại Tân Hồng Hà. Chúc Tân Hồng Hà luôn giữ vững danh tiếng trên thị trường thiết bị văn phòng và ngày càng thịnh vượng.',
  },
];

const KEY_STATS = [
  { value: '30+ Năm', label: 'Kinh nghiệm thị trường từ 1996' },
  { value: '45%', label: 'Thị phần máy văn phòng 3 miền Bắc – Trung – Nam' },
  { value: '50+ Kỹ sư', label: 'Đào tạo & cấp chứng nhận tay nghề chính hãng' },
  { value: '10.000+', label: 'Khách hàng dịch vụ & 2.000+ đại lý 64 tỉnh thành' },
];

export const AboutCompanyView: React.FC<AboutCompanyViewProps> = ({
  onGoHome,
  onSelectCategory,
  onOpenModal,
}) => {
  return (
    <div className="about-page-wrap">
      {/* Breadcrumb / Back */}
      <div className="pd-breadcrumb-bar">
        <button type="button" className="pd-back-btn" onClick={onGoHome}>
          <ArrowLeft size={14} />
          Quay lại Trang chủ
        </button>
        <div className="pd-breadcrumb-links">
          <button type="button" onClick={onGoHome}>
            Trang chủ
          </button>
          <span>/</span>
          <span className="pd-bc-current">Giới thiệu Công ty Tân Hồng Hà</span>
        </div>
      </div>

      {/* Hero Banner */}
      <section className="about-hero-card">
        <div className="about-hero-overlay">
          <div className="about-hero-content">
            <div className="about-hero-badge">
              <Building2 size={14} />
              <span>THÀNH LẬP TỪ NĂM 1996 · TÂN HỒNG HÀ GROUP (THH)</span>
            </div>
            <h1 className="about-hero-title">
              CÔNG TY CỔ PHẦN TẬP ĐOÀN ĐẦU TƯ TÂN HỒNG HÀ
            </h1>
            <p className="about-hero-subtitle">
              Máy Văn Phòng Hàng Đầu Việt Nam · {COMPANY.englishName}
            </p>
            <p className="about-hero-lead">
              Với hơn 30 năm kinh nghiệm trên thị trường cùng đội ngũ kỹ sư chuyên nghiệp được hãng
              cấp chứng nhận, Tân Hồng Hà cam kết dịch vụ tận tâm, sản phẩm chính hãng 100%, đem lại
              sự hài lòng bền vững cho khách hàng trên cả 3 miền Bắc – Trung – Nam.
            </p>

            <div className="about-legal-chips">
              <span>Tên viết tắt: <strong>{COMPANY.abbr}</strong></span>
              <span>Loại hình: <strong>Cổ Phần</strong></span>
              <span>Mã số thuế: <strong>{COMPANY.mst}</strong></span>
              <span>Hotline / Zalo: <strong>{COMPANY.primaryHotline}</strong></span>
            </div>

            <div className="about-hero-actions">
              <button
                type="button"
                className="pd-btn-quote"
                onClick={() => onOpenModal({ type: 'quick-quote' })}
              >
                Nhận báo giá dự án &amp; doanh nghiệp
              </button>
              <button
                type="button"
                className="pd-btn-catalog"
                style={{ background: '#fff', color: '#820000', borderColor: '#fff' }}
                onClick={() => onSelectCategory('may-photocopy')}
              >
                Xem danh mục Máy Văn Phòng →
              </button>
            </div>
          </div>

          <div className="about-hero-media">
            <img
              src="./images/tanhongha/about-banner.png"
              alt="Tập đoàn Đầu tư Tân Hồng Hà - Đối tác Fujifilm Business Innovation"
            />
          </div>
        </div>
      </section>

      {/* 4 Key Stats */}
      <section className="about-stats-grid">
        {KEY_STATS.map((st) => (
          <div key={st.value} className="about-stat-card">
            <div className="about-stat-val">{st.value}</div>
            <div className="about-stat-lbl">{st.label}</div>
          </div>
        ))}
      </section>

      {/* Letter & Overview */}
      <section className="about-section-card">
        <div className="about-overview-grid">
          <div>
            <h2 className="about-h2">THƯ NGỎ &amp; TỔNG QUAN DOANH NGHIỆP</h2>
            <p className="about-p">
              <strong>Kính gửi Quý Khách hàng,</strong>
            </p>
            <p className="about-p">
              Lời đầu, <strong>Công ty Cổ Phần Tập Đoàn Đầu Tư Tân Hồng Hà</strong> xin gửi lời chào
              trân trọng cùng lời chúc sức khỏe, thịnh vượng và phát triển tới Quý khách hàng!
            </p>
            <p className="about-p">
              Thành lập từ năm <strong>1996</strong>, trải qua gần 3 thập kỷ hoạt động trong lĩnh vực
              cung cấp thiết bị Máy Văn Phòng như Máy Photocopy, Máy in, Máy fax, Máy hủy tài liệu,
              Máy đếm tiền, Máy chiếu và giải pháp Công nghệ Thông tin, Tân Hồng Hà tự hào là nhà phân
              phối chính thức các sản phẩm và dịch vụ kỹ thuật mang nhãn hiệu{' '}
              <strong>
                FujiFilm, Fuji Xerox, HP, Dell, Canon, EBA, Fujitsu, Bonsaii, G&amp;D, Panasonic,
                Uchida, Olivetti
              </strong>{' '}
              và nhiều thương hiệu hàng đầu thế giới tại Việt Nam.
            </p>
            <p className="about-p">
              Với đội ngũ hơn <strong>50 kỹ thuật viên chuyên môn cao</strong> được tham gia trực tiếp
              các khóa đào tạo của hãng và cấp chứng nhận tay nghề cho từng dòng sản phẩm, Tân Hồng Hà
              hiện nắm giữ tới <strong>45% thị phần</strong> lĩnh vực máy văn phòng trên khắp 3 miền
              Bắc – Trung – Nam.
            </p>

            <div className="about-partners-box">
              <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--ql-red-dark)', marginBottom: 8 }}>
                THƯƠNG HIỆU PHÂN PHỐI CHÍNH THỨC:
              </div>
              <div className="about-partner-tags">
                {COMPANY.partners.map((brand) => (
                  <span key={brand} className="about-partner-chip">
                    {brand}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="about-photo-stack">
            <figure className="about-photo-card">
              <img
                src="./images/tanhongha/about-business.png"
                alt="Ban Lãnh đạo & Tập thể Tân Hồng Hà Group - Hội Máy Văn Phòng VPS"
              />
              <figcaption>Ban Lãnh đạo &amp; Đội ngũ Tập đoàn Đầu tư Tân Hồng Hà – VPS Group</figcaption>
            </figure>
            <figure className="about-photo-card">
              <img
                src="./images/tanhongha/about-team.png"
                alt="Tân Hồng Hà đón nhận Quyết định & Giải thưởng Hiệp hội Máy Văn Phòng Việt Nam VOMA"
              />
              <figcaption>Ghi nhận uy tín thương hiệu ngành Máy Văn Phòng Việt Nam (VOMA)</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Business Areas & Services */}
      <section className="about-section-card">
        <div className="about-section-head">
          <div>
            <h2 className="about-h2" style={{ marginBottom: 4 }}>
              LĨNH VỰC HOẠT ĐỘNG SẢN XUẤT KINH DOANH
            </h2>
            <p className="about-p" style={{ margin: 0 }}>
              Hệ sinh thái thiết bị văn phòng, giải pháp CNTT và dịch vụ kỹ thuật toàn diện từ 1996
            </p>
          </div>
          <Wrench size={26} color="#B60000" />
        </div>

        <div className="about-milestones-grid">
          {BUSINESS_MILESTONES.map((item) => (
            <div key={item.title} className="about-milestone-card">
              <span className="about-year-pill">{item.year}</span>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="about-service-strip">
          <div style={{ fontWeight: 900, fontSize: 13.5, color: 'var(--ql-red-dark)', marginBottom: 8 }}>
            <ShieldCheck size={16} style={{ verticalAlign: '-3px', marginRight: 6 }} />
            5 CHUẨN DỊCH VỤ BẢO HÀNH &amp; BẢO TRÌ ỦY QUYỀN TẠI TÂN HỒNG HÀ:
          </div>
          <div className="about-service-pills">
            {[
              'Dịch vụ bảo trì định kỳ',
              'Bảo trì có hỗ trợ thiết bị thay thế',
              'Bảo trì khẩn cấp hệ thống',
              'Dịch vụ bảo hành tận nơi',
              'Dịch vụ bảo hành ủy quyền chính hãng',
            ].map((srv) => (
              <span key={srv} className="about-service-pill">
                <CheckCircle2 size={14} color="#16A34A" />
                {srv}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Achievements */}
      <section className="about-section-card">
        <div className="about-section-head">
          <h2 className="about-h2" style={{ marginBottom: 0 }}>
            THÀNH TỰU TIÊU BIỂU CỦA CÔNG TY TÂN HỒNG HÀ
          </h2>
          <Award size={26} color="#B60000" />
        </div>
        <div className="about-awards-grid">
          {[
            {
              title: 'Top 500 Doanh nghiệp tăng trưởng nhanh nhất Việt Nam – FAST500',
              desc: 'Ghi nhận tốc độ tăng trưởng doanh thu và vị thế tiên phong của Tân Hồng Hà trên thị trường thiết bị máy văn phòng Việt Nam.',
            },
            {
              title: 'Giải thưởng “Thương mại Dịch vụ tiêu biểu”',
              desc: 'Vinh danh doanh nghiệp có chất lượng sản phẩm và hệ thống dịch vụ hậu mãi xuất sắc cho cơ quan, doanh nghiệp.',
            },
            {
              title: 'Cúp vàng ISO 9001:2008',
              desc: 'Trao tặng cho đơn vị xuất sắc áp dụng hệ thống quản lý chất lượng theo tiêu chuẩn quốc tế ISO 9001:2008.',
            },
            {
              title: 'Bằng khen của Bộ trưởng Bộ Công Thương',
              desc: 'Ghi nhận thành tích xuất sắc trong công tác bảo vệ người tiêu dùng và xây dựng thương hiệu Việt uy tín.',
            },
          ].map((aw) => (
            <div key={aw.title} className="about-award-card">
              <Award size={22} color="#B60000" style={{ flexShrink: 0, marginTop: 2 }} />
              <div>
                <strong>{aw.title}</strong>
                <p>{aw.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="about-section-card">
        <div className="about-section-head">
          <h2 className="about-h2" style={{ marginBottom: 0 }}>
            ĐÁNH GIÁ CỦA KHÁCH HÀNG &amp; ĐỐI TÁC VỀ TÂN HỒNG HÀ
          </h2>
          <Users size={26} color="#B60000" />
        </div>
        <div className="about-testimonials-grid">
          {TESTIMONIALS.map((t) => (
            <article key={t.name} className="about-testimonial-card">
              <Quote size={20} color="#B60000" style={{ opacity: 0.7 }} />
              <p className="about-quote-text">“{t.quote}”</p>
              <div className="about-quote-author">
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3-Region Network & Direct Contact */}
      <section className="about-section-card">
        <h2 className="about-h2">HỆ THỐNG TRỤ SỞ 3 MIỀN BẮC – TRUNG – NAM &amp; LIÊN HỆ</h2>
        <div className="about-offices-grid">
          {COMPANY.departments.slice(0, 3).map((office) => (
            <div key={office.id} className="about-office-card">
              <div className="about-office-head">{office.title}</div>
              <div className="about-office-body">
                <div>
                  <MapPin size={14} color="#B60000" />
                  <span>{office.address}</span>
                </div>
                <div>
                  <Phone size={14} color="#B60000" />
                  <span>
                    Điện thoại: <strong>{office.phone}</strong> · Hotline/Zalo:{' '}
                    <strong>{office.hotline}</strong>
                  </span>
                </div>
                <div>
                  <Mail size={14} color="#B60000" />
                  <a href={`mailto:${office.email}`}>{office.email}</a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="about-contact-cta">
          <div>
            <strong>Liên hệ trực tiếp Công ty Cổ phần Tập đoàn Đầu tư Tân Hồng Hà</strong>
            <div style={{ fontSize: 12.5, opacity: 0.92, marginTop: 2 }}>
              Hotline / Zalo 24/7: <strong>{COMPANY.primaryHotline}</strong> · Email:{' '}
              <strong>{COMPANY.email}</strong>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a
              href={COMPANY.socials.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="pd-btn-zalo"
            >
              <MessageCircle size={15} />
              Chat Zalo {COMPANY.primaryHotline}
            </a>
            <a
              href={COMPANY.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="pd-btn-catalog"
              style={{ background: '#1877F2', color: '#fff', borderColor: '#1877F2' }}
            >
              <Globe size={15} />
              Fanpage Tân Hồng Hà
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
