import React from "react";
import "./App.css";

function App() {
  const cards = [
    {
      img: "https://scrimba.com/links/travel-journal-japan-image-url",
      country: "JAPAN",
      googleMapsUrl: "https://www.google.com/maps/place/Mount+Fuji/@35.360625,138.7273634,15z/data=!4m14!1m7!3m6!1s0x6019629a42fdc899:0xa6a1fcc916f3a4df!2sMount+Fuji!8m2!3d35.3606255!4d138.7273634!16zL20vMGNrczA!3m5!1s0x6019629a42fdc899:0xa6a1fcc916f3a4df!8m2!3d35.3606255!4d138.7273634!16zL20vMGNrczA?entry=ttu&g_ep=EgoyMDI1MTAyOS4yIKXMDSoASAFQAw%3D%3D",
      title: "Mount Fuji",
      date: "1 Jan, 2025 - 22 Jan, 2025",
      desc: "Mount Fuji is the tallest mountain in Japan, standing at 3,776 meters (12,380 feet). Mount Fuji is the single most popular tourist site in Japan, for both Japanese and foreign tourists."
    },
    {
      img: "https://scrimba.com/links/travel-journal-australia-image-url",
      country: "AUSTRALIA",
      googleMapsUrl: "https://www.google.com/maps/place/Sydney+Opera+House/@-33.8567844,151.2127218,17z/data=!3m1!4b1!4m6!3m5!1s0x6b12ae665e892fdd:0x3133f8d75a1ac251!8m2!3d-33.8567844!4d151.2152967!16zL20vMDZfbm0?entry=ttu&g_ep=EgoyMDI1MTAyOS4yIKXMDSoASAFQAw%3D%3D",
      title: "Sydney Opera House",
      date: "2 May, 2024 - 18 May, 2024",
      desc: "The Sydney Opera House is a multi-venue performing arts centre in Sydney. Located on the banks of the Sydney Harbour, it is often regarded as one of the 20th century's most famous and distinctive buildings"
    },
    {
      img: "https://scrimba.com/links/travel-journal-norway-image-url",
      country: "NORWAY",
      googleMapsUrl: "https://www.google.com/maps/place/Geirangerfjord/@62.1048242,6.9922381,12z/data=!4m6!3m5!1s0x46169d427b268c51:0xb8c99540dcc397fe!8m2!3d62.101506!4d7.0940817!16zL20vMDZ4eXFi?entry=ttu&g_ep=EgoyMDI1MTAyOS4yIKXMDSoASAFQAw%3D%3D",
      title: "Geirangerfjord",
      date: "01 Oct, 2023 - 18 Nov, 2023",
      desc: "The Geiranger Fjord is a fjord in the Sunnmore region of More og Romsdal county, Norway. It is located entirely in the Stranda Municipality."
    }
  ];

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="globe-icon">🌍</div>
          <h1>my travel journal.</h1>
        </div>
      </header>

      <main className="main-content">
        {cards.map((item, idx) => (
          <div key={idx} className="card">
            <div className="card-image">
              <img src={item.img} alt={item.title} />
            </div>

            <div className="card-content">
              <div className="location-bar">
                <span className="pin-icon">📍</span>
                <span className="country">{item.country}</span>
                <a
                  href={item.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="maps-link"
                >
                  View on Google Maps
                </a>
              </div>

              <h2 className="card-title">{item.title}</h2>
              <p className="card-date">{item.date}</p>
              <p className="card-description">{item.desc}</p>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
}

export default App;