const themeBtn = document.querySelector(".theme-btn")
const htmlElement = document.documentElement
const navItems = document.querySelectorAll(".nav-item")
const navIndicator = document.querySelector(".nav-indicator")
const contactForm = document.getElementById("contactForm")
const header = document.querySelector(".header")

function initTheme() {
  document.documentElement.setAttribute("data-theme", "dark")
  localStorage.setItem("theme", "dark")
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    htmlElement.setAttribute("data-theme", "dark")
    localStorage.setItem("theme", "dark")
  })
}

function createRipple(event) {
  const button = event.currentTarget
  const ripple = document.createElement("span")

  const rect = button.getBoundingClientRect()
  const size = Math.max(rect.width, rect.height)
  const x = event.clientX - rect.left - size / 2
  const y = event.clientY - rect.top - size / 2

  ripple.style.width = ripple.style.height = size + "px"
  ripple.style.left = x + "px"
  ripple.style.top = y + "px"
  ripple.style.position = "absolute"
  ripple.style.background = "rgba(255, 255, 255, 0.3)"
  ripple.style.borderRadius = "50%"
  ripple.style.pointerEvents = "none"
  ripple.style.animation = "ripple-spring 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)"

  button.style.position = "relative"
  button.style.overflow = "hidden"
  button.appendChild(ripple)

  ripple.addEventListener("animationend", () => ripple.remove())
}

document.querySelectorAll(".btn-primary, .btn-secondary, [data-ripple]").forEach((button) => {
  button.addEventListener("click", createRipple)
})

function updateNavIndicator() {
  const activeNav = document.querySelector(".nav-item.active")
  if (!activeNav || !navIndicator) return

  const parentRect = activeNav.parentElement.getBoundingClientRect()
  const itemRect = activeNav.getBoundingClientRect()

  navIndicator.style.width = itemRect.width + "px"
  navIndicator.style.left = itemRect.left - parentRect.left + "px"
}

navItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault()
    navItems.forEach((nav) => nav.classList.remove("active"))
    item.classList.add("active")
    updateNavIndicator()

    const target = document.querySelector(item.getAttribute("href"))
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  })
})

window.addEventListener("scroll", () => {
  let current = ""

  document.querySelectorAll("section[id]").forEach((section) => {
    const sectionTop = section.offsetTop
    if (window.pageYOffset >= sectionTop - 300) {
      current = section.getAttribute("id")
    }
  })

  navItems.forEach((item) => {
    item.classList.remove("active")
    if (item.getAttribute("href") === `#${current}`) {
      item.classList.add("active")
    }
  })

  updateNavIndicator()

  // Update header blur on scroll
  if (window.pageYOffset > 20) {
    header.style.background = "rgba(10, 10, 18, 0.8)"
    header.style.boxShadow = "0 4px 20px rgba(107, 122, 255, 0.1)"
  } else {
    header.style.background = "rgba(10, 10, 18, 0.7)"
    header.style.boxShadow = "none"
  }
})

// Contact form handler
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault()
    const submitBtn = contactForm.querySelector(".btn-primary")
    const originalText = submitBtn.textContent

    submitBtn.textContent = "Message Sent ✓"
    submitBtn.disabled = true
    submitBtn.style.opacity = "0.7"

    setTimeout(() => {
      submitBtn.textContent = originalText
      submitBtn.disabled = false
      submitBtn.style.opacity = "1"
      contactForm.reset()
    }, 2000)
  })
}

// Intersection observer for fade-in animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = "slideUp 0.6s ease-out forwards"
      }
    })
  },
  { threshold: 0.1 },
)

document.querySelectorAll(".work-card, .service-card").forEach((el) => {
  observer.observe(el)
})

// Smooth anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    e.preventDefault()
    const target = document.querySelector(anchor.getAttribute("href"))
    if (target) {
      target.scrollIntoView({ behavior: "smooth" })
    }
  })
})

const style = document.createElement("style")
style.textContent = `
  @keyframes ripple-spring {
    0% {
      width: 0;
      height: 0;
      opacity: 1;
    }
    50% {
      opacity: 0.6;
    }
    100% {
      width: 300px;
      height: 300px;
      opacity: 0;
    }
  }

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Smooth glass morphism transitions */
  .glass-card,
  .btn-primary,
  .btn-secondary,
  .nav-floating,
  .header {
    transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  /* Subtle button effects */
  .btn-primary:active,
  .btn-secondary:active {
    transform: scale(0.98);
  }

  /* Refined nav item hover */
  .nav-item:hover {
    text-shadow: 0 0 10px rgba(139, 154, 255, 0.3);
  }
`
document.head.appendChild(style)

// Initialize
initTheme()
updateNavIndicator()
