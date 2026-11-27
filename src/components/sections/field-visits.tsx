import { Bench, Ledger, Pair, Ticket } from "./fieldbook";
import { Picture } from "./ui";
export function GalleryNotes() {
  return (
    <>
      <section className="folio details-study">
        <header>
          <h2>Tekstur dari dekat.</h2>
          <p>
            Pasangkan foto dengan lokasi pada mobil saat berdiskusi dengan
            petugas.
          </p>
        </header>
        <div>
          <figure data-motion="inspection">
            <Picture
              src="/images/kabin.webp"
              alt="Bulu kuas menyentuh celah jahitan cokelat."
            />
            <span className="inspection-rule" aria-hidden="true" />
            <figcaption>
              <strong>Di sepanjang jahitan</strong>
              <span>
                Perhatikan lipatan tempat debu berkumpul. Foto lebar jok
                membantu menemukan jahitan yang dimaksud.
              </span>
            </figcaption>
          </figure>
          <figure>
            <Picture
              src="/images/velg.webp"
              alt="Detail kuas di antara jari-jari roda."
            />
            <figcaption>
              <strong>Di balik jari-jari</strong>
              <span>
                Satu sudut dekat menunjukkan celah roda yang sulit terlihat dari
                depan. Sebutkan roda kiri atau kanan.
              </span>
            </figcaption>
          </figure>
        </div>
      </section>
      <Pair
        title="Membaca pantulan pada foto poles"
        left={[
          "Garis lampu di panel",
          "Arah garis membantu menemukan tepi kap dan bagian yang sedang dikerjakan. Ketika membandingkan kondisi mobil sendiri, ambil kembali sudut yang sama.",
        ]}
        right={[
          "Letak bantalan",
          "Foto dekat memperlihatkan titik alat menyentuh cat. Tanyakan kepada petugas bagian panel mana yang masuk cakupan kerja.",
        ]}
      />
      <Ticket
        title="Membawa foto mobil sendiri"
        body="Ambil gambar utuh untuk menunjukkan panel dan satu detail dekat sebagai pembanding. Sampaikan bagian yang berubah setelah hujan, dicuci, atau diberi produk sebelumnya."
        href="/kontak/"
        link="Siapkan pertanyaan"
      />
    </>
  );
}
export function ProcessNotes() {
  return (
    <>
      <Ledger
        title="Isi lembar penerimaan."
        intro="Gunakan catatan pendek ini saat menyerahkan kunci. Pemilik dan petugas bisa melihat kembali lokasi yang sama saat pengambilan."
        rows={[
          [
            "Identitas kendaraan",
            "Cantumkan model dan pembeda mobil yang disepakati petugas.",
          ],
          [
            "Area prioritas",
            "Sebutkan satu keluhan utama, sisi kendaraan, dan riwayat yang sudah diketahui.",
          ],
          [
            "Kesepakatan awal",
            "Catat paket, tarif yang sudah dikonfirmasi, perkiraan selesai, serta kontak yang dapat dihubungi.",
          ],
        ]}
      />
      <Bench
        title="Jika muncul temuan baru."
        body="Kadang kondisi baru terlihat setelah debu terangkat atau permukaan kering. Petugas menunjukkan letaknya dan membicarakan perubahan cakupan atau waktu sebelum melanjutkan bagian tersebut."
        image="/images/poles.webp"
        alt="Petugas mengarahkan mesin poles di atas permukaan cat."
      />
      <Pair
        title="Kunci kembali ke pemilik."
        left={[
          "Periksa area yang dicatat",
          "Lihat titik yang disepakati saat datang dan periksa barang yang dipindahkan dari kendaraan.",
        ]}
        right={[
          "Simpan petunjuk lanjutan",
          "Untuk jok atau panel yang baru dilapisi, minta petunjuk pengeringan dan penggunaan sesuai produk yang digunakan.",
        ]}
      />
    </>
  );
}
export function StudioNotes() {
  return (
    <>
      <section className="folio details-study studio-study">
        <header>
          <h2>Meja kerja eksterior dan interior.</h2>
          <p>
            Area mobil menentukan alat yang dibawa petugas dan hal yang perlu
            disepakati saat penerimaan.
          </p>
        </header>
        <div>
          <figure>
            <Picture
              src="/images/study-5233279.webp"
              alt="Bantalan mesin poles di atas panel cat putih."
            />
            <figcaption>
              <strong>Di bawah lampu inspeksi</strong>
              <span>
                Pantulan pada panel membantu petugas dan pemilik melihat bagian
                yang ingin diperiksa lebih lanjut.
              </span>
            </figcaption>
          </figure>
          <figure>
            <Picture
              src="/images/kabin.webp"
              alt="Kuas mengikuti jahitan jok."
            />
            <figcaption>
              <strong>Di ruang penumpang</strong>
              <span>
                Posisi duduk, jenis bahan dan letak noda menentukan apa yang
                perlu dibersihkan dan dikeringkan.
              </span>
            </figcaption>
          </figure>
        </div>
      </section>
      <Ledger
        title="Apa yang dicatat studio?"
        intro="Kesepakatan pemeriksaan membantu pemilik memahami luas pengerjaan sebelum meninggalkan mobil."
        rows={[
          [
            "Jejak perawatan",
            "Produk, coating atau pengecatan yang diketahui pemilik.",
          ],
          [
            "Titik acuan",
            "Bagian mobil dan kondisi awal yang ditunjukkan bersama saat datang.",
          ],
          [
            "Waktu dan ruang lingkup",
            "Paket yang dipilih, biaya yang disepakati, serta waktu pengambilan yang akan dikonfirmasi.",
          ],
        ]}
      />
      <Ticket
        title="Kunjungan pertama"
        body="Tanyakan slot pemeriksaan dan sebutkan bagian mobil yang mengganggu pemakaian sehari-hari. Studio bisa memulai dari masalah tersebut."
        href="/lokasi/"
        link="Cek lokasi & jam"
      />
    </>
  );
}
export function ContactNotes() {
  return (
    <>
      <Pair
        title="Lengkapi draf untuk petugas."
        left={[
          "Area yang paling terasa",
          "Misalnya ada noda kopi di alas jok belakang kiri. Letak, bahan, dan usia bekas membantu petugas membaca kebutuhan awal.",
        ]}
        right={[
          "Waktu mobil diperlukan",
          "Sebutkan hari yang diinginkan dan kapan kamu perlu memakai mobil lagi agar petugas dapat menyesuaikan pilihan jadwal.",
        ]}
      />
      <Ledger
        title="Setelah pesan dikirim"
        intro="Simpan tanggapan dari petugas agar kedua pihak punya acuan yang sama saat bertemu."
        rows={[
          [
            "Slot pemeriksaan",
            "Tunggu balasan tentang tanggal, jam dan titik kedatangan.",
          ],
          [
            "Catatan yang perlu dibawa",
            "Beri tahu riwayat perbaikan, bahan jok atau lapisan cat yang mungkin memengaruhi pemeriksaan.",
          ],
          [
            "Biaya akhir",
            "Konfirmasi nilai dan cakupan saat petugas sudah melihat kendaraan.",
          ],
        ]}
      />
      <Ticket
        title="Perlu mengubah janji?"
        body="Balas pada percakapan yang sama. Sertakan tanggal dan jam lama serta waktu pengganti agar petugas dapat menemukan catatan kendaraan."
      />
    </>
  );
}
export function LocationNotes() {
  return (
    <>
      <Ledger
        title="Rencanakan waktu singgah."
        intro="Pisahkan waktu datang untuk diperiksa dari waktu mengambil kendaraan setelah pekerjaan selesai."
        rows={[
          [
            "Datang pertama kali",
            "Minta titik temu atau patokan masuk dari petugas. Siapkan nomor kendaraan atau model sesuai arahan studio.",
          ],
          [
            "Menitipkan mobil",
            "Sampaikan rencana perjalanan pulang dan jam ketika kamu masih dapat dihubungi.",
          ],
          [
            "Mengambil kembali",
            "Tunggu kabar bahwa area selesai diperiksa. Usahakan hadir saat ada waktu untuk melihat hasil bersama.",
          ],
        ]}
      />
      <Pair
        title="Bila jadwal perjalanan berubah"
        left={[
          "Perkiraan tiba mundur",
          "Kirim jam tiba terbaru melalui percakapan pemesanan supaya petugas dapat memeriksa sisa waktu kerja.",
        ]}
        right={[
          "Orang lain mengambil mobil",
          "Beri tahu petugas terlebih dahulu dan tanyakan data apa yang diperlukan agar serah terima lancar.",
        ]}
      />
    </>
  );
}
export function FaqNotes() {
  return (
    <>
      <Ledger
        title="Istilah pada daftar layanan"
        intro="Gunakan arti yang sama ketika membandingkan paket dan menanyakan estimasi."
        rows={[
          [
            "Tarif mulai",
            "Harga dasar contoh untuk cakupan standar. Petugas menilai kondisi aktual sebelum menyepakati biaya.",
          ],
          [
            "Durasi pengerjaan",
            "Rentang waktu kerja per paket. Waktu tiba dan pengambilan tetap perlu disepakati.",
          ],
          [
            "Poles satu tahap",
            "Paket pemolesan dengan satu tahap pengerjaan yang direncanakan setelah inspeksi cat.",
          ],
        ]}
      />
      <Bench
        title="Kalau ada bekas yang masih terlihat."
        body="Cari kembali titik yang ditandai pada pemeriksaan awal. Minta petugas menjelaskan apa yang sudah dikerjakan dan apakah bekas tersebut berada dalam cakupan paket."
        image="/images/study-35149468.webp"
        alt="Petugas memeriksa bagian mobil dengan alat poles."
        href="/panduan/serah-terima/"
        link="Baca panduan serah terima"
      />
      <Ticket
        title="Pertanyaan tentang jadwal tertentu?"
        body="Siapkan model mobil, hari pilihan dan waktu paling lambat kendaraan perlu kembali. Bawa ketiganya saat bertanya kepada studio."
        href="/kontak/"
        link="Buat draf pertanyaan"
      />
    </>
  );
}
export function ArrivalNotes() {
  return (
    <>
      <Ledger
        title="Sesuaikan bawaan dengan paket."
        intro="Biarkan petugas melihat titik yang kamu catat saat menentukan cakupan."
        rows={[
          [
            "Cuci bodi dan roda",
            "Sebutkan stiker, aksesori longgar atau bekas yang masih terlihat setelah bodi kering.",
          ],
          [
            "Perawatan kabin",
            "Kosongkan tempat duduk dan laci yang ingin dikerjakan. Beri tahu jika kursi anak masih terpasang.",
          ],
          [
            "Pemolesan cat",
            "Bila ada, siapkan riwayat pengerjaan panel atau produk pelindung yang pernah digunakan.",
          ],
        ]}
      />
      <Bench
        title="Catatan pendek di ponsel"
        body="Jok belakang kiri terkena kopi akhir pekan lalu. Saya belum memakai cairan pembersih dan perlu mobil kembali sebelum sore."
        quote
        image="/images/kabin.webp"
        alt="Petugas membersihkan lipatan di jok cokelat."
      />
      <Pair
        title="Ketika menyerahkan kunci"
        left={[
          "Tunjukkan tanda pertama",
          "Mulai dari titik yang membuatmu ingin datang. Cocokkan foto atau catatan dengan bagian mobilnya.",
        ]}
        right={[
          "Simpan kontak dan waktu",
          "Tanyakan siapa yang mengabari bila waktu selesai bergeser. Catat cara bertemu kembali saat pengambilan.",
        ]}
      />
    </>
  );
}
