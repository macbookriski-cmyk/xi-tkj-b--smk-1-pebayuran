// EDIT DATA WEBSITE DI FILE INI. Simpan perubahan, lalu commit/push ke GitHub.
const DATA = {
  jumlahSiswa: null, // ubah menjadi angka, contoh: 36
  waliKelas: "[Isi nama wali kelas]",
  jadwalPelajaran: [
    {hari:"Senin",jam:"07.00–08.30",mapel:"[Mata pelajaran]",guru:"[Nama guru]"},
    {hari:"Senin",jam:"08.30–10.00",mapel:"[Mata pelajaran]",guru:"[Nama guru]"},
    {hari:"Selasa",jam:"07.00–08.30",mapel:"[Mata pelajaran]",guru:"[Nama guru]"},
    {hari:"Rabu",jam:"07.00–08.30",mapel:"[Mata pelajaran]",guru:"[Nama guru]"},
    {hari:"Kamis",jam:"07.00–08.30",mapel:"[Mata pelajaran]",guru:"[Nama guru]"},
    {hari:"Jumat",jam:"07.00–08.30",mapel:"[Mata pelajaran]",guru:"[Nama guru]"}
  ],
  piket: [
    {hari:"Senin",anggota:"[Nama siswa 1, 2, 3]"},
    {hari:"Selasa",anggota:"[Nama siswa 1, 2, 3]"},
    {hari:"Rabu",anggota:"[Nama siswa 1, 2, 3]"},
    {hari:"Kamis",anggota:"[Nama siswa 1, 2, 3]"},
    {hari:"Jumat",anggota:"[Nama siswa 1, 2, 3]"}
  ],
  pengumuman: [
    {judul:"Selamat datang di website XI TKJ B",isi:"Website ini menjadi pusat informasi kelas. Periksa pengumuman secara berkala."},
    {judul:"Pengumuman kelas",isi:"[Tulis informasi terbaru kelas di sini.]"}
  ],
  uangKas: [
    {nama:"[Nama siswa]",periode:"[Bulan]",nominal:"Rp[Nominal]",status:"[Lunas/Belum]"},
    {nama:"[Nama siswa]",periode:"[Bulan]",nominal:"Rp[Nominal]",status:"[Lunas/Belum]"}
  ],
  struktur: [
    {jabatan:"Wali Kelas",nama:"[Nama wali kelas]"},
    {jabatan:"Ketua Kelas",nama:"[Nama ketua]"},
    {jabatan:"Wakil Ketua",nama:"[Nama wakil]"},
    {jabatan:"Sekretaris 1",nama:"[Nama sekretaris]"},
    {jabatan:"Sekretaris 2",nama:"[Nama sekretaris]"},
    {jabatan:"Bendahara 1",nama:"[Nama bendahara]"},
    {jabatan:"Bendahara 2",nama:"[Nama bendahara]"},
    {jabatan:"Seksi Kebersihan",nama:"[Nama siswa]"},
    {jabatan:"Seksi Perlengkapan",nama:"[Nama siswa]"}
  ]
};
const $=id=>document.getElementById(id);
const safeCount=Number.isFinite(DATA.jumlahSiswa)?DATA.jumlahSiswa:"[Isi]";
$("studentCount").textContent=safeCount;$("profileCount").textContent=safeCount;$("wali").textContent=DATA.waliKelas;
$("lessonTable").innerHTML=DATA.jadwalPelajaran.map(x=>`<tr><td><b>${x.hari}</b></td><td>${x.jam}</td><td>${x.mapel}</td><td>${x.guru}</td></tr>`).join("");
$("piketCards").innerHTML=DATA.piket.map(x=>`<article class="card"><span class="eyebrow">JADWAL PIKET</span><h3>${x.hari}</h3><p>${x.anggota}</p></article>`).join("");
$("announcementList").innerHTML=DATA.pengumuman.map(x=>`<article class="announcement"><h3>${x.judul}</h3><p>${x.isi}</p></article>`).join("");
$("cashTable").innerHTML=DATA.uangKas.map(x=>`<tr><td>${x.nama}</td><td>${x.periode}</td><td>${x.nominal}</td><td>${x.status}</td></tr>`).join("");
$("structure").innerHTML=DATA.struktur.map(x=>`<article class="role"><span>${x.jabatan.toUpperCase()}</span><b>${x.nama}</b></article>`).join("");
$("menuBtn").addEventListener("click",()=>$("nav").classList.toggle("open"));
document.querySelectorAll("nav a").forEach(a=>a.addEventListener("click",()=>$("nav").classList.remove("open")));
