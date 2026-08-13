import React from 'react';
import type { Role } from '../lib/role-access.types';
import type { ModuleKey, Action } from '../lib/role-access.types';
import { MODULES, ACTIONS } from '../lib/mockRoleAccess';

interface Props {
  role: Role;
  onClose: () => void;
  onChange: (mod: ModuleKey, act: Action, val: boolean) => void;
  readOnly?: boolean;
}

const RAPermissionEditor: React.FC<Props> = ({ role, onClose, onChange, readOnly }) => {
  const toggle = (m: ModuleKey, a: Action, v: boolean) => onChange(m, a, v);

  const rowAll = (m: ModuleKey, v: boolean) => {
    ACTIONS.forEach((a) => onChange(m, a.key, v));
  };

  const colAll = (a: Action, v: boolean) => {
    MODULES.forEach((m) => onChange(m.key, a, v));
  };

  return (
    <div className="sp-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="sp-modal perm-modal" onClick={(e) => e.stopPropagation()}>
        <header className="sp-modal-head">
          <div>
            <h3>Permission — {role.name}</h3>
            <small style={{ color: 'var(--text-muted)' }}>
              {role.scope === 'company' ? 'Company-level' : `Outlet-level (${role.storeIds.length} outlet)`}
              {role.isSystem && ' · System role (tidak dapat dihapus)'}
            </small>
          </div>
          <button type="button" className="sp-modal-close" onClick={onClose} aria-label="Tutup">
            <i className="fas fa-xmark"></i>
          </button>
        </header>
        <div className="sp-modal-body">
          <div className="perm-table-wrap">
            <table className="perm-table">
              <thead>
                <tr>
                  <th className="mod">Modul</th>
                  {ACTIONS.map((a) => (
                    <th key={a.key} className={a.critical ? 'crit' : ''} title={a.label}>
                      <span className="act-label">{a.label}</span>
                      {!readOnly && (
                        <button
                          type="button"
                          className="act-all"
                          onClick={() => {
                            const allOn = MODULES.every((m) => role.permissions[m.key]?.[a.key]);
                            colAll(a.key, !allOn);
                          }}
                          title="Toggle semua modul"
                          aria-label={`Toggle ${a.label} semua`}
                        >
                          <i className="fas fa-check-double"></i>
                        </button>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {MODULES.map((m) => {
                  const allOn = ACTIONS.every((a) => role.permissions[m.key]?.[a.key]);
                  return (
                    <tr key={m.key}>
                      <th scope="row" className="mod">
                        <i className={`fas ${m.icon}`}></i>
                        <span>{m.label}</span>
                        {!readOnly && (
                          <button
                            type="button"
                            className="row-all"
                            onClick={() => rowAll(m.key, !allOn)}
                            title={allOn ? 'Matikan semua aksi' : 'Aktifkan semua aksi'}
                          >
                            <i className={`fas ${allOn ? 'fa-toggle-on' : 'fa-toggle-off'}`}></i>
                          </button>
                        )}
                      </th>
                      {ACTIONS.map((a) => {
                        const on = !!role.permissions[m.key]?.[a.key];
                        return (
                          <td key={a.key} className={a.critical ? 'crit' : ''}>
                            <label className="perm-check">
                              <input
                                type="checkbox"
                                checked={on}
                                disabled={readOnly}
                                onChange={(e) => toggle(m.key, a.key, e.target.checked)}
                                aria-label={`${m.label} ${a.label}`}
                              />
                              <span className={`dot ${on ? 'on' : 'off'} ${a.critical ? 'crit' : ''}`}></span>
                            </label>
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        <footer className="sp-modal-foot">
          <small style={{ color: 'var(--text-muted)', marginRight: 'auto' }}>
            <i className="fas fa-circle-info"></i> Perubahan langsung tersimpan & tercatat di audit log.
          </small>
          <button type="button" className="btn btn-primary btn-sm" onClick={onClose}>
            <i className="fas fa-check"></i> Selesai
          </button>
        </footer>
      </div>
    </div>
  );
};

export default RAPermissionEditor;
