import { useState } from 'react'
import ItemCard from '../components/ItemCard'
import { useProductStore } from '../store/useProductStore'
import { useUserStore } from '../store/useUserStore'
import { useEffect } from 'react'
import { api } from '../../api'

const ItemsList = () => {

    const [isLoading, setLoading] = useState(false)
    const [error, setIsError] = useState(null)
    const { setProducts, products } = useProductStore()
    const [stats,setStats]=useState(0)
    useEffect(() => {
        const load = async () => {
            setIsError(null)
            setLoading(true)
            try {
                await setProducts()
                const res = await api.getSats()
                setStats(res.data)
            } catch (error) {
                console.error(error)
                setIsError(error.messages || "Что-то пошло не так")
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [])
    return (
        <div className="container">
            <div className="page-header">
                <h1>Все товары</h1>
            </div>
            <div className="stats">
                <div className="stat-item">
                    <span className="stat-value">{stats.totalItems|| "0"}</span>
                    <span className="stat-label">Товаров</span>
                </div>
                <div className="stat-item">
                    <span className="stat-value">{stats.totalBids||"0"}</span>
                    <span className="stat-label">Ставок</span>
                </div>
                <div className="stat-item">
                    <span className="stat-value">{stats.activeItems||"0"}</span>
                    <span className="stat-label">Активных</span>
                </div>
                <div className="stat-item">
                    <span className="stat-value">{
                        stats.averageItemPrice||"0"}
                    </span>
                    
                    <span className="stat-label">Средняя цена</span>
                </div>
            </div>
            {isLoading && <p>Loading...</p>}
            {!isLoading && error && <p>{error}</p>}
            {!isLoading && !error && <div className="items-grid">
                {products?.map((el, i) => (
                    <ItemCard product={el} key={i} />))}
            </div>
            }
        </div>
    )
}

export default ItemsList
