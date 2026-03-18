window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch00',
    number: 0,
    title: 'What Is a PDE?',
    subtitle: 'The equations that govern the physical world',
    sections: [
        // ================================================================
        // SECTION 1: PDEs Are Everywhere
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'PDEs Are Everywhere',
            content: `
<h2>PDEs Are Everywhere</h2>

<div class="env-block intuition">
    <div class="env-title">Why Should You Care?</div>
    <div class="env-body">
        <p>Touch a cold metal railing on a winter morning. Heat flows from your warm hand into the metal, spreading along its length. The temperature at each point changes over time. How fast? How far? This is not a question about a single number evolving in time (that would be an ODE). The temperature depends on <em>both</em> position and time, so the equation governing it involves partial derivatives with respect to both variables. That equation is a <strong>partial differential equation</strong>.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Partial Differential Equation)</div>
    <div class="env-body">
        <p>A <strong>partial differential equation (PDE)</strong> is an equation involving an unknown function \\(u\\) of two or more independent variables and its partial derivatives. In general form:</p>
        \\[F\\bigl(x_1, \\ldots, x_n,\\, u,\\, u_{x_1}, \\ldots, u_{x_n},\\, u_{x_1 x_1}, \\ldots\\bigr) = 0.\\]
    </div>
</div>

<p>PDEs arise whenever a quantity depends on multiple continuous variables. They are the language of continuum physics. Here are five of the most important examples:</p>

<h3>Heat Conduction</h3>
<p>The temperature \\(u(x,t)\\) in a rod satisfies the <strong>heat equation</strong>:</p>
\\[u_t = k\\, u_{xx},\\]
<p>where \\(k > 0\\) is the thermal diffusivity. Heat flows from hot to cold, and the rate of change at a point is proportional to the curvature of the temperature profile. The visualization below shows this smoothing effect in action.</p>

<h3>Wave Propagation</h3>
<p>A vibrating string with displacement \\(u(x,t)\\) obeys the <strong>wave equation</strong>:</p>
\\[u_{tt} = c^2\\, u_{xx},\\]
<p>where \\(c\\) is the wave speed. Unlike the heat equation, this equation preserves shape (at least in 1D): an initial disturbance splits into two pulses traveling in opposite directions.</p>

<h3>Steady-State Temperature</h3>
<p>If we wait long enough for heat to reach equilibrium in a 2D plate, the temperature satisfies <strong>Laplace's equation</strong>:</p>
\\[u_{xx} + u_{yy} = 0.\\]
<p>Solutions (called <em>harmonic functions</em>) are as smooth as you could ever want and satisfy a remarkable mean-value property: the value at any point equals the average over any surrounding circle.</p>

<h3>Quantum Mechanics</h3>
<p>The wave function \\(\\psi(x,t)\\) of a quantum particle satisfies the <strong>Schrodinger equation</strong>:</p>
\\[i\\hbar\\, \\psi_t = -\\frac{\\hbar^2}{2m}\\, \\psi_{xx} + V(x)\\,\\psi.\\]
<p>This is formally similar to the heat equation with an imaginary diffusion coefficient, which is why quantum behavior looks so different from classical diffusion.</p>

<h3>Fluid Flow and Electromagnetism</h3>
<p>The Navier-Stokes equations govern fluid motion; Maxwell's equations govern electromagnetic fields. Both are systems of PDEs. The Navier-Stokes existence and smoothness problem remains one of the seven Millennium Prize Problems, with a $1,000,000 bounty.</p>

<div class="env-block remark">
    <div class="env-title">PDEs vs. ODEs</div>
    <div class="env-body">
        <p>An <strong>ODE</strong> (ordinary differential equation) involves a function of a single variable: \\(y' = f(t, y)\\). A <strong>PDE</strong> involves a function of multiple variables. This distinction is not merely notational; it changes the theory fundamentally. ODE solutions are curves; PDE solutions are surfaces or higher-dimensional objects. The existence and uniqueness theory for PDEs is far richer and more delicate than for ODEs.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-heat-demo"></div>
<div class="viz-placeholder" data-viz="viz-wave-demo"></div>
`,
            visualizations: [
                {
                    id: 'viz-heat-demo',
                    title: '1D Heat Equation: Diffusion in Action',
                    description: 'An initial temperature bump diffuses over time. Watch how the heat equation smooths out sharp features, spreading energy from hot regions to cold. The total area (total heat) is conserved.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 60, originY: 300, scale: 1
                        });

                        var N = 200;
                        var dx = 1.0 / N;
                        var k = 0.4;
                        var dt = 0.4 * dx * dx / k;
                        var u = new Float64Array(N + 1);
                        var uNew = new Float64Array(N + 1);
                        var running = true;
                        var stepsPerFrame = 5;
                        var speed = 1.0;

                        function initBump() {
                            for (var i = 0; i <= N; i++) {
                                var x = i * dx;
                                u[i] = Math.exp(-200 * (x - 0.5) * (x - 0.5));
                            }
                        }
                        initBump();

                        VizEngine.createSlider(controls, 'Diffusivity k', 0.1, 2.0, k, 0.1, function(v) {
                            k = v;
                            dt = 0.4 * dx * dx / k;
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            initBump();
                        });

                        var pauseBtn = VizEngine.createButton(controls, 'Pause', function() {
                            running = !running;
                            pauseBtn.textContent = running ? 'Pause' : 'Play';
                        });

                        function step() {
                            for (var s = 0; s < stepsPerFrame; s++) {
                                uNew[0] = 0;
                                uNew[N] = 0;
                                for (var i = 1; i < N; i++) {
                                    uNew[i] = u[i] + k * dt / (dx * dx) * (u[i + 1] - 2 * u[i] + u[i - 1]);
                                }
                                var tmp = u; u = uNew; uNew = tmp;
                            }
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var plotL = 60, plotR = viz.width - 30;
                            var plotT = 40, plotB = 300;
                            var plotW = plotR - plotL;
                            var plotH = plotB - plotT;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(plotL, plotB);
                            ctx.lineTo(plotR, plotB);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(plotL, plotB);
                            ctx.lineTo(plotL, plotT);
                            ctx.stroke();

                            // Labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('x', (plotL + plotR) / 2, plotB + 25);
                            ctx.save();
                            ctx.translate(15, (plotT + plotB) / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('u(x, t)', 0, 0);
                            ctx.restore();

                            // Tick marks on x-axis
                            for (var t = 0; t <= 10; t++) {
                                var tx = plotL + t / 10 * plotW;
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(tx, plotT);
                                ctx.lineTo(tx, plotB);
                                ctx.stroke();
                                if (t % 2 === 0) {
                                    ctx.fillStyle = viz.colors.text;
                                    ctx.font = '10px -apple-system,sans-serif';
                                    ctx.textAlign = 'center';
                                    ctx.fillText((t / 10).toFixed(1), tx, plotB + 12);
                                }
                            }

                            // Y-axis ticks
                            for (var yy = 0; yy <= 4; yy++) {
                                var yv = yy * 0.25;
                                var sy = plotB - yv * plotH;
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(plotL, sy);
                                ctx.lineTo(plotR, sy);
                                ctx.stroke();
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'right';
                                ctx.fillText(yv.toFixed(2), plotL - 5, sy + 3);
                            }

                            // Plot the solution
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= N; i++) {
                                var px = plotL + (i / N) * plotW;
                                var py = plotB - u[i] * plotH;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Fill under curve
                            ctx.fillStyle = viz.colors.blue + '22';
                            ctx.beginPath();
                            ctx.moveTo(plotL, plotB);
                            for (var j = 0; j <= N; j++) {
                                var px2 = plotL + (j / N) * plotW;
                                var py2 = plotB - u[j] * plotH;
                                ctx.lineTo(px2, py2);
                            }
                            ctx.lineTo(plotR, plotB);
                            ctx.closePath();
                            ctx.fill();

                            // Title
                            viz.screenText('Heat Equation: u_t = k u_xx', viz.width / 2, 18, viz.colors.white, 14);

                            // Max value
                            var maxU = 0;
                            for (var m = 0; m <= N; m++) maxU = Math.max(maxU, u[m]);
                            viz.screenText('max u = ' + maxU.toFixed(4), viz.width - 80, 18, viz.colors.teal, 11);
                        }

                        viz.animate(function() {
                            if (running) step();
                            draw();
                        });
                        return viz;
                    }
                },
                {
                    id: 'viz-wave-demo',
                    title: '1D Wave Equation: Pluck a String',
                    description: 'An initial pluck on a string splits into two traveling waves. Unlike the heat equation, the wave equation preserves sharp features. Watch the pulse bounce off the fixed endpoints.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 60, originY: 300, scale: 1
                        });

                        var N = 300;
                        var dx = 1.0 / N;
                        var c = 1.0;
                        var dt = 0.8 * dx / c;
                        var u = new Float64Array(N + 1);
                        var uPrev = new Float64Array(N + 1);
                        var uNext = new Float64Array(N + 1);
                        var running = true;
                        var stepsPerFrame = 3;

                        function initPluck() {
                            for (var i = 0; i <= N; i++) {
                                var x = i * dx;
                                u[i] = Math.exp(-400 * (x - 0.5) * (x - 0.5));
                                uPrev[i] = u[i];
                            }
                            u[0] = 0; u[N] = 0;
                            uPrev[0] = 0; uPrev[N] = 0;
                        }
                        initPluck();

                        VizEngine.createSlider(controls, 'Wave speed c', 0.3, 2.0, c, 0.1, function(v) {
                            c = v;
                            dt = 0.8 * dx / c;
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            initPluck();
                        });

                        var pauseBtn = VizEngine.createButton(controls, 'Pause', function() {
                            running = !running;
                            pauseBtn.textContent = running ? 'Pause' : 'Play';
                        });

                        function step() {
                            var r = c * dt / dx;
                            var r2 = r * r;
                            for (var s = 0; s < stepsPerFrame; s++) {
                                uNext[0] = 0;
                                uNext[N] = 0;
                                for (var i = 1; i < N; i++) {
                                    uNext[i] = 2 * u[i] - uPrev[i] + r2 * (u[i + 1] - 2 * u[i] + u[i - 1]);
                                }
                                var tmp = uPrev;
                                uPrev = u;
                                u = uNext;
                                uNext = tmp;
                            }
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var plotL = 60, plotR = viz.width - 30;
                            var plotT = 40, plotB = 300;
                            var plotW = plotR - plotL;
                            var plotH = plotB - plotT;
                            var midY = (plotT + plotB) / 2;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(plotL, midY);
                            ctx.lineTo(plotR, midY);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(plotL, plotB);
                            ctx.lineTo(plotL, plotT);
                            ctx.stroke();

                            // Grid
                            for (var g = 0; g <= 10; g++) {
                                var gx = plotL + g / 10 * plotW;
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(gx, plotT);
                                ctx.lineTo(gx, plotB);
                                ctx.stroke();
                            }

                            // Labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('x', (plotL + plotR) / 2, plotB + 20);

                            // Plot
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= N; i++) {
                                var px = plotL + (i / N) * plotW;
                                var py = midY - u[i] * (plotH / 2);
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Fixed endpoints
                            ctx.fillStyle = viz.colors.red;
                            ctx.beginPath();
                            ctx.arc(plotL, midY, 5, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.beginPath();
                            ctx.arc(plotR, midY, 5, 0, Math.PI * 2);
                            ctx.fill();

                            // Title
                            viz.screenText('Wave Equation: u_tt = c\u00B2 u_xx', viz.width / 2, 18, viz.colors.white, 14);
                        }

                        viz.animate(function() {
                            if (running) step();
                            draw();
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Which of the following are PDEs and which are ODEs? (a) \\(y\' + y = e^t\\), (b) \\(u_{xx} + u_{yy} = 0\\), (c) \\(\\frac{d^2 y}{dt^2} + \\omega^2 y = 0\\), (d) \\(u_t = u_{xx} + u^3\\).',
                    hint: 'Count the number of independent variables. If the unknown function depends on one variable, it is an ODE.',
                    solution: '(a) ODE: \\(y\\) depends on \\(t\\) alone. (b) PDE: \\(u\\) depends on \\(x\\) and \\(y\\). (c) ODE: \\(y\\) depends on \\(t\\) alone. (d) PDE: \\(u\\) depends on \\(x\\) and \\(t\\).'
                },
                {
                    question: 'Verify that \\(u(x,t) = e^{-k\\pi^2 t} \\sin(\\pi x)\\) satisfies the heat equation \\(u_t = k u_{xx}\\) on \\([0,1]\\) with \\(u(0,t) = u(1,t) = 0\\).',
                    hint: 'Compute \\(u_t\\) and \\(u_{xx}\\) separately and check that \\(u_t = k u_{xx}\\).',
                    solution: '\\(u_t = -k\\pi^2 e^{-k\\pi^2 t} \\sin(\\pi x)\\). \\(u_{xx} = -\\pi^2 e^{-k\\pi^2 t} \\sin(\\pi x)\\). So \\(k u_{xx} = -k\\pi^2 e^{-k\\pi^2 t} \\sin(\\pi x) = u_t\\). \\(\\checkmark\\) Also \\(u(0,t) = 0\\) and \\(u(1,t) = \\sin(\\pi) \\cdot (\\ldots) = 0\\). \\(\\checkmark\\)'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Classification
        // ================================================================
        {
            id: 'sec-classification',
            title: 'Classification',
            content: `
<h2>Classification of PDEs</h2>

<div class="env-block intuition">
    <div class="env-title">Why Classify?</div>
    <div class="env-body">
        <p>Not all PDEs behave the same way. The heat equation smooths things out; the wave equation preserves sharp features; Laplace's equation imposes extreme regularity. These qualitative differences can be read off from the <em>coefficients</em> of the highest-order terms, much like the discriminant of a conic section tells you whether it is an ellipse, parabola, or hyperbola.</p>
    </div>
</div>

<h3>Order and Linearity</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Order)</div>
    <div class="env-body">
        <p>The <strong>order</strong> of a PDE is the highest order of partial derivative that appears. For example, \\(u_t = k u_{xx}\\) is second-order (the highest derivative is \\(u_{xx}\\)).</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Linear PDE)</div>
    <div class="env-body">
        <p>A PDE is <strong>linear</strong> if the unknown function \\(u\\) and its derivatives appear only to the first power and are not multiplied together. Formally, the PDE \\(L[u] = f\\) is linear if \\(L\\) is a linear operator:</p>
        \\[L[\\alpha u + \\beta v] = \\alpha L[u] + \\beta L[v]\\]
        <p>for all constants \\(\\alpha, \\beta\\) and functions \\(u, v\\). If \\(f = 0\\), the equation is <strong>homogeneous</strong>.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Examples</div>
    <div class="env-body">
        <ul>
            <li><strong>Linear:</strong> \\(u_t = k u_{xx}\\) (heat), \\(u_{tt} = c^2 u_{xx}\\) (wave), \\(u_{xx} + u_{yy} = 0\\) (Laplace).</li>
            <li><strong>Nonlinear:</strong> \\(u_t + u\\, u_x = 0\\) (Burgers'), \\(u_t = \\nabla \\cdot (|\\nabla u|^{p-2} \\nabla u)\\) (p-Laplacian).</li>
        </ul>
    </div>
</div>

<h3>Elliptic, Parabolic, Hyperbolic</h3>

<p>For a second-order linear PDE in two variables,</p>
\\[a\\, u_{xx} + 2b\\, u_{xy} + c\\, u_{yy} + \\text{(lower-order terms)} = 0,\\]
<p>the type is determined by the <strong>discriminant</strong> \\(\\Delta = b^2 - ac\\):</p>

<div class="env-block theorem">
    <div class="env-title">Classification by Discriminant</div>
    <div class="env-body">
        <table style="width:100%;text-align:center;">
            <tr><th>Discriminant</th><th>Type</th><th>Prototype</th><th>Behavior</th></tr>
            <tr><td>\\(\\Delta < 0\\)</td><td><strong>Elliptic</strong></td><td>Laplace: \\(u_{xx} + u_{yy} = 0\\)</td><td>Steady-state, smooth</td></tr>
            <tr><td>\\(\\Delta = 0\\)</td><td><strong>Parabolic</strong></td><td>Heat: \\(u_t = u_{xx}\\)</td><td>Diffusion, smoothing</td></tr>
            <tr><td>\\(\\Delta > 0\\)</td><td><strong>Hyperbolic</strong></td><td>Wave: \\(u_{tt} = u_{xx}\\)</td><td>Propagation, signals</td></tr>
        </table>
    </div>
</div>

<p>The analogy with conic sections is exact: \\(ax^2 + 2bxy + cy^2 = 1\\) defines an ellipse (\\(\\Delta < 0\\)), a parabola (\\(\\Delta = 0\\)), or a hyperbola (\\(\\Delta > 0\\)). The PDE classification inherits the same names and for good reason: the characteristic curves of the PDE are the same type of conic.</p>

<div class="env-block remark">
    <div class="env-title">Higher Dimensions</div>
    <div class="env-body">
        <p>In \\(n\\) variables, a second-order PDE \\(\\sum_{i,j} a_{ij} u_{x_i x_j} + \\ldots = 0\\) is classified by the eigenvalues of the coefficient matrix \\((a_{ij})\\). If all eigenvalues have the same sign: elliptic. If one is zero: parabolic. If all are nonzero but one has opposite sign: hyperbolic.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-classification-diagram"></div>
`,
            visualizations: [
                {
                    id: 'viz-classification-diagram',
                    title: 'PDE Classification Explorer',
                    description: 'Adjust the coefficients a, b, c of the PDE a u_xx + 2b u_xy + c u_yy = 0. The discriminant b\u00B2 - ac determines the type. Watch how the associated conic section changes shape.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 400, originY: 190, scale: 60
                        });

                        var a = 1, b = 0, c = 1;

                        VizEngine.createSlider(controls, 'a', -2, 2, a, 0.1, function(v) { a = v; draw(); });
                        VizEngine.createSlider(controls, 'b', -2, 2, b, 0.1, function(v) { b = v; draw(); });
                        VizEngine.createSlider(controls, 'c', -2, 2, c, 0.1, function(v) { c = v; draw(); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var disc = b * b - a * c;
                            var type, color;
                            if (Math.abs(disc) < 0.01) {
                                type = 'Parabolic';
                                color = viz.colors.orange;
                            } else if (disc < 0) {
                                type = 'Elliptic';
                                color = viz.colors.blue;
                            } else {
                                type = 'Hyperbolic';
                                color = viz.colors.red;
                            }

                            // Left panel: info
                            var infoX = 30, infoY = 40;
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('PDE: ' + fmtCoeff(a, 'u_xx') + fmtCoeffPlus(2 * b, 'u_xy') + fmtCoeffPlus(c, 'u_yy') + ' = 0', infoX, infoY);

                            ctx.font = '13px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('\u0394 = b\u00B2 - ac = ' + disc.toFixed(2), infoX, infoY + 30);

                            ctx.fillStyle = color;
                            ctx.font = 'bold 16px -apple-system,sans-serif';
                            ctx.fillText(type, infoX, infoY + 60);

                            // Prototypes
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text;
                            var py = infoY + 90;
                            ctx.fillText('\u0394 < 0  \u2192  Elliptic (Laplace)', infoX, py);
                            ctx.fillText('\u0394 = 0  \u2192  Parabolic (Heat)', infoX, py + 18);
                            ctx.fillText('\u0394 > 0  \u2192  Hyperbolic (Wave)', infoX, py + 36);

                            // Discriminant bar
                            var barX = infoX, barY = py + 60, barW = 200, barH = 16;
                            ctx.fillStyle = viz.colors.grid;
                            ctx.fillRect(barX, barY, barW, barH);
                            var barPos = Math.max(0, Math.min(1, (disc + 4) / 8));
                            ctx.fillStyle = color;
                            ctx.beginPath();
                            ctx.arc(barX + barPos * barW, barY + barH / 2, 6, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '9px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('-4', barX, barY + barH + 12);
                            ctx.textAlign = 'center';
                            ctx.fillText('0', barX + barW / 2, barY + barH + 12);
                            ctx.textAlign = 'right';
                            ctx.fillText('+4', barX + barW, barY + barH + 12);

                            // Right panel: conic section a*xi^2 + 2b*xi*eta + c*eta^2 = 1
                            // Draw grid
                            for (var gx = -2; gx <= 2; gx++) {
                                var sx = viz.originX + gx * viz.scale;
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(sx, 0);
                                ctx.lineTo(sx, viz.height);
                                ctx.stroke();
                            }
                            for (var gy = -2; gy <= 2; gy++) {
                                var sy = viz.originY - gy * viz.scale;
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(280, sy);
                                ctx.lineTo(viz.width, sy);
                                ctx.stroke();
                            }

                            // Axes for conic
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(280, viz.originY);
                            ctx.lineTo(viz.width, viz.originY);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(viz.originX, 0);
                            ctx.lineTo(viz.originX, viz.height);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('\u03BE', viz.width - 10, viz.originY - 8);
                            ctx.fillText('\u03B7', viz.originX + 10, 12);

                            // Draw conic: a*xi^2 + 2b*xi*eta + c*eta^2 = 1
                            ctx.strokeStyle = color;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var started = false;
                            for (var th = 0; th <= 2 * Math.PI + 0.02; th += 0.01) {
                                var xi = Math.cos(th);
                                var eta = Math.sin(th);
                                var q = a * xi * xi + 2 * b * xi * eta + c * eta * eta;
                                if (Math.abs(q) < 0.001) { started = false; continue; }
                                var r = 1 / Math.sqrt(Math.abs(q));
                                if (r > 5) { started = false; continue; }
                                var sign = q > 0 ? 1 : -1;
                                var px = viz.originX + xi * r * viz.scale * sign;
                                var pyc = viz.originY - eta * r * viz.scale * sign;
                                if (px < 280 || px > viz.width || pyc < 0 || pyc > viz.height) { started = false; continue; }
                                if (!started) { ctx.moveTo(px, pyc); started = true; }
                                else ctx.lineTo(px, pyc);
                            }
                            ctx.stroke();

                            // For hyperbola, draw second branch
                            if (disc > 0.01) {
                                ctx.beginPath();
                                started = false;
                                for (var th2 = 0; th2 <= 2 * Math.PI + 0.02; th2 += 0.01) {
                                    var xi2 = Math.cos(th2);
                                    var eta2 = Math.sin(th2);
                                    var q2 = a * xi2 * xi2 + 2 * b * xi2 * eta2 + c * eta2 * eta2;
                                    if (q2 >= -0.001) { started = false; continue; }
                                    var r2 = 1 / Math.sqrt(-q2);
                                    if (r2 > 5) { started = false; continue; }
                                    var px2 = viz.originX + xi2 * r2 * viz.scale;
                                    var pyc2 = viz.originY - eta2 * r2 * viz.scale;
                                    if (px2 < 280 || px2 > viz.width || pyc2 < 0 || pyc2 > viz.height) { started = false; continue; }
                                    if (!started) { ctx.moveTo(px2, pyc2); started = true; }
                                    else ctx.lineTo(px2, pyc2);
                                }
                                ctx.stroke();
                            }

                            viz.screenText('Associated conic section', viz.originX, viz.height - 15, viz.colors.text, 11);
                        }

                        function fmtCoeff(v, name) {
                            if (Math.abs(v) < 0.01) return '';
                            if (Math.abs(v - 1) < 0.01) return name;
                            if (Math.abs(v + 1) < 0.01) return '-' + name;
                            return v.toFixed(1) + name;
                        }
                        function fmtCoeffPlus(v, name) {
                            if (Math.abs(v) < 0.01) return '';
                            var s = fmtCoeff(Math.abs(v), name);
                            return (v > 0 ? ' + ' : ' - ') + s;
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Classify each PDE as elliptic, parabolic, or hyperbolic: (a) \\(u_{xx} + 4u_{yy} = 0\\), (b) \\(u_{xx} - 4u_{yy} = 0\\), (c) \\(u_{xx} + 2u_{xy} + u_{yy} = 0\\).',
                    hint: 'Identify \\(a, b, c\\) and compute \\(\\Delta = b^2 - ac\\).',
                    solution: '(a) \\(a=1, b=0, c=4\\). \\(\\Delta = 0 - 4 = -4 < 0\\): <strong>elliptic</strong>. (b) \\(a=1, b=0, c=-4\\). \\(\\Delta = 0 + 4 = 4 > 0\\): <strong>hyperbolic</strong>. (c) \\(a=1, b=1, c=1\\). \\(\\Delta = 1 - 1 = 0\\): <strong>parabolic</strong>.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: The Big Three
        // ================================================================
        {
            id: 'sec-examples',
            title: 'The Big Three',
            content: `
<h2>The Big Three: Laplace, Heat, and Wave</h2>

<div class="env-block intuition">
    <div class="env-title">The Trinity of PDEs</div>
    <div class="env-body">
        <p>Three equations dominate the theory of PDEs: Laplace's equation (elliptic), the heat equation (parabolic), and the wave equation (hyperbolic). Every second-order linear PDE with constant coefficients can be transformed into one of these three by a change of variables. They are the archetypes, and understanding them is the key to understanding all the rest.</p>
    </div>
</div>

<h3>Laplace's Equation</h3>
\\[\\Delta u = u_{x_1 x_1} + u_{x_2 x_2} + \\cdots + u_{x_n x_n} = 0\\]
<p>Solutions are called <strong>harmonic functions</strong>. They model steady-state temperature, electrostatic potentials, and gravitational potentials. Key properties:</p>
<ul>
    <li><strong>Mean-value property:</strong> \\(u(x_0) = \\frac{1}{|\\partial B_r|} \\int_{\\partial B_r(x_0)} u\\, dS\\). The value at any point equals the average over any sphere centered there.</li>
    <li><strong>Maximum principle:</strong> A harmonic function on a bounded domain achieves its maximum on the boundary.</li>
    <li><strong>Regularity:</strong> Harmonic functions are infinitely differentiable (in fact, real-analytic).</li>
</ul>

<h3>The Heat Equation</h3>
\\[u_t = k \\Delta u\\]
<p>Models diffusion of heat, chemical concentrations, or probability density. Key properties:</p>
<ul>
    <li><strong>Infinite speed of propagation:</strong> A localized disturbance is instantly felt everywhere (though exponentially small far away).</li>
    <li><strong>Smoothing:</strong> Even discontinuous initial data becomes \\(C^\\infty\\) for \\(t > 0\\).</li>
    <li><strong>Irreversibility:</strong> The heat equation is not well-posed backward in time. You cannot "undo" diffusion.</li>
</ul>

<h3>The Wave Equation</h3>
\\[u_{tt} = c^2 \\Delta u\\]
<p>Models vibrations, sound, light, and seismic waves. Key properties:</p>
<ul>
    <li><strong>Finite speed of propagation:</strong> Disturbances travel at speed \\(c\\). A signal cannot be felt until the wave front arrives.</li>
    <li><strong>No smoothing:</strong> The wave equation preserves singularities. A shock stays a shock.</li>
    <li><strong>Reversibility:</strong> The wave equation is time-reversible: if \\(u(x,t)\\) is a solution, so is \\(u(x,-t)\\).</li>
</ul>

<div class="env-block remark">
    <div class="env-title">Comparison Table</div>
    <div class="env-body">
        <table style="width:100%;text-align:center;">
            <tr><th></th><th>Laplace</th><th>Heat</th><th>Wave</th></tr>
            <tr><td>Type</td><td>Elliptic</td><td>Parabolic</td><td>Hyperbolic</td></tr>
            <tr><td>Time?</td><td>No (steady)</td><td>Yes (forward)</td><td>Yes (both dirs)</td></tr>
            <tr><td>Smoothing?</td><td>Maximal</td><td>Yes (instant)</td><td>No</td></tr>
            <tr><td>Speed</td><td>N/A</td><td>Infinite</td><td>Finite (= c)</td></tr>
            <tr><td>Reversible?</td><td>N/A</td><td>No</td><td>Yes</td></tr>
        </table>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-laplace-demo"></div>
`,
            visualizations: [
                {
                    id: 'viz-laplace-demo',
                    title: '2D Laplace Equation: Steady-State Temperature',
                    description: 'A 2D plate with fixed boundary temperatures. The interior temperature is the steady-state solution of the heat equation (i.e., satisfies Laplace\'s equation). Watch how the solution interpolates smoothly between boundary values.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var M = 60;
                        var u = [];
                        var topT = 100, botT = 0, leftT = 50, rightT = 50;

                        VizEngine.createSlider(controls, 'Top T', 0, 100, topT, 5, function(v) { topT = v; solve(); draw(); });
                        VizEngine.createSlider(controls, 'Bottom T', 0, 100, botT, 5, function(v) { botT = v; solve(); draw(); });

                        function initGrid() {
                            u = [];
                            for (var i = 0; i <= M; i++) {
                                u[i] = new Float64Array(M + 1);
                            }
                        }

                        function applyBC() {
                            for (var i = 0; i <= M; i++) {
                                u[0][i] = topT;
                                u[M][i] = botT;
                                u[i][0] = leftT;
                                u[i][M] = rightT;
                            }
                        }

                        function solve() {
                            initGrid();
                            applyBC();
                            // Gauss-Seidel iterations
                            for (var iter = 0; iter < 500; iter++) {
                                for (var i = 1; i < M; i++) {
                                    for (var j = 1; j < M; j++) {
                                        u[i][j] = 0.25 * (u[i - 1][j] + u[i + 1][j] + u[i][j - 1] + u[i][j + 1]);
                                    }
                                }
                            }
                        }

                        function draw() {
                            var ctx = viz.ctx;
                            var plotL = 60, plotT2 = 30, plotSize = Math.min(300, viz.height - 60);
                            var cellW = plotSize / M;
                            var cellH = plotSize / M;

                            viz.clear();

                            // Draw heatmap
                            for (var i = 0; i <= M; i++) {
                                for (var j = 0; j <= M; j++) {
                                    var t = u[i][j] / 100;
                                    var r = Math.round(255 * Math.min(1, 0.3 + 0.7 * t));
                                    var g = Math.round(255 * (0.3 + 0.4 * Math.sin(t * 3.14)));
                                    var bl = Math.round(255 * Math.min(1, 1 - 0.7 * t));
                                    ctx.fillStyle = 'rgb(' + r + ',' + g + ',' + bl + ')';
                                    ctx.fillRect(plotL + j * cellW, plotT2 + i * cellH, Math.ceil(cellW), Math.ceil(cellH));
                                }
                            }

                            // Border labels
                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('T = ' + topT, plotL + plotSize / 2, plotT2 - 8);
                            ctx.fillText('T = ' + botT, plotL + plotSize / 2, plotT2 + plotSize + 18);
                            ctx.save();
                            ctx.translate(plotL - 12, plotT2 + plotSize / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('T = ' + leftT, 0, 0);
                            ctx.restore();
                            ctx.save();
                            ctx.translate(plotL + plotSize + 15, plotT2 + plotSize / 2);
                            ctx.rotate(Math.PI / 2);
                            ctx.fillText('T = ' + rightT, 0, 0);
                            ctx.restore();

                            // Colorbar
                            var cbX = plotL + plotSize + 40, cbW = 18, cbH = plotSize;
                            for (var ci = 0; ci < cbH; ci++) {
                                var ct = 1 - ci / cbH;
                                var cr = Math.round(255 * Math.min(1, 0.3 + 0.7 * ct));
                                var cg = Math.round(255 * (0.3 + 0.4 * Math.sin(ct * 3.14)));
                                var cb = Math.round(255 * Math.min(1, 1 - 0.7 * ct));
                                ctx.fillStyle = 'rgb(' + cr + ',' + cg + ',' + cb + ')';
                                ctx.fillRect(cbX, plotT2 + ci, cbW, 2);
                            }
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('100', cbX + cbW + 4, plotT2 + 5);
                            ctx.fillText('50', cbX + cbW + 4, plotT2 + cbH / 2);
                            ctx.fillText('0', cbX + cbW + 4, plotT2 + cbH);

                            viz.screenText('Laplace Equation: \u2207\u00B2u = 0 (steady state)', viz.width / 2, viz.height - 15, viz.colors.white, 13);
                        }

                        solve();
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify that \\(u(x,y) = e^x \\cos y\\) is harmonic, i.e., satisfies \\(u_{xx} + u_{yy} = 0\\).',
                    hint: 'Compute the second partial derivatives with respect to \\(x\\) and \\(y\\) separately.',
                    solution: '\\(u_{xx} = e^x \\cos y\\). \\(u_{yy} = -e^x \\cos y\\). So \\(u_{xx} + u_{yy} = e^x \\cos y - e^x \\cos y = 0\\). \\(\\checkmark\\)'
                },
                {
                    question: 'The fundamental solution of the heat equation in 1D is \\(\\Phi(x,t) = \\frac{1}{\\sqrt{4\\pi k t}} e^{-x^2/(4kt)}\\). Show that for any \\(t > 0\\), \\(\\int_{-\\infty}^{\\infty} \\Phi(x,t)\\, dx = 1\\).',
                    hint: 'Use the Gaussian integral: \\(\\int_{-\\infty}^{\\infty} e^{-\\alpha x^2}\\, dx = \\sqrt{\\pi/\\alpha}\\).',
                    solution: '\\(\\int_{-\\infty}^{\\infty} \\frac{1}{\\sqrt{4\\pi k t}} e^{-x^2/(4kt)}\\, dx = \\frac{1}{\\sqrt{4\\pi k t}} \\cdot \\sqrt{\\frac{\\pi}{1/(4kt)}} = \\frac{1}{\\sqrt{4\\pi k t}} \\cdot \\sqrt{4\\pi k t} = 1\\). \\(\\checkmark\\)'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Well-Posedness
        // ================================================================
        {
            id: 'sec-well-posedness',
            title: 'Well-Posedness',
            content: `
<h2>Well-Posedness: Hadamard's Criteria</h2>

<div class="env-block intuition">
    <div class="env-title">When Is a Problem "Good"?</div>
    <div class="env-body">
        <p>Not every PDE with boundary conditions has a meaningful solution. Jacques Hadamard (1902) identified three properties that a "well-posed" problem must satisfy. If any one fails, the mathematical model is suspect and the physical conclusions may be unreliable.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Well-Posedness)</div>
    <div class="env-body">
        <p>A PDE problem (equation + domain + boundary/initial conditions) is <strong>well-posed</strong> in the sense of Hadamard if:</p>
        <ol>
            <li><strong>Existence:</strong> A solution exists.</li>
            <li><strong>Uniqueness:</strong> The solution is unique.</li>
            <li><strong>Continuous dependence on data:</strong> Small changes in the data produce small changes in the solution.</li>
        </ol>
        <p>A problem that fails any of these is <strong>ill-posed</strong>.</p>
    </div>
</div>

<p>Each condition matters for different reasons:</p>
<ul>
    <li><strong>Existence</strong> ensures we are not trying to solve an impossible problem (e.g., prescribing contradictory boundary conditions).</li>
    <li><strong>Uniqueness</strong> ensures the solution is determined by the data, so the model is predictive.</li>
    <li><strong>Continuous dependence</strong> ensures robustness: since physical measurements always have error, we need the solution to be stable under small perturbations.</li>
</ul>

<div class="env-block example">
    <div class="env-title">Example: Hadamard's Ill-Posed Problem</div>
    <div class="env-body">
        <p>Consider Laplace's equation \\(u_{xx} + u_{yy} = 0\\) with initial conditions on \\(y = 0\\):</p>
        \\[u(x, 0) = 0, \\quad u_y(x, 0) = \\frac{1}{n} \\sin(nx).\\]
        <p>The solution is \\(u(x,y) = \\frac{1}{n^2} \\sin(nx) \\sinh(ny)\\). The initial data has amplitude \\(1/n \\to 0\\), but at any fixed \\(y > 0\\), \\(\\sinh(ny)/n^2 \\to \\infty\\) as \\(n \\to \\infty\\). The solution blows up even though the data becomes arbitrarily small. This is a classic example of continuous dependence failing: Laplace's equation is ill-posed as an initial-value problem.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">The Right Conditions for the Right Equation</div>
    <div class="env-body">
        <p>Well-posedness depends on <em>matching the right type of conditions to the right type of equation</em>:</p>
        <ul>
            <li><strong>Elliptic</strong> (Laplace): Boundary conditions on the entire boundary. Not initial-value problems.</li>
            <li><strong>Parabolic</strong> (Heat): Initial condition at \\(t=0\\) + boundary conditions. Forward in time only.</li>
            <li><strong>Hyperbolic</strong> (Wave): Initial conditions (both \\(u\\) and \\(u_t\\) at \\(t=0\\)) + boundary conditions.</li>
        </ul>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-well-posedness"></div>
`,
            visualizations: [
                {
                    id: 'viz-well-posedness',
                    title: 'Well-Posedness: Stable vs. Ill-Posed',
                    description: 'Compare the heat equation (well-posed, stable) with the backward heat equation (ill-posed). A small perturbation to the initial condition has a controlled effect on the heat equation solution but an explosive effect on the backward heat equation.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var perturbN = 5;
                        var perturbAmp = 0.05;
                        var tVal = 0.02;

                        VizEngine.createSlider(controls, 'Perturbation freq n', 1, 30, perturbN, 1, function(v) { perturbN = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'Amplitude \u03B5', 0.01, 0.2, perturbAmp, 0.01, function(v) { perturbAmp = v; draw(); });
                        VizEngine.createSlider(controls, 'Time t', 0.001, 0.1, tVal, 0.001, function(v) { tVal = v; draw(); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var n = perturbN;
                            var eps = perturbAmp;
                            var t = tVal;

                            var plotL = 40, plotR = 270, plotT = 50, plotB = 340;
                            var plotW = plotR - plotL, plotH = plotB - plotT;

                            // Left panel: forward heat (well-posed)
                            viz.screenText('Forward Heat (Well-Posed)', (plotL + plotR) / 2, 20, viz.colors.blue, 12);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(plotL, plotB);
                            ctx.lineTo(plotR, plotB);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(plotL, plotB);
                            ctx.lineTo(plotL, plotT);
                            ctx.stroke();

                            var midY = (plotT + plotB) / 2;

                            // Base solution: u(x,t) = e^{-pi^2 t} sin(pi x)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = i / 200;
                                var y = Math.exp(-Math.PI * Math.PI * t) * Math.sin(Math.PI * x);
                                var px = plotL + x * plotW;
                                var py = midY - y * plotH * 0.4;
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Perturbed solution
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            for (var i2 = 0; i2 <= 200; i2++) {
                                var x2 = i2 / 200;
                                var y2 = Math.exp(-Math.PI * Math.PI * t) * Math.sin(Math.PI * x2) +
                                          eps * Math.exp(-n * n * Math.PI * Math.PI * t) * Math.sin(n * Math.PI * x2);
                                var px2 = plotL + x2 * plotW;
                                var py2 = midY - y2 * plotH * 0.4;
                                if (i2 === 0) ctx.moveTo(px2, py2); else ctx.lineTo(px2, py2);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Effect text
                            var forwardDecay = eps * Math.exp(-n * n * Math.PI * Math.PI * t);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Perturbation effect: ' + forwardDecay.toExponential(2), plotL, plotB + 20);
                            ctx.fillText('\u03B5\u00B7e^(-n\u00B2\u03C0\u00B2t) \u2192 0 (stable)', plotL, plotB + 34);

                            // Right panel: backward heat (ill-posed)
                            var plotL2 = 310, plotR2 = 540;
                            var plotW2 = plotR2 - plotL2;

                            viz.screenText('Backward Heat (Ill-Posed)', (plotL2 + plotR2) / 2, 20, viz.colors.red, 12);

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(plotL2, plotB);
                            ctx.lineTo(plotR2, plotB);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(plotL2, plotB);
                            ctx.lineTo(plotL2, plotT);
                            ctx.stroke();

                            // Base solution
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var j = 0; j <= 200; j++) {
                                var xb = j / 200;
                                var yb = Math.exp(-Math.PI * Math.PI * t) * Math.sin(Math.PI * xb);
                                var pxb = plotL2 + xb * plotW2;
                                var pyb = midY - yb * plotH * 0.4;
                                if (j === 0) ctx.moveTo(pxb, pyb); else ctx.lineTo(pxb, pyb);
                            }
                            ctx.stroke();

                            // Perturbed: backward means e^{+n^2 pi^2 t}
                            var backwardGrowth = eps * Math.exp(n * n * Math.PI * Math.PI * t);
                            var clampedAmp = Math.min(backwardGrowth, 3);

                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            for (var j2 = 0; j2 <= 200; j2++) {
                                var xb2 = j2 / 200;
                                var yb2 = Math.exp(-Math.PI * Math.PI * t) * Math.sin(Math.PI * xb2) +
                                           clampedAmp * Math.sin(n * Math.PI * xb2);
                                yb2 = Math.max(-2, Math.min(2, yb2));
                                var pxb2 = plotL2 + xb2 * plotW2;
                                var pyb2 = midY - yb2 * plotH * 0.4;
                                if (j2 === 0) ctx.moveTo(pxb2, pyb2); else ctx.lineTo(pxb2, pyb2);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Perturbation effect: ' + backwardGrowth.toExponential(2), plotL2, plotB + 20);
                            ctx.fillText('\u03B5\u00B7e^(+n\u00B2\u03C0\u00B2t) \u2192 \u221E (unstable!)', plotL2, plotB + 34);

                            // Legend
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(plotL, 36, 10, 3);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillText('base', plotL + 14, 40);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.setLineDash([4, 3]);
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.beginPath();
                            ctx.moveTo(plotL + 60, 38);
                            ctx.lineTo(plotL + 70, 38);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('perturbed', plotL + 74, 40);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'In Hadamard\'s ill-posed example, compute the ratio of the solution amplitude to the data amplitude at \\(y = 1\\) for \\(n = 10\\) and \\(n = 100\\). What does this tell you?',
                    hint: 'The data amplitude is \\(1/n\\). The solution amplitude at \\(y=1\\) is \\(\\sinh(n)/(n^2)\\). For large \\(n\\), \\(\\sinh(n) \\approx e^n/2\\).',
                    solution: 'Amplification factor = \\(\\sinh(n)/n\\). For \\(n=10\\): \\(\\sinh(10)/10 \\approx 1.1 \\times 10^3\\). For \\(n=100\\): \\(\\sinh(100)/100 \\approx 1.3 \\times 10^{41}\\). The amplification grows exponentially with \\(n\\), showing that arbitrarily small high-frequency noise in the initial data produces catastrophically large errors in the solution.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Initial and Boundary Conditions
        // ================================================================
        {
            id: 'sec-boundary',
            title: 'Initial and Boundary Conditions',
            content: `
<h2>Initial and Boundary Conditions</h2>

<div class="env-block intuition">
    <div class="env-title">The PDE Is Not Enough</div>
    <div class="env-body">
        <p>A PDE by itself has infinitely many solutions. The heat equation \\(u_t = k u_{xx}\\) is satisfied by \\(u = 0\\), by \\(u = e^{-k\\pi^2 t} \\sin(\\pi x)\\), and by infinitely many other functions. To pin down a unique solution, we need to specify <em>conditions</em> that reflect the physical setup: the initial state and what happens at the boundary.</p>
    </div>
</div>

<h3>Initial Conditions</h3>
<p>For evolution equations (heat, wave), we specify the state at time \\(t = 0\\):</p>
<ul>
    <li><strong>Heat equation:</strong> \\(u(x, 0) = f(x)\\) (initial temperature).</li>
    <li><strong>Wave equation:</strong> \\(u(x, 0) = f(x)\\) (initial displacement) and \\(u_t(x, 0) = g(x)\\) (initial velocity). The wave equation is second-order in time, so it needs <em>two</em> initial conditions.</li>
</ul>

<h3>Boundary Conditions</h3>
<p>At the boundary of the spatial domain, three types of conditions are standard:</p>

<div class="env-block definition">
    <div class="env-title">Definition (Boundary Condition Types)</div>
    <div class="env-body">
        <p>Let \\(\\Omega\\) be the spatial domain with boundary \\(\\partial\\Omega\\) and outward unit normal \\(\\hat{n}\\).</p>
        <ol>
            <li><strong>Dirichlet:</strong> \\(u = g\\) on \\(\\partial\\Omega\\). The function value is prescribed. (Example: the ends of a rod are held at fixed temperatures.)</li>
            <li><strong>Neumann:</strong> \\(\\frac{\\partial u}{\\partial n} = h\\) on \\(\\partial\\Omega\\). The normal derivative is prescribed. (Example: insulated ends, where no heat flows out: \\(u_x = 0\\).)</li>
            <li><strong>Robin (mixed):</strong> \\(\\alpha u + \\beta \\frac{\\partial u}{\\partial n} = g\\) on \\(\\partial\\Omega\\). A linear combination is prescribed. (Example: Newton's law of cooling: \\(u_x + h(u - u_{\\text{env}}) = 0\\).)</li>
        </ol>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Heat Equation on a Rod</div>
    <div class="env-body">
        <p>A rod of length \\(L\\) with initial temperature \\(f(x)\\):</p>
        <ul>
            <li><strong>Dirichlet BCs:</strong> Ends held at 0 degrees: \\(u(0,t) = u(L,t) = 0\\).</li>
            <li><strong>Neumann BCs:</strong> Insulated ends: \\(u_x(0,t) = u_x(L,t) = 0\\).</li>
            <li><strong>Mixed:</strong> Left end fixed, right end insulated: \\(u(0,t) = 0\\), \\(u_x(L,t) = 0\\).</li>
        </ul>
        <p>Each choice leads to a different Fourier series solution.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-boundary-conditions"></div>
`,
            visualizations: [
                {
                    id: 'viz-boundary-conditions',
                    title: 'Boundary Conditions on a Rod',
                    description: 'Watch how different boundary conditions affect the heat equation solution on a rod. Toggle between Dirichlet (fixed temperature), Neumann (insulated), and mixed conditions.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 0, originY: 0, scale: 1
                        });

                        var N = 200;
                        var dx = 1.0 / N;
                        var k = 0.3;
                        var dt = 0.4 * dx * dx / k;
                        var u = new Float64Array(N + 1);
                        var uNew = new Float64Array(N + 1);
                        var bcType = 'dirichlet';
                        var running = true;

                        function initU() {
                            for (var i = 0; i <= N; i++) {
                                var x = i * dx;
                                u[i] = Math.sin(Math.PI * x) + 0.5 * Math.sin(3 * Math.PI * x);
                            }
                            applyBC();
                        }

                        function applyBC() {
                            if (bcType === 'dirichlet') {
                                u[0] = 0; u[N] = 0;
                            } else if (bcType === 'neumann') {
                                u[0] = u[1]; u[N] = u[N - 1];
                            } else { // mixed
                                u[0] = 0; u[N] = u[N - 1];
                            }
                        }

                        initU();

                        var bcNames = ['dirichlet', 'neumann', 'mixed'];
                        var bcLabels = ['Dirichlet (Fixed)', 'Neumann (Insulated)', 'Mixed (Fixed/Insulated)'];
                        var bcIdx = 0;

                        var bcBtn = VizEngine.createButton(controls, bcLabels[bcIdx], function() {
                            bcIdx = (bcIdx + 1) % 3;
                            bcType = bcNames[bcIdx];
                            bcBtn.textContent = bcLabels[bcIdx];
                            initU();
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            initU();
                        });

                        var pauseBtn = VizEngine.createButton(controls, 'Pause', function() {
                            running = !running;
                            pauseBtn.textContent = running ? 'Pause' : 'Play';
                        });

                        function step() {
                            for (var s = 0; s < 5; s++) {
                                for (var i = 1; i < N; i++) {
                                    uNew[i] = u[i] + k * dt / (dx * dx) * (u[i + 1] - 2 * u[i] + u[i - 1]);
                                }
                                if (bcType === 'dirichlet') {
                                    uNew[0] = 0; uNew[N] = 0;
                                } else if (bcType === 'neumann') {
                                    uNew[0] = uNew[1]; uNew[N] = uNew[N - 1];
                                } else {
                                    uNew[0] = 0; uNew[N] = uNew[N - 1];
                                }
                                var tmp = u; u = uNew; uNew = tmp;
                            }
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var plotL = 60, plotR = viz.width - 30;
                            var plotT = 50, plotB = 290;
                            var plotW = plotR - plotL;
                            var plotH = plotB - plotT;
                            var midY = (plotT + plotB) / 2;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(plotL, midY);
                            ctx.lineTo(plotR, midY);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(plotL, plotB);
                            ctx.lineTo(plotL, plotT);
                            ctx.stroke();

                            // Grid
                            for (var g = 0; g <= 10; g++) {
                                var gx = plotL + g / 10 * plotW;
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(gx, plotT);
                                ctx.lineTo(gx, plotB);
                                ctx.stroke();
                            }

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('x', (plotL + plotR) / 2, plotB + 18);

                            // Solution
                            ctx.strokeStyle = viz.colors.purple;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= N; i++) {
                                var px = plotL + (i / N) * plotW;
                                var py = midY - u[i] * plotH * 0.35;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // BC indicators
                            var leftType, rightType;
                            if (bcType === 'dirichlet') {
                                leftType = 'u = 0'; rightType = 'u = 0';
                            } else if (bcType === 'neumann') {
                                leftType = 'u_x = 0'; rightType = 'u_x = 0';
                            } else {
                                leftType = 'u = 0'; rightType = 'u_x = 0';
                            }

                            // Left endpoint
                            if (bcType === 'dirichlet' || bcType === 'mixed') {
                                ctx.fillStyle = viz.colors.red;
                                ctx.beginPath();
                                ctx.arc(plotL, midY, 6, 0, Math.PI * 2);
                                ctx.fill();
                            } else {
                                ctx.strokeStyle = viz.colors.green;
                                ctx.lineWidth = 3;
                                ctx.beginPath();
                                ctx.moveTo(plotL, midY - 12);
                                ctx.lineTo(plotL, midY + 12);
                                ctx.stroke();
                            }
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(leftType, plotL, plotB + 32);

                            // Right endpoint
                            if (bcType === 'dirichlet') {
                                ctx.fillStyle = viz.colors.red;
                                ctx.beginPath();
                                ctx.arc(plotR, midY, 6, 0, Math.PI * 2);
                                ctx.fill();
                            } else {
                                ctx.strokeStyle = viz.colors.green;
                                ctx.lineWidth = 3;
                                ctx.beginPath();
                                ctx.moveTo(plotR, midY - 12);
                                ctx.lineTo(plotR, midY + 12);
                                ctx.stroke();
                            }
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText(rightType, plotR, plotB + 32);

                            // Title
                            viz.screenText('Heat Equation: ' + bcLabels[bcIdx] + ' BCs', viz.width / 2, 20, viz.colors.white, 13);

                            // Legend
                            var ly = plotB + 48;
                            ctx.fillStyle = viz.colors.red;
                            ctx.beginPath();
                            ctx.arc(plotL + 10, ly, 4, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('= Fixed (Dirichlet)', plotL + 18, ly + 3);

                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(plotL + 160, ly - 5);
                            ctx.lineTo(plotL + 160, ly + 5);
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.text;
                            ctx.fillText('= Insulated (Neumann)', plotL + 168, ly + 3);
                        }

                        viz.animate(function() {
                            if (running) step();
                            draw();
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the heat equation on \\([0, L]\\) with Neumann BCs (\\(u_x(0,t) = u_x(L,t) = 0\\)), what is the physical interpretation? What do you expect the long-time behavior to be?',
                    hint: 'Neumann BCs mean no heat flows in or out. Total heat is conserved.',
                    solution: 'Neumann BCs model perfect insulation: no heat flows through the endpoints. Since total heat \\(\\int_0^L u(x,t)\\,dx\\) is conserved, the long-time limit is the constant \\(\\bar{u} = \\frac{1}{L}\\int_0^L f(x)\\,dx\\) (the spatial average of the initial condition). The rod equilibrates to a uniform temperature.'
                },
                {
                    question: 'The wave equation \\(u_{tt} = c^2 u_{xx}\\) requires two initial conditions: \\(u(x,0) = f(x)\\) and \\(u_t(x,0) = g(x)\\). Why does the heat equation need only one?',
                    hint: 'Think about the order of the time derivative in each equation.',
                    solution: 'The wave equation is <em>second-order</em> in time: the general solution involves two arbitrary functions (one for each "direction" of propagation). By analogy with ODEs, \\(y\'\' = f\\) needs two initial conditions (\\(y(0)\\) and \\(y\'(0)\\)). The heat equation is <em>first-order</em> in time, so it needs only one initial condition, just as \\(y\' = f\\) needs only \\(y(0)\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Superposition Principle
        // ================================================================
        {
            id: 'sec-superposition',
            title: 'Superposition Principle',
            content: `
<h2>The Superposition Principle</h2>

<div class="env-block intuition">
    <div class="env-title">Why Linearity Is Everything</div>
    <div class="env-body">
        <p>If you know two solutions to a linear PDE, you automatically know infinitely many more: any linear combination is also a solution. This is the <strong>superposition principle</strong>, and it is the single most important structural property of linear PDEs. It is the reason Fourier series work, the reason Green's functions exist, and the reason we can solve complicated problems by breaking them into simple pieces.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 0.1 (Superposition Principle)</div>
    <div class="env-body">
        <p>Let \\(L\\) be a linear differential operator and consider the homogeneous PDE \\(L[u] = 0\\). If \\(u_1\\) and \\(u_2\\) are solutions, then for any constants \\(\\alpha, \\beta\\),</p>
        \\[u = \\alpha u_1 + \\beta u_2\\]
        <p>is also a solution.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Since \\(L\\) is linear:</p>
        \\[L[\\alpha u_1 + \\beta u_2] = \\alpha L[u_1] + \\beta L[u_2] = \\alpha \\cdot 0 + \\beta \\cdot 0 = 0.\\]
    </div>
    <div class="qed">&marker;</div>
</div>

<p>More generally, if \\(\\{u_n\\}\\) is a countable family of solutions, then (assuming convergence) the infinite series</p>
\\[u = \\sum_{n=1}^{\\infty} c_n u_n\\]
<p>is also a solution. This is exactly what Fourier series exploits: each term \\(e^{-kn^2\\pi^2 t} \\sin(n\\pi x)\\) solves the heat equation, and the general solution is a sum of these "modes."</p>

<div class="env-block example">
    <div class="env-title">Example: Superposition in the Wave Equation</div>
    <div class="env-body">
        <p>For a string with fixed endpoints, the normal modes are \\(u_n(x,t) = \\sin(n\\pi x)\\cos(n\\pi c t)\\). Each satisfies \\(u_{tt} = c^2 u_{xx}\\). The general solution is</p>
        \\[u(x,t) = \\sum_{n=1}^{\\infty} \\bigl(A_n \\cos(n\\pi c t) + B_n \\sin(n\\pi c t)\\bigr) \\sin(n\\pi x).\\]
        <p>The coefficients \\(A_n, B_n\\) are determined by the initial displacement and velocity.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">When Superposition Fails</div>
    <div class="env-body">
        <p>Superposition does <strong>not</strong> hold for nonlinear PDEs. For Burgers' equation \\(u_t + u\\,u_x = 0\\), if \\(u_1\\) and \\(u_2\\) are solutions, \\(u_1 + u_2\\) is generally not a solution (because the \\(u\\,u_x\\) term generates cross terms). This is why nonlinear PDEs are fundamentally harder.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-superposition-pde"></div>
`,
            visualizations: [
                {
                    id: 'viz-superposition-pde',
                    title: 'Superposition: Adding Solutions',
                    description: 'Two solutions of the wave equation are shown individually, along with their sum. The sum is automatically a solution because the wave equation is linear. Adjust the coefficients to see how the combined solution changes.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var alpha = 1.0, beta = 0.5;
                        var mode1 = 1, mode2 = 3;
                        var running = true;
                        var time = 0;
                        var c = 1.0;

                        VizEngine.createSlider(controls, '\u03B1 (mode 1)', -1.5, 1.5, alpha, 0.1, function(v) { alpha = v; });
                        VizEngine.createSlider(controls, '\u03B2 (mode 2)', -1.5, 1.5, beta, 0.1, function(v) { beta = v; });

                        var pauseBtn = VizEngine.createButton(controls, 'Pause', function() {
                            running = !running;
                            pauseBtn.textContent = running ? 'Pause' : 'Play';
                        });

                        VizEngine.createButton(controls, 'Reset', function() { time = 0; });

                        function u1(x, t) {
                            return Math.sin(mode1 * Math.PI * x) * Math.cos(mode1 * Math.PI * c * t);
                        }
                        function u2(x, t) {
                            return Math.sin(mode2 * Math.PI * x) * Math.cos(mode2 * Math.PI * c * t);
                        }

                        function drawPanel(yOff, height, label, fn, color) {
                            var ctx = viz.ctx;
                            var plotL = 50, plotR = viz.width - 20;
                            var plotW = plotR - plotL;
                            var midY = yOff + height / 2;

                            // Zero line
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            ctx.beginPath();
                            ctx.moveTo(plotL, midY);
                            ctx.lineTo(plotR, midY);
                            ctx.stroke();

                            // Curve
                            ctx.strokeStyle = color;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = i / 200;
                                var y = fn(x);
                                var px = plotL + x * plotW;
                                var py = midY - y * (height * 0.4);
                                py = Math.max(yOff + 2, Math.min(yOff + height - 2, py));
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Label
                            ctx.fillStyle = color;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText(label, plotL, yOff + 12);
                        }

                        function draw(t) {
                            viz.clear();
                            if (running) time += 0.02;

                            var panelH = 110;

                            // Panel 1: u1
                            drawPanel(10, panelH, '\u03B1 u\u2081 (mode ' + mode1 + ')', function(x) { return alpha * u1(x, time); }, viz.colors.blue);

                            // Panel 2: u2
                            drawPanel(10 + panelH + 5, panelH, '\u03B2 u\u2082 (mode ' + mode2 + ')', function(x) { return beta * u2(x, time); }, viz.colors.teal);

                            // Separator
                            var ctx = viz.ctx;
                            ctx.strokeStyle = viz.colors.text;
                            ctx.lineWidth = 1;
                            var sepY = 10 + 2 * panelH + 10;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            ctx.moveTo(50, sepY);
                            ctx.lineTo(viz.width - 20, sepY);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.fillStyle = viz.colors.white;
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('+', 30, sepY);

                            // Panel 3: sum
                            drawPanel(sepY + 5, panelH + 20, '\u03B1 u\u2081 + \u03B2 u\u2082 (also a solution!)', function(x) {
                                return alpha * u1(x, time) + beta * u2(x, time);
                            }, viz.colors.orange);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that if \\(u_1\\) solves \\(L[u] = f_1\\) and \\(u_2\\) solves \\(L[u] = f_2\\) (with \\(L\\) linear), then \\(u_1 + u_2\\) solves \\(L[u] = f_1 + f_2\\). This is sometimes called the "superposition principle for inhomogeneous equations."',
                    hint: 'Use the linearity of \\(L\\).',
                    solution: '\\(L[u_1 + u_2] = L[u_1] + L[u_2] = f_1 + f_2\\) by linearity. \\(\\checkmark\\) This is crucial for solving inhomogeneous problems: find a particular solution to the forced equation, and add the general solution of the homogeneous equation.'
                },
                {
                    question: 'Why does superposition fail for \\(u_t + u\\, u_x = 0\\) (Burgers\' equation)? Give a concrete example.',
                    hint: 'Check whether the nonlinear term \\(u\\, u_x\\) respects linearity.',
                    solution: 'Let \\(N[u] = u_t + u\\, u_x\\). Then \\(N[u_1 + u_2] = (u_1 + u_2)_t + (u_1 + u_2)(u_1 + u_2)_x = u_{1,t} + u_{2,t} + u_1 u_{1,x} + u_1 u_{2,x} + u_2 u_{1,x} + u_2 u_{2,x}\\). This equals \\(N[u_1] + N[u_2] + u_1 u_{2,x} + u_2 u_{1,x}\\). The cross terms \\(u_1 u_{2,x} + u_2 u_{1,x} \\neq 0\\) in general, so \\(N[u_1+u_2] \\neq N[u_1]+N[u_2]\\).'
                },
                {
                    question: 'The functions \\(u_n(x,t) = e^{-kn^2\\pi^2 t} \\sin(n\\pi x)\\) each solve \\(u_t = k u_{xx}\\) on \\([0,1]\\) with \\(u(0,t) = u(1,t) = 0\\). Write down the general solution as a series and explain how you would find the coefficients from the initial condition \\(u(x,0) = f(x)\\).',
                    hint: 'At \\(t = 0\\), the series becomes a Fourier sine series. Use orthogonality of \\(\\{\\sin(n\\pi x)\\}\\).',
                    solution: 'The general solution is \\(u(x,t) = \\sum_{n=1}^{\\infty} b_n e^{-kn^2\\pi^2 t} \\sin(n\\pi x)\\). At \\(t=0\\): \\(f(x) = \\sum_{n=1}^{\\infty} b_n \\sin(n\\pi x)\\). By orthogonality, \\(b_n = 2 \\int_0^1 f(x) \\sin(n\\pi x)\\, dx\\). This is a Fourier sine series; the coefficients are the Fourier sine coefficients of \\(f\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to Chapter 1
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'What Comes Next',
            content: `
<h2>What Comes Next</h2>

<p>This chapter introduced the landscape of partial differential equations: what they are, how they are classified, and the fundamental concepts of well-posedness, boundary conditions, and superposition. We saw the three archetypal equations (Laplace, heat, wave) and got a feel for their qualitative behavior through simulations.</p>

<h3>The Road Ahead</h3>

<p>The rest of this course develops the theory and techniques for solving PDEs, roughly organized by equation type and method:</p>

<div class="env-block remark">
    <div class="env-title">Course Roadmap</div>
    <div class="env-body">
        <ul>
            <li><strong>Chapter 1 (Transport Equation):</strong> The simplest PDE, \\(u_t + c u_x = 0\\). First-order, linear, and solvable by the method of characteristics. This is where we start.</li>
            <li><strong>Chapter 2 (Method of Characteristics):</strong> Extends to general first-order PDEs. The geometry of characteristic curves.</li>
            <li><strong>Chapters 3-6 (Heat Equation):</strong> Fourier series, separation of variables, the fundamental solution, maximum principles.</li>
            <li><strong>Chapters 7-9 (Wave Equation):</strong> d'Alembert's formula, reflection, energy methods.</li>
            <li><strong>Chapters 10-12 (Laplace's Equation):</strong> Harmonic functions, maximum principles, Green's functions.</li>
            <li><strong>Chapters 13-15 (Higher Dimensions):</strong> Separation of variables in 2D/3D, Sturm-Liouville theory, Fourier transforms.</li>
            <li><strong>Chapters 16-19 (Modern Theory):</strong> Distributions, Sobolev spaces, variational methods, nonlinear PDEs.</li>
        </ul>
    </div>
</div>

<h3>A Recurring Theme</h3>

<p>Throughout the course, you will see a pattern repeat:</p>
<ol>
    <li><strong>Formulate</strong> the PDE with appropriate initial/boundary conditions.</li>
    <li><strong>Classify</strong> the equation to know what to expect (smoothing? propagation? steady-state?).</li>
    <li><strong>Solve</strong> using techniques matched to the type: separation of variables, transforms, Green's functions, energy methods, or variational formulations.</li>
    <li><strong>Verify well-posedness</strong> to ensure the solution is meaningful.</li>
</ol>

<p>The tools change, but the framework stays the same. Let us begin with the simplest case: the transport equation.</p>

<div class="env-block intuition">
    <div class="env-title">Onward</div>
    <div class="env-body">
        <p>In Chapter 1, we study \\(u_t + c\\, u_x = 0\\). This equation says: "the value of \\(u\\) is carried along at speed \\(c\\)." It is the simplest PDE with a rich geometric interpretation, and it sets the stage for everything that follows.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Summarize in your own words: what distinguishes elliptic, parabolic, and hyperbolic PDEs in terms of (a) the discriminant, (b) the prototype equation, and (c) the qualitative behavior of solutions?',
                    hint: 'Think about the comparison table from Section 3.',
                    solution: '(a) For \\(au_{xx} + 2bu_{xy} + cu_{yy} + \\ldots = 0\\): \\(\\Delta = b^2 - ac < 0\\) (elliptic), \\(= 0\\) (parabolic), \\(> 0\\) (hyperbolic). (b) Prototypes: Laplace \\(u_{xx}+u_{yy}=0\\), heat \\(u_t = ku_{xx}\\), wave \\(u_{tt} = c^2 u_{xx}\\). (c) Elliptic: steady-state, maximum regularity, solutions are as smooth as the data allows. Parabolic: diffusion, instant smoothing, irreversible, infinite propagation speed. Hyperbolic: wave propagation, finite speed, preserves singularities, time-reversible.'
                }
            ]
        }
    ]
});
