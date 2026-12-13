import { useEffect, useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/issues';

export default function App() {
  const [issues, setIssues] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Other',
    priority: 'Medium',
  });
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const fetchIssues = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (statusFilter !== 'All') params.status = statusFilter;
      if (priorityFilter !== 'All') params.priority = priorityFilter;

      const res = await axios.get(API_URL, { params });
      setIssues(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load issues from server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchIssues();
  }, [statusFilter, priorityFilter]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (!formData.title.trim() || !formData.description.trim()) {
      setError('Please enter both a title and description.');
      return;
    }

    try {
      const res = await axios.post(API_URL, formData);
      setIssues((prev) => [res.data, ...prev]);
      setFormData({
        title: '',
        description: '',
        category: 'Other',
        priority: 'Medium',
      });
      setSuccessMsg('Issue created successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create issue.');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    setError('');
    try {
      const res = await axios.put(`${API_URL}/${id}`, { status: newStatus });
      setIssues((prev) => prev.map((item) => (item._id === id ? res.data : item)));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update issue status.');
    }
  };

  const handleDelete = async (id) => {
    setError('');
    try {
      await axios.delete(`${API_URL}/${id}`);
      setIssues((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete issue.');
    }
  };

  const openCount = issues.filter((i) => i.status === 'Open').length;
  const resolvedCount = issues.filter((i) => i.status === 'Resolved').length;

  return (
    <div style={{ maxWidth: '900px', margin: '30px auto', padding: '0 16px', fontFamily: 'sans-serif' }}>
      <h1>Smart Issue & Maintenance Tracker</h1>
      <p style={{ color: '#555' }}>Log, filter, update, and resolve reported issues.</p>

      <div style={{ display: 'flex', gap: '16px', marginBottom: '20px' }}>
        <div style={{ padding: '12px 18px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <strong>Visible Issues:</strong> {issues.length}
        </div>
        <div style={{ padding: '12px 18px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <strong>Open:</strong> {openCount}
        </div>
        <div style={{ padding: '12px 18px', border: '1px solid #ddd', borderRadius: '8px' }}>
          <strong>Resolved:</strong> {resolvedCount}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'grid',
          gap: '12px',
          padding: '18px',
          border: '1px solid #ccc',
          borderRadius: '8px',
          marginBottom: '24px',
        }}
      >
        <h2>Report a New Issue</h2>
        <input
          type="text"
          name="title"
          placeholder="Issue title (e.g., Lab 3 Projector Not Working)"
          value={formData.title}
          onChange={handleChange}
          style={{ padding: '8px' }}
        />
        <textarea
          name="description"
          placeholder="Describe the issue clearly..."
          rows="3"
          value={formData.description}
          onChange={handleChange}
          style={{ padding: '8px' }}
        />
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <label>
            Category:{' '}
            <select name="category" value={formData.category} onChange={handleChange}>
              <option value="Electrical">Electrical</option>
              <option value="Network">Network</option>
              <option value="Hardware">Hardware</option>
              <option value="Other">Other</option>
            </select>
          </label>
          <label>
            Priority:{' '}
            <select name="priority" value={formData.priority} onChange={handleChange}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </label>
          <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
            Submit Issue
          </button>
        </div>
      </form>

      {error && <p style={{ color: 'crimson', fontWeight: 'bold' }}>{error}</p>}
      {successMsg && <p style={{ color: 'seagreen', fontWeight: 'bold' }}>{successMsg}</p>}

      <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
        <label>
          Filter by Status:{' '}
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
          </select>
        </label>
        <label>
          Filter by Priority:{' '}
          <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
            <option value="All">All</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </label>
      </div>

      {loading ? (
        <p>Loading issues...</p>
      ) : issues.length === 0 ? (
        <p>No issues match the selected filters.</p>
      ) : (
        <div style={{ display: 'grid', gap: '12px' }}>
          {issues.map((issue) => (
            <div
              key={issue._id}
              style={{
                padding: '14px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '12px',
              }}
            >
              <div>
                <h3 style={{ margin: '0 0 6px 0' }}>{issue.title}</h3>
                <p style={{ margin: '0 0 8px 0', color: '#444' }}>{issue.description}</p>
                <small style={{ color: '#666' }}>
                  Category: <strong>{issue.category}</strong> | Priority: <strong>{issue.priority}</strong> | Status:{' '}
                  <strong>{issue.status}</strong>
                </small>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <select
                  value={issue.status}
                  onChange={(e) => handleStatusChange(issue._id, e.target.value)}
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
                <button
                  onClick={() => handleDelete(issue._id)}
                  style={{ padding: '6px 10px', cursor: 'pointer' }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}