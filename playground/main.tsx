import * as React from "react";
import { createRoot } from "react-dom/client";
import { Bot, Code2, Cpu, Hammer, ShieldCheck, Zap } from "lucide-react";

import "../src/styles/theme.css";
import {
  HardwareBadge,
  HardwareActionBar,
  HardwareButton,
  HardwareCard,
  HardwareCardDescription,
  HardwareCardEyebrow,
  HardwareCardTitle,
  HardwareCtaRow,
  HardwareDataTable,
  HardwareDetailList,
  HardwareFeatureGrid,
  HardwareStatCard,
  HardwareStatGrid,
  RoboMapCard,
  RoboMapFilterBar,
  type HardwareDataTableColumn,
} from "../src";

type RobotRow = {
  name: string;
  category: string;
  status: string;
  price: string;
};

const robotRows: RobotRow[] = [
  { name: "Unitree G1", category: "Humanoid", status: "Commercial", price: "$16k" },
  { name: "LeRobot", category: "Open robotics", status: "Open Source", price: "Kit" },
  { name: "OpenArm", category: "Robot arm", status: "Open Source", price: "Research" },
];

const robotColumns: HardwareDataTableColumn<RobotRow>[] = [
  { id: "name", header: "Robot", cell: (row) => <span className="font-black text-black">{row.name}</span> },
  { id: "category", header: "Category", cell: (row) => row.category },
  {
    id: "status",
    header: "Status",
    cell: (row) => (
      <HardwareBadge variant={row.status === "Open Source" ? "white" : "dark"} size="sm">
        {row.status}
      </HardwareBadge>
    ),
  },
  { id: "price", header: "Price", cell: (row) => row.price, align: "right", className: "font-mono font-black" },
];

const cardExamples = [
  {
    eyebrow: "01 / card",
    title: "Default Card",
    body: "General surface for compact product, funding, and status content.",
    variant: "default" as const,
    shape: "rounded" as const,
  },
  {
    eyebrow: "02 / card",
    title: "Panel Card",
    body: "Heavy RoboMap-style shell with thicker border and hard black offset shadow.",
    variant: "panel" as const,
    shape: "sharp" as const,
  },
  {
    eyebrow: "03 / card",
    title: "Detail Card",
    body: "Small technical detail surface for specs, proof rows, notes, and metadata.",
    variant: "detail" as const,
    shape: "square" as const,
  },
];

function App() {
  const [filter, setFilter] = React.useState("humanoid");

  return (
    <main className="min-h-screen bg-white px-4 py-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <section className="hb-hero-gradient rounded-[8px] border border-black p-6 shadow-[var(--hb-shadow-card)]">
          <HardwareBadge variant="yellow">
            <Hammer className="h-3.5 w-3.5" />
            Hackbanana UI
          </HardwareBadge>
          <h1 className="mt-5 max-w-3xl text-4xl font-black leading-none tracking-tight text-black md:text-6xl">
            Hackbanana UI.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-black/68 md:text-base">
            A shadcn/ui-based theme and registry with tokens, cards, filters, tables, and hardware-inspired product blocks.
          </p>
          <HardwareCtaRow
            className="mt-6"
            actions={[
              { label: "Fund Hardware" },
              { label: "Join Beta", variant: "secondary" },
              { label: "How it works", variant: "quiet" },
            ]}
          />
        </section>

        <HardwareStatGrid>
          <HardwareStatCard label="Robots" value="18" helper="Editorial and imported profile records." icon={Bot} />
          <HardwareStatCard label="Open Source" value="7" helper="Projects with public code or build assets." icon={Code2} />
          <HardwareStatCard label="Compute" value="12" helper="Profiles with compute or power notes." icon={Cpu} />
          <HardwareStatCard label="Funding" value="$42k" helper="Example hardware pool metric." icon={Zap} />
        </HardwareStatGrid>

        <section className="grid gap-4 md:grid-cols-3">
          {cardExamples.map((item) => (
            <HardwareCard key={item.title} variant={item.variant} shape={item.shape}>
              <HardwareCardEyebrow>{item.eyebrow}</HardwareCardEyebrow>
              <HardwareCardTitle className="mt-2">{item.title}</HardwareCardTitle>
              <HardwareCardDescription className="mt-3">
                {item.body}
              </HardwareCardDescription>
              <div className="mt-5 flex flex-wrap gap-2">
                <HardwareBadge variant="white">Open Source</HardwareBadge>
                <HardwareBadge variant="yellow">DAO</HardwareBadge>
              </div>
            </HardwareCard>
          ))}
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          <HardwareCard>
            <HardwareCardEyebrow>buttons</HardwareCardEyebrow>
            <HardwareCardTitle className="mt-2">Action Buttons</HardwareCardTitle>
            <HardwareCardDescription className="mt-3">
              Rounded defaults for landing pages, plus sharp RoboMap profile actions.
            </HardwareCardDescription>
            <HardwareActionBar className="mt-5">
              <HardwareButton>Fund Hardware</HardwareButton>
              <HardwareButton variant="secondary">Join Beta</HardwareButton>
              <HardwareButton shape="sharp" size="profile" variant="profile">
                Website
              </HardwareButton>
              <HardwareButton shape="sharp" size="profile" variant="commerce">
                Buy / quote
              </HardwareButton>
            </HardwareActionBar>
          </HardwareCard>

          <HardwareCard>
            <HardwareCardEyebrow>badges</HardwareCardEyebrow>
            <HardwareCardTitle className="mt-2">Labels & Chips</HardwareCardTitle>
            <HardwareCardDescription className="mt-3">
              Compact status tags for robot cards, filters, specs, and profile metadata.
            </HardwareCardDescription>
            <div className="mt-5 flex flex-wrap gap-2">
              <HardwareBadge variant="yellow">DAO</HardwareBadge>
              <HardwareBadge variant="white">Open Source</HardwareBadge>
              <HardwareBadge variant="dark">Commercial</HardwareBadge>
              <HardwareBadge variant="muted">Prototype</HardwareBadge>
              <HardwareBadge variant="outline">Imported JSON</HardwareBadge>
            </div>
          </HardwareCard>
        </section>

        <HardwareFeatureGrid
          label={
            <>
              <ShieldCheck className="h-3.5 w-3.5" />
              Block example
            </>
          }
          title="From capital to real hardware"
          body="A ready-made section block, similar in spirit to shadcn blocks, but themed for robotics and hardware workflows."
          features={[
            {
              eyebrow: "01 / fund",
              title: "Raise",
              body: "Use clear CTAs, proof-heavy panels, and hard-edged cards for serious hardware projects.",
              icon: Hammer,
            },
            {
              eyebrow: "02 / build",
              title: "Track",
              body: "Expose milestones, receipts, status, and public progress with dense UI components.",
              icon: Bot,
            },
            {
              eyebrow: "03 / ship",
              title: "Publish",
              body: "Turn project data into reusable cards, lists, filters, and profile blocks.",
              icon: Code2,
            },
          ]}
        />

        <section className="space-y-4">
          <RoboMapFilterBar
            value={filter}
            onValueChange={setFilter}
            options={[
              { value: "all", label: "All", count: 18, icon: Bot },
              { value: "open_source", label: "Open Source", count: 7, icon: Code2 },
              { value: "humanoid", label: "Humanoid", count: 11, icon: Bot },
            ]}
          />
          <div className="grid gap-4 md:grid-cols-2">
            <RoboMapCard
              robot={{
                slug: "lerobot",
                name: "LeRobot",
                creator: "Vector Wangel",
                category: "Robotics",
                description: "Low-cost open-source dual-arm robot built for embodied AI, teleoperation, and experiments.",
                imageUrl: "/assets/robo-scetch/lerobot.webp",
                stage: "Builder kit",
                badges: ["Open Source", "LeRobot", "Education"],
                highlights: ["Dual-arm platform", "Teleoperation workflow"],
                isOpenSource: true,
                priceTag: "Kit",
              }}
            />
            <HardwareDataTable
              title="Robot records"
              description="Table primitive with title, toolbar, alignment, footer, and density controls."
              toolbar={
                <>
                  <HardwareButton size="sm" shape="sharp" variant="profile">
                    Export
                  </HardwareButton>
                  <HardwareButton size="sm" shape="sharp" variant="dark">
                    Add Robot
                  </HardwareButton>
                </>
              }
              footer={<div className="text-xs font-bold text-black/58">Showing 3 example records.</div>}
              columns={robotColumns}
              rows={robotRows}
              getRowKey={(row) => row.name}
              density="compact"
            />
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-[0.9fr_1.1fr]">
          <HardwareCard variant="panel" shape="sharp">
            <HardwareCardEyebrow>profile shell</HardwareCardEyebrow>
            <HardwareCardTitle className="mt-2">RoboMap detail language</HardwareCardTitle>
            <HardwareCardDescription className="mt-3">
              Square panels, hard shadows, compact labels, and non-rounded profile actions pulled from the RoboMap page.
            </HardwareCardDescription>
            <div className="mt-5 flex flex-wrap gap-2">
              <HardwareButton shape="sharp" size="profile" variant="primary">
                Project page
              </HardwareButton>
              <HardwareButton shape="sharp" size="profile" variant="profile">
                Website
              </HardwareButton>
              <HardwareButton shape="sharp" size="profile" variant="commerce">
                Buy / quote
              </HardwareButton>
            </div>
          </HardwareCard>
          <HardwareDetailList
            items={[
              { label: "Robot type", value: "Humanoid research platform" },
              { label: "Availability", value: "Commercial / inquiry" },
              { label: "Sensors", value: "Depth, LiDAR, IMU, audio" },
              { label: "Disclosure", value: "Editorial spotlight, not an official affiliation." },
            ]}
          />
        </section>

        <HardwareActionBar>
          <HardwareButton>Primary</HardwareButton>
          <HardwareButton variant="secondary">Secondary</HardwareButton>
          <HardwareButton variant="dark">Dark</HardwareButton>
          <HardwareButton variant="quiet">Quiet Link</HardwareButton>
          <HardwareButton shape="sharp" variant="primary">
            Sharp
          </HardwareButton>
        </HardwareActionBar>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root") as HTMLElement).render(<App />);
