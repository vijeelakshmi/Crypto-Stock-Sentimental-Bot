import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAssets } from '../store/slices/assetSlice';
import HeatmapChip from '../components/HeatmapChip';
import LoadingSpinner from '../components/LoadingSpinner';
import Chart from 'chart.js/auto';

const TrendsPage = () => {
  const dispatch = useDispatch();
  const { items: assets, loading } = useSelector((state) => state.assets);

  // Refs for chart canvases
  const btcChartRef = useRef(null);
  const ethChartRef = useRef(null);
  const gmeChartRef = useRef(null);
  const tslaChartRef = useRef(null);
  const keywordChartRef = useRef(null);

  // Store chart instances to destroy them later
  const chartInstances = useRef([]);

  // Fallback assets in case API returns empty
  const fallbackAssets = [
    { symbol: 'BTC', change24h: 4.3, sentimentLabel: 'greed' },
    { symbol: 'ETH', change24h: 3.7, sentimentLabel: 'greed' },
    { symbol: 'NVDA', change24h: 2.2, sentimentLabel: 'greed' },
    { symbol: 'GOOGL', change24h: 1.9, sentimentLabel: 'greed' },
    { symbol: 'TSLA', change24h: 4.1, sentimentLabel: 'greed' },
    { symbol: 'AMC', change24h: -3.6, sentimentLabel: 'fear' },
    { symbol: 'BNB', change24h: 2.5, sentimentLabel: 'greed' },
    { symbol: 'AAPL', change24h: -1.13, sentimentLabel: 'fear' },
    { symbol: 'META', change24h: -3.8, sentimentLabel: 'fear' },
    { symbol: 'PLTR', change24h: 3.2, sentimentLabel: 'greed' },
    { symbol: 'DOGE', change24h: 2.1, sentimentLabel: 'greed' },
    { symbol: 'COIN', change24h: -1.7, sentimentLabel: 'fear' },
  ];

  const displayAssets = assets.length > 0 ? assets : fallbackAssets;

  useEffect(() => {
    dispatch(fetchAssets());
  }, [dispatch]);

  // Create charts after loading is done and canvases exist
  useEffect(() => {
    if (loading) return; // wait for data to load

    // Clean up previous charts
    chartInstances.current.forEach(chart => chart.destroy());
    chartInstances.current = [];

    // Helper to create a chart
    const createChart = (ref, config) => {
      if (ref.current) {
        const chart = new Chart(ref.current, config);
        chartInstances.current.push(chart);
      }
    };

    // Bitcoin trend chart
    createChart(btcChartRef, {
      type: 'line',
      data: {
        labels: ['Sept 2', 'Sept 4', 'Sept 6'],
        datasets: [{
          data: [0.6, 0.7, 0.5],
          borderColor: '#f2a900',
          backgroundColor: 'transparent',
          borderWidth: 3,
          pointBackgroundColor: '#f2a900',
          pointBorderColor: '#fff',
          tension: 0.3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { min: 0, max: 1, grid: { color: '#2f3447' }, ticks: { color: '#aab7d4' } },
          x: { ticks: { color: '#aab7d4' } }
        }
      }
    });

    // Ethereum trend chart
    createChart(ethChartRef, {
      type: 'line',
      data: {
        labels: ['Sept 2', 'Sept 4', 'Sept 6'],
        datasets: [{
          data: [0.5, 0.8, 0.6],
          borderColor: '#8c8cff',
          backgroundColor: 'transparent',
          borderWidth: 3,
          pointBackgroundColor: '#8c8cff',
          pointBorderColor: '#fff',
          tension: 0.3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { min: 0, max: 1, grid: { color: '#2f3447' }, ticks: { color: '#aab7d4' } },
          x: { ticks: { color: '#aab7d4' } }
        }
      }
    });

    // GameStop trend chart
    createChart(gmeChartRef, {
      type: 'line',
      data: {
        labels: ['Sept 2', 'Sept 4', 'Sept 6'],
        datasets: [{
          data: [0.3, 0.4, 0.2],
          borderColor: '#ff7b7b',
          backgroundColor: 'transparent',
          borderWidth: 3,
          pointBackgroundColor: '#ff7b7b',
          pointBorderColor: '#fff',
          tension: 0.3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { min: 0, max: 1, grid: { color: '#2f3447' }, ticks: { color: '#aab7d4' } },
          x: { ticks: { color: '#aab7d4' } }
        }
      }
    });

    // Tesla trend chart
    createChart(tslaChartRef, {
      type: 'line',
      data: {
        labels: ['Sept 2', 'Sept 4', 'Sept 6'],
        datasets: [{
          data: [0.7, 0.5, 0.4],
          borderColor: '#ff4d4d',
          backgroundColor: 'transparent',
          borderWidth: 3,
          pointBackgroundColor: '#ff4d4d',
          pointBorderColor: '#fff',
          tension: 0.3
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { min: 0, max: 1, grid: { color: '#2f3447' }, ticks: { color: '#aab7d4' } },
          x: { ticks: { color: '#aab7d4' } }
        }
      }
    });

    // Keyword Trends chart
    createChart(keywordChartRef, {
      type: 'line',
      data: {
        labels: ['Sept 2', 'Sept 4', 'Sept 6'],
        datasets: [
          { label: 'Bullish - Bullish', data: [600000, 750000, 800000], borderColor: '#8affc7', backgroundColor: 'transparent', borderWidth: 3, tension: 0.3 },
          { label: 'Bullish - Bearish', data: [400000, 300000, 200000], borderColor: '#ff9b9b', backgroundColor: 'transparent', borderWidth: 3, tension: 0.3 },
          { label: 'Bearish - Bearish', data: [200000, 250000, 300000], borderColor: '#6ea8fe', backgroundColor: 'transparent', borderWidth: 3, tension: 0.3 }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#ccd9f0' } } },
        scales: {
          y: { grid: { color: '#2f3447' }, ticks: { color: '#aab7d4' } },
          x: { ticks: { color: '#aab7d4' } }
        }
      }
    });

    // Cleanup on unmount or before re-creating
    return () => {
      chartInstances.current.forEach(chart => chart.destroy());
      chartInstances.current = [];
    };
  }, [loading]); // Re-run when loading changes (i.e., after data is loaded)

  if (loading) return <LoadingSpinner />;

  return (
    <>
      <div className="grid-2" style={{ marginBottom: 22 }}>
        <div className="card">
          <div className="card-title"><i className="fab fa-bitcoin"></i> Bitcoin sentiment trend</div>
          <div style={{ height: 180 }}>
            <canvas ref={btcChartRef} id="btcTrendChart"></canvas>
          </div>
        </div>
        <div className="card">
          <div className="card-title"><i className="fab fa-ethereum"></i> Ethereum sentiment trend</div>
          <div style={{ height: 180 }}>
            <canvas ref={ethChartRef} id="ethTrendChart"></canvas>
          </div>
        </div>
        <div className="card">
          <div className="card-title"><i className="fas fa-gamepad"></i> GameStop sentiment trend</div>
          <div style={{ height: 180 }}>
            <canvas ref={gmeChartRef} id="gmeTrendChart"></canvas>
          </div>
        </div>
        <div className="card">
          <div className="card-title"><i className="fas fa-car"></i> Tesla sentiment trend</div>
          <div style={{ height: 180 }}>
            <canvas ref={tslaChartRef} id="tslaTrendChart"></canvas>
          </div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 22 }}>
        <div className="card-title"><i className="fas fa-th"></i> Market Heatmap</div>
        <div className="grid-6">
          {displayAssets.map(asset => (
            <HeatmapChip
              key={asset.symbol}
              label={`${asset.symbol} ${asset.change24h > 0 ? '+' : ''}${asset.change24h}%`}
              sentiment={asset.sentimentLabel === 'greed' ? 'bullish' : asset.sentimentLabel === 'fear' ? 'bearish' : 'neutral'}
            />
          ))}
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title"><i className="fas fa-chart-line"></i> Keyword Trends</div>
          <div style={{ height: 220 }}>
            <canvas ref={keywordChartRef} id="keywordTrendChart"></canvas>
          </div>
        </div>
        <div className="card">
          <div className="card-title"><i className="fas fa-hashtag"></i> Mention Themes</div>
          <div className="mention-stats">
            <div><span style={{ color: '#8affc7' }}>Themes:</span> ETF, Trust, Inflation, Regulation, Elon Musk</div>
            <div><span style={{ color: '#ffd966' }}>Most +:</span> AAPL +185%, Elon +135%</div>
            <div><span style={{ color: '#6ea8fe' }}>Trending:</span> ETF +118%, Inflation +92%, Regulation +274%</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TrendsPage;