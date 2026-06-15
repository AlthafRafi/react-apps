import React from 'react';

export default function Navbar({ activeSection, onNavigate, onOpenModal }) {
  return (
    <nav className="navbar">
      <div className="nav-brand">The Cringe Chronicles</div>
      <div className="nav-links">
        <a 
          className={`nav-link ${activeSection === 'hero' ? 'active' : ''}`} 
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('hero');
          }}
        >
          Dashboard
        </a>
        <a 
          className={`nav-link ${activeSection === 'timeline' ? 'active' : ''}`} 
          href="#timeline"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('timeline');
          }}
        >
          Timeline
        </a>
        <a 
          className={`nav-link ${activeSection === 'achievements' ? 'active' : ''}`} 
          href="#achievements"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('achievements');
          }}
        >
          Achievements
        </a>
      </div>
      
      <div className="nav-right">
        <div className="live-meter-badge">
          <span className="live-pulse">
            <span className="live-pulse-ring"></span>
            <span className="live-pulse-dot"></span>
          </span>
          <span>Live Cringe Meter</span>
        </div>
        <img 
          alt="User profile" 
          className="user-profile-img" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQDj5yrDfHHERTYAIXjKgm15S9k8c2lCxdNFMDYdiAG-yfMfQ8EMJF4SfHXVsjAGxtTB50WkA_2kEWYVDpw0HFjyeAQ83FF9wtLiNV5U9CKJuo8MGY3l9hNIdDX5OP3CFgd3W-Isb2fDXwzWtL-MYtdzsnQDsDjtxwFDDtzStDPraJ5o7Qy19ngjdA2S-mKAqp3yK7a1okyZAgCA0dF2iVuytquX4TPw053WQ7Tpuxhtr9_DTWBjzfDaNGaVr5ZEfhHaLWd7dad3Y"
        />
      </div>
    </nav>
  );
}
