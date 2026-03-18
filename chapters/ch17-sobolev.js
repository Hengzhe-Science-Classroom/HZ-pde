window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch17',
    number: 17,
    tier: 4,
    title: 'Sobolev Spaces',
    subtitle: 'The right function spaces for PDEs',
    sections: [
        // ================================================================
        // SECTION 1: Why New Spaces?
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Why New Spaces?',
            content: `
<h2>Why New Spaces?</h2>

<div class="env-block intuition">
    <div class="env-title">The Trouble with Classical Solutions</div>
    <div class="env-body">
        <p>Consider the Dirichlet problem \\(-\\Delta u = f\\) on a domain \\(\\Omega\\) with \\(u = 0\\) on \\(\\partial\\Omega\\). If \\(f\\) is merely in \\(L^2(\\Omega)\\), we cannot expect \\(u \\in C^2(\\Omega)\\). The classical notion of "twice continuously differentiable" is too restrictive for the data we encounter in applications.</p>
        <p>What we need is a space where:</p>
        <ol>
            <li>Derivatives are understood in a <em>generalized</em> (weak) sense,</li>
            <li>Both the function and its weak derivatives have finite \\(L^2\\) norms,</li>
            <li>The space is <strong>complete</strong> (a Hilbert space), so that functional-analytic tools apply.</li>
        </ol>
    </div>
</div>

<p>In the previous chapter on distributions, we learned that every locally integrable function has distributional derivatives of all orders. But distributions form a space that is far too large for PDE theory: we need to measure the "size" of a function and its derivatives quantitatively. This is exactly what Sobolev spaces accomplish.</p>

<h3>From \\(C^k\\) to \\(H^k\\): Relaxing Differentiability</h3>

<p>Recall that \\(C^k(\\Omega)\\) consists of functions with continuous derivatives up to order \\(k\\). The space \\(H^k(\\Omega)\\) (the Sobolev space of order \\(k\\)) replaces "continuous derivatives" with "\\(L^2\\) weak derivatives." A function \\(u \\in L^2(\\Omega)\\) belongs to \\(H^k(\\Omega)\\) if all its weak derivatives up to order \\(k\\) also lie in \\(L^2(\\Omega)\\).</p>

<div class="env-block remark">
    <div class="env-title">Why \\(L^2\\)?</div>
    <div class="env-body">
        <p>The choice of \\(L^2\\) is not arbitrary. The \\(L^2\\) inner product gives Sobolev spaces a Hilbert space structure, making available the full power of orthogonal projections, Riesz representation, and spectral theory. For second-order elliptic PDEs, the natural energy is quadratic in the gradient, so \\(L^2\\) is the right integrability for the first derivatives. The more general \\(W^{k,p}\\) spaces use \\(L^p\\) norms, but we focus on the \\(p = 2\\) case here.</p>
    </div>
</div>

<h3>A Motivating Example</h3>

<p>Consider \\(u(x) = |x|\\) on \\((-1, 1)\\). This function is continuous but not differentiable at \\(x = 0\\). However, it has a weak derivative:</p>
\\[
u'(x) = \\begin{cases} -1 & x < 0, \\\\ +1 & x > 0. \\end{cases}
\\]
<p>This weak derivative is in \\(L^2(-1,1)\\), so \\(u \\in H^1(-1,1)\\). The function \\(|x|\\) is perfectly well-behaved for PDE purposes, even though the classical derivative fails to exist at one point.</p>

<p>On the other hand, consider the Heaviside function \\(H(x)\\). Its distributional derivative is the Dirac delta \\(\\delta\\), which is not in \\(L^2\\). So \\(H \\notin H^1(-1,1)\\). Sobolev spaces draw the line exactly where PDE theory needs it.</p>

<div class="viz-placeholder" data-viz="viz-sobolev-function"></div>
`,
            visualizations: [
                {
                    id: 'viz-sobolev-function',
                    title: 'A Function in H\u00B9 but Not C\u00B9',
                    description: 'The absolute value function |x| has a "corner" at x = 0, so its classical derivative does not exist there. But the weak derivative (the sign function) is a perfectly good L\u00B2 function. Drag the parameter to see other H\u00B9 functions that fail to be C\u00B9.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 260, scale: 80
                        });

                        var alpha = 1.0;
                        VizEngine.createSlider(controls, '\u03B1 (sharpness)', 0.1, 2.0, alpha, 0.1, function(v) {
                            alpha = v;
                            draw();
                        });

                        var showDeriv = true;
                        VizEngine.createButton(controls, 'Toggle derivative', function() {
                            showDeriv = !showDeriv;
                            draw();
                        });

                        function uFunc(x) {
                            return Math.pow(Math.abs(x), alpha);
                        }

                        function uDeriv(x) {
                            if (Math.abs(x) < 1e-10) return 0;
                            return alpha * Math.pow(Math.abs(x), alpha - 1) * Math.sign(x);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -3.2, xMax = 3.2;

                            // Draw the function
                            viz.drawFunction(uFunc, xMin, xMax, viz.colors.blue, 2.5);

                            // Draw weak derivative if toggled
                            if (showDeriv) {
                                viz.drawFunction(uDeriv, xMin, xMax, viz.colors.orange, 2, 400);
                            }

                            // Labels
                            var ctx = viz.ctx;
                            viz.screenText('u(x) = |x|^' + alpha.toFixed(1), viz.width / 2, 20, viz.colors.white, 14);

                            // Legend
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(20, 18, 14, 3);
                            viz.screenText('u(x)', 56, 20, viz.colors.blue, 11, 'left');

                            if (showDeriv) {
                                ctx.fillStyle = viz.colors.orange;
                                ctx.fillRect(20, 36, 14, 3);
                                viz.screenText("u'(x) (weak)", 56, 38, viz.colors.orange, 11, 'left');
                            }

                            // Norm info
                            // Compute approximate L2 norms on [-2,2]
                            var nSteps = 400;
                            var dx = 4.0 / nSteps;
                            var normU2 = 0, normDu2 = 0;
                            for (var i = 0; i <= nSteps; i++) {
                                var x = -2 + i * dx;
                                var uv = uFunc(x);
                                var dv = uDeriv(x);
                                normU2 += uv * uv * dx;
                                normDu2 += dv * dv * dx;
                            }
                            var normU = Math.sqrt(normU2);
                            var normDu = Math.sqrt(normDu2);
                            var h1Norm = Math.sqrt(normU2 + normDu2);

                            viz.screenText('||u||_{L\u00B2} = ' + normU.toFixed(2) +
                                '    ||u\'||_{L\u00B2} = ' + normDu.toFixed(2) +
                                '    ||u||_{H\u00B9} = ' + h1Norm.toFixed(2),
                                viz.width / 2, viz.height - 16, viz.colors.teal, 11);

                            // Mark the corner at origin
                            viz.drawPoint(0, uFunc(0), viz.colors.red, 'corner', 4);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the function \\(u(x) = |x|^{1/2}\\) on \\((-1,1)\\) is in \\(L^2(-1,1)\\) but not in \\(H^1(-1,1)\\). (Hint: compute the \\(L^2\\) norm of its weak derivative.)',
                    hint: 'The weak derivative is \\(u\'(x) = \\frac{1}{2}|x|^{-1/2}\\mathrm{sgn}(x)\\). Check whether \\(\\int_{-1}^{1} |u\'(x)|^2 \\, dx\\) is finite.',
                    solution: 'We have \\(\\int_{-1}^{1} |u|^2\\,dx = \\int_{-1}^{1} |x|\\,dx = 1 < \\infty\\), so \\(u \\in L^2\\). The weak derivative is \\(u\'(x) = \\tfrac{1}{2}|x|^{-1/2}\\mathrm{sgn}(x)\\). Then \\(\\int_{-1}^{1}|u\'|^2\\,dx = \\int_{-1}^{1}\\tfrac{1}{4}|x|^{-1}\\,dx = \\tfrac{1}{2}\\int_0^1 x^{-1}\\,dx = +\\infty\\). Since the weak derivative is not in \\(L^2\\), \\(u \\notin H^1(-1,1)\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Sobolev Spaces H^k
        // ================================================================
        {
            id: 'sec-definition',
            title: 'Sobolev Spaces H^k',
            content: `
<h2>Sobolev Spaces \\(H^k\\)</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Weak Derivative)</div>
    <div class="env-body">
        <p>Let \\(u \\in L^1_{\\mathrm{loc}}(\\Omega)\\). A function \\(v \\in L^1_{\\mathrm{loc}}(\\Omega)\\) is called the <strong>\\(\\alpha\\)-th weak derivative</strong> of \\(u\\), written \\(D^\\alpha u = v\\), if</p>
        \\[
        \\int_\\Omega u \\, D^\\alpha \\varphi \\, dx = (-1)^{|\\alpha|} \\int_\\Omega v \\, \\varphi \\, dx
        \\]
        <p>for all test functions \\(\\varphi \\in C_c^\\infty(\\Omega)\\).</p>
    </div>
</div>

<p>The key point: if \\(u\\) happens to be classically differentiable, integration by parts shows that the weak derivative agrees with the classical derivative. The weak derivative <em>extends</em> the classical notion to functions that may have kinks, jumps in derivative, or other irregularities.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Sobolev Space \\(H^k(\\Omega)\\))</div>
    <div class="env-body">
        <p>For a non-negative integer \\(k\\), the <strong>Sobolev space</strong> \\(H^k(\\Omega) = W^{k,2}(\\Omega)\\) consists of all functions \\(u \\in L^2(\\Omega)\\) whose weak derivatives \\(D^\\alpha u\\) exist and belong to \\(L^2(\\Omega)\\) for all multi-indices \\(\\alpha\\) with \\(|\\alpha| \\leq k\\).</p>
        <p>The inner product is</p>
        \\[
        (u, v)_{H^k} = \\sum_{|\\alpha| \\leq k} \\int_\\Omega D^\\alpha u \\cdot D^\\alpha v \\, dx,
        \\]
        <p>and the induced norm is</p>
        \\[
        \\|u\\|_{H^k} = \\left( \\sum_{|\\alpha| \\leq k} \\|D^\\alpha u\\|_{L^2}^2 \\right)^{1/2}.
        \\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.1 (Completeness)</div>
    <div class="env-body">
        <p>\\(H^k(\\Omega)\\) is a Hilbert space.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body">
        <p>Let \\((u_n)\\) be a Cauchy sequence in \\(H^k\\). Then for each \\(|\\alpha| \\leq k\\), \\((D^\\alpha u_n)\\) is Cauchy in \\(L^2(\\Omega)\\). Since \\(L^2\\) is complete, \\(D^\\alpha u_n \\to v_\\alpha\\) in \\(L^2\\). Setting \\(u = v_0\\), one checks (by passing to the limit in the weak derivative definition) that \\(D^\\alpha u = v_\\alpha\\) for all \\(\\alpha\\). Hence \\(u \\in H^k\\) and \\(u_n \\to u\\) in \\(H^k\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>The Space \\(H^1_0(\\Omega)\\)</h3>

<p>For boundary-value problems, we need functions that vanish on \\(\\partial\\Omega\\). Define</p>
\\[
H^1_0(\\Omega) = \\overline{C_c^\\infty(\\Omega)}^{H^1},
\\]
<p>the closure of smooth, compactly supported functions in the \\(H^1\\) norm. Functions in \\(H^1_0(\\Omega)\\) "vanish on the boundary" in a generalized sense. This is the natural space for homogeneous Dirichlet problems.</p>

<div class="env-block example">
    <div class="env-title">Example: \\(H^1\\) in One Dimension</div>
    <div class="env-body">
        <p>On \\(\\Omega = (0, 1)\\), the function \\(u(x) = x(1 - x)\\) has weak derivative \\(u'(x) = 1 - 2x\\). Both are in \\(L^2(0,1)\\), so \\(u \\in H^1(0,1)\\). Moreover, \\(u(0) = u(1) = 0\\), so \\(u \\in H^1_0(0,1)\\).</p>
        <p>The function \\(v(x) = 1\\) is in \\(H^1(0,1)\\) (with \\(v' = 0\\)) but not in \\(H^1_0(0,1)\\), since it does not vanish at the boundary.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">The Hierarchy of Spaces</div>
    <div class="env-body">
        <p>We have the chain of inclusions:</p>
        \\[
        C^\\infty_c(\\Omega) \\subset H^k(\\Omega) \\subset H^{k-1}(\\Omega) \\subset \\cdots \\subset H^1(\\Omega) \\subset L^2(\\Omega).
        \\]
        <p>Each inclusion is continuous and dense (by the Meyers-Serrin theorem \\(H = W\\)).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-approximation"></div>
`,
            visualizations: [
                {
                    id: 'viz-approximation',
                    title: 'Smooth Approximation: Density in Sobolev Spaces',
                    description: 'The Meyers-Serrin theorem says smooth functions are dense in H^k. Watch mollified approximations converge to a non-smooth function in the H\u00B9 norm as the mollification parameter \u03B5 decreases.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 260, scale: 80
                        });

                        var eps = 0.5;
                        VizEngine.createSlider(controls, '\u03B5 (mollifier width)', 0.05, 1.0, eps, 0.05, function(v) {
                            eps = v;
                            draw();
                        });

                        // Target function: |x| (in H^1 but not C^1)
                        function target(x) {
                            return Math.abs(x);
                        }
                        function targetDeriv(x) {
                            if (x > 0) return 1;
                            if (x < 0) return -1;
                            return 0;
                        }

                        // Mollified version: smooth approximation
                        function mollified(x, e) {
                            if (Math.abs(x) > e) return Math.abs(x);
                            // Smooth quadratic interpolation near 0
                            return x * x / (2 * e) + e / 2;
                        }
                        function mollifiedDeriv(x, e) {
                            if (x > e) return 1;
                            if (x < -e) return -1;
                            return x / e;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -3, xMax = 3;

                            // Draw target
                            viz.drawFunction(target, xMin, xMax, viz.colors.blue, 2);
                            // Draw mollified
                            viz.drawFunction(function(x) { return mollified(x, eps); }, xMin, xMax, viz.colors.teal, 2.5);

                            // Shade the L2 error region
                            viz.shadeBetween(
                                target,
                                function(x) { return mollified(x, eps); },
                                -eps * 1.5, eps * 1.5,
                                viz.colors.orange + '33'
                            );

                            // Compute H1 error on [-2,2]
                            var nSteps = 400;
                            var dx = 4.0 / nSteps;
                            var errL2 = 0, errH1semi = 0;
                            for (var i = 0; i <= nSteps; i++) {
                                var x = -2 + i * dx;
                                var df = target(x) - mollified(x, eps);
                                var ddf = targetDeriv(x) - mollifiedDeriv(x, eps);
                                errL2 += df * df * dx;
                                errH1semi += ddf * ddf * dx;
                            }
                            var h1err = Math.sqrt(errL2 + errH1semi);

                            // Title and info
                            viz.screenText('Smooth approximation of |x|', viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('\u03B5 = ' + eps.toFixed(2) + '    ||u - u_\u03B5||_{H\u00B9} = ' + h1err.toFixed(4),
                                viz.width / 2, viz.height - 16, viz.colors.teal, 11);

                            // Legend
                            var ctx = viz.ctx;
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(16, 44, 14, 3);
                            viz.screenText('|x| (target)', 52, 46, viz.colors.blue, 10, 'left');
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillRect(16, 60, 14, 3);
                            viz.screenText('u_\u03B5 (mollified)', 52, 62, viz.colors.teal, 10, 'left');
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute the \\(H^1(0,1)\\) norm of the function \\(u(x) = \\sin(\\pi x)\\).',
                    hint: 'You need \\(\\|u\\|^2_{L^2} + \\|u\'\\|^2_{L^2}\\). Recall \\(\\int_0^1 \\sin^2(\\pi x)\\,dx = 1/2\\).',
                    solution: '\\(u\'(x) = \\pi\\cos(\\pi x)\\). So \\(\\|u\\|^2_{L^2} = \\int_0^1 \\sin^2(\\pi x)\\,dx = 1/2\\) and \\(\\|u\'\\|^2_{L^2} = \\pi^2 \\int_0^1 \\cos^2(\\pi x)\\,dx = \\pi^2/2\\). Therefore \\(\\|u\\|_{H^1} = \\sqrt{(1 + \\pi^2)/2} \\approx 2.27\\).'
                },
            ]
        },

        // ================================================================
        // SECTION 3: Sobolev Embedding Theorems
        // ================================================================
        {
            id: 'sec-embedding',
            title: 'Sobolev Embedding Theorems',
            content: `
<h2>Sobolev Embedding Theorems</h2>

<div class="env-block intuition">
    <div class="env-title">When Does Weak Differentiability Imply Continuity?</div>
    <div class="env-body">
        <p>In one dimension, a function with a square-integrable derivative must be continuous (in fact, absolutely continuous). This is remarkable: controlling the \\(L^2\\) norm of the derivative automatically gives pointwise control on the function itself. In higher dimensions, the story depends critically on the dimension \\(n\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.2 (Sobolev Embedding, \\(p = 2\\))</div>
    <div class="env-body">
        <p>Let \\(\\Omega \\subset \\mathbb{R}^n\\) be a bounded domain with smooth boundary. Then:</p>
        <ol>
            <li>If \\(k > n/2\\), then \\(H^k(\\Omega) \\hookrightarrow C(\\overline{\\Omega})\\) (continuous embedding). Functions in \\(H^k\\) are continuous.</li>
            <li>If \\(k \\leq n/2\\), then \\(H^k(\\Omega) \\hookrightarrow L^q(\\Omega)\\) for \\(q \\leq 2n/(n - 2k)\\) (Sobolev conjugate exponent).</li>
        </ol>
    </div>
</div>

<p>The critical threshold is \\(k = n/2\\). This explains a fundamental difference between dimensions:</p>

<div class="env-block example">
    <div class="env-title">The Dimension Dictates Regularity</div>
    <div class="env-body">
        <table style="width:100%; border-collapse:collapse; margin:12px 0; font-size:0.9em;">
            <tr style="border-bottom:2px solid var(--border-default);">
                <th style="padding:8px; text-align:left;">Dimension \\(n\\)</th>
                <th style="padding:8px; text-align:center;">\\(n/2\\)</th>
                <th style="padding:8px; text-align:center;">\\(H^1\\) embeds in</th>
            </tr>
            <tr style="border-bottom:1px solid var(--border-subtle);">
                <td style="padding:8px;">\\(n = 1\\)</td>
                <td style="padding:8px; text-align:center;">\\(1/2\\)</td>
                <td style="padding:8px; text-align:center;">\\(C([a,b])\\) (continuous!)</td>
            </tr>
            <tr style="border-bottom:1px solid var(--border-subtle);">
                <td style="padding:8px;">\\(n = 2\\)</td>
                <td style="padding:8px; text-align:center;">\\(1\\)</td>
                <td style="padding:8px; text-align:center;">\\(L^q\\) for any \\(q < \\infty\\) (borderline)</td>
            </tr>
            <tr>
                <td style="padding:8px;">\\(n = 3\\)</td>
                <td style="padding:8px; text-align:center;">\\(3/2\\)</td>
                <td style="padding:8px; text-align:center;">\\(L^6\\) (not continuous)</td>
            </tr>
        </table>
    </div>
</div>

<p>In one dimension, \\(H^1\\) functions are automatically continuous. In two dimensions, \\(H^1\\) functions can be unbounded (the borderline case). In three or more dimensions, \\(H^1\\) functions can be genuinely discontinuous.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.3 (1D Embedding)</div>
    <div class="env-body">
        <p>Let \\(u \\in H^1(a, b)\\). Then \\(u\\) has a continuous representative, and</p>
        \\[
        \\|u\\|_{L^\\infty(a,b)} \\leq C \\|u\\|_{H^1(a,b)}.
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (1D case)</div>
    <div class="env-body">
        <p>For \\(u \\in C^1[a,b]\\) (then extend by density), write for any \\(x, y \\in [a,b]\\):</p>
        \\[
        u(x) - u(y) = \\int_y^x u'(t) \\, dt.
        \\]
        <p>Averaging over \\(y \\in [a,b]\\):</p>
        \\[
        u(x) = \\frac{1}{b-a}\\int_a^b u(y)\\,dy + \\frac{1}{b-a}\\int_a^b \\int_y^x u'(t)\\,dt\\,dy.
        \\]
        <p>By Cauchy-Schwarz, the first integral is bounded by \\((b-a)^{-1/2}\\|u\\|_{L^2}\\) and the second is bounded by \\((b-a)^{1/2}\\|u'\\|_{L^2}\\). Combining gives the desired \\(L^\\infty\\) bound.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block example">
    <div class="env-title">A 2D Counterexample</div>
    <div class="env-body">
        <p>On the unit disk \\(B_1 \\subset \\mathbb{R}^2\\), the function \\(u(x) = \\log\\log(1/|x|)\\) (suitably truncated) is in \\(H^1(B_1)\\) but is unbounded near the origin. This shows that the 1D embedding theorem does not generalize to \\(n = 2\\) for \\(H^1\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-embedding-dimension"></div>
`,
            visualizations: [
                {
                    id: 'viz-embedding-dimension',
                    title: 'Embedding Depends on Dimension',
                    description: 'In 1D, H\u00B9 functions must be continuous. In 2D, H\u00B9 functions can be unbounded. This visualization compares the regularity of H\u00B9 functions across dimensions, showing the critical role of the dimension n.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var dim = 1;
                        VizEngine.createButton(controls, '1D: H\u00B9 \u2282 C\u2070', function() { dim = 1; draw(); });
                        VizEngine.createButton(controls, '2D: H\u00B9 \u2284 L\u221E', function() { dim = 2; draw(); });
                        VizEngine.createButton(controls, '3D: H\u00B9 \u2282 L\u2076', function() { dim = 3; draw(); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;

                            if (dim === 1) {
                                // Show a 1D H^1 function that is continuous
                                viz.screenText('n = 1: H\u00B9(0,1) \u2282 C([0,1])', W / 2, 24, viz.colors.white, 15);
                                viz.screenText('Every H\u00B9 function is continuous (even H\u00F6lder)', W / 2, 48, viz.colors.teal, 11);

                                // Draw a continuous but kinked function
                                var originX = 80, originY = 300, scaleX = 400, scaleY = 200;

                                // Axes
                                ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(originX, originY); ctx.lineTo(originX + scaleX, originY); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(originX, originY); ctx.lineTo(originX, originY - scaleY - 20); ctx.stroke();

                                // A piecewise linear function (in H^1 not C^1)
                                var pts = [
                                    [0, 0.2], [0.15, 0.7], [0.3, 0.4], [0.5, 0.9],
                                    [0.65, 0.3], [0.8, 0.6], [1.0, 0.5]
                                ];
                                ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                for (var i = 0; i < pts.length; i++) {
                                    var sx = originX + pts[i][0] * scaleX;
                                    var sy = originY - pts[i][1] * scaleY;
                                    if (i === 0) ctx.moveTo(sx, sy); else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();

                                // Mark kinks
                                for (var j = 1; j < pts.length - 1; j++) {
                                    var kx = originX + pts[j][0] * scaleX;
                                    var ky = originY - pts[j][1] * scaleY;
                                    ctx.fillStyle = viz.colors.orange;
                                    ctx.beginPath(); ctx.arc(kx, ky, 4, 0, Math.PI * 2); ctx.fill();
                                }

                                viz.screenText('Kinks allowed, but always continuous', W / 2, originY + 30, viz.colors.orange, 11);
                                viz.screenText('Bounded: ||u||_{L\u221E} \u2264 C ||u||_{H\u00B9}', W / 2, originY + 50, viz.colors.teal, 11);
                            }
                            else if (dim === 2) {
                                // Show the log-log singularity
                                viz.screenText('n = 2: H\u00B9(B\u2081) \u2284 L\u221E(B\u2081)', W / 2, 24, viz.colors.white, 15);
                                viz.screenText('u(x) = log log(1/|x|) is in H\u00B9 but unbounded', W / 2, 48, viz.colors.red, 11);

                                // Draw radial cross-section
                                var oX = 80, oY = 310, sX = 400, sY = 220;

                                ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                                ctx.beginPath(); ctx.moveTo(oX, oY); ctx.lineTo(oX + sX, oY); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(oX, oY); ctx.lineTo(oX, oY - sY - 20); ctx.stroke();

                                // The function u(r) = log(log(1/r)) for small r
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 2.5;
                                ctx.beginPath();
                                var started = false;
                                for (var k = 0; k <= 300; k++) {
                                    var r = 0.01 + 0.99 * k / 300;
                                    var val = Math.log(Math.max(0.01, Math.log(1 / r)));
                                    if (!isFinite(val)) { started = false; continue; }
                                    val = Math.max(-1, Math.min(4, val)); // clamp
                                    var px = oX + r * sX;
                                    var py = oY - (val + 1) / 5 * sY;
                                    if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
                                }
                                ctx.stroke();

                                // r axis label
                                viz.screenText('r = |x|', oX + sX / 2, oY + 18, viz.colors.text, 11);
                                viz.screenText('u(r) \u2192 \u221E as r \u2192 0', oX + 60, oY - sY + 10, viz.colors.red, 11);
                                viz.screenText('Yet \u222B|\u2207u|\u00B2 dx < \u221E (barely!)', W / 2, oY + 40, viz.colors.teal, 11);
                            }
                            else {
                                // n = 3: H^1 embeds in L^6
                                viz.screenText('n = 3: H\u00B9(\u03A9) \u2282 L\u2076(\u03A9)', W / 2, 24, viz.colors.white, 15);
                                viz.screenText('Sobolev conjugate: 2* = 2n/(n-2) = 6', W / 2, 48, viz.colors.teal, 11);

                                // Show the embedding diagram
                                var cX = W / 2, cY = H / 2 + 20;
                                var rad1 = 130, rad2 = 90, rad3 = 55;

                                // L^2 circle (largest)
                                ctx.strokeStyle = viz.colors.blue + '88'; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.arc(cX, cY, rad1, 0, Math.PI * 2); ctx.stroke();
                                ctx.fillStyle = viz.colors.blue + '11';
                                ctx.beginPath(); ctx.arc(cX, cY, rad1, 0, Math.PI * 2); ctx.fill();
                                viz.screenText('L\u00B2(\u03A9)', cX + rad1 - 20, cY - rad1 + 16, viz.colors.blue, 12);

                                // L^6 circle
                                ctx.strokeStyle = viz.colors.teal + '88'; ctx.lineWidth = 2;
                                ctx.beginPath(); ctx.arc(cX, cY, rad2, 0, Math.PI * 2); ctx.stroke();
                                ctx.fillStyle = viz.colors.teal + '11';
                                ctx.beginPath(); ctx.arc(cX, cY, rad2, 0, Math.PI * 2); ctx.fill();
                                viz.screenText('L\u2076(\u03A9)', cX + rad2 - 16, cY - rad2 + 16, viz.colors.teal, 12);

                                // H^1 circle (smallest)
                                ctx.strokeStyle = viz.colors.orange + 'cc'; ctx.lineWidth = 2.5;
                                ctx.beginPath(); ctx.arc(cX, cY, rad3, 0, Math.PI * 2); ctx.stroke();
                                ctx.fillStyle = viz.colors.orange + '22';
                                ctx.beginPath(); ctx.arc(cX, cY, rad3, 0, Math.PI * 2); ctx.fill();
                                viz.screenText('H\u00B9(\u03A9)', cX, cY, viz.colors.orange, 13);

                                viz.screenText('H\u00B9 \u2282 L\u2076 \u2282 L\u00B2  (continuous embeddings)', W / 2, H - 40, viz.colors.white, 12);
                                viz.screenText('Not embedded in C\u2070: H\u00B9 functions can be discontinuous', W / 2, H - 20, viz.colors.red, 11);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that in 1D, \\(H^1(0,1) \\subset C([0,1])\\) by proving that any \\(u \\in H^1(0,1)\\) is absolutely continuous.',
                    hint: 'Use the fundamental theorem of calculus for the weak derivative: \\(u(x) = u(a) + \\int_a^x u\'(t)\\,dt\\).',
                    solution: 'For \\(u \\in H^1(0,1)\\), the weak derivative \\(u\' \\in L^2(0,1) \\subset L^1(0,1)\\). Define \\(v(x) = \\int_0^x u\'(t)\\,dt\\). Then \\(v\\) is absolutely continuous, and \\(v\' = u\'\\) a.e. So \\((u - v)\' = 0\\) weakly, hence \\(u - v\\) is constant a.e. Thus \\(u\\) agrees a.e. with an absolutely continuous function, which is continuous.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Trace Theorem
        // ================================================================
        {
            id: 'sec-trace',
            title: 'Trace Theorem',
            content: `
<h2>The Trace Theorem</h2>

<div class="env-block intuition">
    <div class="env-title">Restricting to the Boundary</div>
    <div class="env-body">
        <p>If \\(u\\) is continuous, it makes perfect sense to restrict \\(u\\) to the boundary \\(\\partial\\Omega\\): just evaluate \\(u(x)\\) for \\(x \\in \\partial\\Omega\\). But Sobolev functions are defined only up to sets of measure zero, and \\(\\partial\\Omega\\) has measure zero in \\(\\mathbb{R}^n\\). So how do we talk about "boundary values" of a Sobolev function?</p>
        <p>The trace theorem says that the restriction map, initially defined on smooth functions, extends by continuity to all of \\(H^1(\\Omega)\\). The boundary values are well-defined as an element of \\(L^2(\\partial\\Omega)\\), even when the function is not continuous.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.4 (Trace Theorem)</div>
    <div class="env-body">
        <p>Let \\(\\Omega \\subset \\mathbb{R}^n\\) be a bounded domain with Lipschitz boundary. There exists a bounded linear operator (the <strong>trace operator</strong>)</p>
        \\[
        T : H^1(\\Omega) \\to L^2(\\partial\\Omega)
        \\]
        <p>such that \\(Tu = u|_{\\partial\\Omega}\\) for all \\(u \\in C^1(\\overline{\\Omega})\\), and</p>
        \\[
        \\|Tu\\|_{L^2(\\partial\\Omega)} \\leq C \\|u\\|_{H^1(\\Omega)}.
        \\]
        <p>Moreover, \\(\\ker T = H^1_0(\\Omega)\\). That is, \\(u \\in H^1_0(\\Omega)\\) if and only if \\(Tu = 0\\).</p>
    </div>
</div>

<p>The trace theorem is the rigorous justification for imposing boundary conditions on weak solutions. When we say \\(u = g\\) on \\(\\partial\\Omega\\) for a Sobolev function \\(u\\), we mean \\(Tu = g\\) in \\(L^2(\\partial\\Omega)\\).</p>

<div class="env-block proof">
    <div class="env-title">Proof Idea</div>
    <div class="env-body">
        <p>For smooth \\(u\\), the restriction \\(u|_{\\partial\\Omega}\\) satisfies the bound \\(\\|u\\|_{L^2(\\partial\\Omega)} \\leq C\\|u\\|_{H^1(\\Omega)}\\) (this is proved by straightening the boundary and using the 1D embedding). Since \\(C^1(\\overline{\\Omega})\\) is dense in \\(H^1(\\Omega)\\), the restriction map extends uniquely by the BLT (Bounded Linear Transformation) theorem.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block example">
    <div class="env-title">Trace in 1D</div>
    <div class="env-body">
        <p>On \\(\\Omega = (0,1)\\), the boundary is \\(\\{0, 1\\}\\). The trace of \\(u \\in H^1(0,1)\\) is simply the pair \\((u(0), u(1))\\). By the 1D Sobolev embedding, \\(u\\) is continuous, so these values are well-defined pointwise. The trace estimate becomes: \\(|u(0)|^2 + |u(1)|^2 \\leq C \\|u\\|_{H^1}^2\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Trace Space</div>
    <div class="env-body">
        <p>The image \\(T(H^1(\\Omega))\\) is not all of \\(L^2(\\partial\\Omega)\\). It is the fractional Sobolev space \\(H^{1/2}(\\partial\\Omega)\\). Informally, trace costs "half a derivative": the boundary values of an \\(H^1\\) function have \\(1/2\\) derivatives in \\(L^2\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-trace"></div>
`,
            visualizations: [
                {
                    id: 'viz-trace',
                    title: 'Trace: Boundary Values of Sobolev Functions',
                    description: 'A function in H\u00B9(\u03A9) may not be continuous, but its trace (restriction to the boundary) is well-defined in L\u00B2(\u2202\u03A9). Watch how the trace operator extracts boundary values.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 80, originY: 300, scale: 1
                        });

                        var mode = 0; // 0=smooth, 1=kinked, 2=H1_0
                        VizEngine.createButton(controls, 'Smooth u', function() { mode = 0; draw(); });
                        VizEngine.createButton(controls, 'Kinked u', function() { mode = 1; draw(); });
                        VizEngine.createButton(controls, 'u \u2208 H\u00B9\u2080', function() { mode = 2; draw(); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var oX = 80, oY = 280, W = 400, H2 = 200;

                            // Domain [0,1] mapped to pixel range
                            function toPixel(x, y) {
                                return [oX + x * W, oY - y * H2];
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(oX, oY); ctx.lineTo(oX + W, oY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(oX, oY); ctx.lineTo(oX, oY - H2 - 30); ctx.stroke();

                            // Domain labels
                            viz.screenText('0', oX, oY + 16, viz.colors.text, 11);
                            viz.screenText('1', oX + W, oY + 16, viz.colors.text, 11);

                            // Define function based on mode
                            var uFunc, uLabel, u0, u1;
                            if (mode === 0) {
                                uFunc = function(x) { return 0.3 + 0.5 * Math.sin(2 * Math.PI * x); };
                                uLabel = 'u(x) = 0.3 + 0.5 sin(2\u03C0x)';
                                u0 = uFunc(0); u1 = uFunc(1);
                            } else if (mode === 1) {
                                uFunc = function(x) {
                                    if (x < 0.3) return 0.2 + 2 * x;
                                    if (x < 0.7) return 0.8 - 0.5 * (x - 0.3);
                                    return 0.6 + 0.4 * (x - 0.7);
                                };
                                uLabel = 'Piecewise linear (H\u00B9, not C\u00B9)';
                                u0 = uFunc(0); u1 = uFunc(1);
                            } else {
                                uFunc = function(x) { return Math.sin(Math.PI * x); };
                                uLabel = 'u(x) = sin(\u03C0x) \u2208 H\u00B9\u2080';
                                u0 = 0; u1 = 0;
                            }

                            // Draw function
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var x = i / 300;
                                var p = toPixel(x, uFunc(x));
                                if (i === 0) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]);
                            }
                            ctx.stroke();

                            // Boundary markers
                            var p0 = toPixel(0, u0);
                            var p1 = toPixel(1, u1);

                            // Highlight boundary points
                            ctx.fillStyle = viz.colors.red;
                            ctx.beginPath(); ctx.arc(p0[0], p0[1], 7, 0, Math.PI * 2); ctx.fill();
                            ctx.beginPath(); ctx.arc(p1[0], p1[1], 7, 0, Math.PI * 2); ctx.fill();

                            // Dashed lines to y-axis for trace values
                            ctx.setLineDash([4, 4]);
                            ctx.strokeStyle = viz.colors.red + '88'; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(oX - 20, p0[1]); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(oX + W + 20, p1[1]); ctx.stroke();
                            ctx.setLineDash([]);

                            // Trace value labels
                            viz.screenText('Tu(0) = ' + u0.toFixed(2), oX - 10, p0[1] - 14, viz.colors.red, 11, 'center');
                            viz.screenText('Tu(1) = ' + u1.toFixed(2), oX + W + 10, p1[1] - 14, viz.colors.red, 11, 'center');

                            // Title
                            viz.screenText('Trace Theorem: boundary values of H\u00B9 functions', viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText(uLabel, viz.width / 2, 42, viz.colors.blue, 11);

                            // Key message
                            if (mode === 2) {
                                viz.screenText('Tu = 0: trace vanishes, so u \u2208 H\u00B9\u2080(\u03A9) = ker(T)', viz.width / 2, oY + 40, viz.colors.teal, 12);
                            } else {
                                viz.screenText('Trace extracts well-defined boundary values in L\u00B2(\u2202\u03A9)', viz.width / 2, oY + 40, viz.colors.teal, 11);
                            }
                            viz.screenText('||Tu||_{L\u00B2(\u2202\u03A9)} \u2264 C ||u||_{H\u00B9(\u03A9)}', viz.width / 2, oY + 58, viz.colors.orange, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(u(x, y) = x^2 + y^2\\) on the unit disk \\(\\Omega = \\{x^2 + y^2 < 1\\}\\). Compute the trace \\(Tu\\) and verify that \\(u \\notin H^1_0(\\Omega)\\).',
                    hint: 'The trace is the restriction to \\(\\partial\\Omega = \\{x^2 + y^2 = 1\\}\\). What is \\(Tu\\)?',
                    solution: 'On \\(\\partial\\Omega\\), \\(x^2 + y^2 = 1\\), so \\(Tu = 1\\), a nonzero constant. Since \\(Tu \\neq 0\\), we have \\(u \\notin \\ker(T) = H^1_0(\\Omega)\\). The trace is simply the constant function 1 on the unit circle.'
                },
            ]
        },

        // ================================================================
        // SECTION 5: Poincare Inequality
        // ================================================================
        {
            id: 'sec-poincare',
            title: 'Poincare Inequality',
            content: `
<h2>The Poincar\u00E9 Inequality</h2>

<div class="env-block intuition">
    <div class="env-title">Controlling a Function by Its Gradient</div>
    <div class="env-body">
        <p>If you know that a function vanishes on the boundary and its gradient is small, the function itself must be small everywhere. This is the content of the Poincar\u00E9 inequality: for functions in \\(H^1_0(\\Omega)\\), the \\(L^2\\) norm of the function is controlled by the \\(L^2\\) norm of its gradient alone.</p>
        <p>Geometrically: a rubber sheet pinned to zero at the edges cannot rise very high if its slope is everywhere small.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.5 (Poincar\u00E9 Inequality)</div>
    <div class="env-body">
        <p>Let \\(\\Omega \\subset \\mathbb{R}^n\\) be a bounded domain. There exists a constant \\(C_P = C_P(\\Omega) > 0\\) such that for all \\(u \\in H^1_0(\\Omega)\\),</p>
        \\[
        \\|u\\|_{L^2(\\Omega)} \\leq C_P \\|\\nabla u\\|_{L^2(\\Omega)}.
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (1D case)</div>
    <div class="env-body">
        <p>Let \\(\\Omega = (0, L)\\) and \\(u \\in H^1_0(0, L)\\). Since \\(u(0) = 0\\), we write</p>
        \\[
        u(x) = \\int_0^x u'(t) \\, dt.
        \\]
        <p>By Cauchy-Schwarz:</p>
        \\[
        |u(x)|^2 \\leq \\left(\\int_0^x 1^2 \\, dt\\right) \\left(\\int_0^x |u'(t)|^2 \\, dt\\right) \\leq x \\int_0^L |u'(t)|^2 \\, dt.
        \\]
        <p>Integrating over \\(x \\in (0, L)\\):</p>
        \\[
        \\int_0^L |u(x)|^2 \\, dx \\leq \\frac{L^2}{2} \\int_0^L |u'(t)|^2 \\, dt.
        \\]
        <p>So \\(C_P = L/\\sqrt{2}\\). The optimal constant is \\(C_P = L/\\pi\\), achieved by \\(u(x) = \\sin(\\pi x / L)\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block corollary">
    <div class="env-title">Corollary (Equivalent Norm)</div>
    <div class="env-body">
        <p>On \\(H^1_0(\\Omega)\\), the seminorm \\(\\|\\nabla u\\|_{L^2}\\) is equivalent to the full \\(H^1\\) norm. Indeed,</p>
        \\[
        \\|\\nabla u\\|_{L^2} \\leq \\|u\\|_{H^1} = \\sqrt{\\|u\\|_{L^2}^2 + \\|\\nabla u\\|_{L^2}^2} \\leq \\sqrt{1 + C_P^2} \\, \\|\\nabla u\\|_{L^2}.
        \\]
        <p>This is essential for the Lax-Milgram theorem: the bilinear form \\(a(u,v) = \\int \\nabla u \\cdot \\nabla v\\) defines an equivalent inner product on \\(H^1_0(\\Omega)\\).</p>
    </div>
</div>

<div class="env-block warning">
    <div class="env-title">Boundary Condition Is Essential</div>
    <div class="env-body">
        <p>The Poincar\u00E9 inequality <strong>fails</strong> for \\(H^1(\\Omega)\\) without boundary conditions. Constant functions have \\(\\nabla u = 0\\) but can have arbitrarily large \\(L^2\\) norm. A modified version (Poincar\u00E9-Wirtinger) holds: if \\(\\bar{u} = \\frac{1}{|\\Omega|}\\int_\\Omega u\\), then \\(\\|u - \\bar{u}\\|_{L^2} \\leq C\\|\\nabla u\\|_{L^2}\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">The Poincar\u00E9 Constant</div>
    <div class="env-body">
        <p>The optimal Poincar\u00E9 constant \\(C_P\\) is \\(1/\\lambda_1\\), where \\(\\lambda_1\\) is the first eigenvalue of \\(-\\Delta\\) with Dirichlet conditions on \\(\\Omega\\). For a rectangle \\((0,a) \\times (0,b)\\), \\(\\lambda_1 = \\pi^2(1/a^2 + 1/b^2)\\). As the domain gets larger, \\(C_P\\) grows, reflecting the fact that functions can rise higher over a larger domain.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-poincare"></div>
`,
            visualizations: [
                {
                    id: 'viz-poincare',
                    title: 'Poincar\u00E9 Inequality: ||u|| \u2264 C||\u2207u||',
                    description: 'Functions in H\u00B9\u2080 (pinned at zero on the boundary) cannot have a large L\u00B2 norm without a large gradient norm. Adjust the function to see that the Poincar\u00E9 ratio ||u||/||\u2207u|| is always bounded by C_P.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 80, originY: 300, scale: 1
                        });

                        var freq = 1;
                        var amp = 1.0;

                        VizEngine.createSlider(controls, 'Frequency k', 1, 8, freq, 1, function(v) {
                            freq = Math.round(v);
                            draw();
                        });
                        VizEngine.createSlider(controls, 'Amplitude A', 0.1, 2.0, amp, 0.1, function(v) {
                            amp = v;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var oX = 80, oY = 260, W = 400, H2 = 180;

                            // u(x) = A sin(k pi x)  on [0,1], in H^1_0
                            function uFunc(x) { return amp * Math.sin(freq * Math.PI * x); }
                            function uDeriv(x) { return amp * freq * Math.PI * Math.cos(freq * Math.PI * x); }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(oX, oY); ctx.lineTo(oX + W, oY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(oX, oY + 5); ctx.lineTo(oX, oY - H2 - 20); ctx.stroke();

                            // Axis for negative values
                            ctx.setLineDash([3, 3]);
                            ctx.beginPath(); ctx.moveTo(oX, oY); ctx.lineTo(oX, oY + 60); ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw function
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var x = i / 300;
                                var y = uFunc(x);
                                var px = oX + x * W;
                                var py = oY - y / (amp * 1.2) * H2;
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Boundary markers
                            ctx.fillStyle = viz.colors.red;
                            ctx.beginPath(); ctx.arc(oX, oY, 5, 0, Math.PI * 2); ctx.fill();
                            ctx.beginPath(); ctx.arc(oX + W, oY, 5, 0, Math.PI * 2); ctx.fill();
                            viz.screenText('u=0', oX - 10, oY + 18, viz.colors.red, 10, 'center');
                            viz.screenText('u=0', oX + W + 12, oY + 18, viz.colors.red, 10, 'center');

                            // Compute norms
                            var nSteps = 1000;
                            var dx = 1.0 / nSteps;
                            var normU2 = 0, normDu2 = 0;
                            for (var j = 0; j <= nSteps; j++) {
                                var xj = j * dx;
                                normU2 += uFunc(xj) * uFunc(xj) * dx;
                                normDu2 += uDeriv(xj) * uDeriv(xj) * dx;
                            }
                            var normU = Math.sqrt(normU2);
                            var normDu = Math.sqrt(normDu2);
                            var ratio = normDu > 0 ? normU / normDu : 0;
                            var optConst = 1 / Math.PI; // C_P for (0,1)

                            // Title
                            viz.screenText('Poincar\u00E9 Inequality on (0,1): ||u|| \u2264 (1/\u03C0) ||\u2207u||', viz.width / 2, 20, viz.colors.white, 14);

                            // Norm display
                            var infoY = oY + 38;
                            viz.screenText('u(x) = ' + amp.toFixed(1) + ' sin(' + freq + '\u03C0x)', viz.width / 2, infoY, viz.colors.blue, 11);
                            viz.screenText(
                                '||u|| = ' + normU.toFixed(3) + '    ||\u2207u|| = ' + normDu.toFixed(3) +
                                '    ratio = ' + ratio.toFixed(4),
                                viz.width / 2, infoY + 18, viz.colors.teal, 11
                            );

                            // Bar chart comparing ratio to C_P
                            var barX = oX + W + 40, barW2 = 30, barH2 = 80;
                            var rBar = Math.min(1, ratio / optConst) * barH2;
                            var cBar = barH2; // C_P bar is the max

                            ctx.fillStyle = viz.colors.purple + '44';
                            ctx.fillRect(barX, oY - cBar, barW2, cBar);
                            ctx.strokeStyle = viz.colors.purple;
                            ctx.lineWidth = 1.5;
                            ctx.strokeRect(barX, oY - cBar, barW2, cBar);

                            ctx.fillStyle = viz.colors.teal + 'cc';
                            ctx.fillRect(barX + 3, oY - rBar, barW2 - 6, rBar);

                            viz.screenText('C_P', barX + barW2 / 2, oY - cBar - 10, viz.colors.purple, 10);
                            viz.screenText(optConst.toFixed(4), barX + barW2 / 2, oY + 14, viz.colors.purple, 9);

                            // Highlight: ratio <= C_P always
                            var checkColor = ratio <= optConst + 0.001 ? viz.colors.green : viz.colors.red;
                            viz.screenText(
                                'ratio \u2264 C_P = 1/\u03C0 \u2248 0.3183  \u2713',
                                viz.width / 2, infoY + 36, checkColor, 12
                            );

                            // Note about optimality
                            if (freq === 1) {
                                viz.screenText('k=1: sin(\u03C0x) is the optimizer! ratio = 1/\u03C0 exactly', viz.width / 2, infoY + 54, viz.colors.orange, 10);
                            } else {
                                viz.screenText('k>' + 1 + ': higher modes have smaller ratio (more oscillation, larger gradient)', viz.width / 2, infoY + 54, viz.colors.text, 10);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute the optimal Poincar\u00E9 constant \\(C_P\\) for \\(H^1_0(0, L)\\) by finding the function that maximizes \\(\\|u\\|_{L^2}/\\|\\nabla u\\|_{L^2}\\).',
                    hint: 'This is an eigenvalue problem: the maximizer satisfies \\(-u\'\' = \\lambda u\\) with \\(u(0) = u(L) = 0\\). The smallest eigenvalue gives \\(C_P = 1/\\sqrt{\\lambda_1}\\).',
                    solution: 'The eigenvalue problem \\(-u\'\' = \\lambda u\\), \\(u(0) = u(L) = 0\\) has eigenfunctions \\(\\sin(n\\pi x/L)\\) with eigenvalues \\(\\lambda_n = (n\\pi/L)^2\\). The Poincar\u00E9 ratio is maximized when \\(\\lambda = \\lambda_1 = (\\pi/L)^2\\), giving \\(C_P = L/\\pi\\). For the unit interval, \\(C_P = 1/\\pi \\approx 0.318\\).'
                },
                {
                    question: 'Construct a sequence of functions in \\(H^1(0,1)\\) (without the boundary condition) showing that the Poincar\u00E9 inequality fails: \\(\\|u_n\\|_{L^2} / \\|\\nabla u_n\\|_{L^2} \\to \\infty\\).',
                    hint: 'Try constant functions, or functions that are nearly constant.',
                    solution: 'Take \\(u_n(x) = n\\) (constant functions). Then \\(\\|u_n\\|_{L^2} = n\\) and \\(\\|\\nabla u_n\\|_{L^2} = 0\\). The ratio is undefined (\\(\\infty\\)). Even for non-constant functions, take \\(u_n(x) = n + \\sin(\\pi x)\\): \\(\\|u_n\\|_{L^2} \\geq n - 1\\) while \\(\\|\\nabla u_n\\|_{L^2} = \\pi/\\sqrt{2}\\) is fixed. The ratio blows up. The boundary condition \\(u = 0\\) pins the function down and prevents this.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Lax-Milgram Theorem
        // ================================================================
        {
            id: 'sec-lax-milgram',
            title: 'Lax-Milgram Theorem',
            content: `
<h2>The Lax-Milgram Theorem</h2>

<div class="env-block intuition">
    <div class="env-title">From PDEs to Minimization</div>
    <div class="env-body">
        <p>Consider the Poisson equation \\(-\\Delta u = f\\) with \\(u = 0\\) on \\(\\partial\\Omega\\). Multiplying by a test function \\(v \\in H^1_0(\\Omega)\\) and integrating by parts:</p>
        \\[
        \\int_\\Omega \\nabla u \\cdot \\nabla v \\, dx = \\int_\\Omega f v \\, dx.
        \\]
        <p>This is a <strong>weak formulation</strong>: find \\(u \\in H^1_0(\\Omega)\\) such that \\(a(u, v) = F(v)\\) for all \\(v \\in H^1_0(\\Omega)\\), where \\(a(u,v) = \\int \\nabla u \\cdot \\nabla v\\) is a bilinear form and \\(F(v) = \\int fv\\) is a linear functional.</p>
        <p>The Lax-Milgram theorem guarantees that this equation has a unique solution, provided \\(a\\) is coercive and bounded.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Bilinear Form Properties)</div>
    <div class="env-body">
        <p>Let \\(V\\) be a Hilbert space. A bilinear form \\(a: V \\times V \\to \\mathbb{R}\\) is:</p>
        <ul>
            <li><strong>Bounded (continuous):</strong> \\(|a(u, v)| \\leq M \\|u\\| \\|v\\|\\) for some \\(M > 0\\).</li>
            <li><strong>Coercive:</strong> \\(a(u, u) \\geq \\alpha \\|u\\|^2\\) for some \\(\\alpha > 0\\).</li>
        </ul>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.6 (Lax-Milgram)</div>
    <div class="env-body">
        <p>Let \\(V\\) be a Hilbert space, \\(a: V \\times V \\to \\mathbb{R}\\) a bounded, coercive bilinear form, and \\(F: V \\to \\mathbb{R}\\) a bounded linear functional. Then there exists a unique \\(u \\in V\\) such that</p>
        \\[
        a(u, v) = F(v) \\quad \\text{for all } v \\in V,
        \\]
        <p>and \\(\\|u\\| \\leq \\frac{1}{\\alpha} \\|F\\|_{V^*}\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p>For each \\(u \\in V\\), the map \\(v \\mapsto a(u, v)\\) is a bounded linear functional. By the Riesz representation theorem, there exists a unique \\(Au \\in V\\) with \\(a(u, v) = (Au, v)_V\\). The operator \\(A: V \\to V\\) is bounded and invertible (coercivity gives \\(\\|Au\\| \\geq \\alpha \\|u\\|\\), so \\(A\\) is injective with closed range; boundedness plus coercivity give surjectivity by the Lax-Milgram lemma). Similarly, \\(F(v) = (f, v)_V\\) for some \\(f \\in V\\). The equation becomes \\(Au = f\\), so \\(u = A^{-1}f\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>Application: Existence for the Dirichlet Problem</h3>

<div class="env-block example">
    <div class="env-title">Existence for \\(-\\Delta u = f\\)</div>
    <div class="env-body">
        <p>Take \\(V = H^1_0(\\Omega)\\), \\(a(u,v) = \\int_\\Omega \\nabla u \\cdot \\nabla v \\, dx\\), and \\(F(v) = \\int_\\Omega fv \\, dx\\) where \\(f \\in L^2(\\Omega)\\).</p>
        <ul>
            <li><strong>Boundedness:</strong> \\(|a(u,v)| \\leq \\|\\nabla u\\|_{L^2}\\|\\nabla v\\|_{L^2} \\leq \\|u\\|_{H^1}\\|v\\|_{H^1}\\) by Cauchy-Schwarz.</li>
            <li><strong>Coercivity:</strong> \\(a(u,u) = \\|\\nabla u\\|_{L^2}^2 \\geq \\frac{1}{1 + C_P^2}\\|u\\|_{H^1}^2\\) by the Poincar\u00E9 inequality.</li>
            <li><strong>\\(F\\) bounded:</strong> \\(|F(v)| \\leq \\|f\\|_{L^2}\\|v\\|_{L^2} \\leq \\|f\\|_{L^2}\\|v\\|_{H^1}\\).</li>
        </ul>
        <p>By Lax-Milgram, there exists a unique \\(u \\in H^1_0(\\Omega)\\) solving the weak Poisson equation.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Energy Minimization Viewpoint</div>
    <div class="env-body">
        <p>When \\(a\\) is symmetric (\\(a(u,v) = a(v,u)\\)), the weak solution is the unique minimizer of the energy functional</p>
        \\[
        J(v) = \\frac{1}{2} a(v, v) - F(v).
        \\]
        <p>For the Poisson equation, \\(J(v) = \\frac{1}{2}\\int |\\nabla v|^2 - \\int fv\\). This is the <strong>Dirichlet principle</strong>: the solution minimizes the total energy.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-lax-milgram"></div>
`,
            visualizations: [
                {
                    id: 'viz-lax-milgram',
                    title: 'Energy Minimization and Lax-Milgram',
                    description: 'The weak solution minimizes the energy functional J(v) = (1/2)a(v,v) - F(v). This visualization shows the energy landscape for a 1D Poisson problem and how the minimum corresponds to the weak solution.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var fAmp = 1.0;
                        VizEngine.createSlider(controls, 'f amplitude', 0.2, 3.0, fAmp, 0.1, function(v) {
                            fAmp = v;
                            draw();
                        });

                        // For 1D Poisson: -u'' = f on (0,1), u(0)=u(1)=0
                        // Expand u = sum a_k sin(k pi x)
                        // If f = fAmp * sin(pi x), then u = fAmp / pi^2 sin(pi x)
                        // Energy J = sum (k^2 pi^2 / 2) a_k^2 - fAmp * a_1 / something

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;

                            // Left panel: function space view
                            var leftW = W * 0.5;
                            var oX = 50, oY = 280, gW = leftW - 80, gH = 200;

                            // Axes for function plot
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(oX, oY); ctx.lineTo(oX + gW, oY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(oX, oY + 5); ctx.lineTo(oX, oY - gH - 10); ctx.stroke();

                            // Optimal solution
                            var uOpt = fAmp / (Math.PI * Math.PI);
                            function uSol(x) { return uOpt * Math.sin(Math.PI * x); }

                            // Draw solution
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var x = i / 200;
                                var y = uSol(x);
                                var px = oX + x * gW;
                                var py = oY - y / Math.max(uOpt * 1.3, 0.3) * gH;
                                if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Draw f
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            for (var j = 0; j <= 200; j++) {
                                var xf = j / 200;
                                var yf = fAmp * Math.sin(Math.PI * xf);
                                var pxf = oX + xf * gW;
                                var pyf = oY - yf / Math.max(fAmp * 1.3, 0.5) * gH * 0.5;
                                if (j === 0) ctx.moveTo(pxf, pyf); else ctx.lineTo(pxf, pyf);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            viz.screenText('Solution u(x)', oX + gW / 2, oY - gH - 20, viz.colors.blue, 11);
                            viz.screenText('f(x)', oX + gW - 20, oY - gH * 0.25, viz.colors.orange, 10, 'left');

                            // Right panel: Energy landscape (as function of the coefficient a_1)
                            var rX = leftW + 30, rW = W - leftW - 60;

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(rX, oY); ctx.lineTo(rX + rW, oY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(rX + rW / 2, oY + 40); ctx.lineTo(rX + rW / 2, oY - gH - 10); ctx.stroke();

                            // Energy: J(a) = (pi^2/4) a^2 - (fAmp/2) a  (for u = a sin(pi x))
                            var aOpt = fAmp / (Math.PI * Math.PI);
                            var aRange = Math.max(0.5, aOpt * 3);
                            var Jmin = -fAmp * fAmp / (4 * Math.PI * Math.PI);
                            var Jmax = (Math.PI * Math.PI / 4) * aRange * aRange + Math.abs(fAmp / 2) * aRange;

                            function energy(a) {
                                return (Math.PI * Math.PI / 4) * a * a - (fAmp / 2) * a;
                            }

                            // Draw energy curve
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var k = 0; k <= 200; k++) {
                                var a = -aRange + 2 * aRange * k / 200;
                                var J = energy(a);
                                var pa = rX + (a + aRange) / (2 * aRange) * rW;
                                var pJ = oY - (J - Jmin) / (Jmax - Jmin) * gH;
                                if (pJ < oY - gH - 10 || pJ > oY + 30) { started = false; continue; }
                                if (!started) { ctx.moveTo(pa, pJ); started = true; } else ctx.lineTo(pa, pJ);
                            }
                            ctx.stroke();

                            // Mark minimum
                            var pOpt = rX + (aOpt + aRange) / (2 * aRange) * rW;
                            var pJopt = oY - (energy(aOpt) - Jmin) / (Jmax - Jmin) * gH;
                            ctx.fillStyle = viz.colors.red;
                            ctx.beginPath(); ctx.arc(pOpt, pJopt, 6, 0, Math.PI * 2); ctx.fill();

                            viz.screenText('J(a)', rX + rW / 2, oY - gH - 20, viz.colors.teal, 11);
                            viz.screenText('a (coefficient)', rX + rW / 2, oY + 16, viz.colors.text, 10);
                            viz.screenText('min at a* = ' + aOpt.toFixed(4), pOpt, pJopt - 14, viz.colors.red, 10);

                            // Title
                            viz.screenText('Lax-Milgram: Energy Minimization for -u\'\' = f', W / 2, 20, viz.colors.white, 14);
                            viz.screenText('u \u2208 H\u00B9\u2080(0,1) minimizes J(v) = \u00BD\u222B|\u2207v|\u00B2 - \u222Bfv', W / 2, 42, viz.colors.teal, 11);

                            // Bottom info
                            viz.screenText(
                                'Coercivity \u03B1 = \u03C0\u00B2/(1+C_P\u00B2)    ||u||_{H\u00B9} \u2264 (1/\u03B1)||f||',
                                W / 2, H - 14, viz.colors.text, 10
                            );
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify the Lax-Milgram hypotheses for the bilinear form \\(a(u,v) = \\int_0^1 (u\'v\' + uv)\\,dx\\) on \\(H^1_0(0,1)\\). What PDE does this correspond to?',
                    hint: 'Check boundedness (Cauchy-Schwarz on each term) and coercivity (\\(a(u,u) = \\|u\\|_{H^1}^2\\)). The PDE is \\(-u\'\' + u = f\\).',
                    solution: 'Boundedness: \\(|a(u,v)| \\leq \\|u\'\\|\\|v\'\\| + \\|u\\|\\|v\\| \\leq 2\\|u\\|_{H^1}\\|v\\|_{H^1}\\). Coercivity: \\(a(u,u) = \\|u\'\\|^2 + \\|u\\|^2 = \\|u\\|_{H^1}^2\\), so \\(\\alpha = 1\\). The corresponding PDE is \\(-u\'\' + u = f\\) with Dirichlet conditions (the Helmholtz equation with \\(\\lambda = 1\\)). Lax-Milgram gives a unique weak solution \\(u \\in H^1_0(0,1)\\).'
                },
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to Variational Methods
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Looking Ahead',
            content: `
<h2>Looking Ahead: From Sobolev Spaces to Variational Methods</h2>

<div class="env-block intuition">
    <div class="env-title">The Big Picture</div>
    <div class="env-body">
        <p>This chapter has assembled the functional-analytic toolkit for modern PDE theory:</p>
        <ul>
            <li><strong>Sobolev spaces</strong> \\(H^k\\): the right function spaces, complete with \\(L^2\\) control on weak derivatives.</li>
            <li><strong>Embedding theorems</strong>: regularity of Sobolev functions depends on the dimension \\(n\\).</li>
            <li><strong>Trace theorem</strong>: boundary values of \\(H^1\\) functions are well-defined, justifying boundary conditions.</li>
            <li><strong>Poincar\u00E9 inequality</strong>: the gradient controls the function when boundary conditions pin it down.</li>
            <li><strong>Lax-Milgram</strong>: existence and uniqueness for weak formulations of elliptic PDEs.</li>
        </ul>
    </div>
</div>

<h3>What Comes Next</h3>

<p>In the next chapter on <strong>Variational Methods</strong>, we use Sobolev spaces as the arena for a powerful approach to PDEs:</p>

<ol>
    <li><strong>Calculus of variations:</strong> Many PDEs arise as Euler-Lagrange equations for energy functionals. The direct method of the calculus of variations finds minimizers in Sobolev spaces.</li>
    <li><strong>Regularity theory:</strong> Weak solutions from Lax-Milgram are in \\(H^1\\). But are they smoother? Elliptic regularity theory shows that if \\(f\\) and \\(\\partial\\Omega\\) are smooth, the solution gains two derivatives: \\(f \\in H^k \\implies u \\in H^{k+2}\\).</li>
    <li><strong>Spectral theory:</strong> The compact embedding \\(H^1_0(\\Omega) \\hookrightarrow\\hookrightarrow L^2(\\Omega)\\) (Rellich-Kondrachov) gives a discrete spectrum for \\(-\\Delta\\) on bounded domains, connecting to Sturm-Liouville theory.</li>
</ol>

<div class="env-block remark">
    <div class="env-title">The Chain of Ideas</div>
    <div class="env-body">
        <p>The logical dependencies look like this:</p>
        <p style="text-align:center;">
        Distributions (Ch. 16) \\(\\to\\) Weak derivatives \\(\\to\\) Sobolev spaces (this chapter) \\(\\to\\) Trace &amp; Poincar\u00E9 \\(\\to\\) Lax-Milgram \\(\\to\\) Variational methods (Ch. 18)
        </p>
        <p>Each link is essential. Without distributions, we cannot define weak derivatives. Without Sobolev spaces, we have no Hilbert space structure. Without the Poincar\u00E9 inequality, the bilinear form for \\(-\\Delta\\) would not be coercive. Without Lax-Milgram, we have no existence theorem.</p>
    </div>
</div>

<h3>Compact Embeddings and the Rellich-Kondrachov Theorem</h3>

<p>A key result that connects this chapter to spectral theory:</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 17.7 (Rellich-Kondrachov)</div>
    <div class="env-body">
        <p>Let \\(\\Omega \\subset \\mathbb{R}^n\\) be bounded with Lipschitz boundary. Then the embedding \\(H^1(\\Omega) \\hookrightarrow L^2(\\Omega)\\) is <strong>compact</strong>: every bounded sequence in \\(H^1\\) has a subsequence that converges in \\(L^2\\).</p>
    </div>
</div>

<p>This is the infinite-dimensional analogue of the Bolzano-Weierstrass theorem. It is the workhorse behind:</p>
<ul>
    <li>Existence of eigenvalues for the Laplacian on bounded domains.</li>
    <li>The direct method of the calculus of variations.</li>
    <li>Convergence of finite element approximations.</li>
</ul>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>Sergei Sobolev introduced these spaces in the 1930s to study the Cauchy problem for hyperbolic PDEs. The embedding theorems were proved independently by Sobolev and others (Rellich, Kondrachov, Morrey, Gagliardo, Nirenberg) in the 1930s-50s. Today, Sobolev spaces are as fundamental to PDE theory as vector spaces are to linear algebra.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'The Rellich-Kondrachov theorem says bounded sequences in \\(H^1(\\Omega)\\) have \\(L^2\\)-convergent subsequences. Show by example that bounded sequences in \\(L^2(\\Omega)\\) need not have \\(L^2\\)-convergent subsequences.',
                    hint: 'Consider the orthonormal sequence \\(e_n(x) = \\sqrt{2}\\sin(n\\pi x)\\) in \\(L^2(0,1)\\). Is it Cauchy in \\(L^2\\)?',
                    solution: 'Take \\(e_n(x) = \\sqrt{2}\\sin(n\\pi x)\\) on \\((0,1)\\). Then \\(\\|e_n\\|_{L^2} = 1\\) for all \\(n\\) (bounded). But \\(\\|e_n - e_m\\|_{L^2}^2 = 2\\) for \\(n \\neq m\\) (orthonormality), so no subsequence is Cauchy in \\(L^2\\). This same sequence is unbounded in \\(H^1\\): \\(\\|e_n\'\\|_{L^2} = n\\pi \\to \\infty\\), consistent with Rellich-Kondrachov (the \\(H^1\\) boundedness hypothesis fails).'
                }
            ]
        }
    ]
});
