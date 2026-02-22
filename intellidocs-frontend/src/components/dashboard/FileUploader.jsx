import React, { useRef, useState } from 'react';
import { uploadDocument } from '../../services/documentService';

const FileUploader = ({ onUploadSuccess }) => {
  const fileInputRef = useRef(null);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      await uploadDocument(formData);
      onUploadSuccess();
    } catch (err) {
      alert("Upload failed");
    } finally {
      setIsUploading(false);
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="text-center p-3 border rounded border-primary bg-white mb-3" style={{ borderStyle: 'dashed !important', cursor: 'pointer' }} onClick={() => !isUploading && fileInputRef.current.click()}>
      <input type="file" ref={fileInputRef} className="d-none" onChange={handleFileChange} accept=".pdf,.docx,.txt" />
      {isUploading ? (
         <><span className="spinner-border spinner-border-sm text-primary mb-2 d-block mx-auto"></span><span className="small">Uploading...</span></>
      ) : (
         <><i className="bi bi-cloud-arrow-up-fill text-primary fs-3 mb-1 d-block"></i><span className="small text-muted fw-semibold">Click to upload file</span></>
      )}
    </div>
  );
};
export default FileUploader;