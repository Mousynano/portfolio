## Masalah sehari-harinya

Memperbarui aplikasi pada satu server biasanya cukup sederhana. Sekarang bayangkan pekerjaan yang sama untuk beberapa pelanggan: pengaturan, aturan jaringan, dan cara pemulihannya berbeda-beda. Menyalin file sambil mengingat versi mana berada di server mana cepat menjadi rumit.

Di PT Sakura System Solutions, saya menginisiasi Deployee untuk membuat koordinasi tersebut lebih jelas. Ini adalah sistem deployment internal: tempat untuk menyiapkan pengiriman software, mengirim pekerjaan ke lingkungan tujuan, dan memeriksa hasilnya.

## Peran saya

Sebagai IT Infrastructure Intern, saya menjadi implementer utama dan bekerja bersama tim Development serta Infrastructure dalam penyusunan kebutuhan dan pengujian penerimaan. Kontribusi saya mencakup backend Go, komunikasi server-agent, antarmuka React, integrasi Docker, state persisten, dan alur operasional.

Rollout internal yang terdokumentasi mencakup dua server production dan tiga agen deployment. Angka ini menggambarkan penggunaan internal pada CV Desember, bukan klaim bahwa setiap build berikutnya sudah lolos kualifikasi production.

## Mengapa memakai server dan agen

Server mengoordinasikan pekerjaan. Agen berada di dekat aplikasi dan menjalankan operasi lokal. Agen memulai request ke server, sehingga target tidak perlu membuka port manajemen inbound tambahan hanya untuk menerima pekerjaan.

Desain ini mengikuti batasan praktis: alat deployment perlu menyesuaikan diri dengan jaringan yang tersedia. Sistem tidak bisa mengasumsikan setiap pelanggan akan mengubah firewall atau mengizinkan akses SSH inbound.

## Membuat alurnya mudah dipahami

Definisi aplikasi menjelaskan apa yang perlu berjalan beserta konfigurasinya. Deployment menghubungkan definisi tersebut dengan lingkungan tujuan. Operator menyiapkan dan menyetujui perubahan, lalu agen melaporkan hasil eksekusi lokal.

Pekerjaan saya meliputi:

- deployment plan dan operasi lifecycle aplikasi yang eksplisit;
- konfigurasi environment, jaringan, dan batas kepemilikan storage persisten;
- task runtime asinkron, perilaku pembatalan, dan receipt operasi;
- penyimpanan state alur kerja agar bertahan saat service restart;
- pengamatan runtime, log, dan validasi kesehatan;
- jalur recovery serta pengujian penerimaan untuk kegagalan dan operasi terputus.

Memisahkan intent dari kondisi runtime yang teramati itu penting. Request yang diterima belum berarti aplikasi sudah mencapai kondisi yang diminta.

## Keputusan berubah seiring perkembangan

Iterasi sebelumnya mengeksplorasi managed blue-green deployment dan recovery Last Known Good otomatis. Scope V2 menghapus managed blue-green dan menunda LKG otomatis, dengan arah manual rollback dan transactional recovery.

Ide sebelumnya tetap menjadi bagian sejarah proyek. Fitur tersebut tidak ditampilkan sebagai kemampuan terkini yang sudah sepenuhnya dikualifikasi. Rollback juga tidak berarti membatalkan sembarang penulisan ke sistem eksternal atau memulihkan memori proses.

## Bukti dan batas saat ini

Build terbaru yang ditinjau adalah **v2.1.0, 10 Desember 2026, snapshot3**. Statusnya kandidat kualifikasi yang berfokus pada pembatalan task runtime, persistensi, dan batas kompensasi.

Handoff mencatat pemeriksaan lokal Go, race, frontend, migrasi, dan paket yang lulus. Dokumen yang sama mencatat bahwa kualifikasi pada host Docker nyata, live upgrade, dan penerimaan browser belum dilakukan untuk kandidat tersebut. Penerimaan production/stable masih terbuka.

Pencapaian engineering-nya adalah membangun dan mengembangkan sistem pengiriman software internal di bawah batasan operasional nyata. Batas kualifikasi saat ini juga menjadi bagian ceritanya. Konfigurasi pelanggan, kredensial, dan data operasional internal tidak dipublikasikan dalam case study ini.
