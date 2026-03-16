import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchOverview } from "../store/slices/sentimentSlice";
import { fetchAssets } from "../store/slices/assetSlice";
import SentimentBox from "../components/SentimentBox";
import HeatmapChip from "../components/HeatmapChip";
import NewsItem from "../components/NewsItem";
import BitcoinChart from "../components/BitcoinChart";
import LoadingSpinner from "../components/LoadingSpinner";

const HomePage = () => {
  const dispatch = useDispatch();
  const {
    fear,
    neutral,
    greed,
    loading: sentimentLoading,
  } = useSelector((state) => state.sentiment);
  const { items: assets, loading: assetsLoading } = useSelector(
    (state) => state.assets,
  );

  useEffect(() => {
    dispatch(fetchOverview());
    dispatch(fetchAssets());
  }, [dispatch]);

  if (sentimentLoading || assetsLoading) return <LoadingSpinner />;

  // Chart data (dummy – replace with real data)
  const chartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    sentiment: [0.2, 0.5, 0.7, 0.3, 0.8],
    price: [42000, 45000, 47000, 43000, 49000],
  };

  // Expanded fallback assets to match the heatmap style
  const displayAssets =
    assets.length > 0
      ? assets
      : [
          { symbol: "BTC", change24h: 4.2, sentimentLabel: "greed" },
          { symbol: "ETH", change24h: 3.8, sentimentLabel: "greed" },
          { symbol: "SOL", change24h: 5.1, sentimentLabel: "greed" },
          { symbol: "NVDA", change24h: 2.3, sentimentLabel: "greed" },
          { symbol: "XRP", change24h: 0.5, sentimentLabel: "neutral" },
          { symbol: "ADA", change24h: -0.2, sentimentLabel: "neutral" },
          { symbol: "BNB", change24h: 1.1, sentimentLabel: "neutral" },
          { symbol: "DOGE", change24h: -2.1, sentimentLabel: "fear" },
          { symbol: "SHIB", change24h: -3.4, sentimentLabel: "fear" },
          { symbol: "META", change24h: -1.8, sentimentLabel: "fear" },
        ];

  // Group assets by sentiment
  const bullishAssets = displayAssets.filter(a => a.sentimentLabel === "greed");
  const neutralAssets = displayAssets.filter(a => a.sentimentLabel === "neutral");
  const bearishAssets = displayAssets.filter(a => a.sentimentLabel === "fear");

  return (
    <>
      <div className="grid-3" style={{ marginBottom: 22 }}>
        <div className="card">
          <div className="card-title">
            <i className="fas fa-thermometer-half"></i> Sentiment Overview
          </div>
          <SentimentBox type="fear" value={fear} />
          <SentimentBox type="neutral" value={neutral} />
          <SentimentBox type="greed" value={greed} />
        </div>

        <div className="card">
          <div className="card-title">
            <i className="fas fa-fire"></i> Top Trending
          </div>
          {displayAssets.slice(0, 4).map((asset) => (
            <div key={asset.symbol} className="trending-item">
              <span>{asset.symbol}</span>
              <span
                style={{ color: asset.change24h >= 0 ? "#8affc7" : "#ff9b9b" }}
              >
                {asset.change24h > 0 ? "▲" : "▼"} {Math.abs(asset.change24h)}%
              </span>
            </div>
          ))}
        </div>

        <div className="card">
          <div className="card-title">
            <i className="fas fa-heat-map"></i> Sentiment Heatmap
          </div>
          {/* Legend chips */}
          <div style={{ marginBottom: 15 }}>
            <HeatmapChip label="Bullish" sentiment="bullish" />
            <HeatmapChip label="Neutral" sentiment="neutral" />
            <HeatmapChip label="Bearish" sentiment="bearish" />
          </div>
          {/* Grouped lists */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div>
              <span style={{ color: "#8affc7", fontWeight: 600 }}>● Bullish:</span>{" "}
              {bullishAssets.map(a => a.symbol).join(", ")}
            </div>
            <div>
              <span style={{ color: "#ffd966", fontWeight: 600 }}>● Neutral:</span>{" "}
              {neutralAssets.map(a => a.symbol).join(", ")}
            </div>
            <div>
              <span style={{ color: "#ff9b9b", fontWeight: 600 }}>● Bearish:</span>{" "}
              {bearishAssets.map(a => a.symbol).join(", ")}
            </div>
          </div>
        </div>
      </div>

      {/* Rest of the component remains unchanged */}
      <div className="card" style={{ marginBottom: 22 }}>
        <div className="card-title">
          <i className="fab fa-bitcoin"></i> Bitcoin Sentiment & Price
        </div>
        <div className="chart-container">
          <BitcoinChart data={chartData} />
        </div>
      </div>

      <div className="grid-2" style={{ marginBottom: 22 }}>
        <div className="card">
          <div className="card-title">
            <i className="fas fa-newspaper"></i> Latest News
          </div>
          <NewsItem
            title="Bitcoin ETF Approved: Market Surges™"
            source="Reuters"
            time="2 hrs ago"
          />
          <NewsItem
            title="Tesla Faces Fresh Regulatory Probe"
            source="Bloomberg"
            time="3 hrs ago"
          />
          <NewsItem
            title="China’s Tech Crackdown Intensifies"
            source="WSJ"
            time="5 hrs ago"
          />
          <NewsItem
            title="WallStreetBets Hypes GameStop Again"
            source="Financial Times"
            time="6 hrs ago"
          />
        </div>
        <div className="card">
          <div className="card-title">
            <i className="fas fa-brain"></i> AI Insights
          </div>
          <p
            style={{
              background: "linear-gradient(145deg, #1f2438, #141824)",
              padding: 20,
              borderRadius: 24,
              borderLeft: "5px solid #4affb5",
            }}
          >
            <i className="fas fa-robot" style={{ marginRight: 10 }}></i>
            Ethereum sentiment surged 35% after ETF approval.{" "}
            <strong>Short-term bullish detected.</strong>
          </p>
        </div>
      </div>

      <div className="grid-4">
        <div className="card">
          <div className="card-title">
            <i className="fas fa-arrow-up"></i> Top Gainers
          </div>
          <div>
            1. <span style={{ color: "#8affc7" }}>Solana +8.2%</span>
          </div>
          <div>
            2. <span style={{ color: "#8affc7" }}>Apple +5.4%</span>
          </div>
          <div>
            3. <span style={{ color: "#8affc7" }}>Dogecoin +4.8%</span>
          </div>
        </div>
        <div className="card">
          <div className="card-title">
            <i
              className="fas fa-exclamation-triangle"
              style={{ color: "#ff9f4a" }}
            ></i>{" "}
            Breaking Alerts
          </div>
          <div
            className="alert-item"
            style={{ background: "transparent", padding: "8px 0" }}
          >
            <span className="alert-icon">⚠️</span>
            <div>
              <strong>Tesla:</strong> Negative news surge{" "}
              <div className="alert-time">10 min ago</div>
            </div>
          </div>
          <div
            className="alert-item"
            style={{ background: "transparent", padding: "8px 0" }}
          >
            <span className="alert-icon">🚀</span>
            <div>
              <strong>Dogecoin:</strong> Unusual hype detected{" "}
              <div className="alert-time">10 min ago</div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="card-title">
            <i className="fas fa-arrow-down"></i> Most Bearish
          </div>
          <div>
            1. <span style={{ color: "#ff9b9b" }}>Palantir ▼7.3%</span>
          </div>
          <div>
            2. <span style={{ color: "#ff9b9b" }}>Alibaba ▼6.1%</span>
          </div>
          <div>
            3. <span style={{ color: "#ff9b9b" }}>AMC ▼5.3%</span>
          </div>
        </div>
        <div className="card">
          <div className="card-title">
            <i className="fas fa-tags"></i> Trending Keywords
          </div>
          <div className="keyword-list">
            <span className="keyword-tag">ETF</span>
            <span className="keyword-tag">To the Moon</span>
            <span className="keyword-tag">$BTC</span>
            <span className="keyword-tag">Buy the Dip</span>
            <span className="keyword-tag">Regulation</span>
            <span className="keyword-tag">Elon Musk</span>
            <span className="keyword-tag">Inflation</span>
            <span className="keyword-tag">Altcoins</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;