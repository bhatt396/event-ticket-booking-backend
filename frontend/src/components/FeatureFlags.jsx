import React, { useEffect, useState } from 'react';
import { featureFlagsAPI } from '../services/api';

export default function FeatureFlags() {
  const [flags, setFlags] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchFlags();
  }, []);

  const fetchFlags = async () => {
    try {
      setLoading(true);
      const response = await featureFlagsAPI.getAll();
      setFlags(response.data);
      setError(null);
    } catch (err) {
      setError(err.message || 'Failed to load feature flags');
      setFlags(null);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading feature flags...</div>;
  if (error) return <div className="error-msg">{error}</div>;
  if (!flags) return <div className="empty-state"><p>No flags available</p></div>;

  return (
    <div className="feature-flags">
      <h2>🚀 Feature Flags</h2>
      {Object.entries(flags).map(([key, value]) => (
        <div key={key} className="flag-item">
          <span className="flag-name">{key}</span>
          <span className={`flag-status ${value ? 'enabled' : 'disabled'}`}>
            {value ? '✓ ENABLED' : '✗ DISABLED'}
          </span>
        </div>
      ))}
    </div>
  );
}
