import React, { useState } from 'react';
import { Bot, X, Send, ArrowUp, MessageSquare } from 'lucide-react';
import { COMPANY } from '../data/company';
import { PRODUCTS, formatVND } from '../data/products';
import { ActiveModal } from '../types';

interface FloatingWidgetsProps {
  compareCount: number;
  onOpenModal: (modal: ActiveModal) => void;
}

export const FloatingWidgets: React.FC<FloatingWidgetsProps> = ({
  compareCount,
  onOpenModal,
}) => {
  const [showPromoCard, setShowPromoCard] = useState(true);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState<{ from: 'bot' | 'user'; text: string }[]>([
    {
      from: 'bot',
      text: `Xin chào! Tôi là Trợ lý AI của ${COMPANY.titleCaseName}. Bạn cần tư vấn Laptop, PC Gaming, Linh kiện hay Máy văn phòng?`,
    },
  ]);

  const sendMessage = (text: string) => {
    const clean = text.trim().slice(0, 300);
    if (!clean) return;
    const next = [...messages.slice(-40), { from: 'user' as const, text: clean }];
    const lower = clean.toLowerCase();
    const matched = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(lower) ||
        p.brand.toLowerCase().includes(lower) ||
        p.categoryId.toLowerCase().includes(lower),
    ).slice(0, 2);

    let reply = `Cảm ơn bạn! Để nhận báo giá ưu đãi nhất hoặc xuất hóa đơn VAT, bạn có thể gọi trực tiếp Tổng đài ${COMPANY.primaryHotline} hoặc nhắn Zalo ${COMPANY.salesHotline} (${COMPANY.groupName}).`;
    if (matched.length > 0) {
      reply = `${COMPANY.shortName} gợi ý cho bạn:\n• ${matched[0].name} — ${formatVND(matched[0].price)}\n${
        matched[1] ? `• ${matched[1].name} — ${formatVND(matched[1].price)}` : ''
      }\nLiên hệ ${COMPANY.primaryHotline} hoặc Zalo ${COMPANY.salesHotline} để được tư vấn & báo giá ngay!`;
    } else if (lower.includes('địa chỉ') || lower.includes('showroom') || lower.includes('chi nhánh')) {
      reply = `Trụ sở Hà Nội: ${COMPANY.address}.\nĐà Nẵng: 89 Trần Cao Vân · TP.HCM: 198 Nguyễn Văn Kỉnh, TP. Thủ Đức.\nTổng đài: ${COMPANY.primaryHotline}.`;
    } else if (lower.includes('thuê') || lower.includes('photocopy') || lower.includes('máy in') || lower.includes('bảo trì')) {
      reply = `${COMPANY.groupName} là nhà phân phối chính thức Fujifilm, Fuji Xerox, HP, Canon, Olivetti từ 1996, hỗ trợ mua mới, cho thuê máy photocopy và bảo trì toàn phần tại 64 tỉnh thành. Gọi ${COMPANY.primaryHotline} để được tư vấn ngay.`;
    }

    setMessages([...next, { from: 'bot', text: reply }]);
    setChatInput('');
  };

  return (
    <>
      {/* Bottom-Left Compare + Build PC Promo */}
      <div className="floating-left-stack">
        <button
          type="button"
          className="compare-pill-btn"
          onClick={() => onOpenModal({ type: 'compare' })}
        >
          So sánh ({compareCount})
        </button>

        {showPromoCard && (
          <div className="promo-popup-card">
            <button
              type="button"
              className="promo-popup-close"
              aria-label="Đóng popup"
              onClick={() => setShowPromoCard(false)}
            >
              ×
            </button>
            <div style={{ fontSize: 10, fontWeight: 800, color: '#FFEF00' }}>
              TÂN HỒNG HÀ GROUP · CHÍNH HÃNG 100%
            </div>
            <div style={{ fontSize: 14, fontWeight: 900, lineHeight: 1.25, marginTop: 4 }}>
              COMBO THIẾT BỊ VĂN PHÒNG GIẢM TỚI 15%
            </div>
            <div style={{ fontSize: 11, opacity: 0.9, marginTop: 4 }}>
              Photocopy · Máy in · Scan · Hủy · UPS · VAT
            </div>
            <button
              type="button"
              onClick={() => onOpenModal({ type: 'pc-builder' })}
              style={{
                marginTop: 8,
                background: '#FDE047',
                color: '#9F1212',
                border: 'none',
                borderRadius: 4,
                padding: '4px 10px',
                fontSize: 11.5,
                fontWeight: 900,
              }}
            >
              Dự toán Combo VP ngay →
            </button>
          </div>
        )}
      </div>

      {/* Bottom-Right Contact Pills & AI Chatbot */}
      <div className="floating-right-stack">
        <button
          type="button"
          className="floating-contact-pill"
          title="Lên đầu trang"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ padding: '7px' }}
        >
          <ArrowUp size={16} color="#0F172A" />
        </button>

        <a
          href={COMPANY.socials.zalo}
          target="_blank"
          rel="noopener noreferrer"
          className="floating-contact-pill"
        >
          <span
            style={{
              width: 24,
              height: 24,
              borderRadius: '50%',
              background: '#0068FF',
              color: '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 10,
              fontWeight: 900,
            }}
          >
            Zalo
          </span>
          <span>
            Tư vấn Zalo <small style={{ color: '#64748B', fontWeight: 500 }}>(24/7)</small>
          </span>
        </a>

        <a
          href={COMPANY.socials.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="floating-contact-pill"
        >
          <span
            style={{
              width: 24,
              height: 24,
              borderRadius: '50%',
              background: '#1877F2',
              color: '#fff',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
            </svg>
          </span>
          <span>
            Chat Facebook <small style={{ color: '#64748B', fontWeight: 500 }}>(8h-21h)</small>
          </span>
        </a>

        <button
          type="button"
          className="floating-chat-bot-btn"
          onClick={() => setChatOpen((o) => !o)}
        >
          <Bot size={18} />
          <span>Hỗ trợ Online</span>
          {!chatOpen && <span className="chat-unread-badge">1</span>}
        </button>
      </div>

      {/* Interactive Chat Drawer */}
      {chatOpen && (
        <div className="chat-drawer">
          <div className="modal-head" style={{ padding: '10px 14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <MessageSquare size={17} />
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 800 }}>Trợ lý AI Tân Hồng Hà</div>
                <div style={{ fontSize: 10.5, opacity: 0.9 }}>
                  Hotline: {COMPANY.primaryHotline}
                </div>
              </div>
            </div>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setChatOpen(false)}
            >
              <X size={15} />
            </button>
          </div>

          <div
            style={{
              padding: 12,
              height: 250,
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              background: '#F8FAFC',
            }}
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: m.from === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  padding: '8px 11px',
                  borderRadius: 8,
                  fontSize: 12,
                  whiteSpace: 'pre-line',
                  background: m.from === 'user' ? 'var(--ql-red)' : '#fff',
                  color: m.from === 'user' ? '#fff' : 'var(--ql-ink)',
                  border: m.from === 'bot' ? '1px solid var(--ql-line)' : 'none',
                }}
              >
                {m.text}
              </div>
            ))}
          </div>

          <div
            style={{
              padding: '6px 10px',
              display: 'flex',
              gap: 5,
              flexWrap: 'wrap',
              borderTop: '1px solid var(--ql-line-soft)',
              background: '#fff',
            }}
          >
            {['Dell Latitude 7450', 'HP ProBook 440 G11', 'Máy photocopy FujiFilm', 'Địa chỉ công ty'].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                style={{
                  fontSize: 11,
                  padding: '3px 8px',
                  borderRadius: 999,
                  border: '1px solid #FECACA',
                  background: '#FFF5F5',
                  color: 'var(--ql-red)',
                  fontWeight: 600,
                }}
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(chatInput);
            }}
            style={{
              display: 'flex',
              borderTop: '1px solid var(--ql-line)',
              padding: 8,
              gap: 6,
              background: '#fff',
            }}
          >
            <input
              type="text"
              maxLength={300}
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Nhập câu hỏi tư vấn..."
              style={{
                flex: 1,
                border: '1px solid var(--ql-line)',
                borderRadius: 6,
                padding: '6px 10px',
                fontSize: 12,
                outline: 'none',
              }}
            />
            <button
              type="submit"
              style={{
                background: 'var(--ql-red)',
                color: '#fff',
                border: 'none',
                borderRadius: 6,
                padding: '0 12px',
              }}
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
