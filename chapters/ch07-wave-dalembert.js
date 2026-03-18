window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch07',
    number: 7,
    title: "The Wave Equation: d'Alembert's Formula",
    subtitle: 'Traveling waves and the d\'Alembert solution',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why the Wave Equation?</h2>

<div class="env-block intuition">
    <div class="env-title">Waves Are Everywhere</div>
    <div class="env-body">
        <p>Pluck a guitar string, and a disturbance races along it at finite speed, bouncing off the endpoints. Drop a stone in a pond, and circular ripples expand outward. Shout in a canyon, and your voice returns as an echo. All of these phenomena are governed by the same fundamental PDE: the <strong>wave equation</strong>.</p>
    </div>
</div>

<p>The heat equation \\(u_t = k\\,u_{xx}\\) describes diffusion: information spreads instantly (infinite speed of propagation) and disturbances smooth out over time. The wave equation has a fundamentally different character:</p>

\\[
u_{tt} = c^2 \\, u_{xx}
\\]

<p>Here \\(u(x,t)\\) is the displacement of the string (or pressure, or electric field) at position \\(x\\) and time \\(t\\), and \\(c > 0\\) is the <strong>wave speed</strong>. Two key features distinguish waves from diffusion:</p>

<ol>
    <li><strong>Finite speed of propagation.</strong> Disturbances travel at speed \\(c\\), no faster. A localized initial bump at \\(x = 0\\) does not affect the point \\(x = 10\\) until time \\(t = 10/c\\).</li>
    <li><strong>Preservation of shape.</strong> Waves propagate without smoothing. A sharp initial profile stays sharp; energy is transported, not dissipated.</li>
</ol>

<div class="env-block remark">
    <div class="env-title">Second Order in Time</div>
    <div class="env-body">
        <p>The wave equation is <em>second order in \\(t\\)</em>, unlike the heat equation (first order in \\(t\\)). This means we need <strong>two</strong> initial conditions:</p>
        <ul>
            <li>\\(u(x, 0) = f(x)\\) (initial displacement)</li>
            <li>\\(u_t(x, 0) = g(x)\\) (initial velocity)</li>
        </ul>
        <p>Physically: to predict the future of a vibrating string, you must know not only where it is now, but how fast each point is moving.</p>
    </div>
</div>

<p>In this chapter we solve the wave equation on the entire real line \\(x \\in \\mathbb{R}\\) using d'Alembert's formula, explore the geometry of characteristics, and study how waves reflect off boundaries.</p>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Verify by direct substitution that \\(u(x,t) = \\sin(x - ct)\\) satisfies the wave equation \\(u_{tt} = c^2 u_{xx}\\).',
                    hint: 'Compute \\(u_{tt}\\) and \\(u_{xx}\\) separately, then compare.',
                    solution: '\\(u_t = -c\\cos(x - ct)\\), \\(u_{tt} = -c^2\\sin(x - ct)\\). Also \\(u_x = \\cos(x - ct)\\), \\(u_{xx} = -\\sin(x - ct)\\). So \\(c^2 u_{xx} = -c^2\\sin(x - ct) = u_{tt}\\). Verified.'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Deriving the Wave Equation
        // ================================================================
        {
            id: 'sec-derivation',
            title: 'Deriving the Wave Equation',
            content: `
<h2>Deriving the Wave Equation</h2>

<div class="env-block intuition">
    <div class="env-title">A Vibrating String</div>
    <div class="env-body">
        <p>Imagine a taut string of length \\(L\\) stretched between two fixed endpoints. The string has linear mass density \\(\\rho\\) (mass per unit length) and is held under tension \\(T\\). When displaced slightly from equilibrium, each small element of the string experiences a restoring force from the tension on either side.</p>
    </div>
</div>

<h3>Newton's Second Law on a String Element</h3>

<p>Consider a small element of string between positions \\(x\\) and \\(x + \\Delta x\\). Let \\(u(x,t)\\) be the vertical displacement. We make two assumptions:</p>

<ol>
    <li><strong>Small displacements:</strong> the angle \\(\\theta\\) between the string and the horizontal is small, so \\(\\sin\\theta \\approx \\tan\\theta = u_x\\).</li>
    <li><strong>No damping or external forces</strong> (for now).</li>
</ol>

<p>The tension \\(T\\) acts along the string. The vertical component of the tension at position \\(x + \\Delta x\\) is \\(T \\sin\\theta(x + \\Delta x) \\approx T\\, u_x(x + \\Delta x, t)\\), and at position \\(x\\) it pulls downward: \\(-T\\, u_x(x, t)\\). The net upward force on the element is:</p>

\\[
F_{\\text{net}} = T\\bigl[u_x(x + \\Delta x, t) - u_x(x, t)\\bigr].
\\]

<p>The mass of the element is \\(\\rho\\,\\Delta x\\), and its acceleration is \\(u_{tt}\\). By Newton's second law:</p>

\\[
\\rho\\,\\Delta x \\cdot u_{tt} = T\\bigl[u_x(x + \\Delta x, t) - u_x(x, t)\\bigr].
\\]

<p>Divide by \\(\\Delta x\\) and let \\(\\Delta x \\to 0\\):</p>

\\[
\\rho\\, u_{tt} = T\\, u_{xx}.
\\]

<p>Defining \\(c = \\sqrt{T/\\rho}\\), we obtain the <strong>one-dimensional wave equation</strong>:</p>

<div class="env-block theorem">
    <div class="env-title">The Wave Equation</div>
    <div class="env-body">
        \\[u_{tt} = c^2 \\, u_{xx}, \\qquad x \\in \\mathbb{R},\\; t > 0.\\]
        <p>The constant \\(c = \\sqrt{T/\\rho}\\) is the <strong>wave speed</strong>. Higher tension \\(\\Rightarrow\\) faster waves. Higher density \\(\\Rightarrow\\) slower waves.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Guitar String</div>
    <div class="env-body">
        <p>A guitar's high-E string has \\(T \\approx 70\\) N and \\(\\rho \\approx 3.9 \\times 10^{-4}\\) kg/m. The wave speed is</p>
        \\[c = \\sqrt{\\frac{70}{3.9 \\times 10^{-4}}} \\approx 424 \\text{ m/s}.\\]
        <p>With a string length of \\(L = 0.648\\) m, the fundamental frequency is \\(f = c/(2L) \\approx 327\\) Hz (close to E4 = 329.6 Hz).</p>
    </div>
</div>

<h3>The Initial Value Problem (Cauchy Problem)</h3>

<p>On the entire real line, the initial value problem is:</p>

\\[
\\begin{cases}
u_{tt} = c^2\\, u_{xx}, & x \\in \\mathbb{R},\\; t > 0, \\\\
u(x, 0) = f(x), & \\text{(initial shape)} \\\\
u_t(x, 0) = g(x). & \\text{(initial velocity)}
\\end{cases}
\\]

<p>We will solve this completely in the next section.</p>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'A steel wire has tension \\(T = 200\\) N and linear density \\(\\rho = 0.01\\) kg/m. Compute the wave speed \\(c\\). If the wire is \\(L = 1\\) m long and fixed at both ends, what is the fundamental frequency?',
                    hint: 'Use \\(c = \\sqrt{T/\\rho}\\) and \\(f_1 = c/(2L)\\).',
                    solution: '\\(c = \\sqrt{200/0.01} = \\sqrt{20000} \\approx 141.4\\) m/s. The fundamental frequency is \\(f_1 = c/(2L) = 141.4/2 \\approx 70.7\\) Hz.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: d'Alembert's Formula
        // ================================================================
        {
            id: 'sec-dalembert',
            title: "d'Alembert's Formula",
            content: `
<h2>d'Alembert's Formula</h2>

<div class="env-block intuition">
    <div class="env-title">The Key Trick: Change of Variables</div>
    <div class="env-body">
        <p>The wave equation \\(u_{tt} = c^2 u_{xx}\\) can be factored as \\((\\partial_t - c\\partial_x)(\\partial_t + c\\partial_x)u = 0\\). This suggests introducing the <em>characteristic coordinates</em> \\(\\xi = x + ct\\) and \\(\\eta = x - ct\\), which transform the wave equation into the trivially solvable form \\(u_{\\xi\\eta} = 0\\).</p>
    </div>
</div>

<h3>Factoring the Wave Operator</h3>

<p>Write the wave operator as a product of first-order operators:</p>

\\[
u_{tt} - c^2 u_{xx} = \\Bigl(\\frac{\\partial}{\\partial t} - c\\frac{\\partial}{\\partial x}\\Bigr)\\Bigl(\\frac{\\partial}{\\partial t} + c\\frac{\\partial}{\\partial x}\\Bigr) u = 0.
\\]

<p>Let \\(\\xi = x + ct\\) and \\(\\eta = x - ct\\). By the chain rule:</p>

\\[
\\frac{\\partial}{\\partial t} = c\\,\\frac{\\partial}{\\partial \\xi} - c\\,\\frac{\\partial}{\\partial \\eta}, \\qquad \\frac{\\partial}{\\partial x} = \\frac{\\partial}{\\partial \\xi} + \\frac{\\partial}{\\partial \\eta}.
\\]

<p>Substituting, the wave equation becomes:</p>

\\[
u_{\\xi\\eta} = 0.
\\]

<p>The general solution is immediate: \\(u = F(\\xi) + G(\\eta) = F(x + ct) + G(x - ct)\\) for arbitrary (twice-differentiable) functions \\(F\\) and \\(G\\).</p>

<div class="env-block definition">
    <div class="env-title">General Solution of the Wave Equation</div>
    <div class="env-body">
        <p>The general solution of \\(u_{tt} = c^2 u_{xx}\\) on \\(\\mathbb{R}\\) is</p>
        \\[u(x,t) = F(x + ct) + G(x - ct),\\]
        <p>where \\(F\\) is a <strong>left-traveling wave</strong> and \\(G\\) is a <strong>right-traveling wave</strong>, both moving at speed \\(c\\).</p>
    </div>
</div>

<h3>Determining \\(F\\) and \\(G\\) from Initial Data</h3>

<p>Apply the initial conditions \\(u(x,0) = f(x)\\) and \\(u_t(x,0) = g(x)\\):</p>

\\[
F(x) + G(x) = f(x), \\qquad cF'(x) - cG'(x) = g(x).
\\]

<p>Integrate the second equation from \\(0\\) to \\(x\\):</p>

\\[
F(x) - G(x) = \\frac{1}{c}\\int_0^x g(s)\\,ds + F(0) - G(0).
\\]

<p>Adding and subtracting the two equations gives \\(F\\) and \\(G\\) individually, yielding:</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.1 (d'Alembert's Formula, 1747)</div>
    <div class="env-body">
        <p>The solution of the initial value problem \\(u_{tt} = c^2 u_{xx}\\) with \\(u(x,0) = f(x)\\) and \\(u_t(x,0) = g(x)\\) is</p>
        \\[
        u(x,t) = \\frac{1}{2}\\bigl[f(x + ct) + f(x - ct)\\bigr] + \\frac{1}{2c}\\int_{x-ct}^{x+ct} g(s)\\,ds.
        \\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Physical Interpretation</div>
    <div class="env-body">
        <p>The formula has two parts:</p>
        <ul>
            <li>\\(\\tfrac{1}{2}[f(x+ct) + f(x-ct)]\\): the initial shape splits into two half-amplitude copies traveling in opposite directions at speed \\(c\\).</li>
            <li>\\(\\tfrac{1}{2c}\\int_{x-ct}^{x+ct} g(s)\\,ds\\): the initial velocity contributes a "filling in" effect, with the integral accumulating over the interval that can influence point \\((x,t)\\).</li>
        </ul>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Gaussian Pulse, Zero Velocity</div>
    <div class="env-body">
        <p>Let \\(f(x) = e^{-x^2}\\) and \\(g(x) = 0\\) with \\(c = 1\\). Then</p>
        \\[u(x,t) = \\frac{1}{2}\\bigl[e^{-(x+t)^2} + e^{-(x-t)^2}\\bigr].\\]
        <p>The initial Gaussian splits into two half-height Gaussians, one moving left and one moving right. The visualization below shows this in action.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-wave-dalembert"></div>
`,
            visualizations: [
                {
                    id: 'viz-wave-dalembert',
                    title: "d'Alembert's Solution: Traveling Waves",
                    description: 'The initial profile (blue dashed) splits into two half-amplitude copies traveling in opposite directions. The left-traveling wave is shown in teal, the right-traveling in orange, and their sum (the actual solution) in white. Drag the time slider to evolve.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 700, height: 360,
                            originX: 350, originY: 260, scale: 40
                        });

                        var tVal = 0;
                        var cVal = 1.0;

                        VizEngine.createSlider(controls, 't', 0, 5, 0, 0.05, function(v) {
                            tVal = v; draw();
                        });
                        VizEngine.createSlider(controls, 'c', 0.2, 3, 1.0, 0.1, function(v) {
                            cVal = v; draw();
                        });

                        function f(x) { return Math.exp(-x * x); }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // Initial profile (dashed)
                            ctx.strokeStyle = viz.colors.blue + '44';
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 400; i++) {
                                var x = xMin + (xMax - xMin) * i / 400;
                                var y = f(x);
                                var pt = viz.toScreen(x, y);
                                if (!started) { ctx.moveTo(pt[0], pt[1]); started = true; }
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Left-traveling wave: 0.5 * f(x + ct)
                            viz.drawFunction(function(x) { return 0.5 * f(x + cVal * tVal); }, xMin, xMax, viz.colors.teal, 1.5);

                            // Right-traveling wave: 0.5 * f(x - ct)
                            viz.drawFunction(function(x) { return 0.5 * f(x - cVal * tVal); }, xMin, xMax, viz.colors.orange, 1.5);

                            // Sum (actual solution)
                            viz.drawFunction(function(x) {
                                return 0.5 * f(x + cVal * tVal) + 0.5 * f(x - cVal * tVal);
                            }, xMin, xMax, viz.colors.white, 2.5);

                            // Labels
                            viz.screenText('u(x, t)', 40, 20, viz.colors.white, 13, 'left');
                            viz.screenText('x', viz.width - 15, viz.originY + 15, viz.colors.text, 12, 'right');
                            viz.screenText('f(x+ct)/2', 15, 45, viz.colors.teal, 11, 'left');
                            viz.screenText('f(x\u2212ct)/2', 15, 62, viz.colors.orange, 11, 'left');
                            viz.screenText('u = sum', 15, 79, viz.colors.white, 11, 'left');
                            viz.screenText('t = ' + tVal.toFixed(2), viz.width - 15, 20, viz.colors.yellow, 13, 'right');
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: "Use d'Alembert's formula to solve \\(u_{tt} = 4u_{xx}\\) with \\(u(x,0) = \\sin(x)\\) and \\(u_t(x,0) = 0\\).",
                    hint: 'Here \\(c = 2\\). Apply the formula with \\(g = 0\\).',
                    solution: "\\(c = 2\\), so \\(u(x,t) = \\tfrac{1}{2}[\\sin(x+2t) + \\sin(x-2t)]\\). Using the sum-to-product identity: \\(u(x,t) = \\sin(x)\\cos(2t)\\). This is a <em>standing wave</em>."
                },
                {
                    question: "Solve \\(u_{tt} = c^2 u_{xx}\\) with \\(u(x,0) = 0\\) and \\(u_t(x,0) = \\cos(x)\\).",
                    hint: 'The \\(f\\) term vanishes. Evaluate the integral \\(\\frac{1}{2c}\\int_{x-ct}^{x+ct}\\cos(s)\\,ds\\).',
                    solution: "\\(u(x,t) = \\frac{1}{2c}\\int_{x-ct}^{x+ct}\\cos(s)\\,ds = \\frac{1}{2c}[\\sin(x+ct) - \\sin(x-ct)] = \\frac{1}{c}\\cos(x)\\sin(ct)\\)."
                }
            ]
        },

        // ================================================================
        // SECTION 4: Characteristics
        // ================================================================
        {
            id: 'sec-characteristics',
            title: 'Characteristics',
            content: `
<h2>Characteristics of the Wave Equation</h2>

<div class="env-block intuition">
    <div class="env-title">Information Highways</div>
    <div class="env-body">
        <p>In Chapter 2 we saw that first-order PDEs have characteristic curves along which information propagates. The wave equation, being second order, has <em>two families</em> of characteristics. These are the fundamental geometric objects governing wave propagation.</p>
    </div>
</div>

<h3>Two Families of Characteristics</h3>

<p>The general solution \\(u = F(x + ct) + G(x - ct)\\) shows that \\(F\\) is constant along curves where \\(x + ct = \\text{const}\\), and \\(G\\) is constant along curves where \\(x - ct = \\text{const}\\). These give two families:</p>

<div class="env-block definition">
    <div class="env-title">Characteristic Lines</div>
    <div class="env-body">
        <p>The wave equation \\(u_{tt} = c^2 u_{xx}\\) has two families of characteristics in the \\((x,t)\\)-plane:</p>
        <ul>
            <li><strong>Right-moving:</strong> \\(x - ct = \\text{const}\\) (slope \\(dt/dx = 1/c\\))</li>
            <li><strong>Left-moving:</strong> \\(x + ct = \\text{const}\\) (slope \\(dt/dx = -1/c\\))</li>
        </ul>
        <p>These are straight lines. Through every point \\((x_0, t_0)\\) in the upper half-plane, there pass exactly two characteristics, one from each family.</p>
    </div>
</div>

<p>The characteristic coordinates \\(\\xi = x + ct\\) and \\(\\eta = x - ct\\) that we used to derive d'Alembert's formula are precisely aligned with these families. In these coordinates, the wave equation becomes \\(u_{\\xi\\eta} = 0\\), which says that the "mixed" derivative vanishes: \\(u\\) is the sum of a function of \\(\\xi\\) alone and a function of \\(\\eta\\) alone.</p>

<div class="env-block remark">
    <div class="env-title">Characteristics as a Grid</div>
    <div class="env-body">
        <p>The two families of characteristics tile the \\((x,t)\\)-plane into a grid of parallelograms. In the visualization below, the right-moving characteristics (orange, slope \\(+1/c\\)) and left-moving characteristics (teal, slope \\(-1/c\\)) form a diamond pattern. The solution at any point is determined by the values of \\(F\\) and \\(G\\) on the two characteristics passing through that point.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-characteristics-wave"></div>
`,
            visualizations: [
                {
                    id: 'viz-characteristics-wave',
                    title: 'Characteristic Grid in the (x, t)-Plane',
                    description: 'Two families of characteristics for the wave equation. Orange lines: \\(x - ct = \\text{const}\\) (right-moving signals). Teal lines: \\(x + ct = \\text{const}\\) (left-moving signals). Adjust the wave speed \\(c\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 280, originY: 360, scale: 40
                        });

                        var cVal = 1.0;

                        VizEngine.createSlider(controls, 'c', 0.3, 3, 1.0, 0.1, function(v) {
                            cVal = v; draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            // custom axes: x horizontal, t vertical (upward)
                            var ctx = viz.ctx;
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            // x-axis
                            ctx.beginPath(); ctx.moveTo(0, viz.originY); ctx.lineTo(viz.width, viz.originY); ctx.stroke();
                            // t-axis
                            ctx.beginPath(); ctx.moveTo(viz.originX, 0); ctx.lineTo(viz.originX, viz.height); ctx.stroke();

                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;
                            var tMax = viz.originY / viz.scale;

                            // Right-moving: x - ct = const => t = (x - const)/c
                            for (var k = Math.floor(xMin) - 10; k <= Math.ceil(xMax) + 10; k++) {
                                var x1 = k, t1 = 0;
                                var x2 = k + cVal * tMax, t2 = tMax;
                                var sx1 = viz.toScreen(x1, t1);
                                var sx2 = viz.toScreen(x2, t2);
                                ctx.strokeStyle = viz.colors.orange + '55';
                                ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(sx1[0], sx1[1]); ctx.lineTo(sx2[0], sx2[1]); ctx.stroke();
                            }

                            // Left-moving: x + ct = const => t = (const - x)/c
                            for (var k2 = Math.floor(xMin) - 10; k2 <= Math.ceil(xMax) + 10; k2++) {
                                var lx1 = k2, lt1 = 0;
                                var lx2 = k2 - cVal * tMax, lt2 = tMax;
                                var ls1 = viz.toScreen(lx1, lt1);
                                var ls2 = viz.toScreen(lx2, lt2);
                                ctx.strokeStyle = viz.colors.teal + '55';
                                ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(ls1[0], ls1[1]); ctx.lineTo(ls2[0], ls2[1]); ctx.stroke();
                            }

                            // Labels
                            viz.screenText('t', viz.originX + 15, 15, viz.colors.text, 14, 'left');
                            viz.screenText('x', viz.width - 15, viz.originY - 10, viz.colors.text, 14, 'right');
                            viz.screenText('x \u2212 ct = const', viz.width - 10, 30, viz.colors.orange, 11, 'right');
                            viz.screenText('x + ct = const', 10, 30, viz.colors.teal, 11, 'left');
                            viz.screenText('c = ' + cVal.toFixed(1), viz.width - 15, 55, viz.colors.yellow, 12, 'right');
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Write the equations of the two characteristics passing through the point \\((x_0, t_0) = (3, 2)\\) for the wave equation with \\(c = 1\\).',
                    hint: 'The right-moving characteristic through \\((x_0,t_0)\\) has \\(x - ct = x_0 - ct_0\\); the left-moving has \\(x + ct = x_0 + ct_0\\).',
                    solution: 'Right-moving: \\(x - t = 3 - 2 = 1\\), so \\(x = t + 1\\). Left-moving: \\(x + t = 3 + 2 = 5\\), so \\(x = 5 - t\\). These two lines cross at \\((3, 2)\\) and intersect the \\(x\\)-axis at \\(x = 1\\) and \\(x = 5\\) respectively.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Domains of Dependence & Influence
        // ================================================================
        {
            id: 'sec-domains',
            title: 'Domains of Dependence & Influence',
            content: `
<h2>Domains of Dependence and Influence</h2>

<div class="env-block intuition">
    <div class="env-title">Who Affects Whom?</div>
    <div class="env-body">
        <p>If you snap your fingers at position \\(x = 0\\) at time \\(t = 0\\), who hears it at time \\(t = 3\\)? Only observers in the interval \\([-3c, 3c]\\). And conversely: if you are at position \\(x_0\\) at time \\(t_0\\), which initial points could have influenced you? Exactly the interval \\([x_0 - ct_0,\\; x_0 + ct_0]\\).</p>
    </div>
</div>

<h3>Domain of Dependence</h3>

<p>d'Alembert's formula tells us that \\(u(x_0, t_0)\\) depends only on:</p>
<ul>
    <li>\\(f\\) at the two points \\(x_0 - ct_0\\) and \\(x_0 + ct_0\\), and</li>
    <li>\\(g\\) on the interval \\([x_0 - ct_0,\\; x_0 + ct_0]\\).</li>
</ul>

<div class="env-block definition">
    <div class="env-title">Domain of Dependence</div>
    <div class="env-body">
        <p>The <strong>domain of dependence</strong> of the point \\((x_0, t_0)\\) is the interval</p>
        \\[\\mathcal{D}(x_0, t_0) = [x_0 - ct_0,\\; x_0 + ct_0]\\]
        <p>on the initial line \\(t = 0\\). The solution at \\((x_0, t_0)\\) is completely determined by the initial data on this interval.</p>
    </div>
</div>

<p>Geometrically, the domain of dependence is the base of the <strong>backward characteristic triangle</strong> (or "characteristic cone" in higher dimensions): draw the two backward characteristics from \\((x_0, t_0)\\) to the \\(x\\)-axis.</p>

<h3>Domain of Influence</h3>

<div class="env-block definition">
    <div class="env-title">Domain of Influence</div>
    <div class="env-body">
        <p>The <strong>domain of influence</strong> of a point \\(x_0\\) on the initial line is the set of all points \\((x, t)\\) with \\(t > 0\\) whose domain of dependence includes \\(x_0\\):</p>
        \\[\\mathcal{I}(x_0) = \\{(x,t) : t > 0,\\; |x - x_0| \\le ct\\} = \\{(x,t) : t > 0,\\; x_0 - ct \\le x \\le x_0 + ct\\}.\\]
        <p>This is a forward-opening cone (wedge in 1D) bounded by the two forward characteristics from \\((x_0, 0)\\).</p>
    </div>
</div>

<h3>Finite Speed of Propagation</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 7.2 (Finite Speed of Propagation)</div>
    <div class="env-body">
        <p>If the initial data \\(f\\) and \\(g\\) are both zero outside an interval \\([a, b]\\), then \\(u(x, t) = 0\\) for all \\((x, t)\\) with \\([x - ct, x + ct] \\cap [a, b] = \\emptyset\\). Equivalently, disturbances propagate at most at speed \\(c\\).</p>
    </div>
</div>

<p>This is in sharp contrast to the heat equation, where the fundamental solution \\((4\\pi kt)^{-1/2}e^{-x^2/4kt}\\) is positive everywhere for any \\(t > 0\\), no matter how localized the initial data.</p>

<div class="viz-placeholder" data-viz="viz-domain-dependence"></div>
`,
            visualizations: [
                {
                    id: 'viz-domain-dependence',
                    title: 'Domain of Dependence and Influence',
                    description: 'Click (or drag) anywhere in the (x, t)-plane to select a point. The blue triangle shows its domain of dependence on the x-axis. Click on the x-axis to see the forward domain of influence (green cone). Toggle between the two modes.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 280, originY: 360, scale: 40
                        });

                        var cVal = 1.0;
                        var mode = 'dependence';
                        var px = 0, pt = 3;

                        VizEngine.createSlider(controls, 'c', 0.3, 3, 1.0, 0.1, function(v) {
                            cVal = v; draw();
                        });

                        var btnDep = VizEngine.createButton(controls, 'Dependence', function() {
                            mode = 'dependence'; pt = Math.max(pt, 0.5); draw();
                        });
                        var btnInf = VizEngine.createButton(controls, 'Influence', function() {
                            mode = 'influence'; pt = 0; draw();
                        });

                        viz.canvas.addEventListener('click', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var sx = e.clientX - rect.left;
                            var sy = e.clientY - rect.top;
                            var mp = viz.toMath(sx, sy);
                            px = mp[0];
                            pt = Math.max(mp[1], 0);
                            if (mode === 'influence') pt = 0;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            var ctx = viz.ctx;
                            // axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(0, viz.originY); ctx.lineTo(viz.width, viz.originY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(viz.originX, 0); ctx.lineTo(viz.originX, viz.height); ctx.stroke();

                            var tMax = viz.originY / viz.scale;

                            if (mode === 'dependence') {
                                // backward triangle from (px, pt) to x-axis
                                var xLeft = px - cVal * pt;
                                var xRight = px + cVal * pt;
                                var pts = [[px, pt], [xLeft, 0], [xRight, 0]];
                                viz.drawPolygon(pts, viz.colors.blue + '22', viz.colors.blue, 2);

                                // domain of dependence interval
                                var sxL = viz.toScreen(xLeft, 0);
                                var sxR = viz.toScreen(xRight, 0);
                                ctx.fillStyle = viz.colors.blue;
                                ctx.fillRect(sxL[0], sxL[1] - 3, sxR[0] - sxL[0], 6);

                                // characteristic lines
                                viz.drawSegment(px, pt, xLeft, 0, viz.colors.teal, 1.5, true);
                                viz.drawSegment(px, pt, xRight, 0, viz.colors.orange, 1.5, true);

                                // point
                                viz.drawPoint(px, pt, viz.colors.yellow, '(x\u2080, t\u2080)', 5);
                                viz.screenText('Domain of Dependence', viz.width / 2, 20, viz.colors.blue, 14);
                                viz.screenText('[' + xLeft.toFixed(1) + ', ' + xRight.toFixed(1) + ']', viz.width / 2, viz.originY + 20, viz.colors.blue, 12);
                            } else {
                                // forward cone from (px, 0) upward
                                var topT = tMax;
                                var coneLeft = px - cVal * topT;
                                var coneRight = px + cVal * topT;
                                var pts2 = [[px, 0], [coneLeft, topT], [coneRight, topT]];
                                viz.drawPolygon(pts2, viz.colors.green + '22', viz.colors.green, 2);

                                // characteristic lines
                                viz.drawSegment(px, 0, coneLeft, topT, viz.colors.teal, 1.5, true);
                                viz.drawSegment(px, 0, coneRight, topT, viz.colors.orange, 1.5, true);

                                // point
                                viz.drawPoint(px, 0, viz.colors.yellow, 'x\u2080', 5);
                                viz.screenText('Domain of Influence', viz.width / 2, 20, viz.colors.green, 14);
                            }

                            viz.screenText('t', viz.originX + 15, 15, viz.colors.text, 14, 'left');
                            viz.screenText('x', viz.width - 15, viz.originY - 10, viz.colors.text, 14, 'right');
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Suppose \\(c = 2\\) and the initial data satisfy \\(f(x) = g(x) = 0\\) for \\(|x| > 3\\). For what times \\(t\\) can we guarantee \\(u(10, t) = 0\\)?',
                    hint: 'The domain of dependence of \\((10, t)\\) is \\([10 - 2t, 10 + 2t]\\). We need this interval to miss \\([-3, 3]\\).',
                    solution: 'We need \\([10 - 2t, 10 + 2t] \\cap [-3, 3] = \\emptyset\\). Since \\(10 + 2t > 3\\) always, we need \\(10 - 2t > 3\\), i.e., \\(t < 3.5\\). So \\(u(10, t) = 0\\) for \\(0 \\le t < 7/2\\). The signal from \\([-3,3]\\) first reaches \\(x = 10\\) at time \\(t = 7/2\\).'
                },
                {
                    question: 'Explain why the domain of dependence for the <em>heat equation</em> \\(u_t = ku_{xx}\\) is the entire real line, not a finite interval.',
                    hint: 'Look at the fundamental solution of the heat equation, or consider the representation formula.',
                    solution: 'The solution of the heat equation is \\(u(x,t) = \\int_{-\\infty}^{\\infty} \\Phi(x-y,t)f(y)\\,dy\\) where \\(\\Phi(x,t) = (4\\pi kt)^{-1/2}e^{-x^2/4kt} > 0\\) for all \\(x\\) and \\(t > 0\\). Since the kernel is everywhere positive, the value \\(u(x_0, t_0)\\) depends on \\(f(y)\\) for <em>every</em> \\(y \\in \\mathbb{R}\\). Information propagates instantaneously.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Reflection
        // ================================================================
        {
            id: 'sec-reflection',
            title: 'Reflection',
            content: `
<h2>Reflection of Waves</h2>

<div class="env-block intuition">
    <div class="env-title">What Happens at the Wall?</div>
    <div class="env-body">
        <p>On the infinite line, waves travel forever without obstruction. But a real string is attached at its endpoints. What happens when a wave pulse reaches a fixed wall? It bounces back. The nature of the reflection depends on the boundary condition.</p>
    </div>
</div>

<h3>The Half-Line Problem</h3>

<p>Consider the wave equation on \\(x > 0\\) with a boundary at \\(x = 0\\):</p>

\\[
\\begin{cases}
u_{tt} = c^2 u_{xx}, & x > 0,\\; t > 0, \\\\
u(x, 0) = f(x),\\quad u_t(x, 0) = g(x), & x > 0.
\\end{cases}
\\]

<p>We examine two boundary conditions:</p>

<h3>Fixed End (Dirichlet): \\(u(0,t) = 0\\)</h3>

<p>The string is clamped at \\(x = 0\\). The trick is the <strong>odd extension</strong>: define</p>

\\[
f_{\\text{odd}}(x) = \\begin{cases} f(x), & x > 0, \\\\ -f(-x), & x < 0, \\end{cases}
\\qquad
g_{\\text{odd}}(x) = \\begin{cases} g(x), & x > 0, \\\\ -g(-x), & x < 0. \\end{cases}
\\]

<p>Apply d'Alembert's formula with \\(f_{\\text{odd}}\\) and \\(g_{\\text{odd}}\\) on all of \\(\\mathbb{R}\\). The odd symmetry guarantees \\(u(0, t) = 0\\).</p>

<div class="env-block theorem">
    <div class="env-title">Fixed-End Reflection</div>
    <div class="env-body">
        <p>A wave pulse reflects off a fixed end with <strong>inverted polarity</strong>: if a positive pulse hits the wall, a negative pulse bounces back. The reflected wave is \\(-G(-(x-ct))\\) where \\(G\\) was the incoming right-traveling wave.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-fixed-end-reflection"></div>

<h3>Free End (Neumann): \\(u_x(0,t) = 0\\)</h3>

<p>The string slides freely on a frictionless ring at \\(x = 0\\). Now we use the <strong>even extension</strong>:</p>

\\[
f_{\\text{even}}(x) = \\begin{cases} f(x), & x > 0, \\\\ f(-x), & x < 0, \\end{cases}
\\qquad
g_{\\text{even}}(x) = \\begin{cases} g(x), & x > 0, \\\\ g(-x), & x < 0. \\end{cases}
\\]

<p>The even symmetry guarantees \\(u_x(0, t) = 0\\).</p>

<div class="env-block theorem">
    <div class="env-title">Free-End Reflection</div>
    <div class="env-body">
        <p>A wave pulse reflects off a free end with <strong>same polarity</strong>: a positive pulse bounces back as a positive pulse. The reflected wave is \\(+G(-(x-ct))\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-free-end-reflection"></div>

<div class="env-block remark">
    <div class="env-title">Superposition at the Boundary</div>
    <div class="env-body">
        <p>At the instant the pulse reaches the fixed end, the incoming and reflected (inverted) waves cancel, giving \\(u(0,t) = 0\\). At a free end, the waves add constructively, so the displacement at the boundary momentarily doubles before the pulse departs.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-fixed-end-reflection',
                    title: 'Fixed-End Reflection (Dirichlet)',
                    description: 'A wave pulse approaches a fixed wall at x = 0 (white line). The reflected pulse is inverted. The "ghost" image (dashed) shows the odd extension.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 600, height: 300,
                            originX: 300, originY: 220, scale: 30
                        });

                        var tVal = 0;
                        var animating = false;
                        var animId = null;

                        VizEngine.createSlider(controls, 't', 0, 8, 0, 0.05, function(v) {
                            tVal = v; if (!animating) draw();
                        });

                        var playBtn = VizEngine.createButton(controls, 'Play', function() {
                            if (animating) {
                                animating = false;
                                if (animId) cancelAnimationFrame(animId);
                                playBtn.textContent = 'Play';
                            } else {
                                animating = true;
                                playBtn.textContent = 'Pause';
                                var startTime = null;
                                var tStart = tVal;
                                function step(ts) {
                                    if (!animating) return;
                                    if (!startTime) startTime = ts;
                                    tVal = tStart + (ts - startTime) / 600;
                                    if (tVal > 8) { tVal = 0; tStart = 0; startTime = ts; }
                                    draw();
                                    animId = requestAnimationFrame(step);
                                }
                                animId = requestAnimationFrame(step);
                            }
                        });

                        function pulse(x) {
                            // smooth pulse centered at x=4
                            var s = x - 4;
                            return Math.exp(-s * s * 2);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // wall at x=0
                            var wallScreen = viz.toScreen(0, 0);
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(wallScreen[0], 0);
                            ctx.lineTo(wallScreen[0], viz.height);
                            ctx.stroke();

                            // hatch marks on wall
                            for (var h = 10; h < viz.height; h += 12) {
                                ctx.strokeStyle = viz.colors.text + '44';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                ctx.moveTo(wallScreen[0], h);
                                ctx.lineTo(wallScreen[0] - 8, h + 8);
                                ctx.stroke();
                            }

                            // x-axis
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(0, viz.originY); ctx.lineTo(viz.width, viz.originY); ctx.stroke();

                            var c = 1;

                            // Ghost (odd extension, x<0 region)
                            ctx.strokeStyle = viz.colors.purple + '44';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 300; i++) {
                                var x = xMin + (0 - xMin) * i / 300;
                                // odd extension of pulse at x-ct: -pulse(-(x-ct)) and -pulse(-(x+ct)) but actually full
                                var rightGoing = pulse(x - c * tVal);
                                var leftGoing = pulse(x + c * tVal);
                                var y = 0.5 * (-pulse(-(x + c * tVal)) + (-pulse(-(x - c * tVal))));
                                var pt = viz.toScreen(x, y);
                                if (!started) { ctx.moveTo(pt[0], pt[1]); started = true; }
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Physical solution: x >= 0 only, using odd extension for d'Alembert
                            viz.drawFunction(function(x) {
                                if (x < 0) return 0;
                                // f_odd(x+ct) = pulse(x+ct) if x+ct>0, else -pulse(-(x+ct))
                                var xp = x + c * tVal;
                                var xm = x - c * tVal;
                                var fp = xp >= 0 ? pulse(xp) : -pulse(-xp);
                                var fm = xm >= 0 ? pulse(xm) : -pulse(-xm);
                                return 0.5 * (fp + fm);
                            }, 0, xMax, viz.colors.blue, 2.5);

                            viz.screenText('x = 0 (fixed wall)', wallScreen[0] + 5, 15, viz.colors.white, 11, 'left');
                            viz.screenText('t = ' + tVal.toFixed(2), viz.width - 15, 20, viz.colors.yellow, 12, 'right');
                            viz.screenText('u(x, t)', 15, 15, viz.colors.blue, 12, 'left');
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-free-end-reflection',
                    title: 'Free-End Reflection (Neumann)',
                    description: 'A wave pulse approaches a free end at x = 0. The reflected pulse has the same sign (no inversion). Notice the displacement at the boundary momentarily doubles.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 600, height: 300,
                            originX: 300, originY: 220, scale: 30
                        });

                        var tVal = 0;
                        var animating = false;
                        var animId = null;

                        VizEngine.createSlider(controls, 't', 0, 8, 0, 0.05, function(v) {
                            tVal = v; if (!animating) draw();
                        });

                        var playBtn = VizEngine.createButton(controls, 'Play', function() {
                            if (animating) {
                                animating = false;
                                if (animId) cancelAnimationFrame(animId);
                                playBtn.textContent = 'Play';
                            } else {
                                animating = true;
                                playBtn.textContent = 'Pause';
                                var startTime = null;
                                var tStart = tVal;
                                function step(ts) {
                                    if (!animating) return;
                                    if (!startTime) startTime = ts;
                                    tVal = tStart + (ts - startTime) / 600;
                                    if (tVal > 8) { tVal = 0; tStart = 0; startTime = ts; }
                                    draw();
                                    animId = requestAnimationFrame(step);
                                }
                                animId = requestAnimationFrame(step);
                            }
                        });

                        function pulse(x) {
                            var s = x - 4;
                            return Math.exp(-s * s * 2);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // free end indicator at x=0
                            var wallScreen = viz.toScreen(0, 0);
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(wallScreen[0], 0);
                            ctx.lineTo(wallScreen[0], viz.height);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // small ring symbol at boundary
                            var c = 1;
                            var uBound = (function() {
                                var xp = c * tVal;
                                var xm = -c * tVal;
                                var fp = pulse(xp);
                                var fm = pulse(-xm);
                                return 0.5 * (fp + fm);
                            })();
                            var ringPt = viz.toScreen(0, uBound);
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(ringPt[0], ringPt[1], 5, 0, Math.PI * 2);
                            ctx.stroke();

                            // x-axis
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(0, viz.originY); ctx.lineTo(viz.width, viz.originY); ctx.stroke();

                            // Ghost (even extension, x<0)
                            ctx.strokeStyle = viz.colors.purple + '44';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 300; i++) {
                                var x = xMin + (0 - xMin) * i / 300;
                                // even extension
                                var xp2 = x + c * tVal;
                                var xm2 = x - c * tVal;
                                var fp2 = xp2 >= 0 ? pulse(xp2) : pulse(-xp2);
                                var fm2 = xm2 >= 0 ? pulse(xm2) : pulse(-xm2);
                                var y = 0.5 * (fp2 + fm2);
                                var pt = viz.toScreen(x, y);
                                if (!started) { ctx.moveTo(pt[0], pt[1]); started = true; }
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Physical solution: x >= 0, even extension
                            viz.drawFunction(function(x) {
                                if (x < 0) return 0;
                                var xp3 = x + c * tVal;
                                var xm3 = x - c * tVal;
                                // even extension: f_even(z) = pulse(|z|)
                                var fp3 = xp3 >= 0 ? pulse(xp3) : pulse(-xp3);
                                var fm3 = xm3 >= 0 ? pulse(xm3) : pulse(-xm3);
                                return 0.5 * (fp3 + fm3);
                            }, 0, xMax, viz.colors.teal, 2.5);

                            viz.screenText('x = 0 (free end)', wallScreen[0] + 5, 15, viz.colors.green, 11, 'left');
                            viz.screenText('t = ' + tVal.toFixed(2), viz.width - 15, 20, viz.colors.yellow, 12, 'right');
                            viz.screenText('u(x, t)', 15, 15, viz.colors.teal, 12, 'left');
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify that the odd extension of \\(f(x) = e^{-x^2}\\) for \\(x > 0\\) gives \\(f_{\\text{odd}}(x) = \\text{sgn}(x)\\, e^{-x^2}\\). Check that \\(f_{\\text{odd}}(0) = 0\\).',
                    hint: 'For \\(x < 0\\), \\(f_{\\text{odd}}(x) = -f(-x) = -e^{-(-x)^2} = -e^{-x^2}\\).',
                    solution: 'For \\(x > 0\\): \\(f_{\\text{odd}}(x) = e^{-x^2}\\). For \\(x < 0\\): \\(f_{\\text{odd}}(x) = -f(-x) = -e^{-x^2}\\). At \\(x = 0\\): \\(f_{\\text{odd}}(0) = -f(0) = -1\\), but also \\(f_{\\text{odd}}(0) = f(0) = 1\\). For continuity we set \\(f_{\\text{odd}}(0) = 0\\), which is the average. This confirms \\(f_{\\text{odd}}(x) = \\text{sgn}(x)\\,e^{-x^2}\\) and \\(f_{\\text{odd}}(0) = 0\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to Chapter 8
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'What Comes Next',
            content: `
<h2>What Comes Next</h2>

<p>In this chapter we solved the wave equation on the <em>entire real line</em> using d'Alembert's formula, and on the <em>half-line</em> using odd/even extensions. But most physical problems involve a <strong>finite string</strong> fixed at both ends.</p>

<h3>From d'Alembert to Fourier</h3>

<p>For a string of length \\(L\\) with \\(u(0,t) = u(L,t) = 0\\), d'Alembert's formula still works in principle: extend the initial data as an odd, \\(2L\\)-periodic function and apply the formula on \\(\\mathbb{R}\\). But there is a more illuminating approach: <strong>separation of variables</strong>, which expresses the solution as a sum of standing waves (normal modes):</p>

\\[
u(x,t) = \\sum_{n=1}^{\\infty} \\sin\\!\\left(\\frac{n\\pi x}{L}\\right) \\left[A_n \\cos\\!\\left(\\frac{n\\pi ct}{L}\\right) + B_n \\sin\\!\\left(\\frac{n\\pi ct}{L}\\right)\\right].
\\]

<p>This is the subject of <strong>Chapter 8</strong>. We will see that each term is a standing wave with frequency \\(f_n = nc/(2L)\\), and that the coefficients \\(A_n, B_n\\) are determined by the Fourier sine series of the initial data (connecting back to Chapter 3).</p>

<h3>Summary of Key Ideas</h3>

<div class="env-block remark">
    <div class="env-title">Chapter 7 at a Glance</div>
    <div class="env-body">
        <ul>
            <li>The wave equation \\(u_{tt} = c^2 u_{xx}\\) arises from Newton's law on a vibrating string.</li>
            <li><strong>d'Alembert's formula:</strong> \\(u = \\tfrac{1}{2}[f(x+ct) + f(x-ct)] + \\tfrac{1}{2c}\\int_{x-ct}^{x+ct} g(s)\\,ds\\).</li>
            <li>The general solution is a sum of left- and right-traveling waves.</li>
            <li>Two families of characteristics: \\(x \\pm ct = \\text{const}\\).</li>
            <li>Domain of dependence: \\([x_0 - ct_0, x_0 + ct_0]\\). Finite speed of propagation.</li>
            <li>Fixed end \\(\\Rightarrow\\) inverted reflection (odd extension). Free end \\(\\Rightarrow\\) same-sign reflection (even extension).</li>
        </ul>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-plucked-string"></div>
<div class="viz-placeholder" data-viz="viz-hammer-strike"></div>
`,
            visualizations: [
                {
                    id: 'viz-plucked-string',
                    title: 'Plucked String: Triangular Initial Condition',
                    description: 'A string is plucked (triangular IC, zero initial velocity). Watch the triangle split into two half-amplitude copies traveling in opposite directions. On the infinite line, they just separate.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 700, height: 300,
                            originX: 350, originY: 220, scale: 40
                        });

                        var tVal = 0;
                        var animating = false;
                        var animId = null;

                        VizEngine.createSlider(controls, 't', 0, 6, 0, 0.05, function(v) {
                            tVal = v; if (!animating) draw();
                        });

                        var playBtn = VizEngine.createButton(controls, 'Play', function() {
                            if (animating) {
                                animating = false;
                                if (animId) cancelAnimationFrame(animId);
                                playBtn.textContent = 'Play';
                            } else {
                                animating = true;
                                playBtn.textContent = 'Pause';
                                var startTime = null;
                                var tStart = tVal;
                                function step(ts) {
                                    if (!animating) return;
                                    if (!startTime) startTime = ts;
                                    tVal = tStart + (ts - startTime) / 500;
                                    if (tVal > 6) { tVal = 0; tStart = 0; startTime = ts; }
                                    draw();
                                    animId = requestAnimationFrame(step);
                                }
                                animId = requestAnimationFrame(step);
                            }
                        });

                        // Triangular pulse
                        function tri(x) {
                            if (x < -1 || x > 1) return 0;
                            return 1 - Math.abs(x);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var c = 1;
                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // initial profile
                            var ctx = viz.ctx;
                            ctx.strokeStyle = viz.colors.blue + '33';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 400; i++) {
                                var x = xMin + (xMax - xMin) * i / 400;
                                var y = tri(x);
                                var pt = viz.toScreen(x, y);
                                if (!started) { ctx.moveTo(pt[0], pt[1]); started = true; }
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // left-traveling
                            viz.drawFunction(function(x) { return 0.5 * tri(x + c * tVal); }, xMin, xMax, viz.colors.teal, 1.5);
                            // right-traveling
                            viz.drawFunction(function(x) { return 0.5 * tri(x - c * tVal); }, xMin, xMax, viz.colors.orange, 1.5);
                            // sum
                            viz.drawFunction(function(x) {
                                return 0.5 * tri(x + c * tVal) + 0.5 * tri(x - c * tVal);
                            }, xMin, xMax, viz.colors.white, 2.5);

                            viz.screenText('Plucked String (g = 0)', viz.width / 2, 15, viz.colors.white, 13);
                            viz.screenText('t = ' + tVal.toFixed(2), viz.width - 15, 15, viz.colors.yellow, 12, 'right');
                        }

                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-hammer-strike',
                    title: 'Hammer Strike: Velocity Initial Condition',
                    description: 'The string starts flat (\\(f = 0\\)) but receives a localized velocity impulse (\\(g \\neq 0\\)), like a piano hammer strike. The displacement builds up from the integral of \\(g\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 700, height: 300,
                            originX: 350, originY: 220, scale: 40
                        });

                        var tVal = 0;
                        var animating = false;
                        var animId = null;

                        VizEngine.createSlider(controls, 't', 0, 6, 0, 0.05, function(v) {
                            tVal = v; if (!animating) draw();
                        });

                        var playBtn = VizEngine.createButton(controls, 'Play', function() {
                            if (animating) {
                                animating = false;
                                if (animId) cancelAnimationFrame(animId);
                                playBtn.textContent = 'Play';
                            } else {
                                animating = true;
                                playBtn.textContent = 'Pause';
                                var startTime = null;
                                var tStart = tVal;
                                function step(ts) {
                                    if (!animating) return;
                                    if (!startTime) startTime = ts;
                                    tVal = tStart + (ts - startTime) / 500;
                                    if (tVal > 6) { tVal = 0; tStart = 0; startTime = ts; }
                                    draw();
                                    animId = requestAnimationFrame(step);
                                }
                                animId = requestAnimationFrame(step);
                            }
                        });

                        // Localized velocity: Gaussian impulse
                        function g(x) {
                            return 2 * Math.exp(-x * x * 4);
                        }

                        // Integral of g from a to b (numerical)
                        function intG(a, b) {
                            var n = 200;
                            var dx = (b - a) / n;
                            var sum = 0;
                            for (var i = 0; i < n; i++) {
                                var x = a + (i + 0.5) * dx;
                                sum += g(x) * dx;
                            }
                            return sum;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var c = 1;
                            var xMin = -viz.originX / viz.scale;
                            var xMax = (viz.width - viz.originX) / viz.scale;

                            // Show g(x) scaled down as reference
                            var ctx = viz.ctx;
                            ctx.strokeStyle = viz.colors.purple + '44';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 400; i++) {
                                var x = xMin + (xMax - xMin) * i / 400;
                                var y = g(x) * 0.3;
                                var pt = viz.toScreen(x, y);
                                if (!started) { ctx.moveTo(pt[0], pt[1]); started = true; }
                                else ctx.lineTo(pt[0], pt[1]);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Solution: u = (1/2c) integral_{x-ct}^{x+ct} g(s) ds
                            viz.drawFunction(function(x) {
                                if (tVal < 0.001) return 0;
                                return (1 / (2 * c)) * intG(x - c * tVal, x + c * tVal);
                            }, xMin, xMax, viz.colors.white, 2.5);

                            viz.screenText('Hammer Strike (f = 0, g \u2260 0)', viz.width / 2, 15, viz.colors.white, 13);
                            viz.screenText('g(x)', 50, 190, viz.colors.purple, 10, 'left');
                            viz.screenText('t = ' + tVal.toFixed(2), viz.width - 15, 15, viz.colors.yellow, 12, 'right');
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider the plucked-string problem with \\(f(x) = \\max(1 - |x|, 0)\\) and \\(g = 0\\) on \\(\\mathbb{R}\\), \\(c = 1\\). Write down the exact solution \\(u(x, t)\\) using d\'Alembert\'s formula. At what time do the two traveling pulses fully separate?',
                    hint: 'The two pulses are \\(\\tfrac{1}{2}f(x+t)\\) and \\(\\tfrac{1}{2}f(x-t)\\). Each is supported on an interval of length 2. They separate when these intervals no longer overlap.',
                    solution: "\\(u(x,t) = \\tfrac{1}{2}\\max(1-|x+t|, 0) + \\tfrac{1}{2}\\max(1-|x-t|, 0)\\). The left-moving pulse is supported on \\([-t-1, -t+1]\\) and the right-moving on \\([t-1, t+1]\\). They separate when \\(-t + 1 < t - 1\\), i.e., \\(t > 1\\). At \\(t = 1\\) they just touch, and for \\(t > 1\\) the solution is two disjoint triangles of half the original height."
                },
                {
                    question: "For the hammer-strike problem \\(f = 0\\), \\(g(x) = 1\\) for \\(|x| < 1\\) and \\(g(x) = 0\\) for \\(|x| \\ge 1\\), with \\(c = 1\\), compute \\(u(0, t)\\) as a function of \\(t\\).",
                    hint: '\\(u(0,t) = \\frac{1}{2}\\int_{-t}^{t} g(s)\\,ds\\). Consider cases \\(t < 1\\) and \\(t \\ge 1\\).',
                    solution: "\\(u(0,t) = \\frac{1}{2}\\int_{-t}^{t} g(s)\\,ds\\). For \\(t < 1\\): \\(g = 1\\) on all of \\([-t, t]\\), so \\(u = \\frac{1}{2}(2t) = t\\). For \\(t \\ge 1\\): \\(g = 1\\) only on \\([-1, 1] \\cap [-t, t] = [-1, 1]\\), so \\(u = \\frac{1}{2}(2) = 1\\). Thus \\(u(0,t) = \\min(t, 1)\\)."
                }
            ]
        }
    ]
});
