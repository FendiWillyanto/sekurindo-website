
(function(){
  const KEYS={content:'sekurindo.content.v1',posts:'sekurindo.posts.v1',analytics:'sekurindo.analytics.v1',audit:'sekurindo.audit.v1',settings:'sekurindo.settings.v1'};
  // Shared across DOM-ready handlers so successful submission can clear the saved draft.
  const CONTACT_DRAFT_KEY = 'sekurindo:contact-form:draft:v1';
  const defaults={
    home:{heroTitle:'<span>PROFESIONAL</span> DAN<br><span>BERINTEGRITAS</span> SIAP<br>MENJADI MITRA TERBAIK<br>UNTUK PERUSAHAAN ANDA',heroButton:'Hubungi Kami Sekarang',isoTitle:'SERTIFIKASI & AKREDITASI',isoText:'Kami mengutamakan kepuasan pelanggan dengan memberikan pelayanan terbaik. Tenaga Satuan Pengamanan kami dibekali pelatihan yang lengkap dan terkini, serta selalu mengikuti standar tinggi ISO 9001:2015, ISO 14001:2015, dan ISO 45001:2018. Demi kepuasan pelanggan, kami juga memberikan fleksibilitas untuk mengganti sumber daya manusia yang kurang sesuai.'},
    security:{heroTitle:'BIDANG KEAMANAN',heroText:'MEMBERIKAN <strong>TENAGA KERJA PROFESIONAL</strong> DI BIDANG KEAMANAN YANG MEMILIKI INTEGRITAS, KERJA KERAS, KETANGGUHAN, KEPERCAYAAN DIRI, DAN KEDISIPLINAN.'},
    cleaning:{heroTitle:'BIDANG KEBERSIHAN',heroText:'TENAGA LAYANAN KEBERSIHAN YANG <strong>KOMPETEN DAN TERLATIH, SIAP DITEMPATKAN DI MANA SAJA.</strong> BERPENGALAMAN, BERKEAHLIAN, BERKEPRIBADIAN BAIK DAN LOYAL KEPADA PROFESINYA.'},
    sdm:{heroTitle:'SUMBER DAYA MANUSIA',heroText:'KAMI MENYEDIAKAN <strong>TENAGA KERJA</strong> YANG TERLATIH, DISIPLIN, BERTANGGUNG JAWAB, DAN BERINTEGRITAS, DENGAN MENGGUNAKAN <strong>METODE PELATIHAN TERBAIK DAN TEPAT.</strong>'},
    contact:{person:'Admin Sekurindo',phone:'0851 1763 1092',email:'marketing@sekurindo.co.id'}
  };
  function read(key,fallback){try{const v=localStorage.getItem(key);return v?JSON.parse(v):fallback;}catch(e){return fallback;}}
  function write(key,val){localStorage.setItem(key,JSON.stringify(val));}
  function renderBlog(){
    const list=document.querySelector('[data-blog-list]');
    if(!list)return;
    const featured=document.getElementById('blog-featured');
    const empty=document.getElementById('blog-empty');

    // Isi awal agar halaman Blog langsung memiliki artikel saat pertama dipasang.
    // Setelah admin mengelola artikel melalui CMS, data CMS menjadi sumber utama.
    const starterPosts=[
      {
        id:'starter-security-team',
        title:'Membangun Sistem Keamanan Terpadu untuk Lingkungan Kerja',
        excerpt:'Keamanan lingkungan kerja membutuhkan perencanaan, personel yang kompeten, prosedur operasional yang jelas, serta koordinasi yang konsisten. Sistem yang terintegrasi membantu perusahaan melindungi aset sekaligus menjaga kelancaran aktivitas sehari-hari.',
        content:'Keamanan merupakan salah satu unsur penting dalam keberlangsungan operasional perusahaan. Lingkungan kerja yang aman membantu karyawan menjalankan tugas dengan lebih tenang sekaligus memberikan perlindungan terhadap aset, fasilitas, dan informasi perusahaan.\n\nSistem keamanan yang efektif tidak hanya bergantung pada keberadaan petugas. Perusahaan perlu mengidentifikasi potensi risiko, menetapkan prosedur operasional standar, mengatur pengawasan akses, serta memastikan koordinasi antara petugas keamanan dan pihak pengelola.\n\nPersonel keamanan juga perlu memperoleh pembekalan yang sesuai dengan kebutuhan lokasi kerja. Kemampuan komunikasi, kedisiplinan, kewaspadaan, penanganan keadaan darurat, dan penyusunan laporan menjadi bagian penting dari kualitas layanan.\n\nMelalui perencanaan dan evaluasi berkala, layanan keamanan dapat disesuaikan dengan karakteristik setiap area. Pendekatan terpadu ini membantu menciptakan lingkungan kerja yang tertib, aman, dan mendukung produktivitas.',
        image:'../assets/images/team/security-team.webp',
        status:'published',created:'2026-12-04T08:00:00.000Z',updated:'2026-12-04T08:00:00.000Z'
      },
      {
        id:'starter-patrol',
        title:'Patroli dan Pengawasan sebagai Bagian dari Pencegahan Risiko',
        excerpt:'Patroli yang terjadwal dan terdokumentasi membantu petugas mengenali kondisi area, memantau titik rawan, serta menyampaikan temuan secara cepat kepada pihak terkait.',
        content:'Patroli merupakan salah satu kegiatan penting dalam pelaksanaan layanan keamanan. Kegiatan ini membantu memastikan area kerja berada dalam kondisi terkendali dan memungkinkan petugas mengenali perubahan situasi sejak dini.\n\nPelaksanaan patroli sebaiknya didasarkan pada pemetaan area dan identifikasi titik yang membutuhkan perhatian. Rute, frekuensi, serta mekanisme pelaporan perlu disesuaikan dengan tingkat risiko dan karakteristik lokasi.\n\nPencatatan hasil patroli juga penting untuk mendukung tindak lanjut. Informasi mengenai kondisi fasilitas, akses, aktivitas yang tidak biasa, maupun potensi bahaya perlu disampaikan melalui jalur koordinasi yang telah ditetapkan.\n\nDengan prosedur yang jelas dan pengawasan yang konsisten, patroli dapat menjadi bagian dari upaya pencegahan risiko serta peningkatan kualitas layanan keamanan.',
        image:'../assets/images/import/gallery/blog-card-2.webp',
        status:'published',created:'2026-11-27T08:00:00.000Z',updated:'2026-11-27T08:00:00.000Z'
      },
      {
        id:'starter-training',
        title:'Pelatihan Personel untuk Menjaga Standar Layanan',
        excerpt:'Kualitas layanan ditentukan oleh kesiapan personel. Pembekalan, pengarahan, dan evaluasi berkala membantu memastikan setiap petugas memahami tanggung jawab serta prosedur kerja.',
        content:'Sumber daya manusia merupakan unsur utama dalam penyelenggaraan layanan profesional. Karena itu, proses seleksi perlu diikuti dengan pembekalan dan pengarahan yang sesuai dengan tugas serta lingkungan penempatan.\n\nPelatihan membantu personel memahami prosedur kerja, standar perilaku, komunikasi, kedisiplinan, dan langkah yang perlu dilakukan ketika menghadapi situasi tertentu. Materi pelatihan perlu disesuaikan dengan jenis layanan dan kebutuhan pengguna jasa.\n\nSelain pelatihan awal, evaluasi berkala diperlukan untuk melihat konsistensi pelaksanaan tugas dan mengidentifikasi kebutuhan peningkatan kompetensi. Masukan dari pengguna jasa juga dapat menjadi bahan perbaikan layanan.\n\nDengan pengembangan personel yang berkelanjutan, perusahaan dapat menjaga mutu layanan dan membangun hubungan kerja yang lebih profesional dengan klien.',
        image:'../assets/images/import/gallery/blog-card-3.webp',
        status:'published',created:'2026-11-20T08:00:00.000Z',updated:'2026-11-20T08:00:00.000Z'
      },
      {
        id:'starter-clean-environment',
        title:'Lingkungan Kerja Tertib dan Bersih Mendukung Produktivitas',
        excerpt:'Area kerja yang terawat membantu menciptakan kenyamanan, mendukung kesehatan lingkungan, dan memberikan kesan profesional bagi karyawan maupun pengunjung.',
        content:'Kebersihan dan keteraturan area kerja merupakan bagian dari pengelolaan fasilitas perusahaan. Lingkungan yang terawat dapat meningkatkan kenyamanan pengguna, membantu menjaga kondisi fasilitas, dan mendukung citra profesional organisasi.\n\nPelaksanaan layanan kebersihan perlu disusun berdasarkan karakteristik area, intensitas penggunaan, dan kebutuhan operasional. Penjadwalan pekerjaan, pemilihan perlengkapan, serta pengawasan hasil kerja menjadi unsur yang perlu diperhatikan.\n\nKoordinasi antara petugas kebersihan dan pengelola fasilitas juga diperlukan agar pekerjaan dapat dilakukan tanpa mengganggu aktivitas utama perusahaan. Evaluasi rutin membantu memastikan area yang menjadi tanggung jawab selalu terpelihara.\n\nDengan pengelolaan yang terencana, layanan kebersihan berkontribusi terhadap lingkungan kerja yang lebih nyaman, tertib, dan produktif.',
        image:'../assets/images/import/gallery/blog-card-4.webp',
        status:'published',created:'2026-11-13T08:00:00.000Z',updated:'2026-11-13T08:00:00.000Z'
      }
    ];

    let allPosts=read(KEYS.posts,[]);
    if(!Array.isArray(allPosts))allPosts=[];
    if(allPosts.length===0){
      allPosts=starterPosts;
      write(KEYS.posts,allPosts);
    }
    const posts=allPosts.filter(p=>p.status==='published').sort((a,b)=>new Date(b.updated||b.created)-new Date(a.updated||a.created));
    const fallback='../assets/images/import/gallery/rkz1739.webp';
    const formatDate=(value)=>{
      if(!value)return '';
      const date=new Date(value);
      if(Number.isNaN(date.getTime()))return '';
      return date.toLocaleDateString('id-ID',{year:'numeric',month:'long',day:'numeric'});
    };
    const stripHtml=(value)=>String(value??'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();
    const excerptOf=(post,count)=>{
      const raw=post.excerpt||stripHtml(post.content||'');
      return raw.length>count?raw.slice(0,count).trim()+' [...]':raw;
    };
    const imageOf=(post)=>{
      const value=post.image||post.imagePath||post.thumbnail||post.cover||post.photo||fallback;
      return String(value||fallback).trim()||fallback;
    };


    if(!posts.length){
      if(empty)empty.hidden=false;
      if(featured){featured.hidden=true;featured.innerHTML='';}
      list.innerHTML='';
      return;
    }
    if(empty)empty.hidden=true;

    const [lead,...rest]=posts;
    if(featured){
      featured.hidden=false;
      featured.innerHTML=`<a class="blog-featured-image" href="blog-detail.html?id=${encodeURIComponent(lead.id)}" aria-label="Baca artikel: ${escapeHtml(lead.title)}"><img src="${escapeHtml(imageOf(lead))}" alt="${escapeHtml(lead.title)}" loading="eager"></a>
        <div class="blog-featured-copy">
          <h2><a href="blog-detail.html?id=${encodeURIComponent(lead.id)}">${escapeHtml(lead.title)}</a></h2>
          <time>${escapeHtml(formatDate(lead.updated||lead.created))}</time>
          <p>${escapeHtml(excerptOf(lead,330))}</p>
          <a class="read-more" href="blog-detail.html?id=${encodeURIComponent(lead.id)}">Baca selengkapnya →</a>
        </div>`;
    }

    list.innerHTML=rest.map(p=>`<article class="blog-card blog-post-card">
      <a class="blog-image" href="blog-detail.html?id=${encodeURIComponent(p.id)}" aria-label="Baca artikel: ${escapeHtml(p.title)}">
        <img src="${escapeHtml(imageOf(p))}" alt="${escapeHtml(p.title)}" loading="lazy">
      </a>
      <div class="blog-card-body">
        <h2><a href="blog-detail.html?id=${encodeURIComponent(p.id)}">${escapeHtml(p.title)}</a></h2>
        <time>${escapeHtml(formatDate(p.updated||p.created))}</time>
        <p>${escapeHtml(excerptOf(p,220))}</p>
        <a class="read-more" href="blog-detail.html?id=${encodeURIComponent(p.id)}">Baca selengkapnya →</a>
      </div>
    </article>`).join('');

  }
function escapeHtml(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  document.addEventListener('DOMContentLoaded',()=>{
    renderBlog();

    // AUD-07: keep the contact form in the current document when the header CTA is used.
    // This avoids navigation/reload on /pages/kontak and preserves every field value.
    const contactForm = document.getElementById('contact-form');
    // AUD-07: persist contact fields for the current browser tab/session so values
    // survive navigation from Contact to Home and back to the contact page.
    const restoreContactDraft = form => {
      try {
        const saved = JSON.parse(sessionStorage.getItem(CONTACT_DRAFT_KEY) || 'null');
        if (!saved || typeof saved !== 'object') return;
        Array.from(form.elements).forEach(field => {
          if (!field.name || !(field.name in saved)) return;
          if (field.type === 'checkbox' || field.type === 'radio') {
            field.checked = Array.isArray(saved[field.name])
              ? saved[field.name].includes(field.value)
              : saved[field.name] === true || saved[field.name] === field.value;
          } else {
            field.value = saved[field.name];
          }
        });
      } catch (_) { /* Ignore unavailable or invalid session storage. */ }
    };
    const saveContactDraft = form => {
      try {
        const draft = {};
        Array.from(form.elements).forEach(field => {
          if (!field.name || field.disabled) return;
          if (field.type === 'checkbox' || field.type === 'radio') {
            if (field.checked) {
              if (!Array.isArray(draft[field.name])) draft[field.name] = [];
              draft[field.name].push(field.value);
            }
          } else {
            draft[field.name] = field.value;
          }
        });
        sessionStorage.setItem(CONTACT_DRAFT_KEY, JSON.stringify(draft));
      } catch (_) { /* Form remains usable if storage is unavailable. */ }
    };
    if (contactForm) {
      restoreContactDraft(contactForm);
      contactForm.addEventListener('input', () => saveContactDraft(contactForm));
      contactForm.addEventListener('change', () => saveContactDraft(contactForm));
      // Save immediately before any same-tab navigation away from the form.
      window.addEventListener('pagehide', () => saveContactDraft(contactForm));
      window.addEventListener('beforeunload', () => saveContactDraft(contactForm));
    }
    const focusContactForm = (updateHash = true) => {
      if (!contactForm) return;
      if (updateHash && window.location.hash !== '#contact-form') {
        window.history.pushState(null, '', '#contact-form');
      }
      contactForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.requestAnimationFrame(() => {
        contactForm.focus({ preventScroll: true });
        // Keep focus deterministic for keyboard and assistive-technology users.
        if (document.activeElement !== contactForm) contactForm.focus();
      });
    };

    if (contactForm) {
      // Use a capture-phase delegated handler so header/menu CTA clicks are
      // intercepted before any other navigation handler can process the link.
      // Only same-document links are intercepted; Home -> Contact remains a
      // normal page navigation because the homepage has no #contact-form node.
      document.addEventListener('click', event => {
        const link = event.target.closest('a[data-contact-form-trigger][href]');
        if (!link) return;

        let target;
        try { target = new URL(link.getAttribute('href'), window.location.href); }
        catch (_) { return; }

        const currentPath = window.location.pathname.replace(/\/$/, '');
        const targetPath = target.pathname.replace(/\/$/, '');
        const sameDocument = target.origin === window.location.origin &&
          targetPath === currentPath && target.hash === '#contact-form';
        if (!sameDocument) return;

        event.preventDefault();
        event.stopPropagation();
        if (typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation();
        focusContactForm(true);
      }, true);

      // A direct visit to /pages/kontak#contact-form should land on the form too.
      if (window.location.hash === '#contact-form') {
        window.requestAnimationFrame(() => focusContactForm(false));
      }
    }

    const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.primary-navigation');
    if(toggle&&nav){
      toggle.addEventListener('click',()=>{
        const open=nav.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded',String(open));
        toggle.setAttribute('aria-label',open?'Tutup menu navigasi':'Buka menu navigasi');
      });
    }

    // AUD-33: seluruh trigger Bidang Kami konsisten pada mobile.
    document.querySelectorAll('.sek-nav-list .has-submenu').forEach(item => {
      const parentLink = item.querySelector(':scope > a');
      const submenu = item.querySelector(':scope > .sub-menu');

      if (!parentLink || !submenu) return;

      parentLink.setAttribute('aria-haspopup', 'true');
      parentLink.setAttribute('aria-expanded', 'false');

      parentLink.addEventListener('click', event => {
        if (window.matchMedia('(max-width: 1050px)').matches) {
          event.preventDefault();

          const open = item.classList.toggle('submenu-open');

          parentLink.setAttribute('aria-expanded', String(open));
        }
      });
    });
    const dialog = document.getElementById('certificate-dialog');
    if (dialog && typeof dialog.showModal === 'function') {
      let opener;
      document.querySelectorAll('[data-certificate]').forEach(link => link.addEventListener('click', event => {
        event.preventDefault();
        opener = link;
        const slug = link.dataset.certificate;
        const title = link.dataset.certificateTitle || link.closest('.certification-card')?.querySelector('h2')?.textContent || 'Sertifikat';
        const image = dialog.querySelector('#certificate-dialog-image');
        dialog.querySelector('#certificate-dialog-title').textContent = title;
        const imageOnly = link.hasAttribute('data-certificate-image-only');
        const pdf = dialog.querySelector('#certificate-dialog-pdf');
        dialog.classList.toggle('certificate-image-only', imageOnly);
        image.src = imageOnly ? link.href : '/assets/images/certificates/' + slug + '-hd.png';
        image.alt = imageOnly ? title : 'Sertifikat ' + title;
        if (imageOnly) pdf.removeAttribute('href');
        else pdf.href = link.href;
        pdf.parentElement.hidden = imageOnly;
        dialog.showModal();
        document.body.classList.add('certificate-modal-open');

        const closeButton = dialog.querySelector('.certificate-close');
        closeButton?.focus({ preventScroll: true });
      }));
      dialog.querySelector('.certificate-close').addEventListener('click', () => dialog.close());
      dialog.addEventListener('click', event => {
        if (event.target === dialog) {
          const r = dialog.getBoundingClientRect();
          if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
        }
      });
      dialog.addEventListener('close', () => {
        document.body.classList.remove('certificate-modal-open');

        const returnTarget = opener;
        opener = null;

        if (returnTarget && returnTarget.isConnected && !returnTarget.disabled) {
          returnTarget.focus({ preventScroll: true });
        }
      });
    }
    const form = document.getElementById('contact-form');
    if (form) form.addEventListener('submit', async event => {
      event.preventDefault();
      const button = form.querySelector('button[type="submit"]');
      const status = document.getElementById('contact-status');
      if (button.disabled) return;
      button.disabled = true;
      button.textContent = 'Mengirim…';
      status.hidden = false;
      status.dataset.state = 'pending';
      status.textContent = 'Mohon tunggu, pesan sedang diproses.';
      try {
        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {'Content-Type': 'application/json'},
          body: JSON.stringify(Object.fromEntries(new FormData(form))),
          signal: AbortSignal.timeout(25000)
        });
        const result = await response.json().catch(() => null);
        if (!response.ok || result?.ok !== true) throw new Error(result?.error || 'Pesan belum dapat dikirim. Silakan coba lagi atau hubungi marketing@sekurindo.co.id.');
        status.dataset.state = 'success';
        status.textContent = 'Pesan berhasil dikirim ke layanan email Sekurindo. Terima kasih.';
        form.reset();
        try { sessionStorage.removeItem(CONTACT_DRAFT_KEY); } catch (_) {}
      } catch (error) {
        status.dataset.state = 'error';
        status.textContent = error.message === 'Failed to fetch' || error.name === 'TimeoutError' ? 'Koneksi bermasalah. Silakan coba lagi atau hubungi marketing@sekurindo.co.id.' : error.message;
      } finally {
        button.disabled = false;
        button.textContent = 'Kirim Pesan';
      }
    });
  });

})();
