export const FIREWALL_TYPES = [
  {
    id: 'packet-filtering',
    name: 'Packet Filtering Firewall',
    shortTag: 'Layer 3-4 • Stateless',
    iconName: 'Filter',
    accent: 'blue',
    summary:
      'Firewall generasi awal yang memeriksa setiap paket data secara independen berdasarkan header IP, port, dan protokol tanpa mengingat status koneksi.',
    howItWorks:
      'Membandingkan alamat IP sumber, IP tujuan, protokol (TCP/UDP/ICMP), serta nomor port dengan daftar aturan (Access Control List / ACL). Jika cocok dengan aturan izinkan, paket diteruskan; jika tidak, paket dibuang.',
    example:
      'Router MikroTik memblokir seluruh trafik menuju port TCP 23 (Telnet) dari jaringan publik agar akses manajemen router tetap aman.',
    definition:
      'Firewall yang menyaring paket berdasarkan IP sumber/tujuan, port, dan protokol pada header paket tanpa melacak status sesi koneksi.',
  },
  {
    id: 'stateful-inspection',
    name: 'Stateful Inspection Firewall',
    shortTag: 'Layer 3-4 • State Table',
    iconName: 'Activity',
    accent: 'cyan',
    summary:
      'Firewall cerdas yang memantau kondisi (state) setiap sesi koneksi aktif menggunakan tabel status koneksi.',
    howItWorks:
      'Mencatat koneksi keluar maupun masuk ke dalam State Table (seperti status New, Established, Related, Invalid). Paket balasan dari koneksi sah otomatis diizinkan tanpa perlu membuka banyak port secara statis.',
    example:
      'Fitur Connection Tracking pada MikroTik yang mengizinkan paket balasan (established, related) dari server web menuju PC siswa sambil menolak paket asing berstatus invalid.',
    definition:
      'Firewall yang melacak status sesi koneksi aktif di dalam state table sehingga dapat membedakan paket balasan yang sah dan paket ilegal.',
  },
  {
    id: 'proxy-firewall',
    name: 'Proxy Firewall',
    shortTag: 'Layer 7 • Intermediary',
    iconName: 'ServerCog',
    accent: 'indigo',
    summary:
      'Firewall yang bertindak sebagai perantara (gateway) penuh antara klien internal dan server eksternal pada level aplikasi.',
    howItWorks:
      'Memutus koneksi langsung antara pengirim dan penerima. Klien terhubung ke proxy terlebih dahulu, lalu proxy memeriksa isi permintaan aplikasi dan membuat koneksi baru ke server tujuan sehingga IP asli klien tersembunyi.',
    example:
      'Web Proxy di jaringan lab sekolah yang menyaring URL terlarang, melakukan caching halaman edukasi, serta menyembunyikan IP asli komputer siswa.',
    definition:
      'Firewall yang bekerja sebagai perantara di level aplikasi dengan memutus koneksi langsung antara klien dan server serta memeriksa isi permintaan.',
  },
  {
    id: 'ngfw',
    name: 'Next-Generation Firewall (NGFW)',
    shortTag: 'Deep Packet • IPS',
    iconName: 'ShieldAlert',
    accent: 'emerald',
    summary:
      'Firewall modern yang menggabungkan inspeksi stateful tradisional dengan Deep Packet Inspection (DPI), IPS, dan identifikasi aplikasi.',
    howItWorks:
      'Tidak hanya membaca IP dan port, tetapi juga memeriksa payload paket untuk mengenali aplikasi spesifik (misalnya membedakan trafik HTTPS biasa dan tunneling VPN) serta memblokir tanda tangan serangan secara real-time.',
    example:
      'Perangkat keamanan jaringan perusahaan yang mendeteksi malware tersembunyi dalam trafik terenkripsi sekaligus memblokir aplikasi P2P tanpa mematikan seluruh akses internet.',
    definition:
      'Firewall modern dengan Deep Packet Inspection (DPI), Intrusion Prevention System (IPS), dan kesadaran aplikasi untuk mendeteksi ancaman kompleks.',
  },
  {
    id: 'waf',
    name: 'Web Application Firewall (WAF)',
    shortTag: 'Layer 7 • HTTP/HTTPS',
    iconName: 'GlobeLock',
    accent: 'sky',
    summary:
      'Firewall khusus yang melindungi aplikasi web dari serangan yang menargetkan celah protokol HTTP dan HTTPS.',
    howItWorks:
      'Menganalisis request HTTP/HTTPS masuk (seperti parameter URL, form input, cookie, dan header) untuk mendeteksi pola serangan aplikasi web sebelum request mencapai web server.',
    example:
      'Melindungi portal e-learning dan server web sekolah dari serangan SQL Injection, Cross-Site Scripting (XSS), dan manipulasi parameter login.',
    definition:
      'Firewall khusus lapisan aplikasi web yang menyaring trafik HTTP/HTTPS untuk mencegah serangan seperti SQL Injection dan XSS.',
  },
  {
    id: 'circuit-level',
    name: 'Circuit-Level Gateway',
    shortTag: 'Layer 5 • Session',
    iconName: 'GitCommitHorizontal',
    accent: 'teal',
    summary:
      'Firewall yang bekerja pada lapisan sesi (Session Layer) untuk memvalidasi proses handshake TCP/UDP sebelum sesi dinyatakan aman.',
    howItWorks:
      'Memeriksa keabsahan pembentukan sesi (seperti TCP 3-way handshake) antara klien dan server remote. Setelah sesi terbentuk, paket diteruskan secara cepat tanpa inspeksi isi payload yang berat.',
    example:
      'Gateway SOCKS pada jaringan internal yang memvalidasi sesi koneksi remote workstation siswa sebelum meneruskan aliran data ke server praktikum.',
    definition:
      'Firewall pada lapisan sesi yang memverifikasi keabsahan handshake dan pembentukan sesi TCP/UDP tanpa memeriksa isi payload paket secara mendalam.',
  },
];

export const CHALLENGE_LEVELS = [
  {
    id: 'beginner',
    level: 'LEVEL 1',
    title: 'Beginner',
    subtitle: 'Kasus keamanan jaringan sederhana',
    badgeColor: 'emerald',
    cases: [
      {
        id: 'case-01',
        code: 'CASE 01',
        title: 'Unauthorized Access',
        severity: 'High',
        scenario:
          'Seseorang dari jaringan eksternal mencoba mengakses antarmuka administrasi router internal (port Winbox 8291 dan SSH 22) tanpa izin.',
        logClue: 'src=198.51.100.25 -> dst=192.168.88.1:8291 proto=TCP state=NEW [UNAUTHORIZED]',
        correctActionId: 'block-unauthorized',
        options: [
          {
            id: 'block-unauthorized',
            label: 'Memblokir koneksi yang tidak diizinkan',
            hint: 'Action DROP/REJECT pada chain input untuk akses eksternal tanpa izin.',
          },
          {
            id: 'monitor-only',
            label: 'Melakukan monitoring traffic',
            hint: 'Hanya mencatat lalu lintas tanpa menghentikan upaya akses.',
          },
          {
            id: 'policy-doc',
            label: 'Membuat kebijakan akses jaringan',
            hint: 'Menyusun dokumen aturan umum tanpa implementasi blokir langsung.',
          },
          {
            id: 'port-limit',
            label: 'Mengatur pembatasan port',
            hint: 'Mengelola daftar port layanan yang diperbolehkan.',
          },
        ],
        wrongFeedback: {
          'monitor-only':
            'Kurang tepat. Monitoring hanya mencatat kejadian, sedangkan percobaan akses admin tanpa izin harus segera diblokir agar router tidak diambil alih.',
          'policy-doc':
            'Kurang tepat. Kebijakan akses penting sebagai pedoman, tetapi insiden akses ilegal aktif membutuhkan pemblokiran koneksi secara langsung.',
          'port-limit':
            'Kurang tepat. Pembatasan port membantu merapikan layanan, namun kasus ini fokus pada koneksi ilegal yang harus langsung diblokir pada firewall.',
        },
        explanation:
          'Upaya akses tanpa izin ke layanan manajemen router (seperti Winbox/SSH dari luar jaringan) harus segera ditangani dengan memblokir koneksi tersebut (Action: Drop pada chain Input) sehingga penyerang tidak dapat melakukan brute force atau masuk ke sistem.',
      },
      {
        id: 'case-04',
        code: 'CASE 04',
        title: 'Unauthorized Website Access',
        severity: 'Medium',
        scenario:
          'Selama jam praktikum di lab SIJA, sejumlah workstation siswa mencoba mengakses situs game dan streaming yang telah dilarang oleh kebijakan sekolah.',
        logClue: 'src=192.168.88.42 -> dst=203.0.113.80:443 tls_sni=blocked-stream.example',
        correctActionId: 'access-policy',
        options: [
          {
            id: 'access-policy',
            label: 'Membuat kebijakan akses jaringan',
            hint: 'Menetapkan aturan filter URL/domain & jam akses sesuai regulasi lab.',
          },
          {
            id: 'block-ip',
            label: 'Membatasi akses berdasarkan IP',
            hint: 'Menargetkan satu IP tertentu tanpa kebijakan menyeluruh.',
          },
          {
            id: 'monitor-only',
            label: 'Melakukan monitoring traffic',
            hint: 'Sekadar mengamati trafik pengguna.',
          },
          {
            id: 'port-limit',
            label: 'Mengatur pembatasan port',
            hint: 'Menutup port 443 akan memutus seluruh web HTTPS edukasi juga.',
          },
        ],
        wrongFeedback: {
          'block-ip':
            'Kurang tepat. Situs web modern sering memakai banyak IP CDN yang berubah-ubah, dan masalah utamanya adalah penegakan aturan akses situs untuk seluruh lab.',
          'monitor-only':
            'Kurang tepat. Monitoring hanya melihat siapa yang mengakses, tidak menegakkan larangan akses situs.',
          'port-limit':
            'Kurang tepat! Jika Anda menutup port 443 (HTTPS), siswa juga tidak bisa membuka website pembelajaran resmi.',
        },
        explanation:
          'Untuk membatasi situs yang tidak sesuai selama jam belajar tanpa mematikan seluruh internet (port 80/443), administrator perlu menerapkan kebijakan akses jaringan berbasis Layer-7 / DNS filtering atau Web Proxy policy.',
      },
      {
        id: 'case-05',
        code: 'CASE 05',
        title: 'Suspicious IP Address',
        severity: 'High',
        scenario:
          'Sistem mendeteksi satu alamat IP publik spesifik (198.51.100.77) berulang kali mengirim permintaan login gagal ke server sekolah dalam 2 menit terakhir.',
        logClue: 'ALERT: 142 failed attempts from IP 198.51.100.77 -> 192.0.2.15:22',
        correctActionId: 'restrict-by-ip',
        options: [
          {
            id: 'restrict-by-ip',
            label: 'Membatasi akses berdasarkan IP',
            hint: 'Memasukkan IP sumber mencurigakan ke Address List blokir.',
          },
          {
            id: 'monitor-only',
            label: 'Melakukan monitoring traffic',
            hint: 'Hanya melihat log tanpa menahan IP penyerang.',
          },
          {
            id: 'access-policy',
            label: 'Membuat kebijakan akses jaringan',
            hint: 'Terlalu umum untuk memblokir satu IP penyerang spesifik.',
          },
          {
            id: 'create-rule',
            label: 'Membuat aturan firewall',
            hint: 'Benar secara umum, namun tindakan paling presisi adalah membatasi berdasarkan IP teridentifikasi.',
          },
        ],
        wrongFeedback: {
          'monitor-only':
            'Kurang tepat. IP tersebut sudah terbukti melakukan 142 kali percobaan gagal—membiarkannya hanya dimonitor berisiko kebobolan.',
          'access-policy':
            'Kurang tepat. Kasus ini spesifik pada satu alamat IP eksternal yang teridentifikasi melakukan serangan.',
          'create-rule':
            'Hampir tepat! Namun karena pelaku sudah teridentifikasi lewat alamat IP tunggal (198.51.100.77), tindakan paling spesifik adalah membatasi/memblokir akses berdasarkan IP tersebut.',
        },
        explanation:
          'Ketika alamat IP sumber yang menyerang sudah teridentifikasi jelas, langkah tercepat dan paling aman di MikroTik adalah menambahkan IP tersebut ke Address List (misal: blacklist-ip) dan membatasi/memblokir akses berdasarkan IP tersebut.',
      },
    ],
  },
  {
    id: 'intermediate',
    level: 'LEVEL 2',
    title: 'Intermediate',
    subtitle: 'Kasus yang membutuhkan analisis lebih lanjut',
    badgeColor: 'cyan',
    cases: [
      {
        id: 'case-02',
        code: 'CASE 02',
        title: 'Suspicious Traffic',
        severity: 'Medium',
        scenario:
          'Pada pukul 02.00 dini hari saat lab kosong, grafik bandwidth menunjukkan lonjakan lalu lintas keluar yang tidak biasa dari subnet server menuju port tak dikenal, namun belum dipastikan apakah proses backup otomatis atau malware.',
        logClue: 'ether2-lan tx=84 Mbps anomaly_window=02:00-02:15 dst_unknown=true',
        correctActionId: 'monitor-traffic',
        options: [
          {
            id: 'monitor-traffic',
            label: 'Melakukan monitoring traffic',
            hint: 'Aktifkan logging/Torch untuk mengidentifikasi paket, protokol, dan host asal.',
          },
          {
            id: 'block-all',
            label: 'Memblokir koneksi yang tidak diizinkan',
            hint: 'Memblokir langsung tanpa investigasi bisa memutus backup/layanan resmi.',
          },
          {
            id: 'access-policy',
            label: 'Membuat kebijakan akses jaringan',
            hint: 'Tidak menjawab penyebab anomali paket pada dini hari.',
          },
          {
            id: 'port-limit',
            label: 'Mengatur pembatasan port',
            hint: 'Belum diketahui port mana yang sah dan mana yang berbahaya.',
          },
        ],
        wrongFeedback: {
          'block-all':
            'Hati-hati! Trafik tersebut belum dipastikan berbahaya—bisa saja sistem sinkronisasi atau backup terjadwal. Memblokir membabi buta dapat mengganggu layanan produksi.',
          'access-policy':
            'Kurang tepat. Sebelum membuat kebijakan baru, administrator harus tahu dulu isi dan sumber trafik anomali tersebut.',
          'port-limit':
            'Kurang tepat. Anda belum mengetahui port dan aplikasi pasti di balik lonjakan trafik tersebut.',
        },
        explanation:
          'Pada kasus anomali trafik yang belum terkonfirmasi jenisnya, tahap investigasi awal yang tepat adalah melakukan monitoring traffic (misalnya menggunakan rule Firewall Log, Torch, atau Packet Sniffer) untuk memastikan sumber, tujuan, dan protokol sebelum melakukan pemblokiran permanen.',
      },
      {
        id: 'case-03',
        code: 'CASE 03',
        title: 'Port Scanning',
        severity: 'High',
        scenario:
          'Sebuah perangkat eksternal mengirim paket SYN secara berurutan ke port 21, 22, 23, 80, 443, 3306, dan 8291 pada router dan server dalam hitungan detik untuk mencari layanan terbuka.',
        logClue: 'SYN probe: 198.51.100.99 -> 203.0.113.10 ports=[21,22,23,80,443,3306,8291] dt=1.2s',
        correctActionId: 'port-restriction',
        options: [
          {
            id: 'port-restriction',
            label: 'Mengatur pembatasan port',
            hint: 'Tutup port tidak perlu, terapkan PSD/port limit, dan izinkan hanya port layanan aktif.',
          },
          {
            id: 'monitor-traffic',
            label: 'Melakukan monitoring traffic',
            hint: 'Pemindaian sudah jelas terjadi; membiarkan port terbuka tetap berisiko.',
          },
          {
            id: 'access-policy',
            label: 'Membuat kebijakan akses jaringan',
            hint: 'Kebijakan administratif tidak menutup celah port terbuka.',
          },
          {
            id: 'create-rule-generic',
            label: 'Membuat aturan firewall',
            hint: 'Benar, namun langkah teknis spesifik untuk port scanning adalah pembatasan port & deteksi PSD.',
          },
        ],
        wrongFeedback: {
          'monitor-traffic':
            'Kurang tepat. Pola pemindaian port (SYN scan ke banyak port dalam 1.2 detik) sudah jelas; yang dibutuhkan adalah menutup dan membatasi port.',
          'access-policy':
            'Kurang tepat. Kebijakan tertulis tidak menghentikan scanner yang menguji port terbuka pada server.',
          'create-rule-generic':
            'Hampir tepat, namun tindakan paling fokus terhadap port scanning adalah mengatur pembatasan port (menutup port yang tidak digunakan dan memblokir scanner).',
        },
        explanation:
          'Port scanning bertujuan memetakan layanan yang aktif. Solusi utamanya adalah mengatur pembatasan port (prinsip least privilege: hanya buka port yang diperlukan seperti 80/443, tutup port sensitif seperti 21, 23, 3306 dari luar) serta mengaktifkan rule deteksi Port Scan (PSD) di MikroTik.',
      },
      {
        id: 'case-06',
        code: 'CASE 06',
        title: 'Unprotected Router Management',
        severity: 'High',
        scenario:
          'Router MikroTik sekolah baru saja dipasang dan masih mengizinkan seluruh koneksi masuk pada chain Input dari semua interface, termasuk internet publik.',
        logClue: 'chain=input default-policy=accept | interfaces=ether1-wan,ether2-lan',
        correctActionId: 'create-firewall-rule',
        options: [
          {
            id: 'create-firewall-rule',
            label: 'Membuat aturan firewall',
            hint: 'Susun rule chain input: accept established/related & admin LAN, lalu drop sisanya.',
          },
          {
            id: 'monitor-traffic',
            label: 'Melakukan monitoring traffic',
            hint: 'Router dalam kondisi terbuka penuh tidak cukup hanya dipantau.',
          },
          {
            id: 'access-policy',
            label: 'Membuat kebijakan akses jaringan',
            hint: 'Dokumen kebijakan tidak menggantikan konfigurasi rule Filter pada router.',
          },
          {
            id: 'port-restriction',
            label: 'Mengatur pembatasan port',
            hint: 'Tanpa kerangka rule firewall dasar (stateful input drop), masih banyak celah ICMP/UDP.',
          },
        ],
        wrongFeedback: {
          'monitor-traffic':
            'Kurang tepat. Membiarkan chain Input terbuka ke publik sangat berbahaya; router harus segera diberi aturan firewall.',
          'access-policy':
            'Kurang tepat. Router membutuhkan konfigurasi rule Filter Rules nyata pada chain Input.',
          'port-restriction':
            'Kurang tepat. Mengelola satu-dua port saja belum cukup bila struktur dasar aturan firewall (accept trusted, drop all) belum dibuat.',
        },
        explanation:
          'Langkah fundamental mengamankan router baru adalah membuat aturan firewall dasar: izinkan koneksi `established,related`, izinkan akses manajemen hanya dari subnet admin LAN, dan akhiri dengan `drop` untuk seluruh trafik input lain dari WAN.',
      },
    ],
  },
  {
    id: 'advanced',
    level: 'LEVEL 3',
    title: 'Advanced',
    subtitle: 'Kasus kombinasi beberapa permasalahan keamanan jaringan',
    badgeColor: 'rose',
    cases: [
      {
        id: 'case-07',
        code: 'CASE 07',
        title: 'Multi-Vector Probe & Brute Force',
        severity: 'Critical',
        scenario:
          'Terdapat kombinasi serangan: IP eksternal 203.0.113.66 memindai port server database (3306) sekaligus melakukan brute force SSH (22) sambil mengirim paket berstatus INVALID ke router.',
        logClue: '203.0.113.66: PSD triggered + 300 SSH SYN/min + connection-state=invalid',
        correctActionId: 'combo-drop-invalid-blacklist',
        options: [
          {
            id: 'combo-drop-invalid-blacklist',
            label: 'Buat aturan firewall Drop Invalid + Blokir IP penyerang & batasi port sensitif',
            hint: 'Kombinasi pertahanan berlapis: stateful invalid drop, blacklist IP, dan port restriction.',
          },
          {
            id: 'only-monitor',
            label: 'Hanya melakukan monitoring traffic selama 24 jam',
            hint: 'Terlalu lambat menghadapi serangan aktif multi-vektor.',
          },
          {
            id: 'disable-wan',
            label: 'Mematikan seluruh interface internet permanen',
            hint: 'Menghentikan semua layanan sekolah (availability terganggu).',
          },
          {
            id: 'allow-all-tcp',
            label: 'Mengizinkan semua trafik TCP agar tidak terjadi bottleneck',
            hint: 'Justru membuka pintu lebar bagi penyerang.',
          },
        ],
        wrongFeedback: {
          'only-monitor':
            'Berbahaya! Serangan kombinasi (scan + brute force + paket invalid) sudah berlangsung aktif dan tidak boleh hanya ditonton.',
          'disable-wan':
            'Tidak tepat secara operasional. Tugas firewall adalah menyaring serangan sambil menjaga layanan legal tetap berjalan (Availability).',
          'allow-all-tcp':
            'Salah besar! Membuka semua trafik TCP justru mempermudah eksploitasi port 3306 dan 22.',
        },
        explanation:
          'Serangan multi-vektor membutuhkan pertahanan berlapis (Defense in Depth): aktifkan rule `Drop Invalid` untuk paket rusak, masukkan IP penyerang ke Address List untuk diblokir (`Drop`), dan tutup/batasi port 22 serta 3306 agar hanya bisa diakses dari IP admin terpercaya.',
      },
      {
        id: 'case-08',
        code: 'CASE 08',
        title: 'Compromised Lab PC & Lateral Movement',
        severity: 'Critical',
        scenario:
          'Satu PC di Lab Komputer (192.168.88.55) terinfeksi skrip berbahaya, mulai memindai subnet Server (192.0.2.0/24) pada port SMB (445) dan mengirim data keluar secara diam-diam.',
        logClue: 'INTERNAL: 192.168.88.55 -> 192.0.2.0/24:445 (SMB) + outbound suspicious C2',
        correctActionId: 'combo-isolate-log',
        options: [
          {
            id: 'combo-isolate-log',
            label: 'Isolasi IP PC terinfeksi (Drop Forward), blokir port 445 lintas subnet & catat Log',
            hint: 'Hentikan pergerakan lateral ke server sekaligus simpan bukti log forensik.',
          },
          {
            id: 'ignore-internal',
            label: 'Abaikan karena berasal dari jaringan internal sekolah',
            hint: 'Ancaman internal (lateral movement) sama berbahayanya dengan serangan luar.',
          },
          {
            id: 'allow-smb-public',
            label: 'Membuka port 445 agar file sharing lebih cepat',
            hint: 'Port 445 adalah target utama penyebaran ransomware.',
          },
          {
            id: 'change-dns-only',
            label: 'Mengganti alamat DNS server menjadi 8.8.8.8',
            hint: 'Tidak menghentikan koneksi langsung ke IP server pada port 445.',
          },
        ],
        wrongFeedback: {
          'ignore-internal':
            'Salah! Prinsip Zero Trust menegaskan bahwa trafik internal juga harus diawasi karena host internal bisa terkompromi.',
          'allow-smb-public':
            'Sangat berisiko! Membuka port SMB (445) mempercepat penyebaran worm dan ransomware ke seluruh server.',
          'change-dns-only':
            'Tidak efektif karena skrip berbahaya langsung menyasar IP subnet server tanpa bergantung pada DNS.',
        },
        explanation:
          'Saat host internal mencoba melakukan lateral movement ke server, firewall pada chain `Forward` harus segera mengisolasi IP tersebut (`192.168.88.55`), membatasi port SMB (`445`) antar-VLAN/subnet, dan mencatat log aktivitas untuk penanganan insiden lanjutan.',
      },
      {
        id: 'case-09',
        code: 'CASE 09',
        title: 'Exposed Web Server & Anomaly Combo',
        severity: 'Critical',
        scenario:
          'Server aplikasi ujian online (203.0.113.10) mengalami lonjakan koneksi port 80/443 disertai percobaan akses ke port administrasi database (3306) dan munculnya trafik ping flood (ICMP) yang membebani CPU router.',
        logClue: 'ICMP flood 4000 pps + HTTP anomaly + attempt -> 203.0.113.10:3306',
        correctActionId: 'combo-rate-limit-port',
        options: [
          {
            id: 'combo-rate-limit-port',
            label: 'Terapkan pembatasan rate ICMP, blokir port 3306 dari luar, dan aktifkan WAF/monitoring HTTP',
            hint: 'Jaga layanan web tetap hidup sambil menutup celah database dan meredam flood.',
          },
          {
            id: 'drop-port-443',
            label: 'Blokir port 80 dan 443 menuju server ujian',
            hint: 'Mematikan akses ujian seluruh siswa.',
          },
          {
            id: 'nat-masquerade-only',
            label: 'Tambahkan rule NAT Masquerade baru tanpa filter',
            hint: 'NAT tidak menyaring port berbahaya atau ICMP flood.',
          },
          {
            id: 'reboot-every-hour',
            label: 'Jadwalkan restart router setiap satu jam',
            hint: 'Tidak menyelesaikan akar permasalahan serangan jaringan.',
          },
        ],
        wrongFeedback: {
          'drop-port-443':
            'Kurang tepat! Port 80 dan 443 adalah layanan utama aplikasi ujian yang harus tetap tersedia bagi pengguna sah.',
          'nat-masquerade-only':
            'Kurang tepat. NAT hanya menerjemahkan alamat IP, bukan menyaring serangan port 3306 maupun flood.',
          'reboot-every-hour':
            'Kurang tepat. Restart hanya memutus koneksi sementara dan tidak mengamankan server dari serangan berikutnya.',
        },
        explanation:
          'Untuk menjaga layanan publik tetap online di tengah serangan gabungan: batasi laju ICMP (`limit`) agar CPU aman, blokir total akses eksternal ke port database `3306`, serta pantau/lindungi trafik HTTP/HTTPS menggunakan inspeksi lapisan aplikasi (WAF/Logging).',
      },
    ],
  },
];

export const WINBOX_MISSIONS = [
  {
    id: 'mission-01',
    code: 'MISSION 01',
    title: 'Allow Trusted Traffic',
    goal: 'Memahami bagaimana mengizinkan koneksi yang sesuai kebijakan jaringan.',
    problem:
      'Siswa di jaringan LAN (192.168.88.0/24) perlu mengakses Web Server Praktikum (203.0.113.10) melalui protokol HTTP (port 80) atau HTTPS (port 443), melewati Router MikroTik.',
    configGoal:
      'Buat rule Firewall pada chain `forward` dengan action `accept` untuk trafik TCP dari `192.168.88.0/24` menuju port tujuan `80` (atau `443`).',
    steps: [
      'Pastikan pada canvas topologi terdapat PC Client (LAN), Router MikroTik, dan Server yang terhubung Kabel LAN (atau klik "Muat Topologi Misi").',
      'Buka menu kiri Winbox: IP > Firewall > tab Filter Rules.',
      'Klik tombol Add (+) untuk membuka modal aturan firewall.',
      'Atur Chain = forward, Action = accept, Protocol = tcp.',
      'Isi Src. Address = 192.168.88.0/24 dan Dst. Port = 80 (atau 443), lalu simpan rule dalam keadaan aktif (Enabled).',
    ],
    conceptExplanation:
      'Chain `forward` digunakan MikroTik untuk memeriksa paket yang melewati router (dari LAN ke Server/Internet). Dengan mendefinisikan sumber terpercaya dan port layanan spesifik, hanya trafik sah yang diizinkan melintas.',
    presetTopology: {
      devices: [
        { id: 'pc-1', type: 'pc', name: 'PC-Siswa-01', ip: '192.168.88.10', subnet: '255.255.255.0', gateway: '192.168.88.1', x: 110, y: 155 },
        { id: 'rt-1', type: 'router', name: 'MikroTik-SKJ', ip: '192.168.88.1', wanIp: '203.0.113.1', subnet: '255.255.255.0', gateway: '203.0.113.1', x: 340, y: 155 },
        { id: 'srv-1', type: 'server', name: 'Web-Server', ip: '203.0.113.10', subnet: '255.255.255.0', gateway: '203.0.113.1', x: 575, y: 155 },
      ],
      cables: [
        { id: 'c-1', from: 'pc-1', to: 'rt-1', fromPort: 'eth0', toPort: 'ether2-lan' },
        { id: 'c-2', from: 'rt-1', to: 'srv-1', fromPort: 'ether1-wan', toPort: 'eth0' },
      ],
      testPacket: { srcId: 'pc-1', dstId: 'srv-1', protocol: 'tcp', dstPort: '80' },
    },
    evaluate: (rules) => {
      const match = rules.find(
        (r) =>
          !r.disabled &&
          r.chain === 'forward' &&
          r.action === 'accept' &&
          (r.protocol === 'tcp' || r.protocol === 'any') &&
          (r.srcAddress.includes('192.168.88.') || r.srcAddress === '') &&
          (r.dstPort === '80' || r.dstPort === '443' || r.dstPort === '80,443')
      );
      if (match) {
        return {
          passed: true,
          message:
            'Konfigurasi tepat! Trafik terpercaya dari jaringan LAN menuju layanan web port 80/443 diizinkan melewati router pada chain forward.',
        };
      }
      return {
        passed: false,
        message:
          'Belum sesuai. Pastikan ada rule aktif (Enabled) dengan Chain=forward, Action=accept, Protocol=tcp, Src. Address=192.168.88.0/24, dan Dst. Port=80 atau 443.',
      };
    },
  },
  {
    id: 'mission-02',
    code: 'MISSION 02',
    title: 'Block Unauthorized Access',
    goal: 'Memahami bagaimana membatasi koneksi yang tidak diizinkan.',
    problem:
      'Alamat IP eksternal mencurigakan (198.51.100.25) mencoba masuk ke Router MikroTik melalui layanan administrasi Winbox (port 8291) atau SSH (port 22).',
    configGoal:
      'Buat rule Firewall pada chain `input` dengan action `drop` untuk memblokir koneksi TCP dari Src. Address `198.51.100.25` menuju port `8291` atau `22` (atau semua port dari IP tersebut).',
    steps: [
      'Buka tab Filter Rules pada IP > Firewall.',
      'Klik tombol Add (+) untuk membuat aturan pemblokiran.',
      'Pilih Chain = input (karena paket ditujukan langsung ke Router MikroTik).',
      'Pilih Action = drop, Protocol = tcp, Src. Address = 198.51.100.25, Dst. Port = 8291 (atau 22).',
      'Pastikan rule aktif dan klik Check Configuration.',
    ],
    conceptExplanation:
      'Chain `input` memproses seluruh paket yang alamat tujuannya adalah Router itu sendiri. Menggunakan `drop` membuat paket dibuang diam-diam tanpa mengirim balasan error ke penyerang.',
    presetTopology: {
      devices: [
        { id: 'atk-1', type: 'internet', name: 'Untrusted-WAN (198.51.100.25)', ip: '198.51.100.25', subnet: '255.255.255.0', gateway: '198.51.100.1', x: 110, y: 155 },
        { id: 'rt-1', type: 'router', name: 'MikroTik-SKJ', ip: '192.168.88.1', wanIp: '198.51.100.1', subnet: '255.255.255.0', gateway: '198.51.100.1', x: 350, y: 155 },
        { id: 'pc-admin', type: 'pc', name: 'PC-Admin-Lab', ip: '192.168.88.2', subnet: '255.255.255.0', gateway: '192.168.88.1', x: 580, y: 155 },
      ],
      cables: [
        { id: 'c-1', from: 'atk-1', to: 'rt-1', fromPort: 'wan', toPort: 'ether1-wan' },
        { id: 'c-2', from: 'rt-1', to: 'pc-admin', fromPort: 'ether2-lan', toPort: 'eth0' },
      ],
      testPacket: { srcId: 'atk-1', dstId: 'rt-1', protocol: 'tcp', dstPort: '8291' },
    },
    evaluate: (rules) => {
      const match = rules.find(
        (r) =>
          !r.disabled &&
          r.chain === 'input' &&
          (r.action === 'drop' || r.action === 'reject') &&
          r.srcAddress.includes('198.51.100.25') &&
          (r.dstPort === '8291' || r.dstPort === '22' || r.dstPort === '')
      );
      if (match) {
        return {
          passed: true,
          message:
            'Mantap! Koneksi berbahaya dari 198.51.100.25 menuju router pada chain input telah berhasil diblokir.',
        };
      }
      return {
        passed: false,
        message:
          'Belum sesuai. Buat rule aktif dengan Chain=input, Action=drop (atau reject), Src. Address=198.51.100.25, dan Dst. Port=8291 atau 22 (atau kosongkan port untuk blokir total dari IP tersebut).',
      };
    },
  },
  {
    id: 'mission-03',
    code: 'MISSION 03',
    title: 'Restrict Network Access',
    goal: 'Memahami pengaturan pembatasan akses jaringan.',
    problem:
      'Workstation Lab Siswa (192.168.88.50) tidak diperbolehkan mengakses Server Database (192.0.2.20) pada port MySQL (3306) demi menjaga kerahasiaan data nilai.',
    configGoal:
      'Buat rule Firewall pada chain `forward` dengan action `drop` atau `reject` untuk membatasi akses dari Src. Address `192.168.88.50` menuju Dst. Address `192.0.2.20` pada port `3306` (TCP).',
    steps: [
      'Buka Filter Rules dan klik Add (+).',
      'Pilih Chain = forward (trafik melintasi router dari PC Lab menuju Database Server).',
      'Pilih Action = reject atau drop, Protocol = tcp.',
      'Isi Src. Address = 192.168.88.50, Dst. Address = 192.0.2.20, Dst. Port = 3306.',
      'Simpan dan uji dengan Check Configuration.',
    ],
    conceptExplanation:
      'Pembatasan akses spesifik (granular access control) memastikan segmen pengguna biasa tidak bisa menyentuh port sensitif pada server database, sementara akses ke layanan lain tetap berjalan normal.',
    presetTopology: {
      devices: [
        { id: 'pc-lab', type: 'pc', name: 'PC-Lab-50', ip: '192.168.88.50', subnet: '255.255.255.0', gateway: '192.168.88.1', x: 110, y: 155 },
        { id: 'rt-1', type: 'router', name: 'MikroTik-SKJ', ip: '192.168.88.1', wanIp: '192.0.2.1', subnet: '255.255.255.0', gateway: '192.0.2.1', x: 345, y: 155 },
        { id: 'db-1', type: 'server', name: 'DB-Server', ip: '192.0.2.20', subnet: '255.255.255.0', gateway: '192.0.2.1', x: 580, y: 155 },
      ],
      cables: [
        { id: 'c-1', from: 'pc-lab', to: 'rt-1', fromPort: 'eth0', toPort: 'ether2-lan' },
        { id: 'c-2', from: 'rt-1', to: 'db-1', fromPort: 'ether3-dmz', toPort: 'eth0' },
      ],
      testPacket: { srcId: 'pc-lab', dstId: 'db-1', protocol: 'tcp', dstPort: '3306' },
    },
    evaluate: (rules) => {
      const match = rules.find(
        (r) =>
          !r.disabled &&
          r.chain === 'forward' &&
          (r.action === 'drop' || r.action === 'reject') &&
          (r.protocol === 'tcp' || r.protocol === 'any') &&
          r.srcAddress.includes('192.168.88.50') &&
          (r.dstAddress.includes('192.0.2.20') || r.dstAddress === '') &&
          r.dstPort === '3306'
      );
      if (match) {
        return {
          passed: true,
          message:
            'Berhasil! Akses PC-Lab (192.168.88.50) ke port database 3306 pada Server telah dibatasi dengan tepat.',
        };
      }
      return {
        passed: false,
        message:
          'Belum sesuai. Pastikan terdapat rule aktif dengan Chain=forward, Action=drop/reject, Protocol=tcp, Src. Address=192.168.88.50, Dst. Address=192.0.2.20, dan Dst. Port=3306.',
      };
    },
  },
  {
    id: 'mission-04',
    code: 'MISSION 04',
    title: 'Monitor Network Traffic',
    goal: 'Memahami fungsi monitoring dan pencatatan aktivitas jaringan.',
    problem:
      'Administrator ingin mencatat (log) setiap percobaan koneksi ICMP (ping) atau trafik mencurigakan menuju router/jaringan sebelum aturan lain dijalankan agar dapat dianalisis pada menu Log.',
    configGoal:
      'Buat rule Firewall dengan action `log` (pada chain `input` atau `forward`), isi komentar deskriptif (misal: `monitor-traffic`), dan pastikan rule aktif.',
    steps: [
      'Buka Filter Rules dan klik Add (+).',
      'Pilih Chain = input atau forward sesuai target pemantauan.',
      'Pilih Action = log.',
      'Pilih Protocol (misalnya icmp atau tcp) dan tambahkan Comment agar mudah dibaca di Winbox Log.',
      'Klik Check Configuration dan coba jalankan simulasi paket untuk melihat catatan log-nya!',
    ],
    conceptExplanation:
      'Action `log` tidak memblokir maupun mengizinkan secara final—paket tetap diproses ke rule berikutnya, tetapi setiap paket yang cocok akan direkam ke Log sistem lengkap dengan IP sumber, tujuan, protokol, dan port.',
    presetTopology: {
      devices: [
        { id: 'pc-1', type: 'pc', name: 'PC-Monitor-01', ip: '192.168.88.15', subnet: '255.255.255.0', gateway: '192.168.88.1', x: 120, y: 155 },
        { id: 'rt-1', type: 'router', name: 'MikroTik-SKJ', ip: '192.168.88.1', wanIp: '203.0.113.1', subnet: '255.255.255.0', gateway: '203.0.113.1', x: 350, y: 155 },
        { id: 'srv-1', type: 'server', name: 'Log-Target-Srv', ip: '203.0.113.10', subnet: '255.255.255.0', gateway: '203.0.113.1', x: 580, y: 155 },
      ],
      cables: [
        { id: 'c-1', from: 'pc-1', to: 'rt-1', fromPort: 'eth0', toPort: 'ether2-lan' },
        { id: 'c-2', from: 'rt-1', to: 'srv-1', fromPort: 'ether1-wan', toPort: 'eth0' },
      ],
      testPacket: { srcId: 'pc-1', dstId: 'rt-1', protocol: 'icmp', dstPort: '' },
    },
    evaluate: (rules) => {
      const match = rules.find((r) => !r.disabled && r.action === 'log');
      if (match) {
        return {
          passed: true,
          message:
            'Hebat! Rule pencatatan (action=log) sudah aktif. Sekarang setiap paket yang cocok akan tercatat di panel Log Winbox.',
        };
      }
      return {
        passed: false,
        message:
          'Belum sesuai. Tambahkan minimal satu rule Firewall aktif (Enabled) dengan Action=log pada chain input atau forward.',
      };
    },
  },
];

export const ACHIEVEMENTS_META = [
  {
    id: 'firewall-beginner',
    title: 'Firewall Beginner',
    description: 'Pelajari minimal 3 materi jenis firewall atau selesaikan game Connect The Firewall.',
    iconName: 'Shield',
    color: 'blue',
  },
  {
    id: 'threat-analyst',
    title: 'Threat Analyst',
    description: 'Selesaikan minimal 1 level Security Case Challenge dengan skor minimal 70%.',
    iconName: 'SearchCheck',
    color: 'cyan',
  },
  {
    id: 'network-defender',
    title: 'Network Defender',
    description: 'Selesaikan minimal 2 Misi konfigurasi di MikroTik Winbox Firewall Lab.',
    iconName: 'ShieldCheck',
    color: 'emerald',
  },
  {
    id: 'firewall-master',
    title: 'Firewall Master',
    description: 'Capai progres keseluruhan >= 85% dengan menguasai materi, challenge, dan Winbox Lab.',
    iconName: 'Award',
    color: 'amber',
  },
];
