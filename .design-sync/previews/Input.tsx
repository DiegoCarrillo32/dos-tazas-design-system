import { Input } from "dos-tazas-design-system";
import { Mail, Search, Eye } from "lucide-react";

const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 280 }}>{children}</div>
);

export const Variants = () => (
  <Col>
    <Input placeholder="you@dostazas.cr" type="email" leadingIcon={<Mail />} />
    <Input placeholder="Search orders…" leadingIcon={<Search />} trailingIcon={<Eye />} />
    <Input placeholder="Plain input" />
  </Col>
);

export const States = () => (
  <Col>
    <Input defaultValue="bad-value" invalid />
    <Input placeholder="Unavailable" disabled />
  </Col>
);
