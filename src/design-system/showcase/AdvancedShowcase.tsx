"use client";

import * as React from "react";
import {
  Coffee,
  Package,
  Truck,
  DollarSign,
  LayoutGrid,
  List,
  Calendar,
  Search,
  Plus,
} from "lucide-react";

import { Section, Block } from "./ui";
import { Surface, SurfaceHeader } from "../components/Surface";
import { StatCard } from "../components/StatCard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../components/Tabs";
import { Accordion } from "../components/Accordion";
import { Modal } from "../components/Modal";
import { toast } from "../components/toast";
import { DataTable, type Column } from "../components/DataTable";
import { EmptyState } from "../components/EmptyState";
import { Pagination } from "../components/Pagination";
import { Breadcrumb } from "../components/Breadcrumb";
import { Stepper } from "../components/Stepper";
import { SegmentedControl } from "../components/SegmentedControl";
import { QuantityStepper } from "../components/QuantityStepper";
import { RoastLevelMeter } from "../components/RoastLevelMeter";
import { Button } from "../components/Button";
import { StatusPill } from "../components/StatusPill";
import { Badge } from "../components/Badge";

interface Order {
  id: string;
  customer: string;
  roast: string;
  status: "completed" | "pending" | "roasting";
  total: string;
}

const orders: Order[] = [
  { id: "#0421", customer: "La Central", roast: "Tarrazú · Medium", status: "completed", total: "₡48,500" },
  { id: "#0422", customer: "Café Rojo", roast: "Geisha · Light", status: "roasting", total: "₡72,000" },
  { id: "#0423", customer: "Hotel Pacífico", roast: "Honey · Dark", status: "pending", total: "₡31,250" },
];

const orderColumns: Column<Order>[] = [
  { key: "id", header: "Order", cell: (r) => <span className="font-bold text-expresso">{r.id}</span> },
  { key: "customer", header: "Customer", cell: (r) => r.customer },
  { key: "roast", header: "Roast", cell: (r) => r.roast },
  {
    key: "status",
    header: "Status",
    cell: (r) => (
      <StatusPill tone={r.status === "completed" ? "success" : r.status === "roasting" ? "info" : "warning"}>
        {r.status}
      </StatusPill>
    ),
  },
  { key: "total", header: "Total", align: "right", cell: (r) => <span className="font-bold tabular-nums">{r.total}</span> },
];

export function AdvancedShowcase() {
  const [modalOpen, setModalOpen] = React.useState(false);
  const [page, setPage] = React.useState(3);

  return (
    <Section
      id="advanced"
      title="Advanced components"
      description="Composed patterns and brand-signature pieces that string the atoms together into real product surfaces."
    >
      {/* Surfaces */}
      <Block title="Surface · the canonical card" className="!items-stretch gap-5">
        <Surface className="flex-1 min-w-60">
          <SurfaceHeader title="Resting" description="Default card recipe" action={<Badge variant="soft">v1</Badge>} />
          <p className="mt-3 text-sm text-expresso/70">
            rounded-2xl · shadow-warm-roast/5 · border-warm-roast/10
          </p>
        </Surface>
        <Surface elevation="raised" interactive className="flex-1 min-w-60">
          <SurfaceHeader title="Raised + interactive" description="Hover to elevate" />
          <p className="mt-3 text-sm text-expresso/70">Lifts on hover for clickable cards.</p>
        </Surface>
        <Surface elevation="flat" className="flex-1 min-w-60">
          <SurfaceHeader title="Flat" description="Borderless contexts" />
          <p className="mt-3 text-sm text-expresso/70">Just a hairline border, no shadow.</p>
        </Surface>
      </Block>

      {/* Stat cards */}
      <Block title="StatCard" className="!items-stretch gap-4">
        <StatCard label="Revenue" value="₡1.2M" icon={<DollarSign />} change={12.4} changeSuffix="vs last wk" className="flex-1 min-w-52" />
        <StatCard label="Orders" value="318" icon={<Package />} change={8} className="flex-1 min-w-52" />
        <StatCard label="Avg. roast time" value="14m" icon={<Coffee />} change={-3.1} className="flex-1 min-w-52" />
        <StatCard label="Deliveries" value="92" icon={<Truck />} change={5.6} className="flex-1 min-w-52" />
      </Block>

      {/* Tabs */}
      <Block title="Tabs" className="!items-stretch">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="orders">Orders</TabsTrigger>
            <TabsTrigger value="roasting">Roasting</TabsTrigger>
          </TabsList>
          <TabsContent value="overview"><p className="text-sm text-expresso/70">Daily summary and KPIs at a glance.</p></TabsContent>
          <TabsContent value="orders"><p className="text-sm text-expresso/70">Every open and completed order.</p></TabsContent>
          <TabsContent value="roasting"><p className="text-sm text-expresso/70">Batches currently on the roaster.</p></TabsContent>
        </Tabs>
      </Block>

      {/* Accordion */}
      <Block title="Accordion" className="!items-stretch">
        <Accordion
          className="w-full"
          defaultOpen={["a"]}
          items={[
            { value: "a", title: "How are roast levels chosen?", content: "Each lot is cupped, then matched to the profile that highlights its best notes." },
            { value: "b", title: "What is the lead time?", content: "Wholesale orders roast and ship within 48 hours." },
            { value: "c", title: "Do you offer recurring orders?", content: "Yes — set a cadence and we handle the rest." },
          ]}
        />
      </Block>

      {/* Modal + Toast */}
      <Block title="Modal & Toast">
        <Button variant="primary" pill onClick={() => setModalOpen(true)}>Open modal</Button>
        <Button variant="outline" onClick={() => toast.success("Order placed", "Batch #0424 is queued.")}>Success toast</Button>
        <Button variant="outline" onClick={() => toast.error("Something broke", "Could not reach the roaster.")}>Error toast</Button>
        <Button variant="outline" onClick={() => toast.info("Heads up", "New price list is live.")}>Info toast</Button>
        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Confirm roast"
          description="This will lock the batch profile."
          footer={
            <>
              <Button variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button
                variant="primary"
                onClick={() => {
                  setModalOpen(false);
                  toast.success("Batch confirmed");
                }}
              >
                Confirm
              </Button>
            </>
          }
        >
          You&apos;re about to commit <strong>2.4 kg</strong> of Tarrazú green to a medium roast. This can&apos;t be undone once it&apos;s on the drum.
        </Modal>
      </Block>

      {/* DataTable */}
      <Block title="DataTable" className="!items-stretch">
        <DataTable
          className="w-full"
          columns={orderColumns}
          data={orders}
          rowKey={(r) => r.id}
          onRowClick={(r) => toast.message(`Order ${r.id}`, r.customer)}
        />
      </Block>

      {/* Empty state */}
      <Block title="EmptyState" className="!items-stretch">
        <EmptyState
          className="w-full"
          icon={<Search />}
          title="No orders found"
          description="Try a different filter, or create the first order for this customer."
          action={<Button variant="primary" pill leadingIcon={<Plus />}>New order</Button>}
        />
      </Block>

      {/* Navigation: breadcrumb + pagination */}
      <Block title="Breadcrumb & Pagination" className="!items-stretch flex-col gap-5">
        <Breadcrumb items={[{ label: "Dashboard", href: "#" }, { label: "Orders", href: "#" }, { label: "#0421" }]} />
        <Pagination page={page} pageCount={12} onPageChange={setPage} />
      </Block>

      {/* Stepper */}
      <Block title="Stepper" className="!items-stretch">
        <Stepper
          className="max-w-xl"
          current={1}
          steps={[
            { label: "Green", description: "Select lot" },
            { label: "Roast", description: "Set profile" },
            { label: "Pack", description: "Bag & label" },
            { label: "Ship", description: "Dispatch" },
          ]}
        />
      </Block>

      {/* Segmented + signature coffee controls */}
      <Block title="SegmentedControl & signature controls" className="!items-start gap-10">
        <div className="flex flex-col gap-2">
          <SegmentedControl
            options={[
              { value: "grid", label: "Grid", icon: <LayoutGrid /> },
              { value: "list", label: "List", icon: <List /> },
              { value: "cal", label: "Calendar", icon: <Calendar /> },
            ]}
          />
          <span className="text-xs font-medium text-expresso/45">SegmentedControl</span>
        </div>
        <div className="flex flex-col gap-2">
          <QuantityStepper defaultValue={3} unit="bags" min={1} max={20} />
          <span className="text-xs font-medium text-expresso/45">QuantityStepper</span>
        </div>
        <div className="flex flex-col gap-2">
          <RoastLevelMeter defaultValue="Medium-Dark" />
          <span className="text-xs font-medium text-expresso/45">RoastLevelMeter — brand signature</span>
        </div>
      </Block>
    </Section>
  );
}
