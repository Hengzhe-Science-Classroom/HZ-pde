window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch12',
    number: 12,
    title: "Green's Functions",
    subtitle: 'Solving PDEs one point source at a time',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why Green's Functions?</h2>

<div class="env-block intuition">
    <div class="env-title">The Impulse Response Idea</div>
    <div class="env-body">
        <p>Imagine you know how a drum membrane responds to a single concentrated tap at one point. If you can solve this "point source" problem, then any general forcing (a distributed load, say) can be decomposed into a superposition of point sources. The response to each point source is given by the Green's function, and linearity lets you add them all up.</p>
        <p>This is the PDE analogue of the impulse response in signal processing, or the matrix inverse in linear algebra.</p>
    </div>
</div>

<p>We have spent the previous two chapters studying Laplace's equation \\(\\Delta u = 0\\) and Poisson's equation \\(-\\Delta u = f\\). We proved existence, uniqueness, and regularity results. But we have not yet produced <strong>explicit solution formulas</strong> except in very special geometries.</p>

<p>Green's functions give us exactly that: a machinery for writing down the solution to boundary value problems as integrals. The key insight is the <strong>superposition principle</strong>. Since \\(-\\Delta\\) is a linear operator, if we can solve</p>

\\[
-\\Delta_y G(x, y) = \\delta(y - x) \\quad \\text{in } \\Omega, \\qquad G(x, y) = 0 \\quad \\text{on } \\partial\\Omega,
\\]

<p>then the solution to \\(-\\Delta u = f\\) in \\(\\Omega\\) with \\(u = g\\) on \\(\\partial\\Omega\\) is given by an integral formula involving \\(G\\). The function \\(G(x, y)\\) is the <strong>Green's function</strong> for the domain \\(\\Omega\\).</p>

<h3>Roadmap</h3>

<p>We proceed in stages:</p>
<ol>
    <li><strong>Fundamental solution</strong> \\(\\Phi\\): the "free-space" Green's function (no boundary).</li>
    <li><strong>Green's function</strong> \\(G = \\Phi + \\text{corrector}\\): adjusts \\(\\Phi\\) so that \\(G = 0\\) on \\(\\partial\\Omega\\).</li>
    <li><strong>Representation formula</strong>: expresses \\(u\\) as integrals of \\(G\\) against the data \\(f\\) and \\(g\\).</li>
    <li><strong>Method of images</strong>: a technique for constructing \\(G\\) explicitly in domains with symmetry.</li>
    <li><strong>Poisson's formula</strong>: the explicit solution on balls, one of the crown jewels of potential theory.</li>
</ol>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>George Green (1793-1841) was a self-taught English mathematician who worked as a miller. His 1828 essay "An Essay on the Application of Mathematical Analysis to the Theories of Electricity and Magnetism" introduced the concept that now bears his name. The essay was largely ignored during his lifetime and was rediscovered by William Thomson (Lord Kelvin) in 1846.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-fundamental-solution"></div>
`,
            visualizations: [
                {
                    id: 'viz-fundamental-solution',
                    title: 'The Fundamental Solution',
                    description: 'The fundamental solution is the response to a point source in free space. In 2D it is a logarithmic singularity; in 3D it decays like 1/r. Drag the source point or toggle between 2D and 3D views.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 190, scale: 50
                        });

                        var mode = '2D';
                        var time = 0;
                        var animating = true;

                        VizEngine.createButton(controls, '2D (log)', function() { mode = '2D'; });
                        VizEngine.createButton(controls, '3D (1/r)', function() { mode = '3D'; });

                        var srcDrag = viz.addDraggable('src', 0, 0, viz.colors.red, 8);

                        function draw(t) {
                            time = t * 0.001;
                            var sx = srcDrag.x, sy = srcDrag.y;

                            // Draw heatmap of fundamental solution
                            var xRange = [-viz.originX / viz.scale, (viz.width - viz.originX) / viz.scale];
                            var yRange = [-(viz.height - viz.originY) / viz.scale, viz.originY / viz.scale];

                            viz.drawHeatmap(function(x, y) {
                                var dx = x - sx, dy = y - sy;
                                var r = Math.sqrt(dx * dx + dy * dy);
                                if (r < 0.02) r = 0.02;
                                if (mode === '2D') {
                                    return -1 / (2 * Math.PI) * Math.log(r);
                                } else {
                                    return 1 / (4 * Math.PI * r);
                                }
                            }, xRange, yRange, 'coolwarm');

                            // Draw contour-like lines
                            var ctx = viz.ctx;
                            ctx.strokeStyle = '#ffffff33';
                            ctx.lineWidth = 0.5;
                            var nContours = 8;
                            for (var c = 1; c <= nContours; c++) {
                                var rad = c * 0.4;
                                var scrX, scrY;
                                [scrX, scrY] = viz.toScreen(sx, sy);
                                ctx.beginPath();
                                ctx.arc(scrX, scrY, rad * viz.scale, 0, Math.PI * 2);
                                ctx.stroke();
                            }

                            // Source point
                            viz.drawDraggables();

                            // Labels
                            viz.screenText(mode === '2D' ?
                                '\u03A6(x) = -1/(2\u03C0) log|x - y\u2080|' :
                                '\u03A6(x) = 1/(4\u03C0|x - y\u2080|)',
                                viz.width / 2, 20, viz.colors.white, 13);
                            viz.screenText('Drag the source point (red)', viz.width / 2, viz.height - 15, viz.colors.text, 11);

                            // Pulsing ring to show singularity
                            var pulseR = (Math.sin(time * 2) * 0.5 + 0.5) * 0.3 + 0.1;
                            ctx.strokeStyle = viz.colors.red + '88';
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(scrX, scrY, pulseR * viz.scale, 0, Math.PI * 2);
                            ctx.stroke();
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Fundamental Solution
        // ================================================================
        {
            id: 'sec-fundamental',
            title: 'Fundamental Solution',
            content: `
<h2>The Fundamental Solution of the Laplacian</h2>

<div class="env-block intuition">
    <div class="env-title">What Problem Does \\(\\Phi\\) Solve?</div>
    <div class="env-body">
        <p>The fundamental solution \\(\\Phi\\) is the potential created by a single unit point charge placed at the origin in free space (no boundaries). It solves \\(-\\Delta \\Phi = \\delta\\) in all of \\(\\mathbb{R}^n\\). In electrostatics, this is the Coulomb potential of a point charge; in gravity, it is the gravitational potential of a point mass.</p>
    </div>
</div>

<p>We seek a radially symmetric solution to \\(-\\Delta u = \\delta\\) in \\(\\mathbb{R}^n\\). Away from the origin, \\(u\\) must be harmonic: \\(\\Delta u = 0\\) for \\(x \\neq 0\\). In polar/spherical coordinates, a radially symmetric harmonic function \\(u(x) = v(r)\\), \\(r = |x|\\), satisfies</p>

\\[
v''(r) + \\frac{n-1}{r} v'(r) = 0, \\quad r > 0.
\\]

<p>This ODE has solutions \\(v(r) = C_1 r^{2-n} + C_2\\) for \\(n \\geq 3\\) and \\(v(r) = C_1 \\log r + C_2\\) for \\(n = 2\\). The constant \\(C_2\\) does not affect the Laplacian, so we set it to zero. The constant \\(C_1\\) is fixed by requiring that the distributional identity \\(-\\Delta \\Phi = \\delta\\) holds.</p>

<div class="env-block definition">
    <div class="env-title">Definition 12.1 (Fundamental Solution)</div>
    <div class="env-body">
        <p>The <strong>fundamental solution</strong> of the Laplacian in \\(\\mathbb{R}^n\\) is</p>
        \\[
        \\Phi(x) = \\begin{cases}
        -\\dfrac{1}{2\\pi} \\log|x|, & n = 2, \\\\[8pt]
        \\dfrac{1}{n(n-2)\\omega_n} \\dfrac{1}{|x|^{n-2}}, & n \\geq 3,
        \\end{cases}
        \\]
        <p>where \\(\\omega_n = \\pi^{n/2}/\\Gamma(n/2 + 1)\\) is the volume of the unit ball in \\(\\mathbb{R}^n\\). For the two most important cases:</p>
        <ul>
            <li>\\(n = 2\\): \\(\\Phi(x) = -\\frac{1}{2\\pi} \\log|x|\\)</li>
            <li>\\(n = 3\\): \\(\\Phi(x) = \\frac{1}{4\\pi|x|}\\)</li>
        </ul>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.1 (\\(\\Phi\\) is a fundamental solution)</div>
    <div class="env-body">
        <p>For \\(\\Phi\\) defined above, we have \\(-\\Delta \\Phi = \\delta\\) in the distributional sense: for every test function \\(\\varphi \\in C_c^\\infty(\\mathbb{R}^n)\\),</p>
        \\[
        -\\int_{\\mathbb{R}^n} \\Phi(x) \\, \\Delta \\varphi(x) \\, dx = \\varphi(0).
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p>For \\(\\varepsilon > 0\\), let \\(B_\\varepsilon = B(0, \\varepsilon)\\). Since \\(\\Phi\\) is smooth away from the origin, integration by parts on \\(\\mathbb{R}^n \\setminus B_\\varepsilon\\) gives</p>
        \\[
        -\\int_{\\mathbb{R}^n \\setminus B_\\varepsilon} \\Phi \\, \\Delta \\varphi \\, dx = \\int_{\\partial B_\\varepsilon} \\left( \\Phi \\frac{\\partial \\varphi}{\\partial \\nu} - \\varphi \\frac{\\partial \\Phi}{\\partial \\nu} \\right) dS.
        \\]
        <p>As \\(\\varepsilon \\to 0\\), the first boundary integral vanishes (\\(\\Phi\\) grows like \\(\\log \\varepsilon\\) in 2D or \\(\\varepsilon^{2-n}\\) in higher dimensions, but the surface area \\(n\\omega_n \\varepsilon^{n-1}\\) compensates). The second integral converges to \\(\\varphi(0)\\) by the mean value property and the normalization of \\(\\Phi\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>The sign convention varies across textbooks. Evans uses \\(\\Phi(x) = -\\frac{1}{2\\pi}\\log|x|\\) for \\(n=2\\), while some authors use \\(+\\frac{1}{2\\pi}\\log|x|\\) and solve \\(\\Delta \\Phi = \\delta\\) (without the minus sign). We follow Evans throughout.</p>
    </div>
</div>

<h3>Newtonian Potential</h3>

<p>Given a source term \\(f \\in C_c^2(\\mathbb{R}^n)\\), the <strong>Newtonian potential</strong> (or volume potential) is the convolution</p>

\\[
w(x) = \\Phi * f(x) = \\int_{\\mathbb{R}^n} \\Phi(x - y) f(y) \\, dy.
\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 12.2 (Poisson's Equation in \\(\\mathbb{R}^n\\))</div>
    <div class="env-body">
        <p>If \\(f \\in C_c^2(\\mathbb{R}^n)\\), then \\(w = \\Phi * f \\in C^2(\\mathbb{R}^n)\\) and</p>
        \\[
        -\\Delta w = f \\quad \\text{in } \\mathbb{R}^n.
        \\]
    </div>
</div>

<p>This is the power of the fundamental solution: convolution with \\(\\Phi\\) <em>inverts</em> \\(-\\Delta\\) in free space.</p>
`,
            visualizations: [],
            exercises: [
                {
                    question: "Verify that \\(\\Phi(x) = -\\frac{1}{2\\pi}\\log|x|\\) is harmonic in \\(\\mathbb{R}^2 \\setminus \\{0\\}\\) by direct computation. Compute \\(\\frac{\\partial \\Phi}{\\partial x_1}\\), \\(\\frac{\\partial^2 \\Phi}{\\partial x_1^2}\\), and similarly for \\(x_2\\), then verify \\(\\Delta \\Phi = 0\\).",
                    hint: "Write \\(|x| = \\sqrt{x_1^2 + x_2^2}\\) and use the chain rule. You will need \\(\\frac{\\partial}{\\partial x_i} \\log|x| = \\frac{x_i}{|x|^2}\\).",
                    solution: "\\(\\frac{\\partial \\Phi}{\\partial x_i} = -\\frac{1}{2\\pi} \\frac{x_i}{|x|^2}\\). Then \\(\\frac{\\partial^2 \\Phi}{\\partial x_i^2} = -\\frac{1}{2\\pi} \\frac{|x|^2 - 2x_i^2}{|x|^4}\\). Summing: \\(\\Delta \\Phi = -\\frac{1}{2\\pi} \\frac{2|x|^2 - 2(x_1^2 + x_2^2)}{|x|^4} = 0\\) for \\(x \\neq 0\\). \\(\\checkmark\\)"
                },
                {
                    question: "For \\(n = 3\\), show that \\(\\Phi(x) = \\frac{1}{4\\pi|x|}\\) satisfies \\(\\Delta \\Phi = 0\\) for \\(x \\neq 0\\) and that \\(\\int_{\\partial B(0,\\varepsilon)} \\frac{\\partial \\Phi}{\\partial \\nu} \\, dS = -1\\) for any \\(\\varepsilon > 0\\).",
                    hint: "On \\(\\partial B(0,\\varepsilon)\\), the outward normal is \\(\\nu = -x/|x|\\) (pointing toward the origin if we are integrating over the boundary of the deleted ball). Compute \\(\\nabla \\Phi\\) and take the normal derivative.",
                    solution: "\\(\\nabla \\Phi = -\\frac{1}{4\\pi} \\frac{x}{|x|^3}\\). On \\(\\partial B(0,\\varepsilon)\\) with outward normal \\(\\nu = x/|x|\\), \\(\\frac{\\partial \\Phi}{\\partial \\nu} = \\nabla \\Phi \\cdot \\nu = -\\frac{1}{4\\pi \\varepsilon^2}\\). Integrating over the sphere of area \\(4\\pi\\varepsilon^2\\): \\(\\int_{\\partial B_\\varepsilon} \\frac{\\partial \\Phi}{\\partial \\nu} \\, dS = -\\frac{1}{4\\pi\\varepsilon^2} \\cdot 4\\pi\\varepsilon^2 = -1\\). \\(\\checkmark\\)"
                }
            ]
        },

        // ================================================================
        // SECTION 3: Green's Function
        // ================================================================
        {
            id: 'sec-greens-function',
            title: "Green's Function",
            content: `
<h2>Green's Function for a Bounded Domain</h2>

<div class="env-block intuition">
    <div class="env-title">The Corrector Idea</div>
    <div class="env-body">
        <p>The fundamental solution \\(\\Phi(x - y)\\) solves \\(-\\Delta_y \\cdot = \\delta_x\\) but does <em>not</em> vanish on the boundary of our domain \\(\\Omega\\). The Green's function corrects this: we write \\(G(x, y) = \\Phi(y - x) - \\phi^x(y)\\), where \\(\\phi^x\\) is a harmonic "corrector" chosen so that \\(G = 0\\) on \\(\\partial\\Omega\\).</p>
        <p>Think of it as: \\(\\Phi\\) is the free-space response, and \\(\\phi^x\\) subtracts off exactly the boundary values of \\(\\Phi\\) by solving a Dirichlet problem.</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition 12.2 (Green's Function)</div>
    <div class="env-body">
        <p>Let \\(\\Omega \\subset \\mathbb{R}^n\\) be a bounded open set with smooth boundary. For each \\(x \\in \\Omega\\), the <strong>Green's function</strong> is</p>
        \\[
        G(x, y) = \\Phi(y - x) - \\phi^x(y), \\quad y \\in \\Omega,
        \\]
        <p>where \\(\\phi^x\\) is the unique solution to the corrector problem:</p>
        \\[
        \\begin{cases}
        \\Delta_y \\phi^x(y) = 0 & \\text{in } \\Omega, \\\\
        \\phi^x(y) = \\Phi(y - x) & \\text{on } \\partial\\Omega.
        \\end{cases}
        \\]
        <p>By construction, \\(G(x, y) = 0\\) for \\(y \\in \\partial\\Omega\\), and \\(-\\Delta_y G(x, y) = \\delta(y - x)\\) in \\(\\Omega\\).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.3 (Symmetry of the Green's Function)</div>
    <div class="env-body">
        <p>For \\(x, y \\in \\Omega\\) with \\(x \\neq y\\),</p>
        \\[
        G(x, y) = G(y, x).
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>Fix distinct points \\(x, z \\in \\Omega\\) and small \\(\\varepsilon > 0\\). Let \\(\\Omega_\\varepsilon = \\Omega \\setminus (B(x,\\varepsilon) \\cup B(z,\\varepsilon))\\). Apply Green's second identity to \\(u(y) = G(x,y)\\) and \\(v(y) = G(z,y)\\) on \\(\\Omega_\\varepsilon\\):</p>
        \\[
        \\int_{\\Omega_\\varepsilon} (u \\Delta v - v \\Delta u) \\, dy = \\int_{\\partial\\Omega_\\varepsilon} \\left(u \\frac{\\partial v}{\\partial \\nu} - v \\frac{\\partial u}{\\partial \\nu}\\right) dS.
        \\]
        <p>Since both \\(u\\) and \\(v\\) are harmonic on \\(\\Omega_\\varepsilon\\), the left side is zero. On \\(\\partial\\Omega\\), both \\(u = v = 0\\). As \\(\\varepsilon \\to 0\\), the boundary integrals on the small spheres yield \\(G(x,z) - G(z,x) = 0\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block remark">
    <div class="env-title">Remark: Existence vs. Explicit Construction</div>
    <div class="env-body">
        <p>The definition above requires solving a Dirichlet problem for \\(\\phi^x\\), which in general can only be done numerically. In special domains (half-spaces, balls), we can construct \\(\\phi^x\\) explicitly using the method of images. This is the subject of the next two sections.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-greens-function-disk"></div>
`,
            visualizations: [
                {
                    id: 'viz-greens-function-disk',
                    title: "Green's Function for the Unit Disk",
                    description: "The Green's function for the unit disk in 2D. The heatmap shows G(x, y) for a fixed source point x (draggable). Notice G = 0 on the boundary circle and the logarithmic singularity at the source.",
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 280, originY: 200, scale: 140
                        });

                        var srcDrag = viz.addDraggable('src', 0.3, 0.2, viz.colors.red, 8);

                        function clampInDisk(x, y) {
                            var r = Math.sqrt(x * x + y * y);
                            if (r > 0.9) { x *= 0.9 / r; y *= 0.9 / r; }
                            return [x, y];
                        }

                        function draw() {
                            var pos = clampInDisk(srcDrag.x, srcDrag.y);
                            srcDrag.x = pos[0]; srcDrag.y = pos[1];
                            var sx = pos[0], sy = pos[1];

                            var xRange = [-1.3, 1.3];
                            var yRange = [-1.3, 1.3];

                            // Green's function for unit disk: G(x,y) = -1/(2pi) * log(|y-x|/|x||y-x*/|x|^2|)
                            // where x* = x/|x|^2 is the image point
                            viz.drawHeatmap(function(px, py) {
                                var r = Math.sqrt(px * px + py * py);
                                if (r > 1.0) return NaN;
                                var dx = px - sx, dy = py - sy;
                                var dist = Math.sqrt(dx * dx + dy * dy);
                                if (dist < 0.01) dist = 0.01;

                                // Image point: x* = x/|x|^2
                                var sNorm2 = sx * sx + sy * sy;
                                var imgX, imgY;
                                if (sNorm2 < 1e-10) {
                                    // Source at origin: G = -1/(2pi) log|y|
                                    return -1 / (2 * Math.PI) * Math.log(dist);
                                }
                                imgX = sx / sNorm2;
                                imgY = sy / sNorm2;
                                var dxI = px - imgX, dyI = py - imgY;
                                var distImg = Math.sqrt(dxI * dxI + dyI * dyI);
                                if (distImg < 0.01) distImg = 0.01;

                                // G(x,y) = -1/(2pi) [log|y-x| - log(|x| * |y - x*|)]
                                var sNorm = Math.sqrt(sNorm2);
                                return -1 / (2 * Math.PI) * (Math.log(dist) - Math.log(sNorm * distImg));
                            }, xRange, yRange, 'coolwarm');

                            // Draw unit circle boundary
                            var ctx = viz.ctx;
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            var scrCx, scrCy;
                            [scrCx, scrCy] = viz.toScreen(0, 0);
                            ctx.arc(scrCx, scrCy, 1.0 * viz.scale, 0, Math.PI * 2);
                            ctx.stroke();

                            // Draw image point
                            var sNorm2 = sx * sx + sy * sy;
                            if (sNorm2 > 1e-6) {
                                var imgX = sx / sNorm2, imgY = sy / sNorm2;
                                if (Math.sqrt(imgX * imgX + imgY * imgY) < 3) {
                                    viz.drawPoint(imgX, imgY, viz.colors.yellow, 'x*', 5);
                                    // Dashed line from source to image
                                    viz.drawSegment(sx, sy, imgX, imgY, viz.colors.yellow + '66', 1, true);
                                }
                            }

                            viz.drawDraggables();

                            viz.screenText("G(x, y) on the unit disk", viz.width / 2, 15, viz.colors.white, 13);
                            viz.screenText("G = 0 on \u2202\u03A9 (boundary)", viz.width / 2, viz.height - 15, viz.colors.text, 11);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: "Show that the Green's function \\(G(x,y)\\) for any bounded domain \\(\\Omega\\) satisfies \\(G(x,y) > 0\\) for all \\(x, y \\in \\Omega\\), \\(x \\neq y\\).",
                    hint: "\\(G(x,y) = 0\\) on \\(\\partial\\Omega\\) and \\(-\\Delta_y G = \\delta_x \\geq 0\\). Think about the maximum principle.",
                    solution: "Fix \\(x\\). On \\(\\Omega \\setminus B(x,\\varepsilon)\\), \\(G\\) is harmonic in \\(y\\) and \\(G = 0\\) on \\(\\partial\\Omega\\). On \\(\\partial B(x,\\varepsilon)\\), \\(G \\to +\\infty\\) as \\(\\varepsilon \\to 0\\). By the maximum principle, \\(G\\) cannot attain its minimum in the interior unless it is constant, and the boundary values are 0 on \\(\\partial\\Omega\\) and \\(+\\infty\\) near \\(x\\). Hence \\(G > 0\\) in \\(\\Omega\\)."
                }
            ]
        },

        // ================================================================
        // SECTION 4: Representation Formula
        // ================================================================
        {
            id: 'sec-representation',
            title: 'Representation Formula',
            content: `
<h2>Green's Representation Formula</h2>

<div class="env-block intuition">
    <div class="env-title">Two Sources of Data</div>
    <div class="env-body">
        <p>A solution to \\(-\\Delta u = f\\) with \\(u = g\\) on \\(\\partial\\Omega\\) is determined by two pieces of data: the source term \\(f\\) in the interior (a "volume charge") and the boundary values \\(g\\) (a "surface charge"). The representation formula shows how each contributes: \\(f\\) is integrated against \\(G\\) over the domain, and \\(g\\) is integrated against the normal derivative of \\(G\\) over the boundary.</p>
    </div>
</div>

<p>The starting point is <strong>Green's second identity</strong>: for smooth functions \\(u\\) and \\(v\\) on \\(\\overline{\\Omega}\\),</p>

\\[
\\int_\\Omega (u \\, \\Delta v - v \\, \\Delta u) \\, dy = \\int_{\\partial\\Omega} \\left(u \\frac{\\partial v}{\\partial \\nu} - v \\frac{\\partial u}{\\partial \\nu}\\right) dS(y).
\\]

<p>Now take \\(v(y) = G(x, y)\\) for a fixed \\(x \\in \\Omega\\). Since \\(-\\Delta_y G(x,y) = \\delta_x(y)\\) and \\(G(x,y) = 0\\) on \\(\\partial\\Omega\\), a careful limiting argument (excising a small ball around \\(x\\)) gives:</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.4 (Green's Representation Formula)</div>
    <div class="env-body">
        <p>Let \\(u \\in C^2(\\overline{\\Omega})\\) solve \\(-\\Delta u = f\\) in \\(\\Omega\\) with \\(u = g\\) on \\(\\partial\\Omega\\). Then for every \\(x \\in \\Omega\\),</p>
        \\[
        u(x) = \\int_\\Omega G(x, y) \\, f(y) \\, dy - \\int_{\\partial\\Omega} \\frac{\\partial G}{\\partial \\nu_y}(x, y) \\, g(y) \\, dS(y).
        \\]
    </div>
</div>

<p>The formula has two terms:</p>
<ol>
    <li><strong>Volume integral</strong> \\(\\int_\\Omega G \\, f \\, dy\\): the contribution of the source \\(f\\). This is a superposition of point-source responses, weighted by \\(f\\).</li>
    <li><strong>Boundary integral</strong> \\(-\\int_{\\partial\\Omega} \\frac{\\partial G}{\\partial \\nu_y} g \\, dS\\): the contribution of the boundary data \\(g\\). The kernel \\(-\\frac{\\partial G}{\\partial \\nu_y}\\) is called the <strong>Poisson kernel</strong>.</li>
</ol>

<div class="env-block remark">
    <div class="env-title">Special Case: Laplace's Equation</div>
    <div class="env-body">
        <p>When \\(f = 0\\) (no sources), the representation formula reduces to</p>
        \\[
        u(x) = -\\int_{\\partial\\Omega} \\frac{\\partial G}{\\partial \\nu_y}(x, y) \\, g(y) \\, dS(y).
        \\]
        <p>The solution is determined entirely by its boundary values. This is the content of the Poisson integral formula, which we will make explicit for the ball.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Special Case: Zero Boundary Data</div>
    <div class="env-body">
        <p>When \\(g = 0\\), we get</p>
        \\[
        u(x) = \\int_\\Omega G(x, y) \\, f(y) \\, dy.
        \\]
        <p>This is the Green's function "inverting" the Laplacian on the domain \\(\\Omega\\) with homogeneous Dirichlet conditions.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-representation-formula"></div>
<div class="viz-placeholder" data-viz="viz-superposition-greens"></div>
`,
            visualizations: [
                {
                    id: 'viz-representation-formula',
                    title: 'Representation Formula: Volume + Boundary',
                    description: 'The solution decomposes into a volume integral (from source f) and a boundary integral (from boundary data g). The animation highlights how these two contributions combine.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 200, scale: 100
                        });

                        var showVolume = true;
                        var showBoundary = true;
                        var time = 0;

                        VizEngine.createButton(controls, 'Volume Only', function() { showVolume = true; showBoundary = false; });
                        VizEngine.createButton(controls, 'Boundary Only', function() { showVolume = false; showBoundary = true; });
                        VizEngine.createButton(controls, 'Both', function() { showVolume = true; showBoundary = true; });

                        function draw(t) {
                            time = t * 0.001;
                            viz.clear();
                            var ctx = viz.ctx;

                            // Draw domain (disk)
                            var cx, cy;
                            [cx, cy] = viz.toScreen(0, 0);
                            var R = 1.5 * viz.scale;

                            // Volume contribution
                            if (showVolume) {
                                ctx.fillStyle = viz.colors.blue + '22';
                                ctx.beginPath();
                                ctx.arc(cx, cy, R, 0, Math.PI * 2);
                                ctx.fill();

                                // Animated point sources in domain
                                var nSources = 8;
                                for (var i = 0; i < nSources; i++) {
                                    var angle = 2 * Math.PI * i / nSources + time * 0.3;
                                    var rad = 0.5 + 0.4 * Math.sin(time + i);
                                    var px = rad * Math.cos(angle);
                                    var py = rad * Math.sin(angle);
                                    var pulse = 3 + 2 * Math.sin(time * 2 + i);
                                    viz.drawPoint(px, py, viz.colors.blue + '88', null, pulse);

                                    // Ripple rings
                                    var rippleR = ((time * 30 + i * 15) % 40) + 5;
                                    var scrPx, scrPy;
                                    [scrPx, scrPy] = viz.toScreen(px, py);
                                    ctx.strokeStyle = viz.colors.blue + '22';
                                    ctx.lineWidth = 1;
                                    ctx.beginPath();
                                    ctx.arc(scrPx, scrPy, rippleR, 0, Math.PI * 2);
                                    ctx.stroke();
                                }
                            }

                            // Boundary contribution
                            if (showBoundary) {
                                ctx.strokeStyle = viz.colors.orange;
                                ctx.lineWidth = 3;
                                ctx.beginPath();
                                ctx.arc(cx, cy, R, 0, Math.PI * 2);
                                ctx.stroke();

                                // Animated boundary arrows (normal derivatives)
                                var nArrows = 16;
                                for (var j = 0; j < nArrows; j++) {
                                    var theta = 2 * Math.PI * j / nArrows;
                                    var bx = 1.5 * Math.cos(theta);
                                    var by = 1.5 * Math.sin(theta);
                                    var strength = 0.15 + 0.1 * Math.sin(time + theta * 3);
                                    var nx = Math.cos(theta) * strength;
                                    var ny = Math.sin(theta) * strength;
                                    viz.drawVector(bx, by, bx - nx, by - ny, viz.colors.orange + 'aa', null, 1.5);
                                }
                            }

                            // Domain boundary (always visible)
                            ctx.strokeStyle = viz.colors.white + '66';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.arc(cx, cy, R, 0, Math.PI * 2);
                            ctx.stroke();

                            // Evaluation point
                            var evX = 0.4 * Math.cos(time * 0.5);
                            var evY = 0.3 * Math.sin(time * 0.5);
                            viz.drawPoint(evX, evY, viz.colors.white, 'x', 6);

                            // Labels
                            var label = '';
                            if (showVolume && showBoundary) label = 'u(x) = \u222B G\u00B7f dy - \u222B (\u2202G/\u2202\u03BD)\u00B7g dS';
                            else if (showVolume) label = 'Volume: \u222B G(x,y) f(y) dy';
                            else label = 'Boundary: -\u222B (\u2202G/\u2202\u03BD)(x,y) g(y) dS';
                            viz.screenText(label, viz.width / 2, 20, viz.colors.white, 12);

                            if (showVolume) {
                                viz.screenText('\u25CF Source f(y) in \u03A9', viz.width / 2 - 100, viz.height - 20, viz.colors.blue, 11);
                            }
                            if (showBoundary) {
                                viz.screenText('\u2190 Boundary data g on \u2202\u03A9', viz.width / 2 + 80, viz.height - 20, viz.colors.orange, 11);
                            }
                        }

                        viz.animate(draw);
                        return viz;
                    }
                },
                {
                    id: 'viz-superposition-greens',
                    title: "Superposition of Green's Functions",
                    description: "Click to place point sources in the domain. The solution to Poisson's equation is the superposition of Green's functions centered at each source. Watch how the total potential builds up.",
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 190, scale: 120
                        });

                        var sources = [{x: 0.3, y: 0.2, q: 1}, {x: -0.4, y: -0.1, q: -1}];

                        VizEngine.createButton(controls, 'Add +Source', function() {
                            sources.push({x: Math.random() * 1.2 - 0.6, y: Math.random() * 1.2 - 0.6, q: 1});
                            draw();
                        });
                        VizEngine.createButton(controls, 'Add -Source', function() {
                            sources.push({x: Math.random() * 1.2 - 0.6, y: Math.random() * 1.2 - 0.6, q: -1});
                            draw();
                        });
                        VizEngine.createButton(controls, 'Clear', function() { sources = []; draw(); });

                        function greenDisk(px, py, sx, sy) {
                            var dx = px - sx, dy = py - sy;
                            var dist = Math.sqrt(dx * dx + dy * dy);
                            if (dist < 0.015) dist = 0.015;
                            var sNorm2 = sx * sx + sy * sy;
                            if (sNorm2 < 1e-10) {
                                return -1 / (2 * Math.PI) * Math.log(dist);
                            }
                            var imgX = sx / sNorm2, imgY = sy / sNorm2;
                            var dxI = px - imgX, dyI = py - imgY;
                            var distImg = Math.sqrt(dxI * dxI + dyI * dyI);
                            if (distImg < 0.015) distImg = 0.015;
                            var sNorm = Math.sqrt(sNorm2);
                            return -1 / (2 * Math.PI) * (Math.log(dist) - Math.log(sNorm * distImg));
                        }

                        function draw() {
                            var xRange = [-1.5, 1.5];
                            var yRange = [-1.5, 1.5];

                            viz.drawHeatmap(function(px, py) {
                                if (px * px + py * py > 1.0) return NaN;
                                var val = 0;
                                for (var i = 0; i < sources.length; i++) {
                                    val += sources[i].q * greenDisk(px, py, sources[i].x, sources[i].y);
                                }
                                return val;
                            }, xRange, yRange, 'coolwarm');

                            // Draw boundary
                            var ctx = viz.ctx;
                            var scrCx, scrCy;
                            [scrCx, scrCy] = viz.toScreen(0, 0);
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(scrCx, scrCy, viz.scale, 0, Math.PI * 2);
                            ctx.stroke();

                            // Draw sources
                            for (var j = 0; j < sources.length; j++) {
                                var col = sources[j].q > 0 ? viz.colors.red : viz.colors.blue;
                                var label = sources[j].q > 0 ? '+' : '-';
                                viz.drawPoint(sources[j].x, sources[j].y, col, label, 6);
                            }

                            viz.screenText('Superposition: u = \u03A3 q_i G(x, y_i)', viz.width / 2, 15, viz.colors.white, 13);
                            viz.screenText(sources.length + ' source(s)', viz.width / 2, viz.height - 15, viz.colors.text, 11);
                        }

                        draw();

                        // Click to add source
                        viz.canvas.addEventListener('click', function(e) {
                            var rect = viz.canvas.getBoundingClientRect();
                            var mx = e.clientX - rect.left, my = e.clientY - rect.top;
                            var pos = viz.toMath(mx, my);
                            if (pos[0] * pos[0] + pos[1] * pos[1] < 0.9) {
                                sources.push({x: pos[0], y: pos[1], q: 1});
                                draw();
                            }
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: "Derive the representation formula by applying Green's second identity with \\(v(y) = G(x,y)\\) on the domain \\(\\Omega_\\varepsilon = \\Omega \\setminus B(x,\\varepsilon)\\) and letting \\(\\varepsilon \\to 0\\).",
                    hint: "On \\(\\partial\\Omega\\), \\(G = 0\\). On \\(\\partial B(x,\\varepsilon)\\), use the asymptotics of \\(G \\approx \\Phi\\) near the singularity.",
                    solution: "On \\(\\Omega_\\varepsilon\\), both \\(u\\) and \\(G\\) are smooth, so Green's identity gives \\(\\int_{\\Omega_\\varepsilon}(G\\Delta u - u\\Delta G)\\,dy = \\int_{\\partial\\Omega_\\varepsilon}(G\\frac{\\partial u}{\\partial\\nu} - u\\frac{\\partial G}{\\partial\\nu})\\,dS\\). Since \\(\\Delta G = 0\\) on \\(\\Omega_\\varepsilon\\), the left side is \\(-\\int_{\\Omega_\\varepsilon} G f\\,dy\\). On \\(\\partial\\Omega\\), \\(G=0\\) kills the first boundary term and \\(u=g\\) in the second. On \\(\\partial B(x,\\varepsilon)\\), the \\(G\\frac{\\partial u}{\\partial\\nu}\\) term vanishes as \\(\\varepsilon\\to 0\\) while the \\(u\\frac{\\partial G}{\\partial\\nu}\\) term converges to \\(-u(x)\\). Rearranging gives the formula. \\(\\checkmark\\)"
                },
                {
                    question: "Using the representation formula, show that if \\(u\\) is harmonic in \\(\\Omega\\) and \\(u = 0\\) on \\(\\partial\\Omega\\), then \\(u \\equiv 0\\) in \\(\\Omega\\).",
                    hint: "Set \\(f = 0\\) and \\(g = 0\\) in the representation formula.",
                    solution: "With \\(f = -\\Delta u = 0\\) and \\(g = u|_{\\partial\\Omega} = 0\\), the representation formula gives \\(u(x) = \\int_\\Omega G(x,y) \\cdot 0 \\, dy - \\int_{\\partial\\Omega} \\frac{\\partial G}{\\partial\\nu_y}(x,y) \\cdot 0 \\, dS = 0\\) for all \\(x \\in \\Omega\\). \\(\\checkmark\\)"
                }
            ]
        },

        // ================================================================
        // SECTION 5: Method of Images
        // ================================================================
        {
            id: 'sec-method-images',
            title: 'Method of Images',
            content: `
<h2>The Method of Images</h2>

<div class="env-block intuition">
    <div class="env-title">The Mirror Trick</div>
    <div class="env-body">
        <p>Place a point charge near a grounded conducting plane. The boundary condition (zero potential on the plane) is automatically satisfied if you place an opposite "image charge" on the other side of the plane. The image charge is fictitious (it lies outside the domain), but its contribution cancels the real charge's potential on the boundary. This is the method of images: construct the corrector \\(\\phi^x\\) by placing image singularities outside \\(\\Omega\\).</p>
    </div>
</div>

<h3>Half-Space</h3>

<p>Consider the upper half-space \\(\\mathbb{R}^n_+ = \\{x \\in \\mathbb{R}^n : x_n > 0\\}\\). For a source at \\(x = (x', x_n)\\) with \\(x_n > 0\\), define the <strong>reflected point</strong> \\(\\bar{x} = (x', -x_n)\\).</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.5 (Green's Function for the Half-Space)</div>
    <div class="env-body">
        <p>The Green's function for \\(\\mathbb{R}^n_+\\) is</p>
        \\[
        G(x, y) = \\Phi(y - x) - \\Phi(y - \\bar{x}),
        \\]
        <p>where \\(\\bar{x}\\) is the reflection of \\(x\\) across \\(\\partial\\mathbb{R}^n_+\\).</p>
    </div>
</div>

<p><strong>Why it works:</strong> \\(\\Phi(y - \\bar{x})\\) is harmonic in \\(y \\in \\mathbb{R}^n_+\\) (the singularity at \\(\\bar{x}\\) is outside the domain). When \\(y \\in \\partial\\mathbb{R}^n_+\\) (i.e., \\(y_n = 0\\)), we have \\(|y - x| = |y - \\bar{x}|\\), so \\(G = 0\\).</p>

<h3>Ball / Disk</h3>

<p>For the unit ball \\(B(0, 1)\\) in \\(\\mathbb{R}^n\\), the image of a source at \\(x \\in B\\) is the <strong>Kelvin transform</strong> (inversion in the sphere):</p>

\\[
x^* = \\frac{x}{|x|^2}.
\\]

<p>The image point \\(x^*\\) lies outside the ball (since \\(|x| < 1\\) implies \\(|x^*| > 1\\)).</p>

<div class="env-block theorem">
    <div name="env-title">Theorem 12.6 (Green's Function for the Ball)</div>
    <div class="env-body">
        <p>For the ball \\(B(0, R)\\) in \\(\\mathbb{R}^n\\), the Green's function is:</p>
        <ul>
            <li><strong>\\(n = 2\\)</strong>: \\(G(x, y) = \\Phi(y - x) - \\Phi\\left(|x|(y - x^*)\\right) = -\\frac{1}{2\\pi}\\left[\\log|y-x| - \\log\\left(\\frac{|x|}{R}|y - x^*|\\right)\\right]\\)</li>
            <li><strong>\\(n = 3\\)</strong>: \\(G(x, y) = \\frac{1}{4\\pi}\\left[\\frac{1}{|y - x|} - \\frac{R}{|x|\\,|y - x^*|}\\right]\\)</li>
        </ul>
        <p>where \\(x^* = R^2 x / |x|^2\\) is the image of \\(x\\) under inversion in \\(\\partial B(0,R)\\).</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Verification for \\(n = 2\\), \\(R = 1\\)</div>
    <div class="env-body">
        <p>We need to check \\(G(x,y) = 0\\) when \\(|y| = 1\\). For \\(|y| = 1\\):</p>
        \\[
        |y - x^*|^2 = |y|^2 - 2y \\cdot x^* + |x^*|^2 = 1 - \\frac{2y \\cdot x}{|x|^2} + \\frac{1}{|x|^2}.
        \\]
        <p>Meanwhile, \\(|y - x|^2 = 1 - 2y \\cdot x + |x|^2\\). So</p>
        \\[
        |x|^2 |y - x^*|^2 = |x|^2 - 2y \\cdot x + 1 = |y - x|^2.
        \\]
        <p>Hence \\(|x| \\cdot |y - x^*| = |y - x|\\) on the boundary, and \\(G(x,y) = 0\\). \\(\\checkmark\\)</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="viz-placeholder" data-viz="viz-method-of-images"></div>
<div class="viz-placeholder" data-viz="viz-image-charges-gallery"></div>
`,
            visualizations: [
                {
                    id: 'viz-method-of-images',
                    title: 'Method of Images: Half-Plane',
                    description: 'A source charge in the upper half-plane and its mirror image below. The equipotential lines show that the potential vanishes on the x-axis (the boundary). Drag the source to see how the image follows.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 280, originY: 200, scale: 60
                        });

                        var srcDrag = viz.addDraggable('src', 1, 2, viz.colors.red, 8, function(x, y) {
                            if (y < 0.2) srcDrag.y = 0.2;
                        });

                        function draw(t) {
                            var sx = srcDrag.x, sy = srcDrag.y;
                            if (sy < 0.2) { sy = 0.2; srcDrag.y = 0.2; }

                            var xRange = [-viz.originX / viz.scale, (viz.width - viz.originX) / viz.scale];
                            var yRange = [-(viz.height - viz.originY) / viz.scale, viz.originY / viz.scale];

                            // Green's function for half-plane: G = -1/(2pi) [log|y-x| - log|y-xbar|]
                            viz.drawHeatmap(function(px, py) {
                                var dx1 = px - sx, dy1 = py - sy;
                                var r1 = Math.sqrt(dx1 * dx1 + dy1 * dy1);
                                if (r1 < 0.05) r1 = 0.05;
                                var dx2 = px - sx, dy2 = py + sy;
                                var r2 = Math.sqrt(dx2 * dx2 + dy2 * dy2);
                                if (r2 < 0.05) r2 = 0.05;
                                return -1 / (2 * Math.PI) * (Math.log(r1) - Math.log(r2));
                            }, xRange, yRange, 'coolwarm');

                            var ctx = viz.ctx;

                            // Draw boundary (x-axis)
                            var bndY;
                            [, bndY] = viz.toScreen(0, 0);
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(0, bndY);
                            ctx.lineTo(viz.width, bndY);
                            ctx.stroke();

                            // Draw equipotential contours
                            ctx.strokeStyle = '#ffffff22';
                            ctx.lineWidth = 0.8;
                            var nPts = 200;
                            var levels = [-0.3, -0.2, -0.1, -0.05, 0.05, 0.1, 0.2, 0.3];
                            // skip contours for performance (they're shown via heatmap)

                            // Image charge
                            viz.drawPoint(sx, -sy, viz.colors.blue, 'image (-)', 7);

                            // Dashed line connecting source and image
                            viz.drawSegment(sx, sy, sx, -sy, viz.colors.yellow + '66', 1, true);

                            // Source
                            viz.drawDraggables();

                            // Labels
                            viz.screenText('Method of Images: Half-Plane', viz.width / 2, 15, viz.colors.white, 13);
                            viz.screenText('source (+)', viz.width - 80, 40, viz.colors.red, 11);
                            viz.screenText('image (-)', viz.width - 80, 56, viz.colors.blue, 11);
                            viz.screenText('G = 0 on boundary', viz.width / 2, bndY + 16, viz.colors.text, 11);

                            viz.screenText('\u03A9 (domain)', 50, bndY - 40, viz.colors.white + '88', 11);
                            viz.screenText('outside', 50, bndY + 40, viz.colors.text + '88', 11);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                },
                {
                    id: 'viz-image-charges-gallery',
                    title: 'Image Charge Gallery',
                    description: 'Compare the image systems for different geometries: half-plane (reflection), disk (Kelvin inversion), and sphere. Select a geometry to see the source, image, and boundary.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 280, originY: 190, scale: 80
                        });

                        var geom = 'half-plane';

                        VizEngine.createButton(controls, 'Half-Plane', function() { geom = 'half-plane'; draw(); });
                        VizEngine.createButton(controls, 'Disk', function() { geom = 'disk'; draw(); });
                        VizEngine.createButton(controls, 'Sphere (cross-section)', function() { geom = 'sphere'; draw(); });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            if (geom === 'half-plane') {
                                // Boundary: x-axis
                                var bndY;
                                [, bndY] = viz.toScreen(0, 0);
                                ctx.strokeStyle = viz.colors.white;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(0, bndY);
                                ctx.lineTo(viz.width, bndY);
                                ctx.stroke();

                                // Shade upper half
                                ctx.fillStyle = viz.colors.blue + '11';
                                ctx.fillRect(0, 0, viz.width, bndY);

                                // Source and image
                                var sx = 0.5, sy = 1.5;
                                viz.drawPoint(sx, sy, viz.colors.red, 'x (source, +q)', 7);
                                viz.drawPoint(sx, -sy, viz.colors.blue, 'x\u0304 (image, -q)', 7);
                                viz.drawSegment(sx, sy, sx, -sy, viz.colors.yellow + '66', 1, true);

                                viz.screenText('Half-Plane: x\u0304 = (x\', -x_n)', viz.width / 2, 20, viz.colors.white, 13);
                                viz.screenText('Reflection across boundary', viz.width / 2, viz.height - 20, viz.colors.text, 11);

                            } else if (geom === 'disk') {
                                // Unit circle
                                viz.drawCircle(0, 0, 1, null, viz.colors.white, 2);
                                ctx.fillStyle = viz.colors.blue + '11';
                                var scrCx, scrCy;
                                [scrCx, scrCy] = viz.toScreen(0, 0);
                                ctx.beginPath();
                                ctx.arc(scrCx, scrCy, viz.scale, 0, Math.PI * 2);
                                ctx.fill();

                                var sx = 0.4, sy = 0.3;
                                var sNorm2 = sx * sx + sy * sy;
                                var imgX = sx / sNorm2, imgY = sy / sNorm2;

                                viz.drawPoint(sx, sy, viz.colors.red, 'x (source)', 7);
                                viz.drawPoint(imgX, imgY, viz.colors.blue, 'x* (image)', 7);
                                viz.drawPoint(0, 0, viz.colors.text, 'O', 3);
                                viz.drawSegment(0, 0, imgX, imgY, viz.colors.yellow + '66', 1, true);

                                viz.screenText('Disk: x* = x/|x|\u00B2 (Kelvin inversion)', viz.width / 2, 20, viz.colors.white, 13);
                                viz.screenText('|x|\u00B7|x*| = 1', viz.width / 2, viz.height - 20, viz.colors.text, 11);

                            } else {
                                // Sphere cross-section (same as disk but labeled differently)
                                viz.drawCircle(0, 0, 1, null, viz.colors.white, 2);
                                ctx.fillStyle = viz.colors.blue + '11';
                                var scrCx2, scrCy2;
                                [scrCx2, scrCy2] = viz.toScreen(0, 0);
                                ctx.beginPath();
                                ctx.arc(scrCx2, scrCy2, viz.scale, 0, Math.PI * 2);
                                ctx.fill();

                                var sx2 = 0.5, sy2 = 0.0;
                                var sNorm22 = sx2 * sx2 + sy2 * sy2;
                                var imgX2 = sx2 / sNorm22;

                                viz.drawPoint(sx2, 0, viz.colors.red, 'x', 7);
                                viz.drawPoint(imgX2, 0, viz.colors.blue, 'x*', 7);
                                viz.drawPoint(0, 0, viz.colors.text, 'O', 3);
                                viz.drawSegment(0, 0, imgX2, 0, viz.colors.yellow + '66', 1, true);

                                // Show the image charge is scaled by R/|x|
                                viz.screenText('Sphere: x* = R\u00B2x/|x|\u00B2, charge scaled by R/|x|', viz.width / 2, 20, viz.colors.white, 12);
                                viz.screenText('Cross-section view (n=3: image charge = -R/(|x|\u00B74\u03C0))', viz.width / 2, viz.height - 20, viz.colors.text, 10);
                            }
                        }

                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: "For the upper half-plane \\(\\mathbb{R}^2_+ = \\{(x_1, x_2) : x_2 > 0\\}\\), compute the Poisson kernel \\(K(x, y) = -\\frac{\\partial G}{\\partial \\nu_y}(x, y)\\) for \\(y \\in \\partial\\mathbb{R}^2_+\\) (i.e., \\(y_2 = 0\\)).",
                    hint: "\\(G(x,y) = -\\frac{1}{2\\pi}[\\log|y - x| - \\log|y - \\bar{x}|]\\). The outward normal on the boundary points in the \\(-y_2\\) direction (into the lower half-plane). Compute \\(\\frac{\\partial G}{\\partial y_2}\\) and set \\(y_2 = 0\\).",
                    solution: "With \\(x = (x_1, x_2)\\), \\(\\bar{x} = (x_1, -x_2)\\), and \\(y = (y_1, 0)\\): \\(\\frac{\\partial}{\\partial y_2} \\log|y - x| = \\frac{-(y_2 - x_2)}{|y-x|^2}\\Big|_{y_2=0} = \\frac{x_2}{(y_1-x_1)^2 + x_2^2}\\). Similarly for \\(\\bar{x}\\): \\(\\frac{x_2}{(y_1-x_1)^2 + x_2^2} + \\frac{x_2}{(y_1-x_1)^2 + x_2^2}\\). After combining (and noting \\(\\nu = -e_2\\)): \\(K(x,y) = \\frac{1}{\\pi} \\frac{x_2}{(y_1 - x_1)^2 + x_2^2}\\), which is the Poisson kernel for the half-plane."
                },
                {
                    question: "Why does the method of images fail for an arbitrary domain \\(\\Omega\\)? What geometric property must \\(\\Omega\\) have for images to work?",
                    hint: "The image point must lie outside \\(\\Omega\\), and the image singularity must exactly cancel the boundary values of \\(\\Phi\\). This requires a symmetry that maps interior to exterior.",
                    solution: "The method requires a conformal or isometric map that (1) sends interior points to exterior points, (2) fixes the boundary, and (3) preserves the Laplacian (or at least produces a known kernel). Only domains with sufficient symmetry (half-spaces, balls, wedges, strips, and their images under conformal maps in 2D) admit such maps. For a general domain, there is no finite image system, and one must solve the corrector problem numerically."
                }
            ]
        },

        // ================================================================
        // SECTION 6: Poisson's Formula
        // ================================================================
        {
            id: 'sec-poisson-formula',
            title: "Poisson's Formula",
            content: `
<h2>Poisson's Integral Formula</h2>

<div class="env-block intuition">
    <div class="env-title">The Crown Jewel</div>
    <div class="env-body">
        <p>For the ball, we can write down the Green's function explicitly (by the method of images), and then differentiate it to get the Poisson kernel. The result is a beautiful closed-form integral formula that expresses the value of a harmonic function at any interior point in terms of a weighted average of its boundary values.</p>
    </div>
</div>

<h3>Poisson Kernel for the Ball</h3>

<p>Taking the normal derivative of the Green's function for \\(B(0, R)\\) at a boundary point \\(y \\in \\partial B(0,R)\\), one obtains:</p>

<div class="env-block definition">
    <div class="env-title">Definition 12.3 (Poisson Kernel)</div>
    <div class="env-body">
        <p>The <strong>Poisson kernel</strong> for the ball \\(B(0, R)\\) in \\(\\mathbb{R}^n\\) is</p>
        \\[
        K(x, y) = \\frac{R^2 - |x|^2}{n \\omega_n R \\, |x - y|^n}, \\quad x \\in B(0,R), \\; y \\in \\partial B(0,R).
        \\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.7 (Poisson's Integral Formula)</div>
    <div class="env-body">
        <p>If \\(u\\) is harmonic in \\(B(0, R)\\) and continuous on \\(\\overline{B(0, R)}\\) with \\(u = g\\) on \\(\\partial B\\), then for any \\(x \\in B(0, R)\\),</p>
        \\[
        u(x) = \\frac{R^2 - |x|^2}{n\\omega_n R} \\int_{\\partial B(0,R)} \\frac{g(y)}{|x - y|^n} \\, dS(y).
        \\]
    </div>
</div>

<h3>The 2D Case: Disk of Radius \\(R\\)</h3>

<p>In \\(\\mathbb{R}^2\\), with \\(x = r(\\cos\\alpha, \\sin\\alpha)\\) and \\(y = R(\\cos\\theta, \\sin\\theta)\\), the Poisson formula becomes</p>

\\[
u(r, \\alpha) = \\frac{1}{2\\pi} \\int_0^{2\\pi} \\frac{R^2 - r^2}{R^2 - 2Rr\\cos(\\theta - \\alpha) + r^2} \\, g(\\theta) \\, d\\theta.
\\]

<p>This is the <strong>Poisson integral formula for the disk</strong>.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 12.8 (Properties of the Poisson Kernel)</div>
    <div class="env-body">
        <p>The Poisson kernel \\(K(x, y)\\) satisfies:</p>
        <ol>
            <li>\\(K(x, y) > 0\\) for all \\(x \\in B, y \\in \\partial B\\).</li>
            <li>\\(\\int_{\\partial B} K(x, y) \\, dS(y) = 1\\) for all \\(x \\in B\\).</li>
            <li>For \\(x \\to x_0 \\in \\partial B\\), \\(K(x, y) \\to 0\\) uniformly for \\(y\\) bounded away from \\(x_0\\), and \\(K(x, y) \\to \\delta_{x_0}(y)\\) in the distributional sense.</li>
        </ol>
    </div>
</div>

<p>Property (2) says \\(K\\) defines a probability distribution on the boundary: the value at an interior point is a <em>weighted average</em> of boundary values, with weights given by the Poisson kernel. At the center (\\(x = 0\\)), the kernel is constant, recovering the <strong>mean value property</strong>:</p>

\\[
u(0) = \\frac{1}{|\\partial B|} \\int_{\\partial B} g(y) \\, dS(y).
\\]

<div class="viz-placeholder" data-viz="viz-poisson-kernel-2d"></div>
`,
            visualizations: [
                {
                    id: 'viz-poisson-kernel-2d',
                    title: 'Poisson Kernel on the Disk',
                    description: 'The Poisson kernel K(x, y) as a function of the boundary angle theta, for a draggable interior point x. When x is at the center, K is flat (mean value property). As x approaches the boundary, K concentrates near the closest boundary point.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 160, originY: 200, scale: 100
                        });

                        // Draggable point in right panel coordinates
                        var ptR = 0.3, ptAngle = 0;
                        var srcDrag = viz.addDraggable('pt', 0.3, 0, viz.colors.teal, 8, function(x, y) {
                            var r = Math.sqrt(x * x + y * y);
                            if (r > 0.9) { srcDrag.x = x * 0.9 / r; srcDrag.y = y * 0.9 / r; }
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;
                            var px = srcDrag.x, py = srcDrag.y;
                            var pr = Math.sqrt(px * px + py * py);
                            if (pr > 0.9) { pr = 0.9; px = srcDrag.x = px * 0.9 / pr; py = srcDrag.y = py * 0.9 / pr; pr = 0.9; }
                            var pAngle = Math.atan2(py, px);
                            var R = 1;

                            // LEFT: Draw the disk with the point
                            var diskCx, diskCy;
                            [diskCx, diskCy] = viz.toScreen(0, 0);

                            // Unit circle
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(diskCx, diskCy, viz.scale, 0, Math.PI * 2);
                            ctx.stroke();

                            // Color the boundary by Poisson kernel value
                            var nSeg = 200;
                            for (var i = 0; i < nSeg; i++) {
                                var theta1 = 2 * Math.PI * i / nSeg;
                                var theta2 = 2 * Math.PI * (i + 1) / nSeg;
                                var thetaMid = (theta1 + theta2) / 2;

                                // Poisson kernel value
                                var denom = R * R - 2 * R * pr * Math.cos(thetaMid - pAngle) + pr * pr;
                                var K = (R * R - pr * pr) / (2 * Math.PI * denom);
                                var intensity = Math.min(1, K * 2 * Math.PI); // normalized

                                var bx1 = R * Math.cos(theta1), by1 = R * Math.sin(theta1);
                                var bx2 = R * Math.cos(theta2), by2 = R * Math.sin(theta2);
                                var scrBx1, scrBy1, scrBx2, scrBy2;
                                [scrBx1, scrBy1] = viz.toScreen(bx1, by1);
                                [scrBx2, scrBy2] = viz.toScreen(bx2, by2);

                                var hue = Math.round(200 - intensity * 200);
                                ctx.strokeStyle = 'hsl(' + hue + ', 80%, ' + (30 + intensity * 40) + '%)';
                                ctx.lineWidth = 4;
                                ctx.beginPath();
                                ctx.moveTo(scrBx1, scrBy1);
                                ctx.lineTo(scrBx2, scrBy2);
                                ctx.stroke();
                            }

                            viz.drawDraggables();
                            viz.screenText('Disk', diskCx, diskCy - viz.scale - 15, viz.colors.text, 11);

                            // RIGHT: Plot Poisson kernel as function of theta
                            var plotLeft = 330, plotRight = 540, plotTop = 50, plotBottom = 350;
                            var plotW = plotRight - plotLeft, plotH = plotBottom - plotTop;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotBottom);
                            ctx.lineTo(plotRight, plotBottom);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotBottom);
                            ctx.lineTo(plotLeft, plotTop);
                            ctx.stroke();

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('0', plotLeft, plotBottom + 14);
                            ctx.fillText('\u03C0', (plotLeft + plotRight) / 2, plotBottom + 14);
                            ctx.fillText('2\u03C0', plotRight, plotBottom + 14);
                            ctx.textAlign = 'left';
                            ctx.fillText('K(x, \u03B8)', plotLeft + 5, plotTop - 5);

                            // Compute max for scaling
                            var maxK = 0;
                            var nPlot = 300;
                            for (var j = 0; j <= nPlot; j++) {
                                var theta = 2 * Math.PI * j / nPlot;
                                var denom2 = R * R - 2 * R * pr * Math.cos(theta - pAngle) + pr * pr;
                                var Kval = (R * R - pr * pr) / (2 * Math.PI * denom2);
                                if (Kval > maxK) maxK = Kval;
                            }
                            if (maxK < 0.2) maxK = 0.2;

                            // Plot the kernel
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var k = 0; k <= nPlot; k++) {
                                var theta3 = 2 * Math.PI * k / nPlot;
                                var denom3 = R * R - 2 * R * pr * Math.cos(theta3 - pAngle) + pr * pr;
                                var Kval2 = (R * R - pr * pr) / (2 * Math.PI * denom3);
                                var plotX = plotLeft + (theta3 / (2 * Math.PI)) * plotW;
                                var plotY = plotBottom - (Kval2 / maxK) * plotH * 0.9;
                                if (k === 0) ctx.moveTo(plotX, plotY);
                                else ctx.lineTo(plotX, plotY);
                            }
                            ctx.stroke();

                            // Uniform line at 1/(2pi) for reference
                            var uniformY = plotBottom - (1 / (2 * Math.PI) / maxK) * plotH * 0.9;
                            ctx.strokeStyle = viz.colors.orange + '66';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, uniformY);
                            ctx.lineTo(plotRight, uniformY);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            ctx.fillStyle = viz.colors.orange;
                            ctx.font = '9px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.fillText('1/(2\u03C0)', plotLeft - 4, uniformY + 3);

                            viz.screenText('|x| = ' + pr.toFixed(2), viz.width / 2 + 120, 25, viz.colors.white, 12);
                            viz.screenText('Poisson Kernel K(x, \u03B8)', viz.width / 2 + 120, 15, viz.colors.teal, 11);
                        }

                        viz.animate(function() { draw(); });
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: "Verify that the Poisson kernel for the disk integrates to 1: show that \\(\\frac{1}{2\\pi} \\int_0^{2\\pi} \\frac{R^2 - r^2}{R^2 - 2Rr\\cos\\theta + r^2} \\, d\\theta = 1\\) for \\(0 \\leq r < R\\).",
                    hint: "Use the constant function \\(g \\equiv 1\\) in the Poisson integral formula. What harmonic function has boundary values identically 1?",
                    solution: "The function \\(u \\equiv 1\\) is harmonic and equals 1 on \\(\\partial B\\). The Poisson formula gives \\(1 = u(x) = \\frac{1}{2\\pi} \\int_0^{2\\pi} \\frac{R^2 - r^2}{R^2 - 2Rr\\cos\\theta + r^2} \\cdot 1 \\, d\\theta\\). Hence the integral equals 1. \\(\\checkmark\\)"
                },
                {
                    question: "Using Poisson's formula, solve the Dirichlet problem on the unit disk with boundary data \\(g(\\theta) = \\cos\\theta\\). Express the solution in Cartesian coordinates.",
                    hint: "\\(\\cos\\theta = x_1\\) on the unit circle. What harmonic function equals \\(x_1\\) on \\(|x| = 1\\)?",
                    solution: "The function \\(u(x_1, x_2) = x_1\\) is harmonic (\\(\\Delta x_1 = 0\\)) and \\(u = \\cos\\theta\\) on \\(\\partial B\\). By uniqueness, this is the answer: \\(u(r,\\theta) = r\\cos\\theta\\), or \\(u(x_1, x_2) = x_1\\). Alternatively, evaluate the Poisson integral directly using the identity \\(\\frac{1}{2\\pi}\\int_0^{2\\pi} \\frac{(1-r^2)\\cos\\phi}{1 - 2r\\cos\\phi + r^2}d\\phi = r\\cos 0 = r\\) (by the Fourier series of the Poisson kernel)."
                },
                {
                    question: "Show that Poisson's formula recovers the mean value property when \\(x = 0\\) (the center of the ball).",
                    hint: "Set \\(|x| = 0\\) in the Poisson kernel.",
                    solution: "When \\(x = 0\\), \\(|x - y| = |y| = R\\) for \\(y \\in \\partial B(0,R)\\). So \\(K(0,y) = \\frac{R^2}{n\\omega_n R \\cdot R^n} = \\frac{1}{n\\omega_n R^{n-1}} = \\frac{1}{|\\partial B|}\\). Thus \\(u(0) = \\frac{1}{|\\partial B|} \\int_{\\partial B} g \\, dS\\), which is the mean value property. \\(\\checkmark\\)"
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to Next Chapter
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Looking Ahead',
            content: `
<h2>From Green's Functions to Higher Dimensions</h2>

<div class="env-block intuition">
    <div class="env-title">What We Have Achieved</div>
    <div class="env-body">
        <p>Green's functions complete our toolkit for Laplace's and Poisson's equations on domains with boundary. We can now solve \\(-\\Delta u = f\\) with Dirichlet boundary conditions whenever we can construct the Green's function, either explicitly (for symmetric domains) or numerically (in general).</p>
    </div>
</div>

<h3>Summary of Key Results</h3>

<ul>
    <li>The <strong>fundamental solution</strong> \\(\\Phi\\) inverts \\(-\\Delta\\) in free space via convolution.</li>
    <li>The <strong>Green's function</strong> \\(G = \\Phi - \\phi^x\\) adds a harmonic corrector to enforce zero boundary conditions.</li>
    <li>The <strong>representation formula</strong> expresses the solution as a volume integral (from \\(f\\)) plus a boundary integral (from \\(g\\)).</li>
    <li>The <strong>method of images</strong> constructs \\(G\\) explicitly for half-spaces and balls.</li>
    <li>The <strong>Poisson integral formula</strong> is the explicit solution on balls, giving a weighted average of boundary values.</li>
</ul>

<h3>The Bigger Picture</h3>

<p>Green's functions are not limited to the Laplacian. The same philosophy applies to any linear PDE: find the response to a point source, then superpose. We have already seen versions of this idea:</p>

<ul>
    <li><strong>Heat equation</strong>: The heat kernel \\(\\Phi(x,t) = (4\\pi t)^{-n/2} e^{-|x|^2/(4t)}\\) is the fundamental solution of \\(u_t - \\Delta u = 0\\).</li>
    <li><strong>Wave equation</strong>: d'Alembert's formula and Kirchhoff's formula are representation formulas built from fundamental solutions.</li>
</ul>

<h3>What Comes Next</h3>

<p>In <strong>Chapter 13: Separation of Variables in 2D and 3D</strong>, we turn to the systematic method of expanding solutions in eigenfunctions. On rectangles, the eigenfunctions are products of sines and cosines. On disks and spheres, they are Bessel functions and spherical harmonics. Separation of variables provides an alternative to Green's functions: instead of integral representations, we get series representations.</p>

<p>These two approaches are deeply connected. The Green's function can be expanded as a series of eigenfunctions (the <strong>eigenfunction expansion of the Green's function</strong>), and this expansion converges to the integral formula. Understanding both perspectives is essential for the modern theory of PDEs.</p>

<div class="env-block remark">
    <div class="env-title">Connection to Functional Analysis</div>
    <div class="env-body">
        <p>In the language of functional analysis, the Green's function is the integral kernel of the operator \\((-\\Delta)^{-1}\\) (with appropriate boundary conditions). The symmetry \\(G(x,y) = G(y,x)\\) reflects the self-adjointness of \\(-\\Delta\\). The eigenfunction expansion of \\(G\\) is the spectral decomposition of this inverse operator. These ideas will be developed further when we study Sturm-Liouville theory (Chapter 14) and Sobolev spaces (Chapter 17).</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: "The Green's function \\(G(x,y)\\) for a domain \\(\\Omega\\) can be expanded in terms of the Dirichlet eigenfunctions \\(\\{\\phi_k\\}\\) of \\(-\\Delta\\) on \\(\\Omega\\): \\(G(x,y) = \\sum_{k=1}^\\infty \\frac{\\phi_k(x)\\phi_k(y)}{\\lambda_k}\\). Verify that this formally satisfies \\(-\\Delta_y G(x,y) = \\delta(y-x)\\) using the completeness relation \\(\\sum_k \\phi_k(x)\\phi_k(y) = \\delta(x-y)\\).",
                    hint: "Apply \\(-\\Delta_y\\) term by term, using \\(-\\Delta \\phi_k = \\lambda_k \\phi_k\\).",
                    solution: "Applying \\(-\\Delta_y\\) term by term: \\(-\\Delta_y G = \\sum_{k=1}^\\infty \\frac{\\phi_k(x)(-\\Delta_y \\phi_k(y))}{\\lambda_k} = \\sum_{k=1}^\\infty \\frac{\\phi_k(x) \\lambda_k \\phi_k(y)}{\\lambda_k} = \\sum_{k=1}^\\infty \\phi_k(x)\\phi_k(y) = \\delta(x-y)\\). The last step uses the completeness relation (Parseval's identity for the eigenbasis). \\(\\checkmark\\)"
                },
                {
                    question: "Consider the 1D analogue: find the Green's function for \\(-u'' = f\\) on \\((0, L)\\) with \\(u(0) = u(L) = 0\\). Show that \\(G(x,y) = \\frac{1}{L}\\min(x,y)(L - \\max(x,y))\\).",
                    hint: "For fixed \\(x\\), the Green's function \\(G(x, \\cdot)\\) is piecewise linear (since \\(-G'' = 0\\) except at \\(y = x\\)), vanishes at \\(y = 0\\) and \\(y = L\\), and has a jump in derivative at \\(y = x\\).",
                    solution: "For \\(y < x\\): \\(G\\) is linear with \\(G(x,0) = 0\\), so \\(G = Ay\\). For \\(y > x\\): \\(G\\) is linear with \\(G(x,L) = 0\\), so \\(G = B(L-y)\\). Continuity at \\(y = x\\): \\(Ax = B(L-x)\\). Jump condition (integrating \\(-G'' = \\delta_{x}\\)): \\(G'(x^-) - G'(x^+) = -1\\), so \\(A + B = 1\\). Solving: \\(A = (L-x)/L\\), \\(B = x/L\\). For \\(y < x\\): \\(G = \\frac{(L-x)y}{L}\\). For \\(y > x\\): \\(G = \\frac{x(L-y)}{L}\\). Combined: \\(G(x,y) = \\frac{1}{L}\\min(x,y)(L-\\max(x,y))\\). \\(\\checkmark\\)"
                }
            ]
        }
    ]
});
