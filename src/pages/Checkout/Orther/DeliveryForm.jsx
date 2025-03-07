import { useEffect, useState } from "react";
import { getCountryList } from "../../../services/countryService";

function DeliveryForm() {
  const [dataCountry, setDataCountry] = useState([]);
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [districts, setDistricts] = useState([]);
  const [wards, setWards] = useState([]);
  const [selectedDelivery, setSelectedDelivery] = useState(""); // Lưu phương thức giao hàng

  useEffect(() => {
    const fetchApi = async () => {
      const result = await getCountryList();
      setDataCountry(result);
    };
    fetchApi();
  }, []);

  // Khi chọn phương thức giao hàng
  const handleDeliveryChange = (event) => {
    setSelectedDelivery(event.target.value);
  };

  // Khi chọn Tỉnh/Thành, cập nhật danh sách Quận/Huyện
  const handleCityChange = (event) => {
    const cityId = event.target.value;
    setSelectedCity(cityId);
    setSelectedDistrict(""); // Reset quận/huyện khi chọn tỉnh mới
    setWards([]); // Reset phường/xã

    const cityData = dataCountry.find((city) => city.Name === cityId);
    setDistricts(cityData ? cityData.Districts : []);
  };

  // Khi chọn Quận/Huyện, cập nhật danh sách Phường/Xã
  const handleDistrictChange = (event) => {
    const districtId = event.target.value;
    setSelectedDistrict(districtId);

    const districtData = districts.find(
      (district) => district.Name === districtId
    );
    setWards(districtData ? districtData.Wards : []);
  };

  return (
    <div className="block1">
      <h2>Thông tin giao hàng</h2>
      <input type="text" name="fullName" id="fullName" placeholder="Họ và tên" />

      <div className="block1-inner-email-phone">
        <div className="inner-email">
          <input type="email" name="email" id="email" placeholder="Email" />
          <p className="error" id="error-email"></p>
        </div>
        <div className="inner-phone">
          <input type="text" name="phoneNumber" id="phoneNumber" placeholder="Số điện thoại" />
          <p className="error" id="error-phone"></p>
        </div>
      </div>

      <div className="delivery-box">
        <div className="delivery-1">
          <div className="delivery-1-title-wrapper no-border-bottom">
            <div className="delivery-1-title">
              <input
                type="radio"
                name="delivery-way"
                id="delivery-home"
                value="home"
                onChange={handleDeliveryChange}
              />
              <label htmlFor="delivery-home">Giao hàng tận nơi</label>
            </div>
          </div>

          {/* Chỉ hiện khi chọn "Giao hàng tận nơi" */}
          {selectedDelivery === "home" && (
            <div className="delivery-1-content">
              <input type="text" name="address" id="address" placeholder="Địa chỉ" />
              <div className="delivery-1-content-city">
                <select name="city" id="city" onChange={handleCityChange}>
                  <option value="">Tỉnh/Thành</option>
                  {dataCountry.map((city) => (
                    <option key={city.Id} value={city.Name}>
                      {city.Name}
                    </option>
                  ))}
                </select>
                <select name="district" id="district" onChange={handleDistrictChange} disabled={!selectedCity}>
                  <option value="">Quận/Huyện</option>
                  {districts.map((district) => (
                    <option key={district.Id} value={district.Name}>
                      {district.Name}
                    </option>
                  ))}
                </select>
                <select name="ward" id="ward" disabled={!selectedDistrict}>
                  <option value="">Phường/Xã</option>
                  {wards.map((ward) => (
                    <option key={ward.Id} value={ward.Name}>
                      {ward.Name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        <div className="delivery-2">
          <div className="delivery-2-title">
            <input
              type="radio"
              name="delivery-way"
              id="delivery-shop"
              value="shop"
              onChange={handleDeliveryChange}
            />
            <label htmlFor="delivery-shop">Nhận tại cửa hàng</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DeliveryForm;
