// ==========================================
// LEGACY PAGE LOGIC (Hero & Journey Sections)
// ==========================================

document.addEventListener('DOMContentLoaded', () => {

    // --- UTILS ---
    const debounce = (fn, delay) => {
        let timeout;
        return (...args) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => fn(...args), delay);
        };
    };

    // --- CACHED ELEMENTS ---
    const journeySection = document.getElementById('our-journey');
    const path = document.getElementById('goldLine');
    const svg = document.getElementById('threadSvg');
    const threadContainer = document.querySelector('.thread-container');
    const heroSlides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.nav-dot');
    const heroDotsContainer = document.getElementById('heroDots');
    const globeContainer = document.getElementById('globeViz');
    const modal = document.getElementById('previewModal');

    // --- HERO SECTION: STICKY DOTS & FADE IN ---

    // Make scrollToSection global so HTML onclick attributes work
    window.scrollToSection = function (index) {
        if (heroSlides[index]) {
            // Check if already there to prevent redundant events
            const rect = heroSlides[index].getBoundingClientRect();
            if (Math.abs(rect.top) > 10) {
                heroSlides[index].scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    };

    if (heroSlides.length > 0 && dots.length > 0) {
        const heroObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const index = Array.from(heroSlides).indexOf(entry.target);
                    if (index !== -1) {
                        dots.forEach(d => d.classList.remove('active'));
                        if (dots[index]) dots[index].classList.add('active');

                        // Animate content box
                        const content = entry.target.querySelector('.hero-content-box');
                        if (content) content.classList.add('visible');
                    }
                }
            });
        }, { threshold: 0.5 });

        heroSlides.forEach(s => heroObserver.observe(s));
    }

    // --- JOURNEY SECTION: GOLD THREAD ANIMATION ---
    let pathLength = 0;
    let journeyRect = null;
    let lastHeroRect = null;
    let windowHeight = window.innerHeight;

    // 1. Calculate and Draw the Path (Only on Load/Resize)
    function calculatePath() {
        const nodes = document.querySelectorAll('.node');

        if (!nodes.length || !threadContainer || !svg || !path) return;

        const containerWidth = threadContainer.offsetWidth;
        const containerHeight = threadContainer.offsetHeight;

        // Resize SVG to match container
        svg.setAttribute('width', containerWidth);
        svg.setAttribute('height', containerHeight);
        svg.setAttribute('viewBox', `0 0 ${containerWidth} ${containerHeight}`);

        let d = '';
        // Coordinates relative to the SVG/Container
        const containerRect = threadContainer.getBoundingClientRect();

        nodes.forEach((node, index) => {
            const rect = node.getBoundingClientRect();

            // Center of the node relative to container
            const x = rect.left + rect.width / 2 - containerRect.left;
            const y = rect.top + rect.height / 2 - containerRect.top;

            if (index === 0) {
                d += `M ${x} ${0} L ${x} ${y}`; // Start from top of container to first node
            } else {
                const prevNode = nodes[index - 1];
                const prevRect = prevNode.getBoundingClientRect();
                const prevX = prevRect.left + prevRect.width / 2 - containerRect.left;
                const prevY = prevRect.top + prevRect.height / 2 - containerRect.top;

                // Bezier curve for smooth connection
                const cp1y = prevY + (y - prevY) / 2;
                const cp2y = prevY + (y - prevY) / 2;
                d += ` C ${prevX} ${cp1y}, ${x} ${cp2y}, ${x} ${y}`;
            }
        });

        // Continue line to bottom of container
        if (nodes.length > 0) {
            const lastNode = nodes[nodes.length - 1];
            const lastRect = lastNode.getBoundingClientRect();
            const lastX = lastRect.left + lastRect.width / 2 - containerRect.left;
            const lastY = lastRect.top + lastRect.height / 2 - containerRect.top;
            d += ` L ${lastX} ${containerHeight}`;
        }

        path.setAttribute('d', d);

        // Cache values for scroll animation
        pathLength = path.getTotalLength();
        path.style.strokeDasharray = pathLength;

        // Update cached layout values
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (journeySection) {
            const rect = journeySection.getBoundingClientRect();
            journeyRect = {
                top: rect.top + scrollTop,
                height: rect.height
            };
        }

        // Cache Last Hero Section Position for Sticky Dots
        const lastHero = heroSlides[heroSlides.length - 1];
        if (lastHero) {
            const rect = lastHero.getBoundingClientRect();
            lastHeroRect = {
                bottom: rect.bottom + scrollTop
            };
        }

        windowHeight = window.innerHeight;

        // Trigger one update to set initial state
        updateScrollProgress();
    }

    // 2. Update Animation Progress (On Scroll) - FAST
    function updateScrollProgress() {
        if (!journeySection || !path || !journeyRect) return;

        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Calculate intersection
        // Start drawing when the section enters the viewport
        const startPoint = journeyRect.top - windowHeight;
        const endPoint = journeyRect.top + journeyRect.height;
        const distance = endPoint - startPoint;

        let scrolled = scrollTop - startPoint;
        let percentage = scrolled / distance;

        // Clamp between 0 and 1
        percentage = Math.max(0, Math.min(1, percentage));

        // Boost percentage slightly to ensure it completes visually before the very end
        percentage = Math.min(percentage * 1.2, 1);

        const drawLength = pathLength * percentage;
        path.style.strokeDashoffset = Math.max(0, pathLength - drawLength);
    }

    // Intersection Observer for Story Sections (Fade In)
    const storyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Stop observing once visible to save resources
                storyObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.story-section').forEach(el => storyObserver.observe(el));

    // Event Listeners for Drawing
    window.addEventListener('load', calculatePath);
    window.addEventListener('resize', debounce(calculatePath, 200));

    // Optimize scroll event with throttling
    let isScrolling = false;

    // Combined Scroll Handler - Optimized with Viewport Checks
    window.addEventListener('scroll', () => {
        if (!isScrolling) {
            window.requestAnimationFrame(() => {
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

                // 1. Update Gold Thread (Only if Journey is near view)
                if (journeySection && journeyRect) {
                    const startPoint = journeyRect.top - windowHeight - 500;
                    const endPoint = journeyRect.top + journeyRect.height + 500;

                    if (scrollTop >= startPoint && scrollTop <= endPoint) {
                        updateScrollProgress();
                    }
                }

                // 2. Update Sticky Dots (Moved logic here for performance)
                if (lastHeroRect && heroDotsContainer) {
                    const relativeBottom = lastHeroRect.bottom - scrollTop;
                    const isVisible = relativeBottom >= -100;
                    const currentOpacity = heroDotsContainer.style.opacity;

                    if (isVisible && currentOpacity !== '1') {
                        heroDotsContainer.style.opacity = '1';
                        heroDotsContainer.style.pointerEvents = 'auto';
                    } else if (!isVisible && currentOpacity !== '0') {
                        heroDotsContainer.style.opacity = '0';
                        heroDotsContainer.style.pointerEvents = 'none';
                    }
                }

                isScrolling = false;
            });
            isScrolling = true;
        }
    });

    // Separated Sticky Dots Logic (Removed redundant checkStickyDots since it's in scroll handler)

    // ==========================================
    // GLOBE / MAP SECTION LOGIC
    // ==========================================

    // DATA: Projects with Approx India Locations
    const cityCoords = {
        mumbai: { label: 'Mumbai', lat: 19.0760, lng: 72.8777 },
        naviMumbai: { label: 'Navi Mumbai', lat: 19.0330, lng: 73.0297 },
        pune: { label: 'Pune', lat: 18.5204, lng: 73.8567 },
        delhi: { label: 'Delhi', lat: 28.6139, lng: 77.2090 },
        gurgaon: { label: 'Gurgaon', lat: 28.4595, lng: 77.0266 },
        bangalore: { label: 'Bangalore', lat: 12.9716, lng: 77.5946 },
        chennai: { label: 'Chennai', lat: 13.0827, lng: 80.2707 },
        kolkata: { label: 'Kolkata', lat: 22.5726, lng: 88.3639 },
        ahmedabad: { label: 'Ahmedabad', lat: 23.0225, lng: 72.5714 },
        palava: { label: 'Palava City', lat: 19.1680007, lng: 73.073047 }
    };

    const companyLocations = [
        { id: 'dpworld', title: 'DP World', city: 'mumbai', folder: 'dpworld', prefix: 'dp' },
        { id: 'kkr', title: 'Kolkata Knight Riders', city: 'mumbai', folder: 'kkr', prefix: 'kkr' },
        { id: 'gkd', title: 'Gauri Khan Designs', city: 'mumbai', folder: 'gkd', prefix: 'gkd' },
        { id: 'manishmalhotra', title: 'Manish Malhotra', city: 'delhi', folder: 'manishmalhotra', prefix: 'manishmalhotra' },
        { id: 'redchillies', title: 'Red Chillies', city: 'mumbai', folder: 'redchillies', prefix: 'redchillies' },
        { id: 'chalethotelgroup', title: 'Chalet Hotel Group', city: 'naviMumbai', folder: 'chalethotelgroup', prefix: 'chalethotelgroup' },
        { id: 'dow', title: 'DOW', city: 'mumbai', folder: 'dow', prefix: 'dow' },
        { id: 'saintgobain', title: 'Saint Gobain', city: 'mumbai', folder: 'saintgobain', prefix: 'saintgobain' },
        { id: 'wpp', title: 'WPP', city: 'mumbai', folder: 'wpp', prefix: 'wpp' },
        { id: 'jsw', title: 'JSW', city: 'mumbai', folder: 'jsw', prefix: 'jsw' },
        { id: 'hdfc', title: 'HDFC', city: 'ahmedabad', folder: 'hdfc', prefix: 'hdfc' },
        { id: 'icici', title: 'ICICI', city: 'mumbai', folder: 'icici', prefix: 'icici' },
        { id: 'bob', title: 'BOB', city: 'pune', folder: 'bob', prefix: 'bob' },
        { id: 'boi', title: 'Bank Of India', city: 'mumbai', folder: 'boi', prefix: 'boi' },
        { id: 'pnb', title: 'PNB', city: 'mumbai', folder: 'pnb', prefix: 'pnb' },
        { id: 'piramal', title: 'Piramal', city: 'mumbai', folder: 'piramal', prefix: 'piramal' },
        { id: 'l&t', title: 'L&T', city: 'mumbai', folder: 'l&t', prefix: 'l&t' },
        { id: 'hiranandani', title: 'Hiranandani', city: 'mumbai', folder: 'hiranandani', prefix: 'hiranandani' },
        { id: 'kalpatru', title: 'Kalpatru', city: 'mumbai', folder: 'kalpatru', prefix: 'kalpatru' },
        { id: 'lodha', title: 'Lodha', city: 'mumbai', folder: 'lodha', prefix: 'lodha' },
        { id: 'pluxee', title: 'Pluxee', city: 'bangalore', folder: 'pluxee', prefix: 'pluxee' },
        { id: 'raheja', title: 'Raheja', city: 'mumbai', folder: 'raheja', prefix: 'raheja' },
        { id: 'rustomjee', title: 'Rustomjee', city: 'mumbai', folder: 'rustomjee', prefix: 'rustomjee' },
        { id: 'shapoorji', title: 'Shapoorji', city: 'mumbai', folder: 'shapoorji', prefix: 'shapoorji' },
        { id: 'raunak', title: 'Raunak', city: 'mumbai', folder: 'raunak', prefix: 'raunak' },
        { id: 'elementrealty', title: 'Element Realty', city: 'mumbai', folder: 'elementreality', prefix: 'elementreality' },
        { id: 'abrrealty', title: 'ABR Realty', city: 'mumbai', folder: 'abrrealty', prefix: 'abrrealty' },
        { id: 'prestige', title: 'Prestige', city: 'mumbai', folder: 'prestige', prefix: 'prestige' },
        { id: 'chandakdeveloper', title: 'Chandak Developers', city: 'mumbai', folder: 'chandakdeveloper', prefix: 'chandakdeveloper' },
        { id: 'runwal', title: 'Runwal', city: 'mumbai', folder: 'runwal', prefix: 'runwal' },
        { id: 'econship', title: 'Econship', city: 'mumbai', folder: 'econship', prefix: 'econship' },
        { id: 'indospace', title: 'Indo Space', city: 'pune', folder: 'indospace', prefix: 'indospace' },
        { id: 'nivedita', title: 'Nivedita', city: 'pune', folder: 'nivedita', prefix: 'nivedita' },
        { id: 'falgunishanepeacock', title: 'Falguni Shane Peacock', city: 'mumbai', folder: 'falgunihanepeacock', prefix: 'falgunihanepeacock' },
        { id: 'manubhaijewellers', title: 'Manubhai Jewellers', city: 'mumbai', folder: 'manubhaijewellers', prefix: 'manubhaijewellers' },
        { id: 'spyker', title: 'Spyker', city: 'bangalore', folder: 'spyker', prefix: 'spyker' },
        { id: 'sonypictures', title: 'Sony Pictures', city: 'kolkata', folder: 'sonypictures', prefix: 'sonypictures' },
        { id: 'inox', title: 'INOX', city: 'mumbai', folder: 'inox', prefix: 'inox' },
        { id: 'bsv', title: 'BSV', city: 'mumbai', folder: 'bsv', prefix: 'bsv' },
        { id: 'ipl', title: 'IPL', city: 'mumbai', folder: 'ipl', prefix: 'ipl' },
        { id: 'acmesafetyshoes', title: 'Acme Safety Shoes', city: 'mumbai', folder: 'acmesafetyshoes', prefix: 'acmesafetyshoes' },
        { id: 'smlabel', title: 'SM Label', city: 'mumbai', folder: 'smlabel', prefix: 'smlabel' },
        { id: 'emil', title: 'EMIL', city: 'mumbai', folder: 'emil', prefix: 'emil' },
        { id: 'entisi', title: 'Entisi', city: 'mumbai', folder: 'entisi', prefix: 'entisi' },
        { id: 'teavillacafe', title: 'Tea Villa Café', city: 'mumbai', folder: 'teavillacafe', prefix: 'teavillacafe' },
        { id: 'tresmode', title: 'Tresmode', city: 'mumbai', folder: 'tresmode', prefix: 'tresmode' },
        { id: 'iitmumbai', title: 'IIT Mumbai', city: 'mumbai', folder: 'iitmumbai', prefix: 'iitmumbai' },
        { id: 'lodhaworldschool', title: 'Lodha World School', city: 'mumbai', folder: 'lodhaworldschool', prefix: 'lodhaworldschool' },
        { id: 'pawarschool', title: 'Pawar School', city: 'mumbai', folder: 'pawarschool', prefix: 'pawarschool' },
        { id: 'oakwoodschool', title: 'Oak wood School', city: 'mumbai', folder: 'oakwoodschool', prefix: 'oakwoodschool' },
        { id: 'travelcue', title: 'Travel Cue', city: 'mumbai', folder: 'travelcue', prefix: 'travelcue' },
        { id: 'bluemarine', title: 'Blue Marine', city: 'mumbai', folder: 'bluemarine', prefix: 'bluemarine' },
        { id: 'zesttravels', title: 'Zest Travels', city: 'mumbai', folder: 'zesttravels', prefix: 'zesttravels' },
        { id: 'mankind', title: 'Mankind', city: 'mumbai', folder: 'mankind', prefix: 'mankind' },
        { id: 'acg', title: 'ACG', city: 'mumbai', folder: 'acg', prefix: 'acg' },
        { id: 'roots', title: 'The Roots', city: 'mumbai', folder: 'roots', prefix: 'roots' },
        { id: 'hindujahospital', title: 'Hinduja Hospital', city: 'mumbai', folder: 'hindujahospital', prefix: 'hindujahospital' },
        { id: 'apollohospital', title: 'Apollo Hospital', city: 'mumbai', folder: 'appolohospital', prefix: 'appolohospital' }
    ];

    const projects = companyLocations.map((company) => {
        const city = cityCoords[company.city] || cityCoords.mumbai;
        const mediaSrc = `assetts/companies/${company.folder}/${company.prefix}1.jpeg`;
        return {
            id: company.id,
            title: company.title,
            location: `${city.label}, India`,
            lat: city.lat,
            lng: city.lng,
            media: { type: 'image', src: mediaSrc },
            desc: `Project location: ${city.label}, India.`,
            fullImages: [
                `assetts/companies/${company.folder}/${company.prefix}1.jpeg`,
                `assetts/companies/${company.folder}/${company.prefix}2.jpeg`
            ]
        };
    });

    // --- GLOBE INITIALIZATION ---
    // Only initialize if the container exists
    if (globeContainer) {
        // Show loading state immediately
        globeContainer.innerHTML = '<div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);color:white;">Loading Globe...</div>';

        // Defer globe initialization slightly to prioritize page load
        setTimeout(() => {
            try {
                if (typeof Globe === 'undefined') {
                    throw new Error('Globe library failed to load. Please check your internet connection.');
                }

                // Clear loading text
                globeContainer.innerHTML = '';

                let hoverExitTimeout;
                let hoverZoomTimeout;
                let hoverSwitchTimeout;
                let lastHoverId = null;
                let currentHoverId = null;
                let hoverActiveId = null;
                let hoverCooldownUntil = 0;
                let lastViewBeforeHover = null;
                let isUserInteracting = false;
                let lastHoverPoint = null;

                const world = Globe()
                    // Use a simple color first for instant visual
                    .backgroundColor('#000000')
                    // Use Esri World Imagery (High-res Satellite) - Stable & High Quality
                    .globeTileEngineUrl((x, y, l) => `https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/${l}/${y}/${x}`)
                    .globeImageUrl(null) // Disable single texture to force tiles
                    .backgroundImageUrl('https://unpkg.com/three-globe/example/img/night-sky.png')

                    .atmosphereColor('lightskyblue')
                    .atmosphereAltitude(0.15)
                    .pointOfView({ lat: 20, lng: 77, altitude: 2.5 }) // Start view over India/Middle East
                    .pointsData(projects)
                    .pointLat('lat')
                    .pointLng('lng')
                    .pointColor(() => 'rgba(0,0,0,0)') // Transparent (Hidden cylinders)
                    .pointAltitude(0) // Flat (No height)
                    .pointRadius(0.2) // Smaller hit area for accurate selection in clusters
                    .pointLabel('title') // Native tooltip
                    // Rings for hover effect
                    .ringsData(projects) // Show rings for ALL projects permanently
                    .ringColor(() => '#D4AF37')
                    .ringMaxRadius(2) // Smaller, cleaner rings
                    .ringPropagationSpeed(2)
                    .ringRepeatPeriod(2000) // Slower pulse
                    // Add HTML Markers for Project Labels (Visible on Zoom)
                    .htmlElementsData(projects)
                    .htmlElement(d => {
                        const el = document.createElement('div');
                        el.innerHTML = `
                        <div class="project-marker" style="display: none; cursor: pointer; transform: translate(-50%, -50%);">
                            <div style="width: 12px; height: 12px; background: #d4af37; border-radius: 50%; box-shadow: 0 0 10px rgba(212,175,55,0.8); border: 2px solid white;"></div>
                            <div style="background: rgba(0,0,0,0.8); color: #d4af37; padding: 4px 8px; border-radius: 4px; font-family: 'Lato', sans-serif; font-size: 12px; margin-top: 5px; white-space: nowrap; border: 1px solid #d4af37;">
                                ${d.title}
                            </div>
                        </div>
                    `;
                        // Add click listener to the marker
                        el.querySelector('.project-marker').onclick = (e) => {
                            e.stopPropagation();
                            e.preventDefault();
                            lastHoverPoint = d;
                            currentHoverId = d.id || d.title;
                            hoverActiveId = currentHoverId;
                            openPreview(d);
                        };
                        return el;
                    })

                const getHoverAltitude = (currentAlt) => {
                    if (currentAlt > 1.4) return 0.008;
                    if (currentAlt > 0.9) return 0.006;
                    return Math.max(currentAlt, 0.0035); // ultra-close minimum zoom
                };

                world.onPointHover(hoverObj => {
                    // Handle cursor
                    if (globeContainer) globeContainer.style.cursor = hoverObj ? 'pointer' : 'default';

                    // Clear any pending hover actions
                    if (hoverExitTimeout) clearTimeout(hoverExitTimeout);
                    if (hoverZoomTimeout) clearTimeout(hoverZoomTimeout);
                    if (hoverSwitchTimeout) clearTimeout(hoverSwitchTimeout);

                    const hoverId = hoverObj ? (hoverObj.id || hoverObj.title) : null;
                    currentHoverId = hoverId;
                    if (hoverObj) lastHoverPoint = hoverObj;

                    if (!hoverObj) {
                        lastHoverId = null;
                        hoverActiveId = null;
                        lastHoverPoint = null;

                        if (!isUserInteracting) {
                            hoverExitTimeout = setTimeout(() => {
                                const currentAlt = world.pointOfView().altitude;
                                // Smoothly return only if we are still close-in
                                if (lastViewBeforeHover && currentAlt < 0.6) {
                                    world.pointOfView(lastViewBeforeHover, 900);
                                }

                                // Resume auto-rotate only if we are zoomed out
                                if (currentAlt > 1.2) {
                                    world.controls().autoRotate = true;
                                }
                            }, 250);
                        }

                        return;
                    }

                    // Avoid auto-zoom while user is actively interacting
                    if (isUserInteracting) return;

                    const currentAlt = world.pointOfView().altitude;
                    const targetAlt = getHoverAltitude(currentAlt);

                    if (hoverId && hoverId === lastHoverId && currentAlt <= targetAlt + 0.002) return;

                    const now = Date.now();
                    const isZoomedIn = currentAlt < 0.25;

                    // If we're in cooldown, don't switch targets
                    if (now < hoverCooldownUntil && hoverActiveId && hoverId !== hoverActiveId) {
                        return;
                    }

                    // When zoomed in, only allow switching after a sustained hover
                    if (isZoomedIn && hoverActiveId && hoverId !== hoverActiveId) {
                        hoverSwitchTimeout = setTimeout(() => {
                            if (currentHoverId !== hoverId) return;
                            hoverActiveId = hoverId;
                            lastHoverId = null;
                        }, 400);
                        return;
                    }

                    // Stop rotation immediately on hover
                    world.controls().autoRotate = false;

                    // Cache view before hover zoom (only once while zoomed out)
                    const currentView = world.pointOfView();
                    if (!lastViewBeforeHover || currentView.altitude > 1.2) {
                        lastViewBeforeHover = { ...currentView };
                    }

                    const candidate = hoverObj;
                    const candidateId = hoverId;
                    const switchDelay = currentAlt < 0.25 ? 300 : 150;

                    hoverZoomTimeout = setTimeout(() => {
                        if (isUserInteracting) return;
                        if (currentHoverId !== candidateId) return;

                        hoverActiveId = candidateId;
                        lastHoverId = candidateId;
                        hoverCooldownUntil = Date.now() + 900;
                        const targetAlt = getHoverAltitude(world.pointOfView().altitude);
                        world.pointOfView({
                            lat: candidate.lat,
                            lng: candidate.lng,
                            altitude: targetAlt
                        }, 900);
                    }, switchDelay);
                })
                    .onGlobeClick(() => {
                        // Reset view on globe click
                        world.controls().autoRotate = true;
                        world.pointOfView({ altitude: 2.5 }, 1500);
                    })
                    .onPointClick(point => {
                        // Click to zoom and open preview
                        const selectedPoint = lastHoverPoint || point;
                        currentHoverId = selectedPoint.id || selectedPoint.title;
                        hoverActiveId = currentHoverId;
                        hoverCooldownUntil = Date.now() + 1200;

                        const targetAlt = getHoverAltitude(world.pointOfView().altitude);
                        world.pointOfView({
                            lat: selectedPoint.lat,
                            lng: selectedPoint.lng,
                            altitude: targetAlt
                        }, 900);

                        openPreview(selectedPoint);
                    })
                    (globeContainer);

                // Add strong ambient light to brighten the Esri tiles and water
                // Check if THREE is available (Globe.gl usually exposes it)
                if (window.THREE) {
                    world.scene().add(new window.THREE.AmbientLight(0xffffff, 1.5));
                } else {
                    console.warn('THREE not found globally, skipping ambient light.');
                }

                // Config
                world.controls().autoRotate = true;
                world.controls().autoRotateSpeed = 0.5;
                world.controls().enableZoom = true; // Enable zoom to allow user to separate clusters
                world.controls().minDistance = 101.5; // Allow getting very close (Earth radius is ~100 in globe.gl units usually, but here altitude is relative)
                // Note: minDistance/maxDistance logic depends on the underlying controls. 
                // Globe.gl uses altitude for pointOfView. 
                // For standard OrbitControls, minDistance works.

                // Stop auto-rotate on user interaction
                world.controls().addEventListener('start', () => {
                    isUserInteracting = true;
                    world.controls().autoRotate = false;
                    if (hoverExitTimeout) clearTimeout(hoverExitTimeout);
                    if (hoverZoomTimeout) clearTimeout(hoverZoomTimeout);
                    lastHoverId = null;
                    currentHoverId = null;
                    hoverActiveId = null;
                    hoverCooldownUntil = 0;
                });

                world.controls().addEventListener('end', () => {
                    isUserInteracting = false;
                });

                // Zoom Listener to Show/Hide Labels - Optimized with threshold check and caching
                let lastAltitudeState = 'zoomed-out';
                let markersCache = null;

                world.controls().addEventListener('change', () => {
                    const altitude = world.pointOfView().altitude;
                    const newState = altitude < 0.6 ? 'zoomed-in' : 'zoomed-out';

                    if (newState !== lastAltitudeState) {
                        if (!markersCache) {
                            markersCache = document.querySelectorAll('.project-marker');
                        }

                        window.requestAnimationFrame(() => {
                            if (newState === 'zoomed-in') {
                                markersCache.forEach(m => {
                                    m.style.setProperty('display', 'flex', 'important');
                                    m.style.flexDirection = 'column';
                                    m.style.alignItems = 'center';
                                });
                            } else {
                                markersCache.forEach(m => m.style.setProperty('display', 'none', 'important'));
                            }
                        });
                        lastAltitudeState = newState;
                    }
                });

                // OPTIMIZATION: Pause Globe Auto-Rotate when not in view & Reset View
                const globeObserver = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (!entry.isIntersecting) {
                            world.controls().autoRotate = false;

                            // RESET ON EXIT: Smoothly zoom out when the map is scrolled away
                            const currentPos = world.pointOfView();
                            if (currentPos.altitude < 2.0) {
                                world.pointOfView({ altitude: 2.5 }, 1200);
                            }
                        } else {
                            // RE-ENTER: Only enable auto-rotate if we are currently zoomed out
                            const currentPos = world.pointOfView();
                            if (currentPos.altitude > 1.2) {
                                world.controls().autoRotate = true;
                                // Only nudge the view if it's vastly off-center
                                if (Math.abs(currentPos.lat - 20) > 30 || Math.abs(currentPos.lng - 77) > 30) {
                                    world.pointOfView({ lat: 20, lng: 77, altitude: 2.5 }, 1500);
                                }
                            }
                        }
                    });
                }, { threshold: 0.1 });

                globeObserver.observe(globeContainer);

            } catch (e) {
                console.error("Globe Error:", e);
                globeContainer.innerHTML = '<div style="color:white; text-align:center;">Map could not be loaded.<br>Please check your connection.</div>';
            }
        }, 100); // Small delay to unblock main thread
    }

    // --- MODAL & PREVIEW LOGIC ---

    // Make these functions global for inline onclick handlers (e.g. close buttons)
    window.openPreview = function (project) {
        if (!modal) return;

        document.getElementById('modalTitle').textContent = project.title;
        document.getElementById('modalLocation').textContent = project.location;
        const descEl = document.getElementById('modalDesc');
        if (descEl) descEl.textContent = project.desc;

        const mediaContainer = document.getElementById('modalMedia');
        mediaContainer.innerHTML = '';

        if (project.media.type === 'video') {
            mediaContainer.innerHTML = `
                <video autoplay loop muted playsinline poster="${project.media.poster}">
                    <source src="${project.media.src}" type="video/mp4">
                </video>
            `;
        } else {
            mediaContainer.innerHTML = `<img src="${project.media.src}" alt="${project.title}">`;
        }

        modal.classList.add('active');
    };

    window.closePreview = function () {
        if (modal) modal.classList.remove('active');
    };

    // Close modal when clicking outside
    document.addEventListener('click', (e) => {
        if (modal && modal.classList.contains('active')) {
            if (!modal.contains(e.target) && !e.target.closest('.project-marker') && !e.target.closest('canvas')) {
                // Note: Canvas clicks are handled by Globe, this is fallback
                window.closePreview();
            }
        }
    }, true); // Capture phase to avoid immediate close on pin click

});
