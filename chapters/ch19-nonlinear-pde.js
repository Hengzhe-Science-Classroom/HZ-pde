window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch19',
    number: 19,
    title: 'Nonlinear PDEs & Conservation Laws',
    subtitle: 'Shocks, solitons, and the frontier of PDE theory',
    sections: [
        // ================================================================
        // SECTION 1: Beyond Linearity
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Beyond Linearity',
            content: `
<h2>Beyond Linearity</h2>

<div class="env-block intuition">
    <div class="env-title">Why Go Nonlinear?</div>
    <div class="env-body">
        <p>Every PDE we have studied so far (heat, wave, Laplace) is <strong>linear</strong>: the unknown \\(u\\) and its derivatives appear only to the first power, and the superposition principle holds. But the physical world is fundamentally nonlinear. Fluids form shocks, biological populations invade new territory with traveling fronts, and ocean waves interact in ways that linear theory cannot capture.</p>
    </div>
</div>

<p>Recall that a PDE is <em>linear</em> if the map \\(u \\mapsto Lu\\) is a linear operator. For instance, the heat equation \\(u_t = k u_{xx}\\) satisfies \\(L(\\alpha u + \\beta v) = \\alpha Lu + \\beta Lv\\). A <em>nonlinear</em> PDE violates this: the unknown or its derivatives appear in products, powers, or composed with nonlinear functions.</p>

<h3>A Taxonomy of Nonlinearity</h3>

<div class="env-block definition">
    <div class="env-title">Definition 19.1 (Types of Nonlinear PDEs)</div>
    <div class="env-body">
        <p>Let \\(u\\) be the unknown. A PDE is:</p>
        <ul>
            <li><strong>Semilinear:</strong> linear in the highest-order derivatives, nonlinear in lower-order terms. Example: \\(u_t - \\Delta u = u^3\\).</li>
            <li><strong>Quasilinear:</strong> the coefficients of the highest-order derivatives depend on \\(u\\) or lower derivatives. Example: \\(u_t + u \\, u_x = 0\\) (Burgers' equation).</li>
            <li><strong>Fully nonlinear:</strong> the highest-order derivatives appear nonlinearly. Example: the Monge-Amp\\(\\grave{\\text{e}}\\)re equation \\(\\det(D^2 u) = f(x)\\).</li>
        </ul>
    </div>
</div>

<h3>Burgers' Equation: The Simplest Nonlinear PDE</h3>

<p>The inviscid Burgers' equation is the prototypical nonlinear PDE:</p>

\\[
u_t + u \\, u_x = 0, \\quad x \\in \\mathbb{R}, \\; t > 0.
\\]

<p>Compare this with the linear transport equation \\(u_t + c \\, u_x = 0\\), where waves move at constant speed \\(c\\). In Burgers' equation, the speed is \\(u\\) itself: <strong>the wave speed depends on the solution</strong>. This simple change has profound consequences.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 19.1 (Characteristic Speed)</div>
    <div class="env-body">
        <p>For \\(u_t + u \\, u_x = 0\\) with initial data \\(u(x,0) = u_0(x)\\), characteristics are straight lines in the \\((x,t)\\)-plane with slope determined by the initial value: the characteristic through \\((x_0, 0)\\) is</p>
        \\[x = x_0 + u_0(x_0) \\, t.\\]
        <p>Along each characteristic, \\(u\\) remains constant at \\(u_0(x_0)\\). If \\(u_0\\) is decreasing somewhere, characteristics <em>converge</em> and cross in finite time, producing a <strong>shock</strong>.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Shock Formation</div>
    <div class="env-body">
        <p>Let \\(u_0(x) = 1 - x\\) for \\(x \\in [0,1]\\). The characteristic through \\(x_0\\) is \\(x = x_0 + (1 - x_0)t\\). Setting two characteristics equal:</p>
        \\[x_0 + (1-x_0)t = x_1 + (1-x_1)t \\implies (x_0 - x_1)(1 - t) = 0.\\]
        <p>All characteristics meet at \\(t = 1\\). A smooth solution ceases to exist: a shock forms.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-conservation-law"></div>
`,
            visualizations: [
                {
                    id: 'viz-conservation-law',
                    title: 'Conservation Law: \\(u_t + f(u)_x = 0\\)',
                    description: 'Watch how different flux functions produce different wave behavior. The linear flux gives constant-speed transport; the quadratic flux (Burgers) steepens and forms shocks.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 80, originY: 280, scale: 50
                        });

                        var fluxType = 0; // 0=linear, 1=Burgers, 2=traffic
                        var time = 0;
                        var playing = true;

                        VizEngine.createButton(controls, 'Linear f(u)=u', function() { fluxType = 0; time = 0; });
                        VizEngine.createButton(controls, 'Burgers f(u)=u\u00B2/2', function() { fluxType = 1; time = 0; });
                        VizEngine.createButton(controls, 'Traffic f(u)=u(1-u)', function() { fluxType = 2; time = 0; });
                        VizEngine.createButton(controls, playing ? 'Pause' : 'Play', function() {
                            playing = !playing;
                            this.textContent = playing ? 'Pause' : 'Play';
                        });

                        var N = 400;
                        var dx = 8.0 / N;
                        var u = new Float64Array(N);

                        function initU() {
                            for (var i = 0; i < N; i++) {
                                var x = -4 + i * dx;
                                u[i] = Math.exp(-x * x);
                            }
                        }
                        initU();

                        function fluxF(val) {
                            if (fluxType === 0) return val;
                            if (fluxType === 1) return 0.5 * val * val;
                            return val * (1 - val);
                        }

                        function step(dt) {
                            var uNew = new Float64Array(N);
                            for (var i = 1; i < N - 1; i++) {
                                var fR = fluxF(u[i]);
                                var fL = fluxF(u[i - 1]);
                                // Lax-Friedrichs
                                uNew[i] = 0.5 * (u[i + 1] + u[i - 1]) - 0.5 * (dt / dx) * (fluxF(u[i + 1]) - fluxF(u[i - 1]));
                            }
                            uNew[0] = u[0];
                            uNew[N - 1] = u[N - 1];
                            for (var i = 0; i < N; i++) u[i] = uNew[i];
                        }

                        var lastFlux = -1;
                        viz.animate(function(t) {
                            if (lastFlux !== fluxType) { initU(); lastFlux = fluxType; time = 0; }
                            if (playing) {
                                var dt = 0.003;
                                for (var s = 0; s < 3; s++) step(dt);
                                time += dt * 3;
                            }

                            viz.clear();
                            var ctx = viz.ctx;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(80, 280); ctx.lineTo(540, 280); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(80, 280); ctx.lineTo(80, 40); ctx.stroke();

                            // Labels
                            viz.screenText('x', 540, 295, viz.colors.text, 12);
                            viz.screenText('u(x,t)', 45, 40, viz.colors.text, 12);

                            var names = ['Linear: f(u) = u', 'Burgers: f(u) = u\u00B2/2', 'Traffic: f(u) = u(1\u2212u)'];
                            viz.screenText(names[fluxType], viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('t = ' + time.toFixed(2), viz.width / 2, 360, viz.colors.teal, 12);

                            // Draw solution
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i < N; i++) {
                                var sx = 80 + (i / N) * 460;
                                var sy = 280 - u[i] * 200;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Initial condition ghost
                            ctx.strokeStyle = viz.colors.text + '44'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            for (var i = 0; i < N; i++) {
                                var x = -4 + i * dx;
                                var sx = 80 + (i / N) * 460;
                                var sy = 280 - Math.exp(-x * x) * 200;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            if (time > 5) { time = 0; initU(); }
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that Burgers\' equation \\(u_t + u\\,u_x = 0\\) can be written in conservation form \\(u_t + (\\frac{1}{2}u^2)_x = 0\\). What is the flux function?',
                    hint: 'Expand \\((\\frac{1}{2}u^2)_x\\) using the chain rule.',
                    solution: 'Since \\((\\frac{1}{2}u^2)_x = u \\, u_x\\), Burgers\' equation is \\(u_t + (\\frac{1}{2}u^2)_x = 0\\). The flux function is \\(f(u) = \\frac{1}{2}u^2\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Conservation Laws
        // ================================================================
        {
            id: 'sec-conservation',
            title: 'Conservation Laws',
            content: `
<h2>Conservation Laws</h2>

<div class="env-block intuition">
    <div class="env-title">What Is Being Conserved?</div>
    <div class="env-body">
        <p>A conservation law says that some quantity (mass, momentum, energy) can only change in a region by flowing through its boundary. Nothing is created or destroyed inside. This is the deepest physical principle underlying fluid dynamics, traffic flow, and continuum mechanics.</p>
    </div>
</div>

<h3>The Integral Form</h3>

<p>Consider a quantity with density \\(u(x,t)\\) and flux \\(f(u)\\). The total amount of this quantity in an interval \\([a,b]\\) is \\(\\int_a^b u(x,t)\\,dx\\). Conservation means the rate of change equals the net inflow:</p>

\\[
\\frac{d}{dt}\\int_a^b u(x,t)\\,dx = f(u(a,t)) - f(u(b,t)).
\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 19.2 (Differential Conservation Law)</div>
    <div class="env-body">
        <p>If \\(u\\) is smooth, the integral conservation law is equivalent to the PDE</p>
        \\[u_t + f(u)_x = 0.\\]
        <p>This is a <strong>scalar conservation law</strong> in one space dimension. Common examples:</p>
        <ul>
            <li>\\(f(u) = cu\\): linear transport at speed \\(c\\)</li>
            <li>\\(f(u) = \\frac{1}{2}u^2\\): inviscid Burgers' equation</li>
            <li>\\(f(u) = u(1-u)\\): Lighthill-Whitham-Richards (LWR) traffic model</li>
        </ul>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Why the Integral Form Matters</div>
    <div class="env-body">
        <p>The differential form \\(u_t + f(u)_x = 0\\) presupposes that \\(u\\) is differentiable. But shocks (discontinuities) form in finite time, even from smooth initial data. The integral form remains valid across discontinuities and is the physically correct formulation. This is why we need the concept of <em>weak solutions</em> (Chapter 16).</p>
    </div>
</div>

<h3>The Traffic Flow Model</h3>

<div class="env-block example">
    <div class="env-title">Example: Traffic as a Conservation Law</div>
    <div class="env-body">
        <p>Let \\(u(x,t) \\in [0,1]\\) be the normalized car density (0 = empty road, 1 = bumper-to-bumper). Drivers go faster when the road is empty, so we model velocity as \\(v(u) = v_{\\max}(1 - u)\\). The flux (cars per unit time) is</p>
        \\[f(u) = u \\cdot v(u) = v_{\\max}\\, u(1-u).\\]
        <p>Conservation of cars gives \\(u_t + f(u)_x = 0\\). The wave speed is \\(f'(u) = v_{\\max}(1 - 2u)\\): positive for light traffic (\\(u < 1/2\\)), negative for heavy traffic (\\(u > 1/2\\)). Information propagates <em>backward</em> in a traffic jam.</p>
    </div>
</div>

<h3>Systems of Conservation Laws</h3>

<p>Many physical problems involve <em>systems</em>:</p>

\\[
\\mathbf{u}_t + \\mathbf{f}(\\mathbf{u})_x = 0,
\\]

<p>where \\(\\mathbf{u} = (u_1, \\ldots, u_m)^T\\) and \\(\\mathbf{f}: \\mathbb{R}^m \\to \\mathbb{R}^m\\). The Euler equations of gas dynamics are the most important example:</p>

\\[
\\begin{pmatrix} \\rho \\\\ \\rho v \\\\ E \\end{pmatrix}_t + \\begin{pmatrix} \\rho v \\\\ \\rho v^2 + p \\\\ v(E+p) \\end{pmatrix}_x = 0,
\\]

<p>where \\(\\rho\\) is density, \\(v\\) velocity, \\(E\\) total energy, and \\(p\\) pressure.</p>

<div class="viz-placeholder" data-viz="viz-traffic-riemann"></div>
`,
            visualizations: [
                {
                    id: 'viz-traffic-riemann',
                    title: 'Traffic Flow: Cars Bunching and Spreading',
                    description: 'Watch the LWR traffic model in action. A cluster of cars on a road: the front spreads out (rarefaction) while the back steepens into a jam (shock). Drag the slider to change initial density.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 40, originY: 300, scale: 1
                        });

                        var peakDensity = 0.8;
                        var time = 0;
                        var playing = true;

                        VizEngine.createSlider(controls, 'Peak density', 0.3, 1.0, peakDensity, 0.05, function(v) {
                            peakDensity = v; time = 0; initTraffic();
                        });
                        VizEngine.createButton(controls, 'Reset', function() { time = 0; initTraffic(); });

                        var N = 500;
                        var L = 10.0;
                        var dx = L / N;
                        var u = new Float64Array(N);

                        function initTraffic() {
                            for (var i = 0; i < N; i++) {
                                var x = i * dx;
                                var xc = L / 2;
                                u[i] = 0.05 + peakDensity * Math.exp(-2 * (x - xc) * (x - xc));
                                u[i] = Math.min(u[i], 1.0);
                            }
                        }
                        initTraffic();

                        function flux(val) { return val * (1 - val); }

                        function stepLF(dt) {
                            var uNew = new Float64Array(N);
                            for (var i = 1; i < N - 1; i++) {
                                uNew[i] = 0.5 * (u[i + 1] + u[i - 1]) - 0.5 * (dt / dx) * (flux(u[i + 1]) - flux(u[i - 1]));
                            }
                            uNew[0] = u[0]; uNew[N - 1] = u[N - 1];
                            for (var i = 0; i < N; i++) u[i] = uNew[i];
                        }

                        viz.animate(function(t) {
                            if (playing) {
                                var dt = 0.004;
                                for (var s = 0; s < 3; s++) stepLF(dt);
                                time += dt * 3;
                            }

                            viz.clear();
                            var ctx = viz.ctx;
                            var plotL = 40, plotR = 540, plotT = 50, plotB = 300;
                            var plotW = plotR - plotL, plotH = plotB - plotT;

                            // Draw road
                            ctx.fillStyle = '#222244';
                            ctx.fillRect(plotL, plotB - 5, plotW, 30);

                            // Draw cars as small rectangles based on density
                            for (var i = 0; i < N; i += 3) {
                                var frac = u[i];
                                var sx = plotL + (i / N) * plotW;
                                var carH = Math.max(2, frac * 18);
                                var r = Math.min(255, Math.round(frac * 400));
                                var g = Math.min(255, Math.round((1 - frac) * 300));
                                ctx.fillStyle = 'rgb(' + r + ',' + g + ',80)';
                                ctx.fillRect(sx, plotB + 5, Math.max(1, plotW / N * 2.5), carH);
                            }

                            // Draw density profile
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i < N; i++) {
                                var sx = plotL + (i / N) * plotW;
                                var sy = plotB - u[i] * plotH;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Axis labels
                            viz.screenText('Car Density u(x,t)', viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('x (road position)', viz.width / 2, plotB + 40, viz.colors.text, 11);
                            viz.screenText('t = ' + time.toFixed(2), viz.width / 2, 360, viz.colors.teal, 12);

                            // u=1 line
                            ctx.strokeStyle = viz.colors.red + '44'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
                            var y1 = plotB - plotH;
                            ctx.beginPath(); ctx.moveTo(plotL, y1); ctx.lineTo(plotR, y1); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('u=1 (jam)', plotR + 5, y1, viz.colors.red, 10, 'left', 'middle');

                            if (time > 6) { time = 0; initTraffic(); }
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Derive the conservation law for traffic flow. If \\(u(x,t)\\) is car density and \\(v(u) = 1 - u\\) is the velocity, show that \\(u_t + (u - u^2)_x = 0\\).',
                    hint: 'The flux of cars is \\(f(u) = u \\cdot v(u)\\). Use conservation: the rate of change of cars in \\([a,b]\\) equals the net inflow.',
                    solution: 'The number of cars in \\([a,b]\\) is \\(\\int_a^b u\\,dx\\). Cars enter at rate \\(f(u(a,t))\\) and leave at rate \\(f(u(b,t))\\). So \\(\\frac{d}{dt}\\int_a^b u\\,dx = f(u(a,t)) - f(u(b,t)) = -\\int_a^b f(u)_x\\,dx\\). Since this holds for all \\([a,b]\\), we get \\(u_t + f(u)_x = 0\\) with \\(f(u) = u(1-u) = u - u^2\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Shock Waves Revisited
        // ================================================================
        {
            id: 'sec-shocks-revisited',
            title: 'Shock Waves Revisited',
            content: `
<h2>Shock Waves Revisited</h2>

<div class="env-block intuition">
    <div class="env-title">When Smooth Solutions Break</div>
    <div class="env-body">
        <p>We saw in Chapters 1-2 that characteristics for \\(u_t + u\\,u_x = 0\\) can cross. At that moment, the classical (smooth) solution ceases to exist. But the physics continues: a sonic boom is still a real event. We need a mathematical framework that allows <em>discontinuous</em> solutions.</p>
    </div>
</div>

<h3>Weak Solutions</h3>

<p>A <strong>weak solution</strong> of \\(u_t + f(u)_x = 0\\) is a bounded measurable function \\(u\\) satisfying</p>

\\[
\\int_0^\\infty \\int_{-\\infty}^{\\infty} \\bigl[u\\,\\varphi_t + f(u)\\,\\varphi_x\\bigr]\\,dx\\,dt + \\int_{-\\infty}^{\\infty} u_0(x)\\,\\varphi(x,0)\\,dx = 0
\\]

<p>for every test function \\(\\varphi \\in C_c^1(\\mathbb{R} \\times [0,\\infty))\\). This is the same idea from Chapter 16 (distributions), but the nonlinearity \\(f(u)\\) makes the theory much harder.</p>

<h3>The Rankine-Hugoniot Condition</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 19.3 (Rankine-Hugoniot Jump Condition)</div>
    <div class="env-body">
        <p>Suppose \\(u\\) is a weak solution that is smooth on either side of a curve \\(x = s(t)\\), with left state \\(u_L\\) and right state \\(u_R\\). Then the shock speed is determined by</p>
        \\[s'(t) = \\frac{f(u_L) - f(u_R)}{u_L - u_R} = \\frac{[f]}{[u]},\\]
        <p>where \\([\\cdot]\\) denotes the jump across the discontinuity.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Burgers' Shock Speed</div>
    <div class="env-body">
        <p>For Burgers' equation with \\(f(u) = \\frac{1}{2}u^2\\), if \\(u_L = 1\\) and \\(u_R = 0\\):</p>
        \\[s' = \\frac{\\frac{1}{2}(1)^2 - \\frac{1}{2}(0)^2}{1 - 0} = \\frac{1}{2}.\\]
        <p>The shock moves to the right at speed \\(1/2\\), the average of the left and right states.</p>
    </div>
</div>

<h3>The Entropy Condition</h3>

<p>Weak solutions are not unique! You can construct many weak solutions to the same initial value problem. The physically correct one is selected by an <em>entropy condition</em>.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 19.4 (Lax Entropy Condition)</div>
    <div class="env-body">
        <p>A shock connecting \\(u_L\\) to \\(u_R\\) with speed \\(s\\) is <strong>admissible</strong> (entropy-satisfying) if</p>
        \\[f'(u_L) > s > f'(u_R).\\]
        <p>Geometrically: characteristics run <em>into</em> the shock from both sides. Information is lost at the shock, not created.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">The Vanishing Viscosity Interpretation</div>
    <div class="env-body">
        <p>Add a small diffusion: \\(u_t + f(u)_x = \\varepsilon u_{xx}\\). As \\(\\varepsilon \\to 0\\), the solutions converge to the unique entropy solution. The entropy condition is nature's way of remembering that real fluids have (small) viscosity.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-shock-rarefaction"></div>
`,
            visualizations: [
                {
                    id: 'viz-shock-rarefaction',
                    title: 'Shock vs. Rarefaction: The Riemann Problem',
                    description: 'A shock forms when characteristics converge (left panel). A rarefaction fan forms when they diverge (right panel). The Rankine-Hugoniot condition gives the shock speed.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var time = 0;
                        var playing = true;
                        VizEngine.createButton(controls, 'Reset', function() { time = 0; });

                        viz.animate(function(t) {
                            if (playing) time += 0.008;
                            if (time > 3) time = 0;

                            viz.clear();
                            var ctx = viz.ctx;
                            var hw = viz.width / 2 - 10;

                            // === Left panel: SHOCK (uL > uR) ===
                            var pL = 10, pR = hw, pT = 50, pB = 340;

                            // Title
                            viz.screenText('Shock (u_L > u_R)', (pL + pR) / 2, 20, viz.colors.red, 13);

                            // Characteristics
                            var uL = 1.0, uR = 0.2;
                            var shockSpeed = 0.5 * (uL + uR);
                            var xMid = (pL + pR) / 2;

                            // Left characteristics (speed = uL = 1)
                            ctx.strokeStyle = viz.colors.blue + '55'; ctx.lineWidth = 1;
                            for (var i = 0; i < 8; i++) {
                                var x0 = pL + i * (xMid - pL) / 8;
                                var tEnd = Math.min(time, (xMid + shockSpeed * time * 40 - x0) / (uL * 40));
                                if (tEnd < 0) tEnd = time;
                                ctx.beginPath();
                                ctx.moveTo(x0, pB);
                                ctx.lineTo(x0 + uL * 40 * Math.min(time, 2.5), pB - Math.min(time, 2.5) * (pB - pT) / 3);
                                ctx.stroke();
                            }

                            // Right characteristics (speed = uR = 0.2)
                            ctx.strokeStyle = viz.colors.teal + '55';
                            for (var i = 1; i <= 8; i++) {
                                var x0 = xMid + i * (pR - xMid) / 8;
                                ctx.beginPath();
                                ctx.moveTo(x0, pB);
                                ctx.lineTo(x0 + uR * 40 * Math.min(time, 2.5), pB - Math.min(time, 2.5) * (pB - pT) / 3);
                                ctx.stroke();
                            }

                            // Shock line
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(xMid, pB);
                            ctx.lineTo(xMid + shockSpeed * 40 * Math.min(time, 2.5), pB - Math.min(time, 2.5) * (pB - pT) / 3);
                            ctx.stroke();

                            // Solution profile at current time
                            var profY = pB + 5;
                            ctx.strokeStyle = viz.colors.white; ctx.lineWidth = 2;
                            var shockX = xMid + shockSpeed * 40 * Math.min(time, 2.5);
                            // nothing drawn below since we use x-t diagram

                            // Labels
                            viz.screenText('u_L = 1', pL + 30, pB - 10, viz.colors.blue, 11);
                            viz.screenText('u_R = 0.2', pR - 40, pB - 10, viz.colors.teal, 11);
                            viz.screenText('x', pR - 5, pB + 15, viz.colors.text, 10);
                            viz.screenText('t', pL + 5, pT - 5, viz.colors.text, 10);

                            // Shock label
                            viz.screenText('shock', shockX + 8, pB - Math.min(time, 2.5) * (pB - pT) / 3 - 10, viz.colors.red, 10);

                            // === Right panel: RAREFACTION (uL < uR) ===
                            var pL2 = hw + 20, pR2 = viz.width - 10;
                            var xMid2 = (pL2 + pR2) / 2;

                            viz.screenText('Rarefaction (u_L < u_R)', (pL2 + pR2) / 2, 20, viz.colors.green, 13);

                            var uL2 = 0.2, uR2 = 1.0;

                            // Left characteristics
                            ctx.strokeStyle = viz.colors.blue + '55'; ctx.lineWidth = 1;
                            for (var i = 0; i < 8; i++) {
                                var x0 = pL2 + i * (xMid2 - pL2) / 8;
                                ctx.beginPath();
                                ctx.moveTo(x0, pB);
                                ctx.lineTo(x0 + uL2 * 40 * Math.min(time, 2.5), pB - Math.min(time, 2.5) * (pB - pT) / 3);
                                ctx.stroke();
                            }

                            // Right characteristics
                            ctx.strokeStyle = viz.colors.teal + '55';
                            for (var i = 1; i <= 8; i++) {
                                var x0 = xMid2 + i * (pR2 - xMid2) / 8;
                                ctx.beginPath();
                                ctx.moveTo(x0, pB);
                                ctx.lineTo(x0 + uR2 * 40 * Math.min(time, 2.5), pB - Math.min(time, 2.5) * (pB - pT) / 3);
                                ctx.stroke();
                            }

                            // Rarefaction fan
                            ctx.strokeStyle = viz.colors.green + '77'; ctx.lineWidth = 1;
                            for (var k = 0; k <= 10; k++) {
                                var speed = uL2 + k * (uR2 - uL2) / 10;
                                ctx.beginPath();
                                ctx.moveTo(xMid2, pB);
                                ctx.lineTo(xMid2 + speed * 40 * Math.min(time, 2.5), pB - Math.min(time, 2.5) * (pB - pT) / 3);
                                ctx.stroke();
                            }

                            viz.screenText('u_L = 0.2', pL2 + 30, pB - 10, viz.colors.blue, 11);
                            viz.screenText('u_R = 1', pR2 - 30, pB - 10, viz.colors.teal, 11);
                            viz.screenText('fan', xMid2 + 20, pB - 60, viz.colors.green, 10);
                            viz.screenText('x', pR2 - 5, pB + 15, viz.colors.text, 10);
                            viz.screenText('t', pL2 + 5, pT - 5, viz.colors.text, 10);

                            viz.screenText('t = ' + Math.min(time, 2.5).toFixed(2), viz.width / 2, 365, viz.colors.white, 12);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute the Rankine-Hugoniot shock speed for the traffic flow equation \\(u_t + (u - u^2)_x = 0\\) with \\(u_L = 0.8\\) and \\(u_R = 0.2\\).',
                    hint: 'The flux is \\(f(u) = u - u^2\\). Use \\(s = \\frac{f(u_L) - f(u_R)}{u_L - u_R}\\).',
                    solution: '\\(f(0.8) = 0.8 - 0.64 = 0.16\\), \\(f(0.2) = 0.2 - 0.04 = 0.16\\). So \\(s = \\frac{0.16 - 0.16}{0.8 - 0.2} = 0\\). The shock is stationary! This makes physical sense: the jam neither grows nor shrinks when the inflow and outflow match.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Riemann Problems
        // ================================================================
        {
            id: 'sec-riemann',
            title: 'Riemann Problems',
            content: `
<h2>Riemann Problems</h2>

<div class="env-block intuition">
    <div class="env-title">The Building Block of Nonlinear PDE Theory</div>
    <div class="env-body">
        <p>The Riemann problem is the initial value problem with the simplest possible discontinuous data: a single jump. Despite its simplicity, every feature of nonlinear conservation laws (shocks, rarefactions, contact discontinuities) appears in its solution. It is the atom from which more complex solutions are built.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 19.2 (Riemann Problem)</div>
    <div class="env-body">
        <p>The <strong>Riemann problem</strong> for \\(u_t + f(u)_x = 0\\) is the initial value problem with piecewise-constant data:</p>
        \\[u(x,0) = \\begin{cases} u_L & x < 0 \\\\ u_R & x > 0 \\end{cases}.\\]
    </div>
</div>

<h3>Solution Structure for Convex Flux</h3>

<p>When \\(f\\) is strictly convex (\\(f'' > 0\\), as for Burgers' equation), the Riemann problem has a clean dichotomy:</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 19.5 (Riemann Problem for Convex Flux)</div>
    <div class="env-body">
        <p>For \\(u_t + f(u)_x = 0\\) with \\(f'' > 0\\):</p>
        <ul>
            <li>If \\(u_L > u_R\\): the solution is a <strong>shock wave</strong> moving at speed \\(s = \\frac{f(u_L) - f(u_R)}{u_L - u_R}\\).</li>
            <li>If \\(u_L < u_R\\): the solution is a <strong>rarefaction wave</strong>, a smooth self-similar fan:</li>
        </ul>
        \\[u(x,t) = \\begin{cases} u_L & x/t < f'(u_L) \\\\ (f')^{-1}(x/t) & f'(u_L) \\le x/t \\le f'(u_R) \\\\ u_R & x/t > f'(u_R) \\end{cases}.\\]
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Burgers' Rarefaction</div>
    <div class="env-body">
        <p>For \\(f(u) = u^2/2\\), \\(f'(u) = u\\), so \\((f')^{-1}(\\xi) = \\xi\\). With \\(u_L = 0, u_R = 1\\):</p>
        \\[u(x,t) = \\begin{cases} 0 & x/t < 0 \\\\ x/t & 0 \\le x/t \\le 1 \\\\ 1 & x/t > 1 \\end{cases}.\\]
        <p>The solution is a linear ramp connecting 0 to 1, spreading over time. This is the rarefaction fan.</p>
    </div>
</div>

<h3>Self-Similarity</h3>

<p>A key feature: the solution depends only on \\(\\xi = x/t\\), not on \\(x\\) and \\(t\\) separately. This <em>self-similar</em> structure means the wave pattern at time \\(2t\\) is a scaled copy of the pattern at time \\(t\\). Self-similarity is a powerful organizing principle in nonlinear PDE theory.</p>

`,
            visualizations: [],
            exercises: [
                {
                    question: 'Solve the Riemann problem for Burgers\' equation with \\(u_L = 2\\) and \\(u_R = -1\\). What is the shock speed? Verify the Lax entropy condition.',
                    hint: 'For a shock: \\(s = (f(u_L) - f(u_R))/(u_L - u_R)\\). The Lax condition requires \\(f\'(u_L) > s > f\'(u_R)\\).',
                    solution: '\\(f(u) = u^2/2\\). Shock speed: \\(s = (2 - 1/2)/(2 - (-1)) = (3/2)/3 = 1/2\\). Lax condition: \\(f\'(u_L) = 2 > 1/2 > -1 = f\'(u_R)\\). Verified. The solution is \\(u = 2\\) for \\(x < t/2\\) and \\(u = -1\\) for \\(x > t/2\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Solitons & KdV
        // ================================================================
        {
            id: 'sec-solitons',
            title: 'Solitons & KdV',
            content: `
<h2>Solitons and the Korteweg-de Vries Equation</h2>

<div class="env-block intuition">
    <div class="env-title">A Wave That Refuses to Disperse</div>
    <div class="env-body">
        <p>In 1834, John Scott Russell observed a solitary wave traveling along a canal near Edinburgh. It maintained its shape for over a mile. This was shocking: linear theory predicts that waves must disperse (different frequencies travel at different speeds). The solitary wave persists because nonlinearity and dispersion balance each other perfectly.</p>
    </div>
</div>

<h3>The KdV Equation</h3>

<p>The Korteweg-de Vries (KdV) equation models shallow water waves:</p>

\\[
u_t + 6u\\,u_x + u_{xxx} = 0.
\\]

<p>This equation has three ingredients:</p>
<ul>
    <li>\\(u_t\\): time evolution</li>
    <li>\\(6u\\,u_x\\): nonlinear steepening (like Burgers')</li>
    <li>\\(u_{xxx}\\): dispersion (third-order, spreading waves by frequency)</li>
</ul>

<p>The magic: nonlinearity tries to steepen the wave into a shock, while dispersion tries to spread it out. In the KdV equation, these two effects balance exactly, producing stable traveling waves.</p>

<h3>The Soliton Solution</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 19.6 (KdV One-Soliton)</div>
    <div class="env-body">
        <p>The KdV equation has the exact traveling wave solution</p>
        \\[u(x,t) = \\frac{c}{2}\\,\\text{sech}^2\\!\\left(\\frac{\\sqrt{c}}{2}(x - ct)\\right),\\]
        <p>where \\(c > 0\\) is the wave speed. Key properties:</p>
        <ul>
            <li>Taller solitons travel <em>faster</em> (amplitude \\(= c/2\\), speed \\(= c\\))</li>
            <li>Taller solitons are <em>narrower</em> (width \\(\\sim 1/\\sqrt{c}\\))</li>
            <li>The wave is localized: \\(u \\to 0\\) exponentially as \\(|x| \\to \\infty\\)</li>
        </ul>
    </div>
</div>

<h3>Soliton Interactions</h3>

<p>The most remarkable property: when two solitons collide, they emerge <em>unchanged</em> (up to a phase shift). They pass through each other like ghosts. This particle-like behavior is why they are called <em>solitons</em> (solitary wave + particle).</p>

<div class="env-block remark">
    <div class="env-title">Complete Integrability</div>
    <div class="env-body">
        <p>The KdV equation is <em>completely integrable</em>: it can be solved exactly via the inverse scattering transform (IST), discovered by Gardner, Greene, Kruskal, and Miura in 1967. The IST is a nonlinear analogue of the Fourier transform. For generic initial data, the solution eventually separates into a finite number of solitons plus a dispersive tail.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-kdv-soliton"></div>
`,
            visualizations: [
                {
                    id: 'viz-kdv-soliton',
                    title: 'KdV Solitons: Waves That Pass Through Each Other',
                    description: 'Watch two solitons collide and emerge intact. The taller (faster) soliton overtakes the shorter one. After collision, both resume their original shapes with only a phase shift.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 40, originY: 280, scale: 1
                        });

                        var c1 = 4.0, c2 = 1.0;
                        var time = 0;
                        var playing = true;

                        VizEngine.createSlider(controls, 'Speed 1', 1.0, 8.0, c1, 0.5, function(v) { c1 = v; time = 0; });
                        VizEngine.createSlider(controls, 'Speed 2', 0.5, 4.0, c2, 0.5, function(v) { c2 = v; time = 0; });
                        VizEngine.createButton(controls, 'Reset', function() { time = 0; });

                        function sech(x) { return 2.0 / (Math.exp(x) + Math.exp(-x)); }

                        // Two-soliton exact solution via Hirota method
                        function twoSoliton(x, t) {
                            var k1 = Math.sqrt(c1) / 2;
                            var k2 = Math.sqrt(c2) / 2;
                            var eta1 = k1 * (x - c1 * t) - 8;
                            var eta2 = k2 * (x - c2 * t) + 8;

                            var e1 = Math.exp(eta1);
                            var e2 = Math.exp(eta2);
                            var A12 = ((k1 - k2) / (k1 + k2)) * ((k1 - k2) / (k1 + k2));
                            var e12 = A12 * e1 * e2;

                            var f = 1 + e1 + e2 + e12;
                            // u = 2 (ln f)_xx
                            // Numerical derivative
                            var dx = 0.001;
                            var x1 = x - dx, x2 = x + dx;

                            var et1_1 = k1 * (x1 - c1 * t) - 8;
                            var et2_1 = k2 * (x1 - c2 * t) + 8;
                            var f1 = 1 + Math.exp(et1_1) + Math.exp(et2_1) + A12 * Math.exp(et1_1) * Math.exp(et2_1);

                            var et1_2 = k1 * (x2 - c1 * t) - 8;
                            var et2_2 = k2 * (x2 - c2 * t) + 8;
                            var f2 = 1 + Math.exp(et1_2) + Math.exp(et2_2) + A12 * Math.exp(et1_2) * Math.exp(et2_2);

                            var lf = Math.log(Math.max(f, 1e-30));
                            var lf1 = Math.log(Math.max(f1, 1e-30));
                            var lf2 = Math.log(Math.max(f2, 1e-30));

                            return 2 * (lf2 - 2 * lf + lf1) / (dx * dx);
                        }

                        viz.animate(function(t) {
                            if (playing) time += 0.02;
                            if (time > 12) time = 0;

                            viz.clear();
                            var ctx = viz.ctx;
                            var plotL = 40, plotR = 540, plotT = 40, plotB = 280;
                            var plotW = plotR - plotL;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotL, plotB); ctx.lineTo(plotR, plotB); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotL, plotB); ctx.lineTo(plotL, plotT); ctx.stroke();

                            viz.screenText('x', plotR + 5, plotB + 5, viz.colors.text, 11);
                            viz.screenText('u(x,t)', plotL - 5, plotT - 10, viz.colors.text, 11);

                            // Draw the two-soliton solution
                            var xMin = -15, xMax = 25;
                            var maxU = 0;

                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var pts = [];
                            for (var i = 0; i <= 500; i++) {
                                var x = xMin + (xMax - xMin) * i / 500;
                                var val = twoSoliton(x, time);
                                if (!isFinite(val) || val < -0.5) val = 0;
                                if (val > 10) val = 10;
                                maxU = Math.max(maxU, val);
                                pts.push({ x: x, u: val });
                            }

                            var uScale = maxU > 0 ? (plotB - plotT - 20) / Math.max(maxU, 3) : 50;
                            for (var i = 0; i < pts.length; i++) {
                                var sx = plotL + (pts[i].x - xMin) / (xMax - xMin) * plotW;
                                var sy = plotB - Math.max(0, pts[i].u) * uScale;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Fill
                            ctx.fillStyle = viz.colors.blue + '22';
                            ctx.lineTo(plotR, plotB);
                            ctx.lineTo(plotL, plotB);
                            ctx.closePath();
                            ctx.fill();

                            // Labels
                            viz.screenText('KdV Two-Soliton Interaction', viz.width / 2, 18, viz.colors.white, 15);
                            viz.screenText('t = ' + time.toFixed(1), viz.width / 2, 360, viz.colors.teal, 13);

                            // Legend
                            viz.screenText('c\u2081 = ' + c1.toFixed(1) + '  (tall, fast)', 150, 340, viz.colors.blue, 11);
                            viz.screenText('c\u2082 = ' + c2.toFixed(1) + '  (short, slow)', 400, 340, viz.colors.teal, 11);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify that \\(u(x,t) = \\frac{c}{2}\\,\\mathrm{sech}^2\\!\\bigl(\\frac{\\sqrt{c}}{2}(x-ct)\\bigr)\\) solves \\(u_t + 6u\\,u_x + u_{xxx} = 0\\). (Hint: substitute \\(\\xi = x - ct\\) and use \\(\\frac{d}{d\\xi}\\mathrm{sech}^2(\\xi) = -2\\,\\mathrm{sech}^2(\\xi)\\tanh(\\xi)\\).)',
                    hint: 'Let \\(\\xi = \\frac{\\sqrt{c}}{2}(x - ct)\\). Compute \\(u_t, u_x, u_{xxx}\\) in terms of \\(\\xi\\), then show all terms cancel.',
                    solution: 'Write \\(u = \\frac{c}{2}\\mathrm{sech}^2(k\\xi)\\) with \\(k = \\sqrt{c}/2\\), \\(\\xi = x - ct\\). Then \\(u_t = -c\\,u_\\xi\\), \\(u_x = u_\\xi\\), \\(u_{xxx} = u_{\\xi\\xi\\xi}\\). The ODE becomes \\(-c\\,u\' + 6u\\,u\' + u\'\'\' = 0\\). Using \\(\\mathrm{sech}^2\\) identities, all terms cancel, confirming the solution. The amplitude-speed relation \\(c/2\\) and width \\(1/\\sqrt{c}\\) follow from the substitution.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Reaction-Diffusion
        // ================================================================
        {
            id: 'sec-reaction-diffusion',
            title: 'Reaction-Diffusion',
            content: `
<h2>Reaction-Diffusion Equations</h2>

<div class="env-block intuition">
    <div class="env-title">When Diffusion Meets Reaction</div>
    <div class="env-body">
        <p>The heat equation \\(u_t = D\\,u_{xx}\\) describes pure diffusion: concentrations spread out, and all spatial structure eventually disappears. But add a <em>reaction</em> term (population growth, chemical kinetics), and the interplay between spreading and local dynamics creates rich phenomena: traveling fronts, pattern formation, and morphogenesis.</p>
    </div>
</div>

<h3>The Fisher-KPP Equation</h3>

<p>The simplest reaction-diffusion equation is the Fisher-KPP equation (Fisher 1937, Kolmogorov-Petrovsky-Piskunov 1937):</p>

\\[
u_t = D\\,u_{xx} + r\\,u(1-u).
\\]

<p>Here \\(u(x,t) \\in [0,1]\\) represents a population density, \\(D\\) is the diffusion coefficient, and \\(r\\) is the growth rate. The reaction term \\(ru(1-u)\\) is logistic growth: the population grows when rare (\\(u \\approx 0\\)) and saturates at carrying capacity (\\(u = 1\\)).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 19.7 (Fisher-KPP Traveling Waves)</div>
    <div class="env-body">
        <p>The Fisher-KPP equation admits traveling wave solutions \\(u(x,t) = U(x - ct)\\) connecting \\(u = 1\\) (behind) to \\(u = 0\\) (ahead), for all speeds \\(c \\ge c^* = 2\\sqrt{Dr}\\). The minimum speed \\(c^*\\) is selected by generic (compactly supported) initial data.</p>
    </div>
</div>

<p>The traveling front represents an invading species: the populated region expands at speed \\(c^* = 2\\sqrt{Dr}\\). Faster diffusion and faster growth both increase the invasion speed.</p>

<div class="viz-placeholder" data-viz="viz-fisher-kpp"></div>

<h3>Turing Patterns</h3>

<p>Alan Turing's remarkable 1952 insight: a <em>system</em> of two interacting chemicals can produce stable spatial patterns through diffusion, even though each chemical individually would homogenize. The mechanism requires:</p>

<div class="env-block definition">
    <div class="env-title">Definition 19.3 (Turing Instability)</div>
    <div class="env-body">
        <p>Consider the reaction-diffusion system</p>
        \\[\\begin{cases} u_t = D_u \\nabla^2 u + f(u,v) \\\\ v_t = D_v \\nabla^2 v + g(u,v) \\end{cases}\\]
        <p>A <strong>Turing instability</strong> occurs when the spatially uniform steady state \\((u^*, v^*)\\) is:</p>
        <ul>
            <li><strong>Stable</strong> without diffusion (the ODE \\(\\dot{u}=f, \\dot{v}=g\\) has a stable equilibrium)</li>
            <li><strong>Unstable</strong> to spatial perturbations when diffusion is present (\\(D_v \\gg D_u\\))</li>
        </ul>
        <p>This requires an <em>activator</em> (\\(u\\), short-range, self-enhancing) and an <em>inhibitor</em> (\\(v\\), long-range, suppressing).</p>
    </div>
</div>

<p>Turing patterns explain animal coat markings (leopard spots, zebra stripes), chemical reaction patterns (Belousov-Zhabotinsky), and embryonic development (digit formation). The mathematical content is a bifurcation analysis: diffusion destabilizes certain spatial modes (wavenumbers), and nonlinearity saturates their growth into the final pattern.</p>

<div class="viz-placeholder" data-viz="viz-turing-patterns"></div>
`,
            visualizations: [
                {
                    id: 'viz-fisher-kpp',
                    title: 'Fisher-KPP: Traveling Wave Front',
                    description: 'Watch a population (blue) invade empty territory. The front travels at the minimum speed \\(c^* = 2\\sqrt{Dr}\\). Adjust diffusion and growth rate to see how invasion speed changes.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 40, originY: 260, scale: 1
                        });

                        var D = 1.0, r = 1.0;
                        var time = 0;
                        var playing = true;

                        VizEngine.createSlider(controls, 'D (diffusion)', 0.2, 3.0, D, 0.1, function(v) { D = v; time = 0; initFisher(); });
                        VizEngine.createSlider(controls, 'r (growth)', 0.2, 3.0, r, 0.1, function(v) { r = v; time = 0; initFisher(); });
                        VizEngine.createButton(controls, 'Reset', function() { time = 0; initFisher(); });

                        var N = 500;
                        var Lx = 30.0;
                        var dx = Lx / N;
                        var u = new Float64Array(N);

                        function initFisher() {
                            for (var i = 0; i < N; i++) {
                                var x = i * dx;
                                u[i] = (x < 3) ? 1.0 : 0.0;
                            }
                        }
                        initFisher();

                        function stepFisher(dt) {
                            var uNew = new Float64Array(N);
                            for (var i = 1; i < N - 1; i++) {
                                var lapl = (u[i + 1] - 2 * u[i] + u[i - 1]) / (dx * dx);
                                uNew[i] = u[i] + dt * (D * lapl + r * u[i] * (1 - u[i]));
                                uNew[i] = Math.max(0, Math.min(1, uNew[i]));
                            }
                            uNew[0] = 1.0;
                            uNew[N - 1] = 0.0;
                            for (var i = 0; i < N; i++) u[i] = uNew[i];
                        }

                        viz.animate(function(t) {
                            if (playing) {
                                var dt = 0.005;
                                for (var s = 0; s < 5; s++) stepFisher(dt);
                                time += dt * 5;
                            }

                            viz.clear();
                            var ctx = viz.ctx;
                            var plotL = 40, plotR = 540, plotT = 40, plotB = 260;
                            var plotW = plotR - plotL, plotH = plotB - plotT;

                            // Axis
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotL, plotB); ctx.lineTo(plotR, plotB); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotL, plotB); ctx.lineTo(plotL, plotT); ctx.stroke();

                            viz.screenText('x', plotR + 5, plotB + 5, viz.colors.text, 11);
                            viz.screenText('u', plotL - 15, plotT - 5, viz.colors.text, 11);

                            // u=1 reference
                            ctx.strokeStyle = viz.colors.text + '33'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
                            ctx.beginPath(); ctx.moveTo(plotL, plotT); ctx.lineTo(plotR, plotT); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('u=1', plotR + 5, plotT, viz.colors.text, 10, 'left', 'middle');

                            // Solution
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i < N; i++) {
                                var sx = plotL + (i / N) * plotW;
                                var sy = plotB - u[i] * plotH;
                                if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Shade
                            ctx.fillStyle = viz.colors.blue + '15';
                            ctx.lineTo(plotR, plotB); ctx.lineTo(plotL, plotB); ctx.closePath(); ctx.fill();

                            // Info
                            var cStar = 2 * Math.sqrt(D * r);
                            viz.screenText('Fisher-KPP Traveling Front', viz.width / 2, 18, viz.colors.white, 14);
                            viz.screenText('c* = 2\u221A(Dr) = ' + cStar.toFixed(2), viz.width / 2, 295, viz.colors.teal, 12);
                            viz.screenText('t = ' + time.toFixed(1), viz.width / 2, 315, viz.colors.text, 11);

                            if (time > 12) { time = 0; initFisher(); }
                        });

                        return viz;
                    }
                },
                {
                    id: 'viz-turing-patterns',
                    title: 'Turing Patterns: Spots and Stripes from Diffusion',
                    description: 'A 2D reaction-diffusion system (Gray-Scott model) spontaneously forms patterns from random noise. Watch spots, stripes, and labyrinthine structures emerge. This is the visual showpiece of nonlinear PDE theory.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        // Gray-Scott model parameters
                        var F = 0.04, k = 0.06;
                        var Du = 0.16, Dv = 0.08;

                        var presets = [
                            { name: 'Spots', F: 0.035, k: 0.065 },
                            { name: 'Stripes', F: 0.04, k: 0.06 },
                            { name: 'Maze', F: 0.029, k: 0.057 },
                            { name: 'Coral', F: 0.0545, k: 0.062 }
                        ];

                        VizEngine.createButton(controls, 'Spots', function() { F = 0.035; k = 0.065; initGS(); });
                        VizEngine.createButton(controls, 'Stripes', function() { F = 0.04; k = 0.06; initGS(); });
                        VizEngine.createButton(controls, 'Maze', function() { F = 0.029; k = 0.057; initGS(); });
                        VizEngine.createButton(controls, 'Coral', function() { F = 0.0545; k = 0.062; initGS(); });
                        VizEngine.createButton(controls, 'Reset', function() { initGS(); });

                        var M = 128;
                        var uArr = new Float64Array(M * M);
                        var vArr = new Float64Array(M * M);
                        var uNew = new Float64Array(M * M);
                        var vNew = new Float64Array(M * M);

                        function initGS() {
                            for (var i = 0; i < M * M; i++) { uArr[i] = 1.0; vArr[i] = 0.0; }
                            // Seed several random blobs
                            for (var s = 0; s < 12; s++) {
                                var cx = Math.floor(Math.random() * M);
                                var cy = Math.floor(Math.random() * M);
                                var rad = 3 + Math.floor(Math.random() * 4);
                                for (var dy = -rad; dy <= rad; dy++) {
                                    for (var dx = -rad; dx <= rad; dx++) {
                                        if (dx * dx + dy * dy <= rad * rad) {
                                            var ix = ((cx + dx) % M + M) % M;
                                            var iy = ((cy + dy) % M + M) % M;
                                            uArr[iy * M + ix] = 0.5;
                                            vArr[iy * M + ix] = 0.25;
                                        }
                                    }
                                }
                            }
                        }
                        initGS();

                        function stepGS() {
                            var h2 = 1.0;
                            for (var y = 0; y < M; y++) {
                                for (var x = 0; x < M; x++) {
                                    var idx = y * M + x;
                                    var xp = y * M + ((x + 1) % M);
                                    var xm = y * M + ((x - 1 + M) % M);
                                    var yp = ((y + 1) % M) * M + x;
                                    var ym = ((y - 1 + M) % M) * M + x;

                                    var laplU = (uArr[xp] + uArr[xm] + uArr[yp] + uArr[ym] - 4 * uArr[idx]) / h2;
                                    var laplV = (vArr[xp] + vArr[xm] + vArr[yp] + vArr[ym] - 4 * vArr[idx]) / h2;

                                    var uvv = uArr[idx] * vArr[idx] * vArr[idx];
                                    uNew[idx] = uArr[idx] + (Du * laplU - uvv + F * (1 - uArr[idx]));
                                    vNew[idx] = vArr[idx] + (Dv * laplV + uvv - (F + k) * vArr[idx]);
                                }
                            }
                            var tmp = uArr; uArr = uNew; uNew = tmp;
                            tmp = vArr; vArr = vNew; vNew = tmp;
                        }

                        var canvas = viz.canvas;
                        var ctx = viz.ctx;
                        var imgW = 560, imgH = 380;

                        viz.animate(function(t) {
                            // Multiple steps per frame for speed
                            for (var s = 0; s < 8; s++) stepGS();

                            viz.clear();

                            // Render v concentration as color
                            var dpr = window.devicePixelRatio || 1;
                            var pw = canvas.width, ph = canvas.height;
                            ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
                            var imgData = ctx.createImageData(pw, ph);
                            var data = imgData.data;

                            for (var py = 0; py < ph; py++) {
                                for (var px = 0; px < pw; px++) {
                                    var mx = Math.floor(px / pw * M);
                                    var my = Math.floor(py / ph * M);
                                    var v = vArr[my * M + mx];
                                    var u = uArr[my * M + mx];

                                    // Color based on v (the pattern-forming chemical)
                                    var t2 = Math.min(1, v * 4);
                                    var r = Math.round(12 + t2 * 70);
                                    var g = Math.round(12 + t2 * 140 + (1 - t2) * 20);
                                    var b = Math.round(32 + t2 * 223);

                                    var idx = (py * pw + px) * 4;
                                    data[idx] = r; data[idx + 1] = g; data[idx + 2] = b; data[idx + 3] = 255;
                                }
                            }
                            ctx.putImageData(imgData, 0, 0);
                            ctx.restore();

                            // Overlay label
                            ctx.fillStyle = 'rgba(0,0,0,0.5)';
                            ctx.fillRect(0, 0, viz.width, 28);
                            viz.screenText('Turing Pattern (Gray-Scott Model)', viz.width / 2, 14, viz.colors.white, 13);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the minimum wave speed for the Fisher-KPP equation \\(u_t = Du_{xx} + ru(1-u)\\) is \\(c^* = 2\\sqrt{Dr}\\) by linearizing at the leading edge \\(u \\approx 0\\) and analyzing the traveling wave ODE.',
                    hint: 'Substitute \\(u(x,t) = U(x - ct)\\) to get the ODE \\(-cU\' = DU\'\' + rU\\). Try \\(U \\sim e^{-\\lambda \\xi}\\) and find the condition on \\(c\\) for \\(\\lambda\\) to be real.',
                    solution: 'Substituting \\(U(\\xi)\\) with \\(\\xi = x - ct\\) gives \\(DU\'\' + cU\' + rU = 0\\) near \\(U = 0\\). The ansatz \\(U = e^{-\\lambda\\xi}\\) yields \\(D\\lambda^2 - c\\lambda + r = 0\\), so \\(\\lambda = \\frac{c \\pm \\sqrt{c^2 - 4Dr}}{2D}\\). For monotone fronts (\\(U > 0\\)), we need real \\(\\lambda\\), requiring \\(c^2 \\ge 4Dr\\), i.e., \\(c \\ge 2\\sqrt{Dr}\\). The minimum is \\(c^* = 2\\sqrt{Dr}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 7: The Frontier
        // ================================================================
        {
            id: 'sec-coda',
            title: 'The Frontier',
            content: `
<h2>The Frontier</h2>

<div class="env-block intuition">
    <div class="env-title">Where PDE Theory Meets the Unknown</div>
    <div class="env-body">
        <p>We have traveled from the transport equation (Chapter 1) through Fourier analysis, maximum principles, energy methods, distributions, Sobolev spaces, variational methods, and now nonlinear theory. This final section surveys the frontier: problems that remain open, connections that unify, and directions where the field is heading.</p>
    </div>
</div>

<h3>The Navier-Stokes Equations</h3>

<p>The Navier-Stokes equations describe the motion of viscous, incompressible fluids:</p>

\\[
\\begin{cases}
\\mathbf{v}_t + (\\mathbf{v} \\cdot \\nabla)\\mathbf{v} = -\\nabla p + \\nu \\Delta \\mathbf{v} + \\mathbf{f}, \\\\
\\nabla \\cdot \\mathbf{v} = 0,
\\end{cases}
\\]

<p>where \\(\\mathbf{v}(x,t)\\) is velocity, \\(p\\) is pressure, \\(\\nu > 0\\) is viscosity, and \\(\\mathbf{f}\\) is external force.</p>

<div class="env-block theorem">
    <div class="env-title">Clay Millennium Problem (2000)</div>
    <div class="env-body">
        <p><strong>Navier-Stokes Existence and Smoothness:</strong> In three dimensions, given smooth initial data with finite energy, does a smooth solution exist for all time? Or can singularities (blow-up) develop in finite time?</p>
        <p>This is one of the seven Millennium Prize Problems, with a \\$1,000,000 prize. As of this writing, it remains unsolved.</p>
    </div>
</div>

<p>What makes Navier-Stokes so hard?</p>
<ul>
    <li>The nonlinear term \\((\\mathbf{v} \\cdot \\nabla)\\mathbf{v}\\) can amplify velocity gradients through <em>vortex stretching</em>.</li>
    <li>In 2D, vortex stretching is absent, and smooth solutions exist globally (Ladyzhenskaya, 1959).</li>
    <li>In 3D, the best result is Leray's 1934 theorem: weak solutions exist globally, but uniqueness and regularity are unknown.</li>
    <li>The supercritical scaling: energy is conserved at the \\(\\dot{H}^1\\) level, but the nonlinearity operates at a higher scaling, so energy estimates alone cannot control the solution.</li>
</ul>

<div class="viz-placeholder" data-viz="viz-navier-stokes"></div>

<h3>A Unified View of PDEs</h3>

<p>Looking back across all 20 chapters, we can identify several grand themes:</p>

<div class="env-block remark">
    <div class="env-title">The Five Pillars of PDE Theory</div>
    <div class="env-body">
        <ol>
            <li><strong>Well-posedness</strong> (Hadamard): Existence, uniqueness, and continuous dependence on data. The foundation of all PDE theory.</li>
            <li><strong>Representation formulas</strong>: Fourier series, Green's functions, fundamental solutions, characteristics. Explicit solutions reveal structure.</li>
            <li><strong>A priori estimates</strong>: Maximum principles, energy estimates, Sobolev inequalities. Control solutions without knowing them explicitly.</li>
            <li><strong>Functional analysis</strong>: Weak solutions, distributions, Sobolev spaces, variational methods. The modern framework that handles singularities and nonlinear problems.</li>
            <li><strong>Nonlinear phenomena</strong>: Shocks, solitons, blow-up, pattern formation. Where the theory confronts nature's complexity.</li>
        </ol>
    </div>
</div>

<h3>Active Frontiers</h3>

<p>Some of the most active areas in current PDE research:</p>

<ul>
    <li><strong>Stochastic PDEs:</strong> What happens when noise drives a PDE? Martin Hairer's regularity structures (Fields Medal 2014) provided a framework for making sense of ill-posed SPDEs.</li>
    <li><strong>Geometric PDEs:</strong> Ricci flow (Perelman's proof of the Poincar\\(\\acute{\\text{e}}\\) conjecture, 2003), mean curvature flow, and the interplay between geometry and analysis.</li>
    <li><strong>Machine learning and PDEs:</strong> Physics-informed neural networks (PINNs), neural operators, and data-driven discovery of PDEs. A new computational paradigm.</li>
    <li><strong>Kinetic theory:</strong> The Boltzmann equation and its connection to fluid dynamics through hydrodynamic limits.</li>
</ul>

<div class="env-block remark">
    <div class="env-title">Course Synthesis</div>
    <div class="env-body">
        <p>We began with the question "What is a PDE?" and end here, at the frontier of human knowledge. The journey has taken us through:</p>
        <p><strong>Part A</strong> (Chapters 0-2): First-order equations and characteristics, the geometric soul of PDEs.<br>
        <strong>Part B</strong> (Chapters 3-6): Heat and diffusion, Fourier analysis, and maximum principles.<br>
        <strong>Part C</strong> (Chapters 7-9): Waves, vibrations, and energy methods.<br>
        <strong>Part D</strong> (Chapters 10-12): Elliptic theory, harmonic functions, and Green's functions.<br>
        <strong>Part E</strong> (Chapters 13-15): Higher dimensions, eigenvalue problems, and transforms.<br>
        <strong>Part F</strong> (Chapters 16-19): Modern theory, from distributions to nonlinear phenomena.</p>
        <p>Each part built on the previous ones, and the tools you have learned form a coherent toolkit for understanding how the physical world evolves, diffuses, oscillates, and organizes.</p>
    </div>
</div>

`,
            visualizations: [
                {
                    id: 'viz-navier-stokes',
                    title: 'Simplified 2D Flow Around an Obstacle',
                    description: 'A simplified model of fluid flow past a circular obstacle. Watch vortex shedding develop as the Reynolds number increases. This is the kind of phenomenon the Navier-Stokes equations describe.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var Re = 100;
                        VizEngine.createSlider(controls, 'Reynolds #', 20, 300, Re, 10, function(v) { Re = v; initFlow(); });
                        VizEngine.createButton(controls, 'Reset', function() { initFlow(); });

                        // Lattice Boltzmann-inspired simulation (simplified)
                        var NX = 140, NY = 80;
                        var ux = new Float64Array(NX * NY);
                        var uy = new Float64Array(NX * NY);
                        var vort = new Float64Array(NX * NY);
                        var obstacle = new Uint8Array(NX * NY);

                        // Cylinder
                        var cx = 30, cy = NY / 2, cr = 8;

                        function initFlow() {
                            for (var y = 0; y < NY; y++) {
                                for (var x = 0; x < NX; x++) {
                                    var idx = y * NX + x;
                                    ux[idx] = 1.0;
                                    uy[idx] = 0.0;
                                    vort[idx] = 0;
                                    var dx = x - cx, dy = y - cy;
                                    obstacle[idx] = (dx * dx + dy * dy < cr * cr) ? 1 : 0;
                                }
                            }
                        }
                        initFlow();

                        function stepFlow() {
                            var visc = 1.0 / (Re * 0.01 + 0.01);
                            var uxNew = new Float64Array(NX * NY);
                            var uyNew = new Float64Array(NX * NY);

                            for (var y = 1; y < NY - 1; y++) {
                                for (var x = 1; x < NX - 1; x++) {
                                    var idx = y * NX + x;
                                    if (obstacle[idx]) { uxNew[idx] = 0; uyNew[idx] = 0; continue; }

                                    var duxdx = (ux[idx + 1] - ux[idx - 1]) * 0.5;
                                    var duxdy = (ux[(y + 1) * NX + x] - ux[(y - 1) * NX + x]) * 0.5;
                                    var duydx = (uy[idx + 1] - uy[idx - 1]) * 0.5;
                                    var duydy = (uy[(y + 1) * NX + x] - uy[(y - 1) * NX + x]) * 0.5;

                                    var lapUx = ux[idx + 1] + ux[idx - 1] + ux[(y + 1) * NX + x] + ux[(y - 1) * NX + x] - 4 * ux[idx];
                                    var lapUy = uy[idx + 1] + uy[idx - 1] + uy[(y + 1) * NX + x] + uy[(y - 1) * NX + x] - 4 * uy[idx];

                                    uxNew[idx] = ux[idx] + 0.1 * (-ux[idx] * duxdx - uy[idx] * duxdy + visc * lapUx);
                                    uyNew[idx] = uy[idx] + 0.1 * (-ux[idx] * duydx - uy[idx] * duydy + visc * lapUy);
                                }
                            }

                            // Boundary: inflow left, outflow right
                            for (var y = 0; y < NY; y++) {
                                uxNew[y * NX] = 1.0;
                                uyNew[y * NX] = 0.02 * Math.sin(y * 0.3 + time * 2);
                                uxNew[y * NX + NX - 1] = uxNew[y * NX + NX - 2];
                                uyNew[y * NX + NX - 1] = uyNew[y * NX + NX - 2];
                            }
                            // Top/bottom: no-slip
                            for (var x = 0; x < NX; x++) {
                                uxNew[x] = 1.0; uyNew[x] = 0;
                                uxNew[(NY - 1) * NX + x] = 1.0; uyNew[(NY - 1) * NX + x] = 0;
                            }

                            for (var i = 0; i < NX * NY; i++) { ux[i] = uxNew[i]; uy[i] = uyNew[i]; }

                            // Compute vorticity
                            for (var y = 1; y < NY - 1; y++) {
                                for (var x = 1; x < NX - 1; x++) {
                                    var idx = y * NX + x;
                                    vort[idx] = (uy[idx + 1] - uy[idx - 1]) * 0.5 - (ux[(y + 1) * NX + x] - ux[(y - 1) * NX + x]) * 0.5;
                                }
                            }
                        }

                        var time = 0;
                        var canvas = viz.canvas;
                        var ctx = viz.ctx;

                        viz.animate(function(t) {
                            for (var s = 0; s < 4; s++) stepFlow();
                            time += 0.04;

                            viz.clear();
                            var dpr = window.devicePixelRatio || 1;
                            var pw = canvas.width, ph = canvas.height;
                            ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
                            var imgData = ctx.createImageData(pw, ph);
                            var data = imgData.data;

                            for (var py = 0; py < ph; py++) {
                                for (var px = 0; px < pw; px++) {
                                    var mx = Math.floor(px / pw * NX);
                                    var my = Math.floor(py / ph * NY);
                                    var idx = my * NX + mx;

                                    var r, g, b;
                                    if (obstacle[idx]) {
                                        r = 80; g = 80; b = 100;
                                    } else {
                                        var w = vort[idx];
                                        var s = Math.min(1, Math.abs(w) * 8);
                                        if (w > 0) {
                                            r = Math.round(12 + s * 230); g = Math.round(12 + s * 50); b = Math.round(32 + s * 20);
                                        } else {
                                            r = Math.round(12 + s * 50); g = Math.round(12 + s * 80); b = Math.round(32 + s * 230);
                                        }
                                    }

                                    var pidx = (py * pw + px) * 4;
                                    data[pidx] = r; data[pidx + 1] = g; data[pidx + 2] = b; data[pidx + 3] = 255;
                                }
                            }
                            ctx.putImageData(imgData, 0, 0);
                            ctx.restore();

                            // Label
                            ctx.fillStyle = 'rgba(0,0,0,0.5)';
                            ctx.fillRect(0, 0, viz.width, 28);
                            viz.screenText('Vorticity Field (Re = ' + Re.toFixed(0) + ')', viz.width / 2, 14, viz.colors.white, 13);

                            // Draw obstacle
                            var osx = cx / NX * viz.width;
                            var osy = cy / NY * viz.height;
                            var osr = cr / NX * viz.width;
                            ctx.fillStyle = '#555566';
                            ctx.beginPath(); ctx.arc(osx, osy, osr, 0, Math.PI * 2); ctx.fill();
                            ctx.strokeStyle = '#888'; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.arc(osx, osy, osr, 0, Math.PI * 2); ctx.stroke();
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'The Reynolds number for Navier-Stokes is \\(\\mathrm{Re} = VL/\\nu\\), where \\(V\\) is a characteristic velocity, \\(L\\) a length scale, and \\(\\nu\\) the viscosity. Explain physically why large \\(\\mathrm{Re}\\) means turbulence is more likely.',
                    hint: 'Think about the ratio of the nonlinear term \\((\\mathbf{v}\\cdot\\nabla)\\mathbf{v}\\) to the viscous term \\(\\nu\\Delta\\mathbf{v}\\).',
                    solution: 'The nonlinear (inertial) term scales as \\(V^2/L\\) and the viscous term as \\(\\nu V/L^2\\). Their ratio is \\(VL/\\nu = \\mathrm{Re}\\). When \\(\\mathrm{Re} \\gg 1\\), inertia dominates viscosity, so nonlinear effects (vortex stretching, energy cascade) overwhelm the stabilizing viscous damping, leading to turbulence.'
                },
                {
                    question: '(Essay) Reflect on the progression from Chapter 0 to Chapter 19. Choose one unifying theme (e.g., well-posedness, energy methods, or the role of function spaces) and trace how it evolved across the course, giving at least three specific examples from different chapters.',
                    hint: 'Consider how the same idea takes different forms in elliptic, parabolic, and hyperbolic settings.',
                    solution: 'Answers will vary. For example, tracing energy methods: (1) In Ch. 9, energy \\(E = \\frac{1}{2}\\int(u_t^2 + c^2 u_x^2)dx\\) is conserved for the wave equation, proving uniqueness. (2) In Ch. 11, the Dirichlet energy \\(\\int|\\nabla u|^2 dx\\) is minimized by harmonic functions, connecting elliptic PDEs to variational principles. (3) In Ch. 18, weak solutions in Sobolev spaces are found by minimizing energy functionals using Lax-Milgram and compactness. (4) Here in Ch. 19, energy conservation fails at shocks, motivating entropy conditions. The common thread: energy provides a priori bounds that control solutions, but the specifics depend critically on the PDE type.'
                }
            ]
        }
    ]
});
