const promptText='分拣红色和蓝色方块，还有蓝色夹子'
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)entry.target.classList.add('visible')}),{threshold:.12})
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el))
document.querySelector('#copyPrompt').addEventListener('click',async event=>{
  const button=event.currentTarget
  try{await navigator.clipboard.writeText(promptText);button.innerHTML='已复制 <span>✓</span>'}
  catch{button.innerHTML='请手动复制上方指令 <span>!</span>'}
})
