import React from 'react';
import { Banknote, Percent, FileCheck2 } from 'lucide-react';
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
      {/* VIETQR OFFICIAL */}
      <button
        type="button"
        className="payment-pill payment-pill-logo"
        title="Chuyển khoản nhanh qua mã VietQR 24/7"
        aria-label="Thanh toán qua VietQR"
        onClick={() => onOpenModal?.({ type: 'showrooms' })}
      >
        <img
          src="./images/payments/vietqr.png"
          alt="VietQR"
          className="payment-brand-img"
          style={{ height: 19 }}
          loading="lazy"
        />
      </button>

      {/* TECHCOMBANK OFFICIAL */}
      <button
        type="button"
        className="payment-pill payment-pill-logo"
        title="Chuyển khoản doanh nghiệp Techcombank · Hotline/Zalo 0913 383 837"
        aria-label="Ngân hàng Techcombank"
        onClick={() => onOpenModal?.({ type: 'showrooms' })}
      >
        <img
          src="./images/payments/techcombank.png"
          alt="Techcombank"
          className="payment-brand-img"
          style={{ height: 22 }}
          loading="lazy"
        />
      </button>

      {/* VIETCOMBANK OFFICIAL */}
      <button
        type="button"
        className="payment-pill payment-pill-logo"
        title="Chuyển khoản doanh nghiệp Vietcombank · Hotline/Zalo 0913 383 837"
        aria-label="Ngân hàng Vietcombank"
        onClick={() => onOpenModal?.({ type: 'showrooms' })}
      >
        <img
          src="./images/payments/vietcombank.png"
          alt="Vietcombank"
          className="payment-brand-img"
          style={{ height: 22 }}
          loading="lazy"
        />
      </button>

      {/* BIDV OFFICIAL */}
      <button
        type="button"
        className="payment-pill payment-pill-logo"
        title="Chuyển khoản doanh nghiệp BIDV · Hotline/Zalo 0913 383 837"
        aria-label="Ngân hàng BIDV"
        onClick={() => onOpenModal?.({ type: 'showrooms' })}
      >
        <img
          src="./images/payments/bidv.png"
          alt="BIDV"
          className="payment-brand-img"
          style={{ height: 22 }}
          loading="lazy"
        />
      </button>

      {/* VIETINBANK OFFICIAL */}
      <button
        type="button"
        className="payment-pill payment-pill-logo"
        title="Chuyển khoản doanh nghiệp VietinBank · Hotline/Zalo 0913 383 837"
        aria-label="Ngân hàng VietinBank"
        onClick={() => onOpenModal?.({ type: 'showrooms' })}
      >
        <img
          src="./images/payments/vietinbank.png"
          alt="VietinBank"
          className="payment-brand-img"
          style={{ height: 22 }}
          loading="lazy"
        />
      </button>

      {/* MB BANK OFFICIAL */}
      <button
        type="button"
        className="payment-pill payment-pill-logo"
        title="Chuyển khoản doanh nghiệp MB Bank · Hotline/Zalo 0913 383 837"
        aria-label="Ngân hàng MB Bank"
        onClick={() => onOpenModal?.({ type: 'showrooms' })}
      >
        <img
          src="./images/payments/mbbank.png"
          alt="MB Bank"
          className="payment-brand-img"
          style={{ height: 22 }}
          loading="lazy"
        />
      </button>

      {/* VISA OFFICIAL */}
      <button
        type="button"
        className="payment-pill payment-pill-logo"
        title="Thanh toán thẻ quốc tế VISA"
        aria-label="Thẻ thanh toán VISA"
        onClick={() => onOpenPolicy?.('Chính sách thanh toán')}
      >
        <img
          src="./images/payments/visa.svg"
          alt="VISA"
          className="payment-brand-img"
          style={{ height: 22 }}
          loading="lazy"
        />
      </button>

      {/* MASTERCARD OFFICIAL */}
      <button
        type="button"
        className="payment-pill payment-pill-logo"
        title="Thanh toán thẻ quốc tế Mastercard"
        aria-label="Thẻ thanh toán Mastercard"
        onClick={() => onOpenPolicy?.('Chính sách thanh toán')}
      >
        <img
          src="./images/payments/mastercard.svg"
          alt="Mastercard"
          className="payment-brand-img"
          style={{ height: 24 }}
          loading="lazy"
        />
      </button>

      {/* TIEN MAT */}
      <button
        type="button"
        className="payment-pill"
        title="Thanh toán tiền mặt khi nhận hàng (COD)"
        onClick={() => onOpenPolicy?.('Hướng dẫn thanh toán')}
      >
        <Banknote size={15} color="#15803D" aria-hidden="true" />
        <span>TIỀN MẶT</span>
      </button>

      {/* TRA GOP 0% */}
      <button
        type="button"
        className="payment-pill"
        title="Hỗ trợ trả góp 0% lãi suất"
        onClick={() => onOpenPolicy?.('Hướng dẫn mua hàng trả góp')}
      >
        <Percent size={14} color="#B60000" aria-hidden="true" />
        <span>TRẢ GÓP 0%</span>
      </button>

      {/* HOA DON VAT */}
      <button
        type="button"
        className="payment-pill"
        title="Xuất hóa đơn điện tử GTGT (VAT) đầy đủ"
        onClick={() => onOpenPolicy?.('In hóa đơn điện tử')}
      >
        <FileCheck2 size={15} color="#0284C7" aria-hidden="true" />
        <span>HÓA ĐƠN VAT</span>
      </button>
    </div>
  );
};
