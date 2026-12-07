import React, { useState } from 'react';
import { User } from 'lucide-react';

const ProfileImage = ({ src, alt, className }) => {
  const [failedSrc, setFailedSrc] = useState(null);
  if (!src || failedSrc === src) {
    return (
      <div className={`fallback-avatar ${className || ''}`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%', backgroundColor: '#e2e8f0', color: '#94a3b8' }}>
        <User size={64} />
      </div>
    );
  }
  return <img src={src} alt={alt} className={className} onError={() => setFailedSrc(src)} />;
};

import './OurTeamPage.css';

const regionStyle = { marginTop: '2px', fontSize: '0.85em', opacity: 0.75 };

const OurTeamPage = () => {
  return (
    <main className="our-team-page">
      <section className="team-hero-section">
        <div className="container">
          <div className="ceo-message-container">
            <div className="team-ceo-card">
              <div className="ceo-bg-text">CEO</div>
              <ProfileImage
                src="/our team/CEO.png"
                alt="Ayoob K A - Founder & CEO"
                className="ceo-image"
              />
              <div className="ceo-info">
                <h3>Ayoob K A</h3>
                <p>Chairman & CEO</p>
              </div>
            </div>

            <div className="team-ceo-card">
              <div className="ceo-bg-text">MD</div>
              <ProfileImage
                src="/our team/shannobnew.png"
                alt="Muhammed Shanoob - Managing Director"
                className="ceo-image"
              />
              <div className="ceo-info">
                <h3>Muhammed Shanoob</h3>
                <p>Managing Director</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="team-departments-section">
        <div className="container">
          <div className="team-grid">
            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/safferna.png" alt="Safreena Salam" />
              </div>
              <h3>Safreena Salam</h3>
              <p>Operations Head</p>
            </div>
            {/* <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/fazhil.png" alt="Fasil TP" />
              </div>
              <h3>Fasil TP</h3>
              <p>Sales Manager</p>
            </div> */}
            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/anu.png" alt="Anu Mohan" />
              </div>
              <h3>Anu Mohan</h3>
              <p>Team Lead</p>
            </div>
          </div>

          <h2 className="team-heading" style={{ marginTop: '40px' }}>M SQUAD - MARKETING TEAM</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/bilal.png" alt="Bilal Abdul Kareem" />
              </div>
              <h3>Bilal Abdul Kareem</h3>
              <p>Business Development Manager</p>
              <p style={regionStyle}>UAE</p>
            </div>

            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/Ajmal Abubakr.png" alt="Ajmal Abubakr" />
              </div>
              <h3>Ajmal Abubakr</h3>
              <p>Business Development Manager</p>
              <p style={regionStyle}>Qatar</p>
            </div>

            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/sabeel.png" alt="Sabeel Hashim" />
              </div>
              <h3>Sabeel Hashim</h3>
              <p>Business Development Manager</p>
              <p style={regionStyle}>KSA</p>
            </div>

            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/ashish.png" alt="Ashish" />
              </div>
              <h3>Ashish</h3>
              <p>Business Development Manager</p>
              <p style={regionStyle}>India</p>
            </div>
          </div>

          <h2 className="team-heading" style={{ marginTop: '40px' }}>W SQUAD - WEB TEAM</h2>
          <div className="team-grid w-squad-grid">
            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/fidha.png?v=2" alt="Fidha Fathima" />
              </div>
              <h3>Fidha Fathima</h3>
              <p>Product Manager (Web)</p>
            </div>

            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/jeevan.png" alt="Jeevan Vishnu" />
              </div>
              <h3>Jeevan Vishnu</h3>
              <p>Web Developer</p>
            </div>

            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/albin.png" alt="Albin Alosious" />
              </div>
              <h3>Albin Alosious</h3>
              <p>Web Developer</p>
            </div>

            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/rojin.png" alt="Rojin Roy" />
              </div>
              <h3>Rojin Roy</h3>
              <p>Junior Web Developer</p>
            </div>
          </div>

          <h2 className="team-heading" style={{ marginTop: '40px' }}>C SQUAD - CREATIVE TEAM</h2>
          <div className="team-grid">
            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/richard new.png" alt="Richard Denny" />
              </div>
              <h3>Richard Denny</h3>
              <p>Multimedia Designer</p>
            </div>

            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/harinadanp.png?v=2" alt="P Harinandanan" />
              </div>
              <h3>P Harinandanan</h3>
              <p>Graphical Designer</p>
            </div>

            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/syam.png" alt="Syam K V" />
              </div>
              <h3>Syam K V</h3>
              <p>Graphical Designer</p>
            </div>

            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/Ijlan.jpeg" alt="Ijlan" />
              </div>
              <h3>Ijlan</h3>
              <p>3D Animator</p>
            </div>

            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/salman.png" alt="Salman Faris" />
              </div>
              <h3>Salman Faris</h3>
              <p>Cameraman cum Video Editor</p>
            </div>

            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/aswanth.jpeg" alt="Aswanth M" />
              </div>
              <h3>Aswanth M</h3>
              <p>Video Editor</p>
            </div>
          </div>

          <h2 className="team-heading" style={{ marginTop: '40px' }}>G SQUAD - GROWTH MANAGEMENT TEAM</h2>
          <div className="team-grid d-squad-grid">
            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/Aswathi.png?v=4" alt="Aswathi Unnikrishnan" />
              </div>
              <h3>Aswathi Unnikrishnan</h3>
              <p>Senior SEO Manager</p>
            </div>

            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/misriya.png" alt="Nafeesath Misriya Haris" />
              </div>
              <h3>Nafeesath Misriya Haris</h3>
              <p>Digital Marketing Manager</p>
            </div>

            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/sambruda.png" alt="Sambruda" />
              </div>
              <h3>Fathimathul Sambruda</h3>
              <p>Social Media Manager</p>
            </div>

            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/musliha.png?v=2" alt="Musliha Fathima" />
              </div>
              <h3>Musliha Fathima</h3>
              <p>Performance Marketer</p>
            </div>
          </div>

          <h2 className="team-heading" style={{ marginTop: '40px' }}>A SQUAD - ADMIN TEAM</h2>
          <div className="team-grid" style={{ marginBottom: '40px', justifyContent: 'center' }}>
            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/muneeb.png" alt="Abdul Muneeb" />
              </div>
              <h3>Abdul Muneeb</h3>
              <p>Finance Manager</p>
            </div>

            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/sajad.png" alt="Sajad MK" />
              </div>
              <h3>Sajad MK</h3>
              <p>Chief Accountant</p>
            </div>

            <div className="team-member">
              <div className="member-image-wrapper">
                <ProfileImage src="/our team/shamila.png" alt="Shamila M" />
              </div>
              <h3>Shamila M</h3>
              <p className="team-role-nowrap">Asst. HR | Admin | Accounts</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default OurTeamPage;