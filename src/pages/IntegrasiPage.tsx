import React from 'react';
import { PageLayout } from '../components/PageLayout';

/**
 * Integrasi Page
 */
const IntegrasiPage: React.FC = () => {
  const integrations = [
    { id: 1, name: 'Midtrans Payment', status: 'Aktif', type: 'Payment Gateway', icon: 'fa-credit-card' },
    { id: 2, name: 'Xendit', status: 'Aktif', type: 'Payment Gateway', icon: 'fa-credit-card' },
    { id: 3, name: 'GoJek API', status: 'Nonaktif', type: 'Delivery', icon: 'fa-motorcycle' },
    { id: 4, name: 'Grab API', status: 'Nonaktif', type: 'Delivery', icon: 'fa-truck' },
    { id: 5, name: 'WhatsApp Business', status: 'Aktif', type: 'Notification', icon: 'fa-whatsapp' },
  ];

  return (
    <PageLayout 
      title="Integrasi" 
      subtitle="Kelola integrasi dengan pihak ketiga"
    >
      <section className="chart-section">
        <div className="section-header">
          <h2 className="section-title">Daftar Integrasi</h2>
        </div>
        <div className="integration-grid">
          {integrations.map((int) => (
            <div key={int.id} className="integration-card">
              <div className="integration-icon">
                <i className={`fas ${int.icon}`}></i>
              </div>
              <div className="integration-info">
                <h3 className="integration-name">{int.name}</h3>
                <span className="integration-type">{int.type}</span>
              </div>
              <div className="integration-status">
                <span className={`badge ${int.status === 'Aktif' ? 'badge-success' : 'badge-danger'}`}>
                  {int.status}
                </span>
              </div>
              <button className="btn btn-sm btn-secondary">Konfigurasi</button>
            </div>
          ))}
        </div>
      </section>
    </PageLayout>
  );
};

export default IntegrasiPage;
