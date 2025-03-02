import "../../css/header/HeaderTop.css"

const HeaderTop = () => {
    return (
        <>
            <div className="header-top">
                <div className="header-top-container">
                    <div className="header-top-container-wrapper">
                        <div className="image-logo">
                            <img src="" alt="" className="logo" />
                        </div>


                        <div className="search-box">
                            <input className="input-header-top" type="text" placeholder="Nhập sản phẩm cần tìm..." />
                            <button className="button-search"><i class="fa-solid fa-magnifying-glass"></i></button>
                        </div>

                        <div className="hotline">
                            Hotline
                            <br />
                            086 767 7891
                        </div>

                        <div className="icon-header-top">
                            <a href="" className="icon-header-top-item">
                                <i class="fa-regular fa-heart"></i>
                                <br />
                                Wishlist
                            </a>
                            <a href="" className="icon-header-top-item">
                                <i class="fa-regular fa-user"></i>
                                <br />
                                Đăng nhập
                            </a>
                            <a href="" className="icon-header-top-item">
                                <i class="fa-solid fa-cart-shopping"></i>
                                <br />
                                Giỏ hàng
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default HeaderTop;