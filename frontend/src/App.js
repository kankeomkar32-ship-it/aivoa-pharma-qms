
import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [complaint, setComplaint] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const samples = [
    "Paracetamol 500mg Batch #PCT-2024: Tablets discolored with yellow spots.",
    "Amoxicillin Oral Suspension: Security seal was broken upon delivery.",
    "Metformin 850mg Batch #MET-8802: Severe stomach cramps reported."
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!complaint) return;
    setLoading(true);
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/process-complaint', {
        text: complaint
      });
      setResult(res.data);
    } catch (err) {
      alert('Error connecting to AI Backend!');
    }
    setLoading(false);
  };

  return (
    <div style={{ padding: '30px', fontFamily: 'Inter, sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h2>🧪 AIVOA - Pharma QMS Complaint AI</h2>
      
      <div style={{ marginBottom: '15px' }}>
        <textarea 
          rows="4" 
          style={{ width: '100%', padding: '10px', fontSize: '14px', borderRadius: '6px', border: '1px solid #ccc' }}
          placeholder="Enter pharmaceutical complaint here..."
          value={complaint}
          onChange={(e) => setComplaint(e.target.value)}
        />
      </div>

      <div style={{ marginBottom: '15px' }}>
        <small>Quick Samples: </small>
        {samples.map((s, i) => (
          <button key={i} onClick={() => setComplaint(s)} style={{ margin: '0 4px', cursor: 'pointer' }}>
            Sample {i + 1}
          </button>
        ))}
      </div>

      <button 
        onClick={handleSubmit} 
        disabled={loading}
        style={{ padding: '10px 20px', backgroundColor: '#2563eb', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
      >
        {loading ? 'Analyzing with AI...' : 'Analyze Complaint'}
      </button>

      {result && (
        <div style={{ marginTop: '25px', backgroundColor: '#f8fafc', padding: '15px', borderRadius: '8px', borderLeft: '5px solid #2563eb' }}>
          <h3>📋 Extracted Complaint Info:</h3>
          <p style={{ whiteSpace: 'pre-wrap' }}>{result.data?.extracted_info}</p>
          
          <h3 style={{ color: '#166534' }}>⚙️ Root Cause (RCA) & CAPA:</h3>
          <p style={{ whiteSpace: 'pre-wrap', color: '#166534' }}>{result.data?.analysis_and_capa}</p>
        </div>
      )}
    </div>
  );
}

export default App;
