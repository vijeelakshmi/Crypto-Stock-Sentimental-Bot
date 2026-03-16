import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Chart } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, Title, Tooltip, Legend);

const BitcoinChart = ({ data }) => {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Sentiment',
        data: data.sentiment,
        backgroundColor: data.sentiment.map(v => (v > 0.5 ? '#8affc7' : '#ff6b6b')),
        borderRadius: 8,
        yAxisID: 'y',
        type: 'bar'
      },
      {
        label: 'Price (USD)',
        data: data.price,
        borderColor: '#3b82f6',
        backgroundColor: 'transparent',
        borderWidth: 3,
        pointBackgroundColor: '#fff',
        pointBorderColor: '#3b82f6',
        tension: 0.3,
        yAxisID: 'y1',
        type: 'line'
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#ccd9f0' } }
    },
    scales: {
      y: {
        type: 'linear',
        position: 'left',
        min: 0,
        max: 1,
        grid: { color: '#2f3447' },
        ticks: { color: '#aab7d4' }
      },
      y1: {
        type: 'linear',
        position: 'right',
        grid: { drawOnChartArea: false },
        ticks: { color: '#aab7d4' }
      }
    }
  };

  return <Chart type="bar" data={chartData} options={options} />;
};

export default BitcoinChart;