// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background change on scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// Contact form handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            alert('Iltimos, barcha maydonlarni to\'ldiring!');
            return;
        }
        
        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Iltimos, to\'g\'ri elektron pochta manzilini kiriting!');
            return;
        }
        
        // Simulate form submission
        const submitButton = this.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        submitButton.textContent = 'Yuborilmoqda...';
        submitButton.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            alert('Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog\'lanamiz.');
            this.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 2000);
    });
}

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.service-card, .feature, .contact-info, .contact-form, .reaction-card');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Initialize reactions
    initReactions();

    // Initialize theme, language, and dynamic content
    initializeTheme();
    initializeAccentTheme();
    initializeI18n();
    initializeProjects();
    initializeBlog();

    // Initialize profile/auth/news and footer links
    initializeAuth();
    initializeProfile();
    initializeNews();
    wireFooterLinksFromProfile();
});

// Button click animations
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple effect CSS
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Counter animation for statistics (if needed)
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Service card hover effects
document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Floating card animation enhancement
const floatingCard = document.querySelector('.floating-card');
if (floatingCard) {
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 20;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 20;
        
        floatingCard.style.transform = `translateY(-20px) rotateX(${mouseY}deg) rotateY(${mouseX}deg)`;
    });
}

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Back to top button functionality
const backToTopButton = document.createElement('button');
backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
backToTopButton.className = 'back-to-top';
backToTopButton.style.cssText = `
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: #2563eb;
    color: white;
    border: none;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 1000;
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.3);
`;

document.body.appendChild(backToTopButton);

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopButton.style.opacity = '1';
        backToTopButton.style.visibility = 'visible';
    } else {
        backToTopButton.style.opacity = '0';
        backToTopButton.style.visibility = 'hidden';
    }
});

backToTopButton.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Add hover effect to back to top button
backToTopButton.addEventListener('mouseenter', () => {
    backToTopButton.style.transform = 'translateY(-3px)';
    backToTopButton.style.boxShadow = '0 6px 20px rgba(37, 99, 235, 0.4)';
});

backToTopButton.addEventListener('mouseleave', () => {
    backToTopButton.style.transform = 'translateY(0)';
    backToTopButton.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.3)';
});

// Reactions logic with localStorage persistence
function initReactions() {
    const storageKey = 'my_reactions_counts';
    const defaultCounts = { like: 0, love: 0, laugh: 0, wow: 0, sad: 0, dislike: 0 };
    const counts = loadCounts();

    renderCounts(counts);
    updateTotal(counts);

    document.querySelectorAll('.reaction-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const key = btn.getAttribute('data-reaction');
            counts[key] = (counts[key] || 0) + 1;
            saveCounts(counts);
            animateBounce(btn);
            renderCounts(counts);
            updateTotal(counts);
        });
    });

    const resetBtn = document.getElementById('resetReactions');
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            const cleared = { ...defaultCounts };
            saveCounts(cleared);
            renderCounts(cleared);
            updateTotal(cleared);
        });
    }

    function loadCounts() {
        try {
            const raw = localStorage.getItem(storageKey);
            return raw ? { ...defaultCounts, ...JSON.parse(raw) } : { ...defaultCounts };
        } catch (e) {
            return { ...defaultCounts };
        }
    }

    function saveCounts(obj) {
        try {
            localStorage.setItem(storageKey, JSON.stringify(obj));
        } catch (e) {
            // ignore storage errors
        }
    }

    function renderCounts(obj) {
        document.querySelectorAll('.reaction-count').forEach(span => {
            const key = span.getAttribute('data-count-for');
            span.textContent = obj[key] ?? 0;
        });
    }

    function updateTotal(obj) {
        const total = Object.values(obj).reduce((a, b) => a + b, 0);
        const el = document.getElementById('totalReactions');
        if (el) el.textContent = String(total);
    }

    function animateBounce(el) {
        el.style.transition = 'transform 0.15s ease';
        el.style.transform = 'scale(1.15)';
        setTimeout(() => {
            el.style.transform = 'scale(1)';
        }, 150);
    }
}


// =============================
// Languages Library + Courses
// =============================
document.addEventListener('DOMContentLoaded', () => {
	initializeLanguagesLibrary();
	initializeCourses();
});

function initializeLanguagesLibrary() {
	const gridElement = document.getElementById('languagesGrid');
	if (!gridElement) return;

	const searchInput = document.getElementById('languageSearch');
	const sortSelect = document.getElementById('languageSort');
	const paradigmFilter = document.getElementById('paradigmFilter');
	const favoriteOnlyCheckbox = document.getElementById('favoriteOnly');

	const favoritesStorageKey = 'favorite_languages';

	const languages = getLanguageCatalog();

	function getFavorites() {
		try {
			const raw = localStorage.getItem(favoritesStorageKey);
			return raw ? JSON.parse(raw) : [];
		} catch {
			return [];
		}
	}

	function setFavorites(list) {
		try {
			localStorage.setItem(favoritesStorageKey, JSON.stringify(list));
		} catch {}
	}

	function isFavorite(name) {
		return getFavorites().includes(name);
	}

	function toggleFavorite(name) {
		const current = getFavorites();
		const idx = current.indexOf(name);
		if (idx >= 0) {
			current.splice(idx, 1);
		} else {
			current.push(name);
		}
		setFavorites(current);
	}

	function getActiveFilters() {
		return {
			query: (searchInput?.value || '').trim().toLowerCase(),
			sort: sortSelect?.value || 'name',
			paradigm: paradigmFilter?.value || 'all',
			favoriteOnly: Boolean(favoriteOnlyCheckbox?.checked)
		};
	}

	function filteredAndSorted() {
		const { query, sort, paradigm, favoriteOnly } = getActiveFilters();
		let list = languages.slice();

		if (query) {
			list = list.filter(l =>
				l.name.toLowerCase().includes(query) ||
				l.creators.join(', ').toLowerCase().includes(query)
			);
		}

		if (paradigm !== 'all') {
			list = list.filter(l => l.paradigms.includes(paradigm));
		}

		if (favoriteOnly) {
			const favs = new Set(getFavorites());
			list = list.filter(l => favs.has(l.name));
		}

		list.sort((a, b) => {
			if (sort === 'year') return a.year - b.year;
			return a.name.localeCompare(b.name);
		});

		return list;
	}

	function render() {
		const list = filteredAndSorted();
		gridElement.innerHTML = '';
		if (list.length === 0) {
			const empty = document.createElement('div');
			empty.textContent = 'Hech narsa topilmadi';
			empty.style.color = '#6b7280';
			gridElement.appendChild(empty);
			return;
		}
		list.forEach(lang => {
			gridElement.appendChild(createLanguageCard(lang));
		});
	}

	function createLanguageCard(lang) {
		const card = document.createElement('div');
		card.className = 'language-card';

		const header = document.createElement('div');
		header.className = 'lang-header';

		const left = document.createElement('div');
		left.className = 'lang-left';

		const icon = document.createElement('div');
		icon.className = 'lang-icon';
		icon.textContent = lang.icon || '💡';

		const titleWrap = document.createElement('div');
		const title = document.createElement('div');
		title.className = 'lang-title';
		title.textContent = lang.name;
		const subtitle = document.createElement('div');
		subtitle.className = 'lang-sub';
		subtitle.textContent = `${lang.year} • ${lang.creators.join(', ')}`;
		titleWrap.appendChild(title);
		titleWrap.appendChild(subtitle);

		left.appendChild(icon);
		left.appendChild(titleWrap);

		const actionsRight = document.createElement('div');
		const favBtn = document.createElement('button');
		favBtn.className = 'fav-btn';
		favBtn.innerHTML = isFavorite(lang.name) ? '★' : '☆';
		if (isFavorite(lang.name)) favBtn.classList.add('active');
		favBtn.title = 'Sevimlilarga qo\'shish';
		favBtn.addEventListener('click', (e) => {
			e.stopPropagation();
			toggleFavorite(lang.name);
			render();
		});

		actionsRight.appendChild(favBtn);

		header.appendChild(left);
		header.appendChild(actionsRight);

		const badges = document.createElement('div');
		badges.className = 'lang-badges';
		lang.paradigms.forEach(p => {
			const b = document.createElement('span');
			b.className = 'badge';
			b.textContent = humanizeParadigm(p);
			badges.appendChild(b);
		});
		const typing = document.createElement('span');
		typing.className = 'badge';
		typing.textContent = lang.typing;
		badges.appendChild(typing);

		const meta = document.createElement('div');
		meta.className = 'lang-meta';
		meta.innerHTML = `<span><i class="fas fa-globe"></i> ${lang.domain}</span><span><i class="fas fa-link"></i> ${new URL(lang.website).hostname}</span>`;

		const actions = document.createElement('div');
		actions.className = 'lang-actions';
		const detailsLink = document.createElement('a');
		detailsLink.className = 'details-btn';
		detailsLink.textContent = 'Batafsil';
		detailsLink.href = `language.html?lang=${encodeURIComponent(lang.name)}`;
		detailsLink.setAttribute('aria-label', `${lang.name} haqida batafsil`);
		actions.appendChild(detailsLink);

		card.appendChild(header);
		card.appendChild(badges);
		card.appendChild(meta);
		card.appendChild(actions);

		card.addEventListener('click', () => openLanguageModal(lang));
		return card;
	}

	function humanizeParadigm(key) {
		switch (key) {
			case 'object-oriented': return "Obyektga yo'naltirilgan";
			case 'functional': return 'Funktsional';
			case 'procedural': return 'Protsedurali';
			case 'multi-paradigm': return "Ko'p paradigmali";
			default: return key;
		}
	}

	// Modal
	const modalRoot = document.getElementById('languageModal');
	const modalCloseEls = modalRoot ? modalRoot.querySelectorAll('[data-close-modal]') : [];

	function openLanguageModal(lang) {
		if (!modalRoot) return;
		modalRoot.classList.add('open');
		modalRoot.setAttribute('aria-hidden', 'false');
		const icon = modalRoot.querySelector('#modalIcon');
		const title = modalRoot.querySelector('#modalTitle');
		const subtitle = modalRoot.querySelector('#modalSubtitle');
		const desc = modalRoot.querySelector('#modalDesc');
		const meta = modalRoot.querySelector('#modalMeta');
		const websiteBtn = modalRoot.querySelector('#modalWebsite');
		const moreBtn = modalRoot.querySelector('#modalMore');
		const favBtn = modalRoot.querySelector('#modalFavorite');

		if (icon) icon.textContent = lang.icon || '💡';
		if (title) title.textContent = lang.name;
		if (subtitle) subtitle.textContent = `${lang.year} • ${lang.creators.join(', ')}`;
		if (desc) desc.textContent = lang.description;
		if (meta) meta.innerHTML = `
			<span class="badge">${lang.typing}</span>
			${lang.paradigms.map(p => `<span class="badge">${humanizeParadigm(p)}</span>`).join(' ')}
		`;
		if (websiteBtn) websiteBtn.href = lang.website;
		if (moreBtn) moreBtn.href = `language.html?lang=${encodeURIComponent(lang.name)}`;
		if (favBtn) {
			const syncFavBtn = () => {
				favBtn.textContent = isFavorite(lang.name) ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo'shish";
			};
			syncFavBtn();
			favBtn.onclick = () => { toggleFavorite(lang.name); syncFavBtn(); render(); };
		}

		document.body.style.overflow = 'hidden';
	}

	function closeLanguageModal() {
		if (!modalRoot) return;
		modalRoot.classList.remove('open');
		modalRoot.setAttribute('aria-hidden', 'true');
		document.body.style.overflow = '';
	}

	modalCloseEls.forEach(el => el.addEventListener('click', closeLanguageModal));
	if (modalRoot) {
		modalRoot.addEventListener('click', (e) => {
			const target = e.target;
			if (target && target.hasAttribute && target.hasAttribute('data-close-modal')) {
				closeLanguageModal();
			}
		});
		document.addEventListener('keydown', (e) => {
			if (modalRoot.classList.contains('open') && e.key === 'Escape') closeLanguageModal();
		});
	}

	// Bind filters
	searchInput && searchInput.addEventListener('input', render);
	sortSelect && sortSelect.addEventListener('change', render);
	paradigmFilter && paradigmFilter.addEventListener('change', render);
	favoriteOnlyCheckbox && favoriteOnlyCheckbox.addEventListener('change', render);

	// Initial render
	render();
}

function getLanguageCatalog() {
	return [
		{
			name: 'Python',
			year: 1991,
			creators: ['Guido van Rossum'],
			paradigms: ['multi-paradigm', 'object-oriented', 'functional', 'procedural'],
			typing: 'Dinamik, kuchli',
			domain: 'Umumiy maqsad',
			website: 'https://www.python.org',
			icon: '🐍',
			description: 'Soddalik va o\'qiluvchanlikka urg\'u beruvchi yuqori darajali til. Ilmiy hisoblash, veb, avtomatlashtirish va sun\'iy intellektda juda mashhur.'
		},
		{
			name: 'JavaScript',
			year: 1995,
			creators: ['Brendan Eich'],
			paradigms: ['multi-paradigm', 'functional', 'object-oriented'],
			typing: 'Dinamik, zaif',
			domain: 'Veb (frontend/backend)',
			website: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
			icon: '🟨',
			description: 'Vebning asosi. Brauzerda va Node.js orqali serverda ishlaydi. Keng ekotizim va ramkalar mavjud.'
		},
		{
			name: 'Java',
			year: 1995,
			creators: ['James Gosling'],
			paradigms: ['object-oriented'],
			typing: 'Statik, kuchli',
			domain: 'Korporativ, Android',
			website: 'https://www.oracle.com/java/',
			icon: '☕',
			description: '“Bir marta yozing, ham everywhere ishlating” tamoyiliga asoslangan platformalararo til. Katta korporativ loyihalarda keng qo\'llanadi.'
		},
		{
			name: 'C',
			year: 1972,
			creators: ['Dennis Ritchie'],
			paradigms: ['procedural'],
			typing: 'Statik, kuchli',
			domain: 'Tizim dasturlash',
			website: 'https://en.cppreference.com/w/c',
			icon: '🔧',
			description: 'Ishlash samaradorligi yuqori, tizim komponentlari va o\'rnatilgan qurilmalar uchun asosiy til.'
		},
		{
			name: 'C++',
			year: 1985,
			creators: ['Bjarne Stroustrup'],
			paradigms: ['multi-paradigm', 'object-oriented', 'procedural'],
			typing: 'Statik, kuchli',
			domain: 'Tizim, o\'yinlar, yuqori unumdorlik',
			website: 'https://isocpp.org',
			icon: '➕',
			description: 'C tilining davomchisi, obyektga yo\'naltirilgan va boshqa paradigmalarni qo\'llaydi. Juda unumdor va moslashuvchan.'
		},
		{
			name: 'C#',
			year: 2000,
			creators: ['Anders Hejlsberg'],
			paradigms: ['multi-paradigm', 'object-oriented', 'functional'],
			typing: 'Statik, kuchli',
			domain: '.NET ekotizimi',
			website: 'https://learn.microsoft.com/dotnet/csharp/',
			icon: '#',
			description: '.NET platformasi uchun qulay, kuchli va zamonaviy til. Veb, desktop, mobil, o\'yin va IoT uchun ishlatiladi.'
		},
		{
			name: 'Go',
			year: 2009,
			creators: ['Robert Griesemer', 'Rob Pike', 'Ken Thompson'],
			paradigms: ['procedural'],
			typing: 'Statik, kuchli',
			domain: 'Server, tizim',
			website: 'https://go.dev',
			icon: '🐹',
			description: 'Google tomonidan yaratilgan soddaligi va gorutinalar bilan parallel ishlashi bilan mashhur bo\'lgan til.'
		},
		{
			name: 'Rust',
			year: 2010,
			creators: ['Graydon Hoare'],
			paradigms: ['multi-paradigm'],
			typing: 'Statik, kuchli (xotira xavfsiz)',
			domain: 'Tizim, xavfsizlik',
			website: 'https://www.rust-lang.org',
			icon: '🦀',
			description: 'Xotira xavfsizligi va unumdorlikni birlashtirgan zamonaviy til. C/C++ o\'rnini bosish maqsadida keng tarqalmoqda.'
		},
		{
			name: 'PHP',
			year: 1995,
			creators: ['Rasmus Lerdorf'],
			paradigms: ['multi-paradigm'],
			typing: 'Dinamik',
			domain: 'Veb backend',
			website: 'https://www.php.net',
			icon: '🐘',
			description: 'Veb server tomonida ko\'p ishlatiladigan til. CMS va an\'anaviy veb loyihalarda keng qo\'llanadi.'
		},
		{
			name: 'Swift',
			year: 2014,
			creators: ['Chris Lattner'],
			paradigms: ['multi-paradigm'],
			typing: 'Statik, kuchli',
			domain: 'iOS/macOS',
			website: 'https://www.swift.org',
			icon: '🕊️',
			description: 'Apple ekotizimi uchun xavfsiz va tez til. Zamonaviy sintaksis va kuchli vositalarga ega.'
		},
		{
			name: 'Kotlin',
			year: 2011,
			creators: ['JetBrains'],
			paradigms: ['multi-paradigm', 'object-oriented', 'functional'],
			typing: 'Statik, kuchli',
			domain: 'Android, backend',
			website: 'https://kotlinlang.org',
			icon: '🟪',
			description: 'Java bilan mos, qisqa va ifodali til. Android rivojlanishida tavsiya etiladi.'
		}
	];
}

function initializeCourses() {
	const grid = document.getElementById('coursesGrid');
	if (!grid) return;
	const levelSelect = document.getElementById('courseLevel');

	const courses = [
		{ title: 'Python Asoslari', level: "boshlang'ich", provider: 'freeCodeCamp', duration: '12 soat', tags: ['Python', 'Asoslar'], url: 'https://www.freecodecamp.org/' },
		{ title: 'JavaScript to\'liq kurs', level: "boshlang'ich", provider: 'Udemy', duration: '30+ soat', tags: ['JavaScript'], url: 'https://www.udemy.com/' },
		{ title: 'Algoritmlar va Ma\'lumot tuzilmalari', level: "o'rta", provider: 'Coursera', duration: '4 hafta', tags: ['Algoritmika'], url: 'https://www.coursera.org/' },
		{ title: 'Go bilan Backend', level: "o'rta", provider: 'Pluralsight', duration: '10 soat', tags: ['Go', 'Backend'], url: 'https://www.pluralsight.com/' },
		{ title: 'Rust: Xotira xavfsizligi', level: 'yuqori', provider: 'Udacity', duration: '6 hafta', tags: ['Rust', 'Tizim'], url: 'https://www.udacity.com/' },
		{ title: 'Kotlin bilan Android', level: "o'rta", provider: 'Google', duration: 'Self-paced', tags: ['Kotlin', 'Android'], url: 'https://developer.android.com/kotlin' }
	];

	function activeLevel() { return levelSelect?.value || 'all'; }

	function filtered() {
		const level = activeLevel();
		if (level === 'all') return courses;
		return courses.filter(c => c.level === level);
	}

	function renderCourses() {
		grid.innerHTML = '';
		const list = filtered();
		if (list.length === 0) {
			const empty = document.createElement('div');
			empty.textContent = 'Kurslar topilmadi';
			empty.style.color = '#6b7280';
			grid.appendChild(empty);
			return;
		}
		list.forEach(c => grid.appendChild(createCourseCard(c)));
	}

	function createCourseCard(c) {
		const card = document.createElement('div');
		card.className = 'course-card';
		const title = document.createElement('div');
		title.className = 'course-title';
		title.textContent = c.title;
		const meta = document.createElement('div');
		meta.className = 'course-meta';
		meta.innerHTML = `<span><i class="fas fa-signal"></i> ${c.level}</span><span><i class="fas fa-user-graduate"></i> ${c.provider}</span><span><i class="fas fa-clock"></i> ${c.duration}</span>`;
		const tags = document.createElement('div');
		c.tags.forEach(t => {
			const span = document.createElement('span');
			span.className = 'tag';
			span.textContent = t;
			tags.appendChild(span);
		});
		const actions = document.createElement('div');
		actions.className = 'course-actions';
		const link = document.createElement('a');
		link.href = c.url;
		link.target = '_blank';
		link.rel = 'noopener';
		link.className = 'service-link';
		link.innerHTML = `Ko'rish <i class="fas fa-arrow-right"></i>`;
		actions.appendChild(link);

		card.appendChild(title);
		card.appendChild(meta);
		card.appendChild(tags);
		card.appendChild(actions);
		return card;
	}

	levelSelect && levelSelect.addEventListener('change', renderCourses);
	renderCourses();
}

// =============================
// Theme (Dark/Light) with persistence
// =============================
function initializeTheme() {
	const storageKey = 'site_theme';
	const btn = document.getElementById('themeToggle');
	const saved = localStorage.getItem(storageKey);
	if (saved === 'dark') document.body.classList.add('dark');
	syncButton();
	if (btn) {
		btn.addEventListener('click', () => {
			document.body.classList.toggle('dark');
			const mode = document.body.classList.contains('dark') ? 'dark' : 'light';
			localStorage.setItem(storageKey, mode);
			syncButton();
		});
	}
	function syncButton() {
		if (!btn) return;
		const isDark = document.body.classList.contains('dark');
		btn.textContent = isDark ? '☀️' : '🌙';
		btn.setAttribute('aria-label', isDark ? 'Light mode' : 'Dark mode');
	}
}

// =============================
// Accent Theme switcher (CSS class on <body>)
// =============================
function initializeAccentTheme() {
    const storageKey = 'site_accent_theme';
    const select = document.getElementById('accentSwitcher');
    const classes = ['theme-emerald','theme-rose','theme-amber','theme-purple'];
    function apply(theme) {
        // clear existing theme classes
        classes.forEach(c => document.body.classList.remove(c));
        if (theme === 'emerald') document.body.classList.add('theme-emerald');
        else if (theme === 'rose') document.body.classList.add('theme-rose');
        else if (theme === 'amber') document.body.classList.add('theme-amber');
        else if (theme === 'purple') document.body.classList.add('theme-purple');
    }
    const saved = localStorage.getItem(storageKey) || 'default';
    apply(saved);
    if (select) {
        select.value = saved;
        select.addEventListener('change', () => {
            const val = select.value;
            localStorage.setItem(storageKey, val);
            apply(val);
        });
    }
}

// =============================
// i18n (UZ/RU/EN) — minimal demo
// =============================
function initializeI18n() {
	const storageKey = 'site_lang';
	const select = document.getElementById('langSwitcher');
	const dict = {
		uz: {
			projects_title: 'Loyihalar',
			courses_title: 'Kurslar',
			blog_title: 'Blog'
		},
		ru: {
			projects_title: 'Проекты',
			courses_title: 'Курсы',
			blog_title: 'Блог'
		},
		en: {
			projects_title: 'Projects',
			courses_title: 'Courses',
			blog_title: 'Blog'
		}
	};
	const saved = localStorage.getItem(storageKey) || 'uz';
	applyLang(saved);
	if (select) {
		select.value = saved;
		select.addEventListener('change', () => {
			const lang = select.value;
			localStorage.setItem(storageKey, lang);
			applyLang(lang);
		});
	}
	function applyLang(lang) {
		const translations = dict[lang] || dict.uz;
		document.querySelectorAll('[data-i18n]').forEach(el => {
			const key = el.getAttribute('data-i18n');
			if (translations[key]) el.textContent = translations[key];
		});
	}
}

// =============================
// Projects section (static demo data)
// =============================
function initializeProjects() {
	const grid = document.getElementById('projectsGrid');
	if (!grid) return;
	const projects = [
		{ title: 'Portfolio Vebsayt', desc: 'Shaxsiy portfolio va blog platformasi.', tags: ['HTML', 'CSS', 'JS'], url: '#' },
		{ title: 'REST API', desc: 'Node.js bilan qurilgan API xizmati.', tags: ['Node.js', 'Express'], url: '#' },
		{ title: 'Telegram Bot', desc: 'Kichik avtomatlashtirish vazifalari uchun bot.', tags: ['Python', 'Aiogram'], url: '#' }
	];
	grid.innerHTML = '';
	projects.forEach(p => grid.appendChild(createProjectCard(p)));
	function createProjectCard(p) {
		const card = document.createElement('div');
		card.className = 'project-card';
		const title = document.createElement('div');
		title.className = 'project-title';
		title.textContent = p.title;
		const desc = document.createElement('div');
		desc.className = 'project-desc';
		desc.textContent = p.desc;
		const tags = document.createElement('div');
		tags.className = 'project-tags';
		(p.tags || []).forEach(t => { const s = document.createElement('span'); s.className = 'tag'; s.textContent = t; tags.appendChild(s); });
		const link = document.createElement('a');
		link.href = p.url;
		link.className = 'service-link';
		link.innerHTML = `Ko'rish <i class="fas fa-arrow-right"></i>`;
		card.appendChild(title);
		card.appendChild(desc);
		card.appendChild(tags);
		card.appendChild(link);
		return card;
	}
}

// =============================
// Blog section (static demo data)
// =============================
function initializeBlog() {
	const list = document.getElementById('blogList');
	if (!list) return;
	const posts = [
		{ title: '2025-yilda o‘rganish kerak bo‘lgan texnologiyalar', date: '2025-01-05', read: '5 min', excerpt: 'Qaysi yo‘nalishlar dolzarb va nima uchun.' },
		{ title: 'Frontend vs Backend', date: '2024-11-20', read: '6 min', excerpt: 'Ikkala yo‘nalishning farqlari va hamkorligi.' },
		{ title: 'Algoritmlar uchun boshlang‘ich yo‘l xaritasi', date: '2024-09-10', read: '7 min', excerpt: 'Murakkablik, DS va amaliy mashqlar.' }
	];
	list.innerHTML = '';
	posts.forEach(p => list.appendChild(createBlogCard(p)));
	function createBlogCard(p) {
		const card = document.createElement('article');
		card.className = 'blog-card';
		const title = document.createElement('div');
		title.className = 'blog-title';
		title.textContent = p.title;
		const meta = document.createElement('div');
		meta.className = 'blog-meta';
		meta.textContent = `${p.date} • ${p.read}`;
		const excerpt = document.createElement('p');
		excerpt.textContent = p.excerpt;
		card.appendChild(title);
		card.appendChild(meta);
		card.appendChild(excerpt);
		return card;
	}
}

// =============================
// Simple Auth with localStorage
// =============================
function initializeAuth() {
    const userKey = 'portfolio_user';
    const sessionKey = 'portfolio_session';
    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');
    const logoutBtn = document.getElementById('logoutBtn');
    const authStatus = document.getElementById('authStatus');

    function getUser() {
        try { const raw = localStorage.getItem(userKey); return raw ? JSON.parse(raw) : null; } catch { return null; }
    }
    function setUser(user) {
        localStorage.setItem(userKey, JSON.stringify(user));
    }
    function isLoggedIn() {
        return localStorage.getItem(sessionKey) === '1';
    }
    function setLoggedIn(flag) {
        if (flag) localStorage.setItem(sessionKey, '1'); else localStorage.removeItem(sessionKey);
        syncStatus();
    }
    function syncStatus() {
        if (!authStatus) return;
        const u = getUser();
        authStatus.textContent = isLoggedIn() && u ? `Kirdingiz: ${u.name} (${u.email})` : 'Tizimga kirmagansiz';
        if (logoutBtn) logoutBtn.style.display = isLoggedIn() ? 'inline-block' : 'none';
    }

    registerForm && registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('regName').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const password = document.getElementById('regPassword').value;
        if (!name || !email || !password) { alert('Iltimos, barcha maydonlarni to\'ldiring'); return; }
        setUser({ name, email, password });
        alert('Ro\'yxatdan o\'tish muvaffaqiyatli. Endi kirishingiz mumkin.');
        registerForm.reset();
        syncStatus();
    });

    loginForm && loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value.trim();
        const password = document.getElementById('loginPassword').value;
        const u = getUser();
        if (!u || u.email !== email || u.password !== password) { alert('Noto\'g\'ri email yoki parol'); return; }
        setLoggedIn(true);
        loginForm.reset();
    });

    logoutBtn && logoutBtn.addEventListener('click', () => {
        setLoggedIn(false);
    });

    syncStatus();
}

// =============================
// Profile (avatar + socials) with localStorage
// =============================
function initializeProfile() {
    const profileKey = 'portfolio_profile';
    const form = document.getElementById('profileForm');
    const linksBox = document.getElementById('profileLinks');
    const avatarInput = document.getElementById('avatarInput');
    const avatarImage = document.getElementById('avatarImage');
    const heroSocials = document.getElementById('heroSocials');

    function getProfile() {
        try { const raw = localStorage.getItem(profileKey); return raw ? JSON.parse(raw) : null; } catch { return null; }
    }
    function setProfile(p) {
        localStorage.setItem(profileKey, JSON.stringify(p));
    }
    function ensureDefaults() {
        const existing = getProfile();
        if (existing) return;
        setProfile({
            name: 'Ixlosbek Muxtorov',
            role: 'Frontend Dasturchi',
            school: 'IT Park',
            bio: '',
            telegram: 'http://t.me/ixlosbekmuxtorov',
            instagram: 'https://www.instagram.com/_muxtorov._.o1?igsh=Y3BzZDc0azF4em1v',
            github: 'https://github.com/ixlosbek2011/My_Portfolio.git',
            avatar: ''
        });
    }
    function render() {
        const p = getProfile();
        if (!p) return;
        document.getElementById('profName').value = p.name || '';
        document.getElementById('profRole').value = p.role || '';
        document.getElementById('profSchool').value = p.school || '';
        document.getElementById('profBio').value = p.bio || '';
        document.getElementById('profTelegram').value = p.telegram || '';
        document.getElementById('profInstagram').value = p.instagram || '';
        document.getElementById('profGithub').value = p.github || '';
        if (avatarImage) avatarImage.src = p.avatar || '';
        renderLinks(p);
        wireFooterLinksFromProfile();
        syncHeroFromProfile(p);
        renderHeroSocials(p);
    }
    function renderLinks(p) {
        if (!linksBox) return;
        linksBox.innerHTML = '';
        const entries = [
            p.telegram && { href: p.telegram, label: 'Telegram', icon:'<i class="fab fa-telegram"></i>' },
            p.instagram && { href: p.instagram, label: 'Instagram', icon:'<i class="fab fa-instagram"></i>' },
            p.github && { href: p.github, label: 'GitHub', icon:'<i class="fab fa-github"></i>' }
        ].filter(Boolean);
        entries.forEach(e => {
            const a = document.createElement('a');
            a.href = e.href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = e.label;
            a.innerHTML = `${e.icon || ''} ${e.label}`;
            linksBox.appendChild(a);
        });
    }
    function renderHeroSocials(p) {
        if (!heroSocials) return;
        heroSocials.innerHTML = '';
        const entries = [
            p.telegram && { href: p.telegram, label: 'Telegram', icon:'<i class="fab fa-telegram"></i>' },
            p.instagram && { href: p.instagram, label: 'Instagram', icon:'<i class="fab fa-instagram"></i>' },
            p.github && { href: p.github, label: 'GitHub', icon:'<i class="fab fa-github"></i>' }
        ].filter(Boolean);
        entries.forEach(e => {
            const a = document.createElement('a');
            a.href = e.href; a.target = '_blank'; a.rel = 'noopener'; a.innerHTML = `${e.icon} ${e.label}`;
            heroSocials.appendChild(a);
        });
    }
    function syncHeroFromProfile(p) {
        const heroTitle = document.querySelector('.hero-title');
        const heroDesc = document.querySelector('.hero-description');
        if (p?.name && heroTitle) heroTitle.textContent = `Salom! Men — ${p.name}`;
        if (p?.role && heroDesc) heroDesc.textContent = `${p.role}. IT Parkda o'qiyman.`;
    }

    form && form.addEventListener('submit', (e) => {
        e.preventDefault();
        const p = {
            name: document.getElementById('profName').value.trim(),
            role: document.getElementById('profRole').value.trim(),
            school: document.getElementById('profSchool').value.trim(),
            bio: document.getElementById('profBio').value.trim(),
            telegram: document.getElementById('profTelegram').value.trim(),
            instagram: document.getElementById('profInstagram').value.trim(),
            github: document.getElementById('profGithub').value.trim(),
            avatar: (getProfile() || {}).avatar || ''
        };
        setProfile(p);
        render();
        alert('Profil saqlandi');
    });

    avatarInput && avatarInput.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = function() {
            const p = getProfile() || {};
            p.avatar = String(reader.result);
            setProfile(p);
            render();
        };
        reader.readAsDataURL(file);
    });

    ensureDefaults();
    render();
}

// =============================
// News CRUD with localStorage
// =============================
function initializeNews() {
    const key = 'portfolio_news';
    const listEl = document.getElementById('newsList');
    const addBtn = document.getElementById('addNewsBtn');
    const titleEl = document.getElementById('newsTitle');
    const textEl = document.getElementById('newsText');

    function load() {
        try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : []; } catch { return []; }
    }
    function save(arr) {
        localStorage.setItem(key, JSON.stringify(arr));
    }
    function render() {
        if (!listEl) return;
        const items = load();
        listEl.innerHTML = '';
        items.forEach((it, idx) => listEl.appendChild(renderItem(it, idx)));
    }
    function renderItem(it, idx) {
        const row = document.createElement('div');
        row.className = 'news-item';
        const left = document.createElement('div');
        const h = document.createElement('h4'); h.textContent = it.title;
        const p = document.createElement('p'); p.textContent = it.text;
        left.appendChild(h); left.appendChild(p);
        const right = document.createElement('div'); right.className = 'news-actions-row';
        const edit = document.createElement('button'); edit.className = 'news-btn'; edit.textContent = 'Tahrirlash';
        const del = document.createElement('button'); del.className = 'news-btn'; del.textContent = 'O\'chirish';
        edit.onclick = () => {
            const title = prompt('Sarlavha', it.title) || it.title;
            const text = prompt('Matn', it.text) || it.text;
            const arr = load(); arr[idx] = { title, text }; save(arr); render();
        };
        del.onclick = () => { const arr = load(); arr.splice(idx,1); save(arr); render(); };
        right.appendChild(edit); right.appendChild(del);
        row.appendChild(left); row.appendChild(right);
        return row;
    }
    addBtn && addBtn.addEventListener('click', () => {
        const title = (titleEl.value || '').trim();
        const text = (textEl.value || '').trim();
        if (!title || !text) { alert('Sarlavha va matn kiriting'); return; }
        const arr = load(); arr.unshift({ title, text }); save(arr);
        titleEl.value = ''; textEl.value = '';
        render();
    });
    render();
}

// =============================
// Footer links wiring
// =============================
function wireFooterLinksFromProfile() {
    const p = (() => { try { return JSON.parse(localStorage.getItem('portfolio_profile') || 'null'); } catch { return null; } })();
    const tg = document.getElementById('footerTelegram');
    const ig = document.getElementById('footerInstagram');
    const lk = document.getElementById('footerLink');
    const htg = document.getElementById('headerTelegram');
    const hig = document.getElementById('headerInstagram');
    const hgh = document.getElementById('headerGithub');
    if (tg) { tg.href = p?.telegram || '#'; tg.target = tg.href !== '#' ? '_blank' : ''; tg.rel = tg.href !== '#' ? 'noopener' : ''; }
    if (ig) { ig.href = p?.instagram || '#'; ig.target = ig.href !== '#' ? '_blank' : ''; ig.rel = ig.href !== '#' ? 'noopener' : ''; }
    if (lk) { lk.href = p?.github || '#'; lk.target = lk.href !== '#' ? '_blank' : ''; lk.rel = lk.href !== '#' ? 'noopener' : ''; }
    if (htg) { htg.href = p?.telegram || '#'; htg.target = htg.href !== '#' ? '_blank' : ''; htg.rel = htg.href !== '#' ? 'noopener' : ''; }
    if (hig) { hig.href = p?.instagram || '#'; hig.target = hig.href !== '#' ? '_blank' : ''; hig.rel = hig.href !== '#' ? 'noopener' : ''; }
    if (hgh) { hgh.href = p?.github || '#'; hgh.target = hgh.href !== '#' ? '_blank' : ''; hgh.rel = hgh.href !== '#' ? 'noopener' : ''; }
}
