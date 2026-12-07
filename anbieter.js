/* Anbieter-Angaben für Impressum, Datenschutz und Hilfe von Stromstand.
   Auf GitHub ändern: Datei antippen → Stift-Symbol → Werte zwischen den '…' ersetzen → „Commit changes“.
   Pflicht nach § 5 DDG: Name, vollständige Anschrift und E-Mail-Adresse. Telefon ist freiwillig. */
window.APP_VENDOR={
  name:'Miroslav Bojanic',
  street:'Auf den Hirtenwiesen 7',
  city:'63165 Mühlheim am Main',
  country:'Deutschland',
  mail:'bojanicm041285@gmail.com',
  phone:''
};
(function(){var V=window.APP_VENDOR;if(typeof document==='undefined')return;document.addEventListener('DOMContentLoaded',function(){
  document.querySelectorAll('[data-v]').forEach(function(e){var k=e.getAttribute('data-v');if(!V[k])return;e.textContent=V[k];e.classList.remove('ph');if(e.hasAttribute('data-mail'))e.href='mailto:'+V[k]});
  document.querySelectorAll('[data-show]').forEach(function(e){e.hidden=!V[e.getAttribute('data-show')]});
})})();
