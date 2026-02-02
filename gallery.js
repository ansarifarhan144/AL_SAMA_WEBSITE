/* =====================
   MOBILE MENU TOGGLE
===================== */
function initMobileMenu() {
    const menuToggle = document.querySelector(".mobile-menu-toggle");
    const mobileMenu = document.querySelector(".mobile-menu");

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            mobileMenu.classList.toggle("active");
            menuToggle.classList.toggle("active");
        });

        mobileMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                mobileMenu.classList.remove("active");
                menuToggle.classList.remove("active");
            });
        });

        document.addEventListener("click", (e) => {
            if (
                mobileMenu.classList.contains("active") &&
                !mobileMenu.contains(e.target) &&
                !menuToggle.contains(e.target)
            ) {
                mobileMenu.classList.remove("active");
                menuToggle.classList.remove("active");
            }
        });
    }
}

initMobileMenu();

/* =====================
   COMPANY DATA
===================== */
const companyData = {
    dpworld: { 
        name: "DP World", 
        folder: "dpworld", 
        prefix: "dp",
        categories: ["indoor", "outdoor"],
        coverImages: { indoor: 1, outdoor: 2 },
        // Per-image categorization
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "indoor", 7: "outdoor", 8: "indoor", 9: "outdoor", 10: "indoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    kolkataknightriders: { 
        name: "Kolkata Knight Riders", 
        folder: "kkr", 
        prefix: "kkr", 
        categories: ["indoor"], 
        coverImage: 1,
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },

cmacgm: { 
        name: "CMA CGM", 
        folder: "cmacgm", 
        prefix: "cmacgm", 
        categories: ["indoor"], 
        coverImage: 1,
        imageCategories: {
            1: "indoor", 2: "indoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },

foundree: { 
        name: "foundree", 
        folder: "foundree", 
        prefix: "foundree", 
        categories: ["indoor"], 
        coverImage: 1,
        imageCategories: {
            1: "outdoor", 2: "outdoor", 3: "outdoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    

gaurikhandesigns: { 
        name: "Gauri Khan Designs", 
        folder: "gkd", 
        prefix: "gkd",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    manishmalhotra: { 
        name: "Manish Malhotra", 
        folder: "manishmalhotra", 
        prefix: "manishmalhotra",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    redchillies: { 
        name: "Red Chillies", 
        folder: "redchillies", 
        prefix: "redchillies",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    theambassadorhotelscotland: { 
        name: "The Ambassador Hotel, Scotland", 
        folder: "theambassadorhotelscotland", 
        prefix: "theambassadorhotelscotland",
        imageCategories: {
            1: "outdoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    chalethotelgroup: { 
        name: "Chalet Hotel Group", 
        folder: "chalethotelgroup", 
        prefix: "chalethotelgroup",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    dow: { 
        name: "DOW", 
        folder: "dow", 
        prefix: "dow",
        imageCategories: {
            1: "indoor", 2: "indoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    saintgobain: { 
        name: "Saint Gobain", 
        folder: "saintgobain", 
        prefix: "saintgobain",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    wpp: { 
        name: "WPP", 
        folder: "wpp", 
        prefix: "wpp",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "outdoor", 4: "outdoor", 5: "outdoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    jsw: { 
        name: "JSW", 
        folder: "jsw", 
        prefix: "jsw",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    hdfc: { 
        name: "HDFC", 
        folder: "hdfc", 
        prefix: "hdfc",
        imageCategories: {
            1: "indoor", 2: "indoor", 3: "outdoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    icici: { 
        name: "ICICI", 
        folder: "icici", 
        prefix: "icici",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    bob: { 
        name: "BOB", 
        folder: "bob", 
        prefix: "bob",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    boi: { 
        name: "Bank Of India", 
        folder: "boi", 
        prefix: "boi",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    pnb: { 
        name: "PNB", 
        folder: "pnb", 
        prefix: "pnb",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    piramal: { 
        name: "Piramal", 
        folder: "piramal", 
        prefix: "piramal",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    "l&t": { 
        name: "L&T", 
        folder: "l&t", 
        prefix: "l&t",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    hiranandani: { 
        name: "Hiranandani", 
        folder: "hiranandani", 
        prefix: "hiranandani",
        imageCategories: {
            1: "indoor", 2: "indoor", 3: "outdoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    kalpatru: { 
        name: "Kalpatru", 
        folder: "kalpatru", 
        prefix: "kalpatru",
        imageCategories: {
            1: "indoor", 2: "indoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    lodha: { 
        name: "Lodha", 
        folder: "lodha", 
        prefix: "lodha",
        imageCategories: {
            1: "outdoor", 2: "outdoor", 3: "indoor", 4: "indoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    pluxee: { 
        name: "Pluxee", 
        folder: "pluxee", 
        prefix: "pluxee",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    raheja: { 
        name: "Raheja", 
        folder: "raheja", 
        prefix: "raheja",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    rustomjee: { 
        name: "Rustomjee", 
        folder: "rustomjee", 
        prefix: "rustomjee",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    shapoorji: { 
        name: "Shapoorji", 
        folder: "shapoorji", 
        prefix: "shapoorji",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    raunak: { 
        name: "Raunak", 
        folder: "raunak", 
        prefix: "raunak",
        imageCategories: {
            1: "indoor", 2: "indoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    elementrealty: { 
        name: "Element Realty", 
        folder: "elementrealty", 
        prefix: "elementrealty",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    abrrealty: { 
        name: "ABR Realty", 
        folder: "abrrealty", 
        prefix: "abrrealty",
        imageCategories: {
            1: "indoor", 2: "indoor", 3: "indoor", 4: "indoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    prestige: { 
        name: "Prestige", 
        folder: "prestige", 
        prefix: "prestige",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    chandakdevelopers: { 
        name: "Chandak Developers", 
        folder: "chandakdevelopers", 
        prefix: "chandakdevelopers",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    
    econship: { 
        name: "Econship", 
        folder: "econship", 
        prefix: "econship",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    indospace: { 
        name: "Indo Space", 
        folder: "indospace", 
        prefix: "indospace",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    nivedita: { 
        name: "Nivedita", 
        folder: "nivedita", 
        prefix: "nivedita",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    falgunishanepeacock: { 
        name: "Falguni Shane Peacock", 
        folder: "falgunishanepeacock", 
        prefix: "falgunishanepeacock",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    manubhaijewellers: { 
        name: "Manubhai Jewellers", 
        folder: "manubhaijewellers", 
        prefix: "manubhaijewellers",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    spyker: { 
        name: "Spyker", 
        folder: "spyker", 
        prefix: "redchillies",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    sonypictures: { 
        name: "Sony Pictures", 
        folder: "sonypictures", 
        prefix: "sonypictures",
        imageCategories: {
            1: "indoor", 2: "indoor", 3: "indoor", 4: "indoor", 5: "outdoor",
            6: "indoor", 7: "indoor", 8: "indoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "indoor", 13: "indoor", 14: "indoor", 15: "indoor",
            16: "indoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"

 }
    },
    emapartners: { 
        name: "EMA Partners", 
        folder: "emapartners", 
        prefix: "emapartners",
        imageCategories: {
            1: "indoor", 2: "indoor", 3: "indoor", 4: "indoor", 5: "outdoor",
            6: "indoor", 7: "indoor", 8: "indoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "indoor", 13: "indoor", 14: "indoor", 15: "indoor",
            16: "indoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"

        }
    },
    inox: { 
        name: "INOX", 
        folder: "inox", 
        prefix: "inox",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    bsv: { 
        name: "BSV", 
        folder: "bsv", 
        prefix: "bsv",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    ipl: { 
        name: "IPL", 
        folder: "ipl", 
        prefix: "ipl",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    acmesafetyshoes: { 
        name: "Acme Safety Shoes", 
        folder: "acmesafetyshoes", 
        prefix: "acmesafetyshoes",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    smlabel: { 
        name: "SM Label", 
        folder: "smlabel", 
        prefix: "smlabel",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    emil: { 
        name: "EMIL", 
        folder: "emil", 
        prefix: "emil",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    entisi: { 
        name: "Entisi", 
        folder: "entisi", 
        prefix: "entisi",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    teavillacafé: { 
        name: "Tea Villa Café", 
        folder: "teavillacafe", 
        prefix: "teavillacafe",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    tresmode: { 
        name: "Tresmode", 
        folder: "tresmode", 
        prefix: "tresmode",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    iitmumbai: { 
        name: "IIT Mumbai", 
        folder: "iitmumbai", 
        prefix: "iitmumbai",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    lodhaworldschool: { 
        name: "Lodha World School", 
        folder: "lodhaworldschool", 
        prefix: "lodhaworldschool",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    pawarschool: { 
        name: "Pawar School", 
        folder: "pawarschool", 
        prefix: "pawarschool",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    oakwoodschool: { 
        name: "Oak wood School", 
        folder: "oakwoodschool", 
        prefix: "oakwoodschool",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    travelcue: { 
        name: "Travel Cue", 
        folder: "travelcue", 
        prefix: "travelcue",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    bluemarine: { 
        name: "Blue Marine", 
        folder: "bluemarine", 
        prefix: "bluemarine",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    zesttravels: { 
        name: "Zest Travels", 
        folder: "zesttravels", 
        prefix: "zesttravels",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    mankind: { 
        name: "Mankind", 
        folder: "mankind", 
        prefix: "mankind",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    acg: { 
        name: "ACG", 
        folder: "acg", 
        prefix: "acg",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    

roots: { 
        name: "The Roots", 
        folder: "roots", 
        prefix: "roots",
        imageCategories: {
            1: "indoor", 2: "indoor", 3: "indoor", 4: "indoor", 5: "outdoor",
            6: "indoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },


hindujahospital: { 
        name: "Hinduja Hospital", 
        folder: "hindujahospital", 
        prefix: "hindujahospital",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    },
    apollohospital: { 
        name: "Apollo Hospital", 
        folder: "apollohospital", 
        prefix: "apollohospital",
        imageCategories: {
            1: "indoor", 2: "outdoor", 3: "indoor", 4: "outdoor", 5: "indoor",
            6: "outdoor", 7: "indoor", 8: "outdoor", 9: "indoor", 10: "outdoor",
            11: "indoor", 12: "outdoor", 13: "indoor", 14: "outdoor", 15: "indoor",
            16: "outdoor", 17: "indoor", 18: "outdoor", 19: "indoor", 20: "outdoor"
        }
    }
};

function getCompanyName(slug) {
    return companyData[slug]?.name || slug;
}

let activeCategory = "all";
let activeCompany = "all";
let activeSearch = "";
let galleryItems = [];
let visibleImages = [];

/* =====================
   INIT
===================== */
document.addEventListener('DOMContentLoaded', () => {
    generateGalleryCards();

    galleryItems = document.querySelectorAll(".gallery-card");
    const curatedItems = document.querySelectorAll(".gallery-image-item");
    
    // Merge both for potential future use or just keep them separate
    // We only need galleryItems for project filtering logic.

    initFiltersAndDropdown();
    initSearch();
    initProjectOverlay();
    initStagger();
    initLightbox();
    initVideoHover();
    checkURLParams();
    applyFilters();
});

const curatedImages = [
    "s1.jpeg"
];

/* =====================
   GALLERY GENERATION
===================== */
function generateGalleryCards() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;

    grid.innerHTML = '';

    // Generate Curated Images (Hidden by default)
    curatedImages.forEach((filename, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-image-item hide'; // Start hidden
        item.dataset.src = `assetts/thesignature/${filename}`;
        item.dataset.type = 'image';
        
        item.innerHTML = `
            <img src="assetts/thesignature/${filename}" loading="lazy" alt="Signature Collection">
            <button class="fullscreen-btn" aria-label="Open fullscreen">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 15V9h6V3H3v12z"></path>
                    <path d="M21 9h-6V3h6v6z"></path>
                    <path d="M3 21h6v-6H3v6z"></path>
                    <path d="M21 15v6h-6v-6h6z"></path>
                </svg>
            </button>
        `;
        
        grid.appendChild(item);
    });

    const sortedSlugs = Object.keys(companyData).sort((a, b) =>
        companyData[a].name.localeCompare(companyData[b].name)
    );

    sortedSlugs.forEach((slug, i) => {
        const config = companyData[slug];
        
        let categories = [];
        let coverImages = {};

        // 1. Check for manual 'categories' array (New System)
        if (config.categories && Array.isArray(config.categories)) {
            categories = config.categories;
        } 
        // 2. Check for manual single 'category' (Legacy Override)
        else if (config.category) {
            categories = [config.category];
        } 
        // 3. Automatic Alternating (Fallback)
        else {
            const autoCat = (i % 2 === 0) ? 'indoor' : 'outdoor'; 
            // NOTE: If you want ALL projects to appear in BOTH by default, uncomment next line:
            // categories = ['indoor', 'outdoor'];
            // For now, keeping alternating to preserve existing layout unless specified.
             categories = [autoCat];
        }

        // Determine Cover Images
        // If config.coverImages exists, use it.
        // If config.coverImage exists (single), use it for all.
        // Else default to 1.
        if (config.coverImages) {
            coverImages = config.coverImages;
        } else {
            const defaultIdx = config.coverImage || 1;
            coverImages = { indoor: defaultIdx, outdoor: defaultIdx };
        }
        
        const card = document.createElement('div');
        card.className = `gallery-card`;
        // Join categories with space for easier CSS/JS selection if needed, 
        // but we will use JSON parsing in applyFilters for robustness.
        card.dataset.categories = JSON.stringify(categories); 
        card.dataset.company = slug;
        
        const companyName = config.name;
        const prefix = config.prefix || slug;
        const folder = config.folder || slug;
        
        const img = document.createElement('img');
        img.alt = `${companyName} project`;
        img.loading = 'lazy';
        
        // Initial Image Source (Default to 'indoor' or first available category preference)
        // We will update this dynamically in applyFilters based on active category
        const initialCat = categories.includes('indoor') ? 'indoor' : categories[0];
        const preferredIndex = coverImages[initialCat] || coverImages['indoor'] || 1;
        
        const cacheBust = new Date().getTime();
        const srcPreferred = `assetts/companies/${folder}/${prefix}${preferredIndex}.jpeg?v=${cacheBust}`;
        const srcFallback = `assetts/companies/${folder}/${prefix}1.jpeg?v=${cacheBust}`;
        
        // Store config for dynamic updates
        card.dataset.folder = folder;
        card.dataset.prefix = prefix;
        card.dataset.coverImages = JSON.stringify(coverImages);

        img.onload = () => {
            card.classList.add('has-loaded');
            card.style.opacity = '1';
            
        };
        
        img.onerror = () => {
            if (preferredIndex !== 1) {
                // Try fallback
                console.warn(`Image ${preferredIndex} failed for ${slug}, retrying with index 1`);
                img.src = srcFallback;
            } else {
                // Both failed. Show placeholder.
                console.warn(`Both images failed for ${slug}. Showing placeholder.`);
                img.style.display = 'none';
                
                const placeholder = document.createElement('div');
                placeholder.className = 'gallery-placeholder';
                placeholder.innerHTML = `
                    <div class="gallery-placeholder-icon">📷</div>
                    <div class="gallery-placeholder-text">${companyName}</div>
                `;
                
                // Insert placeholder before image
                card.insertBefore(placeholder, card.firstChild);
                
                card.classList.add('has-loaded');
                card.style.opacity = '1';
                
            }
        };
        
        img.src = srcPreferred;
        
        card.innerHTML = `
            <div class="card-overlay">
                <div class="card-info">
                    <span class="card-category">${categories.join(' & ')}</span>
                    <h3 class="card-title">${companyName}</h3>
                    <button class="view-project-btn">View Project</button>
                </div>
            </div>
        `;
        
        card.prepend(img);
        
        card.style.opacity = '0';
        card.style.transition = 'opacity 0.5s ease';
        
        grid.appendChild(card);
    });
    refreshGalleryItems();
    applyFilters();
    
}

function refreshGalleryItems() {
    galleryItems = document.querySelectorAll(".gallery-card");
}

/* =====================
   VIDEO HOVER
===================== */
function initVideoHover() {
    document.addEventListener('mouseenter', (e) => {
        if (e.target.tagName === 'VIDEO' && e.target.closest('.gallery-card') && !e.target.classList.contains('project-video')) {
            e.target.play().catch(() => { });
        }
    }, true);

    document.addEventListener('mouseleave', (e) => {
        if (e.target.tagName === 'VIDEO' && e.target.closest('.gallery-card') && !e.target.classList.contains('project-video')) {
            e.target.pause();
        }
    }, true);
}

/* =====================
   FILTERS & DROPDOWN
===================== */
function initFiltersAndDropdown() {
    const customDropdown = document.getElementById("customDropdown");
    const dropdownOptions = document.getElementById("dropdownOptions");
    const hiddenSelect = document.getElementById("companySelect");

    if (!customDropdown || !dropdownOptions || !hiddenSelect) return;

    dropdownOptions.innerHTML = '';
    hiddenSelect.innerHTML = '';

    addOption('all', 'All Companies');

    const sortedSlugs = Object.keys(companyData).sort((a, b) =>
        companyData[a].name.localeCompare(companyData[b].name)
    );

    sortedSlugs.forEach(slug => {
        const name = companyData[slug].name;
        addOption(slug, name);
    });

    function addOption(value, text) {
        const item = document.createElement('div');
        item.className = 'dropdown-item';
        item.dataset.value = value;
        item.textContent = text;
        if (value === activeCompany) item.classList.add('active');

        item.addEventListener('click', (e) => {
            e.stopPropagation();
            selectCompany(value, text);
            customDropdown.classList.remove('active');
            dropdownOptions.classList.remove('show');
        });
        dropdownOptions.appendChild(item);

        const option = document.createElement('option');
        option.value = value;
        option.textContent = text;
        hiddenSelect.appendChild(option);
    }

    customDropdown.addEventListener('click', (e) => {
        e.stopPropagation();
        customDropdown.classList.toggle('active');
        dropdownOptions.classList.toggle('show');
    });

    document.addEventListener('click', (e) => {
        if (!customDropdown.contains(e.target)) {
            customDropdown.classList.remove('active');
            dropdownOptions.classList.remove('show');
        }
    });

    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeCategory = btn.dataset.filter;
            applyFilters();
        });
    });
}

/* =====================
   SEARCH
===================== */
function initSearch() {
    const searchInput = document.getElementById('gallerySearch');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        activeSearch = e.target.value.toLowerCase().trim();
        applyFilters();
    });
}

function selectCompany(value, text) {
    activeCompany = value;
    const selectedCompanyLabel = document.getElementById('selectedCompany');
    if (selectedCompanyLabel) selectedCompanyLabel.textContent = value === 'all' ? 'All Companies' : text;

    document.querySelectorAll('.dropdown-item').forEach(item => {
        if (item.dataset.value === value) item.classList.add('active');
        else item.classList.remove('active');
    });

    const hiddenSelect = document.getElementById('companySelect');
    if (hiddenSelect) hiddenSelect.value = value;

    applyFilters();
}

function applyFilters() {
    let visibleIndex = 0;
    
    // Handle Curated Mode
    if (activeCategory === 'curated') {
        // Hide all project cards
        galleryItems.forEach(card => card.classList.add('hide'));
        
        // Show curated items
        const curatedItems = document.querySelectorAll('.gallery-image-item');
        curatedItems.forEach((item, index) => {
            item.classList.remove('hide');
            // Stagger animation
            item.style.animationDelay = `${index * 0.1}s`;
        });
        
        // Hide Dropdown if active? Or disable it?
        // User might be confused if they select a company while in Curated mode.
        // For now, let's just ignore company selection or let it be.
        return; 
    } else {
        // Hide curated items
        const curatedItems = document.querySelectorAll('.gallery-image-item');
        curatedItems.forEach(item => item.classList.add('hide'));
    }

    galleryItems.forEach(card => {
        const company = card.dataset.company;
        // Parse categories (array of strings)
        let categories = [];
        try {
            categories = JSON.parse(card.dataset.categories || '[]');
        } catch (e) {
            console.error('Error parsing categories for', company, e);
        }

        const matchesCategory = activeCategory === "all" || categories.includes(activeCategory);
        const matchesCompany = activeCompany === "all" || company === activeCompany;

        // Search Logic
        const companyName = (companyData[company]?.name || company).toLowerCase();
        const matchesSearch = activeSearch === '' || companyName.includes(activeSearch);

        if (matchesCategory && matchesCompany && matchesSearch) {
            card.classList.remove("hide");
            
            // --- DYNAMIC IMAGE SWITCHING LOGIC ---
            // If filtering by 'indoor' or 'outdoor', switch the cover image to match that category preference.
            // If 'all', default to 'indoor' preference or whatever is first.
            const targetCat = (activeCategory === 'all') ? (categories.includes('indoor') ? 'indoor' : categories[0]) : activeCategory;
            
            // Get coverImages map
            let coverImages = {};
            try {
                coverImages = JSON.parse(card.dataset.coverImages || '{}');
            } catch (e) {}

            // Find best index
            const newIndex = coverImages[targetCat] || coverImages['indoor'] || 1;
            
            // Update src if needed (avoid flicker if same)
            const img = card.querySelector('img');
            if (img) {
                const folder = card.dataset.folder;
                const prefix = card.dataset.prefix;
                // Check if current src already matches (ignoring cache bust)
                // We reconstruct the basic path to check
                if (folder && prefix) {
                    // Note: We are just blindly setting it because cacheBust might change if we recalc, 
                    // but practically we should just check the index.
                    // For simplicity, let's just update it. Browser cache handles the rest.
                    const cacheBust = new Date().getTime();
                    // Only update if the index is different from what we think it is?
                    // Hard to know current index without parsing src.
                    // Let's just update it.
                     const newSrc = `assetts/companies/${folder}/${prefix}${newIndex}.jpeg?v=${cacheBust}`;
                     // Optimization: Check if src contains the correct index file
                     if (!img.src.includes(`${prefix}${newIndex}.jpeg`)) {
                         img.src = newSrc;
                     }
                }
            }

            // Update category label
            const catTag = card.querySelector('.card-category');
            if (catTag) {
                if (activeCategory === "all") {
                    catTag.style.display = 'none';
                } else {
                    catTag.style.display = '';
                    catTag.textContent = activeCategory; // Show "indoor" or "outdoor" depending on filter
                }
            }

            card.style.transitionDelay = `${visibleIndex * 0.05}s`;
            setTimeout(() => card.classList.add("show"), 50);
            visibleIndex++;
        } else {
            card.classList.add("hide");
            card.classList.remove("show");
            card.style.transitionDelay = "0s";
        }
    });
    updateVisibleImages();
}

function updateVisibleImages() {
    const visible = Array.from(galleryItems).filter(item => !item.classList.contains("hide"));
    visibleImages.length = 0;
    visibleImages.push(...visible);
}

/* =====================
   PROJECT OVERLAY (ROBUST)
===================== */
function initProjectOverlay() {
    const overlay = document.getElementById('projectOverlay');
    const closeBtn = document.getElementById('projectOverlayClose');
    if (!overlay) return;

    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.view-project-btn');
        if (btn) {
            e.stopPropagation();
            const card = btn.closest('.gallery-card');
            const companySlug = card.dataset.company;
            const category = card.dataset.category;
            openProjectOverlay(companySlug, category);
        }
    });

    if (closeBtn) closeBtn.addEventListener('click', closeProjectOverlay);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('active')) {
            closeProjectOverlay();
        }
    });
}

function openProjectOverlay(companySlug, category) {
    const overlay = document.getElementById('projectOverlay');
    const grid = document.getElementById('projectOverlayGrid');
    const title = document.getElementById('projectOverlayTitle');
    const catLabel = document.getElementById('projectOverlayCategory');

    if (!overlay || !grid) return;

    grid.innerHTML = ''; 

    if (title) title.textContent = companyData[companySlug]?.name || companySlug;
    if (catLabel) catLabel.textContent = 'Curated Project Showcase';

    // Insert Filter Buttons for Overlay
    // We'll insert them after the header, before the grid.
    // Check if they already exist to avoid duplicates
    let filterContainer = overlay.querySelector('.overlay-filters');
    if (!filterContainer) {
        filterContainer = document.createElement('div');
        filterContainer.className = 'overlay-filters';
        filterContainer.style.textAlign = 'center';
        filterContainer.style.marginBottom = '20px';
        filterContainer.innerHTML = `
            <button class="filter-btn active" data-filter="all">All</button>
            <button class="filter-btn" data-filter="indoor">Indoor</button>
            <button class="filter-btn" data-filter="outdoor">Outdoor</button>
        `;
        // Insert after header
        const header = overlay.querySelector('.project-overlay-header');
        if (header) {
            header.after(filterContainer);
        } else {
            grid.before(filterContainer);
        }
    }

    // Reset Overlay Filters
    const overlayBtns = filterContainer.querySelectorAll('.filter-btn');
    overlayBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === 'all') btn.classList.add('active');
        
        // Clone for clean event listeners or just add new ones carefully
        // Simplest: just overwrite onclick or addEventListener with cleanup?
        // Let's rely on event delegation or re-add listeners. 
        // Since we create this once, we need robust listeners.
        // Actually, let's just re-render buttons every time to be safe/simple for now
        // or just handle click logic here.
        btn.onclick = (e) => {
             overlayBtns.forEach(b => b.classList.remove('active'));
             e.target.classList.add('active');
             const filter = e.target.dataset.filter;
             
             // Filter Logic
             const items = grid.querySelectorAll('.project-item');
             items.forEach(item => {
                 const itemCat = item.dataset.category; // "indoor" or "outdoor" or undefined
                 if (filter === 'all') {
                     item.style.display = '';
                 } else {
                     if (itemCat === filter) {
                         item.style.display = '';
                     } else {
                         item.style.display = 'none';
                     }
                 }
             });
        };
    });


    // Default image categorization for companies that don't have explicit overrides yet
    // This allows the filter buttons to work immediately for all companies.
    // User can customize later.
    const defaultImageCategories = {};
    // Let's assume a default pattern: 1-5 indoor, 6-10 outdoor, or just alternate?
    // User said "i will change it later", so let's just assign everything to 'indoor' or 'outdoor' or mix?
    // Let's assign alternating for now as a placeholder so filters show *something* changing.
    for (let i = 1; i <= 30; i++) {
        defaultImageCategories[i] = (i % 2 !== 0) ? 'indoor' : 'outdoor';
    }

    const config = companyData[companySlug];
    const prefix = config.prefix || companySlug;
    const folder = config.folder || companySlug;
    // Use config.imageCategories if exists, else use default pattern
    const imageCategories = config.imageCategories || defaultImageCategories;

    const probes = [];
    const probeImage = (idx) => {
        return new Promise(resolve => {
            const img = new Image();
            const cacheBust = new Date().getTime(); // or remove for prod
            const src = `assetts/companies/${folder}/${prefix}${idx}.jpeg`; // removed cacheBust for cleanliness or keep it?
            // Let's keep it simple.
            
            img.src = src;
            img.onload = () => resolve({ type: 'image', src: src, index: idx, category: imageCategories[idx] });
            img.onerror = () => resolve(null);
        });
    };

    const probeVideo = (idx) => {
        return new Promise(resolve => {
            const video = document.createElement('video');
            const src = `assetts/companies/${folder}/${prefix}${idx}.mp4`;
            video.src = src;
            video.onloadedmetadata = () => resolve({ type: 'video', src: src, index: idx, category: imageCategories[idx] });
            video.onerror = () => resolve(null);
        });
    };

    // Probe 1..40 to include more images and videos
    for (let i = 1; i <= 40; i++) {
        probes.push(probeImage(i));
        probes.push(probeVideo(i));
    }

    Promise.all(probes).then(results => {
        const validMedia = results.filter(r => r !== null);
        // Sort by index
        validMedia.sort((a, b) => a.index - b.index);

        // Remove duplicates if image+video same index? 
        // Usually we might have image1 and video1? 
        // If so, prefer video? or show both?
        // Let's just show unique sources.
        
        validMedia.forEach(media => {
            const item = document.createElement('div');
            item.className = 'project-item';
            // Default to 'indoor' if not specified? Or 'uncategorized'?
            // If user wants to filter, they must specify. 
            // If undefined, maybe show in both? or just show in All?
            // Let's assume if not defined, it shows in All but hidden in specific filters unless we force a default.
            // But user said: "out of 10... some indoor some outdoor".
            if (media.category) {
                item.dataset.category = media.category;
            }
            
            if (media.type === 'image') {
                item.dataset.mediaSrc = media.src;
                item.dataset.type = 'image';
                item.innerHTML = `
                    <div class="project-media" style="position:relative;">
                        <img src="${media.src}" loading="lazy" alt="Project Image">
                        <button class="fullscreen-btn" aria-label="Open fullscreen" style="position:absolute;top:10px;right:10px;width:36px;height:36px;border:none;border-radius:50%;background:rgba(0,0,0,0.4);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M9 3H3v6M21 9V3h-6M3 15v6h6M15 21h6v-6"/>
                            </svg>
                        </button>
                    </div>
                `;
            } else {
                item.dataset.mediaSrc = media.src;
                item.dataset.type = 'video';
                item.innerHTML = `
                    <video controls playsinline>
                        <source src="${media.src}" type="video/mp4">
                    </video>
                `;
            }
            grid.appendChild(item);
        });

        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

function closeProjectOverlay() {
    const overlay = document.getElementById('projectOverlay');
    if (overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

/* =====================
   LIGHTBOX
===================== */
function initLightbox() {
    const lightbox = document.getElementById('lightbox');
    const container = document.getElementById('lightboxMediaContainer');
    if (!lightbox || !container) return;
    
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');
    
    let currentIndex = 0;
    let currentMediaList = []; // Array of { src, type }

    function updateLightbox(index) {
        if (currentMediaList.length === 0) return;
        
        // Wrap around logic
        if (index < 0) index = currentMediaList.length - 1;
        if (index >= currentMediaList.length) index = 0;
        
        currentIndex = index;
        const item = currentMediaList[currentIndex];
        
        container.innerHTML = '';
        if (item.type === 'video') {
            const video = document.createElement('video');
            video.controls = true;
            video.playsInline = true;
            video.autoplay = true; 
            video.className = 'lightbox-image';
            const source = document.createElement('source');
            source.src = item.src;
            source.type = 'video/mp4';
            video.appendChild(source);
            container.appendChild(video);
        } else {
            const img = document.createElement('img');
            img.src = item.src;
            img.alt = 'Preview';
            img.className = 'lightbox-image';
            container.appendChild(img);
        }
    }

    function openLightbox(initialSrc, type, context = 'unknown') {
        currentMediaList = [];
        
        if (context === 'project') {
            // Get all items from project overlay grid
            const items = document.querySelectorAll('#projectOverlayGrid .project-item');
            items.forEach(item => {
                const src = item.dataset.mediaSrc || item.querySelector('img')?.src;
                const itemType = item.dataset.type || 'image';
                if (src) currentMediaList.push({ src, type: itemType });
            });
        } else if (context === 'curated') {
            // Get all visible curated items
            const items = document.querySelectorAll('.gallery-image-item:not(.hide)');
            items.forEach(item => {
                const src = item.dataset.src;
                if (src) currentMediaList.push({ src, type: 'image' });
            });
        } else {
            // Fallback for single item
            currentMediaList.push({ src: initialSrc, type });
        }

        // Find index of initialSrc
        // We use loose comparison because src might differ (e.g. absolute vs relative)
        currentIndex = currentMediaList.findIndex(item => item.src === initialSrc || initialSrc.endsWith(item.src) || item.src.endsWith(initialSrc));
        if (currentIndex === -1) currentIndex = 0;

        lightbox.classList.add('active');
        document.body.classList.add('lightbox-open');
        document.body.style.overflow = 'hidden';
        
        updateLightbox(currentIndex);
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.classList.remove('lightbox-open');
        document.body.style.overflow = '';
        container.innerHTML = '';
    }

    // Event Delegation for Opening
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.fullscreen-btn');
        let targetElement = btn;
        
        // If not btn, check for image click
        if (!targetElement) {
             const img = e.target.closest('img');
             if (img) targetElement = img;
        }

        if (targetElement) {
            // Check project item
            const projectItem = targetElement.closest('.project-item');
            if (projectItem && projectItem.closest('#projectOverlayGrid')) {
                const src = projectItem.dataset.mediaSrc || projectItem.querySelector('img')?.src;
                const type = projectItem.dataset.type || 'image';
                
                // Only open if we have a valid src
                if (src) {
                     e.stopPropagation();
                     openLightbox(src, type, 'project');
                }
                return;
            }
            
            // Check gallery image item (Curated)
            const galleryItem = targetElement.closest('.gallery-image-item');
            if (galleryItem) {
                 e.stopPropagation();
                 const src = galleryItem.dataset.src;
                 openLightbox(src, 'image', 'curated');
                 return;
            }
        }
    });

    // Navigation Events
    if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            updateLightbox(currentIndex - 1);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            updateLightbox(currentIndex + 1);
        });
    }

    if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            closeLightbox();
        });
    }

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (!lightbox.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') updateLightbox(currentIndex - 1);
        if (e.key === 'ArrowRight') updateLightbox(currentIndex + 1);
    });
}

function initStagger() {
    // Placeholder for stagger logic
}

function checkURLParams() {
    // Placeholder for URL params logic
}
