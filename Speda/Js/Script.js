// Data Default
let mahasiswa = JSON.parse(localStorage.getItem('mahasiswa')) || [
  { nim: '123230139', nama: 'Farhannivta Ramadhana', jk: 'Laki Laki' },
  { nim: '123230131', nama: 'Vincetius Ariel', jk: 'Laki Laki' },
  { nim: '124230111', nama: 'Puan Maharani', jk: 'Perempuan' }
];

// Fungsi simpan ke localStorage
function simpanKeStorage() {
  localStorage.setItem('mahasiswa', JSON.stringify(mahasiswa));
}

// tabel
function renderTabel(data = mahasiswa) {
  const tbody = document.getElementById('mahasiswaTable');
  if (!tbody) return;

  tbody.innerHTML = '';
  data.forEach((mhs, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${i + 1}</td>
      <td>${mhs.nim}</td>
      <td>${mhs.nama}</td>
      <td>${mhs.jk}</td>
      <td>
        <button class="btn btn-sm btn-warning me-1">Update</button>
        <button class="btn btn-sm btn-danger" onclick="hapus(${i})">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// Hapus
let idxHapus = -1;
function hapus(index) {
  idxHapus = index;
  const modal = new bootstrap.Modal(document.getElementById('deleteModal'));
  modal.show();
}

document.getElementById('confirmDeleteBtn')?.addEventListener('click', () => {
  if (idxHapus !== -1) {
    mahasiswa.splice(idxHapus, 1);
    simpanKeStorage(); // Simpan perubahan
    renderTabel();
    idxHapus = -1;
    bootstrap.Modal.getInstance(document.getElementById('deleteModal')).hide();
  }
});

// Cari
document.getElementById('searchInput')?.addEventListener('input', (e) => {
  const q = e.target.value.toLowerCase();
  const hasil = mahasiswa.filter(m =>
    m.nim.toLowerCase().includes(q) || m.nama.toLowerCase().includes(q)
  );
  renderTabel(hasil);
});

// Tambah data
document.getElementById('formTambah')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const nim = document.getElementById('nim').value.trim();
  const nama = document.getElementById('nama').value.trim();
  const jk = document.querySelector('input[name="jk"]:checked')?.value;

  if (nim && nama && jk) {
    mahasiswa.push({ nim, nama, jk });
    simpanKeStorage(); // 🔑 Ini kunci keamanan data
    alert('Data berhasil ditambahkan!');
    window.location.href = 'index.html';
  }
});

// Render saat home dibuka
if (document.getElementById('mahasiswaTable')) {
  renderTabel();
}