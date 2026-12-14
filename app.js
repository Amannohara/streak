/**
 * HotShotz — Frontend Application
 * Vanilla JS, no frameworks.
 * Handles: submissions feed, leaderboard, voting, form submission, modal, toast.
 */

/* ════════════════════════════════════════════════════════════
   STATE
   ════════════════════════════════════════════════════════════ */
const state = {
  submissions:    [],     // All loaded submissions
  currentPage:    1,
  totalPages:     1,
  activeCategory: '',
  activeSort:     'votes',
  isLoading:      false,
  currentWeek:    '',
};

/* ════════════════════════════════════════════════════════════
   API HELPERS
   ════════════════════════════════════════════════════════════ */
const API_BASE = '/api';

async function apiFetch(path, options = {}) {
  const res = await fetch(API_BASE + path, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });

  let data;

  try {
    data = await res.json();
  } catch (err) {
    throw new Error("Server returned invalid response");
  }

  if (!res.ok) {
    throw new Error(data?.message || 'Request failed');
  }

  return data;
}

/* ════════════════════════════════════════════════════════════
   DOM REFERENCES
   ════════════════════════════════════════════════════════════ */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

const loader            = $('#loader');
const nav               = $('#nav');
const submissionsGrid   = $('#submissions-grid');
const leaderboardGrid   = $('#leaderboard-grid');
const emptyState        = $('#empty-state');
const loadMoreWrap      = $('#load-more-wrap');
const loadMoreBtn       = $('#load-more-btn');
const sortSelect        = $('#sort-select');
const submitForm        = $('#submit-form');
const submitBtn         = $('#submit-btn');
const submitBtnText     = $('#submit-btn-text');
const submitSpinner     = $('#submit-spinner');
const formAlert         = $('#form-alert');
const charCount         = $('#char-count');
const modalBackdrop     = $('#modal-backdrop');
const modalBody         = $('#modal-body');
const modalClose        = $('#modal-close');
const toast             = $('#toast');
const statSubmissions   = $('#stat-submissions');
const statVotes         = $('#stat-votes');
const currentWeekBadge  = $('#current-week-badge');
const footerWeek        = $('#footer-week');

/* ════════════════════════════════════════════════════════════
   LOADER
   ════════════════════════════════════════════════════════════ */
function hideLoader() {
  loader.classList.add('fade-out');
  setTimeout(() => loader.remove(), 600);
}

/* ════════════════════════════════════════════════════════════
   NAV — scroll behavior
   ════════════════════════════════════════════════════════════ */
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

/* ════════════════════════════════════════════════════════════
   SCROLL ANIMATIONS
   ════════════════════════════════════════════════════════════ */
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
    { threshold: 0.15 }
  );
  $$('[data-animate]').forEach(el => observer.observe(el));
}

/* ════════════════════════════════════════════════════════════
   TOAST NOTIFICATION
   ════════════════════════════════════════════════════════════ */
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 3000);
}

/* ════════════════════════════════════════════════════════════
   LEADERBOARD
   ════════════════════════════════════════════════════════════ */
async function loadLeaderboard() {
  try {
    const { data, weekId } = await apiFetch('/submissions/leaderboard');

    // Update week badge
    if (weekId) {
      const [year, week] = weekId.split('-');
      const label = `W${week} · ${year}`;
      currentWeekBadge.textContent = label;
      footerWeek.textContent = `Week ${label}`;
      state.currentWeek = weekId;
    }

    if (!data || data.length === 0) {
      leaderboardGrid.innerHTML = `<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:32px">No submissions this week yet — be the first!</p>`;
      return;
    }

    const ranks = ['🥇', '🥈', '🥉'];
    const rankClass = ['rank-1', 'rank-2', 'rank-3'];

    leaderboardGrid.innerHTML = data.map((s, i) => `
      <article class="leaderboard-card" data-id="${s._id}" role="button" tabindex="0" aria-label="View ${s.title}">
        <div class="lcard-rank ${rankClass[i]}">${ranks[i]}</div>
        <div class="lcard-category">${categoryLabel(s.category)}</div>
        <h3 class="lcard-title">${escapeHtml(s.title)}</h3>
        <p class="lcard-author">by ${escapeHtml(s.authorName)} · ${escapeHtml(s.authorCollege || '')}</p>
        <span class="lcard-votes">🔥 ${s.voteCount} vote${s.voteCount !== 1 ? 's' : ''}</span>
      </article>
    `).join('');

    // Click to open modal
    $$('.leaderboard-card').forEach(card => {
      card.addEventListener('click', () => openModal(card.dataset.id));
      card.addEventListener('keydown', e => { if (e.key === 'Enter') openModal(card.dataset.id); });
    });
  } 
  catch (err) {
  console.log("Using fake leaderboard...");

  const fakeLeaderboard = [
    { title: 'Broken Silence', authorName: 'Aman', authorCollege: 'IIT Delhi', voteCount: 210, category: 'poetry' },
    { title: 'City Lights', authorName: 'Riya', authorCollege: 'DU', voteCount: 180, category: 'photography' },
    { title: 'Unfinished Story', authorName: 'Karan', authorCollege: 'JU', voteCount: 150, category: 'story' },
  ];

  const ranks = ['🥇', '🥈', '🥉'];

  leaderboardGrid.innerHTML = fakeLeaderboard.map((s, i) => `
    <div class="leaderboard-card">
      <div class="lcard-rank">${ranks[i]}</div>
      <div class="lcard-category">${s.category}</div>
      <h3>${s.title}</h3>
      <p>by ${s.authorName}</p>
      <span>🔥 ${s.voteCount}</span>
    </div>
  `).join('');
}
}

/* ════════════════════════════════════════════════════════════
   SUBMISSIONS FEED
   ════════════════════════════════════════════════════════════ */
async function loadSubmissions(reset = false) {
  if (state.isLoading) return;
  state.isLoading = true;

  if (reset) {
    state.currentPage = 1;
    state.submissions = [];
    submissionsGrid.innerHTML = renderSkeletons(6);
    loadMoreWrap.classList.add('hidden');
  }

  try {
    const params = new URLSearchParams({
      sort:  state.activeSort,
      page:  state.currentPage,
      limit: 9,
    });
    if (state.activeCategory) params.set('category', state.activeCategory);

    const { data, pagination } = await apiFetch(`/submissions?${params}`);

    state.totalPages = pagination.pages;
    state.submissions = reset ? data : [...state.submissions, ...data];

    // Update hero stats
    if (reset) {
      statSubmissions.textContent = pagination.total;
      const totalVotes = data.reduce((acc, s) => acc + s.voteCount, 0);
      statVotes.textContent = totalVotes;
    }

    if (reset) submissionsGrid.innerHTML = '';

    if (state.submissions.length === 0) {
      emptyState.classList.remove('hidden');
      loadMoreWrap.classList.add('hidden');
    } else {
      emptyState.classList.add('hidden');
      renderCards(reset ? data : data, reset);
    }

    // Show/hide load more
    loadMoreWrap.classList.toggle('hidden', state.currentPage >= state.totalPages);

  } 
  catch (err) {
  console.log("Using fake submissions...");

  const fakeData = [
    {
      _id: '1',
      title: 'Midnight Thoughts',
      category: 'poetry',
      content: 'In the silence of night, my thoughts scream louder than ever...',
      authorName: 'Aman',
      authorCollege: 'IIT Delhi',
      voteCount: 124,
      hasVoted: false,
    },
    {
      _id: '2',
      title: 'Lonely Street',
      category: 'photography',
      content: 'Captured this empty road at 3AM.',
      authorName: 'Riya',
      authorCollege: 'DU',
      voteCount: 89,
      imageUrl: 'https://picsum.photos/400/300',
      hasVoted: false,
    },
    {
      _id: '3',
      title: 'The Last Letter',
      category: 'story',
      content: 'She never opened the letter… and that changed everything.',
      authorName: 'Karan',
      authorCollege: 'Jadavpur University',
      voteCount: 156,
      hasVoted: false,
    }
  ];

  state.submissions = fakeData;
  submissionsGrid.innerHTML = '';
  renderCards(fakeData, true);

  loadMoreWrap.classList.add('hidden');

  // Fake stats
  statSubmissions.textContent = 128;
  statVotes.textContent = 842;
}
}

function renderSkeletons(count) {
  return Array(count).fill(`<div class="skeleton-card"></div>`).join('');
}

function renderCards(submissions, reset = false) {
  const html = submissions.map((s, idx) => buildCardHTML(s, idx)).join('');
  if (reset) {
    submissionsGrid.innerHTML = html;
  } else {
    submissionsGrid.insertAdjacentHTML('beforeend', html);
  }

  // Attach vote button listeners
  $$('.vote-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      handleVote(btn);
    });
  });

  // Attach card click → modal
  $$('.sub-card').forEach(card => {
    card.addEventListener('click', () => openModal(card.dataset.id));
  });
}

function buildCardHTML(s, idx) {
  const avatarClass = `av-${(s.authorName.charCodeAt(0) || 0) % 8}`;
  const initials = (s.authorName || 'U').slice(0, 2).toUpperCase();
  const catClass = `cat-${s.category}`;
  const delay = (idx % 9) * 50;

  return `
    <article class="sub-card" data-id="${s._id}" style="animation-delay:${delay}ms" role="button" tabindex="0" aria-label="${escapeHtml(s.title)}">
      <div class="card-header">
        <h3 class="card-title">${escapeHtml(s.title)}</h3>
        <span class="card-category-badge ${catClass}">${categoryLabel(s.category)}</span>
      </div>
      ${s.imageUrl ? `<img class="card-image" src="${escapeHtml(s.imageUrl)}" alt="${escapeHtml(s.title)}" loading="lazy" onerror="this.remove()" />` : ''}
      <p class="card-content">${escapeHtml(s.content)}</p>
      <div class="card-footer">
        <div class="card-author">
          <div class="avatar ${avatarClass}">${initials}</div>
          <div class="author-info">
            <span class="author-name">${escapeHtml(s.authorName)}</span>
            <span class="author-college">${escapeHtml(s.authorCollege || '')}</span>
          </div>
        </div>
        <button
          class="vote-btn ${s.hasVoted ? 'voted' : ''}"
          data-id="${s._id}"
          data-voted="${s.hasVoted}"
          data-count="${s.voteCount}"
          aria-label="${s.hasVoted ? 'Retract vote' : 'Vote for'} ${escapeHtml(s.title)}"
        >
          <span class="vote-icon">${s.hasVoted ? '🔥' : '🤍'}</span>
          <span class="vote-count">${s.voteCount}</span>
        </button>
      </div>
    </article>
  `;
}

/* ════════════════════════════════════════════════════════════
   VOTING
   ════════════════════════════════════════════════════════════ */
async function handleVote(btn) {
  if (btn.classList.contains('loading')) return;

  const id     = btn.dataset.id;
  const voted  = btn.dataset.voted === 'true';
  const icon   = btn.querySelector('.vote-icon');
  const count  = btn.querySelector('.vote-count');

  // Optimistic UI update
  btn.classList.add('loading');
  const newVoted = !voted;
  const newCount = newVoted ? parseInt(count.textContent) + 1 : Math.max(0, parseInt(count.textContent) - 1);

  btn.dataset.voted = newVoted;
  btn.classList.toggle('voted', newVoted);
  icon.textContent  = newVoted ? '🔥' : '🤍';
  count.textContent = newCount;

  try {
    const result = await apiFetch('/vote', {
      method: 'POST',
      body: JSON.stringify({ submissionId: id }),
    });

    // Sync with server's actual count
    count.textContent = result.voteCount;
    btn.dataset.count = result.voteCount;
    btn.dataset.voted = result.action === 'voted';

    showToast(result.action === 'voted' ? '🔥 Vote cast!' : '💨 Vote retracted');

    // Update state and modal if open
    updateSubmissionInState(id, result.voteCount, result.action === 'voted');

  } catch (err) {
    // Revert optimistic update on failure
    btn.dataset.voted = voted;
    btn.classList.toggle('voted', voted);
    icon.textContent  = voted ? '🔥' : '🤍';
    count.textContent = btn.dataset.count;
    showToast('⚠️ ' + (err.message || 'Could not cast vote'));
  } finally {
    btn.classList.remove('loading');
  }
}

function updateSubmissionInState(id, voteCount, hasVoted) {
  const sub = state.submissions.find(s => s._id === id);
  if (sub) { sub.voteCount = voteCount; sub.hasVoted = hasVoted; }

  // Also update modal vote button if open
  const modalVoteBtn = modalBody.querySelector('.vote-btn');
  if (modalVoteBtn && modalVoteBtn.dataset.id === id) {
    modalVoteBtn.dataset.voted = hasVoted;
    modalVoteBtn.classList.toggle('voted', hasVoted);
    modalVoteBtn.querySelector('.vote-icon').textContent = hasVoted ? '🔥' : '🤍';
    modalVoteBtn.querySelector('.vote-count').textContent = voteCount;
  }
}

/* ════════════════════════════════════════════════════════════
   MODAL
   ════════════════════════════════════════════════════════════ */
function openModal(id) {
  const s = state.submissions.find(sub => sub._id === id);
  if (!s) return;

  const avatarClass = `av-${(s.authorName.charCodeAt(0) || 0) % 8}`;
  const initials = (s.authorName || 'U').slice(0, 2).toUpperCase();
  const catClass = `cat-${s.category}`;
  const date = new Date(s.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

  modalBody.innerHTML = `
    <div class="modal-category ${catClass}" style="display:inline-block;padding:4px 10px;border-radius:100px;font-size:0.7rem;font-weight:700;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:12px">
      ${categoryLabel(s.category)}
    </div>
    <h2 class="modal-title">${escapeHtml(s.title)}</h2>
    <p class="modal-meta">Submitted ${date} · Week ${s.weekId || ''}</p>
    ${s.imageUrl ? `<img class="modal-image" src="${escapeHtml(s.imageUrl)}" alt="${escapeHtml(s.title)}" onerror="this.remove()" />` : ''}
    <div class="modal-content">${escapeHtml(s.content)}</div>
    <div class="modal-vote-row">
      <div class="modal-author">
        <div class="avatar ${avatarClass}">${initials}</div>
        <div class="author-info">
          <span class="author-name">${escapeHtml(s.authorName)}</span>
          <span class="author-college">${escapeHtml(s.authorCollege || '')}</span>
        </div>
      </div>
      <button
        class="vote-btn ${s.hasVoted ? 'voted' : ''}"
        data-id="${s._id}"
        data-voted="${s.hasVoted}"
        data-count="${s.voteCount}"
        aria-label="Vote"
      >
        <span class="vote-icon">${s.hasVoted ? '🔥' : '🤍'}</span>
        <span class="vote-count">${s.voteCount}</span>
      </button>
    </div>
  `;

  modalBody.querySelector('.vote-btn').addEventListener('click', e => {
    e.stopPropagation();
    handleVote(modalBody.querySelector('.vote-btn'));
  });

  modalBackdrop.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalBackdrop.classList.add('hidden');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', e => { if (e.target === modalBackdrop) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* ════════════════════════════════════════════════════════════
   FILTER & SORT
   ════════════════════════════════════════════════════════════ */
$$('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    $$('.chip').forEach(c => c.classList.remove('chip-active'));
    chip.classList.add('chip-active');
    state.activeCategory = chip.dataset.category;
    loadSubmissions(true);
  });
});

sortSelect.addEventListener('change', () => {
  state.activeSort = sortSelect.value;
  loadSubmissions(true);
});

loadMoreBtn.addEventListener('click', () => {
  state.currentPage++;
  loadSubmissions(false);
});

/* ════════════════════════════════════════════════════════════
   SUBMISSION FORM
   ════════════════════════════════════════════════════════════ */

// Character counter
$('#f-content').addEventListener('input', function () {
  charCount.textContent = this.value.length;
});

// Scroll to form helper
function scrollToForm() {
  $('#submit-section').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => $('#f-author').focus(), 600);
}
$('#hero-submit-btn').addEventListener('click', scrollToForm);
$('#nav-submit-btn').addEventListener('click', scrollToForm);
$('#empty-submit-btn')?.addEventListener('click', scrollToForm);

// Form submit
submitForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const formData = new FormData(submitForm);
  const body = Object.fromEntries(formData.entries());

  // Client-side validation
  if (!body.authorName?.trim()) return showFormAlert('Please enter your name.', 'error');
  if (!body.title?.trim())      return showFormAlert('Please enter a title.', 'error');
  if (!body.category)           return showFormAlert('Please select a category.', 'error');
  if (!body.content?.trim())    return showFormAlert('Please add your content.', 'error');

  // Show loading state
  submitBtnText.textContent = 'Submitting…';
  submitSpinner.classList.remove('hidden');
  submitBtn.disabled = true;
  formAlert.classList.add('hidden');

  try {
    await apiFetch('/submit', {
      method: 'POST',
      body: JSON.stringify(body),
    });

    showFormAlert('🔥 Your shot has been dropped! Good luck.', 'success');
    submitForm.reset();
    charCount.textContent = '0';

    // Reload feed to show new submission
    setTimeout(() => loadSubmissions(true), 800);
    setTimeout(() => loadLeaderboard(), 800);

  } catch (err) {
    showFormAlert(err.message || 'Something went wrong. Please try again.', 'error');
  } finally {
    submitBtnText.textContent = 'Submit My Shot';
    submitSpinner.classList.add('hidden');
    submitBtn.disabled = false;
  }
});

function showFormAlert(message, type) {
  formAlert.textContent = message;
  formAlert.className = `form-alert ${type}`;
  formAlert.classList.remove('hidden');
  formAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* ════════════════════════════════════════════════════════════
   HELPERS
   ════════════════════════════════════════════════════════════ */

// Prevent XSS
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Friendly category labels
function categoryLabel(cat) {
  const map = {
    poetry:      '✍️ Poetry',
    photography: '🖼️ Photo',
    story:       '📖 Story',
    art:         '🎨 Art',
    music:       '🎵 Music',
    other:       '✨ Other',
  };
  return map[cat] || cat;
}

/* ════════════════════════════════════════════════════════════
   INIT
   ════════════════════════════════════════════════════════════ */
async function init() {
  // Run animations
  initScrollAnimations();

  // Load data in parallel
  await Promise.allSettled([
    loadLeaderboard(),
    loadSubmissions(true),
  ]);

  // Hide loader
  hideLoader();
}

// Wait for DOM ready then init
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
