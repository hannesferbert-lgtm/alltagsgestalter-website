// ============================================================
// VERANSTALTUNGEN — hier Termine eintragen, ändern oder entfernen.
// Jeder Eintrag ist ein Objekt mit denselben Feldern wie unten:
//   id           eindeutiger Kurzname, nur intern (erscheint nirgends im Text)
//   categories   ein oder mehrere Filter: 'geselligkeit', 'vortraege', 'aktivitaet'
//   dateISO      Datum als 'JJJJ-MM-TT' (wird zum zeitlichen Sortieren benutzt)
//                Vergangene Termine (vor heute) blenden sich automatisch aus.
//   day / month  wie das Datum im runden Lila-Badge angezeigt wird, z. B. '28' / 'Okt'
//   title        Titel der Veranstaltung
//   highlight    kurzer Zusatz-Satz, kann leer bleiben: ''
//   time         Zeile mit Datum/Uhrzeit als Text
//   location     Zeile mit dem Veranstaltungsort
//   cost         Zeile mit Kosten/Hinweis zur Teilnahme
//   summary      kurzer 2-Zeiler für die Terminliste im Panel
//   description  ausführlicher Einladungstext als Liste von Absätzen
//
// Kategorien ohne Termin zeigen im Panel automatisch "Aktuell keine Termine in
// dieser Kategorie."; die Filter bleiben bestehen.
// ============================================================
var ALLTAGSGESTALTER_EVENTS = [
  {
    id: 'kaffee-2026-10-28',
    categories: ['geselligkeit', 'vortraege'],
    dateISO: '2026-10-28',
    day: '28',
    month: 'Okt',
    betreff: 'Kaffee-Nachmittag 28.10.',
    title: 'Auf einen gemütlichen Kaffee mit den Alltagsgestaltern',
    highlight: 'Inklusive Impulsvortrag: Gesunde Ernährung im Alter',
    time: 'Mittwoch, 28.10.2026 | 13:30 – 16:00 Uhr',
    location: 'Gemeindehaus Alte Post, Gertrud-Caspari-Str. 10, 01109 Dresden',
    cost: 'Kostenfrei · Inklusive Kaffee, kleinen Snacks & Getränken',
    summary: 'Kaffee, gute Gespräche und ein Impulsvortrag zur gesunden Ernährung im Alter – lernen Sie Hannes Ferbert & Fynn Silbermann unverbindlich kennen.',
    description: [
      'Wünschen Sie sich manchmal etwas mehr Schwung im Alltag, Hilfe im Haushalt oder einfach ein gutes Gespräch bei einem Kaffee? Wir von den Alltagsgestaltern helfen älteren Menschen in Dresden, gut begleitet Zuhause zu leben.',
      'Freuen Sie sich an diesem Nachmittag auf einen spannenden Gastbeitrag einer zertifizierten Ernährungsfachkraft zum Thema „Gesunde & genussvolle Ernährung im Alter“. Als Heilerziehungspfleger und gelernter Koch verknüpfen wir professionelle Alltagsbegleitung mit der Freude am gemeinsamen Kochen und Genuss.',
      'Lernen Sie Hannes Ferbert & Fynn Silbermann unverbindlich kennen! Wir beantworten Ihre Fragen zur Alltagsunterstützung sowie dazu, wie die Pflegekasse diese Unterstützung finanziert (§ 45b SGB XI).'
    ]
  },
  {
    id: 'genussfahrt-2026-11-29',
    categories: ['geselligkeit', 'aktivitaet'],
    dateISO: '2026-11-29',
    day: '29',
    month: 'Nov',
    betreff: 'Genussfahrt Adventszauber Hellerau 29.11.',
    title: 'Genussfahrt: Adventszauber Hellerau',
    highlight: 'Mit dem Bus durch die winterliche Heide – inklusive Haustür-Service',
    time: 'Sonntag, 29.11.2026 | 13:30 – 17:30 Uhr',
    location: 'Start am Putbuser Weg 14 oder direkt an Ihrer Haustür im Dresdner Norden',
    cost: 'Abrechnung über den Entlastungsbetrag',
    summary: 'Geheizte Busfahrt durch die Dresdner Heide, Glühwein, Waffeln und ein Chor in der Waldschänke Hellerau – und abends sicher bis an die Haustür.',
    description: [
      '13:30 Uhr Abholung & Begrüßung am Putbuser Weg 14 oder direkt an Ihrer Haustür. Wir helfen beim sicheren Einsteigen, auch mit Rollator und Gehhilfe. 14:00 Uhr Winter-Panoramaroute: geheizte Busfahrt durch die Dresdner Heide und die Gartenstadt Hellerau, mit Geschichten zur Region.',
      '15:15 Uhr Adventszauber in der Waldschänke Hellerau: Glühwein oder Kinderpunsch, frische Waffeln, Kuchen und Würstchen, der Wilandes-Chor (15:30 – 16:30 Uhr) und ein Rundgang an Ständen mit Kunst, Schmuck, Keramik und Seifen.',
      '16:45 Uhr Rückfahrt mit Begleitung bis an die Haustür, Ankunft gegen 17:30 Uhr. Zum Abschied bekommt jeder Gast ein liebevoll verpacktes Tütchen, handgemacht von unseren Profi-Köchen.',
      'Platz sichern: 0151 20147853 (Mo–Fr, 09:00 – 17:00 Uhr) oder über das Anmeldeformular.'
    ]
  },
  {
    id: 'adventssingen-2026-12-09',
    categories: ['geselligkeit', 'aktivitaet'],
    dateISO: '2026-12-09',
    day: '09',
    month: 'Dez',
    betreff: 'Adventssingen 09.12.',
    title: 'Gemeinsames Adventssingen zur Einstimmung auf die Weihnachtszeit',
    highlight: 'Angeleitetes, gemeinsames Singen bekannter Weihnachtslieder',
    time: 'Mittwoch, 09.12.2026 | 16:30 – 18:00 Uhr',
    location: 'Gemeindehaus Alte Post, Gertrud-Caspari-Str. 10, 01109 Dresden',
    cost: 'Kostenfrei · Inklusive Kaffee/Tee und weihnachtlichen Leckereien',
    summary: 'Gemütliches Beisammensein in vorweihnachtlicher Stimmung: Wir singen gemeinsam bekannte Weihnachtslieder, begleitet von der Gitarre.',
    description: [
      'An diesem Nachmittag erwarten Sie ein gemütliches Beisammensein in vorweihnachtlicher Stimmung mit musikalischer Untermalung durch Gitarre und unseren Stimmen. Gemeinsam wollen wir uns bei Kaffee, Tee und weihnachtlichem Gebäck auf die besinnliche Zeit einstimmen und einige bekannte Weihnachtslieder zusammen singen.',
      'Wir laden Sie herzlichst ein, sich dieser gemütlichen Zusammenkunft anzuschließen, gerne auch mit Ihren Liebsten.',
      'Wir freuen uns darauf, diese besondere Zeit des Jahres mit Ihnen einzuläuten und hoffen, Sie am 09.12.2026 zahlreich im Gemeindehaus Alte Post begrüßen zu dürfen.'
    ]
  }
];

// Verhindert, dass der Browser bei einem Seitenaufruf mit Hash in der URL
// (z. B. Sprung von "ueber-uns" zu "/#zuhause") sofort hart zum Anker
// springt; stattdessen bleibt die Seite oben, bis der eigene, sanfte
// Scroll weiter unten (siehe scrollToId) uebernimmt.
if (location.hash) {
  if ('scrollRestoration' in history) { history.scrollRestoration = 'manual'; }
  window.scrollTo(0, 0);
}

document.addEventListener("DOMContentLoaded", function () {
try {
      document.documentElement.lang = 'de';

      (function () {
        var links = [].slice.call(document.querySelectorAll('nav.main-nav a[href^="#"]'));
        var targets = links.map(function (a) {
          var el = document.querySelector(a.getAttribute('href'));
          return el ? { link: a, el: el } : null;
        }).filter(Boolean);
        if (!targets.length) return;
        var ticking = false;
        function update() {
          ticking = false;
          var line = (window.innerHeight || 0) * 0.3;
          var current = null;
          targets.forEach(function (t) {
            var r = t.el.getBoundingClientRect();
            if (r.top <= line && r.bottom > line) current = t;
          });
          targets.forEach(function (t) {
            if (t === current) t.link.setAttribute('aria-current', 'true');
            else t.link.removeAttribute('aria-current');
          });
        }
        function onScroll() {
          if (ticking) return;
          ticking = true;
          window.requestAnimationFrame(update);
        }
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        update();
      })();

      (function () {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        var items = [].slice.call(document.querySelectorAll('.wm'));
        if (!items.length) return;
        var ticking = false;
        function update() {
          ticking = false;
          var vh = window.innerHeight || 1;
          items.forEach(function (el) {
            var section = el.closest('section');
            if (!section) return;
            var r = section.getBoundingClientRect();
            var progress = (vh - r.top) / (vh + r.height);
            progress = Math.max(0, Math.min(1, progress));
            var speed = parseFloat(el.getAttribute('data-wm-speed')) || 0.12;
            el.style.transform = 'translate3d(0,' + (progress * speed * vh).toFixed(1) + 'px,0)';
          });
        }
        function onScroll() {
          if (ticking) return;
          ticking = true;
          window.requestAnimationFrame(update);
        }
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        update();
      })();
      
        (function () {
          var toggle = document.getElementById('navToggle');
          var nav = document.getElementById('mainNav');
          var navClose = document.getElementById('navClose');
          if (toggle && nav) {
            var setNav = function (open) {
              nav.classList.toggle('open', open);
              document.body.classList.toggle('nav-open', open);
              toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            };
            toggle.addEventListener('click', function () {
              setNav(!nav.classList.contains('open'));
            });
            if (navClose) navClose.addEventListener('click', function () { setNav(false); });
            document.addEventListener('keydown', function (e) {
              if (e.key === 'Escape' && nav.classList.contains('open')) setNav(false);
            });
            // Auto-Close: jeder Klick auf einen Link, den Footer-CTA oder
            // einen Modal-Trigger schliesst das Panel wieder. Ein einziger
            // delegierter Listener statt pro Element - so kann sich nichts
            // mehrfach stapeln.
            document.addEventListener('click', function (e) {
              if (!nav.classList.contains('open')) return;
              if (e.target.closest('#mainNav a, [data-modal-open]')) setNav(false);
            });

            // Logo (Header + Panel) fuehrt zur Startseite. Ist man schon
            // dort, kein Reload - nur Panel schliessen und sanft nach oben.
            var onHome = location.pathname === '/' || location.pathname === '/index.html';
            document.querySelectorAll('a.logo').forEach(function (logo) {
              logo.addEventListener('click', function (e) {
                setNav(false);
                if (onHome) {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              });
            });
          }
          var HEADER_OFFSET = 96;
          var pinnedCardId = null;
      
          // Von den vier Leistungskarten ist immer höchstens eine hervorgehoben:
          // die zuletzt angeklickte, solange sie im Blick bleibt – oder sonst die,
          // die der Bildschirmmitte am nächsten ist. Läuft über echte Pixelwerte
          // (nicht über prozentuale Ränder), damit es unabhängig von der
          // tatsächlichen Fensterhöhe zuverlässig genau eine Karte trifft.
          var watchedCards = Array.prototype.slice.call(document.querySelectorAll('.service-card'));
          var requestCardUpdate = function () {};
      
          if (watchedCards.length) {
            var CENTER_BAND = 170;
            var ticking = false;
      
            // Eine per Klick angepinnte Karte bleibt verlässlich die einzige
            // Hervorhebung, während die Seite dorthin scrollt – unabhängig davon,
            // ob sie in diesem Moment schon im Bild ist. Der Pin wird erst gelöst,
            // sobald der Mensch selbst weiterscrollt (Maus, Touch oder Tastatur);
            // danach übernimmt wieder die automatische Erkennung der Karte, die
            // der Bildschirmmitte am nächsten ist.
            var releasePin = function () { pinnedCardId = null; };
            window.addEventListener('wheel', releasePin, { passive: true });
            window.addEventListener('touchmove', releasePin, { passive: true });
            window.addEventListener('keydown', function (e) {
              var scrollKeys = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '];
              if (scrollKeys.indexOf(e.key) !== -1) { releasePin(); }
            });
      
            var updateCardHighlight = function () {
              var winner = pinnedCardId ? document.getElementById(pinnedCardId) : null;
      
              if (!winner) {
                var viewportCenter = window.innerHeight / 2;
                var winnerDistance = Infinity;
                watchedCards.forEach(function (card) {
                  var rect = card.getBoundingClientRect();
                  if (rect.bottom <= 0 || rect.top >= window.innerHeight) { return; }
                  var distance = Math.abs((rect.top + rect.height / 2) - viewportCenter);
                  if (distance >= CENTER_BAND) { return; }
                  if (distance < winnerDistance) {
                    winner = card;
                    winnerDistance = distance;
                  }
                });
              }
      
              watchedCards.forEach(function (card) {
                card.classList.toggle('is-highlighted', card === winner);
              });
              ticking = false;
            };
      
            requestCardUpdate = function () {
              if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(updateCardHighlight);
              }
            };
      
            window.addEventListener('scroll', requestCardUpdate, { passive: true });
            window.addEventListener('resize', requestCardUpdate);
            updateCardHighlight();
          }
      
          // Steuert einen Zielbereich sanft an und "pinnt" ihn, damit er als
          // hervorgehoben gilt, solange er im Blick bleibt. Wird sowohl beim
          // Klick auf einen internen Link (Navigation, Footer, Buttons) als
          // auch beim Laden der Seite mit einem Hash in der URL genutzt
          // (z. B. Sprung von "ueber-uns" zu "/#zuhause").
          // Kurzer, dezenter "hier bist du gelandet"-Hinweis auf dem
          // angesteuerten Abschnitt (nicht auf Leistungskarten - die haben
          // ihre eigene Hervorhebung).
          var landingTimer = null;
          var markLanding = function (el) {
            if (!el || el.classList.contains('service-card')) return;
            if (landingTimer) { window.clearTimeout(landingTimer); }
            el.classList.remove('is-landing');
            void el.offsetWidth; // Reflow -> Animation startet auch bei erneutem Sprung
            el.classList.add('is-landing');
            landingTimer = window.setTimeout(function () {
              el.classList.remove('is-landing');
              landingTimer = null;
            }, 2000);
          };

          var scrollToId = function (id) {
            var target = document.getElementById(id);
            if (!target) return false;

            pinnedCardId = id;
            requestCardUpdate(); // sofort neu bewerten, auch wenn sich die Scroll-Position nicht ändert
            markLanding(target);

            // Kurze Ziele (z. B. eine Leistungskarte) werden in der Bildschirmmitte
            // platziert – das deckt sich mit der Logik, die oben erkennt, welche
            // Karte gerade "im Blick" ist. Lange Ziele (z. B. ein ganzer Artikel)
            // werden stattdessen nur knapp unter den Header gesetzt, damit ihr
            // Anfang nicht hinter der Navigation verschwindet.
            var rect = target.getBoundingClientRect();
            var absoluteTop = rect.top + window.pageYOffset;
            var centeredTop = absoluteTop + rect.height / 2 - window.innerHeight / 2;
            var underHeaderTop = absoluteTop - HEADER_OFFSET;
            var top = Math.max(Math.min(centeredTop, underHeaderTop), 0);
            window.scrollTo({ top: top, behavior: 'smooth' });
            return true;
          };

          document.querySelectorAll('a[href^="#"]').forEach(function (link) {
            link.addEventListener('click', function (e) {
              var id = link.getAttribute('href').slice(1);
              if (!id || !scrollToId(id)) return;
              e.preventDefault();
              try {
                history.pushState(null, '', '#' + id);
              } catch (err) {  }
            });
          });

          // Seite wurde mit einem Hash aufgerufen (z. B. von einer anderen
          // Unterseite verlinkt) – statt des harten Browser-Sprungs sanft
          // hinscrollen, sobald das Layout steht.
          if (location.hash) {
            var initialId = location.hash.slice(1);
            window.setTimeout(function () { scrollToId(initialId); }, 60);
          }

          // Auch bei "/#..."-Links (Navigation/Footer), die der Browser als
          // reinen Hash-Wechsel auf derselben Seite behandelt.
          window.addEventListener('hashchange', function () {
            if (location.hash && location.hash.length > 1) {
              scrollToId(location.hash.slice(1));
            }
          });
        })();
      
        // ---------- Hero-Cursor: einmalige Begrüßungs-Geste beim ersten Laden ----------
        // Rein dekorativ (pointer-events: none), läuft genau einmal, respektiert
        // reduzierte Bewegung, indem die Elemente dann gar nicht erst erzeugt/
        // sondern sofort wieder entfernt werden, statt sie nur unsichtbar zu machen.
        (function heroCursorIntro() {
          var icon = document.getElementById('heroCursorIcon');
          var glow = document.getElementById('heroCursorGlow');
          var h1 = document.querySelector('.hero-copy h1');
          var accent = h1 ? h1.querySelector('.accent') : null;
      
          var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          var supported = icon && typeof icon.animate === 'function';
      
          if (reduceMotion || !supported || !glow || !h1 || !accent) {
            if (icon) icon.remove();
            if (glow) glow.remove();
            return;
          }
      
          var run = function () {
            var h1Rect = h1.getBoundingClientRect();
            var accentRects = accent.getClientRects();
            // Erste Zeilenfragment der Hervorhebung – die Geste bezieht sich genau
            // auf diesen blauen Block, unabhängig davon, wie oft die restliche
            // Überschrift bei der jeweiligen Fensterbreite umbricht.
            var accentRect = accentRects.length ? accentRects[0] : accent.getBoundingClientRect();
            if (!h1Rect.width || !accentRect.width) { icon.remove(); glow.remove(); return; }
      
            var ICON_SIZE = 30;
            var LEAD_IN = 34;  // der Cursor startet etwas links vom Block und gleitet auf ihn zu
            var TRAIL = 14;    // ...und etwas darüber hinaus, bevor er verweilt
      
            var accentLeft = accentRect.left - h1Rect.left;
            var accentTop = accentRect.top - h1Rect.top;
            var startX = Math.max(accentLeft - LEAD_IN, -ICON_SIZE * 0.5);
            var endX = accentLeft + accentRect.width - ICON_SIZE + TRAIL;
            var travel = Math.max(endX - startX, 60);
      
            icon.style.left = startX + 'px';
            icon.style.top = (accentTop + accentRect.height - ICON_SIZE * 0.72) + 'px';
      
            glow.style.left = accentLeft + 'px';
            glow.style.top = accentTop + 'px';
            glow.style.width = accentRect.width + 'px';
            glow.style.height = accentRect.height + 'px';
      
            var startFrac = Math.min(Math.max((accentLeft - startX) / travel, 0), 1);
            var endFrac = Math.min(Math.max((accentLeft + accentRect.width - startX) / travel, startFrac + 0.05), 1);
      
            var DURATION = 2500; // sanfte, ruhige Gleitbewegung – kein Ruckeln
            var HOLD = 500;      // kurzes Verweilen am Ende der Zeile
            var FADE = 400;
      
            icon.animate(
              [
                { transform: 'translateX(0)', opacity: 0, offset: 0 },
                { transform: 'translateX(0)', opacity: 1, offset: 0.06 },
                { transform: 'translateX(' + travel + 'px)', opacity: 1, offset: 1 }
              ],
              { duration: DURATION, easing: 'cubic-bezier(0.45, 0, 0.2, 1)', fill: 'forwards' }
            );
      
            glow.animate(
              [
                { opacity: 0, offset: 0 },
                { opacity: 0, offset: Math.max(startFrac - 0.03, 0) },
                { opacity: 1, offset: startFrac },
                { opacity: 1, offset: endFrac },
                { opacity: 0, offset: Math.min(endFrac + 0.05, 1) },
                { opacity: 0, offset: 1 }
              ],
              { duration: DURATION, easing: 'linear', fill: 'forwards' }
            );
      
            setTimeout(function () {
              icon.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE, easing: 'ease-in', fill: 'forwards' });
            }, DURATION + HOLD);
      
            setTimeout(function () {
              icon.remove();
              glow.remove();
            }, DURATION + HOLD + FADE + 150);
          };
      
          // Erst starten, wenn die Webfonts geladen sind – sonst würde die Messung
          // der Textbreite auf der Fallback-Schrift beruhen und beim Font-Swap
          // nicht mehr zur tatsächlichen Textposition passen.
          if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(function () {
              requestAnimationFrame(function () { requestAnimationFrame(run); });
            }).catch(run);
          } else {
            setTimeout(run, 300);
          }
        })();
      
        // ---------- Leistungskacheln: sanftes Auf-/Zuklappen ----------
        // Klick auf die ganze Kachel ODER auf den "Im Detail enthalten"-Button
        // öffnet/schließt die Liste. Die native <details>-Semantik bleibt erhalten
        // (wichtig für Screenreader), aber statt des abrupten Standard-Verhaltens
        // wird die Höhe/Opazität der Liste weich animiert (Fade-in + Slide-down).
        // Tastaturbedienung läuft weiterhin nativ über den fokussierbaren
        // <summary>-Button; bei reduzierter Bewegung wird sofort umgeschaltet,
        // ganz ohne Animation.
        (function serviceCardExpand() {
          var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      
          document.querySelectorAll('.service-card details.service-more').forEach(function (details) {
            var summary = details.querySelector('summary');
            var body = details.querySelector('.service-more-body');
            var card = details.closest('.service-card');
            if (!summary || !body || !card) return;
      
            var animating = false;
      
            var open = function () {
              if (animating || details.open) return;
              animating = true;
              details.open = true;
              var target = body.scrollHeight;
              if (reduceMotion) {
                body.style.height = '';
                body.style.opacity = '';
                animating = false;
                return;
              }
              body.style.overflow = 'hidden';
              body.style.height = '0px';
              body.style.opacity = '0';
              body.style.transform = 'translateY(-6px)';
              // Reflow erzwingen, damit der Browser den Startwert wirklich rendert,
              // bevor der Übergang zum Zielwert beginnt.
              body.offsetHeight;
              body.style.transition = 'height 0.4s ease-out, opacity 0.35s ease-out, transform 0.35s ease-out';
              body.style.height = target + 'px';
              body.style.opacity = '1';
              body.style.transform = 'translateY(0)';
              var onEnd = function (e) {
                if (e && e.target !== body) return;
                body.style.height = '';
                body.style.overflow = '';
                body.style.transition = '';
                body.style.transform = '';
                body.removeEventListener('transitionend', onEnd);
                animating = false;
              };
              body.addEventListener('transitionend', onEnd);
            };
      
            var close = function () {
              if (animating || !details.open) return;
              animating = true;
              if (reduceMotion) {
                details.open = false;
                animating = false;
                return;
              }
              var current = body.scrollHeight;
              body.style.overflow = 'hidden';
              body.style.height = current + 'px';
              body.style.opacity = '1';
              body.style.transform = 'translateY(0)';
              body.offsetHeight;
              body.style.transition = 'height 0.35s ease-out, opacity 0.3s ease-out, transform 0.3s ease-out';
              body.style.height = '0px';
              body.style.opacity = '0';
              body.style.transform = 'translateY(-6px)';
              var onEnd = function (e) {
                if (e && e.target !== body) return;
                details.open = false;
                body.style.height = '';
                body.style.overflow = '';
                body.style.transition = '';
                body.style.transform = '';
                body.removeEventListener('transitionend', onEnd);
                animating = false;
              };
              body.addEventListener('transitionend', onEnd);
            };
      
            var toggle = function () {
              if (details.open) { close(); } else { open(); }
            };
      
            // Klick auf den Button selbst: natives Toggle-Verhalten abfangen und
            // stattdessen animiert umschalten.
            summary.addEventListener('click', function (e) {
              e.preventDefault();
              toggle();
            });
      
            // Klick irgendwo sonst auf die Kachel: ebenfalls umschalten – außer der
            // Mensch markiert gerade Text (dann soll die Kachel nicht zuklappen).
            card.addEventListener('click', function (e) {
              if (e.target.closest('summary')) return; // schon oben behandelt
              if (window.getSelection && String(window.getSelection()).length > 0) return;
              toggle();
            });
          });
        })();

        // ---------- Modal / Pop-up-Overlay ----------
        // Generische, barrierefreie Dialog-Logik:
        //  * Öffnen  über jedes Element mit [data-modal-open="<id>"]
        //  * Schließen über [data-modal-close] (X-Button + Backdrop), Escape
        //    und Klick auf den abgedunkelten Hintergrund.
        //  * Fokus wandert beim Öffnen in den Dialog, wird beim Schließen an das
        //    auslösende Element zurückgegeben, und bleibt dazwischen im Dialog
        //    gefangen (Tab / Shift+Tab). Der Rest der Seite wird für Screenreader
        //    per aria-hidden ausgeblendet.
        (function modalDialogs() {
          // Ausloeser sind die "Im Detail enthalten +"-Buttons der Leistungskacheln
          // (Klasse .service-more-trigger) sowie jedes weitere Element mit
          // [data-modal-open="<modal-id>"]. Doppelte werden entfernt.
          var openers = Array.prototype.slice.call(
            document.querySelectorAll('.service-more-trigger[data-modal-open], [data-modal-open]')
          ).filter(function (el, i, arr) { return arr.indexOf(el) === i; });
          if (!openers.length) return;

          var FOCUSABLE = 'a[href], area[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
          var activeModal = null;
          var activeTrigger = null;
          var inertKids = [];
          // Scroll-Position beim Oeffnen merken, damit die Seite beim Schliessen
          // exakt dort bleibt (sonst springt sie zum "Im Detail enthalten"-Button,
          // wenn das Pop-up per Klick auf die Kachel geoeffnet wurde).
          var savedScrollY = null;

          function focusableIn(root) {
            return Array.prototype.slice.call(root.querySelectorAll(FOCUSABLE)).filter(function (el) {
              return el.offsetWidth > 0 || el.offsetHeight > 0 || el === document.activeElement;
            });
          }

          function setBackgroundInert(on) {
            if (on) {
              inertKids = [];
              Array.prototype.slice.call(document.body.children).forEach(function (el) {
                if (el === activeModal || el.tagName === 'SCRIPT') return;
                inertKids.push({ el: el, prev: el.getAttribute('aria-hidden') });
                el.setAttribute('aria-hidden', 'true');
              });
            } else {
              inertKids.forEach(function (rec) {
                if (rec.prev === null) rec.el.removeAttribute('aria-hidden');
                else rec.el.setAttribute('aria-hidden', rec.prev);
              });
              inertKids = [];
            }
          }

          function onKeydown(e) {
            if (!activeModal) return;
            if (e.key === 'Escape' || e.key === 'Esc') {
              e.preventDefault();
              closeModal();
              return;
            }
            if (e.key === 'Tab') {
              var f = focusableIn(activeModal);
              if (!f.length) { e.preventDefault(); return; }
              var first = f[0];
              var last = f[f.length - 1];
              if (e.shiftKey && (document.activeElement === first || !activeModal.contains(document.activeElement))) {
                e.preventDefault();
                last.focus();
              } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
              }
            }
          }

          function openModal(id, trigger) {
            var modal = document.getElementById(id);
            if (!modal || activeModal) return;
            activeModal = modal;
            // Der ausloesende "Im Detail enthalten +"-Button wird gemerkt, damit der
            // Fokus beim Schliessen exakt dorthin zurueckkehrt. Fallback: der Button,
            // dessen data-modal-open auf dieses Modal zeigt.
            activeTrigger = trigger
              || document.querySelector('.service-more-trigger[data-modal-open="' + id + '"]')
              || document.querySelector('[data-modal-open="' + id + '"]')
              || null;
            savedScrollY = window.pageYOffset;
            modal.hidden = false;
            modal.setAttribute('aria-hidden', 'false');
            document.body.classList.add('modal-open');
            setBackgroundInert(true);
            if (activeTrigger) activeTrigger.setAttribute('aria-expanded', 'true');
            var f = focusableIn(modal);
            var dialog = modal.querySelector('[role="dialog"]') || modal;
            (f.length ? f[0] : dialog).focus();
            document.addEventListener('keydown', onKeydown, true);
          }

          function closeModal(navigating) {
            if (!activeModal) return;
            var modal = activeModal;
            var trigger = activeTrigger;
            document.removeEventListener('keydown', onKeydown, true);
            setBackgroundInert(false);
            modal.hidden = true;
            modal.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('modal-open');
            activeModal = null;
            activeTrigger = null;
            // Fokus zurueck auf den ausloesenden Button (X, Backdrop, Escape und
            // "Zurueck zur Uebersicht" landen alle hier).
            if (trigger && typeof trigger.focus === 'function') {
              trigger.setAttribute('aria-expanded', 'false');
              try { trigger.focus({ preventScroll: true }); } catch (err) { trigger.focus(); }
            }
            var y = savedScrollY;
            savedScrollY = null;
            // Fuehrt der Klick zu einem Link-Ziel (z. B. #kontakt), springt der
            // Browser selbst dorthin – dann die alte Position nicht wiederherstellen.
            if (y !== null && !navigating) {
              // 'instant' umgeht das globale scroll-behavior: smooth.
              try { window.scrollTo({ top: y, left: 0, behavior: 'instant' }); }
              catch (err) { window.scrollTo(0, y); }
            }
          }

          openers.forEach(function (btn) {
            btn.addEventListener('click', function (e) {
              e.preventDefault();
              openModal(btn.getAttribute('data-modal-open'), btn);
            });
          });

          // Fuer Modals, die per Skript geoeffnet werden (z. B. das
          // Event-Anmelde-Modal aus dem Veranstaltungs-Panel heraus).
          window.AGModal = { open: openModal, close: closeModal };

          Array.prototype.slice.call(document.querySelectorAll('.modal')).forEach(function (modal) {
            modal.setAttribute('aria-hidden', 'true');
            modal.addEventListener('click', function (e) {
              var closer = e.target.closest('[data-modal-close]');
              if (!closer) return;
              // Ein echter Link (z. B. der CTA-Button) darf nach dem Schließen
              // noch zu seinem Ziel navigieren – deshalb hier kein preventDefault.
              var isLink = closer.tagName === 'A' && closer.getAttribute('href');
              if (!isLink) e.preventDefault();
              closeModal(!!isLink);
            });
          });

          // Klick irgendwo auf die Genuss-Kachel (außer auf Text-Markierung) öffnet
          // das Pop-up ebenfalls – wie bei den anderen Kacheln der Klick aufs Auf-/
          // Zuklappen wirkt.
          openers.forEach(function (btn) {
            var card = btn.closest('.service-card');
            if (!card) return;
            card.addEventListener('click', function (e) {
              if (e.target.closest('[data-modal-open]')) return;
              if (window.getSelection && String(window.getSelection()).length > 0) return;
              openModal(btn.getAttribute('data-modal-open'), btn);
            });
          });
        })();

        // ---------- "Ihr Alltagsprofil"-Widget: 4-Schritte-Mini-Quiz ----------
        // Rein clientseitig, ohne Speicherung: Für wen -> Bedürfnis -> Charakter ->
        // Multi-Match-Ergebnis (Haupttyp + 2 ergänzende Facetten aus anderen
        // Kategorien). Icons nutzen dieselben Form-Gesicht-SVGs wie die Matching-
        // Hinweise auf den Leistungskacheln, damit die Bildsprache konsistent bleibt.
        (function alltagsprofilWidget() {
          var widget = document.getElementById('profileWidget');
          if (!widget) return;

          var panels = {
            1: widget.querySelector('[data-panel="1"]'),
            2: widget.querySelector('[data-panel="2"]'),
            3: widget.querySelector('[data-panel="3"]'),
            4: widget.querySelector('[data-panel="4"]'),
            5: widget.querySelector('[data-panel="5"]')
          };
          var dots = Array.prototype.slice.call(widget.querySelectorAll('[data-step-dot]'));
          var resultAvatar = widget.querySelector('[data-result-avatar]');
          var resultMain = widget.querySelector('[data-result-main]');
          var resultFacets = widget.querySelector('[data-result-facets]');
          var resultText = widget.querySelector('[data-result-text]');
          var restartBtn = widget.querySelector('[data-profile-restart]');
          var typeOptions = widget.querySelector('[data-type-options]');
          if (!panels[1] || !panels[2] || !panels[3] || !panels[4] || !panels[5] || !resultAvatar || !resultMain || !resultFacets || !resultText) return;

          // Alle zwoelf Alltagsgestalter-Persoenlichkeiten (siehe ueber-uns.html),
          // gruppiert nach den vier Leistungsbereichen. Das Icon ist je Typ die
          // Charakter-Grafik unter /charaktere/<id>.svg.
          var PERSONAS = {
            ruhepol: { label: 'Der Ruhepol', tagline: 'bringt Gelassenheit', trait: 'ruhig und gelassen', category: 'ruhe' },
            organisierte: { label: 'Die Organisierte', tagline: 'liebt Struktur und Listen', trait: 'verlässlich und strukturiert', category: 'ruhe' },
            tueftler: { label: 'Der Tüftler', tagline: 'kriegt alles irgendwie hin', trait: 'praktisch und findig', category: 'ruhe' },
            erzaehlerin: { label: 'Die Erzählerin', tagline: 'hat für jeden eine Geschichte', trait: 'herzlich und gesprächig', category: 'gesellschaft' },
            fruehaufsteher: { label: 'Der Frühaufsteher', tagline: 'startet voller Energie', trait: 'tatkräftig und voller Energie', category: 'gesellschaft' },
            entdecker: { label: 'Der Entdecker', tagline: 'probiert gern Neues aus', trait: 'neugierig und unternehmungslustig', category: 'gesellschaft' },
            buecherwurm: { label: 'Der Bücherwurm', tagline: 'liest für sein Leben gern', trait: 'belesen und nachdenklich', category: 'aktivitaet' },
            kreative: { label: 'Die Kreative', tagline: 'sieht das Schöne in allem', trait: 'fantasievoll mit Blick fürs Schöne', category: 'aktivitaet' },
            musikliebhaberin: { label: 'Die Musikliebhaberin', tagline: 'hat immer einen guten Ton', trait: 'musikalisch und lebensfroh', category: 'aktivitaet' },
            geniesserin: { label: 'Die Genießerin', tagline: 'freut sich über die kleinen Dinge', trait: 'genussvoll und achtsam', category: 'genuss' },
            gartenfreund: { label: 'Der Gartenfreund', tagline: 'blüht im Grünen auf', trait: 'naturverbunden und geduldig', category: 'genuss' },
            gastgeber: { label: 'Der Gastgeber', tagline: 'macht jeden Geburtstag zum Fest', trait: 'gesellig und festlich', category: 'genuss' }
          };
          Object.keys(PERSONAS).forEach(function (k) { PERSONAS[k].id = k; });
          var CATEGORY_TYPES = {
            ruhe: ['ruhepol', 'organisierte', 'tueftler'],
            gesellschaft: ['erzaehlerin', 'fruehaufsteher', 'entdecker'],
            aktivitaet: ['buecherwurm', 'kreative', 'musikliebhaberin'],
            genuss: ['geniesserin', 'gartenfreund', 'gastgeber']
          };
          var CATEGORY_ORDER = ['ruhe', 'gesellschaft', 'genuss', 'aktivitaet'];
          // Je Kategorie der Alltagstyp, der als ergaenzende Facette auftaucht,
          // wenn diese Kategorie NICHT der gewaehlte Haupt-Charakter ist - bewusst
          // andere Typen als die vier direkt waehlbaren, damit das Ergebnis wie
          // eine echte Erweiterung wirkt statt die eigene Auswahl zu wiederholen.
          var FACET_REP = { ruhe: 'tueftler', gesellschaft: 'entdecker', genuss: 'gartenfreund', aktivitaet: 'buecherwurm' };
          var MOOD_LABEL = {
            ruhe: 'Haushalt & Zuhause',
            gesellschaft: 'Termine, Wege & Begleitung',
            aktivitaet: 'Aktiv bleiben & Freizeit',
            genuss: 'Essen, Kochen & Lieblingsrezepte'
          };
          var PG_LABEL = { ja: 'ja, vorhanden', nein: 'noch nicht', unklar: 'noch unklar' };
          var WHO_LABEL = { self: 'für mich selbst', angehoerige: 'für meine Eltern / Angehörige' };

          var state = { who: null, moods: [], mainId: null, pg: null };

          function iconFor(persona) {
            return '<img src="/charaktere/' + persona.id + '.svg" alt="">';
          }

          function showPanel(step) {
            Object.keys(panels).forEach(function (key) {
              var isActive = Number(key) === step;
              panels[key].classList.toggle('is-active', isActive);
              panels[key].hidden = !isActive;
            });
            dots.forEach(function (dot) {
              var dotStep = Number(dot.getAttribute('data-step-dot'));
              dot.classList.toggle('is-active', dotStep === step);
              dot.classList.toggle('is-done', dotStep < step);
            });
          }

          function lcFirst(str) { return str.charAt(0).toLowerCase() + str.slice(1); }

          // Uebergabe ans Kontaktformular: Das Ergebnis wird als Vorschlag in das
          // Nachrichtenfeld geschrieben, solange dort nichts Eigenes steht.
          function primeContactHandoff(main, facet1, facet2) {
            var ta = document.querySelector('#contactForm textarea[name="nachricht"]');
            if (!ta) return;
            if (ta.value.trim() && ta.getAttribute('data-autofill') !== '1') return;
            ta.value = [
              'Mein Alltagsprofil:',
              '– Unterstützung gesucht: ' + (WHO_LABEL[state.who] || '-'),
              '– Entlastung gewünscht bei: ' + (state.moods.map(function (m) { return MOOD_LABEL[m]; }).join(', ') || '-'),
              '– Pflegegrad: ' + (PG_LABEL[state.pg] || '-'),
              '– Passender Begleiter-Mix: ' + main.label + ', ' + facet1.label + ' & ' + facet2.label
            ].join('\n');
            ta.setAttribute('data-autofill', '1');
            if (!ta.hasAttribute('data-autofill-bound')) {
              ta.setAttribute('data-autofill-bound', '1');
              ta.addEventListener('input', function () { ta.removeAttribute('data-autofill'); });
            }
          }

          function showResult() {
            var main = PERSONAS[state.mainId];
            if (!main) return;
            // Ergaenzende Figuren: zuerst die weiteren gewaehlten Bereiche, danach
            // (falls weniger als zwei) die uebrigen Bereiche in fester Reihenfolge.
            var others = state.moods.filter(function (c) { return c !== main.category; });
            CATEGORY_ORDER.forEach(function (c) {
              if (c !== main.category && others.indexOf(c) === -1) others.push(c);
            });
            var facet1 = PERSONAS[FACET_REP[others[0]]];
            var facet2 = PERSONAS[FACET_REP[others[1]]];

            resultAvatar.innerHTML = iconFor(main);
            resultMain.textContent = main.label;
            resultFacets.innerHTML = '';
            [facet1, facet2].forEach(function (facet) {
              var chip = document.createElement('span');
              chip.className = 'profile-facet-chip';
              chip.innerHTML = iconFor(facet) + '<span>' + facet.label + '</span>';
              resultFacets.appendChild(chip);
            });
            resultText.innerHTML = 'Wir empfehlen Ihnen eine Begleitung wie <strong>' + lcFirst(main.label) + '</strong> – ' + main.trait +
              '. Dazu passen <strong>' + lcFirst(facet1.label) + '</strong> und <strong>' + lcFirst(facet2.label) + '</strong>.';

            primeContactHandoff(main, facet1, facet2);
            showPanel(5);
          }

          var TYPE_REP = { ruhe: 'ruhepol', gesellschaft: 'erzaehlerin', aktivitaet: 'kreative', genuss: 'geniesserin' };

          function renderTypeOptions(categories) {
            if (!typeOptions) return;
            typeOptions.innerHTML = '';
            var ids = categories.length === 1
              ? (CATEGORY_TYPES[categories[0]] || [])
              : categories.map(function (c) { return TYPE_REP[c]; });
            ids.forEach(function (id) {
              var p = PERSONAS[id];
              var btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'profile-option profile-option-type';
              btn.setAttribute('data-persona', id);
              btn.innerHTML = '<img class="profile-option-emoji" src="/charaktere/' + id + '.svg" alt="" aria-hidden="true">' +
                '<span class="profile-option-text"><strong>' + p.label + '</strong><span class="profile-option-sub">' + p.tagline + '</span></span>';
              typeOptions.appendChild(btn);
            });
          }

          var moodButtons = Array.prototype.slice.call(widget.querySelectorAll('[data-mood]'));
          var moodAllBtn = widget.querySelector('[data-mood-all]');
          var moodNextBtn = widget.querySelector('[data-moods-next]');

          function syncMoodUI() {
            moodButtons.forEach(function (b) {
              var on = state.moods.indexOf(b.getAttribute('data-mood')) !== -1;
              b.classList.toggle('is-selected', on);
              b.setAttribute('aria-pressed', on ? 'true' : 'false');
            });
            var all = state.moods.length === moodButtons.length;
            if (moodAllBtn) {
              moodAllBtn.classList.toggle('is-selected', all);
              moodAllBtn.setAttribute('aria-pressed', all ? 'true' : 'false');
            }
            if (moodNextBtn) moodNextBtn.disabled = state.moods.length === 0;
          }

          function reset() {
            state = { who: null, moods: [], mainId: null, pg: null };
            syncMoodUI();
            showPanel(1);
          }

          widget.querySelectorAll('[data-who]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              state.who = btn.getAttribute('data-who');
              showPanel(2);
            });
          });
          moodButtons.forEach(function (btn) {
            btn.addEventListener('click', function () {
              var m = btn.getAttribute('data-mood');
              var i = state.moods.indexOf(m);
              if (i === -1) state.moods.push(m); else state.moods.splice(i, 1);
              syncMoodUI();
            });
          });
          if (moodAllBtn) {
            moodAllBtn.addEventListener('click', function () {
              state.moods = state.moods.length === moodButtons.length
                ? []
                : moodButtons.map(function (b) { return b.getAttribute('data-mood'); });
              syncMoodUI();
            });
          }
          if (moodNextBtn) {
            moodNextBtn.addEventListener('click', function () {
              if (!state.moods.length) return;
              renderTypeOptions(state.moods);
              showPanel(3);
            });
          }
          if (typeOptions) {
            typeOptions.addEventListener('click', function (e) {
              var btn = e.target.closest('[data-persona]');
              if (!btn) return;
              state.mainId = btn.getAttribute('data-persona');
              showPanel(4);
            });
          }
          widget.querySelectorAll('[data-pg]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              state.pg = btn.getAttribute('data-pg');
              showResult();
            });
          });
          widget.querySelectorAll('[data-profile-back]').forEach(function (btn) {
            btn.addEventListener('click', function () {
              showPanel(Number(btn.getAttribute('data-profile-back')));
            });
          });
          if (restartBtn) restartBtn.addEventListener('click', reset);
        })();

        // ---------- Veranstaltungen: Panel, Filter & Anmeldung ----------
        // Nutzt die vorhandene, generische Modal-Logik (siehe modalDialogs
        // oben) fuer Oeffnen/Schliessen/Fokus-Falle/ESC/Backdrop-Klick - der
        // Trigger-Button braucht dafuer nur [data-modal-open="eventsPanel"].
        (function eventsFeature() {
          var panel = document.getElementById('eventsPanel');
          var list = panel ? panel.querySelector('[data-events-list]') : null;
          var tabs = panel ? Array.prototype.slice.call(panel.querySelectorAll('[data-event-filter]')) : [];
          if (!panel || !list) return;

          var EVENT_ICONS = {clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', pin: '<path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>', coffee: '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9z"/><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M8 3v3M12 3v3"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', euro: '<circle cx="12" cy="12" r="9"/><path d="M15.5 9a4 4 0 1 0 0 6M7.5 11h6M7.5 13.5h6"/>', book: '<path d="M12 6.5C10.5 5 8 4.5 3.5 4.5v13c4.5 0 7 .5 8.5 2 1.5-1.5 4-2 8.5-2v-13C16 4.5 13.5 5 12 6.5z"/><path d="M12 6.5v13"/>', palette: '<path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.3-.3-.4-.5-.8-.5-1.3 0-.9.7-1.7 1.7-1.7H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7" r="1"/>'};
          function eventIcon(name) {
            return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + EVENT_ICONS[name] + '</svg>';
          }

          function findEvent(id) {
            for (var i = 0; i < ALLTAGSGESTALTER_EVENTS.length; i++) {
              if (ALLTAGSGESTALTER_EVENTS[i].id === id) return ALLTAGSGESTALTER_EVENTS[i];
            }
            return null;
          }

          // Es gibt (noch) kein eigenes Kontaktformular - "#kontakt" fuehrt
          // zum Footer mit einem mailto-Link. Betreff/Text werden vor dem
          // Hinscrollen mit den Termin-Angaben vorausgefuellt.
          function primeSignupMail(evt) {
            var mailLink = document.querySelector('a[href^="mailto:info@alltagsgestalter.de"]');
            if (!mailLink || !evt) return;
            var subject = 'Anmeldung: ' + evt.title;
            var bodyLines = [
              'Hallo Alltagsgestalter-Team,',
              '',
              'ich möchte mich gern für folgende Veranstaltung anmelden:',
              '„' + evt.title + '“',
              evt.time ? ('Termin: ' + evt.time) : null,
              evt.location ? ('Ort: ' + evt.location) : null,
              '',
              'Bitte bestätigen Sie mir die Teilnahme.'
            ].filter(function (line) { return line !== null; });
            mailLink.href = 'mailto:info@alltagsgestalter.de?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bodyLines.join('\n'));
          }

          function goToContact() {
            var target = document.getElementById('kontakt');
            if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }

          function renderList(filter) {
            var now = new Date();
            var todayISO = now.getFullYear() + '-' + ('0' + (now.getMonth() + 1)).slice(-2) + '-' + ('0' + now.getDate()).slice(-2);
            var items = ALLTAGSGESTALTER_EVENTS
              .filter(function (evt) { return evt.dateISO >= todayISO; })
              .filter(function (evt) { return filter === 'all' || evt.categories.indexOf(filter) !== -1; })
              .slice()
              .sort(function (a, b) { return a.dateISO < b.dateISO ? -1 : a.dateISO > b.dateISO ? 1 : 0; });

            list.innerHTML = '';

            if (!items.length) {
              var empty = document.createElement('p');
              empty.className = 'events-empty';
              empty.textContent = filter === 'all' ? 'Aktuell sind keine Termine geplant. Neue Termine folgen in Kürze.' : 'Aktuell keine Termine in dieser Kategorie.';
              list.appendChild(empty);
              return;
            }

            items.forEach(function (evt) {
              var card = document.createElement('article');
              card.className = 'event-card';

              var meta = ['<li>' + eventIcon('clock') + ' ' + evt.time + '</li>'];
              if (evt.location) meta.push('<li>' + eventIcon('pin') + ' ' + evt.location + '</li>');
              if (evt.cost) meta.push('<li>' + eventIcon('euro') + ' ' + evt.cost + '</li>');

              var descriptionHtml = evt.description.map(function (p) { return '<p>' + p + '</p>'; }).join('');

              card.innerHTML =
                '<div class="event-card-date" aria-hidden="true"><span class="event-card-day">' + evt.day + '</span><span class="event-card-month">' + evt.month + '</span></div>' +
                '<div class="event-card-body">' +
                  '<h3 class="event-card-title">' + evt.title + '</h3>' +
                  (evt.highlight ? '<p class="event-card-highlight">' + evt.highlight + '</p>' : '') +
                  '<p class="event-card-summary">' + evt.summary + '</p>' +
                  '<ul class="event-card-meta">' + meta.join('') + '</ul>' +
                  '<details class="event-card-more"><summary>Mehr erfahren</summary><div class="event-card-description">' + descriptionHtml + '</div></details>' +
                  '<button type="button" class="btn btn-primary event-card-signup">Zu diesem Termin anmelden</button>' +
                '</div>';

              var signupBtn = card.querySelector('.event-card-signup');
              signupBtn.addEventListener('click', function () {
                startEventSignup(evt, signupBtn);
              });

              list.appendChild(card);
            });
          }

          tabs.forEach(function (tab) {
            tab.addEventListener('click', function () {
              tabs.forEach(function (t) {
                var active = t === tab;
                t.classList.toggle('is-active', active);
                t.setAttribute('aria-pressed', active ? 'true' : 'false');
              });
              renderList(tab.getAttribute('data-event-filter'));
            });
          });

          renderList('all');

          // Oeffnet das Event-Anmelde-Modal (siehe eventSignupForm() weiter
          // unten). Ist eventuell noch ein anderes Modal offen (das
          // Termine-Panel), wird es zuerst geschlossen. Fallback ohne
          // AGModal/Formular: vorbefuellte mailto:-Anmeldung.
          function startEventSignup(evt, trigger) {
            if (window.AGEventSignup) {
              window.AGEventSignup(evt, trigger);
              return;
            }
            primeSignupMail(evt);
            var closeBtn = panel.querySelector('.modal__close');
            if (closeBtn) closeBtn.click();
            window.setTimeout(goToContact, 150);
          }

          // Direkter "Zu diesem Termin anmelden"-Button im Veranstaltungs-
          // Teaser (ausserhalb des Panels).
          document.querySelectorAll('[data-event-signup]').forEach(function (btn) {
            btn.addEventListener('click', function (e) {
              e.preventDefault();
              startEventSignup(findEvent(btn.getAttribute('data-event-signup')), btn);
            });
          });
        })();

        // ---------- Formular-Anbindung (Kontakt + Event-Anmeldung) ----------
        // Beide Formulare posten an unseren eigenen PHP-Spam-Proxy
        // (api/send-to-apps-script.php). Der prueft/rate-limitet die Anfrage
        // serverseitig und leitet sie dann an die Google-Apps-Script-Web-App
        // weiter (siehe api/README.md). Er liefert dieselbe JSON-Struktur
        // ({ok: true/false, ...}) zurueck, daher bleibt die Logik hier gleich.
        // Bewusst ohne Content-Type-Header => "simple request".
        var CONTACT_ENDPOINT = '/api/send-to-apps-script.php';

        function postToAppsScript(payload) {
          if (!CONTACT_ENDPOINT) {
            return Promise.reject(new Error('Kein Endpoint konfiguriert.'));
          }
          var ctrl = ('AbortController' in window) ? new AbortController() : null;
          var timer = window.setTimeout(function () { if (ctrl) ctrl.abort(); }, 12000);
          return fetch(CONTACT_ENDPOINT, {
            method: 'POST',
            body: JSON.stringify(payload),
            redirect: 'follow',
            signal: ctrl ? ctrl.signal : undefined
          }).then(function (r) {
            window.clearTimeout(timer);
            return r.json().then(function (data) {
              data = data || {};
              // Apps-Script-Antworten sind uneinheitlich - Erfolg an mehreren
              // moeglichen Feldern erkennen, sonst greift der Fallback.
              var s = String(data.status || data.result || '').toLowerCase();
              data.ok = data.ok === true || s === 'success' || s === 'ok';
              return data;
            }, function () {
              return { ok: r.ok };
            });
          }, function (err) {
            window.clearTimeout(timer);
            throw err;
          });
        }

        function setFormFeedback(el, kind, html) {
          el.innerHTML = html;
          el.hidden = false;
          el.classList.remove('is-error', 'is-success', 'is-pending');
          if (kind) el.classList.add('is-' + kind);
        }

        // ---------- Kontakt-/Anfrage-Formular ----------
        (function contactForm() {
          var form = document.getElementById('contactForm');
          if (!form) return;

          var feedback = form.querySelector('.contact-feedback');
          var submitBtn = form.querySelector('.contact-submit');

          // Buttons mit data-prefill-type (z. B. "Jetzt initiativ bewerben") wählen beim Klick
          // den passenden Anfrage-Typ vor; der Anker-Scroll zum Formular läuft separat.
          Array.prototype.forEach.call(document.querySelectorAll('[data-prefill-type]'), function (trigger) {
            trigger.addEventListener('click', function () {
              var wanted = trigger.getAttribute('data-prefill-type');
              var known = Array.prototype.some.call(form.anfrageTyp.options, function (o) { return o.value === wanted; });
              if (!known) return;
              form.anfrageTyp.value = wanted;
              window.setTimeout(function () {
                try { form.anfrageTyp.focus({ preventScroll: true }); } catch (err) { form.anfrageTyp.focus(); }
              }, 700);
            });
          });

          function mailtoHref(d) {
            var subject = 'Anfrage über die Website – ' + (d.vorname ? d.vorname + ' ' : '') + d.nachname;
            var body = [
              'Anfrage-Typ: ' + d.anfrageTyp,
              'Anrede: ' + (d.anrede || '–'),
              'Name: ' + (d.vorname + ' ' + d.nachname).trim(),
              'Telefon: ' + (d.telefon || '–'),
              'E-Mail: ' + (d.email || '–'),
              '',
              d.nachricht || ''
            ].join('\n');
            return 'mailto:info@alltagsgestalter.de?subject=' + encodeURIComponent(subject) +
              '&body=' + encodeURIComponent(body);
          }

          function fallback(d) {
            submitBtn.disabled = false;
            setFormFeedback(feedback, 'error',
              'Das Formular ließ sich gerade nicht senden. Bitte schicken Sie uns Ihre Anfrage ' +
              'kurz direkt: <a href="' + mailtoHref(d) + '">per E-Mail</a> – oder rufen Sie an: ' +
              '<a href="tel:+4915120147853">0151 20147853</a>.');
          }

          form.addEventListener('submit', function (e) {
            e.preventDefault();
            var d = {
              anfrageTyp: form.anfrageTyp.value,
              anrede: form.anrede.value,
              vorname: form.vorname.value.trim(),
              nachname: form.nachname.value.trim(),
              telefon: form.telefon.value.trim(),
              email: form.email.value.trim(),
              nachricht: form.nachricht.value.trim(),
              company: form.company.value // Honeypot
            };

            if (!d.nachname) {
              setFormFeedback(feedback, 'error', 'Bitte geben Sie mindestens Ihren Nachnamen an.');
              form.nachname.focus();
              return;
            }
            if (!d.email && !d.telefon) {
              setFormFeedback(feedback, 'error', 'Bitte hinterlassen Sie eine Telefonnummer oder E-Mail-Adresse.');
              form.telefon.focus();
              return;
            }
            if (!form.consent.checked) {
              setFormFeedback(feedback, 'error', 'Bitte bestätigen Sie die Einverständniserklärung.');
              return;
            }

            submitBtn.disabled = true;
            setFormFeedback(feedback, 'pending', 'Wird gesendet …');

            postToAppsScript(d).then(function (res) {
              if (res && res.ok) {
                form.reset();
                submitBtn.disabled = false;
                setFormFeedback(feedback, 'success',
                  'Vielen Dank! Ihre Anfrage ist bei uns eingegangen – wir melden uns persönlich bei Ihnen.');
              } else {
                fallback(d);
              }
            }).catch(function () { fallback(d); });
          });
        })();

        // ---------- Broschueren-Anforderung (Lead-Formular) ----------
        // Sendet mit anfrageTyp = data-brochure an den Proxy. Der liefert bei
        // Erfolg den Download-Link (download) zurueck, die Datei-URL steht
        // also nicht im Seitenquelltext. Das Apps Script schickt den Link
        // zusaetzlich per Mail (confirm: true).
        (function brochureForm() {
          var form = document.getElementById('brochureForm');
          if (!form) return;

          var feedback = form.querySelector('.contact-feedback');
          var submitBtn = form.querySelector('.contact-submit');
          var brochure = form.getAttribute('data-brochure') || 'Broschüre';

          function fallback() {
            submitBtn.disabled = false;
            var href = 'mailto:hannes.ferbert@alltagsgestalter.de?subject=' +
              encodeURIComponent('Bitte senden Sie mir die ' + brochure);
            setFormFeedback(feedback, 'error',
              'Das Formular ließ sich gerade nicht senden. Schreiben Sie uns kurz ' +
              '<a href="' + href + '">per E-Mail</a>, dann schicken wir Ihnen die Broschüre zu. ' +
              'Oder rufen Sie an: <a href="tel:+4915120147853">0151 20147853</a>.');
          }

          form.addEventListener('submit', function (e) {
            e.preventDefault();
            var d = {
              anfrageTyp: brochure,
              vorname: form.vorname.value.trim(),
              nachname: form.nachname.value.trim(),
              telefon: form.telefon.value.trim(),
              email: form.email.value.trim(),
              nachricht: brochure + ' angefordert. Info-Mail zur Pflegereform 2027: ' +
                (form.updates.checked ? 'ja' : 'nein'),
              updates: form.updates.checked,
              company: form.company.value // Honeypot
            };

            if (!d.nachname) {
              setFormFeedback(feedback, 'error', 'Bitte geben Sie Ihren Nachnamen an.');
              form.nachname.focus();
              return;
            }
            if (!d.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) {
              setFormFeedback(feedback, 'error', 'Bitte geben Sie eine gültige E-Mail-Adresse an.');
              form.email.focus();
              return;
            }
            if (!form.consent.checked) {
              setFormFeedback(feedback, 'error', 'Bitte bestätigen Sie die Einverständniserklärung.');
              return;
            }

            submitBtn.disabled = true;
            setFormFeedback(feedback, 'pending', 'Wird gesendet …');

            postToAppsScript(d).then(function (res) {
              if (res && res.ok && res.download) {
                form.reset();
                submitBtn.disabled = false;
                setFormFeedback(feedback, 'success',
                  'Vielen Dank! Hier ist Ihre Broschüre.' +
                  (res.confirm ? ' Den Link haben wir Ihnen zusätzlich per E-Mail geschickt.' : '') +
                  '<br><a class="btn btn-primary" href="' + res.download + '" download>' +
                  'PDF herunterladen</a>');
              } else {
                fallback();
              }
            }).catch(fallback);
          });
        })();

        // ---------- Event-Anmelde-Modal ----------
        // Wird aus dem Veranstaltungs-Teaser bzw. dem Termine-Panel heraus
        // geoeffnet (window.AGEventSignup). Sendet mit festem
        // anfrageTyp "Event-Anmeldung" + betreff (Kurzname des Termins) an
        // dieselbe Apps-Script-URL.
        (function eventSignupForm() {
          var modal = document.getElementById('eventSignupModal');
          var form = document.getElementById('eventSignupForm');
          if (!modal || !form) return;

          var feedback = form.querySelector('.contact-feedback');
          var submitBtn = form.querySelector('.contact-submit');
          var eventNameEl = modal.querySelector('[data-event-name]');
          var successBox = modal.querySelector('[data-signup-success]');
          var successText = modal.querySelector('[data-signup-success-text]');
          var successDefault = successText ? successText.textContent : '';
          var current = { display: eventNameEl ? eventNameEl.textContent.trim() : '', betreff: '' };

          function showForm() {
            if (successBox) successBox.hidden = true;
            form.hidden = false;
          }
          function showSuccess(withEmail) {
            if (successText) {
              successText.textContent = withEmail ? successDefault :
                'Vielen Dank für Ihre Anmeldung! Wir haben Ihre Daten erhalten und melden ' +
                'uns telefonisch bei Ihnen zur Bestätigung. Wir freuen uns auf Sie!';
            }
            form.hidden = true;
            if (successBox) successBox.hidden = false;
          }

          function formatDMY(iso) {
            var p = (iso || '').split('-');
            return p.length === 3 ? p[2] + '.' + p[1] + '.' + p[0] : (iso || '');
          }

          function eventMailtoHref(p, eventName) {
            var subject = 'Anmeldung: ' + (p.betreff || eventName);
            var body = [
              'Verbindliche Anmeldung zur Veranstaltung:',
              eventName,
              '',
              'Name: ' + (p.vorname + ' ' + p.nachname).trim(),
              'Telefon: ' + (p.telefon || '–'),
              'E-Mail: ' + (p.email || '–'),
              p.nachricht
            ].join('\n');
            return 'mailto:info@alltagsgestalter.de?subject=' + encodeURIComponent(subject) +
              '&body=' + encodeURIComponent(body);
          }

          function eventFallback(p, eventName) {
            submitBtn.disabled = false;
            setFormFeedback(feedback, 'error',
              'Die Anmeldung ließ sich gerade nicht senden. Bitte kurz direkt: ' +
              '<a href="' + eventMailtoHref(p, eventName) + '">per E-Mail anmelden</a> – ' +
              'oder anrufen: <a href="tel:+4915120147853">0151 20147853</a>.');
          }

          // Von aussen aufgerufen: Kontext setzen + Modal oeffnen.
          window.AGEventSignup = function (evt, trigger) {
            if (!evt) return;
            current.display = evt.title + ' (' + formatDMY(evt.dateISO) + ')';
            current.betreff = evt.betreff || evt.title;
            form.reset();
            feedback.hidden = true;
            feedback.className = 'contact-feedback';
            submitBtn.disabled = false;
            showForm();
            if (eventNameEl) eventNameEl.textContent = current.display;

            var reopen = function () {
              if (window.AGModal) window.AGModal.open('eventSignupModal', trigger || null);
            };
            if (window.AGModal && document.body.classList.contains('modal-open')) {
              window.AGModal.close();
              window.setTimeout(reopen, 60);
            } else {
              reopen();
            }
          };

          form.addEventListener('submit', function (e) {
            e.preventDefault();
            var vorname = form.vorname.value.trim();
            var nachname = form.nachname.value.trim();
            var email = form.email.value.trim();
            var telefon = form.telefon.value.trim();
            var personen = form.personen.value;
            var anmerkung = form.nachricht.value.trim();
            var eventName = current.display || (eventNameEl ? eventNameEl.textContent.trim() : '');

            if (!vorname || !nachname) {
              setFormFeedback(feedback, 'error', 'Bitte Vor- und Nachnamen angeben.');
              (vorname ? form.nachname : form.vorname).focus();
              return;
            }
            if (!email && !telefon) {
              setFormFeedback(feedback, 'error', 'Bitte E-Mail-Adresse oder Telefonnummer angeben.');
              form.email.focus();
              return;
            }
            if (!form.consent.checked) {
              setFormFeedback(feedback, 'error', 'Bitte bestätigen Sie die Einverständniserklärung.');
              return;
            }

            var payload = {
              anfrageTyp: 'Event-Anmeldung',
              betreff: current.betreff || eventName,
              anrede: '',
              vorname: vorname,
              nachname: nachname,
              telefon: telefon,
              email: email,
              // Strukturierte Zusatzfelder fuer die Bestaetigungs-Mail an
              // den Anmelder (das Apps Script nutzt sie fuer die Mail,
              // im Sheet stehen die Infos ohnehin in "nachricht"/"betreff").
              eventName: eventName,
              personen: personen,
              nachricht: 'Veranstaltung: ' + eventName +
                '\nAnzahl Personen: ' + personen +
                (anmerkung ? '\nAnmerkung/Fragen: ' + anmerkung : ''),
              company: form.company.value // Honeypot
            };

            submitBtn.disabled = true;
            setFormFeedback(feedback, 'pending', 'Anmeldung wird gesendet …');

            postToAppsScript(payload).then(function (res) {
              if (res && res.ok) {
                submitBtn.disabled = false;
                feedback.hidden = true;
                showSuccess(!!email);
              } else {
                eventFallback(payload, eventName);
              }
            }).catch(function () { eventFallback(payload, eventName); });
          });
        })();

        // ---------- "Nach oben"-Button ----------
        // Dezenter Floating-Button unten rechts; erscheint erst ab 400px
        // Scrolltiefe und scrollt sanft an den Seitenanfang.
        (function scrollTopButton() {
          if (document.getElementById('scrollTopBtn')) return;
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.id = 'scrollTopBtn';
          btn.className = 'scroll-top-btn';
          btn.setAttribute('aria-label', 'Nach oben scrollen');
          btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"></path></svg>';
          btn.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          });
          document.body.appendChild(btn);

          var shown = false;
          var ticking = false;
          function apply() {
            ticking = false;
            var should = (window.pageYOffset || document.documentElement.scrollTop || 0) > 400;
            if (should !== shown) {
              shown = should;
              btn.classList.toggle('is-visible', shown);
            }
          }
          window.addEventListener('scroll', function () {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(apply);
          }, { passive: true });
          apply();
        })();

    } catch (e) { console.error('Seiten-Skript:', e); }
});
