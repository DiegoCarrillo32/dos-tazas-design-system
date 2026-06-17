import { Surface, SurfaceHeader, Badge } from "dos-tazas-design-system";

const Cell = ({ children }: { children: React.ReactNode }) => (
  <div style={{ width: 240 }}>{children}</div>
);

export const Elevations = () => (
  <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
    <Cell>
      <Surface>
        <SurfaceHeader title="Resting" description="Default card recipe" action={<Badge variant="soft">v1</Badge>} />
        <p className="mt-3 text-sm text-expresso/70">The everyday card — hairline border and a soft warm shadow.</p>
      </Surface>
    </Cell>
    <Cell>
      <Surface elevation="raised" interactive>
        <SurfaceHeader title="Raised + interactive" description="Hover to elevate" />
        <p className="mt-3 text-sm text-expresso/70">Lifts on hover for clickable cards.</p>
      </Surface>
    </Cell>
    <Cell>
      <Surface elevation="flat">
        <SurfaceHeader title="Flat" description="Borderless contexts" />
        <p className="mt-3 text-sm text-expresso/70">Just a hairline border, no shadow.</p>
      </Surface>
    </Cell>
  </div>
);
