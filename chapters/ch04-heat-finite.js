window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch04',
    number: 4,
    title: 'The Heat Equation on a Finite Rod',
    subtitle: 'Separation of variables and the music of diffusion',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Motivation</h2>

<div class="env-block intuition">
    <div class="env-title">Heat Seeks Equilibrium</div>
    <div class="env-body">
        <p>Hold a metal rod that has been heated unevenly. Without any external heat source, the temperature gradually evens out: hot spots cool down, cold spots warm up, and eventually the rod reaches a uniform temperature. This everyday observation encodes one of the most important PDEs in mathematics and physics.</p>
    </div>
</div>

<p>The <strong>heat equation</strong> is the prototypical <em>parabolic</em> PDE. It governs diffusion processes far beyond temperature: the spread of a chemical concentration in a fluid, the evolution of probability densities in Brownian motion, the decay of a financial option's time value. Wherever a quantity spreads from regions of high concentration to regions of low concentration, the heat equation (or a close cousin) is at work.</p>

<p>In this chapter we study the simplest physically meaningful setting: a one-dimensional rod of finite length \\(L\\), with specified conditions at the two endpoints. This "finite rod" problem is the natural continuation of the Fourier series machinery from Chapter 3. The key ideas are:</p>

<ol>
    <li><strong>Derivation</strong> from conservation of energy and Fourier's law of heat conduction.</li>
    <li><strong>Separation of variables</strong>, which reduces a PDE to a pair of ODEs.</li>
    <li><strong>Boundary conditions</strong> (Dirichlet, Neumann) that select which Fourier modes survive.</li>
    <li><strong>Superposition</strong> of modes, each decaying exponentially at a rate proportional to the square of its frequency.</li>
</ol>

<p>The result is a complete, explicit solution formula built from Fourier series. The higher-frequency modes (corresponding to rapid spatial oscillations) decay fastest, so an initially jagged temperature profile rapidly smooths out. This is the "music of diffusion": the high harmonics die first, leaving only the fundamental.</p>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>Joseph Fourier derived the heat equation and solved it by "Fourier series" in his 1807 memoir submitted to the Institut de France, later expanded into his masterwork <em>Theorie analytique de la chaleur</em> (1822). His claim that "any" function could be expanded in a trigonometric series was controversial and took nearly a century to be made rigorous, but the heat equation itself was never in doubt. It remains the starting point for the modern theory of PDEs.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-heat-diffusion"></div>
`,
            visualizations: [
                // === VIZ 1: THE SHOWPIECE — Animated 1D Heat Equation ===
                {
                    id: 'viz-heat-diffusion',
                    title: 'Heat Diffusion on a Finite Rod',
                    description: 'Watch heat diffuse in real time. Choose an initial temperature profile and adjust the thermal diffusivity \\(k\\). Higher \\(k\\) means faster diffusion. The solution uses 40 Fourier modes with Dirichlet boundary conditions \\(u(0,t)=u(L,t)=0\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 300, scale: 1
                        });

                        var L = 1.0;
                        var kDiff = 0.5;
                        var nModes = 40;
                        var time = 0;
                        var speed = 1.0;
                        var icType = 0; // 0: step, 1: triangle, 2: sine, 3: spike
                        var icNames = ['Step', 'Triangle', 'Sine Burst', 'Spike'];
                        var running = true;

                        VizEngine.createSlider(controls, 'Diffusivity k', 0.05, 2.0, kDiff, 0.05, function(v) {
                            kDiff = v;
                        });

                        VizEngine.createSlider(controls, 'Speed', 0.1, 3.0, speed, 0.1, function(v) {
                            speed = v;
                        });

                        var icBtn = VizEngine.createButton(controls, 'IC: Step', function() {
                            icType = (icType + 1) % icNames.length;
                            icBtn.textContent = 'IC: ' + icNames[icType];
                            time = 0;
                            computeCoeffs();
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            time = 0;
                        });

                        // Initial condition functions
                        function ic(x) {
                            if (icType === 0) { // Step
                                return (x > 0.25 * L && x < 0.75 * L) ? 1.0 : 0.0;
                            } else if (icType === 1) { // Triangle
                                return (x < L / 2) ? 2 * x / L : 2 * (L - x) / L;
                            } else if (icType === 2) { // Sine burst
                                return Math.sin(3 * Math.PI * x / L);
                            } else { // Spike
                                var center = L / 2;
                                var w = L / 20;
                                return Math.exp(-((x - center) * (x - center)) / (2 * w * w));
                            }
                        }

                        // Fourier sine coefficients b_n = (2/L) int_0^L f(x) sin(n pi x/L) dx
                        var coeffs = [];
                        function computeCoeffs() {
                            coeffs = [];
                            var N = 500; // integration points
                            for (var n = 1; n <= nModes; n++) {
                                var sum = 0;
                                for (var j = 0; j < N; j++) {
                                    var x = (j + 0.5) * L / N;
                                    sum += ic(x) * Math.sin(n * Math.PI * x / L);
                                }
                                coeffs.push(2 * sum / N);
                            }
                        }
                        computeCoeffs();

                        // Evaluate solution at (x, t)
                        function solution(x, t) {
                            var u = 0;
                            for (var n = 0; n < nModes; n++) {
                                var npi = (n + 1) * Math.PI / L;
                                u += coeffs[n] * Math.sin((n + 1) * Math.PI * x / L) * Math.exp(-kDiff * npi * npi * t);
                            }
                            return u;
                        }

                        // Drawing area
                        var plotLeft = 60;
                        var plotRight = 530;
                        var plotTop = 40;
                        var plotBottom = 280;
                        var plotW = plotRight - plotLeft;
                        var plotH = plotBottom - plotTop;

                        function draw(ts) {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Time update
                            time += speed * 0.0005;

                            // Background grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var gx = 0; gx <= 10; gx++) {
                                var sx = plotLeft + gx * plotW / 10;
                                ctx.beginPath(); ctx.moveTo(sx, plotTop); ctx.lineTo(sx, plotBottom); ctx.stroke();
                            }
                            for (var gy = 0; gy <= 5; gy++) {
                                var sy = plotBottom - gy * plotH / 5;
                                ctx.beginPath(); ctx.moveTo(plotLeft, sy); ctx.lineTo(plotRight, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotRight, plotBottom); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotLeft, plotTop); ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('x', (plotLeft + plotRight) / 2, plotBottom + 8);
                            ctx.fillText('0', plotLeft, plotBottom + 8);
                            ctx.fillText('L', plotRight, plotBottom + 8);

                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            ctx.fillText('0', plotLeft - 6, plotBottom);
                            ctx.fillText('1', plotLeft - 6, plotBottom - plotH);

                            // Draw initial condition (faded)
                            ctx.strokeStyle = viz.colors.text + '44';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            var steps = 200;
                            for (var i = 0; i <= steps; i++) {
                                var x = i * L / steps;
                                var y = ic(x);
                                var sx = plotLeft + (x / L) * plotW;
                                var sy = plotBottom - y * plotH;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw current solution
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var x = i * L / steps;
                                var u = solution(x, time);
                                var sx = plotLeft + (x / L) * plotW;
                                var sy = plotBottom - u * plotH;
                                if (sy < plotTop - 10) sy = plotTop - 10;
                                if (sy > plotBottom + 10) sy = plotBottom + 10;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Color bar (temperature along rod)
                            var barY = plotBottom + 30;
                            var barH = 18;
                            for (var i = 0; i < plotW; i++) {
                                var x = (i / plotW) * L;
                                var u = solution(x, time);
                                var t = Math.max(0, Math.min(1, u));
                                // Blue (cold) to red (hot)
                                var r = Math.round(30 + 225 * t);
                                var g = Math.round(30 + 80 * (1 - Math.abs(t - 0.5) * 2));
                                var b = Math.round(230 - 200 * t);
                                ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + b + ')';
                                ctx.fillRect(plotLeft + i, barY, 1, barH);
                            }
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(plotLeft, barY, plotW, barH);

                            // Title and time
                            viz.screenText('Heat Diffusion: u(x, t)', viz.width / 2, 18, viz.colors.white, 15);
                            viz.screenText('t = ' + time.toFixed(3) + '   k = ' + kDiff.toFixed(2), viz.width / 2, plotBottom + 60, viz.colors.teal, 12);

                            // Legend
                            ctx.setLineDash([4, 4]);
                            ctx.strokeStyle = viz.colors.text + '44'; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotRight - 160, 18); ctx.lineTo(plotRight - 130, 18); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('IC', plotRight - 115, 18, viz.colors.text + '88', 10, 'left');

                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath(); ctx.moveTo(plotRight - 80, 18); ctx.lineTo(plotRight - 50, 18); ctx.stroke();
                            viz.screenText('u(x,t)', plotRight - 35, 18, viz.colors.blue, 10, 'left');
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A copper rod of length 1 m is initially at temperature \\(u(x,0) = 100\\sin(\\pi x)\\) degrees. Both ends are held at 0 degrees. Write down the solution without doing any Fourier expansion. (Why is no expansion needed?)',
                    hint: 'If the initial condition is already a single Fourier sine mode \\(\\sin(n\\pi x/L)\\), what is the corresponding time dependence?',
                    solution: 'The initial condition is already the \\(n=1\\) Fourier sine mode. The solution is \\(u(x,t) = 100\\sin(\\pi x)e^{-k\\pi^2 t}\\). No Fourier expansion is needed because the IC matches a single eigenfunction of the spatial operator.'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Deriving the Heat Equation
        // ================================================================
        {
            id: 'sec-derivation',
            title: 'Deriving the Heat Equation',
            content: `
<h2>Deriving the Heat Equation</h2>

<div class="env-block intuition">
    <div class="env-title">Two Physical Laws, One PDE</div>
    <div class="env-body">
        <p>The heat equation rests on two pillars: (1) <strong>conservation of energy</strong> (the heat in any segment changes only through flux at the endpoints), and (2) <strong>Fourier's law</strong> (heat flows from hot to cold, at a rate proportional to the temperature gradient). Together, they yield a single PDE.</p>
    </div>
</div>

<h3>Setup</h3>

<p>Consider a thin rod occupying the interval \\([0, L]\\). Let \\(u(x,t)\\) denote the temperature at position \\(x\\) and time \\(t\\). We assume:</p>
<ul>
    <li>The rod has constant density \\(\\rho\\), specific heat capacity \\(c\\), and thermal conductivity \\(\\kappa\\).</li>
    <li>The rod is insulated laterally (no heat escapes through the sides).</li>
    <li>Temperature varies only along the rod (one spatial dimension).</li>
</ul>

<h3>Conservation of Energy</h3>

<p>The total thermal energy stored in a segment \\([a, b]\\) of the rod is</p>
\\[
E(t) = \\int_a^b \\rho \\, c \\, u(x,t) \\, dx.
\\]

<p>Energy changes only through heat flux at the endpoints (and any internal source \\(Q(x,t)\\)):</p>
\\[
\\frac{dE}{dt} = -\\phi(b,t) + \\phi(a,t) + \\int_a^b Q(x,t) \\, dx,
\\]
<p>where \\(\\phi(x,t)\\) is the heat flux (energy per unit time flowing in the positive \\(x\\)-direction).</p>

<h3>Fourier's Law of Heat Conduction</h3>

<div class="env-block definition">
    <div class="env-title">Fourier's Law</div>
    <div class="env-body">
        <p>The heat flux is proportional to the negative temperature gradient:</p>
        \\[
        \\phi(x,t) = -\\kappa \\, u_x(x,t).
        \\]
        <p>The negative sign ensures that heat flows from hot to cold (in the direction of decreasing temperature).</p>
    </div>
</div>

<h3>The PDE</h3>

<p>Substituting Fourier's law into the energy balance and assuming smoothness so we can differentiate under the integral:</p>
\\[
\\int_a^b \\rho \\, c \\, u_t \\, dx = \\int_a^b \\kappa \\, u_{xx} \\, dx + \\int_a^b Q \\, dx.
\\]

<p>Since this holds for every subinterval \\([a,b]\\), the integrands must be equal:</p>

<div class="env-block theorem">
    <div class="env-title">The Heat Equation</div>
    <div class="env-body">
        <p>With thermal diffusivity \\(k = \\kappa / (\\rho c)\\):</p>
        \\[
        u_t = k \\, u_{xx} + f(x,t), \\qquad 0 < x < L, \\quad t > 0,
        \\]
        <p>where \\(f = Q/(\\rho c)\\) is a scaled source term. In the <strong>homogeneous</strong> case (no sources), \\(f = 0\\) and we get the fundamental form</p>
        \\[
        \\boxed{u_t = k \\, u_{xx}.}
        \\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Well-Posedness</div>
    <div class="env-body">
        <p>To determine \\(u\\) uniquely, we need:</p>
        <ul>
            <li><strong>Initial condition:</strong> \\(u(x, 0) = f(x)\\) for \\(0 \\le x \\le L\\).</li>
            <li><strong>Boundary conditions:</strong> conditions at \\(x = 0\\) and \\(x = L\\) for all \\(t > 0\\).</li>
        </ul>
        <p>The most common boundary conditions are:</p>
        <ul>
            <li><strong>Dirichlet:</strong> prescribed temperature, e.g., \\(u(0,t) = u(L,t) = 0\\).</li>
            <li><strong>Neumann:</strong> prescribed flux (insulated ends), e.g., \\(u_x(0,t) = u_x(L,t) = 0\\).</li>
        </ul>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Dimensional Analysis</div>
    <div class="env-body">
        <p>The equation \\(u_t = k u_{xx}\\) requires \\([k] = \\text{length}^2/\\text{time}\\). Thermal diffusivity of copper is about \\(1.1 \\times 10^{-4}\\) m\\(^2\\)/s, while for wood it is about \\(1.3 \\times 10^{-7}\\) m\\(^2\\)/s. This three-order-of-magnitude difference explains why a metal spoon heats up almost instantly in hot soup while a wooden spoon does not.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Verify that \\(u(x,t) = e^{-k\\pi^2 t}\\sin(\\pi x)\\) satisfies the heat equation \\(u_t = ku_{xx}\\) on \\([0,1]\\) with \\(u(0,t) = u(1,t) = 0\\).',
                    hint: 'Compute \\(u_t\\) and \\(u_{xx}\\) separately, then check they are related by the factor \\(k\\).',
                    solution: '\\(u_t = -k\\pi^2 e^{-k\\pi^2 t}\\sin(\\pi x)\\). \\(u_x = \\pi e^{-k\\pi^2 t}\\cos(\\pi x)\\). \\(u_{xx} = -\\pi^2 e^{-k\\pi^2 t}\\sin(\\pi x)\\). Then \\(ku_{xx} = -k\\pi^2 e^{-k\\pi^2 t}\\sin(\\pi x) = u_t\\). Boundary conditions: \\(u(0,t) = e^{-k\\pi^2 t}\\sin(0) = 0\\) and \\(u(1,t) = e^{-k\\pi^2 t}\\sin(\\pi) = 0\\). Verified.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Separation of Variables
        // ================================================================
        {
            id: 'sec-separation',
            title: 'Separation of Variables',
            content: `
<h2>Separation of Variables</h2>

<div class="env-block intuition">
    <div class="env-title">The Central Idea</div>
    <div class="env-body">
        <p>We guess that the solution can be written as a product of a function of \\(x\\) alone and a function of \\(t\\) alone: \\(u(x,t) = X(x)T(t)\\). Substituting into the PDE and dividing, we get a function of \\(x\\) equal to a function of \\(t\\). Since \\(x\\) and \\(t\\) are independent, both sides must equal the same constant. This splits one PDE into two ODEs.</p>
    </div>
</div>

<h3>The Separation Argument</h3>

<p>Assume \\(u(x,t) = X(x)T(t) \\neq 0\\). Substituting into \\(u_t = k u_{xx}\\):</p>
\\[
X(x) T'(t) = k \\, X''(x) T(t).
\\]

<p>Dividing both sides by \\(k \\, X(x) T(t)\\):</p>
\\[
\\frac{T'(t)}{k \\, T(t)} = \\frac{X''(x)}{X(x)}.
\\]

<p>The left side depends only on \\(t\\), the right side only on \\(x\\). For them to be equal for <em>all</em> \\(x\\) and \\(t\\), each must be a constant. Call it \\(-\\lambda\\):</p>

<div class="env-block definition">
    <div class="env-title">The Two ODEs</div>
    <div class="env-body">
        <p><strong>Spatial ODE (eigenvalue problem):</strong></p>
        \\[
        X''(x) + \\lambda \\, X(x) = 0
        \\]
        <p><strong>Temporal ODE:</strong></p>
        \\[
        T'(t) = -k\\lambda \\, T(t)
        \\]
    </div>
</div>

<p>The temporal ODE has solution \\(T(t) = Ce^{-k\\lambda t}\\). For the solution to remain bounded as \\(t \\to \\infty\\), we need \\(\\lambda > 0\\) (otherwise the temperature grows exponentially, which is physically absurd for the homogeneous equation).</p>

<h3>Why \\(-\\lambda\\)?</h3>

<p>The choice of the negative sign is a convention that makes \\(\\lambda\\) come out positive when the boundary conditions are of Dirichlet or Neumann type. With \\(\\lambda > 0\\):</p>
<ul>
    <li>The spatial equation \\(X'' + \\lambda X = 0\\) has oscillatory (sine/cosine) solutions.</li>
    <li>The temporal equation gives \\(T(t) = Ce^{-k\\lambda t}\\), an exponential decay.</li>
</ul>
<p>Physically: oscillatory in space, decaying in time. Exactly what we observe for heat diffusion.</p>

<h3>The Eigenvalue Problem</h3>

<p>The spatial equation \\(X'' + \\lambda X = 0\\), together with boundary conditions at \\(x = 0\\) and \\(x = L\\), forms a <strong>Sturm-Liouville eigenvalue problem</strong>. The values of \\(\\lambda\\) for which non-trivial solutions exist are the <strong>eigenvalues</strong>; the corresponding \\(X(x)\\) are the <strong>eigenfunctions</strong>.</p>

<p>Different boundary conditions yield different eigenvalues and eigenfunctions, as we explore in the next two sections.</p>

<div class="viz-placeholder" data-viz="viz-separation-modes"></div>
`,
            visualizations: [
                // === VIZ 2: Individual Fourier Modes Decaying ===
                {
                    id: 'viz-separation-modes',
                    title: 'Fourier Modes Decaying: Higher Modes Die First',
                    description: 'Each mode \\(\\sin(n\\pi x/L)e^{-kn^2\\pi^2 t/L^2}\\) decays at rate \\(kn^2\\pi^2/L^2\\). Higher modes (larger \\(n\\)) decay much faster. Use the slider to select a mode number and watch its time evolution.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 300, scale: 1
                        });

                        var L = 1.0;
                        var kDiff = 0.3;
                        var nMode = 1;
                        var time = 0;

                        VizEngine.createSlider(controls, 'Mode n', 1, 8, nMode, 1, function(v) {
                            nMode = Math.round(v);
                            time = 0;
                        });

                        VizEngine.createSlider(controls, 'Diffusivity k', 0.05, 1.0, kDiff, 0.05, function(v) {
                            kDiff = v;
                        });

                        VizEngine.createButton(controls, 'Reset', function() { time = 0; });

                        var plotLeft = 60, plotRight = 400, plotTop = 50, plotBottom = 280;
                        var plotW = plotRight - plotLeft, plotH = plotBottom - plotTop;

                        function draw(ts) {
                            viz.clear();
                            var ctx = viz.ctx;
                            time += 0.0005;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var gy = -2; gy <= 2; gy++) {
                                var sy = (plotTop + plotBottom) / 2 - gy * plotH / 4;
                                ctx.beginPath(); ctx.moveTo(plotLeft, sy); ctx.lineTo(plotRight, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(plotLeft, (plotTop + plotBottom) / 2); ctx.lineTo(plotRight, (plotTop + plotBottom) / 2); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotTop); ctx.lineTo(plotLeft, plotBottom); ctx.stroke();

                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('0', plotLeft, plotBottom + 4);
                            ctx.fillText('L', plotRight, plotBottom + 4);

                            var midY = (plotTop + plotBottom) / 2;
                            var ampScale = plotH / 2.5;

                            // Draw mode at t=0 (faded)
                            ctx.strokeStyle = viz.colors.text + '33'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = i / 200;
                                var y = Math.sin(nMode * Math.PI * x);
                                var sx = plotLeft + x * plotW;
                                var sy = midY - y * ampScale;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke(); ctx.setLineDash([]);

                            // Draw mode at current time
                            var decayRate = kDiff * nMode * nMode * Math.PI * Math.PI;
                            var amp = Math.exp(-decayRate * time);

                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = i / 200;
                                var y = amp * Math.sin(nMode * Math.PI * x);
                                var sx = plotLeft + x * plotW;
                                var sy = midY - y * ampScale;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Decay rate plot on right
                            var barLeft = 430, barRight = 540, barTop = 60, barBottom = 270;
                            var barW = barRight - barLeft;
                            var barH = barBottom - barTop;

                            viz.screenText('Decay rates', (barLeft + barRight) / 2, 42, viz.colors.white, 11);
                            viz.screenText('kn\u00B2\u03C0\u00B2/L\u00B2', (barLeft + barRight) / 2, barBottom + 16, viz.colors.text, 9);

                            // Draw decay rate bars for modes 1-8
                            var maxRate = kDiff * 64 * Math.PI * Math.PI;
                            for (var n = 1; n <= 8; n++) {
                                var rate = kDiff * n * n * Math.PI * Math.PI;
                                var bh = (rate / maxRate) * barH;
                                var bx = barLeft + (n - 1) * barW / 8;
                                var bw = barW / 8 - 2;
                                ctx.fillStyle = (n === nMode) ? viz.colors.blue : viz.colors.text + '44';
                                ctx.fillRect(bx, barBottom - bh, bw, bh);
                                ctx.fillStyle = (n === nMode) ? viz.colors.white : viz.colors.text;
                                ctx.font = '9px -apple-system,sans-serif';
                                ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                ctx.fillText(n.toString(), bx + bw / 2, barBottom + 2);
                            }

                            // Info
                            viz.screenText('Mode n = ' + nMode, viz.width / 2 - 60, 25, viz.colors.white, 14);
                            viz.screenText('Amplitude: ' + amp.toFixed(4), plotLeft + plotW / 2, plotBottom + 20, viz.colors.teal, 11);
                            viz.screenText('Decay rate: ' + decayRate.toFixed(2), plotLeft + plotW / 2, plotBottom + 36, viz.colors.orange, 11);
                            viz.screenText('t = ' + time.toFixed(3), plotLeft + plotW / 2, plotBottom + 52, viz.colors.text, 10);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Carry out the separation of variables for the <em>wave</em> equation \\(u_{tt} = c^2 u_{xx}\\) using the ansatz \\(u = X(x)T(t)\\). What ODEs do you get? How do they differ from the heat equation case?',
                    hint: 'You will get \\(T\'\'/T = c^2 X\'\'/X = -\\lambda c^2\\). The temporal ODE is now second-order.',
                    solution: 'Substituting \\(u = X(x)T(t)\\) gives \\(XT\'\' = c^2 X\'\'T\\), so \\(T\'\'/(c^2T) = X\'\'/X = -\\lambda\\). The spatial ODE is \\(X\'\' + \\lambda X = 0\\) (same as heat). The temporal ODE is \\(T\'\' + \\lambda c^2 T = 0\\), which is second-order with oscillatory solutions \\(T = A\\cos(\\sqrt{\\lambda}\\,ct) + B\\sin(\\sqrt{\\lambda}\\,ct)\\). The key difference: heat decays exponentially in time; waves oscillate forever.'
                },
                {
                    question: 'Why does taking the separation constant as \\(+\\lambda\\) (instead of \\(-\\lambda\\)) lead to physically unacceptable solutions for the heat equation?',
                    hint: 'Consider the temporal ODE with a positive separation constant.',
                    solution: 'If we set \\(T\'/kT = X\'\'/X = +\\lambda\\) with \\(\\lambda > 0\\), then \\(T\' = k\\lambda T\\), giving \\(T(t) = Ce^{k\\lambda t}\\), which grows exponentially. The temperature would blow up as \\(t \\to \\infty\\), violating the physical expectation that heat diffuses toward equilibrium. The spatial equation would give \\(X\'\' - \\lambda X = 0\\) with exponential (not oscillatory) solutions, which cannot satisfy periodic-type boundary conditions with non-trivial solutions.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Dirichlet Boundary Conditions
        // ================================================================
        {
            id: 'sec-dirichlet',
            title: 'Dirichlet BCs',
            content: `
<h2>Dirichlet Boundary Conditions</h2>

<div class="env-block intuition">
    <div class="env-title">Ends Held at Zero Temperature</div>
    <div class="env-body">
        <p>Imagine the ends of the rod are submerged in ice water, fixing the temperature at zero. The interior heat diffuses and gradually drains out through the endpoints. The temperature decays to zero everywhere.</p>
    </div>
</div>

<p>We solve the initial-boundary value problem:</p>
\\[
\\begin{cases}
u_t = k \\, u_{xx}, & 0 < x < L, \\; t > 0, \\\\
u(0, t) = 0, \\quad u(L, t) = 0, & t > 0, \\\\
u(x, 0) = f(x), & 0 \\le x \\le L.
\\end{cases}
\\]

<h3>Eigenvalue Problem</h3>

<p>From separation of variables, \\(X'' + \\lambda X = 0\\) with \\(X(0) = 0\\) and \\(X(L) = 0\\).</p>

<p>For \\(\\lambda > 0\\), the general solution is \\(X(x) = A\\cos(\\sqrt{\\lambda}\\,x) + B\\sin(\\sqrt{\\lambda}\\,x)\\).</p>
<ul>
    <li>\\(X(0) = 0\\) forces \\(A = 0\\), so \\(X(x) = B\\sin(\\sqrt{\\lambda}\\,x)\\).</li>
    <li>\\(X(L) = 0\\) forces \\(\\sin(\\sqrt{\\lambda}\\,L) = 0\\), so \\(\\sqrt{\\lambda}\\,L = n\\pi\\) for \\(n = 1, 2, 3, \\ldots\\)</li>
</ul>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.1 (Dirichlet Eigenvalues and Eigenfunctions)</div>
    <div class="env-body">
        <p>The eigenvalues are</p>
        \\[
        \\lambda_n = \\frac{n^2\\pi^2}{L^2}, \\qquad n = 1, 2, 3, \\ldots
        \\]
        <p>with corresponding eigenfunctions</p>
        \\[
        X_n(x) = \\sin\\!\\left(\\frac{n\\pi x}{L}\\right).
        \\]
    </div>
</div>

<h3>The Solution Formula</h3>

<p>Each eigenfunction generates a separated solution \\(u_n(x,t) = \\sin(n\\pi x/L) \\, e^{-kn^2\\pi^2 t/L^2}\\). By superposition:</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.2 (Fourier Sine Series Solution)</div>
    <div class="env-body">
        \\[
        u(x,t) = \\sum_{n=1}^{\\infty} b_n \\sin\\!\\left(\\frac{n\\pi x}{L}\\right) e^{-k n^2 \\pi^2 t / L^2},
        \\]
        <p>where the Fourier sine coefficients are determined by the initial condition:</p>
        \\[
        b_n = \\frac{2}{L} \\int_0^L f(x) \\sin\\!\\left(\\frac{n\\pi x}{L}\\right) dx.
        \\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Smoothing Effect</div>
    <div class="env-body">
        <p>The factor \\(e^{-kn^2\\pi^2 t/L^2}\\) is the key to the heat equation's remarkable smoothing property. At any \\(t > 0\\) (no matter how small), the exponential decay in \\(n^2\\) ensures that the Fourier series converges absolutely and uniformly, even if the initial data \\(f(x)\\) is discontinuous. The heat equation instantly smooths any initial condition to a \\(C^\\infty\\) function.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Step Function Initial Data</div>
    <div class="env-body">
        <p>Let \\(L = 1\\) and \\(f(x) = 1\\) for \\(0 < x < 1\\). Then</p>
        \\[
        b_n = 2\\int_0^1 \\sin(n\\pi x)\\,dx = \\frac{2}{n\\pi}(1 - \\cos(n\\pi)) = \\begin{cases} 4/(n\\pi) & n \\text{ odd} \\\\ 0 & n \\text{ even}. \\end{cases}
        \\]
        <p>The solution is \\(u(x,t) = \\frac{4}{\\pi}\\sum_{n \\text{ odd}} \\frac{1}{n}\\sin(n\\pi x)e^{-kn^2\\pi^2 t}\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-mode-superposition"></div>
<div class="viz-placeholder" data-viz="viz-dirichlet-heat"></div>
`,
            visualizations: [
                // === VIZ 3: Mode Superposition ===
                {
                    id: 'viz-mode-superposition',
                    title: 'Building the Solution Mode by Mode',
                    description: 'Add Fourier sine modes one at a time. At \\(t=0\\) you see the Fourier series approximation build up to the initial condition. Then watch it evolve: higher modes decay first, leaving only the fundamental.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 300, scale: 1
                        });

                        var L = 1.0;
                        var kDiff = 0.3;
                        var maxMode = 1;
                        var time = 0;
                        var running = true;

                        var modeSlider = VizEngine.createSlider(controls, 'Modes', 1, 20, maxMode, 1, function(v) {
                            maxMode = Math.round(v);
                        });

                        VizEngine.createButton(controls, 'Reset t=0', function() { time = 0; });
                        VizEngine.createButton(controls, 'Pause/Play', function() { running = !running; });

                        // Step function IC: b_n = 4/(n*pi) for odd n, 0 for even
                        function coeff(n) {
                            if (n % 2 === 0) return 0;
                            return 4.0 / (n * Math.PI);
                        }

                        function ic(x) {
                            return (x > 0.001 && x < 0.999) ? 1.0 : 0.0;
                        }

                        var plotLeft = 60, plotRight = 530, plotTop = 50, plotBottom = 290;
                        var plotW = plotRight - plotLeft, plotH = plotBottom - plotTop;

                        function draw(ts) {
                            viz.clear();
                            var ctx = viz.ctx;

                            if (running) time += 0.0003;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var gy = 0; gy <= 4; gy++) {
                                var sy = plotBottom - gy * plotH / 4;
                                ctx.beginPath(); ctx.moveTo(plotLeft, sy); ctx.lineTo(plotRight, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotRight, plotBottom); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotLeft, plotTop); ctx.stroke();

                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            ctx.fillText('0', plotLeft, plotBottom + 4);
                            ctx.fillText('L', plotRight, plotBottom + 4);

                            // Draw IC (dashed)
                            ctx.strokeStyle = viz.colors.text + '44'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotBottom);
                            ctx.lineTo(plotLeft, plotBottom - plotH * 0.85);
                            ctx.lineTo(plotRight, plotBottom - plotH * 0.85);
                            ctx.lineTo(plotRight, plotBottom);
                            ctx.stroke(); ctx.setLineDash([]);

                            // Draw individual modes (faded)
                            var modeColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.green, viz.colors.red, viz.colors.yellow, viz.colors.pink];
                            for (var n = 1; n <= Math.min(maxMode, 5); n++) {
                                var bn = coeff(n);
                                if (Math.abs(bn) < 0.001) continue;
                                var decay = Math.exp(-kDiff * n * n * Math.PI * Math.PI * time);
                                ctx.strokeStyle = modeColors[(n - 1) % modeColors.length] + '55';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                for (var i = 0; i <= 200; i++) {
                                    var x = i / 200;
                                    var y = bn * Math.sin(n * Math.PI * x) * decay;
                                    var sx = plotLeft + x * plotW;
                                    var sy = plotBottom - y * plotH * 0.85;
                                    if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                            }

                            // Draw sum
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = i / 200;
                                var u = 0;
                                for (var n = 1; n <= maxMode; n++) {
                                    var bn = coeff(n);
                                    var decay = Math.exp(-kDiff * n * n * Math.PI * Math.PI * time);
                                    u += bn * Math.sin(n * Math.PI * x) * decay;
                                }
                                var sx = plotLeft + x * plotW;
                                var sy = plotBottom - u * plotH * 0.85;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Info
                            viz.screenText('Fourier Sine Series: ' + maxMode + ' mode' + (maxMode > 1 ? 's' : ''), viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('t = ' + time.toFixed(4), viz.width / 2, plotBottom + 22, viz.colors.teal, 11);
                            viz.screenText(running ? 'Playing' : 'Paused', viz.width / 2, plotBottom + 38, running ? viz.colors.green : viz.colors.orange, 10);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                },

                // === VIZ 4: Dirichlet BCs Animated ===
                {
                    id: 'viz-dirichlet-heat',
                    title: 'Dirichlet Problem: Fixed Ends at Zero',
                    description: 'The endpoints are pinned at \\(u=0\\). Heat drains through both ends. The initial triangle profile smoothly decays to the zero function. Watch how the solution remains zero at the boundaries for all time.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 60, originY: 270, scale: 1
                        });

                        var L = 1.0;
                        var kDiff = 0.3;
                        var time = 0;
                        var nModes = 30;

                        VizEngine.createSlider(controls, 'k', 0.05, 1.5, kDiff, 0.05, function(v) { kDiff = v; });
                        VizEngine.createButton(controls, 'Reset', function() { time = 0; });

                        // Triangle IC: f(x) = 2x for x<1/2, 2(1-x) for x>=1/2
                        // b_n = (8/(n^2 pi^2)) sin(n pi/2)
                        function coeff(n) {
                            return 8.0 / (n * n * Math.PI * Math.PI) * Math.sin(n * Math.PI / 2);
                        }

                        var plotLeft = 60, plotRight = 530, plotTop = 40, plotBottom = 250;
                        var plotW = plotRight - plotLeft, plotH = plotBottom - plotTop;

                        function draw(ts) {
                            viz.clear();
                            var ctx = viz.ctx;
                            time += 0.0004;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var gy = 0; gy <= 4; gy++) {
                                var sy = plotBottom - gy * plotH / 4;
                                ctx.beginPath(); ctx.moveTo(plotLeft, sy); ctx.lineTo(plotRight, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotRight, plotBottom); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotLeft, plotTop); ctx.stroke();

                            // Boundary markers
                            ctx.fillStyle = viz.colors.red;
                            ctx.beginPath(); ctx.arc(plotLeft, plotBottom, 5, 0, Math.PI * 2); ctx.fill();
                            ctx.beginPath(); ctx.arc(plotRight, plotBottom, 5, 0, Math.PI * 2); ctx.fill();
                            viz.screenText('u=0', plotLeft - 5, plotBottom + 14, viz.colors.red, 10, 'center');
                            viz.screenText('u=0', plotRight + 5, plotBottom + 14, viz.colors.red, 10, 'center');

                            // IC (dashed triangle)
                            ctx.strokeStyle = viz.colors.text + '33'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotBottom);
                            ctx.lineTo(plotLeft + plotW / 2, plotBottom - plotH * 0.9);
                            ctx.lineTo(plotRight, plotBottom);
                            ctx.stroke(); ctx.setLineDash([]);

                            // Solution
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = i / 200;
                                var u = 0;
                                for (var n = 1; n <= nModes; n++) {
                                    u += coeff(n) * Math.sin(n * Math.PI * x) * Math.exp(-kDiff * n * n * Math.PI * Math.PI * time);
                                }
                                var sx = plotLeft + x * plotW;
                                var sy = plotBottom - u * plotH * 0.9;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            viz.screenText('Dirichlet: u(0,t) = u(L,t) = 0', viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('t = ' + time.toFixed(3) + '   k = ' + kDiff.toFixed(2), viz.width / 2, plotBottom + 35, viz.colors.teal, 11);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the solution to the heat equation on \\([0, \\pi]\\) with \\(u(0,t) = u(\\pi,t) = 0\\) and initial condition \\(u(x,0) = \\sin(x) + 3\\sin(2x)\\).',
                    hint: 'The initial condition is already in the form of a Fourier sine series. What are the coefficients \\(b_1\\) and \\(b_2\\)?',
                    solution: 'With \\(L = \\pi\\), the eigenfunctions are \\(\\sin(nx)\\). The IC gives \\(b_1 = 1\\), \\(b_2 = 3\\), \\(b_n = 0\\) for \\(n \\ge 3\\). The solution is \\(u(x,t) = \\sin(x)e^{-kt} + 3\\sin(2x)e^{-4kt}\\). The second mode (\\(n=2\\)) decays four times faster than the first.'
                },
                {
                    question: 'Compute the Fourier sine coefficients \\(b_n\\) for the initial condition \\(f(x) = x(L-x)\\) on \\([0, L]\\). Show that \\(b_n = 0\\) for even \\(n\\).',
                    hint: 'Integrate \\(\\frac{2}{L}\\int_0^L x(L-x)\\sin(n\\pi x/L)\\,dx\\) using integration by parts twice. Alternatively, use the substitution \\(x \\to L-x\\) to see why even coefficients vanish.',
                    solution: 'By integration by parts (twice), \\(b_n = \\frac{2}{L}\\int_0^L x(L-x)\\sin(n\\pi x/L)\\,dx = \\frac{8L^2}{n^3\\pi^3}\\) for odd \\(n\\), and \\(b_n = 0\\) for even \\(n\\). The vanishing of even coefficients follows from symmetry: \\(f(x) = f(L-x)\\), so the function is symmetric about \\(x = L/2\\), and \\(\\sin(n\\pi x/L)\\) is antisymmetric about \\(L/2\\) when \\(n\\) is even.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Neumann Boundary Conditions
        // ================================================================
        {
            id: 'sec-neumann',
            title: 'Neumann BCs',
            content: `
<h2>Neumann Boundary Conditions</h2>

<div class="env-block intuition">
    <div class="env-title">Insulated Ends</div>
    <div class="env-body">
        <p>If the ends of the rod are perfectly insulated, no heat escapes. The total thermal energy is conserved, so the temperature must approach a constant (the spatial average of the initial condition) as \\(t \\to \\infty\\). Neumann conditions \\(u_x(0,t) = u_x(L,t) = 0\\) encode "zero flux" at the boundaries.</p>
    </div>
</div>

<p>We now solve:</p>
\\[
\\begin{cases}
u_t = k \\, u_{xx}, & 0 < x < L, \\; t > 0, \\\\
u_x(0, t) = 0, \\quad u_x(L, t) = 0, & t > 0, \\\\
u(x, 0) = f(x), & 0 \\le x \\le L.
\\end{cases}
\\]

<h3>Eigenvalue Problem</h3>

<p>The spatial ODE is the same: \\(X'' + \\lambda X = 0\\). Now \\(X'(0) = 0\\) and \\(X'(L) = 0\\).</p>
<ul>
    <li>\\(X'(0) = 0\\) forces \\(B = 0\\), giving \\(X(x) = A\\cos(\\sqrt{\\lambda}\\,x)\\).</li>
    <li>\\(X'(L) = 0\\) forces \\(\\sin(\\sqrt{\\lambda}\\,L) = 0\\), so \\(\\sqrt{\\lambda}\\,L = n\\pi\\) for \\(n = 0, 1, 2, \\ldots\\)</li>
</ul>

<p>Note: \\(n = 0\\) is now allowed, giving \\(\\lambda_0 = 0\\) and \\(X_0(x) = 1\\) (the constant function).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.3 (Neumann Eigenvalues and Eigenfunctions)</div>
    <div class="env-body">
        <p>The eigenvalues are</p>
        \\[
        \\lambda_n = \\frac{n^2\\pi^2}{L^2}, \\qquad n = 0, 1, 2, \\ldots
        \\]
        <p>with eigenfunctions</p>
        \\[
        X_n(x) = \\cos\\!\\left(\\frac{n\\pi x}{L}\\right).
        \\]
    </div>
</div>

<h3>The Solution Formula</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.4 (Fourier Cosine Series Solution)</div>
    <div class="env-body">
        \\[
        u(x,t) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty} a_n \\cos\\!\\left(\\frac{n\\pi x}{L}\\right) e^{-k n^2 \\pi^2 t / L^2},
        \\]
        <p>with Fourier cosine coefficients</p>
        \\[
        a_n = \\frac{2}{L} \\int_0^L f(x) \\cos\\!\\left(\\frac{n\\pi x}{L}\\right) dx, \\qquad n = 0, 1, 2, \\ldots
        \\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Conservation of Energy</div>
    <div class="env-body">
        <p>As \\(t \\to \\infty\\), all terms with \\(n \\ge 1\\) decay to zero, leaving</p>
        \\[
        u(x,t) \\to \\frac{a_0}{2} = \\frac{1}{L}\\int_0^L f(x)\\,dx.
        \\]
        <p>This is the spatial average of the initial temperature. Since no heat escapes through insulated ends, the average temperature is conserved for all time.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Linear Initial Temperature</div>
    <div class="env-body">
        <p>Let \\(f(x) = x\\) on \\([0, L]\\). Then</p>
        \\[a_0 = \\frac{2}{L}\\int_0^L x\\,dx = L,\\]
        \\[a_n = \\frac{2}{L}\\int_0^L x\\cos\\!\\left(\\frac{n\\pi x}{L}\\right)dx = \\frac{2L}{n^2\\pi^2}(\\cos(n\\pi) - 1) = \\begin{cases} -4L/(n^2\\pi^2) & n \\text{ odd}, \\\\ 0 & n \\text{ even}.\\end{cases}\\]
        <p>The solution approaches \\(L/2\\) (the average of a linear function on \\([0,L]\\)) as \\(t \\to \\infty\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-neumann-heat"></div>
`,
            visualizations: [
                // === VIZ 5: Neumann BCs ===
                {
                    id: 'viz-neumann-heat',
                    title: 'Neumann Problem: Insulated Ends',
                    description: 'With insulated ends, the temperature approaches the average of the initial condition (shown as a dashed horizontal line). No heat escapes; the total energy is conserved.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 60, originY: 280, scale: 1
                        });

                        var L = 1.0;
                        var kDiff = 0.3;
                        var time = 0;
                        var nModes = 30;

                        VizEngine.createSlider(controls, 'k', 0.05, 1.5, kDiff, 0.05, function(v) { kDiff = v; });
                        VizEngine.createButton(controls, 'Reset', function() { time = 0; });

                        // IC: f(x) = 1 - 4*(x - 0.5)^2 (inverted parabola offset)
                        // Actually let's use something more interesting: step up then down
                        // f(x) = 0.2 for x<0.3, 1.0 for 0.3<x<0.7, 0.2 for x>0.7
                        function ic(x) {
                            return (x > 0.3 && x < 0.7) ? 1.0 : 0.2;
                        }

                        // Numerically compute cosine coefficients
                        var coeffs = [];
                        var N = 500;
                        for (var n = 0; n <= nModes; n++) {
                            var sum = 0;
                            for (var j = 0; j < N; j++) {
                                var x = (j + 0.5) / N;
                                sum += ic(x) * Math.cos(n * Math.PI * x);
                            }
                            coeffs.push(2 * sum / N);
                        }
                        var avgTemp = coeffs[0] / 2;

                        var plotLeft = 60, plotRight = 530, plotTop = 40, plotBottom = 260;
                        var plotW = plotRight - plotLeft, plotH = plotBottom - plotTop;

                        function draw(ts) {
                            viz.clear();
                            var ctx = viz.ctx;
                            time += 0.0004;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var gy = 0; gy <= 5; gy++) {
                                var sy = plotBottom - gy * plotH / 5;
                                ctx.beginPath(); ctx.moveTo(plotLeft, sy); ctx.lineTo(plotRight, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotRight, plotBottom); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotLeft, plotTop); ctx.stroke();

                            // Insulated end markers
                            ctx.fillStyle = viz.colors.orange;
                            var markSize = 8;
                            // Left end insulation mark
                            ctx.fillRect(plotLeft - 4, plotTop, 4, plotH);
                            ctx.fillStyle = viz.colors.orange + '44';
                            ctx.fillRect(plotLeft - 4, plotTop, 4, plotH);
                            // Right end
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(plotRight, plotTop, 4, plotH);
                            ctx.fillStyle = viz.colors.orange + '44';
                            ctx.fillRect(plotRight, plotTop, 4, plotH);
                            viz.screenText('u\u2093=0', plotLeft - 10, plotTop - 10, viz.colors.orange, 9, 'center');
                            viz.screenText('u\u2093=0', plotRight + 10, plotTop - 10, viz.colors.orange, 9, 'center');

                            // Average temperature line
                            var avgY = plotBottom - avgTemp * plotH;
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 1; ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(plotLeft, avgY); ctx.lineTo(plotRight, avgY); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('avg = ' + avgTemp.toFixed(2), plotRight + 5, avgY, viz.colors.teal, 9, 'left');

                            // IC (faded)
                            ctx.strokeStyle = viz.colors.text + '33'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = i / 200;
                                var y = ic(x);
                                var sx = plotLeft + x * plotW;
                                var sy = plotBottom - y * plotH;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke(); ctx.setLineDash([]);

                            // Solution
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = i / 200;
                                var u = coeffs[0] / 2;
                                for (var n = 1; n <= nModes; n++) {
                                    u += coeffs[n] * Math.cos(n * Math.PI * x) * Math.exp(-kDiff * n * n * Math.PI * Math.PI * time);
                                }
                                var sx = plotLeft + x * plotW;
                                var sy = plotBottom - u * plotH;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            viz.screenText('Neumann: u\u2093(0,t) = u\u2093(L,t) = 0  (insulated)', viz.width / 2, 18, viz.colors.white, 14);
                            viz.screenText('t = ' + time.toFixed(3) + '   k = ' + kDiff.toFixed(2), viz.width / 2, plotBottom + 22, viz.colors.teal, 11);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the total heat energy \\(E(t) = \\int_0^L u(x,t)\\,dx\\) is conserved when \\(u_x(0,t) = u_x(L,t) = 0\\).',
                    hint: 'Differentiate \\(E(t)\\) under the integral sign and use the PDE \\(u_t = ku_{xx}\\).',
                    solution: '\\(E\'(t) = \\int_0^L u_t\\,dx = k\\int_0^L u_{xx}\\,dx = k[u_x(L,t) - u_x(0,t)] = 0\\) by the Neumann conditions. So \\(E(t) = E(0) = \\int_0^L f(x)\\,dx\\) for all \\(t \\ge 0\\).'
                },
                {
                    question: 'Solve the Neumann problem on \\([0, \\pi]\\) with \\(f(x) = \\cos(2x) + 3\\).',
                    hint: 'The initial condition is already a Fourier cosine series. Identify the coefficients \\(a_0, a_2\\).',
                    solution: 'The IC gives \\(a_0/2 = 3\\), so \\(a_0 = 6\\). Also \\(a_2 = 1\\) and all other \\(a_n = 0\\). The solution is \\(u(x,t) = 3 + \\cos(2x)e^{-4kt}\\). As \\(t \\to \\infty\\), \\(u \\to 3\\), the average temperature.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Nonhomogeneous Problems
        // ================================================================
        {
            id: 'sec-nonhomogeneous',
            title: 'Nonhomogeneous Problems',
            content: `
<h2>Nonhomogeneous Problems</h2>

<div class="env-block intuition">
    <div class="env-title">Steady State + Transient</div>
    <div class="env-body">
        <p>When the boundary conditions are non-zero (say the ends are held at different constant temperatures), the solution does not decay to zero. Instead, it approaches a <strong>steady state</strong>, a time-independent solution that satisfies the boundary conditions. We decompose: \\(u = u_\\text{ss} + v\\), where \\(v\\) satisfies the homogeneous problem.</p>
    </div>
</div>

<h3>Nonhomogeneous Boundary Conditions</h3>

<p>Consider the problem with non-zero endpoint temperatures:</p>
\\[
\\begin{cases}
u_t = k u_{xx}, & 0 < x < L, \\; t > 0, \\\\
u(0, t) = T_0, \\quad u(L, t) = T_1, & t > 0, \\\\
u(x, 0) = f(x).
\\end{cases}
\\]

<h3>Step 1: Find the Steady State</h3>

<p>The steady-state solution \\(u_\\text{ss}(x)\\) satisfies \\(u_t = 0\\), so \\(u_{xx} = 0\\). This gives a linear function:</p>
\\[
u_\\text{ss}(x) = T_0 + (T_1 - T_0)\\frac{x}{L}.
\\]

<h3>Step 2: Solve for the Transient</h3>

<p>Let \\(v(x,t) = u(x,t) - u_\\text{ss}(x)\\). Then:</p>
\\[
\\begin{cases}
v_t = k v_{xx}, & 0 < x < L, \\; t > 0, \\\\
v(0, t) = 0, \\quad v(L, t) = 0, & t > 0, \\\\
v(x, 0) = f(x) - u_\\text{ss}(x).
\\end{cases}
\\]

<p>This is exactly the Dirichlet problem we already solved. The transient \\(v\\) decays to zero, so \\(u \\to u_\\text{ss}\\) as \\(t \\to \\infty\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 4.5 (Steady-State Decomposition)</div>
    <div class="env-body">
        <p>The solution to the nonhomogeneous boundary problem is</p>
        \\[
        u(x,t) = u_\\text{ss}(x) + \\sum_{n=1}^\\infty b_n \\sin\\!\\left(\\frac{n\\pi x}{L}\\right) e^{-kn^2\\pi^2 t/L^2},
        \\]
        <p>where \\(b_n = \\frac{2}{L}\\int_0^L [f(x) - u_\\text{ss}(x)]\\sin(n\\pi x/L)\\,dx\\).</p>
    </div>
</div>

<h3>Source Term</h3>

<p>When there is a heat source \\(f(x,t)\\) (the nonhomogeneous equation \\(u_t = ku_{xx} + f\\)), the solution can be built using eigenfunction expansion. We expand \\(u(x,t) = \\sum T_n(t)X_n(x)\\) and \\(f(x,t) = \\sum f_n(t)X_n(x)\\), leading to forced ODEs \\(T_n' + k\\lambda_n T_n = f_n(t)\\) that can be solved by variation of parameters.</p>

<div class="viz-placeholder" data-viz="viz-steady-state"></div>
`,
            visualizations: [
                // === VIZ 6: Steady State + Transient Decomposition ===
                {
                    id: 'viz-steady-state',
                    title: 'Steady State + Transient Decomposition',
                    description: 'Decompose the solution into a steady-state part (linear, time-independent) and a transient part (decaying Fourier series). Adjust the endpoint temperatures \\(T_0\\) and \\(T_1\\) with sliders.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 310, scale: 1
                        });

                        var L = 1.0;
                        var kDiff = 0.3;
                        var T0 = 0.2;
                        var T1 = 0.8;
                        var time = 0;
                        var nModes = 30;

                        VizEngine.createSlider(controls, 'T\u2080 (left)', 0, 1, T0, 0.05, function(v) {
                            T0 = v; computeCoeffs();
                        });
                        VizEngine.createSlider(controls, 'T\u2081 (right)', 0, 1, T1, 0.05, function(v) {
                            T1 = v; computeCoeffs();
                        });
                        VizEngine.createButton(controls, 'Reset', function() { time = 0; });

                        // IC: triangle centered at 0.5, max = 1
                        function ic(x) {
                            return (x < 0.5) ? 2 * x : 2 * (1 - x);
                        }

                        function steadyState(x) {
                            return T0 + (T1 - T0) * x / L;
                        }

                        var coeffs = [];
                        function computeCoeffs() {
                            coeffs = [];
                            var N = 500;
                            for (var n = 1; n <= nModes; n++) {
                                var sum = 0;
                                for (var j = 0; j < N; j++) {
                                    var x = (j + 0.5) / N;
                                    sum += (ic(x) - steadyState(x)) * Math.sin(n * Math.PI * x);
                                }
                                coeffs.push(2 * sum / N);
                            }
                            time = 0;
                        }
                        computeCoeffs();

                        var plotLeft = 60, plotRight = 530, plotTop = 40, plotBottom = 280;
                        var plotW = plotRight - plotLeft, plotH = plotBottom - plotTop;

                        function draw(ts) {
                            viz.clear();
                            var ctx = viz.ctx;
                            time += 0.0004;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var gy = 0; gy <= 5; gy++) {
                                var sy = plotBottom - gy * plotH / 5;
                                ctx.beginPath(); ctx.moveTo(plotLeft, sy); ctx.lineTo(plotRight, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotRight, plotBottom); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBottom); ctx.lineTo(plotLeft, plotTop); ctx.stroke();

                            // Steady state (orange dashed)
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            var ssLeft = plotBottom - T0 * plotH;
                            var ssRight = plotBottom - T1 * plotH;
                            ctx.moveTo(plotLeft, ssLeft);
                            ctx.lineTo(plotRight, ssRight);
                            ctx.stroke(); ctx.setLineDash([]);

                            // IC (faded)
                            ctx.strokeStyle = viz.colors.text + '33'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = i / 200;
                                var y = ic(x);
                                var sx = plotLeft + x * plotW;
                                var sy = plotBottom - y * plotH;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke(); ctx.setLineDash([]);

                            // Full solution (blue)
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = i / 200;
                                var u = steadyState(x);
                                for (var n = 0; n < nModes; n++) {
                                    u += coeffs[n] * Math.sin((n + 1) * Math.PI * x) * Math.exp(-kDiff * (n + 1) * (n + 1) * Math.PI * Math.PI * time);
                                }
                                var sx = plotLeft + x * plotW;
                                var sy = plotBottom - u * plotH;
                                if (sy < plotTop - 10) sy = plotTop - 10;
                                if (sy > plotBottom + 10) sy = plotBottom + 10;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Boundary markers
                            ctx.fillStyle = viz.colors.red;
                            ctx.beginPath(); ctx.arc(plotLeft, plotBottom - T0 * plotH, 4, 0, Math.PI * 2); ctx.fill();
                            ctx.beginPath(); ctx.arc(plotRight, plotBottom - T1 * plotH, 4, 0, Math.PI * 2); ctx.fill();

                            // Legend
                            viz.screenText('u(x,t) = u\u209B\u209B(x) + transient', viz.width / 2, 18, viz.colors.white, 14);

                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]);
                            ctx.beginPath(); ctx.moveTo(plotLeft + 10, plotBottom + 20); ctx.lineTo(plotLeft + 40, plotBottom + 20); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('Steady state', plotLeft + 90, plotBottom + 20, viz.colors.orange, 10, 'center');

                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath(); ctx.moveTo(plotLeft + 150, plotBottom + 20); ctx.lineTo(plotLeft + 180, plotBottom + 20); ctx.stroke();
                            viz.screenText('u(x,t)', plotLeft + 210, plotBottom + 20, viz.colors.blue, 10, 'center');

                            viz.screenText('t = ' + time.toFixed(3), viz.width / 2, plotBottom + 42, viz.colors.teal, 11);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A rod of length 1 has \\(u(0,t) = 0\\) and \\(u(1,t) = 100\\), with \\(u(x,0) = 100x^2\\). Find the steady-state solution and write down the formula for the transient part.',
                    hint: 'The steady state satisfies \\(u_{xx} = 0\\) with the given boundary conditions. The transient \\(v = u - u_{ss}\\) has homogeneous BCs.',
                    solution: 'The steady state is \\(u_{ss}(x) = 100x\\). The transient \\(v(x,0) = 100x^2 - 100x = 100x(x-1)\\). The transient is \\(v(x,t) = \\sum_{n=1}^\\infty b_n \\sin(n\\pi x)e^{-kn^2\\pi^2 t}\\) where \\(b_n = 2\\int_0^1 100x(x-1)\\sin(n\\pi x)\\,dx\\). By integration by parts, \\(b_n = -400/(n^3\\pi^3)\\) for odd \\(n\\) (and 0 for even \\(n\\), by symmetry of \\(x(x-1)\\) about \\(x=1/2\\)).'
                },
                {
                    question: 'Explain physically why the steady-state temperature in a rod with no sources must be a linear function of \\(x\\).',
                    hint: 'In steady state, the heat flux \\(\\phi = -\\kappa u_x\\) must be constant along the rod (why?).',
                    solution: 'In steady state, \\(u_t = 0\\) so \\(u_{xx} = 0\\). This means the flux \\(\\phi = -\\kappa u_x\\) has zero divergence, i.e., \\(\\phi\\) is constant. Constant flux means constant \\(u_x\\), so \\(u\\) is linear. Physically: in equilibrium without sources, the same amount of heat per unit time flows through every cross-section of the rod. A non-constant gradient would mean more heat enters a segment than leaves (or vice versa), causing the temperature to change, contradicting the steady-state assumption.'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Looking Ahead
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Looking Ahead',
            content: `
<h2>Looking Ahead</h2>

<p>We have seen how the heat equation on a finite rod is solved completely by Fourier series. The key ingredients were:</p>
<ol>
    <li><strong>Separation of variables</strong> to reduce the PDE to two ODEs.</li>
    <li><strong>Boundary conditions</strong> to select eigenvalues and eigenfunctions (sine or cosine series).</li>
    <li><strong>Superposition</strong> to build the general solution from modes, each decaying exponentially.</li>
    <li><strong>Fourier coefficients</strong> from the initial condition to determine the amplitudes.</li>
</ol>

<p>Several natural questions arise, each leading to deeper chapters:</p>

<h3>What about an infinite rod?</h3>
<p>If \\(L \\to \\infty\\), the discrete eigenvalues \\(n^2\\pi^2/L^2\\) merge into a continuum, and the Fourier series becomes a Fourier integral. This leads to the <strong>heat kernel</strong> \\(G(x,t) = (4\\pi kt)^{-1/2}e^{-x^2/(4kt)}\\), a Gaussian that spreads with time. We explore this in Chapter 5.</p>

<h3>Is the solution unique?</h3>
<p>The <strong>maximum principle</strong> for parabolic equations guarantees that the solution we found is the only one. Moreover, the maximum of \\(u\\) over the domain occurs either at \\(t=0\\) or on the boundary, never in the interior for \\(t > 0\\). This is Chapter 6.</p>

<h3>What about higher dimensions?</h3>
<p>Separation of variables extends to rectangles, disks, and other domains. On a rectangle, we separate into two spatial directions; on a disk, we use polar coordinates and Bessel functions. This is Chapter 13.</p>

<h3>Comparing Diffusivities</h3>

<p>The diffusivity \\(k\\) controls how fast equilibrium is reached. High \\(k\\) (metals) means fast equalization; low \\(k\\) (insulators) means slow. The visualization below lets you compare two rods with different diffusivities side by side.</p>

<div class="viz-placeholder" data-viz="viz-diffusivity-comparison"></div>
`,
            visualizations: [
                // === VIZ 7: Diffusivity Comparison ===
                {
                    id: 'viz-diffusivity-comparison',
                    title: 'Diffusivity Comparison: Same IC, Different k',
                    description: 'Two rods start with the same initial condition but different thermal diffusivities. Watch how the higher-\\(k\\) rod reaches equilibrium much faster.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 60, originY: 350, scale: 1
                        });

                        var L = 1.0;
                        var k1 = 0.2;
                        var k2 = 1.0;
                        var time = 0;
                        var nModes = 30;

                        VizEngine.createSlider(controls, 'k\u2081 (blue)', 0.05, 2.0, k1, 0.05, function(v) { k1 = v; });
                        VizEngine.createSlider(controls, 'k\u2082 (orange)', 0.05, 2.0, k2, 0.05, function(v) { k2 = v; });
                        VizEngine.createButton(controls, 'Reset', function() { time = 0; });

                        // IC: triangle
                        function ic(x) {
                            return (x < 0.5) ? 2 * x : 2 * (1 - x);
                        }

                        // Sine coefficients for triangle
                        // b_n = 8/(n^2 pi^2) sin(n pi/2)
                        function coeff(n) {
                            return 8.0 / (n * n * Math.PI * Math.PI) * Math.sin(n * Math.PI / 2);
                        }

                        // Plot areas: two stacked plots
                        var plotLeft = 60, plotRight = 530;
                        var plot1Top = 30, plot1Bottom = 175;
                        var plot2Top = 210, plot2Bottom = 355;
                        var plotW = plotRight - plotLeft;
                        var plotH = plot1Bottom - plot1Top;

                        function drawPlot(ctx, pTop, pBottom, kVal, color, label) {
                            var pH = pBottom - pTop;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var gy = 0; gy <= 4; gy++) {
                                var sy = pBottom - gy * pH / 4;
                                ctx.beginPath(); ctx.moveTo(plotLeft, sy); ctx.lineTo(plotRight, sy); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotLeft, pBottom); ctx.lineTo(plotRight, pBottom); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotLeft, pBottom); ctx.lineTo(plotLeft, pTop); ctx.stroke();

                            // IC (dashed)
                            ctx.strokeStyle = viz.colors.text + '33'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = i / 200;
                                var y = ic(x);
                                var sx = plotLeft + x * plotW;
                                var sy = pBottom - y * pH * 0.9;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke(); ctx.setLineDash([]);

                            // Solution
                            ctx.strokeStyle = color; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = i / 200;
                                var u = 0;
                                for (var n = 1; n <= nModes; n++) {
                                    u += coeff(n) * Math.sin(n * Math.PI * x) * Math.exp(-kVal * n * n * Math.PI * Math.PI * time);
                                }
                                var sx = plotLeft + x * plotW;
                                var sy = pBottom - u * pH * 0.9;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            viz.screenText(label + '  (k = ' + kVal.toFixed(2) + ')', (plotLeft + plotRight) / 2, pTop - 2, color, 12);
                        }

                        function draw(ts) {
                            viz.clear();
                            var ctx = viz.ctx;
                            time += 0.0004;

                            drawPlot(ctx, plot1Top, plot1Bottom, k1, viz.colors.blue, 'Rod 1');
                            drawPlot(ctx, plot2Top, plot2Bottom, k2, viz.colors.orange, 'Rod 2');

                            // Separator line
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 0.5;
                            ctx.beginPath(); ctx.moveTo(30, (plot1Bottom + plot2Top) / 2); ctx.lineTo(540, (plot1Bottom + plot2Top) / 2); ctx.stroke();

                            viz.screenText('t = ' + time.toFixed(3), viz.width / 2, plot2Bottom + 22, viz.colors.teal, 11);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that if \\(u(x,t)\\) solves the heat equation \\(u_t = ku_{xx}\\), then \\(v(x,t) = u(x, t + t_0)\\) also solves it for any constant \\(t_0\\). What does this say physically?',
                    hint: 'Substitute directly. This is the time-translation invariance of the heat equation.',
                    solution: '\\(v_t = u_t(x, t+t_0) = ku_{xx}(x, t+t_0) = kv_{xx}\\). So \\(v\\) satisfies the same PDE. Physically: the heat equation has no preferred "starting time." A solution started at \\(t_0\\) instead of \\(t=0\\) evolves identically. This is time-translation invariance, a consequence of the equation having no explicit time dependence.'
                },
                {
                    question: 'Two identical rods have the same initial temperature profile but diffusivities \\(k_1 = 0.1\\) and \\(k_2 = 1.0\\). After how long does the fundamental mode (\\(n=1\\)) of the slow rod reach the same amplitude as the fast rod at \\(t = 0.1\\)?',
                    hint: 'Set \\(e^{-k_1 \\lambda_1 t} = e^{-k_2 \\lambda_1 \\cdot 0.1}\\) and solve for \\(t\\).',
                    solution: 'We need \\(e^{-k_1\\lambda_1 t} = e^{-k_2\\lambda_1 \\cdot 0.1}\\), which gives \\(k_1 t = k_2 \\cdot 0.1\\), so \\(t = k_2 \\cdot 0.1 / k_1 = 1.0 \\cdot 0.1 / 0.1 = 1.0\\). The slow rod takes 10 times as long (ratio \\(k_2/k_1\\)) to reach the same fundamental amplitude.'
                },
                {
                    question: 'The heat equation \\(u_t = ku_{xx}\\) is <strong>not</strong> time-reversible: replacing \\(t\\) with \\(-t\\) gives \\(u_t = -ku_{xx}\\), which is ill-posed. Explain why, physically and mathematically.',
                    hint: 'Think about what happens to the exponential factors \\(e^{-kn^2\\pi^2 t/L^2}\\) when \\(t < 0\\).',
                    solution: 'Mathematically: with \\(t < 0\\), the factors \\(e^{-kn^2\\pi^2 t/L^2} = e^{kn^2\\pi^2 |t|/L^2}\\) grow exponentially with \\(n\\). The Fourier series diverges, so the backward problem has no solution (or is infinitely sensitive to perturbations in initial data). Physically: running diffusion backwards would require un-mixing, concentrating heat from a uniform distribution into a specific pattern. This violates the second law of thermodynamics. The heat equation is inherently irreversible: it destroys information about the initial condition as \\(t\\) increases.'
                }
            ]
        }
    ]
});
