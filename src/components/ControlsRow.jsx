import { UploadButton } from './UploadButton';
import { VisualizationSwitcher } from './VisualizationSwitcher';
import { PlayButton } from './PlayButton';
import { VolumeControl } from './VolumeControl';

export const ControlsRow = ({ 
  handleFileUpload, 
  visualizationType, 
  setVisualizationType,
  isPlaying,
  audioUrl,
  togglePlay,
  volume,
  setVolume,
  audioRef
}) => {
  return (
    <div className="controls-row">
      {/* 左侧：可视化切换 & 上传 */}
      <div className="side-controls left">
        <UploadButton handleFileUpload={handleFileUpload} />
        <VisualizationSwitcher 
          visualizationType={visualizationType} 
          setVisualizationType={setVisualizationType} 
        />
      </div>

      {/* 中间：主播放键 */}
      <div className="center-controls">
        <PlayButton 
          isPlaying={isPlaying} 
          audioUrl={audioUrl} 
          togglePlay={togglePlay} 
        />
      </div>

      {/* 右侧：音量 */}
      <div className="side-controls right">
        <VolumeControl 
          volume={volume} 
          setVolume={setVolume} 
          audioRef={audioRef} 
        />
      </div>
    </div>
  );
};