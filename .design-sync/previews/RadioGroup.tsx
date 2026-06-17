import { RadioGroup, Radio } from "dos-tazas-design-system";

export const BagSize = () => (
  <RadioGroup defaultValue="500" name="bag">
    <Radio value="250" label="250 g" />
    <Radio value="500" label="500 g" description="Most popular" />
    <Radio value="1000" label="1 kg" description="Best value" />
  </RadioGroup>
);

export const Grind = () => (
  <RadioGroup defaultValue="whole" name="grind">
    <Radio value="whole" label="Whole bean" />
    <Radio value="filter" label="Filter grind" />
    <Radio value="espresso" label="Espresso grind" />
  </RadioGroup>
);
