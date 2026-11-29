import { Link } from "react-router-dom"

const ItemCard = (props) => {
    return (
        <Link to={`item/${props.product.id}`}>
            <div className="item-card">
                <img src={props.product.imageUrl} className="item-image" />
                <div className="item-content">
                    <span className="status-badge status-active">{props.product.status}</span>
                    <h3 className="item-title">{props.product.title}</h3>
                    <p className="item-description">{props.product.desctiption}</p>
                    <div className="item-footer">
                        <div>
                            <div className="item-price">{props.product.price}</div>
                            <div className="bid-info">
                                {props.product.highestBid}
                                <span className="bid-count">{props.product.bidCount}</span>
                            </div>
                        </div>
                        <div className="item-meta">
                            <span className="item-seller">Продавец: {props.product.username}</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>

    )
}

export default ItemCard
