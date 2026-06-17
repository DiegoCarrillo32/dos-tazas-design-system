import { Divider } from "dos-tazas-design-system";

const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 280 }}>{children}</div>
);

export const Variants = () => (
  <Col>
    <Divider />
    <Divider label="or" />
    <Divider label="Roasting details" />
  </Col>
);
