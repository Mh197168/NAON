let users = JSON.parse(localStorage.getItem("users")) || { admin: "123" };

function loginUser() {
  const user = document.getElementById("loginUsername").value.trim();
  const pass = document.getElementById("loginPassword").value;
  if (users[user] === pass) {
    localStorage.setItem("currentUser", user);
    window.location.href = "landing.html";
  } else {
    alert("Username atau password salah!");
  }
}

function registerUser() {
  const user = document.getElementById("regUsername").value.trim();
  const pass = document.getElementById("regPassword").value;
  if (users[user]) {
    alert("Username sudah terdaftar!");
    return;
  }
  if (!user || !pass) {
    alert("Semua kolom wajib diisi!");
    return;
  }
  users[user] = pass;
  localStorage.setItem("users", JSON.stringify(users));
  alert("Registrasi berhasil. Silakan login.");
  window.location.href = "index.html";
}

function simpanSiswa() {
  let s_nama = document.getElementById("s_nama").value.trim();
  let s_nik = document.getElementById("s_nik").value.trim();
  let s_tempat_lahir = document.getElementById("s_tempat_lahir").value.trim();
  let s_tanggal_lahir = document.getElementById("s_tanggal_lahir").value;
  let s_jk = document.getElementById("s_jk").value;
  let s_alamat = document.getElementById("s_alamat").value.trim();
  let s_hp = document.getElementById("s_hp").value.trim();
  let s_email = document.getElementById("s_email").value.trim();
  let s_ijazah = document.getElementById("s_ijazah").value.trim();
  let s_nisn = document.getElementById("s_nisn").value.trim();
  let s_sekolah = document.getElementById("s_sekolah").value.trim();
  if (!s_nama || !s_nik || !s_tempat_lahir || !s_tanggal_lahir || !s_jk || !s_alamat || !s_hp || !s_email || !s_ijazah || !s_nisn || !s_sekolah) {
    alert("Semua kolom wajib diisi!");
    return;
  }
  const dataSiswa = {
    s_nama, s_nik, s_tempat_lahir, s_tanggal_lahir, s_jk, s_alamat, s_hp, s_email, s_ijazah, s_nisn, s_sekolah
  };
  localStorage.setItem("dataSiswa", JSON.stringify(dataSiswa));
  window.location.href = "form_ortu.html";
}

function simpanOrtu() {
  let o_nama = document.getElementById("o_nama").value.trim();
  let o_alamat = document.getElementById("o_alamat").value.trim();
  let o_tanggal_lahir = document.getElementById("o_tanggal_lahir").value;
  let o_pekerjaan = document.getElementById("o_pekerjaan").value.trim();
  let o_penghasilan = document.getElementById("o_penghasilan").value.trim();
  let o_hp = document.getElementById("o_hp").value.trim();
  if (!o_nama || !o_alamat || !o_tanggal_lahir || !o_pekerjaan || !o_penghasilan || !o_hp) {
    alert("Semua kolom wajib diisi!");
    return;
  }
  const dataOrtu = {
    o_nama, o_alamat, o_tanggal_lahir, o_pekerjaan, o_penghasilan, o_hp
  };
  localStorage.setItem("dataOrtu", JSON.stringify(dataOrtu));
  window.location.href = "validasi.html";
}

function tampilValidasi() {
  const s = JSON.parse(localStorage.getItem("dataSiswa")) || {};
  const o = JSON.parse(localStorage.getItem("dataOrtu")) || {};
  document.getElementById("v_s_nama").textContent = s.s_nama||"";
  document.getElementById("v_s_nik").textContent = s.s_nik||"";
  document.getElementById("v_s_tempat_lahir").textContent = (s.s_tempat_lahir||"") + ', ' + (s.s_tanggal_lahir||"");
  document.getElementById("v_s_jk").textContent = s.s_jk||"";
  document.getElementById("v_s_alamat").textContent = s.s_alamat||"";
  document.getElementById("v_s_hp").textContent = s.s_hp||"";
  document.getElementById("v_s_email").textContent = s.s_email||"";
  document.getElementById("v_s_ijazah").textContent = s.s_ijazah||"";
  document.getElementById("v_s_nisn").textContent = s.s_nisn||"";
  document.getElementById("v_s_sekolah").textContent = s.s_sekolah||"";
  document.getElementById("v_o_nama").textContent = o.o_nama||"";
  document.getElementById("v_o_alamat").textContent = o.o_alamat||"";
  document.getElementById("v_o_tanggal_lahir").textContent = o.o_tanggal_lahir||"";
  document.getElementById("v_o_pekerjaan").textContent = o.o_pekerjaan||"";
  document.getElementById("v_o_penghasilan").textContent = o.o_penghasilan||"";
  document.getElementById("v_o_hp").textContent = o.o_hp||"";
}

function konfirmasiData() {
  window.location.href = "pengumuman.html";
}

function tampilPengumuman() {
  const s = JSON.parse(localStorage.getItem("dataSiswa")) || {};
  document.getElementById("p_s_nama").textContent = s.s_nama||"";
  document.getElementById("p_s_nik").textContent = s.s_nik||"";
  document.getElementById("p_s_tempat_lahir").textContent = (s.s_tempat_lahir||"") + ', ' + (s.s_tanggal_lahir||"");
  document.getElementById("p_s_jk").textContent = s.s_jk||"";
  document.getElementById("p_s_alamat").textContent = s.s_alamat||"";
  document.getElementById("p_s_hp").textContent = s.s_hp||"";
  document.getElementById("p_s_email").textContent = s.s_email||"";
  document.getElementById("p_s_ijazah").textContent = s.s_ijazah||"";
  document.getElementById("p_s_nisn").textContent = s.s_nisn||"";
  document.getElementById("p_s_sekolah").textContent = s.s_sekolah||"";
}

function cekKelulusan(nama) {
  const namaLulus = ["Budi", "Siti", "Joko"];
  return namaLulus.map(n => n.toLowerCase()).includes(nama.toLowerCase());
}

function tampilKelulusan() {
  const s = JSON.parse(localStorage.getItem("dataSiswa")) || {};
  if (cekKelulusan(s.s_nama||"")) {
    document.getElementById("kelulusanInfo").innerHTML = `<strong style="color:var(--accent);">Selamat!</strong> Anda dinyatakan <b>LULUS</b> seleksi PPDB tahun ini.`;
  } else {
    document.getElementById("kelulusanInfo").innerHTML = `<strong style="color:var(--danger);">Mohon Maaf</strong>, Anda <b>TIDAK LULUS</b> seleksi PPDB tahun ini.`;
  }
}