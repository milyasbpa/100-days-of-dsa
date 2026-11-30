# Bedah Algoritma: Two Pointers (LeetCode #167: Two Sum II)

---

## 1. Teks Soal Asli

> *"Given an array of integers `numbers` that is already **sorted**, find **two numbers** such that they **add up to a specific target** number."*

**Terjemahan Santai:**  
Diberikan deret angka yang **sudah terurut dari kecil ke besar**, temukan **dua posisi angka** yang kalau dijumlahkan hasilnya pas sama dengan angka **target**.

---

## 2. Bedah Petunjuk Soal: Berapa Aktor yang Kita Butuhkan?

Dari kalimat soal di atas, ada 3 petunjuk utama:
* **Petunjuk 1:** *"find two numbers"* (cari 2 angka).
* **Petunjuk 2:** *"add up to a specific target"* (jumlahkan kedua angka dan cocokkan dengan target).
* **Petunjuk 3:** *"already sorted"* (angkanya sudah terurut dari kecil ke besar).

Di dalam pemrograman, variabel pada dasarnya hanya terbagi menjadi 2 jenis:
1. **Aktor Pencari (Navigasi):** Variabel yang bertugas menunjuk posisi mana yang sedang kita lihat (seperti jari tangan).
2. **Aktor Penyimpan (Holder):** Variabel yang bertugas mencatat hasil perhitungan atau rekor.

#### Mari kita tentukan variabelnya dari petunjuk:
* Dari Petunjuk 1 (*"cari 2 angka"*), kita butuh **2 Aktor Pencari**:
  - Penunjuk 1: `left`
  - Penunjuk 2: `right`
* Dari Petunjuk 2 (*"jumlahkan kedua angka"*), kita butuh **1 Aktor Penyimpan Sementara**:
  - `currentSum` (untuk menyimpan hasil penjumlahan angka di penunjuk kiri + penunjuk kanan).

> **Total Variabel:**  
> **2 untuk mencari** (`left`, `right`) + **1 untuk menyimpan** (`currentSum`).  
> Pas 3 variabel, tidak ada yang mengada-ada.

---

## 3. Di Mana Posisi Awal Kedua Aktor Pencari? (Kenapa Ujung Kiri & Kanan?)

Ini pertanyaan yang paling sering membingungkan:  
*Kenapa penunjuknya harus ditaruh di **ujung paling kiri (0)** dan **ujung paling kanan (terakhir)**? Kenapa gak ditaruh berdampingan saja di kiri dua-duanya (`left = 0` dan `right = 1`)?*

Mari kita uji kedua skenario ini:

### Skenario A: Kalau mulai berdampingan di kiri (`left = 0`, `right = 1`)
Misal deretnya: `[2, 4, 7, 11, 15]`, Target = **18**.
* Kita mulai: Jari 1 di angka `2`, Jari 2 di angka `4` $\to$ Jumlah = $6$ *(Kekecilan)*.
* Biar membesar, Jari 2 maju ke `7` $\to 9$ *(Masih kekecilan)*.
* Jari 2 maju ke `11` $\to 13$ *(Masih kekecilan)*.
* Jari 2 maju ke `15` $\to 17$ *(Masih kekecilan)*.
* **Jari 2 sekarang mentok di ujung kanan!** Terus apa yang harus kita lakukan?
* Jari 1 harus geser ke `4`, dan Jari 2 **terpaksa harus ditarik mundur lagi ke awal** di sebelah Jari 1 (yaitu angka `7`)!
* **Masalahnya:** Jari 2 harus bolak-balik menyisir dari awal berkali-kali (*loop di dalam loop / brute force*). Petunjuk bahwa deret ini *"sudah terurut"* jadi **sama sekali sia-sia dan gak terpakai** karena kita tetap menyisir semua kombinasi secara buta.

### Skenario B: Kalau mulai dari dua kutub ekstrem (Ujung Kiri & Ujung Kanan)
Kenapa harus di ujung paling kiri dan paling kanan?
Karena petunjuk ke-3 bilang deretnya **sudah terurut**:
* Ujung paling kiri adalah **Angka Terkecil**.
* Ujung paling kanan adalah **Angka Terbesar**.

Memegang angka terkecil dan angka terbesar memberi kita **SETIR KEMUDI YANG JELAS**:
* Misal: Jari Kiri di `2` (terkecil), Jari Kanan di `15` (terbesar). Jumlah = $2 + 15 = 17$.
* Target kita 18. Hasil kita ($17$) **kekecilan**!
* Sekarang pikirkan logikanya: Angka `15` adalah angka paling besar yang ada di dunia deret ini. Kalau angka `2` dipasangkan dengan angka paling besar saja hasilnya masih kurang dari 18, **apakah angka `2` ini masih punya harapan jika dipasangkan dengan angka lain?**
* **Tidak mungkin!** Karena angka selain 15 pasti lebih kecil dari 15.
* Artinya: Angka `2` sudah **pasti gagal** untuk selamanya! Kita bisa langsung buang angka `2` tanpa ragu dengan memajukan jari kiri (`left++`).

> **Kesimpulan Posisi:**  
> Dengan menaruh penunjuk di **ujung kiri (paling kecil)** dan **ujung kanan (paling besar)**, kedua jari **TIDAK PERNAH HARUS MUNDUR LAGI KE AWAL**. Setiap langkah langsung membuang satu angka yang pasti salah. Prosesnya jadi super cepat ($O(N)$).

---

## 4. Menyiapkan Mesin (Engine / Pergerakan)

Bagaimana cara mereka mencari? Dengan cara **saling mendekat**: Jari kiri melangkah ke kanan, Jari kanan melangkah ke kiri.

#### Kapan mesinnya harus berhenti?
Mesin boleh terus berjalan selama Jari Kiri **belum tabrakan atau melewati** Jari Kanan (`left < right`). Kalau sudah tabrakan, berarti semua angka sudah kita periksa dan tidak ada pasangan yang cocok.

Karena pergerakan ini berhenti berdasarkan **kondisi batas** (bukan jumlah putaran yang pasti), maka mesin yang kita pakai adalah **`while`**:

```typescript
while (left < right) {
    // Mesin bergerak saling mendekat selama belum tabrakan
}
```

---

## 5. Menyiapkan Alarm & Koreksi Gerakan

Di setiap langkah pergerakan mesin, kita isi variabel penyimpan kita:
`const currentSum = numbers[left] + numbers[right];`

Lalu kita pasang sensor / alarmnya. Ada 3 kemungkinan kondisi:

1. **`currentSum === target` (Kondisi Pas / Menang):**
   * Jumlahnya sudah tepat! Langsung kembalikan posisi kedua jari `[left + 1, right + 1]`. Selesai!

2. **`currentSum > target` (Kondisi Kegemukan / Terlalu Besar):**
   * *Alarm berbunyi:* "Hasilnya kebesaran!"
   * *Koreksi:* Biar jumlahnya mengecil, kita harus menurunkan angka yang besar. Karena angka besar ada di sebelah kanan, maka **jari kanan mundur satu langkah ke kiri (`right--`)**.

3. **`currentSum < target` (Kondisi Kekurusan / Terlalu Kecil):**
   * *Alarm berbunyi:* "Hasilnya kekecilan!"
   * *Koreksi:* Biar jumlahnya membesar, kita harus menaikkan angka yang kecil. Karena angka kecil ada di sebelah kiri, maka **jari kiri maju satu langkah ke kanan (`left++`)**.

---

## 6. Hasil Akhir (Kode Utuh TypeScript)

Semua langkah logika di atas sekarang mengalir menjadi kode yang sangat rapi dan mudah dibaca:

```typescript
function twoSum(numbers: number[], target: number): number[] {
    // 1. Aktor Pencari (Dua ujung ekstrem: paling kecil & paling besar)
    let left = 0;
    let right = numbers.length - 1;

    // 2. Mesin (Berjalan saling mendekat selama belum berpapasan)
    while (left < right) {
        // Aktor Penyimpan (Menghitung jumlah dua angka saat ini)
        const currentSum = numbers[left] + numbers[right];

        // 3. Alarm & 4. Koreksi
        if (currentSum === target) {
            // Pas: Kembalikan posisi kedua jari (+1 karena soal minta index mulai dari 1)
            return [left + 1, right + 1];
        } else if (currentSum > target) {
            // Terlalu besar: Mundurkan jari kanan agar angka berkurang
            right--;
        } else {
            // Terlalu kecil: Majukan jari kiri agar angka bertambah
            left++;
        }
    }

    return [];
}
```

---

## 7. Ringkasan 5 Langkah Mental (Bisa Dipakai di Semua Soal)

1. **Aktor:** Tentukan variabel navigasi (pencari) dan variabel memori (penyimpan) dari petunjuk soal.
2. **Posisi Awal:** Tentukan di mana aktor mulai berdiri berdasarkan sifat fisik datanya (kenapa di ujung kiri & kanan, bukan berdampingan).
3. **Mesin:** Tentukan kapan mesin jalan dan kapan berhenti (`for` kalau jumlah langkah pasti, `while` kalau berdasarkan batas kondisi).
4. **Alarm:** Deteksi apakah kondisinya saat ini sudah pas, kebesaran, atau kekecilan.
5. **Koreksi:** Gerakkan aktor yang tepat untuk menyeimbangkan keadaan menuju target.
