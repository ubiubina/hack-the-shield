# HACK THE SHIELD

**Interactive Network Security Learning Platform** — *"Understand the Threat. Build the Defense."*

Platform edukasi interaktif untuk materi **Sistem Keamanan Jaringan (SKJ)**, khususnya **Implementasi Firewall**, yang dirancang untuk siswa SMK jurusan **SIJA (Sistem Informatika, Jaringan, dan Aplikasi)**.

## Fitur Utama

1. **Firewall Knowledge (`CONNECT THE FIREWALL`)**
   - Kartu materi interaktif 6 jenis firewall (Packet Filtering, Stateful Inspection, Proxy Firewall, NGFW, WAF, Circuit-Level Gateway).
   - Game tarik garis (drag-to-connect & click-to-connect) dengan penilaian otomatis dan pembahasan.
2. **Security Case Challenge (`THREAT DETECTION CHALLENGE`)**
   - Studi kasus keamanan jaringan 3 level (Beginner, Intermediate, Advanced) dengan gameplay drag-and-drop dan umpan balik langsung.
3. **MikroTik Winbox Firewall Lab (`MIKROTIK FIREWALL LAB`)**
   - Workspace praktikum yang dimulai dengan kanvas kosong + tombol `( + )` untuk menambah PC/Client, MikroTik Router, Switch, Server, dan WAN Cloud.
   - Kabel LAN virtual untuk menghubungkan perangkat serta tab Winbox kiri lengkap (`IP > Addresses`, `IP > Firewall` Filter Rules/NAT/Mangle/Address Lists/Connections, `Tools > Ping`, `Log`, dll.).
   - Simulasi aliran paket (`ACCEPT`, `DROP`, `REJECT`, `LOG`) serta 4 misi latihan terstruktur (`MISSION 01`–`04`).
4. **Dashboard & Achievements**
   - Pelacakan progres belajar otomatis di `localStorage` dan 4 lencana pencapaian.

> **Catatan Keamanan:** Seluruh simulasi Winbox dan alamat IP dokumentasi (RFC 5737) berjalan secara lokal di browser dan tidak terhubung ke router fisik atau jaringan publik.

## Cara Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Build produksi:

```bash
npm run build
```
