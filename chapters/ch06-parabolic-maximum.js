window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch06',
    number: 6,
    title: 'Maximum Principles for Parabolic PDEs',
    subtitle: 'Heat cannot create new maxima',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why Maximum Principles?</h2>

<div class="env-block intuition">
    <div class="env-title">Physical Intuition</div>
    <div class="env-body">
        <p>Place a hot spot in the middle of a metal rod and let heat diffuse. What happens? The temperature at the hot spot <em>decreases</em> while the surrounding region warms up. The maximum temperature in the rod can never <em>increase</em> beyond its initial maximum. Heat smooths things out; it never concentrates.</p>
        <p>This is the physical content of the <strong>maximum principle</strong>: for the heat equation \\(u_t = k u_{xx}\\), the maximum of the solution is always attained at the initial time or on the boundary, never in the interior of the space-time domain at a later time.</p>
    </div>
</div>

<p>The maximum principle is one of the most powerful tools in PDE theory. It gives us:</p>
<ol>
    <li><strong>Uniqueness:</strong> If two solutions share the same initial and boundary data, they must agree everywhere.</li>
    <li><strong>Stability:</strong> Small changes in the data produce small changes in the solution.</li>
    <li><strong>A priori bounds:</strong> We can estimate the solution without solving the equation.</li>
    <li><strong>Comparison:</strong> We can sandwich the true solution between simpler sub- and supersolutions.</li>
</ol>

<p>Unlike the Fourier series methods of Chapters 4 and 5, the maximum principle requires no explicit solution formula. It works directly from the PDE, making it applicable to equations with variable coefficients and nonlinear problems where explicit solutions do not exist.</p>

<h3>The Parabolic Boundary</h3>

<p>Consider the heat equation on a bounded domain \\(\\Omega_T = (0, L) \\times (0, T]\\) in space-time. The key geometric concept is the <strong>parabolic boundary</strong>:</p>

<div class="env-block definition">
    <div class="env-title">Definition (Parabolic Boundary)</div>
    <div class="env-body">
        <p>The <strong>parabolic boundary</strong> of the rectangle \\(\\Omega_T = (0, L) \\times (0, T]\\) is</p>
        \\[\\Gamma_T = \\{(x, 0) : 0 \\leq x \\leq L\\} \\cup \\{(0, t) : 0 \\leq t \\leq T\\} \\cup \\{(L, t) : 0 \\leq t \\leq T\\}.\\]
        <p>That is, the parabolic boundary consists of the <strong>bottom edge</strong> (initial data) and the <strong>two side edges</strong> (boundary conditions), but <em>not</em> the top edge.</p>
    </div>
</div>

<p>Why exclude the top? Because information in a parabolic equation flows forward in time. The solution at time \\(T\\) is <em>determined</em> by data on \\(\\Gamma_T\\); the top edge is an <em>output</em>, not an input. The parabolic boundary is the set from which we prescribe data, and it is where the maximum principle locates extrema.</p>

<div class="viz-placeholder" data-viz="viz-parabolic-boundary"></div>
`,
            visualizations: [
                {
                    id: 'viz-parabolic-boundary',
                    title: 'The Parabolic Boundary',
                    description: 'The space-time rectangle for the heat equation. The parabolic boundary (blue) consists of the bottom and two sides, but not the top. Drag the sliders to resize the domain.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 80, originY: 340, scale: 40
                        });

                        var L = 5;
                        var T = 4;

                        VizEngine.createSlider(controls, 'L (length)', 2, 8, L, 0.5, function(v) {
                            L = v; draw();
                        });
                        VizEngine.createSlider(controls, 'T (time)', 1, 6, T, 0.5, function(v) {
                            T = v; draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw filled interior
                            var corners = [[0, 0], [L, 0], [L, T], [0, T]];
                            viz.drawPolygon(corners, viz.colors.bg + '00', null);

                            // Fill interior with subtle color
                            var p0 = viz.toScreen(0, 0);
                            var p1 = viz.toScreen(L, T);
                            ctx.fillStyle = '#1a1a4033';
                            ctx.fillRect(p0[0], p1[1], p1[0] - p0[0], p0[1] - p1[1]);

                            // Draw parabolic boundary (thick blue) - bottom + two sides
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 4;
                            ctx.beginPath();
                            var bl = viz.toScreen(0, 0);
                            var br = viz.toScreen(L, 0);
                            var tr = viz.toScreen(L, T);
                            var tl = viz.toScreen(0, T);
                            // Bottom edge
                            ctx.moveTo(bl[0], bl[1]);
                            ctx.lineTo(br[0], br[1]);
                            // Right side
                            ctx.lineTo(tr[0], tr[1]);
                            ctx.stroke();

                            ctx.beginPath();
                            ctx.moveTo(bl[0], bl[1]);
                            ctx.lineTo(tl[0], tl[1]);
                            ctx.stroke();

                            // Top edge (NOT parabolic boundary) - dashed red
                            ctx.strokeStyle = viz.colors.red + '88';
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(tl[0], tl[1]);
                            ctx.lineTo(tr[0], tr[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Labels
                            viz.drawText('x', L / 2, -0.7, viz.colors.text, 14);
                            viz.drawText('t', -0.8, T / 2, viz.colors.text, 14);

                            viz.drawText('0', -0.4, -0.4, viz.colors.text, 12);
                            viz.drawText('L', L, -0.5, viz.colors.text, 12);
                            viz.drawText('T', -0.5, T, viz.colors.text, 12);

                            // Region label
                            viz.drawText('\u03A9\u209C', L / 2, T / 2, viz.colors.white, 16);

                            // Parabolic boundary label
                            viz.drawText('\u0393\u209C (parabolic boundary)', L / 2, -1.3, viz.colors.blue, 12);

                            // Top edge label
                            var topMid = viz.toScreen(L / 2, T + 0.4);
                            viz.screenText('NOT part of \u0393\u209C', topMid[0], topMid[1], viz.colors.red, 11);

                            // Legend
                            viz.screenText('Blue = parabolic boundary (data prescribed here)', viz.width / 2, viz.height - 30, viz.colors.blue, 11);
                            viz.screenText('Red dashed = top edge (determined by the PDE)', viz.width / 2, viz.height - 14, viz.colors.red, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider the heat equation \\(u_t = u_{xx}\\) on \\((0, \\pi) \\times (0, 1]\\). List the three parts of the parabolic boundary \\(\\Gamma_1\\) explicitly.',
                    hint: 'The parabolic boundary consists of the initial data segment and two lateral boundary segments.',
                    solution: 'The parabolic boundary is \\(\\Gamma_1 = \\{(x, 0) : 0 \\leq x \\leq \\pi\\} \\cup \\{(0, t) : 0 \\leq t \\leq 1\\} \\cup \\{(\\pi, t) : 0 \\leq t \\leq 1\\}\\). This is the bottom edge plus the two vertical sides of the rectangle \\([0, \\pi] \\times [0, 1]\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Weak Maximum Principle
        // ================================================================
        {
            id: 'sec-weak',
            title: 'Weak Maximum Principle',
            content: `
<h2>Weak Maximum Principle</h2>

<div class="env-block intuition">
    <div class="env-title">The Core Idea</div>
    <div class="env-body">
        <p>If \\(u\\) satisfies the heat equation \\(u_t = k u_{xx}\\) in a space-time rectangle, then the maximum of \\(u\\) over the entire closed rectangle is attained somewhere on the parabolic boundary. The solution cannot create a new maximum in the interior at a later time.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.1 (Weak Maximum Principle)</div>
    <div class="env-body">
        <p>Let \\(u \\in C^{2,1}(\\Omega_T) \\cap C(\\overline{\\Omega}_T)\\) satisfy</p>
        \\[u_t - k u_{xx} \\leq 0 \\quad \\text{in } \\Omega_T = (0, L) \\times (0, T].\\]
        <p>Then</p>
        \\[\\max_{\\overline{\\Omega}_T} u = \\max_{\\Gamma_T} u.\\]
        <p>In words: the maximum of \\(u\\) over the closed rectangle equals its maximum on the parabolic boundary.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>The notation \\(C^{2,1}\\) means twice continuously differentiable in \\(x\\) and once in \\(t\\) in the interior. The inequality \\(u_t - k u_{xx} \\leq 0\\) includes the heat equation (equality) as a special case, but also <em>subsolutions</em> where the inequality is strict.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>We use a perturbation argument. Let \\(M = \\max_{\\Gamma_T} u\\). Suppose for contradiction that \\(u\\) exceeds \\(M\\) somewhere in \\(\\Omega_T \\cup \\{t = T\\}\\).</p>

        <p><strong>Step 1 (Perturbation).</strong> For \\(\\varepsilon > 0\\), define</p>
        \\[v(x, t) = u(x, t) - \\varepsilon t.\\]
        <p>Then \\(v_t - k v_{xx} = u_t - k u_{xx} - \\varepsilon \\leq -\\varepsilon < 0\\) in \\(\\Omega_T\\).</p>

        <p><strong>Step 2 (Interior maximum is impossible).</strong> Suppose \\(v\\) attains its maximum over \\(\\overline{\\Omega}_T\\) at an interior point \\((x_0, t_0)\\) with \\(0 < x_0 < L\\) and \\(0 < t_0 \\leq T\\). At a maximum:</p>
        <ul>
            <li>\\(v_t(x_0, t_0) \\geq 0\\) (if \\(t_0 < T\\), then \\(v_t = 0\\); if \\(t_0 = T\\), the left time-derivative is \\(\\geq 0\\)).</li>
            <li>\\(v_{xx}(x_0, t_0) \\leq 0\\) (second derivative test in \\(x\\)).</li>
        </ul>
        <p>Therefore \\(v_t - k v_{xx} \\geq 0\\), contradicting \\(v_t - k v_{xx} < 0\\).</p>

        <p><strong>Step 3 (Conclusion).</strong> So \\(\\max_{\\overline{\\Omega}_T} v = \\max_{\\Gamma_T} v\\). Since \\(v = u - \\varepsilon t\\), we get</p>
        \\[\\max_{\\overline{\\Omega}_T} u \\leq \\max_{\\overline{\\Omega}_T} v + \\varepsilon T \\leq \\max_{\\Gamma_T} v + \\varepsilon T \\leq \\max_{\\Gamma_T} u + \\varepsilon T.\\]
        <p>Letting \\(\\varepsilon \\to 0\\) gives \\(\\max_{\\overline{\\Omega}_T} u \\leq \\max_{\\Gamma_T} u\\). The reverse inequality is trivial, so equality holds.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block corollary">
    <div class="env-title">Corollary (Weak Minimum Principle)</div>
    <div class="env-body">
        <p>If \\(u_t - k u_{xx} \\geq 0\\) in \\(\\Omega_T\\), then \\(\\min_{\\overline{\\Omega}_T} u = \\min_{\\Gamma_T} u\\). (Apply the maximum principle to \\(-u\\).)</p>
    </div>
</div>

<p>The word "weak" means that the maximum <em>might</em> also be attained in the interior; the principle only guarantees it is attained on \\(\\Gamma_T\\). The <strong>strong</strong> maximum principle (next section) says much more: if the maximum is attained in the interior, the function must be constant.</p>

<div class="viz-placeholder" data-viz="viz-weak-maximum"></div>
`,
            visualizations: [
                {
                    id: 'viz-weak-maximum',
                    title: 'Weak Maximum Principle in Action',
                    description: 'An animated heat equation solution evolving over time. The red marker tracks the current maximum, which always occurs on the parabolic boundary (initial data or endpoints). Watch how the interior never exceeds the boundary maximum.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 60, originY: 300, scale: 50
                        });

                        var time = 0;
                        var speed = 1;
                        var nTerms = 20;
                        var L = Math.PI;
                        var k = 0.3;

                        // Initial condition: u(x,0) = sin(x) + 0.5*sin(3x)
                        // Fourier coefficients for this IC on [0, pi]
                        // b_n coefficients for sin expansion
                        function u(x, t) {
                            return Math.exp(-k * t) * Math.sin(x) + 0.5 * Math.exp(-9 * k * t) * Math.sin(3 * x);
                        }

                        VizEngine.createSlider(controls, 'Diffusivity k', 0.05, 1, k, 0.05, function(v) {
                            k = v;
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            time = 0;
                        });

                        function draw(timestamp) {
                            time += 0.012;
                            if (time > 8) time = 0;

                            viz.clear();
                            var ctx = viz.ctx;

                            var xMin = 0;
                            var xMax = L;
                            var yMin = -0.5;
                            var yMax = 1.6;

                            // Draw axes
                            viz.drawSegment(xMin, 0, xMax, 0, viz.colors.axis, 1);
                            viz.drawSegment(0, yMin, 0, yMax, viz.colors.axis, 1);

                            // Grid
                            for (var gy = -0.5; gy <= 1.5; gy += 0.5) {
                                var sy = viz.toScreen(0, gy)[1];
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(viz.toScreen(xMin, 0)[0], sy);
                                ctx.lineTo(viz.toScreen(xMax, 0)[0], sy);
                                ctx.stroke();
                                viz.drawText(gy.toFixed(1), -0.2, gy, viz.colors.text, 10, 'right');
                            }

                            // Draw initial condition (faint)
                            ctx.strokeStyle = viz.colors.purple + '44';
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            var started = false;
                            for (var i = 0; i <= 200; i++) {
                                var x = xMin + (xMax - xMin) * i / 200;
                                var y = u(x, 0);
                                var sp = viz.toScreen(x, y);
                                if (!started) { ctx.moveTo(sp[0], sp[1]); started = true; }
                                else ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw current solution
                            var maxVal = -Infinity;
                            var maxX = 0;
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            started = false;
                            for (var i = 0; i <= 200; i++) {
                                var x = xMin + (xMax - xMin) * i / 200;
                                var y = u(x, time);
                                if (y > maxVal) { maxVal = y; maxX = x; }
                                var sp = viz.toScreen(x, y);
                                if (!started) { ctx.moveTo(sp[0], sp[1]); started = true; }
                                else ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();

                            // Mark the initial maximum
                            var initMax = 1.0 + 0.5 * 0.3849; // approx max of sin(x)+0.5sin(3x)
                            // Compute exact initial max
                            var iMax = -Infinity;
                            for (var i = 0; i <= 1000; i++) {
                                var x = xMin + (xMax - xMin) * i / 1000;
                                var y = u(x, 0);
                                if (y > iMax) iMax = y;
                            }

                            // Horizontal line at initial max
                            var sLine = viz.toScreen(0, iMax);
                            ctx.strokeStyle = viz.colors.red + '44';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            ctx.moveTo(viz.toScreen(xMin, 0)[0], sLine[1]);
                            ctx.lineTo(viz.toScreen(xMax, 0)[0], sLine[1]);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Mark current max
                            viz.drawPoint(maxX, maxVal, viz.colors.red, null, 6);

                            // Labels
                            viz.screenText('u(x, t) at t = ' + time.toFixed(2), viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('Initial max = ' + iMax.toFixed(3), viz.width - 100, 40, viz.colors.red, 11);
                            viz.screenText('Current max = ' + maxVal.toFixed(3), viz.width - 100, 56, viz.colors.teal, 11);

                            if (maxVal <= iMax + 0.001) {
                                viz.screenText('max(u) \u2264 max on \u0393\u209C  \u2713', viz.width / 2, viz.height - 20, viz.colors.green, 13);
                            }

                            // x axis labels
                            viz.drawText('0', 0, -0.3, viz.colors.text, 10);
                            viz.drawText('\u03C0', L, -0.3, viz.colors.text, 10);
                            viz.drawText('x', L / 2, -0.5, viz.colors.text, 12);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(u\\) solve \\(u_t = u_{xx}\\) on \\((0, 1) \\times (0, T]\\) with \\(u(x, 0) = x(1-x)\\) and \\(u(0, t) = u(1, t) = 0\\). Without solving the PDE, what is the maximum of \\(u\\) on \\(\\overline{\\Omega}_T\\)?',
                    hint: 'By the weak maximum principle, \\(\\max u = \\max_{\\Gamma_T} u\\). The boundary values are 0, and the initial condition \\(x(1-x)\\) has a maximum at \\(x = 1/2\\).',
                    solution: 'By the weak maximum principle, \\(\\max_{\\overline{\\Omega}_T} u = \\max_{\\Gamma_T} u\\). On the lateral boundary, \\(u = 0\\). On the initial data, \\(u(x, 0) = x(1-x)\\) achieves its maximum \\(1/4\\) at \\(x = 1/2\\). Therefore \\(\\max u = 1/4\\).'
                },
                {
                    question: 'Show that if \\(u_t = u_{xx}\\) on \\((0, L) \\times (0, T]\\) with \\(u \\geq 0\\) on \\(\\Gamma_T\\), then \\(u \\geq 0\\) everywhere in \\(\\overline{\\Omega}_T\\).',
                    hint: 'Apply the minimum principle to \\(u\\).',
                    solution: 'Since \\(u_t - u_{xx} = 0\\), the weak minimum principle gives \\(\\min_{\\overline{\\Omega}_T} u = \\min_{\\Gamma_T} u \\geq 0\\). Therefore \\(u \\geq 0\\) everywhere.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Strong Maximum Principle
        // ================================================================
        {
            id: 'sec-strong',
            title: 'Strong Maximum Principle',
            content: `
<h2>Strong Maximum Principle</h2>

<div class="env-block intuition">
    <div class="env-title">From Weak to Strong</div>
    <div class="env-body">
        <p>The weak maximum principle says the maximum is attained on the parabolic boundary. But it allows the possibility that the maximum is <em>also</em> attained at an interior point. The strong maximum principle eliminates this: if an interior maximum exists, the solution must be constant everywhere up to that time. Heat diffusion is so efficient that any non-constant solution immediately smears out its peaks.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.2 (Strong Maximum Principle, Nirenberg 1953)</div>
    <div class="env-body">
        <p>Let \\(u \\in C^{2,1}(\\Omega_T) \\cap C(\\overline{\\Omega}_T)\\) satisfy \\(u_t - k u_{xx} \\leq 0\\) in \\(\\Omega_T\\). If \\(u\\) attains its maximum over \\(\\overline{\\Omega}_T\\) at an interior point \\((x_0, t_0)\\) with \\(0 < x_0 < L\\) and \\(0 < t_0 \\leq T\\), then</p>
        \\[u(x, t) = u(x_0, t_0) \\quad \\text{for all } (x, t) \\in [0, L] \\times [0, t_0].\\]
        <p>In other words, \\(u\\) is constant on the entire strip from time 0 to time \\(t_0\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>The strong maximum principle is an "all or nothing" result: either the maximum is attained <em>only</em> on \\(\\Gamma_T\\), or the solution is constant. There is no middle ground. This reflects the infinite speed of propagation of the heat equation: any interior disturbance instantly influences the entire domain.</p>
    </div>
</div>

<p>The proof uses a clever auxiliary function argument. We sketch the key idea:</p>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p>Suppose \\(u(x_0, t_0) = M\\) is the maximum and \\((x_0, t_0)\\) is an interior point. Define</p>
        \\[S = \\{(x, t) \\in \\overline{\\Omega}_{t_0} : u(x, t) = M\\}.\\]
        <p>The set \\(S\\) is closed (\\(u\\) is continuous). We show \\(S\\) is also relatively open in \\(\\overline{\\Omega}_{t_0}\\), so by connectedness, \\(S = \\overline{\\Omega}_{t_0}\\).</p>

        <p>At any point \\((\\bar{x}, \\bar{t})\\) in \\(S\\) with \\(\\bar{t} > 0\\), consider a small rectangle below it. The mean value property for caloric functions (or a direct barrier argument using \\(w(x,t) = e^{-\\alpha(x - \\bar{x})^2}\\) for large \\(\\alpha\\)) shows that \\(u = M\\) must hold on an entire neighborhood below and around \\((\\bar{x}, \\bar{t})\\). This makes \\(S\\) grow backward in time until it fills \\(\\overline{\\Omega}_{t_0}\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block example">
    <div class="env-title">Example: A Non-Constant Solution</div>
    <div class="env-body">
        <p>Consider \\(u(x, t) = e^{-t} \\sin(x)\\) on \\((0, \\pi) \\times (0, \\infty)\\). This solves \\(u_t = u_{xx}\\). The maximum of \\(u\\) at any time \\(t > 0\\) is \\(e^{-t} < 1\\), achieved at \\(x = \\pi/2\\). The global maximum \\(u = 1\\) is achieved only at \\((\\pi/2, 0)\\), which lies on the parabolic boundary. Consistent with the strong maximum principle: since \\(u\\) is not constant, its maximum cannot be attained in the interior.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-strong-maximum"></div>
`,
            visualizations: [
                {
                    id: 'viz-strong-maximum',
                    title: 'Strong Maximum Principle Demonstration',
                    description: 'If the maximum is attained at any interior point, the solution must be identically constant on the entire domain up to that time. Toggle between a non-constant solution (maximum on boundary only) and a constant solution (maximum everywhere).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 0, originY: 0, scale: 1
                        });

                        var mode = 0; // 0 = non-constant, 1 = constant
                        var time = 0;

                        VizEngine.createButton(controls, 'Non-constant solution', function() {
                            mode = 0; time = 0;
                        });
                        VizEngine.createButton(controls, 'Constant solution', function() {
                            mode = 1; time = 0;
                        });

                        var L = Math.PI;
                        var xPixMin = 80;
                        var xPixMax = 480;
                        var yPixMin = 50;
                        var yPixMax = 320;

                        function toPixel(x, y) {
                            var px = xPixMin + (x / L) * (xPixMax - xPixMin);
                            var py = yPixMax - y * (yPixMax - yPixMin);
                            return [px, py];
                        }

                        function draw(timestamp) {
                            time += 0.008;
                            if (time > 5) time = 0;

                            viz.clear();
                            var ctx = viz.ctx;

                            // Title
                            var title = mode === 0 ? 'Non-constant: max only on \u0393\u209C' : 'Constant: max everywhere (u \u2261 1)';
                            viz.screenText(title, viz.width / 2, 25, viz.colors.white, 15);

                            // Draw axes region
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(xPixMin, yPixMin, xPixMax - xPixMin, yPixMax - yPixMin);

                            // Axis labels
                            viz.screenText('x', (xPixMin + xPixMax) / 2, yPixMax + 25, viz.colors.text, 12);
                            viz.screenText('u', xPixMin - 25, (yPixMin + yPixMax) / 2, viz.colors.text, 12);
                            viz.screenText('0', xPixMin - 10, yPixMax + 12, viz.colors.text, 10);
                            viz.screenText('\u03C0', xPixMax, yPixMax + 12, viz.colors.text, 10);
                            viz.screenText('1', xPixMin - 15, yPixMin, viz.colors.text, 10);

                            if (mode === 0) {
                                // Non-constant solution: u = e^{-t} sin(x)
                                // Draw initial condition
                                ctx.strokeStyle = viz.colors.purple + '44';
                                ctx.lineWidth = 1.5;
                                ctx.setLineDash([4, 3]);
                                ctx.beginPath();
                                for (var i = 0; i <= 200; i++) {
                                    var x = L * i / 200;
                                    var y = Math.sin(x);
                                    var p = toPixel(x, y);
                                    if (i === 0) ctx.moveTo(p[0], p[1]);
                                    else ctx.lineTo(p[0], p[1]);
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);

                                // Current solution
                                var maxVal = -Infinity;
                                var maxPx = [0, 0];
                                ctx.strokeStyle = viz.colors.teal;
                                ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                for (var i = 0; i <= 200; i++) {
                                    var x = L * i / 200;
                                    var y = Math.exp(-time) * Math.sin(x);
                                    var p = toPixel(x, y);
                                    if (y > maxVal) { maxVal = y; maxPx = p; }
                                    if (i === 0) ctx.moveTo(p[0], p[1]);
                                    else ctx.lineTo(p[0], p[1]);
                                }
                                ctx.stroke();

                                // Mark max
                                ctx.fillStyle = viz.colors.red;
                                ctx.beginPath();
                                ctx.arc(maxPx[0], maxPx[1], 5, 0, Math.PI * 2);
                                ctx.fill();

                                // Mark initial max on boundary
                                var initMaxP = toPixel(L / 2, 1);
                                ctx.strokeStyle = viz.colors.red + '66';
                                ctx.lineWidth = 1;
                                ctx.setLineDash([3, 3]);
                                ctx.beginPath();
                                ctx.moveTo(xPixMin, initMaxP[1]);
                                ctx.lineTo(xPixMax, initMaxP[1]);
                                ctx.stroke();
                                ctx.setLineDash([]);

                                viz.screenText('t = ' + time.toFixed(2) + '    max = ' + maxVal.toFixed(4), viz.width / 2, yPixMax + 50, viz.colors.teal, 12);
                                viz.screenText('Global max = 1 at (\u03C0/2, 0) \u2208 \u0393\u209C', viz.width / 2, viz.height - 20, viz.colors.green, 12);
                            } else {
                                // Constant solution: u = 1 everywhere
                                var yLine = toPixel(0, 1)[1];
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 3;
                                ctx.beginPath();
                                ctx.moveTo(xPixMin, yLine);
                                ctx.lineTo(xPixMax, yLine);
                                ctx.stroke();

                                // Fill region to show it's everywhere
                                ctx.fillStyle = viz.colors.orange + '22';
                                ctx.fillRect(xPixMin, yLine, xPixMax - xPixMin, yPixMax - yLine);

                                // Mark that max is attained everywhere
                                for (var j = 0; j < 5; j++) {
                                    var xp = xPixMin + (j + 1) * (xPixMax - xPixMin) / 6;
                                    ctx.fillStyle = viz.colors.red;
                                    ctx.beginPath();
                                    ctx.arc(xp, yLine, 4, 0, Math.PI * 2);
                                    ctx.fill();
                                }

                                viz.screenText('u \u2261 1 for all (x, t)', viz.width / 2, yPixMax + 50, viz.colors.orange, 13);
                                viz.screenText('If interior max exists and u solves heat eq \u21D2 u is constant', viz.width / 2, viz.height - 20, viz.colors.yellow, 11);
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(u\\) solve \\(u_t = u_{xx}\\) on \\((0, 1) \\times (0, 1]\\). If \\(u(1/2, 1/2) = \\max_{\\overline{\\Omega}_1} u\\), what can you conclude?',
                    hint: 'The point \\((1/2, 1/2)\\) is an interior point of \\(\\Omega_1\\). Apply the strong maximum principle.',
                    solution: 'By the strong maximum principle, since \\(u\\) attains its maximum at the interior point \\((1/2, 1/2)\\), we conclude \\(u\\) is constant on \\([0, 1] \\times [0, 1/2]\\). In fact, since \\(u\\) is constant on the initial data and boundary up to \\(t = 1/2\\), uniqueness forces \\(u\\) to be constant on all of \\(\\overline{\\Omega}_1\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Uniqueness via Maximum Principle
        // ================================================================
        {
            id: 'sec-uniqueness',
            title: 'Uniqueness via Maximum Principle',
            content: `
<h2>Uniqueness via the Maximum Principle</h2>

<div class="env-block intuition">
    <div class="env-title">The Strategy</div>
    <div class="env-body">
        <p>Suppose two solutions \\(u\\) and \\(v\\) both solve the same heat equation with the same initial and boundary data. Their difference \\(w = u - v\\) solves the heat equation with <em>zero</em> data. The maximum principle forces \\(w \\leq 0\\) and \\(w \\geq 0\\) everywhere, so \\(w \\equiv 0\\) and \\(u \\equiv v\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.3 (Uniqueness)</div>
    <div class="env-body">
        <p>Consider the initial-boundary value problem</p>
        \\[\\begin{cases} u_t = k u_{xx}, & 0 < x < L, \\; 0 < t \\leq T, \\\\ u(x, 0) = f(x), & 0 \\leq x \\leq L, \\\\ u(0, t) = g(t), \\quad u(L, t) = h(t), & 0 \\leq t \\leq T. \\end{cases}\\]
        <p>If \\(u, v \\in C^{2,1}(\\Omega_T) \\cap C(\\overline{\\Omega}_T)\\) are both solutions, then \\(u \\equiv v\\) on \\(\\overline{\\Omega}_T\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(w = u - v\\). Then:</p>
        <ul>
            <li>\\(w_t - k w_{xx} = (u_t - k u_{xx}) - (v_t - k v_{xx}) = 0\\) in \\(\\Omega_T\\).</li>
            <li>\\(w(x, 0) = f(x) - f(x) = 0\\).</li>
            <li>\\(w(0, t) = g(t) - g(t) = 0\\), \\(\\; w(L, t) = h(t) - h(t) = 0\\).</li>
        </ul>
        <p>So \\(w\\) solves the heat equation with zero data on \\(\\Gamma_T\\). By the weak maximum principle,</p>
        \\[\\max_{\\overline{\\Omega}_T} w = \\max_{\\Gamma_T} w = 0.\\]
        <p>By the weak minimum principle (applied to \\(-w\\)),</p>
        \\[\\min_{\\overline{\\Omega}_T} w = \\min_{\\Gamma_T} w = 0.\\]
        <p>Therefore \\(0 \\leq w \\leq 0\\), so \\(w \\equiv 0\\), i.e., \\(u \\equiv v\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>Continuous Dependence on Data</h3>

<p>The maximum principle also gives <strong>stability</strong>: the solution depends continuously on the data.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.4 (Stability)</div>
    <div class="env-body">
        <p>Let \\(u\\) and \\(v\\) solve the heat equation with data \\((f, g, h)\\) and \\((\\tilde{f}, \\tilde{g}, \\tilde{h})\\) respectively. Then</p>
        \\[\\max_{\\overline{\\Omega}_T} |u - v| \\leq \\max\\left\\{\\max_{[0,L]} |f - \\tilde{f}|, \\; \\max_{[0,T]} |g - \\tilde{g}|, \\; \\max_{[0,T]} |h - \\tilde{h}|\\right\\}.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(w = u - v\\). Then \\(w_t = k w_{xx}\\). By the maximum and minimum principles applied to \\(w\\):</p>
        \\[\\max_{\\overline{\\Omega}_T} |w| = \\max\\{\\max_{\\overline{\\Omega}_T} w, \\; -\\min_{\\overline{\\Omega}_T} w\\} = \\max\\{\\max_{\\Gamma_T} w, \\; -\\min_{\\Gamma_T} w\\} = \\max_{\\Gamma_T} |w|.\\]
    </div>
    <div class="qed">&marker;</div>
</div>

<p>This is a powerful result: it says the heat equation is <strong>well-posed</strong> in the sense of Hadamard. Small perturbations in the data produce at most equally small perturbations in the solution. The heat equation does not amplify errors.</p>

<div class="viz-placeholder" data-viz="viz-uniqueness-demo"></div>
`,
            visualizations: [
                {
                    id: 'viz-uniqueness-demo',
                    title: 'Uniqueness: Two Solutions Must Agree',
                    description: 'Start two solutions with almost identical data and watch them converge. The difference w = u - v is forced to zero by the maximum principle. Adjust the initial perturbation to see how stability works.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 60, originY: 300, scale: 50
                        });

                        var eps = 0.3;
                        var time = 0;
                        var L = Math.PI;
                        var k = 1;

                        VizEngine.createSlider(controls, 'Perturbation \u03B5', 0, 0.8, eps, 0.05, function(v) {
                            eps = v;
                            time = 0;
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            time = 0;
                        });

                        // u(x,t) = e^{-t} sin(x)
                        // v(x,t) = e^{-t} sin(x) + eps * e^{-4t} sin(2x)
                        function uSol(x, t) {
                            return Math.exp(-k * t) * Math.sin(x);
                        }
                        function vSol(x, t) {
                            return Math.exp(-k * t) * Math.sin(x) + eps * Math.exp(-4 * k * t) * Math.sin(2 * x);
                        }

                        function draw(timestamp) {
                            time += 0.008;
                            if (time > 5) time = 0;

                            viz.clear();
                            var ctx = viz.ctx;

                            var xMin = 0;
                            var xMax = L;

                            // Draw axes
                            viz.drawSegment(xMin, 0, xMax, 0, viz.colors.axis, 1);
                            viz.drawSegment(0, -0.5, 0, 1.5, viz.colors.axis, 1);

                            // u solution (blue)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = xMin + (xMax - xMin) * i / 200;
                                var y = uSol(x, time);
                                var sp = viz.toScreen(x, y);
                                if (i === 0) ctx.moveTo(sp[0], sp[1]);
                                else ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();

                            // v solution (orange)
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = xMin + (xMax - xMin) * i / 200;
                                var y = vSol(x, time);
                                var sp = viz.toScreen(x, y);
                                if (i === 0) ctx.moveTo(sp[0], sp[1]);
                                else ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();

                            // Compute max difference
                            var maxDiff = 0;
                            for (var i = 0; i <= 200; i++) {
                                var x = xMin + (xMax - xMin) * i / 200;
                                var d = Math.abs(uSol(x, time) - vSol(x, time));
                                if (d > maxDiff) maxDiff = d;
                            }

                            // Info
                            viz.screenText('t = ' + time.toFixed(2), viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('max|u - v| = ' + maxDiff.toFixed(5), viz.width / 2, 40, viz.colors.red, 13);

                            // Legend
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(viz.width - 180, 20, 12, 12);
                            viz.screenText('u (unperturbed)', viz.width - 100, 26, viz.colors.blue, 11);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(viz.width - 180, 38, 12, 12);
                            viz.screenText('v (perturbed)', viz.width - 110, 44, viz.colors.orange, 11);

                            // Axis labels
                            viz.drawText('x', L / 2, -0.4, viz.colors.text, 12);

                            if (maxDiff < 0.01) {
                                viz.screenText('Solutions have converged (difference \u2248 0)', viz.width / 2, viz.height - 20, viz.colors.green, 12);
                            } else {
                                viz.screenText('Difference decays: max principle \u21D2 |u-v| \u2264 \u03B5 \u00B7 e\u207B\u2074\u1D4F\u1D57', viz.width / 2, viz.height - 20, viz.colors.teal, 11);
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the solution to \\(u_t = u_{xx}\\), \\(u(x,0) = f(x)\\), \\(u(0,t) = u(1,t) = 0\\) satisfies \\(\\|u(\\cdot, t)\\|_\\infty \\leq \\|f\\|_\\infty\\) for all \\(t > 0\\).',
                    hint: 'Apply both the maximum and minimum principles to \\(u\\).',
                    solution: 'By the maximum principle, \\(\\max u \\leq \\max_{\\Gamma_T} u = \\max\\{\\max f, 0\\} \\leq \\|f\\|_\\infty\\). By the minimum principle, \\(\\min u \\geq \\min_{\\Gamma_T} u = \\min\\{\\min f, 0\\} \\geq -\\|f\\|_\\infty\\). Therefore \\(|u(x,t)| \\leq \\|f\\|_\\infty\\) for all \\((x,t)\\).'
                },
            ]
        },

        // ================================================================
        // SECTION 5: Comparison Principle
        // ================================================================
        {
            id: 'sec-comparison',
            title: 'Comparison Principle',
            content: `
<h2>Comparison Principle</h2>

<div class="env-block intuition">
    <div class="env-title">Sandwiching the Solution</div>
    <div class="env-body">
        <p>If you can find a function that satisfies \\(v_t \\geq k v_{xx}\\) (a <em>supersolution</em>) and has \\(v \\geq u\\) on the parabolic boundary, then \\(v \\geq u\\) everywhere. Similarly for subsolutions. This lets you "sandwich" the true solution between simpler upper and lower bounds, even when you cannot solve the equation explicitly.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Sub- and Supersolutions)</div>
    <div class="env-body">
        <p>A function \\(\\underline{u} \\in C^{2,1}(\\Omega_T) \\cap C(\\overline{\\Omega}_T)\\) is a <strong>subsolution</strong> of the heat equation if</p>
        \\[\\underline{u}_t - k \\underline{u}_{xx} \\leq 0 \\quad \\text{in } \\Omega_T.\\]
        <p>A function \\(\\overline{u}\\) is a <strong>supersolution</strong> if</p>
        \\[\\overline{u}_t - k \\overline{u}_{xx} \\geq 0 \\quad \\text{in } \\Omega_T.\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 6.5 (Comparison Principle)</div>
    <div class="env-body">
        <p>Let \\(\\underline{u}\\) be a subsolution and \\(\\overline{u}\\) a supersolution of the heat equation in \\(\\Omega_T\\). If \\(\\underline{u} \\leq \\overline{u}\\) on the parabolic boundary \\(\\Gamma_T\\), then</p>
        \\[\\underline{u} \\leq \\overline{u} \\quad \\text{in all of } \\overline{\\Omega}_T.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(w = \\underline{u} - \\overline{u}\\). Then</p>
        \\[w_t - k w_{xx} = (\\underline{u}_t - k \\underline{u}_{xx}) - (\\overline{u}_t - k \\overline{u}_{xx}) \\leq 0 - 0 = 0.\\]
        <p>Actually, \\(\\underline{u}_t - k\\underline{u}_{xx} \\leq 0\\) and \\(\\overline{u}_t - k\\overline{u}_{xx} \\geq 0\\), so</p>
        \\[w_t - k w_{xx} \\leq 0.\\]
        <p>On \\(\\Gamma_T\\): \\(w = \\underline{u} - \\overline{u} \\leq 0\\). By the weak maximum principle,</p>
        \\[\\max_{\\overline{\\Omega}_T} w = \\max_{\\Gamma_T} w \\leq 0.\\]
        <p>Therefore \\(w \\leq 0\\), i.e., \\(\\underline{u} \\leq \\overline{u}\\) everywhere.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Bounding a Solution</div>
    <div class="env-body">
        <p>Consider \\(u_t = u_{xx}\\) on \\((0, \\pi) \\times (0, T]\\) with \\(u(x, 0) = \\sin(x)\\), \\(u(0, t) = u(\\pi, t) = 0\\).</p>
        <p>The exact solution is \\(u(x, t) = e^{-t} \\sin(x)\\). But suppose we did not know this. We can bound \\(u\\):</p>
        <ul>
            <li><strong>Supersolution:</strong> \\(\\overline{u}(x, t) = \\sin(x)\\). Then \\(\\overline{u}_t - \\overline{u}_{xx} = 0 - (-\\sin(x)) = \\sin(x) \\geq 0\\) for \\(x \\in (0, \\pi)\\). Also \\(\\overline{u} \\geq u\\) on \\(\\Gamma_T\\) (equality at \\(t = 0\\), both zero on the sides). So \\(u \\leq \\sin(x)\\).</li>
            <li><strong>Subsolution:</strong> \\(\\underline{u}(x, t) = e^{-2t} \\sin(x)\\). Then \\(\\underline{u}_t - \\underline{u}_{xx} = -2e^{-2t}\\sin(x) + e^{-2t}\\sin(x) = -e^{-2t}\\sin(x) \\leq 0\\). On \\(\\Gamma_T\\): \\(\\underline{u}(x, 0) = \\sin(x) = u(x, 0)\\), and both are zero on the sides. So \\(u \\geq e^{-2t}\\sin(x)\\).</li>
        </ul>
        <p>Together: \\(e^{-2t}\\sin(x) \\leq u(x, t) \\leq \\sin(x)\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-comparison"></div>
`,
            visualizations: [
                {
                    id: 'viz-comparison',
                    title: 'Comparison Principle: Sub/Supersolution Sandwich',
                    description: 'The true solution (green) is always sandwiched between the subsolution (blue, below) and supersolution (red, above). Watch how the ordering is preserved as time evolves.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 60, originY: 320, scale: 55
                        });

                        var time = 0;
                        var L = Math.PI;

                        VizEngine.createButton(controls, 'Reset', function() {
                            time = 0;
                        });

                        // True solution: e^{-t} sin(x)
                        // Supersolution: sin(x)
                        // Subsolution: e^{-2t} sin(x)
                        function uTrue(x, t) { return Math.exp(-t) * Math.sin(x); }
                        function uSub(x, t) { return Math.exp(-2 * t) * Math.sin(x); }
                        function uSuper(x, t) { return Math.sin(x); }

                        function drawCurve(f, t, color, lw, dashed) {
                            var ctx = viz.ctx;
                            ctx.strokeStyle = color;
                            ctx.lineWidth = lw;
                            if (dashed) ctx.setLineDash([5, 4]);
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = L * i / 200;
                                var y = f(x, t);
                                var sp = viz.toScreen(x, y);
                                if (i === 0) ctx.moveTo(sp[0], sp[1]);
                                else ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.stroke();
                            if (dashed) ctx.setLineDash([]);
                        }

                        function draw(timestamp) {
                            time += 0.006;
                            if (time > 5) time = 0;

                            viz.clear();
                            var ctx = viz.ctx;

                            // Axes
                            viz.drawSegment(0, 0, L, 0, viz.colors.axis, 1);
                            viz.drawSegment(0, -0.1, 0, 1.2, viz.colors.axis, 1);

                            // Grid
                            for (var g = 0; g <= 1; g += 0.5) {
                                var sy = viz.toScreen(0, g)[1];
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(viz.toScreen(0, 0)[0], sy);
                                ctx.lineTo(viz.toScreen(L, 0)[0], sy);
                                ctx.stroke();
                            }

                            // Shade between sub and supersolution
                            ctx.fillStyle = viz.colors.teal + '15';
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = L * i / 200;
                                var sp = viz.toScreen(x, uSuper(x, time));
                                if (i === 0) ctx.moveTo(sp[0], sp[1]);
                                else ctx.lineTo(sp[0], sp[1]);
                            }
                            for (var i = 200; i >= 0; i--) {
                                var x = L * i / 200;
                                var sp = viz.toScreen(x, uSub(x, time));
                                ctx.lineTo(sp[0], sp[1]);
                            }
                            ctx.closePath();
                            ctx.fill();

                            // Supersolution (red, dashed)
                            drawCurve(uSuper, time, viz.colors.red, 2, true);

                            // Subsolution (blue, dashed)
                            drawCurve(uSub, time, viz.colors.blue, 2, true);

                            // True solution (green, solid)
                            drawCurve(uTrue, time, viz.colors.green, 3, false);

                            // Labels
                            viz.screenText('t = ' + time.toFixed(2), viz.width / 2, 20, viz.colors.white, 14);

                            // Legend
                            var legX = viz.width - 180;
                            var legY = 45;
                            ctx.setLineDash([5, 4]);
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(legX, legY); ctx.lineTo(legX + 20, legY); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('supersolution', legX + 80, legY, viz.colors.red, 11);

                            ctx.strokeStyle = viz.colors.green; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(legX, legY + 18); ctx.lineTo(legX + 20, legY + 18); ctx.stroke();
                            viz.screenText('true solution', legX + 80, legY + 18, viz.colors.green, 11);

                            ctx.setLineDash([5, 4]);
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(legX, legY + 36); ctx.lineTo(legX + 20, legY + 36); ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('subsolution', legX + 80, legY + 36, viz.colors.blue, 11);

                            // Axis labels
                            viz.drawText('0', -0.15, -0.15, viz.colors.text, 10);
                            viz.drawText('\u03C0', L, -0.15, viz.colors.text, 10);
                            viz.drawText('1', -0.2, 1, viz.colors.text, 10);

                            viz.screenText('e\u207B\u00B2\u1D57sin(x) \u2264 u(x,t) \u2264 sin(x)', viz.width / 2, viz.height - 20, viz.colors.teal, 12);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(u\\) solve \\(u_t = u_{xx} + 1\\) on \\((0, 1) \\times (0, T]\\) with \\(u = 0\\) on \\(\\Gamma_T\\). Show that \\(u(x, t) \\leq x(1-x)/2\\) for all \\(t\\).',
                    hint: 'Let \\(\\overline{u}(x) = x(1-x)/2\\). Verify \\(\\overline{u}_t - \\overline{u}_{xx} - 1 \\geq 0\\) and \\(\\overline{u} \\geq 0 = u\\) on \\(\\Gamma_T\\).',
                    solution: 'Let \\(\\overline{u}(x) = x(1-x)/2\\). Then \\(\\overline{u}_t = 0\\), \\(\\overline{u}_{xx} = -1\\). So the "heat operator" gives \\(\\overline{u}_t - \\overline{u}_{xx} = 1\\), meaning \\(\\overline{u}\\) is a supersolution of \\(v_t = v_{xx} + 1\\) (since the equation rearranges to \\(v_t - v_{xx} = 1\\) and \\(\\overline{u}_t - \\overline{u}_{xx} = 1\\), so \\(\\overline{u}\\) is an exact steady-state solution). On \\(\\Gamma_T\\): \\(\\overline{u}(0) = \\overline{u}(1) = 0 = u\\), and \\(\\overline{u}(x) \\geq 0 = u(x,0)\\). By comparison, \\(u \\leq \\overline{u} = x(1-x)/2\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge to the Wave Equation
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge: From Heat to Waves',
            content: `
<h2>Looking Ahead: From Parabolic to Hyperbolic</h2>

<div class="env-block intuition">
    <div class="env-title">Heat vs. Waves</div>
    <div class="env-body">
        <p>The maximum principle is a distinctly <em>parabolic</em> phenomenon. The heat equation smooths: maxima decay, irregularities are ironed out, and information propagates at infinite speed. The wave equation \\(u_{tt} = c^2 u_{xx}\\) is fundamentally different: it preserves oscillations, information travels at finite speed \\(c\\), and <strong>no maximum principle holds</strong>.</p>
    </div>
</div>

<p>Consider the contrasting behavior:</p>

<table style="width:100%; border-collapse:collapse; margin:20px 0;">
    <tr style="border-bottom:1px solid #30363d;">
        <th style="text-align:left; padding:8px; color:#8b949e;">Property</th>
        <th style="text-align:center; padding:8px; color:#58a6ff;">Heat (\\(u_t = k u_{xx}\\))</th>
        <th style="text-align:center; padding:8px; color:#f0883e;">Wave (\\(u_{tt} = c^2 u_{xx}\\))</th>
    </tr>
    <tr style="border-bottom:1px solid #1a1a40;">
        <td style="padding:8px; color:#c9d1d9;">Propagation speed</td>
        <td style="text-align:center; padding:8px;">Infinite</td>
        <td style="text-align:center; padding:8px;">Finite (speed \\(c\\))</td>
    </tr>
    <tr style="border-bottom:1px solid #1a1a40;">
        <td style="padding:8px; color:#c9d1d9;">Smoothing</td>
        <td style="text-align:center; padding:8px;">Yes (instant)</td>
        <td style="text-align:center; padding:8px;">No (preserves singularities)</td>
    </tr>
    <tr style="border-bottom:1px solid #1a1a40;">
        <td style="padding:8px; color:#c9d1d9;">Maximum principle</td>
        <td style="text-align:center; padding:8px;">Yes</td>
        <td style="text-align:center; padding:8px;">No</td>
    </tr>
    <tr style="border-bottom:1px solid #1a1a40;">
        <td style="padding:8px; color:#c9d1d9;">Time reversibility</td>
        <td style="text-align:center; padding:8px;">No (irreversible)</td>
        <td style="text-align:center; padding:8px;">Yes (reversible)</td>
    </tr>
    <tr style="border-bottom:1px solid #1a1a40;">
        <td style="padding:8px; color:#c9d1d9;">Energy</td>
        <td style="text-align:center; padding:8px;">Dissipated</td>
        <td style="text-align:center; padding:8px;">Conserved</td>
    </tr>
    <tr>
        <td style="padding:8px; color:#c9d1d9;">Uniqueness tool</td>
        <td style="text-align:center; padding:8px;">Maximum principle</td>
        <td style="text-align:center; padding:8px;">Energy methods (Ch 9)</td>
    </tr>
</table>

<h3>Why the Wave Equation Has No Maximum Principle</h3>

<p>Consider \\(u(x, t) = \\sin(x)\\cos(t)\\), which solves \\(u_{tt} = u_{xx}\\) on \\((0, \\pi) \\times (0, 2\\pi]\\) with zero boundary conditions. At \\(t = 0\\), the maximum is 1 at \\(x = \\pi/2\\). At \\(t = \\pi\\), \\(u(x, \\pi) = -\\sin(x)\\), so \\(u(\\pi/2, \\pi) = -1\\). The solution oscillates; the maximum at later times can be as large as the initial maximum (and the minimum as negative). Waves do not dissipate; they bounce.</p>

<h3>What Replaces the Maximum Principle?</h3>

<p>For the wave equation, the fundamental tool is <strong>energy conservation</strong>. Define the total energy</p>
\\[E(t) = \\frac{1}{2} \\int_0^L \\left[ u_t^2 + c^2 u_x^2 \\right] dx.\\]
<p>One can show \\(dE/dt = 0\\) when the boundary conditions are homogeneous. This energy identity replaces the maximum principle as the main tool for uniqueness and stability. We develop this in Chapter 9.</p>

<p>In Chapter 7, we begin with <strong>d'Alembert's formula</strong> for the wave equation on the real line, which reveals the wave equation's finite propagation speed and its fundamentally different character from heat diffusion.</p>

<div class="viz-placeholder" data-viz="viz-heat-max-tracking"></div>
`,
            visualizations: [
                {
                    id: 'viz-heat-max-tracking',
                    title: 'Tracking max(u) Over Time',
                    description: 'For the heat equation, max(u) is a monotonically decreasing function of time. This visualization tracks the maximum temperature over time, demonstrating the dissipative nature of heat diffusion. The maximum always decreases toward the steady state.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 0, originY: 0, scale: 1
                        });

                        var time = 0;
                        var maxHistory = [];
                        var k = 0.5;

                        VizEngine.createSlider(controls, 'Diffusivity k', 0.1, 2, k, 0.1, function(v) {
                            k = v;
                            time = 0;
                            maxHistory = [];
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            time = 0;
                            maxHistory = [];
                        });

                        var L = Math.PI;

                        // u(x,t) = sum of Fourier modes
                        function u(x, t) {
                            return Math.exp(-k * t) * Math.sin(x)
                                 + 0.5 * Math.exp(-4 * k * t) * Math.sin(2 * x)
                                 + 0.3 * Math.exp(-9 * k * t) * Math.sin(3 * x);
                        }

                        // Pixel regions
                        var leftX = 40, leftW = 240, leftH = 280, leftTop = 50;
                        var rightX = 310, rightW = 220, rightH = 280, rightTop = 50;
                        var bottomY = leftTop + leftH;

                        function draw(timestamp) {
                            time += 0.015;
                            if (time > 8) { time = 0; maxHistory = []; }

                            // Compute current max
                            var maxVal = -Infinity;
                            for (var i = 0; i <= 200; i++) {
                                var x = L * i / 200;
                                var y = u(x, time);
                                if (y > maxVal) maxVal = y;
                            }
                            maxHistory.push({ t: time, m: maxVal });
                            if (maxHistory.length > 600) maxHistory.shift();

                            viz.clear();
                            var ctx = viz.ctx;

                            // === LEFT PANEL: Solution profile ===
                            viz.screenText('Solution u(x, t)', leftX + leftW / 2, 25, viz.colors.white, 13);

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(leftX, leftTop, leftW, leftH);

                            // Draw solution
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = L * i / 200;
                                var y = u(x, time);
                                var px = leftX + (x / L) * leftW;
                                var py = bottomY - (y / 1.8) * leftH;
                                if (i === 0) ctx.moveTo(px, py);
                                else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Mark max on profile
                            var maxValX = 0;
                            var tempMax = -Infinity;
                            for (var i = 0; i <= 200; i++) {
                                var x = L * i / 200;
                                var y = u(x, time);
                                if (y > tempMax) { tempMax = y; maxValX = x; }
                            }
                            var mPx = leftX + (maxValX / L) * leftW;
                            var mPy = bottomY - (tempMax / 1.8) * leftH;
                            ctx.fillStyle = viz.colors.red;
                            ctx.beginPath();
                            ctx.arc(mPx, mPy, 5, 0, Math.PI * 2);
                            ctx.fill();

                            viz.screenText('t = ' + time.toFixed(2), leftX + leftW / 2, bottomY + 18, viz.colors.text, 11);
                            viz.screenText('x', leftX + leftW / 2, bottomY + 32, viz.colors.text, 10);

                            // === RIGHT PANEL: max(u) vs time ===
                            viz.screenText('max u(x,t) vs time', rightX + rightW / 2, 25, viz.colors.white, 13);

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(rightX, rightTop, rightW, rightH);

                            // Axes labels
                            viz.screenText('t', rightX + rightW / 2, bottomY + 18, viz.colors.text, 10);
                            viz.screenText('max u', rightX - 5, rightTop + rightH / 2, viz.colors.text, 10, 'center', 'middle');

                            // Draw max history
                            if (maxHistory.length > 1) {
                                var tMax = Math.max(maxHistory[maxHistory.length - 1].t, 1);
                                var mMax = 1.8;

                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var j = 0; j < maxHistory.length; j++) {
                                    var px = rightX + (maxHistory[j].t / tMax) * rightW;
                                    var py = bottomY - (maxHistory[j].m / mMax) * rightH;
                                    if (j === 0) ctx.moveTo(px, py);
                                    else ctx.lineTo(px, py);
                                }
                                ctx.stroke();

                                // Mark current point
                                var lastPt = maxHistory[maxHistory.length - 1];
                                var lPx = rightX + (lastPt.t / tMax) * rightW;
                                var lPy = bottomY - (lastPt.m / mMax) * rightH;
                                ctx.fillStyle = viz.colors.red;
                                ctx.beginPath();
                                ctx.arc(lPx, lPy, 4, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // Y axis ticks on right panel
                            for (var tick = 0; tick <= 1.5; tick += 0.5) {
                                var ty = bottomY - (tick / 1.8) * rightH;
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(rightX, ty);
                                ctx.lineTo(rightX + rightW, ty);
                                ctx.stroke();
                                viz.screenText(tick.toFixed(1), rightX - 2, ty, viz.colors.text, 9, 'right', 'middle');
                            }

                            // Footer message
                            viz.screenText('max(u) is monotonically decreasing: heat cannot create new maxima', viz.width / 2, viz.height - 12, viz.colors.green, 11);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that for the heat equation \\(u_t = k u_{xx}\\) on \\((0, L) \\times (0, \\infty)\\) with zero boundary conditions, the function \\(M(t) = \\max_{0 \\leq x \\leq L} u(x, t)\\) is non-increasing in \\(t\\).',
                    hint: 'Apply the maximum principle on the rectangle \\((0, L) \\times (0, t_2]\\) and compare with \\(\\max u(\\cdot, t_1)\\) for \\(t_1 < t_2\\).',
                    solution: 'Fix \\(t_1 < t_2\\). On the rectangle \\((0, L) \\times (t_1, t_2]\\), the parabolic boundary consists of \\(\\{t = t_1\\} \\cup \\{x = 0\\} \\cup \\{x = L\\}\\). The boundary conditions give \\(u = 0\\) on the sides. By the maximum principle, \\(\\max_{[0,L] \\times [t_1, t_2]} u = \\max_{\\Gamma} u \\leq \\max\\{M(t_1), 0\\}\\). Since \\(u \\geq 0\\) (by the minimum principle, given \\(u(x, 0) \\geq 0\\)), \\(M(t_2) \\leq M(t_1)\\).'
                },
                {
                    question: 'Why does the wave equation \\(u_{tt} = c^2 u_{xx}\\) fail to satisfy a maximum principle? Give a concrete counterexample on \\((0, \\pi) \\times (0, 2\\pi]\\).',
                    hint: 'Consider \\(u(x, t) = \\sin(x)\\cos(t)\\). Where is its maximum at \\(t = 0\\)? At \\(t = \\pi/2\\)?',
                    solution: 'Let \\(u(x, t) = \\sin(x)\\cos(t)\\), which solves \\(u_{tt} = u_{xx}\\) on \\((0, \\pi) \\times (0, 2\\pi]\\) with \\(u(0,t) = u(\\pi,t) = 0\\). At \\(t = 0\\): \\(\\max u = 1\\). The parabolic boundary analog has \\(\\max = 1\\). But at \\(t = 2\\pi\\), \\(u(\\pi/2, 2\\pi) = 1\\) again; the maximum does not decay. Moreover, \\(u\\) oscillates between \\(-1\\) and \\(1\\) at every half-period. The "interior" maximum equals the boundary maximum at all times, but crucially, the maximum is not forced to decay. This is fundamentally different from the parabolic case.'
                }
            ]
        }
    ]
});
