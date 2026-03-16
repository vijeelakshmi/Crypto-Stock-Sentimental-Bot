import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAlerts } from '../store/slices/alertSlice';
import AlertItem from '../components/AlertItem';
import LoadingSpinner from '../components/LoadingSpinner';

const AlertsPage = () => {
  const dispatch = useDispatch();
  const { items: alerts, loading } = useSelector((state) => state.alerts);

  useEffect(() => {
    dispatch(fetchAlerts());
  }, [dispatch]);

  // Fallback alerts in case the backend returns nothing
  const fallbackAlerts = [
    {
      _id: '1',
      asset: 'Tesla',
      message: 'Negative news spike and sentiment turned Bearish',
      severity: 'danger',
      createdAt: new Date(Date.now() - 10 * 60000).toISOString()
    },
    {
      _id: '2',
      asset: 'Dogecoin',
      message: 'Unusual hype surge detected',
      severity: 'warning',
      createdAt: new Date(Date.now() - 10 * 60000).toISOString()
    },
    {
      _id: '3',
      asset: 'Bitcoin',
      message: 'Bullish sentiment surge in last hour',
      severity: 'info',
      createdAt: new Date(Date.now() - 60 * 60000).toISOString()
    },
    {
      _id: '4',
      asset: 'Solana',
      message: 'Positive news flow detected',
      severity: 'info',
      createdAt: new Date(Date.now() - 3 * 3600000).toISOString()
    }
  ];

  // Use real alerts if available, otherwise fallback
  const displayAlerts = alerts.length > 0 ? alerts : fallbackAlerts;

  // Dummy news data – replace with real API call
  const latestNews = [
    { title: 'Regulation Inflation', source: 'Financial Times', time: '1 hr ago' },
    { title: 'Bitcoin To The Moon', source: 'Bloomberg', time: '2 hrs ago' },
    { title: 'WallStreetBets Hypes GameStop again', source: 'Reuters', time: '4 hrs ago' },
  ];

  // Dummy keywords – replace with real trending keywords
  const trendingKeywords = ['Crypto Regulation', 'Crypto Regulation', 'Crypto Regulation'];

  if (loading) return <LoadingSpinner />;

  return (
    <>
      {/* Top row: Recent Alerts + Trending Sentiment */}
      <div className="grid-2">
        <div className="card">
          <div className="card-title">
            <i className="fas fa-bell"></i> Recent Alerts
          </div>
          {displayAlerts.map(alert => (
            <AlertItem
              key={alert._id}
              icon={alert.severity === 'danger' ? '🔴' : alert.severity === 'warning' ? '🟡' : '🟢'}
              color={alert.severity === 'danger' ? '#ff4d6d' : alert.severity === 'warning' ? '#ffd966' : '#8affc7'}
              title={alert.asset}
              message={alert.message}
              time={new Date(alert.createdAt).toLocaleString()}
            />
          ))}
        </div>

        <div className="card">
          <div className="card-title">
            <i className="fas fa-table"></i> Trending Sentiment
          </div>
          <table className="sentiment-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Asset</th>
                <th>Trend</th>
                <th>Sent.</th>
                <th>Mentions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><span className="rank-badge">1</span></td>
                <td><i className="fab fa-bitcoin"></i> $BTC</td>
                <td style={{ color: '#8affc7' }}>Bullish +4.2%</td>
                <td>🟢</td>
                <td>658</td>
              </tr>
              <tr>
                <td><span className="rank-badge">2</span></td>
                <td><i className="fab fa-ethereum"></i> $ETH</td>
                <td style={{ color: '#8affc7' }}>Bullish +3.8%</td>
                <td>🟢</td>
                <td>532</td>
              </tr>
              <tr>
                <td><span className="rank-badge">3</span></td>
                <td><i className="fas fa-gamepad"></i> $GME</td>
                <td style={{ color: '#ff9b9b' }}>Bearish -2.1%</td>
                <td>🔴</td>
                <td>240</td>
              </tr>
              <tr>
                <td><span className="rank-badge">4</span></td>
                <td><i className="fas fa-film"></i> $AMC</td>
                <td style={{ color: '#ff9b9b' }}>Bearish -3.9%</td>
                <td>🔴</td>
                <td>196</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Latest News with Keywords */}
      <div className="card" style={{ marginTop: 22 }}>
        <div className="card-title">
          <i className="fas fa-key"></i> Latest News with Keywords
        </div>
        <div className="grid-3">
          {latestNews.map((news, index) => (
            <div key={index} className="news-item">
              <strong>{news.title}</strong>
              <div className="news-source">
                <i className="far fa-clock"></i> {news.source} - {news.time}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trending Keywords Sidebar */}
      <div style={{ marginTop: 22, display: 'flex', justifyContent: 'flex-end' }}>
        <div
          className="sidebar"
          style={{
            width: 320,
            background: 'rgba(18,20,26,0.8)',
            backdropFilter: 'blur(12px)',
            borderRadius: 28,
            padding: 22
          }}
        >
          <div className="card-title">
            <i className="fas fa-fire"></i> Trending Keywords
          </div>
          <div className="keyword-list">
            {trendingKeywords.map((kw, idx) => (
              <span key={idx} className="keyword-tag">{kw}</span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default AlertsPage;