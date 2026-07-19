import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Clock, CheckCircle, XCircle, AlertCircle, Users, TrendingUp } from 'lucide-react';

const GREEN = '#059669';
const RED = '#dc2626';
const AMBER = '#d97706';
const BLUE = '#2563eb';
const NAVY = '#1e3a5f';

// ── Mock Data ──
const STAFF = [
  { id: 1,  name: 'Sarah Johnson',    role: 'Senior Carer',    shift: '07:00–15:00', expected: '07:00', clockedIn: '06:58', clockedOut: null,    status: 'on-shift',  hours: 7.5 },
  { id: 2,  name: 'James Patel',      role: 'Care Assistant',  shift: '07:00–15:00', expected: '07:00', clockedIn: '07:14', clockedOut: null,    status: 'late',      hours: 7.5 },
  { id: 3,  name: 'Emma Williams',    role: 'Nurse',           shift: '07:00–19:00', expected: '07:00', clockedIn: '06:55', clockedOut: null,    status: 'on-shift',  hours: 12  },
  { id: 4,  name: 'Mohammed Ali',     role: 'Care Assistant',  shift: '07:00–15:00', expected: '07:00', clockedIn: null,    clockedOut: null,    status: 'absent',    hours: 7.5 },
  { id: 5,  name: 'Lucy Chen',        role: 'Senior Carer',    shift: '15:00–23:00', expected: '15:00', clockedIn: null,    clockedOut: null,    status: 'upcoming',  hours: 8   },
  { id: 6,  name: 'David Brown',      role: 'Care Assistant',  shift: '15:00–23:00', expected: '15:00', clockedIn: null,    clockedOut: null,    status: 'upcoming',  hours: 8   },
  { id: 7,  name: 'Priya Sharma',     role: 'Nurse',           shift: '19:00–07:00', expected: '19:00', clockedIn: null,    clockedOut: null,    status: 'upcoming',  hours: 12  },
  { id: 8,  name: 'Tom Wilson',       role: 'Care Assistant',  shift: '07:00–15:00', expected: '07:00', clockedIn: '07:02', clockedOut: '15:05', status: 'completed', hours: 7.5 },
  { id: 9,  name: 'Aisha Okafor',     role: 'Senior Carer',    shift: '07:00–15:00', expected: '07:00', clockedIn: '07:00', clockedOut: '15:00', status: 'completed', hours: 7.5 },
  { id: 10, name: 'Ryan Murphy',      role: 'Care Assistant',  shift: '15:00–23:00', expected: '15:00', clockedIn: null,    clockedOut: null,    status: 'upcoming',  hours: 8   },
  { id: 11, name: 'Fatima Hassan',    role: 'Nurse',           shift: '07:00–19:00', expected: '07:00', clockedIn: '07:01', clockedOut: null,    status: 'on-shift',  hours: 12  },
  { id: 12, name: 'George Thompson',  role: 'Care Assistant',  shift: '07:00–15:00', expected: '07:00', clockedIn: null,    clockedOut: null,    status: 'absent',    hours: 7.5 },
];

const HOURLY = [
  { hour: '06:00', staff: 2 }, { hour: '07:00', staff: 8 },
  { hour: '08:00', staff: 8 }, { hour: '09:00', staff: 8 },
  { hour: '10:00', staff: 6 }, { hour: '11:00', staff: 6 },
  { hour: '12:00', staff: 6 }, { hour: '13:00', staff: 6 },
  { hour: '14:00', staff: 6 }, { hour: '15:00', staff: 10 },
  { hour: '16:00', staff: 10 },{ hour: '17:00', staff: 8 },
  { hour: '18:00', staff: 6 }, { hour: '19:00', staff: 5 },
  { hour: '20:00', staff: 4 }, { hour: '21:00', staff: 4 },
  { hour: '22:00', staff: 3 }, { hour: '23:00', staff: 2 },
];

// ── Status Badge ──
function StatusBadge({ status }) {
  const config = {
    'on-shift':  { label: 'On Shift',   color: GREEN, bg: '#dcfce7' },
    'late':      { label: 'Late',       color: AMBER, bg: '#fef9c3' },
    'absent':    { label: 'Absent',     color: RED,   bg: '#fee2e2' },
    'upcoming':  { label: 'Upcoming',   color: BLUE,  bg: '#dbeafe' },
    'completed': { label: 'Completed',  color: '#6b7280', bg: '#f3f4f6' },
  };
  const c = config[status];
  return (
    <span style={{ background: c.bg, color: c.color, fontSize: 11, fontWeight: 600, padding: '3px 10px', borderRadius: 20 }}>
      {c.label}
    </span>
  );
}

// ── KPI Card ──
function KPICard({ icon, label, value, sub, color }) {
  return (
    <div style={{ background: '#fff', border: '1px solid #e2e6f0', borderRadius: 12, padding: '18px 20px', flex: 1, minWidth: 140, display: 'flex', gap: 14, alignItems: 'center' }}>
      <div style={{ width: 44, height: 44, borderRadius: 10, background: color + '15', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        {icon}
      </div>
      <div>
        <div style={{ fontSize: 11, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>{label}</div>
        <div style={{ fontSize: 22, fontWeight: 700, color, lineHeight: 1 }}>{value}</div>
        {sub && <div style={{ fontSize: 11, color: '#9ca3af', marginTop: 3 }}>{sub}</div>}
      </div>
    </div>
  );
}

// ── Main App ──
export default function App() {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [time, setTime] = useState(new Date());

  // Live clock
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Stats
  const onShift    = STAFF.filter(s => s.status === 'on-shift').length;
  const late       = STAFF.filter(s => s.status === 'late').length;
  const absent     = STAFF.filter(s => s.status === 'absent').length;
  const upcoming   = STAFF.filter(s => s.status === 'upcoming').length;
  const completed  = STAFF.filter(s => s.status === 'completed').length;
  const attendance = Math.round(((onShift + late + completed) / (onShift + late + absent + completed)) * 100);

  // Filter + search
  const filtered = STAFF
    .filter(s => filter === 'all' || s.status === filter)
    .filter(s => s.name.toLowerCase().includes(search.toLowerCase()) || s.role.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', background: '#f4f6fb', minHeight: '100vh' }}>

      {/* Header */}
      <div style={{ background: NAVY, padding: '0 28px', height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 34, height: 34, borderRadius: 8, background: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Clock size={18} color="#fff" />
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: '#fff' }}>CarePoint365 — Time & Attendance</div>
            <div style={{ fontSize: 10, color: '#94a3b8' }}>Sunrise Care Home · Live Monitor</div>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 22, fontWeight: 700, color: '#fff', fontFamily: 'monospace' }}>
            {time.toLocaleTimeString('en-GB')}
          </div>
          <div style={{ fontSize: 11, color: '#94a3b8' }}>
            {time.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
        </div>
      </div>

      <div style={{ padding: 24 }}>

        {/* KPI Row */}
        <div style={{ display: 'flex', gap: 14, marginBottom: 20, flexWrap: 'wrap' }}>
          <KPICard icon={<CheckCircle size={20} color={GREEN} />} label="On Shift" value={onShift} sub="currently working" color={GREEN} />
          <KPICard icon={<AlertCircle size={20} color={AMBER} />} label="Late" value={late} sub="clocked in late" color={AMBER} />
          <KPICard icon={<XCircle size={20} color={RED} />} label="Absent" value={absent} sub="not clocked in" color={RED} />
          <KPICard icon={<Users size={20} color={BLUE} />} label="Upcoming" value={upcoming} sub="next shift" color={BLUE} />
          <KPICard icon={<CheckCircle size={20} color="#6b7280" />} label="Completed" value={completed} sub="shift finished" color="#6b7280" />
          <KPICard icon={<TrendingUp size={20} color={NAVY} />} label="Attendance Rate" value={`${attendance}%`} sub="today so far" color={NAVY} />
        </div>

        {/* Staffing chart */}
        <div style={{ background: '#fff', border: '1px solid #e2e6f0', borderRadius: 12, padding: 20, marginBottom: 16 }}>
          <div style={{ fontWeight: 600, marginBottom: 4 }}>Staff on Duty by Hour</div>
          <div style={{ fontSize: 11, color: '#9ca3af', marginBottom: 16 }}>Today's staffing levels across all shifts</div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={HOURLY}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="hour" tick={{ fontSize: 10 }} interval={1} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip formatter={v => [`${v} staff`, 'On Duty']} />
              <Bar dataKey="staff" radius={[3, 3, 0, 0]}>
                {HOURLY.map((entry, i) => (
                  <Cell key={i} fill={entry.staff >= 6 ? GREEN : entry.staff >= 4 ? AMBER : RED} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Filter + Search */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Search staff..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{ padding: '9px 14px', border: '1px solid #e2e6f0', borderRadius: 8, fontSize: 13, width: 200, outline: 'none', background: '#fff' }}
          />
          {['all', 'on-shift', 'late', 'absent', 'upcoming', 'completed'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              padding: '8px 14px', borderRadius: 20, border: '1px solid',
              borderColor: filter === f ? BLUE : '#e2e6f0',
              background: filter === f ? BLUE : '#fff',
              color: filter === f ? '#fff' : '#6b7280',
              fontSize: 12, cursor: 'pointer', fontWeight: filter === f ? 600 : 400,
              textTransform: 'capitalize'
            }}>
              {f === 'all' ? 'All Staff' : f.replace('-', ' ')}
            </button>
          ))}
          <span style={{ marginLeft: 'auto', fontSize: 12, color: '#9ca3af' }}>{filtered.length} staff shown</span>
        </div>

        {/* Staff Table */}
        <div style={{ background: '#fff', border: '1px solid #e2e6f0', borderRadius: 12, padding: 20 }}>
          <div style={{ fontWeight: 600, marginBottom: 16 }}>Staff Attendance Log</div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '2px solid #e2e6f0' }}>
                {['Name', 'Role', 'Shift', 'Expected', 'Clocked In', 'Clocked Out', 'Status'].map(h => (
                  <th key={h} style={{ textAlign: 'left', padding: '8px 12px', fontSize: 11, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id} style={{ borderBottom: '1px solid #f0f2f8' }}>
                  <td style={{ padding: '12px 12px', fontWeight: 600 }}>{s.name}</td>
                  <td style={{ padding: '12px 12px', color: '#6b7280' }}>{s.role}</td>
                  <td style={{ padding: '12px 12px' }}>{s.shift}</td>
                  <td style={{ padding: '12px 12px', color: '#6b7280' }}>{s.expected}</td>
                  <td style={{ padding: '12px 12px', color: s.clockedIn ? (s.status === 'late' ? AMBER : GREEN) : '#9ca3af', fontWeight: s.clockedIn ? 600 : 400 }}>
                    {s.clockedIn || '—'}
                    {s.status === 'late' && s.clockedIn && <span style={{ fontSize: 10, marginLeft: 6, color: AMBER }}>▲ late</span>}
                  </td>
                  <td style={{ padding: '12px 12px', color: s.clockedOut ? '#6b7280' : '#9ca3af' }}>
                    {s.clockedOut || '—'}
                  </td>
                  <td style={{ padding: '12px 12px' }}>
                    <StatusBadge status={s.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}