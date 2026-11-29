import { useState } from 'react'
import ItemCard from '../components/ItemCard'
import { useProductStore } from '../store/useProductStore'
import { useUserStore } from '../store/useUserStore'
import { useEffect } from 'react'
import { api } from '../../api'

const ItemsList = () => {
    const session = useUserStore(state => state.session)
    const [isLoading, setLoading] = useState(false)
    const [error, setIsError] = useState(null)
    const { setProducts, products } = useProductStore()
    useEffect(() => {
        const load = async () => {
            setIsError(null)
            setLoading(true)
            try {
                await setProducts()
            } catch (error) {
                console.error(error)
                setIsError(error.messages || "Что-то пошло не так")
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [])
    const handleDelete = async (id) => {
        try {
            await api.deleteMyProduct(id)
        } catch (error) {

        }
    }
    const uP = products?.filter((item) => item.userId === session.user.id)

    const total_price = uP?.reduce((sum, el) => sum + Number(el.price || 0), 0) || 0;

    const middle_price = uP?.length
        ? Math.round(total_price / uP.length)
        : 0;
    return (
        <div className="container">
            <div className="page-header">
                <h1>Все товары</h1>
            </div>
            <div className="stats">
                <div className="stat-item">
                    <span className="stat-value">{uP.length || "0"}</span>
                    <span className="stat-label">Товаров</span>
                </div>
                <div className="stat-item">
                    <span className="stat-value">{uP.reduce((sum, el) => sum + Number(el.bidCount || 0), 0) || "0"}</span>
                    <span className="stat-label">Ставок</span>
                </div>
                <div className="stat-item">
                    <span className="stat-value">{uP.length || "0"}</span>
                    <span className="stat-label">Активных</span>
                </div>
                <div className="stat-item">
                    <span className="stat-value">{
                        middle_price || "0"}
                    </span>

                    <span className="stat-label">Средняя цена</span>
                </div>
            </div>
            {isLoading && <p>Loading...</p>}
            {!isLoading && error && <p>{error}</p>}
            {!isLoading && !error && <div className="items-grid">

                {uP?.map((el, i) => (
                    <div>
                        <ItemCard product={el} key={i} />
                        <button type='button' onClick={handleDelete(el.id)}>Удалить</button>
                    </div>
                ))}


            </div>
            }
        </div>
    )
}

export default ItemsList
