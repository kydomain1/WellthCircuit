// WellthCircuit Blog - Search Page JavaScript

// Blog articles data (same as main.js)
const articles = [
    {
        id: 1,
        title: "10 Must-Have Sustainable Fashion Pieces for Spring 2025",
        category: "Fashion & Accessories",
        excerpt: "Discover the latest eco-friendly fashion trends that combine style with sustainability. From organic cotton basics to upcycled designer pieces.",
        date: "January 15, 2025",
        image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=600&fit=crop",
        link: "articles/sustainable-fashion-2025.html"
    },
    {
        id: 2,
        title: "Ultimate Guide to Luxury Skincare Routines That Actually Work",
        category: "Health & Beauty",
        excerpt: "Expert-tested skincare products and routines for glowing, healthy skin. Learn which premium brands deliver real results.",
        date: "March 8, 2025",
        image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&h=600&fit=crop",
        link: "articles/luxury-skincare-guide.html"
    },
    {
        id: 3,
        title: "Transform Your Garden: Top 15 Plants for Small Spaces",
        category: "Home & Garden",
        excerpt: "Create your urban oasis with these space-saving plant recommendations. Perfect for balconies, patios, and small yards.",
        date: "April 22, 2025",
        image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&h=600&fit=crop",
        link: "articles/small-space-gardening.html"
    },
    {
        id: 4,
        title: "Best Boutique Hotels Around the World for 2025",
        category: "Travel & Accommodation",
        excerpt: "Explore handpicked boutique hotels offering unique experiences, stunning design, and exceptional service across the globe.",
        date: "June 10, 2025",
        image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
        link: "articles/boutique-hotels-2025.html"
    },
    {
        id: 5,
        title: "Smart Investment Strategies for Beginners in 2025",
        category: "Finance & Insurance",
        excerpt: "Navigate the financial world with confidence. Learn proven investment strategies and insurance options to secure your future.",
        date: "August 5, 2025",
        image: "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800&h=600&fit=crop",
        link: "articles/investment-strategies.html"
    }
];

// Get search query from URL
function getSearchQuery() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('q') || '';
}

// Perform search
function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (searchTerm === '') {
        document.getElementById('searchInfo').innerHTML = '<p>Enter keywords to search our articles</p>';
        document.getElementById('searchResults').innerHTML = '';
        document.getElementById('noResults').style.display = 'none';
        return;
    }

    // Update URL with search query
    const url = new URL(window.location);
    url.searchParams.set('q', searchTerm);
    window.history.pushState({}, '', url);

    // Filter articles
    const results = articles.filter(article => 
        article.title.toLowerCase().includes(searchTerm) ||
        article.excerpt.toLowerCase().includes(searchTerm) ||
        article.category.toLowerCase().includes(searchTerm)
    );

    displayResults(results, searchTerm);
}

// Display search results
function displayResults(results, searchTerm) {
    const searchResults = document.getElementById('searchResults');
    const searchInfo = document.getElementById('searchInfo');
    const noResults = document.getElementById('noResults');

    if (results.length === 0) {
        searchInfo.style.display = 'none';
        searchResults.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';
    searchInfo.innerHTML = `<p>Found <strong>${results.length}</strong> ${results.length === 1 ? 'result' : 'results'} for "<strong>${searchTerm}</strong>"</p>`;

    searchResults.innerHTML = results.map(article => `
        <article class="blog-card">
            <img src="${article.image}" alt="${article.title}" class="blog-card-image" loading="lazy">
            <div class="blog-card-content">
                <span class="blog-category">${article.category}</span>
                <h3>${highlightText(article.title, searchTerm)}</h3>
                <p>${highlightText(article.excerpt, searchTerm)}</p>
                <div class="blog-meta">
                    <span>${article.date}</span>
                    <span>5 min read</span>
                </div>
                <a href="${article.link}" class="read-more">Read More →</a>
            </div>
        </article>
    `).join('');

    // Add animation to cards
    animateCards();
}

// Highlight search terms in text
function highlightText(text, searchTerm) {
    if (!searchTerm) return text;
    
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<mark style="background: var(--accent-peach); padding: 0.1rem 0.3rem; border-radius: 3px;">$1</mark>');
}

// Animate cards on scroll
function animateCards() {
    const cards = document.querySelectorAll('.blog-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 100);
            }
        });
    }, {
        threshold: 0.1
    });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px)';
        observer.observe(card);
    });
}

// Toggle mobile menu
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
}

// Handle Enter key in search input
document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('searchInput');
    
    // Get search query from URL on page load
    const initialQuery = getSearchQuery();
    if (initialQuery) {
        searchInput.value = initialQuery;
        performSearch();
    }

    // Handle Enter key
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
});

