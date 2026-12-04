// Fills in the address this site is hosted at, so install commands work anywhere,
// and wires up the Copy buttons.
(function(){
  var base = (location.protocol === "http:" || location.protocol === "https:")
    ? location.origin + location.pathname.replace(/[^\/]*$/, "")
    : "https://YOUR-SITE-ADDRESS/";
  base = base.replace(/\/+$/, "");
  document.querySelectorAll("[data-tpl]").forEach(function(n){
    n.textContent = n.getAttribute("data-tpl").split("{BASE}").join(base);
  });
  document.querySelectorAll(".cmd button").forEach(function(b){
    b.addEventListener("click", function(){
      var t = b.parentNode.querySelector("code").textContent;
      var ok = function(){ b.textContent = "Copied"; setTimeout(function(){ b.textContent = "Copy"; }, 1500); };
      var fail = function(){ b.textContent = "Press Ctrl+C"; };
      try { navigator.clipboard.writeText(t).then(ok, fail); } catch (e) { fail(); }
    });
  });
})();
