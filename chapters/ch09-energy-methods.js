window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch09',
    number: 9,
    title: 'Energy Methods & Uniqueness',
    subtitle: 'Proving uniqueness without finding the solution',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why Energy Methods?</h2>

<div class="env-block intuition">
    <div class="env-title">The Central Question</div>
    <div class="env-body">
        <p>Suppose we have a PDE with initial and boundary conditions, and we find a solution. How do we know it is the <em>only</em> solution? Do we need to find every possible solution and check? That would be hopeless for most equations.</p>
        <p>Energy methods provide a remarkably elegant alternative: we prove uniqueness <strong>without ever finding a solution</strong>. The idea comes straight from physics, where a vibrating string or a cooling rod carries a well-defined energy, and the laws of physics constrain how that energy evolves.</p>
    </div>
</div>

<p>Throughout this course we have encountered several PDEs and their solutions:</p>
<ul>
    <li>The <strong>heat equation</strong> \\(u_t = c^2 u_{xx}\\) on a finite rod, solved by Fourier series (Chapters 3-4) and on \\(\\mathbb{R}\\) via the heat kernel (Chapter 5).</li>
    <li>The <strong>wave equation</strong> \\(u_{tt} = c^2 u_{xx}\\), solved by d'Alembert's formula (Chapter 7) and standing waves on a finite string (Chapter 8).</li>
</ul>

<p>In each case, we used specific solution techniques (separation of variables, integral transforms, explicit formulas). But a natural question arises: <em>could there be other solutions we missed?</em></p>

<h3>The Strategy of Energy Methods</h3>

<p>The approach is beautifully simple:</p>
<ol>
    <li>Define an <strong>energy functional</strong> \\(E(t) \\geq 0\\) that measures the "total activity" of a solution.</li>
    <li>Show that \\(E(t)\\) is <strong>non-increasing</strong> (or constant) in time.</li>
    <li>If two solutions \\(u_1, u_2\\) both satisfy the same PDE with the same data, their difference \\(w = u_1 - u_2\\) satisfies the <em>homogeneous</em> PDE with <em>zero</em> data, so \\(E_w(0) = 0\\).</li>
    <li>Since \\(E_w(t) \\geq 0\\) and \\(E_w(t) \\leq E_w(0) = 0\\), we conclude \\(E_w(t) = 0\\) for all \\(t\\), forcing \\(w \\equiv 0\\), i.e., \\(u_1 = u_2\\).</li>
</ol>

<p>This argument is powerful because it is <strong>purely qualitative</strong>: we never compute the solution itself. It works in any number of dimensions, for variable coefficients, and on complicated domains where explicit formulas are unavailable.</p>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>Energy methods trace back to the work of Bernhard Riemann (1860) and later Sergei Sobolev (1930s). The idea of using integral quantities to study PDEs without solving them became a cornerstone of modern PDE theory, especially after the development of functional analysis in the 20th century.</p>
    </div>
</div>

<h3>Physical Motivation</h3>

<p>The name "energy" is not accidental. For the wave equation describing a vibrating string with displacement \\(u(x,t)\\):</p>
<ul>
    <li>\\(\\frac{1}{2} u_t^2\\) is the <strong>kinetic energy density</strong> (the string has velocity \\(u_t\\)).</li>
    <li>\\(\\frac{1}{2} c^2 u_x^2\\) is the <strong>potential energy density</strong> (the string stores elastic energy when stretched).</li>
</ul>

<p>The total energy \\(E(t) = \\frac{1}{2} \\int_0^L \\bigl(u_t^2 + c^2 u_x^2\\bigr)\\,dx\\) is conserved for the wave equation: a vibrating string in a vacuum never gains or loses energy. For the heat equation, the analogous quantity \\(\\frac{1}{2}\\int u^2\\,dx\\) is non-increasing: heat always dissipates.</p>

<p>These physical facts become mathematical theorems that yield uniqueness as a corollary.</p>
`,
            visualizations: [],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Energy Functional
        // ================================================================
        {
            id: 'sec-energy',
            title: 'Energy Functional',
            content: `
<h2>The Energy Functional</h2>

<div class="env-block definition">
    <div class="env-title">Definition 9.1 (Energy of the Wave Equation)</div>
    <div class="env-body">
        <p>For a solution \\(u(x,t)\\) of the wave equation \\(u_{tt} = c^2 u_{xx}\\) on the interval \\([0, L]\\), we define the <strong>energy functional</strong>:</p>
        \\[E(t) = \\frac{1}{2} \\int_0^L \\bigl(u_t^2 + c^2 u_x^2\\bigr)\\,dx.\\]
        <p>The two terms represent:</p>
        <ul>
            <li><strong>Kinetic energy:</strong> \\(\\displaystyle\\text{KE}(t) = \\frac{1}{2}\\int_0^L u_t^2\\,dx\\)</li>
            <li><strong>Potential energy:</strong> \\(\\displaystyle\\text{PE}(t) = \\frac{1}{2}\\int_0^L c^2 u_x^2\\,dx\\)</li>
        </ul>
    </div>
</div>

<p>Both terms are non-negative, so \\(E(t) \\geq 0\\) always. Moreover, \\(E(t) = 0\\) if and only if \\(u_t \\equiv 0\\) and \\(u_x \\equiv 0\\) on \\([0,L]\\), which (for functions vanishing at the endpoints) means \\(u \\equiv 0\\).</p>

<div class="env-block intuition">
    <div class="env-title">Why This Definition?</div>
    <div class="env-body">
        <p>Think of a guitar string. When you pluck it, you give it potential energy (the string is displaced from equilibrium). As it vibrates, potential energy converts to kinetic energy and back. The total remains constant because no energy enters or leaves the system. This exchange between KE and PE is exactly what the visualization below shows.</p>
    </div>
</div>

<h3>Energy for the Heat Equation</h3>

<div class="env-block definition">
    <div class="env-title">Definition 9.2 (Energy of the Heat Equation)</div>
    <div class="env-body">
        <p>For a solution \\(u(x,t)\\) of the heat equation \\(u_t = c^2 u_{xx}\\) on \\([0,L]\\), we define:</p>
        \\[E(t) = \\frac{1}{2}\\int_0^L u(x,t)^2\\,dx.\\]
        <p>This is sometimes called the \\(L^2\\)-energy or the "thermal energy" of the temperature distribution.</p>
    </div>
</div>

<p>Again, \\(E(t) \\geq 0\\), and \\(E(t) = 0\\) implies \\(u(\\cdot, t) \\equiv 0\\).</p>

<div class="env-block remark">
    <div class="env-title">A Unifying Perspective</div>
    <div class="env-body">
        <p>Both definitions share a common structure: define a non-negative integral quantity and study how it evolves. For hyperbolic equations (wave), the energy involves first derivatives in both \\(t\\) and \\(x\\). For parabolic equations (heat), the energy involves the solution itself. This distinction reflects the different orders of these equations in time.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-wave-energy"></div>
`,
            visualizations: [
                {
                    id: 'viz-wave-energy',
                    title: 'Wave Equation: KE + PE = Constant',
                    description: 'An animated vibrating string showing the displacement u(x,t) alongside a plot of kinetic energy, potential energy, and total energy. Watch how KE and PE oscillate but their sum stays constant.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 580, height: 420,
                            originX: 0, originY: 0, scale: 1
                        });

                        var c = 1.0;
                        var L = Math.PI;
                        var nModes = 3;
                        var speed = 1.0;
                        var tNow = 0;
                        var running = true;

                        VizEngine.createSlider(controls, 'Modes', 1, 6, nModes, 1, function(v) {
                            nModes = Math.round(v);
                        });
                        VizEngine.createSlider(controls, 'Speed', 0.1, 3.0, speed, 0.1, function(v) {
                            speed = v;
                        });
                        VizEngine.createButton(controls, 'Pause/Play', function() {
                            running = !running;
                        });

                        // Initial coefficients for first nModes modes
                        function getCoeffs() {
                            var a = [];
                            for (var n = 1; n <= 6; n++) {
                                a.push(n <= nModes ? 1.0 / n : 0);
                            }
                            return a;
                        }

                        function uVal(x, t) {
                            var a = getCoeffs();
                            var s = 0;
                            for (var n = 0; n < a.length; n++) {
                                var k = n + 1;
                                s += a[n] * Math.sin(k * x) * Math.cos(k * c * t);
                            }
                            return s;
                        }

                        function utVal(x, t) {
                            var a = getCoeffs();
                            var s = 0;
                            for (var n = 0; n < a.length; n++) {
                                var k = n + 1;
                                s += a[n] * Math.sin(k * x) * (-k * c) * Math.sin(k * c * t);
                            }
                            return s;
                        }

                        function uxVal(x, t) {
                            var a = getCoeffs();
                            var s = 0;
                            for (var n = 0; n < a.length; n++) {
                                var k = n + 1;
                                s += a[n] * k * Math.cos(k * x) * Math.cos(k * c * t);
                            }
                            return s;
                        }

                        function computeEnergies(t) {
                            var ke = 0, pe = 0;
                            var N = 200;
                            var dx = L / N;
                            for (var i = 0; i <= N; i++) {
                                var x = i * dx;
                                var ut = utVal(x, t);
                                var ux = uxVal(x, t);
                                var w = (i === 0 || i === N) ? 0.5 : 1.0;
                                ke += 0.5 * ut * ut * dx * w;
                                pe += 0.5 * c * c * ux * ux * dx * w;
                            }
                            return { ke: ke, pe: pe, total: ke + pe };
                        }

                        var lastTime = null;
                        viz.animate(function(timestamp) {
                            if (lastTime === null) lastTime = timestamp;
                            var dt = (timestamp - lastTime) / 1000;
                            lastTime = timestamp;
                            if (running) tNow += dt * speed;

                            viz.clear();
                            var ctx = viz.ctx;

                            // --- Top panel: wave ---
                            var topH = 180;
                            var topMid = topH / 2 + 20;
                            var waveScale = topH * 0.35;
                            var waveL = 50, waveR = viz.width - 30;
                            var waveW = waveR - waveL;

                            viz.screenText('Vibrating String u(x,t)', viz.width / 2, 14, viz.colors.white, 13);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(waveL, topMid); ctx.lineTo(waveR, topMid); ctx.stroke();

                            // String
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = (i / 200) * L;
                                var sx = waveL + (x / L) * waveW;
                                var sy = topMid - uVal(x, tNow) * waveScale;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Endpoint labels
                            viz.screenText('0', waveL, topMid + 16, viz.colors.text, 10);
                            viz.screenText('L', waveR, topMid + 16, viz.colors.text, 10);

                            // --- Bottom panel: energy ---
                            var botTop = topH + 40;
                            var botH = viz.height - botTop - 20;
                            var barL = 50, barR = viz.width - 30;
                            var barW = barR - barL;

                            viz.screenText('Energy vs Time', viz.width / 2, botTop - 6, viz.colors.white, 13);

                            // Compute energy at many past times for a trail
                            var eNow = computeEnergies(tNow);
                            var maxE = eNow.total * 1.3;
                            if (maxE < 0.1) maxE = 1;
                            var barScale = botH * 0.85;

                            // Draw energy bars
                            var bw = 60;
                            var gap = 40;
                            var barCenters = [
                                barL + barW * 0.25,
                                barL + barW * 0.50,
                                barL + barW * 0.75
                            ];
                            var eVals = [eNow.ke, eNow.pe, eNow.total];
                            var eLabels = ['KE', 'PE', 'E = KE+PE'];
                            var eColors = [viz.colors.orange, viz.colors.teal, viz.colors.blue];

                            // axis
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            var barBot = botTop + botH;
                            ctx.beginPath(); ctx.moveTo(barL, barBot); ctx.lineTo(barR, barBot); ctx.stroke();

                            for (var j = 0; j < 3; j++) {
                                var h = (eVals[j] / maxE) * barScale;
                                ctx.fillStyle = eColors[j] + 'aa';
                                ctx.fillRect(barCenters[j] - bw / 2, barBot - h, bw, h);
                                ctx.strokeStyle = eColors[j]; ctx.lineWidth = 1.5;
                                ctx.strokeRect(barCenters[j] - bw / 2, barBot - h, bw, h);

                                // Value
                                viz.screenText(eVals[j].toFixed(3), barCenters[j], barBot - h - 10, eColors[j], 11);
                                // Label
                                viz.screenText(eLabels[j], barCenters[j], barBot + 14, eColors[j], 11);
                            }

                            // Time display
                            viz.screenText('t = ' + tNow.toFixed(2), viz.width - 60, 14, viz.colors.text, 11);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the standing wave \\(u(x,t) = \\sin(nx)\\cos(nct)\\) on \\([0,\\pi]\\), compute \\(\\text{KE}(t)\\) and \\(\\text{PE}(t)\\) explicitly and verify that \\(E(t)\\) is constant.',
                    hint: 'Use the identities \\(\\int_0^\\pi \\sin^2(nx)\\,dx = \\pi/2\\) and \\(\\int_0^\\pi \\cos^2(nx)\\,dx = \\pi/2\\).',
                    solution: '\\(u_t = -nc\\sin(nx)\\sin(nct)\\), so \\(\\text{KE}(t) = \\frac{1}{2}\\int_0^\\pi n^2c^2\\sin^2(nx)\\sin^2(nct)\\,dx = \\frac{n^2c^2\\pi}{4}\\sin^2(nct)\\). Similarly \\(u_x = n\\cos(nx)\\cos(nct)\\), so \\(\\text{PE}(t) = \\frac{n^2c^2\\pi}{4}\\cos^2(nct)\\). Then \\(E(t) = \\frac{n^2c^2\\pi}{4}[\\sin^2(nct) + \\cos^2(nct)] = \\frac{n^2c^2\\pi}{4}\\), a constant.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Energy Conservation
        // ================================================================
        {
            id: 'sec-conservation',
            title: 'Energy Conservation',
            content: `
<h2>Energy Conservation and Dissipation</h2>

<p>We now prove the two fundamental energy identities: conservation for the wave equation, and dissipation for the heat equation.</p>

<h3>Wave Equation: \\(dE/dt = 0\\)</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.1 (Energy Conservation for the Wave Equation)</div>
    <div class="env-body">
        <p>Let \\(u(x,t)\\) be a \\(C^2\\) solution of \\(u_{tt} = c^2 u_{xx}\\) on \\([0,L] \\times [0,\\infty)\\) with homogeneous Dirichlet boundary conditions \\(u(0,t) = u(L,t) = 0\\). Then</p>
        \\[\\frac{dE}{dt} = 0, \\quad \\text{i.e., } E(t) = E(0) \\text{ for all } t \\geq 0.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Differentiate under the integral:</p>
        \\[\\frac{dE}{dt} = \\int_0^L \\bigl(u_t u_{tt} + c^2 u_x u_{xt}\\bigr)\\,dx.\\]
        <p>Since \\(u_{tt} = c^2 u_{xx}\\), the first term becomes \\(c^2 u_t u_{xx}\\). Integrating the second term by parts:</p>
        \\[\\int_0^L c^2 u_x u_{xt}\\,dx = \\bigl[c^2 u_x u_t\\bigr]_0^L - \\int_0^L c^2 u_{xx} u_t\\,dx.\\]
        <p>The boundary term vanishes because \\(u(0,t) = u(L,t) = 0\\) implies \\(u_t(0,t) = u_t(L,t) = 0\\). Therefore:</p>
        \\[\\frac{dE}{dt} = \\int_0^L c^2 u_t u_{xx}\\,dx - \\int_0^L c^2 u_{xx} u_t\\,dx = 0.\\]
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block remark">
    <div class="env-title">The Role of Boundary Conditions</div>
    <div class="env-body">
        <p>The proof crucially uses that the boundary term \\([c^2 u_x u_t]_0^L\\) vanishes. This is automatic for Dirichlet conditions (\\(u = 0\\) at endpoints), and also for Neumann conditions (\\(u_x = 0\\) at endpoints). If energy could flow through the boundary (e.g., forced boundary conditions), conservation would fail.</p>
    </div>
</div>

<h3>Heat Equation: \\(dE/dt \\leq 0\\)</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.2 (Energy Dissipation for the Heat Equation)</div>
    <div class="env-body">
        <p>Let \\(u(x,t)\\) be a \\(C^2\\) solution of \\(u_t = c^2 u_{xx}\\) on \\([0,L] \\times [0,\\infty)\\) with homogeneous Dirichlet boundary conditions. Then</p>
        \\[\\frac{dE}{dt} = -c^2 \\int_0^L u_x^2\\,dx \\leq 0.\\]
        <p>In particular, \\(E(t) \\leq E(0)\\) for all \\(t \\geq 0\\), with equality only if \\(u \\equiv 0\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Differentiate:</p>
        \\[\\frac{dE}{dt} = \\int_0^L u \\cdot u_t\\,dx = \\int_0^L u \\cdot c^2 u_{xx}\\,dx.\\]
        <p>Integrating by parts:</p>
        \\[= \\bigl[c^2 u \\cdot u_x\\bigr]_0^L - c^2\\int_0^L u_x^2\\,dx = -c^2\\int_0^L u_x^2\\,dx \\leq 0.\\]
        <p>The boundary term vanishes because \\(u(0,t) = u(L,t) = 0\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block intuition">
    <div class="env-title">Physical Interpretation</div>
    <div class="env-body">
        <p>The quantity \\(-c^2\\int u_x^2\\,dx\\) is always non-positive. The steeper the temperature gradient \\(u_x\\), the faster energy dissipates. Heat flows from hot to cold, smoothing out the temperature profile and reducing the overall "energy." Only when \\(u \\equiv 0\\) (uniform zero temperature) does dissipation stop.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-heat-energy"></div>
`,
            visualizations: [
                {
                    id: 'viz-heat-energy',
                    title: 'Heat Equation: Energy Dissipation',
                    description: 'Watch a temperature distribution evolve under the heat equation. The energy E(t) = (1/2) integral of u^2 monotonically decreases as heat diffuses.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 580, height: 420,
                            originX: 0, originY: 0, scale: 1
                        });

                        var c2 = 0.5;
                        var L = Math.PI;
                        var nModes = 3;
                        var speed = 1.0;
                        var tNow = 0;
                        var running = true;

                        VizEngine.createSlider(controls, 'Modes', 1, 6, nModes, 1, function(v) {
                            nModes = Math.round(v); tNow = 0;
                        });
                        VizEngine.createSlider(controls, 'Diffusivity', 0.1, 2.0, c2, 0.1, function(v) {
                            c2 = v; tNow = 0;
                        });
                        VizEngine.createButton(controls, 'Reset', function() { tNow = 0; });
                        VizEngine.createButton(controls, 'Pause/Play', function() { running = !running; });

                        function uVal(x, t) {
                            var s = 0;
                            for (var n = 1; n <= nModes; n++) {
                                s += (1.0 / n) * Math.sin(n * x) * Math.exp(-c2 * n * n * t);
                            }
                            return s;
                        }

                        function computeEnergy(t) {
                            var e = 0;
                            var N = 200;
                            var dx = L / N;
                            for (var i = 0; i <= N; i++) {
                                var x = i * dx;
                                var u = uVal(x, t);
                                var w = (i === 0 || i === N) ? 0.5 : 1.0;
                                e += 0.5 * u * u * dx * w;
                            }
                            return e;
                        }

                        var energyHistory = [];
                        var maxHistLen = 300;

                        var lastTime = null;
                        viz.animate(function(timestamp) {
                            if (lastTime === null) lastTime = timestamp;
                            var dt = (timestamp - lastTime) / 1000;
                            lastTime = timestamp;
                            if (running) tNow += dt * speed;

                            viz.clear();
                            var ctx = viz.ctx;

                            // --- Top: temperature profile ---
                            var topH = 180;
                            var topMid = topH / 2 + 20;
                            var uScale = topH * 0.38;
                            var pL = 50, pR = viz.width - 30, pW = pR - pL;

                            viz.screenText('Temperature u(x,t)', viz.width / 2, 14, viz.colors.white, 13);

                            // axis
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(pL, topMid); ctx.lineTo(pR, topMid); ctx.stroke();

                            // initial profile (ghost)
                            ctx.strokeStyle = viz.colors.blue + '33'; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = (i / 200) * L;
                                var sx = pL + (x / L) * pW;
                                var sy = topMid - uVal(x, 0) * uScale;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // current profile
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = (i / 200) * L;
                                var sx = pL + (x / L) * pW;
                                var sy = topMid - uVal(x, tNow) * uScale;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            viz.screenText('0', pL, topMid + 16, viz.colors.text, 10);
                            viz.screenText('L', pR, topMid + 16, viz.colors.text, 10);

                            // --- Bottom: energy over time ---
                            var botTop = topH + 40;
                            var botH = viz.height - botTop - 30;
                            var eNow = computeEnergy(tNow);
                            energyHistory.push({ t: tNow, e: eNow });
                            if (energyHistory.length > maxHistLen) energyHistory.shift();

                            viz.screenText('Energy E(t) = (1/2)\u222Bu\u00B2 dx', viz.width / 2, botTop - 6, viz.colors.white, 13);

                            var eL = 60, eR = viz.width - 30, eW = eR - eL;
                            var eBot = botTop + botH;
                            var eTop = botTop + 10;
                            var eH = eBot - eTop;

                            // axis
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(eL, eBot); ctx.lineTo(eR, eBot); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(eL, eBot); ctx.lineTo(eL, eTop); ctx.stroke();

                            // plot energy trail
                            if (energyHistory.length > 1) {
                                var e0 = computeEnergy(0);
                                var eMax = e0 * 1.2;
                                if (eMax < 0.01) eMax = 0.1;
                                var tMin = energyHistory[0].t;
                                var tMax = energyHistory[energyHistory.length - 1].t;
                                var tRange = tMax - tMin;
                                if (tRange < 0.5) tRange = 0.5;

                                ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var j = 0; j < energyHistory.length; j++) {
                                    var px = eL + ((energyHistory[j].t - tMin) / tRange) * eW;
                                    var py = eBot - (energyHistory[j].e / eMax) * eH;
                                    if (j === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                                }
                                ctx.stroke();

                                // E(0) reference line
                                var e0y = eBot - (e0 / eMax) * eH;
                                ctx.strokeStyle = viz.colors.text + '44'; ctx.lineWidth = 1;
                                ctx.setLineDash([4, 4]);
                                ctx.beginPath(); ctx.moveTo(eL, e0y); ctx.lineTo(eR, e0y); ctx.stroke();
                                ctx.setLineDash([]);
                                viz.screenText('E(0)', eL - 5, e0y, viz.colors.text, 10, 'right');
                            }

                            viz.screenText('E = ' + eNow.toFixed(4), viz.width - 80, botTop + 14, viz.colors.green, 12);
                            viz.screenText('t = ' + tNow.toFixed(2), viz.width - 80, botTop + 30, viz.colors.text, 11);
                            viz.screenText('t', eR + 5, eBot, viz.colors.text, 10, 'left');
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Redo the energy conservation proof for the wave equation with Neumann boundary conditions \\(u_x(0,t) = u_x(L,t) = 0\\). Does the conclusion change?',
                    hint: 'The boundary term in the integration by parts becomes \\([c^2 u_x u_t]_0^L\\). What happens when \\(u_x = 0\\) at the endpoints?',
                    solution: 'With Neumann conditions \\(u_x(0,t) = u_x(L,t) = 0\\), the boundary term \\([c^2 u_x u_t]_0^L = c^2 u_x(L,t)u_t(L,t) - c^2 u_x(0,t)u_t(0,t) = 0\\). The rest of the proof is identical, so \\(dE/dt = 0\\) still holds. Energy is conserved under Neumann conditions as well.'
                },
                {
                    question: 'For the heat equation solution \\(u(x,t) = \\sum_{n=1}^N b_n \\sin(nx) e^{-c^2 n^2 t}\\) on \\([0,\\pi]\\), compute \\(E(t)\\) explicitly in terms of the \\(b_n\\). Show \\(E(t) \\leq E(0)\\).',
                    hint: 'Use orthogonality: \\(\\int_0^\\pi \\sin(nx)\\sin(mx)\\,dx = (\\pi/2)\\delta_{nm}\\). Then \\(E(t)\\) decomposes as a sum over modes.',
                    solution: 'By orthogonality, \\(E(t) = \\frac{1}{2}\\int_0^\\pi u^2\\,dx = \\frac{\\pi}{4}\\sum_{n=1}^N b_n^2 e^{-2c^2 n^2 t}\\). Since \\(e^{-2c^2 n^2 t} \\leq 1\\) for \\(t \\geq 0\\), each term satisfies \\(b_n^2 e^{-2c^2 n^2 t} \\leq b_n^2\\), so \\(E(t) \\leq \\frac{\\pi}{4}\\sum b_n^2 = E(0)\\). Moreover \\(E\'(t) = -\\frac{\\pi c^2}{2}\\sum n^2 b_n^2 e^{-2c^2 n^2 t} \\leq 0\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Uniqueness for the Wave Equation
        // ================================================================
        {
            id: 'sec-uniqueness-wave',
            title: 'Uniqueness for the Wave Equation',
            content: `
<h2>Uniqueness for the Wave Equation</h2>

<p>We now harvest the fruit of the energy method: a clean uniqueness proof for the wave equation.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.3 (Uniqueness for the Wave Equation)</div>
    <div class="env-body">
        <p>Consider the initial-boundary value problem:</p>
        \\[\\begin{cases} u_{tt} = c^2 u_{xx}, & 0 < x < L, \\; t > 0, \\\\ u(x,0) = f(x), \\quad u_t(x,0) = g(x), & 0 < x < L, \\\\ u(0,t) = u(L,t) = 0, & t > 0. \\end{cases}\\]
        <p>If \\(u_1\\) and \\(u_2\\) are both \\(C^2\\) solutions, then \\(u_1 \\equiv u_2\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p><strong>Step 1: Form the difference.</strong> Let \\(w = u_1 - u_2\\). Since both solve the same equation with the same data:</p>
        \\[\\begin{cases} w_{tt} = c^2 w_{xx}, & 0 < x < L, \\; t > 0, \\\\ w(x,0) = 0, \\quad w_t(x,0) = 0, & 0 < x < L, \\\\ w(0,t) = w(L,t) = 0, & t > 0. \\end{cases}\\]

        <p><strong>Step 2: Compute the energy of \\(w\\).</strong></p>
        \\[E_w(t) = \\frac{1}{2}\\int_0^L \\bigl(w_t^2 + c^2 w_x^2\\bigr)\\,dx.\\]
        <p>At \\(t = 0\\): \\(w_t(x,0) = 0\\) and \\(w(x,0) = 0\\) implies \\(w_x(x,0) = 0\\), so \\(E_w(0) = 0\\).</p>

        <p><strong>Step 3: Apply energy conservation.</strong> By Theorem 9.1, \\(E_w(t) = E_w(0) = 0\\) for all \\(t \\geq 0\\).</p>

        <p><strong>Step 4: Conclude.</strong> Since \\(E_w(t) = 0\\) and both \\(w_t^2 \\geq 0\\) and \\(w_x^2 \\geq 0\\), we must have \\(w_t \\equiv 0\\) and \\(w_x \\equiv 0\\). Combined with \\(w(0,t) = 0\\), this gives \\(w \\equiv 0\\), i.e., \\(u_1 \\equiv u_2\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block intuition">
    <div class="env-title">The Logic in Plain Language</div>
    <div class="env-body">
        <p>If two solutions start from the same initial data, their difference starts from rest with zero displacement. The difference has zero energy initially. Since wave energy is conserved, the difference has zero energy for all time. But zero energy means zero motion and zero deformation, so the difference is identically zero.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Continuous Dependence on Data</div>
    <div class="env-body">
        <p>The energy method gives more than uniqueness. If the initial data of two solutions are <em>close</em> (in the energy norm), then \\(E_w(0)\\) is <em>small</em>, and so \\(E_w(t)\\) remains small for all time. This is <strong>continuous dependence on initial data</strong>, a key part of Hadamard's well-posedness.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-uniqueness-argument"></div>
`,
            visualizations: [
                {
                    id: 'viz-uniqueness-argument',
                    title: 'Uniqueness via Energy: If u\u2081 and u\u2082 Solve the Same Problem...',
                    description: 'See two solutions u\u2081, u\u2082 that satisfy the same wave equation with the same data. Their difference w = u\u2081 - u\u2082 has zero energy, hence w = 0.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 580, height: 420,
                            originX: 0, originY: 0, scale: 1
                        });

                        var L = Math.PI;
                        var c = 1.0;
                        var tNow = 0;
                        var running = true;
                        var perturbation = 0.0;

                        VizEngine.createSlider(controls, 'Perturbation', 0, 1.0, 0, 0.01, function(v) {
                            perturbation = v; tNow = 0;
                        });
                        VizEngine.createButton(controls, 'Reset', function() { tNow = 0; });
                        VizEngine.createButton(controls, 'Pause/Play', function() { running = !running; });

                        function u1(x, t) {
                            return Math.sin(x) * Math.cos(c * t) + 0.5 * Math.sin(2 * x) * Math.cos(2 * c * t);
                        }
                        function u2(x, t) {
                            // same initial data but with perturbation added to initial velocity
                            return Math.sin(x) * Math.cos(c * t) + 0.5 * Math.sin(2 * x) * Math.cos(2 * c * t)
                                + perturbation * Math.sin(3 * x) * Math.sin(3 * c * t) / (3 * c);
                        }

                        function computeEnergyW(t) {
                            var e = 0;
                            var N = 200;
                            var dx = L / N;
                            for (var i = 0; i <= N; i++) {
                                var x = i * dx;
                                var w = u1(x, t) - u2(x, t);
                                // numerical derivatives
                                var dt2 = 0.001;
                                var wt = (u1(x, t + dt2) - u2(x, t + dt2) - (u1(x, t - dt2) - u2(x, t - dt2))) / (2 * dt2);
                                var dx2 = L / N;
                                var wp = (i < N) ? (u1(x + dx2, t) - u2(x + dx2, t)) : w;
                                var wm = (i > 0) ? (u1(x - dx2, t) - u2(x - dx2, t)) : w;
                                var wx = (wp - wm) / (2 * dx2);
                                var wgt = (i === 0 || i === N) ? 0.5 : 1.0;
                                e += 0.5 * (wt * wt + c * c * wx * wx) * dx * wgt;
                            }
                            return e;
                        }

                        var lastTime = null;
                        viz.animate(function(timestamp) {
                            if (lastTime === null) lastTime = timestamp;
                            var dt = (timestamp - lastTime) / 1000;
                            lastTime = timestamp;
                            if (running) tNow += dt;

                            viz.clear();
                            var ctx = viz.ctx;

                            var panelH = 120;
                            var panels = [
                                { y: 30, label: 'u\u2081(x,t)', color: viz.colors.blue, fn: u1 },
                                { y: 30 + panelH + 10, label: 'u\u2082(x,t)', color: viz.colors.teal, fn: u2 },
                                { y: 30 + 2 * (panelH + 10), label: 'w = u\u2081 - u\u2082', color: viz.colors.red, fn: function(x, t) { return u1(x, t) - u2(x, t); } }
                            ];

                            var pL = 70, pR = viz.width - 30, pW = pR - pL;

                            for (var p = 0; p < panels.length; p++) {
                                var panel = panels[p];
                                var mid = panel.y + panelH / 2;
                                var sc = panelH * 0.35;

                                // label
                                viz.screenText(panel.label, 35, mid, panel.color, 12, 'center');

                                // axis
                                ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(pL, mid); ctx.lineTo(pR, mid); ctx.stroke();

                                // curve
                                ctx.strokeStyle = panel.color; ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var i = 0; i <= 200; i++) {
                                    var x = (i / 200) * L;
                                    var sx = pL + (x / L) * pW;
                                    var sy = mid - panel.fn(x, tNow) * sc;
                                    if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                            }

                            // Energy of w
                            var ew = computeEnergyW(tNow);
                            viz.screenText('E_w(t) = ' + ew.toFixed(6), viz.width / 2, viz.height - 10, viz.colors.red, 12);

                            if (perturbation < 0.001) {
                                viz.screenText('Same data \u2192 w \u2261 0 \u2192 E_w = 0 (uniqueness!)', viz.width / 2, viz.height - 28, viz.colors.green, 11);
                            } else {
                                viz.screenText('Different data (perturbed initial velocity) \u2192 w \u2260 0', viz.width / 2, viz.height - 28, viz.colors.orange, 11);
                            }

                            viz.screenText('t = ' + tNow.toFixed(2), viz.width - 50, 14, viz.colors.text, 11);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Extend the uniqueness proof to the wave equation with Neumann boundary conditions \\(u_x(0,t) = u_x(L,t) = 0\\). Why does the conclusion \\(w \\equiv 0\\) require a slight modification?',
                    hint: 'With Neumann conditions, \\(w_x \\equiv 0\\) and \\(w_t \\equiv 0\\) imply \\(w\\) is a constant. What constant is it?',
                    solution: 'The energy proof goes through identically (boundary terms still vanish). We get \\(w_t \\equiv 0\\) and \\(w_x \\equiv 0\\), so \\(w(x,t) = C\\) for some constant. Since \\(w(x,0) = 0\\), we get \\(C = 0\\). Note: with Neumann conditions, \\(w_x = 0\\) alone does not fix \\(w\\); we need the initial condition to pin down the constant.'
                },
                {
                    question: 'Show that the energy method also gives <strong>continuous dependence</strong>: if \\(u_1, u_2\\) solve the wave equation with data \\((f_1, g_1)\\) and \\((f_2, g_2)\\) respectively, bound \\(E_{u_1 - u_2}(t)\\) in terms of \\(\\|f_1 - f_2\\|\\) and \\(\\|g_1 - g_2\\|\\).',
                    hint: 'Apply energy conservation to \\(w = u_1 - u_2\\) and express \\(E_w(0)\\) in terms of the data differences.',
                    solution: 'Setting \\(w = u_1 - u_2\\), we have \\(w(x,0) = f_1 - f_2\\) and \\(w_t(x,0) = g_1 - g_2\\). By energy conservation, \\(E_w(t) = E_w(0) = \\frac{1}{2}\\int_0^L [(g_1-g_2)^2 + c^2(f_1\'-f_2\')^2]\\,dx\\). So if the initial data differ by \\(\\epsilon\\) in the energy norm, the solutions differ by \\(\\epsilon\\) in the energy norm for all time. This is continuous dependence in the energy norm.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Uniqueness for the Heat Equation
        // ================================================================
        {
            id: 'sec-uniqueness-heat',
            title: 'Uniqueness for the Heat Equation',
            content: `
<h2>Uniqueness for the Heat Equation</h2>

<p>The energy method for the heat equation is even simpler, because the energy is <em>dissipated</em> rather than conserved. This stronger property yields uniqueness by the same strategy.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.4 (Uniqueness for the Heat Equation)</div>
    <div class="env-body">
        <p>Consider the initial-boundary value problem:</p>
        \\[\\begin{cases} u_t = c^2 u_{xx}, & 0 < x < L, \\; t > 0, \\\\ u(x,0) = f(x), & 0 < x < L, \\\\ u(0,t) = u(L,t) = 0, & t > 0. \\end{cases}\\]
        <p>If \\(u_1\\) and \\(u_2\\) are both \\(C^2\\) solutions, then \\(u_1 \\equiv u_2\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p><strong>Step 1:</strong> Let \\(w = u_1 - u_2\\). Then \\(w\\) solves:</p>
        \\[w_t = c^2 w_{xx}, \\quad w(x,0) = 0, \\quad w(0,t) = w(L,t) = 0.\\]

        <p><strong>Step 2:</strong> Define \\(E_w(t) = \\frac{1}{2}\\int_0^L w^2\\,dx\\). At \\(t = 0\\): \\(w(x,0) = 0\\), so \\(E_w(0) = 0\\).</p>

        <p><strong>Step 3:</strong> By Theorem 9.2, \\(E_w'(t) \\leq 0\\), so \\(E_w(t) \\leq E_w(0) = 0\\).</p>

        <p><strong>Step 4:</strong> Since \\(E_w(t) \\geq 0\\) (it is an integral of a square), we conclude \\(E_w(t) = 0\\) for all \\(t\\). This forces \\(w \\equiv 0\\), giving \\(u_1 \\equiv u_2\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block remark">
    <div class="env-title">Energy Methods vs. Maximum Principle</div>
    <div class="env-body">
        <p>In Chapter 6, we proved uniqueness for the heat equation via the maximum principle. The energy method provides an independent proof. Each approach has its strengths:</p>
        <ul>
            <li><strong>Maximum principle:</strong> Gives pointwise bounds (\\(\\|u\\|_\\infty \\leq \\|f\\|_\\infty\\)), works in several space dimensions, requires less regularity.</li>
            <li><strong>Energy method:</strong> Gives \\(L^2\\) bounds, generalizes naturally to systems and higher-order equations, adapts to problems where no maximum principle is available (e.g., fourth-order equations, systems).</li>
        </ul>
    </div>
</div>

<h3>A Quantitative Decay Estimate</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 9.5 (Exponential Energy Decay)</div>
    <div class="env-body">
        <p>Under the conditions of Theorem 9.4, the energy satisfies:</p>
        \\[E(t) \\leq E(0)\\, e^{-2c^2\\pi^2 t / L^2}.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>By the Poincare inequality, for any \\(v\\) with \\(v(0) = v(L) = 0\\):</p>
        \\[\\int_0^L v^2\\,dx \\leq \\frac{L^2}{\\pi^2}\\int_0^L v_x^2\\,dx.\\]
        <p>Therefore \\(E'(t) = -c^2\\int_0^L u_x^2\\,dx \\leq -\\frac{c^2\\pi^2}{L^2}\\int_0^L u^2\\,dx = -\\frac{2c^2\\pi^2}{L^2}E(t)\\).</p>
        <p>By Gronwall's inequality: \\(E(t) \\leq E(0)\\,e^{-2c^2\\pi^2 t/L^2}\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block intuition">
    <div class="env-title">The Poincare Inequality at Work</div>
    <div class="env-body">
        <p>The Poincare inequality says: a function that vanishes at the boundary cannot be large without also having a large derivative. It converts the dissipation rate (which involves \\(u_x\\)) into a bound on the energy itself (which involves \\(u\\)), closing the ODE needed for Gronwall.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-energy-modes"></div>
`,
            visualizations: [
                {
                    id: 'viz-energy-modes',
                    title: 'Energy in Each Fourier Mode',
                    description: 'For the wave equation, each mode\'s energy is constant. For the heat equation, each mode\'s energy decays exponentially, with higher modes decaying faster.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 580, height: 420,
                            originX: 0, originY: 0, scale: 1
                        });

                        var tNow = 0;
                        var running = true;
                        var speed = 0.5;
                        var eqType = 'wave';
                        var c2 = 1.0;

                        VizEngine.createButton(controls, 'Wave Equation', function() { eqType = 'wave'; tNow = 0; });
                        VizEngine.createButton(controls, 'Heat Equation', function() { eqType = 'heat'; tNow = 0; });
                        VizEngine.createSlider(controls, 'Speed', 0.1, 3.0, speed, 0.1, function(v) { speed = v; });
                        VizEngine.createButton(controls, 'Reset', function() { tNow = 0; });
                        VizEngine.createButton(controls, 'Pause/Play', function() { running = !running; });

                        var nModes = 5;
                        var initAmps = [1.0, 0.7, 0.5, 0.3, 0.2];
                        var modeColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.green];

                        function modeEnergy(n, t) {
                            var a = initAmps[n - 1];
                            if (eqType === 'wave') {
                                // E_n = const = (pi/4) * n^2 * c^2 * a^2  (from KE + PE)
                                return 0.25 * Math.PI * n * n * c2 * a * a;
                            } else {
                                // E_n = (pi/4) * a^2 * exp(-2*c2*n^2*t)
                                return 0.25 * Math.PI * a * a * Math.exp(-2 * c2 * n * n * t);
                            }
                        }

                        var lastTime = null;
                        viz.animate(function(timestamp) {
                            if (lastTime === null) lastTime = timestamp;
                            var dt = (timestamp - lastTime) / 1000;
                            lastTime = timestamp;
                            if (running) tNow += dt * speed;

                            viz.clear();
                            var ctx = viz.ctx;

                            var title = (eqType === 'wave') ? 'Wave: Energy per Mode (constant)' : 'Heat: Energy per Mode (decaying)';
                            viz.screenText(title, viz.width / 2, 18, viz.colors.white, 14);

                            // --- Left panel: bar chart at current time ---
                            var barL = 40, barR = 250, barW = barR - barL;
                            var barTop = 50, barBot = viz.height - 40;
                            var barH = barBot - barTop;

                            var maxE = 0;
                            for (var n = 1; n <= nModes; n++) {
                                maxE = Math.max(maxE, modeEnergy(n, 0));
                            }
                            maxE *= 1.2;

                            // axis
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(barL, barBot); ctx.lineTo(barR, barBot); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(barL, barBot); ctx.lineTo(barL, barTop); ctx.stroke();

                            var bw = (barW - 20) / nModes;
                            for (var n = 1; n <= nModes; n++) {
                                var en = modeEnergy(n, tNow);
                                var h = (en / maxE) * barH;
                                var cx = barL + 10 + (n - 1) * bw + bw / 2;

                                ctx.fillStyle = modeColors[n - 1] + 'aa';
                                ctx.fillRect(cx - bw * 0.35, barBot - h, bw * 0.7, h);

                                viz.screenText('n=' + n, cx, barBot + 14, modeColors[n - 1], 10);
                                viz.screenText(en.toFixed(3), cx, barBot - h - 10, modeColors[n - 1], 9);
                            }

                            // --- Right panel: energy vs time curves ---
                            var eL = 300, eR = viz.width - 20, eW = eR - eL;
                            var eTop = 50, eBot = viz.height - 40;
                            var eH = eBot - eTop;

                            // axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(eL, eBot); ctx.lineTo(eR, eBot); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(eL, eBot); ctx.lineTo(eL, eTop); ctx.stroke();
                            viz.screenText('t', eR + 5, eBot, viz.colors.text, 10, 'left');
                            viz.screenText('E_n', eL, eTop - 8, viz.colors.text, 10);

                            var tMax = Math.max(tNow, 3);
                            for (var n = 1; n <= nModes; n++) {
                                ctx.strokeStyle = modeColors[n - 1]; ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                for (var i = 0; i <= 200; i++) {
                                    var t = (i / 200) * tMax;
                                    var en = modeEnergy(n, t);
                                    var px = eL + (t / tMax) * eW;
                                    var py = eBot - (en / maxE) * eH;
                                    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }

                            // current time marker
                            var tx = eL + (tNow / tMax) * eW;
                            ctx.strokeStyle = viz.colors.white + '44'; ctx.lineWidth = 1;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath(); ctx.moveTo(tx, eTop); ctx.lineTo(tx, eBot); ctx.stroke();
                            ctx.setLineDash([]);

                            viz.screenText('t = ' + tNow.toFixed(2), viz.width / 2, viz.height - 10, viz.colors.text, 11);

                            // Total energy
                            var eTotal = 0;
                            for (var n = 1; n <= nModes; n++) eTotal += modeEnergy(n, tNow);
                            viz.screenText('Total E = ' + eTotal.toFixed(3), viz.width / 2, viz.height - 26, viz.colors.white, 11);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use the exponential decay estimate (Theorem 9.5) to determine how long it takes for the energy to drop to 1% of its initial value when \\(c = 1\\) and \\(L = 1\\).',
                    hint: 'Set \\(E(t)/E(0) \\leq 0.01\\) and solve for \\(t\\).',
                    solution: 'We need \\(e^{-2\\pi^2 t} \\leq 0.01\\), so \\(t \\geq \\frac{\\ln 100}{2\\pi^2} = \\frac{2\\ln 10}{2\\pi^2} \\approx \\frac{4.605}{19.74} \\approx 0.233\\). After about \\(t = 0.233\\), the energy is below 1% of its initial value.'
                },
                {
                    question: 'Prove the Poincare inequality: for \\(v \\in C^1([0,L])\\) with \\(v(0) = v(L) = 0\\), show \\(\\int_0^L v^2\\,dx \\leq \\frac{L^2}{\\pi^2}\\int_0^L v_x^2\\,dx\\).',
                    hint: 'Expand \\(v\\) in Fourier sine series: \\(v(x) = \\sum b_n \\sin(n\\pi x/L)\\). Use Parseval\'s theorem for both \\(\\int v^2\\) and \\(\\int v_x^2\\).',
                    solution: 'Write \\(v = \\sum_{n=1}^\\infty b_n \\sin(n\\pi x/L)\\). Then \\(v_x = \\sum \\frac{n\\pi}{L} b_n \\cos(n\\pi x/L)\\). By Parseval: \\(\\int_0^L v^2\\,dx = \\frac{L}{2}\\sum b_n^2\\) and \\(\\int_0^L v_x^2\\,dx = \\frac{L}{2}\\sum \\frac{n^2\\pi^2}{L^2} b_n^2\\). Since \\(n^2 \\geq 1\\): \\(\\int v_x^2 \\geq \\frac{\\pi^2}{L^2}\\int v^2\\). Rearranging gives the Poincare inequality. Equality holds when \\(v = b_1\\sin(\\pi x/L)\\), i.e., the first eigenfunction.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Looking Ahead',
            content: `
<h2>Energy Methods: The Bigger Picture</h2>

<p>In this chapter we have seen a single idea applied in two settings:</p>

<table style="width:100%;border-collapse:collapse;margin:1em 0;">
<thead>
<tr style="border-bottom:2px solid #30363d;">
    <th style="text-align:left;padding:8px;color:#8b949e;"></th>
    <th style="text-align:center;padding:8px;color:#58a6ff;">Wave Equation</th>
    <th style="text-align:center;padding:8px;color:#f85149;">Heat Equation</th>
</tr>
</thead>
<tbody>
<tr style="border-bottom:1px solid #1a1a40;">
    <td style="padding:8px;color:#8b949e;">Energy</td>
    <td style="text-align:center;padding:8px;">\\(\\frac{1}{2}\\int(u_t^2 + c^2 u_x^2)\\,dx\\)</td>
    <td style="text-align:center;padding:8px;">\\(\\frac{1}{2}\\int u^2\\,dx\\)</td>
</tr>
<tr style="border-bottom:1px solid #1a1a40;">
    <td style="padding:8px;color:#8b949e;">Behavior</td>
    <td style="text-align:center;padding:8px;">Conserved (\\(dE/dt = 0\\))</td>
    <td style="text-align:center;padding:8px;">Dissipated (\\(dE/dt \\leq 0\\))</td>
</tr>
<tr style="border-bottom:1px solid #1a1a40;">
    <td style="padding:8px;color:#8b949e;">Uniqueness</td>
    <td style="text-align:center;padding:8px;">\\(E_w(0) = 0 \\Rightarrow E_w(t) = 0\\)</td>
    <td style="text-align:center;padding:8px;">\\(E_w(0) = 0 \\Rightarrow E_w(t) = 0\\)</td>
</tr>
<tr>
    <td style="padding:8px;color:#8b949e;">Stability</td>
    <td style="text-align:center;padding:8px;">Small data \\(\\Rightarrow\\) small solution for all time</td>
    <td style="text-align:center;padding:8px;">Small data \\(\\Rightarrow\\) solution decays exponentially</td>
</tr>
</tbody>
</table>

<h3>Where Energy Methods Lead</h3>

<p>The techniques of this chapter are a gateway to the modern theory of PDEs:</p>

<ul>
    <li><strong>Higher dimensions (Chapters 10-13):</strong> Energy methods extend immediately to Laplace's equation, the wave equation in 2D and 3D, and separation of variables on domains like rectangles and disks. The key tool is Green's first identity, which generalizes integration by parts.</li>
    <li><strong>Sturm-Liouville theory (Chapter 14):</strong> The eigenfunction expansions we used to verify energy formulas are a special case of Sturm-Liouville theory, which provides orthogonal bases for much more general differential operators.</li>
    <li><strong>Sobolev spaces (Chapter 17):</strong> The energy norm \\(\\|u\\|_E = \\sqrt{2E(t)}\\) is a Sobolev norm. Modern PDE theory studies solutions in these function spaces, where energy estimates become the primary tool for existence and uniqueness.</li>
    <li><strong>Variational methods (Chapter 18):</strong> The energy functional can be viewed as a "cost" to minimize. Minimizers of energy functionals solve the corresponding Euler-Lagrange equations, connecting PDE theory to the calculus of variations.</li>
</ul>

<div class="env-block intuition">
    <div class="env-title">The Fundamental Lesson</div>
    <div class="env-body">
        <p>Energy methods teach a profound lesson: <strong>you do not need to solve a PDE to prove that the solution is unique</strong>. This idea, that qualitative properties can be established without explicit formulas, is arguably the central insight of modern analysis and is essential for studying PDEs in situations where no closed-form solution exists.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-domain-of-dependence-energy"></div>
<div class="viz-placeholder" data-viz="viz-energy-comparison"></div>
`,
            visualizations: [
                {
                    id: 'viz-domain-of-dependence-energy',
                    title: 'Domain of Dependence via Energy',
                    description: 'For the wave equation, energy in a region bounded by characteristic lines is conserved. This provides an energy-based proof of the domain of dependence property.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 580, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var c = 1.0;
                        var x0 = 0.5;
                        var tNow = 0;
                        var running = true;

                        VizEngine.createSlider(controls, 'x\u2080', 0.1, 0.9, x0, 0.05, function(v) { x0 = v; });
                        VizEngine.createSlider(controls, 'Wave speed c', 0.3, 2.0, c, 0.1, function(v) { c = v; });
                        VizEngine.createButton(controls, 'Pause/Play', function() { running = !running; });
                        VizEngine.createButton(controls, 'Reset', function() { tNow = 0; });

                        var lastTime = null;
                        viz.animate(function(timestamp) {
                            if (lastTime === null) lastTime = timestamp;
                            var dt = (timestamp - lastTime) / 1000;
                            lastTime = timestamp;
                            if (running) tNow = (tNow + dt * 0.3) % 1.0;

                            viz.clear();
                            var ctx = viz.ctx;

                            var pL = 60, pR = viz.width - 30, pW = pR - pL;
                            var pTop = 40, pBot = viz.height - 40, pH = pBot - pTop;

                            viz.screenText('Domain of Dependence (Energy Argument)', viz.width / 2, 18, viz.colors.white, 13);

                            // axes: x horizontal, t vertical (up)
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(pL, pBot); ctx.lineTo(pR, pBot); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(pL, pBot); ctx.lineTo(pL, pTop); ctx.stroke();
                            viz.screenText('x', pR + 10, pBot, viz.colors.text, 11);
                            viz.screenText('t', pL, pTop - 10, viz.colors.text, 11);

                            // point (x0, tNow)
                            var tMax = 0.5;
                            var tDisplay = tNow * tMax;
                            var px0 = pL + x0 * pW;
                            var pt0 = pBot - tDisplay / tMax * pH;

                            // characteristic cone (downward from (x0, tDisplay))
                            var xLeft = x0 - c * tDisplay;
                            var xRight = x0 + c * tDisplay;

                            var pxL = pL + Math.max(0, xLeft) * pW;
                            var pxR = pL + Math.min(1, xRight) * pW;

                            // shaded triangle (domain of dependence)
                            ctx.fillStyle = viz.colors.blue + '22';
                            ctx.beginPath();
                            ctx.moveTo(px0, pt0);
                            ctx.lineTo(pxL, pBot);
                            ctx.lineTo(pxR, pBot);
                            ctx.closePath();
                            ctx.fill();

                            // characteristic lines
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(px0, pt0); ctx.lineTo(pxL, pBot); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(px0, pt0); ctx.lineTo(pxR, pBot); ctx.stroke();

                            // base interval
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 3;
                            ctx.beginPath(); ctx.moveTo(pxL, pBot); ctx.lineTo(pxR, pBot); ctx.stroke();

                            // point
                            ctx.fillStyle = viz.colors.red;
                            ctx.beginPath(); ctx.arc(px0, pt0, 5, 0, Math.PI * 2); ctx.fill();

                            // labels
                            viz.screenText('(x\u2080, t)', px0 + 10, pt0 - 10, viz.colors.red, 11, 'left');
                            viz.screenText('x\u2080 - ct', pxL, pBot + 16, viz.colors.teal, 10);
                            viz.screenText('x\u2080 + ct', pxR, pBot + 16, viz.colors.teal, 10);

                            // Energy annotation
                            var midX = (pxL + pxR) / 2;
                            var midY = (pt0 + pBot) / 2;
                            viz.screenText('E = const', midX, midY, viz.colors.blue, 11);

                            // Explanation
                            viz.screenText('Energy in the cone is conserved \u2192 u(x\u2080,t) depends only on data in [x\u2080-ct, x\u2080+ct]',
                                viz.width / 2, viz.height - 12, viz.colors.text, 10);
                        });

                        return viz;
                    }
                },
                {
                    id: 'viz-energy-comparison',
                    title: 'Wave vs Heat: Energy Evolution Side by Side',
                    description: 'Compare how energy evolves for the wave equation (conserved) versus the heat equation (dissipated) starting from the same initial profile.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 580, height: 420,
                            originX: 0, originY: 0, scale: 1
                        });

                        var tNow = 0;
                        var running = true;
                        var speed = 0.5;
                        var L = Math.PI;
                        var c = 1.0;

                        VizEngine.createSlider(controls, 'Speed', 0.1, 3.0, speed, 0.1, function(v) { speed = v; });
                        VizEngine.createButton(controls, 'Reset', function() { tNow = 0; });
                        VizEngine.createButton(controls, 'Pause/Play', function() { running = !running; });

                        var coeffs = [1.0, 0.5, 0.3];

                        function waveU(x, t) {
                            var s = 0;
                            for (var n = 0; n < coeffs.length; n++) {
                                s += coeffs[n] * Math.sin((n + 1) * x) * Math.cos((n + 1) * c * t);
                            }
                            return s;
                        }

                        function heatU(x, t) {
                            var s = 0;
                            for (var n = 0; n < coeffs.length; n++) {
                                var k = n + 1;
                                s += coeffs[n] * Math.sin(k * x) * Math.exp(-c * c * k * k * t);
                            }
                            return s;
                        }

                        function computeWaveEnergy(t) {
                            // Exact: E = (pi/4) * sum_n (n*c*a_n)^2
                            var e = 0;
                            for (var n = 0; n < coeffs.length; n++) {
                                var k = n + 1;
                                e += k * k * c * c * coeffs[n] * coeffs[n];
                            }
                            return Math.PI / 4 * e;
                        }

                        function computeHeatEnergy(t) {
                            var e = 0;
                            for (var n = 0; n < coeffs.length; n++) {
                                var k = n + 1;
                                e += coeffs[n] * coeffs[n] * Math.exp(-2 * c * c * k * k * t);
                            }
                            return Math.PI / 4 * e;
                        }

                        var lastTime = null;
                        viz.animate(function(timestamp) {
                            if (lastTime === null) lastTime = timestamp;
                            var dt = (timestamp - lastTime) / 1000;
                            lastTime = timestamp;
                            if (running) tNow += dt * speed;

                            viz.clear();
                            var ctx = viz.ctx;

                            var halfW = viz.width / 2 - 10;
                            var panels = [
                                { x: 0, label: 'Wave Equation', color: viz.colors.blue, fn: waveU, eFn: computeWaveEnergy },
                                { x: halfW + 20, label: 'Heat Equation', color: viz.colors.red, fn: heatU, eFn: computeHeatEnergy }
                            ];

                            for (var p = 0; p < panels.length; p++) {
                                var panel = panels[p];
                                var ox = panel.x;

                                // --- Top: profile ---
                                var topH = 160;
                                var topMid = 30 + topH / 2;
                                var sc = topH * 0.35;
                                var pLeft = ox + 40, pRight = ox + halfW - 10, pWid = pRight - pLeft;

                                viz.screenText(panel.label, ox + halfW / 2, 14, panel.color, 12);

                                ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(pLeft, topMid); ctx.lineTo(pRight, topMid); ctx.stroke();

                                // initial (ghost)
                                ctx.strokeStyle = panel.color + '33'; ctx.lineWidth = 1;
                                ctx.beginPath();
                                for (var i = 0; i <= 150; i++) {
                                    var x = (i / 150) * L;
                                    var sx = pLeft + (x / L) * pWid;
                                    var sy = topMid - panel.fn(x, 0) * sc;
                                    if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();

                                // current
                                ctx.strokeStyle = panel.color; ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var i = 0; i <= 150; i++) {
                                    var x = (i / 150) * L;
                                    var sx = pLeft + (x / L) * pWid;
                                    var sy = topMid - panel.fn(x, tNow) * sc;
                                    if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();

                                // --- Bottom: energy curve ---
                                var eTop = topH + 50;
                                var eBot = viz.height - 30;
                                var eH = eBot - eTop;

                                ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 0.5;
                                ctx.beginPath(); ctx.moveTo(pLeft, eBot); ctx.lineTo(pRight, eBot); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(pLeft, eBot); ctx.lineTo(pLeft, eTop); ctx.stroke();

                                var e0 = panel.eFn(0);
                                var eMax = e0 * 1.3;
                                if (eMax < 0.01) eMax = 0.1;
                                var tMax = Math.max(tNow, 4);

                                ctx.strokeStyle = panel.color; ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var i = 0; i <= 200; i++) {
                                    var t = (i / 200) * tMax;
                                    var en = panel.eFn(t);
                                    var px = pLeft + (t / tMax) * pWid;
                                    var py = eBot - (en / eMax) * eH;
                                    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                                }
                                ctx.stroke();

                                // current time marker
                                var tx = pLeft + (tNow / tMax) * pWid;
                                var ey = eBot - (panel.eFn(tNow) / eMax) * eH;
                                ctx.fillStyle = panel.color;
                                ctx.beginPath(); ctx.arc(tx, ey, 4, 0, Math.PI * 2); ctx.fill();

                                viz.screenText('E(t)', pLeft - 3, eTop - 8, viz.colors.text, 9, 'right');
                                viz.screenText('E = ' + panel.eFn(tNow).toFixed(3), ox + halfW / 2, eTop - 8, panel.color, 10);
                            }

                            // divider
                            ctx.strokeStyle = viz.colors.axis + '44'; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(viz.width / 2, 10); ctx.lineTo(viz.width / 2, viz.height - 10); ctx.stroke();
                            ctx.setLineDash([]);

                            viz.screenText('t = ' + tNow.toFixed(2), viz.width / 2, viz.height - 8, viz.colors.text, 11);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Formulate and prove an energy conservation theorem for the wave equation in higher dimensions: \\(u_{tt} = c^2 \\Delta u\\) on a bounded domain \\(\\Omega \\subset \\mathbb{R}^n\\) with \\(u = 0\\) on \\(\\partial\\Omega\\).',
                    hint: 'Define \\(E(t) = \\frac{1}{2}\\int_\\Omega (u_t^2 + c^2 |\\nabla u|^2)\\,dx\\). Differentiate and use the divergence theorem (which generalizes integration by parts).',
                    solution: 'Differentiate: \\(E\'(t) = \\int_\\Omega (u_t u_{tt} + c^2 \\nabla u \\cdot \\nabla u_t)\\,dx\\). Using \\(u_{tt} = c^2\\Delta u\\) and the identity \\(\\int c^2\\nabla u \\cdot \\nabla u_t = \\int c^2 u_t(\\nabla u \\cdot \\hat{n})\\,dS - \\int c^2 u_t \\Delta u\\,dx\\) (divergence theorem), the boundary integral vanishes since \\(u_t = 0\\) on \\(\\partial\\Omega\\). Thus \\(E\'(t) = \\int c^2 u_t \\Delta u - c^2 u_t \\Delta u = 0\\).'
                },
                {
                    question: 'Consider the damped wave equation \\(u_{tt} + \\gamma u_t = c^2 u_{xx}\\) with \\(\\gamma > 0\\). Show that the energy \\(E(t) = \\frac{1}{2}\\int(u_t^2 + c^2 u_x^2)\\,dx\\) satisfies \\(E\'(t) = -\\gamma\\int u_t^2\\,dx \\leq 0\\). What does this say about uniqueness?',
                    hint: 'Follow the same calculation as for the undamped wave. The extra term \\(\\gamma u_t\\) in the PDE produces an extra term in \\(E\'(t)\\).',
                    solution: '\\(E\'(t) = \\int u_t u_{tt} + c^2 u_x u_{xt}\\,dx = \\int u_t(c^2 u_{xx} - \\gamma u_t) + c^2 u_x u_{xt}\\,dx\\). After integration by parts (boundary terms vanish), the \\(c^2 u_{xx}\\) terms cancel, leaving \\(E\'(t) = -\\gamma\\int u_t^2\\,dx \\leq 0\\). The energy is non-increasing, so the uniqueness proof carries through: if \\(w = u_1 - u_2\\) has \\(E_w(0) = 0\\), then \\(0 \\leq E_w(t) \\leq E_w(0) = 0\\), giving \\(w \\equiv 0\\). Damping makes uniqueness even easier (energy dissipates rather than merely being conserved).'
                }
            ]
        }
    ]
});
