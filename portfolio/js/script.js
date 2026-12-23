// 1. 사용할 HTML 요소들 가져오기
const header = document.querySelector('#header');
const navMenu = document.querySelector('#nav-menu');
const menuToggle = document.querySelector('#menu-toggle');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.querySelector('#theme-toggle');
const scrollTopBtn = document.querySelector('#scroll-top-btn');
const fadeSections = document.querySelectorAll('.fade-in');
const projectList = document.querySelector('#project-list');
const contactForm = document.querySelector('#contact-form');

const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');

const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');
const messageError = document.querySelector('#message-error');
const formSuccess = document.querySelector('#form-success');

// 2. 상태(State) 중앙 관리
const state = {
  theme: localStorage.getItem('theme') || 'light',
  repos: [],
  isLoading: false,
  error: null,
};

// 3. 다크 모드 (로컬스토리지 저장 & 유지)
const applyTheme = () => {
  document.documentElement.setAttribute('data-theme', state.theme);
  themeToggle.textContent = state.theme === 'dark' ? '☀️' : '🌙';
};

applyTheme();

themeToggle.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', state.theme);
  applyTheme();
});

// 4. 모바일 햄버거 메뉴 토글
menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// 5. 스크롤 이벤트 (네비 배경 변경 60px & 맨 위로 버튼 300px)
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  if (window.scrollY > 300) {
    scrollTopBtn.classList.add('show');
  } else {
    scrollTopBtn.classList.remove('show');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 6. 스크롤 등장 애니메이션 (Intersection Observer, threshold 0.2)
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.2 }
);

fadeSections.forEach((section) => observer.observe(section));

// 7. GitHub API 상태 기반 렌더링
const GITHUB_USERNAME = 'sso0621';

const renderProjects = () => {
  if (state.isLoading) {
    projectList.innerHTML = `
      <div class="status-box">
        <div class="spinner"></div>
        <p>로딩 중...</p>
      </div>
    `;
    return;
  }

  if (state.error) {
    projectList.innerHTML = `
      <div class="status-box">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <button id="retry-btn" class="btn btn-outline retry-btn" type="button">다시 시도</button>
      </div>
    `;
    document.querySelector('#retry-btn').addEventListener('click', loadProjects);
    return;
  }

  if (state.repos.length === 0) {
    projectList.innerHTML = `
      <div class="status-box">
        <p>표시할 프로젝트가 없습니다.</p>
      </div>
    `;
    return;
  }

  projectList.innerHTML = state.repos
    .map(({ name, description, html_url, stargazers_count, language }) => `
      <article class="project-card">
        <h3>${name}</h3>
        <p>${description || '설명이 등록되지 않은 저장소입니다.'}</p>
        <div class="project-meta">
          <span>${language || 'Etc'} · ⭐ ${stargazers_count}</span>
          <a href="${html_url}" class="project-link" target="_blank" rel="noopener noreferrer">GitHub →</a>
        </div>
      </article>
    `)
    .join('');
};

async function loadProjects() {
  state.isLoading = true;
  state.error = null;
  renderProjects();

  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos`);
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const repos = await response.json();
    // filter로 포크(fork)가 아닌 본인 저장소만 선별 후 상태에 저장
    state.repos = repos.filter((repo) => !repo.fork);
  } catch (error) {
    state.error = error.message;
  } finally {
    state.isLoading = false;
    renderProjects();
  }
}

loadProjects();

// 8. Contact 폼 유효성 검사 (실시간 input + 제출 submit)
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validateName = () => {
  const isValid = nameInput.value.trim() !== '';
  nameError.textContent = isValid ? '' : '이름을 입력해 주세요.';
  return isValid;
};

const validateEmail = () => {
  const value = emailInput.value.trim();
  if (value === '') {
    emailError.textContent = '이메일을 입력해 주세요.';
    return false;
  }
  if (!emailPattern.test(value)) {
    emailError.textContent = '올바른 이메일 형식이 아닙니다.';
    return false;
  }
  emailError.textContent = '';
  return true;
};

const validateMessage = () => {
  const isValid = messageInput.value.trim() !== '';
  messageError.textContent = isValid ? '' : '메시지를 입력해 주세요.';
  return isValid;
};

nameInput.addEventListener('input', () => {
  formSuccess.textContent = '';
  validateName();
});

emailInput.addEventListener('input', () => {
  formSuccess.textContent = '';
  validateEmail();
});

messageInput.addEventListener('input', () => {
  formSuccess.textContent = '';
  validateMessage();
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formSuccess.textContent = '';

  const isNameValid = validateName();
  const isEmailValid = validateEmail();
  const isMessageValid = validateMessage();

  if (isNameValid && isEmailValid && isMessageValid) {
    formSuccess.textContent = '메시지가 성공적으로 전송되었습니다!';
    contactForm.reset();
  }
});