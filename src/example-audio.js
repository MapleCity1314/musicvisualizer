// 音频处理示例代码
// 这个文件展示了如何扩展音频可视化功能

/**
 * 创建音频上下文和分析器
 * @returns {Object} 包含 audioContext 和 analyser 的对象
 */
export function createAudioContext() {
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  const audioContext = new AudioContext();
  const analyser = audioContext.createAnalyser();
  
  // 配置分析器
  analyser.fftSize = 2048; // 更高的 FFT 大小提供更好的频率分辨率
  analyser.smoothingTimeConstant = 0.8; // 平滑系数 (0-1)
  analyser.minDecibels = -90;
  analyser.maxDecibels = -10;
  
  return { audioContext, analyser };
}

/**
 * 连接音频元素到分析器
 * @param {HTMLAudioElement} audioElement - 音频元素
 * @param {AudioContext} audioContext - 音频上下文
 * @param {AnalyserNode} analyser - 分析器节点
 * @returns {MediaElementAudioSourceNode} 音频源节点
 */
export function connectAudioToAnalyser(audioElement, audioContext, analyser) {
  const source = audioContext.createMediaElementSource(audioElement);
  source.connect(analyser);
  analyser.connect(audioContext.destination);
  return source;
}

/**
 * 获取频率数据
 * @param {AnalyserNode} analyser - 分析器节点
 * @returns {Uint8Array} 频率数据数组
 */
export function getFrequencyData(analyser) {
  const bufferLength = analyser.frequencyBinCount;
  const dataArray = new Uint8Array(bufferLength);
  analyser.getByteFrequencyData(dataArray);
  return dataArray;
}

/**
 * 获取时域数据
 * @param {AnalyserNode} analyser - 分析器节点
 * @returns {Uint8Array} 时域数据数组
 */
export function getTimeDomainData(analyser) {
  const bufferLength = analyser.frequencyBinCount;
  const dataArray = new Uint8Array(bufferLength);
  analyser.getByteTimeDomainData(dataArray);
  return dataArray;
}

/**
 * 计算音频特征
 * @param {Uint8Array} frequencyData - 频率数据
 * @returns {Object} 音频特征对象
 */
export function calculateAudioFeatures(frequencyData) {
  if (!frequencyData.length) return null;
  
  // 计算平均值
  const sum = frequencyData.reduce((acc, val) => acc + val, 0);
  const average = sum / frequencyData.length;
  
  // 计算峰值
  const peak = Math.max(...frequencyData);
  
  // 计算能量（RMS）
  const squaredSum = frequencyData.reduce((acc, val) => acc + val * val, 0);
  const rms = Math.sqrt(squaredSum / frequencyData.length);
  
  // 计算频谱质心
  let weightedSum = 0;
  let totalSum = 0;
  frequencyData.forEach((value, index) => {
    weightedSum += value * index;
    totalSum += value;
  });
  const spectralCentroid = totalSum > 0 ? weightedSum / totalSum : 0;
  
  // 计算低、中、高频能量
  const lowFreqRange = Math.floor(frequencyData.length * 0.1);
  const midFreqRange = Math.floor(frequencyData.length * 0.5);
  
  const lowFreqEnergy = frequencyData.slice(0, lowFreqRange).reduce((acc, val) => acc + val, 0);
  const midFreqEnergy = frequencyData.slice(lowFreqRange, midFreqRange).reduce((acc, val) => acc + val, 0);
  const highFreqEnergy = frequencyData.slice(midFreqRange).reduce((acc, val) => acc + val, 0);
  
  return {
    average,
    peak,
    rms,
    spectralCentroid,
    lowFreqEnergy,
    midFreqEnergy,
    highFreqEnergy,
    timestamp: Date.now()
  };
}

/**
 * 创建频谱颜色映射
 * @param {number} value - 频率值 (0-255)
 * @param {number} index - 频率索引
 * @param {number} total - 总频率数
 * @returns {string} CSS 颜色值
 */
export function getSpectrumColor(value, index, total) {
  // 基于频率位置设置色相
  const hue = (index / total) * 360;
  
  // 基于强度设置饱和度
  const saturation = 100;
  
  // 基于强度设置亮度
  const lightness = 30 + (value / 255) * 40;
  
  // 基于强度设置透明度
  const alpha = 0.3 + (value / 255) * 0.7;
  
  return `hsla(${hue}, ${saturation}%, ${lightness}%, ${alpha})`;
}

/**
 * 创建音频可视化循环
 * @param {Function} drawFunction - 绘制函数
 * @param {number} fps - 帧率 (默认 60)
 * @returns {Function} 停止函数
 */
export function createVisualizationLoop(drawFunction, fps = 60) {
  let animationId = null;
  let lastTime = 0;
  const interval = 1000 / fps;
  
  function loop(currentTime) {
    if (currentTime - lastTime >= interval) {
      drawFunction();
      lastTime = currentTime;
    }
    animationId = requestAnimationFrame(loop);
  }
  
  animationId = requestAnimationFrame(loop);
  
  // 返回停止函数
  return () => {
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  };
}

/**
 * 音频文件验证
 * @param {File} file - 音频文件
 * @returns {boolean} 是否有效
 */
export function validateAudioFile(file) {
  if (!file) return false;
  
  // 检查文件类型
  const audioTypes = [
    'audio/mpeg',
    'audio/mp3',
    'audio/wav',
    'audio/ogg',
    'audio/flac',
    'audio/aac',
    'audio/webm'
  ];
  
  if (!audioTypes.includes(file.type)) {
    console.warn('不支持的文件类型:', file.type);
    return false;
  }
  
  // 检查文件大小 (限制为 50MB)
  const maxSize = 50 * 1024 * 1024; // 50MB
  if (file.size > maxSize) {
    console.warn('文件过大:', file.size);
    return false;
  }
  
  return true;
}

/**
 * 创建音频可视化预设
 * @param {string} presetName - 预设名称
 * @returns {Object} 预设配置
 */
export function getVisualizationPreset(presetName) {
  const presets = {
    default: {
      fftSize: 2048,
      smoothing: 0.8,
      colors: ['#ffffff', '#60a5fa', '#3b82f6'],
      animationSpeed: 1.0
    },
    vibrant: {
      fftSize: 1024,
      smoothing: 0.6,
      colors: ['#ff6b6b', '#ffd93d', '#6bcf7f'],
      animationSpeed: 1.2
    },
    calm: {
      fftSize: 4096,
      smoothing: 0.9,
      colors: ['#a78bfa', '#c4b5fd', '#ddd6fe'],
      animationSpeed: 0.8
    },
    neon: {
      fftSize: 512,
      smoothing: 0.4,
      colors: ['#00ff9d', '#00b8ff', '#ff00c8'],
      animationSpeed: 1.5
    }
  };
  
  return presets[presetName] || presets.default;
}

// 导出所有函数
export default {
  createAudioContext,
  connectAudioToAnalyser,
  getFrequencyData,
  getTimeDomainData,
  calculateAudioFeatures,
  getSpectrumColor,
  createVisualizationLoop,
  validateAudioFile,
  getVisualizationPreset
};