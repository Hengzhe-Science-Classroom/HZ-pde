window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch03',
    number: 3,
    title: 'Fourier Series',
    subtitle: 'Decomposing functions into harmonics',
    sections: [
        // ================================================================
        // SECTION 1: Why Fourier?
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Why Fourier?',
            content: `
<h2>Why Fourier?</h2>

<div class="env-block intuition">
    <div class="env-title">The Core Idea</div>
    <div class="env-body">
        <p>A musical chord is a sum of pure tones. Each pure tone is a sine wave at a specific frequency. Fourier's insight is that <em>any</em> reasonable function can be decomposed into pure sinusoidal components, just as white light splits through a prism into its constituent colors.</p>
    </div>
</div>

<p>In PDE theory, Fourier series are not merely a convenient tool; they are the mechanism by which we solve boundary value problems. When we impose boundary conditions on the heat equation or wave equation on a finite interval \\([0, L]\\), the natural basis functions that satisfy those boundary conditions are sines and cosines. Fourier series let us express arbitrary initial conditions in terms of this basis, after which each mode evolves independently.</p>

<h3>The Fundamental Question</h3>

<p>Given a function \\(f\\) defined on \\([-\\pi, \\pi]\\) (or more generally \\([-L, L]\\)), can we write</p>

\\[
f(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty} \\left[ a_n \\cos\\left(\\frac{n\\pi x}{L}\\right) + b_n \\sin\\left(\\frac{n\\pi x}{L}\\right) \\right]?
\\]

<p>If so, how do we find the coefficients \\(a_n\\) and \\(b_n\\)? In what sense does the series converge to \\(f\\)? These are the questions this chapter answers.</p>

<h3>Historical Context</h3>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>Joseph Fourier (1768--1830) introduced these series in his 1807 memoir on heat conduction, later expanded into the <em>Theorie analytique de la chaleur</em> (1822). His claim that "any" function could be represented as a trigonometric series was controversial and spurred the development of rigorous analysis. Dirichlet, Riemann, Cantor, and Lebesgue all made foundational contributions motivated by understanding Fourier's claim precisely.</p>
    </div>
</div>

<h3>Why Sines and Cosines?</h3>

<p>Three reasons make trigonometric functions the right basis for PDE problems on finite intervals:</p>
<ol>
    <li><strong>They solve constant-coefficient ODEs.</strong> Separating variables in the heat or wave equation yields \\(X'' + \\lambda X = 0\\), whose solutions are sines and cosines.</li>
    <li><strong>They satisfy boundary conditions naturally.</strong> Sines vanish at \\(0\\) and \\(\\pi\\); cosines have zero derivative at \\(0\\) and \\(\\pi\\). These correspond to Dirichlet and Neumann conditions, respectively.</li>
    <li><strong>They are orthogonal.</strong> The inner product of distinct basis functions vanishes, which makes computing coefficients trivial. This is the subject of the next section.</li>
</ol>

<div class="viz-placeholder" data-viz="viz-fourier-decomposition"></div>
`,
            visualizations: [
                {
                    id: 'viz-fourier-decomposition',
                    title: 'Fourier Decomposition',
                    description: 'Pick a function and watch the partial Fourier sum converge as you increase the number of terms N. The blue curve is the target function; the orange curve is the partial sum.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 200, scale: 50
                        });

                        var N = 5;
                        var funcType = 'square';

                        var funcSelect = document.createElement('select');
                        funcSelect.style.cssText = 'padding:4px 8px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.78rem;margin-right:8px;';
                        ['square', 'sawtooth', 'triangle', 'pulse'].forEach(function(name) {
                            var opt = document.createElement('option');
                            opt.value = name; opt.textContent = name.charAt(0).toUpperCase() + name.slice(1) + ' wave';
                            funcSelect.appendChild(opt);
                        });
                        funcSelect.addEventListener('change', function() { funcType = funcSelect.value; draw(); });
                        controls.appendChild(funcSelect);

                        VizEngine.createSlider(controls, 'N terms', 1, 40, N, 1, function(v) {
                            N = Math.round(v); draw();
                        });

                        // Target functions on [-pi, pi]
                        function targetFunc(x) {
                            var xm = ((x % (2 * Math.PI)) + 3 * Math.PI) % (2 * Math.PI) - Math.PI;
                            if (funcType === 'square') return xm >= 0 ? 1 : -1;
                            if (funcType === 'sawtooth') return xm / Math.PI;
                            if (funcType === 'triangle') return 1 - 2 * Math.abs(xm) / Math.PI;
                            if (funcType === 'pulse') return (Math.abs(xm) < Math.PI / 2) ? 1 : 0;
                            return 0;
                        }

                        // Fourier coefficients
                        function fourierCoeffs(type, n) {
                            if (type === 'square') {
                                // b_n = 4/(n*pi) for odd n, 0 for even
                                if (n === 0) return { a: 0, b: 0 };
                                return { a: 0, b: (n % 2 === 1) ? 4 / (n * Math.PI) : 0 };
                            }
                            if (type === 'sawtooth') {
                                if (n === 0) return { a: 0, b: 0 };
                                return { a: 0, b: 2 * Math.pow(-1, n + 1) / (n * Math.PI) };
                            }
                            if (type === 'triangle') {
                                if (n === 0) return { a: 0, b: 0 };
                                return { a: (n % 2 === 1) ? 8 / (n * n * Math.PI * Math.PI) : 0, b: 0 };
                            }
                            if (type === 'pulse') {
                                if (n === 0) return { a: 1, b: 0 };
                                return { a: 2 * Math.sin(n * Math.PI / 2) / (n * Math.PI), b: 0 };
                            }
                            return { a: 0, b: 0 };
                        }

                        function partialSum(x, Nterms) {
                            var c = fourierCoeffs(funcType, 0);
                            var s = c.a / 2;
                            for (var n = 1; n <= Nterms; n++) {
                                c = fourierCoeffs(funcType, n);
                                s += c.a * Math.cos(n * x) + c.b * Math.sin(n * x);
                            }
                            return s;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // x-axis labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            var piLabels = [[-Math.PI, '-\u03C0'], [-Math.PI/2, '-\u03C0/2'], [Math.PI/2, '\u03C0/2'], [Math.PI, '\u03C0']];
                            piLabels.forEach(function(pair) {
                                var sx = viz.originX + pair[0] * viz.scale;
                                ctx.fillText(pair[1], sx, viz.originY + 4);
                            });

                            // Target function (blue, dashed-ish thick)
                            viz.drawFunction(targetFunc, -Math.PI, Math.PI, viz.colors.blue, 2, 600);

                            // Partial sum (orange)
                            viz.drawFunction(function(x) { return partialSum(x, N); }, -Math.PI, Math.PI, viz.colors.orange, 2.5, 600);

                            // Legend
                            viz.screenText('f(x)', 50, 20, viz.colors.blue, 13, 'left');
                            viz.screenText('S_' + N + '(x)', 50, 38, viz.colors.orange, 13, 'left');

                            // Title
                            var title = funcType.charAt(0).toUpperCase() + funcType.slice(1) + ' wave, N = ' + N;
                            viz.screenText(title, viz.width / 2, viz.height - 12, viz.colors.white, 13);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Orthogonality of Sines and Cosines
        // ================================================================
        {
            id: 'sec-orthogonality',
            title: 'Orthogonality of Sines and Cosines',
            content: `
<h2>Orthogonality of Sines and Cosines</h2>

<div class="env-block intuition">
    <div class="env-title">Inner Products for Functions</div>
    <div class="env-body">
        <p>In \\(\\mathbb{R}^n\\), two vectors are orthogonal when their dot product vanishes. For functions, we replace the sum with an integral. Two functions \\(f\\) and \\(g\\) on \\([-L, L]\\) are <em>orthogonal</em> when</p>
        \\[\\langle f, g \\rangle = \\int_{-L}^{L} f(x)\\, g(x)\\, dx = 0.\\]
        <p>The trigonometric system \\(\\{1, \\cos(n\\pi x/L), \\sin(n\\pi x/L)\\}_{n \\geq 1}\\) is an orthogonal set with respect to this inner product. This is the key structural fact behind Fourier series.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (\\(L^2\\) Inner Product)</div>
    <div class="env-body">
        <p>For functions \\(f, g\\) integrable on \\([-L, L]\\), the <strong>\\(L^2\\) inner product</strong> is</p>
        \\[\\langle f, g \\rangle = \\int_{-L}^{L} f(x)\\, g(x)\\, dx,\\]
        <p>and the associated norm is \\(\\|f\\| = \\sqrt{\\langle f, f \\rangle}\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 3.1 (Orthogonality Relations)</div>
    <div class="env-body">
        <p>For integers \\(m, n \\geq 0\\) and period \\(2L\\):</p>
        \\[
        \\int_{-L}^{L} \\cos\\frac{m\\pi x}{L}\\,\\cos\\frac{n\\pi x}{L}\\,dx = \\begin{cases} 0 & m \\neq n \\\\ L & m = n \\neq 0 \\\\ 2L & m = n = 0 \\end{cases}
        \\]
        \\[
        \\int_{-L}^{L} \\sin\\frac{m\\pi x}{L}\\,\\sin\\frac{n\\pi x}{L}\\,dx = \\begin{cases} 0 & m \\neq n \\\\ L & m = n \\neq 0 \\end{cases}
        \\]
        \\[
        \\int_{-L}^{L} \\cos\\frac{m\\pi x}{L}\\,\\sin\\frac{n\\pi x}{L}\\,dx = 0 \\quad \\text{for all } m, n.
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>All three follow from the product-to-sum identities. For the cosine-cosine case with \\(m \\neq n\\):</p>
        \\[
        \\cos\\frac{m\\pi x}{L}\\cos\\frac{n\\pi x}{L} = \\frac{1}{2}\\left[\\cos\\frac{(m-n)\\pi x}{L} + \\cos\\frac{(m+n)\\pi x}{L}\\right].
        \\]
        <p>Integrating over \\([-L, L]\\), each cosine integrates to zero because \\(m \\pm n\\) is a nonzero integer:</p>
        \\[
        \\int_{-L}^{L} \\cos\\frac{k\\pi x}{L}\\,dx = \\frac{L}{k\\pi}\\sin\\frac{k\\pi x}{L}\\bigg|_{-L}^{L} = 0 \\quad (k \\neq 0).
        \\]
        <p>When \\(m = n \\neq 0\\), the product becomes \\(\\frac{1}{2}[1 + \\cos(2n\\pi x/L)]\\). The constant integrates to \\(L\\); the cosine integrates to zero. The sine-cosine case follows similarly: the product-to-sum formula yields sines, which are odd functions, so their integrals over \\([-L, L]\\) vanish.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block remark">
    <div class="env-title">Why Orthogonality Matters</div>
    <div class="env-body">
        <p>Orthogonality turns coefficient extraction into a single integral rather than a system of equations. If \\(f(x) = \\sum a_n \\phi_n(x)\\) where the \\(\\phi_n\\) are orthogonal, then \\(a_n = \\langle f, \\phi_n \\rangle / \\langle \\phi_n, \\phi_n \\rangle\\). No matrix inversion is needed. This is the function-space analogue of projecting onto coordinate axes.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-orthogonality"></div>
`,
            visualizations: [
                {
                    id: 'viz-orthogonality',
                    title: 'Orthogonality of Trig Functions',
                    description: 'The product sin(mx)sin(nx) is shown in green. The shaded area is the integral over [-pi, pi]. When m != n, positive and negative areas cancel exactly (integral = 0). When m = n, the product is always non-negative.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 200, scale: 50
                        });

                        var m = 2, n = 3;

                        VizEngine.createSlider(controls, 'm', 1, 6, m, 1, function(v) { m = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'n', 1, 6, n, 1, function(v) { n = Math.round(v); draw(); });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var product = function(x) { return Math.sin(m * x) * Math.sin(n * x); };
                            var zero = function() { return 0; };

                            // Shade positive area (green) and negative area (red)
                            var steps = 400;
                            var ctx = viz.ctx;
                            for (var i = 0; i < steps; i++) {
                                var x0 = -Math.PI + (2 * Math.PI) * i / steps;
                                var x1 = -Math.PI + (2 * Math.PI) * (i + 1) / steps;
                                var y0 = product(x0), y1 = product(x1);
                                var yAvg = (y0 + y1) / 2;
                                var s0 = viz.toScreen(x0, 0);
                                var s1 = viz.toScreen(x1, yAvg);
                                ctx.fillStyle = yAvg >= 0 ? viz.colors.green + '44' : viz.colors.red + '44';
                                ctx.fillRect(s0[0], Math.min(s0[1], s1[1]), s1[0] - s0[0] + 1, Math.abs(s1[1] - s0[1]) || 1);
                            }

                            // sin(mx) curve
                            viz.drawFunction(function(x) { return Math.sin(m * x); }, -Math.PI, Math.PI, viz.colors.blue, 1.5, 400);
                            // sin(nx) curve
                            viz.drawFunction(function(x) { return Math.sin(n * x); }, -Math.PI, Math.PI, viz.colors.teal, 1.5, 400);
                            // Product curve
                            viz.drawFunction(product, -Math.PI, Math.PI, viz.colors.orange, 2.5, 400);

                            // Compute integral numerically for display
                            var integral = 0;
                            var dxNum = 2 * Math.PI / 1000;
                            for (var k = 0; k < 1000; k++) {
                                var xk = -Math.PI + (k + 0.5) * dxNum;
                                integral += product(xk) * dxNum;
                            }

                            viz.screenText('sin(' + m + 'x)', 30, 20, viz.colors.blue, 12, 'left');
                            viz.screenText('sin(' + n + 'x)', 30, 36, viz.colors.teal, 12, 'left');
                            viz.screenText('product', 30, 52, viz.colors.orange, 12, 'left');

                            var intStr = '\u222B sin(' + m + 'x)sin(' + n + 'x) dx = ' + integral.toFixed(3);
                            viz.screenText(intStr, viz.width / 2, viz.height - 14, viz.colors.white, 13);

                            if (m === n) {
                                viz.screenText('m = n: integral = \u03C0 (orthogonal norm)', viz.width / 2, viz.height - 34, viz.colors.green, 12);
                            } else {
                                viz.screenText('m \u2260 n: integral = 0 (orthogonal!)', viz.width / 2, viz.height - 34, viz.colors.green, 12);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify the orthogonality relation \\(\\int_{-\\pi}^{\\pi} \\cos(2x)\\sin(3x)\\,dx = 0\\) by direct computation using the product-to-sum identity.',
                    hint: 'Use \\(\\cos\\alpha \\sin\\beta = \\frac{1}{2}[\\sin(\\alpha+\\beta) - \\sin(\\alpha-\\beta)]\\).',
                    solution: '\\(\\cos(2x)\\sin(3x) = \\frac{1}{2}[\\sin(5x) - \\sin(-x)] = \\frac{1}{2}[\\sin(5x) + \\sin(x)]\\). Integrating: \\(\\frac{1}{2}\\left[-\\frac{\\cos 5x}{5} - \\cos x\\right]_{-\\pi}^{\\pi} = \\frac{1}{2}\\left[\\left(-\\frac{\\cos 5\\pi}{5} - \\cos\\pi\\right) - \\left(-\\frac{\\cos(-5\\pi)}{5} - \\cos(-\\pi)\\right)\\right] = 0\\), since cosine is even.'
                },
                {
                    question: 'Compute \\(\\|\\sin(nx)\\|^2 = \\int_{-\\pi}^{\\pi} \\sin^2(nx)\\,dx\\) for \\(n \\geq 1\\). Why does the norm not depend on \\(n\\)?',
                    hint: 'Use \\(\\sin^2\\theta = \\frac{1}{2}(1 - \\cos 2\\theta)\\).',
                    solution: '\\(\\int_{-\\pi}^{\\pi} \\sin^2(nx)\\,dx = \\int_{-\\pi}^{\\pi} \\frac{1}{2}(1 - \\cos(2nx))\\,dx = \\frac{1}{2}\\left[x - \\frac{\\sin(2nx)}{2n}\\right]_{-\\pi}^{\\pi} = \\frac{1}{2}(2\\pi) = \\pi\\). The norm is \\(\\pi\\) for all \\(n \\geq 1\\). The \\(n\\)-dependence in the frequency is washed out by integration over a full period: faster oscillation does not change the average of \\(\\sin^2\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Fourier Coefficients
        // ================================================================
        {
            id: 'sec-coefficients',
            title: 'Fourier Coefficients',
            content: `
<h2>Fourier Coefficients</h2>

<p>Orthogonality gives us a recipe for extracting each coefficient individually, without solving any system of equations.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 3.2 (Euler-Fourier Formulas)</div>
    <div class="env-body">
        <p>If \\(f\\) is integrable on \\([-L, L]\\) and has the Fourier series representation</p>
        \\[
        f(x) \\sim \\frac{a_0}{2} + \\sum_{n=1}^{\\infty} \\left[a_n \\cos\\frac{n\\pi x}{L} + b_n \\sin\\frac{n\\pi x}{L}\\right],
        \\]
        <p>then the Fourier coefficients are given by</p>
        \\[
        a_n = \\frac{1}{L}\\int_{-L}^{L} f(x)\\cos\\frac{n\\pi x}{L}\\,dx, \\qquad n = 0, 1, 2, \\ldots
        \\]
        \\[
        b_n = \\frac{1}{L}\\int_{-L}^{L} f(x)\\sin\\frac{n\\pi x}{L}\\,dx, \\qquad n = 1, 2, 3, \\ldots
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Derivation</div>
    <div class="env-body">
        <p>Multiply both sides of the Fourier series by \\(\\cos(m\\pi x/L)\\) and integrate over \\([-L, L]\\). By orthogonality, every term on the right vanishes except the one with \\(n = m\\):</p>
        \\[
        \\int_{-L}^{L} f(x)\\cos\\frac{m\\pi x}{L}\\,dx = a_m \\int_{-L}^{L} \\cos^2\\frac{m\\pi x}{L}\\,dx = a_m \\cdot L.
        \\]
        <p>Solving for \\(a_m\\) gives the formula. The \\(b_n\\) formula follows identically by multiplying by \\(\\sin(m\\pi x/L)\\). The factor of \\(1/2\\) in front of \\(a_0\\) is a convention that makes the \\(a_0\\) formula valid for \\(n = 0\\) as well.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block remark">
    <div class="env-title">The \\(\\sim\\) Notation</div>
    <div class="env-body">
        <p>We write \\(f \\sim \\sum\\) rather than \\(f = \\sum\\) because the series does not necessarily converge to \\(f\\) pointwise everywhere. The \\(\\sim\\) means "has Fourier series," deferring the convergence question to the next section.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Square Wave on \\([-\\pi, \\pi]\\)</div>
    <div class="env-body">
        <p>Let \\(f(x) = \\begin{cases} 1 & 0 < x < \\pi \\\\ -1 & -\\pi < x < 0 \\end{cases}\\). Since \\(f\\) is odd, all \\(a_n = 0\\). For the \\(b_n\\):</p>
        \\[
        b_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} f(x)\\sin(nx)\\,dx = \\frac{2}{\\pi}\\int_0^{\\pi} \\sin(nx)\\,dx = \\frac{2}{n\\pi}(1 - \\cos n\\pi) = \\begin{cases} \\frac{4}{n\\pi} & n \\text{ odd} \\\\ 0 & n \\text{ even} \\end{cases}
        \\]
        <p>So \\(f(x) \\sim \\frac{4}{\\pi}\\left[\\sin x + \\frac{\\sin 3x}{3} + \\frac{\\sin 5x}{5} + \\cdots\\right]\\).</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Sawtooth Wave</div>
    <div class="env-body">
        <p>Let \\(f(x) = x\\) on \\((-\\pi, \\pi)\\). This is odd, so \\(a_n = 0\\) for all \\(n\\). The sine coefficients are</p>
        \\[
        b_n = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} x \\sin(nx)\\,dx = \\frac{2(-1)^{n+1}}{n}.
        \\]
        <p>So \\(x \\sim 2\\left[\\sin x - \\frac{\\sin 2x}{2} + \\frac{\\sin 3x}{3} - \\cdots\\right]\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-coefficients"></div>
`,
            visualizations: [
                {
                    id: 'viz-coefficients',
                    title: 'Fourier Coefficient Spectrum',
                    description: 'Bar chart showing the Fourier coefficients a_n (cosine, blue) and b_n (sine, orange) for the selected function. The rate of decay tells you about smoothness.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 280, scale: 1
                        });

                        var funcType = 'square';
                        var maxN = 20;

                        var funcSelect = document.createElement('select');
                        funcSelect.style.cssText = 'padding:4px 8px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.78rem;margin-right:8px;';
                        ['square', 'sawtooth', 'triangle', 'pulse'].forEach(function(name) {
                            var opt = document.createElement('option');
                            opt.value = name; opt.textContent = name.charAt(0).toUpperCase() + name.slice(1) + ' wave';
                            funcSelect.appendChild(opt);
                        });
                        funcSelect.addEventListener('change', function() { funcType = funcSelect.value; draw(); });
                        controls.appendChild(funcSelect);

                        function fourierCoeffs(type, n) {
                            if (type === 'square') {
                                if (n === 0) return { a: 0, b: 0 };
                                return { a: 0, b: (n % 2 === 1) ? 4 / (n * Math.PI) : 0 };
                            }
                            if (type === 'sawtooth') {
                                if (n === 0) return { a: 0, b: 0 };
                                return { a: 0, b: 2 * Math.pow(-1, n + 1) / (n * Math.PI) };
                            }
                            if (type === 'triangle') {
                                if (n === 0) return { a: 0, b: 0 };
                                return { a: (n % 2 === 1) ? 8 / (n * n * Math.PI * Math.PI) : 0, b: 0 };
                            }
                            if (type === 'pulse') {
                                if (n === 0) return { a: 1, b: 0 };
                                return { a: 2 * Math.sin(n * Math.PI / 2) / (n * Math.PI), b: 0 };
                            }
                            return { a: 0, b: 0 };
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var title = funcType.charAt(0).toUpperCase() + funcType.slice(1) + ' wave: Fourier coefficients';
                            viz.screenText(title, viz.width / 2, 18, viz.colors.white, 14);

                            var barW = Math.floor((viz.width - 100) / (maxN * 2 + 2));
                            var chartBottom = 280;
                            var chartTop = 50;
                            var chartH = chartBottom - chartTop;
                            var midY = (chartBottom + chartTop) / 2;

                            // Find max |coeff| for scaling
                            var maxVal = 0;
                            for (var i = 0; i <= maxN; i++) {
                                var c = fourierCoeffs(funcType, i);
                                maxVal = Math.max(maxVal, Math.abs(c.a), Math.abs(c.b));
                            }
                            if (maxVal < 0.01) maxVal = 1;
                            var scale = (chartH / 2 - 10) / maxVal;

                            // Zero line
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(50, midY); ctx.lineTo(viz.width - 20, midY); ctx.stroke();

                            // Draw bars
                            for (var n = 0; n <= maxN; n++) {
                                var c = fourierCoeffs(funcType, n);
                                var xBase = 70 + n * (barW * 2 + 4);

                                // a_n bar (blue)
                                if (Math.abs(c.a) > 1e-10) {
                                    var h = c.a * scale;
                                    ctx.fillStyle = viz.colors.blue;
                                    ctx.fillRect(xBase, midY - Math.max(h, 0), barW, Math.abs(h));
                                }

                                // b_n bar (orange)
                                if (Math.abs(c.b) > 1e-10) {
                                    var hb = c.b * scale;
                                    ctx.fillStyle = viz.colors.orange;
                                    ctx.fillRect(xBase + barW + 1, midY - Math.max(hb, 0), barW, Math.abs(hb));
                                }

                                // n label
                                if (n % 2 === 0 || maxN <= 12) {
                                    ctx.fillStyle = viz.colors.text; ctx.font = '9px -apple-system,sans-serif';
                                    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                    ctx.fillText(n.toString(), xBase + barW, chartBottom + 4);
                                }
                            }

                            // Legend
                            var ly = chartBottom + 24;
                            ctx.fillStyle = viz.colors.blue; ctx.fillRect(viz.width / 2 - 80, ly, 12, 12);
                            ctx.fillStyle = viz.colors.blue; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                            ctx.fillText('a_n (cosine)', viz.width / 2 - 64, ly + 6);

                            ctx.fillStyle = viz.colors.orange; ctx.fillRect(viz.width / 2 + 40, ly, 12, 12);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('b_n (sine)', viz.width / 2 + 56, ly + 6);

                            // Axis label
                            viz.screenText('n', viz.width - 15, chartBottom, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute the Fourier coefficients of \\(f(x) = |x|\\) on \\([-\\pi, \\pi]\\).',
                    hint: '\\(|x|\\) is even, so \\(b_n = 0\\). For \\(a_n\\), use \\(a_n = \\frac{2}{\\pi}\\int_0^{\\pi} x \\cos(nx)\\,dx\\) and integrate by parts.',
                    solution: '\\(a_0 = \\frac{1}{\\pi}\\int_{-\\pi}^{\\pi}|x|\\,dx = \\pi\\). For \\(n \\geq 1\\): \\(a_n = \\frac{2}{\\pi}\\int_0^\\pi x\\cos(nx)\\,dx = \\frac{2}{\\pi}\\left[\\frac{x\\sin(nx)}{n}\\bigg|_0^\\pi + \\frac{\\cos(nx)}{n^2}\\bigg|_0^\\pi\\right] = \\frac{2}{\\pi}\\cdot\\frac{(-1)^n - 1}{n^2}\\). So \\(a_n = \\begin{cases} -4/(\\pi n^2) & n \\text{ odd} \\\\ 0 & n \\text{ even}\\end{cases}\\). The series: \\(|x| = \\frac{\\pi}{2} - \\frac{4}{\\pi}\\sum_{k=0}^\\infty \\frac{\\cos(2k+1)x}{(2k+1)^2}\\).'
                },
                {
                    question: 'Why does the square wave have only odd-\\(n\\) sine coefficients? Give both an algebraic and a symmetry argument.',
                    hint: 'Think about the half-wave symmetry: \\(f(x + \\pi) = -f(x)\\).',
                    solution: 'Algebraically: \\(b_n = \\frac{2}{n\\pi}(1 - \\cos n\\pi)\\), and \\(\\cos n\\pi = (-1)^n\\), so \\(b_n = 0\\) when \\(n\\) is even. Symmetry: the square wave satisfies \\(f(x+\\pi) = -f(x)\\) (half-wave antisymmetry). A function with this property can only have odd harmonics, because \\(\\sin(n(x+\\pi)) = (-1)^n \\sin(nx)\\), which equals \\(-\\sin(nx)\\) only when \\(n\\) is odd.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Convergence
        // ================================================================
        {
            id: 'sec-convergence',
            title: 'Convergence',
            content: `
<h2>Convergence of Fourier Series</h2>

<div class="env-block intuition">
    <div class="env-title">Three Notions of Convergence</div>
    <div class="env-body">
        <p>There is no single answer to "does the Fourier series converge to \\(f\\)?" It depends on what you mean by "converge." We distinguish:</p>
        <ul>
            <li><strong>Pointwise convergence:</strong> \\(S_N(x) \\to f(x)\\) for each individual \\(x\\).</li>
            <li><strong>Uniform convergence:</strong> \\(\\sup_x |S_N(x) - f(x)| \\to 0\\).</li>
            <li><strong>\\(L^2\\) (mean-square) convergence:</strong> \\(\\int |S_N(x) - f(x)|^2\\,dx \\to 0\\).</li>
        </ul>
        <p>Each gives a different guarantee, and each requires different hypotheses on \\(f\\).</p>
    </div>
</div>

<h3>Pointwise Convergence</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 3.3 (Dirichlet's Theorem)</div>
    <div class="env-body">
        <p>If \\(f\\) is periodic with period \\(2L\\) and piecewise smooth on \\([-L, L]\\) (meaning \\(f\\) and \\(f'\\) are piecewise continuous), then the Fourier series of \\(f\\) converges pointwise:</p>
        \\[
        \\frac{a_0}{2} + \\sum_{n=1}^{\\infty}\\left[a_n\\cos\\frac{n\\pi x}{L} + b_n\\sin\\frac{n\\pi x}{L}\\right] = \\frac{f(x^+) + f(x^-)}{2}
        \\]
        <p>at every point \\(x\\). At points of continuity, this is simply \\(f(x)\\). At jump discontinuities, the series converges to the midpoint of the jump.</p>
    </div>
</div>

<h3>Uniform Convergence</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 3.4</div>
    <div class="env-body">
        <p>If \\(f\\) is continuous, periodic, and piecewise smooth, then its Fourier series converges <em>uniformly</em> to \\(f\\). Discontinuities destroy uniform convergence (the Gibbs phenomenon, below).</p>
    </div>
</div>

<h3>\\(L^2\\) Convergence</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 3.5 (\\(L^2\\) Convergence)</div>
    <div class="env-body">
        <p>If \\(f \\in L^2[-L, L]\\) (i.e., \\(\\int_{-L}^{L}|f(x)|^2\\,dx < \\infty\\)), then the Fourier series converges to \\(f\\) in \\(L^2\\):</p>
        \\[
        \\left\\| f - S_N \\right\\|_2^2 = \\int_{-L}^{L} |f(x) - S_N(x)|^2\\,dx \\to 0 \\quad \\text{as } N \\to \\infty.
        \\]
        <p>Moreover, the Fourier partial sums are the <strong>best approximation</strong>: among all trigonometric polynomials of degree \\(\\leq N\\), the Fourier partial sum minimizes the \\(L^2\\) error. This is a consequence of orthogonal projection in Hilbert space.</p>
    </div>
</div>

<h3>The Gibbs Phenomenon</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Gibbs Phenomenon)</div>
    <div class="env-body">
        <p>Near a jump discontinuity of height \\(d\\), the Fourier partial sum \\(S_N\\) overshoots by approximately \\(9\\%\\) of the jump (more precisely, by \\(d \\cdot \\frac{1}{\\pi}\\int_0^\\pi \\frac{\\sin t}{t}\\,dt \\approx 0.0895 \\cdot d\\) on each side). This overshoot does <em>not</em> diminish as \\(N \\to \\infty\\); it merely moves closer to the discontinuity. The total overshoot is approximately \\(17.9\\%\\) of the jump.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Gibbs vs. Convergence</div>
    <div class="env-body">
        <p>The Gibbs phenomenon is compatible with \\(L^2\\) convergence: the overshoot is confined to a region whose width shrinks to zero, so its contribution to the integral vanishes. But it prevents uniform convergence near the discontinuity.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-gibbs-phenomenon"></div>
`,
            visualizations: [
                {
                    id: 'viz-gibbs-phenomenon',
                    title: 'Gibbs Phenomenon',
                    description: 'Zoom into the discontinuity of a square wave. The ~9% overshoot never disappears no matter how many terms you add; it just gets pushed closer to the jump.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 200, scale: 150
                        });

                        var N = 20;

                        VizEngine.createSlider(controls, 'N terms', 5, 100, N, 1, function(v) {
                            N = Math.round(v); draw();
                        });

                        function squarePartialSum(x, Nterms) {
                            var s = 0;
                            for (var n = 1; n <= Nterms; n++) {
                                if (n % 2 === 1) {
                                    s += (4 / (n * Math.PI)) * Math.sin(n * x);
                                }
                            }
                            return s;
                        }

                        function draw() {
                            viz.clear();

                            var ctx = viz.ctx;
                            // Custom axes for zoom region around x=0
                            // x range: roughly [-0.5, 0.5], y range: [-1.5, 1.5]
                            var xMin = -0.8, xMax = 0.8;

                            // Grid
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var gx = -0.5; gx <= 0.5; gx += 0.5) {
                                var sgx = viz.toScreen(gx, 0);
                                ctx.beginPath(); ctx.moveTo(sgx[0], 0); ctx.lineTo(sgx[0], viz.height); ctx.stroke();
                            }
                            for (var gy = -1; gy <= 1; gy += 0.5) {
                                var sgy = viz.toScreen(0, gy);
                                ctx.beginPath(); ctx.moveTo(0, sgy[1]); ctx.lineTo(viz.width, sgy[1]); ctx.stroke();
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(0, viz.originY); ctx.lineTo(viz.width, viz.originY); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(viz.originX, 0); ctx.lineTo(viz.originX, viz.height); ctx.stroke();

                            // y-axis labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                            [-1, -0.5, 0.5, 1].forEach(function(v) {
                                var sp = viz.toScreen(0, v);
                                ctx.fillText(v.toFixed(1), viz.originX - 6, sp[1]);
                            });

                            // Square wave target
                            viz.drawFunction(function(x) { return x > 0 ? 1 : (x < 0 ? -1 : 0); }, xMin, xMax, viz.colors.blue + '88', 1.5, 600);

                            // Partial sum
                            viz.drawFunction(function(x) { return squarePartialSum(x, N); }, xMin, xMax, viz.colors.orange, 2.5, 800);

                            // Overshoot lines
                            var overshoot = 1.0895;
                            var osScreen = viz.toScreen(0, overshoot);
                            var osScreenNeg = viz.toScreen(0, -overshoot);
                            ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 1; ctx.setLineDash([4, 3]);
                            ctx.beginPath(); ctx.moveTo(0, osScreen[1]); ctx.lineTo(viz.width, osScreen[1]); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(0, osScreenNeg[1]); ctx.lineTo(viz.width, osScreenNeg[1]); ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.fillStyle = viz.colors.red; ctx.font = '10px -apple-system,sans-serif'; ctx.textAlign = 'left';
                            ctx.fillText('~1.089 (9% overshoot)', osScreen[0] + viz.width / 2 + 10, osScreen[1] - 4);

                            viz.screenText('Gibbs phenomenon, N = ' + N, viz.width / 2, 18, viz.colors.white, 14);
                            viz.screenText('The overshoot stays at ~9% regardless of N', viz.width / 2, viz.height - 12, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'At what value does the Fourier series of the square wave converge at \\(x = 0\\) (the point of discontinuity)? Verify this using Dirichlet\'s theorem.',
                    hint: 'At a jump discontinuity, the series converges to the average of the left and right limits.',
                    solution: 'At \\(x = 0\\), \\(f(0^+) = 1\\) and \\(f(0^-) = -1\\). By Dirichlet\'s theorem, the series converges to \\(\\frac{f(0^+) + f(0^-)}{2} = \\frac{1 + (-1)}{2} = 0\\). Indeed, every partial sum \\(S_N(0) = \\sum b_n \\sin(0) = 0\\), confirming this.'
                },
                {
                    question: 'Why does the Gibbs overshoot not contradict \\(L^2\\) convergence?',
                    hint: 'Think about the width of the region where the overshoot occurs as \\(N \\to \\infty\\).',
                    solution: 'The overshoot height remains at ~9%, but the width of the overshoot region shrinks as \\(O(1/N)\\). Therefore \\(\\int |S_N - f|^2\\,dx\\) receives a contribution of order \\((0.09)^2 \\cdot O(1/N) \\to 0\\) from the overshoot region. The \\(L^2\\) norm of the error still goes to zero; only the pointwise supremum does not.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Sine and Cosine Series
        // ================================================================
        {
            id: 'sec-sine-cosine',
            title: 'Sine and Cosine Series',
            content: `
<h2>Sine and Cosine Series</h2>

<div class="env-block intuition">
    <div class="env-title">Half-Range Expansions</div>
    <div class="env-body">
        <p>In PDE applications, we often have a function defined only on \\([0, L]\\) (e.g., the initial temperature of a rod). To apply Fourier methods, we <em>extend</em> \\(f\\) to \\([-L, L]\\) in a way that produces either a pure sine series or a pure cosine series. The choice is dictated by the boundary conditions of the PDE.</p>
    </div>
</div>

<h3>Odd and Even Extensions</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Odd and Even Extensions)</div>
    <div class="env-body">
        <p>Given \\(f\\) defined on \\([0, L]\\):</p>
        <ul>
            <li>The <strong>odd extension</strong> is \\(f_{\\text{odd}}(x) = \\begin{cases} f(x) & 0 < x < L \\\\ -f(-x) & -L < x < 0 \\end{cases}\\)</li>
            <li>The <strong>even extension</strong> is \\(f_{\\text{even}}(x) = \\begin{cases} f(x) & 0 < x < L \\\\ f(-x) & -L < x < 0 \\end{cases}\\)</li>
        </ul>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 3.6 (Half-Range Expansions)</div>
    <div class="env-body">
        <p>For \\(f\\) defined on \\([0, L]\\):</p>
        <p><strong>Fourier sine series</strong> (from the odd extension):</p>
        \\[
        f(x) = \\sum_{n=1}^{\\infty} b_n \\sin\\frac{n\\pi x}{L}, \\qquad b_n = \\frac{2}{L}\\int_0^L f(x)\\sin\\frac{n\\pi x}{L}\\,dx.
        \\]
        <p><strong>Fourier cosine series</strong> (from the even extension):</p>
        \\[
        f(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty} a_n \\cos\\frac{n\\pi x}{L}, \\qquad a_n = \\frac{2}{L}\\int_0^L f(x)\\cos\\frac{n\\pi x}{L}\\,dx.
        \\]
    </div>
</div>

<h3>Connection to Boundary Conditions</h3>

<div class="env-block remark">
    <div class="env-title">PDE Boundary Conditions</div>
    <div class="env-body">
        <p>The sine series naturally satisfies <strong>Dirichlet</strong> (zero) boundary conditions at \\(x = 0\\) and \\(x = L\\), because \\(\\sin(n\\pi \\cdot 0/L) = 0\\) and \\(\\sin(n\\pi \\cdot L/L) = 0\\). The cosine series naturally satisfies <strong>Neumann</strong> (zero flux) boundary conditions, because \\(\\frac{d}{dx}\\cos(n\\pi x/L)\\big|_{x=0} = 0\\) and similarly at \\(x = L\\). This is why the heat equation with insulated ends uses cosine series, while the heat equation with ends held at zero uses sine series.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Half-Range Sine Series of \\(f(x) = 1\\)</div>
    <div class="env-body">
        <p>On \\([0, \\pi]\\), \\(f(x) = 1\\). The sine coefficients are:</p>
        \\[
        b_n = \\frac{2}{\\pi}\\int_0^\\pi \\sin(nx)\\,dx = \\frac{2}{n\\pi}(1 - \\cos n\\pi) = \\begin{cases} \\frac{4}{n\\pi} & n \\text{ odd} \\\\ 0 & n \\text{ even}\\end{cases}
        \\]
        <p>Notice this gives the same series as the square wave! The odd extension of \\(f(x) = 1\\) on \\([0, \\pi]\\) is exactly the square wave on \\([-\\pi, \\pi]\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-odd-even-extension"></div>
`,
            visualizations: [
                {
                    id: 'viz-odd-even-extension',
                    title: 'Odd and Even Extensions',
                    description: 'The original function (green) is defined on [0, L]. Toggle between its odd extension (yielding a sine series) and even extension (yielding a cosine series). The dashed portion shows the extension on [-L, 0].',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 200, scale: 80
                        });

                        var extType = 'odd';
                        var funcType = 'parabolic';

                        var extSelect = document.createElement('select');
                        extSelect.style.cssText = 'padding:4px 8px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.78rem;margin-right:8px;';
                        [['odd', 'Odd Extension (Sine Series)'], ['even', 'Even Extension (Cosine Series)']].forEach(function(pair) {
                            var opt = document.createElement('option');
                            opt.value = pair[0]; opt.textContent = pair[1];
                            extSelect.appendChild(opt);
                        });
                        extSelect.addEventListener('change', function() { extType = extSelect.value; draw(); });
                        controls.appendChild(extSelect);

                        var fSelect = document.createElement('select');
                        fSelect.style.cssText = 'padding:4px 8px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.78rem;';
                        [['parabolic', 'x(1-x/\u03C0)'], ['linear', 'x/\u03C0'], ['constant', '1']].forEach(function(pair) {
                            var opt = document.createElement('option');
                            opt.value = pair[0]; opt.textContent = pair[1];
                            fSelect.appendChild(opt);
                        });
                        fSelect.addEventListener('change', function() { funcType = fSelect.value; draw(); });
                        controls.appendChild(fSelect);

                        var L = Math.PI;

                        function baseFunc(x) {
                            if (funcType === 'parabolic') return x * (1 - x / L);
                            if (funcType === 'linear') return x / L;
                            return 1;
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // Original function on [0, L] (green, thick)
                            viz.drawFunction(baseFunc, 0, L, viz.colors.green, 3, 200);

                            // Extension on [-L, 0] (dashed)
                            ctx.setLineDash([6, 4]);
                            if (extType === 'odd') {
                                viz.drawFunction(function(x) { return -baseFunc(-x); }, -L, 0, viz.colors.purple, 2.5, 200);
                            } else {
                                viz.drawFunction(function(x) { return baseFunc(-x); }, -L, 0, viz.colors.purple, 2.5, 200);
                            }
                            ctx.setLineDash([]);

                            // x-axis labels
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            var s1 = viz.toScreen(-L, 0), s2 = viz.toScreen(L, 0);
                            ctx.fillText('-L', s1[0], s1[1] + 4);
                            ctx.fillText('L', s2[0], s2[1] + 4);

                            // Region labels
                            viz.screenText('original f(x)', viz.width / 2 + 80, 30, viz.colors.green, 12);
                            viz.screenText(extType + ' extension', viz.width / 2 - 100, 30, viz.colors.purple, 12);

                            var label = extType === 'odd' ? 'Odd ext \u2192 Sine series' : 'Even ext \u2192 Cosine series';
                            viz.screenText(label, viz.width / 2, viz.height - 14, viz.colors.white, 13);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Find the Fourier sine series of \\(f(x) = x\\) on \\([0, \\pi]\\).',
                    hint: 'Compute \\(b_n = \\frac{2}{\\pi}\\int_0^\\pi x \\sin(nx)\\,dx\\) by integration by parts.',
                    solution: '\\(b_n = \\frac{2}{\\pi}\\int_0^\\pi x\\sin(nx)\\,dx = \\frac{2}{\\pi}\\left[-\\frac{x\\cos(nx)}{n}\\bigg|_0^\\pi + \\frac{1}{n}\\int_0^\\pi \\cos(nx)\\,dx\\right] = \\frac{2}{\\pi}\\left[-\\frac{\\pi(-1)^n}{n}\\right] = \\frac{-2(-1)^n}{n} = \\frac{2(-1)^{n+1}}{n}\\). So \\(x = 2\\sum_{n=1}^\\infty \\frac{(-1)^{n+1}}{n}\\sin(nx)\\) on \\((0,\\pi)\\).'
                },
                {
                    question: 'Find the Fourier cosine series of \\(f(x) = x\\) on \\([0, \\pi]\\). Why are the results so different from the sine series of the same function?',
                    hint: 'The even extension of \\(f(x) = x\\) on \\([0,\\pi]\\) is \\(|x|\\) on \\([-\\pi, \\pi]\\), while the odd extension is the sawtooth. Different extensions produce different series.',
                    solution: '\\(a_0 = \\frac{2}{\\pi}\\int_0^\\pi x\\,dx = \\pi\\). For \\(n \\geq 1\\): \\(a_n = \\frac{2}{\\pi}\\int_0^\\pi x\\cos(nx)\\,dx = \\frac{2}{\\pi n^2}((-1)^n - 1)\\). So \\(a_n = \\begin{cases}-4/(\\pi n^2) & n \\text{ odd} \\\\ 0 & n \\text{ even}\\end{cases}\\). The cosine series: \\(x = \\frac{\\pi}{2} - \\frac{4}{\\pi}\\sum_{k=0}^\\infty \\frac{\\cos((2k+1)x)}{(2k+1)^2}\\). The sine coefficients decay as \\(1/n\\) (slowly) while the cosine coefficients decay as \\(1/n^2\\) (faster), because the even extension \\(|x|\\) is continuous while the odd extension (sawtooth) has jumps.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Parseval's Theorem
        // ================================================================
        {
            id: 'sec-parseval',
            title: "Parseval's Theorem",
            content: `
<h2>Parseval's Theorem</h2>

<div class="env-block intuition">
    <div class="env-title">Energy Conservation</div>
    <div class="env-body">
        <p>In physics, the total energy of a vibrating string is proportional to \\(\\int |f(x)|^2\\,dx\\). When we decompose \\(f\\) into Fourier modes, each mode carries energy proportional to the square of its coefficient. Parseval's theorem says the total energy equals the sum of the energies in each mode. Nothing is lost or created in the decomposition.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 3.7 (Parseval's Theorem)</div>
    <div class="env-body">
        <p>If \\(f \\in L^2[-L, L]\\) has Fourier coefficients \\(a_n, b_n\\), then</p>
        \\[
        \\frac{1}{L}\\int_{-L}^{L} |f(x)|^2\\,dx = \\frac{a_0^2}{2} + \\sum_{n=1}^{\\infty}(a_n^2 + b_n^2).
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body">
        <p>Expand \\(\\|f\\|^2 = \\langle f, f \\rangle\\) using the Fourier series and apply orthogonality. Each cross term vanishes, leaving only the squared terms. The \\(L^2\\) convergence theorem guarantees the interchange of integral and sum.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>Applications of Parseval's Theorem</h3>

<div class="env-block example">
    <div class="env-title">Example: Summing \\(\\sum 1/n^2\\) via Parseval</div>
    <div class="env-body">
        <p>Apply Parseval to \\(f(x) = x\\) on \\([-\\pi, \\pi]\\). We computed \\(a_n = 0\\) and \\(b_n = 2(-1)^{n+1}/n\\). The left side is \\(\\frac{1}{\\pi}\\int_{-\\pi}^{\\pi} x^2\\,dx = \\frac{2\\pi^2}{3}\\). The right side is \\(\\sum_{n=1}^{\\infty} \\frac{4}{n^2}\\). Equating:</p>
        \\[
        \\frac{2\\pi^2}{3} = 4 \\sum_{n=1}^{\\infty} \\frac{1}{n^2} \\implies \\sum_{n=1}^{\\infty} \\frac{1}{n^2} = \\frac{\\pi^2}{6}.
        \\]
        <p>This is the Basel problem, solved by Euler in 1734. Parseval's theorem provides a clean Fourier-analytic proof.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: \\(\\sum 1/n^4\\)</div>
    <div class="env-body">
        <p>Applying Parseval to \\(f(x) = x^2\\) on \\([-\\pi, \\pi]\\) (compute the Fourier coefficients: \\(a_0 = 2\\pi^2/3\\), \\(a_n = 4(-1)^n/n^2\\)) yields \\(\\sum 1/n^4 = \\pi^4/90\\).</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Complex Form</div>
    <div class="env-body">
        <p>In complex notation, with \\(c_n = \\frac{1}{2L}\\int_{-L}^{L} f(x)e^{-in\\pi x/L}\\,dx\\), Parseval's theorem becomes</p>
        \\[\\frac{1}{2L}\\int_{-L}^{L}|f(x)|^2\\,dx = \\sum_{n=-\\infty}^{\\infty} |c_n|^2.\\]
        <p>This is the discrete analogue of the Plancherel theorem for the Fourier transform.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-parseval"></div>
`,
            visualizations: [
                {
                    id: 'viz-parseval',
                    title: "Parseval's Energy Spectrum",
                    description: 'The bar chart shows |c_n|^2 for each harmonic. Their sum (shown as a dashed line) equals the total L2 energy of the function. Watch how energy distributes across modes.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 60, originY: 310, scale: 1
                        });

                        var funcType = 'square';
                        var maxN = 20;

                        var funcSelect = document.createElement('select');
                        funcSelect.style.cssText = 'padding:4px 8px;border:1px solid #30363d;border-radius:4px;background:#1a1a40;color:#c9d1d9;font-size:0.78rem;margin-right:8px;';
                        ['square', 'sawtooth', 'triangle'].forEach(function(name) {
                            var opt = document.createElement('option');
                            opt.value = name; opt.textContent = name.charAt(0).toUpperCase() + name.slice(1) + ' wave';
                            funcSelect.appendChild(opt);
                        });
                        funcSelect.addEventListener('change', function() { funcType = funcSelect.value; draw(); });
                        controls.appendChild(funcSelect);

                        function fourierCoeffs(type, n) {
                            if (type === 'square') {
                                if (n === 0) return { a: 0, b: 0 };
                                return { a: 0, b: (n % 2 === 1) ? 4 / (n * Math.PI) : 0 };
                            }
                            if (type === 'sawtooth') {
                                if (n === 0) return { a: 0, b: 0 };
                                return { a: 0, b: 2 * Math.pow(-1, n + 1) / (n * Math.PI) };
                            }
                            if (type === 'triangle') {
                                if (n === 0) return { a: 0, b: 0 };
                                return { a: (n % 2 === 1) ? 8 / (n * n * Math.PI * Math.PI) : 0, b: 0 };
                            }
                            return { a: 0, b: 0 };
                        }

                        // Total L2 energy (1/pi * integral of f^2 over [-pi,pi])
                        function totalEnergy(type) {
                            // These are known: square = 2, sawtooth = 2pi^2/3, triangle: 2/3
                            if (type === 'square') return 2;
                            if (type === 'sawtooth') return 2 * Math.PI * Math.PI / 3;
                            if (type === 'triangle') return 2.0 / 3.0;
                            return 1;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText("Parseval's Energy Spectrum", viz.width / 2, 18, viz.colors.white, 14);

                            var chartBottom = 300;
                            var chartTop = 50;
                            var chartH = chartBottom - chartTop;
                            var barW = Math.floor((viz.width - 100) / (maxN + 1));

                            // Compute energies
                            var energies = [];
                            var cumSum = 0;
                            var maxE = 0;
                            for (var n = 0; n <= maxN; n++) {
                                var c = fourierCoeffs(funcType, n);
                                var en = (n === 0) ? c.a * c.a / 2 : (c.a * c.a + c.b * c.b);
                                energies.push(en);
                                cumSum += en;
                                maxE = Math.max(maxE, en);
                            }
                            if (maxE < 1e-10) maxE = 1;
                            var scale = (chartH - 20) / maxE;
                            var tE = totalEnergy(funcType);

                            // Draw bars
                            for (var i = 0; i <= maxN; i++) {
                                var h = energies[i] * scale;
                                var x = 70 + i * barW;
                                ctx.fillStyle = viz.colors.teal;
                                if (h > 0.5) {
                                    ctx.fillRect(x, chartBottom - h, barW - 2, h);
                                }

                                if (i % 2 === 0 || maxN <= 12) {
                                    ctx.fillStyle = viz.colors.text; ctx.font = '9px -apple-system,sans-serif';
                                    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                                    ctx.fillText(i.toString(), x + (barW - 2) / 2, chartBottom + 3);
                                }
                            }

                            // Total energy line
                            var tEY = chartBottom - tE * scale;
                            if (tEY > chartTop) {
                                ctx.strokeStyle = viz.colors.red; ctx.lineWidth = 1.5; ctx.setLineDash([6, 4]);
                                ctx.beginPath(); ctx.moveTo(60, tEY); ctx.lineTo(viz.width - 20, tEY); ctx.stroke();
                                ctx.setLineDash([]);
                                ctx.fillStyle = viz.colors.red; ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
                                ctx.fillText('Total L\u00B2 energy = ' + tE.toFixed(4), viz.width - 200, tEY - 4);
                            }

                            // Partial sum line
                            var cumY = chartBottom - cumSum * scale;
                            if (cumY > chartTop) {
                                ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
                                ctx.beginPath(); ctx.moveTo(60, cumY); ctx.lineTo(viz.width - 20, cumY); ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            // Summary
                            var pct = (cumSum / tE * 100).toFixed(1);
                            viz.screenText('Sum of first ' + (maxN + 1) + ' modes: ' + cumSum.toFixed(4) + ' (' + pct + '% of total)', viz.width / 2, chartBottom + 30, viz.colors.orange, 11);
                            viz.screenText('n', viz.width - 15, chartBottom, viz.colors.text, 11);
                            viz.screenText('|c_n|\u00B2', 40, chartTop - 5, viz.colors.teal, 11, 'center', 'bottom');
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use Parseval\'s theorem with the Fourier series of \\(f(x) = x\\) on \\([-\\pi,\\pi]\\) to prove \\(\\sum_{n=1}^{\\infty} 1/n^2 = \\pi^2/6\\).',
                    hint: 'Compute the left side \\(\\frac{1}{\\pi}\\int_{-\\pi}^\\pi x^2\\,dx\\) and equate with the right side \\(\\sum b_n^2\\) where \\(b_n = 2(-1)^{n+1}/n\\).',
                    solution: 'Left side: \\(\\frac{1}{\\pi}\\int_{-\\pi}^\\pi x^2\\,dx = \\frac{1}{\\pi}\\cdot\\frac{2\\pi^3}{3} = \\frac{2\\pi^2}{3}\\). Right side: \\(\\sum_{n=1}^\\infty b_n^2 = \\sum_{n=1}^\\infty \\frac{4}{n^2}\\). Parseval: \\(\\frac{2\\pi^2}{3} = \\sum_{n=1}^\\infty \\frac{4}{n^2}\\), so \\(\\sum \\frac{1}{n^2} = \\frac{\\pi^2}{6}\\).'
                },
                {
                    question: 'The Fourier sine series of \\(f(x) = 1\\) on \\([0, \\pi]\\) has \\(b_n = 4/(n\\pi)\\) for odd \\(n\\), \\(b_n = 0\\) for even \\(n\\). Use Parseval to evaluate \\(\\sum_{k=0}^{\\infty} 1/(2k+1)^2\\).',
                    hint: 'The Parseval identity for half-range sine series is \\(\\frac{2}{\\pi}\\int_0^\\pi |f|^2\\,dx = \\sum b_n^2\\).',
                    solution: 'Left side: \\(\\frac{2}{\\pi}\\int_0^\\pi 1\\,dx = 2\\). Right side: \\(\\sum_{k=0}^\\infty b_{2k+1}^2 = \\sum_{k=0}^\\infty \\frac{16}{(2k+1)^2\\pi^2}\\). Equating: \\(2 = \\frac{16}{\\pi^2}\\sum_{k=0}^\\infty \\frac{1}{(2k+1)^2}\\), so \\(\\sum_{k=0}^\\infty \\frac{1}{(2k+1)^2} = \\frac{\\pi^2}{8}\\). (This is equivalent to \\(\\sum 1/n^2 = \\pi^2/6\\) by splitting into odd and even terms.)'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to the Heat Equation
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge to the Heat Equation',
            content: `
<h2>Bridge: From Fourier Series to PDE Solutions</h2>

<div class="env-block intuition">
    <div class="env-title">Putting It All Together</div>
    <div class="env-body">
        <p>With Fourier series in hand, we can now describe the strategy for solving linear PDEs on finite intervals. The key insight: if the initial condition can be decomposed into modes, and each mode evolves independently, then we can solve the PDE mode by mode and sum up the solutions.</p>
    </div>
</div>

<h3>The Separation of Variables Strategy</h3>

<p>Consider the heat equation on \\([0, L]\\) with Dirichlet boundary conditions:</p>

\\[
\\begin{cases}
u_t = k\\, u_{xx}, & 0 < x < L,\\; t > 0 \\\\
u(0, t) = u(L, t) = 0 \\\\
u(x, 0) = f(x)
\\end{cases}
\\]

<p>Separation of variables (Chapter 4) shows that the solution is</p>

\\[
u(x, t) = \\sum_{n=1}^{\\infty} b_n\\, e^{-k(n\\pi/L)^2 t}\\, \\sin\\frac{n\\pi x}{L},
\\]

<p>where the \\(b_n\\) are exactly the Fourier sine coefficients of the initial condition \\(f(x)\\):</p>

\\[
b_n = \\frac{2}{L}\\int_0^L f(x)\\sin\\frac{n\\pi x}{L}\\,dx.
\\]

<h3>Why This Works</h3>

<ol>
    <li><strong>Completeness:</strong> The Fourier sine series can represent any reasonable \\(f\\) on \\([0, L]\\).</li>
    <li><strong>Modal independence:</strong> Each term \\(b_n e^{-k(n\\pi/L)^2 t}\\sin(n\\pi x/L)\\) satisfies both the PDE and the boundary conditions independently.</li>
    <li><strong>Superposition:</strong> The PDE is linear, so the sum of solutions is a solution.</li>
    <li><strong>Exponential decay:</strong> Each mode decays at rate \\(k(n\\pi/L)^2\\). Higher modes decay faster. After a short time, only the lowest mode survives, and the temperature profile approaches a single sine arch.</li>
</ol>

<h3>Analogous Structure for Other PDEs</h3>

<div class="env-block remark">
    <div class="env-title">The Same Pattern, Different Evolution</div>
    <div class="env-body">
        <p>The wave equation uses the same Fourier decomposition, but each mode oscillates rather than decays: the exponential \\(e^{-k(n\\pi/L)^2 t}\\) is replaced by \\(\\cos(cn\\pi t/L)\\) and \\(\\sin(cn\\pi t/L)\\). Laplace's equation on a rectangle uses Fourier series in one variable and hyperbolic functions in the other. In every case, Fourier series provide the mechanism for matching initial and boundary data.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 3.8 (Smoothing Effect of the Heat Equation)</div>
    <div class="env-body">
        <p>No matter how rough the initial data \\(f\\), the solution \\(u(x,t)\\) is infinitely differentiable for \\(t > 0\\). This is because the exponential factor \\(e^{-kn^2\\pi^2 t/L^2}\\) decays faster than any polynomial in \\(n\\), making the Fourier series (and all its term-by-term derivatives) converge absolutely and uniformly for \\(t > 0\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-fourier-approximation-error"></div>

<h3>Looking Ahead</h3>

<p>In Chapter 4, we will carry out the separation of variables procedure in detail and prove that the resulting series is indeed a solution of the heat equation. The Fourier series machinery developed in this chapter is the essential ingredient.</p>
`,
            visualizations: [
                {
                    id: 'viz-fourier-approximation-error',
                    title: 'Fourier Approximation Error',
                    description: 'The L2 error ||f - S_N|| as a function of N. Smooth functions (triangle wave) have rapidly decaying error; discontinuous functions (square wave) converge slowly.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 70, originY: 340, scale: 1
                        });

                        var maxN = 40;

                        function fourierCoeffs(type, n) {
                            if (type === 'square') {
                                if (n === 0) return { a: 0, b: 0 };
                                return { a: 0, b: (n % 2 === 1) ? 4 / (n * Math.PI) : 0 };
                            }
                            if (type === 'sawtooth') {
                                if (n === 0) return { a: 0, b: 0 };
                                return { a: 0, b: 2 * Math.pow(-1, n + 1) / (n * Math.PI) };
                            }
                            if (type === 'triangle') {
                                if (n === 0) return { a: 0, b: 0 };
                                return { a: (n % 2 === 1) ? 8 / (n * n * Math.PI * Math.PI) : 0, b: 0 };
                            }
                            return { a: 0, b: 0 };
                        }

                        function totalEnergy(type) {
                            if (type === 'square') return 2;
                            if (type === 'sawtooth') return 2 * Math.PI * Math.PI / 3;
                            if (type === 'triangle') return 2.0 / 3.0;
                            return 1;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('L\u00B2 Approximation Error vs N', viz.width / 2, 18, viz.colors.white, 14);

                            var chartLeft = 70, chartRight = viz.width - 30;
                            var chartTop = 50, chartBottom = 320;
                            var chartW = chartRight - chartLeft;
                            var chartH = chartBottom - chartTop;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(chartLeft, chartBottom); ctx.lineTo(chartRight, chartBottom); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(chartLeft, chartBottom); ctx.lineTo(chartLeft, chartTop); ctx.stroke();

                            // Compute errors for each function type
                            var types = ['square', 'sawtooth', 'triangle'];
                            var typeColors = [viz.colors.blue, viz.colors.orange, viz.colors.green];
                            var typeLabels = ['Square (O(1/N))', 'Sawtooth (O(1/N))', 'Triangle (O(1/N\u00B3))'];

                            // Use log scale for y
                            var allErrors = [];
                            types.forEach(function(type) {
                                var errs = [];
                                var tE = totalEnergy(type);
                                var cumE = 0;
                                for (var n = 0; n <= maxN; n++) {
                                    var c = fourierCoeffs(type, n);
                                    cumE += (n === 0) ? c.a * c.a / 2 : (c.a * c.a + c.b * c.b);
                                    var err = Math.sqrt(Math.max(0, tE - cumE));
                                    errs.push(err);
                                }
                                allErrors.push(errs);
                            });

                            // Y-axis: log scale
                            var yMin = -4, yMax = 0.5;
                            var yRange = yMax - yMin;

                            // Grid lines
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 0.5;
                            for (var yg = Math.ceil(yMin); yg <= Math.floor(yMax); yg++) {
                                var py = chartBottom - (yg - yMin) / yRange * chartH;
                                ctx.beginPath(); ctx.moveTo(chartLeft, py); ctx.lineTo(chartRight, py); ctx.stroke();
                                ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
                                ctx.fillText('10^' + yg, chartLeft - 5, py);
                            }

                            // X-axis labels
                            ctx.fillStyle = viz.colors.text; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
                            for (var xl = 0; xl <= maxN; xl += 5) {
                                var px = chartLeft + (xl / maxN) * chartW;
                                ctx.fillText(xl.toString(), px, chartBottom + 4);
                            }

                            // Plot each curve
                            allErrors.forEach(function(errs, ti) {
                                ctx.strokeStyle = typeColors[ti]; ctx.lineWidth = 2;
                                ctx.beginPath();
                                var started = false;
                                for (var n = 1; n <= maxN; n++) {
                                    var val = errs[n];
                                    if (val <= 0) val = 1e-10;
                                    var logVal = Math.log10(val);
                                    if (logVal < yMin) logVal = yMin;
                                    var px = chartLeft + (n / maxN) * chartW;
                                    var py = chartBottom - (logVal - yMin) / yRange * chartH;
                                    if (!started) { ctx.moveTo(px, py); started = true; }
                                    else { ctx.lineTo(px, py); }
                                }
                                ctx.stroke();
                            });

                            // Legend
                            var legY = chartBottom + 26;
                            types.forEach(function(type, ti) {
                                var lx = chartLeft + ti * 170;
                                ctx.fillStyle = typeColors[ti]; ctx.fillRect(lx, legY, 12, 12);
                                ctx.fillStyle = typeColors[ti]; ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
                                ctx.fillText(typeLabels[ti], lx + 16, legY + 6);
                            });

                            viz.screenText('N (number of terms)', viz.width / 2, chartBottom + 50, viz.colors.text, 11);
                            viz.screenText('log\u2081\u2080 ||f - S_N||', 30, (chartTop + chartBottom) / 2, viz.colors.text, 10, 'center', 'middle');
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For the heat equation \\(u_t = u_{xx}\\) on \\([0, \\pi]\\) with \\(u(0,t) = u(\\pi,t) = 0\\) and initial condition \\(u(x,0) = \\sin(x) + 3\\sin(5x)\\), write down the solution immediately without computing any integrals.',
                    hint: 'The initial condition is already in Fourier sine form. Each mode simply acquires its own exponential decay factor.',
                    solution: 'The initial condition is already a Fourier sine series with \\(b_1 = 1\\) and \\(b_5 = 3\\) (all others zero). Each mode decays: \\(u(x,t) = e^{-t}\\sin(x) + 3e^{-25t}\\sin(5x)\\). The 5th harmonic decays 25 times faster than the fundamental. By \\(t = 0.1\\), the second term has decayed by a factor of \\(e^{-2.5} \\approx 0.08\\), while the first has only decayed by \\(e^{-0.1} \\approx 0.90\\).'
                },
                {
                    question: 'Explain why the smoothness of \\(f\\) determines the rate at which Fourier coefficients decay, and give the general rule.',
                    hint: 'Integration by parts in the formula for \\(b_n\\) brings down factors of \\(1/n\\) for each derivative that exists.',
                    solution: 'If \\(f\\) has \\(k\\) continuous derivatives (with the \\(k\\)-th derivative being piecewise continuous), then integrating by parts \\(k\\) times in the formula for the Fourier coefficients shows that \\(|a_n|, |b_n| = O(1/n^{k+1})\\). Specifically: one integration by parts gives \\(O(1/n)\\) (the boundary terms must vanish or you get stuck). Each additional derivative gains another factor of \\(1/n\\). Discontinuities in \\(f\\) itself give \\(O(1/n)\\) decay; a continuous \\(f\\) with discontinuous \\(f\'\\) gives \\(O(1/n^2)\\); and so on. Analytic (real-analytic) functions have exponentially decaying coefficients.'
                }
            ]
        }
    ]
});
