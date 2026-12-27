/* Hell oder Dunkel wie in der App gewählt */
try{(function(t){if(t==='light'||t==='dark')document.documentElement.style.colorScheme=t})(localStorage.getItem('ss_theme'))}catch(e){}
/* Anbieter-Angaben für Impressum, Datenschutz und Hilfe von Stromstand.
   Auf GitHub ändern: Datei antippen → Stift-Symbol → Werte zwischen den '…' ersetzen → „Commit changes“.
   Pflicht nach § 5 DDG: Name, vollständige Anschrift und E-Mail-Adresse.
   phone: Zusätzlich verlangt § 5 DDG einen zweiten schnellen Kontaktweg. Am sichersten ist eine Telefonnummer.
   ustid / widnr: nur eintragen, wenn vorhanden. Dann ist die Angabe Pflicht.    googleClientId: deine Google-Client-ID (endet auf .apps.googleusercontent.com). Ist sie eingetragen, können Kunden den
     Geräte-Abgleich ohne eigene Google-Einrichtung nutzen. Eine Client-ID ist kein Geheimnis. Leer lassen = jeder braucht eine eigene. */
window.APP_VENDOR={
  name:'Miroslav Bojanic',
  street:'Auf den Hirtenwiesen 7',
  city:'63165 Mühlheim am Main',
  country:'Deutschland',
  mail:'bojanicm041285@gmail.com',
  phone:'01520 9028681',
  ustid:'',
  widnr:'',
  googleClientId:''
};
(function(){var V=window.APP_VENDOR;if(typeof document==='undefined')return;document.addEventListener('DOMContentLoaded',function(){
  document.querySelectorAll('[data-v]').forEach(function(e){var k=e.getAttribute('data-v');if(!V[k])return;e.textContent=V[k];e.classList.remove('ph');if(e.hasAttribute('data-mail'))e.href='mailto:'+V[k]});
  document.querySelectorAll('[data-show]').forEach(function(e){e.hidden=!V[e.getAttribute('data-show')]});
})})();
