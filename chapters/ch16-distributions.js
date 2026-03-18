window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch16',
    number: 16,
    title: 'Distributions & Weak Solutions',
    subtitle: 'Generalized functions and the modern language of PDEs',
    sections: [
        // ================================================================
        // SECTION 1: Why Distributions?
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Why Distributions?',
            content: `
<h2>Why Distributions?</h2>

<div class="env-block intuition">
    <div class="env-title">The Problem with Classical Functions</div>
    <div class="env-body">
        <p>Classical PDE theory assumes solutions are smooth enough to differentiate. But nature insists otherwise. A vibrating string struck by a hammer receives a point impulse. A shock wave in gas dynamics produces a jump in pressure. A point charge creates an electric field with a singularity at its location. None of these phenomena fit neatly into the framework of classical calculus.</p>
    </div>
</div>

<p>Throughout this course, we have encountered situations where classical derivatives fail. In Chapter 1, the transport equation \\(u_t + cu_x = 0\\) propagates initial data exactly; if the initial data has a jump discontinuity, the solution carries that jump forever, yet the PDE demands a derivative of \\(u\\). In Chapter 7, d'Alembert's formula produces solutions that are only as smooth as the initial data. In Chapter 9, energy methods hinted that the "right" notion of solution might not require pointwise differentiability at all.</p>

<h3>Three Motivating Examples</h3>

<h4>1. The Dirac Delta "Function"</h4>

<p>In physics, the Dirac delta \\(\\delta(x)\\) is described as a "function" that is zero everywhere except at \\(x = 0\\), where it is "infinite," and satisfies</p>
\\[
\\int_{-\\infty}^{\\infty} \\delta(x) \\, dx = 1.
\\]
<p>No classical function has these properties. Yet \\(\\delta\\) appears throughout mathematical physics: as the density of a point mass, as the initial condition for the heat kernel, and as the source term for Green's functions (Chapter 12). We need a rigorous framework that includes \\(\\delta\\) as a legitimate mathematical object.</p>

<h4>2. Weak Derivatives and Shocks</h4>

<p>Consider the function \\(f(x) = |x|\\). It is continuous everywhere but not differentiable at \\(x = 0\\). Yet we "know" its derivative should be the sign function:</p>
\\[
f'(x) = \\operatorname{sgn}(x) = \\begin{cases} -1, & x < 0 \\\\ +1, & x > 0. \\end{cases}
\\]
<p>How do we make this precise? Integration by parts provides the key: for any smooth, compactly supported test function \\(\\varphi\\),</p>
\\[
\\int_{-\\infty}^{\\infty} |x| \\, \\varphi'(x) \\, dx = -\\int_{-\\infty}^{\\infty} \\operatorname{sgn}(x) \\, \\varphi(x) \\, dx.
\\]
<p>This identity transfers the derivative from \\(|x|\\) (where it fails classically) to \\(\\varphi\\) (which is smooth). The weak derivative of \\(|x|\\) is \\(\\operatorname{sgn}(x)\\).</p>

<h4>3. Shock Waves</h4>

<p>Burgers' equation \\(u_t + u \\, u_x = 0\\) develops discontinuities (shocks) in finite time, even from smooth initial data. After the shock forms, there is no classical solution. But the conservation law form \\(u_t + (u^2/2)_x = 0\\) admits weak solutions that correctly describe the physics, provided we interpret the equation in an integrated (distributional) sense.</p>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>Laurent Schwartz formalized distribution theory in his 1950-51 work <em>Theorie des distributions</em>, for which he received the Fields Medal. His framework unified the ad hoc "generalized functions" used by Dirac, Heaviside, and Sobolev into a coherent mathematical theory. Sergei Sobolev had independently introduced weak derivatives in the 1930s for his work on PDEs.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-delta-sequence"></div>
`,
            visualizations: [
                {
                    id: 'viz-delta-sequence',
                    title: 'Delta Sequences: Approaching the Dirac Delta',
                    description: 'The Dirac delta is not a function, but it is the limit of sequences of functions. Watch three different families of functions (Gaussian, hat, sinc) all converge to the same "object" as the width parameter \\(\\varepsilon \\to 0\\): a spike of increasing height and decreasing width, always enclosing unit area.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 300, scale: 50
                        });

                        var eps = 0.5;
                        var family = 'gaussian';

                        VizEngine.createSlider(controls, '\u03b5', 0.05, 2.0, eps, 0.05, function(v) {
                            eps = v;
                            draw();
                        });

                        var gaussBtn = VizEngine.createButton(controls, 'Gaussian', function() { family = 'gaussian'; draw(); });
                        var hatBtn = VizEngine.createButton(controls, 'Hat', function() { family = 'hat'; draw(); });
                        var sincBtn = VizEngine.createButton(controls, 'Sinc', function() { family = 'sinc'; draw(); });

                        function deltaSeq(x, e, type) {
                            if (type === 'gaussian') {
                                return (1 / (e * Math.sqrt(2 * Math.PI))) * Math.exp(-x * x / (2 * e * e));
                            } else if (type === 'hat') {
                                return Math.abs(x) < e ? 1 / (2 * e) : 0;
                            } else {
                                // sinc: sin(x/e) / (pi * x), but regularized
                                if (Math.abs(x) < 1e-10) return 1 / (Math.PI * e);
                                return Math.sin(x / e) / (Math.PI * x);
                            }
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;

                            // Shade the area under the curve
                            var xMin = -5, xMax = 5;
                            viz.shadeBetween(
                                function(x) { return deltaSeq(x, eps, family); },
                                function() { return 0; },
                                xMin, xMax,
                                viz.colors.blue + '22'
                            );

                            // Draw the delta sequence
                            viz.drawFunction(function(x) {
                                return deltaSeq(x, eps, family);
                            }, xMin, xMax, viz.colors.blue, 2.5);

                            // Ghost traces for smaller epsilon
                            var ghostEps = [eps * 2, eps * 4];
                            var ghostAlpha = ['44', '22'];
                            for (var g = 0; g < ghostEps.length; g++) {
                                if (ghostEps[g] <= 2.0) {
                                    viz.drawFunction(function(x) {
                                        return deltaSeq(x, ghostEps[g], family);
                                    }, xMin, xMax, viz.colors.blue + ghostAlpha[g], 1);
                                }
                            }

                            // Labels
                            var familyLabel = family === 'gaussian' ? 'Gaussian' : (family === 'hat' ? 'Hat (rectangular)' : 'Sinc');
                            viz.screenText(familyLabel + ' delta sequence', viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('\u03b5 = ' + eps.toFixed(2), viz.width / 2, 40, viz.colors.teal, 12);

                            // Compute approximate integral
                            var area = 0;
                            var steps = 1000;
                            var dx = (xMax - xMin) / steps;
                            for (var i = 0; i <= steps; i++) {
                                var x = xMin + i * dx;
                                area += deltaSeq(x, eps, family) * dx;
                            }
                            viz.screenText('\u222b = ' + area.toFixed(3), viz.width - 70, 40, viz.colors.orange, 12);

                            // Peak height annotation
                            var peak = deltaSeq(0, eps, family);
                            if (peak < 12) {
                                var peakLabel = 'peak = ' + peak.toFixed(2);
                                viz.drawText(peakLabel, 1.5, peak * 0.8, viz.colors.teal, 10, 'left');
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the Gaussian delta sequence \\(\\delta_\\varepsilon(x) = \\frac{1}{\\varepsilon \\sqrt{2\\pi}} e^{-x^2/(2\\varepsilon^2)}\\) satisfies \\(\\int_{-\\infty}^{\\infty} \\delta_\\varepsilon(x) \\, dx = 1\\) for all \\(\\varepsilon > 0\\). (Hint: use the substitution \\(u = x/\\varepsilon\\).)',
                    hint: 'After substitution, you get the standard Gaussian integral \\(\\int_{-\\infty}^{\\infty} e^{-u^2/2} \\, du = \\sqrt{2\\pi}\\).',
                    solution: 'Substitute \\(u = x/\\varepsilon\\), so \\(dx = \\varepsilon \\, du\\). Then \\(\\int_{-\\infty}^{\\infty} \\frac{1}{\\varepsilon\\sqrt{2\\pi}} e^{-x^2/(2\\varepsilon^2)} dx = \\frac{1}{\\sqrt{2\\pi}} \\int_{-\\infty}^{\\infty} e^{-u^2/2} du = \\frac{1}{\\sqrt{2\\pi}} \\cdot \\sqrt{2\\pi} = 1\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 2: Test Functions & Distributions
        // ================================================================
        {
            id: 'sec-test-functions',
            title: 'Test Functions & Distributions',
            content: `
<h2>Test Functions and Distributions</h2>

<div class="env-block intuition">
    <div class="env-title">The Key Idea</div>
    <div class="env-body">
        <p>Instead of asking "what is the value of \\(f\\) at each point?", we ask "how does \\(f\\) act on smooth test functions?" A distribution is not defined by its pointwise values but by its <em>action</em> on test functions, through integration. This shift in perspective, from pointwise evaluation to averaged behavior, is what allows us to extend derivatives to non-smooth objects.</p>
    </div>
</div>

<h3>The Space of Test Functions \\(\\mathcal{D}(\\mathbb{R}^n)\\)</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Test Functions)</div>
    <div class="env-body">
        <p>A <strong>test function</strong> is a function \\(\\varphi : \\mathbb{R}^n \\to \\mathbb{R}\\) that is:</p>
        <ol>
            <li><strong>Infinitely differentiable</strong> (smooth): \\(\\varphi \\in C^\\infty(\\mathbb{R}^n)\\).</li>
            <li><strong>Compactly supported</strong>: \\(\\varphi(x) = 0\\) for all \\(x\\) outside some bounded set.</li>
        </ol>
        <p>The space of all test functions is denoted \\(\\mathcal{D}(\\mathbb{R}^n)\\) or \\(C_c^\\infty(\\mathbb{R}^n)\\).</p>
    </div>
</div>

<p>Test functions are smooth and vanish outside a bounded region. They are the ideal "probes": they can detect local behavior of a generalized function while avoiding boundary complications.</p>

<div class="env-block example">
    <div class="env-title">The Standard Bump Function</div>
    <div class="env-body">
        <p>The prototypical test function on \\(\\mathbb{R}\\) is</p>
        \\[
        \\varphi(x) = \\begin{cases} C \\exp\\left(-\\frac{1}{1-x^2}\\right), & |x| < 1, \\\\ 0, & |x| \\geq 1, \\end{cases}
        \\]
        <p>where \\(C\\) is chosen so that \\(\\int \\varphi = 1\\). This function is \\(C^\\infty\\) (all derivatives exist and are continuous, including at \\(|x| = 1\\)), yet it is identically zero outside \\((-1, 1)\\).</p>
        <p>The fact that such functions exist at all is non-obvious: for analytic functions, vanishing on an open set forces the function to be identically zero. Bump functions are smooth but not analytic.</p>
    </div>
</div>

<h3>Distributions: The Dual Space \\(\\mathcal{D}'(\\mathbb{R}^n)\\)</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Distribution)</div>
    <div class="env-body">
        <p>A <strong>distribution</strong> is a continuous linear functional on \\(\\mathcal{D}(\\mathbb{R}^n)\\). That is, \\(T \\in \\mathcal{D}'(\\mathbb{R}^n)\\) if:</p>
        <ol>
            <li><strong>Linearity:</strong> \\(\\langle T, \\alpha\\varphi + \\beta\\psi \\rangle = \\alpha \\langle T, \\varphi \\rangle + \\beta \\langle T, \\psi \\rangle\\) for all \\(\\varphi, \\psi \\in \\mathcal{D}\\) and \\(\\alpha, \\beta \\in \\mathbb{R}\\).</li>
            <li><strong>Continuity:</strong> If \\(\\varphi_k \\to \\varphi\\) in \\(\\mathcal{D}\\), then \\(\\langle T, \\varphi_k \\rangle \\to \\langle T, \\varphi \\rangle\\).</li>
        </ol>
        <p>We write \\(\\langle T, \\varphi \\rangle\\) for the action of \\(T\\) on \\(\\varphi\\).</p>
    </div>
</div>

<h3>Regular Distributions</h3>

<p>Every locally integrable function \\(f \\in L^1_{\\text{loc}}(\\mathbb{R}^n)\\) defines a distribution \\(T_f\\) via</p>
\\[
\\langle T_f, \\varphi \\rangle = \\int_{\\mathbb{R}^n} f(x) \\, \\varphi(x) \\, dx.
\\]
<p>Such distributions are called <strong>regular</strong>. They include all continuous functions, all \\(L^p\\) functions, and even functions with jump discontinuities (like the Heaviside step function).</p>

<div class="env-block remark">
    <div class="env-title">Not All Distributions Are Regular</div>
    <div class="env-body">
        <p>The Dirac delta \\(\\delta\\) is a distribution defined by \\(\\langle \\delta, \\varphi \\rangle = \\varphi(0)\\). It is <em>not</em> a regular distribution: there is no locally integrable function \\(f\\) such that \\(\\int f \\varphi = \\varphi(0)\\) for all test functions \\(\\varphi\\). Such distributions are called <strong>singular</strong>.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-test-function-space"></div>
`,
            visualizations: [
                {
                    id: 'viz-test-function-space',
                    title: 'Test Functions: Smooth and Compactly Supported',
                    description: 'Explore different test functions (bump functions). Each is infinitely smooth yet identically zero outside a bounded interval. Drag the width and center to see how test functions can probe any region of the real line.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 280, scale: 60
                        });

                        var center = 0;
                        var width = 1.5;
                        var order = 1;

                        VizEngine.createSlider(controls, 'center', -3, 3, center, 0.1, function(v) {
                            center = v;
                            draw();
                        });
                        VizEngine.createSlider(controls, 'width', 0.3, 3, width, 0.1, function(v) {
                            width = v;
                            draw();
                        });
                        VizEngine.createSlider(controls, 'order', 1, 5, order, 1, function(v) {
                            order = Math.round(v);
                            draw();
                        });

                        function bump(x, c, w, n) {
                            var t = (x - c) / w;
                            if (Math.abs(t) >= 1) return 0;
                            return Math.exp(-n / (1 - t * t));
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -4.5, xMax = 4.5;

                            // Show the support region
                            var ctx = viz.ctx;
                            var sl = viz.toScreen(center - width, 0);
                            var sr = viz.toScreen(center + width, 0);
                            ctx.fillStyle = viz.colors.blue + '15';
                            ctx.fillRect(sl[0], 0, sr[0] - sl[0], viz.height);

                            // Support boundary lines
                            ctx.strokeStyle = viz.colors.blue + '44';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(sl[0], 0); ctx.lineTo(sl[0], viz.height); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(sr[0], 0); ctx.lineTo(sr[0], viz.height); ctx.stroke();
                            ctx.setLineDash([]);

                            // Shade area under curve
                            viz.shadeBetween(
                                function(x) { return bump(x, center, width, order); },
                                function() { return 0; },
                                center - width, center + width,
                                viz.colors.blue + '22'
                            );

                            // Draw bump function
                            viz.drawFunction(function(x) {
                                return bump(x, center, width, order);
                            }, xMin, xMax, viz.colors.blue, 2.5);

                            // Draw first derivative
                            viz.drawFunction(function(x) {
                                var h = 1e-5;
                                return (bump(x + h, center, width, order) - bump(x - h, center, width, order)) / (2 * h);
                            }, xMin, xMax, viz.colors.teal, 1.5);

                            // Labels
                            viz.screenText('\u03c6(x) = exp(-n/(1-t\u00b2)),  t = (x-c)/w', viz.width / 2, 20, viz.colors.white, 13);
                            viz.screenText('support = [' + (center - width).toFixed(1) + ', ' + (center + width).toFixed(1) + ']', viz.width / 2, 40, viz.colors.teal, 11);

                            // Legend
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(20, viz.height - 40, 14, 3);
                            viz.screenText('\u03c6(x)', 50, viz.height - 38, viz.colors.blue, 11, 'left');
                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillRect(20, viz.height - 24, 14, 2);
                            viz.screenText("\u03c6'(x)", 50, viz.height - 22, viz.colors.teal, 11, 'left');
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the standard bump function \\(\\varphi(x) = \\begin{cases} e^{-1/(1-x^2)}, & |x|<1 \\\\ 0, & |x|\\geq 1\\end{cases}\\) is \\(C^\\infty\\) at \\(x = \\pm 1\\). (Hint: show that all derivatives of \\(e^{-1/t}\\) vanish as \\(t \\to 0^+\\).)',
                    hint: 'For \\(g(t) = e^{-1/t}\\) with \\(t > 0\\) and \\(g(t) = 0\\) for \\(t \\leq 0\\), show \\(g^{(n)}(0) = 0\\) for all \\(n\\) by induction. Then apply this with \\(t = 1 - x^2\\).',
                    solution: 'Let \\(g(t) = e^{-1/t}\\) for \\(t > 0\\), \\(g(t) = 0\\) for \\(t \\leq 0\\). For \\(t > 0\\), \\(g^{(n)}(t) = P_n(1/t) e^{-1/t}\\) for some polynomial \\(P_n\\). As \\(t \\to 0^+\\), \\(e^{-1/t}\\) decays faster than any polynomial in \\(1/t\\) grows, so \\(g^{(n)}(t) \\to 0\\). By induction on the difference quotient, \\(g^{(n)}(0) = 0\\). Since \\(\\varphi(x) = g(1-x^2)\\) and \\(1-x^2 \\to 0\\) as \\(x \\to \\pm 1\\), all derivatives of \\(\\varphi\\) match the zero function at \\(x = \\pm 1\\).'
                },
                {
                    question: 'Verify that the Dirac delta \\(\\langle \\delta, \\varphi \\rangle = \\varphi(0)\\) is linear and continuous on \\(\\mathcal{D}(\\mathbb{R})\\).',
                    hint: 'Linearity is immediate. For continuity, if \\(\\varphi_k \\to \\varphi\\) in \\(\\mathcal{D}\\), then in particular \\(\\varphi_k(0) \\to \\varphi(0)\\) (pointwise convergence is part of convergence in \\(\\mathcal{D}\\)).',
                    solution: 'Linearity: \\(\\langle \\delta, \\alpha\\varphi + \\beta\\psi\\rangle = (\\alpha\\varphi + \\beta\\psi)(0) = \\alpha\\varphi(0) + \\beta\\psi(0) = \\alpha\\langle\\delta,\\varphi\\rangle + \\beta\\langle\\delta,\\psi\\rangle\\). Continuity: convergence in \\(\\mathcal{D}\\) implies uniform convergence of all derivatives on a common compact support, so in particular \\(\\varphi_k(0) \\to \\varphi(0)\\), giving \\(\\langle \\delta, \\varphi_k \\rangle \\to \\langle \\delta, \\varphi \\rangle\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Operations on Distributions
        // ================================================================
        {
            id: 'sec-operations',
            title: 'Operations on Distributions',
            content: `
<h2>Operations on Distributions</h2>

<div class="env-block intuition">
    <div class="env-title">Transferring Operations to Test Functions</div>
    <div class="env-body">
        <p>The central principle: if an operation is well-defined on smooth functions and has a natural "integration by parts" formula, we can extend it to distributions by transferring the operation to the test function. This is why the theory works so seamlessly.</p>
    </div>
</div>

<h3>Differentiation of Distributions</h3>

<p>The most important operation. For a smooth function \\(f\\) and test function \\(\\varphi\\), integration by parts gives</p>
\\[
\\int f' \\varphi \\, dx = -\\int f \\varphi' \\, dx
\\]
<p>(the boundary terms vanish because \\(\\varphi\\) has compact support). This motivates:</p>

<div class="env-block definition">
    <div class="env-title">Definition (Distributional Derivative)</div>
    <div class="env-body">
        <p>The <strong>derivative</strong> of a distribution \\(T \\in \\mathcal{D}'\\) is the distribution \\(T'\\) defined by</p>
        \\[
        \\langle T', \\varphi \\rangle = -\\langle T, \\varphi' \\rangle \\quad \\text{for all } \\varphi \\in \\mathcal{D}.
        \\]
        <p>More generally, for a multi-index \\(\\alpha\\),</p>
        \\[
        \\langle D^\\alpha T, \\varphi \\rangle = (-1)^{|\\alpha|} \\langle T, D^\\alpha \\varphi \\rangle.
        \\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.1 (Every Distribution Is Differentiable)</div>
    <div class="env-body">
        <p>Every distribution has derivatives of all orders. Moreover, distributional differentiation is a continuous linear operation: if \\(T_k \\to T\\) in \\(\\mathcal{D}'\\), then \\(T_k' \\to T'\\) in \\(\\mathcal{D}'\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>We need to verify that \\(T'\\) defined by \\(\\langle T', \\varphi \\rangle = -\\langle T, \\varphi' \\rangle\\) is indeed a distribution. Linearity: \\(\\langle T', \\alpha\\varphi + \\beta\\psi \\rangle = -\\langle T, \\alpha\\varphi' + \\beta\\psi' \\rangle = \\alpha\\langle T', \\varphi \\rangle + \\beta\\langle T', \\psi \\rangle\\). Continuity: if \\(\\varphi_k \\to \\varphi\\) in \\(\\mathcal{D}\\), then \\(\\varphi_k' \\to \\varphi'\\) in \\(\\mathcal{D}\\), so \\(\\langle T, \\varphi_k' \\rangle \\to \\langle T, \\varphi' \\rangle\\), hence \\(\\langle T', \\varphi_k \\rangle \\to \\langle T', \\varphi \\rangle\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<p>This is remarkable: in classical analysis, differentiability imposes strong regularity. In distribution theory, <em>every</em> distribution is infinitely differentiable. The price: the derivatives are also distributions, not necessarily functions.</p>

<h3>Multiplication by Smooth Functions</h3>

<div class="env-block definition">
    <div class="env-title">Definition</div>
    <div class="env-body">
        <p>If \\(\\psi \\in C^\\infty\\) and \\(T \\in \\mathcal{D}'\\), their product \\(\\psi T\\) is defined by</p>
        \\[
        \\langle \\psi T, \\varphi \\rangle = \\langle T, \\psi \\varphi \\rangle.
        \\]
    </div>
</div>

<p>This is well-defined because \\(\\psi \\varphi \\in \\mathcal{D}\\) whenever \\(\\varphi \\in \\mathcal{D}\\). Note: we cannot multiply two arbitrary distributions. The product \\(\\delta(x) \\cdot (1/x)\\) is not well-defined in distribution theory.</p>

<h3>Convolution</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Convolution with a Distribution)</div>
    <div class="env-body">
        <p>If \\(T \\in \\mathcal{D}'\\) has compact support (written \\(T \\in \\mathcal{E}'\\)) and \\(f \\in C^\\infty\\), the convolution is</p>
        \\[
        (T * f)(x) = \\langle T_y, f(x - y) \\rangle.
        \\]
        <p>In particular, \\(\\delta * f = f\\) (the delta is the identity for convolution), and \\(\\delta' * f = f'\\) (convolution with \\(\\delta'\\) differentiates).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">The Leibniz Rule for Distributions</div>
    <div class="env-body">
        <p>The product rule extends: \\((\\psi T)' = \\psi' T + \\psi T'\\). Proof:</p>
        \\[
        \\langle (\\psi T)', \\varphi \\rangle = -\\langle \\psi T, \\varphi' \\rangle = -\\langle T, \\psi \\varphi' \\rangle = -\\langle T, (\\psi\\varphi)' - \\psi'\\varphi \\rangle = \\langle T', \\psi\\varphi \\rangle + \\langle T, \\psi'\\varphi \\rangle = \\langle \\psi T', \\varphi \\rangle + \\langle \\psi' T, \\varphi \\rangle.
        \\]
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-heaviside-derivative"></div>
`,
            visualizations: [
                {
                    id: 'viz-heaviside-derivative',
                    title: "Heaviside's Derivative Is the Dirac Delta",
                    description: "The Heaviside step function \\(H(x) = \\begin{cases} 0, & x < 0 \\\\ 1, & x > 0 \\end{cases}\\) has no classical derivative at \\(x=0\\). But distributionally, \\(H' = \\delta\\). Watch how integration by parts reveals this: \\(\\int H \\varphi' \\, dx = -\\varphi(0)\\), which is exactly \\(-\\langle \\delta, \\varphi \\rangle\\).",
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 260, scale: 60
                        });

                        var epsVal = 0.3;
                        VizEngine.createSlider(controls, 'smoothing \u03b5', 0.02, 1.0, epsVal, 0.02, function(v) {
                            epsVal = v;
                            draw();
                        });

                        function heaviside(x) { return x > 0 ? 1 : 0; }
                        function smoothH(x, e) {
                            // Sigmoid approximation
                            return 1 / (1 + Math.exp(-x / e));
                        }
                        function smoothHDeriv(x, e) {
                            var s = smoothH(x, e);
                            return s * (1 - s) / e;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -4, xMax = 4;

                            // Draw H(x) as step
                            viz.drawFunction(function(x) {
                                return x < -0.01 ? 0 : (x > 0.01 ? 1 : 0.5);
                            }, xMin, xMax, viz.colors.blue, 2.5, 400);

                            // Draw smooth approximation H_eps
                            viz.drawFunction(function(x) {
                                return smoothH(x, epsVal);
                            }, xMin, xMax, viz.colors.teal, 1.5, 400);

                            // Draw derivative of smooth approximation (approaches delta)
                            viz.shadeBetween(
                                function(x) { return smoothHDeriv(x, epsVal); },
                                function() { return 0; },
                                -3, 3,
                                viz.colors.orange + '22'
                            );
                            viz.drawFunction(function(x) {
                                return smoothHDeriv(x, epsVal);
                            }, xMin, xMax, viz.colors.orange, 2, 400);

                            // Labels
                            viz.screenText("H'(x) = \u03b4(x) in the distributional sense", viz.width / 2, 20, viz.colors.white, 13);

                            // Legend
                            var ctx = viz.ctx;
                            var ly = viz.height - 50;
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(30, ly, 14, 3);
                            viz.screenText('H(x)', 60, ly + 2, viz.colors.blue, 11, 'left');

                            ctx.fillStyle = viz.colors.teal;
                            ctx.fillRect(130, ly, 14, 2);
                            viz.screenText('H\u2091(x)', 160, ly + 2, viz.colors.teal, 11, 'left');

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(250, ly, 14, 3);
                            viz.screenText("H'\u2091(x) \u2192 \u03b4", 280, ly + 2, viz.colors.orange, 11, 'left');

                            // Integration by parts annotation
                            viz.screenText('\u222b H\u03c6\' dx = -\u03c6(0) = -\u27e8\u03b4, \u03c6\u27e9', viz.width / 2, viz.height - 18, viz.colors.teal, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute the distributional derivative of \\(f(x) = \\max(x, 0) = x^+\\). Express the answer as a regular distribution.',
                    hint: 'Use the definition: \\(\\langle f\', \\varphi \\rangle = -\\int_0^\\infty x \\, \\varphi\'(x) \\, dx\\). Integrate by parts.',
                    solution: '\\(\\langle f\', \\varphi \\rangle = -\\langle f, \\varphi\' \\rangle = -\\int_0^\\infty x \\varphi\'(x)\\,dx\\). Integrating by parts: \\(= -[x\\varphi(x)]_0^\\infty + \\int_0^\\infty \\varphi(x)\\,dx = \\int_0^\\infty \\varphi(x)\\,dx = \\langle H, \\varphi \\rangle\\). So \\((x^+)\' = H(x)\\), the Heaviside function.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: The Dirac Delta
        // ================================================================
        {
            id: 'sec-delta',
            title: 'The Dirac Delta',
            content: `
<h2>The Dirac Delta Distribution</h2>

<div class="env-block intuition">
    <div class="env-title">The Ultimate Point Probe</div>
    <div class="env-body">
        <p>The Dirac delta \\(\\delta\\) is the distribution that "samples" a test function at a single point. It models an instantaneous impulse, a point charge, a unit mass concentrated at a single location. Despite not being a function, it is arguably the most useful object in all of mathematical physics.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Dirac Delta)</div>
    <div class="env-body">
        <p>The <strong>Dirac delta distribution</strong> \\(\\delta \\in \\mathcal{D}'(\\mathbb{R}^n)\\) is defined by</p>
        \\[
        \\langle \\delta, \\varphi \\rangle = \\varphi(0).
        \\]
        <p>More generally, the delta centered at \\(a\\) is \\(\\langle \\delta_a, \\varphi \\rangle = \\varphi(a)\\).</p>
    </div>
</div>

<h3>The Sifting Property</h3>

<p>The formal integral notation \\(\\int \\delta(x - a) f(x) \\, dx = f(a)\\) is the <strong>sifting property</strong>. In distribution language, this is simply the definition: \\(\\langle \\delta_a, f \\rangle = f(a)\\). The delta "sifts out" the value of \\(f\\) at the point \\(a\\).</p>

<h3>Derivatives of the Delta</h3>

<p>Since every distribution is differentiable, we can compute \\(\\delta'\\):</p>
\\[
\\langle \\delta', \\varphi \\rangle = -\\langle \\delta, \\varphi' \\rangle = -\\varphi'(0).
\\]
<p>The \\(k\\)-th derivative of the delta is</p>
\\[
\\langle \\delta^{(k)}, \\varphi \\rangle = (-1)^k \\varphi^{(k)}(0).
\\]

<div class="env-block example">
    <div class="env-title">The Derivative of the Dirac Delta</div>
    <div class="env-body">
        <p>\\(\\delta'\\) is a "dipole": it acts by sampling the negative of the first derivative at the origin. As a sequence, \\(\\delta'_\\varepsilon(x) = -(d/dx) \\delta_\\varepsilon(x)\\) looks like a positive spike next to a negative spike, with the pair becoming infinitely narrow and tall.</p>
    </div>
</div>

<h3>Key Identities</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 16.2 (Properties of the Dirac Delta)</div>
    <div class="env-body">
        <ol>
            <li>\\(x \\cdot \\delta(x) = 0\\) (as a distribution). Proof: \\(\\langle x\\delta, \\varphi \\rangle = \\langle \\delta, x\\varphi \\rangle = 0 \\cdot \\varphi(0) = 0\\).</li>
            <li>\\(x \\cdot \\delta'(x) = -\\delta(x)\\). Proof: \\(\\langle x\\delta', \\varphi \\rangle = \\langle \\delta', x\\varphi \\rangle = -(x\\varphi)'|_{x=0} = -\\varphi(0) - 0 = -\\langle \\delta, \\varphi \\rangle\\).</li>
            <li>\\(\\delta(ax) = \\frac{1}{|a|} \\delta(x)\\) for \\(a \\neq 0\\). This is the scaling property.</li>
            <li>\\(f(x) \\delta(x) = f(0) \\delta(x)\\) for \\(f \\in C^\\infty\\).</li>
        </ol>
    </div>
</div>

<h3>Connection to Green's Functions</h3>

<p>Recall from Chapter 12 that a Green's function \\(G(x, \\xi)\\) satisfies \\(LG = \\delta_\\xi\\) for a differential operator \\(L\\). In distribution language, this is a precise equation: \\(G\\) is a distributional (fundamental) solution of the PDE with a delta source. The solution to \\(Lu = f\\) is then given by convolution: \\(u = G * f\\).</p>

<div class="viz-placeholder" data-viz="viz-weak-derivative"></div>
`,
            visualizations: [
                {
                    id: 'viz-weak-derivative',
                    title: 'Weak Derivative: |x| Has Derivative sgn(x)',
                    description: 'The function \\(|x|\\) is not differentiable at \\(x = 0\\) in the classical sense, but its weak (distributional) derivative is the sign function \\(\\operatorname{sgn}(x)\\). This visualization shows the function, its weak derivative, and a smoothed approximation whose classical derivative approaches \\(\\operatorname{sgn}(x)\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 240, scale: 50
                        });

                        var epsVal = 0.5;
                        VizEngine.createSlider(controls, 'smoothing \u03b5', 0.02, 2.0, epsVal, 0.02, function(v) {
                            epsVal = v;
                            draw();
                        });

                        function absSmooth(x, e) {
                            return Math.sqrt(x * x + e * e);
                        }
                        function absDerivSmooth(x, e) {
                            return x / Math.sqrt(x * x + e * e);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -4.5, xMax = 4.5;

                            // Draw |x|
                            viz.drawFunction(Math.abs, xMin, xMax, viz.colors.blue, 2.5);

                            // Draw smooth approximation
                            viz.drawFunction(function(x) {
                                return absSmooth(x, epsVal);
                            }, xMin, xMax, viz.colors.blue + '66', 1.5);

                            // Draw sgn(x) as step
                            viz.drawFunction(function(x) {
                                return x < -0.01 ? -1 : (x > 0.01 ? 1 : 0);
                            }, xMin, xMax, viz.colors.orange, 2.5, 400);

                            // Draw smooth derivative
                            viz.drawFunction(function(x) {
                                return absDerivSmooth(x, epsVal);
                            }, xMin, xMax, viz.colors.orange + '66', 1.5);

                            // Highlight the non-differentiable point
                            viz.drawPoint(0, 0, viz.colors.red, 'not diff.', 5);

                            // Labels
                            viz.screenText('|x| and its weak derivative sgn(x)', viz.width / 2, 20, viz.colors.white, 13);

                            var ctx = viz.ctx;
                            var ly = viz.height - 40;
                            ctx.fillStyle = viz.colors.blue;
                            ctx.fillRect(30, ly, 14, 3);
                            viz.screenText('|x|', 60, ly + 2, viz.colors.blue, 11, 'left');

                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillRect(130, ly, 14, 3);
                            viz.screenText('sgn(x)', 160, ly + 2, viz.colors.orange, 11, 'left');

                            viz.screenText('(dashed = smooth approx, \u03b5=' + epsVal.toFixed(2) + ')', viz.width / 2, viz.height - 15, viz.colors.text, 10);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove that \\(x \\delta\'(x) = -\\delta(x)\\) by computing \\(\\langle x\\delta\', \\varphi \\rangle\\) for an arbitrary test function \\(\\varphi\\).',
                    hint: 'Use the definition of multiplication by a smooth function: \\(\\langle x\\delta\', \\varphi \\rangle = \\langle \\delta\', x\\varphi \\rangle\\). Then apply the definition of \\(\\delta\'\\).',
                    solution: '\\(\\langle x\\delta\', \\varphi \\rangle = \\langle \\delta\', x\\varphi \\rangle = -(x\\varphi)\'(0) = -(\\varphi(0) + 0 \\cdot \\varphi\'(0)) = -\\varphi(0) = -\\langle \\delta, \\varphi \\rangle\\). Since this holds for all \\(\\varphi \\in \\mathcal{D}\\), we have \\(x\\delta\' = -\\delta\\).'
                },
                {
                    question: 'Compute the distributional derivative of \\(\\ln|x|\\). (Hint: the answer is the principal value distribution \\(\\operatorname{p.v.}(1/x)\\).)',
                    hint: 'For \\(\\varphi \\in \\mathcal{D}\\), compute \\(\\langle (\\ln|x|)\', \\varphi \\rangle = -\\int \\ln|x| \\, \\varphi\'(x) \\, dx\\). Split into \\((-\\infty, -\\varepsilon)\\) and \\((\\varepsilon, \\infty)\\), integrate by parts, and take \\(\\varepsilon \\to 0\\).',
                    solution: '\\(-\\int \\ln|x|\\,\\varphi\'\\,dx = -\\lim_{\\varepsilon\\to 0}\\left(\\int_{-\\infty}^{-\\varepsilon} + \\int_\\varepsilon^\\infty\\right) \\ln|x|\\,\\varphi\'\\,dx\\). Integrating by parts: \\(= \\lim_{\\varepsilon\\to 0}\\left[\\left(\\int_{|x|>\\varepsilon} \\frac{\\varphi(x)}{x}\\,dx\\right) - \\ln\\varepsilon(\\varphi(\\varepsilon) + \\varphi(-\\varepsilon)) + \\cdots\\right]\\). The boundary terms cancel by symmetry, leaving \\(\\operatorname{p.v.}\\int \\frac{\\varphi(x)}{x}\\,dx\\). So \\((\\ln|x|)\' = \\operatorname{p.v.}(1/x)\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Weak Solutions of PDEs
        // ================================================================
        {
            id: 'sec-weak-solutions',
            title: 'Weak Solutions of PDEs',
            content: `
<h2>Weak Solutions of PDEs</h2>

<div class="env-block intuition">
    <div class="env-title">The Idea</div>
    <div class="env-body">
        <p>A <em>classical</em> solution of a PDE satisfies the equation pointwise and has all required derivatives in the classical sense. A <em>weak</em> solution satisfies an integrated (distributional) form of the PDE. The key tool is integration by parts: multiply the PDE by a test function, integrate, and transfer derivatives from the solution to the test function.</p>
    </div>
</div>

<h3>Weak Formulation by Example</h3>

<p>Consider the Poisson equation \\(-\\Delta u = f\\) on a domain \\(\\Omega \\subset \\mathbb{R}^n\\) with \\(u = 0\\) on \\(\\partial\\Omega\\). A classical solution requires \\(u \\in C^2(\\Omega)\\). Multiplying by \\(\\varphi \\in C_c^\\infty(\\Omega)\\) and integrating:</p>
\\[
-\\int_\\Omega (\\Delta u) \\varphi \\, dx = \\int_\\Omega f \\varphi \\, dx.
\\]
<p>Integration by parts (Green's first identity) gives</p>
\\[
\\int_\\Omega \\nabla u \\cdot \\nabla \\varphi \\, dx = \\int_\\Omega f \\varphi \\, dx
\\]
<p>for all \\(\\varphi \\in C_c^\\infty(\\Omega)\\). This makes sense as long as \\(u\\) has one (weak) derivative, not two classical ones. We have halved the regularity requirement.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Weak Solution of Poisson's Equation)</div>
    <div class="env-body">
        <p>A function \\(u \\in H_0^1(\\Omega)\\) is a <strong>weak solution</strong> of \\(-\\Delta u = f\\) (with \\(f \\in L^2(\\Omega)\\)) if</p>
        \\[
        \\int_\\Omega \\nabla u \\cdot \\nabla \\varphi \\, dx = \\int_\\Omega f \\varphi \\, dx \\quad \\text{for all } \\varphi \\in H_0^1(\\Omega).
        \\]
        <p>Here \\(H_0^1(\\Omega)\\) is the Sobolev space of functions with one weak derivative in \\(L^2\\) that vanish on \\(\\partial\\Omega\\) (Chapter 17).</p>
    </div>
</div>

<h3>Weak Solutions for Conservation Laws</h3>

<p>For a scalar conservation law \\(u_t + f(u)_x = 0\\), multiplying by a test function \\(\\varphi \\in C_c^\\infty(\\mathbb{R} \\times (0,\\infty))\\) and integrating by parts:</p>
\\[
\\int_0^\\infty \\int_{-\\infty}^{\\infty} \\left[ u \\, \\varphi_t + f(u) \\, \\varphi_x \\right] dx \\, dt + \\int_{-\\infty}^{\\infty} u_0(x) \\varphi(x, 0) \\, dx = 0.
\\]

<div class="env-block definition">
    <div class="env-title">Definition (Weak Solution of a Conservation Law)</div>
    <div class="env-body">
        <p>A bounded measurable function \\(u\\) is a <strong>weak solution</strong> of \\(u_t + f(u)_x = 0\\) with initial data \\(u_0\\) if the above integral identity holds for all \\(\\varphi \\in C_c^\\infty(\\mathbb{R} \\times [0,\\infty))\\).</p>
    </div>
</div>

<h3>The Rankine-Hugoniot Condition</h3>

<p>If a weak solution has a jump discontinuity along a curve \\(x = s(t)\\), the <strong>Rankine-Hugoniot condition</strong> relates the shock speed to the jump:</p>
\\[
s'(t) = \\frac{f(u^+) - f(u^-)}{u^+ - u^-}
\\]
<p>where \\(u^\\pm\\) are the values of \\(u\\) on either side of the shock. For Burgers' equation \\(f(u) = u^2/2\\), this gives \\(s' = (u^+ + u^-)/2\\).</p>

<div class="env-block remark">
    <div class="env-title">Uniqueness and Entropy</div>
    <div class="env-body">
        <p>Weak solutions of conservation laws are generally <strong>not unique</strong>. Additional criteria, called <strong>entropy conditions</strong>, are needed to select the physically relevant solution. The Lax entropy condition requires that characteristics flow <em>into</em> the shock, not out of it: \\(f'(u^-) > s' > f'(u^+)\\). This is connected to the second law of thermodynamics: entropy must increase across a shock.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-weak-solution-burgers"></div>
`,
            visualizations: [
                {
                    id: 'viz-weak-solution-burgers',
                    title: "Weak Solution of Burgers' Equation: Shock Formation",
                    description: "Burgers' equation \\(u_t + u u_x = 0\\) develops shocks from smooth initial data. The classical solution breaks down, but a weak solution (with a moving discontinuity satisfying the Rankine-Hugoniot condition) continues beyond the shock time. Watch the shock form and propagate.",
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 100, originY: 280, scale: 50
                        });

                        var time = 0;
                        var animating = false;
                        var animId = null;

                        VizEngine.createSlider(controls, 'time t', 0, 3.0, time, 0.01, function(v) {
                            time = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) { animating = false; return; }
                            animating = true;
                            time = 0;
                            function step() {
                                if (!animating || time > 3.0) { animating = false; return; }
                                time += 0.015;
                                draw();
                                animId = requestAnimationFrame(step);
                            }
                            step();
                        });

                        // Initial condition: smooth decreasing step
                        function u0(x) {
                            if (x < 0.5) return 2;
                            if (x > 1.5) return 0.5;
                            return 2 - 1.5 * (x - 0.5);
                        }

                        // Shock forms when characteristics cross
                        // For this IC, shock time ~ 0.667
                        var shockTime = 2.0 / 3.0;

                        function solution(x, t) {
                            if (t < 0.001) return u0(x);

                            if (t < shockTime) {
                                // Characteristics: x = x0 + u0(x0) * t
                                // Invert numerically
                                for (var x0 = -2; x0 < 6; x0 += 0.001) {
                                    var xChar = x0 + u0(x0) * t;
                                    if (Math.abs(xChar - x) < 0.01) return u0(x0);
                                }
                                return u0(x);
                            } else {
                                // After shock: piecewise constant with shock
                                var uL = 2, uR = 0.5;
                                var shockSpeed = (uL + uR) / 2; // = 1.25
                                var shockX = 1.0 + shockSpeed * (t - shockTime);
                                if (x < shockX - 0.01) return uL;
                                if (x > shockX + 0.01) return uR;
                                return (uL + uR) / 2;
                            }
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -1, xMax = 7;

                            // Draw solution
                            viz.drawFunction(function(x) {
                                return solution(x, time);
                            }, xMin, xMax, viz.colors.blue, 2.5, 500);

                            // Initial condition ghost
                            viz.drawFunction(u0, xMin, xMax, viz.colors.blue + '33', 1);

                            // Mark shock position after shock time
                            if (time >= shockTime) {
                                var uL = 2, uR = 0.5;
                                var shockSpeed = (uL + uR) / 2;
                                var shockX = 1.0 + shockSpeed * (time - shockTime);
                                if (shockX > xMin && shockX < xMax) {
                                    viz.drawSegment(shockX, uR, shockX, uL, viz.colors.red, 2);
                                    viz.drawPoint(shockX, (uL + uR) / 2, viz.colors.red, null, 4);
                                }
                            }

                            // Draw some characteristics
                            var ctx = viz.ctx;
                            ctx.globalAlpha = 0.3;
                            for (var x0 = -0.5; x0 <= 3; x0 += 0.25) {
                                var u0val = u0(x0);
                                var xEnd = x0 + u0val * 3.0;
                                // Map to characteristic in x-t, but show effect on u(x,t)
                                // Draw characteristic lines subtly
                                var tEnd = Math.min(3.0, time);
                                var xAt = x0 + u0val * tEnd;
                                if (tEnd > 0) {
                                    var color = u0val > 1.5 ? viz.colors.teal : viz.colors.orange;
                                    // Draw as subtle line on the x-axis region
                                    var sx0 = viz.toScreen(x0, -0.3);
                                    var sx1 = viz.toScreen(xAt, -0.3);
                                    ctx.strokeStyle = color;
                                    ctx.lineWidth = 1;
                                    ctx.beginPath();
                                    ctx.moveTo(sx0[0], sx0[1]);
                                    ctx.lineTo(sx1[0], sx1[1]);
                                    ctx.stroke();
                                    // Arrowhead
                                    ctx.fillStyle = color;
                                    ctx.beginPath();
                                    ctx.arc(sx1[0], sx1[1], 2, 0, Math.PI * 2);
                                    ctx.fill();
                                }
                            }
                            ctx.globalAlpha = 1.0;

                            // Title and info
                            var phase = time < shockTime ? 'smooth' : 'shock (weak solution)';
                            viz.screenText("Burgers' equation: u\u209C + u u\u2093 = 0", viz.width / 2, 20, viz.colors.white, 13);
                            viz.screenText('t = ' + time.toFixed(2) + '  (' + phase + ')', viz.width / 2, 40, viz.colors.teal, 11);

                            if (time >= shockTime) {
                                viz.screenText('Rankine-Hugoniot: s\' = (u\u207a + u\u207b)/2 = 1.25', viz.width / 2, viz.height - 15, viz.colors.orange, 10);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Derive the weak formulation of the heat equation \\(u_t - \\Delta u = f\\) on a domain \\(\\Omega\\) with zero Dirichlet boundary conditions. What regularity is required of \\(u\\)?',
                    hint: 'Multiply by \\(\\varphi \\in C_c^\\infty(\\Omega \\times (0,T))\\), integrate over \\(\\Omega \\times (0,T)\\), and integrate by parts in both \\(t\\) and \\(x\\).',
                    solution: 'Multiplying \\(u_t - \\Delta u = f\\) by \\(\\varphi\\) and integrating: \\(\\int_0^T \\int_\\Omega (u_t \\varphi + \\nabla u \\cdot \\nabla \\varphi) \\, dx \\, dt = \\int_0^T \\int_\\Omega f\\varphi \\, dx \\, dt\\). Integrating the \\(u_t\\) term by parts in time: \\(-\\int_0^T \\int_\\Omega u \\varphi_t \\, dx \\, dt + \\int_0^T \\int_\\Omega \\nabla u \\cdot \\nabla \\varphi \\, dx \\, dt = \\int_0^T \\int_\\Omega f\\varphi \\, dx \\, dt\\) plus initial data terms. This requires \\(u \\in L^2(0,T; H_0^1(\\Omega))\\) with \\(u_t \\in L^2(0,T; H^{-1}(\\Omega))\\).'
                },
                {
                    question: 'For Burgers\' equation with \\(u_L = 3\\) and \\(u_R = 1\\) (a shock), compute the shock speed using the Rankine-Hugoniot condition.',
                    hint: 'For \\(f(u) = u^2/2\\), the RH condition gives \\(s = (f(u_L) - f(u_R))/(u_L - u_R)\\).',
                    solution: '\\(s = \\frac{f(3) - f(1)}{3 - 1} = \\frac{9/2 - 1/2}{2} = \\frac{4}{2} = 2\\). Alternatively, for Burgers\' equation, \\(s = (u_L + u_R)/2 = (3+1)/2 = 2\\). The shock moves to the right at speed 2.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge to Sobolev Spaces
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Looking Ahead',
            content: `
<h2>Looking Ahead: From Distributions to Sobolev Spaces</h2>

<div class="env-block intuition">
    <div class="env-title">Where We Stand</div>
    <div class="env-body">
        <p>We have built a theory where every object is infinitely differentiable. This is powerful but almost too permissive: the space \\(\\mathcal{D}'\\) is enormous. For PDE theory, we need something in between, spaces of distributions with <em>just enough</em> regularity to make the PDE well-posed. This is the role of Sobolev spaces.</p>
    </div>
</div>

<h3>What We Have Accomplished</h3>

<p>This chapter established the modern framework for making sense of PDEs beyond classical solutions:</p>

<ol>
    <li><strong>Distributions</strong> generalize functions by replacing pointwise evaluation with action on test functions.</li>
    <li><strong>Every distribution is differentiable</strong>, so derivatives always exist in the distributional sense.</li>
    <li><strong>The Dirac delta</strong> is a rigorous mathematical object that models point sources and impulses.</li>
    <li><strong>Weak solutions</strong> extend the notion of PDE solution to allow discontinuities (shocks) and reduced regularity.</li>
</ol>

<h3>The Hierarchy of Function Spaces</h3>

<p>We now have a chain of inclusions:</p>
\\[
C_c^\\infty \\subset C^\\infty \\subset C^k \\subset C^0 \\subset L^p \\subset L^1_{\\text{loc}} \\subset \\mathcal{D}'
\\]
<p>Each step to the right includes more objects but provides less pointwise information. The art of modern PDE theory is finding the <em>right</em> space for each problem.</p>

<h3>Sobolev Spaces: The Bridge</h3>

<p>In Chapter 17, we will study <strong>Sobolev spaces</strong> \\(W^{k,p}(\\Omega)\\), which consist of \\(L^p\\) functions whose weak derivatives up to order \\(k\\) also belong to \\(L^p\\). These spaces are:</p>
<ul>
    <li>Structured enough to carry Banach or Hilbert space norms (enabling functional analysis tools).</li>
    <li>Flexible enough to contain non-smooth functions (allowing weak solutions).</li>
    <li>Precisely calibrated to match the regularity demands of specific PDEs.</li>
</ul>

<p>The Sobolev embedding theorems will tell us when weak differentiability implies classical differentiability, closing the circle between the modern and classical theories.</p>

<h3>Fundamental Solutions Revisited</h3>

<p>The Green's functions of Chapter 12 are now seen as fundamental solutions in the distributional sense: solutions of \\(L G = \\delta\\). The heat kernel, the Poisson kernel, and the Newton potential are all distributions that solve their respective PDEs with a delta source. Distribution theory provides the rigorous foundation for the superposition principle \\(u = G * f\\).</p>

<div class="viz-placeholder" data-viz="viz-fundamental-solution-revisited"></div>

<div class="env-block remark">
    <div class="env-title">The Grand Narrative</div>
    <div class="env-body">
        <p>With distributions and Sobolev spaces, the program initiated by Fourier, continued by Dirichlet, and formalized by Schwartz and Sobolev reaches maturity. The modern theory of PDEs operates in three steps: (1) prove existence and uniqueness of weak solutions using functional analysis (Lax-Milgram, Fredholm alternative); (2) prove regularity, showing that weak solutions are in fact classical when the data are smooth; (3) extract quantitative information. This paradigm, which we will develop in Chapters 17 and 18, is the backbone of contemporary PDE theory.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-fundamental-solution-revisited',
                    title: 'Fundamental Solution: Delta Source to Green\'s Function Response',
                    description: 'A fundamental solution \\(G\\) satisfies \\(LG = \\delta\\). For the heat equation, a delta initial condition spreads into the Gaussian heat kernel \\(G(x,t) = \\frac{1}{\\sqrt{4\\pi t}} e^{-x^2/(4t)}\\). Watch the delta "source" evolve into a smooth, spreading solution.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 300, scale: 50
                        });

                        var time = 0.1;
                        var animating = false;

                        VizEngine.createSlider(controls, 'time t', 0.01, 3.0, time, 0.01, function(v) {
                            time = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) { animating = false; return; }
                            animating = true;
                            time = 0.01;
                            function step() {
                                if (!animating || time > 3.0) { animating = false; return; }
                                time += 0.02;
                                draw();
                                requestAnimationFrame(step);
                            }
                            step();
                        });

                        function heatKernel(x, t) {
                            if (t < 0.001) return 0;
                            return (1 / Math.sqrt(4 * Math.PI * t)) * Math.exp(-x * x / (4 * t));
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -5, xMax = 5;

                            // Shade area under curve
                            viz.shadeBetween(
                                function(x) { return heatKernel(x, time); },
                                function() { return 0; },
                                xMin, xMax,
                                viz.colors.blue + '22'
                            );

                            // Ghost traces at earlier times
                            var ghostTimes = [time * 0.25, time * 0.5];
                            for (var g = 0; g < ghostTimes.length; g++) {
                                if (ghostTimes[g] > 0.005) {
                                    viz.drawFunction(function(x) {
                                        return heatKernel(x, ghostTimes[g]);
                                    }, xMin, xMax, viz.colors.teal + '33', 1);
                                }
                            }

                            // Current heat kernel
                            viz.drawFunction(function(x) {
                                return heatKernel(x, time);
                            }, xMin, xMax, viz.colors.blue, 2.5);

                            // Draw the "delta" initial condition symbolically
                            if (time < 0.15) {
                                var arrowHeight = Math.min(6, 1 / Math.sqrt(4 * Math.PI * time));
                                viz.drawSegment(0, 0, 0, Math.min(arrowHeight, 5), viz.colors.red, 2);
                                viz.drawPoint(0, Math.min(arrowHeight, 5), viz.colors.red, '\u03b4', 4);
                            }

                            // Area display
                            var area = 0;
                            var steps = 1000;
                            var dx = (xMax - xMin) / steps;
                            for (var i = 0; i <= steps; i++) {
                                area += heatKernel(xMin + i * dx, time) * dx;
                            }

                            // Labels
                            viz.screenText('Heat kernel: G(x,t) = (4\u03c0t)\u207b\u00b9\u00b2 exp(-x\u00b2/4t)', viz.width / 2, 20, viz.colors.white, 13);
                            viz.screenText('t = ' + time.toFixed(2) + '     \u222b G dx = ' + area.toFixed(3), viz.width / 2, 40, viz.colors.teal, 11);

                            // Standard deviation annotation
                            var sigma = Math.sqrt(2 * time);
                            if (sigma < 4.5) {
                                viz.drawSegment(-sigma, -0.15, sigma, -0.15, viz.colors.orange, 1.5, true);
                                viz.drawText('\u03c3 = \u221a(2t) = ' + sigma.toFixed(2), 0, -0.35, viz.colors.orange, 10);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the heat kernel \\(G(x,t) = \\frac{1}{\\sqrt{4\\pi t}} e^{-x^2/(4t)}\\) satisfies \\(G_t = G_{xx}\\) for \\(t > 0\\) and \\(G(\\cdot, t) \\to \\delta\\) as \\(t \\to 0^+\\) in the distributional sense.',
                    hint: 'For the PDE: compute \\(G_t\\) and \\(G_{xx}\\) directly. For the distributional limit: show \\(\\int G(x,t) \\varphi(x) \\, dx \\to \\varphi(0)\\) for all test functions \\(\\varphi\\).',
                    solution: 'Compute: \\(G_t = \\left(\\frac{x^2}{4t^2} - \\frac{1}{2t}\\right) G\\) and \\(G_{xx} = \\left(\\frac{x^2}{4t^2} - \\frac{1}{2t}\\right) G\\), so \\(G_t = G_{xx}\\). For the limit: \\(G(x,t)\\) is a delta sequence (Gaussian with variance \\(2t \\to 0\\)), so \\(\\int G(x,t)\\varphi(x)\\,dx \\to \\varphi(0)\\) by standard approximation arguments (substitute \\(u = x/\\sqrt{2t}\\) and use dominated convergence).'
                },
                {
                    question: 'Explain why the chain \\(C_c^\\infty \\subset C^k \\subset L^p \\subset L^1_{\\text{loc}} \\subset \\mathcal{D}\'\\) is strict at each step. Give an explicit example at each inclusion that belongs to the larger space but not the smaller one.',
                    hint: 'Think of: bump functions, polynomials, characteristic functions, \\(|x|^{-1/2}\\), and \\(\\delta\\).',
                    solution: '(1) \\(C^\\infty \\setminus C_c^\\infty\\): \\(e^x\\) is smooth but not compactly supported. (2) \\(C^0 \\setminus C^1\\): \\(|x|\\) is continuous but not differentiable at 0. (3) \\(L^p \\setminus C^0\\): the characteristic function \\(\\chi_{[0,1]}\\) is in \\(L^p\\) but not continuous. (4) \\(L^1_{\\text{loc}} \\setminus L^p\\): \\(1/\\sqrt{|x|}\\) is locally integrable but not in \\(L^1(\\mathbb{R})\\). (5) \\(\\mathcal{D}\' \\setminus L^1_{\\text{loc}}\\): the Dirac delta \\(\\delta\\) is a distribution but not a locally integrable function.'
                }
            ]
        }
    ]
});
