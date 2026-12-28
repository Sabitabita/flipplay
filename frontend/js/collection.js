
import { apiFetch } from './api.js';

function escapeHtml(text = '') {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function loadCollection() {
  const list = document.querySelector('#collection-list');
  const status = document.querySelector('#collection-status');

  if (!list) return;

  try {
    const result = await apiFetch('/me/collection');
    const items = result?.data?.collection || [];

    if (!items.length) {
      status.textContent = 'Koleksi kamu masih kosong.';
      list.innerHTML = '';
      return;
    }

    status.textContent = `Ada ${items.length} anime di koleksi kamu.`;

    list.innerHTML = items.map((item) => {
      const title = escapeHtml(item.title || 'Tanpa Judul');
      const genre = escapeHtml(item.genre || '');
      const image = item.image_url || item.file_url || '';
      const rating = Number(item.rating);
      const hasRating = item.rating !== null &&
        item.rating !== undefined &&
        item.rating !== '' &&
        Number.isFinite(rating);

      const stars = hasRating
        ? '★'.repeat(Math.max(0, Math.min(5, Math.round(rating / 2)))) +
          '☆'.repeat(5 - Math.max(0, Math.min(5, Math.round(rating / 2))))
        : 'Belum ada rating';

      return `
        <article class="media-card">
          ${image ? `
            <img
              src="${escapeHtml(image)}"
              alt="${title}"
              loading="lazy"
              onerror="this.style.display='none'"
            >
          ` : ''}

          <div class="media-card-body">
            <span class="badge">ANIME • ${genre}</span>
            <h3>${title}</h3>
            <p class="media-rating">
              <span class="stars">${stars}</span>
              ${hasRating ? `${rating.toFixed(1)}/10` : ''}
            </p>
            <p>${item.episodes ? escapeHtml(item.episodes) + ' Episode' : ''}</p>
            <button
              type="button"
              class="btn-danger"
              data-remove-id="${escapeHtml(item.id)}"
            >
              Hapus dari Koleksi
            </button>
          </div>
        </article>
      `;
    }).join('');

    list.querySelectorAll('[data-remove-id]').forEach((button) => {
      button.addEventListener('click', async () => {
        const id = button.dataset.removeId;

        if (!confirm('Hapus anime ini dari koleksi kamu?')) return;

        try {
          await apiFetch(`/me/collection/${id}`, {
            method: 'DELETE',
          });

          alert('Anime berhasil dihapus dari koleksi.');
          loadCollection();
        } catch (error) {
          alert(`Gagal menghapus koleksi: ${error.message}`);
        }
      });
    });

  } catch (error) {
    status.textContent = `Gagal memuat koleksi: ${error.message}`;
  }
}
