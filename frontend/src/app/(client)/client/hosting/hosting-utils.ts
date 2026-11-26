import type { ClientHostingService } from "@/types";

export const CLIENT_HOSTING_NAMESERVERS: string[] = [
  "ns1.kodebitcloud.net",
  "ns2.kodebitcloud.net",
];

export const CLIENT_HOSTING_SERVICES: ClientHostingService[] = [
  {
    id: "hs-169522",
    packageName: "Large",
    domain: "mygram.my.id",
    panelUsername: "HS_169522",
    orderNo: "ORD-20261124-3D7880",
    orderedAt: "24 Nov 2026",
    expiresAt: "24 Des 2026",
    status: "Aktif",
    diskUsedLabel: "1.42 GB",
    diskLimitLabel: "10 GB NVMe",
    bandwidthLabel: "Unlimited",
    serverNode: "srv04.kodebitcloud.net",
    ipAddress: "103.145.22.88",
    docroot: "/users/HS_169522/public_html",
  },
];

export function filterClientHostingServices(
  services: ClientHostingService[],
  query: string,
): ClientHostingService[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return services;
  return services.filter(
    (item) =>
      item.packageName.toLowerCase().includes(normalized) ||
      item.domain.toLowerCase().includes(normalized) ||
      item.panelUsername.toLowerCase().includes(normalized) ||
      item.orderNo.toLowerCase().includes(normalized),
  );
}
