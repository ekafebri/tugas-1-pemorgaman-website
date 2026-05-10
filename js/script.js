document.addEventListener('DOMContentLoaded', function() {
    console.log("Sistem SITTA Terhubung!");

    // ==========================================
    // 1. LOGIKA LOGIN (Untuk Halaman index.html)
    // ==========================================
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const emailInput = document.getElementById('email').value;
            const passInput = document.getElementById('password').value;

            // dataPengguna berasal dari data.js
            const user = dataPengguna.find(u => u.email === emailInput && u.password === passInput);

            if (user) {
                alert("Login Berhasil! Selamat datang " + user.nama);
                sessionStorage.setItem('namaUser', user.nama); 
                window.location.href = "dashboard.html";
            } else {
                alert("Email atau password salah!");
            }
        });
    }

    // ==========================================
    // 2. GREETING (Untuk Dashboard & Tracking)
    // ==========================================
    const greetingElement = document.getElementById('greeting');
    if (greetingElement) {
        const hour = new Date().getHours();
        const nama = sessionStorage.getItem('namaUser') || "Admin SITTA";
        let sapaan = hour < 11 ? "Pagi" : hour < 15 ? "Siang" : hour < 18 ? "Sore" : "Malam";
        greetingElement.innerText = `Selamat ${sapaan}, ${nama}!`;
    }

    // ==========================================
    // 3. TRACKING (Untuk Halaman tracking.html)
    // ==========================================
    const btnCari = document.getElementById('btnCari');
    if (btnCari) {
        console.log("Fitur Tracking Aktif!");
        
        btnCari.onclick = function() {
            const inputDO = document.getElementById('inputDO');
            if (!inputDO) return;
            
            const noDO = inputDO.value.trim();

            if (typeof dataTracking === 'undefined') {
                alert("Data tidak terbaca! Pastikan data.js sudah benar.");
                return;
            }

            const info = dataTracking[noDO];

            if (info) {
                document.getElementById('resultArea').style.display = "block";
                document.getElementById('displayDO').innerText = noDO;
                
                let htmlTabel = "";
                info.perjalanan.forEach((item, index) => {
                    htmlTabel += `
                        <tr>
                            <td>${index + 1}</td>
                            <td>${item.waktu}</td>
                            <td>${item.keterangan}</td>
                        </tr>`;
                });
                document.getElementById('trackingData').innerHTML = htmlTabel;
            } else {
                alert("Nomor DO tidak ditemukan! Gunakan: 2023001234");
            }
        };
    }

    // --- LOGIKA MENAMPILKAN STOK ---
    const wadahStok = document.getElementById('daftarStok');
    const labelTotal = document.getElementById('totalJenisBuku');

    if (wadahStok && typeof dataBahanAjar !== 'undefined') {
        let htmlBuku = "";
        
        if (labelTotal) labelTotal.innerText = dataBahanAjar.length + " Jenis Buku";

        dataBahanAjar.forEach(buku => {
            
            const warnaStok = buku.stok < 200 ? 'text-danger' : 'text-success';
            
            htmlBuku += `
                <div class="col-md-4 col-lg-3 mb-4">
                    <div class="card h-100 border-0 shadow-sm card-buku">
                        <div class="p-3 bg-white d-flex align-items-center justify-content-center" style="height: 200px;">
                            <img src="${buku.cover}" class="img-fluid" alt="${buku.namaBarang}" 
                                 style="max-height: 100%; border-radius: 4px;">
                        </div>
                        <div class="card-body border-top">
                            <small class="text-primary fw-bold">${buku.kodeBarang}</small>
                            <h6 class="card-title fw-bold mt-1" style="font-size: 0.9rem;">${buku.namaBarang}</h6>
                            <div class="mt-3 d-flex justify-content-between align-items-center">
                                <small class="text-muted">Edisi ${buku.edisi}</small>
                                <span class="fw-bold ${warnaStok}">Stok: ${buku.stok}</span>
                            </div>
                        </div>
                        <div class="card-footer bg-light border-0 py-2">
                            <small class="text-muted"><i class="bi bi-geo-alt"></i> ${buku.kodeLokasi}</small>
                        </div>
                    </div>
                </div>
            `;
        });
        wadahStok.innerHTML = htmlBuku;
    }

    // --- FITUR TAMBAH STOK BARU ---
    const formTambah = document.getElementById('formTambahStok');

    if (formTambah) {
        formTambah.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log("Tombol Simpan diklik!"); 

            // Ambil Nilai sesuai id html
            const kode = document.getElementById('newKode').value;
            const nama = document.getElementById('newNama').value;
            const jenis = document.getElementById('newJenis').value;
            const edisi = document.getElementById('newEdisi').value;
            const stokInput = document.getElementById('newStok').value;
            const lokasi = document.getElementById('newLokasi').value;

        
            const tempatTujuan = document.getElementById('daftarStok');

            if (tempatTujuan) {
                // Buat elemen Card
                const divBaru = document.createElement('div');
                divBaru.className = "col-md-4 col-lg-3 mb-4";
                divBaru.innerHTML = `
                    <div class="card h-100 border-0 shadow-sm border-top border-primary border-4">
                        <div class="p-3 bg-white d-flex align-items-center justify-content-center" style="height: 200px;">
                            <img src="https://placehold.co/400x600?text=${nama}" class="img-fluid" style="max-height: 100%;">
                        </div>
                        <div class="card-body">
                            <div class="d-flex justify-content-between">
                                <small class="text-primary fw-bold">${kode}</small>
                                <span class="badge bg-light text-dark border small">${jenis}</span>
                            </div>
                            <h6 class="card-title fw-bold mt-2">${nama}</h6>
                            <div class="mt-3 d-flex justify-content-between align-items-center">
                                <small class="text-muted">Edisi ${edisi}</small>
                                <span class="fw-bold text-success">Stok: ${stokInput}</span>
                            </div>
                        </div>
                        <div class="card-footer bg-light border-0 py-2 small text-muted">
                            <i class="bi bi-geo-alt"></i> ${lokasi}
                        </div>
                    </div>
                `;

                // menambahkan elemen bary di paling atas
                tempatTujuan.prepend(divBaru); 
                console.log("Kartu berhasil ditambahkan ke DOM!");

                // Update total label 
                if (labelTotal) {
                    const currentCount = tempatTujuan.children.length;
                    labelTotal.innerText = currentCount + " Jenis Buku";
                }

                formTambah.reset();
                alert("Data " + nama + " berhasil ditambahkan!");
            } else {
                console.error("Gagal nemu elemen dengan ID 'daftarStok'!");
            }
        });
    }
});