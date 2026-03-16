const HeatmapChip = ({ label, sentiment }) => {
  let chipClass = 'heatmap-chip';
  if (sentiment === 'bullish') chipClass += ' bullish';
  else if (sentiment === 'neutral') chipClass += ' neutral';
  else if (sentiment === 'bearish') chipClass += ' bearish';

  return <span className={chipClass}>{label}</span>;
};

export default HeatmapChip;