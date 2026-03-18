window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch18',
    number: 18,
    title: 'Variational Methods',
    subtitle: 'Solving PDEs by minimizing energy',
    sections: [
        // ================================================================
        // SECTION 1: Calculus of Variations Meets PDEs
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Calculus of Variations Meets PDEs',
            content: `
<h2>Calculus of Variations Meets PDEs</h2>

<div class="env-block intuition">
    <div class="env-title">The Big Idea</div>
    <div class="env-body">
        <p>Many physical systems seek configurations that minimize some quantity: a soap film minimizes surface area, a rubber band minimizes elastic energy, heat distribution minimizes a thermal functional. The calculus of variations turns the problem of solving a PDE into the problem of minimizing a functional, often an energy. This shift in perspective is not just elegant; it is the gateway to modern existence theory and numerical methods like finite elements.</p>
    </div>
</div>

<p>Throughout this course, we have solved PDEs by various techniques: separation of variables, Fourier transforms, Green's functions, energy estimates. Variational methods offer a fundamentally different philosophy: instead of attacking the equation directly, we reformulate it as an optimization problem.</p>

<h3>From Optimization to PDEs</h3>

<p>In ordinary calculus, finding the minimum of a function \\(f: \\mathbb{R} \\to \\mathbb{R}\\) requires solving \\(f'(x) = 0\\). The calculus of variations generalizes this: we seek to minimize a <strong>functional</strong></p>

\\[
J[u] = \\int_\\Omega L(x, u(x), \\nabla u(x)) \\, dx
\\]

<p>over some class of admissible functions \\(u\\). Here \\(L\\) is called the <strong>Lagrangian</strong>, and \\(J\\) maps functions to real numbers. The "derivative" of \\(J\\) at a minimizer \\(u\\) must vanish, and the condition \\(\\delta J[u] = 0\\) yields a PDE, the <strong>Euler-Lagrange equation</strong>.</p>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>The calculus of variations has a storied history. Johann Bernoulli posed the brachistochrone problem in 1696, challenging mathematicians to find the curve of fastest descent. Euler and Lagrange systematized the subject in the 18th century. Dirichlet proposed (around 1840) that Laplace's equation could be solved by minimizing the "Dirichlet energy." Weierstrass later showed that Dirichlet's argument had a gap, the resolution of which required half a century and led to Hilbert's direct method.</p>
    </div>
</div>

<h3>Why Variational Methods?</h3>

<p>There are several compelling reasons to adopt the variational viewpoint:</p>

<ol>
    <li><strong>Existence theory.</strong> The direct method of the calculus of variations provides a systematic approach to proving that solutions exist, even when classical methods fail.</li>
    <li><strong>Natural boundary conditions.</strong> The minimization problem automatically enforces certain boundary conditions (called natural or Neumann conditions) without imposing them explicitly.</li>
    <li><strong>Approximation.</strong> The Ritz method and its descendant, the finite element method, approximate the minimizer by restricting to finite-dimensional subspaces. This is the foundation of modern computational PDE.</li>
    <li><strong>Symmetry and structure.</strong> Variational problems reveal the energy landscape of a PDE, connecting to physics (Hamilton's principle, least action) and geometry (minimal surfaces, geodesics).</li>
</ol>

<h3>The Brachistochrone: A Founding Problem</h3>

<p>Johann Bernoulli's brachistochrone problem asks: among all smooth curves connecting two points \\(A\\) and \\(B\\) in a vertical plane, which one allows a bead sliding under gravity (with no friction) to travel from \\(A\\) to \\(B\\) in the shortest time?</p>

<p>Using conservation of energy, the speed at height \\(y\\) below the starting point is \\(v = \\sqrt{2gy}\\). The travel time along a curve \\(y = y(x)\\) is</p>

\\[
T[y] = \\int_0^{x_1} \\frac{\\sqrt{1 + (y')^2}}{\\sqrt{2gy}} \\, dx.
\\]

<p>This is a functional of exactly the form \\(J[y] = \\int L(x, y, y') \\, dx\\). The minimizer turns out to be a <strong>cycloid</strong>, the curve traced by a point on a rolling circle. The Euler-Lagrange equation for this functional yields a second-order ODE whose solution is parametrically given by</p>

\\[
x(\\theta) = R(\\theta - \\sin\\theta), \\qquad y(\\theta) = R(1 - \\cos\\theta).
\\]

<div class="viz-placeholder" data-viz="viz-brachistochrone"></div>
`,
            visualizations: [
                {
                    id: 'viz-brachistochrone',
                    title: 'The Brachistochrone Problem',
                    description: 'Compare the time a bead takes to slide down different curves: a straight line, a parabola, and the optimal cycloid. Watch the bead race in real time.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 60, originY: 40, scale: 1
                        });

                        var animTime = 0;
                        var running = false;
                        var speeds = [0.7, 0.85, 1.0]; // relative speeds (straight < parabola < cycloid... wait, cycloid is fastest)
                        var g = 9.8;
                        var W = 440;
                        var H = 300;
                        var x0 = 60, y0 = 60;
                        var x1 = 500, y1 = 340;

                        // Cycloid parameters: find R so cycloid goes from (0,0) to (x1-x0, y1-y0)
                        var dx = x1 - x0, dy = y1 - y0;
                        // Parametric: x = R(t - sin t), y = R(1 - cos t)
                        // We need to find R and theta_end
                        var thetaEnd = 2.412; // good approx for aspect ratio ~1.5
                        var Rcyc = dx / (thetaEnd - Math.sin(thetaEnd));

                        function cycloidXY(t) {
                            return [
                                x0 + Rcyc * (t - Math.sin(t)),
                                y0 + Rcyc * (1 - Math.cos(t))
                            ];
                        }

                        function straightXY(frac) {
                            return [x0 + frac * dx, y0 + frac * dy];
                        }

                        function parabolaXY(frac) {
                            var px = x0 + frac * dx;
                            var py = y0 + frac * frac * dy;
                            return [px, py];
                        }

                        // Compute arc-length parametrized travel time for each curve
                        // For animation, we'll simulate beads with gravity along each curve
                        function computeBeadPositions(time) {
                            var results = [];

                            // Straight line: parametric distance s, slope angle alpha
                            var totalLen = Math.sqrt(dx * dx + dy * dy);
                            var sinAlpha = dy / totalLen;
                            var accel = g * sinAlpha;
                            var sStr = 0.5 * accel * time * time;
                            var fracStr = Math.min(sStr / totalLen, 1.0);
                            results.push(straightXY(fracStr));

                            // Parabola: y = (dy/dx^2)*x^2, approximate with discrete steps
                            var nSteps = 200;
                            var arcLen = 0;
                            var arcLens = [0];
                            var heights = [0];
                            for (var i = 1; i <= nSteps; i++) {
                                var f1 = (i - 1) / nSteps, f2 = i / nSteps;
                                var p1 = parabolaXY(f1), p2 = parabolaXY(f2);
                                var segLen = Math.sqrt((p2[0] - p1[0]) * (p2[0] - p1[0]) + (p2[1] - p1[1]) * (p2[1] - p1[1]));
                                arcLen += segLen;
                                arcLens.push(arcLen);
                                heights.push(p2[1] - y0);
                            }
                            // Simulate bead along parabola
                            var sPar = 0;
                            var vPar = 0;
                            var dt = 0.001;
                            for (var t2 = 0; t2 < time; t2 += dt) {
                                // Find current index
                                var idx = 0;
                                for (var k = 0; k < arcLens.length - 1; k++) {
                                    if (arcLens[k + 1] >= sPar) { idx = k; break; }
                                    if (k === arcLens.length - 2) idx = k;
                                }
                                var hCur = heights[idx];
                                var hNext = heights[Math.min(idx + 1, nSteps)];
                                var dsArc = arcLens[Math.min(idx + 1, nSteps)] - arcLens[idx];
                                var sinA = dsArc > 0.01 ? (hNext - hCur) / dsArc : 0;
                                vPar += g * sinA * dt;
                                if (vPar < 0) vPar = 0;
                                sPar += vPar * dt;
                                if (sPar >= arcLen) { sPar = arcLen; break; }
                            }
                            var fracPar = sPar / arcLen;
                            results.push(parabolaXY(Math.min(fracPar, 1.0)));

                            // Cycloid: use energy conservation, v = sqrt(2g*y_drop)
                            var sCyc = 0;
                            var cycloidArc = 0;
                            var cycloidArcs = [0];
                            var cycloidPts = [cycloidXY(0)];
                            var nCyc = 200;
                            for (var ci = 1; ci <= nCyc; ci++) {
                                var tt1 = (ci - 1) / nCyc * thetaEnd;
                                var tt2 = ci / nCyc * thetaEnd;
                                var cp1 = cycloidXY(tt1), cp2 = cycloidXY(tt2);
                                var segL = Math.sqrt((cp2[0] - cp1[0]) * (cp2[0] - cp1[0]) + (cp2[1] - cp1[1]) * (cp2[1] - cp1[1]));
                                cycloidArc += segL;
                                cycloidArcs.push(cycloidArc);
                                cycloidPts.push(cp2);
                            }
                            // Simulate bead along cycloid
                            var sCycBead = 0;
                            var vCyc = 0;
                            for (var t3 = 0; t3 < time; t3 += dt) {
                                var cidx = 0;
                                for (var ck = 0; ck < cycloidArcs.length - 1; ck++) {
                                    if (cycloidArcs[ck + 1] >= sCycBead) { cidx = ck; break; }
                                    if (ck === cycloidArcs.length - 2) cidx = ck;
                                }
                                var cy1 = cycloidPts[cidx][1] - y0;
                                var cy2 = cycloidPts[Math.min(cidx + 1, nCyc)][1] - y0;
                                var dsC = cycloidArcs[Math.min(cidx + 1, nCyc)] - cycloidArcs[cidx];
                                var sinC = dsC > 0.01 ? (cy2 - cy1) / dsC : 0;
                                vCyc += g * sinC * dt;
                                if (vCyc < 0) vCyc = 0;
                                sCycBead += vCyc * dt;
                                if (sCycBead >= cycloidArc) { sCycBead = cycloidArc; break; }
                            }
                            var fracCyc = sCycBead / cycloidArc;
                            // Interpolate position on cycloid
                            var targetArc = fracCyc * cycloidArc;
                            var cpi = 0;
                            for (var cm = 0; cm < cycloidArcs.length - 1; cm++) {
                                if (cycloidArcs[cm + 1] >= targetArc) { cpi = cm; break; }
                                if (cm === cycloidArcs.length - 2) cpi = cm;
                            }
                            var localFrac = (cycloidArcs[cpi + 1] - cycloidArcs[cpi]) > 0.01 ?
                                (targetArc - cycloidArcs[cpi]) / (cycloidArcs[cpi + 1] - cycloidArcs[cpi]) : 0;
                            var cx = cycloidPts[cpi][0] + localFrac * (cycloidPts[Math.min(cpi + 1, nCyc)][0] - cycloidPts[cpi][0]);
                            var cy = cycloidPts[cpi][1] + localFrac * (cycloidPts[Math.min(cpi + 1, nCyc)][1] - cycloidPts[cpi][1]);
                            results.push([cx, cy]);

                            return results;
                        }

                        function draw(t) {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Brachistochrone: Which Path Is Fastest?', viz.width / 2, 22, viz.colors.white, 15);

                            // Draw endpoints
                            ctx.fillStyle = viz.colors.white;
                            ctx.beginPath(); ctx.arc(x0, y0, 6, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = viz.colors.white;
                            ctx.beginPath(); ctx.arc(x1, y1, 6, 0, Math.PI * 2); ctx.fill();
                            viz.screenText('A', x0 - 14, y0, viz.colors.white, 12);
                            viz.screenText('B', x1 + 14, y1, viz.colors.white, 12);

                            // Draw straight line
                            ctx.strokeStyle = viz.colors.red + '88';
                            ctx.lineWidth = 2;
                            ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();

                            // Draw parabola
                            ctx.strokeStyle = viz.colors.orange + '88';
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 100; i++) {
                                var f = i / 100;
                                var p = parabolaXY(f);
                                i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]);
                            }
                            ctx.stroke();

                            // Draw cycloid
                            ctx.strokeStyle = viz.colors.teal + '88';
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var j = 0; j <= 100; j++) {
                                var tt = j / 100 * thetaEnd;
                                var cp = cycloidXY(tt);
                                j === 0 ? ctx.moveTo(cp[0], cp[1]) : ctx.lineTo(cp[0], cp[1]);
                            }
                            ctx.stroke();

                            // Draw beads
                            if (running) {
                                var beads = computeBeadPositions(animTime);

                                ctx.fillStyle = viz.colors.red;
                                ctx.beginPath(); ctx.arc(beads[0][0], beads[0][1], 7, 0, Math.PI * 2); ctx.fill();

                                ctx.fillStyle = viz.colors.orange;
                                ctx.beginPath(); ctx.arc(beads[1][0], beads[1][1], 7, 0, Math.PI * 2); ctx.fill();

                                ctx.fillStyle = viz.colors.teal;
                                ctx.beginPath(); ctx.arc(beads[2][0], beads[2][1], 7, 0, Math.PI * 2); ctx.fill();
                            }

                            // Legend
                            var ly = viz.height - 36;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left';

                            ctx.fillStyle = viz.colors.red;
                            ctx.fillRect(20, ly, 12, 12);
                            ctx.fillText('Straight line', 36, ly + 10);

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(150, ly, 12, 12);
                            ctx.fillText('Parabola', 166, ly + 10);

                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillRect(270, ly, 12, 12);
                            ctx.fillText('Cycloid (optimal)', 286, ly + 10);

                            if (running) {
                                viz.screenText('t = ' + animTime.toFixed(2) + 's', viz.width - 60, 22, viz.colors.yellow, 12);
                            }
                        }

                        draw(0);

                        VizEngine.createButton(controls, 'Race!', function() {
                            animTime = 0;
                            running = true;
                            viz.stopAnimation();
                            viz.animate(function(ts) {
                                animTime += 0.025;
                                if (animTime > 4.0) {
                                    animTime = 4.0;
                                    viz.stopAnimation();
                                }
                                draw(animTime);
                            });
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            running = false;
                            animTime = 0;
                            viz.stopAnimation();
                            draw(0);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider the functional \\(J[y] = \\int_0^1 (y\')^2 \\, dx\\) with \\(y(0) = 0\\) and \\(y(1) = 1\\). Without computing the Euler-Lagrange equation, use a physical argument to guess what the minimizer must be.',
                    hint: 'The integrand penalizes large slopes. What function connects (0,0) to (1,1) with the "least bending"?',
                    solution: 'The minimizer is \\(y(x) = x\\), the straight line. Since the functional penalizes \\((y\')^2\\), the minimizer wants \\(y\'\\) to be as small and uniform as possible. A constant slope \\(y\' = 1\\) achieves \\(J = 1\\), and any deviation increases the integral by Jensen\'s inequality: \\(\\int_0^1 (y\')^2 \\, dx \\ge \\left(\\int_0^1 y\' \\, dx\\right)^2 = 1\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 2: The Euler-Lagrange Equation
        // ================================================================
        {
            id: 'sec-euler-lagrange',
            title: 'The Euler-Lagrange Equation',
            content: `
<h2>The Euler-Lagrange Equation</h2>

<div class="env-block intuition">
    <div class="env-title">The Core Idea</div>
    <div class="env-body">
        <p>If \\(u\\) minimizes a functional \\(J\\), then any small perturbation \\(u + \\varepsilon v\\) must increase \\(J\\). This means the "directional derivative" of \\(J\\) at \\(u\\) in every direction \\(v\\) must vanish. Working out what this means explicitly produces a PDE that \\(u\\) must satisfy.</p>
    </div>
</div>

<h3>Setting Up the Variation</h3>

<p>Consider the functional</p>

\\[
J[u] = \\int_a^b L(x, u(x), u'(x)) \\, dx,
\\]

<p>where \\(L(x, z, p)\\) is a smooth function of three variables, and we seek \\(u \\in C^2([a,b])\\) with fixed boundary values \\(u(a) = \\alpha\\), \\(u(b) = \\beta\\).</p>

<p>Let \\(v \\in C^2([a,b])\\) with \\(v(a) = v(b) = 0\\) (so that \\(u + \\varepsilon v\\) still satisfies the boundary conditions). Define</p>

\\[
\\phi(\\varepsilon) = J[u + \\varepsilon v] = \\int_a^b L(x, u + \\varepsilon v, u' + \\varepsilon v') \\, dx.
\\]

<p>If \\(u\\) is a minimizer, then \\(\\phi\\) has a minimum at \\(\\varepsilon = 0\\), so \\(\\phi'(0) = 0\\). Differentiating under the integral:</p>

\\[
0 = \\phi'(0) = \\int_a^b \\left[ L_z(x, u, u') \\, v + L_p(x, u, u') \\, v' \\right] dx.
\\]

<p>Integrating the second term by parts (using \\(v(a) = v(b) = 0\\)):</p>

\\[
0 = \\int_a^b \\left[ L_z(x, u, u') - \\frac{d}{dx} L_p(x, u, u') \\right] v \\, dx.
\\]

<p>Since this holds for <em>all</em> test functions \\(v\\), the fundamental lemma of the calculus of variations gives:</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 18.1 (Euler-Lagrange Equation)</div>
    <div class="env-body">
        <p>If \\(u \\in C^2([a,b])\\) minimizes \\(J[u] = \\int_a^b L(x, u, u') \\, dx\\) subject to \\(u(a) = \\alpha\\), \\(u(b) = \\beta\\), and if \\(L\\) is \\(C^2\\), then \\(u\\) satisfies</p>
        \\[L_z(x, u, u') - \\frac{d}{dx} L_p(x, u, u') = 0 \\quad \\text{on } (a,b),\\]
        <p>where \\(L_z = \\partial L / \\partial z\\) and \\(L_p = \\partial L / \\partial p\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Shortest Path</div>
    <div class="env-body">
        <p>The arc length functional is \\(J[y] = \\int_a^b \\sqrt{1 + (y')^2} \\, dx\\). Here \\(L(x,z,p) = \\sqrt{1+p^2}\\), so \\(L_z = 0\\) and \\(L_p = p/\\sqrt{1+p^2}\\). The Euler-Lagrange equation is</p>
        \\[\\frac{d}{dx} \\frac{y'}{\\sqrt{1+(y')^2}} = 0,\\]
        <p>which means \\(y'/\\sqrt{1+(y')^2}\\) is constant, so \\(y' = \\text{const}\\). The minimizer is a straight line, as expected.</p>
    </div>
</div>

<h3>The Multi-Dimensional Case</h3>

<p>For a function \\(u: \\Omega \\subset \\mathbb{R}^n \\to \\mathbb{R}\\) and the functional</p>

\\[
J[u] = \\int_\\Omega L(x, u, \\nabla u) \\, dx,
\\]

<p>the same argument (with integration by parts replaced by the divergence theorem) yields the <strong>multi-dimensional Euler-Lagrange equation</strong>:</p>

\\[
L_z(x, u, \\nabla u) - \\sum_{i=1}^n \\frac{\\partial}{\\partial x_i} L_{p_i}(x, u, \\nabla u) = 0,
\\]

<p>which we write compactly as \\(L_z - \\text{div}(\\nabla_p L) = 0\\).</p>

<div class="viz-placeholder" data-viz="viz-euler-lagrange-derivation"></div>
`,
            visualizations: [
                {
                    id: 'viz-euler-lagrange-derivation',
                    title: 'Deriving the Euler-Lagrange Equation',
                    description: 'See how adding a variation epsilon*v to u changes the energy functional. The derivative at epsilon=0 must vanish at the minimizer.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 60, originY: 340, scale: 60
                        });

                        var epsilon = 0;
                        // Minimizer: y = x on [0, 1] (for J = int (y')^2 dx, y(0)=0, y(1)=1)
                        // Variation: v(x) = sin(pi*x) (vanishes at endpoints)

                        VizEngine.createSlider(controls, '\u03b5', -1.5, 1.5, 0, 0.05, function(v) {
                            epsilon = v;
                            draw();
                        });

                        function uMin(x) { return x; }
                        function v(x) { return Math.sin(Math.PI * x); }
                        function uPerturbed(x) { return uMin(x) + epsilon * v(x); }

                        function computeEnergy(eps) {
                            // J = int_0^1 (u')^2 dx where u = x + eps*sin(pi*x)
                            // u' = 1 + eps*pi*cos(pi*x)
                            var n = 200;
                            var sum = 0;
                            var ddx = 1.0 / n;
                            for (var i = 0; i < n; i++) {
                                var x = (i + 0.5) * ddx;
                                var up = 1 + eps * Math.PI * Math.cos(Math.PI * x);
                                sum += up * up * ddx;
                            }
                            return sum;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Custom coordinate system for this viz
                            var plotLeft = 60, plotRight = 300, plotBot = 340, plotTop = 60;
                            var energyLeft = 340, energyRight = 530, energyBot = 340, energyTop = 60;

                            // Left panel: the functions
                            viz.screenText('u(x) = x + \u03b5 sin(\u03c0x)', (plotLeft + plotRight) / 2, 30, viz.colors.white, 13);

                            // Axes for left panel
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBot); ctx.lineTo(plotRight, plotBot); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(plotLeft, plotBot); ctx.lineTo(plotLeft, plotTop); ctx.stroke();
                            viz.screenText('0', plotLeft - 8, plotBot + 12, viz.colors.text, 10);
                            viz.screenText('1', plotRight, plotBot + 12, viz.colors.text, 10);
                            viz.screenText('1', plotLeft - 12, plotTop + (plotBot - plotTop) * 0, viz.colors.text, 10, 'right');

                            var pw = plotRight - plotLeft;
                            var ph = plotBot - plotTop;

                            // Draw minimizer u = x
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotBot);
                            ctx.lineTo(plotRight, plotBot - ph);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw variation v = sin(pi*x) (faded)
                            if (Math.abs(epsilon) > 0.01) {
                                ctx.strokeStyle = viz.colors.purple + '66';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                for (var i = 0; i <= 100; i++) {
                                    var x = i / 100;
                                    var yv = epsilon * v(x);
                                    var px = plotLeft + x * pw;
                                    var py = plotBot - yv * ph * 0.3;
                                    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                                }
                                ctx.stroke();
                            }

                            // Draw perturbed u + eps*v
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var j = 0; j <= 100; j++) {
                                var xx = j / 100;
                                var yy = uPerturbed(xx);
                                var ppx = plotLeft + xx * pw;
                                var ppy = plotBot - yy * ph;
                                j === 0 ? ctx.moveTo(ppx, ppy) : ctx.lineTo(ppx, ppy);
                            }
                            ctx.stroke();

                            // Right panel: Energy as function of epsilon
                            viz.screenText('J[\u03b5] = \u222b(u\')' + '\u00b2dx', (energyLeft + energyRight) / 2, 30, viz.colors.white, 13);

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(energyLeft, energyBot); ctx.lineTo(energyRight, energyBot); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo((energyLeft + energyRight) / 2, energyBot); ctx.lineTo((energyLeft + energyRight) / 2, energyTop); ctx.stroke();
                            viz.screenText('\u03b5', energyRight + 8, energyBot, viz.colors.text, 10);

                            var ew = energyRight - energyLeft;
                            var eh = energyBot - energyTop;
                            var epsRange = 2.0;

                            // Plot J(eps)
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var maxJ = 0;
                            for (var k = 0; k <= 100; k++) {
                                var ep = -epsRange + 2 * epsRange * k / 100;
                                var je = computeEnergy(ep);
                                if (je > maxJ) maxJ = je;
                            }
                            for (var m = 0; m <= 100; m++) {
                                var epm = -epsRange + 2 * epsRange * m / 100;
                                var jem = computeEnergy(epm);
                                var ex = energyLeft + (epm + epsRange) / (2 * epsRange) * ew;
                                var ey = energyBot - (jem / (maxJ * 1.1)) * eh;
                                m === 0 ? ctx.moveTo(ex, ey) : ctx.lineTo(ex, ey);
                            }
                            ctx.stroke();

                            // Current point
                            var curJ = computeEnergy(epsilon);
                            var curX = energyLeft + (epsilon + epsRange) / (2 * epsRange) * ew;
                            var curY = energyBot - (curJ / (maxJ * 1.1)) * eh;
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.beginPath(); ctx.arc(curX, curY, 6, 0, Math.PI * 2); ctx.fill();

                            // Min marker at eps=0
                            var minJ = computeEnergy(0);
                            var minX = energyLeft + epsRange / (2 * epsRange) * ew;
                            var minY = energyBot - (minJ / (maxJ * 1.1)) * eh;
                            ctx.fillStyle = viz.colors.green + '88';
                            ctx.beginPath(); ctx.arc(minX, minY, 4, 0, Math.PI * 2); ctx.fill();
                            viz.screenText('min', minX, minY - 12, viz.colors.green, 10);

                            // Labels
                            viz.screenText('J = ' + curJ.toFixed(3), (energyLeft + energyRight) / 2, energyBot + 18, viz.colors.yellow, 11);
                            viz.screenText('\u03b5 = ' + epsilon.toFixed(2), (plotLeft + plotRight) / 2, plotBot + 18, viz.colors.teal, 11);

                            // Legend
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(plotLeft, plotTop - 20, 10, 10);
                            ctx.fillText('Minimizer u=x', plotLeft + 14, plotTop - 12);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillRect(plotLeft + 120, plotTop - 20, 10, 10);
                            ctx.fillText('u+\u03b5v', plotLeft + 134, plotTop - 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Derive the Euler-Lagrange equation for \\(J[y] = \\int_0^1 \\left[ (y\')^2 + y^2 \\right] dx\\) with \\(y(0) = 0\\), \\(y(1) = 1\\). What ODE does the minimizer satisfy?',
                    hint: 'Here \\(L(x,z,p) = p^2 + z^2\\). Compute \\(L_z\\) and \\(L_p\\), then apply the Euler-Lagrange equation.',
                    solution: 'We have \\(L_z = 2z\\) and \\(L_p = 2p\\), so \\(d/dx(L_p) = 2y\'\'\\). The Euler-Lagrange equation is \\(2y - 2y\'\' = 0\\), i.e., \\(y\'\' - y = 0\\). The general solution is \\(y = A e^x + B e^{-x}\\). Applying \\(y(0)=0\\) gives \\(A+B=0\\); \\(y(1)=1\\) gives \\(A(e-e^{-1})=1\\), so \\(A = 1/(2\\sinh 1)\\). Thus \\(y = \\sinh(x)/\\sinh(1)\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Dirichlet's Principle
        // ================================================================
        {
            id: 'sec-dirichlet',
            title: "Dirichlet's Principle",
            content: `
<h2>Dirichlet's Principle</h2>

<div class="env-block intuition">
    <div class="env-title">Energy and Harmony</div>
    <div class="env-body">
        <p>Imagine stretching a rubber membrane over a wire frame (the boundary). The membrane settles into the shape that minimizes its elastic (potential) energy. That shape turns out to solve Laplace's equation. This is Dirichlet's principle: harmonic functions minimize the Dirichlet energy.</p>
    </div>
</div>

<h3>The Dirichlet Energy</h3>

<p>For a bounded domain \\(\\Omega \\subset \\mathbb{R}^n\\) with smooth boundary, define the <strong>Dirichlet energy</strong></p>

\\[
D[u] = \\frac{1}{2} \\int_\\Omega |\\nabla u|^2 \\, dx.
\\]

<p>The admissible class is \\(\\mathcal{A} = \\{u \\in C^2(\\bar\\Omega) : u = g \\text{ on } \\partial\\Omega\\}\\) for some given boundary data \\(g\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 18.2 (Dirichlet's Principle)</div>
    <div class="env-body">
        <p>Among all functions \\(u \\in \\mathcal{A}\\), the Dirichlet energy \\(D[u]\\) is minimized if and only if \\(u\\) solves Laplace's equation \\(\\Delta u = 0\\) in \\(\\Omega\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p>The Lagrangian is \\(L(x, z, p) = \\frac{1}{2}|p|^2\\). Since \\(L_z = 0\\) and \\(L_{p_i} = p_i\\), the Euler-Lagrange equation gives</p>
        \\[0 = -\\sum_{i=1}^n \\frac{\\partial}{\\partial x_i} p_i = -\\text{div}(\\nabla u) = -\\Delta u.\\]
        <p>Conversely, if \\(\\Delta u = 0\\) and \\(w \\in \\mathcal{A}\\), write \\(w = u + v\\) where \\(v = 0\\) on \\(\\partial\\Omega\\). Then</p>
        \\[D[w] = D[u] + \\int_\\Omega \\nabla u \\cdot \\nabla v \\, dx + D[v].\\]
        <p>By the divergence theorem and \\(\\Delta u = 0\\), the cross term vanishes: \\(\\int \\nabla u \\cdot \\nabla v = -\\int (\\Delta u) v + \\int_{\\partial\\Omega} v \\, \\partial_\\nu u = 0\\). So \\(D[w] = D[u] + D[v] \\ge D[u]\\).</p>
    </div>
</div>

<h3>The Poisson Equation</h3>

<p>More generally, consider the functional</p>

\\[
J[u] = \\frac{1}{2} \\int_\\Omega |\\nabla u|^2 \\, dx - \\int_\\Omega f \\, u \\, dx,
\\]

<p>where \\(f\\) is a given source term. The Euler-Lagrange equation is \\(-\\Delta u = f\\), which is Poisson's equation. The source term \\(f\\) acts as an external "force" that tilts the energy landscape.</p>

<div class="env-block example">
    <div class="env-title">Example: One Dimension</div>
    <div class="env-body">
        <p>In 1D on \\([0,1]\\) with \\(u(0) = 0\\), \\(u(1) = 0\\), the Dirichlet energy is \\(D[u] = \\frac{1}{2}\\int_0^1 (u')^2 dx\\). Candidate functions include \\(u_a(x) = a \\sin(\\pi x)\\), for which</p>
        \\[D[u_a] = \\frac{a^2}{2} \\int_0^1 \\pi^2 \\cos^2(\\pi x) \\, dx = \\frac{a^2 \\pi^2}{4}.\\]
        <p>This is minimized at \\(a = 0\\), giving \\(u \\equiv 0\\). Indeed, the only harmonic function on \\([0,1]\\) with zero boundary values is identically zero. With a source term \\(f\\), the minimizer becomes nontrivial.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-dirichlet-energy"></div>
`,
            visualizations: [
                {
                    id: 'viz-dirichlet-energy',
                    title: 'Dirichlet Energy Minimization',
                    description: 'Adjust the "amplitude" parameter to explore candidate functions u(x) = x(1-x)*a*sin(pi*x) + x on [0,1] with u(0)=0, u(1)=1. Watch how the Dirichlet energy changes. The minimizer of D[u] solves -u\'\'=0, i.e., u=x.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 70, originY: 300, scale: 220
                        });

                        var amp = 0;

                        VizEngine.createSlider(controls, 'Amplitude a', -2, 2, 0, 0.05, function(v) {
                            amp = v;
                            draw();
                        });

                        function candidate(x) {
                            return x + amp * Math.sin(Math.PI * x);
                        }
                        function candidateDeriv(x) {
                            return 1 + amp * Math.PI * Math.cos(Math.PI * x);
                        }
                        function dirichletEnergy(a) {
                            // D = (1/2) int_0^1 (1 + a*pi*cos(pi*x))^2 dx
                            // = (1/2)(1 + a^2 * pi^2 / 2) by orthogonality
                            return 0.5 * (1 + a * a * Math.PI * Math.PI / 2);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Dirichlet Energy: D[u] = (1/2)\u222b|u\'|\u00b2 dx', viz.width / 2, 20, viz.colors.white, 14);

                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            // Draw the minimizer u = x (dashed)
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([6, 4]);
                            viz.drawFunction(function(x) { return x; }, 0, 1, viz.colors.blue, 1.5);
                            ctx.setLineDash([]);

                            // Draw the candidate
                            viz.drawFunction(candidate, 0, 1, viz.colors.teal, 2.5);

                            // Shade |u'|^2 as a filled area below
                            var nSteps = 100;
                            ctx.fillStyle = viz.colors.orange + '33';
                            ctx.beginPath();
                            for (var i = 0; i <= nSteps; i++) {
                                var x = i / nSteps;
                                var val = 0.5 * candidateDeriv(x) * candidateDeriv(x);
                                var sx = viz.originX + x * viz.scale;
                                var sy = viz.originY - val * viz.scale * 0.3;
                                if (i === 0) ctx.moveTo(sx, viz.originY);
                                ctx.lineTo(sx, sy);
                            }
                            ctx.lineTo(viz.originX + viz.scale, viz.originY);
                            ctx.closePath();
                            ctx.fill();

                            // Labels
                            var D = dirichletEnergy(amp);
                            viz.screenText('D[u] = ' + D.toFixed(3), viz.width / 2, viz.height - 50, viz.colors.orange, 14);
                            viz.screenText('D_min = ' + dirichletEnergy(0).toFixed(3) + ' (at a=0, u=x)', viz.width / 2, viz.height - 30, viz.colors.green, 11);

                            // Legend
                            ctx.font = '10px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(viz.width - 180, 50, 10, 10);
                            ctx.fillText('Minimizer u=x', viz.width - 166, 58);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillRect(viz.width - 180, 66, 10, 10);
                            ctx.fillText('Candidate u=x+a sin(\u03c0x)', viz.width - 166, 74);

                            // Axis labels
                            viz.screenText('x', viz.originX + viz.scale + 15, viz.originY + 4, viz.colors.text, 11);
                            viz.screenText('u', viz.originX - 4, viz.originY - viz.scale - 10, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(\\Omega = (0,1)\\) and \\(f(x) = 1\\). Find the minimizer of \\(J[u] = \\frac{1}{2}\\int_0^1 (u\')^2 dx - \\int_0^1 u \\, dx\\) with \\(u(0) = u(1) = 0\\).',
                    hint: 'The Euler-Lagrange equation is \\(-u\'\' = 1\\). Solve this ODE with the given boundary conditions.',
                    solution: 'The ODE is \\(-u\'\' = 1\\), so \\(u\'\' = -1\\). Integrating: \\(u\' = -x + C_1\\), \\(u = -x^2/2 + C_1 x + C_2\\). From \\(u(0) = 0\\): \\(C_2 = 0\\). From \\(u(1) = 0\\): \\(-1/2 + C_1 = 0\\), so \\(C_1 = 1/2\\). The minimizer is \\(u(x) = \\frac{1}{2}x(1-x)\\).'
                },
                {
                    question: 'Show that the minimizer of the Dirichlet energy on a ball in \\(\\mathbb{R}^n\\) with boundary data \\(g\\) is unique.',
                    hint: 'Suppose \\(u_1\\) and \\(u_2\\) are both minimizers. What can you say about \\(D[u_1 - u_2]\\)?',
                    solution: 'If \\(u_1, u_2\\) both minimize \\(D\\) and agree on \\(\\partial\\Omega\\), set \\(w = u_1 - u_2\\) with \\(w = 0\\) on \\(\\partial\\Omega\\). From the proof of Dirichlet\'s principle, \\(D[u_2] = D[u_1 + w] = D[u_1] + D[w]\\) (the cross term vanishes since \\(\\Delta u_1 = 0\\)). Since both are minimizers, \\(D[u_1] = D[u_2]\\), so \\(D[w] = 0\\), meaning \\(\\int |\\nabla w|^2 = 0\\). Hence \\(\\nabla w = 0\\) a.e., so \\(w\\) is constant. Since \\(w = 0\\) on the boundary, \\(w \\equiv 0\\) and \\(u_1 = u_2\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: The Direct Method
        // ================================================================
        {
            id: 'sec-existence',
            title: 'The Direct Method',
            content: `
<h2>The Direct Method of the Calculus of Variations</h2>

<div class="env-block intuition">
    <div class="env-title">Weierstrass's Objection</div>
    <div class="env-body">
        <p>Dirichlet assumed that the infimum of the energy is attained, but Weierstrass gave a famous counterexample: the functional \\(J[u] = \\int_{-1}^1 (xu')^2 dx\\) with \\(u(-1)=-1\\), \\(u(1)=1\\) has infimum 0, but no smooth function achieves it (the "minimizer" would be the discontinuous sign function). The direct method, developed by Tonelli and Hilbert, provides conditions under which the infimum is actually attained.</p>
    </div>
</div>

<h3>The Three Ingredients</h3>

<p>The direct method follows a three-step recipe, analogous to the Bolzano-Weierstrass theorem for sequences of real numbers:</p>

<div class="env-block definition">
    <div class="env-title">The Direct Method</div>
    <div class="env-body">
        <p><strong>Step 1: Boundedness.</strong> Show that \\(J\\) is bounded below on the admissible class, so that \\(m = \\inf J[u]\\) is finite.</p>
        <p><strong>Step 2: Compactness.</strong> Take a minimizing sequence \\(\\{u_k\\}\\) with \\(J[u_k] \\to m\\). Extract a convergent subsequence \\(u_{k_j} \\rightharpoonup u\\) in some appropriate topology (typically weak convergence in a Sobolev space).</p>
        <p><strong>Step 3: Lower semicontinuity.</strong> Show that \\(J[u] \\le \\liminf_{j \\to \\infty} J[u_{k_j}] = m\\). Since \\(J[u] \\ge m\\) by definition, we conclude \\(J[u] = m\\).</p>
    </div>
</div>

<p>The key subtlety is in Step 2: we generally cannot extract a <em>strongly</em> convergent subsequence, only a <em>weakly</em> convergent one. This is where the Sobolev spaces from Chapter 17 earn their keep. The Banach-Alaoglu theorem guarantees that bounded sequences in reflexive spaces (like \\(H^1(\\Omega)\\)) have weakly convergent subsequences.</p>

<h3>Lower Semicontinuity</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 18.3 (Tonelli)</div>
    <div class="env-body">
        <p>If \\(L(x, z, p)\\) is convex in \\(p\\), then the functional \\(J[u] = \\int_\\Omega L(x, u, \\nabla u) \\, dx\\) is (sequentially) weakly lower semicontinuous on \\(H^1(\\Omega)\\).</p>
    </div>
</div>

<p>Convexity in \\(p\\) is the crucial condition. For the Dirichlet energy, \\(L(p) = \\frac{1}{2}|p|^2\\) is strictly convex, so Tonelli's theorem applies directly. For more exotic Lagrangians (like those arising in nonlinear elasticity), convexity may fail and must be replaced by weaker notions: <strong>quasiconvexity</strong> (Morrey) or <strong>polyconvexity</strong> (Ball).</p>

<h3>Putting It Together</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 18.4 (Existence for Dirichlet's Problem)</div>
    <div class="env-body">
        <p>Let \\(\\Omega \\subset \\mathbb{R}^n\\) be bounded with Lipschitz boundary, and \\(g \\in H^{1/2}(\\partial\\Omega)\\). Then there exists a unique \\(u \\in H^1(\\Omega)\\) with \\(u = g\\) on \\(\\partial\\Omega\\) (in the trace sense) that minimizes the Dirichlet energy \\(D[u] = \\frac{1}{2}\\int_\\Omega |\\nabla u|^2 dx\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Weak vs. Strong Solutions</div>
    <div class="env-body">
        <p>The minimizer \\(u \\in H^1(\\Omega)\\) is a <em>weak solution</em> of \\(\\Delta u = 0\\). Elliptic regularity theory (Chapter 17) then promotes this to a classical solution: if \\(\\partial\\Omega\\) and \\(g\\) are smooth, then \\(u \\in C^\\infty(\\Omega)\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-minimizing-sequence"></div>
`,
            visualizations: [
                {
                    id: 'viz-minimizing-sequence',
                    title: 'A Minimizing Sequence',
                    description: 'Watch a sequence of functions converge to the minimizer of the Dirichlet energy. Each successive approximation has lower energy, approaching the harmonic function.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 70, originY: 320, scale: 200
                        });

                        var step = 1;
                        var maxStep = 12;
                        var animating = false;

                        // Minimizer: u(x) = x on [0,1], D = 0.5
                        // Sequence: u_k = x + (1/k)*sin(2*pi*k*x) (oscillations die out)
                        // Actually let's use a nicer sequence:
                        // u_k(x) = x + sum_{j=1}^{k_terms} a_j sin(j*pi*x) where a_j decay

                        function seqFunc(x, k) {
                            // Start with a bumpy function, smooth out as k increases
                            var result = x; // the target
                            var nTerms = 5;
                            for (var j = 1; j <= nTerms; j++) {
                                var coeff = 0.3 / j * Math.exp(-0.3 * k * j);
                                result += coeff * Math.sin(j * Math.PI * x);
                            }
                            return result;
                        }

                        function energy(k) {
                            var n = 300;
                            var ddx = 1.0 / n;
                            var sum = 0;
                            for (var i = 0; i < n; i++) {
                                var x = (i + 0.5) * ddx;
                                var deriv = 1;
                                for (var j = 1; j <= 5; j++) {
                                    var coeff = 0.3 / j * Math.exp(-0.3 * k * j);
                                    deriv += coeff * j * Math.PI * Math.cos(j * Math.PI * x);
                                }
                                sum += deriv * deriv * ddx;
                            }
                            return 0.5 * sum;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Minimizing Sequence Converging to u(x) = x', viz.width / 2, 20, viz.colors.white, 14);

                            viz.drawGrid(0.5);
                            viz.drawAxes();

                            // Draw target minimizer
                            viz.drawFunction(function(x) { return x; }, 0, 1, viz.colors.blue, 1.5);

                            // Draw current approximation
                            viz.drawFunction(function(x) { return seqFunc(x, step); }, 0, 1, viz.colors.teal, 2.5);

                            // Draw a few previous ones faintly
                            for (var prev = Math.max(1, step - 3); prev < step; prev++) {
                                var alpha = Math.max(0.15, 0.5 - 0.1 * (step - prev));
                                ctx.globalAlpha = alpha;
                                viz.drawFunction(function(x) { return seqFunc(x, prev); }, 0, 1, viz.colors.purple, 1);
                                ctx.globalAlpha = 1;
                            }

                            // Energy panel (right side)
                            var panelX = 370, panelY = 50, panelW = 170, panelH = 120;
                            ctx.fillStyle = '#11112288';
                            ctx.fillRect(panelX, panelY, panelW, panelH);
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.strokeRect(panelX, panelY, panelW, panelH);

                            viz.screenText('Energy D[u_k]', panelX + panelW / 2, panelY + 14, viz.colors.orange, 11);

                            // Plot energies
                            var maxE = energy(1);
                            var minE = 0.5;
                            for (var s = 1; s <= step; s++) {
                                var e = energy(s);
                                var barH = ((e - minE) / (maxE - minE + 0.01)) * (panelH - 40);
                                var barX = panelX + 10 + (s - 1) * (panelW - 20) / maxStep;
                                var barW = Math.max(3, (panelW - 20) / maxStep - 2);
                                ctx.fillStyle = s === step ? viz.colors.orange : viz.colors.orange + '66';
                                ctx.fillRect(barX, panelY + panelH - 20 - barH, barW, barH);
                            }

                            // Min line
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            ctx.moveTo(panelX + 5, panelY + panelH - 20);
                            ctx.lineTo(panelX + panelW - 5, panelY + panelH - 20);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('D=0.5', panelX + panelW - 10, panelY + panelH - 8, viz.colors.green, 9, 'right');

                            viz.screenText('k = ' + step + '   D[u_k] = ' + energy(step).toFixed(4), viz.width / 2, viz.height - 20, viz.colors.yellow, 12);

                            // Legend
                            ctx.font = '10px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(80, 50, 10, 10);
                            ctx.fillText('Minimizer u=x', 94, 58);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillRect(80, 66, 10, 10);
                            ctx.fillText('Current u_k', 94, 74);
                        }

                        VizEngine.createSlider(controls, 'Step k', 1, maxStep, 1, 1, function(v) {
                            step = Math.round(v);
                            draw();
                        });

                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) return;
                            animating = true;
                            step = 1;
                            var interval = setInterval(function() {
                                step++;
                                draw();
                                if (step >= maxStep) {
                                    clearInterval(interval);
                                    animating = false;
                                }
                            }, 400);
                        });

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider Weierstrass\'s example: \\(J[u] = \\int_{-1}^1 (xu\')^2 dx\\) with \\(u(-1) = -1\\), \\(u(1) = 1\\). Show that \\(\\inf J = 0\\) but no \\(C^1\\) function achieves it.',
                    hint: 'Construct a sequence of smooth functions that approximate the sign function. What happens to \\(J\\) along this sequence? Why can\'t a smooth minimizer exist?',
                    solution: 'Define \\(u_k(x) = \\tanh(kx)\\), which satisfies \\(u_k(\\pm 1) \\to \\pm 1\\) and approximates the sign function. We have \\(u_k\' = k\\,\\text{sech}^2(kx)\\), so \\((xu_k\')^2 = k^2 x^2 \\text{sech}^4(kx)\\). For large \\(k\\), the integrand is concentrated near \\(x=0\\) where \\(x^2\\) is small, so \\(J[u_k] \\to 0\\). But if \\(u \\in C^1\\) minimized \\(J\\) with \\(J[u]=0\\), then \\(xu\' = 0\\) a.e., so \\(u\' = 0\\) for \\(x \\ne 0\\), making \\(u\\) constant on \\((-1,0)\\) and \\((0,1)\\). But then \\(u(-1) = -1\\) and \\(u(1) = 1\\) force a jump at \\(x=0\\), contradicting \\(C^1\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Variational Characterization of Eigenvalues
        // ================================================================
        {
            id: 'sec-eigenvalues',
            title: 'Variational Characterization of Eigenvalues',
            content: `
<h2>Variational Characterization of Eigenvalues</h2>

<div class="env-block intuition">
    <div class="env-title">Eigenvalues as Optimization</div>
    <div class="env-body">
        <p>The eigenvalues of \\(-\\Delta\\) on a bounded domain are not just numbers satisfying an equation; they arise as the minima of the Rayleigh quotient. The first eigenvalue is the minimum of the "energy per unit mass," and each successive eigenvalue is the minimum over the orthogonal complement of all previous eigenfunctions.</p>
    </div>
</div>

<h3>The Rayleigh Quotient</h3>

<p>For \\(u \\in H_0^1(\\Omega) \\setminus \\{0\\}\\), the <strong>Rayleigh quotient</strong> is</p>

\\[
R[u] = \\frac{\\int_\\Omega |\\nabla u|^2 \\, dx}{\\int_\\Omega u^2 \\, dx} = \\frac{D[u]}{\\|u\\|_{L^2}^2}.
\\]

<p>This quotient measures the "stiffness" of \\(u\\) relative to its "mass." Functions that oscillate rapidly have large Rayleigh quotient; smooth, slowly-varying functions have small Rayleigh quotient.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 18.5 (Rayleigh-Ritz)</div>
    <div class="env-body">
        <p>The first eigenvalue \\(\\lambda_1\\) of \\(-\\Delta\\) on \\(\\Omega\\) with Dirichlet boundary conditions satisfies</p>
        \\[\\lambda_1 = \\min_{u \\in H_0^1(\\Omega) \\setminus \\{0\\}} R[u] = \\min_{u \\in H_0^1(\\Omega) \\setminus \\{0\\}} \\frac{\\int_\\Omega |\\nabla u|^2 \\, dx}{\\int_\\Omega u^2 \\, dx},\\]
        <p>and the minimum is achieved by the first eigenfunction \\(\\phi_1\\).</p>
    </div>
</div>

<h3>The Min-Max Principle</h3>

<p>Higher eigenvalues are characterized by the <strong>Courant-Fischer min-max theorem</strong>:</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 18.6 (Courant-Fischer Min-Max)</div>
    <div class="env-body">
        <p>The \\(k\\)-th eigenvalue satisfies</p>
        \\[\\lambda_k = \\min_{V_k} \\max_{u \\in V_k \\setminus \\{0\\}} R[u],\\]
        <p>where the minimum is over all \\(k\\)-dimensional subspaces \\(V_k \\subset H_0^1(\\Omega)\\). Equivalently,</p>
        \\[\\lambda_k = \\min \\left\\{ R[u] : u \\in H_0^1(\\Omega) \\setminus \\{0\\}, \\; u \\perp \\phi_1, \\ldots, \\phi_{k-1} \\right\\}.\\]
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Interval \\((0, \\pi)\\)</div>
    <div class="env-body">
        <p>On \\(\\Omega = (0,\\pi)\\), the eigenfunctions of \\(-u'' = \\lambda u\\) with \\(u(0) = u(\\pi) = 0\\) are \\(\\phi_k(x) = \\sin(kx)\\) with eigenvalues \\(\\lambda_k = k^2\\). The Rayleigh quotient of \\(\\sin(kx)\\) is</p>
        \\[R[\\sin(kx)] = \\frac{\\int_0^\\pi k^2 \\cos^2(kx) \\, dx}{\\int_0^\\pi \\sin^2(kx) \\, dx} = \\frac{k^2 \\cdot \\pi/2}{\\pi/2} = k^2,\\]
        <p>confirming \\(\\lambda_k = k^2\\). Any other function with \\(u(0) = u(\\pi) = 0\\) has \\(R[u] \\ge 1 = \\lambda_1\\).</p>
    </div>
</div>

<h3>Applications</h3>

<p>The variational characterization is valuable because:</p>
<ul>
    <li>It provides <strong>upper bounds</strong> for eigenvalues: just plug in any trial function.</li>
    <li>It establishes <strong>domain monotonicity</strong>: if \\(\\Omega_1 \\subset \\Omega_2\\), then \\(\\lambda_k(\\Omega_1) \\ge \\lambda_k(\\Omega_2)\\) (extending by zero gives more competitors for the minimum).</li>
    <li>It connects spectral theory to geometry (Weyl's asymptotic law, Faber-Krahn inequality).</li>
</ul>

<div class="viz-placeholder" data-viz="viz-rayleigh-quotient"></div>
`,
            visualizations: [
                {
                    id: 'viz-rayleigh-quotient',
                    title: 'The Rayleigh Quotient',
                    description: 'Explore the Rayleigh quotient R[u] = integral|u\'|^2 / integral|u|^2 for trial functions on (0,pi). Adjust the coefficients of sin(x), sin(2x), sin(3x) to see how R[u] changes. The minimum over all trial functions gives the first eigenvalue.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 60, originY: 280, scale: 80
                        });

                        var a1 = 1.0, a2 = 0.0, a3 = 0.0;

                        VizEngine.createSlider(controls, 'a\u2081 (sin x)', -2, 2, 1.0, 0.1, function(v) { a1 = v; draw(); });
                        VizEngine.createSlider(controls, 'a\u2082 (sin 2x)', -2, 2, 0, 0.1, function(v) { a2 = v; draw(); });
                        VizEngine.createSlider(controls, 'a\u2083 (sin 3x)', -2, 2, 0, 0.1, function(v) { a3 = v; draw(); });

                        function trialFunc(x) {
                            return a1 * Math.sin(x) + a2 * Math.sin(2 * x) + a3 * Math.sin(3 * x);
                        }

                        function rayleighQuotient() {
                            // R = (a1^2 * 1 + a2^2 * 4 + a3^2 * 9) / (a1^2 + a2^2 + a3^2)
                            // by orthogonality of sin(kx) on (0,pi)
                            var num = a1 * a1 * 1 + a2 * a2 * 4 + a3 * a3 * 9;
                            var den = a1 * a1 + a2 * a2 + a3 * a3;
                            if (den < 1e-10) return 0;
                            return num / den;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Rayleigh Quotient: R[u] = \u222b|u\'|\u00b2dx / \u222b|u|\u00b2dx', viz.width / 2, 20, viz.colors.white, 13);

                            // Custom axes for x in [0, pi]
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(viz.originX, viz.originY); ctx.lineTo(viz.originX + Math.PI * viz.scale, viz.originY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(viz.originX, viz.originY + 40); ctx.lineTo(viz.originX, 40); ctx.stroke();
                            viz.screenText('0', viz.originX - 8, viz.originY + 12, viz.colors.text, 10);
                            viz.screenText('\u03c0', viz.originX + Math.PI * viz.scale, viz.originY + 12, viz.colors.text, 10);

                            // Draw trial function
                            viz.drawFunction(trialFunc, 0, Math.PI, viz.colors.teal, 2.5);

                            // Draw individual components faintly
                            if (Math.abs(a1) > 0.05) {
                                ctx.globalAlpha = 0.3;
                                viz.drawFunction(function(x) { return a1 * Math.sin(x); }, 0, Math.PI, viz.colors.blue, 1);
                                ctx.globalAlpha = 1;
                            }
                            if (Math.abs(a2) > 0.05) {
                                ctx.globalAlpha = 0.3;
                                viz.drawFunction(function(x) { return a2 * Math.sin(2*x); }, 0, Math.PI, viz.colors.orange, 1);
                                ctx.globalAlpha = 1;
                            }
                            if (Math.abs(a3) > 0.05) {
                                ctx.globalAlpha = 0.3;
                                viz.drawFunction(function(x) { return a3 * Math.sin(3*x); }, 0, Math.PI, viz.colors.purple, 1);
                                ctx.globalAlpha = 1;
                            }

                            // Rayleigh quotient display
                            var R = rayleighQuotient();
                            var den = a1*a1 + a2*a2 + a3*a3;

                            // Info panel
                            var px = 340, py = 50;
                            ctx.fillStyle = '#11112288';
                            ctx.fillRect(px, py, 200, 130);
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.strokeRect(px, py, 200, 130);

                            viz.screenText('R[u] = ' + (den > 1e-10 ? R.toFixed(3) : '---'), px + 100, py + 20, viz.colors.yellow, 14);
                            viz.screenText('\u03bb\u2081 = 1 (min)', px + 100, py + 45, viz.colors.green, 11);
                            viz.screenText('\u03bb\u2082 = 4', px + 100, py + 62, viz.colors.text, 11);
                            viz.screenText('\u03bb\u2083 = 9', px + 100, py + 79, viz.colors.text, 11);

                            // Show how close R is to lambda_1
                            if (den > 1e-10) {
                                var barW = 160;
                                var barH = 12;
                                var barX = px + 20;
                                var barY = py + 100;
                                ctx.fillStyle = viz.colors.axis;
                                ctx.fillRect(barX, barY, barW, barH);
                                var fillFrac = Math.min(R / 10, 1);
                                var barColor = R < 1.5 ? viz.colors.green : R < 4 ? viz.colors.yellow : viz.colors.red;
                                ctx.fillStyle = barColor;
                                ctx.fillRect(barX, barY, barW * fillFrac, barH);
                                // Mark lambda_1
                                var l1x = barX + barW * (1/10);
                                ctx.strokeStyle = viz.colors.white;
                                ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.moveTo(l1x, barY - 3); ctx.lineTo(l1x, barY + barH + 3); ctx.stroke();
                            }

                            viz.screenText('u(x) = ' + a1.toFixed(1) + 'sin(x) + ' + a2.toFixed(1) + 'sin(2x) + ' + a3.toFixed(1) + 'sin(3x)',
                                viz.width / 2, viz.height - 20, viz.colors.teal, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use the Rayleigh quotient to prove that \\(\\lambda_1(\\Omega) > 0\\) for any bounded domain \\(\\Omega\\).',
                    hint: 'You need the Poincar\\u00e9 inequality: \\(\\|u\\|_{L^2} \\le C \\|\\nabla u\\|_{L^2}\\) for \\(u \\in H_0^1(\\Omega)\\).',
                    solution: 'By the Poincar\\u00e9 inequality, for \\(u \\in H_0^1(\\Omega)\\) we have \\(\\|u\\|_{L^2}^2 \\le C_P^2 \\|\\nabla u\\|_{L^2}^2\\), so \\(R[u] = \\|\\nabla u\\|^2 / \\|u\\|^2 \\ge 1/C_P^2 > 0\\). Taking the infimum, \\(\\lambda_1 \\ge 1/C_P^2 > 0\\). In fact, \\(\\lambda_1 = 1/C_P^2\\) where \\(C_P\\) is the optimal Poincar\\u00e9 constant.'
                },
                {
                    question: 'Let \\(\\Omega_1 \\subset \\Omega_2\\) be bounded domains. Prove that \\(\\lambda_1(\\Omega_1) \\ge \\lambda_1(\\Omega_2)\\). What is the physical interpretation?',
                    hint: 'If \\(u \\in H_0^1(\\Omega_1)\\), extend it by zero to get a function in \\(H_0^1(\\Omega_2)\\).',
                    solution: 'For any \\(u \\in H_0^1(\\Omega_1)\\), define \\(\\tilde{u} = u\\) in \\(\\Omega_1\\) and \\(\\tilde{u} = 0\\) in \\(\\Omega_2 \\setminus \\Omega_1\\). Then \\(\\tilde{u} \\in H_0^1(\\Omega_2)\\) and \\(R_{\\Omega_2}[\\tilde{u}] = R_{\\Omega_1}[u]\\). Since \\(\\lambda_1(\\Omega_2) = \\inf_{v} R_{\\Omega_2}[v] \\le R_{\\Omega_2}[\\tilde{u}] = R_{\\Omega_1}[u]\\) for all \\(u\\), taking the infimum gives \\(\\lambda_1(\\Omega_2) \\le \\lambda_1(\\Omega_1)\\). Physically: a larger drum has a lower fundamental frequency.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge to Numerical Methods
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'From Variational to Computational',
            content: `
<h2>From Variational to Computational</h2>

<div class="env-block intuition">
    <div class="env-title">The Ritz Method and Finite Elements</div>
    <div class="env-body">
        <p>The direct method says: restrict the minimization to a finite-dimensional subspace, solve the resulting finite-dimensional optimization problem, then refine the subspace to get better and better approximations. This simple idea, due to Ritz (1909) and refined by Galerkin, Courant, and others, is the foundation of the finite element method, arguably the most impactful numerical technique of the 20th century.</p>
    </div>
</div>

<h3>The Ritz Method</h3>

<p>Let \\(V_h \\subset H_0^1(\\Omega)\\) be a finite-dimensional subspace with basis \\(\\{\\phi_1, \\ldots, \\phi_N\\}\\). We approximate the minimizer \\(u\\) by</p>

\\[
u_h = \\sum_{j=1}^N c_j \\phi_j.
\\]

<p>Substituting into the energy functional \\(J[u] = \\frac{1}{2}\\int |\\nabla u|^2 - \\int fu\\), the minimization over \\(V_h\\) reduces to minimizing a quadratic function of the coefficients \\(\\mathbf{c} = (c_1, \\ldots, c_N)\\):</p>

\\[
J[u_h] = \\frac{1}{2} \\mathbf{c}^T K \\mathbf{c} - \\mathbf{c}^T \\mathbf{f},
\\]

<p>where \\(K_{ij} = \\int_\\Omega \\nabla\\phi_i \\cdot \\nabla\\phi_j \\, dx\\) is the <strong>stiffness matrix</strong> and \\(f_i = \\int_\\Omega f \\phi_i \\, dx\\) is the <strong>load vector</strong>. Setting the gradient to zero gives the linear system \\(K\\mathbf{c} = \\mathbf{f}\\).</p>

<h3>Piecewise Linear (Hat) Functions</h3>

<p>The simplest and most common choice for \\(V_h\\) uses <strong>piecewise linear functions</strong> (also called hat functions or tent functions) on a mesh. In 1D, partition \\([0,1]\\) into \\(N+1\\) equal intervals with nodes \\(x_j = j/(N+1)\\). The hat function \\(\\phi_j\\) equals 1 at \\(x_j\\), 0 at all other nodes, and is linear between nodes.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 18.7 (Finite Element Error Estimate)</div>
    <div class="env-body">
        <p>Let \\(u \\in H^2(\\Omega) \\cap H_0^1(\\Omega)\\) solve \\(-\\Delta u = f\\) and \\(u_h\\) be the piecewise linear finite element approximation on a quasi-uniform mesh of size \\(h\\). Then</p>
        \\[\\|u - u_h\\|_{H^1} \\le C h \\|f\\|_{L^2}, \\qquad \\|u - u_h\\|_{L^2} \\le C h^2 \\|f\\|_{L^2}.\\]
        <p>The \\(H^1\\) error is \\(O(h)\\) and the \\(L^2\\) error is \\(O(h^2)\\) (by the Aubin-Nitsche duality trick).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: 1D Poisson</div>
    <div class="env-body">
        <p>For \\(-u'' = 1\\) on \\((0,1)\\) with \\(u(0) = u(1) = 0\\), the exact solution is \\(u(x) = \\frac{1}{2}x(1-x)\\). With \\(N\\) interior nodes, the stiffness matrix is tridiagonal:</p>
        \\[K = \\frac{N+1}{1}\\begin{pmatrix} 2 & -1 & & \\\\ -1 & 2 & -1 & \\\\ & \\ddots & \\ddots & \\ddots \\\\ & & -1 & 2 \\end{pmatrix}.\\]
        <p>The finite element solution exactly matches the true solution at the nodes (a special property of 1D piecewise linear elements for this problem).</p>
    </div>
</div>

<h3>From 1D to Higher Dimensions</h3>

<p>In 2D and 3D, the domain \\(\\Omega\\) is partitioned into triangles (or tetrahedra), and the hat functions become piecewise linear on each element. The stiffness matrix \\(K\\) is sparse (each basis function overlaps only its neighbors), making the linear system efficiently solvable. This is the starting point of modern computational PDE, which we will not develop further here but which rests entirely on the variational foundation of this chapter.</p>

<div class="viz-placeholder" data-viz="viz-finite-element-preview"></div>
`,
            visualizations: [
                {
                    id: 'viz-finite-element-preview',
                    title: 'Finite Element Approximation',
                    description: 'Solve -u\'\' = 1 on (0,1) with u(0)=u(1)=0 using piecewise linear finite elements. Increase the number of elements and watch the approximation converge to the exact solution u = x(1-x)/2.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 70, originY: 320, scale: 400
                        });

                        var N = 3;

                        VizEngine.createSlider(controls, 'Elements N', 2, 20, 3, 1, function(v) {
                            N = Math.round(v);
                            draw();
                        });

                        function exactSolution(x) {
                            return 0.5 * x * (1 - x);
                        }

                        function solveFEM(n) {
                            // Solve K*c = f for -u'' = 1 with n interior nodes
                            // h = 1/(n+1)
                            var h = 1.0 / (n + 1);
                            // Stiffness matrix is (1/h)*tridiag(-1,2,-1)
                            // Load vector: f_i = h * 1 = h (midpoint rule for piecewise linear)
                            // Actually f_i = int_0^1 1*phi_i dx = h (exactly for hat functions)

                            // Thomas algorithm for tridiagonal system
                            var a = new Array(n); // lower diagonal
                            var b = new Array(n); // main diagonal
                            var c = new Array(n); // upper diagonal
                            var d = new Array(n); // RHS

                            for (var i = 0; i < n; i++) {
                                a[i] = -1.0 / h;
                                b[i] = 2.0 / h;
                                c[i] = -1.0 / h;
                                d[i] = h; // int f*phi_i = h for f=1
                            }

                            // Forward elimination
                            for (var i2 = 1; i2 < n; i2++) {
                                var m = a[i2] / b[i2 - 1];
                                b[i2] -= m * c[i2 - 1];
                                d[i2] -= m * d[i2 - 1];
                            }

                            // Back substitution
                            var sol = new Array(n);
                            sol[n - 1] = d[n - 1] / b[n - 1];
                            for (var i3 = n - 2; i3 >= 0; i3--) {
                                sol[i3] = (d[i3] - c[i3] * sol[i3 + 1]) / b[i3];
                            }

                            return sol;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Finite Element Method: -u\'\' = 1, u(0) = u(1) = 0', viz.width / 2, 20, viz.colors.white, 13);

                            // Draw axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(viz.originX, viz.originY); ctx.lineTo(viz.originX + viz.scale, viz.originY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(viz.originX, viz.originY); ctx.lineTo(viz.originX, 40); ctx.stroke();
                            viz.screenText('0', viz.originX - 10, viz.originY + 12, viz.colors.text, 10);
                            viz.screenText('1', viz.originX + viz.scale, viz.originY + 12, viz.colors.text, 10);
                            viz.screenText('x', viz.originX + viz.scale + 15, viz.originY, viz.colors.text, 11);

                            // y-axis scale: max of exact solution is 0.125
                            var yScale = (viz.originY - 60) / 0.15;

                            // Draw exact solution
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = i / 200;
                                var y = exactSolution(x);
                                var sx = viz.originX + x * viz.scale;
                                var sy = viz.originY - y * yScale;
                                i === 0 ? ctx.moveTo(sx, sy) : ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Solve FEM
                            var coeffs = solveFEM(N);
                            var h = 1.0 / (N + 1);

                            // Draw FEM solution (piecewise linear)
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var sx0 = viz.originX;
                            ctx.moveTo(sx0, viz.originY); // u(0)=0
                            for (var j = 0; j < N; j++) {
                                var xj = (j + 1) * h;
                                var sxj = viz.originX + xj * viz.scale;
                                var syj = viz.originY - coeffs[j] * yScale;
                                ctx.lineTo(sxj, syj);
                            }
                            ctx.lineTo(viz.originX + viz.scale, viz.originY); // u(1)=0
                            ctx.stroke();

                            // Draw nodes
                            for (var k = 0; k < N; k++) {
                                var xk = (k + 1) * h;
                                var sxk = viz.originX + xk * viz.scale;
                                var syk = viz.originY - coeffs[k] * yScale;
                                ctx.fillStyle = viz.colors.yellow;
                                ctx.beginPath(); ctx.arc(sxk, syk, 4, 0, Math.PI * 2); ctx.fill();
                            }

                            // Draw mesh lines on x-axis
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            for (var m = 0; m <= N + 1; m++) {
                                var xm = m * h;
                                var sxm = viz.originX + xm * viz.scale;
                                ctx.beginPath(); ctx.moveTo(sxm, viz.originY - 5); ctx.lineTo(sxm, viz.originY + 5); ctx.stroke();
                            }

                            // Compute L2 error
                            var errSum = 0;
                            var nQuad = 500;
                            for (var q = 0; q < nQuad; q++) {
                                var xq = (q + 0.5) / nQuad;
                                var exact = exactSolution(xq);
                                // Evaluate FEM solution at xq
                                var segIdx = Math.min(Math.floor(xq / h), N);
                                var fem;
                                if (segIdx === 0) {
                                    fem = coeffs[0] * (xq / h);
                                } else if (segIdx >= N) {
                                    fem = coeffs[N - 1] * (1 - (xq - N * h) / h);
                                } else {
                                    var xLeft = segIdx * h;
                                    var t = (xq - xLeft) / h;
                                    var cLeft = segIdx > 0 ? coeffs[segIdx - 1] : 0;
                                    var cRight = segIdx < N ? coeffs[segIdx] : 0;
                                    fem = cLeft * (1 - t) + cRight * t;
                                }
                                errSum += (exact - fem) * (exact - fem) / nQuad;
                            }
                            var l2err = Math.sqrt(errSum);

                            // Info
                            viz.screenText('N = ' + N + ' elements, h = ' + h.toFixed(4), viz.width / 2, viz.height - 50, viz.colors.white, 12);
                            viz.screenText('L\u00b2 error = ' + l2err.toExponential(3) + '  (expected O(h\u00b2) = O(' + (h*h).toExponential(1) + '))',
                                viz.width / 2, viz.height - 30, viz.colors.yellow, 11);

                            // Legend
                            ctx.font = '10px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(viz.width - 180, 45, 10, 10);
                            ctx.fillText('Exact: u = x(1-x)/2', viz.width - 166, 53);
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillRect(viz.width - 180, 61, 10, 10);
                            ctx.fillText('FEM approximation', viz.width - 166, 69);
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.fillRect(viz.width - 180, 77, 10, 10);
                            ctx.fillText('Nodal values', viz.width - 166, 85);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Derive the stiffness matrix \\(K\\) for piecewise linear elements on a uniform mesh of \\([0,1]\\) with \\(N\\) interior nodes and mesh size \\(h = 1/(N+1)\\).',
                    hint: 'Compute \\(K_{ij} = \\int_0^1 \\phi_i\' \\phi_j\' \\, dx\\). The hat functions have slope \\(\\pm 1/h\\) on adjacent intervals and are zero elsewhere.',
                    solution: 'The hat function \\(\\phi_j\\) has \\(\\phi_j\' = 1/h\\) on \\([x_{j-1}, x_j]\\) and \\(\\phi_j\' = -1/h\\) on \\([x_j, x_{j+1}]\\). For \\(i=j\\): \\(K_{jj} = \\int (1/h)^2 \\cdot h + \\int (1/h)^2 \\cdot h = 2/h\\). For \\(|i-j|=1\\): \\(K_{j,j+1} = \\int_{x_j}^{x_{j+1}} (-1/h)(1/h) dx = -1/h\\). For \\(|i-j|>1\\): \\(K_{ij} = 0\\). So \\(K = (1/h) \\cdot \\text{tridiag}(-1, 2, -1)\\).'
                },
                {
                    question: 'For the 1D problem \\(-u\'\' = f\\) with \\(u(0) = u(1) = 0\\), show that the piecewise linear FEM solution satisfies \\(u_h(x_j) = u(x_j)\\) at every node when \\(f\\) is constant. (This is called "superconvergence at the nodes.")',
                    hint: 'Write out the FEM equations and the ODE at the nodes. Show they give the same system.',
                    solution: 'The FEM equation at node \\(j\\) is \\((-u_h(x_{j-1}) + 2u_h(x_j) - u_h(x_{j+1}))/h = \\int f\\phi_j dx = fh\\). The exact solution satisfies \\(-u\'\'(x_j) = f\\), and the centered difference \\((-u(x_{j-1})+2u(x_j)-u(x_{j+1}))/h^2 = -u\'\'(x_j) + O(h^2)\\). But for \\(f = \\text{const}\\), the exact solution is a quadratic \\(u = \\frac{f}{2}x(1-x)\\), and the centered difference formula is exact for quadratics (the \\(O(h^2)\\) error vanishes). Thus the FEM system is identical to evaluating the exact solution at the nodes.'
                }
            ]
        }
    ]
});
