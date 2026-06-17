import { Field, Input } from "dos-tazas-design-system";
import { Mail } from "lucide-react";

const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 18, width: 300 }}>{children}</div>
);

export const States = () => (
  <Col>
    <Field label="Email" hint="We'll never share it." htmlFor="f-email" required>
      <Input id="f-email" type="email" placeholder="you@dostazas.cr" leadingIcon={<Mail />} />
    </Field>
    <Field label="Password" error="Must be at least 8 characters." htmlFor="f-pw">
      <Input id="f-pw" type="password" defaultValue="123" invalid />
    </Field>
  </Col>
);
