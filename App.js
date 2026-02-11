import React, { useState } from 'react';
import './App.css';

// --- SVGs & Icons ---
const ShieldIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
);
const MailIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
);
const GlobeIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>
);
const LockIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
);
const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 11.166 21.916 10.333 21.75 9.5H12V14.5H17.611C17.361 15.861 16.6 17.072 15.483 17.822V20.572H18.844C20.811 18.761 22 15.75 22 12H12v10z" fill="currentColor"/><path d="M12 22C9.272 22 6.633 20.9 4.689 19.056L7.339 16.406C8.55 17.294 10.156 17.778 12 17.778C15.333 17.778 18.239 15.528 19.333 12.5H22V15.167C20.594 17.917 17.778 22 12 22Z" stroke="none" fill="currentColor" /></svg>
);
// New Icon for the "Attack" animation
const VirusIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><path d="M12 2v3m0 14v3M2 12h3m14 0h3m-2.93-7.07l-2.12 2.12M7.05 16.95l-2.12 2.12m14.14 0l-2.12-2.12M7.05 7.05L4.93 4.93"></path></svg>
);

function App() {
  const [currentPage, setCurrentPage] = useState('home'); 
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [tempEmail, setTempEmail] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null); 

  const navigateTo = (page) => {
    setCurrentPage(page);
    setScanResult(null); 
    setIsScanning(false);
    window.scrollTo(0, 0);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if(tempEmail.trim() === "") return;
    setUserEmail(tempEmail);
    setIsLoggedIn(true);
    navigateTo('select-fraud'); 
  };

  const handleGoogleLogin = () => {
    setUserEmail('google_user@gmail.com');
    setIsLoggedIn(true);
    navigateTo('select-fraud');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail('');
    setTempEmail('');
    navigateTo('home');
  };

  const handleStartCheck = () => {
    if (isLoggedIn) {
      navigateTo('select-fraud');
    } else {
      navigateTo('login');
    }
  };

  const runSimulation = () => {
    setIsScanning(true);
    setScanResult(null);
    setTimeout(() => {
      setIsScanning(false);
      setScanResult(Math.random() > 0.5 ? 'safe' : 'danger');
    }, 2000);
  };

  const getUsername = () => {
    if (!userEmail) return 'User';
    return userEmail.split('@')[0];
  };

  return (
    <div className="app-container">
      {/* --- Navigation Bar --- */}
      <nav className="navbar">
        {/* Updated Logo with Shield */}
        <div className="logo" onClick={() => navigateTo('home')}>
          <div className="logo-icon"><ShieldIcon /></div>
          FraudX
        </div>
        
        <div className="nav-right">
          <button className={`nav-link ${currentPage === 'home' ? 'active' : ''}`} onClick={() => navigateTo('home')}>Home</button>
          <button className={`nav-link ${currentPage === 'about' ? 'active' : ''}`} onClick={() => navigateTo('about')}>About</button>
          
          <div className="nav-divider"></div>

          {isLoggedIn ? (
            <>
              <div className="user-badge" onClick={() => navigateTo('profile')}>
                <span className="status-dot"></span>
                {getUsername()}
              </div>
              <button className="btn-small" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <button className="btn-small" onClick={() => navigateTo('login')}>Login</button>
              <button className="btn-small-outline" onClick={() => navigateTo('signup')}>Sign Up</button>
            </>
          )}
        </div>
      </nav>

      {/* --- Main Content --- */}
      <main className="content-wrapper">
        
        {/* 1. HOME PAGE */}
        {currentPage === 'home' && (
          <div className="page-home fade-in">
            <section className="hero-section">
              <div className="hero-content">
                <div className="system-badge"><span className="dot"></span> SYSTEM ACTIVE</div>
                <h1>Fraud Doesn’t Warn.<br />FraudX Does.</h1>
                <p className="hero-subtext">
                  The most advanced platform to analyze suspicious digital behavior. 
                  Check emails and URLs instantly with our military-grade scanning engine.
                </p>
                <button className="btn-primary" onClick={handleStartCheck}>Start Fraud Check</button>
              </div>
              
              {/* ANIMATED HERO VISUAL */}
              <div className="hero-visual">
                <div className="shield-container">
                  {/* The Shield */}
                  <ShieldIcon />
                  <div className="shield-forcefield"></div>
                  
                  {/* The Attacking Viruses */}
                  <div className="virus v1"><VirusIcon /></div>
                  <div className="virus v2"><VirusIcon /></div>
                  <div className="virus v3"><VirusIcon /></div>
                </div>
              </div>
            </section>
            
            <section className="stats-strip">
              <div className="stat-item">
                <span className="stat-num">1.2M+</span>
                <span className="stat-label">Scans Today</span>
              </div>
              <div className="stat-item">
                <span className="stat-num">99.9%</span>
                <span className="stat-label">Accuracy Rate</span>
              </div>
            </section>

            <section className="features-grid">
              <div className="feature-card">
                <div className="icon-box"><ShieldIcon /></div>
                <h3>Real-Time Defense</h3>
                <p>Our engine updates every second to catch the newest threats before they reach you.</p>
              </div>
              <div className="feature-card">
                <div className="icon-box"><LockIcon /></div>
                <h3>Private & Secure</h3>
                <p>We never store your personal data. Your checks are anonymous and encrypted.</p>
              </div>
              <div className="feature-card">
                <div className="icon-box"><GlobeIcon /></div>
                <h3>Global Database</h3>
                <p>Cross-referencing over 500 million known blacklisted sources worldwide.</p>
              </div>
            </section>
          </div>
        )}

        {/* 2. ABOUT PAGE */}
        {currentPage === 'about' && (
          <div className="page-about fade-in">
            <div className="about-hero">
              <h1>Prevention & Recovery</h1>
              <p>Knowledge is your first line of defense.</p>
            </div>
            
            <div className="about-content">
              <div className="glass-card full">
                <h3><span className="teal-text">🛡</span> How to Avoid Fraud</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <h4>1. The "Pause" Rule</h4>
                    <p>Scammers create urgency (e.g., "Act Now!", "Account Suspended"). Always pause for 5 minutes before clicking anything.</p>
                  </div>
                  <div className="info-item">
                    <h4>2. Verify the Source</h4>
                    <p>Check the email sender deeply. Does it say <code>@paypal-support.com</code> instead of <code>@paypal.com</code>?</p>
                  </div>
                  <div className="info-item">
                    <h4>3. Use Tools, Not Gut Feeling</h4>
                    <p>Use FraudX to scan suspicious URLs or files. Enable 2-Factor Authentication (2FA) on all your banking accounts.</p>
                  </div>
                </div>
              </div>

              <div className="glass-card full danger-border">
                <h3><span className="amber-text">⚠</span> What to Do If Fraud Occurred</h3>
                <div className="step-list">
                  <div className="step">
                    <div className="step-num">1</div>
                    <div className="step-text"><strong>Disconnect Immediately:</strong> Disconnect your device from the internet to stop malware spreading.</div>
                  </div>
                  <div className="step">
                    <div className="step-num">2</div>
                    <div className="step-text"><strong>Contact Bank:</strong> Call your bank immediately. Ask them to freeze your cards.</div>
                  </div>
                  <div className="step">
                    <div className="step-num">3</div>
                    <div className="step-text"><strong>Change Credentials:</strong> From a <em>different</em> device, change your passwords.</div>
                  </div>
                  <div className="step">
                    <div className="step-num">4</div>
                    <div className="step-text"><strong>Report It:</strong> File a report with your local cybercrime unit.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. LOGIN PAGE */}
        {currentPage === 'login' && (
          <div className="page-auth fade-in">
            <div className="auth-card">
              <h2>Welcome Back</h2>
              <p>Access your secure dashboard.</p>
              <button className="btn-google full-width" onClick={handleGoogleLogin}>
                <GoogleIcon /> Continue with Google
              </button>
              <div className="auth-divider"><span>OR</span></div>
              <form onSubmit={handleLogin}>
                <div className="input-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="name@example.com" required onChange={(e) => setTempEmail(e.target.value)} />
                </div>
                <div className="input-group">
                  <label>Password</label>
                  <input type="password" placeholder="••••••••" required />
                </div>
                <button type="submit" className="btn-primary full-width">Secure Login</button>
              </form>
              <p className="auth-footer">Don't have an account? <span onClick={() => navigateTo('signup')}>Sign Up</span></p>
            </div>
          </div>
        )}

        {/* 4. SIGN UP PAGE */}
        {currentPage === 'signup' && (
          <div className="page-auth fade-in">
            <div className="auth-card">
              <h2>Create Account</h2>
              <p>Join the secure network.</p>
              <button className="btn-google full-width" onClick={handleGoogleLogin}>
                <GoogleIcon /> Continue with Google
              </button>
              <div className="auth-divider"><span>OR</span></div>
              <form onSubmit={handleLogin}>
                <div className="input-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="name@example.com" required onChange={(e) => setTempEmail(e.target.value)} />
                </div>
                <div className="input-group">
                  <label>Create Password</label>
                  <input type="password" placeholder="Create a strong password" required />
                </div>
                <button type="submit" className="btn-primary full-width">Register Account</button>
              </form>
              <p className="auth-footer">Already a member? <span onClick={() => navigateTo('login')}>Login</span></p>
            </div>
          </div>
        )}

        {/* 5. SELECT FRAUD TYPE */}
        {currentPage === 'select-fraud' && (
          <div className="page-center fade-in">
            <h2>Select Investigation Type</h2>
            <p className="subtext">Choose the category of threat you want to analyze.</p>
            <div className="selection-grid">
              <div className="selection-card" onClick={() => navigateTo('check-email')}>
                <div className="card-icon"><MailIcon /></div>
                <h3>Email Analysis</h3>
                <p>Check sender reputation and phishing content.</p>
              </div>
              <div className="selection-card" onClick={() => navigateTo('check-url')}>
                <div className="card-icon"><GlobeIcon /></div>
                <h3>URL Scanner</h3>
                <p>Verify website authenticity and malware links.</p>
              </div>
            </div>
          </div>
        )}

        {/* 6. CHECK EMAIL */}
        {currentPage === 'check-email' && (
          <div className="page-center slide-up">
            <div className="input-panel">
              <div className="panel-header"><MailIcon /><h3>Email Scanner</h3></div>
              <p>Enter the sender's email address to check for known blacklists.</p>
              <div className="input-group-large">
                <input type="email" placeholder="e.g., support@suspicious-bank.com" />
              </div>
              {!isScanning && !scanResult && (
                <button className="btn-primary full-width" onClick={runSimulation}>Analyze Email</button>
              )}
              {isScanning && (
                <div className="scanning-state">
                  <div className="spinner"></div><span>Scanning Global Databases...</span>
                </div>
              )}
              {scanResult && (
                <div className={`result-box ${scanResult}`}>
                  <h3>{scanResult === 'safe' ? 'No Threats Found' : 'High Risk Detected'}</h3>
                  <p>{scanResult === 'safe' ? 'This email appears legitimate.' : 'This email is associated with known phishing campaigns.'}</p>
                  <button className="btn-outline full-width" onClick={() => setScanResult(null)}>Check Another</button>
                </div>
              )}
            </div>
            <button className="btn-text" onClick={() => navigateTo('select-fraud')}>← Back to Selection</button>
          </div>
        )}

        {/* 7. CHECK URL */}
        {currentPage === 'check-url' && (
          <div className="page-center slide-up">
            <div className="input-panel">
              <div className="panel-header"><GlobeIcon /><h3>URL Verifier</h3></div>
              <p>Paste the full website link to scan for malicious code.</p>
              <div className="input-group-large">
                <input type="text" placeholder="e.g., http://login-verify-account.com" />
              </div>
              {!isScanning && !scanResult && (
                <button className="btn-primary full-width" onClick={runSimulation}>Scan URL</button>
              )}
              {isScanning && (
                <div className="scanning-state">
                  <div className="spinner"></div><span>Tracing Redirects & Headers...</span>
                </div>
              )}
              {scanResult && (
                <div className={`result-box ${scanResult}`}>
                  <h3>{scanResult === 'safe' ? 'Website Verified' : 'Malicious Site'}</h3>
                  <p>{scanResult === 'safe' ? 'SSL valid. No malware detected.' : 'Site contains potential malware or phishing scripts.'}</p>
                  <button className="btn-outline full-width" onClick={() => setScanResult(null)}>Check Another</button>
                </div>
              )}
            </div>
            <button className="btn-text" onClick={() => navigateTo('select-fraud')}>← Back to Selection</button>
          </div>
        )}

        {/* 8. PROFILE PAGE */}
        {currentPage === 'profile' && (
          <div className="page-profile slide-up">
            <aside className="profile-sidebar">
              <div className="id-card">
                <div className="avatar-frame">
                  <span className="initials">{getUsername().charAt(0).toUpperCase()}</span>
                </div>
                <h2 style={{textTransform: 'capitalize'}}>{getUsername()}</h2>
                <div className="user-meta">{userEmail}</div>
                <div className="security-level">
                  <div className="level-bar"><div className="fill"></div></div>
                  <span>Tier 1 User</span>
                </div>
              </div>
            </aside>
            <div className="profile-dashboard">
              <div className="glass-panel">
                <h3>Recent Analysis History</h3>
                <table className="data-table">
                  <thead><tr><th>Date</th><th>Type</th><th>Result</th><th>Action</th></tr></thead>
                  <tbody><tr><td colSpan="4" style={{textAlign: 'center', color: '#64748b'}}>No recent activity found.</td></tr></tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}

export default App;