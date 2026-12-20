
const placesData = {
    "karaikudi": {
        aliases: ["kkdi", "karikudi"],
        places: ["Chettinad Palace", "Kanadukathan Palace", "Chettinad Mansions", "Athangudi Palace", "Pillayarpatti Temple"]
    },
    "madurai": {
        aliases: ["mdu"],
        places: ["Meenakshi Amman Temple", "Thirumalai Nayakkar Mahal", "Vandiyur Teppakulam", "Alagar Kovil", "Pazhamudircholai", "Gandhi Memorial Museum"]
    },
    "trichy": {
        aliases: ["trich", "tiruchi", "tiruchirappalli"],
        places: ["Rockfort Temple", "Srirangam Temple", "Kallanai Dam", "Samayapuram Temple", "Butterfly Park", "Puliyancholai Falls"]
    },
    "coimbatore": {
        aliases: ["covai", "kovai", "coi"],
        places: ["Marudhamalai Temple", "Adiyogi", "Kovai Kutralam", "Siruvani Waterfalls", "Isha Yoga Center", "Valparai"]
    },
    "chennai": {
        aliases: ["madras"],
        places: ["Marina Beach", "Kapaleeshwarar Temple", "Elliot Beach", "Fort St George", "Santhome Basilica", "Guindy National Park", "Valluvar Kottam"]
    },
    "pondicherry": {
        aliases: ["pondy", "puducherry", "pudhu"],
        places: ["Paradise Beach", "Rock Beach", "White Town", "Auroville", "Manakula Vinayagar Temple", "Serenity Beach"]
    },
    "ooty": {
        aliases: ["udhagamandalam", "nilgiris", "ootacamund"],
        places: ["Doddabetta Peak", "Botanical Garden", "Ooty Lake", "Rose Garden", "Tea Gardens", "Pykara Falls", "Nilgiri Mountain Railway"]
    },
    "kodaikanal": {
        aliases: ["kodai"],
        places: ["Coakers Walk", "Pine Forest", "Silver Cascade Falls", "Kodaikanal Lake", "Bryant Park", "Pillar Rocks", "Guna Caves"]
    },
    "munnar": {
        aliases: [],
        places: ["Tea Plantations", "Mattupetty Dam", "Eravikulam National Park", "Top Station", "Attukad Waterfalls", "Anamudi Peak"]
    },
    "thanjavur": {
        aliases: ["tanjore"],
        places: ["Brihadeeswarar Temple", "Thanjavur Palace", "Saraswathi Mahal Library", "Schwartz Church", "Manora Fort"]
    },
    "rameswaram": {
        aliases: ["ramanathapuram"],
        places: ["Pamban Bridge", "Ramanathaswamy Temple", "Dhanushkodi", "Abdul Kalam Memorial", "Ariyaman Beach"]
    },
    "kanyakumari": {
        aliases: ["cape comorin"],
        places: ["Vivekananda Rock Memorial", "Thiruvalluvar Statue", "Sunrise Point", "Kanyakumari Beach", "Suchindram Temple", "Vattakottai Fort"]
    },
    "yercaud": {
        aliases: [],
        places: ["Yercaud Lake", "Lady's Seat", "Kiliyur Falls", "Pagoda Point", "Anna Park"]
    },
    "salem": {
        aliases: [],
        places: ["Yercaud Hills", "Mettur Dam", "1008 Shiva Temple", "Sugavaneshwarar Temple", "Kurumbapatti Zoological Park"]
    },
    "tirunelveli": {
        aliases: ["nellai"],
        places: ["Nellaiappar Temple", "Manimuthar Falls", "Agasthiyar Falls", "Papanasam", "Kalakkad Mundanthurai Tiger Reserve"]
    },
    "erode": {
        aliases: [],
        places: ["Bhavani Sangameswarar Temple", "Kodiveri Dam", "Vellode Bird Sanctuary", "Chennimalai", "Bhavanisagar Dam"]
    },
    "tiruppur": {
        aliases: ["thirupur"],
        places: ["Avinashi Temple", "Amaravathi Dam", "Uthukuli Murugan Temple", "Thirumuruganpoondi Temple", "Tiruppur Kumaran Memorial"]
    },
    "dindigul": {
        aliases: [],
        places: ["Dindigul Fort", "Palani Murugan Temple", "Sirumalai Hills", "Begambur Mosque", "Athoor Kamarajar Lake"]
    },
    "mahabalipuram": {
        aliases: ["mamallapuram"],
        places: ["Shore Temple", "Five Rathas", "Arjuna Penance", "Krishna Butter Ball", "Mahabalipuram Beach"]
    },
    "vellore": {
        aliases: [],
        places: ["Vellore Fort", "Golden Temple Sripuram", "Jalakandeswarar Temple", "Amirthi Zoological Park"]
    },
    "tiruvannamalai": {
        aliases: ["thiruvannamalai"],
        places: ["Arunachaleswarar Temple", "Gingee Fort", "Virupaksha Cave", "Sathanur Dam", "Ramana Ashram"]
    },
    "sivagangai": {
        aliases: ["sivaganga"],
        places: ["Sivaganga Palace", "Kalayarkovil", "Thiruppathur", "Kundrakudi Temple"]
    },
    "karur": {
        aliases: [],
        places: ["Pasupathieswarar Temple", "Mayanoor Barrage", "Vennaimalai Temple", "Nerur Temple"]
    },
    "cuddalore": {
        aliases: [],
        places: ["Silver Beach", "Pichavaram Mangrove Forest", "Fort St David", "Chidambaram Nataraja Temple"]
    },
    "nagapattinam": {
        aliases: ["nagapatinam"],
        places: ["Velankanni Church", "Nagore Dargah", "Sikkal Singaravelar Temple", "Kodikkarai Wildlife Sanctuary"]
    },
    "virudhunagar": {
        aliases: [],
        places: ["Srivilliputhur Temple", "Andal Temple", "Ayyanar Falls", "Shenbagathoppu Grizzled Squirrel Sanctuary"]
    },
    "chitradurga": {
        aliases: [],
        places: ["Chitradurga Fort", "Vani Vilas Sagar Dam", "Jogimatti", "Chandravalli"]
    },
    "hyderabad": {
        aliases: [],
        places: ["Charminar", "Golconda Fort", "Hussain Sagar", "Ramoji Film City", "Qutub Shahi Tombs"]
    },
    "bengaluru": {
        aliases: ["bangalore"],
        places: ["Lalbagh Botanical Garden", "Cubbon Park", "Bangalore Palace", "Nandi Hills", "ISKCON Bangalore", "Bannerghatta National Park"]
    },
    "mysore": {
        aliases: ["mysuru"],
        places: ["Mysore Palace", "Brindavan Gardens", "Chamundi Hills", "St Philomena Church", "Mysore Zoo"]
    },
    "mumbai": {
        aliases: [],
        places: ["Gateway of India", "Marine Drive", "Elephanta Caves", "Chhatrapati Shivaji Terminus", "Juhu Beach", "Siddhivinayak Temple"]
    },
    "delhi": {
        aliases: ["new delhi"],
        places: ["India Gate", "Red Fort", "Qutub Minar", "Lotus Temple", "Humayun Tomb", "Akshardham Temple"]
    },
    "jaipur": {
        aliases: [],
        places: ["Hawa Mahal", "Amber Fort", "City Palace", "Jantar Mantar", "Nahargarh Fort", "Jal Mahal"]
    },
    "agra": {
        aliases: [],
        places: ["Taj Mahal", "Agra Fort", "Fatehpur Sikri", "Mehtab Bagh", "Akbar Tomb"]
    },
    "kerala": {
        aliases: [],
        places: ["Kovalam Beach", "Athirappilly Falls", "Varkala Beach"]
    },
    "alleppey": {
        aliases: ["alappuzha"],
        places: ["Alleppey Backwaters", "Alleppey Beach", "Marari Beach", "Pathiramanal Island", "Alappuzha Lighthouse"]
    },
    "wayanad": {
        aliases: [],
        places: ["Edakkal Caves", "Banasura Sagar Dam", "Soochipara Falls", "Chembra Peak", "Pookode Lake", "Kuruva Island"]
    },
    "goa": {
        aliases: [],
        places: ["Baga Beach", "Calangute Beach", "Dudhsagar Falls", "Basilica of Bom Jesus", "Fort Aguada", "Anjuna Beach"]
    },
    "shimla": {
        aliases: [],
        places: ["Mall Road", "Jakhu Temple", "Christ Church", "Kufri", "The Ridge"]
    },
    "manali": {
        aliases: [],
        places: ["Solang Valley", "Hadimba Temple", "Rohtang Pass", "Old Manali", "Jogini Falls"]
    },
    "srinagar": {
        aliases: [],
        places: ["Dal Lake", "Mughal Gardens", "Shankaracharya Temple", "Nishat Garden", "Shalimar Bagh", "Tulip Garden"]
    },
    "varanasi": {
        aliases: ["banaras"],
        places: ["Dashashwamedh Ghat", "Kashi Vishwanath Temple", "Assi Ghat", "Manikarnika Ghat", "Sarnath"]
    },
    "london": {
        aliases: [],
        places: ["Tower Bridge", "Big Ben", "London Eye", "Buckingham Palace", "British Museum"]
    },
    "paris": {
        aliases: [],
        places: ["Eiffel Tower", "Louvre Museum", "Notre Dame", "Arc de Triomphe", "Montmartre"]
    },
    "dubai": {
        aliases: [],
        places: ["Burj Khalifa", "Dubai Marina", "Palm Jumeirah", "Dubai Frame", "Burj Al Arab"]
    },
    "singapore": {
        aliases: [],
        places: ["Gardens by the Bay", "Marina Bay Sands", "Sentosa Island", "Merlion Park", "Singapore Flyer"]
    },
    "bali": {
        aliases: [],
        places: ["Uluwatu Temple", "Tegallalang Rice Terraces", "Tanah Lot", "Nusa Penida", "Ubud Monkey Forest"]
    },
    "japan": {
        aliases: [],
        places: ["Mount Fuji", "Kyoto", "Tokyo Tower", "Arashiyama", "Osaka Castle"]
    },
    "nepal": {
        aliases: [],
        places: ["Mount Everest", "Pokhara", "Pashupatinath Temple", "Annapurna", "Chitwan National Park"]
    },
    "sri lanka": {
        aliases: ["srilanka"],
        places: ["Sigiriya", "Ella", "Kandy Temple", "Galle Fort", "Mirissa Beach"]
    },
    "thailand": {
        aliases: [],
        places: ["Phi Phi Islands", "Grand Palace Bangkok", "Phuket", "Wat Arun", "Krabi"]
    },
    "switzerland": {
        aliases: [],
        places: ["Matterhorn", "Jungfraujoch", "Lake Lucerne", "Interlaken", "Lauterbrunnen"]
    },
    "rome": {
        aliases: [],
        places: ["Colosseum", "Trevi Fountain", "Pantheon", "Vatican City", "Roman Forum"]
    },
    "new york": {
        aliases: ["newyork", "nyc"],
        places: ["Statue of Liberty", "Central Park", "Times Square", "Brooklyn Bridge", "Empire State Building"]
    },
    "istanbul": {
        aliases: [],
        places: ["Hagia Sophia", "Blue Mosque", "Galata Tower", "Topkapi Palace", "Bosphorus"]
    },
    "cape town": {
        aliases: ["capetown"],
        places: ["Table Mountain", "Cape Point", "Boulders Beach", "Lion's Head", "V&A Waterfront"]
    },
    "maldives": {
        aliases: [],
        places: ["Male", "Maafushi Island", "Baa Atoll", "Hulhumale Beach", "Vaadhoo Island"]
    },
    "australia": {
        aliases: [],
        places: ["Sydney Opera House", "Great Barrier Reef", "Uluru", "Bondi Beach", "Melbourne"]
    },
    "canada": {
        aliases: [],
        places: ["Niagara Falls", "Banff National Park", "Lake Louise", "CN Tower", "Vancouver"]
    }
};


// =================================
// CUSTOM IMAGE LINKS
// =================================

const customImages = {

    "karaikudi|chettinad palace":
        "https://live.staticflickr.com/3116/2674388627_4fbdc6c34d_c.jpg",

    "karaikudi|kanadukathan palace":
        "https://1.bp.blogspot.com/-0xwAaDt4cxY/V8XAbVuqeAI/AAAAAAAArHI/gXiFZS1s3hcrWdNNjVu0qIYQ0IAn7hlKwCLbC/s1600/5813718935_ecc6dc2174_b.jpg",

    "karaikudi|chettinad mansions":
        "https://th.bing.com/th/id/OIP.LVqt1WkUMEH725EYVjJvmQAAAA?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",

    "karaikudi|athangudi palace":
        "https://static.wixstatic.com/media/760d61_f1695683b2574ef695ebce120ec074d5~mv2.jpg/v1/fill/w_980,h_712,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/760d61_f1695683b2574ef695ebce120ec074d5~mv2.jpg",

    "karaikudi|pillayarpatti temple":
        "https://th.bing.com/th/id/R.85de12e63b80e6764b4d6975e5fcde32?rik=KRAolPuIKKxy2Q&riu=http%3a%2f%2fpalaniappavilas.com%2fimages%2fpillayar-patti-temple.webp&ehk=dMWofGdapf%2fXtTU3gDi95kMiu9qmSctGEK0Dvta%2fnXw%3d&risl=&pid=ImgRaw&r=0",

    "trichy|samayapuram temple":
        "https://www.poojn.in/wp-content/uploads/2025/03/Samayapuram-Mariamman-Temple-Hotels-Facilities-Guide.jpeg.jpg",

    "trichy|puliyancholai falls":
        "https://ramyashotels.com/wp-content/uploads/2021/06/puliyancholai-falls-trichy-best-view.jpg",

    "rameswaram|ramanathaswamy temple":
        "https://tse3.mm.bing.net/th/id/OIP.ELQo0ZJglf_2d5F7aoo_EwHaEK?r=0&rs=1&pid=ImgDetMain&o=7&rm=3"
};


// =================================
// EXPLORE SEARCH
// =================================

const searchInput = document.getElementById("place-search");
const searchButton = document.getElementById("search-btn");
const resultsContainer = document.getElementById("place-results");
const resultTitle = document.getElementById("result-title");
const resultDescription = document.getElementById("result-description");
const noResults = document.getElementById("no-results");
const loadingMessage = document.getElementById("loading-message");

if (
    searchInput && searchButton && resultsContainer &&
    resultTitle && resultDescription && noResults && loadingMessage
) {

    function normalizeText(text) {
        return text.toLowerCase().trim().replace(/[^a-z0-9]/g, "");
    }

    function findCity(searchText) {
        let search = normalizeText(searchText);

        for (let city in placesData) {
            if (normalizeText(city) === search) {
                return city;
            }

            for (let alias of placesData[city].aliases) {
                if (normalizeText(alias) === search) {
                    return city;
                }
            }
        }

        return null;
    }

    async function getPhoto(placeName) {
        const url =
            "https://commons.wikimedia.org/w/api.php" +
            "?action=query" +
            "&generator=search" +
            "&gsrsearch=" + encodeURIComponent(placeName) +
            "&gsrnamespace=6" +
            "&gsrlimit=5" +
            "&prop=imageinfo" +
            "&iiprop=url" +
            "&iiurlwidth=600" +
            "&format=json" +
            "&origin=*";

        try {
            let response = await fetch(url);

            if (!response.ok) return null;

            let data = await response.json();

            if (!data.query || !data.query.pages) {
                return null;
            }

            let pages = Object.values(data.query.pages);

            for (let page of pages) {
                if (page.imageinfo && page.imageinfo.length > 0) {
                    return page.imageinfo[0].thumburl ||
                           page.imageinfo[0].url;
                }
            }

            return null;

        } catch (error) {
            console.log("Wikimedia error:", error);
            return null;
        }
    }

    function getMapLink(placeName, cityName) {
        let location = placeName + ", " + cityName;

        return "https://www.google.com/maps/search/?api=1&query=" +
               encodeURIComponent(location);
    }

    async function createCard(placeName, cityName) {
        const card = document.createElement("div");
        card.className = "place-card";

        const mapLink = getMapLink(placeName, cityName);

        card.innerHTML = `
            <a href="${mapLink}"
               target="_blank"
               rel="noopener noreferrer"
               style="text-decoration:none;color:inherit">

                <img src=""
                     alt="${placeName}"
                     loading="lazy">

                <div class="place-card-content">
                    <h3>${placeName}</h3>
                </div>

            </a>
        `;

        resultsContainer.appendChild(card);

        const image = card.querySelector("img");
        const heading = card.querySelector("h3");

        const customKey =
            cityName.toLowerCase().trim() + "|" +
            placeName.toLowerCase().trim();

        let photo = customImages[customKey] || null;

        if (!photo) {
            photo = await getPhoto(placeName + " " + cityName);
        }

        if (!photo) {
            image.style.display = "none";
            heading.textContent = placeName;
            return;
        }

        image.src = photo;

        image.onerror = async function () {
            image.onerror = null;

            if (customImages[customKey]) {
                const fallbackPhoto =
                    await getPhoto(placeName + " " + cityName);

                if (fallbackPhoto && fallbackPhoto !== photo) {
                    image.src = fallbackPhoto;
                } else {
                    image.style.display = "none";
                }
            } else {
                image.style.display = "none";
            }
        };
    }

    async function searchPlaces() {
        let searchText = searchInput.value.trim();

        resultsContainer.innerHTML = "";

        noResults.hidden = true;
        loadingMessage.hidden = true;

        if (!searchText) {
            resultTitle.textContent = "Explore Destinations";
            resultDescription.textContent = "Search a place name.";
            return;
        }

        let city = findCity(searchText);

        if (!city) {
            resultTitle.textContent = "Place not found";
            resultDescription.textContent = "Try another city name.";
            noResults.hidden = false;
            return;
        }

        resultTitle.textContent =
            city.charAt(0).toUpperCase() + city.slice(1);

        resultDescription.textContent = "";
        loadingMessage.hidden = false;

        let places = placesData[city].places;

        for (let place of places) {
            await createCard(place, city);
        }

        loadingMessage.hidden = true;
    }

    searchButton.addEventListener("click", searchPlaces);

    searchInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            searchPlaces();
        }
    });

    document.querySelectorAll(".place-btn").forEach(function(button) {
        button.addEventListener("click", function() {
            searchInput.value = button.dataset.place;
            searchPlaces();
        });
    });
}


// =================================
// LOAD NAVBAR AND FOOTER
// =================================

async function loadComponent(containerId, fileName) {
    const container = document.getElementById(containerId);

    if (!container) return;

    try {
        const response = await fetch(fileName);

        if (!response.ok) {
            throw new Error("Could not load " + fileName);
        }

        container.innerHTML = await response.text();

    } catch (error) {
        console.error(error);
    }
}


// =================================
// NAVBAR
// =================================


async function loadNavbar() {
    await loadComponent("navbar", "navbar.html");

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    const navLinks = document.getElementById("nav-links");
    const menuToggle = document.getElementById("menu-toggle");

    if (navLinks) {
        navLinks.querySelectorAll("a").forEach(link => {
            if (link.getAttribute("href") === currentPage) {
                link.classList.add("active");
            }
        });
    }

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("show");

            menuToggle.setAttribute(
                "aria-expanded",
                navLinks.classList.contains("show")
            );
        });

        navLinks.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", function () {
                navLinks.classList.remove("show");
                menuToggle.setAttribute("aria-expanded", "false");
            });
        });
    }
}

// =================================
// FOOTER
// =================================

loadNavbar();
loadComponent("footer", "footer.html");


//-------------
//gallery
//-------------

const galleryCards = Array.from(
    document.querySelectorAll(".gallery-card")
);

const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("gallery-lightbox");
const lightboxImage = document.getElementById("lightbox-image");

const closeButton = document.getElementById("lightbox-close");
const prevButton = document.getElementById("lightbox-prev");
const nextButton = document.getElementById("lightbox-next");

let visibleCards = [];
let currentIndex = 0;


// FILTER

function updateVisibleCards() {
    visibleCards = galleryCards.filter(
        card => !card.classList.contains("hidden")
    );
}

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.dataset.filter;

        galleryCards.forEach(card => {

            if (filter === "all" || card.dataset.category === filter) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

        updateVisibleCards();

    });

});


// OPEN LIGHTBOX

function openLightbox(index) {

    updateVisibleCards();

    currentIndex = index;

    lightboxImage.src =
        visibleCards[currentIndex].querySelector("img").src;

    lightbox.classList.add("show");

    document.body.style.overflow = "hidden";
}


// GALLERY IMAGE CLICK

galleryCards.forEach(card => {

    card.addEventListener("click", function() {

        updateVisibleCards();

        const index = visibleCards.indexOf(card);

        openLightbox(index);

    });

});


// NEXT IMAGE

function nextImage() {

    if (visibleCards.length === 0) return;

    currentIndex = (currentIndex + 1) % visibleCards.length;

    lightboxImage.src =
        visibleCards[currentIndex].querySelector("img").src;

}


// PREVIOUS IMAGE

function prevImage() {

    if (visibleCards.length === 0) return;

    currentIndex =
        (currentIndex - 1 + visibleCards.length) % visibleCards.length;

    lightboxImage.src =
        visibleCards[currentIndex].querySelector("img").src;

}


// CLOSE LIGHTBOX

function closeLightbox() {

    lightbox.classList.remove("show");

    document.body.style.overflow = "";

}


// BUTTONS

nextButton.addEventListener("click", nextImage);
prevButton.addEventListener("click", prevImage);
closeButton.addEventListener("click", closeLightbox);


// CLICK OUTSIDE IMAGE

lightbox.addEventListener("click", function(event) {

    if (event.target === lightbox) {
        closeLightbox();
    }

});


// KEYBOARD

document.addEventListener("keydown", function(event) {

    if (!lightbox.classList.contains("show")) return;

    if (event.key === "Escape") {
        closeLightbox();
    }

    if (event.key === "ArrowRight") {
        nextImage();
    }

    if (event.key === "ArrowLeft") {
        prevImage();
    }

});
