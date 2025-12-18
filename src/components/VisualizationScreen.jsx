import { Icons } from './Icons';

export const VisualizationScreen = ({ canvasRef, audioUrl }) => {
  return (
    <div className="viz-screen">
      <canvas ref={canvasRef} width={1000} height={400} className="main-canvas" />
      {!audioUrl && (
        <div className="empty-placeholder">
          <Icons.Music />
          <span>Select a song to start</span>
        </div>
      )}
    </div>
  );
};