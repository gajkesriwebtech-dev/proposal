import React from 'react';
import { SlideLayout } from './SlideLayout';
import { Icons } from '../constants';

export const Slide1: React.FC = () => (
  <SlideLayout bgImage="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1920" className="items-start justify-center">
    <div className="space-y-8 text-left max-w-6xl pl-12">
      <h1 className="text-7xl md:text-9xl lg:text-[140px] font-bold tracking-tighter leading-[0.85] text-white font-display uppercase animate-fade-up">
        DIGITAL<br />MARKETING<br />PROPOSAL
      </h1>

      <div className="space-y-8 text-slate-200 animate-fade-up delay-400">
        <div className="space-y-2">
          <p className="text-3xl font-medium uppercase tracking-[0.2em] text-slate-400">Prepared for</p>
          <p className="text-5xl md:text-6xl text-teal-400 font-bold leading-tight uppercase tracking-tight">
            MARUTI SUZUKI
          </p>
          <p className="text-2xl font-medium text-slate-400 max-w-4xl">
            (MG MOTORS, NEAR TELCO CIRCLE, TIJARA ROAD, ALWAR)
          </p>
        </div>
        
        <div className="pt-20 grid grid-cols-4 gap-12 text-sm uppercase tracking-[0.3em] text-slate-500 text-left">
          <div>
            <p className="text-white mb-2 font-bold">Prepared by</p>
            <p>GKWebTech</p>
          </div>
          <div>
            <p className="text-white mb-2 font-bold">Date</p>
            <p>Jan 2026</p>
          </div>
          <div className="col-span-2">
            <p className="text-white mb-2 font-bold">Website</p>
            <a href="https://gkwebtech.cloud" className="lowercase tracking-normal text-teal-400 font-medium text-2xl">gkwebtech.cloud</a>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

export const Slide2: React.FC = () => (
  <SlideLayout bgImage="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1920" className="items-center justify-center text-center">
    <div className="max-w-6xl space-y-16 animate-fade-up">
      <div className="space-y-6">
        <h2 className="text-8xl font-bold text-white font-display uppercase tracking-tighter">Executive Summary</h2>
        <p className="text-4xl text-teal-400 font-light italic">"Strategic Growth Through Digital Excellence"</p>
      </div>
      
      <div className="bg-black/60 backdrop-blur-3xl p-20 rounded-sm border border-white/10 shadow-3xl">
        <p className="text-5xl leading-relaxed text-slate-200 font-light">
          We combine <span className="text-white font-bold">Data-Driven Strategy</span> with <span className="text-white font-bold">High-End Production</span> to build an unbreakable digital bond between Maruti Suzuki and its customers.
        </p>
      </div>

      <div className="pt-12 flex flex-col items-center space-y-4">
        <div className="px-16 py-6 bg-teal-500 text-black font-bold text-xl uppercase tracking-[0.5em] inline-block shadow-2xl">Vision for 2026</div>
        <p className="text-slate-400 text-2xl tracking-[0.6em] uppercase">Performance • Strategy • Growth</p>
      </div>
    </div>
  </SlideLayout>
);

export const Slide3: React.FC = () => (
  <SlideLayout bgImage="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1920" className="items-center justify-center">
    <div className="w-full text-center space-y-6 mb-16 animate-fade-up">
      <h2 className="text-8xl font-bold text-white font-display uppercase tracking-tighter">Brand Strategy</h2>
      <p className="text-4xl text-slate-300 font-light">Elevating Presence in the Digital Age</p>
    </div>
    
    <div className="grid grid-cols-3 gap-10 w-full max-w-7xl">
      {[
        { title: "Digital Authority", subtitle: "Market Leadership", content: "Positioning Maruti Suzuki as the inevitable choice through high-authority content.", color: "bg-[#162a4a]/80" },
        { title: "Visual Storytelling", subtitle: "Creative Excellence", content: "Capturing real human emotions connected to the Maruti Suzuki experience.", color: "bg-[#112240]/80" },
        { title: "Conversion Focus", subtitle: "Growth Metrics", content: "Turning digital engagement into on-ground showroom footfall.", color: "bg-[#0d1b33]/80" }
      ].map((card, i) => (
        <div key={i} className={`${card.color} backdrop-blur-xl p-16 rounded-sm border border-white/10 shadow-2xl animate-scale-in flex flex-col justify-center min-h-[500px]`} style={{ animationDelay: `${(i + 1) * 200}ms` }}>
          <p className="text-teal-400 font-bold mb-4 uppercase tracking-[0.4em] text-sm">{card.subtitle}</p>
          <h3 className="text-5xl font-bold text-white mb-8 tracking-tight">{card.title}</h3>
          <div className="h-px bg-white/20 w-full mb-8"></div>
          <p className="text-slate-300 text-2xl leading-relaxed italic">{card.content}</p>
        </div>
      ))}
    </div>
  </SlideLayout>
);

export const Slide6: React.FC = () => (
  <SlideLayout bgImage="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=1920" className="items-center justify-center text-center">
    <div className="w-full space-y-6 mb-16 animate-fade-up">
      <h2 className="text-8xl font-bold text-white font-display uppercase tracking-tighter">On-Site Production</h2>
      <p className="text-4xl text-slate-300 font-light italic">Authentic Capture, Professional Polish.</p>
    </div>
    
    <div className="grid grid-cols-3 gap-10 w-full max-w-7xl">
      {[
        { img: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&q=80&w=1000", title: "Showroom Setup", desc: "Studio Quality Gear" },
        { img: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=1000", title: "Scripted Shoots", desc: "Narrative Driven" },
        { img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1000", title: "Real Delivery", desc: "Emotion First" }
      ].map((item, i) => (
        <div key={i} className="group relative overflow-hidden rounded-sm aspect-square animate-scale-in shadow-2xl" style={{ animationDelay: `${(i + 1) * 200}ms` }}>
          <img src={item.img} className="w-full h-full object-cover grayscale brightness-50" alt={item.title} />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
          <div className="absolute bottom-12 left-12 text-left">
            <h4 className="text-5xl font-bold text-white mb-2">{item.title}</h4>
            <p className="text-teal-400 text-lg font-bold uppercase tracking-[0.4em]">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </SlideLayout>
);

export const Slide7: React.FC = () => (
  <SlideLayout bgImage="https://images.unsplash.com/photo-1454165833767-027ffea9e778?auto=format&fit=crop&q=80&w=1920" className="items-center justify-center text-center">
    <div className="w-full space-y-6 mb-20 animate-fade-up">
      <h2 className="text-8xl font-bold text-white font-display uppercase tracking-tighter">Monthly Workflow</h2>
      <p className="text-4xl text-slate-300 font-light italic">The Precision Execution Engine</p>
    </div>
    
    <div className="grid grid-cols-5 gap-8 w-full max-w-[1600px]">
      {[
        "Strategy & Content Calendar",
        "Creative Scripting",
        "On-Site Production Days",
        "Post-Production & Approval",
        "Publishing & Analysis"
      ].map((step, i) => (
        <div key={i} className="bg-[#112240]/90 backdrop-blur-xl p-16 rounded-sm border border-teal-500/20 flex flex-col items-center justify-center space-y-12 hover:border-teal-400 transition-all shadow-xl animate-scale-in min-h-[500px]" style={{ animationDelay: `${(i + 1) * 150}ms` }}>
          <div className="text-8xl font-bold text-teal-400 opacity-80">0{i+1}</div>
          <p className="text-white font-bold text-3xl uppercase tracking-wider text-center">{step}</p>
          <div className="w-12 h-1 bg-teal-500/30"></div>
        </div>
      ))}
    </div>
  </SlideLayout>
);

export const Slide8: React.FC = () => (
  <SlideLayout bgImage="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&q=80&w=1920" className="items-center justify-center">
    <div className="w-full space-y-4 text-center mb-10 animate-fade-up">
      <h2 className="text-8xl font-bold text-white font-display uppercase tracking-tighter">Investment Plans</h2>
      
      <p className="text-3xl text-slate-300 font-light italic">Strategic Commitment for Market Leadership</p>
    </div>

    {/* Widened container to prevent vertical overflow */}
    <div className="grid grid-cols-3 gap-8 w-full max-w-[1750px] items-stretch">
      {[
        { 
          tier: "Monthly", 
          price: "9,999", 
          desc: "Flexible Growth", 
          suffix: "Month",
          reels: "4 Reels",
          posts: "10 Posts",
          stories: "20 Stories",
          details: ["Standard Strategy", "On-Site Production", "Basic Optimization"]
        },
        { 
          tier: "Quarterly", 
          price: "25,499", 
          desc: "Best Seller Plan", 
          featured: true, 
          suffix: "Quarter",
          reels: "12 Reels",
          posts: "30 Posts",
          stories: "60 Stories",
          details: ["Advanced Content Pillars", "Scripted Excellence", "Monthly Data Audit"]
        },
        { 
          tier: "Half-Yearly", 
          price: "48,499", 
          desc: "Full Brand Legacy", 
          suffix: "6 Months",
          reels: "24 Reels",
          posts: "60 Posts",
          stories: "120 Stories",
          details: ["Complete Digital Authority", "360° Brand Strategy", "Premium Savings Applied"]
        }
      ].map((p, i) => (
        <div key={i} className={`flex flex-col p-10 rounded-sm shadow-3xl transition-all animate-scale-in border ${p.featured ? 'bg-teal-500 text-slate-950 z-10 border-teal-300 ring-[12px] ring-teal-500/10' : 'bg-black/90 backdrop-blur-3xl border-white/10 text-white'}`} style={{ animationDelay: `${(i + 1) * 200}ms` }}>
          <div className="mb-6 text-center">
            <h3 className={`text-5xl font-black uppercase tracking-tighter ${p.featured ? 'text-slate-950' : 'text-white'}`}>{p.tier}</h3>
            <div className="mt-2">
              <span className={`text-xs uppercase tracking-[0.5em] font-black inline-block rounded-full ${p.featured ? 'bg-teal-500 text-black' : 'text-teal-400 bg-white/5'}`}>
                {p.desc}
              </span>
            </div>
          </div>
          
          <div className="flex-grow flex flex-col gap-6">
            <div className={`p-8 rounded-sm border ${p.featured ? 'bg-black/10 border-black/20' : 'bg-white/5 border-white/5'}`}>
              <div className={`flex justify-between items-center border-b pb-4 mb-6 ${p.featured ? 'border-slate-900/30' : 'border-white/10'}`}>
                <span className={`text-xs uppercase font-bold tracking-[0.4em] ${p.featured ? 'text-slate-950' : 'opacity-60'}`}>Deliverables</span>
                <span className={`text-xs font-mono uppercase ${p.featured ? 'text-slate-950' : 'opacity-60'}`}>Frequency</span>
              </div>
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className={`text-xl font-black uppercase tracking-widest ${p.featured ? 'text-slate-950' : 'opacity-80'}`}>Reels</span>
                  <span className={`text-4xl font-black font-display ${p.featured ? 'text-slate-950' : ''}`}>{p.reels}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className={`text-xl font-black uppercase tracking-widest ${p.featured ? 'text-slate-950' : 'opacity-80'}`}>Posts</span>
                  <span className={`text-4xl font-black font-display ${p.featured ? 'text-slate-950' : ''}`}>{p.posts}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className={`text-xl font-black uppercase tracking-widest ${p.featured ? 'text-slate-950' : 'opacity-80'}`}>Stories</span>
                  <span className={`text-4xl font-black font-display ${p.featured ? 'text-slate-950' : ''}`}>{p.stories}</span>
                </div>
              </div>
            </div>

            <ul className="space-y-4 px-2">
              {p.details.map((detail, idx) => (
                <li key={idx} className="flex gap-4 items-start text-lg font-black leading-tight">
                  <svg className={`w-6 h-6 flex-shrink-0 mt-0.5 ${p.featured ? 'text-slate-950' : 'text-teal-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={5} d="M5 13l4 4L19 7" /></svg>
                  <span className={`uppercase tracking-wider ${p.featured ? 'text-slate-950' : 'opacity-95'}`}>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Pricing Section with reduced vertical padding to prevent bottom overflow */}
          <div className={`pt-12 mt-8 border-t border-current border-dashed ${p.featured ? 'opacity-100 border-slate-900/30' : 'opacity-50 border-white/20'}`}>
            <div className="flex flex-col items-center">
               <div className="flex items-start justify-center leading-none">
                  <span className={`text-2xl font-black mt-2 mr-3 ${p.featured ? 'text-slate-900' : 'text-slate-500'}`}>₹</span>
                  <span className={`text-6xl font-black tracking-tighter leading-none ${p.featured ? 'text-slate-950' : 'text-white'}`}>{p.price}</span>
               </div>
               
               <div className="mt-8">
                 <p className={`text-sm uppercase tracking-[0.8em] font-black text-center whitespace-nowrap ${p.featured ? 'text-slate-950' : 'text-slate-400'}`}>
                    Investment Per {p.suffix}
                 </p>
               </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  </SlideLayout>
);

export const Slide9: React.FC = () => (
  <SlideLayout bgImage="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1920" className="items-center justify-center text-center">
    <div className="w-full space-y-6 mb-20 animate-fade-up">
      <h2 className="text-8xl font-bold text-white font-display uppercase tracking-tighter">Why GKWebTech?</h2>
      <p className="text-4xl text-slate-300 font-light italic">The Maruti Suzuki Digital Advantage.</p>
    </div>
    
    <div className="grid grid-cols-2 gap-10 w-full max-w-6xl">
      {[
        "Automotive industry expertise",
        "Result-driven creative workflows",
        "Transparent monthly reporting",
        "High-end equipment & local team"
      ].map((usp, i) => (
        <div key={i} className="bg-black/60 backdrop-blur-2xl p-12 rounded-sm border border-white/10 flex items-center gap-10 shadow-xl hover:border-teal-400 transition-all min-h-[150px]">
           <div className="w-20 h-20 rounded-full bg-teal-500 text-black flex items-center justify-center shrink-0">
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M5 13l4 4L19 7" /></svg>
           </div>
           <p className="text-4xl text-white font-bold leading-tight uppercase tracking-tight text-left">{usp}</p>
        </div>
      ))}
    </div>

    <div className="w-full max-w-6xl mt-20">
      <div className="bg-teal-500 p-20 rounded-sm text-black animate-scale-in delay-800 shadow-3xl text-center">
          <p className="text-5xl lg:text-6xl font-black italic leading-[1] tracking-tighter uppercase">
            "Your digital partner in building the next chapter of Maruti Suzuki's legacy."
          </p>
      </div>
    </div>
  </SlideLayout>
);

export const Slide10: React.FC = () => (
  <SlideLayout bgImage="https://images.unsplash.com/photo-1542744173-05336fcc7ad4?auto=format&fit=crop&q=80&w=1920" className="items-center justify-center text-center">
    <div className="w-full space-y-24 animate-fade-up max-w-7xl">
      <div className="space-y-6">
        <h2 className="text-9xl font-bold text-white font-display uppercase tracking-tighter">Let's Connect</h2>
        
        <p className="text-4xl text-teal-400 font-bold tracking-[0.3em] uppercase">Start Your Digital Journey Today</p>
      </div>
      
      <div className="grid grid-cols-2 gap-12 w-full">
        <div className="bg-black/80 backdrop-blur-3xl p-20 rounded-sm border border-white/10 space-y-8 shadow-3xl flex flex-col items-center justify-center">
          <p className="text-slate-400 uppercase tracking-widest text-lg font-black opacity-60">Direct Line</p>
          <div className="flex items-center gap-10 text-white">
            <p className="text-6xl font-black tracking-tighter">99719-44676</p>
          </div>
        </div>
        
        <div className="bg-black/80 backdrop-blur-3xl p-20 rounded-sm border border-white/10 space-y-12 shadow-3xl flex flex-col items-center justify-center">
          <div className="space-y-4 text-center">
            <p className="text-slate-400 uppercase tracking-widest text-lg font-black opacity-60">Email</p>
            <a href="mailto:gajkesriwebtech@gmail.com" className="text-3xl font-bold text-teal-400 hover:text-white transition-colors">gajkesriwebtech@gmail.com</a>
          </div>
          <div className="space-y-4 text-center">
            <p className="text-slate-400 uppercase tracking-widest text-lg font-black opacity-60">Website</p>
            <a href="https://gkwebtech.cloud" target="_blank" rel="noopener noreferrer" className="flex items-centerS gap-6 text-6xl font-black text-white hover:text-teal-400 transition-colors tracking-tight">
            
              <span>gkwebtech.cloud</span>
            </a>
          </div>
        </div>
      </div>

      <div className="pt-24 text-slate-500 font-black uppercase tracking-[1.5em] animate-fade-in delay-800 text-lg">
        GKWebTech • Alwar • 2026
      </div>
    </div>
  </SlideLayout>
);