import { Icons } from './Icons';

export const UploadButton = ({ handleFileUpload }) => {
  return (
    <label className="icon-btn tool-btn" title="Upload File">
      <input type="file" hidden accept="audio/*" onChange={handleFileUpload} />
      <Icons.Upload />
    </label>
  );
};