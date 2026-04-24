    export function renderMovies(movies, containerId) {

        const moviesDiv = document.querySelector(containerId)

        moviesDiv.textContent = ""
        moviesDiv.classList.add("movie-row")

        movies.forEach(movie => {

            const card = document.createElement("div")
            card.classList.add("mb-3", "movie-card")

            const p = document.createElement("h3")
            p.textContent = movie.title

            const img = document.createElement("img")
            img.src = `https://image.tmdb.org/t/p/w200${movie.poster_path}`

            const date = document.createElement("p")
            date.textContent = movie.release_date

            const rating = document.createElement("p")
            rating.textContent = movie.vote_average

            const overview = document.createElement("p")
            overview.textContent = movie.overview
            overview.classList.add("overview")

            const button = document.createElement("button")
            button.textContent = "Läs mer"

            card.append(p)
            card.append(img)
            card.append(date)
            card.append(rating)

            if(containerId == "#movies") {
                card.append(overview)
                card.append(button)
            }

            button.addEventListener("click", () => {
                overview.classList.toggle("expanded")
            })

            moviesDiv.append(card)

        })
    }

    export function renderPersons(persons, containerId) {

        const personDiv = document.querySelector(containerId)

        personDiv.textContent = ""
        personDiv.classList.add("person-row")

        persons.forEach(person => {

            const card = document.createElement("div")
            card.classList.add("mb-3", "movie-card")

            const p = document.createElement("h3")
            p.textContent = person.name

            const img = document.createElement("img")
            img.src = `https://image.tmdb.org/t/p/w200${person.profile_path}`

            const popularity = document.createElement("p")
            popularity.textContent = person.popularity

            const department = document.createElement("p")
            department.textContent = person.known_for_department

            person.known_for.forEach(item => {

                const known = document.createElement("p")


                if(item.media_type == "movie") {
                    known.textContent = "Movie: " + item.title
                } else {
                    known.textContent = "TV: " + item.name
                }
                
                card.append(known)
            })

            card.append(p)
            card.append(img)
            card.append(popularity)
            card.append(department)

            personDiv.append(card)
        })

    }