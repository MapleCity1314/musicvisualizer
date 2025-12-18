export const TrackInfo = ({ audioFile }) => {
  return (
    <div className="track-meta">
      <h2 className="track-title">
        {audioFile ? audioFile.name.replace(/\.[^/.]+$/, "") : "No Track Loaded"}
      </h2>
      <div className="track-badges">
        <span className="badge">MP3</span>
        <span className="badge">Stereo</span>
      </div>
    </div>
  );
};