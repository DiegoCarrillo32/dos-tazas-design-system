import { Stepper } from "dos-tazas-design-system";

export const RoastFlow = () => (
  <div style={{ width: 560 }}>
    <Stepper
      current={1}
      steps={[
        { label: "Green", description: "Select lot" },
        { label: "Roast", description: "Set profile" },
        { label: "Pack", description: "Bag & label" },
        { label: "Ship", description: "Dispatch" },
      ]}
    />
  </div>
);
