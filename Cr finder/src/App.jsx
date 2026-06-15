import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import MomentModal from './components/MomentModal';
import CringeTracker from './components/CringeTracker';

const INITIAL_MOMENTS = [
  {
    title: "The Reply All Incident",
    date: "Feb 14",
    description: "Accidentally sent a 'Miss you, can't wait for tonight xoxo' to the whole company HR list during the quarterly review.",
    level: "Critical"
  },
  {
    title: "Gym Mirror Mishap",
    date: "March 2",
    description: "Winked at himself in the mirror after a heavy set, completely unaware that the gym manager was standing directly behind him filming a promo.",
    level: "Peak"
  }
];

const ACHIEVEMENTS = [
  {
    title: "Professional Overthinker",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrBK9yMx4gqHD5sdibZcUkzEcvnCjlzgozQS2VIRPj_IHzNuA4Pk2qyYivymxtxAWqLLhcgoO1NouiSH9dLJRNq92IwozCIIp5YxXph0fIMWVXetjWyo0r9xb-nRfGDyJdwBobmS6agn6ijmt3Bcng4MECYUiRlF9BIFsacZ5H1LCTAWzeFvmiD1rhtXCjdoRrR3ov8O2I9nZRfki5uP6kvbqdCA6L2Y-AfAl9glwTGthi6GK8O_EBJm_pl8Rm7SyiJz1hsStMMeI",
    glowColor: "rgba(168, 85, 247, 0.4)",
    delay: "0s"
  },
  {
    title: "CEO of Bad Timing",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPZ9YkZiLdgXGlvpRiXJaV3EhFvR0I5a5BM94Br9LUeziGxXWLHUz5JdRdVtf8zB9eV_r234QGUQQMw4RUX89tbjrZZ-U2FoTeuxbVNBPzlbmL8mVq-EHANZRBcozQR1EQZuZtfTFttjANe-8yYvRKssT2kDacieiQpn72BoSWRmZdDF84ZW_rNbOtHqa1WfEuh6d2ukZp9L9Ur8En3G7t6a_-Y7OqduRZkxmvlRLmqHnzTK95IAv_EFgZdKVC1JTMQzItDJui6JA",
    glowColor: "rgba(255, 176, 205, 0.4)",
    delay: "-1.5s"
  },
  {
    title: "Master of Unnecessary Drama",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1VlkkCLLOLT8nqzT2gTRWw7LtDfjyXPqGVgH8bdGBy3laGAl7FGyHyix5FC-bikIpqpcCoPl_w7V13x0FBDHir3Gr2_vIG61uxC6xBTrnjd26UqSKuEOpb8zOGbq-j8XTyi-gfw5ur0oFf_gxDUwoYv1gNbtkWXOGzA8JZoNsFKHLDWi_UgHAD_I0mpXku262WnX0P-9xAKNjoJRVDVmsaVipqMao32fifroCoVvRunPYQaOfMsnA8TrmEgn2KdRT8GxS0QcgsAY",
    glowColor: "rgba(74, 225, 118, 0.4)",
    delay: "-3s"
  }
];

const PEER_REVIEWS = [
  {
    text: "He's like a car crash you can't look away from. Pure entertainment.",
    author: "The Narrator",
    stars: 5
  },
  {
    text: "I've never felt better about my own life choices. Five stars.",
    author: "The 'Best' Friend",
    stars: 5
  },
  {
    text: "The 'Reply All' incident is now part of corporate orientation. Legend.",
    author: "HR Manager (Off-record)",
    stars: 5
  },
  {
    text: "Honestly, watching him order coffee is a high-suspense thriller.",
    author: "Local Barista",
    stars: 5
  }
];

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [moments, setMoments] = useState(INITIAL_MOMENTS);
  
  // Interactive Stats state
  const [cringeIntensity, setCringeIntensity] = useState(87);
  const [totalCringeScore, setTotalCringeScore] = useState(9420);
  const [awkwardEncounters, setAwkwardEncounters] = useState(12);
  const [failedRizz, setFailedRizz] = useState(42);
  const [reelsHours, setReelsHours] = useState(18);

  // Hall of fame click-to-reveal state
  const [revealedFame, setRevealedFame] = useState({
    karaoke: false,
    toast: false,
    wave: false
  });

  // Mouse coordinate tracker for glass card hover glows
  useEffect(() => {
    const handleMouseMove = (e) => {
      const cards = document.querySelectorAll('.glass-card');
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [moments]);

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddMoment = (newMoment) => {
    setMoments(prev => [newMoment, ...prev]);
    
    // Increment stats on new incident logged
    setAwkwardEncounters(prev => prev + 1);
    
    // Add points based on cringe severity level
    let addedScore = 150;
    if (newMoment.level === 'Peak') addedScore = 500;
    if (newMoment.level === 'Critical') addedScore = 1200;
    setTotalCringeScore(prev => prev + addedScore);
    
    // Dynamically spike the cringe intensity
    setCringeIntensity(Math.min(100, Math.floor(cringeIntensity + (addedScore / 50))));
  };

  const handleSimulateCringe = () => {
    // Simulate a random spike or drop
    const change = Math.floor(Math.random() * 20) - 8;
    setCringeIntensity(prev => Math.max(20, Math.min(100, prev + change)));
  };

  return (
    <div className="app-container">
      {/* Decorative BG Glow elements */}
      <div className="bg-glow-1"></div>
      <div className="bg-glow-2"></div>

      {/* Navigation */}
      <Navbar 
        activeSection={activeSection} 
        onNavigate={handleNavigate} 
      />
      <Sidebar 
        activeSection={activeSection} 
        onNavigate={handleNavigate}
        onOpenModal={() => setIsModalOpen(true)}
      />

      <main className="main-content">
        {/* Hero Section */}
        <section className="hero-section" id="hero">
          <div className="hero-text">
            <h1 className="hero-title">
              THE <span className="italic-glow">CRINGE</span><br />CHRONICLES
            </h1>
            <p className="hero-desc">
              Tracking one man's journey through questionable decisions, awkward pauses, and the art of the unintended social disaster.
            </p>
            
            <div className="intensity-section">
              <div className="intensity-header">
                <span className="intensity-label">Current Cringe Intensity</span>
                <span className="intensity-value">{cringeIntensity}%</span>
              </div>
              <div className="intensity-track">
                <div className="intensity-fill" style={{ width: `${cringeIntensity}%` }}></div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <p className="intensity-sub">
                  {cringeIntensity > 80 
                    ? "Critical levels: Suggest immediate withdrawal from all social interaction." 
                    : cringeIntensity > 50 
                      ? "High alert: Conversation skills severely compromised." 
                      : "Moderate awkwardness: Normal operating conditions."
                  }
                </p>
                <button 
                  onClick={handleSimulateCringe} 
                  className="btn btn-secondary"
                  style={{ padding: '6px 12px', fontSize: '11px', borderRadius: '8px' }}
                >
                  Pulse Check
                </button>
              </div>
            </div>

            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
                Submit New Moment
              </button>
              <button className="btn btn-secondary" onClick={() => handleNavigate('timeline')}>
                View Hall of Shame
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-img-container">
              <img 
                alt="Cringe face portrait" 
                className="hero-img" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCP1O8ziAjiPen6E2vVA9iQkyYOfkGsCdC-BI4AzbyWYHCVSVVCHosJQZ0pC3T8ThpEaOybW1-VUycyfm2mLUiEVMXIwY-7U4EItp_PWF0SxLK7L_vRPTFG2CRCXMvu_t96tygH7g4Y6za-w8qJIdYdU87HkNBY0WbuFiwSoF9L7RLFRCbJX-6XM62BVTPiBCjzia9lD6HoPGl5eHx3CdnCRtVxpXsr6iBIf--diqLUPKioUEnvSNeZZTKxsH4n9EdAzpuJMxPMnlk"
              />
              {cringeIntensity > 75 && (
                <div className="live-alert-badge">
                  <span className="live-pulse">
                    <span className="live-pulse-ring"></span>
                    <span className="live-pulse-dot"></span>
                  </span>
                  <span>LIVE MELTDOWN IN PROGRESS</span>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Stats Bento Grid */}
        <section className="bento-grid">
          <div className="glass-card bento-card">
            <div className="bento-card-header">
              <span>Total Cringe Score</span>
              <span className="material-symbols-outlined bento-color-primary">trending_up</span>
            </div>
            <div>
              <h3 className="bento-card-val bento-color-primary">{totalCringeScore.toLocaleString()}</h3>
              <div className="mini-chart">
                <div className="mini-chart-bar filled" style={{ height: '35%' }}></div>
                <div className="mini-chart-bar filled" style={{ height: '50%' }}></div>
                <div className="mini-chart-bar filled" style={{ height: '85%' }}></div>
                <div className="mini-chart-bar filled" style={{ height: '65%' }}></div>
                <div className="mini-chart-bar filled" style={{ height: '100%' }}></div>
              </div>
            </div>
          </div>

          <div className="glass-card bento-card">
            <div className="bento-card-header">
              <span>Daily Awkward Encounters</span>
              <span className="material-symbols-outlined bento-color-secondary">sentiment_dissatisfied</span>
            </div>
            <div>
              <h3 className="bento-card-val bento-color-secondary">{awkwardEncounters}</h3>
              <p className="bento-subtext bento-color-secondary">+4 since breakfast</p>
              <button 
                onClick={() => setAwkwardEncounters(prev => prev + 1)}
                className="btn btn-secondary" 
                style={{ padding: '4px 10px', fontSize: '10px', marginTop: '10px', borderRadius: '6px' }}
              >
                Log Encounter
              </button>
            </div>
          </div>

          <div className="glass-card bento-card">
            <div className="bento-card-header">
              <span>Failed Rizz Attempts</span>
              <span className="material-symbols-outlined bento-color-tertiary">heart_broken</span>
            </div>
            <div>
              <h3 className="bento-card-val bento-color-tertiary">{failedRizz}</h3>
              <p className="bento-subtext bento-color-tertiary">Efficiency: 0.0%</p>
              <button 
                onClick={() => setFailedRizz(prev => prev + 1)}
                className="btn btn-secondary" 
                style={{ padding: '4px 10px', fontSize: '10px', marginTop: '10px', borderRadius: '6px', borderColor: 'var(--tertiary)', color: 'var(--tertiary)' }}
              >
                Fumble
              </button>
            </div>
          </div>

          <div className="glass-card bento-card">
            <div className="bento-card-header">
              <span>Hours Watching Reels</span>
              <span className="material-symbols-outlined bento-color-accent">schedule</span>
            </div>
            <div>
              <h3 className="bento-card-val bento-color-accent">{reelsHours}</h3>
              <p className="bento-subtext bento-color-accent">Yesterday's brainrot binge</p>
              <button 
                onClick={() => setReelsHours(prev => prev + 1)}
                className="btn btn-secondary" 
                style={{ padding: '4px 10px', fontSize: '10px', marginTop: '10px', borderRadius: '6px', borderColor: 'var(--primary-accent)', color: 'var(--primary-accent)' }}
              >
                +1 Hour
              </button>
            </div>
          </div>
        </section>

        {/* Timeline & Live Feed Section */}
        <section className="timeline-section" id="timeline">
          <div>
            <h2 className="section-title" style={{ '--primary-color': 'var(--primary)' }}>Timeline of Legendary Moments</h2>
            <div className="timeline-wrapper">
              {moments.map((moment, index) => {
                let color = "var(--primary)";
                if (moment.level === "Peak") color = "var(--secondary)";
                if (moment.level === "Critical") color = "var(--error)";

                return (
                  <div key={index} className="timeline-item" style={{ '--dot-color': color }}>
                    <div className="timeline-dot"></div>
                    <div className="glass-card timeline-card" style={{ '--card-border-color': color }}>
                      <div className="timeline-header">
                        <h4 className="timeline-title" style={{ '--item-color': color }}>{moment.title}</h4>
                        <span className="timeline-tag" style={{ '--item-color': color }}>{moment.date}</span>
                      </div>
                      <p className="timeline-body">{moment.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div>
            <CringeTracker />
          </div>
        </section>

        {/* Achievement System */}
        <section id="achievements">
          <h2 className="section-title" style={{ '--primary-color': 'var(--secondary)', justifyContent: 'center' }}>Achievements Unlocked</h2>
          <div className="achievement-grid">
            {ACHIEVEMENTS.map((ach, index) => (
              <div 
                key={index} 
                className="achievement-card group animate-float" 
                style={{ animationDelay: ach.delay }}
              >
                <div className="badge-wrapper">
                  <div className="badge-glow" style={{ backgroundColor: ach.glowColor }}></div>
                  <img alt={`${ach.title} badge`} className="badge-img" src={ach.img} />
                </div>
                <span className="achievement-title" style={{ color: ach.glowColor.replace('0.4', '1') }}>
                  {ach.title}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Hall of Fame (Click to Reveal Interactive) */}
        <section>
          <h2 className="section-title" style={{ '--primary-color': 'var(--tertiary)' }}>Hall of Fame</h2>
          <div className="fame-grid">
            <div 
              className="glass-card fame-card" 
              onClick={() => setRevealedFame(prev => ({ ...prev, karaoke: !prev.karaoke }))}
            >
              <div className="fame-blur-bg"></div>
              <div className="fame-content">
                <span className="fame-badge fail">EPIC FAIL</span>
                <h4 className="fame-card-title">The Karaoke Incident</h4>
                <p className="fame-subtext">
                  {revealedFame.karaoke 
                    ? "Sang a death metal track aggressively at a family-friendly restaurant." 
                    : "Click to Reveal Trauma"
                  }
                </p>
              </div>
            </div>

            <div 
              className="glass-card fame-card" 
              onClick={() => setRevealedFame(prev => ({ ...prev, toast: !prev.toast }))}
            >
              <div className="fame-blur-bg" style={{ background: 'linear-gradient(135deg, rgba(74,225,118,0.15) 0%, rgba(221,183,255,0.15) 100%)' }}></div>
              <div className="fame-content">
                <span className="fame-badge legend">LEGENDARY</span>
                <h4 className="fame-card-title">Wedding Toast Fumble</h4>
                <p className="fame-subtext">
                  {revealedFame.toast 
                    ? "Congratulated the groom's ex-wife instead of the bride in front of 200 guests." 
                    : "Click to Reveal Trauma"
                  }
                </p>
              </div>
            </div>

            <div 
              className="glass-card fame-card" 
              onClick={() => setRevealedFame(prev => ({ ...prev, wave: !prev.wave }))}
            >
              <div className="fame-blur-bg" style={{ background: 'linear-gradient(135deg, rgba(255,180,171,0.15) 0%, rgba(20,20,20,0.15) 100%)' }}></div>
              <div className="fame-content">
                <span className="fame-badge fail">EPIC FAIL</span>
                <h4 className="fame-card-title">Wave to a Stranger</h4>
                <p className="fame-subtext">
                  {revealedFame.wave 
                    ? "Returned a wave with both hands enthusiastically, realizing too late they were waving to a dog behind him." 
                    : "Click to Reveal Trauma"
                  }
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Peer Reviews */}
        <section>
          <h2 className="section-title" style={{ '--primary-color': 'var(--primary)' }}>Peer Reviews</h2>
          <div className="reviews-scroll custom-scrollbar">
            {PEER_REVIEWS.map((rev, index) => (
              <div key={index} className="glass-card review-card">
                <div className="stars">
                  {Array.from({ length: rev.stars }).map((_, sIdx) => (
                    <span key={sIdx} className="material-symbols-outlined fill star-icon">star</span>
                  ))}
                </div>
                <p className="review-text">"{rev.text}"</p>
                <p className="review-author">— {rev.author}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Cringe Leaderboard */}
        <section>
          <h2 className="section-title" style={{ '--primary-color': 'var(--secondary)' }}>Cringe Leaderboard</h2>
          <div className="glass-card leaderboard-card">
            <div className="leaderboard-list">
              <div className="leaderboard-item leader">
                <div className="leaderboard-left">
                  <span className="leaderboard-rank">1</span>
                  <img 
                    alt="The Friend avatar" 
                    className="leaderboard-avatar" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUUn_IErGjyI6OLkkEDrk_dwWzE0jRul2KbbaiCdpZ9Y_2wBc3AeBcZvLu87YYpoKwI8rYjZIwk4zuf-epUC8TK4kkcepA_RaqduTy2VIaHj9dDE3nlP4r2_B2AyosLF4DQ2KVN6DmtedVOg5ETfwsrOvubxxjiXbF4n9I7pGfPIHYceIwZq50HWaZUa9PhIc1kqGmuKrP40SRsjTyUbQ1ZZORfcEyFegpV2kRw_WyW4kP1DSCpgftpnTabeJpT8nulFlQHkgTI2o" 
                  />
                  <span className="leaderboard-name">The Friend (Owner)</span>
                </div>
                <span className="leaderboard-score">9,420</span>
              </div>

              <div className="leaderboard-item">
                <div className="leaderboard-left">
                  <span className="leaderboard-rank">2</span>
                  <div className="leaderboard-avatar-placeholder">
                    <span className="material-symbols-outlined" style={{ color: 'var(--on-surface-variant)' }}>person</span>
                  </div>
                  <span className="leaderboard-name" style={{ color: 'var(--on-surface-variant)' }}>You (The User)</span>
                </div>
                {/* Score increases as you add cringe moments! */}
                <span className="leaderboard-score" style={{ color: 'var(--primary)' }}>
                  {(totalCringeScore - 8000).toLocaleString()}
                </span>
              </div>

              <div className="leaderboard-item">
                <div className="leaderboard-left">
                  <span className="leaderboard-rank">3</span>
                  <div className="leaderboard-avatar-placeholder">
                    <span className="material-symbols-outlined" style={{ color: 'var(--on-surface-variant)' }}>person</span>
                  </div>
                  <span className="leaderboard-name" style={{ color: 'var(--on-surface-variant)' }}>The Narrator</span>
                </div>
                <span className="leaderboard-score" style={{ color: 'var(--on-surface-variant)' }}>1,200</span>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="footer">
          <div className="footer-content">
            <div>
              <p className="footer-brand">The Cringe Chronicles</p>
              <p className="footer-copy">© 2026 The Cringe Chronicles. No dignity was harmed in the making of this dashboard.</p>
            </div>
            <div className="footer-links">
              <a className="footer-link" href="#hero" onClick={(e) => { e.preventDefault(); handleNavigate('hero'); }}>Terms of Cringe</a>
              <a className="footer-link" href="#hero" onClick={(e) => { e.preventDefault(); handleNavigate('hero'); }}>Privacy Policy</a>
              <a className="footer-link" href="#hero" onClick={(e) => { e.preventDefault(); handleNavigate('hero'); }}>Self-Deprecation Hub</a>
            </div>
          </div>
        </footer>
      </main>

      {/* Popups */}
      <MomentModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddMoment}
      />
    </div>
  );
}
