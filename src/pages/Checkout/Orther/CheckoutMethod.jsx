import { useState } from "react";

const paymentMethods = [
  { id: "cod", label: "Thanh toán khi nhận hàng (COD)", details: "Thanh toán khi nhận hàng" },
  {
    id: "bank_transfer",
    label: "Chuyển khoản ngân hàng",
    details: (
      <>
        <p>Quý khách vui lòng chuyển khoản theo thông tin bên dưới:</p>
        <p><strong>Ngân hàng:</strong> MB Bank (Ngân Hàng Quân Đội)</p>
        <p><strong>Số tài khoản:</strong> 140224</p>
        <p><strong>Chủ tài khoản:</strong> Bui Tan Phat</p>
        <p><strong>Nội dung:</strong> Tên Người Mua Hàng + Số Điện Thoại</p>
      </>
    ),
  },
  {
    id: "momo",
    label: "Ví MoMo",
    details: (
      <>
        <p>Quý khách vui lòng chuyển khoản theo thông tin bên dưới:</p>
        <p><strong>Số điện thoại:</strong> 0929528914</p>
        <p><strong>Tên người nhận:</strong> Bui Tan Phat</p>
        <p><strong>Nội dung:</strong> Tên Người Mua Hàng + Số Điện Thoại</p>
      </>
    ),
  },
];

const CheckoutMethod = () => {
  const [selectedMethod, setSelectedMethod] = useState("");

  return (
    <div className="block3">
      <h2>Phương thức thanh toán</h2>
      <div className="block3-wrapper-inner">
        {paymentMethods.map((method) => (
          <div key={method.id} className="block3-inner">
            <div className="block3-title">
              <input
                type="radio"
                name="payment-method"
                id={`payment-${method.id}`}
                onChange={() => setSelectedMethod(method.id)}
                checked={selectedMethod === method.id}
              />
              <label htmlFor={`payment-${method.id}`}>{method.label}</label>
            </div>
            {selectedMethod === method.id && <div className="payment-info">{method.details}</div>}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CheckoutMethod;
