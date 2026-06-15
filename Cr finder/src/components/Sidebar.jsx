import React from 'react';

export default function Sidebar({ activeSection, onNavigate, onOpenModal }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo" onClick={() => onNavigate('hero')}>
        <span className="material-symbols-outlined text-3xl">terminal</span>
      </div>
      
      <nav className="sidebar-nav">
        <a 
          className={`sidebar-nav-item ${activeSection === 'hero' ? 'active' : ''}`} 
          href="#hero"
          title="Dashboard"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
        >
          <span className="material-symbols-outlined">dashboard</span>
        </a>
        
        <a 
          className={`sidebar-nav-item ${activeSection === 'timeline' ? 'active' : ''}`} 
          href="#timeline"
          title="Timeline"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('timeline');
          }}
        >
          <span className="material-symbols-outlined">timeline</span>
        </a>
        
        <a 
          className={`sidebar-nav-item ${activeSection === 'achievements' ? 'active' : ''}`} 
          href="#achievements"
          title="Achievements"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('achievements');
          }}
        >
          <span className="material-symbols-outlined">emoji_events</span>
        </a>
      </nav>
      
      <button 
        className="sidebar-action-btn" 
        onClick={onOpenModal}
        title="Submit New Cringe Moment"
      >
        <span className="material-symbols-outlined">add</span>
      </button>
    </aside>
  );
}
