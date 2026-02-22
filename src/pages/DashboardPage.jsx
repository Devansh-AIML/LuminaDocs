import React, { useState } from 'react';
import useDocuments from '../hooks/useDocuments';
import Navbar from '../components/common/Navbar';
import FileUploader from '../components/dashboard/FileUploader';
import DocumentList from '../components/dashboard/DocumentList';
import ChatWindow from '../components/chat/ChatWindow';

const DashboardPage = () => {
  const { documents, loading, refetch } = useDocuments();
  const [selectedDoc, setSelectedDoc] = useState(null);

  return (
    <div className="container-fluid vh-100 d-flex flex-column bg-white p-0">
      <Navbar />
      <div className="row flex-grow-1 overflow-hidden m-0 w-100">
        <div className="col-md-3 border-end bg-light p-3 d-flex flex-column h-100">
          <FileUploader onUploadSuccess={refetch} />
          <div className="flex-grow-1 overflow-auto bg-white rounded shadow-sm border">
            <DocumentList documents={documents} loading={loading} selectedDocId={selectedDoc?.id} onSelect={setSelectedDoc} />
          </div>
        </div>
        <div className="col-md-9 p-0 d-flex bg-white h-100 w-100">
          {selectedDoc ? <ChatWindow document={selectedDoc} /> : (
            <div className="m-auto text-center text-muted">
               <i className="bi bi-chat-square-text fs-1 d-block mb-3 text-primary opacity-50"></i>
               <h4>Select a document</h4>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default DashboardPage;