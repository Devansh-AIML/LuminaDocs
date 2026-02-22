import React from 'react';
import StatusBadge from './StatusBadge';
import Loader from '../common/Loader';

const DocumentList = ({ documents, loading, selectedDocId, onSelect }) => {
  if (loading) return <Loader />;
  if (documents.length === 0) return <div className="text-muted small text-center mt-4"><i className="bi bi-folder2-open fs-1 d-block"></i>No documents yet.</div>;

  return (
    <div className="list-group list-group-flush">
      {documents.map((doc) => (
        <button key={doc.id} className={`list-group-item list-group-item-action py-3 ${selectedDocId === doc.id ? 'bg-primary bg-opacity-10 border-start border-4 border-primary' : ''}`} onClick={() => onSelect(doc)} disabled={doc.status !== 'READY'}>
          <div className="text-truncate fw-semibold mb-2"><i className="bi bi-file-earmark-text text-primary me-2"></i>{doc.fileName || 'Document'}</div>
          <StatusBadge status={doc.status} />
        </button>
      ))}
    </div>
  );
};
export default DocumentList;