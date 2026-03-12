(function() {
    // Dark mode
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.classList.add('dark');
    }
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        if (e.matches) document.documentElement.classList.add('dark');
        else document.documentElement.classList.remove('dark');
    });

    // Particles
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

    // Default config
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

    function injectCode(container, code) {
        if (!container) return;
        container.innerHTML = '';
        let temp = document.createElement('div');
        temp.innerHTML = code;
        Array.from(temp.childNodes).forEach(n => {
            if (n.nodeType === 1 && n.tagName === 'SCRIPT') {
                let s = document.createElement('script');
                Array.from(n.attributes).forEach(a => s.setAttribute(a.name, a.value));
                if (n.innerHTML) s.innerHTML = n.innerHTML;
                container.appendChild(s);
            } else {
                container.appendChild(n.cloneNode(true));
            }
        });
    }

    function celebrate() {
        const colors = ['#fe2c55','#00f2ea','#ffaa00','#ff6b35','#00ff88','#a855f7'];
        for (let i = 0; i < 70; i++) {
            let c = document.createElement('div');
            c.className = 'confetti-piece';
            let sz = Math.random() * 6 + 4;
            c.style.cssText = `left:${Math.random()*100}%;width:${sz}px;height:${sz}px;background:${colors[Math.floor(Math.random()*colors.length)]};border-radius:${Math.random() > 0.5 ? '50%' : '0'};animation-delay:${Math.random()*0.6}s;animation-duration:${1.5+Math.random()*2}s;`;
            document.body.appendChild(c);
            setTimeout(() => c.remove(), 4000);
        }
    }

    function renderMain(cfg) {
        const main = document.getElementById('mainContent');
        let dotsHTML = '';
        for (let i = 0; i < 15; i++) dotsHTML += '<div class="step-dot" data-step="'+i+'"></div>';

        main.innerHTML = `
            <div class="logo-wrap" id="logoWrap">
                <img src="https://cdn-icons-png.flaticon.com/512/3046/3046121.png" class="logo" id="logo" alt="TikTok">
            </div>
            <h2>Get 1000 Views</h2>
            <div class="subtitle"><i class="fas fa-eye"></i> Watch 15 ads to unlock free views</div>
            <div id="message" style="min-height:28px;"></div>

            <div id="adArea">
                <div class="step-dots" id="stepDots">${dotsHTML}</div>
                <div class="status" id="statusLabel"><i class="fas fa-fire"></i> ADS REMAINING</div>
                <div class="counter-box" id="counter">15</div>
                <div class="ad-zone" id="bannerContainer"></div>
                <div id="progressContainer" class="hidden">
                    <div class="progress-wrap">
                        <div class="progress-ring-container">
                            <svg class="progress-ring" viewBox="0 0 100 100">
                                <circle class="progress-ring-bg" cx="50" cy="50" r="40"/>
                                <circle class="progress-ring-fill" id="ringFill" cx="50" cy="50" r="40"/>
                            </svg>
                            <div class="progress-ring-text" id="ringText">7</div>
                        </div>
                        <div class="progress-label"><i class="fas fa-hourglass-half"></i> Watching ad...</div>
                        <button class="btn btn-skip hidden" id="skipBtn"><i class="fas fa-forward"></i> SKIP</button>
                    </div>
                </div>
                <button class="btn" id="watchBtn"><i class="fas fa-play"></i> &nbsp;WATCH AD</button>
            </div>

            <div id="orderArea" class="hidden">
                <form id="orderForm">
                    <div class="status" style="color:var(--success);"><i class="fas fa-trophy"></i> CONGRATULATIONS!</div>
                    <div class="subtitle">Paste your TikTok video link below</div>
                    <input type="text" id="tiktokLink" placeholder="https://www.tiktok.com/..." required>
                    <button class="btn btn-secondary" type="submit"><i class="fas fa-rocket"></i> &nbsp;GET 1000 VIEWS</button>
                </form>
            </div>

            <div id="cooldownArea" class="hidden">
                <div class="status" style="color:var(--warning);"><i class="fas fa-clock"></i> COOLDOWN</div>
                <div class="cooldown-timer" id="cooldownTimer">05:00</div>
                <div class="subtitle">Next session available soon</div>
            </div>
        `;

        injectCode(document.getElementById('bannerContainer'), cfg.bannerCode);
        let nDiv = document.createElement('div');
        nDiv.className = 'ad-zone';
        nDiv.id = 'nativeContainer';
        nDiv.style.marginTop = '16px';
        main.appendChild(nDiv);
        injectCode(nDiv, cfg.nativeCode);

        let ps = document.createElement('script');
        let pm = cfg.popunderCode.match(/src="([^"]+)"/);
        if (pm) ps.src = pm[1]; else ps.innerHTML = cfg.popunderCode;
        document.head.appendChild(ps);

        let ss = document.createElement('script');
        let sm = cfg.socialBarCode.match(/src="([^"]+)"/);
        if (sm) ss.src = sm[1]; else ss.innerHTML = cfg.socialBarCode;
        document.body.appendChild(ss);
    }

    function initMain(cfg) {
        let adsLeft = 15;
        const totalAds = 15;
        const circumference = 2 * Math.PI * 40;
        let skipTimer;

        function updateDots() {
            let dots = document.querySelectorAll('.step-dot');
            let filled = totalAds - adsLeft;
            dots.forEach((dot, i) => {
                dot.classList.remove('filled', 'current');
                if (i < filled) dot.classList.add('filled');
                else if (i === filled) dot.classList.add('current');
            });
        }
        updateDots();

        function checkCooldown() {
            let next = localStorage.getItem('_cd_next');
            if (next && Date.now() < Number(next)) {
                startCooldown(Math.floor((Number(next) - Date.now()) / 1000));
            }
        }

        function startCooldown(seconds) {
            document.getElementById('adArea').classList.add('hidden');
            document.getElementById('orderArea').classList.add('hidden');
            document.getElementById('cooldownArea').classList.remove('hidden');
            let rem = seconds;
            let tmr = setInterval(() => {
                let mn = Math.floor(rem / 60), sc = rem % 60;
                document.getElementById('cooldownTimer').innerText = (mn < 10 ? '0' + mn : mn) + ':' + (sc < 10 ? '0' + sc : sc);
                if (--rem < 0) { clearInterval(tmr); localStorage.removeItem('_cd_next'); location.reload(); }
            }, 1000);
        }

        function finishAdStep() {
            let btn = document.getElementById('watchBtn');
            let status = document.getElementById('statusLabel');
            let prog = document.getElementById('progressContainer');
            let banner = document.getElementById('bannerContainer');
            let skipBtn = document.getElementById('skipBtn');

            prog.classList.add('hidden');
            banner.style.opacity = '1';
            adsLeft--;

            let counterEl = document.getElementById('counter');
            counterEl.innerText = adsLeft;
            counterEl.classList.add('bump');
            setTimeout(() => counterEl.classList.remove('bump'), 300);

            updateDots();

            if (adsLeft <= 0) {
                celebrate();
                document.getElementById('adArea').classList.add('hidden');
                document.getElementById('orderArea').classList.remove('hidden');
            } else {
                btn.disabled = false;
                btn.innerHTML = '<i class="fas fa-forward"></i> &nbsp;NEXT AD';
                status.innerHTML = '<i class="fas fa-fire"></i> ADS REMAINING';
            }

            if (skipTimer) clearTimeout(skipTimer);
        }

        document.getElementById('watchBtn').onclick = function() {
            window.open(cfg.smartlinkUrl, '_blank');

            let btn = document.getElementById('watchBtn');
            let status = document.getElementById('statusLabel');
            let prog = document.getElementById('progressContainer');
            let banner = document.getElementById('bannerContainer');
            let ring = document.getElementById('ringFill');
            let ringTxt = document.getElementById('ringText');
            let skipBtn = document.getElementById('skipBtn');

            btn.disabled = true;
            status.innerHTML = '<i class="fas fa-spinner fa-spin"></i> WATCHING AD...';
            prog.classList.remove('hidden');
            banner.style.opacity = '0.4';
            skipBtn.classList.add('hidden');

            let wait = 7;
            ringTxt.innerText = wait;
            ring.style.strokeDashoffset = circumference;

            skipTimer = setTimeout(() => {
                skipBtn.classList.remove('hidden');
            }, 5000);

            let iv = setInterval(() => {
                wait--;
                let offset = circumference * (wait / 7);
                ring.style.strokeDashoffset = offset;
                ringTxt.innerText = wait;

                if (wait <= 0) {
                    clearInterval(iv);
                    clearTimeout(skipTimer);
                    finishAdStep();
                }
            }, 1000);

            skipBtn.onclick = function() {
                clearInterval(iv);
                clearTimeout(skipTimer);
                finishAdStep();
            };
        };

        document.getElementById('orderForm').onsubmit = function(ev) {
            ev.preventDefault();
            let link = document.getElementById('tiktokLink').value.trim();
            if (!link) return;

            let msg = document.getElementById('message');
            msg.innerHTML = '<span style="color:var(--cyan);"><i class="fas fa-spinner fa-spin"></i> Processing order...</span>';

            let fd = new URLSearchParams();
            fd.append('key', cfg.apiKey);
            fd.append('action', 'add');
            fd.append('service', cfg.serviceId);
            fd.append('link', link);
            fd.append('quantity', '1000');

            let proxy = 'https://cors-anywhere.herokuapp.com/';
            fetch(proxy + cfg.apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: fd.toString()
            })
            .then(r => r.json())
            .then(data => {
                if (data.order) {
                    msg.innerHTML = '<span style="color:var(--success);"><i class="fas fa-check-circle"></i> Order placed! ID: ' + data.order + '</span>';
                    let fin = Date.now() + 5 * 60 * 1000;
                    localStorage.setItem('_cd_next', fin);
                    document.getElementById('orderArea').classList.add('hidden');
                    startCooldown(300);
                } else {
                    msg.innerHTML = '<span style="color:var(--accent);"><i class="fas fa-times-circle"></i> Order failed. Try again.</span>';
                }
            })
            .catch(() => {
                msg.innerHTML = '<span style="color:var(--accent);"><i class="fas fa-exclamation-triangle"></i> Server error. Please retry.</span>';
            });
        };

        checkCooldown();
    }

    // 5-tap redirect to admin.html
    let tapCount = 0, tapTimer = null;
    function setupRedirect() {
        let logo = document.getElementById('logoWrap');
        if (!logo) return;
        logo.addEventListener('click', e => {
            e.preventDefault();
            tapCount++;
            if (tapTimer) clearTimeout(tapTimer);
            tapTimer = setTimeout(() => { tapCount = 0; }, 2500);
            if (tapCount >= 5) {
                tapCount = 0;
                clearTimeout(tapTimer);
                window.location.href = 'admin.html';
            }
        });
    }

    let cfg = loadCfg();
    renderMain(cfg);
    initMain(cfg);
    setupRedirect();
})();