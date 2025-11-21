"use client";
import React from 'react';

export default function Page() {

  const [showCookieConsent, setShowCookieConsent] = React.useState(true);
  
  React.useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (consent) setShowCookieConsent(false);
  }, []);
  
  const acceptCookies = () => {
    localStorage.setItem('cookieConsent', 'true');
    setShowCookieConsent(false);
  };
  
  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full backdrop-blur-lg z-50 border-b" style={{borderColor: '#334155', background: '#0f172add'}}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Waterer</h1>
          <div className="flex gap-4 items-center">
            <a href="#features" className="hover:opacity-70 transition">Features</a>
            <a href="#products" className="hover:opacity-70 transition">Products</a>
            <a href="#faq" className="hover:opacity-70 transition">FAQ</a>
            <button className="rounded-lg px-6 py-2 font-semibold shadow-md hover:opacity-90 transition" style={{background: '#6366f1'}}>
              Get Started
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        <section className="text-center py-32 min-h-screen flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{background: 'radial-gradient(circle at 50% 50%, #6366f1 0%, transparent 70%)'}}></div>
          <div className="max-w-6xl mx-auto px-6 relative z-10">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 animate-fade-in">Crystal-Clear Water, Delivered to Your Doorstep</h1>
            <p className="text-2xl md:text-3xl opacity-90 mb-10 max-w-4xl mx-auto leading-relaxed">Your trusted local provider of premium water cans for homes and businesses.</p>
            <div className="flex gap-6 justify-center flex-wrap">
              <button className="rounded-xl px-10 py-5 text-xl font-bold shadow-xl hover:scale-105 transition" style={{background: '#6366f1'}}>
                Get Started
              </button>
              <button className="rounded-xl border-2 px-10 py-5 text-xl font-semibold hover:bg-white hover:bg-opacity-10 transition" style={{borderColor: '#334155'}}>
                Learn More
              </button>
            </div>
          </div>
        </section>

        
        <section className="py-20 max-w-6xl mx-auto px-6">
          <div className="rounded-2xl p-12" style={{background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)'}}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#6366f1'}}>
              10K+
            </div>
            <div className="text-xl opacity-80">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#6366f1'}}>
              500+
            </div>
            <div className="text-xl opacity-80">Deliveries per Day</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#6366f1'}}>
              100%
            </div>
            <div className="text-xl opacity-80">Pure Water Guarantee</div>
          </div>
          <div className="text-center">
            <div className="text-5xl font-bold mb-2" style={{color: '#6366f1'}}>
              5+
            </div>
            <div className="text-xl opacity-80">Years Serving the Community</div>
          </div>
            </div>
          </div>
        </section>
        
        <section className="py-24 max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-6">About Us</h2>
              <p className="text-lg opacity-90 leading-relaxed mb-6">At Waterer, we believe that access to clean, safe, and refreshing water should be simple and hassle-free. Founded to serve our community with high-quality water solutions, we take pride in delivering water cans right to your doorstep. Whether it's for your home, office, or business, we are committed to meeting your hydration needs with efficiency and care. 

With a focus on sustainability and customer satisfaction, we strive to make clean water accessible for everyone. Partnering with trusted local sources, we ensure that every drop meets the highest standards of purity and safety.</p>
              <div className="rounded-xl p-6 mb-4" style={{background: "#1e293b"}}><div className="font-bold mb-2">Our Mission</div><p className="opacity-80">To provide our community with reliable and sustainable water solutions that enhance lives, one delivery at a time.</p></div>
              <div className="rounded-xl p-6" style={{background: "#1e293b"}}><div className="font-bold mb-2">Our Vision</div><p className="opacity-80">To become the most trusted local provider of clean water, making hydration effortless and eco-friendly for all.</p></div>
            </div>
            <div className="rounded-xl p-12 text-center" style={{background: '#1e293b'}}>
              <div className="text-6xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold">Innovation Driven</h3>
            </div>
          </div>
        </section>

        <section id="features" className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Features</h2>
          <p className="text-xl text-center opacity-80 mb-12">Everything you need to succeed</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">💧</div>
            <h3 className="text-2xl font-bold mb-3">Pure & Fresh 💧</h3>
            <p className="opacity-80 leading-relaxed">Our water is sourced and filtered to ensure the highest level of purity and taste.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">🚚</div>
            <h3 className="text-2xl font-bold mb-3">Quick Delivery 🚚</h3>
            <p className="opacity-80 leading-relaxed">Get your water cans delivered to your doorstep on time, every time.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">🌍</div>
            <h3 className="text-2xl font-bold mb-3">Eco-Friendly Packaging 🌍</h3>
            <p className="opacity-80 leading-relaxed">We use reusable and recyclable packaging to minimize environmental impact.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">📅</div>
            <h3 className="text-2xl font-bold mb-3">Flexible Subscriptions 📅</h3>
            <p className="opacity-80 leading-relaxed">Choose weekly or monthly delivery plans that suit your schedule.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">🏷️</div>
            <h3 className="text-2xl font-bold mb-3">Affordable Pricing 🏷️</h3>
            <p className="opacity-80 leading-relaxed">Enjoy premium-quality water without breaking the bank.</p>
          </div>
          <div className="rounded-xl p-8 shadow-lg transition hover:scale-105 animate-fade-in" style={{background: '#1e293b'}}>
            <div className="text-5xl mb-4">💬</div>
            <h3 className="text-2xl font-bold mb-3">Exceptional Support 💬</h3>
            <p className="opacity-80 leading-relaxed">Our dedicated team is here to answer your queries and resolve any issues.</p>
          </div>
          </div>
        </section>

        
        <section className="py-24 max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Our Products</h2>
          <p className="text-xl text-center opacity-80 mb-12">Choose the perfect plan for your needs</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <h3 className="text-2xl font-bold mb-2">Home Water Can (20L)</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#6366f1'}}>
              $4.99/can
            </div>
            <p className="opacity-80 mb-6">Perfect for families. Fresh and pure water delivered in a convenient 20L can.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>20L capacity</span></li><li className="flex items-center gap-2"><span>✓</span><span>Recyclable can</span></li><li className="flex items-center gap-2"><span>✓</span><span>Free delivery</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#6366f1'}}>
              Get Started
            </button>
          </div>
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <h3 className="text-2xl font-bold mb-2">Office Water Pack (5 Cans)</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#6366f1'}}>
              $24.99/bundle
            </div>
            <p className="opacity-80 mb-6">Stay hydrated at work with our bundle of 5 premium water cans.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>20L per can</span></li><li className="flex items-center gap-2"><span>✓</span><span>Ideal for workplaces</span></li><li className="flex items-center gap-2"><span>✓</span><span>Weekly delivery option</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#6366f1'}}>
              Get Started
            </button>
          </div>
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <h3 className="text-2xl font-bold mb-2">Custom Subscription Plan</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#6366f1'}}>
              Starting at $20/month
            </div>
            <p className="opacity-80 mb-6">Tailor your water delivery to your needs with flexible subscription options.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>Customizable schedule</span></li><li className="flex items-center gap-2"><span>✓</span><span>Free delivery included</span></li><li className="flex items-center gap-2"><span>✓</span><span>Pause anytime</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#6366f1'}}>
              Get Started
            </button>
          </div>
          <div className="rounded-xl p-8 shadow-xl transition hover:scale-105" style={{background: '#1e293b', borderTop: '3px solid #6366f1'}}>
            <h3 className="text-2xl font-bold mb-2">Event Hydration Pack</h3>
            <div className="text-4xl font-bold mb-4" style={{color: '#6366f1'}}>
              $99/pack
            </div>
            <p className="opacity-80 mb-6">Stay prepared for events with our bulk water delivery service.</p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-center gap-2"><span>✓</span><span>Bulk order discounts</span></li><li className="flex items-center gap-2"><span>✓</span><span>Timely delivery</span></li><li className="flex items-center gap-2"><span>✓</span><span>Reusable cans</span></li>
            </ul>
            <button className="w-full rounded-lg px-6 py-3 font-bold shadow-md hover:opacity-90 transition" style={{background: '#6366f1'}}>
              Get Started
            </button>
          </div>
          </div>
        </section>
        
        <section className="py-24 max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">What Our Customers Say</h2>
          <p className="text-xl text-center opacity-80 mb-12">Don't just take our word for it</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
          <div className="rounded-xl p-8 shadow-lg" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg">"Waterer has made staying hydrated so easy for my family. The water quality is excellent, and delivery is always on time!"</p>
            <div className="font-bold text-lg">Jessica R.</div>
            <div className="opacity-70">Homeowner</div>
          </div>
          <div className="rounded-xl p-8 shadow-lg" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg">"Our office relies on Waterer for all our hydration needs. The subscription plan is super convenient, and the team is great to work with!"</p>
            <div className="font-bold text-lg">Mark T.</div>
            <div className="opacity-70">Office Manager</div>
          </div>
          <div className="rounded-xl p-8 shadow-lg" style={{background: '#1e293b'}}>
            <div className="flex gap-1 mb-4">
              <span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span><span style={{color: "#fbbf24"}}>★</span>
            </div>
            <p className="mb-6 italic text-lg">"We used Waterer for a large event, and they exceeded our expectations. The delivery was prompt, and the water quality was top-notch."</p>
            <div className="font-bold text-lg">Priya K.</div>
            <div className="opacity-70">Event Organizer</div>
          </div>
          </div>
        </section>
        
        <section className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-center opacity-80 mb-12">Everything you need to know</p>
          <div>
            
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#6366f1'}}>
              How do I place an order?
            </h3>
            <p className="opacity-80 leading-relaxed">You can place an order by visiting our website, selecting the water can or plan that suits you, and checking out. Alternatively, you can contact us directly via phone or email.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#6366f1'}}>
              Do you offer subscriptions?
            </h3>
            <p className="opacity-80 leading-relaxed">Yes! We offer flexible weekly and monthly subscription plans to ensure you never run out of water. You can modify or pause your subscription anytime.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#6366f1'}}>
              Is your water safe to drink?
            </h3>
            <p className="opacity-80 leading-relaxed">Absolutely. Our water goes through rigorous purification processes and quality checks to ensure it meets the highest standards of safety and taste.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#6366f1'}}>
              Do you charge for delivery?
            </h3>
            <p className="opacity-80 leading-relaxed">No, delivery is completely free for all orders, whether you're purchasing a single can or subscribing to a plan.</p>
          </div>
          <div className="rounded-xl p-6 mb-4 hover:shadow-lg transition" style={{background: '#1e293b'}}>
            <h3 className="font-bold text-xl mb-3" style={{color: '#6366f1'}}>
              What is your cancellation policy?
            </h3>
            <p className="opacity-80 leading-relaxed">You can cancel your order or subscription at any time with no penalties. Just reach out to our support team, and they'll handle everything for you.</p>
          </div>
          </div>
        </section>
        
        <section id="contact" className="py-24 max-w-4xl mx-auto px-6">
          <h2 className="text-5xl font-bold text-center mb-4">Get In Touch</h2>
          <p className="text-xl text-center opacity-80 mb-12">We'd love to hear from you</p>
          <div className="rounded-2xl p-12" style={{background: '#1e293b'}}>>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 font-semibold">Name</label>
                  <input type="text" className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border" style={{borderColor: '#334155'}} placeholder="Your name" />
                </div>
                <div>
                  <label className="block mb-2 font-semibold">Email</label>
                  <input type="email" className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border" style={{borderColor: '#334155'}} placeholder="your@email.com" />
                </div>
              </div>
              <div>
                <label className="block mb-2 font-semibold">Message</label>
                <textarea rows="5" className="w-full rounded-lg px-4 py-3 bg-black bg-opacity-30 border" style={{borderColor: '#334155'}} placeholder="Your message..."></textarea>
              </div>
              <button type="submit" className="w-full rounded-lg px-8 py-4 text-lg font-bold shadow-lg hover:opacity-90 transition" style={{background: '#6366f1'}}>>
                Send Message
              </button>
            </form>
          </div>
        </section>
        
        <section className="py-24 max-w-4xl mx-auto px-6">
          <div className="rounded-2xl p-16 text-center" style={{background: 'linear-gradient(135deg, #6366f1 0%, #ec4899 100%)'}}>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
            <p className="text-xl mb-8 opacity-90">Join thousands of satisfied customers today</p>
            <button className="rounded-xl px-10 py-4 text-lg font-bold shadow-2xl hover:scale-105 transition" style={{background: 'white', color: '#6366f1'}}>
              Get Started
            </button>
          </div>
        </section>
      </main>
      
      
      {showCookieConsent && (
        <div className="fixed bottom-0 left-0 right-0 z-50 p-6" style={{background: '#1e293b', borderTop: '1px solid #334155'}}>
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm opacity-90">
              🍪 We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
            </p>
            <div className="flex gap-3">
              <button onClick={acceptCookies} className="rounded-lg px-6 py-2 font-semibold hover:opacity-90 transition" style={{background: '#6366f1'}}>>
                Accept
              </button>
              <button onClick={acceptCookies} className="rounded-lg px-6 py-2 font-semibold border hover:bg-white hover:bg-opacity-10 transition" style={{borderColor: '#334155'}}>>
                Decline
              </button>
            </div>
          </div>
        </div>
      )}

      <footer className="border-t py-12" style={{borderColor: '#334155'}}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-xl mb-4">Waterer</h3>
              <p className="opacity-70">Hydrating Your Community, One Drop at a Time</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Contact</h4>
              <p className="opacity-70">varshivarshith7@gmail.com</p>
              <p className="opacity-70">+1 (555) 123-4567</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:opacity-70 transition">Twitter</a>
                <a href="#" className="hover:opacity-70 transition">LinkedIn</a>
                <a href="#" className="hover:opacity-70 transition">GitHub</a>
              </div>
            </div>
          </div>
          <div className="text-center pt-8 border-t opacity-60" style={{borderColor: '#334155'}}>
            <p>© 2024 Waterer • Built with AI</p>
          </div>
        </div>
      </footer>
    </div>
  );
}