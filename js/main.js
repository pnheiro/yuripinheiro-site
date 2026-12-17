// Menu móvel, sombra da barra e filetes que se desenham ao entrar na tela.
const nav = document.getElementById("nav")
const toggle = document.getElementById("nav-toggle")
const links = document.getElementById("nav-links")

function setMenu(open) {
    links.classList.toggle("open", open)
    toggle.setAttribute("aria-expanded", String(open))
    toggle.classList.toggle("bi-list", !open)
    toggle.classList.toggle("bi-x", open)
    document.body.style.overflow = open ? "hidden" : ""
}

toggle.addEventListener("click", () => setMenu(!links.classList.contains("open")))
links.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false) })
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false) })
window.addEventListener("resize", () => { if (innerWidth > 960) setMenu(false) })

const onScroll = () => nav.classList.toggle("scrolled", scrollY > 8)
onScroll()
window.addEventListener("scroll", onScroll, { passive: true })

const rules = document.querySelectorAll(".rule")
const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target) } })
}, { threshold: 0.6 })
rules.forEach((r) => io.observe(r))
