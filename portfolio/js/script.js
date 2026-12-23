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

// 2. 다크 모드 (로컬스토리지 저장 & 유지)
const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

  document.documentElement.setAttribute('data-theme', nextTheme);
  localStorage.setItem('theme', nextTheme);
  themeToggle.textContent = nextTheme === 'dark' ? '☀️' : '🌙';
});

// 3. 모바일 햄버거 메뉴 토글
menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// 메뉴 항목 클릭 시 모바일 메뉴 닫기
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// 4. 스크롤 이벤트 (네비 배경 변경 60px & 맨 위로 버튼 300px)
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

// 맨 위로 가기 버튼 클릭
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// 5. 스크롤 등장 애니메이션 (Intersection Observer, threshold 0.2)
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

// 6. GitHub API 연동 (로딩 / 성공 / 에러 / 빈 상태)
const GITHUB_USERNAME = 'sso0621'; // 본인 GitHub 아이디

async function loadProjects() {
  // 로딩 상태
  projectList.innerHTML = `
    <div class="status-box">
      <div class="spinner"></div>
      <p>로딩 중...</p>
    </div>
  `;

  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos`);
    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const repos = await response.json();

    // 빈 상태
    if (repos.length === 0) {
      projectList.innerHTML = `
        <div class="status-box">
          <p>표시할 프로젝트가 없습니다.</p>
        </div>
      `;
      return;
    }

    // 성공 상태 (구조분해 할당 + map + 템플릿 리터럴)
    projectList.innerHTML = repos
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
  } catch (error) {
    // 에러 상태 + 재시도 버튼
    projectList.innerHTML = `
      <div class="status-box">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <button id="retry-btn" class="btn btn-outline" type="button" style="margin-top: 1rem;">다시 시도</button>
      </div>
    `;
    document.querySelector('#retry-btn').addEventListener('click', loadProjects);
  }
}

loadProjects();

// 7. Contact 폼 유효성 검사
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');

const nameError = document.querySelector('#name-error');
const emailError = document.querySelector('#email-error');
const messageError = document.querySelector('#message-error');
const formSuccess = document.querySelector('#form-success');

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clearErrors = () => {
  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';
  formSuccess.textContent = '';
};

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  clearErrors();

  let isValid = true;

  if (nameInput.value.trim() === '') {
    nameError.textContent = '이름을 입력해 주세요.';
    isValid = false;
  }

  if (emailInput.value.trim() === '') {
    emailError.textContent = '이메일을 입력해 주세요.';
    isValid = false;
  } else if (!emailPattern.test(emailInput.value.trim())) {
    emailError.textContent = '올바른 이메일 형식이 아닙니다.';
    isValid = false;
  }

  if (messageInput.value.trim() === '') {
    messageError.textContent = '메시지를 입력해 주세요.';
    isValid = false;
  }

  if (isValid) {
    formSuccess.textContent = '메시지가 성공적으로 전송되었습니다!';
    contactForm.reset();
  }
});