 const menuToggle = document.getElementById('menuToggle');
    const mobileNav = document.getElementById('mobileNav');
    const menuIcon = document.getElementById('menuIcon');
    const closeIcon = document.getElementById('closeIcon');

    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      menuIcon.style.display = isOpen ? 'none' : 'block';
      closeIcon.style.display = isOpen ? 'block' : 'none';
    });

    // Close mobile menu on link click
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuIcon.style.display = 'block';
        closeIcon.style.display = 'none';
      });
    });

    // Header scroll effect
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 40);
    });

    // Active section highlighting
    const sections = ['about', 'skills', 'work', 'contact'];
    const desktopLinks = document.querySelectorAll('#desktopNav a');

    window.addEventListener('scroll', () => {
      let active = '';
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          active = id;
          break;
        }
      }
      desktopLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + active);
      });
    });

    const about = document.getElementById('about-images');
    const  images = [ 
      '',
      '',
      ''
    ];

    let = AboutIndex = 0;

    AboutIndex = 


    // Footer year
    document.getElementById('year').textContent = new Date().getFullYear();