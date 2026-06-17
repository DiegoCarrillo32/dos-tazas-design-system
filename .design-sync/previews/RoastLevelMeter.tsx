import { RoastLevelMeter } from "dos-tazas-design-system";

const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>{children}</div>
);

export const Levels = () => (
  <Col>
    <RoastLevelMeter defaultValue="Light" />
    <RoastLevelMeter defaultValue="Medium" />
    <RoastLevelMeter defaultValue="Medium-Dark" />
    <RoastLevelMeter defaultValue="Dark" />
  </Col>
);

export const ReadOnly = () => (
  <RoastLevelMeter defaultValue="Medium-Dark" interactive={false} />
);
