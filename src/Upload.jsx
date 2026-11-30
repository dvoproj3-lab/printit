
import { useState } from 'react';
import './Upload.css';

function Upload() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState('');

  function handleFileChange(event) {
    const file = event.target.files[0];

    if (!file) {
      setSelectedFile(null);
      return;
    }

    const allowedExtensions = ['pdf', 'doc', 'docx', 'jpg', 'png'];
    const extension = file.name.split('.').pop().toLowerCase();
    const maxSize = 5 * 1024 * 1024;

    if (!allowedExtensions.includes(extension)) {
      setError('Invalid file type!');
      setSelectedFile(null);
      event.target.value = '';
      return;
    }

    if (file.size > maxSize) {
      setError('File size must be less than 5 MB!');
      setSelectedFile(null);
      event.target.value = '';
      return;
    }

    setError('');
    setSelectedFile(file);
  }

  return (
    <div className="upload-page">
      <div className="upload-card">

        <h1>Upload Your Document</h1>
        <p className="upload-description">
          Select a document you want to print.
        </p>

        <div className="file-upload-area">
          <label htmlFor="fileinput" className="file-label">
            Choose Document
          </label>

          <input
            type="file"
            id="fileinput"
            name="fileinput"
            accept=".pdf,.doc,.docx,.jpg,.png"
            onChange={handleFileChange}
          />

          <p className="file-info">
            PDF, DOC, DOCX, JPG or PNG (Maximum 5 MB)
          </p>
        </div>

        {selectedFile && (
          <p className="selected-file">
            Selected: {selectedFile.name}
          </p>
        )}

        {error && (
          <p className="upload-error">{error}</p>
        )}

        <button
          className="upload-button"
          disabled={!selectedFile}
        >
          Upload
        </button>

      </div>
    </div>
  );
}

export default Upload;
