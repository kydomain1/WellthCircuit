// WellthCircuit Blog - Main JavaScript

// Blog articles data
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

let currentPage = 1;
const articlesPerPage = 6;
let filteredArticles = [...articles];

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    displayArticles();
    setupPagination();
});

// Display articles
function displayArticles() {
    const blogGrid = document.getElementById('blogGrid');
    const startIndex = (currentPage - 1) * articlesPerPage;
    const endIndex = startIndex + articlesPerPage;
    const articlesToShow = filteredArticles.slice(startIndex, endIndex);

    if (articlesToShow.length === 0) {
        blogGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; padding: 3rem;">No articles found.</p>';
        return;
    }

    blogGrid.innerHTML = articlesToShow.map(article => `
        <article class="blog-card">
            <img src="${article.image}" alt="${article.title}" class="blog-card-image" loading="lazy">
            <div class="blog-card-content">
                <span class="blog-category">${article.category}</span>
                <h3>${article.title}</h3>
                <p>${article.excerpt}</p>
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

// Setup pagination
function setupPagination() {
    const paginationContainer = document.getElementById('pagination');
    const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);

    if (totalPages <= 1) {
        paginationContainer.innerHTML = '';
        return;
    }

    let paginationHTML = `
        <button onclick="changePage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>← Previous</button>
    `;

    for (let i = 1; i <= totalPages; i++) {
        paginationHTML += `
            <button onclick="changePage(${i})" class="${i === currentPage ? 'active' : ''}">${i}</button>
        `;
    }

    paginationHTML += `
        <button onclick="changePage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>Next →</button>
    `;

    paginationContainer.innerHTML = paginationHTML;
}

// Change page
function changePage(page) {
    const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);
    if (page < 1 || page > totalPages) return;
    
    currentPage = page;
    displayArticles();
    setupPagination();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Filter by category
function filterCategory(category) {
    // Update active button
    const buttons = document.querySelectorAll('.category-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Filter articles
    if (category === 'all') {
        filteredArticles = [...articles];
    } else {
        filteredArticles = articles.filter(article => article.category === category);
    }

    currentPage = 1;
    displayArticles();
    setupPagination();
}

// Go to search page
function goToSearch() {
    const searchTerm = document.getElementById('searchInput').value.trim();
    if (searchTerm) {
        window.location.href = `search.html?q=${encodeURIComponent(searchTerm)}`;
    }
}

// Handle Enter key in search
function handleSearchEnter(event) {
    if (event.key === 'Enter') {
        goToSearch();
    }
}

// Toggle mobile menu
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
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

// Smooth scroll for anchor links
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

// Back to Top Button
const backToTopButton = document.getElementById('backToTop');

if (backToTopButton) {
    // Show/hide button based on scroll position
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    });

    // Scroll to top when clicked
    backToTopButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

