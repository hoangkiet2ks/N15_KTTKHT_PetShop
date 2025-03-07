// function DeliveryMethod() {
//   return (
//     <>
//       <div className="block2">
//         <h2>Phương thức vận chuyển</h2>
//         <div className="block2-wrapper-inner">
//           <div className="block2-inner">
//             <div className="block2-title">
//               <input type="radio" name="delivery-method" id="delivery-normal" />
//               <label htmlFor="delivery-normal">
//                 Giao hàng thường (3-4 ngày)
//               </label>
//             </div>
//             <div className="block2-price">20.000đ</div>
//           </div>
//           <div className="block2-inner">
//             <div className="block2-title">
//               <input type="radio" name="delivery-method" id="delivery-fast" />
//               <label htmlFor="delivery-fast">Giao hàng nhanh (1-2 ngày)</label>
//             </div>
//             <div className="block2-price">31.000đ</div>
//           </div>
//           <div className="block2-inner no-border-bottom">
//             <div className="block2-title">
//               <input
//                 type="radio"
//                 name="delivery-method"
//                 id="delivery-very-fast"
//               />
//               <label htmlFor="delivery-very-fast">Giao hoả tốc</label>
//             </div>
//             <div className="block2-price">40.000đ</div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default DeliveryMethod;

import PropTypes from "prop-types";
const DeliveryMethod = ({ selectedDelivery, setSelectedDelivery }) => {
  return (
    <>
      <div className="delivery-method">
        <label className={selectedDelivery === "express" ? "selected" : ""}>
          <input
            type="radio"
            name="delivery"
            value="express"
            checked={selectedDelivery === "express"}
            onChange={() => setSelectedDelivery("express")}
          />
          Vận chuyển hỏa tốc (1-2 ngày) - 30,000đ
        </label>
        <label className={selectedDelivery === "fast" ? "selected" : ""}>
          <input
            type="radio"
            name="delivery"
            value="fast"
            checked={selectedDelivery === "fast"}
            onChange={() => setSelectedDelivery("fast")}
          />
          Vận chuyển nhanh (2-3 ngày) - 20,000đ
        </label>
        <label className={selectedDelivery === "standard" ? "selected" : ""}>
          <input
            type="radio"
            name="delivery"
            value="standard"
            checked={selectedDelivery === "standard"}
            onChange={() => setSelectedDelivery("standard")}
          />
          Vận chuyển tiêu chuẩn (5-7 ngày) - 10,000đ
        </label>
      </div>
    </>
  );
};

// ✅ Khai báo kiểu dữ liệu của props
DeliveryMethod.propTypes = {
  selectedDelivery: PropTypes.string.isRequired, // selectedDelivery là string và bắt buộc
  setSelectedDelivery: PropTypes.func.isRequired, // setSelectedDelivery là function và bắt buộc
};

export default DeliveryMethod;
