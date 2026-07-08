MVP
UI -> API Logic -> Rendering -> Error/Loading -> Polish

- Call API for a user
- Insert user name
- Press Search button
- Display user infromation (repos, followers)
- Display errors

Extra

- Fancy UI
- Filter users

Ticket #1 - Randare UI statica (Done):

- input
- search button
- container gol (care afiseaza cardul de profil, repos, errors)

Ticket #2 - Apelare/Obtinere API (Done):

- introdu input
- citeste username
- apeleaza API pe baza inputului
- obtinerea datelor cu async/await:
  - creeaza o functie async
  - foloseste await pentru fetch
  - transforma raspunsul cu await response.json()

Ticket #3 - Error Handling:

- prinde erorile in try/catch
- API !ok -> declanseaza eroare sau:
  - user inexistent/ 404
  - rate limit depasit
  - problema de retea
  - input gol

Ticket #4 - Loading State:

- apasa buton de cautare
- dezactiveaza buton de cautare
- activeaza animatie loading
- ascunde spinner activeaza buton
- foloseste finally pentru ascunderea spinnerului și reactivarea butonului

Ticket #5 - Randarea Datelor:

- DACA user EXISTA -> afiseaza
- randeaza profilul (avatar, nume, numar followers)
- apeleaza endpoint repos
- afiseaza cele mai recente 5 repos

Ticket #6 - Optimizare:

- implementeaza conceptul debounce la tastare pentru cautare instant a userilor pe evenimentul input.
- căutarea instant înlocuiește sau completează căutarea prin buton
- request-ul se face după ce utilizatorul nu mai tastează pentru o perioadă scurtă
- nu se face request pentru input gol
- se poate impune un minim de 2-3 caractere
