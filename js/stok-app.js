// ============================================================
// stok-app.js – Logika Vue untuk Halaman Stok Bahan Ajar
// SITTA UT – Tugas Praktik 2
// ============================================================

const { createApp, ref, computed, watch } = Vue;

createApp({
  // ─────────────────────────────────────────
  // DATA (reactive state)
  // ─────────────────────────────────────────
  setup() {

    // ---- Sumber data ----
    const stokData = ref([...stokBahanAjar]);

    // ---- Filter state ----
    const filter = ref({
      search:      '',
      upbjj:       '',
      kategori:    '',
      hanyaReorder: false,
      hanyaKosong:  false,
    });

    // ---- Sort state ----
    const sort = ref({ field: '', dir: 'asc' });

    // ---- Pagination ----
    const currentPage  = ref(1);
    const perPage      = 8;

    // ---- Modal state ----
    const showModalTambah = ref(false);
    const showModalEdit   = ref(false);

    // ---- Form tambah ----
    const formTambah = ref(emptyForm());
    const errors     = ref({});

    // ---- Form edit ----
    const formEdit   = ref({});
    const editErrors = ref({});

    // ---- Toast ----
    const toasts     = ref([]);

    // ---- Watcher log (untuk ditampilkan di UI) ----
    const watcherLog = ref('standby');

    // ─────────────────────────────────────────
    // HELPERS
    // ─────────────────────────────────────────
    function emptyForm() {
      return { kode:'', judul:'', kategori:'', upbjj:'', lokasiRak:'', qty:0, safety:0, harga:0, catatanHTML:'' };
    }

    function namaUpbjj(kode) {
      const u = upbjjList.find(x => x.kode === kode);
      return u ? u.nama.replace('UPBJJ ', '') : kode;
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
      }, 3000);
    }

    function setSort(field) {
      if (sort.value.field === field) {
        sort.value.dir = sort.value.dir === 'asc' ? 'desc' : 'asc';
      } else {
        sort.value.field = field;
        sort.value.dir   = 'asc';
      }
    }

    function resetFilter() {
      filter.value = { search:'', upbjj:'', kategori:'', hanyaReorder:false, hanyaKosong:false };
      sort.value   = { field:'', dir:'asc' };
      currentPage.value = 1;
      showToast('Filter dan pengurutan telah direset.', 'info');
    }

    // ─────────────────────────────────────────
    // COMPUTED PROPERTIES
    // (Vue cached — tidak recompute kecuali dependency berubah)
    // ─────────────────────────────────────────

    // Computed: daftar yang sudah difilter & disort
    const filteredStok = computed(() => {
      let data = [...stokData.value];

      // Filter search
      if (filter.value.search) {
        const q = filter.value.search.toLowerCase();
        data = data.filter(d =>
          d.kode.toLowerCase().includes(q) ||
          d.judul.toLowerCase().includes(q)
        );
      }

      // Filter UT Daerah
      if (filter.value.upbjj) {
        data = data.filter(d => d.upbjj === filter.value.upbjj);
      }

      // Filter Kategori (dependent — hanya aktif jika upbjj terpilih)
      if (filter.value.upbjj && filter.value.kategori) {
        data = data.filter(d => d.kategori === filter.value.kategori);
      }

      // Filter hanya stok < safety (re-order list)
      if (filter.value.hanyaReorder) {
        data = data.filter(d => d.qty < d.safety);
      }

      // Filter hanya stok = 0
      if (filter.value.hanyaKosong) {
        data = data.filter(d => d.qty === 0);
      }

      // Sort
      if (sort.value.field) {
        const f = sort.value.field;
        data.sort((a, b) => {
          const va = typeof a[f] === 'string' ? a[f].toLowerCase() : a[f];
          const vb = typeof b[f] === 'string' ? b[f].toLowerCase() : b[f];
          if (va < vb) return sort.value.dir === 'asc' ? -1 : 1;
          if (va > vb) return sort.value.dir === 'asc' ? 1 : -1;
          return 0;
        });
      }

      return data;
    });

    // Computed: total halaman
    const totalPages = computed(() => Math.max(1, Math.ceil(filteredStok.value.length / perPage)));

    // Computed: data per halaman
    const paginatedStok = computed(() => {
      const start = (currentPage.value - 1) * perPage;
      return filteredStok.value.slice(start, start + perPage);
    });

    // Computed: info pagination
    const paginationInfo = computed(() => {
      const from = filteredStok.value.length === 0 ? 0 : (currentPage.value - 1) * perPage + 1;
      const to   = Math.min(currentPage.value * perPage, filteredStok.value.length);
      return { from, to };
    });

    // Computed: statistik stok
    const stats = computed(() => {
      const all     = stokData.value;
      const kosong  = all.filter(d => d.qty === 0).length;
      const menipis = all.filter(d => d.qty > 0 && d.qty < d.safety).length;
      const aman    = all.filter(d => d.qty >= d.safety).length;
      const reorder = all.filter(d => d.qty < d.safety).length;
      return { total: all.length, kosong, menipis, aman, reorder };
    });

    // ─────────────────────────────────────────
    // WATCHERS (minimal 2 watcher)
    // ─────────────────────────────────────────

    // Watcher 1: pantau perubahan filter.upbjj
    // Reset kategori saat UT Daerah berubah
    watch(() => filter.value.upbjj, (newVal, oldVal) => {
      if (newVal !== oldVal) {
        filter.value.kategori = '';
        currentPage.value     = 1;
        watcherLog.value      = `upbjj → "${newVal || 'semua'}"`;
        if (newVal) {
          showToast(`Filter UT Daerah: ${namaUpbjj(newVal)}`, 'info');
        }
      }
    });

    // Watcher 2: pantau perubahan filter (deep) → reset halaman ke 1
    watch(filter, () => {
      currentPage.value = 1;
      watcherLog.value  = 'filter berubah';
    }, { deep: true });

    // Watcher 3: pantau jumlah hasil filter → notifikasi jika 0
    watch(filteredStok, (newData) => {
      watcherLog.value = `${newData.length} hasil`;
      if (newData.length === 0) {
        // tidak spam toast, cukup update log
      }
    });

    // Watcher 4: pantau data stok kosong → peringatan otomatis
    watch(stokData, (data) => {
      const kosongBaru = data.filter(d => d.qty === 0);
      if (kosongBaru.length > 0) {
        watcherLog.value = `${kosongBaru.length} item kosong!`;
      }
    }, { deep: true });

    // ─────────────────────────────────────────
    // METHODS
    // ─────────────────────────────────────────

    function validateForm(form) {
      const e = {};
      if (!form.kode.trim())    e.kode    = 'Kode MK wajib diisi';
      if (!form.judul.trim())   e.judul   = 'Judul MK wajib diisi';
      if (!form.kategori)       e.kategori = 'Pilih kategori';
      if (!form.upbjj)          e.upbjj   = 'Pilih UT Daerah';
      if (!form.lokasiRak.trim()) e.lokasiRak = 'Lokasi rak wajib diisi';
      if (form.qty < 0)         e.qty     = 'Stok tidak boleh negatif';
      if (form.safety < 0)      e.safety  = 'Safety stok tidak boleh negatif';
      if (form.harga <= 0)      e.harga   = 'Harga harus lebih dari 0';
      return e;
    }

    function tambahItem() {
      const e = validateForm(formTambah.value);
      errors.value = e;
      if (Object.keys(e).length > 0) {
        showToast('Mohon lengkapi data yang diperlukan.', 'error');
        return;
      }
      // Cek duplikat kode
      if (stokData.value.find(d => d.kode === formTambah.value.kode.toUpperCase())) {
        errors.value.kode = 'Kode MK sudah ada!';
        showToast('Kode MK sudah terdaftar.', 'error');
        return;
      }
      const newId = Math.max(...stokData.value.map(d => d.id)) + 1;
      stokData.value.push({
        ...formTambah.value,
        id: newId,
        kode: formTambah.value.kode.toUpperCase(),
      });
      formTambah.value  = emptyForm();
      errors.value      = {};
      showModalTambah.value = false;
      showToast('Bahan ajar baru berhasil ditambahkan! ✅', 'success');
    }

    function openEdit(item) {
      formEdit.value   = { ...item };
      editErrors.value = {};
      showModalEdit.value = true;
    }

    function simpanEdit() {
      const e = {};
      if (!formEdit.value.judul.trim()) e.judul = 'Judul wajib diisi';
      if (formEdit.value.harga <= 0)   e.harga = 'Harga harus lebih dari 0';
      if (formEdit.value.qty < 0)      e.qty   = 'Stok tidak boleh negatif';
      editErrors.value = e;
      if (Object.keys(e).length > 0) return;

      const idx = stokData.value.findIndex(d => d.id === formEdit.value.id);
      if (idx > -1) {
        stokData.value[idx] = { ...formEdit.value };
      }
      showModalEdit.value = false;
      showToast('Data berhasil diperbarui! 💾', 'success');
    }

    function hapusItem(id) {
      if (!confirm('Yakin ingin menghapus bahan ajar ini?')) return;
      stokData.value = stokData.value.filter(d => d.id !== id);
      showToast('Data berhasil dihapus.', 'info');
    }

    // ─────────────────────────────────────────
    // RETURN — expose ke template
    // ─────────────────────────────────────────
    return {
      // Data
      upbjjList, kategoriList,
      stokData,
      // Filter & Sort
      filter, sort,
      setSort, resetFilter,
      // Computed
      filteredStok, paginatedStok, totalPages, paginationInfo, stats,
      // Pagination
      currentPage,
      // Modal
      showModalTambah, showModalEdit,
      // Forms
      formTambah, errors,
      formEdit, editErrors,
      // Methods
      tambahItem, openEdit, simpanEdit, hapusItem,
      // Helpers
      namaUpbjj, formatRupiah,
      // Toast
      toasts,
      // Watcher log
      watcherLog,
    };
  }

}).mount('#app');
