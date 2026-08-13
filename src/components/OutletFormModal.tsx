import React, { useEffect, useState } from 'react';
import type { Outlet } from '../lib/outlet.types';

interface Props {
  open: boolean;
  initial?: Outlet | null;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    address: string;
    phone: string;
    managerName: string;
    status: Outlet['status'];
    openedAt: string;
    notes?: string;
  }) => void;
}

const todayIso = () => new Date().toISOString().slice(0, 10);

const OutletFormModal: React.FC<Props> = ({ open, initial, onClose, onSubmit }) => {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [managerName, setManager] = useState('');
  const [status, setStatus] = useState<Outlet['status']>('aktif');
  const [openedAt, setOpenedAt] = useState(todayIso());
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (open) {
      setName(initial?.name ?? '');
      setAddress(initial?.address ?? '');
      setPhone(initial?.phone ?? '');
      setManager(initial?.managerName ?? '');
      setStatus(initial?.status ?? 'aktif');
      setOpenedAt(initial?.openedAt ? initial.openedAt.slice(0, 10) : todayIso());
      setNotes(initial?.notes ?? '');
    }
  }, [open, initial]);

  if (!open) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !address.trim() || !phone.trim() || !managerName.trim()) {
      alert('Nama, alamat, telepon, dan manager wajib diisi.');
      return;
    }
    onSubmit({
      name: name.trim(),
      address: address.trim(),
      phone: phone.trim(),
      managerName: managerName.trim(),
      status,
      openedAt: new Date(openedAt).toISOString(),
      notes: notes.trim() || undefined,
    });
  };

  return (
    <div className="sp-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <form className="sp-modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <header className="sp-modal-head">
          <h3>{initial ? 'Edit Outlet' : 'Tambah Outlet'}</h3>
          <button type="button" className="sp-modal-close" onClick={onClose} aria-label="Tutup">
            <i className="fas fa-xmark"></i>
          </button>
        </header>
        <div className="sp-modal-body">
          <div className="sp-grid">
            <label className="sp-field full">
              <span>Nama Outlet *</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Toko / Cabang / Outlet …" required />
            </label>
            <label className="sp-field full">
              <span>Alamat *</span>
              <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Jl. …" required />
            </label>
            <label className="sp-field">
              <span>Telepon *</span>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="021-… atau 08…" required />
            </label>
            <label className="sp-field">
              <span>Manager *</span>
              <input value={managerName} onChange={(e) => setManager(e.target.value)} placeholder="Nama PIC outlet" required />
            </label>
            <label className="sp-field">
              <span>Status</span>
              <select value={status} onChange={(e) => setStatus(e.target.value as Outlet['status'])}>
                <option value="aktif">Aktif</option>
                <option value="nonaktif">Nonaktif</option>
              </select>
            </label>
            <label className="sp-field">
              <span>Tanggal Buka</span>
              <input type="date" value={openedAt} onChange={(e) => setOpenedAt(e.target.value)} />
            </label>
            <label className="sp-field full">
              <span>Catatan</span>
              <input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Catatan internal (opsional)" />
            </label>
          </div>
        </div>
        <footer className="sp-modal-foot">
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>Batal</button>
          <button type="submit" className="btn btn-primary btn-sm">
            <i className="fas fa-save"></i> {initial ? 'Simpan Perubahan' : 'Tambah Outlet'}
          </button>
        </footer>
      </form>
    </div>
  );
};

export default OutletFormModal;
