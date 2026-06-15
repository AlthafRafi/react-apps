import React, { useState } from 'react';

export default function MomentModal({ isOpen, onClose, onSubmit }) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [level, setLevel] = useState('Mild');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description || !date) return;
    
    onSubmit({
      title,
      date,
      description,
      level
    });

    // Reset form
    setTitle('');
    setDate('');
    setDescription('');
    setLevel('Mild');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content glass-card" 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h3 className="modal-title">Submit New Moment</h3>
          <button className="modal-close-btn" onClick={onClose}>
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Incident Title</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="e.g., The Reply All Incident"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Date</label>
            <input 
              type="text" 
              className="form-input" 
              placeholder="e.g., Feb 14 or March 2"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Incident Level</label>
            <select 
              className="form-input form-select"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
            >
              <option value="Mild">Mild Cringe</option>
              <option value="Peak">Peak Cringe</option>
              <option value="Critical">Critical Meltdown</option>
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Detailed description of embarrassment</label>
            <textarea 
              rows="4" 
              className="form-input" 
              style={{ resize: 'none' }}
              placeholder="Describe the exact sequence of events..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="modal-actions">
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={onClose}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
            >
              Document Incident
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
