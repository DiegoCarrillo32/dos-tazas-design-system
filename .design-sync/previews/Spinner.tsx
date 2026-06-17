import { Spinner } from "dos-tazas-design-system";

const Row = ({ children }: { children: React.ReactNode }) => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 28, alignItems: "center" }}>{children}</div>
);

export const Sizes = () => (
  <Row>
    <Spinner size="sm" />
    <Spinner size="md" />
    <Spinner size="lg" />
    <Spinner label="Roasting…" />
  </Row>
);
