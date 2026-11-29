import { useEffect, useState } from "react"
import { api } from "../../api"

const MyBids = () => {
    const [isLoading, setLoading] = useState(false)
    const [error, setIsError] = useState(null)
    const [mybids, setMyBids] = useState()
    useEffect(() => {
        const load = async () => {
            setIsError(null)
            setLoading(true)
            try {
                const res = await api.getMyBids()
                const data = res.data
                setMyBids(data)
            } catch (error) {
                console.error(error)
                setIsError(error.messages || "Что-то пошло не так")
            } finally {
                setLoading(false)
            }
        }
        load()
    }, [])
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


                <div className="page-header">
                    <h1>Мои ставки</h1>
                    <p className="page-subtitle">История ваших ставок на товары</p>
                </div>
               { isLoading && <p>Loading...</p> }
    { !isLoading && error && <p>{error}</p> }
    { !isLoading && !error  && <>
                <div className="bids-summary">
                    <div className="summary-card">
                        <span className="summary-value">{mybids?.length || 0}</span>
                        <span className="summary-label">Всего ставок</span>
                    </div>
                    <div className="summary-card winning">
                        <span className="summary-value">{mybids?.filter((el) => el.isWinning === true).length || 0}</span>
                        <span className="summary-label">Лидирующих ставок</span>
                    </div>
                    <div className="summary-card">
                        <span className="summary-value">{mybids?.reduce((sum, el) => sum + Number(el.amount || 0), 0) || 0}</span>
                        <span className="summary-label">Общая сумма</span>
                    </div>
                </div>

                <div className="bids-list">
                    {mybids?.map((el) => (
                        <>
                            <div className="bid-item winning">
                                <div className="bid-item-content">
                                    <div className="bid-item-header">
                                        <a href="/items/1" className="bid-item-title">{el.itemTitle}</a>
                                        {el.isWinning ? <span className="winning-badge">🏆 Лидирую</span> : ""}
                                    </div>
                                    <div className="bid-item-meta">
                                        <span>⏰ {formatTimeAgo(el.createdAt)}</span>
                                    </div>
                                </div>
                                <div className="bid-item-amount">
                                    <span className="bid-amount">{el.amount}</span>
                                    <span className="bid-status">Моя ставка</span>
                                </div>
                            </div>
                        </>))}
                </div></>}


            </div>
        )
    }

    export default MyBids
