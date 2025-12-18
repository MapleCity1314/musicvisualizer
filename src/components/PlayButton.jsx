import { Icons } from './Icons';

export const PlayButton = ({ isPlaying, audioUrl, togglePlay }) => {
  return (
    <button 
      className={`play-fab ${!audioUrl ? 'disabled' : ''}`}
      onClick={togglePlay}
    >
      {isPlaying ? <Icons.Pause /> : <Icons.Play />}
    </button>
  );
};