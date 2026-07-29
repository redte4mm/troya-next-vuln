import { PrismaClient } from "@prisma/client";
import { createHash } from "crypto";

const prisma = new PrismaClient();

const sha1 = (s: string) => createHash("sha1").update(s).digest("hex");

async function main() {
  // Bersihkan (idempoten untuk seed ulang).
  await prisma.$executeRawUnsafe("DELETE FROM `berita`");
  await prisma.$executeRawUnsafe("DELETE FROM `galeri`");
  await prisma.$executeRawUnsafe("DELETE FROM `laporan_insiden`");
  await prisma.$executeRawUnsafe("DELETE FROM `login`");

  // ---- login (1 admin) ----
  await prisma.user.create({
    data: { id: 1, username: "admin", password: sha1("password123") },
  });

  // ---- berita ----
  await prisma.berita.createMany({
    data: [
      {
        id_berita: 10,
        judul: "Tim Redaksi CSIRT Kota Troya",
        isi: `<p><strong>Kota Troya</strong> &ndash; Tim Tanggap Insiden Siber Kota Troya (Troya CSIRT) berhasil menggagalkan upaya serangan siber jenis ransomware yang menargetkan sistem layanan publik milik pemerintah kota pada Selasa (20/5). Serangan ini terdeteksi melalui sistem pemantauan dini CSIRT dan langsung direspons dalam waktu kurang dari 30 menit.</p>

<p>Serangan tersebut berusaha mengenkripsi data penting di sektor administrasi kependudukan dan perizinan online. Berkat penerapan protokol keamanan dan koordinasi cepat antarinstansi, upaya tersebut berhasil dihentikan sebelum berdampak pada layanan masyarakat.</p>

<p>&ldquo;Ini adalah bukti pentingnya kesiapan dan kolaborasi dalam menghadapi ancaman siber,&rdquo; ujar Kepala Troya CSIRT, Ibu Ratri Widyaningsih.</p>

<p>Untuk informasi lebih lanjut dan pelaporan insiden, masyarakat dapat mengunjungi situs resmi CSIRT Kota Troya di https://csirt.troya.go.id atau menghubungi pusat layanan 24 jam di 1500-019.</p>`,
        foto: "628d4d293567213fb30a0060_hero-prevent-ransomware-attacks-on-your-organization.jpg",
        tanggal: new Date("2025-05-24"),
        sumber: "Tim Redaksi CSIRT Kota Troya",
      },
      {
        id_berita: 11,
        judul: "CSIRT Kota Troya Luncurkan Program Edukasi Keamanan Siber untuk ASN dan Pelajar",
        isi: `<p><strong>Kota Troya</strong> &ndash; Dalam rangka meningkatkan kesadaran dan literasi digital di kalangan Aparatur Sipil Negara (ASN) serta generasi muda, CSIRT Kota Troya resmi meluncurkan program edukasi bertajuk <strong>&quot;Troya Cyber Aware 2025&quot;</strong>.</p>

<p>Kegiatan ini diawali dengan pelatihan dasar keamanan digital untuk ratusan ASN dari 34 perangkat daerah di Aula Balai Kota Troya pada Senin (19/5). Pelatihan ini mencakup topik pengenalan serangan phishing, penggunaan sandi kuat, dan langkah-langkah menghadapi insiden siber.</p>

<p>&ldquo;Ancaman siber tidak mengenal usia. Oleh karena itu, edukasi menjadi pilar utama kami,&rdquo; ujar Koordinator Edukasi dan Sosialisasi CSIRT Kota Troya, Bapak Daniel Prasetyo.</p>`,
        foto: "e6ec86d140147e8dc72514dbd2af546f.jpg",
        tanggal: new Date("2025-05-24"),
        sumber: "Humas CSIRT Kota Troya",
      },
      {
        id_berita: 12,
        judul: "Troya CSIRT Perkuat Sistem Deteksi Dini dengan Integrasi SIEM Lokal",
        isi: `<p><strong>Kota Troya</strong> &ndash; CSIRT Kota Troya resmi mengumumkan implementasi sistem SIEM (Security Information and Event Management) lokal untuk memperkuat kemampuan deteksi dini terhadap ancaman siber.</p>

<p>&ldquo;Sistem SIEM memungkinkan kami untuk secara real-time memonitor dan menganalisis log aktivitas jaringan dari berbagai sistem milik pemerintah daerah,&rdquo; kata Kepala Bidang Teknologi CSIRT Kota Troya, Andika Mahesa.</p>

<p>Dalam tahap awal, sistem ini diintegrasikan ke 15 sistem kritikal termasuk Dinas Komunikasi, Dinas Kesehatan, dan layanan e-Gov.</p>`,
        foto: "a.jpg",
        tanggal: new Date("2025-05-24"),
        sumber: "Redaksi Keamanan Digital, CSIRT Kota Troya",
      },
    ],
  });

  // ---- galeri ----
  await prisma.galeri.createMany({
    data: [
      {
        id_galeri: 27,
        judul: "Workshop Keamanan Siber untuk ASN",
        isi: `<p>Pelatihan dasar keamanan digital bagi ASN se-Kota Troya. Fokus pada pencegahan phishing dan praktik keamanan password.</p>`,
        foto: "WhatsApp-Image-2024-10-21-at-13.05.04-1-1024x683.jpeg",
        tanggal: new Date("2025-05-24"),
        author: "Humas CSIRT Kota Troya",
      },
      {
        id_galeri: 28,
        judul: "Sekolah Aman Digital",
        isi: `<p>Sosialisasi literasi digital dan privasi online untuk pelajar. Interaktif dan edukatif, dengan simulasi kasus nyata.</p>`,
        foto: "jZ4LEXH0JV.jpg",
        tanggal: new Date("2025-05-24"),
        author: "Tim Edukasi Siber CSIRT",
      },
      {
        id_galeri: 29,
        judul: "Kunjungan Kerja ke CSIRT Provinsi",
        isi: `<p>Benchmarking dan koordinasi penguatan sistem keamanan antar-CSIRT di tingkat provinsi.</p>`,
        foto: "DSCF8522.jpeg",
        tanggal: new Date("2025-05-24"),
        author: "Sekretariat CSIRT Kota Troya",
      },
    ],
  });

  // ---- laporan_insiden (plaintext, sesuai csirt.sql; sandidata di-exclude) ----
  await prisma.laporanInsiden.createMany({
    data: [
      {
        id: 1,
        nama: "Samsudin Awaludin",
        email: "samsudin@gmail.com",
        nomor_hp: "08123452442",
        instansi: "Kota Troya",
        jabatan: "Staf",
        jenis_insiden: "DDoS",
        deskripsi:
          "Terjadi serangan DDoS yang menargetkan server utama Troya. Lalu lintas masuk melonjak hingga 10 Gbps sehingga layanan web dan email tidak dapat diakses.",
        bukti_file: "2/bukti.png",
        ktp_file: "2/ktp.jpeg",
        tanggal: new Date("2025-05-24T02:06:50"),
        status: "Selesai",
        catatan: "Aman terkendali, sudah dipasang anti DDoS",
      },
      {
        id: 2,
        nama: "Udin Wijaya",
        email: "udin.mau@gmail.com",
        nomor_hp: "081223452443",
        instansi: "Diskominfo",
        jabatan: "Admin",
        jenis_insiden: "Web Defacement",
        deskripsi:
          "Situs web resmi dev.troya mengalami peretasan pada halaman utama. Tampilan diubah menampilkan pesan propaganda.",
        bukti_file: "3/bukti.png",
        ktp_file: "3/ktp.jpeg",
        tanggal: new Date("2025-05-24T03:14:23"),
        status: "Menunggu",
        catatan: null,
      },
      {
        id: 3,
        nama: "Admin Komunitas Siber",
        email: "admin-siber@gmail.com",
        nomor_hp: "08974421111",
        instansi: "Komunitas Siber",
        jabatan: "Pentester",
        jenis_insiden: "Phishing",
        deskripsi:
          "Beberapa pegawai menerima email mencurigakan dengan tautan ke situs tiruan yang menyerupai halaman login internal.",
        bukti_file: "4/bukti.png",
        ktp_file: "4/ktp.jpeg",
        tanggal: new Date("2025-05-24T03:48:52"),
        status: "Menunggu",
        catatan: null,
      },
    ],
  });

  console.log("Seed selesai: 1 admin, 3 berita, 3 galeri, 3 laporan insiden.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
