import { Accordion } from "dos-tazas-design-system";

export const FAQ = () => (
  <div style={{ width: 460 }}>
    <Accordion
      defaultOpen={["a"]}
      items={[
        { value: "a", title: "How are roast levels chosen?", content: "Each lot is cupped, then matched to the profile that highlights its best notes." },
        { value: "b", title: "What is the lead time?", content: "Wholesale orders roast and ship within 48 hours." },
        { value: "c", title: "Do you offer recurring orders?", content: "Yes — set a cadence and we handle the rest." },
      ]}
    />
  </div>
);
