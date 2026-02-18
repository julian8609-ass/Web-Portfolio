document.addEventListener('DOMContentLoaded', function(){
  // Smooth scrolling for in-page links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const target = document.querySelector(a.getAttribute('href'))
      if(target){
        e.preventDefault()
        target.scrollIntoView({behavior:'smooth',block:'start'})
      }
    })
  })

  // Simple contact form demo feedback (no backend)
  const form = document.getElementById('contactForm')
  const status = document.getElementById('formStatus')
  if(form && status){
    form.addEventListener('submit', function(e){
      e.preventDefault()
      const name = form.name.value.trim()
      const email = form.email.value.trim()
      const message = form.message.value.trim()
      if(!name || !email || !message){
        status.textContent = 'Please fill all fields.'
        return
      }
      status.textContent = 'Sending…'
      setTimeout(()=>{
        status.textContent = 'Thanks — message sent (demo).'
        form.reset()
      },700)
    })
  }
})

// Gentle reveal animations for sections
;(function(){
  const sections = document.querySelectorAll('main section')
  if(!('IntersectionObserver' in window)){
    sections.forEach(s=>s.classList.add('reveal'))
    return
  }
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting) e.target.classList.add('reveal')
    })
  },{threshold:0.15})
  sections.forEach(s=>{
    s.classList.add('pre-reveal')
    io.observe(s)
  })
})()
