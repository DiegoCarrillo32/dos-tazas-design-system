import { Switch } from "dos-tazas-design-system";

const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 16, width: 280 }}>{children}</div>
);

export const States = () => (
  <Col>
    <Switch defaultChecked label="Notifications" description="Order status updates" />
    <Switch label="Auto-roast" description="Start the drum on schedule" />
    <Switch defaultChecked disabled label="Locked on" />
  </Col>
);
