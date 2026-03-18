window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch11',
    number: 11,
    title: 'Maximum Principles for Elliptic PDEs',
    subtitle: 'Harmonic functions achieve their extrema on the boundary',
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
        <p>Imagine a thin metal plate whose edges are held at fixed temperatures. After the system reaches steady state, the temperature distribution satisfies Laplace's equation \\(\\Delta u = 0\\). Where is the hottest point? Where is the coldest? Physical experience tells us: on the boundary. The interior cannot be hotter than the hottest edge, because heat would flow away from any interior maximum, contradicting the steady state. This simple physical observation is the content of the <strong>maximum principle</strong>.</p>
    </div>
</div>

<p>The maximum principle is perhaps the single most powerful tool in the theory of elliptic PDEs. It gives us:</p>
<ul>
    <li><strong>Qualitative information</strong>: where extrema occur, how solutions behave</li>
    <li><strong>Uniqueness</strong>: two solutions with the same boundary data must be identical</li>
    <li><strong>Stability</strong>: small changes in boundary data produce small changes in the solution</li>
    <li><strong>A priori estimates</strong>: bounds on solutions without solving the equation</li>
</ul>

<p>We work with a bounded, connected, open domain \\(\\Omega \\subset \\mathbb{R}^n\\) with boundary \\(\\partial\\Omega\\). The closure is \\(\\overline{\\Omega} = \\Omega \\cup \\partial\\Omega\\).</p>

<div class="env-block definition">
    <div class="env-title">Definition (Harmonic and Subharmonic Functions)</div>
    <div class="env-body">
        <p>A function \\(u \\in C^2(\\Omega)\\) is called:</p>
        <ul>
            <li><strong>Harmonic</strong> if \\(\\Delta u = 0\\) in \\(\\Omega\\).</li>
            <li><strong>Subharmonic</strong> if \\(\\Delta u \\geq 0\\) in \\(\\Omega\\).</li>
            <li><strong>Superharmonic</strong> if \\(\\Delta u \\leq 0\\) in \\(\\Omega\\).</li>
        </ul>
        <p>Here \\(\\Delta u = \\sum_{i=1}^{n} \\frac{\\partial^2 u}{\\partial x_i^2}\\) is the Laplacian.</p>
    </div>
</div>

<p>The terminology comes from the mean value property: a subharmonic function's value at any point is at most its average over any surrounding ball. It "sits below" its harmonic counterpart. The maximum principle says that subharmonic functions (and in particular harmonic functions) achieve their maximum on \\(\\partial\\Omega\\).</p>

<h3>Comparison with Parabolic Maximum Principles</h3>

<p>In Chapter 6, we saw maximum principles for the heat equation \\(u_t - \\Delta u = 0\\). The parabolic case involves the <em>parabolic boundary</em> (bottom and sides of the space-time cylinder). The elliptic case is simpler in structure: there is no time variable, and the relevant boundary is just \\(\\partial\\Omega\\). However, the elliptic theory is richer in certain respects, particularly the <strong>strong maximum principle</strong> and <strong>Harnack's inequality</strong>.</p>

<div class="env-block remark">
    <div class="env-title">General Elliptic Operators</div>
    <div class="env-body">
        <p>The maximum principle extends beyond the Laplacian to general second-order elliptic operators of the form</p>
        \\[Lu = -\\sum_{i,j=1}^n a_{ij}(x) \\frac{\\partial^2 u}{\\partial x_i \\partial x_j} + \\sum_{i=1}^n b_i(x) \\frac{\\partial u}{\\partial x_i} + c(x) u\\]
        <p>where the matrix \\((a_{ij})\\) is uniformly positive definite. We focus on \\(L = -\\Delta\\) for clarity, noting where the general case differs.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-elliptic-max"></div>
`,
            visualizations: [
                {
                    id: 'viz-elliptic-max',
                    title: 'Harmonic Function on a Disk: Max/Min on the Boundary',
                    description: 'Heatmap of a harmonic function on a disk. The maximum (red marker) and minimum (blue marker) both occur on the boundary. Adjust boundary data to see how interior values respond.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            originX: 280, originY: 210, scale: 140
                        });

                        var modeVal = 1;
                        var ampVal = 1.0;
                        VizEngine.createSlider(controls, 'Mode m', 1, 5, modeVal, 1, function(v) {
                            modeVal = Math.round(v);
                            draw();
                        });
                        VizEngine.createSlider(controls, 'Amplitude', 0.2, 2.0, ampVal, 0.1, function(v) {
                            ampVal = v;
                            draw();
                        });

                        function harmonicOnDisk(x, y, m, amp) {
                            var r = Math.sqrt(x * x + y * y);
                            var theta = Math.atan2(y, x);
                            if (r > 1) return NaN;
                            return amp * Math.pow(r, m) * Math.cos(m * theta);
                        }

                        function draw() {
                            var ctx = viz.ctx;
                            var pw = viz.canvas.width, ph = viz.canvas.height;
                            var dpr = pw / viz.width;
                            ctx.save();
                            ctx.setTransform(1, 0, 0, 1, 0, 0);

                            var xRange = [-1.6, 1.6];
                            var yRange = [-1.3, 1.3];
                            var vMin = -ampVal, vMax = ampVal;
                            var range = vMax - vMin || 1;

                            var imgData = ctx.createImageData(pw, ph);
                            var data = imgData.data;
                            for (var py = 0; py < ph; py++) {
                                for (var px = 0; px < pw; px++) {
                                    var x = xRange[0] + (xRange[1] - xRange[0]) * px / pw;
                                    var y = yRange[1] - (yRange[1] - yRange[0]) * py / ph;
                                    var r2 = x * x + y * y;
                                    var idx = (py * pw + px) * 4;
                                    if (r2 > 1.0) {
                                        data[idx] = 12; data[idx + 1] = 12; data[idx + 2] = 32; data[idx + 3] = 255;
                                        continue;
                                    }
                                    var val = harmonicOnDisk(x, y, modeVal, ampVal);
                                    var t = Math.max(0, Math.min(1, (val - vMin) / range));
                                    var rgb = VizEngine.colormapSample(t, 'coolwarm');
                                    data[idx] = rgb[0]; data[idx + 1] = rgb[1]; data[idx + 2] = rgb[2]; data[idx + 3] = 255;
                                }
                            }
                            ctx.putImageData(imgData, 0, 0);
                            ctx.restore();

                            // Draw boundary circle
                            viz.drawCircle(0, 0, 1, null, viz.colors.white, 2);

                            // Find max and min on boundary
                            var maxVal = -Infinity, minVal = Infinity;
                            var maxTheta = 0, minTheta = 0;
                            for (var i = 0; i < 360; i++) {
                                var th = i * Math.PI / 180;
                                var bx = Math.cos(th), by = Math.sin(th);
                                var v = harmonicOnDisk(bx, by, modeVal, ampVal);
                                if (v > maxVal) { maxVal = v; maxTheta = th; }
                                if (v < minVal) { minVal = v; minTheta = th; }
                            }

                            // Mark max on boundary
                            var mxX = Math.cos(maxTheta), mxY = Math.sin(maxTheta);
                            viz.drawPoint(mxX, mxY, viz.colors.red, 'MAX', 7);

                            // Mark min on boundary
                            var mnX = Math.cos(minTheta), mnY = Math.sin(minTheta);
                            viz.drawPoint(mnX, mnY, viz.colors.blue, 'MIN', 7);

                            // Labels
                            viz.screenText('u(r,\u03B8) = ' + ampVal.toFixed(1) + ' r^' + modeVal + ' cos(' + modeVal + '\u03B8)', viz.width / 2, 18, viz.colors.white, 13);
                            viz.screenText('Harmonic: \u0394u = 0 on disk', viz.width / 2, 36, viz.colors.teal, 11);
                            viz.screenText('max = ' + maxVal.toFixed(2) + ' (boundary)', viz.width - 10, viz.height - 30, viz.colors.red, 11, 'right');
                            viz.screenText('min = ' + minVal.toFixed(2) + ' (boundary)', viz.width - 10, viz.height - 14, viz.colors.blue, 11, 'right');
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Weak Maximum Principle
        // ================================================================
        {
            id: 'sec-weak',
            title: 'Weak Maximum Principle',
            content: `
<h2>The Weak Maximum Principle</h2>

<div class="env-block intuition">
    <div class="env-title">The Core Idea</div>
    <div class="env-body">
        <p>At an interior maximum of a smooth function, all second derivatives are non-positive, so \\(\\Delta u \\leq 0\\). But if \\(\\Delta u \\geq 0\\) (subharmonic), then \\(\\Delta u = 0\\) at the maximum, which is a knife-edge condition. The proof exploits a perturbation argument: add \\(\\varepsilon|x|^2\\) to push the Laplacian strictly positive, making an interior maximum impossible.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.1 (Weak Maximum Principle for Subharmonic Functions)</div>
    <div class="env-body">
        <p>Let \\(\\Omega \\subset \\mathbb{R}^n\\) be a bounded, open domain. If \\(u \\in C^2(\\Omega) \\cap C(\\overline{\\Omega})\\) satisfies \\(\\Delta u \\geq 0\\) in \\(\\Omega\\), then</p>
        \\[\\max_{\\overline{\\Omega}} u = \\max_{\\partial\\Omega} u.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p><strong>Step 1 (Strict inequality first).</strong> Suppose first that \\(\\Delta u > 0\\) strictly in \\(\\Omega\\). Since \\(u\\) is continuous on the compact set \\(\\overline{\\Omega}\\), it attains its maximum at some point \\(x_0 \\in \\overline{\\Omega}\\). If \\(x_0 \\in \\Omega\\) (an interior point), then since \\(x_0\\) is a maximum, we have \\(\\frac{\\partial^2 u}{\\partial x_i^2}(x_0) \\leq 0\\) for each \\(i\\), hence \\(\\Delta u(x_0) \\leq 0\\). This contradicts \\(\\Delta u > 0\\). So \\(x_0 \\in \\partial\\Omega\\).</p>

        <p><strong>Step 2 (General case by perturbation).</strong> For \\(\\Delta u \\geq 0\\), fix \\(\\varepsilon > 0\\) and define \\(u^\\varepsilon(x) = u(x) + \\varepsilon|x|^2\\). Then</p>
        \\[\\Delta u^\\varepsilon = \\Delta u + 2n\\varepsilon > 0 \\quad \\text{in } \\Omega.\\]
        <p>By Step 1, \\(u^\\varepsilon\\) achieves its maximum on \\(\\partial\\Omega\\), so for all \\(x \\in \\overline{\\Omega}\\):</p>
        \\[u(x) \\leq u^\\varepsilon(x) \\leq \\max_{\\partial\\Omega} u^\\varepsilon \\leq \\max_{\\partial\\Omega} u + \\varepsilon \\max_{\\partial\\Omega} |x|^2.\\]
        <p>Letting \\(\\varepsilon \\to 0\\), we get \\(u(x) \\leq \\max_{\\partial\\Omega} u\\) for all \\(x \\in \\overline{\\Omega}\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block corollary">
    <div class="env-title">Corollary 11.2 (Weak Minimum Principle)</div>
    <div class="env-body">
        <p>If \\(u \\in C^2(\\Omega) \\cap C(\\overline{\\Omega})\\) is superharmonic (\\(\\Delta u \\leq 0\\)), then</p>
        \\[\\min_{\\overline{\\Omega}} u = \\min_{\\partial\\Omega} u.\\]
        <p>For harmonic functions (\\(\\Delta u = 0\\)), both the maximum and minimum are attained on \\(\\partial\\Omega\\):</p>
        \\[\\min_{\\partial\\Omega} u \\leq u(x) \\leq \\max_{\\partial\\Omega} u \\quad \\text{for all } x \\in \\Omega.\\]
    </div>
</div>

<p>The word "weak" refers to the fact that we only assert the maximum <em>is attained</em> on the boundary; it might also be attained in the interior (for instance, if \\(u\\) is constant). The <strong>strong</strong> maximum principle, which we develop next, says that if the maximum is also attained in the interior, then \\(u\\) must be constant.</p>

<div class="env-block example">
    <div class="env-title">Example: Estimating a Harmonic Function</div>
    <div class="env-body">
        <p>Let \\(u\\) be harmonic on the unit disk \\(B_1(0) \\subset \\mathbb{R}^2\\) with \\(u = \\cos(3\\theta)\\) on \\(\\partial B_1\\). Without solving, we know:</p>
        \\[-1 \\leq u(x) \\leq 1 \\quad \\text{for all } x \\in B_1(0)\\]
        <p>since \\(\\max_{\\partial B_1} \\cos(3\\theta) = 1\\) and \\(\\min_{\\partial B_1} \\cos(3\\theta) = -1\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-subharmonic"></div>
`,
            visualizations: [
                {
                    id: 'viz-subharmonic',
                    title: 'Subharmonic vs Harmonic Function',
                    description: 'A subharmonic function (orange) always stays below the harmonic function (blue) sharing the same boundary values. Drag the boundary values to see the comparison.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 80, originY: 280, scale: 45
                        });

                        var kVal = 1.0;
                        VizEngine.createSlider(controls, 'Subharmonic strength k', 0.0, 3.0, kVal, 0.1, function(v) {
                            kVal = v;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            // 1D illustration: harmonic u'' = 0 is linear on [0, L]
                            // subharmonic u'' >= 0 is convex, sits below
                            var L = 8;
                            var uLeft = 2, uRight = 1;

                            // Harmonic (linear)
                            var harmonic = function(x) {
                                return uLeft + (uRight - uLeft) * x / L;
                            };

                            // Subharmonic: u(x) = harmonic(x) - k * x(L-x)/(L^2) * something
                            // Actually subharmonic means u'' >= 0, so convex
                            // A convex function matching boundary values sits BELOW the linear one
                            // Wait: subharmonic in 1D means u'' >= 0 => convex
                            // But convex functions sit ABOVE the linear interpolation by Jensen
                            // Maximum principle for subharmonic: max on boundary
                            // So the subharmonic function cannot exceed boundary max = max(2,1) = 2
                            // Let's use: sub(x) = harmonic(x) + k * x*(L-x)/L^2
                            // Then sub'' = -2k/L^2 < 0 => superharmonic
                            // For subharmonic (u'' >= 0): sub(x) = harmonic(x) - k*sin(pi*x/L)
                            // sub'' = k*(pi/L)^2 * sin(pi*x/L) >= 0
                            // This gives sub <= harmonic on interior since sin > 0

                            var subharmonic = function(x) {
                                return harmonic(x) - kVal * Math.sin(Math.PI * x / L);
                            };

                            // Draw harmonic (linear)
                            viz.drawFunction(harmonic, 0, L, viz.colors.blue, 2.5);

                            // Draw subharmonic
                            viz.drawFunction(subharmonic, 0, L, viz.colors.orange, 2.5);

                            // Boundary points
                            viz.drawPoint(0, uLeft, viz.colors.white, null, 6);
                            viz.drawPoint(L, uRight, viz.colors.white, null, 6);

                            // Mark that subharmonic is below harmonic
                            var midX = L / 2;
                            var hMid = harmonic(midX);
                            var sMid = subharmonic(midX);
                            if (kVal > 0.1) {
                                viz.drawSegment(midX, sMid, midX, hMid, viz.colors.yellow, 1, true);
                                viz.drawText('gap', midX + 0.4, (hMid + sMid) / 2, viz.colors.yellow, 11, 'left');
                            }

                            // Labels
                            viz.screenText('Harmonic (linear): \u0394u = 0', 350, 30, viz.colors.blue, 12, 'left');
                            viz.screenText('Subharmonic: \u0394u \u2265 0 (max on boundary)', 350, 50, viz.colors.orange, 12, 'left');
                            viz.screenText('1D illustration: \u03A9 = (0, ' + L + ')', viz.width / 2, viz.height - 20, viz.colors.text, 11);
                            viz.drawText('u(' + 0 + ') = ' + uLeft, -0.3, uLeft + 0.4, viz.colors.white, 11, 'right');
                            viz.drawText('u(' + L + ') = ' + uRight, L + 0.3, uRight + 0.4, viz.colors.white, 11, 'left');
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(u\\) be harmonic in the unit ball \\(B_1(0) \\subset \\mathbb{R}^3\\) with \\(u = x_1^2 - x_2^2\\) on \\(\\partial B_1\\). Show that \\(-1 \\leq u(x) \\leq 1\\) for all \\(x \\in B_1\\).',
                    hint: 'Apply the weak maximum principle. What is the maximum of \\(x_1^2 - x_2^2\\) on the unit sphere?',
                    solution: 'On \\(\\partial B_1\\), we have \\(x_1^2 + x_2^2 + x_3^2 = 1\\), so \\(x_1^2 - x_2^2 = 1 - 2x_2^2 - x_3^2\\). The maximum is 1 (at \\((\\pm 1, 0, 0)\\)) and the minimum is \\(-1\\) (at \\((0, \\pm 1, 0)\\)). By the weak maximum principle for harmonic functions, \\(\\min_{\\partial B_1} u \\leq u(x) \\leq \\max_{\\partial B_1} u\\), giving \\(-1 \\leq u(x) \\leq 1\\).'
                },
                {
                    question: 'Show that if \\(\\Delta u \\geq 0\\) in \\(\\Omega\\) and \\(u \\leq 0\\) on \\(\\partial\\Omega\\), then \\(u \\leq 0\\) in all of \\(\\Omega\\).',
                    hint: 'What does the weak maximum principle say about \\(\\max_{\\overline{\\Omega}} u\\)?',
                    solution: 'Since \\(u\\) is subharmonic, the weak maximum principle gives \\(\\max_{\\overline{\\Omega}} u = \\max_{\\partial\\Omega} u \\leq 0\\). Therefore \\(u(x) \\leq 0\\) for all \\(x \\in \\overline{\\Omega}\\).'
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
<h2>The Strong Maximum Principle and Hopf's Lemma</h2>

<div class="env-block intuition">
    <div class="env-title">From Weak to Strong</div>
    <div class="env-body">
        <p>The weak maximum principle tells us the maximum is on the boundary. But what if it is <em>also</em> attained at an interior point? The strong maximum principle says: then \\(u\\) must be constant throughout \\(\\Omega\\). In other words, a non-constant harmonic function is <strong>strictly</strong> below its boundary maximum at every interior point. This is far more powerful than the weak statement.</p>
    </div>
</div>

<p>The key technical ingredient is Hopf's lemma, which says that at a boundary maximum, the function must be "pulling away" from the boundary, i.e., the outward normal derivative is strictly positive.</p>

<div class="env-block theorem">
    <div class="env-title">Lemma 11.3 (Hopf's Lemma)</div>
    <div class="env-body">
        <p>Let \\(\\Omega\\) satisfy the <em>interior ball condition</em> at \\(x_0 \\in \\partial\\Omega\\): there exists a ball \\(B \\subset \\Omega\\) with \\(x_0 \\in \\partial B\\). Suppose \\(u \\in C^2(\\Omega) \\cap C^1(\\overline{\\Omega})\\) satisfies:</p>
        <ol>
            <li>\\(\\Delta u \\geq 0\\) in \\(\\Omega\\),</li>
            <li>\\(u(x_0) > u(x)\\) for all \\(x \\in \\Omega\\).</li>
        </ol>
        <p>Then the outward normal derivative at \\(x_0\\) satisfies</p>
        \\[\\frac{\\partial u}{\\partial \\nu}(x_0) > 0\\]
        <p>where \\(\\nu\\) is the outward unit normal to \\(\\partial\\Omega\\) at \\(x_0\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof sketch</div>
    <div class="env-body">
        <p>Let \\(B = B_r(y)\\) be the interior ball with \\(x_0 \\in \\partial B\\). Consider the auxiliary function</p>
        \\[v(x) = e^{-\\alpha|x - y|^2} - e^{-\\alpha r^2}\\]
        <p>for a constant \\(\\alpha > 0\\) to be chosen. Note \\(v = 0\\) on \\(\\partial B\\) and \\(v > 0\\) inside \\(B\\). A direct calculation shows</p>
        \\[\\Delta v = e^{-\\alpha|x-y|^2}(4\\alpha^2|x-y|^2 - 2n\\alpha).\\]
        <p>On the annular region \\(B_r(y) \\setminus B_{r/2}(y)\\), where \\(|x-y| \\geq r/2\\), we can choose \\(\\alpha\\) large enough that \\(\\Delta v > 0\\).</p>
        <p>Since \\(u(x_0) > u(x)\\) in \\(\\Omega\\), by continuity \\(u(x_0) - u(x) \\geq \\delta > 0\\) on \\(\\partial B_{r/2}(y)\\). For small enough \\(\\varepsilon > 0\\), the function \\(w = u + \\varepsilon v\\) satisfies \\(\\Delta w \\geq 0\\) in the annulus and \\(w \\leq u(x_0)\\) on the boundary of the annulus. By the weak maximum principle, \\(w \\leq u(x_0)\\) in the annulus. Since \\(w(x_0) = u(x_0)\\) and \\(x_0\\) is on the boundary, we get</p>
        \\[0 \\leq \\frac{\\partial w}{\\partial \\nu}(x_0) = \\frac{\\partial u}{\\partial \\nu}(x_0) + \\varepsilon \\frac{\\partial v}{\\partial \\nu}(x_0).\\]
        <p>Since \\(\\frac{\\partial v}{\\partial \\nu}(x_0) = 2\\alpha r e^{-\\alpha r^2} > 0\\) and this gives \\(\\frac{\\partial u}{\\partial \\nu}(x_0) \\geq -\\varepsilon \\frac{\\partial v}{\\partial \\nu}(x_0)\\). A more careful argument (using that \\(\\varepsilon\\) can be scaled) actually yields the strict inequality \\(\\frac{\\partial u}{\\partial \\nu}(x_0) > 0\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.4 (Strong Maximum Principle)</div>
    <div class="env-body">
        <p>Let \\(\\Omega \\subset \\mathbb{R}^n\\) be a bounded, connected, open domain. If \\(u \\in C^2(\\Omega) \\cap C(\\overline{\\Omega})\\) satisfies \\(\\Delta u \\geq 0\\) in \\(\\Omega\\) and attains its maximum at an interior point, then \\(u\\) is constant in \\(\\Omega\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(M = \\max_{\\overline{\\Omega}} u\\) and define \\(S = \\{x \\in \\Omega : u(x) = M\\}\\). By assumption \\(S\\) is non-empty. Since \\(u\\) is continuous, \\(S\\) is relatively closed in \\(\\Omega\\).</p>
        <p>We show \\(S\\) is open: let \\(x_0 \\in S\\). Choose a ball \\(B_r(x_0) \\subset \\Omega\\). If \\(u(x) < M\\) for some \\(x \\in B_r(x_0)\\), we could apply Hopf's lemma (or the mean value inequality for subharmonic functions) to derive a contradiction. Specifically, the mean value property gives</p>
        \\[u(x_0) \\leq \\frac{1}{|B_r|} \\int_{B_r(x_0)} u \\, dx.\\]
        <p>Since \\(u \\leq M\\) everywhere and \\(u < M\\) on a subset of positive measure in \\(B_r\\), the integral is strictly less than \\(M \\cdot |B_r|\\), so \\(u(x_0) < M\\), a contradiction.</p>
        <p>Thus \\(S\\) is both open and closed in the connected set \\(\\Omega\\), so \\(S = \\Omega\\) and \\(u \\equiv M\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block remark">
    <div class="env-title">Consequences of the Strong Maximum Principle</div>
    <div class="env-body">
        <p>Combined with Hopf's lemma, the strong maximum principle gives: if \\(u\\) is harmonic and non-constant, and \\(x_0 \\in \\partial\\Omega\\) is a boundary maximum with \\(\\Omega\\) satisfying the interior ball condition at \\(x_0\\), then \\(\\frac{\\partial u}{\\partial \\nu}(x_0) > 0\\). The function is strictly increasing as you move inward from the boundary maximum.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-hopf-lemma"></div>
`,
            visualizations: [
                {
                    id: 'viz-hopf-lemma',
                    title: "Hopf's Lemma: Normal Derivative at Boundary Maximum",
                    description: 'At a boundary maximum of a harmonic function, the outward normal derivative is strictly positive. The animated arrow shows the gradient direction at the boundary maximum.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            originX: 280, originY: 210, scale: 120
                        });

                        var time = 0;

                        function harmonicU(x, y) {
                            // u = x (harmonic), max on boundary of unit disk at (1,0)
                            return x;
                        }

                        function drawFrame(t) {
                            time = t * 0.001;
                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw heatmap of u = x on disk
                            var pw = viz.canvas.width, ph = viz.canvas.height;
                            var dpr = pw / viz.width;
                            ctx.save();
                            ctx.setTransform(1, 0, 0, 1, 0, 0);
                            var imgData = ctx.createImageData(pw, ph);
                            var data = imgData.data;
                            for (var py = 0; py < ph; py++) {
                                for (var px = 0; px < pw; px++) {
                                    var sx = px / dpr, sy = py / dpr;
                                    var coords = viz.toMath(sx, sy);
                                    var x = coords[0], y = coords[1];
                                    var r2 = x * x + y * y;
                                    var idx = (py * pw + px) * 4;
                                    if (r2 > 1.02) {
                                        data[idx] = 12; data[idx + 1] = 12; data[idx + 2] = 32; data[idx + 3] = 255;
                                        continue;
                                    }
                                    var val = harmonicU(x, y);
                                    var tVal = (val + 1) / 2;
                                    tVal = Math.max(0, Math.min(1, tVal));
                                    var rgb = VizEngine.colormapSample(tVal, 'coolwarm');
                                    data[idx] = rgb[0]; data[idx + 1] = rgb[1]; data[idx + 2] = rgb[2]; data[idx + 3] = 255;
                                }
                            }
                            ctx.putImageData(imgData, 0, 0);
                            ctx.restore();

                            // Boundary
                            viz.drawCircle(0, 0, 1, null, viz.colors.white, 2);

                            // Maximum point: (1, 0)
                            viz.drawPoint(1, 0, viz.colors.red, 'MAX', 7);

                            // Outward normal at (1,0) is (1,0)
                            // Animate the normal derivative arrow
                            var pulse = 0.5 + 0.3 * Math.sin(time * 3);
                            var arrowLen = 0.6 * pulse + 0.3;
                            viz.drawVector(1, 0, 1 + arrowLen, 0, viz.colors.yellow, null, 3);

                            // Label the normal derivative
                            viz.drawText('\u2202u/\u2202\u03BD > 0', 1 + arrowLen + 0.15, 0.15, viz.colors.yellow, 13, 'left');

                            // Interior ball
                            var interiorR = 0.3;
                            var ballPhase = Math.sin(time * 2) * 0.05;
                            viz.drawCircle(1 - interiorR - 0.05 + ballPhase, 0, interiorR, null, viz.colors.teal + '88', 1.5);
                            viz.drawText('interior ball B', 1 - interiorR - 0.05, -interiorR - 0.12, viz.colors.teal, 10);

                            // Gradient vectors at a few interior points
                            var gradPts = [
                                [0.0, 0.0], [0.4, 0.3], [-0.3, 0.5], [0.5, -0.4], [-0.5, -0.3],
                                [-0.6, 0.2], [0.2, -0.6], [-0.2, 0.7]
                            ];
                            for (var i = 0; i < gradPts.length; i++) {
                                var gx = gradPts[i][0], gy = gradPts[i][1];
                                if (gx * gx + gy * gy > 0.85) continue;
                                // Gradient of u = x is (1, 0) everywhere
                                var glen = 0.15;
                                viz.drawVector(gx, gy, gx + glen, gy, viz.colors.green + 'aa', null, 1.5);
                            }

                            // Labels
                            viz.screenText("Hopf's Lemma: at boundary MAX, \u2202u/\u2202\u03BD > 0", viz.width / 2, 18, viz.colors.white, 13);
                            viz.screenText('u = x (harmonic on unit disk)', viz.width / 2, 36, viz.colors.teal, 11);
                            viz.screenText('Green arrows: \u2207u = (1,0)', 10, viz.height - 14, viz.colors.green, 10, 'left');
                        }

                        viz.animate(drawFrame);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(u\\) be harmonic and non-constant in a bounded connected domain \\(\\Omega\\). Show that \\(u\\) cannot attain its minimum in the interior of \\(\\Omega\\).',
                    hint: 'Apply the strong maximum principle to \\(-u\\), which is also harmonic.',
                    solution: 'Since \\(u\\) is harmonic, so is \\(-u\\). If \\(u\\) attains its minimum at an interior point \\(x_0\\), then \\(-u\\) attains its maximum at \\(x_0\\). By the strong maximum principle, \\(-u\\) (and hence \\(u\\)) is constant, contradicting the assumption.'
                },
                {
                    question: "State Hopf's lemma precisely for a superharmonic function (\\(\\Delta u \\leq 0\\)) at a boundary <em>minimum</em>. What is the sign of the normal derivative?",
                    hint: 'Apply Hopf for subharmonic functions to \\(-u\\).',
                    solution: 'If \\(\\Delta u \\leq 0\\) and \\(u\\) attains a strict minimum at \\(x_0 \\in \\partial\\Omega\\) (i.e., \\(u(x_0) < u(x)\\) for all \\(x \\in \\Omega\\)), then \\(\\frac{\\partial u}{\\partial \\nu}(x_0) < 0\\). Proof: apply the standard Hopf lemma to \\(v = -u\\), which is subharmonic with maximum at \\(x_0\\), giving \\(\\frac{\\partial v}{\\partial \\nu}(x_0) > 0\\), i.e., \\(-\\frac{\\partial u}{\\partial \\nu}(x_0) > 0\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Uniqueness & Stability for Laplace
        // ================================================================
        {
            id: 'sec-uniqueness',
            title: 'Uniqueness & Stability for Laplace',
            content: `
<h2>Uniqueness and Stability</h2>

<div class="env-block intuition">
    <div class="env-title">Why Uniqueness Matters</div>
    <div class="env-body">
        <p>Existence theorems tell us solutions exist. But if we want to <em>compute</em> solutions (numerically or analytically), we need to know the answer is unique; otherwise, we cannot be sure our computation found "the" solution. The maximum principle provides an elegant, elementary route to uniqueness for the Dirichlet problem.</p>
    </div>
</div>

<h3>The Dirichlet Problem</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Dirichlet Problem for Laplace's Equation)</div>
    <div class="env-body">
        <p>Given a bounded domain \\(\\Omega \\subset \\mathbb{R}^n\\) and a continuous function \\(g: \\partial\\Omega \\to \\mathbb{R}\\), find \\(u \\in C^2(\\Omega) \\cap C(\\overline{\\Omega})\\) such that</p>
        \\[\\begin{cases} \\Delta u = 0 & \\text{in } \\Omega, \\\\ u = g & \\text{on } \\partial\\Omega. \\end{cases}\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.5 (Uniqueness for the Dirichlet Problem)</div>
    <div class="env-body">
        <p>The Dirichlet problem for Laplace's equation has at most one solution.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Suppose \\(u_1\\) and \\(u_2\\) are both solutions. Let \\(w = u_1 - u_2\\). Then:</p>
        <ul>
            <li>\\(\\Delta w = \\Delta u_1 - \\Delta u_2 = 0\\) in \\(\\Omega\\) (so \\(w\\) is harmonic),</li>
            <li>\\(w = g - g = 0\\) on \\(\\partial\\Omega\\).</li>
        </ul>
        <p>By the weak maximum principle applied to the harmonic function \\(w\\):</p>
        \\[\\max_{\\overline{\\Omega}} w = \\max_{\\partial\\Omega} w = 0 \\quad \\text{and} \\quad \\min_{\\overline{\\Omega}} w = \\min_{\\partial\\Omega} w = 0.\\]
        <p>Therefore \\(w \\equiv 0\\), i.e., \\(u_1 \\equiv u_2\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>Continuous Dependence on Boundary Data</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.6 (Stability Estimate)</div>
    <div class="env-body">
        <p>If \\(u_1, u_2 \\in C^2(\\Omega) \\cap C(\\overline{\\Omega})\\) are harmonic in \\(\\Omega\\) with boundary data \\(g_1, g_2\\) respectively, then</p>
        \\[\\max_{\\overline{\\Omega}} |u_1 - u_2| = \\max_{\\partial\\Omega} |g_1 - g_2|.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(w = u_1 - u_2\\), which is harmonic with \\(w = g_1 - g_2\\) on \\(\\partial\\Omega\\). By the weak maximum and minimum principles for harmonic functions:</p>
        \\[\\max_{\\overline{\\Omega}} w = \\max_{\\partial\\Omega}(g_1 - g_2) \\leq \\max_{\\partial\\Omega} |g_1 - g_2|\\]
        \\[\\min_{\\overline{\\Omega}} w = \\min_{\\partial\\Omega}(g_1 - g_2) \\geq -\\max_{\\partial\\Omega} |g_1 - g_2|.\\]
        <p>Therefore \\(\\max_{\\overline{\\Omega}} |w| \\leq \\max_{\\partial\\Omega} |g_1 - g_2|\\). The reverse inequality holds because \\(\\overline{\\Omega} \\supset \\partial\\Omega\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<p>This says the Dirichlet problem for Laplace's equation is <strong>well-posed</strong> in the sense of Hadamard: small perturbations in boundary data produce small perturbations in the solution, uniformly over \\(\\overline{\\Omega}\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.7 (Uniqueness for Poisson's Equation)</div>
    <div class="env-body">
        <p>The Dirichlet problem for Poisson's equation</p>
        \\[\\begin{cases} -\\Delta u = f & \\text{in } \\Omega, \\\\ u = g & \\text{on } \\partial\\Omega \\end{cases}\\]
        <p>has at most one solution in \\(C^2(\\Omega) \\cap C(\\overline{\\Omega})\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>If \\(u_1, u_2\\) are solutions, then \\(w = u_1 - u_2\\) satisfies \\(\\Delta w = 0\\) in \\(\\Omega\\) and \\(w = 0\\) on \\(\\partial\\Omega\\). Same argument as Theorem 11.5.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="viz-placeholder" data-viz="viz-uniqueness-laplace"></div>
`,
            visualizations: [
                {
                    id: 'viz-uniqueness-laplace',
                    title: 'Uniqueness: Two Solutions with Same Boundary Data Must Agree',
                    description: 'If two harmonic functions share boundary data, their difference is zero everywhere. The animation shows two solutions converging to the same function.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 80, originY: 280, scale: 30
                        });

                        var time = 0;
                        var blendVal = 0;

                        function drawFrame(t) {
                            time = t * 0.001;
                            blendVal = Math.min(1, time * 0.3);
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var L = 10;
                            var gLeft = 2, gRight = 3;

                            // True harmonic solution: linear in 1D
                            var uTrue = function(x) { return gLeft + (gRight - gLeft) * x / L; };

                            // "Guess 1": starts as something wrong, converges to true
                            var u1 = function(x) {
                                var wrong = gLeft + (gRight - gLeft) * x / L + 1.5 * Math.sin(Math.PI * x / L);
                                return (1 - blendVal) * wrong + blendVal * uTrue(x);
                            };

                            // "Guess 2": another wrong guess
                            var u2 = function(x) {
                                var wrong = gLeft + (gRight - gLeft) * x / L - 1.2 * Math.sin(2 * Math.PI * x / L);
                                return (1 - blendVal) * wrong + blendVal * uTrue(x);
                            };

                            // Draw
                            viz.drawFunction(u1, 0, L, viz.colors.blue, 2.5);
                            viz.drawFunction(u2, 0, L, viz.colors.orange, 2.5);
                            viz.drawFunction(uTrue, 0, L, viz.colors.teal, 1.5, 200);

                            // Boundary markers
                            viz.drawPoint(0, gLeft, viz.colors.white, 'g(0)=' + gLeft, 5);
                            viz.drawPoint(L, gRight, viz.colors.white, 'g(L)=' + gRight, 5);

                            // Difference
                            var maxDiff = 0;
                            for (var i = 0; i <= 100; i++) {
                                var x = L * i / 100;
                                maxDiff = Math.max(maxDiff, Math.abs(u1(x) - u2(x)));
                            }

                            viz.screenText('Uniqueness: both must match the harmonic solution (teal)', viz.width / 2, 18, viz.colors.white, 12);
                            viz.screenText('Blue: trial u\u2081    Orange: trial u\u2082    Teal: true harmonic', viz.width / 2, 36, viz.colors.text, 10);
                            viz.screenText('max|u\u2081 - u\u2082| = ' + maxDiff.toFixed(3), viz.width / 2, viz.height - 16, viz.colors.yellow, 12);
                            if (blendVal > 0.95) {
                                viz.screenText('Converged: u\u2081 \u2261 u\u2082 (uniqueness!)', viz.width / 2, viz.height - 36, viz.colors.green, 13);
                            }
                        }

                        viz.animate(drawFrame);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the Dirichlet problem \\(\\Delta u = 0\\) in \\(\\Omega\\), \\(u = g\\) on \\(\\partial\\Omega\\) has at most one solution, even if we only assume \\(u \\in C^2(\\Omega) \\cap C(\\overline{\\Omega})\\) (no smoothness up to the boundary beyond continuity).',
                    hint: 'The proof of Theorem 11.5 only uses the weak maximum principle, which requires exactly \\(C^2(\\Omega) \\cap C(\\overline{\\Omega})\\).',
                    solution: 'The proof is identical to Theorem 11.5. We only used that \\(w = u_1 - u_2 \\in C^2(\\Omega) \\cap C(\\overline{\\Omega})\\) is harmonic with \\(w = 0\\) on \\(\\partial\\Omega\\). The weak maximum principle (Theorem 11.1) requires exactly this regularity, giving \\(\\max_{\\overline{\\Omega}} w = 0\\) and \\(\\min_{\\overline{\\Omega}} w = 0\\), hence \\(w \\equiv 0\\).'
                },
                {
                    question: 'Let \\(u\\) solve \\(-\\Delta u = f \\geq 0\\) in \\(\\Omega\\) with \\(u = 0\\) on \\(\\partial\\Omega\\). Show that \\(u \\geq 0\\) in \\(\\Omega\\).',
                    hint: 'Note that \\(\\Delta u = -f \\leq 0\\), so \\(u\\) is superharmonic. Apply the minimum principle.',
                    solution: 'Since \\(\\Delta u = -f \\leq 0\\), \\(u\\) is superharmonic. By the weak minimum principle (Corollary 11.2), \\(\\min_{\\overline{\\Omega}} u = \\min_{\\partial\\Omega} u = 0\\). Therefore \\(u \\geq 0\\) in \\(\\Omega\\). This makes physical sense: a non-negative source \\(f\\) with zero boundary conditions produces a non-negative solution.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Harnack's Inequality
        // ================================================================
        {
            id: 'sec-harnack',
            title: "Harnack's Inequality",
            content: `
<h2>Harnack's Inequality</h2>

<div class="env-block intuition">
    <div class="env-title">The Core Idea</div>
    <div class="env-body">
        <p>Harnack's inequality says that for a <em>non-negative</em> harmonic function, the values at any two points in a compact subset are comparable: the function cannot be very large at one point and very small at another. Informally, positive harmonic functions are "everywhere of the same order of magnitude" on compact subsets.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.8 (Harnack's Inequality)</div>
    <div class="env-body">
        <p>Let \\(u\\) be harmonic and non-negative in \\(B_R(x_0)\\). Then for any \\(x \\in B_R(x_0)\\) with \\(|x - x_0| = r < R\\):</p>
        \\[\\frac{R^{n-2}(R-r)}{(R+r)^{n-1}} \\, u(x_0) \\leq u(x) \\leq \\frac{R^{n-2}(R+r)}{(R-r)^{n-1}} \\, u(x_0).\\]
        <p>In dimension \\(n = 2\\), this simplifies to:</p>
        \\[\\frac{R - r}{R + r} \\, u(x_0) \\leq u(x) \\leq \\frac{R + r}{R - r} \\, u(x_0).\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof (for \\(n = 2\\))</div>
    <div class="env-body">
        <p>By Poisson's formula for the disk \\(B_R(0)\\), a non-negative harmonic function satisfies</p>
        \\[u(x) = \\frac{1}{2\\pi} \\int_0^{2\\pi} \\frac{R^2 - |x|^2}{|Re^{i\\theta} - x|^2} u(Re^{i\\theta}) \\, d\\theta.\\]
        <p>The Poisson kernel \\(P(x, \\theta) = \\frac{R^2 - |x|^2}{|Re^{i\\theta} - x|^2}\\) satisfies the bounds</p>
        \\[\\frac{R - r}{R + r} \\leq P(x, \\theta) \\leq \\frac{R + r}{R - r}\\]
        <p>where \\(r = |x|\\). Since \\(u \\geq 0\\) on \\(\\partial B_R\\) and \\(\\frac{1}{2\\pi} \\int_0^{2\\pi} u(Re^{i\\theta}) d\\theta = u(0)\\) by the mean value property, the result follows.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block corollary">
    <div class="env-title">Corollary 11.9 (Harnack's Inequality on Compact Subsets)</div>
    <div class="env-body">
        <p>Let \\(\\Omega\\) be a connected, open set and \\(K \\subset \\Omega\\) compact. There exists a constant \\(C = C(K, \\Omega)\\) such that for every non-negative harmonic function \\(u\\) in \\(\\Omega\\):</p>
        \\[\\sup_K u \\leq C \\inf_K u.\\]
        <p>The constant \\(C\\) depends only on the geometry of \\(K\\) and \\(\\Omega\\), not on the particular function \\(u\\).</p>
    </div>
</div>

<p>The proof covers \\(K\\) by a finite chain of balls and applies the ball version of Harnack's inequality along the chain.</p>

<div class="env-block example">
    <div class="env-title">Example: Liouville's Theorem from Harnack</div>
    <div class="env-body">
        <p>Let \\(u\\) be harmonic and bounded below on all of \\(\\mathbb{R}^n\\). After adding a constant, assume \\(u \\geq 0\\). Apply Harnack's inequality on \\(B_R(0)\\):</p>
        \\[u(x) \\leq \\frac{R + |x|}{R - |x|} u(0) \\quad \\text{for } |x| < R.\\]
        <p>Letting \\(R \\to \\infty\\) with \\(x\\) fixed: \\(u(x) \\leq u(0)\\). Swapping roles: \\(u(0) \\leq u(x)\\). So \\(u\\) is constant. This is <strong>Liouville's theorem</strong>: a bounded harmonic function on \\(\\mathbb{R}^n\\) is constant.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-harnack"></div>
`,
            visualizations: [
                {
                    id: 'viz-harnack',
                    title: "Harnack's Inequality: Bounded Ratios on Compact Subsets",
                    description: 'A positive harmonic function on a disk: the ratio sup/inf on any compact subset is bounded by a universal constant. Drag the inner radius to see how the Harnack constant changes.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            originX: 200, originY: 210, scale: 130
                        });

                        var rInner = 0.5;
                        var modeVal = 1;
                        VizEngine.createSlider(controls, 'Inner radius r/R', 0.1, 0.9, rInner, 0.05, function(v) {
                            rInner = v;
                            draw();
                        });
                        VizEngine.createSlider(controls, 'Harmonic mode', 1, 4, modeVal, 1, function(v) {
                            modeVal = Math.round(v);
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Positive harmonic function: u(r,theta) = 1 + A*r^m*cos(m*theta)
                            // Choose A small enough to keep u > 0
                            var A = 0.8;

                            // Compute sup and inf on the circle of radius rInner
                            var supVal = -Infinity, infVal = Infinity;
                            var nPts = 200;
                            for (var i = 0; i < nPts; i++) {
                                var th = 2 * Math.PI * i / nPts;
                                var val = 1 + A * Math.pow(rInner, modeVal) * Math.cos(modeVal * th);
                                if (val > supVal) supVal = val;
                                if (val < infVal) infVal = val;
                            }

                            // Harnack bound
                            var harnackUpper = (1 + rInner) / (1 - rInner);
                            var harnackLower = (1 - rInner) / (1 + rInner);
                            var harnackRatio = harnackUpper / harnackLower;
                            var actualRatio = infVal > 0 ? supVal / infVal : Infinity;

                            // Draw heatmap
                            var pw = viz.canvas.width, ph = viz.canvas.height;
                            var dpr = pw / viz.width;
                            ctx.save();
                            ctx.setTransform(1, 0, 0, 1, 0, 0);
                            var imgData = ctx.createImageData(pw, ph);
                            var data = imgData.data;
                            for (var py = 0; py < ph; py++) {
                                for (var px = 0; px < pw; px++) {
                                    var sx = px / dpr, sy = py / dpr;
                                    var coords = viz.toMath(sx, sy);
                                    var x = coords[0], y = coords[1];
                                    var r2 = x * x + y * y;
                                    var idx = (py * pw + px) * 4;
                                    if (r2 > 1.02) {
                                        data[idx] = 12; data[idx + 1] = 12; data[idx + 2] = 32; data[idx + 3] = 255;
                                        continue;
                                    }
                                    var r = Math.sqrt(r2);
                                    var theta = Math.atan2(y, x);
                                    var val = 1 + A * Math.pow(r, modeVal) * Math.cos(modeVal * theta);
                                    var tNorm = Math.max(0, Math.min(1, (val - (1 - A)) / (2 * A)));
                                    var rgb = VizEngine.colormapSample(tNorm, 'viridis');
                                    data[idx] = rgb[0]; data[idx + 1] = rgb[1]; data[idx + 2] = rgb[2]; data[idx + 3] = 255;
                                }
                            }
                            ctx.putImageData(imgData, 0, 0);
                            ctx.restore();

                            // Outer boundary
                            viz.drawCircle(0, 0, 1, null, viz.colors.white, 2);

                            // Inner compact set (circle at radius rInner)
                            viz.drawCircle(0, 0, rInner, null, viz.colors.yellow, 2);

                            // Info panel on the right
                            var panelX = viz.width - 10;
                            viz.screenText("Harnack's Inequality", panelX, 30, viz.colors.white, 13, 'right');
                            viz.screenText('u = 1 + ' + A + 'r^' + modeVal + 'cos(' + modeVal + '\u03B8)', panelX, 50, viz.colors.teal, 11, 'right');
                            viz.screenText('Inner radius: r/R = ' + rInner.toFixed(2), panelX, 80, viz.colors.yellow, 11, 'right');
                            viz.screenText('sup(u) on K = ' + supVal.toFixed(3), panelX, 110, viz.colors.orange, 11, 'right');
                            viz.screenText('inf(u) on K = ' + infVal.toFixed(3), panelX, 128, viz.colors.blue, 11, 'right');
                            viz.screenText('Actual ratio = ' + actualRatio.toFixed(2), panelX, 156, viz.colors.white, 12, 'right');
                            viz.screenText('Harnack bound = ' + harnackRatio.toFixed(2), panelX, 174, viz.colors.red, 12, 'right');
                            if (actualRatio <= harnackRatio + 0.01) {
                                viz.screenText('Ratio \u2264 bound \u2713', panelX, 200, viz.colors.green, 12, 'right');
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: "Use Harnack's inequality to prove Liouville's theorem: if \\(u\\) is harmonic and bounded on all of \\(\\mathbb{R}^n\\), then \\(u\\) is constant.",
                    hint: 'Without loss of generality assume \\(u \\geq 0\\) (add a constant). Apply Harnack on \\(B_R(0)\\) and let \\(R \\to \\infty\\).',
                    solution: 'Let \\(m = \\inf_{\\mathbb{R}^n} u > -\\infty\\). Then \\(v = u - m \\geq 0\\) is harmonic. For any \\(x\\), apply Harnack on \\(B_R(0)\\) with \\(R > |x|\\): \\(v(x) \\leq \\frac{R+|x|}{R-|x|} v(0)\\). As \\(R \\to \\infty\\), the ratio \\(\\to 1\\), so \\(v(x) \\leq v(0)\\). Since \\(x\\) was arbitrary, \\(v(0) = \\max v\\). If \\(v\\) is non-constant, by the strong maximum principle \\(v\\) cannot attain its max in the interior of any ball, contradiction. So \\(v\\) is constant, hence \\(u\\) is constant.'
                },
                {
                    question: "Prove that Harnack's inequality fails without the non-negativity assumption. Give an explicit counterexample.",
                    hint: 'Consider \\(u_k(x,y) = \\text{Re}(z^k) = r^k \\cos(k\\theta)\\) on the unit disk. Compute sup/inf on a fixed compact set as \\(k \\to \\infty\\).',
                    solution: 'On the disk \\(|z| \\leq 1/2\\), the function \\(u_k = r^k\\cos(k\\theta)\\) is harmonic. We have \\(\\sup u_k = (1/2)^k\\) and \\(\\inf u_k = -(1/2)^k\\), so the ratio of supremum to infimum is \\(-1\\), and \\(|\\sup u_k| / |\\inf u_k| = 1\\). But these functions change sign, so they are not non-negative. For the ratio form of Harnack (\\(\\sup/\\inf\\)), we need \\(u > 0\\). Consider instead \\(v_k = 1 + (1-\\varepsilon) r^k \\cos(k\\theta)\\) which is positive; as \\(k\\) increases, \\(v_k \\to 1\\) uniformly on compact subsets of the open disk, so the ratio stays bounded. The failure occurs when we allow sign changes and try to bound ratios.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge to Green's Functions
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Looking Ahead',
            content: `
<h2>Bridge to Green's Functions</h2>

<div class="env-block intuition">
    <div class="env-title">Where We Stand</div>
    <div class="env-body">
        <p>The maximum principle told us that solutions to Laplace's equation are unique and stable. But <em>do they exist</em>? And how do we actually construct them? The next chapter introduces <strong>Green's functions</strong>, which provide an explicit integral representation of solutions to the Dirichlet problem. The maximum principle and Green's function theory complement each other: qualitative vs. constructive.</p>
    </div>
</div>

<h3>Summary of Maximum Principles</h3>

<table style="width:100%;border-collapse:collapse;margin:1em 0;">
<tr style="border-bottom:2px solid #30363d;">
    <th style="padding:8px;text-align:left;color:#c9d1d9;">Principle</th>
    <th style="padding:8px;text-align:left;color:#c9d1d9;">Assumption</th>
    <th style="padding:8px;text-align:left;color:#c9d1d9;">Conclusion</th>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:8px;color:#8b949e;">Weak Max (Thm 11.1)</td>
    <td style="padding:8px;color:#8b949e;">\\(\\Delta u \\geq 0\\)</td>
    <td style="padding:8px;color:#8b949e;">\\(\\max_{\\overline{\\Omega}} u = \\max_{\\partial\\Omega} u\\)</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:8px;color:#8b949e;">Strong Max (Thm 11.4)</td>
    <td style="padding:8px;color:#8b949e;">\\(\\Delta u \\geq 0\\), interior max</td>
    <td style="padding:8px;color:#8b949e;">\\(u \\equiv \\text{const}\\)</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:8px;color:#8b949e;">Hopf (Lemma 11.3)</td>
    <td style="padding:8px;color:#8b949e;">\\(\\Delta u \\geq 0\\), boundary max</td>
    <td style="padding:8px;color:#8b949e;">\\(\\partial u / \\partial \\nu > 0\\)</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:8px;color:#8b949e;">Harnack (Thm 11.8)</td>
    <td style="padding:8px;color:#8b949e;">\\(u\\) harmonic, \\(u \\geq 0\\)</td>
    <td style="padding:8px;color:#8b949e;">\\(\\sup_K u \\leq C \\inf_K u\\)</td>
</tr>
</table>

<h3>The Comparison Principle</h3>

<p>An important consequence that bridges to the next chapter:</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 11.10 (Comparison Principle)</div>
    <div class="env-body">
        <p>Let \\(u, v \\in C^2(\\Omega) \\cap C(\\overline{\\Omega})\\) satisfy \\(-\\Delta u \\leq -\\Delta v\\) in \\(\\Omega\\) and \\(u \\leq v\\) on \\(\\partial\\Omega\\). Then \\(u \\leq v\\) in \\(\\Omega\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Let \\(w = u - v\\). Then \\(\\Delta w = \\Delta u - \\Delta v \\geq 0\\) (since \\(-\\Delta u \\leq -\\Delta v\\) means \\(\\Delta u \\geq \\Delta v\\)), and \\(w \\leq 0\\) on \\(\\partial\\Omega\\). By the weak maximum principle, \\(\\max_{\\overline{\\Omega}} w = \\max_{\\partial\\Omega} w \\leq 0\\), so \\(u \\leq v\\) in \\(\\Omega\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<p>The comparison principle lets us "squeeze" unknown solutions between known sub- and supersolutions, a technique central to existence proofs (Perron's method) and numerical analysis.</p>

<h3>What Comes Next</h3>

<p>In Chapter 12, we develop <strong>Green's functions</strong>, which give an explicit integral formula for the solution of the Dirichlet problem:</p>
\\[u(x) = -\\int_{\\Omega} G(x, y) f(y) \\, dy + \\int_{\\partial\\Omega} \\frac{\\partial G}{\\partial \\nu_y}(x, y) g(y) \\, dS(y).\\]

<p>Green's functions encode the geometry of the domain and reduce solving PDEs to evaluating integrals. Combined with the maximum principle estimates from this chapter, they give a complete theory for the Dirichlet problem.</p>

<div class="viz-placeholder" data-viz="viz-comparison-elliptic"></div>
`,
            visualizations: [
                {
                    id: 'viz-comparison-elliptic',
                    title: 'Comparison Principle: Sub- and Supersolutions',
                    description: 'A subsolution (below, orange) and supersolution (above, purple) squeeze the true harmonic solution (blue). Adjust the source term to see how the comparison works.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 80, originY: 280, scale: 30
                        });

                        var fStrength = 1.0;
                        VizEngine.createSlider(controls, 'Source strength', 0.0, 3.0, fStrength, 0.1, function(v) {
                            fStrength = v;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();
                            var ctx = viz.ctx;

                            var L = 10;
                            var gLeft = 1, gRight = 2;

                            // True solution of -u'' = f with u(0)=gLeft, u(L)=gRight
                            // f = fStrength (constant), solution is a parabola
                            // u(x) = linear + fStrength * x(L-x)/2
                            var uTrue = function(x) {
                                return gLeft + (gRight - gLeft) * x / L + fStrength * x * (L - x) / (2 * L);
                            };

                            // Subsolution: linear interpolation (u'' = 0, but -u'' = 0 <= f)
                            var uSub = function(x) {
                                return gLeft + (gRight - gLeft) * x / L;
                            };

                            // Supersolution: parabola overshooting
                            var uSuper = function(x) {
                                return gLeft + (gRight - gLeft) * x / L + fStrength * x * (L - x) / (2 * L) + 0.5 * Math.sin(Math.PI * x / L);
                            };

                            // Shaded region between sub and super
                            viz.shadeBetween(uSub, uSuper, 0, L, viz.colors.teal + '18');

                            // Draw functions
                            viz.drawFunction(uSub, 0, L, viz.colors.orange, 2);
                            viz.drawFunction(uSuper, 0, L, viz.colors.purple, 2);
                            viz.drawFunction(uTrue, 0, L, viz.colors.blue, 2.5);

                            // Boundary points
                            viz.drawPoint(0, gLeft, viz.colors.white, null, 5);
                            viz.drawPoint(L, gRight, viz.colors.white, null, 5);

                            // Labels
                            viz.screenText('Comparison Principle', viz.width / 2, 18, viz.colors.white, 14);
                            viz.screenText('Orange: subsolution (u\u2082)    Blue: true solution    Purple: supersolution (u\u2081)', viz.width / 2, 36, viz.colors.text, 10);
                            viz.screenText('u\u2082 \u2264 u \u2264 u\u2081 everywhere in \u03A9', viz.width / 2, viz.height - 16, viz.colors.teal, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Let \\(\\Omega\\) be the unit disk and suppose \\(-\\Delta u = 1\\) in \\(\\Omega\\) with \\(u = 0\\) on \\(\\partial\\Omega\\). Use the comparison principle to show \\(0 \\leq u(x) \\leq \\frac{1}{4}\\) for all \\(x \\in \\Omega\\).',
                    hint: 'For the lower bound, compare with \\(v = 0\\). For the upper bound, try the radial function \\(w(x) = \\frac{1 - |x|^2}{2n}\\) and check that \\(-\\Delta w = 1\\).',
                    solution: 'Lower bound: \\(v \\equiv 0\\) satisfies \\(-\\Delta v = 0 \\leq 1 = -\\Delta u\\) and \\(v = 0 = u\\) on \\(\\partial\\Omega\\). By comparison, \\(v \\leq u\\), i.e., \\(u \\geq 0\\). Upper bound: \\(w(x) = \\frac{1-|x|^2}{4}\\) in \\(n=2\\) satisfies \\(-\\Delta w = \\frac{4}{4} = 1 = -\\Delta u\\) and \\(w = 0 = u\\) on \\(\\partial\\Omega\\). By uniqueness, \\(u = w\\). The maximum of \\(w\\) is \\(w(0) = 1/4\\), confirming \\(0 \\leq u \\leq 1/4\\).'
                },
                {
                    question: 'Prove that if \\(u\\) is harmonic in \\(\\Omega\\) and \\(v\\) is subharmonic in \\(\\Omega\\) with \\(v \\leq u\\) on \\(\\partial\\Omega\\), then \\(v \\leq u\\) in \\(\\Omega\\).',
                    hint: 'Consider \\(w = v - u\\) and determine its Laplacian.',
                    solution: 'Let \\(w = v - u\\). Then \\(\\Delta w = \\Delta v - \\Delta u \\geq 0 - 0 = 0\\), so \\(w\\) is subharmonic. On \\(\\partial\\Omega\\), \\(w = v - u \\leq 0\\). By the weak maximum principle, \\(\\max_{\\overline{\\Omega}} w = \\max_{\\partial\\Omega} w \\leq 0\\), so \\(v \\leq u\\) in \\(\\Omega\\).'
                }
            ]
        }
    ]
});
