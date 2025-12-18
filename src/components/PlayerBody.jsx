import { TrackInfo } from './TrackInfo';
import { ProgressBar } from './ProgressBar';
import { ControlsRow } from './ControlsRow';

export const PlayerBody = ({ 
  audioFile, 
  currentTime, 
  duration, 
  audioRef, 
  setCurrentTime,
  handleFileUpload,
  visualizationType,
  setVisualizationType,
  isPlaying,
  audioUrl,
  togglePlay,
  volume,
  setVolume
}) => {
  return (
    <div className="player-body">
      {/* A. 歌曲信息 */}
      <TrackInfo audioFile={audioFile} />

      {/* B. 进度条 (全宽) */}
      <ProgressBar 
        currentTime={currentTime} 
        duration={duration} 
        audioRef={audioRef} 
        setCurrentTime={setCurrentTime} 
      />

      {/* C. 控制按钮行 */}
      <ControlsRow 
        handleFileUpload={handleFileUpload}
        visualizationType={visualizationType}
        setVisualizationType={setVisualizationType}
        isPlaying={isPlaying}
        audioUrl={audioUrl}
        togglePlay={togglePlay}
        volume={volume}
        setVolume={setVolume}
        audioRef={audioRef}
      />
    </div>
  );
};