import React from 'react';
const SourcePanel = ({ sources }) => {
  if (!sources?.length) return null;
  return (
    <div className="col-md-4 border-start bg-light overflow-auto p-3" style={{ height: '100%' }}>
      <h6 className="fw-bold mb-3 text-secondary border-bottom pb-2"><i className="bi bi-quote me-2"></i>Sources</h6>
      {sources.map((source, idx) => (
        <div key={idx} className="card border-0 shadow-sm mb-3">
          <div className="card-body py-2 px-3 bg-white">
            <div className="d-flex justify-content-between mb-1"><span className="badge bg-secondary">Chunk {idx + 1}</span><span className="small text-success fw-bold">{(source.similarityScore * 100).toFixed(1)}%</span></div>
            <p className="small text-muted mb-0 fst-italic">"{source.excerpt}"</p>
          </div>
        </div>
      ))}
    </div>
  );
};
export default SourcePanel;