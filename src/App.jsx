import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import './App.css';

// 导入组件
import { BackgroundOrbs } from './components/BackgroundOrbs';
import { VisualizationScreen } from './components/VisualizationScreen';
import { PlayerBody } from './components/PlayerBody';

// 导入工具函数和Hook
import { getVisualizationFunction } from './utils/visualization';
import { useAudioVisualization } from './hooks/useAudioVisualization';

function App() {
  const [audioFile, setAudioFile] = useState(null);
  const [audioUrl, setAudioUrl] = useState('');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.7);
  const [visualizationType, setVisualizationType] = useState('bars');

  const audioRef = useRef(null);
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  const { initAudioContext, startVisualization, stopVisualization } = useAudioVisualization(visualizationType, containerRef);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setAudioFile(file);
      const url = URL.createObjectURL(file);
      setAudioUrl(url);
      setIsPlaying(false);
      initAudioContext();
    }
  };

  const togglePlay = () => {
    if (!audioUrl) return;
    if (isPlaying) {
      audioRef.current.pause();
      stopVisualization();
    } else {
      audioRef.current.play();
      const drawFunction = getVisualizationFunction(visualizationType);
      startVisualization(audioRef, canvasRef, drawFunction);
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  return (
    <div className="app-container" ref={containerRef}>
      <BackgroundOrbs />

      <motion.div 
        className="player-card"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* 1. 顶部：可视化大屏幕 */}
        <VisualizationScreen canvasRef={canvasRef} audioUrl={audioUrl} />

        {/* 2. 底部：播放器控制面板 */}
        <PlayerBody 
          audioFile={audioFile}
          currentTime={currentTime}
          duration={duration}
          audioRef={audioRef}
          setCurrentTime={setCurrentTime}
          handleFileUpload={handleFileUpload}
          visualizationType={visualizationType}
          setVisualizationType={setVisualizationType}
          isPlaying={isPlaying}
          audioUrl={audioUrl}
          togglePlay={togglePlay}
          volume={volume}
          setVolume={setVolume}
        />
      </motion.div>

      <audio
        ref={audioRef}
        src={audioUrl}
        onTimeUpdate={() => {
          if(audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
            setDuration(audioRef.current.duration || 0);
          }
        }}
        onEnded={() => setIsPlaying(false)}
        onLoadedMetadata={() => {
           if(audioRef.current) setDuration(audioRef.current.duration);
        }}
      />
    </div>
  );
}

export default App;