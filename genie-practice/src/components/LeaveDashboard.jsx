import React, { useState, useMemo } from 'react'
import './dashboard.css'

const sampleLeaves = [
  {
    id: 1,
    name: 'Alice Johnson',
    type: 'Annual Leave',
    start: '2026-09-01',
    end: '2026-09-05',
    reason: 'Family vacation',
    status: 'Pending',
  },
  {
    id: 2,
    name: 'Bob Smith',
    type: 'Sick Leave',
    start: '2026-07-12',
    end: '2026-07-14',
    reason: 'Flu',
    status: 'Approved',
  },
  {
    id: 3,
    name: 'Carol Lee',
    type: 'Maternity Leave',
    start: '2026-08-01',
    end: '2026-11-01',
    reason: 'Maternity',
    status: 'Approved',
  },
  {
    id: 4,
    name: 'David Kim',
    type: 'Unpaid Leave',
    start: '2026-06-20',
    end: '2026-06-25',
    reason: 'Personal reasons',
    status: 'Rejected',
  },
  {
    id: 5,
    name: 'Emma Davis',
    type: 'Bereavement',
    start: '2026-05-03',
    end: '2026-05-06',
    reason: 'Loss in family',
    status: 'Pending',
  },
]

function StatusBadge({ status }) {
  const cls =
    status === 'Approved' ? 'status approved' : status === 'Rejected' ? 'status rejected' : 'status pending'
  return <span className={cls}>{status}</span>
}

export default function LeaveDashboard() {
  const [leaves, setLeaves] = useState(sampleLeaves)
  const [query, setQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')

  function handleStatus(id, newStatus) {
    setLeaves((prev) => prev.map((l) => (l.id === id ? { ...l, status: newStatus } : l)))
  }

  const counts = useMemo(() => {
    const total = leaves.length
    const pending = leaves.filter((l) => l.status === 'Pending').length
    const approved = leaves.filter((l) => l.status === 'Approved').length
    const rejected = leaves.filter((l) => l.status === 'Rejected').length
    return { total, pending, approved, rejected }
  }, [leaves])

  const filtered = useMemo(() => {
    return leaves.filter((l) => {
      if (filterStatus !== 'All' && l.status !== filterStatus) return false
      const q = query.trim().toLowerCase()
      if (!q) return true
      return (
        l.name.toLowerCase().includes(q) ||
        l.type.toLowerCase().includes(q) ||
        l.reason.toLowerCase().includes(q)
      )
    })
  }, [leaves, query, filterStatus])

  return (
    <div className="dashboard-root">
      <nav className="top-nav">
        <div className="nav-left">
          <div className="brand">
            <div className="brand-title">Leave Management System</div>
            <div className="brand-sub">HR Dashboard</div>
          </div>
        </div>
        <div className="nav-right">
          <div className="user">HR Manager</div>
        </div>
      </nav>

      <header className="dashboard-header">
        <h1>Welcome back</h1>
        <p className="welcome">Overview of leave requests and quick actions.</p>
      </header>

      <section className="summary-cards">
        <div className="card total">
          <div className="card-icon">📄</div>
          <div>
            <div className="card-label">Total Requests</div>
            <div className="card-value">{counts.total}</div>
          </div>
        </div>
        <div className="card pending">
          <div className="card-icon">⏳</div>
          <div>
            <div className="card-label">Pending</div>
            <div className="card-value">{counts.pending}</div>
          </div>
        </div>
        <div className="card approved">
          <div className="card-icon">✅</div>
          <div>
            <div className="card-label">Approved</div>
            <div className="card-value">{counts.approved}</div>
          </div>
        </div>
        <div className="card rejected">
          <div className="card-icon">✖️</div>
          <div>
            <div className="card-label">Rejected</div>
            <div className="card-value">{counts.rejected}</div>
          </div>
        </div>
      </section>

      <section className="controls">
        <div className="search">
          <svg className="icon search-icon" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M21 21l-4.35-4.35"/><path fill="currentColor" d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15z"/></svg>
          <input
            placeholder="Search by name, type, or reason"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="filter">
          <label htmlFor="status">Status</label>
          <select id="status" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option>All</option>
            <option>Pending</option>
            <option>Approved</option>
            <option>Rejected</option>
          </select>
        </div>
      </section>

      <main className="dashboard-main">
        <div className="table-card">
          <table className="leave-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Leave Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Reason</th>
                <th>Status</th>
                <th className="actions-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((l) => (
                <tr key={l.id} className="table-row">
                  <td className="emp-cell">
                    <div className="emp-name">{l.name}</div>
                    <div className="emp-sub">{l.type}</div>
                  </td>
                  <td>{l.type}</td>
                  <td>{l.start}</td>
                  <td>{l.end}</td>
                  <td>{l.reason}</td>
                  <td>
                    <StatusBadge status={l.status} />
                  </td>
                  <td>
                    {l.status === 'Pending' && (
                      <div className="row-actions">
                        <button
                          className="action-btn approve"
                          onClick={() => handleStatus(l.id, 'Approved')}
                          title="Approve"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6L9 17l-5-5"/></svg>
                          <span>Approve</span>
                        </button>
                        <button
                          className="action-btn reject"
                          onClick={() => handleStatus(l.id, 'Rejected')}
                          title="Reject"
                        >
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
                          <span>Reject</span>
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}
