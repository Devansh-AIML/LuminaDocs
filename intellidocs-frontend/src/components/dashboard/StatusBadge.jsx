import React from 'react';
const StatusBadge = ({ status }) => {
  const map = {
    READY: { color: 'success', icon: 'bi-check-circle-fill', text: 'Ready' },
    PROCESSING: { color: 'warning', icon: 'spinner-border spinner-border-sm', text: 'Processing' },
    FAILED: { color: 'danger', icon: 'bi-x-circle-fill', text: 'Failed' },
  };
  const config = map[status] || { color: 'secondary', icon: 'bi-hourglass-split', text: 'Uploaded' };
  
  return (
    <span className={`badge bg-${config.color} bg-opacity-10 text-${config.color} border border-${config.color} rounded-pill small`}>
      <i className={`${config.icon} me-1`} style={status === 'PROCESSING' ? {width:'0.7rem', height:'0.7rem'} : {}}></i>{config.text}
    </span>
  );
};
export default StatusBadge;