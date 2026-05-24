// ============================================================
// tracking-app.js – Logika Vue untuk Halaman Tracking DO
// SITTA UT – Tugas Praktik 2
// ============================================================

const { createApp, ref, computed, watch } = Vue;

createApp({
  setup() {

    // ─────────────────────────────────────────
    // DATA
    // ─────────────────────────────────────────

    // Daftar status yang mungkin (urutan proses)
    const statusSteps = ['Menunggu', 'Diproses', 'Dikirim', 'Selesai'];

    // Data DO
    const doList = ref([
      {
        nomorDO:    'DO2026-001',
        nim:        '041234567',
        nama:       'Budi Santoso',
        ekspedisi:  'JNE Regular',
        paketKode:  'PKT-EKMA-01',
        paketNama:  'Paket Manajemen Semester 1',
        isiPaket:   paket.find(p => p.kode === 'PKT-EKMA-01')?.isi || [],
        tanggalKirim: '2026-05-10',
        totalHarga: 380000,
        status:     'Dikirim',
        _showPaket: false,
      },
      {
        nomorDO:    'DO2026-002',
        nim:        '040987654',
        nama:       'Dewi Rahayu',
        ekspedisi:  'JNE Express',
        paketKode:  'PKT-HKUM-01',
        paketNama:  'Paket Hukum Semester 1',
        isiPaket:   paket.find(p => p.kode === 'PKT-HKUM-01')?.isi || [],
        tanggalKirim: '2026-05-15',
        totalHarga: 350000,
        status:     'Selesai',
        _showPaket: false,
      },
      {
        nomorDO:    'DO2026-003',
        nim:        '042345678',
        nama:       'Ahmad Fauzi',
        ekspedisi:  'JNE Regular',
        paketKode:  'PKT-TEKN-01',
        paketNama:  'Paket Teknik Semester 1',
        isiPaket:   paket.find(p => p.kode === 'PKT-TEKN-01')?.isi || [],
        tanggalKirim: '2026-05-20',
        totalHarga: 420000,
        status:     'Diproses',
        _showPaket: false,
      },
    ]);

    // Filter state
    const searchDO    = ref('');
    const filterStatus = ref('');

    // Modal
    const showModalInput = ref(false);

    // Form DO baru
    const formDO = ref(emptyFormDO());
    const formErrors = ref({});

    // Toast
    const toasts = ref([]);

    // Watcher log
    const watcherLog = ref('standby');

    // ─────────────────────────────────────────
    // HELPERS
    // ─────────────────────────────────────────

    function emptyFormDO() {
      return { nim: '', nama: '', ekspedisi: '', paketKode: '', tanggalKirim: todayDate() };
    }

    function todayDate() {
      return new Date().toISOString().split('T')[0];
    }

    function formatRupiah(n) {
      return 'Rp ' + Number(n).toLocaleString('id-ID');
    }

    function showToast(msg, type = 'info') {
      const icons = { success: '✅', error: '❌', info: 'ℹ️' };
      const id = Date.now();
      toasts.value.push({ id, msg, type, icon: icons[type] || 'ℹ️' });
      setTimeout(() => {
        toasts.value = toasts.value.filter(t => t.id !== id);
      }, 3500);
    }

    function statusIdx(status) {
      return statusSteps.indexOf(status);
    }

    function dotClass(orderStatus, step) {
      const cur = statusIdx(orderStatus);
      const idx = statusIdx(step);
      if (idx < cur)  return 'dot-done';
      if (idx === cur) return 'dot-active';
      return 'dot-pending';
    }

    function stepIcon(step) {
      const map = { Menunggu:'⏳', Diproses:'📦', Dikirim:'🚚', Selesai:'✅' };
      return map[step] || '';
    }

    function tutupModal() {
      showModalInput.value = false;
      formDO.value    = emptyFormDO();
      formErrors.value = {};
    }

    // ─────────────────────────────────────────
    // COMPUTED PROPERTIES
    // ─────────────────────────────────────────

    // Preview nomor DO berikutnya
    const previewNomorDO = computed(() => {
      const year = new Date().getFullYear();
      const seq  = doList.value.length + 1;
      return `DO${year}-${String(seq).padStart(3, '0')}`;
    });

    // Paket yang sedang dipilih di form
    const selectedPaket = computed(() => {
      if (!formDO.value.paketKode) return null;
      return paket.find(p => p.kode === formDO.value.paketKode) || null;
    });

    // DO yang difilter
    const filteredDO = computed(() => {
      let data = [...doList.value];
      if (searchDO.value) {
        const q = searchDO.value.toLowerCase();
        data = data.filter(d =>
          d.nomorDO.toLowerCase().includes(q) ||
          d.nim.toLowerCase().includes(q) ||
          d.nama.toLowerCase().includes(q)
        );
      }
      if (filterStatus.value) {
        data = data.filter(d => d.status === filterStatus.value);
      }
      return data;
    });

    // Statistik DO
    const doStats = computed(() => {
      const all      = doList.value;
      const diproses = all.filter(d => d.status === 'Diproses').length;
      const dikirim  = all.filter(d => d.status === 'Dikirim').length;
      const selesai  = all.filter(d => d.status === 'Selesai').length;
      const totalNilai = all.reduce((sum, d) => sum + d.totalHarga, 0);
      return { total: all.length, diproses, dikirim, selesai, totalNilai };
    });

    // ─────────────────────────────────────────
    // WATCHERS (minimal 2)
    // ─────────────────────────────────────────

    // Watcher 1: pantau perubahan paket yang dipilih di form
    // Menampilkan notifikasi harga ketika paket berganti
    watch(() => formDO.value.paketKode, (newKode) => {
      if (newKode) {
        const p = paket.find(x => x.kode === newKode);
        if (p) {
          watcherLog.value = `paket: ${p.kode}`;
          // auto-isi catatan (bisa dipakai untuk keperluan lain)
        }
      } else {
        watcherLog.value = 'standby';
      }
    });

    // Watcher 2: pantau perubahan jumlah DO selesai → ucapan notifikasi
    watch(() => doStats.value.selesai, (newVal, oldVal) => {
      if (newVal > oldVal) {
        watcherLog.value = `${newVal} DO selesai`;
        showToast(`🎉 Total ${newVal} Delivery Order telah selesai!`, 'success');
      }
    });

    // Watcher 3: pantau filter search → update log
    watch(searchDO, (val) => {
      watcherLog.value = val ? `mencari: "${val}"` : 'standby';
    });

    // Watcher 4: pantau formDO.nim — validasi format NIM real-time
    watch(() => formDO.value.nim, (nim) => {
      if (nim && nim.length > 0 && !/^\d+$/.test(nim)) {
        formErrors.value.nim = 'NIM hanya boleh berisi angka';
      } else {
        delete formErrors.value.nim;
      }
    });

    // ─────────────────────────────────────────
    // METHODS
    // ─────────────────────────────────────────

    function simpanDO() {
      const e = {};
      if (!formDO.value.nim.trim())           e.nim         = 'NIM wajib diisi';
      else if (!/^\d{6,12}$/.test(formDO.value.nim)) e.nim = 'NIM harus 6–12 digit angka';
      if (!formDO.value.nama.trim())           e.nama        = 'Nama wajib diisi';
      if (!formDO.value.ekspedisi)             e.ekspedisi   = 'Pilih ekspedisi';
      if (!formDO.value.paketKode)             e.paket       = 'Pilih paket bahan ajar';
      if (!formDO.value.tanggalKirim)          e.tanggalKirim = 'Pilih tanggal kirim';

      formErrors.value = e;
      if (Object.keys(e).length > 0) {
        showToast('Mohon lengkapi semua data yang diperlukan.', 'error');
        return;
      }

      const pkt = selectedPaket.value;
      const nomorDO = previewNomorDO.value;

      doList.value.push({
        nomorDO,
        nim:          formDO.value.nim,
        nama:         formDO.value.nama,
        ekspedisi:    formDO.value.ekspedisi,
        paketKode:    pkt.kode,
        paketNama:    pkt.nama,
        isiPaket:     pkt.isi,
        tanggalKirim: formDO.value.tanggalKirim,
        totalHarga:   pkt.harga,
        status:       'Menunggu',
        _showPaket:   false,
      });

      showToast(`DO baru berhasil dibuat: ${nomorDO} ✅`, 'success');
      tutupModal();
    }

    function majukanStatus(order) {
      const idx = statusIdx(order.status);
      if (idx < statusSteps.length - 1) {
        order.status = statusSteps[idx + 1];
        showToast(`${order.nomorDO}: Status → ${order.status}`, 'info');
      }
    }

    function hapusDO(nomorDO) {
      if (!confirm(`Yakin ingin menghapus DO ${nomorDO}?`)) return;
      doList.value = doList.value.filter(d => d.nomorDO !== nomorDO);
      showToast(`DO ${nomorDO} berhasil dihapus.`, 'info');
    }

    // ─────────────────────────────────────────
    // RETURN
    // ─────────────────────────────────────────
    return {
      paket,
      statusSteps,
      doList,
      searchDO, filterStatus,
      showModalInput,
      formDO, formErrors,
      toasts,
      watcherLog,
      // Computed
      previewNomorDO,
      selectedPaket,
      filteredDO,
      doStats,
      // Methods
      simpanDO, majukanStatus, hapusDO,
      tutupModal, todayDate,
      // Helpers
      formatRupiah, statusIdx, dotClass, stepIcon,
    };
  }
}).mount('#app-tracking');
