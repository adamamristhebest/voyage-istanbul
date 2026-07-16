/* ==========================================
        VOYAGE ISTANBUL
        SCRIPT.JS
        PART 1
========================================== */

// ============================
// SELECT ELEMENTS
// ============================

const darkModeBtn = document.getElementById("darkModeBtn");

const body = document.body;

const reportModal = document.getElementById("reportModal");

const reportContent = document.getElementById("reportContent");

const closeModal = document.querySelector(".close-modal");

const reportButtons = document.querySelectorAll(".read-report");

const favoriteButtons = document.querySelectorAll(".favorite-btn");

const dayButtons = document.querySelectorAll(".read-day");

// ============================
// DARK MODE
// ============================

darkModeBtn.addEventListener("click", () => {

    body.classList.toggle("dark-mode");

    if(body.classList.contains("dark-mode")){

        localStorage.setItem("theme","dark");

        darkModeBtn.innerHTML =
        '<i class="fa-solid fa-sun"></i>';

    }

    else{

        localStorage.setItem("theme","light");

        darkModeBtn.innerHTML =
        '<i class="fa-solid fa-moon"></i>';

    }

});

// Load Theme

if(localStorage.getItem("theme")==="dark"){

    body.classList.add("dark-mode");

    darkModeBtn.innerHTML =
    '<i class="fa-solid fa-sun"></i>';

}

// ============================
// REPORT DATABASE
// ============================

const reports = {

    hagia:{

        title:"Hagia Sophia",

        text:`

        <h2>🏛 Hagia Sophia</h2>

        <p>

        Loading complete report...

        </p>

        `

    },

    bluemosque:{

        title:"Blue Mosque",

        text:`

        <h2>🕌 Blue Mosque</h2>

        <p>

        Loading complete report...

        </p>

        `

    },

    topkapi:{

        title:"Topkapı Palace",

        text:`

        <h2>👑 Topkapı Palace</h2>

        <p>

        Loading complete report...

        </p>

        `

    },

    dolmabahce:{

        title:"Dolmabahçe Palace",

        text:`

        <h2>🏰 Dolmabahçe Palace</h2>

        <p>

        Loading complete report...

        </p>

        `

    },

    galata:{

        title:"Galata Tower",

        text:`

        <h2>🗼 Galata Tower</h2>

        <p>

        Loading complete report...

        </p>

        `

    },

    cistern:{

        title:"Basilica Cistern",

        text:`

        <h2>💧 Basilica Cistern</h2>

        <p>

        Loading complete report...

        </p>

        `

    }

};

// ============================
// OPEN REPORT
// ============================

reportButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        const place = button.dataset.place;

        reportContent.innerHTML =
        reports[place].text;

        reportModal.classList.add("active");

    });

});

// ============================
// CLOSE REPORT
// ============================

closeModal.addEventListener("click",()=>{

    reportModal.classList.remove("active");

});

window.addEventListener("click",(e)=>{

    if(e.target===reportModal){

        reportModal.classList.remove("active");

    }

});
// ==========================================
// SCRIPT.JS
// PART 2
// Favorites + Budget + Checklist
// ==========================================

// ---------- FAVORITES ----------

let favorites =
JSON.parse(localStorage.getItem("favorites")) || [];

favoriteButtons.forEach((button,index)=>{

    if(favorites.includes(index)){

        button.innerHTML =
        '<i class="fa-solid fa-heart"></i>';

        button.style.color="#e63946";

    }

    button.addEventListener("click",()=>{

        if(favorites.includes(index)){

            favorites =
            favorites.filter(item=>item!==index);

            button.innerHTML =
            '<i class="fa-regular fa-heart"></i>';

            button.style.color="";

        }

        else{

            favorites.push(index);

            button.innerHTML =
            '<i class="fa-solid fa-heart"></i>';

            button.style.color="#e63946";

        }

        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );

    });

});

// ---------- BUDGET CALCULATOR ----------

const hotelCost =
document.getElementById("hotelCost");

const foodCost =
document.getElementById("foodCost");

const transportCost =
document.getElementById("transportCost");

const shoppingCost =
document.getElementById("shoppingCost");

const calculateBudget =
document.getElementById("calculateBudget");

const budgetResult =
document.getElementById("budgetResult");

calculateBudget.addEventListener("click",()=>{

    const hotel =
    Number(hotelCost.value)||0;

    const food =
    Number(foodCost.value)||0;

    const transport =
    Number(transportCost.value)||0;

    const shopping =
    Number(shoppingCost.value)||0;

    const total =
    hotel+food+transport+shopping;

    budgetResult.textContent =
    "Total: $" + total.toLocaleString();

});

// ---------- CHECKLIST ----------

const checklist =
document.querySelectorAll(
".checklist input"
);

checklist.forEach((box,index)=>{

    const saved =
    localStorage.getItem(
    "check"+index
    );

    if(saved==="true"){

        box.checked=true;

    }

    box.addEventListener("change",()=>{

        localStorage.setItem(
            "check"+index,
            box.checked
        );

    });

});
// ==========================================
// SCRIPT.JS
// PART 3
// Itinerary + Mobile Menu + Scroll Effects
// ==========================================

// ---------- ITINERARY DETAILS ----------

const itinerary = {

    1: `
        <h2>✈️ Day 1 - Arrival</h2>
        <p><strong>Morning:</strong> Arrive in Istanbul Airport.</p>
        <p><strong>Afternoon:</strong> Check in to your hotel.</p>
        <p><strong>Evening:</strong> Walk around Taksim Square and İstiklal Avenue.</p>
    `,

    2: `
        <h2>🏛️ Day 2 - Historic Istanbul</h2>
        <p>Visit Hagia Sophia.</p>
        <p>Walk to the Blue Mosque.</p>
        <p>Relax in Sultanahmet Square.</p>
    `,

    3: `
        <h2>👑 Day 3 - Ottoman History</h2>
        <p>Explore Topkapı Palace.</p>
        <p>Walk through Gülhane Park.</p>
    `,

    4: `
        <h2>🌊 Day 4 - Bosphorus Day</h2>
        <p>Visit Dolmabahçe Palace.</p>
        <p>Take a Bosphorus Sunset Cruise.</p>
    `,

    5: `
        <h2>🎡 Day 5 - Family Fun</h2>
        <p>LEGOLAND Discovery Centre.</p>
        <p>Forum Istanbul Mall.</p>
        <p>Istanbul Aquarium.</p>
    `,

    6: `
        <h2>🌳 Day 6 - Nature</h2>
        <p>Ferry to Büyükada.</p>
        <p>Lunch by the sea.</p>
    `,

    7: `
        <h2>🛍️ Day 7 - Shopping</h2>
        <p>Grand Bazaar.</p>
        <p>Galata Tower.</p>
    `

};

dayButtons.forEach(button=>{

    button.addEventListener("click",()=>{

        const day = button.dataset.day;

        reportContent.innerHTML =
        itinerary[day];

        reportModal.classList.add("active");

    });

});

// ---------- MOBILE MENU ----------

const menuButton =
document.querySelector(".mobile-menu");

const navLinks =
document.querySelector(".nav-links");

menuButton.addEventListener("click",()=>{

    navLinks.classList.toggle("show-menu");

});

// ---------- CLOSE MENU WHEN CLICKING LINK ----------

document.querySelectorAll(".nav-links a")
.forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("show-menu");

    });

});

// ---------- SCROLL ANIMATION ----------

const cards =
document.querySelectorAll(
".destination-card,.landmark-card,.food-card,.shopping-card,.family-card,.day-card,.stat-card,.mini-card"
);

const observer =
new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";

            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:.15
});

cards.forEach(card=>{

    card.style.opacity="0";

    card.style.transform="translateY(60px)";

    card.style.transition=".7s";

    observer.observe(card);

});
// ==========================================
// SCRIPT.JS
// PART 4 (FINAL)
// ==========================================

// ---------- SEARCH ----------

const searchInput = document.getElementById("searchInput");

if(searchInput){

    searchInput.addEventListener("keyup",()=>{

        const value =
        searchInput.value.toLowerCase();

        const cards =
        document.querySelectorAll(
        ".destination-card,.landmark-card,.shopping-card,.family-card,.food-card"
        );

        cards.forEach(card=>{

            const text =
            card.innerText.toLowerCase();

            if(text.includes(value)){

                card.style.display="block";

            }

            else{

                card.style.display="none";

            }

        });

    });

}

// ---------- ACTIVE NAVIGATION ----------

const sections =
document.querySelectorAll("section");

const navItems =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current="";

    sections.forEach(section=>{

        const sectionTop =
        section.offsetTop-120;

        const sectionHeight =
        section.clientHeight;

        if(pageYOffset>=sectionTop){

            current=section.getAttribute("id");

        }

    });

    navItems.forEach(link=>{

        link.classList.remove("active-link");

        if(link.getAttribute("href")==="#" + current){

            link.classList.add("active-link");

        }

    });

});

// ---------- BACK TO TOP BUTTON ----------

const backToTop =
document.createElement("button");

backToTop.innerHTML =
'<i class="fa-solid fa-arrow-up"></i>';

backToTop.id="backToTop";

document.body.appendChild(backToTop);

backToTop.style.position="fixed";
backToTop.style.bottom="30px";
backToTop.style.right="30px";
backToTop.style.width="55px";
backToTop.style.height="55px";
backToTop.style.borderRadius="50%";
backToTop.style.border="none";
backToTop.style.background="#0F4C81";
backToTop.style.color="white";
backToTop.style.fontSize="20px";
backToTop.style.cursor="pointer";
backToTop.style.display="none";
backToTop.style.zIndex="9999";
backToTop.style.boxShadow="0 10px 25px rgba(0,0,0,.25)";

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        backToTop.style.display="block";

    }

    else{

        backToTop.style.display="none";

    }

});

backToTop.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

// ---------- PAGE LOADER ----------

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

    console.log("Voyage Istanbul Loaded Successfully!");

});

console.log("All JavaScript Loaded Successfully!");
// ==========================================
// SCRIPT.JS
// PART 5
// EXTRA APP FEATURES
// ==========================================


// ---------- IMAGE GALLERY LIGHTBOX ----------

const galleryImages =
document.querySelectorAll(".gallery-grid img");


galleryImages.forEach(image=>{

    image.addEventListener("click",()=>{

        const lightbox =
        document.createElement("div");


        lightbox.className="lightbox";


        lightbox.innerHTML=`

            <span class="close-lightbox">
                &times;
            </span>

            <img src="${image.src}">

        `;


        document.body.appendChild(lightbox);



        lightbox.querySelector(".close-lightbox")
        .addEventListener("click",()=>{

            lightbox.remove();

        });


        lightbox.addEventListener("click",(e)=>{

            if(e.target===lightbox){

                lightbox.remove();

            }

        });


    });

});


// ---------- CONTACT FORM ----------

const contactForm =
document.querySelector(".contact-form");


if(contactForm){

    contactForm.addEventListener("submit",(e)=>{

        e.preventDefault();


        alert(
        "✅ Your message has been sent! Thank you for contacting Voyage Istanbul."
        );


        contactForm.reset();


    });

}



// ---------- SAVE LAST VISITED SECTION ----------


window.addEventListener("scroll",()=>{


    const currentPosition =
    window.scrollY;


    localStorage.setItem(
        "lastPosition",
        currentPosition
    );


});


window.addEventListener("load",()=>{


    const savedPosition =
    localStorage.getItem("lastPosition");


    if(savedPosition){

        setTimeout(()=>{

            window.scrollTo({

                top:Number(savedPosition),

                behavior:"smooth"

            });

        },500);

    }


});



// ---------- WEATHER CARD ----------

const weatherButton =
document.getElementById("weatherBtn");


if(weatherButton){


weatherButton.addEventListener("click",()=>{


    reportContent.innerHTML=`

        <h2>🌤 Istanbul Weather Guide</h2>

        <p>
        Istanbul has hot summers and mild winters.
        July is usually sunny and warm, perfect for
        exploring outdoor attractions.
        </p>

        <p>
        Recommended:
        Comfortable shoes, sunglasses,
        water bottle and sunscreen.
        </p>

    `;


    reportModal.classList.add("active");


});


}



// ---------- RANDOM TRAVEL TIP ----------


const tips=[

"Visit popular attractions early to avoid crowds.",

"Use Istanbul public transport card for easier travel.",

"Try Turkish street food while exploring.",

"Sunset cruises give the best Bosphorus views.",

"Keep some Turkish Lira for small shops."

];


const tipButton =
document.getElementById("tipBtn");


if(tipButton){


tipButton.addEventListener("click",()=>{


const randomTip =
tips[Math.floor(Math.random()*tips.length)];


reportContent.innerHTML=`

<h2>💡 Travel Tip</h2>

<p>${randomTip}</p>

`;


reportModal.classList.add("active");


});


}
// ==========================================
// SCRIPT.JS
// PART 6
// REAL REPORT SYSTEM STRUCTURE
// ==========================================


// Detailed report database
// We will fill each report with researched information

const fullReports = {

    hagia: {

        name:"Hagia Sophia",

        type:"Historic Landmark",

        location:"Sultanahmet, Istanbul",

        bestTime:"Morning or late afternoon",

        duration:"2-3 hours",

        report:`

        <h2>🏛️ Hagia Sophia</h2>

        <h3>Overview</h3>

        <p>
        Hagia Sophia is one of Istanbul's most famous landmarks.
        It has been a cathedral, mosque, and museum throughout
        its long history.
        </p>

        <h3>Why Visit?</h3>

        <p>
        Visitors come to admire its huge dome, incredible
        architecture, and unique combination of Byzantine
        and Ottoman influences.
        </p>

        <h3>Best Experience</h3>

        <p>
        Visit early in the day, explore the interior,
        and take photos around Sultanahmet Square.
        </p>

        `

    },


    bluemosque: {

        name:"Blue Mosque",

        type:"Religious Landmark",

        location:"Sultanahmet Square",

        bestTime:"Morning",

        duration:"1 hour",

        report:`

        <h2>🕌 Blue Mosque</h2>

        <h3>Overview</h3>

        <p>
        The Blue Mosque is one of Istanbul's most beautiful
        Ottoman buildings, famous for its elegant design
        and blue interior tiles.
        </p>

        <h3>Why Visit?</h3>

        <p>
        It offers a peaceful atmosphere and shows the
        incredible skills of Ottoman architects.
        </p>

        <h3>Best Experience</h3>

        <p>
        Combine your visit with Hagia Sophia because they
        are located close together.
        </p>

        `

    },


    topkapi: {

        name:"Topkapı Palace",

        type:"Ottoman Palace",

        location:"Historic Peninsula",

        bestTime:"Morning",

        duration:"3 hours",

        report:`

        <h2>👑 Topkapı Palace</h2>

        <h3>Overview</h3>

        <p>
        Topkapı Palace was the main residence of Ottoman
        sultans for centuries.
        </p>

        <h3>Why Visit?</h3>

        <p>
        Explore royal rooms, courtyards, treasures,
        and incredible views of the Bosphorus.
        </p>

        <h3>Best Experience</h3>

        <p>
        Allow enough time because the palace is very large.
        </p>

        `

    }

};


// Replace simple reports with full reports

reportButtons.forEach(button=>{


    button.addEventListener("click",()=>{


        const place =
        button.dataset.place;


        if(fullReports[place]){


            reportContent.innerHTML=`

            <div class="full-report">

                <h1>
                ${fullReports[place].name}
                </h1>

                <p>
                📍 ${fullReports[place].location}
                </p>

                <p>
                ⭐ Type:
                ${fullReports[place].type}
                </p>

                <p>
                ⏰ Recommended Time:
                ${fullReports[place].bestTime}
                </p>

                <p>
                🕒 Visit Duration:
                ${fullReports[place].duration}
                </p>

                ${fullReports[place].report}

            </div>

            `;


            reportModal.classList.add("active");


        }


    });


});
// ==========================================
// SCRIPT.JS
// PART 8
// FAMILY + EXPERIENCE REPORTS
// ==========================================


Object.assign(fullReports, {


    legoland: {

        name:"LEGOLAND Discovery Centre Istanbul",

        type:"Family Entertainment",

        location:"Forum Istanbul Mall",

        bestTime:"Morning",

        duration:"3-4 hours",

        report:`

        <h2>🧱 LEGOLAND Discovery Centre</h2>

        <h3>Overview</h3>

        <p>
        LEGOLAND Discovery Centre Istanbul is an indoor
        attraction designed for families with children,
        combining LEGO creativity, games and activities.
        </p>

        <h3>Why Visit?</h3>

        <p>
        It is a great choice for families because children
        can build, explore themed areas and enjoy interactive
        experiences.
        </p>

        <h3>Best Experience</h3>

        <p>
        Visit together with Forum Istanbul Mall because you
        can enjoy food and shopping afterwards.
        </p>

        `

    },


    aquarium: {

        name:"Istanbul Aquarium",

        type:"Aquarium & Family Attraction",

        location:"Florya, Istanbul",

        bestTime:"Morning or afternoon",

        duration:"2-3 hours",

        report:`

        <h2>🐠 Istanbul Aquarium</h2>

        <h3>Overview</h3>

        <p>
        Istanbul Aquarium is one of Turkey's largest
        aquariums, featuring marine life from different
        parts of the world.
        </p>

        <h3>Why Visit?</h3>

        <p>
        It offers themed areas, underwater views and is
        suitable for visitors of all ages.
        </p>

        <h3>Best Experience</h3>

        <p>
        Combine your visit with Florya seaside areas for
        a relaxing family day.
        </p>

        `

    },


    miniaturk: {

        name:"Miniatürk",

        type:"Open Air Museum",

        location:"Golden Horn, Istanbul",

        bestTime:"Morning",

        duration:"2 hours",

        report:`

        <h2>🏛️ Miniatürk</h2>

        <h3>Overview</h3>

        <p>
        Miniatürk displays miniature models of famous
        Turkish landmarks in one large outdoor park.
        </p>

        <h3>Why Visit?</h3>

        <p>
        It is a fun way to discover Turkey's history and
        architecture in one place.
        </p>

        <h3>Best Experience</h3>

        <p>
        Great for families because children can explore
        while learning about famous places.
        </p>

        `

    },


    cruise: {

        name:"Bosphorus Sunset Cruise",

        type:"Boat Experience",

        location:"Bosphorus Strait",

        bestTime:"Sunset",

        duration:"2 hours",

        report:`

        <h2>🌊 Bosphorus Sunset Cruise</h2>

        <h3>Overview</h3>

        <p>
        A Bosphorus cruise allows visitors to see Istanbul
        from the water while travelling between Europe
        and Asia.
        </p>

        <h3>Why Visit?</h3>

        <p>
        You can enjoy views of palaces, bridges, mosques
        and the beautiful Istanbul skyline.
        </p>

        <h3>Best Experience</h3>

        <p>
        Choose a sunset cruise for the best photos and
        atmosphere.
        </p>

        `

    },


    forum: {

        name:"Forum Istanbul",

        type:"Shopping Mall",

        location:"Bayrampaşa, Istanbul",

        bestTime:"Afternoon",

        duration:"3-5 hours",

        report:`

        <h2>🛒 Forum Istanbul</h2>

        <h3>Overview</h3>

        <p>
        Forum Istanbul is one of the city's biggest shopping
        centres with stores, restaurants and entertainment.
        </p>

        <h3>Why Visit?</h3>

        <p>
        It is perfect for families because it combines
        shopping with attractions.
        </p>

        <h3>Best Experience</h3>

        <p>
        Plan it on a family day with LEGOLAND.
        </p>

        `

    }


});
// ==========================================
// SCRIPT.JS
// PART 9
// CITY LOCATIONS REPORTS
// ==========================================


Object.assign(fullReports, {


    taksim: {

        name:"Taksim Square",

        type:"City Landmark",

        location:"Beyoğlu, Istanbul",

        bestTime:"Evening",

        duration:"1-3 hours",

        report:`

        <h2>📍 Taksim Square</h2>

        <h3>Overview</h3>

        <p>
        Taksim Square is one of Istanbul's most famous
        meeting points and a central area for visitors.
        </p>

        <h3>Why Visit?</h3>

        <p>
        It is surrounded by restaurants, shops, hotels and
        connects visitors to İstiklal Avenue.
        </p>

        <h3>Best Experience</h3>

        <p>
        Visit in the evening when the area becomes lively
        with lights, music and street activities.
        </p>

        `

    },


    istiklal: {

        name:"İstiklal Avenue",

        type:"Shopping & Walking Street",

        location:"Beyoğlu, Istanbul",

        bestTime:"Evening",

        duration:"2 hours",

        report:`

        <h2>🛍️ İstiklal Avenue</h2>

        <h3>Overview</h3>

        <p>
        İstiklal Avenue is a famous pedestrian street filled
        with shops, cafés, restaurants and historic buildings.
        </p>

        <h3>Why Visit?</h3>

        <p>
        It shows the modern side of Istanbul while keeping
        its historic character.
        </p>

        <h3>Best Experience</h3>

        <p>
        Walk from Taksim Square towards Galata and enjoy
        local food stops along the way.
        </p>

        `

    },


    gulhane: {

        name:"Gülhane Park",

        type:"Historic Garden",

        location:"Near Topkapı Palace",

        bestTime:"Morning or sunset",

        duration:"1-2 hours",

        report:`

        <h2>🌳 Gülhane Park</h2>

        <h3>Overview</h3>

        <p>
        Gülhane Park is one of Istanbul's oldest and most
        beautiful public parks.
        </p>

        <h3>Why Visit?</h3>

        <p>
        It provides a peaceful green space after exploring
        the busy historic areas.
        </p>

        <h3>Best Experience</h3>

        <p>
        Walk through the gardens and enjoy views near the
        Bosphorus.
        </p>

        `

    },


    buyukada: {

        name:"Büyükada (Princes' Islands)",

        type:"Nature & Island Escape",

        location:"Sea of Marmara",

        bestTime:"Morning",

        duration:"Full Day",

        report:`

        <h2>🌊 Büyükada</h2>

        <h3>Overview</h3>

        <p>
        Büyükada is the largest of the Princes' Islands,
        known for its calm atmosphere and natural beauty.
        </p>

        <h3>Why Visit?</h3>

        <p>
        It offers a relaxing escape from Istanbul's busy
        streets with seaside views and beautiful landscapes.
        </p>

        <h3>Best Experience</h3>

        <p>
        Take a ferry, explore the island and enjoy lunch
        beside the sea.
        </p>

        `

    },


    istinye: {

        name:"İstinyePark",

        type:"Luxury Shopping Mall",

        location:"Sarıyer, Istanbul",

        bestTime:"Afternoon",

        duration:"3 hours",

        report:`

        <h2>✨ İstinyePark</h2>

        <h3>Overview</h3>

        <p>
        İstinyePark is one of Istanbul's most famous luxury
        shopping destinations.
        </p>

        <h3>Why Visit?</h3>

        <p>
        It combines international brands, restaurants and
        modern architecture.
        </p>

        <h3>Best Experience</h3>

        <p>
        Visit if you want a modern shopping experience
        after exploring historic Istanbul.
        </p>

        `

    }


});
// ==========================================
// SCRIPT.JS
// PART 10
// FINAL REPORT SYSTEM CONNECTION
// ==========================================


// Reconnect all report buttons
// after adding the full report database

document.querySelectorAll(".read-report")
.forEach(button=>{


    button.addEventListener("click",()=>{


        const place =
        button.dataset.place;


        const selectedReport =
        fullReports[place];


        if(selectedReport){


            reportContent.innerHTML = `

            <div class="full-report">

                <h1>
                    ${selectedReport.name}
                </h1>


                <div class="report-info">

                    <p>
                    📍 Location:
                    ${selectedReport.location}
                    </p>


                    <p>
                    🏷 Type:
                    ${selectedReport.type}
                    </p>


                    <p>
                    ⏰ Best Time:
                    ${selectedReport.bestTime}
                    </p>


                    <p>
                    🕒 Duration:
                    ${selectedReport.duration}
                    </p>


                </div>


                <hr>


                ${selectedReport.report}


                <button 
                class="add-trip-btn"
                data-place="${place}">

                    ➕ Add To My Trip

                </button>


            </div>

            `;


            reportModal.classList.add("active");


        }


        else{


            reportContent.innerHTML=`

            <h2>
            ❌ Report Not Available
            </h2>

            <p>
            This location report is being prepared.
            </p>

            `;


            reportModal.classList.add("active");


        }


    });


});



// ==========================================
// ADD TO MY TRIP FEATURE
// ==========================================


let myTrip =
JSON.parse(
localStorage.getItem("myTrip")
)
||
[];



document.addEventListener(
"click",
(e)=>{


    if(
    e.target.classList.contains(
    "add-trip-btn")
    ){


        const place =
        e.target.dataset.place;


        if(!myTrip.includes(place)){


            myTrip.push(place);


            localStorage.setItem(

                "myTrip",

                JSON.stringify(myTrip)

            );


            e.target.innerHTML =
            "✅ Added To My Trip";


        }


        else{


            e.target.innerHTML =
            "Already Added";


        }


    }


});



// ==========================================
// MY TRIP COUNTER
// ==========================================


const tripCounter =
document.getElementById(
"tripCounter"
);


if(tripCounter){


    tripCounter.innerHTML =
    myTrip.length;


}



// ==========================================
// SMOOTH PAGE START
// ==========================================


window.addEventListener(
"DOMContentLoaded",
()=>{


    document.body.style.opacity="1";


});
