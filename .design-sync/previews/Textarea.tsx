import { Textarea, Field } from "dos-tazas-design-system";

const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 18, width: 320 }}>{children}</div>
);

export const Default = () => (
  <Col>
    <Field label="Tasting notes" htmlFor="t-notes" hint="What did the cup reveal?">
      <Textarea id="t-notes" rows={3} defaultValue="Bright citrus acidity, cocoa finish, medium body." />
    </Field>
  </Col>
);

export const States = () => (
  <Col>
    <Textarea rows={2} placeholder="Empty placeholder…" />
    <Textarea rows={2} defaultValue="Invalid input" invalid />
  </Col>
);
