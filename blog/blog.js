const blogFilters = document.querySelector('.blog-filters');
const blogSearch = document.getElementById('blog-search');
const blogCategory = document.getElementById('blog-category');
const blogResults = document.getElementById('blog-results');
const blogPagination = document.querySelector('.blog-pagination');
const articlesPerPage = 15;
const blogCards = [...document.querySelectorAll('.blog-card')];

function normalizeSearch(text) {
  return text.toLocaleLowerCase('vi').normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd');
}

function filterArticles(page = 1) {
  const search = normalizeSearch(blogSearch.value.trim());
  const category = blogCategory.value;
  const matches = blogCards.filter(card =>
    (!category || card.dataset.category === category) &&
    normalizeSearch(card.textContent).includes(search)
  );
  const pageCount = Math.ceil(matches.length / articlesPerPage);
  const start = (page - 1) * articlesPerPage;
  const visibleCards = new Set(matches.slice(start, start + articlesPerPage));

  for (const card of blogCards) {
    card.hidden = !visibleCards.has(card);
  }

  blogResults.textContent = matches.length
    ? `Hiển thị ${start + 1}–${start + visibleCards.size} trong ${matches.length} bài viết mẫu`
    : 'Không tìm thấy bài viết phù hợp.';

  blogPagination.replaceChildren();
  blogPagination.hidden = pageCount === 0;

  for (let number = 1; number <= pageCount; number++) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = number;
    button.setAttribute('aria-label', `Trang ${number}`);
    if (number === page) button.setAttribute('aria-current', 'page');
    button.addEventListener('click', () => {
      if (number === page) return;
      filterArticles(number);
      blogPagination.querySelector('[aria-current="page"]').focus({ preventScroll: true });
      blogResults.scrollIntoView({ block: 'start' });
    });
    blogPagination.append(button);
  }
}

blogSearch.addEventListener('input', () => filterArticles());
blogCategory.addEventListener('change', () => filterArticles());
filterArticles();
blogFilters.hidden = false;
blogResults.hidden = false;
