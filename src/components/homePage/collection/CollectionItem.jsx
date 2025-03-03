import "../../../css/homePage/collection/CollectionItem.css";

const CollectionItem = ({ name, image }) => {
    return (
        <div className="collection-item">
            <div className="collection-item-image">
                <img src={image} alt={name} />
            </div>
            <a href="#" className="collection-item-name">
                {name}
            </a>
        </div>
    );
};

export default CollectionItem;
