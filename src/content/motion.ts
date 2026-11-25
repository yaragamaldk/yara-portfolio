/** Runs in <head>: on a case study, hold the page until Motion has set it up (max 2.5s). */
export const motionBootScript = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&/\\/work[\\/-][a-z]/.test(location.pathname)){var d=document.documentElement;d.classList.add("m-pending");setTimeout(function(){d.classList.remove("m-pending")},2500)}}catch(e){}`;
