"use client";

import * as React from "react";
import { Plus, Search, Mail, Eye, Trash2, Settings, Download, ArrowRight, Coffee } from "lucide-react";

import { Section, Block, Stack } from "./ui";
import { Button } from "../components/Button";
import { IconButton } from "../components/IconButton";
import { Badge } from "../components/Badge";
import { StatusPill } from "../components/StatusPill";
import { Field } from "../components/Field";
import { Input } from "../components/Input";
import { Textarea } from "../components/Textarea";
import { Select } from "../components/Select";
import { Checkbox } from "../components/Checkbox";
import { RadioGroup, Radio } from "../components/Radio";
import { Switch } from "../components/Switch";
import { Avatar, AvatarGroup } from "../components/Avatar";
import { Alert } from "../components/Alert";
import { Tooltip } from "../components/Tooltip";
import { Spinner } from "../components/Spinner";
import { Skeleton } from "../components/Skeleton";
import { Progress } from "../components/Progress";
import { Divider } from "../components/Divider";

export function BasicShowcase() {
  const [loading, setLoading] = React.useState(false);
  const [progress, setProgress] = React.useState(64);

  return (
    <Section
      id="basic"
      title="Basic components"
      description="The everyday building blocks — actions, inputs, indicators and feedback atoms."
    >
      {/* Buttons */}
      <Block title="Button · variants">
        <Button variant="primary" pill>Primary</Button>
        <Button variant="accent" pill>Accent</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Delete</Button>
        <Button variant="link">Link</Button>
      </Block>

      <Block title="Button · sizes, icons & states">
        <Button size="sm" variant="outline">Small</Button>
        <Button size="md" leadingIcon={<Plus />} pill>New order</Button>
        <Button size="lg" trailingIcon={<ArrowRight />}>Continue</Button>
        <Button
          loading={loading}
          onClick={() => {
            setLoading(true);
            setTimeout(() => setLoading(false), 1600);
          }}
        >
          {loading ? "Saving…" : "Click to load"}
        </Button>
        <Button disabled>Disabled</Button>
      </Block>

      <Block title="IconButton">
        <IconButton label="Search" variant="soft"><Search /></IconButton>
        <IconButton label="Settings" variant="ghost"><Settings /></IconButton>
        <IconButton label="Add" variant="primary"><Plus /></IconButton>
        <IconButton label="Outline" variant="outline"><Download /></IconButton>
        <IconButton label="Delete" variant="destructive"><Trash2 /></IconButton>
      </Block>

      {/* Badges & status */}
      <Block title="Badge">
        <Badge variant="solid">Solid</Badge>
        <Badge variant="roast">Roast</Badge>
        <Badge variant="soft">Soft</Badge>
        <Badge variant="outline">Outline</Badge>
        <Badge variant="soft" dot>12 new</Badge>
        <Badge variant="solid"><Coffee />Espresso</Badge>
      </Block>

      <Block title="StatusPill" hint="semantic tints + dark variants">
        <StatusPill tone="success" dot>Completed</StatusPill>
        <StatusPill tone="warning">Pending</StatusPill>
        <StatusPill tone="danger">Cancelled</StatusPill>
        <StatusPill tone="info">Roasting</StatusPill>
        <StatusPill tone="accent">Shipped</StatusPill>
        <StatusPill tone="neutral" dot pulse>Live</StatusPill>
      </Block>

      {/* Inputs */}
      <Block title="Inputs & Field" className="!items-start gap-6">
        <Field label="Email" hint="We'll never share it." htmlFor="ds-email" className="w-64">
          <Input id="ds-email" type="email" placeholder="you@dostazas.cr" leadingIcon={<Mail />} />
        </Field>
        <Field label="Search" htmlFor="ds-search" className="w-64">
          <Input id="ds-search" placeholder="Search orders…" leadingIcon={<Search />} trailingIcon={<Eye />} />
        </Field>
        <Field label="Password" error="Must be at least 8 characters." htmlFor="ds-pw" className="w-64">
          <Input id="ds-pw" type="password" defaultValue="123" invalid />
        </Field>
        <Field label="Disabled" htmlFor="ds-dis" className="w-64">
          <Input id="ds-dis" placeholder="Unavailable" disabled />
        </Field>
      </Block>

      <Block title="Textarea & Select" className="!items-start gap-6">
        <Field label="Notes" htmlFor="ds-notes" className="w-72">
          <Textarea id="ds-notes" placeholder="Tasting notes…" rows={3} />
        </Field>
        <Field label="Roast profile" htmlFor="ds-roast" className="w-56">
          <Select id="ds-roast" defaultValue="medium">
            <option value="light">Light</option>
            <option value="medium">Medium</option>
            <option value="dark">Dark</option>
          </Select>
        </Field>
      </Block>

      {/* Selection controls */}
      <Block title="Checkbox · Radio · Switch" className="!items-start gap-10">
        <div className="flex flex-col gap-3">
          <Checkbox label="Decaf" description="No caffeine" defaultChecked />
          <Checkbox label="Whole bean" />
          <Checkbox label="Unavailable" disabled />
        </div>
        <RadioGroup defaultValue="250" name="bag">
          <Radio value="250" label="250 g" />
          <Radio value="500" label="500 g" description="Most popular" />
          <Radio value="1000" label="1 kg" />
        </RadioGroup>
        <div className="flex w-56 flex-col gap-4">
          <Switch defaultChecked label="Notifications" description="Order updates" />
          <Switch label="Auto-roast" />
        </div>
      </Block>

      {/* Avatars */}
      <Block title="Avatar">
        <Stack label="initials"><Avatar name="Diego Carrillo" /></Stack>
        <Stack label="presence"><Avatar name="Ana López" presence="online" /></Stack>
        <Stack label="busy"><Avatar name="Marco" presence="busy" size="lg" /></Stack>
        <Stack label="group"><AvatarGroup names={["Ana", "Beto", "Caro", "Dani", "Eva", "Fede"]} max={4} /></Stack>
      </Block>

      {/* Alerts */}
      <Block title="Alert" className="flex-col !items-stretch gap-3">
        <Alert tone="brand" title="Brand notice">Your daily roast schedule is ready to review.</Alert>
        <Alert tone="success" title="Order completed">Batch #0421 was delivered to La Central.</Alert>
        <Alert tone="warning" title="Low inventory">Only 3 kg of the Tarrazú lot remaining.</Alert>
        <Alert tone="danger" title="Payment failed" action={<Button size="sm" variant="destructive">Retry</Button>}>
          The card ending 4242 was declined.
        </Alert>
      </Block>

      {/* Tooltip + feedback atoms */}
      <Block title="Tooltip · Spinner · Skeleton · Progress · Divider" className="!items-start gap-8">
        <Stack label="hover me">
          <Tooltip content="Brewed to order ☕">
            <Button variant="outline" size="sm">Hover</Button>
          </Tooltip>
        </Stack>
        <Stack label="spinner"><Spinner /></Stack>
        <div className="flex w-48 flex-col gap-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
          <Caption>skeleton</Caption>
        </div>
        <div className="flex w-56 flex-col gap-3">
          <Progress value={progress} showLabel />
          <div className="flex gap-2">
            <Button size="sm" variant="ghost" onClick={() => setProgress((p) => Math.max(0, p - 10))}>−10</Button>
            <Button size="sm" variant="ghost" onClick={() => setProgress((p) => Math.min(100, p + 10))}>+10</Button>
          </div>
        </div>
        <div className="flex w-40 flex-col gap-3">
          <Divider label="or" />
          <Caption>divider</Caption>
        </div>
      </Block>
    </Section>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return <span className="text-xs font-medium text-expresso/45">{children}</span>;
}
