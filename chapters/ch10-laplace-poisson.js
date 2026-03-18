window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch10',
    number: 10,
    title: "Laplace's & Poisson's Equations",
    subtitle: 'Steady-state solutions and the Poisson equation',
    sections: [
        // ================================================================
        // SECTION 1: Motivation — Why Steady State?
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Why Steady State?',
            content: `
<h2>Why Steady State?</h2>

<div class="env-block intuition">
    <div class="env-title">From Time-Dependent to Equilibrium</div>
    <div class="env-body">
        <p>Heat a metal plate and wait. Eventually the temperature stops changing: \\(u_t = 0\\). The heat equation \\(u_t = \\Delta u\\) becomes \\(\\Delta u = 0\\), which is Laplace's equation. Every time-dependent diffusion problem has a steady state lurking inside it, and that steady state solves an elliptic PDE.</p>
    </div>
</div>

<p>In previous chapters we studied parabolic equations (heat) and hyperbolic equations (waves). Both involve time. Now we turn to <strong>elliptic equations</strong>, the third and final classical type. These describe equilibrium, steady states, and time-independent phenomena.</p>

<p>The prototype is <strong>Laplace's equation</strong>:</p>

\\[
\\Delta u = \\frac{\\partial^2 u}{\\partial x_1^2} + \\frac{\\partial^2 u}{\\partial x_2^2} + \\cdots + \\frac{\\partial^2 u}{\\partial x_n^2} = 0.
\\]

<p>Solutions of Laplace's equation are called <strong>harmonic functions</strong>. They arise throughout mathematics and physics:</p>

<ul>
    <li><strong>Steady-state temperature</strong>: a plate with fixed boundary temperatures eventually reaches a temperature distribution satisfying \\(\\Delta u = 0\\).</li>
    <li><strong>Electrostatics</strong>: the electric potential in a charge-free region satisfies \\(\\Delta V = 0\\).</li>
    <li><strong>Fluid mechanics</strong>: the velocity potential of an incompressible, irrotational flow is harmonic.</li>
    <li><strong>Complex analysis</strong>: the real and imaginary parts of any holomorphic function are harmonic.</li>
</ul>

<p>When sources are present, we get <strong>Poisson's equation</strong>: \\(\\Delta u = f\\), where \\(f\\) represents the source density (charge, heat generation, etc.).</p>

<h3>Classification Recap</h3>

<p>For a second-order linear PDE in two variables \\(a u_{xx} + 2b u_{xy} + c u_{yy} + \\cdots = 0\\), the discriminant \\(b^2 - ac\\) determines the type:</p>

<div class="env-block definition">
    <div class="env-title">Definition (PDE Classification)</div>
    <div class="env-body">
        <ul>
            <li><strong>Elliptic</strong>: \\(b^2 - ac < 0\\) (e.g., Laplace, Poisson)</li>
            <li><strong>Parabolic</strong>: \\(b^2 - ac = 0\\) (e.g., heat equation)</li>
            <li><strong>Hyperbolic</strong>: \\(b^2 - ac > 0\\) (e.g., wave equation)</li>
        </ul>
        <p>Elliptic equations have no real characteristics. Information propagates in all directions simultaneously, which is why solutions are maximally smooth.</p>
    </div>
</div>

<p>Unlike the heat and wave equations, elliptic equations require <strong>boundary conditions</strong> on the entire boundary of the domain, not initial conditions. The three standard types are:</p>

<div class="env-block remark">
    <div class="env-title">Boundary Condition Types</div>
    <div class="env-body">
        <ul>
            <li><strong>Dirichlet</strong>: prescribe \\(u = g\\) on \\(\\partial \\Omega\\).</li>
            <li><strong>Neumann</strong>: prescribe \\(\\frac{\\partial u}{\\partial \\nu} = h\\) on \\(\\partial \\Omega\\), where \\(\\nu\\) is the outward normal.</li>
            <li><strong>Robin (mixed)</strong>: prescribe \\(\\alpha u + \\beta \\frac{\\partial u}{\\partial \\nu} = g\\) on \\(\\partial \\Omega\\).</li>
        </ul>
    </div>
</div>
`,
            visualizations: [],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Laplace's Equation
        // ================================================================
        {
            id: 'sec-laplace',
            title: "Laplace's Equation",
            content: `
<h2>Laplace's Equation</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Laplace's Equation)</div>
    <div class="env-body">
        <p>Let \\(\\Omega \\subset \\mathbb{R}^n\\) be an open domain. <strong>Laplace's equation</strong> is</p>
        \\[\\Delta u = 0 \\quad \\text{in } \\Omega,\\]
        <p>where \\(\\Delta = \\sum_{i=1}^n \\frac{\\partial^2}{\\partial x_i^2}\\) is the Laplacian. A \\(C^2\\) function satisfying this is called <strong>harmonic</strong>.</p>
    </div>
</div>

<h3>Harmonic Functions in 2D</h3>

<p>In two dimensions, \\(\\Delta u = u_{xx} + u_{yy} = 0\\). Some basic harmonic functions:</p>

<div class="env-block example">
    <div class="env-title">Example: Elementary Harmonic Functions</div>
    <div class="env-body">
        <ul>
            <li>Any linear function \\(u = ax + by + c\\) is harmonic (trivially: all second derivatives vanish).</li>
            <li>\\(u = x^2 - y^2\\) is harmonic: \\(u_{xx} + u_{yy} = 2 + (-2) = 0\\).</li>
            <li>\\(u = e^x \\cos y\\) is harmonic: \\(u_{xx} = e^x \\cos y\\), \\(u_{yy} = -e^x \\cos y\\).</li>
            <li>\\(u = \\ln(x^2 + y^2)\\) is harmonic away from the origin (the fundamental solution in 2D).</li>
        </ul>
    </div>
</div>

<h3>The Fundamental Solution</h3>

<p>The <strong>fundamental solution</strong> of Laplace's equation is the radially symmetric harmonic function (singular at the origin):</p>

\\[
\\Phi(x) = \\begin{cases} -\\frac{1}{2\\pi} \\ln |x|, & n = 2, \\\\ \\frac{1}{n(n-2)\\omega_n} |x|^{2-n}, & n \\geq 3, \\end{cases}
\\]

<p>where \\(\\omega_n = \\frac{\\pi^{n/2}}{\\Gamma(n/2 + 1)}\\) is the volume of the unit ball in \\(\\mathbb{R}^n\\). This is the building block for Green's functions (Chapter 12).</p>

<h3>The Dirichlet Problem on a Rectangle</h3>

<p>Consider \\(\\Delta u = 0\\) on the rectangle \\(0 < x < a\\), \\(0 < y < b\\), with boundary data \\(u(x, 0) = f(x)\\) and \\(u = 0\\) on the other three sides. Separation of variables \\(u(x,y) = X(x) Y(y)\\) gives:</p>

\\[
\\frac{X''}{X} = -\\frac{Y''}{Y} = -\\lambda.
\\]

<p>With homogeneous Dirichlet conditions at \\(x = 0, a\\), we get \\(X_n(x) = \\sin\\frac{n\\pi x}{a}\\) and \\(\\lambda_n = \\left(\\frac{n\\pi}{a}\\right)^2\\). Then \\(Y'' - \\lambda_n Y = 0\\) with \\(Y(b) = 0\\) gives:</p>

\\[
Y_n(y) = \\sinh\\frac{n\\pi(b - y)}{a}.
\\]

<p>The full solution is:</p>

\\[
u(x, y) = \\sum_{n=1}^\\infty B_n \\sin\\frac{n\\pi x}{a} \\sinh\\frac{n\\pi(b - y)}{a},
\\]

<p>where \\(B_n = \\frac{2}{a \\sinh(n\\pi b/a)} \\int_0^a f(x) \\sin\\frac{n\\pi x}{a}\\,dx\\).</p>

<div class="viz-placeholder" data-viz="viz-laplace-2d"></div>

<div class="viz-placeholder" data-viz="viz-dirichlet-rectangle"></div>
`,
            visualizations: [
                {
                    id: 'viz-laplace-2d',
                    title: 'Steady-State Temperature on a Square',
                    description: 'Heatmap of the solution to Laplace\'s equation on the unit square. Adjust boundary temperature sliders (top, bottom, left, right) to see the steady-state distribution respond in real time.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 500, originX: 0, originY: 0, scale: 1 });
                        var N = 20; // Fourier terms
                        var bTop = 100, bBot = 0, bLeft = 0, bRight = 0;

                        VizEngine.createSlider(controls, 'Top', -100, 100, bTop, 10, function(v) { bTop = v; draw(); });
                        VizEngine.createSlider(controls, 'Bottom', -100, 100, bBot, 10, function(v) { bBot = v; draw(); });
                        VizEngine.createSlider(controls, 'Left', -100, 100, bLeft, 10, function(v) { bLeft = v; draw(); });
                        VizEngine.createSlider(controls, 'Right', -100, 100, bRight, 10, function(v) { bRight = v; draw(); });

                        function solveLaplace(x, y) {
                            // Superposition of 4 sub-problems, each with one non-zero side
                            var u = 0;
                            for (var n = 1; n <= N; n++) {
                                var np = n * Math.PI;
                                var sn = Math.sin(np * x);
                                var snY = Math.sin(np * y);
                                // Bottom side: u(x,0) = bBot
                                if (Math.abs(bBot) > 0.01) {
                                    var cBot = (n % 2 === 0) ? 0 : 4 * bBot / (n * Math.PI);
                                    var shBot = Math.sinh(np * (1 - y)) / Math.sinh(np);
                                    u += cBot * sn * shBot;
                                }
                                // Top side: u(x,1) = bTop
                                if (Math.abs(bTop) > 0.01) {
                                    var cTop = (n % 2 === 0) ? 0 : 4 * bTop / (n * Math.PI);
                                    var shTop = Math.sinh(np * y) / Math.sinh(np);
                                    u += cTop * sn * shTop;
                                }
                                // Left side: u(0,y) = bLeft
                                if (Math.abs(bLeft) > 0.01) {
                                    var cLeft = (n % 2 === 0) ? 0 : 4 * bLeft / (n * Math.PI);
                                    var shLeft = Math.sinh(np * (1 - x)) / Math.sinh(np);
                                    u += cLeft * snY * shLeft;
                                }
                                // Right side: u(1,y) = bRight
                                if (Math.abs(bRight) > 0.01) {
                                    var cRight = (n % 2 === 0) ? 0 : 4 * bRight / (n * Math.PI);
                                    var shRight = Math.sinh(np * x) / Math.sinh(np);
                                    u += cRight * snY * shRight;
                                }
                            }
                            return u;
                        }

                        function draw() {
                            viz.drawHeatmap(
                                function(px, py) {
                                    var x = px, y = 1 - py;  // flip y so top is y=1
                                    if (x < 0 || x > 1 || y < 0 || y > 1) return 0;
                                    return solveLaplace(x, y);
                                },
                                [0, 1], [0, 1], 'coolwarm'
                            );
                            var ctx = viz.ctx;
                            // Labels
                            ctx.fillStyle = '#ffffff';
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Top = ' + bTop, viz.width / 2, 16);
                            ctx.fillText('Bottom = ' + bBot, viz.width / 2, viz.height - 6);
                            ctx.save();
                            ctx.translate(14, viz.height / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillText('Left = ' + bLeft, 0, 0);
                            ctx.restore();
                            ctx.save();
                            ctx.translate(viz.width - 8, viz.height / 2);
                            ctx.rotate(Math.PI / 2);
                            ctx.fillText('Right = ' + bRight, 0, 0);
                            ctx.restore();
                            ctx.fillStyle = '#ffffffaa';
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Steady-state temperature (Laplace equation on unit square)', viz.width / 2, viz.height - 22);
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-dirichlet-rectangle',
                    title: 'Dirichlet Problem on a Rectangle',
                    description: 'Solve Laplace\'s equation on a rectangle with specified bottom boundary data f(x). Choose different boundary profiles and watch the heatmap of the solution.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 420, originX: 0, originY: 0, scale: 1 });
                        var mode = 0; // 0=sin, 1=step, 2=hat
                        var aspect = 1.0;

                        VizEngine.createButton(controls, 'sin(pi*x)', function() { mode = 0; draw(); });
                        VizEngine.createButton(controls, 'Step', function() { mode = 1; draw(); });
                        VizEngine.createButton(controls, 'Hat', function() { mode = 2; draw(); });
                        VizEngine.createSlider(controls, 'Aspect b/a', 0.5, 2.0, aspect, 0.1, function(v) { aspect = v; draw(); });

                        function boundaryF(x) {
                            if (mode === 0) return Math.sin(Math.PI * x);
                            if (mode === 1) return (x > 0.25 && x < 0.75) ? 1 : 0;
                            return (x < 0.5) ? 2 * x : 2 * (1 - x);
                        }

                        function solve(x, y) {
                            var u = 0;
                            var a = 1, b = aspect;
                            for (var n = 1; n <= 30; n++) {
                                var np = n * Math.PI / a;
                                // Numerically compute Fourier sine coefficient
                                var Bn = 0;
                                var M = 200;
                                for (var k = 0; k < M; k++) {
                                    var xk = (k + 0.5) / M;
                                    Bn += boundaryF(xk) * Math.sin(n * Math.PI * xk / a);
                                }
                                Bn *= 2.0 / M;
                                var denom = Math.sinh(np * b);
                                if (Math.abs(denom) < 1e-15) continue;
                                u += Bn * Math.sin(np * x) * Math.sinh(np * (b - y)) / denom;
                            }
                            return u;
                        }

                        function draw() {
                            viz.drawHeatmap(
                                function(px, py) {
                                    var x = px, y = py * aspect;
                                    if (x < 0 || x > 1 || y < 0 || y > aspect) return NaN;
                                    return solve(x, y);
                                },
                                [0, 1], [0, 1], 'coolwarm'
                            );
                            var ctx = viz.ctx;
                            ctx.fillStyle = '#ffffffcc';
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var labels = ['f(x) = sin(pi*x)', 'f(x) = step function', 'f(x) = hat function'];
                            ctx.fillText('Bottom boundary: ' + labels[mode] + ', aspect = ' + aspect.toFixed(1), viz.width / 2, 16);
                            ctx.fillText('u = 0 on top, left, right', viz.width / 2, viz.height - 8);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify that \\(u(x, y) = e^{nx} \\cos(ny)\\) is harmonic for any constant \\(n\\). What about \\(u = e^{nx} \\sin(ny)\\)?',
                    hint: 'Compute \\(u_{xx}\\) and \\(u_{yy}\\) separately and add them.',
                    solution: 'For \\(u = e^{nx}\\cos(ny)\\): \\(u_{xx} = n^2 e^{nx}\\cos(ny)\\) and \\(u_{yy} = -n^2 e^{nx}\\cos(ny)\\). Sum is zero. Identically, \\(u = e^{nx}\\sin(ny)\\) gives \\(u_{xx} + u_{yy} = n^2 e^{nx}\\sin(ny) - n^2 e^{nx}\\sin(ny) = 0\\). Both are harmonic.'
                },
                {
                    question: 'Solve Laplace\'s equation on the unit square \\([0,1]^2\\) with \\(u(x,0) = \\sin(3\\pi x)\\) and \\(u = 0\\) on the other three sides.',
                    hint: 'Only one term survives in the Fourier sine expansion of the boundary data.',
                    solution: 'Since \\(f(x) = \\sin(3\\pi x)\\) is already the \\(n=3\\) Fourier sine mode, the solution is \\(u(x,y) = \\sin(3\\pi x) \\cdot \\frac{\\sinh(3\\pi(1-y))}{\\sinh(3\\pi)}\\). The exponential decay of \\(\\sinh(3\\pi(1-y))/\\sinh(3\\pi)\\) means the boundary effect decays rapidly away from \\(y=0\\).'
                },
                {
                    question: 'Show that the sum and any scalar multiple of harmonic functions is harmonic. Conclude that the set of harmonic functions on \\(\\Omega\\) forms a vector space.',
                    hint: 'Use linearity of the Laplacian.',
                    solution: 'If \\(\\Delta u_1 = 0\\) and \\(\\Delta u_2 = 0\\), then \\(\\Delta(\\alpha u_1 + \\beta u_2) = \\alpha \\Delta u_1 + \\beta \\Delta u_2 = 0\\) by linearity of partial derivatives. The zero function is harmonic (trivially), so the set contains the zero vector, is closed under addition and scalar multiplication, hence forms a vector space.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Poisson's Equation
        // ================================================================
        {
            id: 'sec-poisson',
            title: "Poisson's Equation",
            content: `
<h2>Poisson's Equation</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Poisson's Equation)</div>
    <div class="env-body">
        <p><strong>Poisson's equation</strong> is the inhomogeneous version of Laplace's equation:</p>
        \\[\\Delta u = f \\quad \\text{in } \\Omega,\\]
        <p>where \\(f: \\Omega \\to \\mathbb{R}\\) is a given source term. When \\(f = 0\\), this reduces to Laplace's equation.</p>
    </div>
</div>

<h3>Physical Interpretations</h3>

<p>Poisson's equation appears whenever a potential field is driven by a source distribution:</p>

<ul>
    <li><strong>Electrostatics</strong>: \\(\\Delta V = -\\rho/\\varepsilon_0\\), where \\(\\rho\\) is the charge density.</li>
    <li><strong>Gravitation</strong>: \\(\\Delta \\Phi = 4\\pi G \\rho\\), where \\(\\rho\\) is the mass density.</li>
    <li><strong>Steady-state heat with sources</strong>: \\(\\Delta u = -Q/k\\), where \\(Q\\) is the heat generation rate.</li>
</ul>

<h3>Solving Strategy: Particular + Homogeneous</h3>

<p>The general strategy for Poisson's equation with Dirichlet data \\(u = g\\) on \\(\\partial\\Omega\\) is to decompose:</p>

\\[u = u_p + u_h,\\]

<p>where \\(u_p\\) is any <strong>particular solution</strong> of \\(\\Delta u_p = f\\) (ignoring boundary conditions), and \\(u_h\\) is the <strong>harmonic corrector</strong> solving \\(\\Delta u_h = 0\\) with \\(u_h = g - u_p\\) on \\(\\partial \\Omega\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.1 (Existence via Green's Function)</div>
    <div class="env-body">
        <p>If \\(\\Omega\\) is a bounded domain with smooth boundary and \\(f \\in C^0(\\bar{\\Omega})\\), the Newtonian potential</p>
        \\[u_p(x) = \\int_\\Omega \\Phi(x - y) f(y) \\, dy\\]
        <p>satisfies \\(\\Delta u_p = f\\) in \\(\\Omega\\), where \\(\\Phi\\) is the fundamental solution. For \\(f \\in C^{0,\\alpha}\\) (H&ouml;lder continuous), \\(u_p \\in C^{2,\\alpha}\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Poisson on a Disk</div>
    <div class="env-body">
        <p>Consider \\(\\Delta u = -1\\) on the unit disk \\(B_1(0)\\) with \\(u = 0\\) on \\(\\partial B_1\\). By radial symmetry, \\(u = u(r)\\) and:</p>
        \\[u''(r) + \\frac{1}{r} u'(r) = -1 \\implies \\frac{1}{r}(r u')' = -1 \\implies r u' = -\\frac{r^2}{2} + C_1.\\]
        <p>Regularity at \\(r = 0\\) forces \\(C_1 = 0\\), so \\(u' = -r/2\\) and \\(u = -r^2/4 + C_2\\). The boundary condition \\(u(1) = 0\\) gives \\(C_2 = 1/4\\), yielding:</p>
        \\[u(r) = \\frac{1 - r^2}{4}.\\]
        <p>The maximum is \\(u(0) = 1/4\\) at the center, a paraboloid of revolution.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-poisson-source"></div>
`,
            visualizations: [
                {
                    id: 'viz-poisson-source',
                    title: 'Interactive Poisson Sources',
                    description: 'Click on the domain to place point sources (positive or negative). The solution to Poisson\'s equation responds in real time. Toggle between adding positive and negative sources.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 480, originX: 0, originY: 0, scale: 1 });
                        var sources = [{x: 0.5, y: 0.5, q: 1}];
                        var signPositive = true;

                        var signBtn = VizEngine.createButton(controls, 'Source: +1 (click to toggle)', function() {
                            signPositive = !signPositive;
                            signBtn.textContent = signPositive ? 'Source: +1 (click to toggle)' : 'Source: -1 (click to toggle)';
                            draw();
                        });
                        VizEngine.createButton(controls, 'Clear All', function() { sources = []; draw(); });
                        VizEngine.createButton(controls, 'Reset (one center)', function() { sources = [{x:0.5,y:0.5,q:1}]; draw(); });

                        viz.canvas.addEventListener('click', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var px = (e.clientX - rect.left) / viz.width;
                            var py = (e.clientY - rect.top) / viz.height;
                            if (px > 0.02 && px < 0.98 && py > 0.02 && py < 0.98) {
                                sources.push({x: px, y: 1 - py, q: signPositive ? 1 : -1});
                                draw();
                            }
                        });

                        function computeU(x, y) {
                            // Sum of Green's-function-like contributions (approximate)
                            var u = 0;
                            for (var s = 0; s < sources.length; s++) {
                                var src = sources[s];
                                var dx = x - src.x, dy = y - src.y;
                                var r2 = dx * dx + dy * dy;
                                if (r2 < 0.0001) r2 = 0.0001;
                                // Approximate: -q/(2pi) * ln(r) + boundary correction
                                u += -src.q / (2 * Math.PI) * Math.log(Math.sqrt(r2));
                                // Simple image correction for [0,1]^2 (reflected sources)
                                var mirrors = [
                                    [-src.x, src.y], [2 - src.x, src.y],
                                    [src.x, -src.y], [src.x, 2 - src.y]
                                ];
                                for (var m = 0; m < mirrors.length; m++) {
                                    var mdx = x - mirrors[m][0], mdy = y - mirrors[m][1];
                                    var mr2 = mdx * mdx + mdy * mdy;
                                    if (mr2 < 0.0001) mr2 = 0.0001;
                                    u -= -src.q / (2 * Math.PI) * Math.log(Math.sqrt(mr2)) * 0.25;
                                }
                            }
                            return u;
                        }

                        function draw() {
                            viz.drawHeatmap(
                                function(px, py) {
                                    var x = px, y = 1 - py;
                                    if (x < 0 || x > 1 || y < 0 || y > 1) return NaN;
                                    return computeU(x, y);
                                },
                                [0, 1], [0, 1], 'coolwarm'
                            );
                            var ctx = viz.ctx;
                            // Draw source markers
                            for (var i = 0; i < sources.length; i++) {
                                var sx = sources[i].x * viz.width;
                                var sy = (1 - sources[i].y) * viz.height;
                                ctx.beginPath();
                                ctx.arc(sx, sy, 6, 0, Math.PI * 2);
                                ctx.fillStyle = sources[i].q > 0 ? '#ff4444' : '#4444ff';
                                ctx.fill();
                                ctx.strokeStyle = '#ffffff';
                                ctx.lineWidth = 1.5;
                                ctx.stroke();
                                // + or - label
                                ctx.fillStyle = '#ffffff';
                                ctx.font = 'bold 10px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'middle';
                                ctx.fillText(sources[i].q > 0 ? '+' : '\u2212', sx, sy);
                            }
                            ctx.fillStyle = '#ffffffaa';
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Click to add sources. ' + sources.length + ' source(s) active.', viz.width / 2, viz.height - 8);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(\\Delta u = -4\\) on the unit disk with \\(u = 0\\) on the boundary. What is the maximum value of \\(u\\)?',
                    hint: 'Look for a radially symmetric solution \\(u = u(r)\\). The ODE is \\((ru\')\'= -4r\\).',
                    solution: 'By radial symmetry: \\((ru\')\'= -4r\\), so \\(ru\' = -2r^2 + C_1\\). Regularity at \\(r=0\\) gives \\(C_1 = 0\\), so \\(u\' = -2r\\) and \\(u = -r^2 + C_2\\). Boundary condition \\(u(1)=0\\) gives \\(C_2 = 1\\). Thus \\(u(r) = 1 - r^2\\), with maximum \\(u(0) = 1\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Separation in Polar Coordinates
        // ================================================================
        {
            id: 'sec-polar',
            title: 'Separation in Polar Coordinates',
            content: `
<h2>Separation of Variables in Polar Coordinates</h2>

<div class="env-block intuition">
    <div class="env-title">Why Polar?</div>
    <div class="env-body">
        <p>Laplace's equation on a disk is most naturally expressed in polar coordinates \\((r, \\theta)\\). The Laplacian becomes:</p>
        \\[\\Delta u = u_{rr} + \\frac{1}{r} u_r + \\frac{1}{r^2} u_{\\theta\\theta} = 0.\\]
        <p>The circular symmetry of the domain makes separation \\(u(r, \\theta) = R(r) \\Theta(\\theta)\\) natural.</p>
    </div>
</div>

<h3>The Interior Dirichlet Problem on a Disk</h3>

<p>Solve \\(\\Delta u = 0\\) for \\(r < a\\), with \\(u(a, \\theta) = f(\\theta)\\). Substituting \\(u = R(r)\\Theta(\\theta)\\) into the Laplacian:</p>

\\[
\\frac{r^2 R'' + r R'}{R} = -\\frac{\\Theta''}{\\Theta} = \\lambda.
\\]

<p>Periodicity \\(\\Theta(\\theta + 2\\pi) = \\Theta(\\theta)\\) forces \\(\\lambda = n^2\\) for \\(n = 0, 1, 2, \\ldots\\), giving:</p>

<ul>
    <li>\\(\\Theta_n(\\theta) = A_n \\cos(n\\theta) + B_n \\sin(n\\theta)\\)</li>
    <li>The radial ODE \\(r^2 R'' + r R' - n^2 R = 0\\) (Euler equation) has solutions \\(R(r) = r^n\\) and \\(R(r) = r^{-n}\\).</li>
</ul>

<p>For the interior problem, we discard \\(r^{-n}\\) (singular at origin). The general solution is:</p>

\\[
u(r, \\theta) = \\frac{a_0}{2} + \\sum_{n=1}^\\infty \\left(\\frac{r}{a}\\right)^n \\bigl(a_n \\cos n\\theta + b_n \\sin n\\theta\\bigr),
\\]

<p>where \\(a_n, b_n\\) are the Fourier coefficients of \\(f(\\theta)\\).</p>

<h3>Poisson's Formula for the Disk</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.2 (Poisson Integral Formula)</div>
    <div class="env-body">
        <p>The solution of \\(\\Delta u = 0\\) in \\(B_a(0)\\) with \\(u = f\\) on \\(\\partial B_a\\) is:</p>
        \\[u(r, \\theta) = \\frac{1}{2\\pi} \\int_0^{2\\pi} \\frac{a^2 - r^2}{a^2 - 2ar\\cos(\\theta - \\varphi) + r^2} f(\\varphi) \\, d\\varphi.\\]
        <p>The kernel \\(P(r, \\theta - \\varphi) = \\frac{a^2 - r^2}{a^2 - 2ar\\cos(\\theta - \\varphi) + r^2}\\) is the <strong>Poisson kernel</strong>. It is positive, integrates to \\(2\\pi\\), and concentrates near \\(\\varphi = \\theta\\) as \\(r \\to a\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Properties of the Poisson Kernel</div>
    <div class="env-body">
        <ul>
            <li>\\(P(r, \\alpha) > 0\\) for \\(r < a\\): the solution is a <em>weighted average</em> of boundary values.</li>
            <li>As \\(r \\to 0\\), \\(P \\to 1\\) uniformly, so \\(u(0) = \\frac{1}{2\\pi}\\int_0^{2\\pi} f(\\varphi)\\,d\\varphi\\). This is the <strong>mean value property</strong> at the center.</li>
            <li>As \\(r \\to a\\), the kernel sharpens into a delta function at \\(\\varphi = \\theta\\), recovering \\(u(a, \\theta) = f(\\theta)\\).</li>
        </ul>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-polar-separation"></div>
`,
            visualizations: [
                {
                    id: 'viz-polar-separation',
                    title: 'Solution on a Disk via Fourier Modes',
                    description: 'Watch the harmonic solution on a disk being built up mode by mode. The boundary data is decomposed into Fourier components, and each mode r^n * cos(n*theta) is added one at a time.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 500, originX: 0, originY: 0, scale: 1 });
                        var maxN = 1;
                        var bdryMode = 0; // 0: step, 1: sawtooth, 2: custom cos
                        var animating = false;

                        VizEngine.createSlider(controls, 'Max mode N', 1, 20, maxN, 1, function(v) {
                            maxN = Math.round(v); draw();
                        });
                        VizEngine.createButton(controls, 'Step boundary', function() { bdryMode = 0; draw(); });
                        VizEngine.createButton(controls, 'Sawtooth', function() { bdryMode = 1; draw(); });
                        VizEngine.createButton(controls, 'cos(3t)', function() { bdryMode = 2; draw(); });

                        var animBtn = VizEngine.createButton(controls, 'Animate modes', function() {
                            if (animating) { viz.stopAnimation(); animating = false; animBtn.textContent = 'Animate modes'; return; }
                            animating = true; animBtn.textContent = 'Stop';
                            var startN = 1;
                            viz.animate(function() {
                                startN += 0.03;
                                maxN = Math.min(20, Math.floor(startN));
                                draw();
                                if (maxN >= 20) { viz.stopAnimation(); animating = false; animBtn.textContent = 'Animate modes'; }
                            });
                        });

                        function boundaryF(theta) {
                            if (bdryMode === 0) return (theta < Math.PI) ? 1 : -1;
                            if (bdryMode === 1) return (theta / Math.PI - 1);
                            return Math.cos(3 * theta);
                        }

                        // Compute Fourier coefficients numerically
                        function computeCoeffs(N) {
                            var a = [0], b = [0];
                            var M = 200;
                            for (var n = 0; n <= N; n++) {
                                var an = 0, bn = 0;
                                for (var k = 0; k < M; k++) {
                                    var t = 2 * Math.PI * (k + 0.5) / M;
                                    var fv = boundaryF(t);
                                    an += fv * Math.cos(n * t);
                                    bn += fv * Math.sin(n * t);
                                }
                                a[n] = 2 * an / M;
                                b[n] = 2 * bn / M;
                            }
                            a[0] /= 2;
                            return {a: a, b: b};
                        }

                        function draw() {
                            var coeffs = computeCoeffs(maxN);
                            var cx = viz.width / 2, cy = viz.height / 2;
                            var radius = Math.min(cx, cy) - 40;

                            viz.drawHeatmap(
                                function(px, py) {
                                    var dx = px - 0.5, dy = 0.5 - py;
                                    var r = Math.sqrt(dx * dx + dy * dy) * 2;
                                    if (r > 1.0) return NaN;
                                    var theta = Math.atan2(dy, dx);
                                    if (theta < 0) theta += 2 * Math.PI;
                                    var u = coeffs.a[0];
                                    for (var n = 1; n <= maxN; n++) {
                                        var rn = Math.pow(r, n);
                                        u += rn * (coeffs.a[n] * Math.cos(n * theta) + coeffs.b[n] * Math.sin(n * theta));
                                    }
                                    return u;
                                },
                                [0, 1], [0, 1], 'coolwarm'
                            );

                            // Draw disk boundary
                            var ctx = viz.ctx;
                            ctx.strokeStyle = '#ffffff88';
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
                            ctx.stroke();

                            // Labels
                            ctx.fillStyle = '#ffffffcc';
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            var names = ['Step', 'Sawtooth', 'cos(3\u03b8)'];
                            ctx.fillText('Boundary: ' + names[bdryMode] + ', modes 0..' + maxN, cx, 16);
                            ctx.fillText('Poisson integral on the unit disk', cx, viz.height - 8);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(\\Delta u = 0\\) on the unit disk with boundary condition \\(u(1, \\theta) = \\cos^2\\theta\\). Write \\(\\cos^2\\theta\\) in terms of Fourier modes first.',
                    hint: 'Use the identity \\(\\cos^2\\theta = \\frac{1}{2} + \\frac{1}{2}\\cos 2\\theta\\).',
                    solution: 'Since \\(\\cos^2\\theta = \\frac{1}{2} + \\frac{1}{2}\\cos 2\\theta\\), the Fourier coefficients are \\(a_0 = 1\\) (so \\(a_0/2 = 1/2\\)) and \\(a_2 = 1/2\\). The solution is \\(u(r,\\theta) = \\frac{1}{2} + \\frac{r^2}{2}\\cos 2\\theta = \\frac{1}{2} + \\frac{1}{2}(x^2 - y^2)\\) in Cartesian coordinates.'
                },
                {
                    question: 'Use the Poisson integral formula to show that \\(u(0) = \\frac{1}{2\\pi} \\int_0^{2\\pi} f(\\varphi) \\, d\\varphi\\) for any continuous boundary data \\(f\\).',
                    hint: 'Set \\(r = 0\\) in the Poisson kernel.',
                    solution: 'At \\(r = 0\\), the Poisson kernel becomes \\(P(0, \\theta - \\varphi) = \\frac{a^2}{a^2} = 1\\). Thus \\(u(0) = \\frac{1}{2\\pi}\\int_0^{2\\pi} 1 \\cdot f(\\varphi)\\,d\\varphi\\), which is the average of the boundary data. This is the mean value property at the center.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Mean Value Property
        // ================================================================
        {
            id: 'sec-mean-value',
            title: 'Mean Value Property',
            content: `
<h2>The Mean Value Property</h2>

<div class="env-block intuition">
    <div class="env-title">The Defining Property</div>
    <div class="env-body">
        <p>A harmonic function has no internal extrema of its own making. At every point, its value equals the average over any surrounding sphere (or circle, in 2D). This "averaging property" is so fundamental that it can serve as an <em>alternative definition</em> of harmonicity.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.3 (Mean Value Property)</div>
    <div class="env-body">
        <p>Let \\(u\\) be harmonic in a domain \\(\\Omega \\subset \\mathbb{R}^n\\). Then for every ball \\(B_r(x_0) \\subset \\Omega\\):</p>
        <p><strong>Surface mean:</strong></p>
        \\[u(x_0) = \\frac{1}{|\\partial B_r|} \\int_{\\partial B_r(x_0)} u \\, dS = \\frac{1}{n\\omega_n r^{n-1}} \\int_{\\partial B_r(x_0)} u \\, dS.\\]
        <p><strong>Volume mean:</strong></p>
        \\[u(x_0) = \\frac{1}{|B_r|} \\int_{B_r(x_0)} u \\, dx = \\frac{n}{\\omega_n r^n} \\int_{B_r(x_0)} u \\, dx.\\]
    </div>
</div>

<h3>Proof Sketch (2D)</h3>

<p>For the surface mean in 2D, write \\(u(x_0) = u(x_0 + r e^{i\\theta})\\) via the Poisson formula with constant boundary data \\(u(x_0)\\) replaced by general data. Then at the center \\(r = 0\\):</p>

\\[
u(x_0) = \\frac{1}{2\\pi} \\int_0^{2\\pi} u(x_0 + \\rho e^{i\\theta}) \\, d\\theta
\\]

<p>for any \\(\\rho < \\mathrm{dist}(x_0, \\partial\\Omega)\\). The volume mean follows by integrating the surface mean over \\(\\rho \\in [0, r]\\).</p>

<h3>Converse: Characterization of Harmonic Functions</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.4 (Converse Mean Value Property)</div>
    <div class="env-body">
        <p>If \\(u \\in C^0(\\Omega)\\) satisfies the surface mean value property for every ball \\(B_r(x_0) \\subset \\Omega\\), then \\(u\\) is harmonic (in particular, \\(u \\in C^\\infty(\\Omega)\\)).</p>
    </div>
</div>

<p>This is remarkable: mere continuity plus the averaging property implies infinite differentiability and \\(\\Delta u = 0\\).</p>

<h3>Consequences</h3>

<ul>
    <li><strong>Maximum principle (preview)</strong>: Since \\(u(x_0)\\) is an average of its neighbors, it cannot be strictly larger than all of them. Hence harmonic functions attain their extrema on the boundary.</li>
    <li><strong>Uniqueness</strong>: Two solutions of the Dirichlet problem with the same boundary data must agree (their difference is harmonic and zero on the boundary, hence zero everywhere by the maximum principle).</li>
    <li><strong>Harnack's inequality</strong>: The values of a positive harmonic function at different interior points are comparable. Specifically, for \\(B_R(x_0) \\subset \\Omega\\) and \\(|x - x_0| \\leq r < R\\):</li>
</ul>

\\[
\\frac{R^{n-2}(R - r)}{(R + r)^{n-1}} u(x_0) \\leq u(x) \\leq \\frac{R^{n-2}(R + r)}{(R - r)^{n-1}} u(x_0).
\\]

<div class="viz-placeholder" data-viz="viz-mean-value-2d"></div>
`,
            visualizations: [
                {
                    id: 'viz-mean-value-2d',
                    title: 'Mean Value Property in 2D',
                    description: 'A harmonic function u(x,y) = x^2 - y^2 is shown as a heatmap. Drag the center point and adjust the circle radius. The value at the center always equals the average on the circle.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 500,
                            originX: 280, originY: 250, scale: 80
                        });
                        var centerX = 0, centerY = 0;
                        var radius = 1.5;
                        var funcMode = 0; // 0: x^2-y^2, 1: e^x cos(y), 2: xy

                        VizEngine.createSlider(controls, 'Radius', 0.3, 2.5, radius, 0.1, function(v) { radius = v; draw(); });
                        VizEngine.createButton(controls, 'u = x\u00b2 \u2212 y\u00b2', function() { funcMode = 0; draw(); });
                        VizEngine.createButton(controls, 'u = e^x cos(y)', function() { funcMode = 1; draw(); });
                        VizEngine.createButton(controls, 'u = xy', function() { funcMode = 2; draw(); });

                        function harmFunc(x, y) {
                            if (funcMode === 0) return x * x - y * y;
                            if (funcMode === 1) return Math.exp(x) * Math.cos(y);
                            return x * y;
                        }

                        var drag = viz.addDraggable('center', centerX, centerY, viz.colors.white, 8, function(x, y) {
                            centerX = x; centerY = y; draw();
                        });

                        function draw() {
                            // Draw heatmap background
                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;
                            var yMin = -(viz.height - viz.originY) / viz.scale;
                            var yMax = viz.originY / viz.scale;

                            viz.drawHeatmap(
                                function(px, py) {
                                    var x = xMin + (xMax - xMin) * px;
                                    var y = yMax - (yMax - yMin) * py;
                                    return harmFunc(x, y);
                                },
                                [0, 1], [0, 1], 'coolwarm'
                            );

                            var ctx = viz.ctx;

                            // Draw circle
                            var cx = drag.x, cy = drag.y;
                            var scrCx = viz.originX + cx * viz.scale;
                            var scrCy = viz.originY - cy * viz.scale;
                            var scrR = radius * viz.scale;
                            ctx.strokeStyle = '#ffffff';
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(scrCx, scrCy, scrR, 0, Math.PI * 2);
                            ctx.stroke();

                            // Compute average on circle
                            var avg = 0;
                            var M = 360;
                            for (var k = 0; k < M; k++) {
                                var t = 2 * Math.PI * k / M;
                                avg += harmFunc(cx + radius * Math.cos(t), cy + radius * Math.sin(t));
                            }
                            avg /= M;

                            // Value at center
                            var centerVal = harmFunc(cx, cy);

                            // Center point
                            ctx.fillStyle = '#ffffff';
                            ctx.beginPath();
                            ctx.arc(scrCx, scrCy, 6, 0, Math.PI * 2);
                            ctx.fill();

                            // Sample points on circle
                            ctx.fillStyle = '#ffcc00aa';
                            for (var k = 0; k < 24; k++) {
                                var t = 2 * Math.PI * k / 24;
                                var px = scrCx + scrR * Math.cos(t);
                                var py = scrCy - scrR * Math.sin(t);
                                ctx.beginPath();
                                ctx.arc(px, py, 2.5, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // Info box
                            ctx.fillStyle = '#000000aa';
                            ctx.fillRect(10, 10, 260, 60);
                            ctx.fillStyle = '#ffffff';
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            var names = ['x\u00b2 \u2212 y\u00b2', 'e^x cos(y)', 'xy'];
                            ctx.fillText('u = ' + names[funcMode], 18, 28);
                            ctx.fillText('u(center) = ' + centerVal.toFixed(4), 18, 44);
                            ctx.fillText('Avg on circle = ' + avg.toFixed(4), 18, 60);

                            viz.drawDraggables();
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use the mean value property to prove that a non-constant harmonic function on a connected domain cannot attain its maximum at an interior point.',
                    hint: 'Suppose \\(u(x_0) = \\max_{\\Omega} u\\). The mean value property says \\(u(x_0)\\) is the average of values on a sphere around \\(x_0\\). What does this imply if \\(u(x_0)\\) is the maximum?',
                    solution: 'If \\(u(x_0) = M = \\max u\\), then \\(M = \\frac{1}{|\\partial B_r|}\\int_{\\partial B_r} u \\, dS \\leq M\\). Since \\(u \\leq M\\) everywhere, equality in the average forces \\(u = M\\) on \\(\\partial B_r\\) for every sufficiently small \\(r\\). By connectedness, \\(u \\equiv M\\) on all of \\(\\Omega\\), contradicting non-constancy.'
                },
                {
                    question: 'Let \\(u\\) be harmonic in \\(B_R(0)\\) and continuous on \\(\\overline{B_R}\\). If \\(u \\geq 0\\) on \\(\\partial B_R\\), show that \\(u \\geq 0\\) in \\(B_R\\).',
                    hint: 'Apply the minimum principle (the minimum of a harmonic function is on the boundary).',
                    solution: 'The minimum principle states that a harmonic function attains its minimum on \\(\\partial\\Omega\\). Since \\(u \\geq 0\\) on \\(\\partial B_R\\), we have \\(\\min_{\\overline{B_R}} u = \\min_{\\partial B_R} u \\geq 0\\). Therefore \\(u \\geq 0\\) in all of \\(B_R\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Regularity of Harmonic Functions
        // ================================================================
        {
            id: 'sec-regularity',
            title: 'Regularity',
            content: `
<h2>Regularity of Harmonic Functions</h2>

<div class="env-block intuition">
    <div class="env-title">Harmonic Functions Are As Smooth As Possible</div>
    <div class="env-body">
        <p>Unlike the heat equation (which instantly smooths rough data) or the wave equation (which preserves singularities), Laplace's equation produces solutions that are infinitely differentiable, even real-analytic, in the interior. This is a purely elliptic phenomenon: the absence of real characteristics means there is no mechanism to propagate singularities.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.5 (Interior Regularity)</div>
    <div class="env-body">
        <p>If \\(u\\) is harmonic in \\(\\Omega\\), then \\(u \\in C^\\infty(\\Omega)\\). Moreover, \\(u\\) is <strong>real-analytic</strong> in \\(\\Omega\\): for every \\(x_0 \\in \\Omega\\), \\(u\\) equals its Taylor series in some ball around \\(x_0\\).</p>
    </div>
</div>

<h3>Proof Idea</h3>

<p>The key tool is the Poisson integral representation. On any ball \\(B_r(x_0) \\subset \\Omega\\), the Poisson formula writes \\(u(x)\\) as an integral against the Poisson kernel, which is a smooth (even real-analytic) function of \\(x\\) for \\(x\\) in the interior. Differentiating under the integral sign gives all derivatives.</p>

<p>More precisely, one can show the following <strong>derivative estimates</strong>:</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 10.6 (Interior Derivative Estimates)</div>
    <div class="env-body">
        <p>Let \\(u\\) be harmonic in \\(B_R(x_0)\\). Then for any multi-index \\(\\alpha\\):</p>
        \\[|D^\\alpha u(x_0)| \\leq \\frac{C_{|\\alpha|, n}}{R^{|\\alpha|}} \\sup_{B_R(x_0)} |u|,\\]
        <p>where \\(C_{k,n}\\) depends only on \\(k\\) and the dimension \\(n\\). In particular, all derivatives of \\(u\\) at interior points are controlled by the sup-norm of \\(u\\).</p>
    </div>
</div>

<h3>Consequences</h3>

<div class="env-block remark">
    <div class="env-title">Key Implications of Regularity</div>
    <div class="env-body">
        <ol>
            <li><strong>Liouville's theorem</strong>: A bounded harmonic function on all of \\(\\mathbb{R}^n\\) is constant. (Apply the derivative estimate with \\(R \\to \\infty\\).)</li>
            <li><strong>Unique continuation</strong>: If \\(u\\) is harmonic and vanishes on an open subset of \\(\\Omega\\), then \\(u \\equiv 0\\) on all of \\(\\Omega\\) (assuming \\(\\Omega\\) is connected). This follows from real-analyticity.</li>
            <li><strong>Removable singularities</strong>: If \\(u\\) is harmonic on \\(B_R(0) \\setminus \\{0\\}\\) and \\(u = o(\\Phi)\\) as \\(x \\to 0\\) (where \\(\\Phi\\) is the fundamental solution), then \\(u\\) extends to a harmonic function on the whole ball.</li>
        </ol>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Liouville's Theorem in Action</div>
    <div class="env-body">
        <p>Suppose \\(u\\) is harmonic on \\(\\mathbb{R}^2\\) and \\(|u(x)| \\leq 100\\) everywhere. Then for any \\(x_0\\):</p>
        \\[|\\nabla u(x_0)| \\leq \\frac{C_1}{R} \\cdot 100\\]
        <p>for any \\(R > 0\\). Letting \\(R \\to \\infty\\) gives \\(\\nabla u \\equiv 0\\), so \\(u\\) is constant.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-harmonic-level-curves"></div>

<div class="viz-placeholder" data-viz="viz-electrostatics"></div>
`,
            visualizations: [
                {
                    id: 'viz-harmonic-level-curves',
                    title: 'Equipotentials and Field Lines',
                    description: 'Level curves of a harmonic function (equipotentials) and its conjugate (field lines) form two orthogonal families of curves. Choose different harmonic functions to explore.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 500,
                            originX: 280, originY: 250, scale: 60
                        });
                        var funcMode = 0;

                        VizEngine.createButton(controls, 'u = x\u00b2 \u2212 y\u00b2', function() { funcMode = 0; draw(); });
                        VizEngine.createButton(controls, 'u = e^x cos(y)', function() { funcMode = 1; draw(); });
                        VizEngine.createButton(controls, 'u = ln(r)', function() { funcMode = 2; draw(); });
                        VizEngine.createButton(controls, 'Dipole', function() { funcMode = 3; draw(); });

                        function uFunc(x, y) {
                            if (funcMode === 0) return x * x - y * y;
                            if (funcMode === 1) return Math.exp(x) * Math.cos(y);
                            if (funcMode === 2) return 0.5 * Math.log(x * x + y * y + 0.01);
                            // Dipole: two opposite charges
                            var r1 = Math.sqrt((x - 0.5) * (x - 0.5) + y * y);
                            var r2 = Math.sqrt((x + 0.5) * (x + 0.5) + y * y);
                            return -Math.log(Math.max(r1, 0.05)) + Math.log(Math.max(r2, 0.05));
                        }

                        // Conjugate harmonic (v where f = u + iv is analytic)
                        function vFunc(x, y) {
                            if (funcMode === 0) return 2 * x * y;
                            if (funcMode === 1) return Math.exp(x) * Math.sin(y);
                            if (funcMode === 2) return Math.atan2(y, x);
                            var t1 = Math.atan2(y, x - 0.5);
                            var t2 = Math.atan2(y, x + 0.5);
                            return -t1 + t2;
                        }

                        function draw() {
                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;
                            var yMin = -(viz.height - viz.originY) / viz.scale;
                            var yMax = viz.originY / viz.scale;

                            // Heatmap of u
                            viz.drawHeatmap(
                                function(px, py) {
                                    var x = xMin + (xMax - xMin) * px;
                                    var y = yMax - (yMax - yMin) * py;
                                    return uFunc(x, y);
                                },
                                [0, 1], [0, 1], 'viridis'
                            );

                            var ctx = viz.ctx;

                            // Draw contour lines of u (equipotentials) - white
                            drawContours(ctx, uFunc, xMin, xMax, yMin, yMax, '#ffffffaa', 12);

                            // Draw contour lines of v (field lines) - orange
                            drawContours(ctx, vFunc, xMin, xMax, yMin, yMax, '#ff884488', 12);

                            // Legend
                            ctx.fillStyle = '#000000aa';
                            ctx.fillRect(10, 10, 220, 48);
                            ctx.fillStyle = '#ffffffcc';
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('\u2500 White: equipotentials (u = const)', 18, 28);
                            ctx.fillText('\u2500 Orange: field lines (v = const)', 18, 46);
                        }

                        function drawContours(ctx, f, xMin, xMax, yMin, yMax, color, nLevels) {
                            // Simple marching-squares style contour lines
                            var res = 100;
                            var vals = [];
                            for (var iy = 0; iy <= res; iy++) {
                                vals[iy] = [];
                                for (var ix = 0; ix <= res; ix++) {
                                    var x = xMin + (xMax - xMin) * ix / res;
                                    var y = yMin + (yMax - yMin) * iy / res;
                                    vals[iy][ix] = f(x, y);
                                }
                            }

                            // Find range
                            var vmin = Infinity, vmax = -Infinity;
                            for (var iy = 0; iy <= res; iy++)
                                for (var ix = 0; ix <= res; ix++) {
                                    var v = vals[iy][ix];
                                    if (isFinite(v)) { vmin = Math.min(vmin, v); vmax = Math.max(vmax, v); }
                                }
                            if (!isFinite(vmin) || vmax - vmin < 1e-10) return;

                            ctx.strokeStyle = color;
                            ctx.lineWidth = 1;

                            for (var li = 1; li < nLevels; li++) {
                                var level = vmin + (vmax - vmin) * li / nLevels;
                                // Simple horizontal scan for contour crossings
                                for (var iy = 0; iy < res; iy++) {
                                    for (var ix = 0; ix < res; ix++) {
                                        var v00 = vals[iy][ix], v10 = vals[iy][ix+1];
                                        var v01 = vals[iy+1][ix], v11 = vals[iy+1][ix+1];
                                        var crossings = [];

                                        // Check each edge
                                        if ((v00 - level) * (v10 - level) < 0) {
                                            var t = (level - v00) / (v10 - v00);
                                            crossings.push([ix + t, iy]);
                                        }
                                        if ((v10 - level) * (v11 - level) < 0) {
                                            var t = (level - v10) / (v11 - v10);
                                            crossings.push([ix + 1, iy + t]);
                                        }
                                        if ((v01 - level) * (v11 - level) < 0) {
                                            var t = (level - v01) / (v11 - v01);
                                            crossings.push([ix + t, iy + 1]);
                                        }
                                        if ((v00 - level) * (v01 - level) < 0) {
                                            var t = (level - v00) / (v01 - v00);
                                            crossings.push([ix, iy + t]);
                                        }

                                        if (crossings.length >= 2) {
                                            var sx1 = viz.originX + (xMin + (xMax - xMin) * crossings[0][0] / res) * viz.scale;
                                            var sy1 = viz.originY - (yMin + (yMax - yMin) * crossings[0][1] / res) * viz.scale;
                                            var sx2 = viz.originX + (xMin + (xMax - xMin) * crossings[1][0] / res) * viz.scale;
                                            var sy2 = viz.originY - (yMin + (yMax - yMin) * crossings[1][1] / res) * viz.scale;
                                            ctx.beginPath();
                                            ctx.moveTo(sx1, sy1);
                                            ctx.lineTo(sx2, sy2);
                                            ctx.stroke();
                                        }
                                    }
                                }
                            }
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-electrostatics',
                    title: 'Electrostatic Potential and Field Lines',
                    description: 'Place point charges (click to add) and visualize the electric potential (harmonic away from charges) and field lines. The potential satisfies Laplace\'s equation in charge-free regions.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, { width: 560, height: 500, originX: 0, originY: 0, scale: 1 });
                        var charges = [
                            {x: 0.35, y: 0.5, q: 1},
                            {x: 0.65, y: 0.5, q: -1}
                        ];
                        var showField = true;
                        var signPos = true;

                        var signBtn = VizEngine.createButton(controls, 'Charge: +1', function() {
                            signPos = !signPos;
                            signBtn.textContent = signPos ? 'Charge: +1' : 'Charge: -1';
                        });
                        VizEngine.createButton(controls, 'Toggle field lines', function() { showField = !showField; draw(); });
                        VizEngine.createButton(controls, 'Clear', function() { charges = []; draw(); });
                        VizEngine.createButton(controls, 'Dipole', function() {
                            charges = [{x:0.35,y:0.5,q:1},{x:0.65,y:0.5,q:-1}]; draw();
                        });
                        VizEngine.createButton(controls, 'Quadrupole', function() {
                            charges = [{x:0.35,y:0.35,q:1},{x:0.65,y:0.35,q:-1},{x:0.35,y:0.65,q:-1},{x:0.65,y:0.65,q:1}]; draw();
                        });

                        viz.canvas.addEventListener('click', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var px = (e.clientX - rect.left) / viz.width;
                            var py = (e.clientY - rect.top) / viz.height;
                            if (px > 0.02 && px < 0.98 && py > 0.02 && py < 0.98) {
                                charges.push({x: px, y: 1 - py, q: signPos ? 1 : -1});
                                draw();
                            }
                        });

                        function potential(x, y) {
                            var V = 0;
                            for (var i = 0; i < charges.length; i++) {
                                var dx = x - charges[i].x, dy = y - charges[i].y;
                                var r = Math.sqrt(dx * dx + dy * dy);
                                V += -charges[i].q / (2 * Math.PI) * Math.log(Math.max(r, 0.01));
                            }
                            return V;
                        }

                        function eField(x, y) {
                            var Ex = 0, Ey = 0;
                            for (var i = 0; i < charges.length; i++) {
                                var dx = x - charges[i].x, dy = y - charges[i].y;
                                var r2 = dx * dx + dy * dy;
                                if (r2 < 0.0002) r2 = 0.0002;
                                Ex += charges[i].q * dx / (2 * Math.PI * r2);
                                Ey += charges[i].q * dy / (2 * Math.PI * r2);
                            }
                            return [Ex, Ey];
                        }

                        function draw() {
                            // Heatmap of potential
                            viz.drawHeatmap(
                                function(px, py) {
                                    return potential(px, 1 - py);
                                },
                                [0, 1], [0, 1], 'coolwarm'
                            );

                            var ctx = viz.ctx;

                            // Field lines from positive charges
                            if (showField && charges.length > 0) {
                                ctx.strokeStyle = '#ffffff44';
                                ctx.lineWidth = 1;
                                for (var ci = 0; ci < charges.length; ci++) {
                                    if (charges[ci].q <= 0) continue;
                                    var nLines = 16;
                                    for (var li = 0; li < nLines; li++) {
                                        var angle = 2 * Math.PI * li / nLines;
                                        var fx = charges[ci].x + 0.015 * Math.cos(angle);
                                        var fy = charges[ci].y + 0.015 * Math.sin(angle);
                                        ctx.beginPath();
                                        ctx.moveTo(fx * viz.width, (1 - fy) * viz.height);
                                        for (var step = 0; step < 300; step++) {
                                            var E = eField(fx, fy);
                                            var emag = Math.sqrt(E[0] * E[0] + E[1] * E[1]);
                                            if (emag < 1e-6) break;
                                            var ds = 0.003;
                                            fx += ds * E[0] / emag;
                                            fy += ds * E[1] / emag;
                                            if (fx < 0 || fx > 1 || fy < 0 || fy > 1) break;
                                            // Check if near a negative charge
                                            var nearNeg = false;
                                            for (var nc = 0; nc < charges.length; nc++) {
                                                if (charges[nc].q < 0) {
                                                    var dd = Math.sqrt((fx - charges[nc].x) ** 2 + (fy - charges[nc].y) ** 2);
                                                    if (dd < 0.015) { nearNeg = true; break; }
                                                }
                                            }
                                            ctx.lineTo(fx * viz.width, (1 - fy) * viz.height);
                                            if (nearNeg) break;
                                        }
                                        ctx.stroke();
                                    }
                                }
                            }

                            // Draw charges
                            for (var i = 0; i < charges.length; i++) {
                                var sx = charges[i].x * viz.width;
                                var sy = (1 - charges[i].y) * viz.height;
                                ctx.beginPath();
                                ctx.arc(sx, sy, 8, 0, Math.PI * 2);
                                ctx.fillStyle = charges[i].q > 0 ? '#ff3333' : '#3333ff';
                                ctx.fill();
                                ctx.strokeStyle = '#ffffff';
                                ctx.lineWidth = 2;
                                ctx.stroke();
                                ctx.fillStyle = '#ffffff';
                                ctx.font = 'bold 12px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'middle';
                                ctx.fillText(charges[i].q > 0 ? '+' : '\u2212', sx, sy);
                            }

                            ctx.fillStyle = '#ffffffaa';
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Click to add charges. V satisfies \u0394V = 0 away from charges.', viz.width / 2, viz.height - 8);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove Liouville\'s theorem: if \\(u\\) is harmonic and bounded on all of \\(\\mathbb{R}^n\\), then \\(u\\) is constant.',
                    hint: 'Use the interior derivative estimate with \\(R \\to \\infty\\) to show \\(\\nabla u = 0\\) everywhere.',
                    solution: 'The interior estimate gives \\(|\\nabla u(x_0)| \\leq \\frac{C}{R} \\sup_{B_R} |u| \\leq \\frac{C \\cdot M}{R}\\) where \\(M = \\sup_{\\mathbb{R}^n} |u| < \\infty\\). Taking \\(R \\to \\infty\\) gives \\(|\\nabla u(x_0)| = 0\\) for all \\(x_0\\). Hence \\(\\nabla u \\equiv 0\\) and \\(u\\) is constant.'
                },
                {
                    question: 'Show that harmonic functions satisfy the unique continuation property: if \\(u\\) is harmonic on a connected domain \\(\\Omega\\) and \\(u \\equiv 0\\) on an open ball \\(B \\subset \\Omega\\), then \\(u \\equiv 0\\) on \\(\\Omega\\).',
                    hint: 'Use the fact that harmonic functions are real-analytic.',
                    solution: 'Since \\(u\\) is real-analytic (Theorem 10.5), it equals its Taylor series near any point. If \\(u \\equiv 0\\) on an open ball \\(B\\), all Taylor coefficients at the center of \\(B\\) are zero, so the Taylor series is identically zero. By analytic continuation (the set where \\(u = 0\\) is both open and closed in \\(\\Omega\\)), \\(u \\equiv 0\\) on all of connected \\(\\Omega\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to What's Next
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge: What Comes Next',
            content: `
<h2>Bridge: What Comes Next</h2>

<p>We have introduced the two central elliptic PDEs, Laplace's and Poisson's equations, and developed their basic theory: separation of variables on rectangles and disks, the Poisson integral formula, the mean value property, and interior regularity. Several major themes are left open.</p>

<h3>Chapter 11: Maximum Principles</h3>

<p>We previewed the maximum principle as a consequence of the mean value property. In Chapter 11, we will give a systematic treatment:</p>
<ul>
    <li>The <strong>weak maximum principle</strong>: the maximum of a harmonic function on \\(\\overline{\\Omega}\\) is attained on \\(\\partial\\Omega\\).</li>
    <li>The <strong>strong maximum principle</strong> (Hopf): if the maximum is attained at an interior point, the function is constant.</li>
    <li>The <strong>Hopf lemma</strong>: at a boundary maximum, the outward normal derivative is strictly positive.</li>
    <li>Applications to uniqueness, comparison, and a priori estimates for elliptic PDEs.</li>
</ul>

<h3>Chapter 12: Green's Functions</h3>

<p>The fundamental solution \\(\\Phi\\) solves \\(\\Delta \\Phi = \\delta\\) on all of \\(\\mathbb{R}^n\\). On a bounded domain, we need to correct for boundary conditions. This leads to <strong>Green's function</strong> \\(G(x, y)\\), the solution of:</p>

\\[
\\Delta_y G = \\delta(y - x) \\text{ in } \\Omega, \\quad G = 0 \\text{ on } \\partial\\Omega.
\\]

<p>Green's functions provide integral representation formulas that solve both Laplace and Poisson problems in a unified way, and connect to potential theory, spectral theory, and probability (Brownian motion).</p>

<h3>Summary of Key Results</h3>

<div class="env-block remark">
    <div class="env-title">Chapter 10 Highlights</div>
    <div class="env-body">
        <ul>
            <li>Laplace's equation \\(\\Delta u = 0\\) characterizes steady states and equilibria.</li>
            <li>Poisson's equation \\(\\Delta u = f\\) adds source terms.</li>
            <li>Separation of variables works on rectangles (Fourier sine series) and disks (polar Fourier series).</li>
            <li>The Poisson integral formula gives an explicit closed-form solution on the disk.</li>
            <li>The mean value property: \\(u(x_0)\\) = average of \\(u\\) on any surrounding sphere.</li>
            <li>Harmonic functions are \\(C^\\infty\\) and real-analytic (interior regularity).</li>
            <li>Liouville's theorem: bounded + harmonic on \\(\\mathbb{R}^n\\) implies constant.</li>
        </ul>
    </div>
</div>

<div class="env-block intuition">
    <div class="env-title">The Big Picture</div>
    <div class="env-body">
        <p>Elliptic PDEs are the "most rigid" of the three classical types. Solutions are determined entirely by boundary data, are infinitely smooth inside, and satisfy strong maximum/minimum principles. This rigidity contrasts with the heat equation (smoothing but directional in time) and the wave equation (propagation of singularities). The mean value property is the unifying principle: it implies regularity, maximum principles, and uniqueness all at once.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Classify the following PDEs as elliptic, parabolic, or hyperbolic: (a) \\(u_{xx} + 4u_{yy} = 0\\), (b) \\(u_{xx} + 2u_{xy} + u_{yy} = 0\\), (c) \\(u_{xx} - 3u_{yy} = 0\\).',
                    hint: 'Compute the discriminant \\(b^2 - ac\\) for each, where the PDE is \\(a u_{xx} + 2b u_{xy} + c u_{yy} + \\cdots = 0\\).',
                    solution: '(a) \\(a=1, b=0, c=4\\): \\(b^2 - ac = 0 - 4 = -4 < 0\\), so elliptic. (b) \\(a=1, b=1, c=1\\): \\(b^2 - ac = 1 - 1 = 0\\), so parabolic. (c) \\(a=1, b=0, c=-3\\): \\(b^2 - ac = 0 + 3 = 3 > 0\\), so hyperbolic.'
                },
                {
                    question: 'State and prove the uniqueness theorem for the Dirichlet problem: if \\(u_1, u_2\\) both solve \\(\\Delta u = f\\) in \\(\\Omega\\) with \\(u = g\\) on \\(\\partial\\Omega\\), then \\(u_1 = u_2\\).',
                    hint: 'Consider \\(w = u_1 - u_2\\). What equation does \\(w\\) solve? What are its boundary values?',
                    solution: 'Let \\(w = u_1 - u_2\\). Then \\(\\Delta w = \\Delta u_1 - \\Delta u_2 = f - f = 0\\) in \\(\\Omega\\) and \\(w = g - g = 0\\) on \\(\\partial\\Omega\\). By the maximum principle, \\(\\max_{\\overline{\\Omega}} w = \\max_{\\partial\\Omega} w = 0\\) and \\(\\min_{\\overline{\\Omega}} w = \\min_{\\partial\\Omega} w = 0\\). Therefore \\(w \\equiv 0\\), i.e., \\(u_1 = u_2\\).'
                }
            ]
        }
    ]
});
