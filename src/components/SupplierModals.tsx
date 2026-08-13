import React, { useEffect, useState } from 'react';
import type { Supplier } from '../lib/supplier.types';
import type { StoreOption } from '../lib/store.types';

interface FormProps {
  open: boolean;
  initial?: Supplier | null;
  stores: StoreOption[];
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    contactPerson: string;
    phone: string;
    email?: string;
    address?: string;
    category: string;
    assignedStoreIds: string[];
  }) => void;
}

const CATEGORIES = ['Bahan Baku', 'Kemasan', 'Minuman', 'Snack', 'ATK', 'Lainnya'];

export const SupplierFormModal: React.FC<FormProps> = ({ open, initial, stores, onClose, onSubmit }) => {
  const [name, setName] = useState('');
  const [contactPerson, setContact] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [picked, setPicked] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (open) {
      setName(initial?.name ?? '');
      setContact(initial?.contactPerson ?? '');
      setPhone(initial?.phone ?? '');
      setEmail(initial?.email ?? '');
      setAddress(initial?.address ?? '');
      setCategory(initial?.category ?? CATEGORIES[0]);
      setPicked(new Set(initial?.assignedStoreIds ?? []));
    }
  }, [open, initial]);

  if (!open) return null;

  const toggleStore = (id: string) => setPicked((cur) => {
    const next = new Set(cur);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactPerson.trim() || !phone.trim()) {
      alert('Nama, kontak, dan telepon wajib diisi.');
      return;
    }
    onSubmit({
      name: name.trim(),
      contactPerson: contactPerson.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      address: address.trim() || undefined,
      category,
      assignedStoreIds: Array.from(picked),
    });
  };

  return (
    <div className="sp-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <form className="sp-modal" onClick={(e) => e.stopPropagation()} onSubmit={submit}>
        <header className="sp-modal-head">
          <h3>{initial ? 'Edit Supplier' : 'Tambah Supplier'}</h3>
          <button type="button" className="sp-modal-close" onClick={onClose} aria-label="Tutup">
            <i className="fas fa-xmark"></i>
          </button>
        </header>

        <div className="sp-modal-body">
          <div className="sp-grid">
            <label className="sp-field full">
              <span>Nama Supplier *</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="PT / CV / UD …" required />
            </label>
            <label className="sp-field">
              <span>Kontak *</span>
              <input value={contactPerson} onChange={(e) => setContact(e.target.value)} placeholder="Nama PIC" required />
            </label>
            <label className="sp-field">
              <span>Telepon *</span>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="021-… atau 08…" required />
            </label>
            <label className="sp-field">
              <span>Email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="sales@…" />
            </label>
            <label className="sp-field">
              <span>Kategori</span>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </label>
            <label className="sp-field full">
              <span>Alamat</span>
              <input value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Jl. …" />
            </label>
          </div>

          <div className="sp-assign-block">
            <div className="sp-assign-head">
              <h4><i className="fas fa-store"></i> Assign Toko</h4>
              <span className="sp-assign-count">{picked.size} dipilih</span>
            </div>
            <div className="sp-assign-list">
              {stores.map((s) => {
                const on = picked.has(s.id);
                return (
                  <label key={s.id} className={`sp-assign-row ${on ? 'on' : ''}`}>
                    <input type="checkbox" checked={on} onChange={() => toggleStore(s.id)} />
                    <i className="fas fa-store"></i>
                    <span>{s.name}</span>
                  </label>
                );
              })}
            </div>
            <p className="sp-assign-hint">Supplier dapat dilayani banyak toko. Pilih satu atau lebih.</p>
          </div>
        </div>

        <footer className="sp-modal-foot">
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>Batal</button>
          <button type="submit" className="btn btn-primary btn-sm">
            <i className="fas fa-save"></i> {initial ? 'Simpan Perubahan' : 'Tambah Supplier'}
          </button>
        </footer>
      </form>
    </div>
  );
};

interface AssignProps {
  open: boolean;
  supplier: Supplier | null;
  stores: StoreOption[];
  onClose: () => void;
  onSubmit: (storeIds: string[]) => void;
}

export const AssignStoreModal: React.FC<AssignProps> = ({ open, supplier, stores, onClose, onSubmit }) => {
  const [picked, setPicked] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (open && supplier) setPicked(new Set(supplier.assignedStoreIds));
  }, [open, supplier]);

  if (!open || !supplier) return null;

  const toggle = (id: string) => setPicked((cur) => {
    const next = new Set(cur);
    if (next.has(id)) next.delete(id); else next.add(id);
    return next;
  });

  return (
    <div className="sp-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="sp-modal" onClick={(e) => e.stopPropagation()}>
        <header className="sp-modal-head">
          <h3>Assign Toko — {supplier.name}</h3>
          <button type="button" className="sp-modal-close" onClick={onClose} aria-label="Tutup">
            <i className="fas fa-xmark"></i>
          </button>
        </header>
        <div className="sp-modal-body">
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 10 }}>
            Pilih toko yang dilayani supplier ini. Perubahan langsung tersinkronisasi per tenant.
          </p>
          <div className="sp-assign-list">
            {stores.map((s) => {
              const on = picked.has(s.id);
              return (
                <label key={s.id} className={`sp-assign-row ${on ? 'on' : ''}`}>
                  <input type="checkbox" checked={on} onChange={() => toggle(s.id)} />
                  <i className="fas fa-store"></i>
                  <span>{s.name}</span>
                </label>
              );
            })}
          </div>
        </div>
        <footer className="sp-modal-foot">
          <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>Batal</button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onSubmit(Array.from(picked))}>
            <i className="fas fa-check"></i> Simpan Assign
          </button>
        </footer>
      </div>
    </div>
  );
};
