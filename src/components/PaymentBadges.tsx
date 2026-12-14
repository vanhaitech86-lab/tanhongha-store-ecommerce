import React from 'react';
import { ActiveModal } from '../types';

interface PaymentBadgesProps {
  onOpenModal?: (modal: ActiveModal) => void;
  onOpenPolicy?: (title: string) => void;
}

export const PaymentBadges: React.FC<PaymentBadgesProps> = ({
  onOpenModal,
  onOpenPolicy,
}) => {
  return (
    <div className="payment-pills">
      {/* TIEN MAT */}
      <button
        type="button"
        className="payment-pill"
        title="Thanh toán tiền mặt khi nhận hàng"
        onClick={() => onOpenPolicy?.('Hướng dẫn thanh toán')}
      >
        <svg width="24" height="16" viewBox="0 0 24 16" fill="none" aria-hidden="true">
          <rect x="1" y="3" width="20" height="12" rx="2" fill="#BBF7D0" stroke="#15803D" strokeWidth="1.2" />
          <rect x="3" y="1" width="20" height="12" rx="2" fill="#ECFDF5" stroke="#16A34A" strokeWidth="1.3" />
          <circle cx="13" cy="7" r="3" fill="#16A34A" />
          <text x="13" y="9" textAnchor="middle" fill="#fff" fontSize="5.5" fontWeight="900">
            ₫
          </text>
        </svg>
        <span>TIỀN MẶT</span>
      </button>

      {/* VIETQR */}
      <button
        type="button"
        className="payment-pill"
        title="Chuyển khoản nhanh qua mã VietQR 24/7"
        onClick={() => onOpenModal?.({ type: 'showrooms' })}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="1" y="1" width="18" height="18" rx="3.5" fill="#FFF1F2" stroke="#E11D48" strokeWidth="1.2" />
          <rect x="3.5" y="3.5" width="5" height="5" rx="0.8" fill="#0F2A5E" />
          <rect x="4.8" y="4.8" width="2.4" height="2.4" fill="#fff" />
          <rect x="11.5" y="3.5" width="5" height="5" rx="0.8" fill="#E31837" />
          <rect x="12.8" y="4.8" width="2.4" height="2.4" fill="#fff" />
          <rect x="3.5" y="11.5" width="5" height="5" rx="0.8" fill="#0F2A5E" />
          <rect x="4.8" y="12.8" width="2.4" height="2.4" fill="#fff" />
          <rect x="11.5" y="11.5" width="2" height="2" fill="#0F2A5E" />
          <rect x="14.5" y="11.5" width="2" height="2" fill="#E31837" />
          <rect x="11.5" y="14.5" width="5" height="2" fill="#0F2A5E" />
        </svg>
        <span>
          <span style={{ color: '#0F2A5E' }}>VIET</span>
          <span style={{ color: '#E31837' }}>QR</span>
        </span>
      </button>

      {/* TECHCOMBANK */}
      <button
        type="button"
        className="payment-pill"
        title="Chuyển khoản doanh nghiệp Techcombank · Liên hệ 1900 96 96 35"
        onClick={() => onOpenModal?.({ type: 'showrooms' })}
      >
        <svg width="26" height="16" viewBox="0 0 26 16" fill="none" aria-hidden="true">
          <path
            d="M8 1.5L13.5 7L8 12.5L2.5 7L8 1.5Z"
            stroke="#ED1C24"
            strokeWidth="2.3"
            strokeLinejoin="miter"
          />
          <path
            d="M17.5 3.5L23 9L17.5 14.5L12 9L17.5 3.5Z"
            stroke="#B91C1C"
            strokeWidth="2.3"
            strokeLinejoin="miter"
          />
        </svg>
        <span style={{ color: '#1E293B', letterSpacing: '0.2px' }}>TECHCOMBANK</span>
      </button>

      {/* VIETCOMBANK */}
      <button
        type="button"
        className="payment-pill"
        title="Chuyển khoản doanh nghiệp Vietcombank · Liên hệ 1900 96 96 35"
        onClick={() => onOpenModal?.({ type: 'showrooms' })}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="9" fill="#006B3E" />
          <path
            d="M5.2 6.5L10 14.6L15.4 5.5H12.5L10 10.2L7.7 6.5H5.2Z"
            fill="#84CC16"
          />
          <path d="M10 14.6L15.4 5.5H13.4L10 11.7V14.6Z" fill="#FFFFFF" opacity="0.92" />
        </svg>
        <span style={{ color: '#006B3E' }}>VIETCOMBANK</span>
      </button>

      {/* VISA / MASTERCARD */}
      <button
        type="button"
        className="payment-pill"
        title="Thanh toán thẻ quốc tế VISA & MasterCard"
        onClick={() => onOpenPolicy?.('Chính sách thanh toán')}
      >
        <svg width="48" height="18" viewBox="0 0 48 18" fill="none" aria-hidden="true">
          {/* VISA badge */}
          <rect x="0.5" y="2" width="23" height="14" rx="2.5" fill="#1A1F71" />
          <path d="M1.5 2H7L4.5 5.2L1.5 2Z" fill="#F7B600" />
          <text
            x="12"
            y="12"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="7.2"
            fontWeight="900"
            fontStyle="italic"
            letterSpacing="0.4"
          >
            VISA
          </text>
          {/* Mastercard dual circles */}
          <circle cx="33" cy="9" r="5.5" fill="#EB001B" />
          <circle cx="40.5" cy="9" r="5.5" fill="#F79E1B" />
          <path
            d="M36.75 4.9C35.5 5.9 34.7 7.35 34.7 9C34.7 10.65 35.5 12.1 36.75 13.1C38 12.1 38.8 10.65 38.8 9C38.8 7.35 38 5.9 36.75 4.9Z"
            fill="#FF5F00"
          />
        </svg>
        <span>VISA / MASTER</span>
      </button>

      {/* TRA GOP 0% */}
      <button
        type="button"
        className="payment-pill"
        title="Hỗ trợ trả góp 0% lãi suất"
        onClick={() => onOpenPolicy?.('Hướng dẫn mua hàng trả góp')}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="1.5" y="2.5" width="17" height="15" rx="3.5" fill="#DA251D" />
          <rect x="1.5" y="2.5" width="17" height="4.5" rx="2" fill="#9F1212" />
          <text x="10" y="14.2" textAnchor="middle" fill="#FDE047" fontSize="8" fontWeight="900">
            0%
          </text>
        </svg>
        <span>TRẢ GÓP 0%</span>
      </button>

      {/* HOA DON VAT */}
      <button
        type="button"
        className="payment-pill"
        title="Xuất hóa đơn điện tử GTGT (VAT) đầy đủ"
        onClick={() => onOpenPolicy?.('In hóa đơn điện tử')}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M4 2.5C4 1.95 4.45 1.5 5 1.5H12.5L16 5V17.5C16 18.05 15.55 18.5 15 18.5H5C4.45 18.5 4 18.05 4 17.5V2.5Z"
            fill="#EFF6FF"
            stroke="#0284C7"
            strokeWidth="1.3"
          />
          <rect x="5.5" y="6.2" width="9" height="4.8" rx="1" fill="#0284C7" />
          <text x="10" y="10" textAnchor="middle" fill="#fff" fontSize="4.6" fontWeight="900">
            VAT
          </text>
          <path d="M6.5 13.5H11" stroke="#64748B" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="13.8" cy="14.5" r="2.6" fill="#16A34A" />
          <path
            d="M12.7 14.5L13.5 15.3L15 13.7"
            stroke="#fff"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>HÓA ĐƠN VAT</span>
      </button>
    </div>
  );
};
