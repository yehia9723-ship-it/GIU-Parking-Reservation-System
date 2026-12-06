// A small coloured label: pending, approved, rejected, cancelled, active, inactive
function StatusBadge({ status }) {
  return <span className={`badge badge-${status}`}>{status}</span>;
}

export default StatusBadge;
