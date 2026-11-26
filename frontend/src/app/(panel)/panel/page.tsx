import { UsageCard } from "@/components/shared/usage-card";
import { Btn, PageHeader, PanelTopbar } from "@/components/ui";
import { RefreshCw } from "lucide-react";
import { PanelServerToolGrid } from "./panel-tool-grid";
import { PanelServerInfo } from "./panel-server-info";

export default function Page() {
  return (
    <>
      <PanelTopbar crumb="Dashboard" />
      <div className="mx-auto max-w-6xl px-6 py-8">
        <PageHeader
          title="Dashboard Panel"
          desc="Pantau penggunaan resource dan akses alat pengelolaan hosting Anda."
          right={
            <>
              <Btn variant="outline">
                <RefreshCw className="h-4 w-4" /> Segarkan
              </Btn>
              <Btn href="/panel/files">Buka File Manager</Btn>
            </>
          }
        />

        {/* Resource Usage */}
        <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <UsageCard label="CPU Usage" value="0.0% / 100%" sub="2 vCore Shared Limit" percent={0} />
          <UsageCard
            label="Memory (RAM)"
            value="0 MB / 2 GB"
            sub="2048 MB Alokasi Paket"
            percent={0}
          />
          <UsageCard
            label="Penggunaan Disk"
            value="0.4 KB / 5 GB"
            sub="NVMe SSD Storage"
            percent={1}
          />
          <UsageCard
            label="Bandwidth"
            value="0 B / 100 GB"
            sub="Trafik bulanan, reset tgl 1"
            percent={0}
          />
        </div>

        {/* Tools + Server Info */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Tool Grid — kiri (2/3) */}
          <div className="space-y-6 lg:col-span-2">
            <PanelServerToolGrid />
          </div>

          {/* Server Info — kanan (1/3) */}
          <div className="lg:col-span-1">
            <PanelServerInfo />
          </div>
        </div>
      </div>
    </>
  );
}
