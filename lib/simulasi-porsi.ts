import { hargaBetina, hargaJantan } from "./harga-aqiqah";

export type MenuAqiqah = "sate" | "bistik";

// Simulasi pembagian matematika, mengikuti contoh 5 tusuk sate per porsi
// dalam panduan Farhan. Bukan jaminan isi/biaya nasi box atau jumlah hewan ibadah.
export function simulasiPorsi(jumlah: number, menu: MenuAqiqah) {
  if (!Number.isSafeInteger(jumlah) || jumlah < 1 || jumlah > 100) return [];
  const perluSate = jumlah * 5;
  return ([{ jenis: "Betina", daftar: hargaBetina }, { jenis: "Jantan", daftar: hargaJantan }]).flatMap(({ jenis, daftar }) => {
    const paket = daftar.find((p) => Number(p.tengkleng) >= jumlah && Number(p[menu]) >= (menu === "sate" ? perluSate : jumlah));
    return paket ? [{ jenis, ...paket }] : [];
  });
}
