import React from 'react';
import { motion } from 'motion/react';
import { 
  Globe, 
  Phone, 
  MessageSquare, 
  Zap, 
  CheckCircle, 
  ArrowRight, 
  Menu, 
  X,
  Mail,
  Instagram,
  Twitter,
  Linkedin,
  Calendar,
  Play,
  Users,
  BarChart,
  ShieldCheck
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-dark/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <span className="text-2xl font-bold font-display tracking-tighter">
              NextGen <span className="gradient-text">FlowTech</span>
            </span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#home" className="hover:text-primary transition-colors">Home</a>
              <a href="#services" className="hover:text-primary transition-colors">Services</a>
              <a href="#about" className="hover:text-primary transition-colors">About</a>
              <a href="#process" className="hover:text-primary transition-colors">Process</a>
              <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
              <button className="bg-primary hover:bg-blue-600 px-6 py-2 rounded-full font-medium transition-all neon-glow">
                Book Consultation
              </button>
            </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-dark border-b border-white/5 px-4 pt-2 pb-6 space-y-4"
        >
          <a href="#home" className="block px-3 py-2 rounded-md hover:bg-white/5">Home</a>
          <a href="#services" className="block px-3 py-2 rounded-md hover:bg-white/5">Services</a>
          <a href="#about" className="block px-3 py-2 rounded-md hover:bg-white/5">About</a>
          <a href="#process" className="block px-3 py-2 rounded-md hover:bg-white/5">Process</a>
          <a href="#contact" className="block px-3 py-2 rounded-md hover:bg-white/5">Contact</a>
          <button className="w-full bg-primary px-6 py-3 rounded-full font-medium">
            Book Consultation
          </button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => (
  <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 blur-[120px] rounded-full" />
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-medium tracking-wider uppercase border border-white/10 rounded-full bg-white/5 backdrop-blur-sm">
          The Future of Business Efficiency
        </span>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Automate Your Business <br />
          <span className="gradient-text">with AI</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          We help businesses grow faster using AI-powered automation, intelligent chatbots, voice AI agents, and high-converting websites.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto bg-primary hover:bg-blue-600 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 neon-glow">
            Get Free Consultation <ArrowRight size={20} />
          </button>
          <button className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/10 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2">
            Book Demo <Play size={18} fill="currentColor" />
          </button>
        </div>
      </motion.div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-24 bg-white/[0.02]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
          <p className="text-lg text-gray-400 mb-6 leading-relaxed">
            NextGen FlowTech helps businesses <span className="text-white font-medium">save time, reduce costs, and scale operations</span> using AI automation solutions.
          </p>
          <p className="text-lg text-gray-400 mb-8 leading-relaxed">
            We specialize in building intelligent systems that handle customer communication, automate repetitive tasks, and create high-performance websites. Our mission is to help businesses work smarter using next-generation AI technology.
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div className="p-4 glass-card">
              <div className="text-3xl font-bold gradient-text mb-1">90%</div>
              <div className="text-sm text-gray-400">Time Saved</div>
            </div>
            <div className="p-4 glass-card">
              <div className="text-3xl font-bold gradient-text mb-1">40%</div>
              <div className="text-sm text-gray-400">Cost Reduction</div>
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-square rounded-3xl overflow-hidden glass-card p-2">
            <img 
              src="https://picsum.photos/seed/ai-tech/800/800" 
              alt="AI Technology" 
              className="w-full h-full object-cover rounded-2xl opacity-80"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 p-6 glass-card neon-glow max-w-[240px]">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-primary rounded-lg">
                <Zap size={20} />
              </div>
              <span className="font-bold">Fast Scale</span>
            </div>
            <p className="text-xs text-gray-400">Automate your growth with our proprietary AI frameworks.</p>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const ServiceCard = ({ icon: Icon, title, description, features, cta }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="p-8 glass-card flex flex-col h-full"
  >
    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 text-primary">
      <Icon size={28} />
    </div>
    <h3 className="text-2xl font-bold mb-4">{title}</h3>
    <p className="text-gray-400 mb-6 flex-grow">{description}</p>
    <ul className="space-y-3 mb-8">
      {features.map((f, i) => (
        <li key={i} className="flex items-center gap-2 text-sm text-gray-300">
          <CheckCircle size={16} className="text-primary" /> {f}
        </li>
      ))}
    </ul>
    <button className="w-full py-3 rounded-xl border border-white/10 hover:bg-white/5 font-medium transition-all">
      {cta}
    </button>
  </motion.div>
);

const Services = () => (
  <section id="services" className="py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Cutting-edge AI solutions tailored to your business needs.
        </p>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <ServiceCard 
          icon={Globe}
          title="Website Building"
          description="We create modern, high-converting websites designed to attract customers and generate leads."
          features={["Custom business websites", "Mobile responsive design", "SEO optimized", "Fast loading pages", "Conversion focused"]}
          cta="Build My Website"
        />
        <ServiceCard 
          icon={Phone}
          title="Voice AI Agent"
          description="AI voice agents that can answer calls, handle inquiries, book appointments, and support 24/7."
          features={["24/7 AI phone support", "Appointment booking", "Lead qualification", "Support automation", "Natural human voice"]}
          cta="See Demo"
        />
        <ServiceCard 
          icon={MessageSquare}
          title="AI Chatbot"
          description="Intelligent AI chatbots that automatically respond to customers and capture leads."
          features={["Website chatbot", "WhatsApp chatbot", "Messenger chatbot", "Lead capture", "Customer support"]}
          cta="Get Chatbot"
        />
        <ServiceCard 
          icon={Zap}
          title="Workflow Automation"
          description="Automate repetitive tasks and connect your business tools using smart workflows."
          features={["CRM automation", "Lead management", "Email automation", "Process automation", "AI powered integrations"]}
          cta="Automate My Business"
        />
      </div>
    </div>
  </section>
);

const WhyChooseUs = () => (
  <section className="py-24 bg-white/[0.02]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl font-bold mb-8">Why Choose <span className="gradient-text">NextGen FlowTech</span>?</h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { icon: Zap, title: "AI Powered Solutions", desc: "Latest technology at your fingertips." },
              { icon: ShieldCheck, title: "Custom Built Systems", desc: "Tailored exactly to your needs." },
              { icon: BarChart, title: "Business Growth Focus", desc: "ROI driven automation." },
              { icon: Users, title: "Automation Experts", desc: "Years of experience in AI." },
              { icon: Zap, title: "Fast Implementation", desc: "Get up and running in days." },
              { icon: Globe, title: "Scalable Solutions", desc: "Grows with your business." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="mt-1 text-primary">
                  <item.icon size={24} />
                </div>
                <div>
                  <h4 className="font-bold mb-1">{item.title}</h4>
                  <p className="text-sm text-gray-400">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-4 pt-12">
            <img src="https://picsum.photos/seed/tech1/400/600" className="rounded-2xl w-full h-64 object-cover" referrerPolicy="no-referrer" />
            <img src="https://picsum.photos/seed/tech2/400/400" className="rounded-2xl w-full h-48 object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="space-y-4">
            <img src="https://picsum.photos/seed/tech3/400/400" className="rounded-2xl w-full h-48 object-cover" referrerPolicy="no-referrer" />
            <img src="https://picsum.photos/seed/tech4/400/600" className="rounded-2xl w-full h-64 object-cover" referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Process = () => (
  <section id="process" className="py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">Our Working Process</h2>
        <p className="text-gray-400">How we turn your vision into an automated reality.</p>
      </div>
      <div className="relative">
        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-white/5 -translate-y-1/2 -z-10" />
        <div className="grid lg:grid-cols-5 gap-8">
          {[
            { step: "01", title: "Discovery Call", desc: "Understanding your business goals." },
            { step: "02", title: "Strategy & Planning", desc: "Designing your AI roadmap." },
            { step: "03", title: "AI Development", desc: "Building your custom systems." },
            { step: "04", title: "Deployment", desc: "Going live with automation." },
            { step: "05", title: "Optimization", desc: "Continuous support & scaling." }
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 bg-dark border border-white/10 rounded-full flex items-center justify-center mx-auto mb-6 text-2xl font-bold gradient-text relative z-10">
                {item.step}
              </div>
              <h4 className="font-bold mb-2">{item.title}</h4>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const UseCases = () => (
  <section className="py-24 bg-white/[0.02]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">Real-World Use Cases</h2>
        <p className="text-gray-400">See how AI automation transforms different business sectors.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { title: "AI Receptionist", desc: "Handling 100% of clinic calls and bookings automatically.", icon: Phone },
          { title: "AI Sales Assistant", desc: "Qualifying leads 24/7 via WhatsApp and Messenger.", icon: Users },
          { title: "Customer Support", desc: "Resolving 80% of common queries without human intervention.", icon: MessageSquare },
          { title: "Lead Generation", desc: "High-converting websites that capture data automatically.", icon: Globe },
          { title: "Appointment Booking", desc: "Syncing directly with your CRM and calendar.", icon: Calendar },
          { title: "Email Automation", desc: "Nurturing leads with personalized AI-driven sequences.", icon: Mail }
        ].map((item, i) => (
          <div key={i} className="p-6 glass-card flex gap-4">
            <div className="text-primary shrink-0">
              <item.icon size={24} />
            </div>
            <div>
              <h4 className="font-bold mb-2">{item.title}</h4>
              <p className="text-sm text-gray-400">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { name: "John Smith", role: "CEO, TechStart", text: "NextGen FlowTech helped us automate customer support and increase leads by 40% in just two months." },
          { name: "Sarah Johnson", role: "Founder, Bloom Agency", text: "The AI voice agent they built for us is a game changer. It handles all our bookings perfectly." },
          { name: "Michael Chen", role: "Manager, Local Eats", text: "Our new website is not only beautiful but it actually converts visitors into customers automatically." }
        ].map((item, i) => (
          <div key={i} className="p-8 glass-card italic text-gray-300">
            <p className="mb-6">"{item.text}"</p>
            <div className="flex items-center gap-4 not-italic">
              <div className="w-12 h-12 rounded-full bg-primary/20" />
              <div>
                <div className="font-bold text-white">{item.name}</div>
                <div className="text-xs text-gray-500">{item.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="py-24 bg-white/[0.02]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-4xl font-bold mb-6">Let's Build the <span className="gradient-text">Future</span> Together</h2>
          <p className="text-gray-400 mb-10">Ready to automate your business? Fill out the form and our experts will get back to you within 24 hours.</p>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <Mail size={24} />
              </div>
              <div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">Email Us</div>
                <div className="font-bold">hello@nextgenflowtech.com</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                <Phone size={24} />
              </div>
              <div>
                <div className="text-sm text-gray-500 uppercase tracking-wider">Call Us</div>
                <div className="font-bold">+1 (555) 123-4567</div>
              </div>
            </div>
            <div className="flex gap-4 pt-4">
              <a href="#" className="w-10 h-10 glass-card flex items-center justify-center hover:text-primary transition-all"><Twitter size={20} /></a>
              <a href="#" className="w-10 h-10 glass-card flex items-center justify-center hover:text-primary transition-all"><Linkedin size={20} /></a>
              <a href="#" className="w-10 h-10 glass-card flex items-center justify-center hover:text-primary transition-all"><Instagram size={20} /></a>
            </div>
          </div>
        </div>
        <div className="glass-card p-8">
          <form className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-all" placeholder="Your Name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-all" placeholder="your@email.com" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Business Name</label>
              <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-all" placeholder="Company Name" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Service Needed</label>
              <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-all appearance-none">
                <option>Website Building</option>
                <option>Voice AI Agent</option>
                <option>AI Chatbot</option>
                <option>Workflow Automation</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Message</label>
              <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-all" placeholder="How can we help you?"></textarea>
            </div>
            <button className="w-full bg-primary hover:bg-blue-600 py-4 rounded-xl font-bold text-lg transition-all neon-glow">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-2">
          <span className="text-2xl font-bold font-display tracking-tighter mb-6 block">
            NextGen <span className="gradient-text">FlowTech</span>
          </span>
          <p className="text-gray-400 max-w-sm mb-6">
            Leading the way in AI automation and digital solutions. We help businesses work smarter, not harder.
          </p>
        </div>
        <div>
          <h4 className="font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
            <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6">Services</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><a href="#" className="hover:text-white transition-colors">Website Building</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Voice AI Agents</a></li>
            <li><a href="#" className="hover:text-white transition-colors">AI Chatbots</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Workflow Automation</a></li>
          </ul>
        </div>
      </div>
      <div className="pt-8 border-t border-white/5 flex flex-col md:row items-center justify-between gap-4 text-gray-500 text-xs">
        <p>© 2026 NextGen FlowTech. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function NextGenWebsite() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <WhyChooseUs />
      <Process />
      <UseCases />
      <Testimonials />
      <section className="py-24 bg-primary/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to Automate Your Business?</h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto bg-primary hover:bg-blue-600 px-10 py-5 rounded-full font-bold text-xl transition-all neon-glow">
              Book Free Consultation
            </button>
            <button className="w-full sm:w-auto bg-white/5 hover:bg-white/10 border border-white/10 px-10 py-5 rounded-full font-bold text-xl transition-all">
              Schedule Demo
            </button>
          </div>
        </div>
      </section>
      <Contact />
      <Footer />
    </div>
  );
}
