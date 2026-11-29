import { Link, useParams } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'
import { use, useEffect, useState } from 'react'
import { api } from '../../api'
import { useUserStore } from '../store/useUserStore'


const ItemDetail = () => {
    const [product, setProduct] = useState()
    const [bid, setBid] = useState([])
    const [isLoading, setLoading] = useState(false)
    const [error, setIsError] = useState(null)
    const { id } = useParams()
    const session = useUserStore(state => state.session)
    useEffect(() => {
        const load = async () => {
            setLoading(true)
            setIsError(null)
            try {
                const res = await api.getProduct(id)
                setProduct(res.data)
                const res2 = await api.getProductBid(id)
                setBid(res2.data)
            } catch (error) {
                console.error(error)
                setIsError(error.messages || "undefined error")
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [])

    const handleSubmit = async (e)=>{
        e.preventDefault()
        if(e.target.bidInput.value.trim().length === 0) return
        const myBid = {
            amount: e.target.bidInput.value,
        }
        try {
            await api.postBid(id,myBid)
            const res = await api.getProductBid(id)
            setBid(res.data)
        } catch (error) {
            console.log(error)
            
        }
    }
const formatTimeAgo = (dateString) => {
  if (!dateString) return '';

  const diffMs = new Date() - new Date(dateString);
  const minutes = Math.floor(diffMs / 60000);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (minutes < 1) return 'только что';
  if (minutes < 60) return `${minutes} мин. назад`;
  if (hours < 24) return `${hours} ч. назад`;
  return `${days} дн. назад`;
};

    return (
        <div className="container">
            <Link to={'/'}>← Вернуться к списку товаров</Link>
            {isLoading && <p>Loading...</p>}
            {!isLoading && error && <p>{error}</p>}
            {!isLoading && !error && product && (<>
                <div className="item-detail">
                    <div className="item-header">
                        <div>
                            <img
                                src={product.imageUrl}
                                alt="Товар"
                                className="item-image-large"
                            />
                        </div>

                        <div className="item-info">
                            <span className="item-status">{product.status}</span>

                            <h1 className="item-title-large">{product.title}</h1>

                            <div className="item-seller-info">
                                <div className="seller-avatar">{product.username.slice(0, 2)}</div>
                                <div className="seller-details">
                                    <div className="seller-name">
                                        {product.username}
                                    </div>
                                    <div className="seller-date">
                                        {product.createdAt}
                                    </div>
                                </div>
                            </div>

                            <div className="item-description-full">
                                {product.description}
                            </div>

                            <div className="price-section">
                                <div className="starting-price">Начальная цена:</div>
                                <div className="current-price">{product.price}</div>
                                <div className="highest-bid">
                                    Текущая ставка: {product.highestBid}
                                </div>

                                <form className="bid-form" onSubmit={handleSubmit}>
                                    <Input
                                        type="number"
                                        name="bidInput"
                                        className="bid-input"
                                        placeholder="Введите вашу ставку (мин. стоимость + 1 рубль ₽)"
                                        min={0}
                                        step="100"
                                    />
                                    <Button type="submit" className="btn-bid">
                                        Сделать ставку
                                    </Button>
                                </form>
                            </div>
                        </div>
                    </div>

                    <div className="bids-section">
                        <div className="bids-header">
                            <h2 className="bids-title">История ставок</h2>
                            <span className="bids-count">{bid.length}</span>
                        </div>

                        <div className="bids-list">
                            {bid.length===0 && <p>Ставок нет. Будте первым!</p>}
                            {bid?.map((el, i) => (
                                <div className={`bid-item ${i === 0 ? "highest-bid-item" : ""} `} key={i}>
                                    <div className="bid-user">
                                        <div className="bid-avatar">{el.username.slice(0, 2)}</div>
                                        <div className="bid-details">
                                            <span className="bid-username">{el.username}</span>
                                            <span className="bid-time">{formatTimeAgo(el.createdAt)}</span>
                                        </div>
                                        {i === 0 ? <span className="highest-badge">🏆 Лидирует</span> : ""}
                                    </div>
                                    <div className="bid-amount">{el.amount} ₽</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </>)
            }
        </div >
    )
}

export default ItemDetail
