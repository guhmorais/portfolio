// tema claro/escuro

const themeBtn = document.getElementById('themeToggle')
const themeIcon = document.getElementById('themeIcon')
const body = document.body

const savedTheme = localStorage.getItem('portfolio-theme') || 'dark'

setTheme(savedTheme)

themeBtn.addEventListener('click', () => {
  const isLight = body.classList.contains('light-theme')
  setTheme(isLight ? 'dark' : 'light')
})

function setTheme(theme) {
  if (theme === 'light') {
    body.classList.add('light-theme')
    body.classList.remove('dark-theme')
    themeIcon.textContent = '🌙'
  } else {
    body.classList.add('dark-theme')
    body.classList.remove('light-theme')
    themeIcon.textContent = '☀️'
  }

  localStorage.setItem('portfolio-theme', theme)
}


// menu mobile

const menuBtn = document.getElementById('menuToggle')
const nav = document.getElementById('mainNav')

menuBtn.addEventListener('click', () => {
  nav.classList.toggle('open')
  menuBtn.classList.toggle('open')

  const opened = nav.classList.contains('open')
  menuBtn.setAttribute('aria-expanded', opened)
})

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open')
    menuBtn.classList.remove('open')
    menuBtn.setAttribute('aria-expanded', 'false')
  })
})


// link ativo no menu

const links = document.querySelectorAll('.nav-link')
const sections = document.querySelectorAll('.section')

const options = {
  rootMargin: '-64px 0px -50% 0px',
  threshold: 0
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {

      links.forEach(link => {
        link.classList.remove('active')
      })

      const id = entry.target.id
      const current = document.querySelector(`.nav-link[href="#${id}"]`)

      if (current) {
        current.classList.add('active')
      }
    }
  })
}, options)

sections.forEach(section => {
  observer.observe(section)
})


// barras de progresso

const progressBars = document.querySelectorAll('.progress-fill')

const progressObserver = new IntersectionObserver((entries, obs) => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {

      const width = entry.target.dataset.width
      entry.target.style.width = width + '%'

      obs.unobserve(entry.target)
    }
  })

}, {
  threshold: 0.3
})

progressBars.forEach(bar => {
  progressObserver.observe(bar)
})


// formulário

const form = document.getElementById('contactForm')
const modal = document.getElementById('modalOverlay')
const closeModal = document.getElementById('modalClose')

const nome = document.getElementById('nome')
const email = document.getElementById('email')
const mensagem = document.getElementById('mensagem')

const nomeError = document.getElementById('nomeError')
const emailError = document.getElementById('emailError')
const mensagemError = document.getElementById('mensagemError')


function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

function showError(input, error, msg) {

  error.textContent = msg

  if (msg) {
    input.classList.add('error')
  } else {
    input.classList.remove('error')
  }
}

function validateForm() {

  let valid = true

  if (nome.value.trim().length < 3) {
    showError(nome, nomeError, 'Digite um nome válido.')
    valid = false
  } else {
    showError(nome, nomeError, '')
  }

  if (!email.value.trim()) {

    showError(email, emailError, 'Digite seu e-mail.')
    valid = false

  } else if (!validateEmail(email.value.trim())) {

    showError(email, emailError, 'E-mail inválido.')
    valid = false

  } else {
    showError(email, emailError, '')
  }

  if (mensagem.value.trim().length < 10) {

    showError(mensagem, mensagemError, 'Mensagem muito curta.')
    valid = false

  } else {
    showError(mensagem, mensagemError, '')
  }

  return valid
}


// limpa erro enquanto digita

;[nome, email, mensagem].forEach(field => {

  field.addEventListener('input', () => {

    field.classList.remove('error')

    const error = document.getElementById(field.id + 'Error')

    if (error) {
      error.textContent = ''
    }
  })
})


// envio do formulário

form.addEventListener('submit', (e) => {

  e.preventDefault()

  if (!validateForm()) {

    const firstError = form.querySelector('.form-input.error')

    if (firstError) {
      firstError.focus()
    }

    return
  }

  nome.value = ''
  email.value = ''
  mensagem.value = ''

  modal.classList.add('active')
})


// fechar modal

closeModal.addEventListener('click', () => {
  modal.classList.remove('active')
})

modal.addEventListener('click', (e) => {

  if (e.target === modal) {
    modal.classList.remove('active')
  }
})

document.addEventListener('keydown', (e) => {

  if (e.key === 'Escape' && modal.classList.contains('active')) {
    modal.classList.remove('active')
  }
})