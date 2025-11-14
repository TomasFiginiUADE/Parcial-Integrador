;(function () {
  const THEME_KEY = 'theme'
  const prefersDark =
    window.matchMedia &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  const savedTheme = localStorage.getItem(THEME_KEY)
  let theme = savedTheme || (prefersDark ? 'dark' : 'light')

  function applyTheme(next) {
    document.documentElement.setAttribute('data-theme', next)
    theme = next
    localStorage.setItem(THEME_KEY, next)
    updateToggleUI()
  }

  function updateToggleUI() {
    const btn = document.getElementById('themeToggle')
    if (!btn) return
    const isDark = theme === 'dark'
    btn.setAttribute('aria-pressed', String(isDark))
    btn.setAttribute(
      'aria-label',
      isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
    )
    const icon = btn.querySelector('.icon')
    const label = btn.querySelector('.label')
    if (label) label.textContent = isDark ? 'Claro' : 'Oscuro'
  }

  function bindEvents() {
    const btn = document.getElementById('themeToggle')
    if (!btn) return
    btn.addEventListener('click', () => {
      applyTheme(theme === 'dark' ? 'light' : 'dark')
    })
  }

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(theme)
    bindEvents()
    const y = document.getElementById('year')
    if (y) y.textContent = String(new Date().getFullYear())

    const form = document.getElementById('contact-form')
    if (form) {
      const nombre = document.getElementById('nombre')
      const email = document.getElementById('email')
      const comentario = document.getElementById('comentario')

      function setError(el, msg) {
        const errorId = el.getAttribute('aria-describedby')
        const errorEl = errorId ? document.getElementById(errorId) : null
        if (errorEl) errorEl.textContent = msg || ''
        el.classList.toggle('invalido', Boolean(msg))
        el.setAttribute('aria-invalid', msg ? 'true' : 'false')
      }

      function isEmail(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
      }

      function validateNombre() {
        const v = (nombre.value || '').trim()
        if (v.length < 2) {
          setError(nombre, 'Ingresá tu nombre completo')
          return false
        }
        setError(nombre, '')
        return true
      }

      function validateEmail() {
        const v = (email.value || '').trim()
        if (!v) {
          setError(email, 'Ingresá tu email')
          return false
        }
        if (!isEmail(v)) {
          setError(email, 'Ingresá un email válido (ej: nombre@dominio.com)')
          return false
        }
        setError(email, '')
        return true
      }

      function validateComentario() {
        const v = (comentario.value || '').trim()
        if (v.length < 3) {
          setError(comentario, 'Escribí un comentario')
          return false
        }
        setError(comentario, '')
        return true
      }

      nombre && nombre.addEventListener('blur', validateNombre)
      email && email.addEventListener('blur', validateEmail)
      comentario && comentario.addEventListener('blur', validateComentario)

      form.addEventListener('submit', (e) => {
        const ok = [
          validateNombre(),
          validateEmail(),
          validateComentario(),
        ].every(Boolean)
        if (!ok) {
          e.preventDefault()

          const firstInvalid = form.querySelector('.invalido')
          if (firstInvalid) firstInvalid.focus()
          return
        }
        e.preventDefault()
        ;[nombre, email, comentario].forEach((el) => setError(el, ''))
        form.reset()
        alert('El mensaje se envió con éxito')
      })
    }
  })
})()
