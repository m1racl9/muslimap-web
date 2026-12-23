const systemTheme=matchMedia('(prefers-color-scheme: dark)')
const themeKey='muslimap-theme'
const themeLabels={system:'Как в системе',light:'Светлая',dark:'Тёмная'}
let themeChoice='system'
try{
 const savedTheme=localStorage.getItem(themeKey)
 if(Object.hasOwn(themeLabels,savedTheme))themeChoice=savedTheme
}catch{}
function applyTheme(){
 const dark=themeChoice==='dark'||(themeChoice==='system'&&systemTheme.matches)
 document.documentElement.dataset.theme=dark?'dark':'light'
 document.querySelector('meta[name=theme-color]')?.setAttribute('content',dark?'#121b19':'#ffffff')
}
function setTheme(choice){
 if(!Object.hasOwn(themeLabels,choice))return
 themeChoice=choice
 try{localStorage.setItem(themeKey,choice)}catch{}
 applyTheme()
}
systemTheme.addEventListener('change',applyTheme)
applyTheme()
