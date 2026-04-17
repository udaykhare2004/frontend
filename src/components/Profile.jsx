import React from 'react';

const Profile = () => {
  return (
    <div className="screen" style={{ padding: 0, backgroundColor: '#F7F8F9' }}>
      <div style={{ backgroundColor: '#fff', padding: '25px 20px', paddingBottom: '15px' }}>
        <h2 style={{ fontSize: '18px', marginBottom: '25px' }}>Account Settings</h2>
        
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <div style={{ position: 'relative' }}>
            <div style={{ 
                width: '76px', height: '76px', borderRadius: '50%', backgroundColor: '#e2d4ff',
                display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden'
              }}>
              <img 
                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Marry" 
                alt="Profile" 
                style={{ width: '100%', height: '100%' }}
              />
            </div>
            {/* Camera icon badge */}
            <div style={{
              position: 'absolute', bottom: '0px', right: '0px', width: '24px', height: '24px', 
              backgroundColor: '#6C25FF', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center',
              border: '1px dashed #fff', color: '#fff', fontSize: '12px'
            }}>
              📷
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '16px', fontWeight: '500', marginBottom: '4px' }}>Marry Doe</h3>
            <p style={{ fontSize: '14px', color: '#1D2226' }}>Marry@Gmail.com</p>
          </div>
        </div>

        <p style={{ marginTop: '25px', fontSize: '14px', color: '#1D2226', lineHeight: '1.6' }}>
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
        </p>
      </div>
      
      {/* Dashed separator styling like the design */}
      <div style={{ borderTop: '2px dashed #CBCBCE', margin: '20px' }}></div>
    </div>
  );
};

export default Profile;
