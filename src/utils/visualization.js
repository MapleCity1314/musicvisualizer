// 可视化绘制工具函数

// 1. 全宽大动态条形图
export const drawBigBars = (ctx, dataArray, width, height) => {
  const barCount = 64; // 减少数量，增加宽度
  const step = Math.floor(dataArray.length / barCount);
  // 让条形图占满整个画布宽度，加上一点间隙
  const barWidth = (width / barCount) * 1.2; 
  
  const gradient = ctx.createLinearGradient(0, height, 0, 0);
  gradient.addColorStop(0, '#6366f1');
  gradient.addColorStop(0.5, '#ec4899');
  gradient.addColorStop(1, '#ffffff');

  for (let i = 0; i < barCount; i++) {
    const value = dataArray[i * step];
    // 放大振幅：让它更容易顶到天花板
    const barHeight = Math.pow(value / 255, 1.5) * height * 0.95; 
    
    // 居中绘制：从中间向两边，或者简单的从左到右，这里用从左到右但更紧凑
    const x = i * (width / barCount);
    const y = height - barHeight;

    ctx.fillStyle = gradient;
    
    ctx.beginPath();
    // 只有上面是圆角
    ctx.roundRect(x, y, width / barCount - 4, barHeight + 10, [6, 6, 0, 0]);
    ctx.fill();
    
    // 倒影效果
    ctx.fillStyle = 'rgba(236, 72, 153, 0.1)';
    ctx.fillRect(x, height, width / barCount - 4, barHeight * 0.3);
  }
};

// 2. 爆发式圆环
export const drawExplosiveCircle = (ctx, dataArray, width, height) => {
  const centerX = width / 2;
  const centerY = height / 2;
  // 基础半径加大
  const radius = Math.min(width, height) * 0.25; 
  
  const bars = 120;
  const step = Math.floor(dataArray.length / bars);

  for (let i = 0; i < bars; i++) {
    const value = dataArray[i * step];
    // 极大的动态范围
    const barLen = (value / 255) * (Math.min(width, height) * 0.4); 
    const angle = (Math.PI * 2 / bars) * i;
    
    // 内圆点
    const x1 = centerX + Math.cos(angle) * radius;
    const y1 = centerY + Math.sin(angle) * radius;
    // 外发散点
    const x2 = centerX + Math.cos(angle) * (radius + barLen);
    const y2 = centerY + Math.sin(angle) * (radius + barLen);

    const hue = (i / bars) * 360;
    ctx.strokeStyle = `hsla(${hue}, 80%, 60%, 0.8)`;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  
  // 中心的低音震动圈
  let bass = 0;
  for(let k=0; k<20; k++) bass += dataArray[k];
  const bassR = radius * 0.8 + (bass / 20 / 255) * 30;
  
  ctx.beginPath();
  ctx.arc(centerX, centerY, bassR, 0, Math.PI*2);
  ctx.strokeStyle = 'rgba(255,255,255,0.3)';
  ctx.lineWidth = 2;
  ctx.stroke();
};

// 3. 巨型波形 (类似 Siri/索尼 风格)
export const drawGiantWave = (ctx, dataArray, width, height) => {
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#22d3ee'; // Cyan
  ctx.shadowBlur = 15;
  ctx.shadowColor = '#22d3ee';
  
  ctx.beginPath();
  
  const sliceWidth = width / (dataArray.length / 4); // 只取前1/4的数据，因为高频通常是空的，拉伸开来更好看
  let x = 0;

  // 绘制上半部分
  for (let i = 0; i < dataArray.length / 4; i++) {
    const v = dataArray[i] / 128.0;
    // 放大振幅系数
    const y = (v * height / 2) + (height / 2 - v * height / 2); 
    // 重新映射让波形在中间震动幅度最大
    const deviation = (v - 1) * height * 0.8;
    
    const finalY = height / 2 + deviation;

    if (i === 0) ctx.moveTo(x, finalY);
    else {
        // 使用贝塞尔曲线平滑
        const prevX = x - sliceWidth;
        const prevY = height/2 + (dataArray[i-1]/128.0 - 1) * height * 0.8;
        const midX = (prevX + x) / 2;
        ctx.quadraticCurveTo(prevX, prevY, midX, (prevY + finalY)/2);
    }
    x += sliceWidth;
  }
  ctx.stroke();
  ctx.shadowBlur = 0;
  
  // 填充下方区域营造氛围
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  // 简单起见用半透明
  ctx.fillStyle = 'rgba(34, 211, 238, 0.05)';
  ctx.fill();
};

// 获取可视化绘制函数
export const getVisualizationFunction = (type) => {
  switch (type) {
    case 'bars': return drawBigBars;
    case 'circle': return drawExplosiveCircle;
    case 'waveform': return drawGiantWave;
    default: return drawBigBars;
  }
};