import "../../../css/homePage/brands/BrandItem.css";

const BrandItem = ({ image, name }) => {
    return (
        <div className="brand-item">
            <div className="brand-image">
                <img src={image} alt={name} />
            </div>
            <div className="brand-name">
                <span>{name}</span>
            </div>
        </div>
    );
};

export default BrandItem;
