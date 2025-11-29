import React from "react";

// Simplified Framer-ready Petroleum Jelly Website without Tailwind
export default function PetroleumJellySite() {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', lineHeight: 1.6, color: '#333', backgroundColor: '#f9f9f9', padding: '20px' }}>
      <header style={{ backgroundColor: '#fff', padding: '20px', borderBottom: '1px solid #ccc' }}>
        <h1>HomaBay PureCare</h1>
        <p>Locally made petroleum jelly — affordable, safe, trusted.</p>
      </header>

      <main>
        {/* HOME */}
        <section id="home" style={{ marginTop: '20px' }}>
          <h2>Affordable, Locally-made Petroleum Jelly for Homa Bay</h2>
          <p>HomaBay PureCare produces high-quality petroleum jelly in convenient sizes — designed for families, salons and health institutions in Homa Bay County. Our products are safe, affordable, and made near you.</p>
        </section>

        {/* ENTREPRENEURIAL JOURNEY */}
        <section id="journey" style={{ marginTop: '40px' }}>
          <h3>Entrepreneurial Journey</h3>
          <p>We identified high prices, unreliable supply, and the need for small pack sizes as key problems faced by households and shops in Homa Bay.</p>
          <p>Market research validated our assumptions through street surveys, kiosk interviews, and sample distribution.</p>
        </section>

        {/* SOLUTION */}
        <section id="solution" style={{ marginTop: '40px' }}>
          <h3>Our Solution</h3>
          <p>We manufacture petroleum jelly in multiple sizes (50g, 100g, 250g) with unscented and aloe vera variants. Our products are hygienically produced, affordable, and locally distributed.</p>
        </section>

        {/* PROTOTYPE */}
        <section id="prototype" style={{ marginTop: '40px' }}>
          <h3>Prototype & Milestones</h3>
          <p>Initial prototype includes small batches for market testing and attractive, tamper-resistant packaging.</p>
          <ol>
            <li>Source suppliers and test batches</li>
            <li>Pilot production and distribution</li>
            <li>Collect feedback and adjust</li>
            <li>Register product with authorities</li>
            <li>Scale distribution in Homa Bay County</li>
          </ol>
        </section>

        {/* REFLECTION */}
        <section id="reflection" style={{ marginTop: '40px' }}>
          <h3>Reflection & Future Plans</h3>
          <p>Challenges included sourcing quality materials and building trust. Lessons learned: affordability and small-pack convenience are critical. Goals: expand distribution, add variants, and partner with local shops for white-label production.</p>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ marginTop: '40px', paddingBottom: '40px' }}>
          <h3>Contact</h3>
          <p>Email: molla.paul@gmail.com</p>
          <p>WhatsApp: +254 729497134</p>
          <p>Address: Mfangano Island, Homa Bay County, Kenya</p>
        </section>
      </main>

      <footer style={{ textAlign: 'center', padding: '20px', borderTop: '1px solid #ccc', marginTop: '40px' }}>
        <p>© {new Date().getFullYear()} HomaBay PureCare — Made with care in Homa Bay.</p>
      </footer>
    </div>
  );
}
