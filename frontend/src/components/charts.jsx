import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export const PALETTE = ['#22d3ee', '#3b82f6', '#2dd4bf', '#818cf8', '#38bdf8', '#64748b'];
const axis = { stroke: '#51638a', fontSize: 11, tickLine: false, axisLine: false };

function Tip({ active, payload, label, unit = '' }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="tip">
      {label && <b>{label}</b>}
      {payload.map((p) => <div key={p.dataKey || p.name}><i style={{ background: p.color || p.payload?.fill }} />{p.name}: {typeof p.value === 'number' ? p.value.toLocaleString() : p.value}{unit}</div>)}
    </div>
  );
}

export function UsageArea({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data} margin={{ left: -18, right: 6, top: 8 }}>
        <defs>{[['cpu', '#22d3ee'], ['memory', '#3b82f6'], ['network', '#2dd4bf']].map(([k, c]) => (
          <linearGradient key={k} id={`ua-${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c} stopOpacity=".35" /><stop offset="1" stopColor={c} stopOpacity="0" /></linearGradient>))}
        </defs>
        <CartesianGrid stroke="#17274a" vertical={false} />
        <XAxis dataKey="t" {...axis} /><YAxis {...axis} unit="%" domain={[0, 100]} />
        <Tooltip content={<Tip unit="%" />} />
        <Legend iconType="circle" wrapperStyle={{ fontSize: 12, color: '#9fb0d0' }} />
        <Area type="monotone" dataKey="cpu" name="CPU" stroke="#22d3ee" strokeWidth={2} fill="url(#ua-cpu)" />
        <Area type="monotone" dataKey="memory" name="Memory" stroke="#3b82f6" strokeWidth={2} fill="url(#ua-memory)" />
        <Area type="monotone" dataKey="network" name="Network" stroke="#2dd4bf" strokeWidth={2} fill="url(#ua-network)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function LineMetric({ data, dataKey, name, color = '#22d3ee', height = 200 }) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ left: -18, right: 6, top: 8 }}>
        <CartesianGrid stroke="#17274a" vertical={false} />
        <XAxis dataKey="t" {...axis} /><YAxis {...axis} unit="%" domain={[0, 100]} />
        <Tooltip content={<Tip unit="%" />} />
        <Line type="monotone" dataKey={dataKey} name={name} stroke={color} strokeWidth={2.4} dot={false} activeDot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function CostBars({ data }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} margin={{ left: -8, right: 6, top: 8 }}>
        <CartesianGrid stroke="#17274a" vertical={false} />
        <XAxis dataKey="month" {...axis} /><YAxis {...axis} tickFormatter={(v) => '$' + v} />
        <Tooltip content={<Tip />} cursor={{ fill: '#ffffff08' }} />
        <Bar dataKey="cost" name="Cost ($)" radius={[6, 6, 0, 0]} fill="#22d3ee" />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function HBars({ data }) {
  return (
    <ResponsiveContainer width="100%" height={Math.max(180, data.length * 42)}>
      <BarChart data={data} layout="vertical" margin={{ left: 8, right: 16 }}>
        <XAxis type="number" hide /><YAxis type="category" dataKey="name" {...axis} width={70} />
        <Tooltip content={<Tip />} cursor={{ fill: '#ffffff08' }} />
        <Bar dataKey="cost" name="Cost ($)" radius={6} barSize={16}>{data.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}</Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

export function Donut({ data, valueKey = 'value', center }) {
  const total = data.reduce((s, d) => s + d[valueKey], 0);
  return (
    <div className="donut">
      <div className="donut__chart">
        <ResponsiveContainer width="100%" height={190}>
          <PieChart>
            <Pie data={data} dataKey={valueKey} nameKey="name" innerRadius={58} outerRadius={82} paddingAngle={3} stroke="none">
              {data.map((_, i) => <Cell key={i} fill={PALETTE[i % PALETTE.length]} />)}
            </Pie>
            <Tooltip content={<Tip />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="donut__center"><b>{center ?? total}</b></div>
      </div>
      <ul className="donut__legend">
        {data.map((d, i) => <li key={d.name}><i style={{ background: PALETTE[i % PALETTE.length] }} />{d.name}<span>{Math.round((d[valueKey] / total) * 100)}%</span></li>)}
      </ul>
    </div>
  );
}
