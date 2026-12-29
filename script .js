function cekBeasiswa() {

    let aktif = document.getElementById("aktif").value;
    let ekonomi = document.getElementById("ekonomi").value;
    let dokumen = document.getElementById("dokumen").value;

    let hasil = document.getElementById("hasil");

    if (aktif === "ya" && ekonomi === "ya" && dokumen === "ya") {

        hasil.innerHTML = "Selamat! Kamu memenuhi kriteria awal simulasi beasiswa.";

    } else {

        hasil.innerHTML = "Maaf, kamu belum memenuhi seluruh kriteria awal simulasi beasiswa.";

    }

}