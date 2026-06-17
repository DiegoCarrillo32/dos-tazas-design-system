import { Progress } from "dos-tazas-design-system";

const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 300 }}>{children}</div>
);

export const Tones = () => (
  <Col>
    <Progress value={64} showLabel />
    <Progress value={40} tone="roast" />
    <Progress value={92} tone="success" showLabel />
  </Col>
);
