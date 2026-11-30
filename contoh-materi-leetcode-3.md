# Bedah Algoritma: Sliding Window (LeetCode #3)
> **Topik:** Longest Substring Without Repeating Characters  
> **Tingkat Kesulitan:** Medium  
> **Bahasa Pemrograman:** TypeScript  

---

## 1. Teks Soal Asli (LeetCode)

> *"Given a string `s`, find the length of the longest substring without duplicate characters."*

**Terjemahan santai:**  
Diberikan sebuah teks (`s`), cari **berapa panjang potongan teks (substring) terpanjang** yang **tidak ada huruf kembarnya**.

---

## 2. Bedah Kata Kunci: Dari Mana Variabel Lahir? (Rumus T-C-S)

Banyak pemula bingung: *"Kenapa tiba-tiba butuh 3 variabel? Kenapa gak 2 atau 4? Tahu dari mana?"*  
Jawabannya ada di **3 potongan kalimat dalam soal itu sendiri**:

```
[KLAUSA 1: TARGET]     "find the length of the longest..."
[KLAUSA 2: KOORDINAT]  "...substring..."
[KLAUSA 3: STATUS]     "...without duplicate characters."
```

Setiap soal algoritma variabelnya bisa kita bedah pakai **Rumus T-C-S**:

| Kata di Soal | Arti Logikanya | Variabel yang Dibuat | Kenapa Butuh Ini? |
| :--- | :--- | :--- | :--- |
| **1. Target (Piala)**: *"length of the longest"* | Soal minta kita mengembalikan sebuah **angka rekor**. | `let maxLen = 0;` | Komputer harus punya tempat mencatat angka rekor tertinggi sejauh ini biar gak lupa saat lanjut jalan. |
| **2. Coordinate (Batas)**: *"...substring..."* | Potongan teks di memori komputer itu cuma kumpulan index: dari index awal sampai index akhir. | `let left = 0;` | Menandai batas kiri jendela. (Batas kanan `right` diurus otomatis oleh perulangan `for`). |
| **3. State (Memori)**: *"...without duplicates"* | Komputer gak punya mata. Biar tahu sebuah huruf itu kembar atau belum pernah ada, komputer wajib mencatat daftar huruf yang sedang ada di dalam jendela. | `const seen = new Set<string>();` | `Set` adalah struktur data yang bisa cek *"huruf ini udah ada belum?"* dalam waktu instan $O(1)$. |

> 💡 **Kesimpulan:** 3 variabel lahir murni karena ada 3 permintaan dari soal: **Piala** (`maxLen`), **Batas** (`left`), dan **Buku Catatan** (`seen`).

---

## 3. Cerita Analogi Dunia Nyata: "Klub Pesta Eksklusif"

Biar gampang dibayangin anak SMP, kita ubah masalah ini jadi cerita:

Bayangkan kamu adalah manajer sebuah **Klub Pesta Eksklusif**. Aturan klub ini cuma satu:  
**"Gak boleh ada dua tamu dengan nama yang sama di dalam ruangan secara bersamaan!"**

1. Ada antrean panjang tamu di luar.
2. Tamu baru masuk lewat **Pintu Depan** (diwakili index `right`).
3. Kalau tamu yang mau masuk namanya **sudah ada** di dalam ruangan, satpam **TIDAK BOLEH** langsung membiarkan dia masuk.
4. Satpam harus membuka **Pintu Belakang** (diwakili index `left`), lalu mengusir tamu paling lama satu per satu keluar klub, sampai nama yang kembar tadi pergi.
5. Setelah ruangan bersih dari kembaran, tamu baru boleh resmi masuk!
6. Manajer mengambil foto dan mencatat rekor: *"Berapa jumlah tamu terbanyak yang pernah ada di dalam ruangan tanpa ada yang kembar?"*

---

## 4. Kenapa Urutan Kodenya Harus Seperti Itu? (Protokol Urutan)

Pernah gak kamu bingung: *"Kenapa kode pengusiran (`while`) harus di atas sebelum memasukkan tamu (`Set.add`)? Kenapa ngitung rekor (`Math.max`) ditaruh paling bawah?"*

Ini alasan logikanya:

```
[LANGKAH 1] Cek Pelanggaran di Pintu (while seen.has)
            Kalau tamu baru bikin aturan rusak, usir dulu orang dari pintu belakang (left++)
            sampai ruangan kembali BERSIH.

[LANGKAH 2] Masukkan Tamu Baru Resmi ke Ruangan (seen.add)
            Sekarang ruangan sudah aman, masukkan tamu baru ke catatan klub.

[LANGKAH 3] Catat Rekor (Math.max)
            SEKARANG dan HANYA SEKARANG ruangan berstatus SAH.
            Kamu baru boleh mengukur ukuran ruangan saat kondisinya sah!
```

### Apa yang terjadi kalau urutannya diacak-acak?
* **Kalau tamu baru dimasukkan duluan (`seen.add`) baru dicek?**  
  Namanya udah terlanjur masuk buku catatan! Saat dicek di `while`, satpam bakal bingung dan mengusir orang sembarangan sampai tamunya habis semua. Data jadi rusak!
* **Kalau rekor diukur di awal?**  
  Kamu mencatat rekor ruangan yang isinya masih ada pelanggaran (duplikat). Rekormu jadi palsu!

---

## 5. Tabel Translasi: Dari Pikiran Manusia ke Kode TypeScript

Sebelum menulis kode, ini kamus penerjemah dari apa yang kita bayangkan ke sintaks aslinya:

| Apa yang Dipikirkan Otak Kita | Baris Kode TypeScript | Kenapa Sintaks Ini yang Dipakai? |
| :--- | :--- | :--- |
| "Ayo periksa antrean tamu satu per satu dari awal sampai habis" | `for (let right = 0; right < s.length; right++)` | Pakai `for` karena kita tahu pasti harus jalan maju dari orang pertama sampai orang terakhir. |
| "Tamu yang lagi berdiri di depan pintu" | `const char = s[right];` | Mengambil huruf di posisi index saat ini. |
| "Selama nama orang ini udah ada di dalam klub, usir orang dari pintu belakang!" | `while (seen.has(char)) { ... }` | Pakai `while` (bukan `if`) karena kita gak tahu harus mengusir berapa orang (bisa 1 orang, bisa 3 orang) sampai namanya hilang. |
| "Hapus nama orang yang diusir dari buku tamu, lalu geser pintu belakang maju" | `seen.delete(s[left]); left++;` | Menghapus huruf lama dari `Set` dan memajukan index `left`. |
| "Silakan masuk, catat namamu di buku tamu" | `seen.add(char);` | Menambahkan huruf baru ke dalam `Set`. |
| "Berapa kapasitas ruangan sekarang? Update rekor kalau ini rekor baru!" | `maxLen = Math.max(maxLen, right - left + 1);` | Rumus menghitung jarak antara pintu depan dan pintu belakang adalah `(right - left + 1)`. |

---

## 6. Kode Solusi Lengkap (TypeScript)

Berikut kode lengkapnya yang bersih dan siap di-copy:

```typescript
function lengthOfLongestSubstring(s: string): number {
    // 1. Deklarasi 3 Aktor (Target, Batas, Memori)
    let maxLen = 0;                  // Target: Menyimpan angka rekor terpanjang
    let left = 0;                    // Batas: Pintu belakang ruangan
    const seen = new Set<string>();  // Memori: Buku tamu daftar huruf yang ada di ruangan

    // 2. Mesin: Pintu depan berjalan memeriksa setiap huruf
    for (let right = 0; right < s.length; right++) {
        const incomingChar = s[right];

        // 3. Alarm & Koreksi: Kalau huruf ini sudah ada di dalam,
        // usir huruf dari pintu belakang sampai duplikatnya hilang
        while (seen.has(incomingChar)) {
            seen.delete(s[left]);
            left++; // Pintu belakang maju
        }

        // 4. Masukkan huruf baru ke ruangan
        seen.add(incomingChar);

        // 5. Ukur panjang jendela yang SAH sekarang, perbarui rekor tertinggi
        maxLen = Math.max(maxLen, right - left + 1);
    }

    return maxLen;
}
```

---

## 7. Analisis Kompleksitas (Big-O)

* **Time Complexity (Waktu): $O(N)$**  
  Walaupun ada `while` di dalam `for`, ini **BUKAN** $O(N^2)$.  
  Kenapa? Karena setiap huruf di string paling banyak hanya diproses 2 kali: **sekali masuk** lewat `right`, dan **sekali keluar** lewat `left`. Jika panjang teks 10 huruf, paling banyak ada 20 langkah operasi.
* **Space Complexity (Memori): $O(\min(N, M))$**  
  Memori yang kita pakai cuma `Set` untuk menampung huruf-huruf unik. Paling banyak sebanyak variasi karakter yang ada (huruf alfabet/simbol).

---

## 8. Pertanyaan untuk Diskusi (Bahan Postingan LinkedIn)

Di akhir postingan LinkedIn, kamu bisa taruh kalimat pancingan interaksi seperti ini:

> *"Kalau menurut teman-teman, kenapa rumus panjang window itu `(right - left + 1)` dan bukan cuma `(right - left)` saja? Ada yang tahu kenapa harus ada `+ 1`? Tulis di komentar ya!"*
