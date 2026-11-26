import Link from "next/link";
import {
  Folder,
  Globe,
  Database,
  KeyRound,
  Server,
  ExternalLink,
  Settings,
  Terminal,
  Hexagon,
  Zap,
  FileText,
  LucideIcon,
} from "lucide-react";

interface PanelTool {
  id: string;
  label: string;
  desc: string;
  href: string;
  icon: LucideIcon;
  iconColor: string;
  iconBg: string;
  comingSoon?: boolean;
}

const PRIMARY_TOOLS: PanelTool[] = [
  {
    id: "files",
    label: "File Manager",
    desc: "Kelola file & direktori hosting",
    href: "/panel/files",
    icon: Folder,
    iconColor: "text-amber-600",
    iconBg: "bg-amber-50",
  },
  {
    id: "domains",
    label: "Domain & SSL",
    desc: "Kelola domain, subdomain & HTTPS",
    href: "/panel/domains",
    icon: Globe,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
  },
  {
    id: "databases",
    label: "Database MySQL",
    desc: "Buat & kelola database dan user",
    href: "/panel/databases",
    icon: Database,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50",
  },
  {
    id: "phpmyadmin",
    label: "phpMyAdmin",
    desc: "Antarmuka grafis database MySQL",
    href: "/panel/phpmyadmin",
    icon: ExternalLink,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
  },
  {
    id: "ftp",
    label: "Akses FTP",
    desc: "Info host, port & kredensial FTP",
    href: "/panel/ftp",
    icon: KeyRound,
    iconColor: "text-slate-600",
    iconBg: "bg-slate-100",
  },
];

const RUNTIME_TOOLS: PanelTool[] = [
  {
    id: "nodejs",
    label: "Node.js",
    desc: "Kelola aplikasi, port & log Node.js",
    href: "/panel/nodejs",
    icon: Hexagon,
    iconColor: "text-emerald-600",
    iconBg: "bg-emerald-50",
  },
  {
    id: "golang",
    label: "Golang",
    desc: "Build, port & log aplikasi Go",
    href: "/panel/golang",
    icon: Zap,
    iconColor: "text-blue-600",
    iconBg: "bg-blue-50",
  },
  {
    id: "php",
    label: "Konfigurasi PHP",
    desc: "Versi PHP, limit memori & ekstensi",
    href: "/panel/php",
    icon: Settings,
    iconColor: "text-amber-600",
    iconBg: "bg-amber-50",
  },
  {
    id: "logs",
    label: "Access & Error Logs",
    desc: "Pantau log akses dan error server",
    href: "/panel/logs",
    icon: FileText,
    iconColor: "text-slate-600",
    iconBg: "bg-slate-100",
  },
  {
    id: "server",
    label: "Terminal SSH",
    desc: "Shell interaktif di /users/kd_369522",
    href: "/panel/terminal",
    icon: Terminal,
    iconColor: "text-slate-600",
    iconBg: "bg-slate-100",
    comingSoon: true,
  },
];

function ToolCard({ tool }: { tool: PanelTool }) {
  const Icon = tool.icon;
  const inner = (
    <div className="group relative flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-blue-200 hover:shadow-md">
      {tool.comingSoon && (
        <span className="absolute top-3 right-3 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
          Segera
        </span>
      )}
      <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${tool.iconBg}`}>
        <Icon className={`h-5 w-5 ${tool.iconColor}`} />
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-800">{tool.label}</p>
        <p className="mt-0.5 text-xs text-slate-400">{tool.desc}</p>
      </div>
    </div>
  );

  if (tool.comingSoon) {
    return <div className="cursor-not-allowed opacity-70">{inner}</div>;
  }
  return (
    <Link href={tool.href} className="block">
      {inner}
    </Link>
  );
}

export function PanelPrimaryToolGrid() {
  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold tracking-wide text-slate-500 uppercase">
        Alat Utama
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {PRIMARY_TOOLS.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </section>
  );
}

export function PanelRuntimeToolGrid() {
  return (
    <section>
      <h2 className="mb-3 text-sm font-semibold tracking-wide text-slate-500 uppercase">
        Runtime & Konfigurasi
      </h2>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {RUNTIME_TOOLS.map((tool) => (
          <ToolCard key={tool.id} tool={tool} />
        ))}
      </div>
    </section>
  );
}

export function PanelServerToolGrid() {
  return (
    <div className="space-y-6">
      <PanelPrimaryToolGrid />
      <PanelRuntimeToolGrid />
    </div>
  );
}
