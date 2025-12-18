import { formatTime } from '../utils/timeFormat';

export const ProgressBar = ({ currentTime, duration, audioRef, setCurrentTime }) => {
  return (
    <div className="progress-section">
      <div className="time-labels">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
      <input
        type="range"
        min="0"
        max={duration || 100}
        value={currentTime}
        onChange={(e) => {
          const val = Number(e.target.value);
          audioRef.current.currentTime = val;
          setCurrentTime(val);
        }}
        className="seek-slider"
        style={{ '--progress': `${(currentTime / duration) * 100}%` }}
      />
    </div>
  );
};