import { StatusPill } from "dos-tazas-design-system";

const Row = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>{children}</div>
);

export const Tones = () => (
  <Row>
    <StatusPill tone="success" dot>Completed</StatusPill>
    <StatusPill tone="warning">Pending</StatusPill>
    <StatusPill tone="danger">Cancelled</StatusPill>
    <StatusPill tone="info">Roasting</StatusPill>
    <StatusPill tone="accent">Shipped</StatusPill>
    <StatusPill tone="emerald">Paid</StatusPill>
    <StatusPill tone="neutral">Draft</StatusPill>
  </Row>
);

export const DotAndPulse = () => (
  <Row>
    <StatusPill tone="success" dot>Online</StatusPill>
    <StatusPill tone="neutral" dot pulse>Live</StatusPill>
    <StatusPill tone="info" dot pulse>Roasting now</StatusPill>
  </Row>
);
