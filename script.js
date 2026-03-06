// Enkel wishlist implementering med localStorage persistence
const STORAGE_KEY = 'wedding_wishlist_v1'
const wishlistEl = document.getElementById('wishlist')
const newItemEl = document.getElementById('newItem')
const addBtn = document.getElementById('addBtn')
const exportBtn = document.getElementById('exportBtn')
const resetBtn = document.getElementById('resetBtn')
const rsvpBtn = document.getElementById('rsvpBtn')

function loadWishlist(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  }catch(e){
    console.error('Kunne ikke loade wishlist', e)
    return []
  }
}

function saveWishlist(items){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}

function render(){
  const items = loadWishlist()
  wishlistEl.innerHTML = ''
  items.forEach((it, idx) => {
    const li = document.createElement('li')
    const span = document.createElement('span')
    span.textContent = it
    span.contentEditable = true
    span.className = 'wish-text'
    span.addEventListener('blur', () => {
      const updated = loadWishlist()
      updated[idx] = span.textContent.trim() || '(tom)'
      saveWishlist(updated)
      render()
    })

    const removeBtn = document.createElement('button')
    removeBtn.textContent = 'Fjern'
    removeBtn.className = 'btn small'
    removeBtn.addEventListener('click', () => {
      const updated = loadWishlist().filter((_,i)=>i!==idx)
      saveWishlist(updated)
      render()
    })

    li.appendChild(span)
    li.appendChild(removeBtn)
    wishlistEl.appendChild(li)
  })
}

addBtn.addEventListener('click', () => {
  const val = newItemEl.value.trim()
  if(!val) return
  const items = loadWishlist()
  items.push(val)
  saveWishlist(items)
  newItemEl.value = ''
  render()
})

newItemEl.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter') addBtn.click()
})

exportBtn.addEventListener('click', () => {
  const data = JSON.stringify(loadWishlist(), null, 2)
  const blob = new Blob([data], {type: 'application/json'})
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'onskeliste.json'
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
})

resetBtn.addEventListener('click', ()=>{
  if(confirm('Vil du nulstille ønskelisten? Dette sletter kun den lokale kopi.')){
    localStorage.removeItem(STORAGE_KEY)
    render()
  }
})

rsvpBtn.addEventListener('click', ()=>{
  // Åbner brugerens mailprogram med emne "bryllup"
  window.location.href = 'mailto:rasmusfespam@gmail.com?subject=bryllup'
})

// Init
render()
