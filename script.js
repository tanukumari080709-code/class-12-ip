// Mobile Menu Toggle
const menuBtn = document.querySelector('.mobile-menuBtn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Search Functionality Mockup
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const searchBtn = document.getElementById('searchBtn');

// Mock data based on the site content
const topics = [
    { name: 'Introduction to Pandas', link: '#notes' },
    { name: 'Pandas Series', link: '#notes' },
    { name: 'DataFrames', link: '#notes' },
    { name: 'Data Visualization Matplotlib', link: '#notes' },
    { name: 'Aggregate Functions SQL', link: '#notes' },
    { name: 'GROUP BY and Joins SQL', link: '#notes' },
    { name: 'Network Topologies', link: '#notes' },
    { name: 'Network Devices', link: '#notes' },
    { name: 'Digital Footprints', link: '#notes' },
    { name: 'Cyber Laws IT Act', link: '#notes' },
    { name: 'E-waste', link: '#notes' },
    { name: 'Student Management System Project', link: '#projects' },
    { name: 'E-Waste Awareness Project', link: '#projects' }
];

function performSearch() {
    const query = searchInput.value.toLowerCase().trim();
    searchResults.innerHTML = '';
    
    if (query.length === 0) {
        searchResults.classList.add('hidden');
        return;
    }

    const filtered = topics.filter(t => t.name.toLowerCase().includes(query));

    if (filtered.length > 0) {
        filtered.forEach(item => {
            const div = document.createElement('div');
            div.textContent = item.name;
            div.addEventListener('click', () => {
                window.location.href = item.link;
                searchResults.classList.add('hidden');
                searchInput.value = item.name;
            });
            searchResults.appendChild(div);
        });
        searchResults.classList.remove('hidden');
    } else {
        const div = document.createElement('div');
        div.textContent = 'No topics found.';
        searchResults.appendChild(div);
        searchResults.classList.remove('hidden');
    }
}

searchInput.addEventListener('input', performSearch);
searchBtn.addEventListener('click', performSearch);

// Hide search results when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
        searchResults.classList.add('hidden');
    }
});

// Theme Selector Logic
const themeSelect = document.getElementById('themeSelect');

// Load saved theme from localStorage
const savedTheme = localStorage.getItem('class12_ip_theme') || 'blue';
document.documentElement.setAttribute('data-theme', savedTheme);
themeSelect.value = savedTheme;

// Handle Theme Change
themeSelect.addEventListener('change', (e) => {
    const newTheme = e.target.value;
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('class12_ip_theme', newTheme);
});
