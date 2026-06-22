document.addEventListener("DOMContentLoaded", function () {
    const headerHTML = `
    <header class="navbar">
        <a href="index.html" class="logo-container">
            <div class="logo-frame"><img src="logo-removebg-preview.png" alt="Logo" class="nav-logo"></div>
            <div class="brand-text-wrapper">
                <span class="brand-main">BHEDA</span>
                <span class="brand-sub">GLOBAL GROUP</span>
            </div>
        </a>
        <nav>
            <ul class="nav-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About Us</a></li>
                <li><a href="founders.html">Founders</a></li>
                <li><a href="companies.html">Our Companies</a></li>
                <li><a href="products.html">Products</a></li>
                <li><a href="process.html">Trade Process</a></li>
                <li><a href="presence.html">Global Presence</a></li>
                <li><a href="certifications.html">Certifications</a></li>
                <li><a href="gallery.html">Gallery</a></li>
                <li><a href="blog.html">Blog</a></li>
                <li><a href="contact.html">Contact Us</a></li>
            </ul>
        </nav>
    </header>
    `;

    const footerHTML = `
    <footer>
        <div class="container footer-content text-center">
            <h3>BHEDA GLOBAL GROUP</h3>
            <p class="footer-tagline">“Connecting Markets. Creating Opportunities. Delivering Excellence.”</p>
            <div class="footer-divider"></div>
            <p class="copy-text">&copy; 2026 Bheda Global Group. All Rights Reserved.</p>
        </div>
    </footer>
    <a href="https://wa.me/+917600969366?text=Hello!%20I%20am%20interested%20in%20Bheda%20Global%20Group%20Products." 
       class="whatsapp-float" 
       target="_blank" 
       rel="noopener noreferrer"
       title="Chat on WhatsApp">
        <i class="fa-brands fa-whatsapp my-whatsapp-icon"></i>
    </a>
    `;

    if (document.getElementById("common-header")) {
        document.getElementById("common-header").innerHTML = headerHTML;
    }
    if (document.getElementById("common-footer")) {
        document.getElementById("common-footer").innerHTML = footerHTML;
    }

    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    const allNavLinks = document.querySelectorAll(".nav-links a");

    allNavLinks.forEach(link => {
        const linkPath = link.getAttribute("href");
        if (linkPath === currentPath) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
});