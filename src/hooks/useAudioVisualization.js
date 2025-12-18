import { useRef, useEffect } from 'react';

export const useAudioVisualization = (visualizationType, containerRef) => {
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);
  const animationRef = useRef(null);

  const initAudioContext = () => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
      analyserRef.current = audioContextRef.current.createAnalyser();
      analyserRef.current.fftSize = 2048; 
      analyserRef.current.smoothingTimeConstant = 0.8;
    }
  };

  const startVisualization = (audioRef, canvasRef, drawFunction) => {
    if (!audioContextRef.current || !analyserRef.current) initAudioContext();

    if (audioRef.current && !sourceRef.current) {
      sourceRef.current = audioContextRef.current.createMediaElementSource(audioRef.current);
      sourceRef.current.connect(analyserRef.current);
      analyserRef.current.connect(audioContextRef.current.destination);
    }
    if (audioContextRef.current.state === 'suspended') audioContextRef.current.resume();

    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    
    const renderFrame = () => {
      if (!analyserRef.current || !canvasRef.current) return;
      
      analyserRef.current.getByteFrequencyData(dataArray);
      
      // --- 背景律动计算 ---
      // 计算低频部分的平均值 (大致前 10% 的数据点是低音)
      let bassTotal = 0;
      const bassCount = Math.floor(dataArray.length * 0.1);
      for(let i = 0; i < bassCount; i++) bassTotal += dataArray[i];
      const bassAverage = bassTotal / bassCount;
      // 将能量值归一化并映射到 CSS 变量，范围 1.0 ~ 1.4
      const pulseScale = 1 + (bassAverage / 255) * 0.4;
      if (containerRef.current) {
        containerRef.current.style.setProperty('--music-pulse', pulseScale);
      }
      // ------------------

      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      const width = canvas.width;
      const height = canvas.height;
      
      // 更加透明的拖尾，让光效更明显
      ctx.fillStyle = 'rgba(15, 23, 42, 0.25)';
      ctx.fillRect(0, 0, width, height);
      
      drawFunction(ctx, dataArray, width, height);
      
      animationRef.current = requestAnimationFrame(renderFrame);
    };
    renderFrame();
  };

  const stopVisualization = () => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopVisualization();
    };
  }, []);

  return {
    initAudioContext,
    startVisualization,
    stopVisualization,
    audioContextRef,
    analyserRef,
    sourceRef
  };
};