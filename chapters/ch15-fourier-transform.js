window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch15',
    number: 15,
    title: 'Fourier Transform Methods',
    subtitle: 'From Fourier series to Fourier transform: PDEs on the whole line',
    sections: [
        // ================================================================
        // SECTION 1: Motivation — From Series to Transform
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>From Fourier Series to the Fourier Transform</h2>

<div class="env-block intuition">
    <div class="env-title">Why a New Tool?</div>
    <div class="env-body">
        <p>In earlier chapters, we solved PDEs on bounded domains (a finite rod, a finite string) using <strong>Fourier series</strong>: we expanded solutions in a discrete family of sines and cosines. But what happens when the domain is all of \\(\\mathbb{R}\\)? There is no finite length \\(L\\) to set the fundamental frequency, and the spectrum of eigenvalues becomes continuous rather than discrete. The Fourier <em>transform</em> is the natural extension of Fourier series to unbounded domains.</p>
    </div>
</div>

<h3>The Limiting Argument</h3>

<p>Consider a function \\(f\\) defined on \\([-L, L]\\). Its Fourier series is</p>

\\[
f(x) = \\sum_{n=-\\infty}^{\\infty} c_n \\, e^{i n \\pi x / L}, \\quad c_n = \\frac{1}{2L} \\int_{-L}^{L} f(x) \\, e^{-i n \\pi x / L} \\, dx.
\\]

<p>Set \\(\\xi_n = n\\pi / L\\) and \\(\\Delta\\xi = \\pi / L\\). Then</p>

\\[
f(x) = \\sum_{n} \\left[ \\frac{1}{2\\pi} \\int_{-L}^{L} f(y) \\, e^{-i \\xi_n y} \\, dy \\right] e^{i \\xi_n x} \\, \\Delta\\xi.
\\]

<p>As \\(L \\to \\infty\\), the spacing \\(\\Delta\\xi \\to 0\\), the sum becomes an integral over \\(\\xi \\in \\mathbb{R}\\), and we arrive at the <strong>Fourier inversion formula</strong>:</p>

\\[
f(x) = \\frac{1}{2\\pi} \\int_{-\\infty}^{\\infty} \\left[ \\int_{-\\infty}^{\\infty} f(y) \\, e^{-i\\xi y} \\, dy \\right] e^{i\\xi x} \\, d\\xi.
\\]

<p>The inner integral defines the <strong>Fourier transform</strong> of \\(f\\), and the outer integral is its <strong>inverse</strong>.</p>

<div class="env-block remark">
    <div class="env-title">Discrete vs. Continuous</div>
    <div class="env-body">
        <p>Fourier series decomposes a function into <em>countably many</em> harmonics \\(e^{in\\pi x/L}\\), one for each integer \\(n\\). The Fourier transform decomposes into a <em>continuum</em> of harmonics \\(e^{i\\xi x}\\), one for each real \\(\\xi\\). This is the hallmark of working on an infinite domain: the spectrum is continuous.</p>
    </div>
</div>

<h3>Physical Intuition</h3>

<p>A function \\(f(x)\\) describes a signal in <em>physical space</em> (or <em>time domain</em>). Its Fourier transform \\(\\hat{f}(\\xi)\\) describes the same signal in <em>frequency space</em> (or <em>spectral domain</em>). Every linear constant-coefficient PDE becomes an ODE in frequency space; this is the power of the method.</p>

<div class="env-block example">
    <div class="env-title">Preview: The Heat Equation</div>
    <div class="env-body">
        <p>The heat equation \\(u_t = k u_{xx}\\) on \\(\\mathbb{R}\\) becomes, after Fourier transform in \\(x\\):</p>
        \\[\\hat{u}_t = -k\\xi^2 \\hat{u},\\]
        <p>which is an ODE in \\(t\\) for each fixed \\(\\xi\\). The solution is \\(\\hat{u}(\\xi, t) = \\hat{u}_0(\\xi) \\, e^{-k\\xi^2 t}\\), a simple exponential decay at each frequency. Inverting gives the familiar Gaussian heat kernel.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: []
        },

        // ================================================================
        // SECTION 2: The Fourier Transform
        // ================================================================
        {
            id: 'sec-transform',
            title: 'The Fourier Transform',
            content: `
<h2>The Fourier Transform</h2>

<div class="env-block definition">
    <div class="env-title">Definition 15.1 (Fourier Transform)</div>
    <div class="env-body">
        <p>Let \\(f \\in L^1(\\mathbb{R})\\). The <strong>Fourier transform</strong> of \\(f\\) is</p>
        \\[
        \\hat{f}(\\xi) = \\mathcal{F}[f](\\xi) = \\int_{-\\infty}^{\\infty} f(x) \\, e^{-i\\xi x} \\, dx, \\quad \\xi \\in \\mathbb{R}.
        \\]
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Convention Warning</div>
    <div class="env-body">
        <p>Different books use different sign and normalization conventions. Some place \\(1/\\sqrt{2\\pi}\\) in front of both the transform and the inverse; some use \\(e^{+i\\xi x}\\) in the forward transform. We use the convention most common in PDE theory: no prefactor in the forward transform, \\(1/(2\\pi)\\) in the inverse, and \\(e^{-i\\xi x}\\) in the forward direction.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 15.1 (Riemann-Lebesgue Lemma)</div>
    <div class="env-body">
        <p>If \\(f \\in L^1(\\mathbb{R})\\), then \\(\\hat{f}\\) is continuous and \\(\\hat{f}(\\xi) \\to 0\\) as \\(|\\xi| \\to \\infty\\).</p>
    </div>
</div>

<p>The Riemann-Lebesgue lemma says that the high-frequency content of any integrable function must decay. This is intuitive: rapid oscillations of \\(e^{-i\\xi x}\\) cause cancellation in the integral.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 15.2 (Fourier Inversion)</div>
    <div class="env-body">
        <p>If \\(f\\) and \\(\\hat{f}\\) are both in \\(L^1(\\mathbb{R})\\), then</p>
        \\[
        f(x) = \\frac{1}{2\\pi} \\int_{-\\infty}^{\\infty} \\hat{f}(\\xi) \\, e^{i\\xi x} \\, d\\xi
        \\]
        <p>for all \\(x\\) where \\(f\\) is continuous.</p>
    </div>
</div>

<h3>Plancherel's Theorem</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 15.3 (Plancherel / Parseval)</div>
    <div class="env-body">
        <p>The Fourier transform extends to a unitary map on \\(L^2(\\mathbb{R})\\) (up to the factor \\(2\\pi\\)). Specifically,</p>
        \\[
        \\int_{-\\infty}^{\\infty} |f(x)|^2 \\, dx = \\frac{1}{2\\pi} \\int_{-\\infty}^{\\infty} |\\hat{f}(\\xi)|^2 \\, d\\xi.
        \\]
        <p>In words: the total "energy" of a signal is the same whether measured in physical space or in frequency space.</p>
    </div>
</div>

<h3>Key Transform Pairs</h3>

<p>Several transform pairs are worth memorizing:</p>

<table style="width:100%;border-collapse:collapse;margin:1em 0;">
<thead><tr style="border-bottom:2px solid #30363d;">
    <th style="padding:6px 12px;text-align:left;">\\(f(x)\\)</th>
    <th style="padding:6px 12px;text-align:left;">\\(\\hat{f}(\\xi)\\)</th>
</tr></thead>
<tbody>
<tr style="border-bottom:1px solid #21262d;"><td style="padding:6px 12px;">\\(e^{-a|x|}\\) &ensp; (\\(a > 0\\))</td><td style="padding:6px 12px;">\\(\\displaystyle\\frac{2a}{a^2 + \\xi^2}\\)</td></tr>
<tr style="border-bottom:1px solid #21262d;"><td style="padding:6px 12px;">\\(e^{-ax^2}\\) &ensp; (\\(a > 0\\))</td><td style="padding:6px 12px;">\\(\\displaystyle\\sqrt{\\frac{\\pi}{a}} \\, e^{-\\xi^2/(4a)}\\)</td></tr>
<tr style="border-bottom:1px solid #21262d;"><td style="padding:6px 12px;">\\(\\mathbf{1}_{[-1,1]}(x)\\) (rect)</td><td style="padding:6px 12px;">\\(\\displaystyle\\frac{2\\sin\\xi}{\\xi}\\)</td></tr>
<tr><td style="padding:6px 12px;">\\(\\displaystyle\\frac{\\sin(ax)}{\\pi x}\\) (sinc)</td><td style="padding:6px 12px;">\\(\\mathbf{1}_{[-a,a]}(\\xi)\\)</td></tr>
</tbody>
</table>

<p>Notice the duality: a Gaussian transforms to a Gaussian, and a rectangle transforms to a sinc (and vice versa).</p>

<div class="viz-placeholder" data-viz="viz-fourier-transform-pair"></div>
`,
            visualizations: [
                {
                    id: 'viz-fourier-transform-pair',
                    title: 'Fourier Transform Pairs',
                    description: 'Choose a function and see it side-by-side with its Fourier transform. A Gaussian transforms to a Gaussian; a rectangle to a sinc; and so on.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 140, originY: 170, scale: 40
                        });

                        var funcType = 'gaussian';
                        var paramA = 1.0;

                        var btnGauss = VizEngine.createButton(controls, 'Gaussian', function() { funcType = 'gaussian'; draw(); });
                        var btnRect = VizEngine.createButton(controls, 'Rectangle', function() { funcType = 'rect'; draw(); });
                        var btnExp = VizEngine.createButton(controls, 'Exp decay', function() { funcType = 'expdecay'; draw(); });
                        var btnTri = VizEngine.createButton(controls, 'Triangle', function() { funcType = 'triangle'; draw(); });
                        VizEngine.createSlider(controls, 'a', 0.3, 3.0, paramA, 0.1, function(v) { paramA = v; draw(); });

                        function fSpace(x) {
                            if (funcType === 'gaussian') return Math.exp(-paramA * x * x);
                            if (funcType === 'rect') return Math.abs(x) <= paramA ? 1 : 0;
                            if (funcType === 'expdecay') return Math.exp(-paramA * Math.abs(x));
                            if (funcType === 'triangle') return Math.abs(x) <= paramA ? 1 - Math.abs(x) / paramA : 0;
                            return 0;
                        }

                        function fHat(xi) {
                            if (funcType === 'gaussian') return Math.sqrt(Math.PI / paramA) * Math.exp(-xi * xi / (4 * paramA));
                            if (funcType === 'rect') return Math.abs(xi) < 0.001 ? 2 * paramA : 2 * Math.sin(paramA * xi) / xi;
                            if (funcType === 'expdecay') return 2 * paramA / (paramA * paramA + xi * xi);
                            if (funcType === 'triangle') {
                                if (Math.abs(xi) < 0.001) return paramA;
                                var half = paramA * xi / 2;
                                return paramA * (Math.sin(half) / half) * (Math.sin(half) / half);
                            }
                            return 0;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var halfW = viz.width / 2;

                            // Left panel: f(x)
                            ctx.save();
                            ctx.beginPath();
                            ctx.rect(0, 0, halfW - 5, viz.height);
                            ctx.clip();

                            var leftEngine = {
                                originX: halfW / 2,
                                originY: viz.height * 0.6,
                                scale: 40,
                                toScreen: function(x, y) {
                                    return [this.originX + x * this.scale, this.originY - y * this.scale];
                                }
                            };

                            // Grid and axis for left
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            var sy0 = leftEngine.originY;
                            ctx.beginPath(); ctx.moveTo(10, sy0); ctx.lineTo(halfW - 10, sy0); ctx.stroke();
                            var sx0 = leftEngine.originX;
                            ctx.beginPath(); ctx.moveTo(sx0, 10); ctx.lineTo(sx0, viz.height - 10); ctx.stroke();

                            // Draw f(x)
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var px = 10; px < halfW - 10; px++) {
                                var x = (px - leftEngine.originX) / leftEngine.scale;
                                var y = fSpace(x);
                                var spt = leftEngine.toScreen(x, y);
                                if (!started) { ctx.moveTo(spt[0], spt[1]); started = true; }
                                else ctx.lineTo(spt[0], spt[1]);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('f(x)', halfW / 2, 20);
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('x', halfW - 20, sy0 - 8);

                            ctx.restore();

                            // Right panel: f-hat(xi)
                            ctx.save();
                            ctx.beginPath();
                            ctx.rect(halfW + 5, 0, halfW - 5, viz.height);
                            ctx.clip();

                            var rightEngine = {
                                originX: halfW + halfW / 2,
                                originY: viz.height * 0.6,
                                scale: 20,
                                toScreen: function(x, y) {
                                    return [this.originX + x * this.scale, this.originY - y * this.scale];
                                }
                            };

                            // Find max of fHat for auto-scaling
                            var maxFH = 0;
                            for (var xi = -8; xi <= 8; xi += 0.1) {
                                var fh = Math.abs(fHat(xi));
                                if (fh > maxFH) maxFH = fh;
                            }
                            var rScale = maxFH > 0 ? Math.min(40, 100 / maxFH) : 40;
                            rightEngine.scale = 20;
                            var yScale = maxFH > 0 ? (viz.height * 0.45) / maxFH : 40;

                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            var rsy0 = rightEngine.originY;
                            ctx.beginPath(); ctx.moveTo(halfW + 10, rsy0); ctx.lineTo(viz.width - 10, rsy0); ctx.stroke();
                            var rsx0 = rightEngine.originX;
                            ctx.beginPath(); ctx.moveTo(rsx0, 10); ctx.lineTo(rsx0, viz.height - 10); ctx.stroke();

                            // Draw f-hat(xi)
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            started = false;
                            for (var rpx = halfW + 10; rpx < viz.width - 10; rpx++) {
                                var xiVal = (rpx - rightEngine.originX) / rightEngine.scale;
                                var yVal = fHat(xiVal);
                                var rsy = rightEngine.originY - yVal * yScale;
                                if (!started) { ctx.moveTo(rpx, rsy); started = true; }
                                else ctx.lineTo(rpx, rsy);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('\u0192\u0302(\u03BE)', halfW + halfW / 2, 20);
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('\u03BE', viz.width - 20, rsy0 - 8);

                            ctx.restore();

                            // Divider
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(halfW, 0); ctx.lineTo(halfW, viz.height); ctx.stroke();
                            ctx.setLineDash([]);

                            // Arrow label
                            ctx.fillStyle = viz.colors.teal; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('\u2192 FT \u2192', halfW, viz.height - 10);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute the Fourier transform of \\(f(x) = e^{-a|x|}\\) for \\(a > 0\\) directly from the definition.',
                    hint: 'Split the integral at \\(x = 0\\) and integrate each half separately. You will need \\(\\int_0^\\infty e^{-(a+i\\xi)x} dx = \\frac{1}{a+i\\xi}\\) when \\(a > 0\\).',
                    solution: '\\(\\hat{f}(\\xi) = \\int_{-\\infty}^0 e^{ax} e^{-i\\xi x} dx + \\int_0^\\infty e^{-ax} e^{-i\\xi x} dx = \\frac{1}{a - i\\xi} + \\frac{1}{a + i\\xi} = \\frac{2a}{a^2 + \\xi^2}\\).'
                },
                {
                    question: 'Verify the Plancherel theorem for \\(f(x) = e^{-x^2}\\): check that \\(\\int |f|^2 dx = \\frac{1}{2\\pi}\\int |\\hat{f}|^2 d\\xi\\).',
                    hint: 'Use the Gaussian integral \\(\\int_{-\\infty}^\\infty e^{-ax^2} dx = \\sqrt{\\pi/a}\\) and the fact that the Fourier transform of \\(e^{-x^2}\\) is \\(\\sqrt{\\pi}\\,e^{-\\xi^2/4}\\).',
                    solution: 'LHS: \\(\\int e^{-2x^2} dx = \\sqrt{\\pi/2}\\). RHS: \\(\\frac{1}{2\\pi}\\int \\pi e^{-\\xi^2/2} d\\xi = \\frac{1}{2\\pi} \\cdot \\pi \\cdot \\sqrt{2\\pi} = \\sqrt{\\pi/2}\\). Both sides equal \\(\\sqrt{\\pi/2}\\). \\(\\checkmark\\)'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Properties of the Fourier Transform
        // ================================================================
        {
            id: 'sec-properties',
            title: 'Properties',
            content: `
<h2>Properties of the Fourier Transform</h2>

<p>The Fourier transform converts operations in physical space into algebraic operations in frequency space. This is what makes it so powerful for solving PDEs.</p>

<h3>Linearity</h3>

<div class="env-block theorem">
    <div class="env-title">Property 1 (Linearity)</div>
    <div class="env-body">
        <p>\\(\\mathcal{F}[\\alpha f + \\beta g] = \\alpha \\hat{f} + \\beta \\hat{g}\\) for all constants \\(\\alpha, \\beta\\).</p>
    </div>
</div>

<h3>Derivatives Become Multiplication</h3>

<div class="env-block theorem">
    <div class="env-title">Property 2 (Derivative Rule)</div>
    <div class="env-body">
        <p>If \\(f\\) and \\(f'\\) are in \\(L^1(\\mathbb{R})\\) and \\(f(x) \\to 0\\) as \\(|x| \\to \\infty\\), then</p>
        \\[
        \\mathcal{F}[f'](\\xi) = i\\xi \\, \\hat{f}(\\xi).
        \\]
        <p>More generally, \\(\\mathcal{F}[f^{(n)}](\\xi) = (i\\xi)^n \\hat{f}(\\xi)\\).</p>
    </div>
</div>

<p>This is the key property for PDEs: differentiation in \\(x\\) becomes multiplication by \\(i\\xi\\). A second derivative \\(u_{xx}\\) becomes \\(-\\xi^2 \\hat{u}\\). So a PDE involving \\(x\\)-derivatives becomes an ODE (or algebraic equation) in \\(\\xi\\).</p>

<div class="env-block proof">
    <div class="env-title">Proof (Derivative Rule)</div>
    <div class="env-body">
        <p>Integrate by parts:</p>
        \\[
        \\mathcal{F}[f'](\\xi) = \\int_{-\\infty}^{\\infty} f'(x) e^{-i\\xi x} dx = \\Big[ f(x) e^{-i\\xi x} \\Big]_{-\\infty}^{\\infty} + i\\xi \\int_{-\\infty}^{\\infty} f(x) e^{-i\\xi x} dx.
        \\]
        <p>The boundary terms vanish since \\(f(x) \\to 0\\) as \\(|x| \\to \\infty\\), leaving \\(i\\xi \\hat{f}(\\xi)\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>Convolution Becomes Multiplication</h3>

<div class="env-block definition">
    <div class="env-title">Definition 15.2 (Convolution)</div>
    <div class="env-body">
        <p>The <strong>convolution</strong> of \\(f\\) and \\(g\\) is</p>
        \\[
        (f * g)(x) = \\int_{-\\infty}^{\\infty} f(y) \\, g(x - y) \\, dy.
        \\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 15.4 (Convolution Theorem)</div>
    <div class="env-body">
        <p>If \\(f, g \\in L^1(\\mathbb{R})\\), then</p>
        \\[
        \\mathcal{F}[f * g](\\xi) = \\hat{f}(\\xi) \\cdot \\hat{g}(\\xi).
        \\]
        <p>Convolution in physical space becomes pointwise multiplication in frequency space.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        \\[
        \\mathcal{F}[f*g](\\xi) = \\int \\left(\\int f(y) g(x-y) dy\\right) e^{-i\\xi x} dx = \\int f(y) e^{-i\\xi y} \\left(\\int g(x-y) e^{-i\\xi(x-y)} dx\\right) dy = \\hat{f}(\\xi) \\hat{g}(\\xi).
        \\]
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>Other Useful Properties</h3>

<div class="env-block theorem">
    <div class="env-title">Property 3 (Shift)</div>
    <div class="env-body">
        <p>\\(\\mathcal{F}[f(x - a)](\\xi) = e^{-ia\\xi} \\hat{f}(\\xi)\\). A shift in space produces a phase shift in frequency.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Property 4 (Scaling)</div>
    <div class="env-body">
        <p>For \\(a \\neq 0\\): \\(\\mathcal{F}[f(ax)](\\xi) = \\frac{1}{|a|} \\hat{f}(\\xi / a)\\). Compressing in space expands in frequency, and vice versa.</p>
    </div>
</div>

<p>The scaling property is the mathematical underpinning of the <strong>uncertainty principle</strong>: a function cannot be simultaneously narrow in both physical and frequency space.</p>

<div class="viz-placeholder" data-viz="viz-uncertainty"></div>
<div class="viz-placeholder" data-viz="viz-convolution-multiplication"></div>
`,
            visualizations: [
                {
                    id: 'viz-uncertainty',
                    title: 'Uncertainty Principle',
                    description: 'A narrow Gaussian in \\(x\\) has a wide Fourier transform in \\(\\xi\\), and vice versa. Adjust the width \\(\\sigma\\) of the Gaussian and watch both sides respond. The product of the widths is constant.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 300,
                            originX: 140, originY: 150, scale: 40
                        });
                        var sigma = 1.0;
                        VizEngine.createSlider(controls, '\u03C3', 0.2, 3.0, sigma, 0.1, function(v) { sigma = v; });

                        viz.animate(function(t) {
                            // Gentle auto-oscillation
                            var s = sigma;
                            var time = t * 0.001;
                            // Use slider value directly
                            viz.clear();
                            var ctx = viz.ctx;
                            var halfW = viz.width / 2;

                            // Left: f(x) = exp(-x^2/(2*sigma^2))
                            ctx.save();
                            ctx.beginPath(); ctx.rect(0, 0, halfW - 5, viz.height); ctx.clip();
                            var lox = halfW / 2, loy = viz.height * 0.65, lsc = 40;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(10, loy); ctx.lineTo(halfW - 10, loy); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(lox, 10); ctx.lineTo(lox, viz.height - 10); ctx.stroke();

                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var px = 10; px < halfW - 10; px++) {
                                var x = (px - lox) / lsc;
                                var y = Math.exp(-x * x / (2 * s * s));
                                var sy = loy - y * (viz.height * 0.5);
                                px === 10 ? ctx.moveTo(px, sy) : ctx.lineTo(px, sy);
                            }
                            ctx.stroke();

                            // Width markers
                            var sxL = lox - s * lsc, sxR = lox + s * lsc;
                            if (sxL > 10 && sxR < halfW - 10) {
                                ctx.strokeStyle = viz.colors.blue + '66'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
                                ctx.beginPath(); ctx.moveTo(sxL, 10); ctx.lineTo(sxL, viz.height - 10); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(sxR, 10); ctx.lineTo(sxR, viz.height - 10); ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText('f(x)', halfW / 2, 18);
                            ctx.fillStyle = viz.colors.blue; ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('\u03C3 = ' + s.toFixed(2), halfW / 2, 34);
                            ctx.restore();

                            // Right: f-hat(xi) ~ exp(-sigma^2 xi^2 / 2), width ~ 1/sigma
                            ctx.save();
                            ctx.beginPath(); ctx.rect(halfW + 5, 0, halfW - 5, viz.height); ctx.clip();
                            var rox = halfW + halfW / 2, roy = viz.height * 0.65, rsc = 20;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(halfW + 10, roy); ctx.lineTo(viz.width - 10, roy); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(rox, 10); ctx.lineTo(rox, viz.height - 10); ctx.stroke();

                            var sigmaXi = 1 / s;
                            var ampScale = s * Math.sqrt(2 * Math.PI);
                            var maxAmp = Math.min(ampScale, viz.height * 0.5);
                            var normFactor = maxAmp / ampScale;

                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var rpx = halfW + 10; rpx < viz.width - 10; rpx++) {
                                var xi = (rpx - rox) / rsc;
                                var yv = ampScale * Math.exp(-s * s * xi * xi / 2);
                                var rsy = roy - yv * normFactor * (viz.height * 0.5) / ampScale * 0.8;
                                rpx === halfW + 10 ? ctx.moveTo(rpx, rsy) : ctx.lineTo(rpx, rsy);
                            }
                            ctx.stroke();

                            // Width markers for frequency
                            var xiW = sigmaXi;
                            var rsxL = rox - xiW * rsc, rsxR = rox + xiW * rsc;
                            if (rsxL > halfW + 10 && rsxR < viz.width - 10) {
                                ctx.strokeStyle = viz.colors.orange + '66'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
                                ctx.beginPath(); ctx.moveTo(rsxL, 10); ctx.lineTo(rsxL, viz.height - 10); ctx.stroke();
                                ctx.beginPath(); ctx.moveTo(rsxR, 10); ctx.lineTo(rsxR, viz.height - 10); ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText('\u0192\u0302(\u03BE)', halfW + halfW / 2, 18);
                            ctx.fillStyle = viz.colors.orange; ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('1/\u03C3 = ' + sigmaXi.toFixed(2), halfW + halfW / 2, 34);
                            ctx.restore();

                            // Divider
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(halfW, 0); ctx.lineTo(halfW, viz.height); ctx.stroke();
                            ctx.setLineDash([]);

                            // Product display
                            ctx.fillStyle = viz.colors.teal; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('\u03C3 \u00D7 (1/\u03C3) = ' + (s * sigmaXi).toFixed(2) + ' = const', viz.width / 2, viz.height - 8);
                        });
                        return viz;
                    }
                },
                {
                    id: 'viz-convolution-multiplication',
                    title: 'Convolution Becomes Multiplication',
                    description: 'Watch the Fourier transform turn convolution into pointwise multiplication. Two Gaussians are convolved in physical space; their transforms are multiplied in frequency space. The result is the same either way.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var sigma1 = 0.8;
                        var sigma2 = 1.2;
                        VizEngine.createSlider(controls, '\u03C3\u2081', 0.3, 2.0, sigma1, 0.1, function(v) { sigma1 = v; draw(); });
                        VizEngine.createSlider(controls, '\u03C3\u2082', 0.3, 2.0, sigma2, 0.1, function(v) { sigma2 = v; draw(); });

                        function gauss(x, s) { return Math.exp(-x * x / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI)); }
                        function gaussHat(xi, s) { return Math.exp(-s * s * xi * xi / 2); }

                        function drawPanel(ctx, x0, y0, w, h, title, funcs, xRange, colors, labels) {
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 0.8;
                            var axisY = y0 + h * 0.75;
                            ctx.beginPath(); ctx.moveTo(x0, axisY); ctx.lineTo(x0 + w, axisY); ctx.stroke();
                            var midX = x0 + w / 2;
                            ctx.beginPath(); ctx.moveTo(midX, y0 + 15); ctx.lineTo(midX, y0 + h); ctx.stroke();

                            var maxV = 0;
                            for (var fi = 0; fi < funcs.length; fi++) {
                                for (var t = 0; t <= 100; t++) {
                                    var xv = xRange[0] + (xRange[1] - xRange[0]) * t / 100;
                                    maxV = Math.max(maxV, Math.abs(funcs[fi](xv)));
                                }
                            }
                            var yScale = maxV > 0 ? (h * 0.6) / maxV : 1;

                            for (var fi2 = 0; fi2 < funcs.length; fi2++) {
                                ctx.strokeStyle = colors[fi2]; ctx.lineWidth = 2;
                                ctx.beginPath();
                                var started = false;
                                for (var px = 0; px <= w; px++) {
                                    var xv2 = xRange[0] + (xRange[1] - xRange[0]) * px / w;
                                    var yv = funcs[fi2](xv2);
                                    var sy = axisY - yv * yScale;
                                    if (!started) { ctx.moveTo(x0 + px, sy); started = true; }
                                    else ctx.lineTo(x0 + px, sy);
                                }
                                ctx.stroke();
                            }

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 11px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText(title, x0 + w / 2, y0 + 10);

                            if (labels) {
                                for (var li = 0; li < labels.length; li++) {
                                    ctx.fillStyle = colors[li]; ctx.font = '10px -apple-system,sans-serif';
                                    ctx.textAlign = 'left'; ctx.fillText(labels[li], x0 + 5, y0 + 24 + li * 13);
                                }
                            }
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var pw = 270, ph = 170;
                            var sConv = Math.sqrt(sigma1 * sigma1 + sigma2 * sigma2);

                            // Top-left: f and g in x-space
                            drawPanel(ctx, 5, 5, pw, ph, 'Physical Space: f, g',
                                [function(x) { return gauss(x, sigma1); }, function(x) { return gauss(x, sigma2); }],
                                [-5, 5], [viz.colors.blue, viz.colors.teal], ['f (\u03C3\u2081=' + sigma1.toFixed(1) + ')', 'g (\u03C3\u2082=' + sigma2.toFixed(1) + ')']);

                            // Top-right: f-hat and g-hat in xi-space
                            drawPanel(ctx, 285, 5, pw, ph, 'Frequency Space: \u0192\u0302, \u011D\u0302',
                                [function(xi) { return gaussHat(xi, sigma1); }, function(xi) { return gaussHat(xi, sigma2); }],
                                [-5, 5], [viz.colors.blue, viz.colors.teal], ['\u0192\u0302', '\u011D\u0302']);

                            // Bottom-left: f*g in x-space
                            drawPanel(ctx, 5, 195, pw, ph, 'f * g (convolution)',
                                [function(x) { return gauss(x, sConv); }],
                                [-5, 5], [viz.colors.purple], ['\u03C3 = \u221A(\u03C3\u2081\u00B2+\u03C3\u2082\u00B2) = ' + sConv.toFixed(2)]);

                            // Bottom-right: f-hat * g-hat (product) in xi-space
                            drawPanel(ctx, 285, 195, pw, ph, '\u0192\u0302 \u00B7 \u011D\u0302 (multiplication)',
                                [function(xi) { return gaussHat(xi, sigma1) * gaussHat(xi, sigma2); }],
                                [-5, 5], [viz.colors.purple], ['product']);

                            // Arrows
                            ctx.fillStyle = viz.colors.teal; ctx.font = '12px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('FT \u2192', 278, 95);
                            ctx.fillText('FT \u2192', 278, 285);
                            ctx.fillText('\u2193 convolve', 140, 192);
                            ctx.fillText('\u2193 multiply', 420, 192);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove the shift property: if \\(\\hat{f}(\\xi)\\) is the Fourier transform of \\(f(x)\\), show that the transform of \\(f(x-a)\\) is \\(e^{-ia\\xi}\\hat{f}(\\xi)\\).',
                    hint: 'Substitute \\(u = x - a\\) in the integral defining the transform of \\(f(x-a)\\).',
                    solution: '\\(\\int f(x-a) e^{-i\\xi x} dx = \\int f(u) e^{-i\\xi(u+a)} du = e^{-ia\\xi} \\int f(u) e^{-i\\xi u} du = e^{-ia\\xi} \\hat{f}(\\xi)\\).'
                },
                {
                    question: 'If \\(f(x) = e^{-|x|}\\), compute \\(f * f\\) using the convolution theorem.',
                    hint: 'The transform of \\(e^{-|x|}\\) is \\(2/(1+\\xi^2)\\). The transform of \\(f*f\\) is \\(\\hat{f}^2 = 4/(1+\\xi^2)^2\\). Now invert using partial fractions or the known transform pair.',
                    solution: '\\(\\widehat{f*f}(\\xi) = \\left(\\frac{2}{1+\\xi^2}\\right)^2 = \\frac{4}{(1+\\xi^2)^2}\\). Inverting (e.g., by partial fractions or table lookup) gives \\((f*f)(x) = (1+|x|)e^{-|x|}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Heat Equation via Fourier Transform
        // ================================================================
        {
            id: 'sec-heat',
            title: 'Heat Equation via FT',
            content: `
<h2>Heat Equation via Fourier Transform</h2>

<p>We now apply the Fourier transform machinery to solve the heat equation on the entire real line.</p>

<div class="env-block theorem">
    <div class="env-title">Problem</div>
    <div class="env-body">
        <p>Solve the initial value problem:</p>
        \\[
        \\begin{cases}
        u_t = k \\, u_{xx}, & x \\in \\mathbb{R}, \\; t > 0, \\\\
        u(x, 0) = f(x).
        \\end{cases}
        \\]
    </div>
</div>

<h3>Step 1: Transform in \\(x\\)</h3>

<p>Apply \\(\\mathcal{F}\\) to both sides with respect to \\(x\\), treating \\(t\\) as a parameter:</p>
\\[
\\hat{u}_t(\\xi, t) = k \\cdot (i\\xi)^2 \\hat{u}(\\xi, t) = -k\\xi^2 \\hat{u}(\\xi, t).
\\]

<p>This is now an ODE in \\(t\\) for each fixed frequency \\(\\xi\\).</p>

<h3>Step 2: Solve the ODE</h3>

<p>The solution of \\(\\hat{u}_t = -k\\xi^2 \\hat{u}\\) with initial condition \\(\\hat{u}(\\xi, 0) = \\hat{f}(\\xi)\\) is:</p>

\\[
\\hat{u}(\\xi, t) = \\hat{f}(\\xi) \\, e^{-k\\xi^2 t}.
\\]

<div class="env-block intuition">
    <div class="env-title">What Does This Mean?</div>
    <div class="env-body">
        <p>Each frequency component \\(\\xi\\) decays exponentially at rate \\(k\\xi^2\\). High frequencies (large \\(|\\xi|\\)) decay much faster than low frequencies. This is why the heat equation smooths out sharp features: it is a low-pass filter.</p>
    </div>
</div>

<h3>Step 3: Invert</h3>

<p>The product \\(\\hat{f}(\\xi) \\cdot e^{-k\\xi^2 t}\\) in frequency space corresponds to a <strong>convolution</strong> in physical space. The inverse Fourier transform of \\(e^{-k\\xi^2 t}\\) is the <strong>heat kernel</strong>:</p>

\\[
\\Phi(x, t) = \\frac{1}{\\sqrt{4\\pi k t}} \\, e^{-x^2/(4kt)}.
\\]

<p>Therefore the solution is</p>

\\[
u(x, t) = (\\Phi(\\cdot, t) * f)(x) = \\frac{1}{\\sqrt{4\\pi k t}} \\int_{-\\infty}^{\\infty} f(y) \\, e^{-(x-y)^2/(4kt)} \\, dy.
\\]

<p>This is exactly the formula we derived in Chapter 5 by other means. The Fourier transform approach is arguably the most elegant derivation.</p>

<div class="env-block remark">
    <div class="env-title">The Gaussian Stays Gaussian</div>
    <div class="env-body">
        <p>If the initial data is itself a Gaussian, \\(f(x) = e^{-\\alpha x^2}\\), the solution is another Gaussian whose width grows with time: \\(u(x,t) = \\frac{1}{\\sqrt{1 + 4\\alpha kt}} \\exp\\!\\left(-\\frac{\\alpha x^2}{1 + 4\\alpha kt}\\right)\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-heat-via-ft"></div>
`,
            visualizations: [
                {
                    id: 'viz-heat-via-ft',
                    title: 'Heat Equation: Physical and Frequency Space',
                    description: 'Watch the heat equation evolve in both physical space (left: the solution \\(u(x,t)\\) spreading out) and frequency space (right: \\(\\hat{u}(\\xi,t)\\) being multiplied by the decaying factor \\(e^{-k\\xi^2 t}\\)). High frequencies decay first.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 0, originY: 0, scale: 1
                        });

                        var kVal = 1.0;
                        var tVal = 0.0;
                        var playing = false;
                        var initType = 'gaussian';

                        VizEngine.createSlider(controls, 'k', 0.1, 3.0, kVal, 0.1, function(v) { kVal = v; });
                        VizEngine.createButton(controls, 'Gaussian', function() { initType = 'gaussian'; tVal = 0; });
                        VizEngine.createButton(controls, 'Step', function() { initType = 'step'; tVal = 0; });
                        VizEngine.createButton(controls, 'Play/Pause', function() { playing = !playing; });
                        VizEngine.createButton(controls, 'Reset', function() { tVal = 0; });

                        function initF(x) {
                            if (initType === 'gaussian') return Math.exp(-4 * x * x);
                            if (initType === 'step') return Math.abs(x) <= 1 ? 1 : 0;
                            return 0;
                        }

                        function initFHat(xi) {
                            if (initType === 'gaussian') return Math.sqrt(Math.PI / 4) * Math.exp(-xi * xi / 16);
                            if (initType === 'step') return Math.abs(xi) < 0.01 ? 2 : 2 * Math.sin(xi) / xi;
                            return 0;
                        }

                        // Numerical solution via convolution with heat kernel
                        function heatSol(x, t) {
                            if (t < 0.001) return initF(x);
                            var sum = 0;
                            var dy = 0.05;
                            for (var y = -8; y <= 8; y += dy) {
                                sum += initF(y) * Math.exp(-(x - y) * (x - y) / (4 * kVal * t)) * dy;
                            }
                            return sum / Math.sqrt(4 * Math.PI * kVal * t);
                        }

                        function heatHat(xi, t) {
                            return initFHat(xi) * Math.exp(-kVal * xi * xi * t);
                        }

                        viz.animate(function(timestamp) {
                            if (playing) tVal += 0.008;
                            if (tVal > 5) tVal = 5;

                            viz.clear();
                            var ctx = viz.ctx;
                            var halfW = viz.width / 2;

                            // Left panel: u(x,t)
                            var lox = halfW / 2, loy = viz.height * 0.65, lsc = 35;
                            ctx.save();
                            ctx.beginPath(); ctx.rect(0, 0, halfW - 5, viz.height); ctx.clip();
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(10, loy); ctx.lineTo(halfW - 10, loy); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(lox, 10); ctx.lineTo(lox, viz.height - 10); ctx.stroke();

                            // Initial data (faded)
                            ctx.strokeStyle = viz.colors.blue + '44'; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var px = 10; px < halfW - 10; px++) {
                                var x = (px - lox) / lsc;
                                var y = initF(x);
                                var sy = loy - y * (viz.height * 0.5);
                                px === 10 ? ctx.moveTo(px, sy) : ctx.lineTo(px, sy);
                            }
                            ctx.stroke();

                            // Current solution
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var px2 = 10; px2 < halfW - 10; px2++) {
                                var x2 = (px2 - lox) / lsc;
                                var y2 = heatSol(x2, tVal);
                                var sy2 = loy - y2 * (viz.height * 0.5);
                                px2 === 10 ? ctx.moveTo(px2, sy2) : ctx.lineTo(px2, sy2);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText('u(x, t)', halfW / 2, 16);
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('t = ' + tVal.toFixed(2), halfW / 2, 32);
                            ctx.restore();

                            // Right panel: u-hat(xi,t)
                            var rox = halfW + halfW / 2, roy = viz.height * 0.65, rsc = 15;
                            ctx.save();
                            ctx.beginPath(); ctx.rect(halfW + 5, 0, halfW - 5, viz.height); ctx.clip();
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(halfW + 10, roy); ctx.lineTo(viz.width - 10, roy); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(rox, 10); ctx.lineTo(rox, viz.height - 10); ctx.stroke();

                            // Find max for scaling
                            var maxH = 0.001;
                            for (var xi = -8; xi <= 8; xi += 0.5) { maxH = Math.max(maxH, Math.abs(initFHat(xi))); }
                            var hScale = (viz.height * 0.5) / maxH;

                            // Initial transform (faded)
                            ctx.strokeStyle = viz.colors.orange + '44'; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var rpx = halfW + 10; rpx < viz.width - 10; rpx++) {
                                var xi2 = (rpx - rox) / rsc;
                                var yh = initFHat(xi2);
                                var rsy = roy - yh * hScale;
                                rpx === halfW + 10 ? ctx.moveTo(rpx, rsy) : ctx.lineTo(rpx, rsy);
                            }
                            ctx.stroke();

                            // Current transform
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var rpx2 = halfW + 10; rpx2 < viz.width - 10; rpx2++) {
                                var xi3 = (rpx2 - rox) / rsc;
                                var yh2 = heatHat(xi3, tVal);
                                var rsy2 = roy - yh2 * hScale;
                                rpx2 === halfW + 10 ? ctx.moveTo(rpx2, rsy2) : ctx.lineTo(rpx2, rsy2);
                            }
                            ctx.stroke();

                            // Decay envelope e^{-k*xi^2*t}
                            ctx.strokeStyle = viz.colors.red + '66'; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            for (var rpx3 = halfW + 10; rpx3 < viz.width - 10; rpx3++) {
                                var xi4 = (rpx3 - rox) / rsc;
                                var env = maxH * Math.exp(-kVal * xi4 * xi4 * tVal);
                                var esy = roy - env * hScale;
                                rpx3 === halfW + 10 ? ctx.moveTo(rpx3, esy) : ctx.lineTo(rpx3, esy);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText('\u00FB(\u03BE, t)', halfW + halfW / 2, 16);
                            ctx.fillStyle = viz.colors.red; ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillText('envelope: e^{-k\u03BE\u00B2t}', halfW + halfW / 2, 32);
                            ctx.restore();

                            // Divider
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(halfW, 0); ctx.lineTo(halfW, viz.height); ctx.stroke();
                            ctx.setLineDash([]);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve the heat equation \\(u_t = u_{xx}\\) on \\(\\mathbb{R}\\) with initial data \\(u(x,0) = e^{-x^2}\\). Express the answer as a single Gaussian.',
                    hint: 'Take the Fourier transform: \\(\\hat{u}(\\xi, t) = \\sqrt{\\pi} e^{-\\xi^2/4} \\cdot e^{-\\xi^2 t} = \\sqrt{\\pi} e^{-\\xi^2(1+4t)/4}\\). Now invert the Gaussian.',
                    solution: '\\(\\hat{u}(\\xi,t) = \\sqrt{\\pi}\\, e^{-\\xi^2(1+4t)/4}\\). This is the transform of \\(\\frac{1}{\\sqrt{1+4t}} e^{-x^2/(1+4t)}\\). So \\(u(x,t) = \\frac{1}{\\sqrt{1+4t}} \\exp\\!\\left(-\\frac{x^2}{1+4t}\\right)\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Wave Equation via Fourier Transform
        // ================================================================
        {
            id: 'sec-wave',
            title: 'Wave Equation via FT',
            content: `
<h2>Wave Equation via Fourier Transform</h2>

<div class="env-block theorem">
    <div class="env-title">Problem</div>
    <div class="env-body">
        <p>Solve the initial value problem:</p>
        \\[
        \\begin{cases}
        u_{tt} = c^2 u_{xx}, & x \\in \\mathbb{R}, \\; t > 0, \\\\
        u(x, 0) = f(x), \\\\
        u_t(x, 0) = g(x).
        \\end{cases}
        \\]
    </div>
</div>

<h3>Step 1: Transform</h3>

<p>Fourier transform in \\(x\\):</p>
\\[
\\hat{u}_{tt} = c^2 (i\\xi)^2 \\hat{u} = -c^2 \\xi^2 \\hat{u}.
\\]

<p>This is a second-order ODE in \\(t\\): \\(\\hat{u}_{tt} + c^2\\xi^2 \\hat{u} = 0\\), which is the harmonic oscillator equation at frequency \\(\\omega = c|\\xi|\\).</p>

<h3>Step 2: Solve the ODE</h3>

<p>The general solution is \\(\\hat{u}(\\xi, t) = A(\\xi) \\cos(c\\xi t) + B(\\xi) \\sin(c\\xi t)\\). From the initial conditions:</p>
\\[
\\hat{u}(\\xi, 0) = A(\\xi) = \\hat{f}(\\xi), \\quad \\hat{u}_t(\\xi, 0) = c\\xi B(\\xi) = \\hat{g}(\\xi).
\\]

<p>So \\(B(\\xi) = \\hat{g}(\\xi) / (c\\xi)\\) and</p>
\\[
\\hat{u}(\\xi, t) = \\hat{f}(\\xi) \\cos(c\\xi t) + \\frac{\\hat{g}(\\xi)}{c\\xi} \\sin(c\\xi t).
\\]

<h3>Step 3: Recover d'Alembert's Formula</h3>

<p>Using \\(\\cos(c\\xi t) = \\frac{1}{2}(e^{ic\\xi t} + e^{-ic\\xi t})\\) and the shift property, the first term inverts to</p>
\\[
\\frac{1}{2}[f(x + ct) + f(x - ct)].
\\]

<p>For the second term, write \\(\\frac{\\sin(c\\xi t)}{c\\xi} = \\frac{1}{2c} \\int_{-ct}^{ct} e^{i\\xi s} ds\\) (which can be verified directly). This shows the second term inverts to \\(\\frac{1}{2c}\\int_{x-ct}^{x+ct} g(s)\\,ds\\). Combining:</p>

\\[
\\boxed{u(x, t) = \\frac{f(x+ct) + f(x-ct)}{2} + \\frac{1}{2c} \\int_{x-ct}^{x+ct} g(s) \\, ds.}
\\]

<p>This is <strong>d'Alembert's formula</strong> from Chapter 7, now derived via the Fourier transform.</p>

<div class="env-block remark">
    <div class="env-title">Frequency Space Interpretation</div>
    <div class="env-body">
        <p>In frequency space, the wave equation does not cause decay (unlike the heat equation). Instead, each frequency component oscillates at its natural frequency \\(c|\\xi|\\). This is why waves propagate without distortion in the 1D case: all frequencies travel at the same speed \\(c\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-wave-via-ft"></div>
`,
            visualizations: [
                {
                    id: 'viz-wave-via-ft',
                    title: 'Wave Equation in Frequency Space',
                    description: 'Each frequency component oscillates but does not decay. Two delta-like peaks in frequency space correspond to two traveling waves in physical space. Compare with the heat equation where high frequencies are damped.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 0, originY: 0, scale: 1
                        });

                        var cVal = 1.0;
                        var tVal = 0;
                        var playing = false;
                        VizEngine.createSlider(controls, 'c', 0.3, 3.0, cVal, 0.1, function(v) { cVal = v; });
                        VizEngine.createButton(controls, 'Play/Pause', function() { playing = !playing; });
                        VizEngine.createButton(controls, 'Reset', function() { tVal = 0; });

                        // Initial data: Gaussian bump
                        function f0(x) { return Math.exp(-2 * x * x); }
                        function f0Hat(xi) { return Math.sqrt(Math.PI / 2) * Math.exp(-xi * xi / 8); }

                        viz.animate(function(timestamp) {
                            if (playing) tVal += 0.015;

                            viz.clear();
                            var ctx = viz.ctx;
                            var halfW = viz.width / 2;

                            // Left panel: u(x,t) = 0.5*(f0(x+ct) + f0(x-ct))
                            var lox = halfW / 2, loy = viz.height * 0.6, lsc = 30;
                            ctx.save();
                            ctx.beginPath(); ctx.rect(0, 0, halfW - 5, viz.height); ctx.clip();
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(10, loy); ctx.lineTo(halfW - 10, loy); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(lox, 10); ctx.lineTo(lox, viz.height - 10); ctx.stroke();

                            // Initial (faded)
                            ctx.strokeStyle = viz.colors.blue + '33'; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var px = 10; px < halfW - 10; px++) {
                                var x = (px - lox) / lsc;
                                var sy = loy - f0(x) * (viz.height * 0.4);
                                px === 10 ? ctx.moveTo(px, sy) : ctx.lineTo(px, sy);
                            }
                            ctx.stroke();

                            // Right-traveling wave
                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var px2 = 10; px2 < halfW - 10; px2++) {
                                var x2 = (px2 - lox) / lsc;
                                var sy2 = loy - 0.5 * f0(x2 - cVal * tVal) * (viz.height * 0.4);
                                px2 === 10 ? ctx.moveTo(px2, sy2) : ctx.lineTo(px2, sy2);
                            }
                            ctx.stroke();

                            // Left-traveling wave
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var px3 = 10; px3 < halfW - 10; px3++) {
                                var x3 = (px3 - lox) / lsc;
                                var sy3 = loy - 0.5 * f0(x3 + cVal * tVal) * (viz.height * 0.4);
                                px3 === 10 ? ctx.moveTo(px3, sy3) : ctx.lineTo(px3, sy3);
                            }
                            ctx.stroke();

                            // Sum
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var px4 = 10; px4 < halfW - 10; px4++) {
                                var x4 = (px4 - lox) / lsc;
                                var uval = 0.5 * (f0(x4 - cVal * tVal) + f0(x4 + cVal * tVal));
                                var sy4 = loy - uval * (viz.height * 0.4);
                                px4 === 10 ? ctx.moveTo(px4, sy4) : ctx.lineTo(px4, sy4);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText('u(x, t) = d\'Alembert', halfW / 2, 16);
                            ctx.fillStyle = viz.colors.text; ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillText('t = ' + tVal.toFixed(2), halfW / 2, 32);
                            ctx.fillStyle = viz.colors.teal; ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillText('right \u2192', halfW / 2 + 50, 46);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.fillText('\u2190 left', halfW / 2 - 50, 46);
                            ctx.restore();

                            // Right panel: frequency space
                            var rox = halfW + halfW / 2, roy = viz.height * 0.6, rsc = 12;
                            ctx.save();
                            ctx.beginPath(); ctx.rect(halfW + 5, 0, halfW - 5, viz.height); ctx.clip();
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(halfW + 10, roy); ctx.lineTo(viz.width - 10, roy); ctx.stroke();
                            ctx.beginPath(); ctx.moveTo(rox, 10); ctx.lineTo(rox, viz.height - 10); ctx.stroke();

                            var maxH = Math.sqrt(Math.PI / 2);
                            var hScale = (viz.height * 0.35) / maxH;

                            // |u-hat(xi,t)| = |f0Hat * cos(c*xi*t)|
                            // Real part
                            ctx.strokeStyle = viz.colors.purple; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var rpx = halfW + 10; rpx < viz.width - 10; rpx++) {
                                var xi = (rpx - rox) / rsc;
                                var realPart = f0Hat(xi) * Math.cos(cVal * xi * tVal);
                                var rsy = roy - realPart * hScale;
                                rpx === halfW + 10 ? ctx.moveTo(rpx, rsy) : ctx.lineTo(rpx, rsy);
                            }
                            ctx.stroke();

                            // Envelope (original f0Hat, constant in time)
                            ctx.strokeStyle = viz.colors.green + '55'; ctx.lineWidth = 1.5; ctx.setLineDash([3, 3]);
                            ctx.beginPath();
                            for (var rpx2 = halfW + 10; rpx2 < viz.width - 10; rpx2++) {
                                var xi2 = (rpx2 - rox) / rsc;
                                var env = f0Hat(xi2);
                                var esy = roy - env * hScale;
                                rpx2 === halfW + 10 ? ctx.moveTo(rpx2, esy) : ctx.lineTo(rpx2, esy);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText('Re \u00FB(\u03BE, t)', halfW + halfW / 2, 16);
                            ctx.fillStyle = viz.colors.green; ctx.font = '10px -apple-system,sans-serif';
                            ctx.fillText('envelope = |\u0192\u0302\u2080| (no decay!)', halfW + halfW / 2, 32);
                            ctx.restore();

                            // Divider
                            ctx.strokeStyle = viz.colors.grid; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
                            ctx.beginPath(); ctx.moveTo(halfW, 0); ctx.lineTo(halfW, viz.height); ctx.stroke();
                            ctx.setLineDash([]);
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Use the Fourier transform to solve \\(u_{tt} = c^2 u_{xx}\\) with \\(u(x,0) = 0\\) and \\(u_t(x,0) = e^{-x^2}\\).',
                    hint: 'The \\(f\\)-term vanishes. You need to invert \\(\\frac{\\hat{g}(\\xi)}{c\\xi}\\sin(c\\xi t)\\). Use the representation \\(\\frac{\\sin(c\\xi t)}{c\\xi} = \\frac{1}{2c}\\int_{-ct}^{ct} e^{i\\xi s} ds\\).',
                    solution: '\\(u(x,t) = \\frac{1}{2c}\\int_{x-ct}^{x+ct} g(s)\\,ds = \\frac{1}{2c}\\int_{x-ct}^{x+ct} e^{-s^2} ds = \\frac{\\sqrt{\\pi}}{4c}[\\mathrm{erf}(x+ct) - \\mathrm{erf}(x-ct)]\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Laplace Equation on the Half-Plane
        // ================================================================
        {
            id: 'sec-laplace-half',
            title: 'Laplace on Half-Plane',
            content: `
<h2>Laplace's Equation on the Half-Plane</h2>

<div class="env-block theorem">
    <div class="env-title">Problem</div>
    <div class="env-body">
        <p>Solve the Dirichlet problem for Laplace's equation on the upper half-plane:</p>
        \\[
        \\begin{cases}
        u_{xx} + u_{yy} = 0, & x \\in \\mathbb{R}, \\; y > 0, \\\\
        u(x, 0) = f(x), \\\\
        u(x, y) \\to 0 \\text{ as } y \\to \\infty.
        \\end{cases}
        \\]
    </div>
</div>

<h3>Step 1: Transform in \\(x\\)</h3>

<p>Taking the Fourier transform in \\(x\\):</p>
\\[
(i\\xi)^2 \\hat{u} + \\hat{u}_{yy} = 0 \\quad \\Longrightarrow \\quad \\hat{u}_{yy} - \\xi^2 \\hat{u} = 0.
\\]

<h3>Step 2: Solve the ODE</h3>

<p>The general solution is \\(\\hat{u}(\\xi, y) = A(\\xi) e^{|\\xi|y} + B(\\xi) e^{-|\\xi|y}\\). The condition \\(u \\to 0\\) as \\(y \\to \\infty\\) forces \\(A(\\xi) = 0\\) (the growing exponential is rejected). So</p>
\\[
\\hat{u}(\\xi, y) = \\hat{f}(\\xi) \\, e^{-|\\xi| y}.
\\]

<h3>Step 3: Invert</h3>

<p>The function \\(e^{-|\\xi|y}\\) is the Fourier transform of the <strong>Poisson kernel</strong> for the half-plane:</p>

\\[
P_y(x) = \\frac{1}{\\pi} \\frac{y}{x^2 + y^2}.
\\]

<p>Therefore the solution is given by the <strong>Poisson integral formula</strong>:</p>

\\[
\\boxed{u(x, y) = \\frac{1}{\\pi} \\int_{-\\infty}^{\\infty} \\frac{y}{(x - s)^2 + y^2} \\, f(s) \\, ds = (P_y * f)(x).}
\\]

<div class="env-block intuition">
    <div class="env-title">Interpretation</div>
    <div class="env-body">
        <p>The Poisson kernel \\(P_y(x)\\) is a "bell-shaped" function whose width is proportional to \\(y\\). Near the boundary (\\(y\\) small), it acts almost like a delta function, and \\(u(x,y) \\approx f(x)\\). Far from the boundary (\\(y\\) large), it averages \\(f\\) over a wide range, producing a smooth, slowly varying function. This is exactly what harmonic functions do: they are the "smoothest possible" extensions of their boundary data.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 15.5 (Properties of the Poisson Kernel)</div>
    <div class="env-body">
        <p>For each \\(y > 0\\):</p>
        <ol>
            <li>\\(P_y(x) > 0\\) for all \\(x\\).</li>
            <li>\\(\\int_{-\\infty}^{\\infty} P_y(x) \\, dx = 1\\).</li>
            <li>For any \\(\\delta > 0\\), \\(\\int_{|x| > \\delta} P_y(x) \\, dx \\to 0\\) as \\(y \\to 0^+\\).</li>
        </ol>
        <p>In other words, \\(P_y\\) is an <strong>approximate identity</strong> (or "good kernel") as \\(y \\to 0^+\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-poisson-half-plane"></div>
`,
            visualizations: [
                {
                    id: 'viz-poisson-half-plane',
                    title: 'Poisson Kernel and Harmonic Extension',
                    description: 'The heatmap shows the harmonic extension \\(u(x,y)\\) of boundary data \\(f(x)\\) into the upper half-plane. Near the boundary the solution matches \\(f\\); far away it smooths out. Choose different boundary conditions to see the effect.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 0, originY: 0, scale: 1
                        });

                        var bcType = 'step';
                        VizEngine.createButton(controls, 'Step', function() { bcType = 'step'; draw(); });
                        VizEngine.createButton(controls, 'Bump', function() { bcType = 'bump'; draw(); });
                        VizEngine.createButton(controls, 'Sine', function() { bcType = 'sine'; draw(); });
                        VizEngine.createButton(controls, 'Two bumps', function() { bcType = 'twobump'; draw(); });

                        function fBC(x) {
                            if (bcType === 'step') return x > -1 && x < 1 ? 1 : 0;
                            if (bcType === 'bump') return Math.exp(-x * x);
                            if (bcType === 'sine') return Math.sin(x) * (Math.abs(x) < Math.PI ? 1 : 0);
                            if (bcType === 'twobump') return Math.exp(-2 * (x - 2) * (x - 2)) - Math.exp(-2 * (x + 2) * (x + 2));
                            return 0;
                        }

                        function poissonIntegral(x, y) {
                            if (y < 0.01) return fBC(x);
                            var sum = 0;
                            var ds = 0.05;
                            for (var s = -12; s <= 12; s += ds) {
                                sum += y / ((x - s) * (x - s) + y * y) * fBC(s) * ds;
                            }
                            return sum / Math.PI;
                        }

                        function draw() {
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;
                            var hmH = H - 60; // heatmap height
                            var xRange = [-6, 6];
                            var yRange = [0.01, 5];

                            // Compute heatmap
                            var dpr = window.devicePixelRatio || 1;
                            var pw = Math.round(W * dpr);
                            var ph = Math.round(hmH * dpr);
                            // Use lower resolution for performance
                            var step = 3;
                            var vals = [];
                            var vMin = Infinity, vMax = -Infinity;
                            for (var py = 0; py < ph; py += step) {
                                for (var px = 0; px < pw; px += step) {
                                    var xv = xRange[0] + (xRange[1] - xRange[0]) * px / pw;
                                    var yv = yRange[1] - (yRange[1] - yRange[0]) * py / ph;
                                    var v = poissonIntegral(xv, yv);
                                    vals.push(v);
                                    if (isFinite(v)) { vMin = Math.min(vMin, v); vMax = Math.max(vMax, v); }
                                }
                            }

                            ctx.save();
                            ctx.setTransform(1, 0, 0, 1, 0, 0);
                            var range = vMax - vMin || 1;
                            var idx = 0;
                            for (var py2 = 0; py2 < ph; py2 += step) {
                                for (var px2 = 0; px2 < pw; px2 += step) {
                                    var val = vals[idx++];
                                    var t = Math.max(0, Math.min(1, (val - vMin) / range));
                                    var rgb = VizEngine.colormapSample(t, 'coolwarm');
                                    ctx.fillStyle = 'rgb(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ')';
                                    ctx.fillRect(px2, py2, step, step);
                                }
                            }
                            ctx.restore();

                            // Boundary data plot at bottom
                            var bdY = hmH + 5;
                            var bdH = 50;
                            ctx.fillStyle = viz.colors.bg;
                            ctx.fillRect(0, bdY * (window.devicePixelRatio || 1) / (window.devicePixelRatio || 1), W, bdH);

                            ctx.fillStyle = viz.colors.bg;
                            ctx.fillRect(0, hmH, W, H - hmH);

                            var axY = hmH + bdH / 2 + 5;
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(0, axY); ctx.lineTo(W, axY); ctx.stroke();

                            ctx.strokeStyle = viz.colors.teal; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var bpx = 0; bpx < W; bpx++) {
                                var bx = xRange[0] + (xRange[1] - xRange[0]) * bpx / W;
                                var by = fBC(bx);
                                var bsy = axY - by * 20;
                                bpx === 0 ? ctx.moveTo(bpx, bsy) : ctx.lineTo(bpx, bsy);
                            }
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.white; ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.fillText('f(x) boundary data', 5, hmH + 12);

                            // Labels on heatmap
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 12px -apple-system,sans-serif';
                            ctx.textAlign = 'center'; ctx.fillText('u(x, y): Harmonic extension into upper half-plane', W / 2, 16);
                            ctx.fillStyle = viz.colors.text; ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'left'; ctx.fillText('y = ' + yRange[1].toFixed(0), 5, 28);
                            ctx.fillText('y \u2248 0', 5, hmH - 5);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify that the Poisson kernel \\(P_y(x) = \\frac{1}{\\pi} \\frac{y}{x^2+y^2}\\) integrates to 1 over \\(\\mathbb{R}\\).',
                    hint: 'Use the substitution \\(x = y\\tan\\theta\\) to reduce the integral to \\(\\frac{1}{\\pi}\\int_{-\\pi/2}^{\\pi/2} d\\theta\\).',
                    solution: '\\(\\int_{-\\infty}^\\infty \\frac{y}{\\pi(x^2+y^2)} dx = \\frac{1}{\\pi} \\int_{-\\pi/2}^{\\pi/2} d\\theta = 1\\) after substituting \\(x = y\\tan\\theta\\).'
                },
                {
                    question: 'Find the harmonic function on the upper half-plane with boundary data \\(f(x) = \\frac{1}{1+x^2}\\) using the Fourier transform.',
                    hint: 'Note that \\(\\hat{f}(\\xi) = \\pi e^{-|\\xi|}\\). Then \\(\\hat{u}(\\xi,y) = \\pi e^{-|\\xi|} e^{-|\\xi|y} = \\pi e^{-|\\xi|(1+y)}\\). Invert.',
                    solution: '\\(\\hat{u}(\\xi,y) = \\pi e^{-|\\xi|(1+y)}\\). The inverse FT of \\(e^{-a|\\xi|}\\) is \\(\\frac{1}{\\pi}\\frac{a}{x^2+a^2}\\) with \\(a=1+y\\). So \\(u(x,y) = \\frac{1+y}{x^2+(1+y)^2}\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to Modern Theory
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge to Modern Theory',
            content: `
<h2>From Fourier Transform to Modern PDE Theory</h2>

<div class="env-block intuition">
    <div class="env-title">Where We Stand</div>
    <div class="env-body">
        <p>The Fourier transform is the gateway between classical and modern PDE theory. Everything we have done so far, from separation of variables to transform methods, relies on linearity and constant coefficients. Real-world PDEs often have variable coefficients, nonlinear terms, or domains where classical solutions may not exist. The tools of modern analysis, starting with distributions and Sobolev spaces, extend the Fourier transform framework to handle these complications.</p>
    </div>
</div>

<h3>Spectral Methods: The Computational Payoff</h3>

<p>The Fourier transform is not just a theoretical tool. The <strong>Fast Fourier Transform</strong> (FFT), discovered by Cooley and Tukey in 1965, computes the discrete Fourier transform in \\(O(N \\log N)\\) operations (versus \\(O(N^2)\\) for the naive formula). This makes <strong>spectral methods</strong> practical:</p>

<ol>
    <li>Represent the solution on a grid of \\(N\\) points.</li>
    <li>Compute derivatives via the FFT: multiply by \\(i\\xi\\) in frequency space.</li>
    <li>Time-step the transformed ODE.</li>
    <li>Invert to get back the solution at grid points.</li>
</ol>

<p>Spectral methods achieve <strong>spectral accuracy</strong>: for smooth solutions, the error decreases faster than any polynomial in \\(1/N\\). This is far better than finite differences (typically \\(O(h^2)\\) or \\(O(h^4)\\)).</p>

<h3>Tempered Distributions</h3>

<p>The Fourier transform of an \\(L^1\\) function is always defined, but many important "functions" in PDE theory (such as constants, polynomials, or the Dirac delta) are not in \\(L^1\\). Laurent Schwartz's theory of <strong>tempered distributions</strong> extends the Fourier transform to this larger class. For example:</p>

\\[
\\mathcal{F}[\\delta](\\xi) = 1, \\quad \\mathcal{F}[1](\\xi) = 2\\pi\\delta(\\xi), \\quad \\mathcal{F}[e^{i\\omega x}](\\xi) = 2\\pi\\delta(\\xi - \\omega).
\\]

<p>These formulas make rigorous sense in the distribution framework and are essential for understanding fundamental solutions (Green's functions).</p>

<h3>Sobolev Spaces via Fourier Transform</h3>

<p>The Fourier transform gives a clean characterization of <strong>Sobolev spaces</strong>. A function \\(f\\) belongs to the Sobolev space \\(H^s(\\mathbb{R})\\) if and only if</p>

\\[
\\int_{-\\infty}^{\\infty} (1 + |\\xi|^2)^s |\\hat{f}(\\xi)|^2 \\, d\\xi < \\infty.
\\]

<p>This characterization works for all real \\(s\\), including non-integer and negative values, something that is difficult to define using classical derivatives alone. This is the starting point for the theory in Chapters 16 and 17.</p>

<div class="env-block remark">
    <div class="env-title">The Big Picture</div>
    <div class="env-body">
        <p>The progression through this course mirrors the historical development of PDE theory:</p>
        <ol>
            <li><strong>Classical methods</strong> (Chapters 0--12): separation of variables, explicit formulas, maximum principles.</li>
            <li><strong>Transform methods</strong> (Chapters 13--15): Fourier series, Sturm-Liouville, Fourier transform.</li>
            <li><strong>Modern theory</strong> (Chapters 16--19): distributions, Sobolev spaces, variational methods, weak solutions.</li>
        </ol>
        <p>The Fourier transform is the bridge: it motivates the need for generalized functions, provides the definition of Sobolev spaces, and underpins spectral numerical methods.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-spectral-method"></div>
`,
            visualizations: [
                {
                    id: 'viz-spectral-method',
                    title: 'Spectral Method vs. Finite Differences',
                    description: 'Solve the heat equation numerically using the FFT-based spectral method and compare with a finite-difference scheme. For smooth data, the spectral method is dramatically more accurate with fewer grid points.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 0, originY: 0, scale: 1
                        });

                        var N = 32;
                        var tVal = 0;
                        var playing = false;
                        var kDiff = 0.5;

                        VizEngine.createSlider(controls, 'N (grid)', 8, 128, N, 8, function(v) { N = Math.round(v); reset(); });
                        VizEngine.createButton(controls, 'Play/Pause', function() { playing = !playing; });
                        VizEngine.createButton(controls, 'Reset', function() { tVal = 0; reset(); });

                        var L = 2 * Math.PI;
                        var uSpectral, uFD, xGrid;

                        function initData(x) {
                            return Math.exp(-4 * (x - Math.PI) * (x - Math.PI));
                        }

                        function exactSol(x, t) {
                            // Convolution with heat kernel on periodic domain (approx)
                            var sum = 0;
                            var dx2 = L / 200;
                            for (var s = 0; s < L; s += dx2) {
                                var diff = x - s;
                                // Periodic kernel
                                while (diff > L / 2) diff -= L;
                                while (diff < -L / 2) diff += L;
                                if (t < 0.001) {
                                    sum += initData(s) * (Math.abs(diff) < dx2 / 2 ? 1 / dx2 : 0) * dx2;
                                } else {
                                    sum += initData(s) * Math.exp(-diff * diff / (4 * kDiff * t)) / Math.sqrt(4 * Math.PI * kDiff * t) * dx2;
                                }
                            }
                            return t < 0.001 ? initData(x) : sum;
                        }

                        function reset() {
                            xGrid = [];
                            uSpectral = [];
                            uFD = [];
                            var dx = L / N;
                            for (var i = 0; i < N; i++) {
                                xGrid.push(i * dx);
                                uSpectral.push(initData(i * dx));
                                uFD.push(initData(i * dx));
                            }
                            tVal = 0;
                        }

                        // Simple DFT for small N (no external library)
                        function dft(u) {
                            var nn = u.length;
                            var re = new Array(nn), im = new Array(nn);
                            for (var k = 0; k < nn; k++) {
                                re[k] = 0; im[k] = 0;
                                for (var j = 0; j < nn; j++) {
                                    var angle = -2 * Math.PI * k * j / nn;
                                    re[k] += u[j] * Math.cos(angle);
                                    im[k] += u[j] * Math.sin(angle);
                                }
                            }
                            return { re: re, im: im };
                        }

                        function idft(re, im) {
                            var nn = re.length;
                            var u = new Array(nn);
                            for (var j = 0; j < nn; j++) {
                                u[j] = 0;
                                for (var k = 0; k < nn; k++) {
                                    var angle = 2 * Math.PI * k * j / nn;
                                    u[j] += re[k] * Math.cos(angle) - im[k] * Math.sin(angle);
                                }
                                u[j] /= nn;
                            }
                            return u;
                        }

                        function stepSpectral(dt) {
                            var ft = dft(uSpectral);
                            var nn = uSpectral.length;
                            for (var k = 0; k < nn; k++) {
                                var freq = k <= nn / 2 ? k : k - nn;
                                var kk = 2 * Math.PI * freq / L;
                                var decay = Math.exp(-kDiff * kk * kk * dt);
                                ft.re[k] *= decay;
                                ft.im[k] *= decay;
                            }
                            uSpectral = idft(ft.re, ft.im);
                        }

                        function stepFD(dt) {
                            var nn = uFD.length;
                            var dx = L / nn;
                            var r = kDiff * dt / (dx * dx);
                            if (r > 0.5) { dt = 0.4 * dx * dx / kDiff; r = kDiff * dt / (dx * dx); }
                            var uNew = new Array(nn);
                            for (var i = 0; i < nn; i++) {
                                var ip = (i + 1) % nn;
                                var im2 = (i - 1 + nn) % nn;
                                uNew[i] = uFD[i] + r * (uFD[ip] - 2 * uFD[i] + uFD[im2]);
                            }
                            uFD = uNew;
                        }

                        reset();

                        viz.animate(function(timestamp) {
                            var dt = 0.005;
                            if (playing && tVal < 3) {
                                stepSpectral(dt);
                                // FD may need smaller steps
                                var dx = L / N;
                                var fdDt = Math.min(dt, 0.4 * dx * dx / kDiff);
                                var nFDSteps = Math.ceil(dt / fdDt);
                                for (var ss = 0; ss < nFDSteps; ss++) stepFD(fdDt);
                                tVal += dt;
                            }

                            viz.clear();
                            var ctx = viz.ctx;
                            var W = viz.width, H = viz.height;
                            var plotY = H * 0.6;
                            var plotH = H * 0.4;
                            var scaleY = plotH * 0.8;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis; ctx.lineWidth = 1;
                            ctx.beginPath(); ctx.moveTo(40, plotY); ctx.lineTo(W - 20, plotY); ctx.stroke();

                            // Exact solution
                            ctx.strokeStyle = viz.colors.text + '66'; ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            for (var px = 40; px < W - 20; px++) {
                                var x = (px - 40) / (W - 60) * L;
                                var y = exactSol(x, tVal);
                                var sy = plotY - y * scaleY;
                                px === 40 ? ctx.moveTo(px, sy) : ctx.lineTo(px, sy);
                            }
                            ctx.stroke();

                            // Spectral solution (points + line)
                            ctx.strokeStyle = viz.colors.blue; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var i = 0; i < N; i++) {
                                var spx = 40 + xGrid[i] / L * (W - 60);
                                var spy = plotY - uSpectral[i] * scaleY;
                                i === 0 ? ctx.moveTo(spx, spy) : ctx.lineTo(spx, spy);
                            }
                            ctx.stroke();
                            ctx.fillStyle = viz.colors.blue;
                            for (var i2 = 0; i2 < N; i2++) {
                                var spx2 = 40 + xGrid[i2] / L * (W - 60);
                                var spy2 = plotY - uSpectral[i2] * scaleY;
                                ctx.beginPath(); ctx.arc(spx2, spy2, 3, 0, Math.PI * 2); ctx.fill();
                            }

                            // FD solution
                            ctx.strokeStyle = viz.colors.orange; ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var j = 0; j < N; j++) {
                                var fpx = 40 + xGrid[j] / L * (W - 60);
                                var fpy = plotY - uFD[j] * scaleY;
                                j === 0 ? ctx.moveTo(fpx, fpy) : ctx.lineTo(fpx, fpy);
                            }
                            ctx.stroke();

                            // Compute errors
                            var errSpec = 0, errFD = 0;
                            for (var ei = 0; ei < N; ei++) {
                                var ex = exactSol(xGrid[ei], tVal);
                                errSpec = Math.max(errSpec, Math.abs(uSpectral[ei] - ex));
                                errFD = Math.max(errFD, Math.abs(uFD[ei] - ex));
                            }

                            // Labels
                            ctx.fillStyle = viz.colors.white; ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Spectral (FFT) vs Finite Differences', W / 2, 20);

                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.fillStyle = viz.colors.text; ctx.fillText('t = ' + tVal.toFixed(3) + '   N = ' + N, W / 2, 38);

                            // Legend
                            ctx.textAlign = 'left';
                            ctx.fillStyle = viz.colors.text; ctx.fillText('exact', 50, H - 45);
                            ctx.fillStyle = viz.colors.blue; ctx.fillText('spectral (max err: ' + errSpec.toExponential(2) + ')', 50, H - 28);
                            ctx.fillStyle = viz.colors.orange; ctx.fillText('FD (max err: ' + errFD.toExponential(2) + ')', 50, H - 11);

                            // Legend dots
                            ctx.strokeStyle = viz.colors.text + '66'; ctx.lineWidth = 1.5;
                            ctx.beginPath(); ctx.moveTo(37, H - 49); ctx.lineTo(47, H - 49); ctx.stroke();
                        });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that if \\(f \\in H^s(\\mathbb{R})\\) for all \\(s \\geq 0\\), then \\(f\\) is smooth (\\(C^\\infty\\)).',
                    hint: 'The condition \\(\\int (1+|\\xi|^2)^s |\\hat{f}|^2 d\\xi < \\infty\\) for all \\(s\\) means \\(\\hat{f}\\) decays faster than any polynomial. Use the Fourier inversion formula to bound all derivatives.',
                    solution: 'If \\(f \\in H^s\\) for all \\(s\\), then \\((1+|\\xi|^2)^{s/2} \\hat{f} \\in L^2\\) for all \\(s\\). This implies \\(|\\xi|^n \\hat{f} \\in L^2\\) for all \\(n\\). Since \\(\\mathcal{F}[f^{(n)}] = (i\\xi)^n \\hat{f}\\), we get \\(f^{(n)} \\in L^2\\) for all \\(n\\), so \\(f \\in C^\\infty\\) by Sobolev embedding.'
                },
                {
                    question: 'Why does a spectral method for the heat equation on \\([0, 2\\pi]\\) with \\(N\\) grid points achieve exponentially fast convergence for smooth initial data, while central finite differences achieve only \\(O(\\Delta x^2)\\)?',
                    hint: 'Think about how many Fourier modes are accurately represented by each method, and how fast the Fourier coefficients of a smooth function decay.',
                    solution: 'For smooth \\(f\\), the Fourier coefficients \\(c_n\\) decay faster than any power of \\(1/n\\) (superalgebraic). The spectral method captures modes \\(|n| \\leq N/2\\) <em>exactly</em>, so the error is controlled by the tail \\(\\sum_{|n|>N/2} |c_n|^2\\), which decreases faster than any polynomial in \\(N\\). Finite differences, by contrast, approximate derivatives locally and introduce truncation error \\(O(\\Delta x^2)\\) at <em>every</em> mode, accumulating to \\(O(\\Delta x^2)\\) global error regardless of smoothness.'
                }
            ]
        }
    ]
});
