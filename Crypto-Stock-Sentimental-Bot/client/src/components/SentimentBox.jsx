const SentimentBox = ({ type, value }) => {
  let className = 'sentiment-box';
  if (type === 'fear') className += ' fear';
  else if (type === 'neutral') className += ' neutral';
  else if (type === 'greed') className += ' greed';

  return (
    <div className={className}>
      <h3>{type.toUpperCase()}</h3>
      <p>{value}</p>
    </div>
  );
};

export default SentimentBox;