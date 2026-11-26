import Link from "next/link";
import {
  FileText,
  Server,
  Activity,
  Settings,
  Globe,
  ChevronRight,
  LucideIcon,
} from "lucide-react";
import { Badge, Card, CardHeader } from "@/components/ui";

interface InfoLink {
  label: string;
  desc: string;
  href: string;
  icon: LucideIcon;
}

const INFO_LINKS: InfoLink[] = [
  {
    label: "Informasi Hosting",
    desc: "Username, direktori, paket & expiry",
    href: "/panel/account",
    icon: FileText,
  },
  {
    label: "Detail Server",
    desc: "OS, web server, versi & hardware",
    href: "/panel/php",
    icon: Server,
  },
  {
    label: "Penggunaan Resource",
    desc: "CPU, RAM, disk & bandwidth realtime",
    href: "/panel",
    icon: Activity,
  },
  {
    label: "Konfigurasi PHP",
    desc: "Versi, limit memori & ekstensi aktif",
    href: "/panel/php",
    icon: Settings,
  },
  {
    label: "Domain & SSL",
    desc: "Status HTTPS & nameserver aktif",
    href: "/panel/domains",
    icon: Globe,
  },
];

const SERVER_DETAILS: { label: string; value: string }[] = [
  { label: "Username", value: "kd_369522" },
  { label: "Domain Utama", value: "mygram.my.id" },
  { label: "Web Server", value: "OpenLiteSpeed" },
  { label: "Paket", value: "Large (2 vCore / 2 GB)" },
  { label: "PHP Default", value: "8.2" },
  { label: "OS Host", value: "Ubuntu 24.04" },
];

export function PanelServerInfo() {
  return (
    <div className="space-y-4">
      {/* Quick Links */}
      <Card>
        <CardHeader
          title="Informasi Server"
          desc="Tautan cepat ke konfigurasi dan detail akun."
          right={<Badge status="Aktif" />}
        />
        <ul className="divide-y divide-slate-100">
          {INFO_LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="flex items-center gap-3 px-5 py-3 transition hover:bg-slate-50"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                    <Icon className="h-4 w-4 text-slate-600" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-slate-800">{link.label}</p>
                    <p className="truncate text-xs text-slate-400">{link.desc}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-slate-300" />
                </Link>
              </li>
            );
          })}
        </ul>
      </Card>

      {/* Detail Summary */}
      <Card>
        <CardHeader title="Ringkasan Akun" />
        <dl className="divide-y divide-slate-100">
          {SERVER_DETAILS.map(({ label, value }) => (
            <div
              key={label}
              className="flex items-center justify-between gap-4 px-5 py-2.5 text-sm"
            >
              <dt className="text-slate-500">{label}</dt>
              <dd className="font-medium text-slate-800">{value}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </div>
  );
}
