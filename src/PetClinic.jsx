// PetClinic.jsx
import React, { useEffect, useState } from 'react';
import { HashLink } from 'react-router-hash-link';

const PetClinic = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="font-sans">
  {/* Floating Call & WhatsApp Buttons */}
  <div className="fixed left-4 bottom-8 z-50 flex flex-col gap-4">
    {/* Call Button */}
    <a
      href="tel:8193865827"
      className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 group relative"
      aria-label="Call Clinic"
    >
      <span className="text-2xl">📞</span>
      <span className="absolute left-full ml-3 bg-green-500 text-white px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
        Call: 81938 65827
      </span>
    </a>
    
    {/* WhatsApp Button */}
    <a
      href="https://wa.me/918193865827?text=Hello%20Care%20Welfare%20Pet%20Clinic%2C%20I%27d%20like%20to%20inquire%20about%3A"
      target="_blank"
      rel="noopener noreferrer"
      className="bg-[#25D366] hover:bg-[#128C7E] text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 group relative"
      aria-label="Message on WhatsApp"
    >
      <span className="text-2xl">💬</span>
      <span className="absolute left-full ml-3 bg-[#25D366] text-white px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg">
        WhatsApp Us
      </span>
    </a>
  </div>
        


      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'
      }`}>
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-emerald-400 to-cyan-500 rounded-full flex items-center justify-center">
                <span className="text-white text-2xl">🐾</span>
              </div>
              <h1 className="text-2xl font-bold text-gray-800">Care Welfare Pet Clinic</h1>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <NavLink to="#home">Home</NavLink>
              <NavLink to="#about">About Us</NavLink>
              <NavLink to="#testimonials">Testimonials</NavLink>
              <NavLink to="#gallery">Gallery</NavLink>
              <NavLink to="#contact">Contact Us</NavLink>
            </nav>
            
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen relative overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-50 via-cyan-50 to-teal-100"></div>
        
        {/* Animated floating elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 bg-emerald-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-1/3 right-20 w-32 h-32 bg-cyan-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-40 right-1/4 w-16 h-16 bg-teal-200 rounded-full opacity-20 animate-pulse delay-500"></div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between min-h-[90vh]">
            <div className="lg:w-1/2 animate-fade-in-up">
              <h2 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
                Where Pets Find <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-cyan-600">Compassionate Care</span>
              </h2>
              <p className="text-xl text-gray-600 mb-8 max-w-2xl">
                Your trusted partner in pet healthcare. We provide loving, professional care 
                for your furry family members with state-of-the-art facilities and a heart for animals.
              </p>
              <div className="flex flex-wrap gap-4">
                <HashLink 
                  to="#contact" 
                  className="bg-gradient-to-r from-emerald-500 to-cyan-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                >
                  Contact Us
                </HashLink>
                
              </div>
              
              {/* Stats */}
              <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-6">
                <StatCard number="15+" label="Years Experience" />
                <StatCard number="5K+" label="Happy Pets" />
                <StatCard number="24/7" label="Emergency Care" />
              </div>
            </div>
            
            <div className="lg:w-1/2 mt-12 lg:mt-0 animate-fade-in-right">
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1583337130417-3346a1be7dee?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                  alt="Veterinarian with pet" 
                  className="rounded-3xl shadow-2xl transform hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                      <span className="text-2xl">👨‍⚕️</span>
                    </div>
                    <div>
                      <p className="font-semibold">Dr.Sachin Goyal</p>
                      <p className="text-sm text-gray-500">Lead Veterinarian</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">About Our Clinic</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-cyan-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-3xl font-bold text-gray-800">
                We Treat Your Pets Like Family
              </h3>
              <p className="text-gray-600 text-lg">
                At Care Welfare Pet Clinic, we believe every pet deserves exceptional care. 
                Our team of certified veterinarians and staff are passionate about animal 
                welfare and dedicated to providing the highest standard of medical care.
              </p>
              
              <div className="space-y-4">
                <FeatureItem icon="🏥" title="Modern Facilities" />
                <FeatureItem icon="❤️" title="Compassionate Care" />
                <FeatureItem icon="⏰" title="Flexible Hours" />
                <FeatureItem icon="🏆" title="Award Winning" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" 
                alt="Dog examination" 
                className="rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
              />
              <img 
                src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80" 
                alt="Cat care" 
                className="rounded-2xl shadow-lg mt-8 hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-br from-emerald-50 to-cyan-50">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Happy Pet Owners</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              See what our clients have to say about their experience
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <TestimonialCard 
              name="Michael Rodriguez"
              pet="Golden Retriever 'Max'"
              review="The team saved Max during an emergency. Their quick response and expertise were incredible!"
              rating={5}
            />
            <TestimonialCard 
              name="Jennifer Lee"
              pet="Persian Cat 'Luna'"
              review="Always gentle and caring with Luna. We've been coming here for years!"
              rating={5}
            />
            <TestimonialCard 
              name="Robert Chen"
              pet="Parrot 'Kiwi'"
              review="They even care for exotic pets! Kiwi's checkup was thorough and professional."
              rating={5}
            />
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Pet Gallery</h2>
            <p className="text-gray-600">Meet some of our adorable patients</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <GalleryImage 
              src="https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
              alt="Happy Cat"
            />
            <GalleryImage 
              src="https://images.unsplash.com/photo-1518791841217-8f162f1e1131"
              alt="Cat Grooming"
            />
            <GalleryImage 
              src="https://images.unsplash.com/photo-1548767797-d8c844163c4c?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
              alt="Checkup"
            />
            <GalleryImage 
              src="https://images.unsplash.com/photo-1507146426996-ef05306b995a"
              alt="Smiling dog outdoors"
            />
            <GalleryImage 
              src="https://images.unsplash.com/photo-1588943211346-0908a1fb0b01?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
              alt="Veterinarian working"
            />
            <GalleryImage 
              src="https://images.unsplash.com/photo-1517423440428-a5a00ad493e8"
              alt="Puppy care"
            />
            <GalleryImage 
              src="https://images.unsplash.com/photo-1535930749574-1399327ce78f"
              alt="Dog Training"
            />
            <GalleryImage 
              src="https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
              alt="Pet recovery"
            />
          </div>
        </div>
      </section>

      {/* Footer & Contact Section */}
      <section id="contact" className="bg-gray-900 text-white">
        <div className="container mx-auto px-4 md:px-8 py-16">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-cyan-600 rounded-full flex items-center justify-center">
                  <span className="text-2xl">🐾</span>
                </div>
                <h3 className="text-2xl font-bold">Care Welfare Pet Clinic</h3>
              </div>
              
              <div className="space-y-4">
                <ContactItem icon="📍" text="c, 61, Sadarpur Rd, Om Shanti Puram, RK Puram, Swaran Jayanti Puram, Govindpuram, Ghaziabad, Uttar Pradesh 201013" />
                <ContactItem icon="📞" text="81938 65827" />
              </div>
              
              {/* <div className="mt-8 flex space-x-4">
                <SocialIcon>f</SocialIcon>
                <SocialIcon>in</SocialIcon>
                <SocialIcon>ig</SocialIcon>
                <SocialIcon>tw</SocialIcon>
              </div> */}
            </div>
            
            {/* Google Map */}
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold mb-6">Find Our Clinic</h3>
              <div className="rounded-2xl overflow-hidden shadow-2xl">
  <iframe
    title="Care Welfare Pet Clinic Location"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4399.494096943098!2d77.47878133283365!3d28.690904148929278!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf3e641f7d18b%3A0x9b4c6b0da7ea6bc5!2sCare%20Welfare%20Pet%20clinic!5e0!3m2!1sen!2sin!4v1767593289587!5m2!1sen!2sin"
    width="100%"
    height="400"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    className=" transition-all duration-500"
  ></iframe>
</div>
              

            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm space-y-2">
  <p>
    © {new Date().getFullYear()} Care Welfare Pet Clinic. All rights reserved.
  </p>
  <p>
    Designed by{" "}
    <a
      href="https://digitalexpressindia.com"
      target="_blank"
      rel="noopener noreferrer"
      className="text-emerald-400 hover:text-emerald-300 transition-colors duration-300 font-medium"
    >
      Digital Express India
    </a>
  </p>
</div>

        </div>
      </section>
    </div>
  );
};

// Reusable Components
const NavLink = ({ to, children }) => (
  <HashLink
    smooth
    to={to}
    className="text-gray-700 hover:text-emerald-600 font-medium transition-colors duration-300 relative group"
  >
    {children}
    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-emerald-400 to-cyan-500 group-hover:w-full transition-all duration-300"></span>
  </HashLink>
);

const StatCard = ({ number, label }) => (
  <div className="text-center p-4 hover:transform hover:scale-110 transition-transform duration-300">
    <p className="text-4xl font-bold bg-gradient-to-r from-emerald-500 to-cyan-600 bg-clip-text text-transparent">{number}</p>
    <p className="text-gray-600 mt-2">{label}</p>
  </div>
);

const FeatureItem = ({ icon, title }) => (
  <div className="flex items-center space-x-3 group">
    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
      <span className="text-xl">{icon}</span>
    </div>
    <span className="text-gray-700 font-medium">{title}</span>
  </div>
);

const TestimonialCard = ({ name, pet, review, rating }) => (
  <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
    <div className="flex items-center mb-4">
      {[...Array(rating)].map((_, i) => (
        <span key={i} className="text-yellow-400 text-xl">★</span>
      ))}
    </div>
    <p className="text-gray-600 italic mb-6">"{review}"</p>
    <div className="flex items-center">
      <div className="w-12 h-12 bg-gradient-to-r from-emerald-200 to-cyan-300 rounded-full flex items-center justify-center mr-4">
        <span className="text-xl">👤</span>
      </div>
      <div>
        <p className="font-bold text-gray-800">{name}</p>
        <p className="text-gray-500 text-sm">with {pet}</p>
      </div>
    </div>
  </div>
);

const GalleryImage = ({ src, alt }) => (
  <div className="relative overflow-hidden rounded-xl group cursor-pointer">
    <img 
      src={src} 
      alt={alt}
      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
      <p className="text-white font-medium">{alt}</p>
    </div>
  </div>
);

const ContactItem = ({ icon, text }) => (
  <div className="flex items-center space-x-3">
    <span className="text-emerald-400">{icon}</span>
    <p className="text-gray-300">{text}</p>
  </div>
);

const SocialIcon = ({ children }) => (
  <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-gradient-to-r hover:from-emerald-500 hover:to-cyan-600 transition-all duration-300 cursor-pointer hover:scale-110">
    {children}
  </div>
);

// Add CSS animations
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes fadeInRight {
    from {
      opacity: 0;
      transform: translateX(30px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }
  
  .animate-fade-in-up {
    animation: fadeInUp 0.8s ease-out;
  }
  
  .animate-fade-in-right {
    animation: fadeInRight 0.8s ease-out 0.3s both;
  }
`;
document.head.appendChild(style);

export default PetClinic;