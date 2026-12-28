
import { apiFetch } from './api.js';

function escapeHtml(text = '') {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function setStatus(statusEl, message) {
  if (statusEl) statusEl.textContent = message;
}

function resolveMediaUrl(url = '') {
  const cleaned = String(url || '')
    .trim()
    .replaceAll('\\/', '/')
    .replaceAll('\\', '/');

  if (!cleaned) return '';
  if (/^https?:\/\//i.test(cleaned)) return cleaned;
  if (cleaned.startsWith('/')) return cleaned;

  return `/${cleaned.replace(/^\/+/, '')}`;
}

function setButtonLoading(button, isLoading, loadingText = 'Memproses...') {
  if (!button) return;

  if (isLoading) {
    button.dataset.originalText = button.textContent;
    button.disabled = true;
    button.textContent = loadingText;
  } else {
    button.disabled = false;

    if (button.dataset.originalText) {
      button.textContent = button.dataset.originalText;
      delete button.dataset.originalText;
    }
  }
}

export function clearFieldErrors(form) {
  if (!form) return;

  form.querySelectorAll('[id^="error-"]').forEach((el) => {
    el.textContent = '';
  });
}

export function showFieldErrors(form, errors = {}) {
  if (!form || !errors || typeof errors !== 'object') return;

  Object.entries(errors).forEach(([field, messages]) => {
    const el = form.querySelector(`#error-${field}`);

    if (el && Array.isArray(messages) && messages.length > 0) {
      el.textContent = messages[0];
    }
  });
}

function renderPagination(paginationEl, meta, onPageChange) {
  if (!paginationEl) return;

  paginationEl.innerHTML = '';

  if (
    !meta ||
    typeof meta.current_page !== 'number' ||
    typeof meta.last_page !== 'number'
  ) {
    return;
  }

  if (meta.last_page <= 1) return;

  if (meta.current_page > 1) {
    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.textContent = 'Sebelumnya';
    prevBtn.addEventListener('click', () => {
      onPageChange(meta.current_page - 1);
    });
    paginationEl.appendChild(prevBtn);
  }

  const info = document.createElement('span');
  info.style.margin = '0 8px';
  info.textContent = `Halaman ${meta.current_page} / ${meta.last_page}`;
  paginationEl.appendChild(info);

  if (meta.current_page < meta.last_page) {
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.textContent = 'Berikutnya';
    nextBtn.addEventListener('click', () => {
      onPageChange(meta.current_page + 1);
    });
    paginationEl.appendChild(nextBtn);
  }
}

// Menambahkan anime ke koleksi pribadi
export async function addToCollection(mediaId) {
  if (!localStorage.getItem('token')) {
    alert('Silakan login terlebih dahulu untuk menambahkan koleksi.');
    window.location.href = './login.html';
    return;
  }

  try {
    const result = await apiFetch('/me/collection', {
      method: 'POST',
      body: JSON.stringify({
        media_id: Number(mediaId),
      }),
    });

    alert(result?.message || 'Anime berhasil ditambahkan ke koleksi.');
  } catch (error) {
    if (error.status === 409) {
      alert('Anime ini sudah ada di koleksi kamu.');
    } else {
      alert(`Gagal menambahkan koleksi: ${error.message}`);
    }
  }
}

export async function loadMediaList({
  listSelector,
  statusSelector,
  paginationSelector = null,
  page = 1,
  showActions = false,
  onEdit = null,
  onDeleted = null,
}) {
  const listEl = document.querySelector(listSelector);
  const statusEl = document.querySelector(statusSelector);
  const paginationEl = paginationSelector
    ? document.querySelector(paginationSelector)
    : null;

  if (!listEl) return;

  setStatus(statusEl, 'Memuat konten...');

  try {
    const query = page > 1
      ? `/media?page=${encodeURIComponent(page)}`
      : '/media';

    const result = await apiFetch(query);

    const items = Array.isArray(result?.data)
      ? result.data
      : Array.isArray(result)
        ? result
        : [];

    setStatus(statusEl, items.length ? '' : 'Belum ada konten.');

    const isLoggedIn = Boolean(localStorage.getItem('token'));

    listEl.innerHTML = items.map((item) => {
      const title = escapeHtml(item.title || 'Tanpa Judul');
      const type = escapeHtml(item.type || '');
      const genre = escapeHtml(item.genre || '');
      const desc = escapeHtml(item.description || '');

      // Prioritaskan image_url dari database.
      const safeUrl = resolveMediaUrl(
        item.image_url || item.file_url
      );

      const rating = Number(item.rating);

      const hasRating =
        item.rating !== null &&
        item.rating !== undefined &&
        item.rating !== '' &&
        Number.isFinite(rating);

      const filledStars = hasRating
        ? Math.max(0, Math.min(5, Math.round(rating / 2)))
        : 0;

      const stars =
        '★'.repeat(filledStars) +
        '☆'.repeat(5 - filledStars);

      const ratingHtml = hasRating
        ? `
          <div class="media-rating">
            <span class="stars">${stars}</span>
            <span>${rating.toFixed(1)}/10</span>
          </div>
        `
        : `
          <div class="media-rating">
            Belum ada rating
          </div>
        `;

      const episodeHtml =
        item.episodes !== null &&
        item.episodes !== undefined &&
        item.episodes !== ''
          ? `
            <span class="media-episodes">
              ${escapeHtml(item.episodes)} Episode
            </span>
          `
          : '';

      const metaHtml = type || genre
        ? `
          <span class="badge">
            ${[type, genre].filter(Boolean).join(' • ')}
          </span>
        `
        : '';

      const imgHtml = safeUrl
        ? `
          <img
            src="${escapeHtml(safeUrl)}"
            alt="${title}"
            loading="lazy"
            onerror="this.style.display='none'"
          />
        `
        : '';

      const actionsHtml = showActions
        ? `
          <div class="media-actions">
            <button
              type="button"
              data-action="edit"
              data-id="${escapeHtml(item.id)}"
            >
              Edit
            </button>

            <button
              type="button"
              class="btn-danger"
              data-action="delete"
              data-id="${escapeHtml(item.id)}"
            >
              Hapus
            </button>
          </div>
        `
        : '';

      const collectionButtonHtml = isLoggedIn
        ? `
          <button
            type="button"
            class="btn-collection"
            data-action="add-collection"
            data-id="${escapeHtml(item.id)}"
          >
            + Tambah ke Koleksi
          </button>
        `
        : '';

      return `
        <article class="media-card" data-id="${escapeHtml(item.id)}">
          ${imgHtml}

          <div class="media-card-body">
            ${metaHtml}
            <h3>${title}</h3>
            ${ratingHtml}
            ${episodeHtml}
            <p>${desc}</p>
            ${collectionButtonHtml}
            ${actionsHtml}
          </div>
        </article>
      `;
    }).join('');

    renderPagination(paginationEl, result?.meta, (nextPage) => {
      loadMediaList({
        listSelector,
        statusSelector,
        paginationSelector,
        page: nextPage,
        showActions,
        onEdit,
        onDeleted,
      });
    });

    // Tombol tambah koleksi
    listEl.querySelectorAll('[data-action="add-collection"]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await addToCollection(btn.dataset.id);
      });
    });

    // Tombol hapus konten Creator Studio
    if (showActions) {
      listEl.querySelectorAll('[data-action="delete"]').forEach((btn) => {
        btn.addEventListener('click', () => {
          deleteMedia(btn.dataset.id, onDeleted, statusEl);
        });
      });

      // Tombol edit konten Creator Studio
      if (typeof onEdit === 'function') {
        listEl.querySelectorAll('[data-action="edit"]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const found = items.find(
              (m) => String(m.id) === String(btn.dataset.id)
            );

            if (found) onEdit(found);
          });
        });
      }
    }
  } catch (error) {
    if (error.status === 401) {
      setStatus(statusEl, 'Sesi berakhir (401), mengalihkan ke login...');
    } else if (error.status === 403) {
      setStatus(
        statusEl,
        'Akses ditolak (403): akun kamu tidak berhak mengakses daftar konten ini.'
      );
    } else {
      setStatus(statusEl, `Gagal memuat konten: ${error.message}`);
    }
  }
}

export async function createMedia(form, onSuccess) {
  if (!form) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const statusEl = document.querySelector('#status-message');

  setButtonLoading(submitBtn, true, 'Menyimpan...');
  clearFieldErrors(form);

  try {
    const formData = new FormData(form);

    await apiFetch('/media', {
      method: 'POST',
      body: formData,
    });

    form.reset();
    setStatus(statusEl, 'Konten berhasil disimpan.');

    if (typeof onSuccess === 'function') onSuccess();
  } catch (error) {
    if (error.status === 401) {
      setStatus(statusEl, 'Sesi berakhir (401), silakan login ulang.');
    } else if (error.status === 422 && error.body?.errors) {
      showFieldErrors(form, error.body.errors);
      setStatus(statusEl, 'Periksa kembali isian form yang belum valid.');
    } else if (error.status === 403) {
      setStatus(
        statusEl,
        'Akses ditolak (403): hanya creator/admin yang boleh menambah konten.'
      );
      alert('Kamu tidak punya akses creator untuk menambah konten.');
    } else {
      setStatus(statusEl, `Gagal menyimpan: ${error.message}`);
      alert(`Gagal menyimpan: ${error.message}`);
    }
  } finally {
    setButtonLoading(submitBtn, false);
  }
}

export async function updateMedia(form, mediaId, onSuccess) {
  if (!form) return;

  const submitBtn = form.querySelector('button[type="submit"]');
  const statusEl = document.querySelector('#status-message');

  setButtonLoading(submitBtn, true, 'Mengupdate...');
  clearFieldErrors(form);

  try {
    const formData = new FormData(form);
    formData.append('_method', 'PATCH');

    await apiFetch(`/media/${mediaId}`, {
      method: 'POST',
      body: formData,
    });

    setStatus(statusEl, 'Konten berhasil diperbarui.');

    if (typeof onSuccess === 'function') onSuccess();
  } catch (error) {
    if (error.status === 401) {
      setStatus(statusEl, 'Sesi berakhir (401), silakan login ulang.');
    } else if (error.status === 422 && error.body?.errors) {
      showFieldErrors(form, error.body.errors);
      setStatus(statusEl, 'Periksa kembali isian form yang belum valid.');
    } else if (error.status === 403) {
      setStatus(
        statusEl,
        'Akses ditolak (403): hanya creator/admin yang boleh mengubah konten.'
      );
      alert('Kamu tidak punya akses creator untuk mengubah konten.');
    } else {
      setStatus(statusEl, `Gagal mengubah konten: ${error.message}`);
      alert(`Gagal mengubah konten: ${error.message}`);
    }
  } finally {
    setButtonLoading(submitBtn, false);
  }
}

export async function deleteMedia(mediaId, onSuccess, statusEl = null) {
  const targetStatus =
    statusEl || document.querySelector('#status-message');

  const confirmed = confirm(
    'Yakin ingin menghapus konten ini? Tindakan tidak bisa dibatalkan.'
  );

  if (!confirmed) return;

  setStatus(targetStatus, 'Menghapus konten...');

  try {
    await apiFetch(`/media/${mediaId}`, {
      method: 'DELETE',
    });

    setStatus(targetStatus, 'Konten berhasil dihapus.');

    if (typeof onSuccess === 'function') onSuccess();
  } catch (error) {
    if (error.status === 401) {
      setStatus(targetStatus, 'Sesi berakhir (401), silakan login ulang.');
    } else if (error.status === 403) {
      setStatus(
        targetStatus,
        'Akses ditolak (403): kamu tidak berhak menghapus konten ini.'
      );
      alert('Kamu tidak punya akses untuk menghapus konten ini.');
    } else if (error.status === 404) {
      setStatus(
        targetStatus,
        'Konten tidak ditemukan (404), daftar diperbarui.'
      );
      alert('Konten tidak ditemukan, mungkin sudah terhapus.');

      if (typeof onSuccess === 'function') onSuccess();
    } else {
      setStatus(targetStatus, `Gagal menghapus: ${error.message}`);
      alert(`Gagal menghapus: ${error.message}`);
    }
  }
}
