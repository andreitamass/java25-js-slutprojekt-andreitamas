    import { searchMovies, TopRatedMovies, PopularMovies, searchPersons  } from "./api.js"
    import { renderMovies, renderPersons } from "./render.js"

    const form = document.querySelector("#searchform")
    const input = document.querySelector("#searchfield")
    const type = document.querySelector("#searchtype")
    const homebutton = document.querySelector("#homebutton")
    const sort = document.querySelector("#sort")

    let currentMovies = []
    let currentPersons = []

    form.addEventListener("submit", async (event) => {
        event.preventDefault()

        try {

        const query = input.value

        document.querySelector("#toprated").style.display = "none"
        document.querySelector("#popular").style.display = "none"

        document.querySelector("#toprated-title").style.display = "none"
        document.querySelector("#popular-title").style.display = "none"
        
        if(type.value == "movie"){
            const movies = await searchMovies(query)

            currentMovies = movies

            if(sort.value == "az") {
                movies.sort((a, b) => {
                    return a.title.localeCompare(b.title)
                })
            }

            if(sort.value == "za") {
                movies.sort((a, b) => {
                    return b.title.localeCompare(a.title)
                })
            }

            if(sort.value == "pop-desc") {
                movies.sort((a, b) => {
                    return b.vote_average - (a.vote_average)
                })
            }

            if(sort.value == "pop-asc") {
                movies.sort((a, b) => {
                    return a.vote_average - (b.vote_average)
                })
            }

            if(movies.length == 0) {
                document.querySelector("#movies").textContent = "Inga filmer hittades"
                return
            }

            renderMovies(movies, "#movies")
            } else {
            const persons = await searchPersons(query)

            currentPersons = persons

            if(sort.value == "az") {
                persons.sort((a, b) => {
                    return a.name.localeCompare(b.name)
                })
            }

            if(sort.value == "za") {
                persons.sort((a, b) => {
                    return b.name.localeCompare(a.name)
                })
            }

            if(sort.value == "pop-desc") {
                persons.sort((a, b) => {
                    return b.popularity - (a.popularity)
                })
            }

            if(sort.value == "pop-asc") {
                persons.sort((a, b) => {
                    return a.popularity - (b.popularity)
                })
            }

            if(persons.length == 0) {
                document.querySelector("#movies").textContent = "Inga personer hittades"
                return
            }

            renderPersons(persons, "#movies")
            }

            } catch (error){
                document.querySelector("#movies").textContent = "Något blev fel, kolla anslutning"
            }

    })

    sort.addEventListener("change", () => {

    if (type.value === "movie") {

        if (sort.value === "az") {
            currentMovies.sort((a, b) => a.title.localeCompare(b.title))
        }

        if (sort.value === "za") {
            currentMovies.sort((a, b) => b.title.localeCompare(a.title))
        }

        if (sort.value === "pop-desc") {
            currentMovies.sort((a, b) => b.vote_average - a.vote_average)
        }

        if (sort.value === "pop-asc") {
            currentMovies.sort((a, b) => a.vote_average - b.vote_average)
        }

        renderMovies(currentMovies, "#movies")

        } else {

            if (sort.value === "az") {
                currentPersons.sort((a, b) => a.name.localeCompare(b.name))
            }

            if (sort.value === "za") {
                currentPersons.sort((a, b) => b.name.localeCompare(a.name))
            }

            if (sort.value === "pop-desc") {
                currentPersons.sort((a, b) => b.popularity - a.popularity)
            }

            if (sort.value === "pop-asc") {
                currentPersons.sort((a, b) => a.popularity - b.popularity)
            }

            renderPersons(currentPersons, "#movies")
        }

    })

    homebutton.addEventListener("click", () => {

        document.querySelector("#toprated").style.display = ""
        document.querySelector("#popular").style.display = ""

        document.querySelector("#toprated-title").style.display = ""
        document.querySelector("#popular-title").style.display = ""
        
        document.querySelector("#movies").textContent = ""

    })

    async function startsida() {
        const toprated = await TopRatedMovies()
        renderMovies(toprated.slice(0, 10), "#toprated")

        const popular = await PopularMovies()
        renderMovies(popular.slice(0, 10), "#popular")
        
    }

    startsida()
