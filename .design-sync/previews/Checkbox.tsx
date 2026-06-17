import { Checkbox } from "dos-tazas-design-system";

const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>{children}</div>
);

export const States = () => (
  <Col>
    <Checkbox label="Decaf" description="No caffeine" defaultChecked />
    <Checkbox label="Whole bean" />
    <Checkbox label="Subscribe to restock alerts" defaultChecked />
    <Checkbox label="Unavailable" disabled />
  </Col>
);
