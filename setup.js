const fs = require('fs');
const path = require('path');

// 1. package.json (Standard)
const packageJsonContent = `{
  "name": "bharadwaj-premium-portfolio",
  "version": "2.0.0",
  "description": "High-End Portfolio for Boragala Bharadwaj",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  },
  "devDependencies": {
    "nodemon": "^3.0.0"
  }
}`;

// 2. server.js (Standard Express Server)
const serverJsContent = `const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(\`Server running at http://localhost:\${PORT}\`);
    console.log('✨ Premium Portfolio Live.');
});
`;

// 3. THE MAGNUM OPUS: index.html
const indexHtmlContent = `<!DOCTYPE html>
<html lang="en" class="scroll-smooth">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Boragala Bharadwaj | Full Stack Automation</title>
    
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;700&family=Syncopate:wght@400;700&display=swap" rel="stylesheet">

    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ['Space Grotesk', 'sans-serif'],
                        display: ['Syncopate', 'sans-serif'],
                    },
                    colors: {
                        void: '#030712',
                        glass: 'rgba(255, 255, 255, 0.03)',
                        border: 'rgba(255, 255, 255, 0.08)',
                        neon: '#2dd4bf', // Teal 400
                        accent: '#818cf8', // Indigo 400
                    },
                    animation: {
                        'float': 'float 6s ease-in-out infinite',
                        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                    },
                    keyframes: {
                        float: {
                            '0%, 100%': { transform: 'translateY(0)' },
                            '50%': { transform: 'translateY(-20px)' },
                        }
                    }
                }
            }
        }
    </script>

    <style>
        /* Base Setup */
        body {
            background-color: #030712;
            color: #e2e8f0;
            overflow-x: hidden;
            cursor: none; /* Custom cursor handling */
        }

        /* Custom Cursor */
        .cursor-dot, .cursor-outline {
            position: fixed;
            top: 0;
            left: 0;
            transform: translate(-50%, -50%);
            border-radius: 50%;
            z-index: 9999;
            pointer-events: none;
        }
        .cursor-dot {
            width: 8px;
            height: 8px;
            background-color: #2dd4bf;
        }
        .cursor-outline {
            width: 40px;
            height: 40px;
            border: 1px solid rgba(45, 212, 191, 0.5);
            transition: width 0.2s, height 0.2s, background-color 0.2s;
        }
        body:hover .cursor-outline {
            width: 60px;
            height: 60px;
            background-color: rgba(45, 212, 191, 0.05);
        }

        /* Scrollbar Hide */
        ::-webkit-scrollbar {
            width: 8px;
        }
        ::-webkit-scrollbar-track {
            background: #030712; 
        }
        ::-webkit-scrollbar-thumb {
            background: #334155; 
            border-radius: 4px;
        }

        /* Spotlight Effect */
        .spotlight-card {
            background: rgba(255, 255, 255, 0.02);
            position: relative;
            overflow: hidden;
            transition: transform 0.3s ease;
        }
        .spotlight-card::before {
            content: '';
            position: absolute;
            background: radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), rgba(255, 255, 255, 0.06), transparent 40%);
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            opacity: 0;
            transition: opacity 0.5s;
            pointer-events: none;
        }
        .spotlight-card:hover::before {
            opacity: 1;
        }

        /* Text Reveal Animation Classes */
        .reveal-text {
            opacity: 0;
            transform: translateY(30px);
            transition: all 1s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal-text.active {
            opacity: 1;
            transform: translateY(0);
        }

        /* Sticky Stacking Logic */
        .stack-section {
            position: sticky;
            top: 0;
            height: 100vh;
            display: flex;
            align-items: center;
            box-shadow: 0 -10px 50px rgba(0,0,0,0.5);
        }
        
        .gradient-text {
            background: linear-gradient(135deg, #fff 0%, #94a3b8 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        
        .neon-text {
            background: linear-gradient(135deg, #2dd4bf 0%, #818cf8 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
    </style>
</head>
<body>

    <div class="cursor-dot"></div>
    <div class="cursor-outline"></div>

    <nav class="fixed top-0 w-full z-50 px-6 py-6 mix-blend-difference">
        <div class="container-fluid flex justify-between items-center">
            <a href="#" class="font-display font-bold text-2xl tracking-widest text-white">BB<span class="text-neon">.</span>DEV</a>
            <div class="hidden md:flex gap-8 text-sm font-bold tracking-widest text-gray-400">
                <a href="#about" class="hover:text-neon transition-colors">01 // PROFILE</a>
                <a href="#work" class="hover:text-neon transition-colors">02 // WORK</a>
                <a href="#lab" class="hover:text-neon transition-colors">03 // LAB</a>
            </div>
        </div>
    </nav>

    <section id="about" class="stack-section bg-void z-10">
        <div class="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
        <div class="container relative">
            <div class="row align-items-center">
                <div class="col-lg-8">
                    <p class="text-neon font-mono mb-4 reveal-text">HELLO, I AM</p>
                    <h1 class="text-6xl md:text-8xl font-bold mb-6 leading-tight reveal-text font-display">
                        BORAGALA<br>
                        <span class="neon-text">BHARADWAJ</span>
                    </h1>
                    <div class="h-px w-24 bg-gray-700 my-8 reveal-text"></div>
                    <p class="text-xl md:text-2xl text-gray-400 max-w-2xl leading-relaxed reveal-text">
                        A results-driven <span class="text-white">IT Professional</span> bridging the gap between 
                        Compliance Management and <span class="text-neon">Full-Stack Automation</span>. 
                        Expert in transforming manual workflows into intelligent digital ecosystems.
                    </p>
                    <div class="mt-10 reveal-text flex gap-4">
                        <a href="#work" class="border border-neon text-neon px-8 py-3 rounded-none font-bold hover:bg-neon hover:text-black transition duration-300">
                            EXPLORE SYSTEM
                        </a>
                        <div class="text-gray-500 font-mono self-center text-sm">
                            <i class="fa-solid fa-location-dot mr-2"></i> Kothagudem, Telangana
                        </div>
                    </div>
                </div>
                <div class="col-lg-4 d-none d-lg-block">
                    <div class="p-6 border border-border bg-glass rounded-lg font-mono text-xs text-gray-400 reveal-text animate-float">
                        <div class="flex gap-2 mb-4">
                            <div class="w-3 h-3 rounded-full bg-red-500"></div>
                            <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                            <div class="w-3 h-3 rounded-full bg-green-500"></div>
                        </div>
                        <p><span class="text-purple-400">const</span> developer = {</p>
                        <p class="pl-4">name: <span class="text-green-400">'Bharadwaj'</span>,</p>
                        <p class="pl-4">role: <span class="text-green-400">'Automation Architect'</span>,</p>
                        <p class="pl-4">skills: [</p>
                        <p class="pl-8"><span class="text-yellow-400">'Node.js'</span>, <span class="text-yellow-400">'Tailwind'</span>,</p>
                        <p class="pl-8"><span class="text-yellow-400">'Google Apps Script'</span>, <span class="text-yellow-400">'AI'</span></p>
                        <p class="pl-4">]</p>
                        <p>};</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="work" class="stack-section bg-slate-950 z-20 border-t border-border">
        <div class="container">
            <div class="row mb-5">
                <div class="col-12">
                    <h2 class="text-4xl md:text-6xl font-display font-bold mb-2 reveal-text">02 // EXPERIENCE</h2>
                </div>
            </div>
            
            <div class="row g-4">
                <div class="col-md-6">
                    <div class="spotlight-card p-8 h-100 border border-border rounded-2xl reveal-text" style="transition-delay: 100ms;">
                        <div class="flex justify-between items-start mb-6">
                            <i class="fa-solid fa-building-shield text-4xl text-neon"></i>
                            <span class="font-mono text-xs border border-gray-700 px-2 py-1 rounded text-gray-400">MAY 2024 - PRESENT</span>
                        </div>
                        <h3 class="text-2xl font-bold mb-1">Sr. Associate | Compliance</h3>
                        <p class="text-accent mb-4">Techno Communications Global Pvt Ltd</p>
                        <ul class="text-gray-400 space-y-3 text-sm">
                            <li class="flex items-start"><span class="text-neon mr-2">➜</span> Automated end-to-end compliance reporting workflows using Google Sheets/Apps Script.</li>
                            <li class="flex items-start"><span class="text-neon mr-2">➜</span> Engineered advanced data models (VLOOKUP, Pivot Tables) ensuring data integrity.</li>
                            <li class="flex items-start"><span class="text-neon mr-2">➜</span> Resolved process bottlenecks by implementing automated digital solutions.</li>
                        </ul>
                    </div>
                </div>

                <div class="col-md-6">
                    <div class="spotlight-card p-8 h-100 border border-border rounded-2xl reveal-text" style="transition-delay: 200ms;">
                        <div class="flex justify-between items-start mb-6">
                            <i class="fa-solid fa-microchip text-4xl text-accent"></i>
                            <span class="font-mono text-xs border border-gray-700 px-2 py-1 rounded text-gray-400">EDUCATION: B.TECH (IT)</span>
                        </div>
                        <h3 class="text-2xl font-bold mb-1">Tech Stack</h3>
                        <p class="text-accent mb-4">The Arsenal</p>
                        
                        <div class="mb-4">
                            <p class="text-xs text-gray-500 font-bold mb-2">BACKEND & AI</p>
                            <div class="flex flex-wrap gap-2">
                                <span class="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">Node.js</span>
                                <span class="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">Express.js</span>
                                <span class="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">GPT-4 Prompt Design</span>
                            </div>
                        </div>
                        
                        <div>
                            <p class="text-xs text-gray-500 font-bold mb-2">FRONTEND & TOOLS</p>
                            <div class="flex flex-wrap gap-2">
                                <span class="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">Tailwind CSS</span>
                                <span class="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">HTML5 Canvas</span>
                                <span class="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm">Google Apps Script</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="lab" class="stack-section bg-slate-900 z-30 border-t border-border">
        <div class="container">
            <div class="row align-items-center">
                <div class="col-lg-6 order-2 order-lg-1">
                    <div class="reveal-text">
                        <h2 class="text-4xl md:text-6xl font-display font-bold mb-4">03 // THE LAB</h2>
                        <h3 class="text-2xl text-neon mb-6">Automated Daily Reporting Hub</h3>
                        <p class="text-gray-400 text-lg mb-6 leading-relaxed">
                            A responsive full-stack application developed to automate drafting of reports for 25+ markets. 
                            This tool eliminated critical recipient errors and slashed manual composition time by <span class="text-white font-bold">90%</span>.
                        </p>
                        
                        <div class="grid grid-cols-2 gap-4 mb-8">
                            <div class="border-l-2 border-neon pl-4">
                                <h4 class="text-white font-bold">Dynamic Logic</h4>
                                <p class="text-xs text-gray-500">Complex hierarchy rules for District Managers handled via JS.</p>
                            </div>
                            <div class="border-l-2 border-accent pl-4">
                                <h4 class="text-white font-bold">Canvas API</h4>
                                <p class="text-xs text-gray-500">Interactive background and high-fidelity UI rendering.</p>
                            </div>
                        </div>

                        <a href="https://techno-multimailer.vercel.app/" target="_blank" class="inline-flex items-center gap-2 bg-white text-black px-6 py-3 font-bold hover:bg-neon transition duration-300">
                            LAUNCH PROJECT <i class="fa-solid fa-arrow-right -rotate-45"></i>
                        </a>
                    </div>
                </div>
                <div class="col-lg-6 order-1 order-lg-2 mb-5 mb-lg-0">
                    <div class="relative reveal-text">
                        <div class="absolute inset-0 bg-neon blur-[100px] opacity-20"></div>
                        <div class="relative bg-black/40 backdrop-blur-xl border border-gray-700 rounded-xl p-2 transform rotate-2 hover:rotate-0 transition duration-500">
                            <div class="bg-gray-900 rounded-lg overflow-hidden h-64 md:h-80 flex items-center justify-center border border-gray-800">
                                <div class="text-center">
                                    <i class="fa-solid fa-envelope-open-text text-6xl text-gray-700 mb-4"></i>
                                    <p class="font-mono text-neon text-sm">Initializing Mailer Protocol...</p>
                                    <div class="mt-2 w-32 h-1 bg-gray-800 mx-auto rounded overflow-hidden">
                                        <div class="h-full bg-neon animate-pulse"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section class="stack-section bg-black z-40 border-t border-border">
        <div class="container text-center">
            <p class="text-gray-500 font-mono mb-4 reveal-text">READY TO COLLABORATE?</p>
            <h2 class="text-5xl md:text-8xl font-display font-bold mb-12 text-white reveal-text">
                LET'S BUILD<br>
                <span class="text-transparent bg-clip-text bg-gradient-to-r from-neon to-accent">THE FUTURE</span>
            </h2>
            
            <div class="flex flex-col md:flex-row justify-center gap-6 reveal-text">
                <a href="mailto:bharadwaj233@gmail.com" class="group relative px-8 py-4 bg-gray-900 overflow-hidden border border-gray-800 hover:border-neon transition-colors duration-300">
                    <span class="relative z-10 text-white group-hover:text-neon font-bold text-xl">
                        <i class="fa-solid fa-envelope mr-2"></i> bharadwaj233@gmail.com
                    </span>
                    <div class="absolute inset-0 bg-gray-800 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                </a>
                
                <a href="tel:+919705033941" class="group relative px-8 py-4 bg-gray-900 overflow-hidden border border-gray-800 hover:border-neon transition-colors duration-300">
                    <span class="relative z-10 text-white group-hover:text-neon font-bold text-xl">
                        <i class="fa-solid fa-phone mr-2"></i> +91-9705033941
                    </span>
                    <div class="absolute inset-0 bg-gray-800 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                </a>
            </div>

            <footer class="absolute bottom-6 w-full left-0 text-center text-gray-600 text-xs font-mono">
                <p>DESIGNED & ENGINEERED BY BHARADWAJ © 2025</p>
            </footer>
        </div>
    </section>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    
    <script>
        // 1. Custom Cursor Logic
        const cursorDot = document.querySelector('.cursor-dot');
        const cursorOutline = document.querySelector('.cursor-outline');

        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            // Dot follows instantly
            cursorDot.style.left = \`\${posX}px\`;
            cursorDot.style.top = \`\${posY}px\`;

            // Outline follows with delay (creates fluid feel)
            cursorOutline.animate({
                left: \`\${posX}px\`,
                top: \`\${posY}px\`
            }, { duration: 500, fill: "forwards" });
        });

        // 2. Spotlight Effect on Cards
        document.querySelectorAll('.spotlight-card').forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', \`\${x}px\`);
                card.style.setProperty('--mouse-y', \`\${y}px\`);
            });
        });

        // 3. Intersection Observer for Text Reveals
        const observerOptions = {
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, observerOptions);

        document.querySelectorAll('.reveal-text').forEach(el => observer.observe(el));
    </script>
</body>
</html>`;

function setupProject() {
    try {
        const publicDir = path.join(__dirname, 'public');
        if (!fs.existsSync(publicDir)) {
            fs.mkdirSync(publicDir);
        }

        fs.writeFileSync(path.join(__dirname, 'package.json'), packageJsonContent);
        fs.writeFileSync(path.join(__dirname, 'server.js'), serverJsContent);
        fs.writeFileSync(path.join(__dirname, 'public', 'index.html'), indexHtmlContent);

        console.log('\\n🚀 PREMIUM PORTFOLIO INSTALLED.');
        console.log('Run "npm start" to view.');

    } catch (error) {
        console.error('Error:', error);
    }
}

setupProject();