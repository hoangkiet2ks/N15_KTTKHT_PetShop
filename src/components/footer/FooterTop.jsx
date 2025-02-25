
import "../../css/footer/FooterTop.css"

const FooterTop = () => {
    return (
        <>
            <div className="footer-top-content">
                <div className="container">
                    <div className="footer-top-content-dangkyTV">
                        <h2 className="footer-block-heading">
                            Nhóm 13 - PTGDUD
                        </h2>

                        <div className="footer-block-subheading">
                            <p>
                                Đăng ký thành viên ngay hôm nay để nhận email về sản phẩm mới và chương trình khuyến mãi
                                của Nhóm 13 PTGDUD
                            </p>
                        </div>

                        <div className="form-dangkyEmail">
                            <input type="text" placeholder="Email của bạn..." />
                            <div className="button-dangkyTV">
                                <a href="#">Đăng ký</a>
                            </div>
                        </div>
                    </div>

                    <div className="footer-top-content-cotThongTin">
                        <div className="footer-top-block-item">
                            <div className="footer-block-mobile">
                                <h2 className="footer-block-heading">
                                    Shop
                                </h2>
                                <div className="footer-block-list">
                                    <ul>
                                        <li><a href="">Dành Cho Chó</a></li>
                                        <li><a href="">Dành Cho Mèo</a></li>
                                        <li><a href="">Thương Hiệu</a></li>
                                        <li><a href="">Blogs</a></li>
                                        <li><a href="">Bộ Sưu Tập</a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="footer-top-block-item">
                            <div className="footer-block-mobile">
                                <h2 className="footer-block-heading">
                                    Paddy Pet Shop
                                </h2>
                                <div className="footer-block-list">
                                    <ul>
                                        <li><a href="">Giới Thiệu</a></li>
                                        <li><a href="">Thành Viên Nhóm 13</a></li>
                                        <li><a href="">Điều Khoản Sử Dụng</a></li>
                                        <li><a href="">Tuyển Dụng</a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="footer-top-block-item">
                            <div className="footer-block-mobile">
                                <h2 className="footer-block-heading">
                                    Hỗ Trợ Khách Hàng
                                </h2>
                                <div className="footer-block-list">
                                    <ul>
                                        <li><a href="">Chính Sách Đổi Trả Hàng</a></li>
                                        <li><a href="">Phương Thức Vận Chuyển</a></li>
                                        <li><a href="">Chính Sách Bảo Mật</a></li>
                                        <li><a href="">Phương Thức Thanh Toán</a></li>
                                        <li><a href="">Chính Sách Hoàn Tiền</a></li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="footer-top-block-item">
                            <div className="footer-block-mobile">
                                <h2 className="footer-block-heading">
                                    Liên Hệ
                                </h2>
                                <div className="footer-block-list">
                                    <p>CÔNG TY CỔ PHẦN THUƠNG MẠI & DỊCH VỤ Nhóm 13</p>
                                    <p>MST: 0316459054</p>
                                    <p>116 Nguyễn Văn Thủ, Phường Đa Kao, Quận 1, Thành phố Hồ Chí Minh, Việt Nam</p>
                                    <p style={{ lineHeight: '24px' }}>
                                        <i style={{ fontSize: '20px' }} className="fa-solid fa-phone"></i>
                                        <span> Hotline: 0867677891 </span>
                                    </p>
                                    <p style={{ lineHeight: '24px' }}>
                                        <i style={{ fontSize: '20px' }} className="fa-solid fa-envelope"></i>
                                        <span> Email: <span style={{ textDecoration: 'underline' }}>
                                            marketing@nhom13nhom13shoppet.vn </span></span>
                                    </p>

                                    <div className="social-item">
                                        <ul>
                                            <li><a href=""><i className="fa-brands fa-facebook"></i></a></li>
                                            <li><a href=""><i className="fa-brands fa-square-instagram"></i></a></li>
                                            <li><a href=""><i className="fa-brands fa-tiktok"></i></a></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default FooterTop;