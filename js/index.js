// ========================================
// Hidden Gem Cafe Hanoi - JavaScript
// ========================================

document.addEventListener("DOMContentLoaded", function () {
  // ========================================
  // Navigation
  // ========================================
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const navbar = document.querySelector(".navbar"); // Toggle mobile menu
  navToggle.addEventListener("click", function () {
    navToggle.classList.toggle("active");
    navMenu.classList.toggle("active");
  }); // Close mobile menu when clicking on a link
  navLinks.forEach((link) => {
    link.addEventListener("click", function () {
      navToggle.classList.remove("active");
      navMenu.classList.remove("active");
    });
  }); // Navbar scroll effect
  window.addEventListener("scroll", function () {
    if (window.scrollY > 100) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }); // ======================================== // Smooth Scrolling // ========================================
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId = this.getAttribute("href");
      const targetSection = document.querySelector(targetId);
      if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        });
      }
    });
  }); // ======================================== // Menu Filter // ========================================
  const categoryButtons = document.querySelectorAll(".category-btn");
  const menuItems = document.querySelectorAll(".menu-item");
  categoryButtons.forEach((button) => {
    button.addEventListener("click", function () {
      // Remove active class from all buttons
      categoryButtons.forEach((btn) => btn.classList.remove("active")); // Add active class to clicked button
      this.classList.add("active");
      const category = this.getAttribute("data-category"); // Filter menu items
      menuItems.forEach((item) => {
        if (
          category === "all" ||
          item.getAttribute("data-category") === category
        ) {
          item.style.display = "block"; // Add fade-in animation
          item.style.animation = "fadeIn 0.5s ease-out";
        } else {
          item.style.display = "none";
        }
      });
    });
  }); // ======================================== // Back to Top Button // ========================================
  const backToTopButton = document.getElementById("backToTop");
  window.addEventListener("scroll", function () {
    if (window.scrollY > 500) {
      backToTopButton.classList.add("visible");
    } else {
      backToTopButton.classList.remove("visible");
    }
  });
  backToTopButton.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }); // ======================================== // Intersection Observer for Animations // ========================================
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  };
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-fade-in");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions); // Observe elements
  const animateElements = document.querySelectorAll(
    ".menu-item, .review-card, .feature-item, .info-card, .gallery-item"
  );
  animateElements.forEach((element) => {
    observer.observe(element);
  }); // ======================================== // Active Navigation Link on Scroll // ========================================
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", function () {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 100) {
        current = section.getAttribute("id");
      }
    });
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  }); // ======================================== // Gallery Image Modal (Optional Enhancement) // ========================================
  const galleryItems = document.querySelectorAll(".gallery-item");
  galleryItems.forEach((item) => {
    item.addEventListener("click", function () {
      // You can add a lightbox/modal functionality here
      console.log(
        "Gallery item clicked - Add lightbox functionality if needed"
      );
    });
  }); // ======================================== // Loading Animation // ========================================
  window.addEventListener("load", function () {
    document.body.classList.add("loaded");
  }); // ======================================== // Form Validation (if you add a contact form) // ========================================
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault(); // Get form values
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim(); // Simple validation
      if (name === "" || email === "" || message === "") {
        alert("Vui lòng điền đầy đủ thông tin!");
        return false;
      } // Email validation
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        alert("Email không hợp lệ!");
        return false;
      } // If validation passes, you can send the form data
      alert("Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi sớm nhất.");
      contactForm.reset();
    });
  } // ======================================== // Dynamic Content Loading (Optional) // ======================================== // You can add functionality to load reviews from an API or JSON file
  function loadReviews() {
    // Example: Fetch reviews from an API
    // fetch('/api/reviews')
    //     .then(response => response.json())
    //     .then(data => {
    //         // Process and display reviews
    //     });
  } // ======================================== // Performance Optimization - Lazy Loading Images // ========================================
  if ("loading" in HTMLImageElement.prototype) {
    // Browser supports lazy loading
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach((img) => {
      img.src = img.dataset.src;
    });
  } else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement("script");
    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js";
    document.body.appendChild(script);
  } // ======================================== // Social Share Functionality (Optional) // ========================================
  function shareOnSocial(platform) {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(
      "Hidden Gem Cafe Hanoi - Quán cà phê đẹp ở Hà Nội"
    );
    let shareUrl = "";
    switch (platform) {
      case "facebook":
        shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
        break;
      case "twitter":
        shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${title}`;
        break;
      case "pinterest":
        shareUrl = `https://pinterest.com/pin/create/button/?url=${url}&description=${title}`;
        break;
    }
    if (shareUrl) {
      window.open(shareUrl, "_blank", "width=600,height=400");
    }
  } // Attach share functionality if share buttons exist
  const shareButtons = document.querySelectorAll("[data-share]");
  shareButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const platform = this.getAttribute("data-share");
      shareOnSocial(platform);
    });
  }); // ======================================== // Console Message // ========================================
  console.log(
    "%c Hidden Gem Cafe Hanoi ",
    "background: #2c5530; color: #d4af37; font-size: 20px; padding: 10px;"
  );
  console.log(
    "%c Developed with ❤️ for the best coffee experience in Hanoi ",
    "color: #666; font-size: 12px;"
  );
});

// ========================================
// Additional Utility Functions
// ========================================

// Debounce function for performance optimization
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// Throttle function for scroll events
function throttle(func, limit) {
  let inThrottle;
  return function () {
    const args = arguments;
    const context = this;
    if (!inThrottle) {
      func.apply(context, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Format price function
function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(price);
}

// Check if element is in viewport
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <=
      (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}
