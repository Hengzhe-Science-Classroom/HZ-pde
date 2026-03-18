window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch05',
    number: 5,
    title: 'The Heat Equation on \u211D',
    subtitle: 'The heat kernel and infinite-speed propagation',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>From a Finite Rod to the Infinite Line</h2>

<div class="env-block intuition">
    <div class="env-title">Why the Whole Line?</div>
    <div class="env-body">
        <p>In Chapter 4, we solved the heat equation on a bounded interval \\([0, L]\\) using Fourier series. The boundary conditions at the endpoints drove the solution into a discrete superposition of sine modes. But many physical situations have no natural boundary: heat diffusing through a large metal plate, temperature spreading in the atmosphere, the blur of an ink drop in still water. When the domain is all of \\(\\mathbb{R}\\), the discrete Fourier series gives way to a continuous Fourier integral, and the solution acquires a beautiful closed-form representation through the <em>heat kernel</em>.</p>
    </div>
</div>

<p>We study the <strong>Cauchy problem</strong> for the heat equation on the real line:</p>

\\[
\\begin{cases}
u_t = k\\, u_{xx}, & x \\in \\mathbb{R},\\; t > 0, \\\\
u(x, 0) = f(x), & x \\in \\mathbb{R},
\\end{cases}
\\]

<p>where \\(k > 0\\) is the thermal diffusivity and \\(f\\) is the initial temperature distribution. There are no boundary conditions; instead, we typically require that \\(u\\) does not grow too fast as \\(|x| \\to \\infty\\).</p>

<h3>Dimensional Analysis</h3>

<p>Before deriving anything, dimensional analysis reveals the natural scaling. The heat equation \\(u_t = k\\, u_{xx}\\) balances a first time derivative against a second space derivative, so</p>

\\[
[k] = \\frac{\\text{length}^2}{\\text{time}}.
\\]

<p>The only length scale we can build from \\(x\\) and \\(t\\) that involves the diffusivity is \\(\\sqrt{kt}\\). This suggests that the fundamental solution should depend on the combination \\(\\xi = x / \\sqrt{kt}\\), a self-similar variable. We will see this is exactly what happens.</p>

<h3>What to Expect</h3>

<p>The solution on \\(\\mathbb{R}\\) reveals several phenomena that are invisible on bounded domains:</p>

<ul>
    <li><strong>Infinite speed of propagation:</strong> a localized disturbance is felt everywhere instantly (though exponentially small far away).</li>
    <li><strong>Smoothing:</strong> no matter how rough the initial data, the solution becomes infinitely differentiable for \\(t > 0\\).</li>
    <li><strong>Irreversibility:</strong> the heat equation cannot be run backward in time; information is destroyed as heat diffuses.</li>
</ul>

<p>These properties are deeply connected and all flow from the structure of the heat kernel.</p>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>Joseph Fourier derived the heat kernel in his 1822 masterwork <em>Th&eacute;orie analytique de la chaleur</em>, one of the most influential works in mathematical physics. The passage from Fourier series to Fourier integrals was itself a major conceptual advance, opening the door to harmonic analysis on non-compact domains.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Verify by direct substitution that \\(u(x,t) = e^{-\\alpha^2 k t} \\cos(\\alpha x)\\) solves the heat equation \\(u_t = k\\,u_{xx}\\) for any constant \\(\\alpha\\). What happens to this solution as \\(t \\to \\infty\\)?',
                    hint: 'Compute \\(u_t\\) and \\(u_{xx}\\) separately and check they satisfy the PDE. For the long-time behavior, examine the exponential factor.',
                    solution: 'We have \\(u_t = -\\alpha^2 k\\, e^{-\\alpha^2 k t} \\cos(\\alpha x)\\) and \\(u_{xx} = -\\alpha^2 e^{-\\alpha^2 k t} \\cos(\\alpha x)\\), so \\(u_t = k\\,u_{xx}\\). As \\(t \\to \\infty\\), the exponential factor \\(e^{-\\alpha^2 k t} \\to 0\\), so \\(u \\to 0\\) uniformly. Higher-frequency modes (larger \\(|\\alpha|\\)) decay faster, which is why the heat equation smooths out oscillations.'
                }
            ]
        },

        // ================================================================
        // SECTION 2: The Heat Kernel
        // ================================================================
        {
            id: 'sec-heat-kernel',
            title: 'The Heat Kernel',
            content: `
<h2>The Heat Kernel</h2>

<div class="env-block intuition">
    <div class="env-title">A Spreading Gaussian</div>
    <div class="env-body">
        <p>Imagine concentrating all the heat at a single point \\(x = 0\\) at time \\(t = 0\\). As time progresses, the heat spreads out in a bell-shaped curve that gets wider and shorter, always preserving the total amount of heat. This "fundamental solution" is the <em>heat kernel</em>, and it is the building block for solving the general initial-value problem.</p>
    </div>
</div>

<h3>Derivation via Self-Similarity</h3>

<p>We seek a solution to \\(u_t = k\\,u_{xx}\\) of the self-similar form</p>

\\[
u(x,t) = t^{-\\alpha}\\, g\\!\\left(\\frac{x}{\\sqrt{kt}}\\right)
\\]

<p>for some function \\(g\\) and exponent \\(\\alpha\\). Setting \\(\\xi = x/\\sqrt{kt}\\), the PDE becomes an ODE for \\(g(\\xi)\\). Conservation of total heat (\\(\\int u\\,dx = \\text{const}\\)) forces \\(\\alpha = 1/2\\). The resulting ODE is</p>

\\[
g'' + \\frac{\\xi}{2}\\,g' + \\frac{1}{2}\\,g = 0,
\\]

<p>which can be rewritten as \\((g' + \\frac{\\xi}{2} g)' = 0\\), giving \\(g(\\xi) = C \\exp(-\\xi^2/4)\\). The normalization constant \\(C\\) is fixed by requiring \\(\\int_{-\\infty}^{\\infty} u(x,t)\\,dx = 1\\).</p>

<div class="env-block definition">
    <div class="env-title">Definition (Heat Kernel)</div>
    <div class="env-body">
        <p>The <strong>heat kernel</strong> (or fundamental solution) of the heat equation on \\(\\mathbb{R}\\) is</p>
        \\[
        \\Phi(x,t) = \\frac{1}{\\sqrt{4\\pi k t}}\\, \\exp\\!\\left(-\\frac{x^2}{4kt}\\right), \\quad x \\in \\mathbb{R},\\; t > 0.
        \\]
        <p>This is a Gaussian with mean 0 and variance \\(\\sigma^2 = 2kt\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 5.1 (Properties of the Heat Kernel)</div>
    <div class="env-body">
        <p>The heat kernel \\(\\Phi(x,t)\\) satisfies:</p>
        <ol>
            <li>\\(\\Phi_t = k\\,\\Phi_{xx}\\) for all \\(x \\in \\mathbb{R}\\), \\(t > 0\\).</li>
            <li>\\(\\Phi(x,t) > 0\\) for all \\(x\\) and \\(t > 0\\).</li>
            <li>\\(\\displaystyle\\int_{-\\infty}^{\\infty} \\Phi(x,t)\\,dx = 1\\) for all \\(t > 0\\).</li>
            <li>For any \\(\\delta > 0\\), \\(\\displaystyle\\lim_{t \\to 0^+} \\int_{|x| > \\delta} \\Phi(x,t)\\,dx = 0\\).</li>
        </ol>
        <p>Properties (2)-(4) say that \\(\\Phi(\\cdot, t) \\to \\delta_0\\) as \\(t \\to 0^+\\) in the sense of distributions: the heat kernel is an <em>approximate identity</em>.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Verification of (1)</div>
    <div class="env-body">
        <p>Let \\(\\Phi = (4\\pi kt)^{-1/2} \\exp(-x^2/4kt)\\). Then:</p>
        \\[
        \\Phi_t = \\Phi \\left(-\\frac{1}{2t} + \\frac{x^2}{4kt^2}\\right), \\quad
        \\Phi_x = \\Phi \\cdot \\frac{-x}{2kt}, \\quad
        \\Phi_{xx} = \\Phi\\left(\\frac{x^2}{4k^2t^2} - \\frac{1}{2kt}\\right).
        \\]
        <p>Hence \\(k\\,\\Phi_{xx} = \\Phi\\left(\\frac{x^2}{4kt^2} - \\frac{1}{2t}\\right) = \\Phi_t\\). \\(\\checkmark\\)</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="viz-placeholder" data-viz="viz-heat-kernel"></div>
`,
            visualizations: [
                {
                    id: 'viz-heat-kernel',
                    title: 'The Heat Kernel \\(\\Phi(x,t)\\)',
                    description: 'Watch the Gaussian spread and flatten as time increases. The total area under the curve is always 1. Drag the time slider to see how the width grows as \\(\\sqrt{t}\\) while the height decays as \\(1/\\sqrt{t}\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 300, scale: 40
                        });

                        var tVal = 0.5;
                        var kVal = 1.0;
                        var animating = false;
                        var animId = null;

                        VizEngine.createSlider(controls, 't', 0.01, 3.0, tVal, 0.01, function(v) {
                            tVal = v;
                            draw();
                        });
                        VizEngine.createSlider(controls, 'k', 0.2, 3.0, kVal, 0.1, function(v) {
                            kVal = v;
                            draw();
                        });
                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) {
                                animating = false;
                                if (animId) cancelAnimationFrame(animId);
                                return;
                            }
                            animating = true;
                            tVal = 0.01;
                            function step() {
                                if (!animating) return;
                                tVal += 0.008;
                                if (tVal > 3.0) { animating = false; return; }
                                draw();
                                animId = requestAnimationFrame(step);
                            }
                            step();
                        });

                        function heatKernel(x, t, k) {
                            return Math.exp(-x * x / (4 * k * t)) / Math.sqrt(4 * Math.PI * k * t);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -7, xMax = 7;
                            viz.drawFunction(function(x) {
                                return heatKernel(x, tVal, kVal);
                            }, xMin, xMax, viz.colors.blue, 2.5);

                            // Show sigma lines
                            var sigma = Math.sqrt(2 * kVal * tVal);
                            viz.drawSegment(-sigma, 0, -sigma, heatKernel(-sigma, tVal, kVal), viz.colors.teal + '88', 1, true);
                            viz.drawSegment(sigma, 0, sigma, heatKernel(sigma, tVal, kVal), viz.colors.teal + '88', 1, true);

                            // Labels
                            viz.screenText('\u03A6(x, t) = (4\u03C0kt)\u207B\u00B9\u2044\u00B2 exp(-x\u00B2/4kt)', viz.width / 2, 20, viz.colors.white, 13);
                            viz.screenText('t = ' + tVal.toFixed(2) + '   k = ' + kVal.toFixed(1), viz.width / 2, 40, viz.colors.teal, 12);
                            viz.screenText('\u03C3 = \u221A(2kt) = ' + sigma.toFixed(2), viz.width / 2, 56, viz.colors.text, 11);
                            viz.screenText('peak = ' + heatKernel(0, tVal, kVal).toFixed(3), viz.width / 2, 70, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify that \\(\\int_{-\\infty}^{\\infty} \\Phi(x,t)\\,dx = 1\\) for all \\(t > 0\\) by making the substitution \\(\\xi = x / \\sqrt{4kt}\\).',
                    hint: 'After substitution, you get the Gaussian integral \\(\\int_{-\\infty}^{\\infty} e^{-\\xi^2}\\,d\\xi = \\sqrt{\\pi}\\).',
                    solution: 'Let \\(\\xi = x / \\sqrt{4kt}\\), so \\(dx = \\sqrt{4kt}\\,d\\xi\\). Then \\(\\int \\Phi\\,dx = \\frac{1}{\\sqrt{4\\pi kt}} \\int e^{-\\xi^2} \\sqrt{4kt}\\,d\\xi = \\frac{1}{\\sqrt{\\pi}} \\int_{-\\infty}^{\\infty} e^{-\\xi^2}\\,d\\xi = \\frac{\\sqrt{\\pi}}{\\sqrt{\\pi}} = 1\\).'
                },
                {
                    question: 'Show that the variance of \\(\\Phi(x,t)\\), viewed as a probability density in \\(x\\), equals \\(2kt\\). What does this say physically about the spread of heat?',
                    hint: 'Compute \\(\\int x^2 \\Phi(x,t)\\,dx\\) using the known second moment of a Gaussian.',
                    solution: '\\(\\Phi(x,t)\\) is a Gaussian with mean 0 and variance \\(\\sigma^2 = 2kt\\). By the known formula \\(\\int x^2 \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-x^2/2\\sigma^2}dx = \\sigma^2\\), we get \\(\\text{Var} = 2kt\\). Physically, the "standard deviation of heat spread" grows as \\(\\sqrt{2kt}\\), so heat diffuses proportional to the square root of time, not linearly. This sub-linear spreading is a hallmark of diffusive processes.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Solution by Convolution
        // ================================================================
        {
            id: 'sec-convolution',
            title: 'Solution by Convolution',
            content: `
<h2>Solution by Convolution</h2>

<div class="env-block intuition">
    <div class="env-title">Superposition of Point Sources</div>
    <div class="env-body">
        <p>If we know how heat diffuses from a single point source (the heat kernel \\(\\Phi\\)), we can solve the general problem by <em>superposition</em>: each point \\(y\\) of the initial profile \\(f(y)\\) acts as a point source of strength \\(f(y)\\,dy\\), and the total solution is the sum (integral) of all these contributions.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 5.2 (Solution of the Cauchy Problem)</div>
    <div class="env-body">
        <p>If \\(f\\) is bounded and continuous on \\(\\mathbb{R}\\), then the function</p>
        \\[
        u(x,t) = (\\Phi * f)(x,t) = \\int_{-\\infty}^{\\infty} \\Phi(x - y, t)\\, f(y)\\, dy = \\frac{1}{\\sqrt{4\\pi kt}} \\int_{-\\infty}^{\\infty} e^{-(x-y)^2/4kt}\\, f(y)\\, dy
        \\]
        <p>satisfies:</p>
        <ol>
            <li>\\(u \\in C^\\infty(\\mathbb{R} \\times (0,\\infty))\\).</li>
            <li>\\(u_t = k\\,u_{xx}\\) for \\(x \\in \\mathbb{R}\\), \\(t > 0\\).</li>
            <li>\\(\\displaystyle\\lim_{(x,t) \\to (x_0, 0^+)} u(x,t) = f(x_0)\\) for each \\(x_0\\) where \\(f\\) is continuous.</li>
        </ol>
    </div>
</div>

<p>The convolution formula is a direct consequence of linearity: the heat equation is linear, and \\(\\Phi(x-y,t)\\) solves it for each fixed \\(y\\). Integrating against \\(f(y)\\) produces another solution.</p>

<div class="env-block proof">
    <div class="env-title">Proof Sketch of (3)</div>
    <div class="env-body">
        <p>Since \\(\\Phi(\\cdot,t)\\) is an approximate identity (Theorem 5.1), the convolution \\(\\Phi * f\\) converges to \\(f\\) as \\(t \\to 0^+\\) at every continuity point. More precisely, for any \\(\\varepsilon > 0\\), choose \\(\\delta\\) so that \\(|f(y) - f(x_0)| < \\varepsilon\\) when \\(|y - x_0| < \\delta\\). Then</p>
        \\[
        |u(x_0,t) - f(x_0)| = \\left| \\int \\Phi(x_0 - y,t) [f(y) - f(x_0)]\\,dy \\right| \\leq \\varepsilon \\cdot 1 + 2\\|f\\|_\\infty \\int_{|y-x_0|>\\delta} \\Phi(x_0-y,t)\\,dy.
        \\]
        <p>The second integral vanishes as \\(t \\to 0^+\\) by property (4) of the heat kernel.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>The Convolution Viewpoint</h3>

<p>Convolution with the heat kernel is a <em>Gaussian blur</em>: the initial profile is smeared by a Gaussian of width \\(\\sigma = \\sqrt{2kt}\\). In image processing, this is exactly the operation used to blur an image. The heat equation is nature's blur filter.</p>

<div class="env-block example">
    <div class="env-title">Example: Gaussian Initial Data</div>
    <div class="env-body">
        <p>If \\(f(x) = \\frac{1}{\\sqrt{2\\pi a^2}} e^{-x^2/2a^2}\\) is itself a Gaussian of variance \\(a^2\\), then</p>
        \\[
        u(x,t) = \\frac{1}{\\sqrt{2\\pi(a^2 + 2kt)}} \\exp\\!\\left(-\\frac{x^2}{2(a^2 + 2kt)}\\right).
        \\]
        <p>The solution is a Gaussian at all times, with variance \\(a^2 + 2kt\\) that grows linearly in \\(t\\). The convolution of two Gaussians is again a Gaussian, with variances adding.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-convolution-heat"></div>
`,
            visualizations: [
                {
                    id: 'viz-convolution-heat',
                    title: 'Convolution: Initial Profile Diffuses',
                    description: 'Choose an initial temperature profile \\(f(x)\\) and watch it evolve under the heat equation. The solution is the convolution \\(u = \\Phi * f\\). Notice how sharp features smooth out rapidly.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 280, scale: 40
                        });

                        var tVal = 0.0;
                        var kVal = 1.0;
                        var profileIdx = 0;
                        var profiles = [
                            { name: 'Two bumps', fn: function(x) { return Math.exp(-(x-2)*(x-2)/0.5) + 0.7*Math.exp(-(x+2)*(x+2)/0.3); } },
                            { name: 'Square pulse', fn: function(x) { return (Math.abs(x) < 1.5) ? 1.0 : 0.0; } },
                            { name: 'Triangle', fn: function(x) { return Math.max(0, 1 - Math.abs(x)); } },
                            { name: 'Sine packet', fn: function(x) { return Math.exp(-x*x/4) * Math.cos(3*x); } }
                        ];

                        var tSlider = VizEngine.createSlider(controls, 't', 0.0, 3.0, tVal, 0.01, function(v) {
                            tVal = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Next profile', function() {
                            profileIdx = (profileIdx + 1) % profiles.length;
                            draw();
                        });

                        var animating = false;
                        var animId = null;
                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) { animating = false; if (animId) cancelAnimationFrame(animId); return; }
                            animating = true;
                            tVal = 0.0;
                            function step() {
                                if (!animating) return;
                                tVal += 0.006;
                                if (tVal > 3.0) { animating = false; return; }
                                tSlider.value = tVal;
                                tSlider.dispatchEvent(new Event('input'));
                                draw();
                                animId = requestAnimationFrame(step);
                            }
                            step();
                        });

                        function convolve(f, x, t, k) {
                            if (t < 1e-6) return f(x);
                            var s = Math.sqrt(4 * k * t);
                            var N = 200;
                            var range = 5 * s;
                            var dy = 2 * range / N;
                            var sum = 0;
                            for (var i = 0; i <= N; i++) {
                                var y = x - range + i * dy;
                                var phi = Math.exp(-(x - y) * (x - y) / (4 * k * t)) / (s * Math.sqrt(Math.PI));
                                sum += phi * f(y) * dy;
                            }
                            return sum;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var f = profiles[profileIdx].fn;
                            var xMin = -6, xMax = 6;

                            // Initial profile (ghost)
                            viz.drawFunction(function(x) { return f(x); }, xMin, xMax, viz.colors.text + '44', 1.5);

                            // Solution at time t
                            viz.drawFunction(function(x) {
                                return convolve(f, x, tVal, kVal);
                            }, xMin, xMax, viz.colors.blue, 2.5);

                            viz.screenText('u(x,t) = \u03A6 * f', viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('Profile: ' + profiles[profileIdx].name + '   t = ' + tVal.toFixed(2), viz.width / 2, 40, viz.colors.teal, 12);
                            viz.screenText('gray = f(x), blue = u(x,t)', viz.width / 2, viz.height - 15, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute the solution \\(u(x,t)\\) when \\(f(x) = H(x) = \\begin{cases} 1 & x \\geq 0 \\\\ 0 & x < 0 \\end{cases}\\) is the Heaviside step function. Express your answer in terms of the error function \\(\\operatorname{erf}(z) = \\frac{2}{\\sqrt{\\pi}} \\int_0^z e^{-s^2}\\,ds\\).',
                    hint: 'Substitute into the convolution formula and use the substitution \\(s = (y - x)/\\sqrt{4kt}\\).',
                    solution: '\\(u(x,t) = \\int_0^\\infty \\Phi(x-y,t)\\,dy = \\frac{1}{2}\\left[1 + \\operatorname{erf}\\!\\left(\\frac{x}{\\sqrt{4kt}}\\right)\\right]\\). This is a smoothed step that transitions from 0 to 1 over a region of width \\(\\sim \\sqrt{kt}\\) around \\(x = 0\\). The step is infinitely sharp at \\(t = 0\\) and progressively smoothed for \\(t > 0\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Properties
        // ================================================================
        {
            id: 'sec-properties',
            title: 'Properties',
            content: `
<h2>Properties of the Heat Equation on \\(\\mathbb{R}\\)</h2>

<p>The solution formula \\(u = \\Phi * f\\) reveals several remarkable properties that distinguish the heat equation from, say, the wave equation.</p>

<h3>Infinite Smoothing</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 5.3 (Smoothing)</div>
    <div class="env-body">
        <p>If \\(f \\in L^\\infty(\\mathbb{R})\\) (bounded and measurable), then \\(u(x,t) = (\\Phi * f)(x,t)\\) is \\(C^\\infty\\) for all \\(t > 0\\). Derivatives of \\(u\\) can be computed by differentiating under the integral sign, landing on \\(\\Phi\\).</p>
    </div>
</div>

<p>This is striking: the initial data \\(f\\) can be discontinuous, or even just bounded and measurable, and yet the solution is infinitely smooth for any positive time. The heat equation is an <em>infinite-order smoother</em>. Contrast this with the wave equation, which propagates singularities without smoothing them.</p>

<h3>Infinite Speed of Propagation</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 5.4 (Infinite Speed of Propagation)</div>
    <div class="env-body">
        <p>Suppose \\(f \\geq 0\\) and \\(f \\not\\equiv 0\\). Then \\(u(x,t) > 0\\) for all \\(x \\in \\mathbb{R}\\) and all \\(t > 0\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Since \\(f \\geq 0\\) and \\(f\\) is not identically zero, there exists an interval \\([a,b]\\) where \\(f(y) \\geq c > 0\\). Then for any \\(x \\in \\mathbb{R}\\) and \\(t > 0\\):</p>
        \\[
        u(x,t) = \\int_{-\\infty}^{\\infty} \\Phi(x-y,t)\\, f(y)\\, dy \\geq \\int_a^b \\Phi(x-y,t) \\cdot c\\, dy > 0,
        \\]
        <p>since \\(\\Phi(x-y,t) > 0\\) everywhere. The initial heat, no matter how localized, is felt everywhere instantaneously.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<p>This means that if you place a hot spot in New York at time \\(t = 0\\), the temperature in Tokyo becomes (very slightly) positive at any \\(t > 0\\), no matter how small. Of course, the effect is exponentially negligible at large distances, but it is never exactly zero. This violates the principle of finite signal speed from relativity; the heat equation is an approximation valid at non-relativistic scales.</p>

<h3>Irreversibility</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 5.5 (Irreversibility)</div>
    <div class="env-body">
        <p>The backward heat equation \\(u_t = -k\\,u_{xx}\\) (equivalently, the forward equation with \\(k < 0\\)) is <em>ill-posed</em> in the sense of Hadamard: solutions do not depend continuously on the initial data. Small perturbations in \\(f\\) can produce arbitrarily large perturbations in \\(u\\) at any \\(t > 0\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Ill-Posedness of the Backward Equation</div>
    <div class="env-body">
        <p>Consider the initial data \\(f_n(x) = \\frac{1}{n} \\sin(nx)\\). Then \\(\\|f_n\\|_\\infty = 1/n \\to 0\\), but the "solution" of the backward equation at time \\(t\\) is</p>
        \\[
        u_n(x,t) = \\frac{1}{n} e^{kn^2 t} \\sin(nx),
        \\]
        <p>which has \\(\\|u_n(\\cdot,t)\\|_\\infty = \\frac{1}{n} e^{kn^2 t} \\to \\infty\\) for any \\(t > 0\\). The solution blows up despite arbitrarily small initial data.</p>
    </div>
</div>

<p>Physically, the heat equation destroys information: fine details are erased by diffusion. Running time backward would require <em>creating</em> information, which is impossible in a robust way. This is intimately connected to the second law of thermodynamics.</p>

<div class="viz-placeholder" data-viz="viz-infinite-speed"></div>

<div class="viz-placeholder" data-viz="viz-smoothing"></div>

<div class="viz-placeholder" data-viz="viz-irreversibility"></div>
`,
            visualizations: [
                {
                    id: 'viz-infinite-speed',
                    title: 'Infinite Speed of Propagation',
                    description: 'Start with a narrow bump (approximating a delta function). At any positive time, the solution is positive everywhere. Zoom into the tails to see the exponentially small but nonzero values.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 290, scale: 40
                        });

                        var tVal = 0.01;
                        var logScale = false;

                        var tSlider = VizEngine.createSlider(controls, 't', 0.001, 2.0, tVal, 0.001, function(v) {
                            tVal = v;
                            draw();
                        });
                        VizEngine.createButton(controls, 'Toggle log scale', function() {
                            logScale = !logScale;
                            draw();
                        });

                        var animating = false;
                        var animId = null;
                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) { animating = false; if (animId) cancelAnimationFrame(animId); return; }
                            animating = true;
                            tVal = 0.001;
                            function step() {
                                if (!animating) return;
                                tVal += 0.004;
                                if (tVal > 2.0) { animating = false; return; }
                                tSlider.value = tVal;
                                tSlider.dispatchEvent(new Event('input'));
                                draw();
                                animId = requestAnimationFrame(step);
                            }
                            step();
                        });

                        function heatKernel(x, t) {
                            if (t < 1e-8) return (Math.abs(x) < 0.05) ? 100 : 0;
                            return Math.exp(-x * x / (4 * t)) / Math.sqrt(4 * Math.PI * t);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -6, xMax = 6;

                            if (logScale) {
                                // Log scale plot
                                viz.drawFunction(function(x) {
                                    var v = heatKernel(x, tVal);
                                    return v > 1e-20 ? Math.log10(v) + 3 : -5;
                                }, xMin, xMax, viz.colors.orange, 2.5);
                                viz.screenText('log\u2081\u2080(\u03A6) + 3  (shifted for visibility)', viz.width / 2, 56, viz.colors.orange, 11);
                            } else {
                                viz.drawFunction(function(x) {
                                    return heatKernel(x, tVal);
                                }, xMin, xMax, viz.colors.blue, 2.5);
                            }

                            // Mark far-field values
                            var farVal = heatKernel(5, tVal);
                            viz.screenText('\u03A6(x,t) from \u03B4\u2080 initial data (k=1)', viz.width / 2, 20, viz.colors.white, 13);
                            viz.screenText('t = ' + tVal.toFixed(3), viz.width / 2, 38, viz.colors.teal, 12);
                            viz.screenText('\u03A6(5, t) = ' + farVal.toExponential(2) + ' > 0 always!', viz.width / 2, viz.height - 15, viz.colors.orange, 11);
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-smoothing',
                    title: 'Smoothing: Rough Data Becomes Smooth',
                    description: 'A step function (discontinuous initial data) is smoothed instantly by the heat equation. At any \\(t > 0\\), the solution is \\(C^\\infty\\). Watch the sharp corners round off.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 260, scale: 40
                        });

                        var tVal = 0.0;
                        var tSlider = VizEngine.createSlider(controls, 't', 0.0, 3.0, tVal, 0.01, function(v) {
                            tVal = v;
                            draw();
                        });

                        var animating = false;
                        var animId = null;
                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) { animating = false; if (animId) cancelAnimationFrame(animId); return; }
                            animating = true;
                            tVal = 0.0;
                            function step() {
                                if (!animating) return;
                                tVal += 0.005;
                                if (tVal > 3.0) { animating = false; return; }
                                tSlider.value = tVal;
                                tSlider.dispatchEvent(new Event('input'));
                                draw();
                                animId = requestAnimationFrame(step);
                            }
                            step();
                        });

                        // Step function IC: 1 on [-2, -0.5], 2 on [0.5, 2], 0 elsewhere
                        function f(x) {
                            if (x >= -2 && x <= -0.5) return 1;
                            if (x >= 0.5 && x <= 2) return 2;
                            return 0;
                        }

                        function convolve(fn, x, t) {
                            if (t < 1e-6) return fn(x);
                            var s = Math.sqrt(4 * t);
                            var N = 200;
                            var range = 5 * s + 3;
                            var dy = 2 * range / N;
                            var sum = 0;
                            for (var i = 0; i <= N; i++) {
                                var y = x - range + i * dy;
                                var phi = Math.exp(-(x - y) * (x - y) / (4 * t)) / (s * Math.sqrt(Math.PI));
                                sum += phi * fn(y) * dy;
                            }
                            return sum;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var xMin = -5, xMax = 5;

                            // Ghost IC
                            viz.drawFunction(f, xMin, xMax, viz.colors.text + '44', 1.5, 500);

                            // Solution
                            viz.drawFunction(function(x) {
                                return convolve(f, x, tVal);
                            }, xMin, xMax, viz.colors.green, 2.5, 500);

                            viz.screenText('Smoothing: step function IC', viz.width / 2, 20, viz.colors.white, 13);
                            viz.screenText('t = ' + tVal.toFixed(2) + '  (gray = IC, green = u(x,t))', viz.width / 2, 40, viz.colors.teal, 12);

                            if (tVal > 0) {
                                viz.screenText('u is C\u221E for t > 0', viz.width / 2, viz.height - 15, viz.colors.green, 11);
                            } else {
                                viz.screenText('Discontinuous at t = 0', viz.width / 2, viz.height - 15, viz.colors.red, 11);
                            }
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-irreversibility',
                    title: 'Irreversibility: Forward vs Backward',
                    description: 'Forward diffusion smooths; backward diffusion amplifies noise. The left panel runs time forward (stable), the right panel runs time backward (unstable). Small high-frequency perturbations explode in the backward direction.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var tVal = 0.0;
                        var tSlider = VizEngine.createSlider(controls, 't', 0.0, 1.5, tVal, 0.01, function(v) {
                            tVal = v;
                            draw();
                        });

                        var animating = false;
                        var animId = null;
                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) { animating = false; if (animId) cancelAnimationFrame(animId); return; }
                            animating = true;
                            tVal = 0.0;
                            function step() {
                                if (!animating) return;
                                tVal += 0.004;
                                if (tVal > 1.5) { animating = false; return; }
                                tSlider.value = tVal;
                                tSlider.dispatchEvent(new Event('input'));
                                draw();
                                animId = requestAnimationFrame(step);
                            }
                            step();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var hw = viz.width / 2;

                            // Dividing line
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(hw, 0); ctx.lineTo(hw, viz.height); ctx.stroke();

                            viz.screenText('FORWARD (stable)', hw / 2, 20, viz.colors.green, 13);
                            viz.screenText('BACKWARD (unstable)', hw + hw / 2, 20, viz.colors.red, 13);
                            viz.screenText('t = ' + tVal.toFixed(2), viz.width / 2, viz.height - 10, viz.colors.teal, 12);

                            // Forward: modes decay
                            var baseY = 200;
                            var scaleY = 80;
                            var nModes = 5;

                            // Draw forward solution
                            ctx.strokeStyle = viz.colors.green;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var px = 5; px < hw - 5; px++) {
                                var x = (px - hw / 2) / (hw / 2) * Math.PI * 2;
                                var y = 0;
                                for (var n = 1; n <= nModes; n++) {
                                    var amp = (n % 2 === 1) ? 1 / n : 0.5 / n;
                                    amp += 0.05 * Math.sin(n * 7.3); // small "noise"
                                    y += amp * Math.exp(-n * n * tVal) * Math.sin(n * x);
                                }
                                var sy = baseY - y * scaleY;
                                if (px === 5) ctx.moveTo(px, sy); else ctx.lineTo(px, sy);
                            }
                            ctx.stroke();

                            // Ghost IC for forward
                            ctx.strokeStyle = viz.colors.text + '44';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            for (var px2 = 5; px2 < hw - 5; px2++) {
                                var x2 = (px2 - hw / 2) / (hw / 2) * Math.PI * 2;
                                var y2 = 0;
                                for (var n2 = 1; n2 <= nModes; n2++) {
                                    var amp2 = (n2 % 2 === 1) ? 1 / n2 : 0.5 / n2;
                                    amp2 += 0.05 * Math.sin(n2 * 7.3);
                                    y2 += amp2 * Math.sin(n2 * x2);
                                }
                                var sy2 = baseY - y2 * scaleY;
                                if (px2 === 5) ctx.moveTo(px2, sy2); else ctx.lineTo(px2, sy2);
                            }
                            ctx.stroke();

                            // Backward: modes grow
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var clipped = false;
                            for (var px3 = hw + 5; px3 < viz.width - 5; px3++) {
                                var x3 = (px3 - hw - hw / 2) / (hw / 2) * Math.PI * 2;
                                var y3 = 0;
                                for (var n3 = 1; n3 <= nModes; n3++) {
                                    var amp3 = (n3 % 2 === 1) ? 1 / n3 : 0.5 / n3;
                                    amp3 += 0.05 * Math.sin(n3 * 7.3);
                                    y3 += amp3 * Math.exp(n3 * n3 * tVal) * Math.sin(n3 * x3);
                                }
                                // Clip to visible range
                                if (Math.abs(y3) > 5) { clipped = true; y3 = Math.sign(y3) * 5; }
                                var sy3 = baseY - y3 * scaleY;
                                sy3 = Math.max(30, Math.min(viz.height - 30, sy3));
                                if (px3 === hw + 5) ctx.moveTo(px3, sy3); else ctx.lineTo(px3, sy3);
                            }
                            ctx.stroke();

                            // Ghost IC for backward
                            ctx.strokeStyle = viz.colors.text + '44';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            for (var px4 = hw + 5; px4 < viz.width - 5; px4++) {
                                var x4 = (px4 - hw - hw / 2) / (hw / 2) * Math.PI * 2;
                                var y4 = 0;
                                for (var n4 = 1; n4 <= nModes; n4++) {
                                    var amp4 = (n4 % 2 === 1) ? 1 / n4 : 0.5 / n4;
                                    amp4 += 0.05 * Math.sin(n4 * 7.3);
                                    y4 += amp4 * Math.sin(n4 * x4);
                                }
                                var sy4 = baseY - y4 * scaleY;
                                if (px4 === hw + 5) ctx.moveTo(px4, sy4); else ctx.lineTo(px4, sy4);
                            }
                            ctx.stroke();

                            if (clipped) {
                                viz.screenText('Solution blowing up!', hw + hw / 2, viz.height - 30, viz.colors.red, 11);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'The heat equation preserves total heat: show that \\(\\frac{d}{dt} \\int_{-\\infty}^{\\infty} u(x,t)\\,dx = 0\\) for a solution of \\(u_t = k u_{xx}\\) that decays sufficiently fast as \\(|x| \\to \\infty\\).',
                    hint: 'Differentiate under the integral sign and use the heat equation to replace \\(u_t\\) with \\(ku_{xx}\\). Then apply the fundamental theorem of calculus.',
                    solution: '\\(\\frac{d}{dt} \\int u\\,dx = \\int u_t\\,dx = k \\int u_{xx}\\,dx = k [u_x]_{-\\infty}^{\\infty} = 0\\), since \\(u_x \\to 0\\) as \\(|x| \\to \\infty\\) by the decay assumption. Total heat is conserved.'
                },
                {
                    question: 'Show that the heat equation on \\(\\mathbb{R}\\) dissipates energy: \\(\\frac{d}{dt} \\int_{-\\infty}^{\\infty} u(x,t)^2\\,dx \\leq 0\\). What is the physical meaning?',
                    hint: 'Compute \\(\\frac{d}{dt} \\int u^2\\,dx\\) using \\(u_t = k u_{xx}\\), integrate by parts, and use the fact that \\(k > 0\\).',
                    solution: '\\(\\frac{d}{dt}\\int u^2\\,dx = 2\\int u\\,u_t\\,dx = 2k\\int u\\,u_{xx}\\,dx = -2k\\int u_x^2\\,dx \\leq 0\\). The \\(L^2\\) norm decreases monotonically. Physically, the "thermal energy variance" decreases as heat spreads toward the uniform state, consistent with the second law of thermodynamics.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Duhamel's Principle
        // ================================================================
        {
            id: 'sec-duhamel',
            title: "Duhamel's Principle",
            content: `
<h2>Duhamel's Principle</h2>

<div class="env-block intuition">
    <div class="env-title">Superposition in Time</div>
    <div class="env-body">
        <p>The convolution formula handles the homogeneous heat equation \\(u_t = ku_{xx}\\) with initial data \\(f\\). What if there is a source term: \\(u_t - ku_{xx} = g(x,t)\\)? Duhamel's principle says: treat the source \\(g(x,s)\\,ds\\) at each instant \\(s\\) as a fresh initial condition, let it evolve forward for time \\(t - s\\), and integrate over all \\(s\\). This is "variation of parameters" for PDEs.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 5.6 (Duhamel's Principle)</div>
    <div class="env-body">
        <p>Consider the nonhomogeneous Cauchy problem:</p>
        \\[
        \\begin{cases}
        u_t - k\\,u_{xx} = g(x,t), & x \\in \\mathbb{R},\\; t > 0, \\\\
        u(x,0) = 0. &
        \\end{cases}
        \\]
        <p>If \\(g\\) is continuous and bounded, then the solution is</p>
        \\[
        u(x,t) = \\int_0^t \\int_{-\\infty}^{\\infty} \\Phi(x-y, t-s)\\, g(y,s)\\, dy\\, ds.
        \\]
    </div>
</div>

<h3>Interpretation</h3>

<p>The inner integral \\(\\int \\Phi(x-y,t-s)\\,g(y,s)\\,dy\\) solves the homogeneous equation with initial data \\(g(\\cdot,s)\\) starting at time \\(s\\). Integrating from \\(s = 0\\) to \\(s = t\\) sums up all these contributions. We can think of \\(g(y,s)\\,dy\\,ds\\) as a "burst" of heat deposited at location \\(y\\) and time \\(s\\), which then diffuses forward in time via the heat kernel.</p>

<div class="env-block proof">
    <div class="env-title">Verification</div>
    <div class="env-body">
        <p>Define \\(w(x,t;s) = \\int \\Phi(x-y,t-s)\\,g(y,s)\\,dy\\) for \\(t > s\\). Then \\(w\\) solves \\(w_t = k w_{xx}\\) for \\(t > s\\) with \\(w(x,s;s) = g(x,s)\\). By Leibniz's rule:</p>
        \\[
        u_t(x,t) = w(x,t;t) + \\int_0^t w_t(x,t;s)\\,ds = g(x,t) + k \\int_0^t w_{xx}(x,t;s)\\,ds = g(x,t) + k\\,u_{xx}(x,t).
        \\]
        <p>Hence \\(u_t - k\\,u_{xx} = g\\). The initial condition \\(u(x,0) = \\int_0^0 \\cdots = 0\\) is trivially satisfied.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>The General Problem</h3>

<p>For the full problem with both initial data and a source term:</p>

\\[
\\begin{cases}
u_t - k\\,u_{xx} = g(x,t), & x \\in \\mathbb{R},\\; t > 0, \\\\
u(x,0) = f(x),
\\end{cases}
\\]

<p>the solution is obtained by superposition:</p>

\\[
u(x,t) = \\underbrace{\\int_{-\\infty}^{\\infty} \\Phi(x-y,t)\\,f(y)\\,dy}_{\\text{homogeneous part}} + \\underbrace{\\int_0^t \\int_{-\\infty}^{\\infty} \\Phi(x-y,t-s)\\,g(y,s)\\,dy\\,ds}_{\\text{Duhamel part}}.
\\]

<div class="viz-placeholder" data-viz="viz-duhamel"></div>
`,
            visualizations: [
                {
                    id: 'viz-duhamel',
                    title: "Duhamel's Principle: Source Term Creates Heat",
                    description: 'A localized heat source continuously deposits energy. Each "burst" of heat diffuses independently via the heat kernel, and the total solution is their superposition. The source is shown in orange; the resulting temperature in blue.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 280, scale: 40
                        });

                        var tVal = 0.5;
                        var kVal = 1.0;
                        var sourceIdx = 0;
                        var sources = [
                            { name: 'Point source', fn: function(x, t) { return Math.exp(-x * x / 0.2) * (t < 2 ? 1 : 0); } },
                            { name: 'Moving source', fn: function(x, t) { return Math.exp(-(x - t) * (x - t) / 0.3); } },
                            { name: 'Oscillating', fn: function(x, t) { return Math.exp(-x * x / 1) * Math.sin(3 * t); } }
                        ];

                        var tSlider = VizEngine.createSlider(controls, 't', 0.01, 3.0, tVal, 0.01, function(v) {
                            tVal = v;
                            draw();
                        });
                        VizEngine.createButton(controls, 'Next source', function() {
                            sourceIdx = (sourceIdx + 1) % sources.length;
                            draw();
                        });

                        var animating = false;
                        var animId = null;
                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) { animating = false; if (animId) cancelAnimationFrame(animId); return; }
                            animating = true;
                            tVal = 0.01;
                            function step() {
                                if (!animating) return;
                                tVal += 0.008;
                                if (tVal > 3.0) { animating = false; return; }
                                tSlider.value = tVal;
                                tSlider.dispatchEvent(new Event('input'));
                                draw();
                                animId = requestAnimationFrame(step);
                            }
                            step();
                        });

                        function duhamelSolution(x, t, g, k) {
                            // Numerical integration of Duhamel formula
                            var Ns = 40; // time steps
                            var Ny = 80; // space steps
                            var ds = t / Ns;
                            var sum = 0;
                            for (var is = 0; is < Ns; is++) {
                                var s = (is + 0.5) * ds;
                                var dt2 = t - s;
                                if (dt2 < 1e-8) continue;
                                var sig = Math.sqrt(4 * k * dt2);
                                var range = 4 * sig + 4;
                                var dy = 2 * range / Ny;
                                var inner = 0;
                                for (var iy = 0; iy <= Ny; iy++) {
                                    var y = x - range + iy * dy;
                                    var phi = Math.exp(-(x - y) * (x - y) / (4 * k * dt2)) / (sig * Math.sqrt(Math.PI));
                                    inner += phi * g(y, s) * dy;
                                }
                                sum += inner * ds;
                            }
                            return sum;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var g = sources[sourceIdx].fn;
                            var xMin = -5, xMax = 5;

                            // Source at current time (ghost)
                            viz.drawFunction(function(x) {
                                return g(x, tVal) * 0.3;
                            }, xMin, xMax, viz.colors.orange + '88', 1.5);

                            // Duhamel solution
                            viz.drawFunction(function(x) {
                                return duhamelSolution(x, tVal, g, kVal);
                            }, xMin, xMax, viz.colors.blue, 2.5, 150);

                            viz.screenText("Duhamel's Principle: u_t - ku_xx = g(x,t)", viz.width / 2, 20, viz.colors.white, 13);
                            viz.screenText('Source: ' + sources[sourceIdx].name + '   t = ' + tVal.toFixed(2), viz.width / 2, 40, viz.colors.teal, 12);
                            viz.screenText('orange = g(x,t)\u00D70.3, blue = u(x,t)', viz.width / 2, viz.height - 15, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use Duhamel\'s principle to find the solution of \\(u_t - u_{xx} = e^{-t}\\) on \\(\\mathbb{R}\\) with \\(u(x,0) = 0\\). (Here \\(g(x,t) = e^{-t}\\) is independent of \\(x\\).)',
                    hint: 'Since \\(g\\) is independent of \\(x\\), the space integral \\(\\int \\Phi(x-y,t-s)\\,dy = 1\\), so the problem reduces to a single time integral.',
                    solution: '\\(u(x,t) = \\int_0^t \\left(\\int \\Phi(x-y,t-s)\\,dy\\right) e^{-s}\\,ds = \\int_0^t e^{-s}\\,ds = 1 - e^{-t}\\). The solution is independent of \\(x\\), which makes sense: a spatially uniform source produces a spatially uniform temperature rise.'
                },
                {
                    question: 'Consider \\(u_t - ku_{xx} = g(x,t)\\) with \\(u(x,0) = f(x)\\). Explain why the solution is \\(u = v + w\\) where \\(v\\) solves the homogeneous equation with IC \\(f\\) and \\(w\\) solves the nonhomogeneous equation with zero IC. Why does this decomposition work?',
                    hint: 'Use the linearity of the heat equation.',
                    solution: 'Since the heat equation is linear, if \\(v_t = kv_{xx}\\) with \\(v(x,0)=f(x)\\) and \\(w_t - kw_{xx} = g\\) with \\(w(x,0) = 0\\), then \\(u = v + w\\) satisfies \\(u_t - ku_{xx} = g\\) with \\(u(x,0) = f(x)\\). This is superposition: we handle the initial data and the source term independently and add the results.'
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
<h2>Looking Ahead</h2>

<h3>What We Have Learned</h3>

<p>In this chapter, we solved the heat equation on the entire real line. The key ideas are:</p>

<ol>
    <li><strong>The heat kernel</strong> \\(\\Phi(x,t) = (4\\pi kt)^{-1/2} \\exp(-x^2/4kt)\\) is the fundamental building block, solving the heat equation with a delta-function initial condition.</li>
    <li><strong>Convolution</strong> \\(u = \\Phi * f\\) solves the Cauchy problem for arbitrary bounded initial data.</li>
    <li><strong>Smoothing:</strong> the solution is instantly \\(C^\\infty\\), regardless of how rough the initial data.</li>
    <li><strong>Infinite speed:</strong> information propagates everywhere immediately, though exponentially weakly at large distances.</li>
    <li><strong>Irreversibility:</strong> the backward heat equation is ill-posed; heat diffusion is a one-way process.</li>
    <li><strong>Duhamel's principle</strong> extends the solution to nonhomogeneous problems by "superposition in time."</li>
</ol>

<h3>Connections to Other Chapters</h3>

<p>The heat kernel on \\(\\mathbb{R}\\) is related to the finite-rod solution of Chapter 4 by a limiting process: as \\(L \\to \\infty\\), the discrete Fourier series becomes a continuous Fourier integral, and the discrete eigenvalues merge into a continuous spectrum. This passage from series to integrals is made precise in Chapter 15 (Fourier Transform Methods).</p>

<h3>What Comes Next</h3>

<p>Chapter 6 develops the <strong>maximum principle</strong> for parabolic PDEs, which provides a completely different route to uniqueness and qualitative behavior of solutions. Where the heat kernel gives us explicit formulas, the maximum principle gives us bounds and comparison arguments that work even when explicit solutions are unavailable.</p>

<div class="env-block remark">
    <div class="env-title">The Probabilistic Connection</div>
    <div class="env-body">
        <p>The heat kernel \\(\\Phi(x,t)\\) is the transition density of <em>Brownian motion</em>: \\(\\Phi(x,t)\\,dx = \\Pr(B_t \\in dx)\\) where \\(B_t\\) is a Brownian motion with diffusion coefficient \\(k\\). The convolution formula \\(u = \\Phi * f\\) is nothing but \\(u(x,t) = \\mathbb{E}[f(x + B_t)]\\). This probabilistic interpretation, due to Einstein (1905) and Wiener, connects PDE theory to stochastic processes and provides powerful tools for studying more complex diffusion equations.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'The heat kernel in \\(n\\) dimensions is \\(\\Phi_n(x,t) = (4\\pi kt)^{-n/2} \\exp(-|x|^2 / 4kt)\\). Verify that it satisfies the \\(n\\)-dimensional heat equation \\(u_t = k\\,\\Delta u\\), where \\(\\Delta = \\sum_{i=1}^n \\partial^2/\\partial x_i^2\\).',
                    hint: 'Since \\(\\Phi_n\\) is radial (depends only on \\(|x|\\)), write \\(\\Delta \\Phi_n\\) in terms of radial derivatives: \\(\\Delta \\Phi_n = \\Phi_n^{\\prime\\prime}(r) + \\frac{n-1}{r}\\Phi_n^{\\prime}(r)\\) where \\(r = |x|\\). Or simply compute \\(\\partial^2 \\Phi_n / \\partial x_i^2\\) for each \\(i\\) and sum.',
                    solution: 'For each coordinate \\(x_i\\): \\(\\frac{\\partial^2 \\Phi_n}{\\partial x_i^2} = \\Phi_n \\left(\\frac{x_i^2}{4k^2t^2} - \\frac{1}{2kt}\\right)\\). Summing over \\(i\\): \\(\\Delta \\Phi_n = \\Phi_n \\left(\\frac{|x|^2}{4k^2t^2} - \\frac{n}{2kt}\\right)\\). Meanwhile, \\(\\partial_t \\Phi_n = \\Phi_n \\left(-\\frac{n}{2t} + \\frac{|x|^2}{4kt^2}\\right)\\). Hence \\(k\\,\\Delta \\Phi_n = \\Phi_n\\left(\\frac{|x|^2}{4kt^2} - \\frac{n}{2t}\\right) = \\partial_t \\Phi_n\\). \\(\\checkmark\\)'
                }
            ]
        }
    ]
});
