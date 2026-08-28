import type { Metadata } from "next";
import MachineViewer from "@/components/MachineViewer";

// Temporary development surface for the 3D viewer — not linked from the site.
export const metadata: Metadata = {
  title: "Machine viewer — test",
  robots: { index: false, follow: false },
};

export default function MachineTestPage() {
  return (
    <main id="main" className="flex min-h-svh flex-col items-center justify-center gap-6 bg-bg px-5 py-12">
      <p className="mono-label text-[10px] tracking-[0.18em] text-dim">
        Double-Sided Lapping Machine — Viewer Test
      </p>

      <MachineViewer
        src="/models/double_sided_lapping_machine.glb"
        hiddenNodes={["DSL_StudioFloor", "DSL_StudioFloor_mesh", "DSL_MAT_STUDIO_BG"]}
        className="h-[68svh] w-full max-w-[900px] rounded-2xl border border-white/10"
      />
    </main>
  );
}
