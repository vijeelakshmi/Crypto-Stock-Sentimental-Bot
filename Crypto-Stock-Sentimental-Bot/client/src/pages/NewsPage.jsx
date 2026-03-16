import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchNews, fetchTrendingNews } from '../store/slices/newsSlice';
import NewsItem from '../components/NewsItem';
import LoadingSpinner from '../components/LoadingSpinner';

const NewsPage = () => {
  const dispatch = useDispatch();
  const { items: news, trending, loading } = useSelector((state) => state.news);
  const [filter, setFilter] = useState({ time: 'all', type: 'all' });

  // Dummy fallback data (replace with real API data later)
  const fallbackNews = [
    { _id: 'n1', title: 'Bitcoin ETF Approved: Market Surges', source: 'Reuters', publishedAt: new Date(Date.now() - 2 * 3600000).toISOString() },
    { _id: 'n2', title: 'Tesla Faces Fresh Regulatory Probe', source: 'Bloomberg', publishedAt: new Date(Date.now() - 3 * 3600000).toISOString() },
    { _id: 'n3', title: 'China Intensifies Crackdown on Crypto and Tech', source: 'The Wall Street Journal', publishedAt: new Date(Date.now() - 5 * 3600000).toISOString() },
    { _id: 'n4', title: 'WallStreetBets Hypes GameStop Again', source: 'Financial Times', publishedAt: new Date(Date.now() - 6 * 3600000).toISOString() },
    { _id: 'n5', title: 'Sally Gapes Launch News', source: 'CoinDesk', publishedAt: new Date(Date.now() - 8 * 3600000).toISOString() },
    { _id: 'n6', title: 'S&P Sentiment', source: 'Yahoo Finance', publishedAt: new Date(Date.now() - 10 * 3600000).toISOString() },
  ];

  const fallbackTrending = [
    { _id: 't1', title: 'Ethereum ETF Incoming?', source: 'CoinDesk', time: '1 hr ago', badge: 'badge-yellow', badgeText: '1 hr ago' },
    { _id: 't2', title: 'Palantir Earnings Miss', source: 'Reuters', time: '950 mentions', badge: 'badge-red', badgeText: '950 mentions' },
    { _id: 't3', title: 'Solana Soars on New Partnership', source: 'Bloomberg', time: '750 mentions', badge: 'badge-green', badgeText: '750 mentions' },
    { _id: 't4', title: 'Dogecoin Spikes 15% After Elon Musk\'s Tweet', source: 'Bloomberg · 3 hrs ago', time: '1.6k mentions', badge: 'badge-green', badgeText: '1.6k mentions' },
    { _id: 't5', title: 'Rumor: Apple to Invest in Bitcoin?', source: 'stilt relave', time: '12 hours', badge: 'badge-yellow', badgeText: '12 hours' },
    { _id: 't6', title: 'Rumor: Shiba Inu Robinhood Listing?', source: 'Reuters', time: '15 hours', badge: 'badge-yellow', badgeText: '15 hours' },
  ];

  const fallbackKeywords = ['Bitcoin Inflations', 'GameStop', 'Elon Musk', 'Altcoins'];

  const displayNews = news.length > 0 ? news : fallbackNews;
  const displayTrending = trending.length > 0 ? trending : fallbackTrending;
  const displayKeywords = fallbackKeywords; // Replace with real data later

  useEffect(() => {
    dispatch(fetchNews(filter));
    dispatch(fetchTrendingNews());
  }, [dispatch, filter]);

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <div className="filter-bar">
        <div className="filter-group">
          <input type="radio" name="time" id="all" className="filter-radio" checked={filter.time === 'all'} onChange={() => setFilter({ ...filter, time: 'all' })} /><label htmlFor="all">All</label>
          <input type="radio" name="time" id="24h" className="filter-radio" checked={filter.time === '24h'} onChange={() => setFilter({ ...filter, time: '24h' })} /><label htmlFor="24h">24h</label>
          <input type="radio" name="time" id="7d" className="filter-radio" checked={filter.time === '7d'} onChange={() => setFilter({ ...filter, time: '7d' })} /><label htmlFor="7d">7d</label>
          <input type="radio" name="time" id="30d" className="filter-radio" checked={filter.time === '30d'} onChange={() => setFilter({ ...filter, time: '30d' })} /><label htmlFor="30d">30d</label>
        </div>
        <div className="filter-group">
          <input type="radio" name="type" id="crypto" className="filter-radio" checked={filter.type === 'crypto'} onChange={() => setFilter({ ...filter, type: 'crypto' })} /><label htmlFor="crypto">Crypto</label>
          <input type="radio" name="type" id="stock" className="filter-radio" checked={filter.type === 'stock'} onChange={() => setFilter({ ...filter, type: 'stock' })} /><label htmlFor="stock">Stock</label>
          <input type="radio" name="type" id="regulations" className="filter-radio" checked={filter.type === 'regulations'} onChange={() => setFilter({ ...filter, type: 'regulations' })} /><label htmlFor="regulations">Regulations</label>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 22 }}>
        {/* Left column: Top News + Trending Stories */}
        <div style={{ flex: 2 }}>
          {/* Top News */}
          <div className="card" style={{ marginBottom: 22 }}>
            <div className="card-title"><i className="fas fa-star"></i> Top News</div>
            {displayNews.map(item => (
              <NewsItem
                key={item._id}
                title={item.title}
                source={item.source}
                time={new Date(item.publishedAt).toLocaleString()}
              />
            ))}
          </div>

          {/* Trending Stories */}
          <div className="card">
            <div className="card-title"><i className="fas fa-chart-simple"></i> Trending Stories</div>
            {displayTrending.map(item => (
              <div key={item._id} className="news-item" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <strong>{item.title}</strong>
                  <span className={`badge ${item.badge}`}>{item.badgeText}</span>
                </div>
                <div className="news-source">
                  <i className="far fa-clock"></i> {item.source}
                </div>
              </div>
            ))}
            <div style={{ marginTop: 15 }}>
              <a href="#" style={{ color: '#4affb5', fontWeight: 600 }}>
                See All Rumors... <i className="fas fa-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Right sidebar: Trending Keywords */}
        <div
          className="sidebar"
          style={{
            flex: 1,
            background: 'rgba(18,20,26,0.8)',
            backdropFilter: 'blur(12px)',
            borderRadius: 28,
            padding: 22,
            height: 'fit-content'
          }}
        >
          <div className="card-title"><i className="fas fa-key"></i> Trending Keywords</div>
          <div className="keyword-list" style={{ flexDirection: 'column' }}>
            {displayKeywords.map((kw, idx) => (
              <span key={idx} className="keyword-tag">{kw}</span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default NewsPage;