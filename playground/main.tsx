import * as React from "react";
import { createRoot } from "react-dom/client";
import { Bot, Code2, Hammer, ShieldCheck } from "lucide-react";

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
  HardwareHero,
  HardwareModal,
  HardwareStatCard,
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

function App() {
  const [filter, setFilter] = React.useState("humanoid");
  const [modalOpen, setModalOpen] = React.useState(false);

  return (
    <main className="min-h-screen bg-white px-4 py-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <HardwareHero
          badge={
            <HardwareBadge variant="yellow">
              <Hammer className="h-3.5 w-3.5" />
              Hackbanana UI
            </HardwareBadge>
          }
          title="Hackbanana UI."
          subtitle="A shadcn/ui-based theme and registry with cards, filters, tables, modals, and hardware-inspired product blocks."
          actions={
            <HardwareCtaRow
              actions={[
                { label: "Fund Hardware" },
                { label: "Join Beta", variant: "secondary" },
                { label: "How it works", variant: "quiet" },
              ]}
            />
          }
          meta="Open Source Business"
        />

        <HardwareStatCard
          className="max-w-sm"
          label="Robots"
          value="18"
          helper="7 open-source profiles and 12 compute/power notes in one compact metric."
          icon={Bot}
        />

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

        <HardwareCard variant="panel">
          <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <HardwareCardEyebrow>modal</HardwareCardEyebrow>
              <HardwareCardTitle className="mt-2">Submit project modal</HardwareCardTitle>
              <HardwareCardDescription className="mt-3">
                A compact Hackbanana modal shell for founder, funding, and project-intake flows.
              </HardwareCardDescription>
            </div>
            <HardwareButton type="button" onClick={() => setModalOpen(true)}>
              Open Modal
            </HardwareButton>
          </div>
        </HardwareCard>

        <HardwareFeatureGrid
          label={
            <>
              <ShieldCheck className="h-3.5 w-3.5" />
              Block example
            </>
          }
          title="From capital to real hardware"
          body="A focused section block for funding, proving, and publishing real hardware work without repeating the same card pattern."
          features={[
            {
              eyebrow: "01 / workflow",
              title: "Fund, prove, publish",
              body: "Use clear CTAs, proof-heavy panels, public milestones, and reusable profile blocks for serious hardware projects.",
              icon: Hammer,
            },
          ]}
        />

        <HardwareActionBar>
          <HardwareButton>Primary</HardwareButton>
          <HardwareButton variant="secondary">Secondary</HardwareButton>
          <HardwareButton variant="dark">Dark</HardwareButton>
          <HardwareButton variant="quiet">Quiet Link</HardwareButton>
          <HardwareButton shape="sharp" variant="primary">
            Sharp
          </HardwareButton>
        </HardwareActionBar>

        <HardwareModal
          open={modalOpen}
          onOpenChange={setModalOpen}
          eyebrow="submit project"
          title="Bring a hardware build into Hackbanana"
          description="A reusable modal pattern for project intake, founder pitch forms, and funding requests."
          visual={
            <div className="space-y-3">
              <div className="flex h-16 w-16 items-center justify-center rounded-[8px] border border-black bg-[var(--hb-yellow)] shadow-[var(--hb-shadow-hard)]">
                <ShieldCheck className="h-7 w-7" />
              </div>
              <p className="text-[10px] font-black uppercase tracking-[0.18em] text-black/55">Public proof trail</p>
              <div className="grid gap-2">
                {["Milestones", "Receipts", "Builder approval"].map((item) => (
                  <div key={item} className="border border-black bg-[var(--hb-paper-muted)] px-3 py-2 text-xs font-black">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          }
          footer={
            <>
              <HardwareButton type="button" variant="secondary" onClick={() => setModalOpen(false)}>
                Close
              </HardwareButton>
              <HardwareButton type="button" onClick={() => setModalOpen(false)}>
                Submit Project
              </HardwareButton>
            </>
          }
        >
          <div className="grid gap-3">
            <label className="grid gap-1.5">
              <span className="text-[10px] font-black uppercase tracking-[0.18em] text-black/55">Project name</span>
              <input
                className="h-12 rounded-[12px] border-2 border-black/15 bg-white px-4 text-sm font-bold outline-none focus:border-black focus:ring-4 focus:ring-[var(--hb-yellow)]/35"
                placeholder="OpenArm, CNC cell, robot kit..."
              />
            </label>
            <label className="grid gap-1.5">
              <span className="text-[10px] font-black uppercase tracking-[0.18em] text-black/55">What are you building?</span>
              <textarea
                className="min-h-24 resize-none rounded-[12px] border-2 border-black/15 bg-white px-4 py-3 text-sm font-bold leading-6 outline-none focus:border-black focus:ring-4 focus:ring-[var(--hb-yellow)]/35"
                placeholder="Describe the physical build, prototype, or milestone."
              />
            </label>
          </div>
        </HardwareModal>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root") as HTMLElement).render(<App />);
