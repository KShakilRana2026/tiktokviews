(function() {
    // Dark mode
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('dark');
    }
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        if (e.matches) document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
    });

    // Particles (same as main)
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    function resizeCanvas() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
    resizeCanvas(); window.addEventListener('resize', resizeCanvas);

    let particles = [];
    for (let i = 0; i < 30; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            s: Math.random() * 2 + 0.5,
            dx: (Math.random() - 0.5) * 0.3,
            dy: (Math.random() - 0.5) * 0.3,
            o: Math.random() * 0.3 + 0.1
        });
    }

    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const dark = document.documentElement.classList.contains('dark');
        const c1 = dark ? [254,44,85] : [200,30,70];
        particles.forEach(p => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.s, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${c1[0]},${c1[1]},${c1[2]},${p.o})`;
            ctx.fill();
            p.x += p.dx;
            p.y += p.dy;
            if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
        });
        requestAnimationFrame(drawParticles);
    }
    drawParticles();

    const DEFAULTS = {
        apiUrl: 'https://smmnea.com/api/v2',
        apiKey: '9d16ee93e1741d3c36f37e9bf39e0ec7',
        serviceId: '12393',
        popunderCode: '<script src="https://pl28897377.effectivegatecpm.com/4b/5c/9e/4b5c9ebbfae3464fe45ec65ce4faf003.js"><\/script>',
        smartlinkUrl: 'https://www.effectivegatecpm.com/f02xsmtm?key=07f011e71822d429a171896ce8327cc3',
        nativeCode: '<script async="async" data-cfasync="false" src="https://pl28897392.effectivegatecpm.com/2c29ce20e19c4dee9a98b79d38798e89/invoke.js"><\/script>\n<div id="container-2c29ce20e19c4dee9a98b79d38798e89"></div>',
        socialBarCode: '<script src="https://pl28897396.effectivegatecpm.com/96/a0/26/96a02624e43ace5b0d92e0dce28bda42.js"><\/script>',
        bannerCode: '<script>\n  atOptions = {\n    \'key\' : \'b940748ed9abb5e67bfaebb7990a76f3\',\n    \'format\' : \'iframe\',\n    \'height\' : 90,\n    \'width\' : 728,\n    \'params\' : {}\n  };\n<\/script>\n<script src="https://www.highperformanceformat.com/b940748ed9abb5e67bfaebb7990a76f3/invoke.js"><\/script>'
    };

    function loadCfg() {
        let s = {};
        for (let k in DEFAULTS) {
            let v = localStorage.getItem('_c_' + k);
            s[k] = v !== null ? v : DEFAULTS[k];
        }
        return s;
    }
    function saveCfg(s) {
        for (let k in s) localStorage.setItem('_c_' + k, s[k]);
    }

    // Password protection
    const correctPassword = 'XRPANEL';
    const loginDiv = document.getElementById('adminLogin');
    const panelDiv = document.getElementById('adminPanel');
    const errorDiv = document.getElementById('adminError');

    document.getElementById('adminLoginBtn').addEventListener('click', function() {
        const pwd = document.getElementById('adminPassword').value;
        if (pwd === correctPassword) {
            loginDiv.classList.add('hidden');
            panelDiv.classList.remove('hidden');
            loadConfigToForm();
        } else {
            errorDiv.innerHTML = '<i class="fas fa-times"></i> Access denied';
            document.getElementById('adminPassword').value = '';
        }
    });

    function loadConfigToForm() {
        let cfg = loadCfg();
        document.getElementById('cfgA').value = cfg.apiUrl;
        document.getElementById('cfgB').value = cfg.apiKey;
        document.getElementById('cfgC').value = cfg.serviceId;
        document.getElementById('cfgD').value = cfg.popunderCode;
        document.getElementById('cfgE').value = cfg.smartlinkUrl;
        document.getElementById('cfgF').value = cfg.nativeCode;
        document.getElementById('cfgG').value = cfg.socialBarCode;
        document.getElementById('cfgH').value = cfg.bannerCode;
    }

    document.getElementById('cfgSave').addEventListener('click', function() {
        saveCfg({
            apiUrl: document.getElementById('cfgA').value,
            apiKey: document.getElementById('cfgB').value,
            serviceId: document.getElementById('cfgC').value,
            popunderCode: document.getElementById('cfgD').value,
            smartlinkUrl: document.getElementById('cfgE').value,
            nativeCode: document.getElementById('cfgF').value,
            socialBarCode: document.getElementById('cfgG').value,
            bannerCode: document.getElementById('cfgH').value
        });
        alert('Settings saved!');
    });

    document.getElementById('cfgReset').addEventListener('click', function() {
        if (confirm('Reset to default settings?')) {
            for (let k in DEFAULTS) localStorage.removeItem('_c_' + k);
            loadConfigToForm();
        }
    });

    // Enter key in password field
    document.getElementById('adminPassword').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            document.getElementById('adminLoginBtn').click();
        }
    });
})();