import { QuantityStepper } from "dos-tazas-design-system";

const Row = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 24, alignItems: "center" }}>{children}</div>
);

export const Default = () => (
  <Row>
    <QuantityStepper defaultValue={3} unit="bags" min={1} max={20} />
    <QuantityStepper defaultValue={1} min={1} max={5} />
  </Row>
);
