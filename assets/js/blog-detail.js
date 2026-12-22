(() => {
  const KEY = 'sekurindo.posts.v1';
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[char]);
  const dateLabel = value => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('id-ID', {
      day:'numeric', month:'long', year:'numeric'
    });
  };
  const plainText = value => String(value ?? '').replace(/<[^>]*>/g, ' ').replace(/\s+/g,' ').trim();
  const paragraphs = value => String(value || '').split(/\n\s*\n/).filter(Boolean)
    .map(part => `<p>${escapeHTML(plainText(part))}</p>`).join('');
  document.addEventListener('DOMContentLoaded', () => {
    const target = document.getElementById('blog-detail-article');
    if (!target) return;
    const id = new URLSearchParams(location.search).get('id');
    let posts = [];
    try { posts = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (_) {}
    if (!Array.isArray(posts)) posts = [];
    const post = posts.find(item => String(item.id) === String(id) && item.status === 'published');
    if (!post) {
      target.innerHTML = `<div class="blog-detail-not-found"><h1>Artikel tidak ditemukan</h1><p>Artikel mungkin telah diperbarui atau tidak lagi dipublikasikan.</p><a class="primary-button" href="blog.html">Kembali ke Blog</a></div>`;
      document.title = 'Artikel Tidak Ditemukan | PT. SEKURINDO';
      return;
    }
    const image = post.image || post.imagePath || post.thumbnail || post.cover || post.photo || '../assets/images/import/gallery/rkz1739.webp';
    const date = dateLabel(post.updated || post.created);
    target.innerHTML = `
      <header class="blog-detail-header">
        <p class="blog-detail-eyebrow">WAWASAN SEKURINDO</p>
        <h1>${escapeHTML(post.title)}</h1>
        ${date ? `<time datetime="${escapeHTML(post.updated || post.created || '')}">${escapeHTML(date)}</time>` : ''}
      </header>
      <img class="blog-detail-cover" src="${escapeHTML(image)}" alt="${escapeHTML(post.title)}" loading="eager" decoding="async" fetchpriority="high">
      <div class="blog-detail-content">${paragraphs(post.content || post.excerpt)}</div>
      <footer class="blog-detail-footer"><a class="blog-back-link" href="blog.html">← Kembali ke Blog</a></footer>`;
    document.title = `${plainText(post.title)} | Blog Sekurindo`;
    const description = plainText(post.excerpt || post.content || '').slice(0,155);
    const meta = document.querySelector('meta[name="description"]');
    if (meta && description) meta.setAttribute('content', description);
  });
})();
