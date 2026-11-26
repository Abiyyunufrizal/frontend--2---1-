"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy, LifeBuoy, Server } from "lucide-react";
import { Badge, Btn } from "@/components/ui";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type { ClientHostingService } from "@/types";

interface HostingDialogsProps {
  selectedService: ClientHostingService | null;
  supportOpen: boolean;
  onCloseDetail: () => void;
  onCloseSupport: () => void;
  onCopySuccess: (msg: string) => void;
  onSubmitSupport: (subject: string, message: string) => void;
}

export function HostingDialogs({
  selectedService,
  supportOpen,
  onCloseDetail,
  onCloseSupport,
  onCopySuccess,
  onSubmitSupport,
}: HostingDialogsProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  function handleCopy(label: string, val: string) {
    navigator.clipboard.writeText(val).then(() => {
      setCopiedField(label);
      onCopySuccess(`${label} disalin ke clipboard.`);
      setTimeout(() => setCopiedField(null), 1500);
    });
  }

  function handleSupportSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    onSubmitSupport(subject.trim(), message.trim());
    setSubject("");
    setMessage("");
  }

  return (
    <>
      {/* Service Detail Dialog */}
      <Dialog open={selectedService !== null} onOpenChange={(open) => !open && onCloseDetail()}>
        <DialogContent className="sm:max-w-lg">
          {selectedService && (
            <>
              <DialogHeader>
                <div className="flex items-center justify-between gap-2 pr-6">
                  <DialogTitle className="flex items-center gap-2 text-slate-900">
                    <Server className="h-5 w-5 text-blue-600" />
                    Detail Layanan Hosting
                  </DialogTitle>
                  <Badge status={selectedService.status} />
                </div>
                <DialogDescription>
                  Paket <strong className="text-slate-700">{selectedService.packageName}</strong> ·{" "}
                  {selectedService.domain}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-2.5 rounded-lg border border-slate-200 bg-slate-50 p-3.5 text-xs">
                {[
                  { label: "Username Panel", value: selectedService.panelUsername, copy: true },
                  { label: "No. Order", value: selectedService.orderNo, copy: true },
                  { label: "Node Server", value: selectedService.serverNode, copy: false },
                  { label: "IP Address", value: selectedService.ipAddress, copy: true },
                  { label: "Document Root", value: selectedService.docroot, copy: true },
                  {
                    label: "Penggunaan Disk",
                    value: `${selectedService.diskUsedLabel} / ${selectedService.diskLimitLabel}`,
                    copy: false,
                  },
                  { label: "Bandwidth", value: selectedService.bandwidthLabel, copy: false },
                  { label: "Masa Aktif s/d", value: selectedService.expiresAt, copy: false },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-3 border-b border-slate-200/70 pb-2 last:border-b-0 last:pb-0"
                  >
                    <span className="text-slate-500">{row.label}</span>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono font-medium text-slate-800">{row.value}</span>
                      {row.copy && (
                        <button
                          type="button"
                          onClick={() => handleCopy(row.label, row.value)}
                          aria-label={`Salin ${row.label}`}
                          className="cursor-pointer rounded p-0.5 text-slate-400 hover:bg-white hover:text-blue-600"
                        >
                          {copiedField === row.label ? (
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <DialogFooter>
                <Btn type="button" variant="outline" onClick={onCloseDetail}>
                  Tutup
                </Btn>
                <Btn href="/panel">
                  Masuk Panel
                  <ArrowRight className="h-4 w-4" />
                </Btn>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Support Ticket Dialog */}
      <Dialog open={supportOpen} onOpenChange={(open) => !open && onCloseSupport()}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-slate-900">
              <LifeBuoy className="h-5 w-5 text-blue-600" />
              Kirim Tiket Bantuan
            </DialogTitle>
            <DialogDescription>
              Jelaskan kendala DNS, SSL, atau koneksi hosting Anda. Tim teknis kami siap membantu
              24/7.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSupportSubmit} className="space-y-3">
            <div>
              <label
                htmlFor="ticket-subject"
                className="mb-1 block text-xs font-medium text-slate-700"
              >
                Subjek Kendala
              </label>
              <Input
                id="ticket-subject"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Contoh: Propagasi DNS domain mygram.my.id"
                className="h-9"
              />
            </div>
            <div>
              <label
                htmlFor="ticket-message"
                className="mb-1 block text-xs font-medium text-slate-700"
              >
                Detail Pesan
              </label>
              <Textarea
                id="ticket-message"
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Ceritakan kronologi atau pesan error yang muncul..."
              />
            </div>

            <DialogFooter>
              <Btn type="button" variant="outline" onClick={onCloseSupport}>
                Batal
              </Btn>
              <Btn type="submit">Kirim Tiket</Btn>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
