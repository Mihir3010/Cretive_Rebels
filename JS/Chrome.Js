(function () {

    const path = location.pathname.toLowerCase();

    const isActive = (page) => {
        return path.endsWith(page.toLowerCase());
    };

    const nav = `
    <div class="scroll-progress" aria-hidden="true"></div>
    <div class="loader" aria-hidden="true">
        <div class="loader-ring"></div>
    </div>

    <header class="nav" role="banner">
        <div class="container">

            <a href="Index.html" class="brand" aria-label="Creative Rebels Home">
                <span class="brand-mark">CR</span>
                <span class="brand-name">Creative <span>Rebels</span></span>
            </a>

            <nav aria-label="Primary Navigation">
                <ul class="nav-links">

                    <li>
                        <a href="Index.html" class="${isActive('Index.html') ? 'active' : ''}">
                            Home
                        </a>
                    </li>

                    <li>
                        <a href="About.Html" class="${isActive('About.Html') ? 'active' : ''}">
                            About
                        </a>
                    </li>

                    <li>
                        <a href="Services.Html" class="${isActive('Services.Html') ? 'active' : ''}">
                            Services
                        </a>
                    </li>

                    <li>
                        <a href="Contact-Us.Html" class="${isActive('Contact-Us.Html') ? 'active' : ''}">
                            Contact
                        </a>
                    </li>

                </ul>
            </nav>

            <div class="nav-cta">
                <button class="theme-toggle" aria-label="Toggle Theme">
                    <i class="fa-solid fa-moon"></i>
                </button>

                <a href="Contact-Us.Html" class="btn btn-primary">
                    Book a Strategy Call
                    <i class="fa-solid fa-arrow-right"></i>
                </a>

                <button class="burger" aria-label="Toggle Menu" aria-expanded="false">
                    <span></span>
                </button>
            </div>

        </div>
    </header>
    `;

    const footer = `
<footer class="footer">

<div class="container">

<div class="footer-grid">

<div>

<a href="Index.html" class="brand">
<span class="brand-mark">CR</span>
<span class="brand-name">Creative <span>Rebels</span></span>
</a>

<p style="margin-top:14px;max-width:360px;">
We're a boutique digital marketing agency helping ambitious brands grow online.
</p>

</div>

<div>

<h4>Company</h4>

<ul>
<li><a href="About.Html">About</a></li>
<li><a href="Services.Html">Services</a></li>
<li><a href="Contact-Us.Html">Contact</a></li>
<li><a href="#">Careers</a></li>
</ul>

</div>

<div>

<h4>Services</h4>

<ul>
<li><a href="Services.Html">SEO</a></li>
<li><a href="Services.Html">Paid Ads</a></li>
<li><a href="Services.Html">Social Media</a></li>
<li><a href="Services.Html">Web Design</a></li>
</ul>

</div>

<div>

<h4>Contact</h4>

<ul>

<li>
<a href="mailto:hello@creativerebels.co">
hello@creativerebels.co
</a>
</li>

<li>
<a href="tel:+15551234567">
+1 (555) 123-4567
</a>
</li>

</ul>

</div>

</div>

<div class="foot-bottom">

<span>© ${new Date().getFullYear()} Creative Rebels.</span>

<span>
<a href="#">Privacy</a> ·
<a href="#">Terms</a>
</span>

</div>

</div>

</footer>

<div class="floats">

<a class="float-btn wa"
href="https://wa.me/15551234567"
target="_blank">
<i class="fa-brands fa-whatsapp"></i>
</a>

<a class="float-btn"
href="Contact-Us.Html">
<i class="fa-solid fa-comment-dots"></i>
</a>

<button class="float-btn top">
<i class="fa-solid fa-arrow-up"></i>
</button>

</div>
`;

    document.body.insertAdjacentHTML("afterbegin", nav);
    document.body.insertAdjacentHTML("beforeend", footer);

})();