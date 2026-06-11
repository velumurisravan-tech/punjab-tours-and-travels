const img = {
  kashmir: "https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1400&q=80",
  manali: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1400&q=80",
  shimla: "https://images.unsplash.com/photo-1626014303757-6366ef55c4ab?auto=format&fit=crop&w=1400&q=80",
  ladakh: "https://images.unsplash.com/photo-1581793745862-99fde7fa73d2?auto=format&fit=crop&w=1400&q=80",
  uttarakhand: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1400&q=80",
  rajasthan: "https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1400&q=80",
  taj: "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1400&q=80",
  family: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1400&q=80",
  office: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80",
  couple: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
  group: "https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?auto=format&fit=crop&w=900&q=80",
  consultant: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=900&q=80"
};

const contact = {
  phone: "+91 98765 43210",
  phoneHref: "+919876543210",
  whatsapp: "+91 98765 43211",
  whatsappHref: "+919876543211",
  email: "info@punjabtoursandtravels.com",
  office: "Connaught Place, New Delhi, India"
};

const destinations = [
  { id: "kashmir", name: "Kashmir", image: img.kashmir, startingPrice: 32999, bestSeason: "March to June, December to February", description: "Perfect for family, honeymoon, and snow trips across Srinagar, Gulmarg, and Pahalgam.", topAttractions: ["Srinagar", "Gulmarg", "Pahalgam", "Sonamarg", "Dal Lake", "Mughal Gardens"], tips: ["Carry warm layers in winter.", "Book Gondola tickets early.", "Keep a buffer day during snow season."] },
  { id: "manali", name: "Manali", image: img.manali, startingPrice: 14999, bestSeason: "October to June", description: "Popular hill station for snow, adventure, family holidays, and budget trips from Delhi.", topAttractions: ["Solang Valley", "Atal Tunnel", "Hadimba Temple", "Mall Road", "Rohtang Pass"], tips: ["Volvo trips are best for budget travelers.", "Adventure activities are weather dependent."] },
  { id: "shimla", name: "Shimla", image: img.shimla, startingPrice: 12999, bestSeason: "October to June", description: "A classic weekend and honeymoon hill escape with toy train charm and mountain views.", topAttractions: ["Mall Road", "Kufri", "Christ Church", "Toy Train", "The Ridge"], tips: ["Great for 2-4 day trips.", "Combine with Manali for longer holidays."] },
  { id: "leh-ladakh", name: "Leh Ladakh", image: img.ladakh, startingPrice: 54999, bestSeason: "May to September", description: "Adventure road trips, high passes, Pangong Lake, Nubra Valley, and monastery trails.", topAttractions: ["Pangong Lake", "Nubra Valley", "Khardung La", "Magnetic Hill", "Monasteries"], tips: ["Acclimatization is important.", "Avoid rushed itineraries."] },
  { id: "uttarakhand", name: "Uttarakhand", image: img.uttarakhand, startingPrice: 17999, bestSeason: "March to June, September to November", description: "Spiritual, adventure, and family tours to Rishikesh, Mussoorie, Nainital, and Char Dham routes.", topAttractions: ["Rishikesh", "Haridwar", "Mussoorie", "Nainital", "Kedarnath"], tips: ["Carry comfortable walking shoes.", "Check pilgrimage route conditions."] },
  { id: "rajasthan", name: "Rajasthan", image: img.rajasthan, startingPrice: 24999, bestSeason: "October to March", description: "Best for heritage, forts, desert, palaces, culture, and premium family vacations.", topAttractions: ["Jaipur", "Udaipur", "Jodhpur", "Jaisalmer", "Pushkar", "Mount Abu"], tips: ["Winter is most comfortable.", "Keep time for palace walks and markets."] }
];

const packages = [
  packageItem("delhi-kashmir-family-6d", "Delhi to Kashmir Family Package", "Kashmir", "5 Nights / 6 Days", 32999, "Deluxe", "Family", 4.8, img.kashmir, "Explore Srinagar, Gulmarg, and Pahalgam with private cab and hotel stay.", ["Family", "Snow", "Private Cab"]),
  packageItem("delhi-manali-volvo-5d", "Delhi to Manali Volvo Package", "Manali", "4 Nights / 5 Days", 14999, "Budget", "Couple", 4.6, img.manali, "Budget-friendly Manali trip from Delhi with Volvo transfer and sightseeing.", ["Budget", "Volvo", "Snow"]),
  packageItem("shimla-manali-honeymoon-6d", "Shimla Manali Honeymoon Package", "Shimla", "5 Nights / 6 Days", 27999, "Premium", "Couple", 4.7, img.shimla, "Romantic hill route with Shimla, Manali, private cab, decorated room, and candlelight dinner.", ["Honeymoon", "Mountains", "Premium"]),
  packageItem("ladakh-adventure-7d", "Leh Ladakh Adventure Package", "Leh Ladakh", "6 Nights / 7 Days", 54999, "Premium", "Friends", 4.9, img.ladakh, "Pangong Lake, Nubra Valley, Khardung La, and Leh sightseeing for adventure travelers.", ["Adventure", "Road Trip", "Premium"]),
  packageItem("uttarakhand-spiritual-5d", "Uttarakhand Spiritual Tour", "Uttarakhand", "4 Nights / 5 Days", 18999, "Deluxe", "Senior Citizen", 4.5, img.uttarakhand, "Haridwar, Rishikesh, Mussoorie, Ganga aarti, temples, and comfortable transfers.", ["Spiritual", "Family", "Comfort"]),
  packageItem("rajasthan-heritage-7d", "Rajasthan Heritage Tour", "Rajasthan", "6 Nights / 7 Days", 34999, "Premium", "Family", 4.8, img.rajasthan, "Jaipur, Jodhpur, Udaipur, forts, palaces, markets, and cultural evenings.", ["Heritage", "Family", "Culture"]),
  packageItem("kashmir-honeymoon-5d", "Kashmir Honeymoon Package", "Kashmir", "4 Nights / 5 Days", 29999, "Premium", "Couple", 4.8, img.kashmir, "Romantic Srinagar, Gulmarg, and Pahalgam escape with private cab and cozy stays.", ["Honeymoon", "Snow", "Romantic"]),
  packageItem("kashmir-premium-7d", "Kashmir Premium Package", "Kashmir", "6 Nights / 7 Days", 54999, "Luxury", "Family", 4.9, img.kashmir, "Premium Kashmir itinerary with better hotels, relaxed pacing, and full sightseeing.", ["Luxury", "Snow", "Premium"]),
  packageItem("manali-honeymoon-5d", "Manali Honeymoon Package", "Manali", "4 Nights / 5 Days", 21999, "Deluxe", "Couple", 4.7, img.manali, "A comfortable honeymoon package with Manali sightseeing and Solang Valley.", ["Honeymoon", "Budget", "Snow"]),
  packageItem("shimla-romantic-4d", "Shimla Romantic Getaway", "Shimla", "3 Nights / 4 Days", 17999, "Deluxe", "Couple", 4.5, img.shimla, "Short romantic Shimla holiday from Delhi with Kufri and Mall Road.", ["Romantic", "Weekend", "Hill Station"]),
  packageItem("shimla-budget-4d", "Shimla Budget Package", "Shimla", "3 Nights / 4 Days", 12999, "Budget", "Friends", 4.3, img.shimla, "Affordable Shimla getaway with hotel stay and local sightseeing.", ["Budget", "Weekend", "Friends"]),
  packageItem("rishikesh-weekend-3d", "Rishikesh Weekend Trip", "Uttarakhand", "2 Nights / 3 Days", 9999, "Budget", "Friends", 4.4, img.uttarakhand, "Rafting, cafes, Ganga aarti, and quick adventure break from Delhi.", ["Weekend", "Adventure", "Budget"]),
  packageItem("jaipur-weekend-3d", "Jaipur Weekend Heritage Trip", "Rajasthan", "2 Nights / 3 Days", 11999, "Budget", "Family", 4.5, img.rajasthan, "Amber Fort, Hawa Mahal, City Palace, local markets, and short Delhi getaway.", ["Weekend", "Heritage", "Family"]),
  packageItem("uttarakhand-family-5d", "Uttarakhand Family Trip", "Uttarakhand", "4 Nights / 5 Days", 22999, "Deluxe", "Family", 4.6, img.uttarakhand, "Mussoorie and Rishikesh with comfortable family stays and private transfers.", ["Family", "Mountains", "Spiritual"]),
  packageItem("rajasthan-family-7d", "Rajasthan Family Heritage Tour", "Rajasthan", "6 Nights / 7 Days", 39999, "Premium", "Family", 4.8, img.rajasthan, "Family-friendly Rajasthan route with Jaipur, Jodhpur, Udaipur, and Jaisalmer.", ["Family", "Heritage", "Premium"])
];

function packageItem(id, title, destination, duration, price, category, travelType, rating, image, shortDescription, tags) {
  return {
    id, title, destination, duration, startingCity: "Delhi", price, category, travelType, rating, image, shortDescription, tags,
    hotel: category === "Luxury" ? "5 Star / Luxury" : category === "Premium" ? "4 Star" : category === "Deluxe" ? "3 Star Deluxe" : "Budget / Standard",
    itinerary: [
      { day: 1, title: `Delhi to ${destination}`, description: `Start from Delhi, arrival support, hotel check-in, and easy evening orientation.` },
      { day: 2, title: `${destination} sightseeing`, description: "Local sightseeing with driver support, key attractions, photo stops, and market time." },
      { day: 3, title: "Excursion day", description: "Full-day excursion to nearby valleys, forts, temples, adventure points, or heritage sites." },
      { day: 4, title: "Leisure and experiences", description: "Relaxed day with optional activities, shopping, food experiences, and family-friendly pacing." },
      { day: 5, title: "Return planning", description: "Checkout support and return transfer. Longer packages include additional destination nights." }
    ],
    inclusions: ["Hotel stay", "Daily breakfast and dinner", "Private cab for sightseeing", "Pickup and drop", "Driver allowance", "Toll and parking"],
    exclusions: ["Flight/train tickets", "Entry tickets", "Adventure activities", "Personal expenses", "Lunch", "Travel insurance"],
    notes: ["Rates are starting prices and may change by season.", "Final itinerary can be customized.", "Snow activities depend on weather and local permissions."]
  };
}

const testimonials = [
  { name: "Rahul Sharma", location: "Delhi", rating: 5, photo: img.family, message: "Our Kashmir family trip was well organized. Hotels and cab service were excellent." },
  { name: "Priya Mehta", location: "Noida", rating: 5, photo: img.couple, message: "Best Manali honeymoon package. The itinerary was simple and comfortable." },
  { name: "Amit Verma", location: "Gurgaon", rating: 4, photo: img.group, message: "Good service and quick response on WhatsApp. Pricing was clear." }
];

const leads = [
  { name: "Neha Gupta", phone: "98xxxx2101", destination: "Kashmir", budget: "Rs. 50,000", date: "2026-07-15", status: "New" },
  { name: "Rohit Malhotra", phone: "99xxxx8742", destination: "Manali", budget: "Rs. 30,000", date: "2026-08-04", status: "Contacted" },
  { name: "Simran Kaur", phone: "97xxxx5540", destination: "Rajasthan", budget: "Rs. 80,000", date: "2026-11-20", status: "Quote Sent" },
  { name: "Aman Verma", phone: "96xxxx9021", destination: "Uttarakhand", budget: "Rs. 45,000", date: "2026-09-10", status: "Closed" }
];

const chatbotResponses = [
  { keywords: ["kashmir", "srinagar", "gulmarg", "pahalgam"], response: "Here are popular Kashmir packages from Delhi.", packages: ["delhi-kashmir-family-6d", "kashmir-honeymoon-5d", "kashmir-premium-7d"], actions: [["View Kashmir Packages", "#/packages?destination=Kashmir"], ["Get Quote", "#/custom-tour"]] },
  { keywords: ["honeymoon", "couple", "romantic"], response: "For honeymoon trips from Delhi, Kashmir, Manali, and Shimla are our top recommendations.", packages: ["kashmir-honeymoon-5d", "manali-honeymoon-5d", "shimla-romantic-4d"], actions: [["View Honeymoon Packages", "#/packages?travelType=Couple"], ["Plan Honeymoon Trip", "#/ai-planner"]] },
  { keywords: ["under 30000", "budget", "cheap", "low cost"], response: "For trips under Rs. 30,000 from Delhi, Manali, Shimla, Rishikesh, and Jaipur are good options.", packages: ["delhi-manali-volvo-5d", "shimla-budget-4d", "rishikesh-weekend-3d"], actions: [["View Budget Packages", "#/packages?budget=under-30000"], ["Customize Trip", "#/custom-tour"]] },
  { keywords: ["family"], response: "For family travel from Delhi, I recommend Kashmir, Rajasthan, and Uttarakhand.", packages: ["delhi-kashmir-family-6d", "rajasthan-family-7d", "uttarakhand-family-5d"], actions: [["Family Packages", "#/packages?travelType=Family"], ["AI Trip Planner", "#/ai-planner"]] },
  { keywords: ["weekend"], response: "Best weekend getaways from Delhi include Rishikesh, Jaipur, Agra, Mussoorie, and Jim Corbett.", packages: ["rishikesh-weekend-3d", "jaipur-weekend-3d", "shimla-budget-4d"], actions: [["Weekend Packages", "#/packages?duration=2-3"], ["Customize Weekend Trip", "#/custom-tour"]] },
  { keywords: ["plan", "planner", "custom"], response: "Great. Open the AI Trip Planner and enter your budget, number of days, travel type, and preferred destination.", packages: [], actions: [["Open AI Trip Planner", "#/ai-planner"], ["Contact Expert", "#/custom-tour"]] }
];

const app = document.querySelector("#app");
const nav = document.querySelector("#siteNav");
const navToggle = document.querySelector("#navToggle");
const scrollTop = document.querySelector("#scrollTop");
const modeToggle = document.querySelector("#modeToggle");
let heroTimer;

const money = (value) => `Rs. ${Number(value).toLocaleString("en-IN")}`;
const byId = (id) => packages.find((item) => item.id === id);
const destinationById = (id) => destinations.find((item) => item.id === id);
const slug = (text) => text.toLowerCase().replaceAll(" ", "-");

function route() {
  const [path, queryString = ""] = location.hash.replace(/^#/, "").split("?");
  const cleanPath = path || "/";
  const params = new URLSearchParams(queryString);
  document.title = titleFor(cleanPath);
  nav.querySelectorAll("a").forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${cleanPath}`));
  clearInterval(heroTimer);

  if (cleanPath === "/") renderHome();
  else if (cleanPath === "/packages") renderPackages(params);
  else if (cleanPath.startsWith("/packages/")) renderPackageDetails(cleanPath.split("/")[2]);
  else if (cleanPath === "/destinations") renderDestinations();
  else if (cleanPath.startsWith("/destinations/")) renderDestinationDetails(cleanPath.split("/")[2]);
  else if (cleanPath === "/ai-planner") renderAIPlanner();
  else if (cleanPath === "/custom-tour") renderCustomTour(params);
  else if (cleanPath === "/admin") renderAdmin();
  else if (cleanPath === "/about") renderAbout();
  else if (cleanPath === "/contact") renderContact();
  else renderNotFound();

  nav.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
  setTimeout(animateVisible, 40);
}

function titleFor(path) {
  if (path === "/packages") return "Tour Packages from Delhi | Kashmir, Manali, Rajasthan, Uttarakhand";
  if (path === "/ai-planner") return "AI Trip Planner for North India Tours";
  return "North India Tour Packages from Delhi | Punjab Tours and Travels";
}

function renderHome() {
  app.innerHTML = `
    <section class="hero">
      ${["Kashmir - Dal Lake and Snow Mountains", "Manali - Snow Adventure and Family Travel", "Leh Ladakh - Pangong Lake and Road Trips", "Rajasthan - Palaces and Desert Experience"].map((label, i) => `<div class="hero-slide ${i === 0 ? "active" : ""}" style="background-image:url('${[img.kashmir, img.manali, img.ladakh, img.rajasthan][i]}')" aria-label="${label}"></div>`).join("")}
      <div class="hero-layout">
        <div class="hero-content fade-in">
          <p class="eyebrow">Trusted North India Travel Experts</p>
          <h1>Explore North India With Trusted Travel Experts</h1>
          <p>Customized family, honeymoon, group, and weekend packages from Delhi to Kashmir, Manali, Ladakh, Rajasthan, Uttarakhand, and the Golden Triangle.</p>
          <form class="search-bar" id="homeSearch">
            <input id="searchInput" placeholder="Search destination or package">
            <button class="btn orange" type="submit">Search</button>
          </form>
          <div class="hero-actions">
            <a class="btn primary" href="#/packages">Explore Packages</a>
            <a class="btn secondary" href="#/ai-planner">Plan My Trip</a>
          </div>
          <div class="hero-contact-strip">
            <a href="tel:${contact.phoneHref}">Call ${contact.phone}</a>
            <a href="#/custom-tour">WhatsApp ${contact.whatsapp}</a>
            <a href="mailto:${contact.email}">${contact.email}</a>
          </div>
        </div>
        <aside class="hero-visual-panel fade-in">
          <div class="hero-feature-image" style="background-image:url('${img.kashmir}')"></div>
          <div class="hero-mini-grid">
            ${[
              ["Manali", img.manali],
              ["Ladakh", img.ladakh],
              ["Rajasthan", img.rajasthan],
              ["Kashmir", img.kashmir]
            ].map(([name, src]) => `<a href="#/packages?search=${encodeURIComponent(name)}" style="background-image:url('${src}')"><span>${name}</span></a>`).join("")}
          </div>
          <div class="hero-package-card">
            <span class="tag">Top package</span>
            <h3>Delhi to Kashmir Family Package</h3>
            <p>5 Nights / 6 Days from <strong>Rs. 32,999</strong></p>
            <a class="btn primary" href="#/packages/delhi-kashmir-family-6d">View Details</a>
          </div>
        </aside>
      </div>
    </section>
    <section class="home-package-strip">
      <div class="strip-heading">
        <p class="eyebrow">Popular packages</p>
        <h2>Book-ready trips from Delhi</h2>
      </div>
      <div class="quick-package-grid">
        ${packages.slice(0, 4).map((p) => `<a class="quick-package" href="#/packages/${p.id}"><span style="background-image:url('${p.image}')"></span><strong>${p.title}</strong><small>${p.duration} | ${money(p.price)}</small></a>`).join("")}
      </div>
    </section>
    ${statsSection()}
    ${destinationSection("Popular Destinations", destinations)}
    ${packageSection("Featured Packages", packages.slice(0, 6))}
    ${packageSection("Trending Packages", packages.slice(6, 12))}
    ${simpleCards("Why Choose Punjab Tours and Travels", [
      ["Customized Packages", "Flexible family, honeymoon, weekend, budget, and luxury itineraries."],
      ["Verified Hotels", "Handpicked stays matched to comfort level and trip style."],
      ["24/7 Travel Support", "Trip coordination from inquiry to return journey."],
      ["Best Price from Delhi", "Packages designed around Delhi departures and North India routes."]
    ])}
    ${miniCollection("Weekend Getaways from Delhi", ["Rishikesh", "Mussoorie", "Jaipur", "Agra", "Jim Corbett"])}
    ${packageSection("Honeymoon Specials", packages.filter((p) => p.tags.includes("Honeymoon") || p.travelType === "Couple").slice(0, 3))}
    ${packageSection("Family Favorites", packages.filter((p) => p.travelType === "Family").slice(0, 3))}
    ${aiConciergeSection()}
    ${gallerySection()}
    ${testimonialsSection()}
    ${ctaSection()}
    ${trustRow()}
  `;
  startHeroSlider();
  document.querySelector("#homeSearch").addEventListener("submit", (event) => {
    event.preventDefault();
    location.hash = `#/packages?search=${encodeURIComponent(document.querySelector("#searchInput").value)}`;
  });
}

function statsSection() {
  return `<section class="section stats"><div class="grid cols-4">${[
    ["10000+", "Happy Travelers"], ["500+", "Packages"], ["50+", "Destinations"], ["4.8", "Average Rating"]
  ].map(([value, label]) => `<div class="stat-card fade-in"><strong data-count="${value}">${value}</strong><span>${label}</span></div>`).join("")}</div></section>`;
}

function destinationSection(title, items) {
  return `<section class="section"><div class="section-heading fade-in"><p class="eyebrow">Where to go</p><h2>${title}</h2><p>Curated North India destinations from Delhi with seasonal guidance and package options.</p></div><div class="grid cols-3">${items.map(destinationCard).join("")}</div></section>`;
}

function destinationCard(d) {
  return `<article class="card fade-in"><a href="#/destinations/${d.id}"><div class="card-image" style="background-image:url('${d.image}')"></div></a><div class="card-body"><h3>${d.name}</h3><p>${d.description}</p><div class="meta-row"><span>Best season</span><strong>${d.bestSeason.split(",")[0]}</strong></div><div class="meta-row"><span>Starting</span><strong class="price">${money(d.startingPrice)}</strong></div><div class="card-actions"><a class="btn ghost" href="#/destinations/${d.id}">View Destination</a><a class="btn primary" href="#/packages?destination=${encodeURIComponent(d.name)}">View Packages</a></div></div></article>`;
}

function packageSection(title, items) {
  return `<section class="section"><div class="section-heading fade-in"><p class="eyebrow">Tour packages</p><h2>${title}</h2></div><div class="grid cols-3">${items.map(packageCard).join("")}</div></section>`;
}

function packageCard(p) {
  return `<article class="card package-card fade-in"><a href="#/packages/${p.id}"><div class="card-image" style="background-image:url('${p.image}')"></div></a><div class="card-body"><div class="meta-row"><span class="tag">${p.category}</span><span class="rating">${"★".repeat(Math.round(p.rating))} ${p.rating}</span></div><h3>${p.title}</h3><p>${p.shortDescription}</p><div class="meta-row"><span>${p.duration}</span><strong class="price">${money(p.price)}</strong></div><div class="tag-list">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div><div class="card-actions"><a class="btn ghost" href="#/packages/${p.id}">View Details</a><a class="btn primary" href="#/custom-tour?package=${encodeURIComponent(p.title)}">Get Quote</a></div></div></article>`;
}

function simpleCards(title, items) {
  return `<section class="section"><div class="section-heading fade-in"><p class="eyebrow">Customer first</p><h2>${title}</h2></div><div class="grid cols-4">${items.map(([h, p]) => `<article class="card fade-in"><div class="card-body"><span class="tag">Trusted</span><h3>${h}</h3><p>${p}</p></div></article>`).join("")}</div></section>`;
}

function miniCollection(title, names) {
  return `<section class="section"><div class="section-heading fade-in"><p class="eyebrow">Short trips</p><h2>${title}</h2></div><div class="grid cols-5">${names.map((name, i) => `<article class="card fade-in"><div class="card-image" style="background-image:url('${[img.uttarakhand, img.shimla, img.rajasthan, img.taj, img.uttarakhand][i]}')"></div><div class="card-body"><h3>${name}</h3><p>Fast, comfortable getaway planning from Delhi.</p><a class="btn ghost" href="#/packages?search=${encodeURIComponent(name)}">Explore</a></div></article>`).join("")}</div></section>`;
}

function aiConciergeSection() {
  return `<section class="section"><div class="grid cols-2"><div class="section-heading fade-in"><p class="eyebrow">Ask TravelMate AI</p><h2>Not sure where to go?</h2><p>Tell us your budget, travel dates, and interests. Our AI-style travel assistant will suggest the best package from Delhi.</p><button class="btn primary" onclick="openChatbot()">Start Chat</button></div><div class="grid cols-2">${["I want a family trip under Rs. 50,000", "Suggest snow destinations from Delhi", "Plan a honeymoon for 5 days", "Best weekend trip near Delhi"].map((q) => `<button class="card card-body fade-in" onclick="askChatbot('${q.replaceAll("'", "\\'")}')">${q}</button>`).join("")}</div></div></section>`;
}

function gallerySection() {
  const shots = [img.kashmir, img.manali, img.ladakh, img.rajasthan, img.uttarakhand, img.shimla, img.taj, img.family];
  return `<section class="section"><div class="section-heading fade-in"><p class="eyebrow">Travel moments</p><h2>Testimonials & Customer Gallery</h2><p>Realistic customer travel moments from North India journeys, family holidays, honeymoons, and group tours.</p></div><div class="gallery-wall">${shots.map((s, i) => `<div class="gallery-shot fade-in" style="--h:${[260,340,230,310,280,360,250,320][i]}px;background-image:url('${s}')"></div>`).join("")}</div></section>`;
}

function testimonialsSection() {
  return `<section class="section"><div class="section-heading fade-in"><p class="eyebrow">Reviews</p><h2>Families and couples trust Punjab Tours and Travels</h2><p>Real customer-style stories from Delhi NCR travelers choosing Kashmir, Manali, Rajasthan, and Uttarakhand trips.</p></div><div class="grid cols-3">${testimonials.map((t) => `<blockquote class="card testimonial-card fade-in"><div class="testimonial-photo" style="background-image:url('${t.photo}')"></div><div class="card-body"><div><strong>${t.name}</strong><p class="muted">${t.location}</p></div><p>"${t.message}"</p><strong class="rating">${"★".repeat(t.rating)}</strong></div></blockquote>`).join("")}</div></section>`;
}

function ctaSection() {
  return `<section class="cta-band"><div class="cta-layout"><div class="section-heading"><p class="eyebrow">Get free quote</p><h2>Planning a trip from Delhi?</h2><p>Get a customized itinerary within 30 minutes with clear pricing, smart routing, and customer-first support.</p><div class="social-proof">★★★★★ Rated by 10,000+ Travelers</div><div class="quick-links"><a class="btn orange" href="#/custom-tour">Get Free Quote</a><a class="btn secondary" href="#/custom-tour">Chat on WhatsApp</a></div></div><div class="cta-checklist">${["Family Tours", "Honeymoon Packages", "Weekend Getaways", "Luxury Tours", "Group Travel"].map((item) => `<span>✓ ${item}</span>`).join("")}</div></div></section>`;
}

function trustRow() {
  return `<section class="trust-row">${[
    ["GST", "GST Registered"],
    ["24/7", "24/7 Support"],
    ["SEC", "Secure Booking"],
    ["TOP", "Trusted Travel Experts"]
  ].map(([icon, text]) => `<div><strong>${icon}</strong><span>${text}</span></div>`).join("")}</section>`;
}

function renderPackages(params = new URLSearchParams()) {
  app.innerHTML = `<section class="page-hero"><p class="eyebrow">Packages</p><h1>Tour Packages from Delhi</h1><p>Kashmir, Manali, Shimla, Leh Ladakh, Uttarakhand, Rajasthan, and Golden Triangle packages with frontend filters.</p></section><section class="section filters-layout"><aside class="filter-panel"><h3>Filters</h3>${filterSelect("destination", ["All", ...destinations.map((d) => d.name)], params.get("destination"))}${filterSelect("budget", ["All", "Under Rs. 20,000", "Rs. 20,000 - Rs. 40,000", "Rs. 40,000 - Rs. 70,000", "Above Rs. 70,000"], params.get("budget"))}${filterSelect("duration", ["All", "2-3 Days", "4-5 Days", "6-7 Days", "8+ Days"], params.get("duration"))}${filterSelect("travelType", ["All", "Family", "Couple", "Friends", "Solo", "Senior Citizen"], params.get("travelType"))}${filterSelect("category", ["All", "Budget", "Deluxe", "Premium", "Luxury"], params.get("category"))}<label class="field">Search<input id="filterSearch" value="${params.get("search") || ""}" placeholder="Package or destination"></label><button class="btn primary" id="clearFilters">Clear Filters</button></aside><div><div id="packageResults" class="grid cols-3"></div></div></section>`;
  const controls = [...document.querySelectorAll(".filter-panel select, #filterSearch")];
  controls.forEach((control) => control.addEventListener("input", updatePackages));
  document.querySelector("#clearFilters").addEventListener("click", () => { location.hash = "#/packages"; renderPackages(); });
  updatePackages();
}

function filterSelect(id, values, current) {
  return `<label class="field">${id.replace(/([A-Z])/g, " $1")}<select id="${id}">${values.map((v) => `<option ${current === v ? "selected" : ""}>${v}</option>`).join("")}</select></label>`;
}

function updatePackages() {
  const values = Object.fromEntries([...document.querySelectorAll(".filter-panel select")].map((el) => [el.id, el.value]));
  const search = document.querySelector("#filterSearch").value.toLowerCase();
  const filtered = packages.filter((p) => {
    const days = Number((p.duration.match(/\d+/) || [0])[0]);
    const budgetOk = values.budget === "All" || (values.budget.includes("Under") && p.price < 20000) || (values.budget.includes("20,000") && p.price >= 20000 && p.price <= 40000) || (values.budget.includes("40,000") && p.price > 40000 && p.price <= 70000) || (values.budget.includes("Above") && p.price > 70000) || values.budget === "under-30000" && p.price < 30000;
    const durationOk = values.duration === "All" || (values.duration.includes("2-3") && days <= 3) || (values.duration.includes("4-5") && days >= 4 && days <= 5) || (values.duration.includes("6-7") && days >= 6 && days <= 7) || (values.duration.includes("8+") && days >= 8);
    return (values.destination === "All" || p.destination === values.destination) && budgetOk && durationOk && (values.travelType === "All" || p.travelType === values.travelType) && (values.category === "All" || p.category === values.category) && (!search || `${p.title} ${p.destination} ${p.tags.join(" ")}`.toLowerCase().includes(search));
  });
  document.querySelector("#packageResults").innerHTML = filtered.length ? filtered.map(packageCard).join("") : `<div class="card card-body"><h3>No packages found</h3><p>Try changing filters or request a custom tour.</p><a class="btn primary" href="#/custom-tour">Request Custom Tour</a></div>`;
  animateVisible();
}

function renderPackageDetails(id) {
  const p = byId(id) || packages[0];
  const similar = packages.filter((item) => item.destination === p.destination && item.id !== p.id).slice(0, 3);
  app.innerHTML = `<section class="page-hero" style="background-image:linear-gradient(90deg,rgba(6,24,30,.82),rgba(6,24,30,.42)),url('${p.image}')"><p class="eyebrow">Package details</p><h1>${p.title}</h1><p>${p.shortDescription}</p></section><section class="section detail-layout"><div><div class="gallery">${[p.image, p.destination === "Kashmir" ? img.manali : img.kashmir, p.destination === "Rajasthan" ? img.taj : img.rajasthan].map((src) => `<div onclick="openLightbox('${src}')" style="background-image:url('${src}')"></div>`).join("")}</div><div class="highlight-grid">${[["Duration", p.duration], ["Starting City", p.startingCity], ["Meals", "Breakfast + Dinner"], ["Hotel", p.hotel], ["Travel Type", p.travelType]].map(([a,b]) => `<div class="highlight"><span>${a}</span><strong>${b}</strong></div>`).join("")}</div><h2>Overview</h2><p class="muted">${p.shortDescription} Punjab Tours and Travels can customize this package for families, couples, friends, senior citizens, and premium travelers.</p><h2>Day-wise itinerary</h2><div class="timeline">${p.itinerary.map((d) => `<div class="timeline-item"><strong>Day ${d.day}: ${d.title}</strong><p class="muted">${d.description}</p></div>`).join("")}</div><h2>Hotel details</h2><p class="muted">${p.hotel} category hotels with clean rooms, practical locations, and breakfast/dinner as per package.</p><div class="split-list"><div><h2>Inclusions</h2><ul>${p.inclusions.map((x) => `<li>${x}</li>`).join("")}</ul></div><div><h2>Exclusions</h2><ul>${p.exclusions.map((x) => `<li>${x}</li>`).join("")}</ul></div></div><h2>Important notes</h2><ul>${p.notes.map((x) => `<li>${x}</li>`).join("")}</ul>${testimonialsSection()}<h2>Similar packages</h2><div class="grid cols-3">${similar.map(packageCard).join("")}</div></div><aside class="card sticky-panel"><p class="eyebrow">Starting from</p><strong class="price">${money(p.price)} per person</strong><p class="muted">Rating ${p.rating} | ${p.duration}</p><a class="btn primary" href="#/custom-tour?package=${encodeURIComponent(p.title)}">Get Quote</a><a class="btn ghost" href="tel:${contact.phoneHref}">Call Expert</a><a class="btn orange" href="#/custom-tour?package=${encodeURIComponent(p.title)}">WhatsApp Inquiry</a><div id="detailInquiry">${inquiryForm(p.title)}</div></aside></section>`;
  wireForms();
}

function renderDestinations() {
  app.innerHTML = `<section class="page-hero"><p class="eyebrow">Destinations</p><h1>North India Destinations</h1><p>Explore Kashmir, Himachal, Leh Ladakh, Uttarakhand, Rajasthan, and Golden Triangle routes from Delhi.</p></section>${destinationSection("All Destinations", destinations)}`;
}

function renderDestinationDetails(id) {
  const d = destinationById(id) || destinations[0];
  const popular = packages.filter((p) => p.destination === d.name).slice(0, 6);
  app.innerHTML = `<section class="page-hero" style="background-image:linear-gradient(90deg,rgba(6,24,30,.82),rgba(6,24,30,.42)),url('${d.image}')"><p class="eyebrow">Destination</p><h1>${d.name}</h1><p>${d.description}</p></section><section class="section"><div class="grid cols-2"><div><h2>Best time to visit</h2><p class="muted">${d.bestSeason}</p><h2>Top attractions</h2><div class="tag-list">${d.topAttractions.map((x) => `<span class="tag">${x}</span>`).join("")}</div></div><div><h2>Travel tips</h2><ul>${d.tips.map((x) => `<li>${x}</li>`).join("")}</ul></div></div></section>${packageSection(`Popular ${d.name} Packages`, popular)}<section class="section"><h2>FAQ</h2><details class="card card-body"><summary>Can ${d.name} packages be customized?</summary><p class="muted">Yes. Hotels, cab type, route, pace, and activities can be customized.</p></details><details class="card card-body"><summary>Do packages start from Delhi?</summary><p class="muted">Yes. Punjab Tours and Travels specializes in Delhi-based North India tour planning.</p></details></section>`;
}

function renderAIPlanner() {
  app.innerHTML = `<section class="page-hero"><p class="eyebrow">AI Trip Planner</p><h1>AI Trip Planner for North India Tours</h1><p>Rule-based mock AI that suggests packages from Delhi using your budget, days, travel type, and destination style.</p></section><section class="section grid cols-2"><form class="form-card" id="plannerForm">${plannerField("Starting city", "city", "Delhi")}${plannerField("Number of days", "days", "5", "number")}${plannerField("Budget", "budget", "50000", "number")}${plannerField("Number of adults", "adults", "2", "number")}${plannerField("Number of children", "children", "0", "number")}${plannerField("Travel month", "month", "", "month")}${selectField("Travel type", "travelType", ["Family", "Couple", "Friends", "Solo", "Senior Citizen"])}${selectField("Preferred destination type", "destinationType", ["Snow", "Mountains", "Adventure", "Spiritual", "Heritage", "Luxury", "Budget"])}<button class="btn primary" type="submit">Suggest My Trip</button></form><div class="card card-body" id="plannerResult"><h2>Suggested Trip</h2><p class="muted">Fill the form to generate a mock AI recommendation.</p></div></section>`;
  document.querySelector("#plannerForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    const suggestion = planTrip(data);
    document.querySelector("#plannerResult").innerHTML = `<p class="eyebrow">Suggested Trip</p><h2>${suggestion.title}</h2><p>${suggestion.reason}</p><div class="highlight-grid">${[["Duration", suggestion.duration], ["Estimated Cost", money(suggestion.cost)], ["Places", suggestion.places], ["Travel Type", data.travelType], ["From", data.city]].map(([a,b]) => `<div class="highlight"><span>${a}</span><strong>${b}</strong></div>`).join("")}</div><div class="timeline">${suggestion.itinerary.map((x, i) => `<div class="timeline-item"><strong>Day ${i + 1}</strong><p>${x}</p></div>`).join("")}</div><div class="card-actions"><a class="btn primary" href="#/custom-tour?package=${encodeURIComponent(suggestion.title)}">Customize This Trip</a><a class="btn ghost" href="#/custom-tour">Get Quote</a></div>`;
  });
}

function planTrip(data) {
  const budget = Number(data.budget);
  const days = Number(data.days);
  if (days <= 3) return { title: data.destinationType === "Spiritual" ? "Rishikesh Weekend Trip" : "Shimla Budget Package", duration: "2 Nights / 3 Days", cost: Math.min(budget, 22000), places: "Shimla or Rishikesh", reason: "Short duration trips work best near Delhi.", itinerary: ["Drive from Delhi and check in", "Local sightseeing and experiences", "Return to Delhi"] };
  if (data.destinationType === "Snow" && budget > 30000) return { title: "Kashmir Family Tour", duration: "5 Nights / 6 Days", cost: 47500, places: "Srinagar, Gulmarg, Pahalgam", reason: "Kashmir is best for snow, mountains, and family sightseeing with your budget.", itinerary: ["Arrival in Srinagar and Dal Lake visit", "Srinagar sightseeing and Shikara ride", "Gulmarg day trip", "Transfer to Pahalgam", "Pahalgam sightseeing", "Return and departure"] };
  if (data.destinationType === "Snow") return { title: "Manali Deluxe Tour", duration: "4 Nights / 5 Days", cost: 28000, places: "Manali, Solang Valley, Atal Tunnel", reason: "Manali is a strong snow choice for budget-conscious Delhi travelers.", itinerary: ["Delhi to Manali Volvo", "Manali local sightseeing", "Solang Valley", "Atal Tunnel excursion", "Return to Delhi"] };
  if (data.destinationType === "Spiritual") return { title: "Uttarakhand Spiritual Tour", duration: "4 Nights / 5 Days", cost: 32000, places: "Haridwar, Rishikesh, Mussoorie", reason: "Uttarakhand matches spiritual and family-friendly travel.", itinerary: ["Delhi to Haridwar", "Rishikesh and Ganga aarti", "Mussoorie transfer", "Local sightseeing", "Return"] };
  if (data.destinationType === "Heritage") return { title: "Rajasthan Heritage Tour", duration: "6 Nights / 7 Days", cost: 42000, places: "Jaipur, Jodhpur, Udaipur", reason: "Rajasthan is ideal for forts, culture, palaces, and heritage hotels.", itinerary: ["Delhi to Jaipur", "Jaipur sightseeing", "Jodhpur drive", "Mehrangarh Fort", "Udaipur lakes", "City Palace", "Return"] };
  if (days >= 6 && budget > 60000) return { title: "Leh Ladakh or Kashmir Premium", duration: "6 Nights / 7 Days", cost: 65000, places: "Leh, Nubra, Pangong or premium Kashmir", reason: "Your longer duration and premium budget can support a high-impact mountain route.", itinerary: ["Arrival and rest", "Local sightseeing", "Nubra Valley", "Pangong Lake", "Leisure", "Buffer day", "Departure"] };
  return { title: "Customized North India Tour", duration: `${days} Days`, cost: Math.min(budget, 50000), places: "Kashmir, Manali, Shimla, Rajasthan, or Uttarakhand", reason: "A custom package will best match your preferences.", itinerary: ["Consultation", "Route planning", "Sightseeing", "Leisure", "Return"] };
}

function plannerField(label, name, value, type = "text") { return `<label class="field">${label}<input name="${name}" type="${type}" value="${value}"></label>`; }
function selectField(label, name, options) { return `<label class="field">${label}<select name="${name}">${options.map((o) => `<option>${o}</option>`).join("")}</select></label>`; }

function renderCustomTour(params = new URLSearchParams()) {
  app.innerHTML = `<section class="page-hero"><p class="eyebrow">Custom Tour</p><h1>Get a Customized Tour Quote</h1><p>Share your plans. Our travel expert will contact you shortly with a customized package.</p></section><section class="section grid cols-2"><div class="section-heading"><h2>Lead generation form</h2><p>For MVP, requests are stored in browser local storage only. No real backend or email integration is connected.</p></div>${inquiryForm(params.get("package") || "")}</section>`;
  wireForms();
}

function inquiryForm(packageName = "") {
  return `<form class="form-card inquiry-form"><label class="field">Selected package<input name="package" value="${packageName}" placeholder="Optional"></label><div class="form-grid"><label class="field">Full name<input name="name" required></label><label class="field">Mobile number<input name="phone" required></label><label class="field">Email<input name="email" type="email"></label><label class="field">Starting city<input name="city" value="Delhi"></label><label class="field">Destination<input name="destination"></label><label class="field">Travel date<input name="date" type="date"></label><label class="field">Adults<input name="adults" type="number" value="2"></label><label class="field">Children<input name="children" type="number" value="0"></label><label class="field">Budget<input name="budget" placeholder="Rs. 50,000"></label>${selectField("Travel type", "travelType", ["Family", "Couple", "Friends", "Solo", "Senior Citizen"])}${selectField("Hotel category", "hotel", ["Budget", "3 Star", "4 Star", "5 Star", "Luxury"])}</div><label class="field">Special request<textarea name="request" rows="4"></textarea></label><button class="btn primary" type="submit">Submit Request</button><div class="success-box">Thank you. Our travel expert will contact you shortly with a customized package.</div></form>`;
}

function wireForms() {
  document.querySelectorAll(".inquiry-form").forEach((form) => form.addEventListener("submit", (event) => {
    event.preventDefault();
    const saved = JSON.parse(localStorage.getItem("pttLeads") || "[]");
    saved.push(Object.fromEntries(new FormData(form)));
    localStorage.setItem("pttLeads", JSON.stringify(saved));
    form.querySelector(".success-box").classList.add("show");
    form.reset();
  }));
}

function renderAdmin() {
  const localLeads = JSON.parse(localStorage.getItem("pttLeads") || "[]");
  const allLeads = [...leads, ...localLeads.map((l) => ({ name: l.name || "Website Lead", phone: l.phone || "-", destination: l.destination || l.package || "-", budget: l.budget || "-", date: l.date || "-", status: "New" }))];
  app.innerHTML = `<section class="page-hero"><p class="eyebrow">Mock admin</p><h1>Admin Dashboard</h1><p>No login required for MVP. This is a static mock dashboard using local data.</p></section><section class="section"><div class="grid dashboard-cards">${[["Total Packages", "24"], ["Total Leads", String(allLeads.length)], ["Active Destinations", "8"], ["Monthly Revenue Estimate", "Rs. 12,50,000"]].map(([a,b]) => `<div class="dash-card"><span>${a}</span><strong>${b}</strong></div>`).join("")}</div><div class="dashboard-panel card-body"><h2>Recent Leads</h2><div class="table-wrap"><table><thead><tr><th>Name</th><th>Phone</th><th>Destination</th><th>Budget</th><th>Travel Date</th><th>Status</th></tr></thead><tbody>${allLeads.map((l) => `<tr><td>${l.name}</td><td>${l.phone}</td><td>${l.destination}</td><td>${l.budget}</td><td>${l.date}</td><td><span class="status">${l.status}</span></td></tr>`).join("")}</tbody></table></div></div><div class="dashboard-panel card-body"><h2>Package Management</h2><div class="table-wrap"><table><thead><tr><th>Package Name</th><th>Destination</th><th>Duration</th><th>Price</th><th>Status</th><th>Actions</th></tr></thead><tbody>${packages.slice(0, 8).map((p) => `<tr><td>${p.title}</td><td>${p.destination}</td><td>${p.duration}</td><td>${money(p.price)}</td><td><span class="status">Active</span></td><td><button>View</button> <button>Edit</button> <button>Disable</button></td></tr>`).join("")}</tbody></table></div></div></section>`;
}

function renderAbout() {
  app.innerHTML = `<section class="page-hero"><p class="eyebrow">About Us</p><h1>Punjab Tours and Travels</h1><p>We are a Delhi-based travel planning company helping families, couples, and groups explore North India with reliable and affordable tour packages.</p></section><section class="section grid cols-2"><div><h2>North India specialist</h2><p class="muted">Our team specializes in Kashmir, Himachal, Uttarakhand, Rajasthan, Leh Ladakh, and Golden Triangle packages from Delhi. We focus on trustworthy service, family-friendly routing, affordable luxury, and customer-first support.</p><h2>Mission</h2><p class="muted">Creating memories, one trip at a time, with clear pricing and dependable local coordination.</p></div><div class="gallery"><div style="background-image:url('${img.family}')"></div><div style="background-image:url('${img.office}')"></div><div style="background-image:url('${img.rajasthan}')"></div></div></section>${simpleCards("Why customers trust us", [["Delhi-based experts", "Routes and pricing designed for Delhi departures."], ["Reliable support", "Travel coordination during the trip."], ["Affordable luxury", "Smart hotel choices across budget levels."], ["Custom planning", "Trips tailored to family, couple, group, and senior travel."]])}`;
}

function renderContact() {
  app.innerHTML = `<section class="page-hero"><p class="eyebrow">Contact Us</p><h1>Talk to a Travel Expert</h1><p>Office location: ${contact.office}. Call, WhatsApp, or send a message for a custom North India itinerary.</p></section><section class="section grid cols-2"><div class="card card-body contact-card"><h2>Punjab Tours and Travels</h2><p><strong>Phone:</strong> ${contact.phone}</p><p><strong>WhatsApp:</strong> ${contact.whatsapp}</p><p><strong>Email:</strong> ${contact.email}</p><p><strong>Office:</strong> ${contact.office}</p><div class="image-tile" style="background-image:url('${img.consultant}')"></div></div><form class="form-card inquiry-form"><label class="field">Name<input name="name" required></label><label class="field">Phone<input name="phone" required></label><label class="field">Email<input name="email" type="email"></label><label class="field">Message<textarea name="request" rows="5"></textarea></label><button class="btn primary" type="submit">Send Message</button><div class="success-box">Thank you. Our travel expert will contact you shortly.</div></form></section><section class="section"><div class="map-card"><div><h2>Visit our Delhi travel desk</h2><p>Punjab Tours and Travels<br>Connaught Place<br>New Delhi, India</p></div><iframe title="Connaught Place New Delhi map" loading="lazy" src="https://www.google.com/maps?q=Connaught%20Place%20New%20Delhi%20India&output=embed"></iframe></div></section>`;
  wireForms();
}

function renderNotFound() {
  app.innerHTML = `<section class="section error-page"><p class="eyebrow">404</p><h1>Route not found</h1><p class="muted">This page is not available in the MVP.</p><a class="btn primary" href="#/">Back Home</a></section>`;
}

function startHeroSlider() {
  const slides = [...document.querySelectorAll(".hero-slide")];
  let current = 0;
  heroTimer = setInterval(() => {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
  }, 4200);
}

function animateVisible() {
  document.querySelectorAll(".fade-in").forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - 60) el.classList.add("visible");
  });
}

function openLightbox(src) {
  const modal = document.createElement("button");
  modal.style.cssText = "position:fixed;inset:0;z-index:200;background:rgba(0,0,0,.86) center/contain no-repeat;border:0;cursor:zoom-out";
  modal.style.backgroundImage = `url('${src}')`;
  modal.setAttribute("aria-label", "Close image");
  modal.onclick = () => modal.remove();
  document.body.appendChild(modal);
}

function renderChatbot() {
  document.querySelector("#chatbot").innerHTML = `<div class="chat-window"><div class="chat-head"><div><strong>TravelMate AI</strong><span>North India Travel Assistant</span></div><button onclick="closeChatbot()" aria-label="Close TravelMate AI">Close</button></div><div class="chat-log" id="chatLog"></div><form class="chat-input" id="chatForm"><input id="chatText" placeholder="Ask about packages"><button class="btn primary" type="submit">Send</button></form></div><button class="chat-button" onclick="openChatbot()" aria-label="Open TravelMate AI"><span class="chat-icon">💬</span><span class="chat-label">TravelMate AI</span></button>`;
  addBotMessage("Hi 👋 I'm TravelMate AI. How can I help you plan your trip from Delhi?", [], ["Kashmir Packages", "Honeymoon Trip", "Family Tour", "Weekend Getaway", "Plan My Trip"]);
  document.querySelector("#chatForm").addEventListener("submit", (event) => {
    event.preventDefault();
    askChatbot(document.querySelector("#chatText").value);
    document.querySelector("#chatText").value = "";
  });
}

function openChatbot() { document.querySelector("#chatbot").classList.add("open"); }
function closeChatbot() { document.querySelector("#chatbot").classList.remove("open"); }
function askChatbot(text) {
  openChatbot();
  const message = text.trim();
  if (!message) return;
  addUserMessage(message);
  addTyping();
  setTimeout(() => {
    removeTyping();
    const lower = message.toLowerCase();
    const found = chatbotResponses.find((r) => r.keywords.some((k) => lower.includes(k)));
    const result = found || { response: "I can help with Kashmir, Manali, Shimla, Leh Ladakh, Uttarakhand, Rajasthan, budgets, honeymoon trips, family tours, or weekend getaways.", packages: packages.slice(0, 2).map((p) => p.id), actions: [["Open AI Trip Planner", "#/ai-planner"], ["Contact Expert", "#/custom-tour"]] };
    addBotMessage(result.response, result.packages, result.actions?.map((a) => a[0]) || [], result.actions);
  }, 800);
}

function addUserMessage(text) { document.querySelector("#chatLog").insertAdjacentHTML("beforeend", `<div class="chat-msg user">${text}</div>`); scrollChat(); }
function addBotMessage(text, packageIds = [], quick = [], actions = []) {
  const packageHtml = packageIds.map(byId).filter(Boolean).map((p) => `<div class="mini-card"><strong>${p.title}</strong><span>${p.destination} | ${p.duration} | ${money(p.price)}</span><div class="chat-actions"><a href="#/packages/${p.id}">View Details</a><a href="#/custom-tour?package=${encodeURIComponent(p.title)}">Get Quote</a></div></div>`).join("");
  const actionHtml = (actions.length ? actions.map(([label, href]) => `<a href="${href}">${label}</a>`) : quick.map((q) => `<button onclick="askChatbot('${q.replaceAll("'", "\\'")}')">${q}</button>`)).join("");
  document.querySelector("#chatLog").insertAdjacentHTML("beforeend", `<div class="chat-msg bot">${text}</div>${packageHtml}<div class="chat-actions">${actionHtml}</div>`);
  scrollChat();
}
function addTyping() { document.querySelector("#chatLog").insertAdjacentHTML("beforeend", `<div class="chat-msg bot typing-msg"><span class="typing"><span></span><span></span><span></span></span></div>`); scrollChat(); }
function removeTyping() { document.querySelector(".typing-msg")?.remove(); }
function scrollChat() { const log = document.querySelector("#chatLog"); log.scrollTop = log.scrollHeight; }

function renderChatbot() {
  document.querySelector("#chatbot").innerHTML = `<div class="chat-window"><div class="chat-head"><div class="chat-head-main"><span class="bot-avatar" aria-hidden="true">${botIcon()}</span><div><strong>TravelMate AI</strong><span>North India Travel Assistant</span></div></div><button class="chat-close" onclick="closeChatbot()" aria-label="Close TravelMate AI">x</button></div><div class="ai-status"><span></span> Online now - replies instantly</div><div class="chat-log" id="chatLog"></div><form class="chat-input" id="chatForm"><input id="chatText" placeholder="Ask for Kashmir, family tour, budget..."><button type="submit" aria-label="Send message">${sendIcon()}</button></form></div><button class="chat-button" onclick="openChatbot()" aria-label="Open TravelMate AI"><span class="chat-icon">${botIcon()}</span><span class="chat-label"><strong>TravelMate AI</strong><small>Ask trip questions</small></span></button>`;
  addBotMessage("Hi &#128075; I'm TravelMate AI. How can I help you plan your trip from Delhi?", [], ["Kashmir Packages", "Honeymoon Trip", "Family Tour", "Weekend Getaway", "Plan My Trip"]);
  document.querySelector("#chatForm").addEventListener("submit", (event) => {
    event.preventDefault();
    askChatbot(document.querySelector("#chatText").value);
    document.querySelector("#chatText").value = "";
  });
}

function botIcon() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v3"/><path d="M8 6h8a4 4 0 0 1 4 4v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-5a4 4 0 0 1 4-4Z"/><path d="M9 12h.01"/><path d="M15 12h.01"/><path d="M9.5 16a4.7 4.7 0 0 0 5 0"/></svg>`;
}

function sendIcon() {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`;
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[char]));
}

function addUserMessage(text) {
  document.querySelector("#chatLog").insertAdjacentHTML("beforeend", `<div class="chat-row user-row"><div class="chat-msg user">${escapeHtml(text)}</div></div>`);
  scrollChat();
}

function addBotMessage(text, packageIds = [], quick = [], actions = []) {
  const packageHtml = packageIds.map(byId).filter(Boolean).map((p) => `<div class="mini-card"><strong>${p.title}</strong><span>${p.destination} | ${p.duration} | ${money(p.price)}</span><div class="chat-actions"><a href="#/packages/${p.id}">View Details</a><a href="#/custom-tour?package=${encodeURIComponent(p.title)}">Get Quote</a></div></div>`).join("");
  const actionHtml = (actions.length ? actions.map(([label, href]) => `<a href="${href}">${label}</a>`) : quick.map((q) => `<button onclick="askChatbot('${q.replaceAll("'", "\\'")}')">${q}</button>`)).join("");
  document.querySelector("#chatLog").insertAdjacentHTML("beforeend", `<div class="chat-row bot-row"><span class="bot-avatar small" aria-hidden="true">${botIcon()}</span><div><div class="chat-msg bot">${text}</div>${packageHtml}<div class="chat-actions">${actionHtml}</div></div></div>`);
  scrollChat();
}

function addTyping() {
  document.querySelector("#chatLog").insertAdjacentHTML("beforeend", `<div class="chat-row bot-row typing-msg"><span class="bot-avatar small" aria-hidden="true">${botIcon()}</span><div class="chat-msg bot"><span class="typing"><span></span><span></span><span></span></span></div></div>`);
  scrollChat();
}

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});
window.addEventListener("hashchange", route);
window.addEventListener("scroll", () => {
  animateVisible();
  scrollTop.classList.toggle("show", window.scrollY > 520);
}, { passive: true });
scrollTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
document.addEventListener("keydown", (event) => { if (event.key === "d" && event.altKey) document.body.classList.toggle("dark"); });
modeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  modeToggle.textContent = document.body.classList.contains("dark") ? "Light" : "Dark";
});
renderChatbot();
route();
