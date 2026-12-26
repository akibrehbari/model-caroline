export const TIMES = ["morning", "afternoon", "evening", "night"] as const;

/** Colour of the browser bar for each time of day. Matches --sky-top in globals.css. */
const BAR = { morning: "#3f2a5a", afternoon: "#0f4c81", evening: "#2a1840", night: "#070b22" };

/**
 * Sets the theme from the visitor's own clock:
 * morning 5-12, afternoon 12-17, evening 17-20, night 20-5.
 * Add ?time=night (or any other) to the address to preview one.
 * Kept as a string so it can run before the first paint.
 */
export const setDaytime = `(function(){
var bar=${JSON.stringify(BAR)},root=document.documentElement;
function dress(){
var h=new Date().getHours(),q=new URLSearchParams(location.search).get("time");
var t=Object.prototype.hasOwnProperty.call(bar,q)?q:h<5||h>=20?"night":h<12?"morning":h<17?"afternoon":"evening";
root.dataset.time=t;
var m=document.querySelector("meta[name=theme-color]");
if(!m){m=document.createElement("meta");m.name="theme-color";document.head.appendChild(m);}
m.content=bar[t];
}
dress();setInterval(dress,60000);document.addEventListener("visibilitychange",dress);
})()`;
