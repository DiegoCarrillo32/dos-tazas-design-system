import { Select, Field } from "dos-tazas-design-system";

const Col = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 18, width: 240 }}>{children}</div>
);

export const Default = () => (
  <Col>
    <Field label="Roast profile" htmlFor="s-roast">
      <Select id="s-roast" defaultValue="medium">
        <option value="light">Light</option>
        <option value="medium">Medium</option>
        <option value="dark">Dark</option>
      </Select>
    </Field>
  </Col>
);

export const States = () => (
  <Col>
    <Select defaultValue="x" invalid>
      <option value="x">Invalid selection</option>
      <option value="y">Another</option>
    </Select>
    <Select defaultValue="z" disabled>
      <option value="z">Disabled</option>
    </Select>
  </Col>
);
