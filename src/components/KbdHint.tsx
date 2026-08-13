import React from 'react';

export const KbdHint: React.FC = () => (
  <div className="kbd-hint" role="note" aria-label="Shortcut keyboard">
    <div className="group"><span className="kbd">F2</span> Scan / Cari</div>
    <div className="group"><span className="kbd">F4</span> Hold Order</div>
    <div className="group"><span className="kbd">F8</span> Ganti Pembayaran</div>
    <div className="group"><span className="kbd">F9</span> Bayar</div>
    <div className="group"><span className="kbd">Esc</span> Clear</div>
    <div className="group"><span className="kbd">+</span>/<span className="kbd">-</span> Qty item pertama</div>
  </div>
);

export default KbdHint;
