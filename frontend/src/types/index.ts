// Tipe data API — disusun mengikuti skema DB yang kita desain.
// Backend Go nanti harus mengembalikan bentuk yang sama.

export type Role = "admin" | "client";

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  status: "active" | "suspended";
  createdAt: string;
}

export interface Product {
  id: number;
  type: "shared_hosting" | "vps_rdp";
  name: string; // "Bronze", "Silver", "Large", "VPS Medium"...
  specs: { vcore?: number; ramMb?: number; diskMb?: number; bwGb?: number };
  priceMonthly: number;
  isActive: boolean;
}

export interface AdminSharedHostingPackage {
  id: number;
  code: string;
  name: string;
  priceMonthly: number;
  annualDiscountPercent: number;
  diskGb: number;
  bandwidth: "10 GB" | "50 GB" | "100 GB" | "250 GB" | "Unlimited";
  domains: number;
  emailAccounts: number;
  databases: number;
  phpVersion: "7.4" | "8.1" | "8.2" | "8.3";
  isActive: boolean;
  accountCount: number;
  isPopular: boolean;
  description: string;
}

export type AdminVpsBandwidth = "100 Mbps" | "200 Mbps" | "1 Gbps" | "2.5 Gbps";
export type AdminVpsOperatingSystem =
  | "Windows Server 2022 Datacenter"
  | "Windows Server 2019 Datacenter"
  | "Windows 11 Pro Enterprise"
  | "Windows 10 Pro 64-bit";
export type AdminVpsLocation = "Jakarta, ID" | "Singapore, SG" | "Surabaya, ID";
export type AdminVpsIpAllocation = "ipv4-dedicated" | "ipv4-shared";

export interface AdminVpsPackage {
  id: number;
  code: string;
  name: string;
  priceMonthly: number;
  vcpu: number;
  ramGb: number;
  storageGb: number;
  bandwidth: AdminVpsBandwidth;
  operatingSystem: AdminVpsOperatingSystem;
  location: AdminVpsLocation;
  publicIpAllocation: AdminVpsIpAllocation;
  slotLimit: number;
  activeVpsCount: number;
  isActive: boolean;
  isPopular: boolean;
  catalogBadge: string;
  customerNote: string;
}

export interface AdminVpsDashboardData {
  packages: AdminVpsPackage[];
  pendingActivationCount: number;
}

export type VoucherDiscountType = "percent" | "fixed";
export type VoucherScope = "all" | "shared_hosting" | "vps_rdp";
export type VoucherStatus = "active" | "exhausted" | "expired" | "inactive";

export type AdminCustomerStatus = "active" | "suspended";

export interface AdminCustomerHostingService {
  domain: string;
  packageName: string;
  monthlyPrice: number;
  serverName?: string;
  renewsAt?: string;
}

export interface AdminCustomerVpsOrder {
  orderCode: string;
  packageName: string;
  total: number;
  status: "active" | "pending";
  osName?: string;
  ipAddress?: string;
}

export interface AdminCustomer {
  id: number;
  name: string;
  email: string;
  phone: string;
  joinedAt: string;
  status: AdminCustomerStatus;
  hostingServices: AdminCustomerHostingService[];
  vpsOrders: AdminCustomerVpsOrder[];
}

export type AdminHostingAccountStatus = "active" | "suspended" | "expired";
export type AdminHostingPackageTier = "Starter" | "Bisnis" | "Pro";

export interface AdminHostingAccount {
  id: number;
  domain: string;
  username: string;
  password: string;
  customerId: number;
  customerName: string;
  packageName: AdminHostingPackageTier;
  diskUsedGb: number;
  bandwidthUsedGb: number;
  startedAt: string;
  dueAt: string;
  isActive: boolean;
}

export type AdminVpsOrderStatus = "pending" | "active" | "cancelled";

export interface AdminVpsOrder {
  id: number;
  orderCode: string;
  customerName: string;
  customerEmail: string;
  packageName: string;
  specs: string;
  total: number;
  orderedAt: string;
  isPaid: boolean;
  status: AdminVpsOrderStatus;
  ipAddress?: string;
  rdpPort?: number;
  windowsUsername?: string;
  windowsPassword?: string;
  serverNode?: string;
  activatedAt?: string;
  dueAt?: string;
  cancellationReason?: string;
}

export interface AdminVoucher {
  id: number;
  code: string;
  discountType: VoucherDiscountType;
  discountValue: number;
  scope: VoucherScope;
  minOrder: number;
  usageLimit: number;
  usedCount: number;
  expiresAt: string;
  isActive: boolean;
}

export interface Order {
  id: number;
  orderNo: string; // "ORD-20261124-3D7880"
  userId: number;
  productId: number;
  domain: string;
  periodMonths: number;
  status: "pending" | "paid" | "provisioning" | "active" | "expired" | "cancelled";
  expiresAt?: string;
  createdAt: string;
}

export interface Service {
  id: number;
  orderId: number;
  userId: number;
  type: Product["type"];
  panelUsername: string; // "kd_369522"
  domain: string;
  docroot: string; // "/users/kd_369522/public_html"
  status: "active" | "suspended" | "expired";
  expiresAt: string;
}

export interface ProvisioningLog {
  id: number;
  serviceId: number;
  step: string;
  status: "ok" | "failed" | "running";
  message: string;
  createdAt: string;
}

export interface AuditLog {
  id: number;
  actorId: number;
  action: string;
  target: string;
  ip: string;
  createdAt: string;
}

export interface AdminDashboardMetric {
  id: string;
  label: string;
  value: string;
  change: string;
  comparison: string;
  changeDirection: "up" | "down" | "steady";
}

export interface AdminRevenuePoint {
  month: string;
  revenue: number;
}

export interface AdminDashboardOrder {
  orderNo: string;
  customerName: string;
  productName: string;
  amount: number;
  status: Order["status"];
  createdAt: string;
}

export interface AdminServiceHealthItem {
  name: string;
  status: "normal" | "warning" | "critical";
  detail: string;
  usagePercent: number;
}

export interface AdminDashboardActivity {
  id: number;
  title: string;
  detail: string;
  time: string;
  status: "success" | "warning" | "error";
}

export interface AdminDashboardData {
  metrics: AdminDashboardMetric[];
  revenue: AdminRevenuePoint[];
  orders: AdminDashboardOrder[];
  services: AdminServiceHealthItem[];
  activities: AdminDashboardActivity[];
}

export const ADMIN_HOSTING_PACKAGES_DEMO: AdminSharedHostingPackage[] = [
  {
    id: 1,
    code: "PKG-SH-01",
    name: "Starter",
    priceMonthly: 15000,
    annualDiscountPercent: 0,
    diskGb: 2,
    bandwidth: "100 GB",
    domains: 1,
    emailAccounts: 3,
    databases: 2,
    phpVersion: "8.2",
    isActive: true,
    accountCount: 1,
    isPopular: false,
    description: "Paket awal untuk website pribadi dan portofolio.",
  },
  {
    id: 2,
    code: "PKG-SH-02",
    name: "Bisnis",
    priceMonthly: 35000,
    annualDiscountPercent: 15,
    diskGb: 10,
    bandwidth: "Unlimited",
    domains: 5,
    emailAccounts: 20,
    databases: 10,
    phpVersion: "8.2",
    isActive: true,
    accountCount: 1,
    isPopular: true,
    description:
      "Cocok untuk website UKM, blog bertrafik sedang, dan toko online yang memerlukan email profesional terpisah.",
  },
  {
    id: 3,
    code: "PKG-SH-03",
    name: "Pro",
    priceMonthly: 65000,
    annualDiscountPercent: 15,
    diskGb: 30,
    bandwidth: "Unlimited",
    domains: 20,
    emailAccounts: 100,
    databases: 50,
    phpVersion: "8.3",
    isActive: true,
    accountCount: 0,
    isPopular: false,
    description: "Resource besar untuk website dengan trafik tinggi.",
  },
];

export const ADMIN_VPS_DASHBOARD_DEMO: AdminVpsDashboardData = {
  packages: [
    {
      id: 1,
      code: "PKG-VPS-01",
      name: "RDP Standard",
      priceMonthly: 75000,
      vcpu: 2,
      ramGb: 4,
      storageGb: 40,
      bandwidth: "200 Mbps",
      operatingSystem: "Windows Server 2022 Datacenter",
      location: "Jakarta, ID",
      publicIpAllocation: "ipv4-dedicated",
      slotLimit: 5,
      activeVpsCount: 5,
      isActive: true,
      isPopular: true,
      catalogBadge: "Terlaris",
      customerNote:
        "Dilarang keras untuk aktivitas spamming, bot DDoS, brute-force, dan mining kripto. Setup akses akun RDP diproses manual oleh admin dalam 10–30 menit setelah bukti pembayaran divalidasi.",
    },
    {
      id: 2,
      code: "PKG-VPS-02",
      name: "RDP Performance",
      priceMonthly: 150000,
      vcpu: 4,
      ramGb: 8,
      storageGb: 80,
      bandwidth: "1 Gbps",
      operatingSystem: "Windows Server 2022 Datacenter",
      location: "Jakarta, ID",
      publicIpAllocation: "ipv4-dedicated",
      slotLimit: 3,
      activeVpsCount: 3,
      isActive: true,
      isPopular: false,
      catalogBadge: "",
      customerNote: "",
    },
  ],
  pendingActivationCount: 1,
};

export const ADMIN_VOUCHERS_DEMO: AdminVoucher[] = [
  {
    id: 1,
    code: "HEMAT20",
    discountType: "percent",
    discountValue: 20,
    scope: "all",
    minOrder: 0,
    usageLimit: 100,
    usedCount: 34,
    expiresAt: "2026-12-31",
    isActive: true,
  },
  {
    id: 2,
    code: "RDPBARU50",
    discountType: "fixed",
    discountValue: 50000,
    scope: "vps_rdp",
    minOrder: 75000,
    usageLimit: 20,
    usedCount: 20,
    expiresAt: "2027-01-31",
    isActive: true,
  },
  {
    id: 3,
    code: "HOSTING10",
    discountType: "percent",
    discountValue: 10,
    scope: "shared_hosting",
    minOrder: 15000,
    usageLimit: 200,
    usedCount: 48,
    expiresAt: "2027-03-31",
    isActive: true,
  },
  {
    id: 4,
    code: "BLACKFRIDAY",
    discountType: "percent",
    discountValue: 35,
    scope: "all",
    minOrder: 50000,
    usageLimit: 50,
    usedCount: 12,
    expiresAt: "2026-11-20",
    isActive: true,
  },
  {
    id: 5,
    code: "MAHASISWA15",
    discountType: "percent",
    discountValue: 15,
    scope: "shared_hosting",
    minOrder: 0,
    usageLimit: 30,
    usedCount: 3,
    expiresAt: "2027-06-30",
    isActive: false,
  },
];

export const ADMIN_CUSTOMERS_DEMO: AdminCustomer[] = [
  {
    id: 1,
    name: "Siti Rahmawati",
    email: "siti@example.com",
    phone: "0812-3456-7801",
    joinedAt: "2026-11-22",
    status: "active",
    hostingServices: [],
    vpsOrders: [
      {
        orderCode: "ORD-20261122-VPS01",
        packageName: "RDP Standard",
        total: 75000,
        status: "pending",
      },
    ],
  },
  {
    id: 2,
    name: "Budi Santoso",
    email: "budi@example.com",
    phone: "0813-9876-5402",
    joinedAt: "2026-10-05",
    status: "active",
    hostingServices: [
      {
        domain: "budisantoso.id",
        packageName: "Bisnis",
        monthlyPrice: 35000,
        serverName: "DirectAdmin Server ID-01",
        renewsAt: "2027-11-05",
      },
    ],
    vpsOrders: [
      {
        orderCode: "ORD-20261115-VPS00",
        packageName: "RDP Standard",
        total: 75000,
        status: "active",
        osName: "Windows Server 2022",
        ipAddress: "103.147.22.45",
      },
    ],
  },
  {
    id: 3,
    name: "Andi Pratama",
    email: "andi@example.com",
    phone: "0857-1122-3303",
    joinedAt: "2026-09-18",
    status: "active",
    hostingServices: [
      {
        domain: "andipratama.com",
        packageName: "Starter",
        monthlyPrice: 15000,
      },
    ],
    vpsOrders: [],
  },
];

export const ADMIN_HOSTING_ACCOUNTS_DEMO: AdminHostingAccount[] = [
  {
    id: 1,
    domain: "budisantoso.id",
    username: "budisant",
    password: "Bd!7xQ2mLp",
    customerId: 2,
    customerName: "Budi Santoso",
    packageName: "Bisnis",
    diskUsedGb: 3.4,
    bandwidthUsedGb: 21.8,
    startedAt: "2026-10-05",
    dueAt: "2026-11-30",
    isActive: true,
  },
  {
    id: 2,
    domain: "andipratama.com",
    username: "andiprat",
    password: "An#4kR9vTz",
    customerId: 3,
    customerName: "Andi Pratama",
    packageName: "Starter",
    diskUsedGb: 1.7,
    bandwidthUsedGb: 64.2,
    startedAt: "2026-09-18",
    dueAt: "2027-01-18",
    isActive: true,
  },
];

export const ADMIN_VPS_ORDERS_DEMO: AdminVpsOrder[] = [
  {
    id: 1,
    orderCode: "ORD-20261122-VPS01",
    customerName: "Siti Rahmawati",
    customerEmail: "siti@example.com",
    packageName: "RDP Standard",
    specs: "2 vCPU · 4 GB RAM · 40 GB NVMe",
    total: 75000,
    orderedAt: "2026-11-22",
    isPaid: true,
    status: "pending",
  },
  {
    id: 2,
    orderCode: "ORD-20261115-VPS00",
    customerName: "Budi Santoso",
    customerEmail: "budi@example.com",
    packageName: "RDP Standard",
    specs: "2 vCPU · 4 GB RAM · 40 GB NVMe",
    total: 75000,
    orderedAt: "2026-11-15",
    isPaid: true,
    status: "active",
    ipAddress: "103.150.21.44",
    rdpPort: 3389,
    windowsUsername: "user_budi",
    windowsPassword: "Rd#8pWq3Zx",
    activatedAt: "2026-11-15",
    dueAt: "2026-12-15",
  },
];

export const ADMIN_DASHBOARD_DEMO: AdminDashboardData = {
  metrics: [
    {
      id: "clients",
      label: "Total Pelanggan",
      value: "1.284",
      change: "+8,2%",
      comparison: "dari bulan lalu",
      changeDirection: "up",
    },
    {
      id: "orders",
      label: "Pesanan Hari Ini",
      value: "28",
      change: "+4",
      comparison: "dibanding kemarin",
      changeDirection: "up",
    },
    {
      id: "revenue",
      label: "Pendapatan Bulan Ini",
      value: "Rp 31,8 jt",
      change: "+12,5%",
      comparison: "dari bulan lalu",
      changeDirection: "up",
    },
    {
      id: "services",
      label: "Layanan Aktif",
      value: "1.036",
      change: "99,98%",
      comparison: "waktu aktif rata-rata",
      changeDirection: "steady",
    },
  ],
  revenue: [
    { month: "Jun", revenue: 18_400_000 },
    { month: "Jul", revenue: 22_100_000 },
    { month: "Agu", revenue: 20_800_000 },
    { month: "Sep", revenue: 27_300_000 },
    { month: "Okt", revenue: 25_600_000 },
    { month: "Nov", revenue: 31_800_000 },
  ],
  orders: [
    {
      orderNo: "ORD-20261125-7F3A10",
      customerName: "Fauzan Nur Hafidz",
      productName: "Hosting Large",
      amount: 55000,
      status: "active",
      createdAt: "2026-11-25T10:42:00",
    },
    {
      orderNo: "ORD-20261125-6D2B91",
      customerName: "Budi Santoso",
      productName: "VPS RDP Medium",
      amount: 150000,
      status: "pending",
      createdAt: "2026-11-25T09:18:00",
    },
    {
      orderNo: "ORD-20261124-4C8E22",
      customerName: "Siti Rahmawati",
      productName: "Hosting Silver",
      amount: 40000,
      status: "provisioning",
      createdAt: "2026-11-24T16:05:00",
    },
    {
      orderNo: "ORD-20261124-2A7D54",
      customerName: "Rizky Pratama",
      productName: "Hosting Bronze",
      amount: 25000,
      status: "paid",
      createdAt: "2026-11-24T13:32:00",
    },
  ],
  services: [
    {
      name: "Web Server 01",
      status: "normal",
      detail: "CPU",
      usagePercent: 42,
    },
    {
      name: "MySQL Cluster",
      status: "warning",
      detail: "Penyimpanan",
      usagePercent: 78,
    },
    {
      name: "Billing API",
      status: "normal",
      detail: "Memori",
      usagePercent: 36,
    },
  ],
  activities: [
    {
      id: 1,
      title: "Pembayaran terkonfirmasi",
      detail: "ORD-20261125-7F3A10 · Fauzan Nur Hafidz",
      time: "5 menit lalu",
      status: "success",
    },
    {
      id: 2,
      title: "Provisioning selesai",
      detail: "hosting-silver.sitirahma.id",
      time: "18 menit lalu",
      status: "success",
    },
    {
      id: 3,
      title: "Pemakaian penyimpanan tinggi",
      detail: "MySQL Cluster · kapasitas 78%",
      time: "32 menit lalu",
      status: "warning",
    },
    {
      id: 4,
      title: "Login admin baru",
      detail: "admin@cloudnova.id · 103.82.14.20",
      time: "1 jam lalu",
      status: "success",
    },
  ],
};

export interface BackupSnapshot {
  id: string;
  label: string;
  scheduleType: "daily" | "weekly";
  scope: string;
  archiveSize: string;
  status: "ready" | "in_progress";
}

export type FileEntryKind = "folder" | "php" | "config" | "archive" | "text";

export interface FileEntry {
  id: string;
  name: string;
  path: string;
  parentPath: string;
  kind: FileEntryKind;
  isDir: boolean;
  size: string;
  modifiedAt: string;
  permissions: string;
  badge?: string;
  content?: string;
}

export interface PanelDomain {
  id: string;
  domain: string;
  documentRoot: string;
  redirectTo: string | null;
  forceHttps: boolean;
  sslActive: boolean;
  sslExpiry: string;
  isPrimary?: boolean;
  isSystemSubdomain?: boolean;
}

export interface PanelSubdomain {
  id: string;
  prefix: string;
  parentDomain: string;
  fqdn: string;
  documentRoot: string;
  redirectTo: string | null;
  recordType: string;
  autoSslActive: boolean;
}

export interface PanelFtpAccount {
  id: string;
  username: string;
  subtitle: string;
  directory: string;
  usedMb: number;
  quotaMb: number | null; // null = tak terbatas
  isSystemAccount?: boolean;
}

export interface PanelEmailAccount {
  id: string;
  email: string;
  roleLabel: string;
  status: "active" | "suspended";
  usedMb: number;
  quotaGb: number;
}

export type MetricsRangeKey = "7d" | "30d" | "90d";

export interface MetricsPoint {
  dateLabel: string;
  fullDate: string;
  bandwidthGb: number;
  visitors: number;
  isPeak?: boolean;
}

export interface MetricsDomainSnapshot {
  domain: string;
  uniqueVisitors: string;
  visitorsDelta: string;
  visitorsPrevNote: string;
  bandwidthGb: number;
  bandwidthQuotaGb: number;
  httpRequests: string;
  httpSuccessRate: string;
  httpAnomalyNote: string;
  avgResponseMs: number;
  responseDeltaMs: string;
  latencyBreakdown: string;
  points: MetricsPoint[];
}

// ─── Security ────────────────────────────────────────────────────────────────

export interface SecuritySslDomain {
  host: string;
  secured: boolean;
}

export interface SecuritySshKey {
  id: string;
  name: string;
  fingerprint: string;
  addedAt: string;
}

export type SecurityFirewallFeature = "modsec" | "hotlink" | "privacy";

export interface SecurityFirewallRule {
  id: SecurityFirewallFeature;
  label: string;
  badge: string;
  badgeVariant: "emerald" | "slate";
  description: string;
  defaultEnabled: boolean;
}

export interface SecurityPageData {
  certAuthority: string;
  renewalDate: string;
  renewalDaysLeft: number;
  cipherSuite: string;
  sslDomains: SecuritySslDomain[];
  sshPort: number;
  sshKeyCount: number;
  firewallRules: SecurityFirewallRule[];
  acmeDaemonVersion: string;
}

// ─── Server Info ─────────────────────────────────────────────────────────────

export type ServerInfoTab = "hosting" | "server" | "resources" | "php";

export interface ServerResourceMetric {
  id: string;
  label: string;
  icon: string;
  badge: string;
  value: string;
  detail: string;
  percent: number;
  barColor: string;
  statusLabel: string;
  statusVariant: "emerald" | "slate";
  footnote: string;
}

export interface ServerHostDetail {
  label: string;
  value: string;
  copyable?: boolean;
  extraBadge?: string;
  statusDot?: boolean;
}

export interface ServerPhpDirective {
  name: string;
  value: string;
  isActive?: boolean;
}

export interface ServerPhpVersion {
  label: string;
  value: string;
}

export interface ServerInfoPageData {
  clusterLabel: string;
  nodeLabel: string;
  loadAvg: string;
  resources: ServerResourceMetric[];
  hostDetails: ServerHostDetail[];
  phpVersions: ServerPhpVersion[];
  phpDirectives: ServerPhpDirective[];
  phpEngine: string;
  dataCenter: string;
  loadedModules: number;
}

// ─── Account Settings ────────────────────────────────────────────────────────

export type AccountPasswordStrengthLevel = "empty" | "weak" | "medium" | "strong";

export interface AccountPasswordStrength {
  level: AccountPasswordStrengthLevel;
  label: string;
  score: 0 | 1 | 2 | 3 | 4;
}

export interface AccountSelectOption {
  value: string;
  label: string;
}

export interface AccountProfile {
  username: string;
  accountCode: string;
  planName: string;
  roleLabel: string;
  memberSince: string;
  primaryEmail: string;
  primaryEmailVerified: boolean;
  recoveryEmail: string;
  language: string;
  timezone: string;
  lastSyncedLabel: string;
}

export interface AccountTwoFactorInfo {
  enabled: boolean;
  methodLabel: string;
  verifiedAt: string;
  secretKey: string;
  recoveryCodes: string[];
}

export interface AccountSessionInfo {
  id: string;
  deviceLabel: string;
  browserOs: string;
  ipAddress: string;
  isCurrent: boolean;
  status: "aktif" | "nonaktif";
}

export interface AccountSettingsData {
  profile: AccountProfile;
  twoFactor: AccountTwoFactorInfo;
  sessions: AccountSessionInfo[];
}

// ─── Client Area: Shared Hosting ─────────────────────────────────────────────

export type ClientHostingStatus = "Aktif" | "Pending" | "Ditangguhkan" | "Expired";

export interface ClientHostingService {
  id: string;
  packageName: string;
  domain: string;
  panelUsername: string;
  orderNo: string;
  orderedAt: string;
  expiresAt: string;
  status: ClientHostingStatus;
  diskUsedLabel: string;
  diskLimitLabel: string;
  bandwidthLabel: string;
  serverNode: string;
  ipAddress: string;
  docroot: string;
}

export type AuthViewMode = "login" | "register" | "forgot";

export type AuthLanguage = "id" | "en";

export type AuthFeatureIcon = "shield" | "grid" | "zap";

export interface AuthFeatureItem {
  id: string;
  icon: AuthFeatureIcon;
  title: string;
  description: string;
}

export interface LoginFormValues {
  identifier: string;
  password: string;
  twoFactorCode: string;
  useTwoFactor: boolean;
  rememberMe: boolean;
}

export interface RegisterFormValues {
  fullName: string;
  email: string;
  whatsapp: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
}

export const AUTH_SIDE_FEATURES: AuthFeatureItem[] = [
  {
    id: "security",
    icon: "shield",
    title: "Akun terlindungi",
    description: "Verifikasi 2 langkah dan catatan aktivitas login.",
  },
  {
    id: "unified",
    icon: "grid",
    title: "Semua di satu tempat",
    description: "Hosting, VPS, voucher, dan tagihan dalam satu dashboard.",
  },
  {
    id: "uptime",
    icon: "zap",
    title: "Server stabil",
    description: "Status layanan dipantau langsung secara real-time.",
  },
];
