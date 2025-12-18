export const VisualizationSwitcher = ({ visualizationType, setVisualizationType }) => {
  return (
    <div className="viz-switcher">
      {['bars', 'circle', 'waveform'].map(t => (
        <button 
          key={t}
          className={`mini-tag ${visualizationType === t ? 'active' : ''}`}
          onClick={() => setVisualizationType(t)}
        >
          {t.charAt(0).toUpperCase()}
        </button>
      ))}
    </div>
  );
};