import { Icons } from './Icons';

export const VolumeControl = ({ volume, setVolume, audioRef }) => {
  return (
    <div className="volume-wrapper">
      <Icons.Volume />
      <input
        type="range"
        min="0"
        max="1"
        step="0.05"
        value={volume}
        onChange={(e) => {
          const v = Number(e.target.value);
          setVolume(v);
          if(audioRef.current) audioRef.current.volume = v;
        }}
        className="volume-slider"
        style={{ '--vol': `${volume * 100}%` }}
      />
    </div>
  );
};