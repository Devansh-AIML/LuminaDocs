import { useState, useEffect, useCallback } from 'react';
import { getDocuments } from '../services/documentService';

const useDocuments = () => {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDocuments = useCallback(async () => {
    try {
      const response = await getDocuments();
      setDocuments(response.data);
    } catch (error) {
      console.error("Failed to fetch docs", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDocuments();
    const interval = setInterval(() => {
      setDocuments((currentDocs) => {
        if (currentDocs.some(doc => doc.status === 'PROCESSING' || doc.status === 'UPLOADED')) {
          fetchDocuments();
        }
        return currentDocs;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, [fetchDocuments]);

  return { documents, loading, refetch: fetchDocuments };
};

export default useDocuments;