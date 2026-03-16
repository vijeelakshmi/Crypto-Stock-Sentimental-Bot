import { FaClock } from 'react-icons/fa';

const NewsItem = ({ title, source, time }) => {
  return (
    <div className="news-item">
      <strong>{title}</strong>
      <div className="news-source">
        <FaClock /> {source} - {time}
      </div>
    </div>
  );
};

export default NewsItem;