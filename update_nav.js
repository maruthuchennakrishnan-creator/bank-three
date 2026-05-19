const fs = require('fs');
const files = ['accounts.html', 'cards.html', 'loans.html', 'services.html', 'support.html', 'bank.html'];

const indexHtml = fs.readFileSync('index.html', 'utf8');

// Extract the exact <nav> block
const navRegex = /<nav id="navbar">[\s\S]*?<\/nav>/;
const indexNavMatch = indexHtml.match(navRegex);
const indexNav = indexNavMatch ? indexNavMatch[0] : '';

if (!indexNav) {
    console.log("Could not find nav in index.html");
    process.exit(1);
}

// Extract the CSS for buttons and logos
const cssToAdd = `
        .nav-logo-img { width: 150px; height: 60px; object-fit: contain; object-position: left center; margin: 0; }
        .nav-buttons { display: flex; align-items: center; gap: 1rem; }
        .mobile-nav-buttons { display: none; width: 100%; }
        .btn {
            padding: 0.8rem 1.5rem;
            border-radius: 50px;
            text-decoration: none;
            font-weight: 600;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            overflow: hidden;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            min-height: 44px;
            min-width: 44px;
            touch-action: manipulation;
            -webkit-tap-highlight-color: transparent;
            font-size: 1rem;
        }
        
        .btn::after {
            content: "";
            background: rgba(255, 255, 255, 0.3);
            display: block;
            position: absolute;
            border-radius: 50%;
            padding-top: 240%;
            padding-left: 240%;
            margin-top: -120%;
            margin-left: -120%;
            opacity: 0;
            transition: all 0.8s;
        }
        .btn:active::after {
            padding: 0;
            margin: 0;
            opacity: 1;
            transition: 0s;
        }

        .btn-outline { border: 2px solid var(--primary-color); color: var(--primary-color); }
        .btn-outline:hover { background: var(--primary-color); color: #fff; transform: translateY(-3px); box-shadow: 0 10px 20px rgba(59, 130, 246, 0.3); }
        .btn-primary { background: var(--primary-color); color: #fff; border: 2px solid var(--primary-color); box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4); }
        .btn-primary:hover { background: #2563eb; border-color: #2563eb; transform: translateY(-3px); box-shadow: 0 10px 25px rgba(59, 130, 246, 0.6); }
`;

const mediaQueryCssToAdd = `
            .nav-buttons { display: none; }
            .mobile-nav-buttons { 
                display: flex; 
                flex-direction: column;
                margin-top: 2rem;
                width: 100%;
                border-top: 1px solid rgba(255,255,255,0.1);
                padding-top: 2rem;
                gap: 1rem;
            }
            .mobile-nav-buttons .btn {
                width: 100%;
                margin: 0 !important;
                padding: 1rem 1.5rem !important;
                text-align: center;
            }
`;

for (let file of files) {
    if (fs.existsSync(file)) {
        let content = fs.readFileSync(file, 'utf8');
        
        // replace nav
        content = content.replace(/<nav[\s\S]*?<\/nav>/, indexNav);
        
        // insert CSS
        if (!content.includes('.nav-logo-img')) {
            content = content.replace('</style>', cssToAdd + '\n    </style>');
        }
        
        // insert media query CSS
        if (!content.includes('.mobile-nav-buttons {')) {
            const mediaQueryMatch = content.match(/@media\s*\(max-width:\s*900px\)\s*\{/);
            if (mediaQueryMatch) {
                content = content.replace(/(@media\s*\(max-width:\s*900px\)\s*\{)/, '$1\n' + mediaQueryCssToAdd);
            }
        }
        
        fs.writeFileSync(file, content);
        console.log("Updated " + file);
    }
}
