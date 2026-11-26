/** Runs in <head>: hold the page content until Motion has set up its entrances (max 2.5s). */
export const motionBootScript = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches){var d=document.documentElement;d.classList.add("m-pending");setTimeout(function(){d.classList.remove("m-pending")},2500)}}catch(e){}`;
