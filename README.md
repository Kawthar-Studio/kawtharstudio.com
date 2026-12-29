# kawtharstudio.com

Statische Firmenseite von Kawthar Studio (Dach für GoMosque, duas.pro). Kein Build: HTML + CSS, ausgeliefert über GitHub Pages.

## Einrichten (einmalig)

1. Domain `kawtharstudio.com` bei INWX kaufen.
2. GitHub: Organisation `kawtharstudio` anlegen (Kontakt-E-Mail `admin@kawtharstudio.com`), öffentliches Repo `kawtharstudio.com`, dieses Repo pushen. (Pages auf privaten Repos geht nur mit bezahltem Plan.)
3. Repo → Settings → Pages: Source „Deploy from a branch“, Branch `main`, Ordner `/`. Custom domain `kawtharstudio.com` (steht auch in `CNAME`), „Enforce HTTPS“ an, sobald das Zertifikat da ist.
4. Organisation → Settings → Pages: Domain `kawtharstudio.com` verifizieren (TXT-Eintrag), damit niemand sie auf eine andere Seite legen kann.
5. DNS bei INWX:
   - `@` A: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `@` AAAA: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - `www` CNAME: `kawtharstudio.github.io.`
   - Mail (mailbox.org): MX, SPF, DKIM, DMARC wie bei gomosque.app.

## Ändern

Dateien bearbeiten, committen, pushen: GitHub Pages veröffentlicht automatisch. Name und Adresse stehen in `impressum.html`, `datenschutz.html` und im Footer aller Seiten.
