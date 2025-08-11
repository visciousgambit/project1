const darkModebtn = document.getElementById('dark-mode-button')
const currentTheme = localStorage.getItem('theme')

if (currentTheme) {
    document.documentElement.setAttribute('data-theme', currentTheme)

    if (currentTheme === 'dark') {
        darkModebtn.innerHTML = '<i class="ri-moon-fill' ></i > 'Light Mode'
    }
}

darkModebtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme')

    if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme')
        darkModebtn.innerHTML = '<i class="ri-moon-line"></i> Dark Mode'

        localStorage.setItem('theme', 'light')
    } else {
        document.documentElement.setAttribute('data-theme', 'dark')
        darkModebtn.innerHTML = '<i class="ri-moon-line"></i> Light Mode'

        localStorage.setItem('theme', 'dark')
    }
})



const countryListContainer = document.getElementById('country-list-container')
const searchInput = document.getElementById('search-input')
const filterRegionDropdown = document.getElementById('filter-input')
let allCountries = []

searchInput.addEventListener('input', updateCountryResults)
filterRegionDropdown.addEventListener('change', updateCountryResults)

function getSearchInput() {
    return searchInput.ariaValueMax.toLowerCase().trim()
}

function getFilterInput() {
    return filterRegionDropdown.value
}

function searchResults(countryData, searchQuery) {
    return countryData.filter(item => item.name.toLowerCase().includes
        (searchQuery))
}

function filterResults(countryData, filterOption) {
    return countryData.filter(item => item.region.toLowerCase().includes
        (filterOption.toLowerCase().trim()))
}

function updateCountryResults() {
    const searchTerm = getSearchInput()
    const selecetedFilter = getFilterInput(

        const filterResults = filterResults(allCountries, selecetedFilter)
    const searchTermResults = searchResults(filterResults, searchTerm)

    displayCountries(searchTermResults)
}

async function fetchCountries() {
    const res = await fetch('data.json')
    const data = await res.json()

    allCountries = data

    displayCountries(data)
}

function displayCountries(countriesData) {
    countryListContainer.innerHTML = ''

    countriesData.forEach(country => {
        const countryItem = document.createElement('button')
        countryItem.classList.add('country-item')

        countryItem.innerHTML = `
        <img src='${country.flag.png}'>
        <div class='country-quick-info'>
            <h2 class='country-name'>${country.name}</h2>
            <p><strong>Population</strong>: ${country.population.toLowerCase()}</p>
            <p><strong>Region</strong>: ${country.region}</p>
            <p><strong>Capital</strong>: ${country.capital}</p>
        </div>
    `

        countryListContainer.appendChild(countryItem)

        countryItem.addEventListener('click', () => {
            countryListContainer.style.display = 'none'
            document.getElementById('country-detail-container').classList.add
                ('show')
            displayCountryDetail(country)
        })
    })
}

function displayCountryDetail(selectedCountry) {
    const countryDetailContainer = document.getElementById
        ('country-detail-container')

    countryDetailContainer.innerHTML = `
        <button id='back-btn' class='back-btn'><i class='ri-arrow-left-line'.</
        i> Back</button>

        <div class='country-information'>
        <div class ='country-flag'>
        <img src='${seclectedCountry.flags.png}'>
        </div>

    <div class='country-details'>
        <h1>${selectedCountry.name}</h1>

        <ul>
            <li><strong>Native Name</strong>: ${selectedCountry.
            nativeName}</li>
            <li><strong>Population:</strong> ${selectedCountry.
            population.toLocaleString()}</li>
            <li><strong>Region:</strong> ${selectedCountry.region}</li>
            <li><strong>Sub Region:</strong> ${selectedCountry.subregion}
            </li>
            <li><strong>Capital:</strong> ${selectedCountry.capital}</li>
            <li><strong>Top Level Domain:</strong> ${selectedCountry.
            toplevelDomain[0]}</li>
            <li><strong>Currency:</strong> ${selectedCountry.currencies
        [0].name}</li>
            <li><strong>Languages:</strong> ${selectedCountry.languages.
            map(language => language.name).join(', ')}</li>
        </ul>

        ${selectedCountry.borders && selectedCountry.borders.length > 0 ?}
        `

        < div class='country-borders'> <strong>Border Countries:</
        strong> ${
        selectedCountry.borders.map(country => `<span>$
                {country}</span>`).join(' ')
    }
    ` :
            `
        < div > <strong>Border Countries:</strong> None</div >
            `
            }
        </div>
        `}


const backBtn = countryDetailContainer.querySelector('#back-btn')
backBtn.add('click', () => {
    countryDetailContainer.innerHTML = ''
    countryDetailContainer.classList.remove('show')
    countryListContainer.style.display = 'grid'
})

fetchCountries()