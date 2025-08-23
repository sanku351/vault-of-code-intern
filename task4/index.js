const portfolioData = [
    {
        id: 1,
        title: "Viral TikTok Campaign",
        category: "short-form",
        description: "High-energy short-form content that generated 2M+ views and increased brand awareness by 300%.",
        thumbnail: "🎬"
    },
    {
        id: 2,
        title: "Instagram Reels Series",
        category: "short-form",
        description: "Creative Instagram Reels showcasing product features with dynamic transitions and trending audio.",
        thumbnail: "📱"
    },
    {
        id: 3,
        title: "Brand Documentary",
        category: "long-form",
        description: "Comprehensive brand story documentary featuring interviews, behind-the-scenes footage, and compelling narrative.",
        thumbnail: "🎥"
    },
    {
        id: 4,
        title: "Product Launch Video",
        category: "long-form",
        description: "Professional product launch video with cinematic quality and detailed feature demonstrations.",
        thumbnail: "🚀"
    },
    {
        id: 5,
        title: "Gaming Montage",
        category: "gaming",
        description: "Epic gaming highlights with synchronized music, dynamic effects, and professional color grading.",
        thumbnail: "🎮"
    },
    {
        id: 6,
        title: "Esports Tournament Recap",
        category: "gaming",
        description: "High-intensity tournament highlights with dramatic slow-motion sequences and team celebrations.",
        thumbnail: "🏆"
    },
    {
        id: 7,
        title: "Football Skills Compilation",
        category: "football",
        description: "Stunning football skills showcase with smooth transitions and motivational soundtrack.",
        thumbnail: "⚽"
    },
    {
        id: 8,
        title: "Match Highlights Reel",
        category: "football",
        description: "Professional match highlights with multiple camera angles and expert commentary integration.",
        thumbnail: "🏟️"
    },
    {
        id: 9,
        title: "Fashion Brand Commercial",
        category: "ecommerce",
        description: "Luxury fashion commercial with elegant transitions and lifestyle-focused storytelling.",
        thumbnail: "👗"
    },
    {
        id: 10,
        title: "Tech Product Demo",
        category: "ecommerce",
        description: "Clean and modern product demonstration highlighting key features and user benefits.",
        thumbnail: "📱"
    },
    {
        id: 11,
        title: "Travel Documentary",
        category: "documentary",
        description: "Immersive travel documentary capturing local culture, landscapes, and authentic experiences.",
        thumbnail: "🌍"
    },
    {
        id: 12,
        title: "Corporate Story",
        category: "documentary",
        description: "Professional corporate documentary showcasing company values, team culture, and success stories.",
        thumbnail: "🏢"
    },
    {
        id: 13,
        title: "Cinematic Color Grade",
        category: "color-grading",
        description: "Professional color grading transformation creating cinematic mood and visual consistency.",
        thumbnail: "🎨"
    },
    {
        id: 14,
        title: "Vintage Film Look",
        category: "color-grading",
        description: "Artistic color grading achieving authentic vintage film aesthetic with warm tones.",
        thumbnail: "📽️"
    },
    {
        id: 15,
        title: "Anime Music Video",
        category: "anime",
        description: "Dynamic anime music video with synchronized editing and vibrant visual effects.",
        thumbnail: "🌸"
    },
    {
        id: 16,
        title: "Character Showcase",
        category: "anime",
        description: "Artistic character showcase video with smooth transitions and atmospheric music.",
        thumbnail: "⚡"
    },
    {
        id: 17,
        title: "Brand Commercial",
        category: "ads",
        description: "Compelling brand commercial with strong call-to-action and memorable visual storytelling.",
        thumbnail: "📺"
    },
    {
        id: 18,
        title: "Social Media Ad Campaign",
        category: "ads",
        description: "Multi-platform ad campaign optimized for different social media channels and audiences.",
        thumbnail: "📢"
    }
]

const portfolioGrid = document.getElementById('portfolioGrid');
const filterButtons = document.querySelectorAll('.filter-btn');
const modal = document.getElementById('videoModal');
const modalTitle = document.getElementById('modalTitle');
const modalDescription = document.getElementById('modalDescription');
const modalCategory = document.getElementById('modalCategory');
const closeModal = document.querySelector('.close-modal');

// Generate portfolio items
function generatePortfolioItems() {
    portfolioGrid.innerHTML = '';
    portfolioData.forEach(item => {
        const portfolioItem = document.createElement('div');
        portfolioItem.className = 'portfolio-item';
        portfolioItem.setAttribute('data-category', item.category);

        portfolioItem.innerHTML = `
                    <div class="video-thumbnail" onclick="openModal(${item.id})">
                        <div class="play-button">
                            <i class="fas fa-play"></i>
                        </div>
                        <div style="position: absolute; top: 20px; left: 20px; font-size: 3rem; opacity: 0.3;">
                            ${item.thumbnail}
                        </div>
                    </div>
                    <div class="video-info">
                        <div class="video-category">${getCategoryName(item.category)}</div>
                        <h3 class="video-title">${item.title}</h3>
                        <p class="video-description">${item.description}</p>
                    </div>
                `;

        portfolioGrid.appendChild(portfolioItem);
    });
}

// Get category display name
function getCategoryName(category) {
    const categoryNames = {
        'short-form': 'Short-Form',
        'long-form': 'Long-Form',
        'gaming': 'Gaming',
        'football': 'Football',
        'ecommerce': 'eCommerce',
        'documentary': 'Documentary',
        'color-grading': 'Color Grading',
        'anime': 'Anime',
        'ads': 'Advertisements'
    };
    return categoryNames[category] || category;
}

// Filter functionality
function filterPortfolio(category) {
    const items = document.querySelectorAll('.portfolio-item');

    items.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    });
}

// Filter button event listeners
filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        // Filter portfolio
        filterPortfolio(button.getAttribute('data-filter'));
    });
});

// Open modal
function openModal(itemId) {
    const item = portfolioData.find(p => p.id === itemId);
    if (item) {
        modalTitle.textContent = item.title;
        modalDescription.textContent = item.description;
        modalCategory.textContent = getCategoryName(item.category);
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }
}

// Close modal
function closeModalFunction() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

closeModal.addEventListener('click', closeModalFunction);
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModalFunction();
    }
});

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

// Initialize portfolio
generatePortfolioItems();

// Add scroll effect to header
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    }
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});