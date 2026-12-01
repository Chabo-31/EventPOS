interface InstallPrompt extends Event {
 prompt():Promise<void>
 userChoice:Promise<{outcome:'accepted'|'dismissed'}>
}
const display=window.matchMedia('(display-mode: standalone)')
const standalone=()=>display.matches||(navigator as Navigator & {standalone?:boolean}).standalone===true
export const pwa={online:navigator.onLine,installed:standalone(),installable:false,development:import.meta.env.DEV,error:'',version:import.meta.env.VITE_BUILD_ID??'開発版'}
const listeners=new Set<()=>void>()
const notify=()=>listeners.forEach(fn=>fn())
export function subscribePwa(fn:()=>void){listeners.add(fn);return ()=>{listeners.delete(fn)}}
let prompt:InstallPrompt|undefined
let started=false
function refresh(){pwa.online=navigator.onLine;pwa.installed=standalone();pwa.installable=!!prompt&&!pwa.installed;notify()}
export async function installApp(){if(!prompt)return;const current=prompt;prompt=undefined;refresh();await current.prompt();await current.userChoice}
export function startPwa(){
 if(started)return;started=true
 window.addEventListener('online',refresh);window.addEventListener('offline',refresh);display.addEventListener('change',refresh)
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e as InstallPrompt;refresh()})
 window.addEventListener('appinstalled',()=>{prompt=undefined;refresh()})
 refresh()
}
