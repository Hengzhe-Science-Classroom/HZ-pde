window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch14',
    number: 14,
    title: 'Sturm-Liouville Theory',
    subtitle: 'The spectral theory behind separation of variables',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>Why Sturm-Liouville Theory?</h2>

<div class="env-block intuition">
    <div class="env-title">The Recurring Pattern</div>
    <div class="env-body">
        <p>Throughout this course, separation of variables has produced ODEs of the form</p>
        \\[X''(x) + \\lambda X(x) = 0, \\qquad X(0) = 0, \\quad X(L) = 0.\\]
        <p>The solutions \\(X_n(x) = \\sin(n\\pi x/L)\\) with \\(\\lambda_n = (n\\pi/L)^2\\) form an orthogonal set, and we expand initial data in terms of them. But what about problems on non-uniform media, or in spherical and cylindrical coordinates? There, separation produces equations like Legendre's, Bessel's, and Hermite's, each with its own weight function and domain. Sturm-Liouville theory is the unifying framework that explains why all these equations produce orthogonal eigenfunctions and complete expansions.</p>
    </div>
</div>

<p>When we solved the heat equation \\(u_t = u_{xx}\\) on \\([0,L]\\), the spatial ODE was simple: constant coefficients with Dirichlet boundary conditions. But physical reality is rarely that tidy. Consider heat conduction in a rod whose thermal conductivity \\(p(x)\\) varies with position, with a heat sink proportional to \\(q(x)u\\), and material density \\(w(x)\\):</p>

\\[
w(x)\\,u_t = \\frac{d}{dx}\\!\\left[p(x)\\,\\frac{du}{dx}\\right] - q(x)\\,u.
\\]

<p>Separating \\(u(x,t) = X(x)T(t)\\), we obtain</p>

\\[
-\\frac{d}{dx}\\!\\left[p(x)\\,X'(x)\\right] + q(x)\\,X(x) = \\lambda\\,w(x)\\,X(x),
\\]

<p>where \\(\\lambda\\) is the separation constant. This is the <strong>Sturm-Liouville equation</strong>.</p>

<p>The remarkable discovery of Sturm and Liouville (1836-1837) is that this equation, under mild conditions on \\(p, q, w\\), always produces:</p>
<ol>
    <li>A countable sequence of real eigenvalues \\(\\lambda_1 < \\lambda_2 < \\lambda_3 < \\cdots \\to \\infty\\).</li>
    <li>Corresponding eigenfunctions \\(\\{\\phi_n\\}\\) that are orthogonal with respect to the weight \\(w\\).</li>
    <li>A <strong>completeness</strong> result: any reasonable function can be expanded in these eigenfunctions.</li>
</ol>

<p>Fourier series, Legendre expansions, Bessel-Fourier series, and Hermite expansions are all special cases.</p>

<h3>A Guiding Analogy: Matrices</h3>

<p>In linear algebra, a real symmetric matrix \\(A\\) has real eigenvalues and orthogonal eigenvectors. The Sturm-Liouville operator</p>

\\[
\\mathcal{L}[u] = -\\frac{d}{dx}\\!\\left[p(x)\\,u'(x)\\right] + q(x)\\,u(x)
\\]

<p>is the infinite-dimensional analogue of a real symmetric matrix. The boundary conditions play the role of constraining the domain. Self-adjointness of \\(\\mathcal{L}\\) guarantees real eigenvalues and orthogonal eigenfunctions, just as symmetry of \\(A\\) guarantees real eigenvalues and orthogonal eigenvectors.</p>
`,
            visualizations: [],
            exercises: []
        },

        // ================================================================
        // SECTION 2: The Sturm-Liouville Problem
        // ================================================================
        {
            id: 'sec-problem',
            title: 'The Sturm-Liouville Problem',
            content: `
<h2>The Sturm-Liouville Problem</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Regular Sturm-Liouville Problem)</div>
    <div class="env-body">
        <p>The <strong>regular Sturm-Liouville problem</strong> on \\([a,b]\\) consists of the differential equation</p>
        \\[
        -\\frac{d}{dx}\\!\\left[p(x)\\,u'(x)\\right] + q(x)\\,u(x) = \\lambda\\,w(x)\\,u(x), \\qquad a < x < b,
        \\]
        <p>together with separated boundary conditions</p>
        \\[
        \\alpha_1 u(a) + \\alpha_2 u'(a) = 0, \\qquad \\beta_1 u(b) + \\beta_2 u'(b) = 0,
        \\]
        <p>where \\(\\alpha_1, \\alpha_2\\) are not both zero, and \\(\\beta_1, \\beta_2\\) are not both zero.</p>
    </div>
</div>

<p>The regularity assumptions are:</p>
<ul>
    <li>\\(p(x) > 0\\) and \\(p \\in C^1[a,b]\\) (continuously differentiable and strictly positive).</li>
    <li>\\(q(x)\\) is continuous on \\([a,b]\\).</li>
    <li>\\(w(x) > 0\\) and continuous on \\([a,b]\\) (the <strong>weight function</strong>).</li>
</ul>

<p>The unknown is the pair \\((\\lambda, u)\\): a value \\(\\lambda\\) (the <strong>eigenvalue</strong>) and a nontrivial function \\(u \\not\\equiv 0\\) (the <strong>eigenfunction</strong>) satisfying both the ODE and the boundary conditions.</p>

<h3>Standard Form</h3>

<p>Any second-order linear ODE</p>
\\[
a_2(x)\\,y'' + a_1(x)\\,y' + a_0(x)\\,y = -\\lambda\\,r(x)\\,y
\\]
<p>can be written in Sturm-Liouville form by multiplying through by the integrating factor</p>
\\[
\\mu(x) = \\frac{1}{a_2(x)} \\exp\\!\\left(\\int \\frac{a_1(x)}{a_2(x)}\\,dx\\right).
\\]
<p>Setting \\(p(x) = \\mu(x)\\,a_2(x) = \\exp\\!\\left(\\int a_1/a_2\\,dx\\right)\\), \\(q(x) = -\\mu(x)\\,a_0(x)\\), and \\(w(x) = \\mu(x)\\,r(x)\\), we obtain the self-adjoint form.</p>

<div class="env-block example">
    <div class="env-title">Example: Airy-Type Equation</div>
    <div class="env-body">
        <p>Consider \\(y'' + xy = -\\lambda y\\) on \\([0,1]\\) with \\(y(0) = y(1) = 0\\). Here \\(a_2 = 1, a_1 = 0, a_0 = x, r = 1\\). The integrating factor is \\(\\mu = 1\\), so \\(p(x) = 1, q(x) = -x, w(x) = 1\\). The SL form is</p>
        \\[-u'' - xu = \\lambda u,\\]
        <p>or equivalently \\(-u'' = (\\lambda + x)u\\). This is already in standard form with \\(q(x) = -x\\).</p>
    </div>
</div>

<h3>Boundary Conditions</h3>

<p>The most common boundary conditions are:</p>
<ul>
    <li><strong>Dirichlet:</strong> \\(u(a) = 0\\), \\(u(b) = 0\\). (Fixed endpoints.)</li>
    <li><strong>Neumann:</strong> \\(u'(a) = 0\\), \\(u'(b) = 0\\). (Insulated endpoints.)</li>
    <li><strong>Robin (mixed):</strong> \\(\\alpha u(a) + \\beta u'(a) = 0\\). (Convective heat transfer.)</li>
    <li><strong>Periodic:</strong> \\(u(a) = u(b)\\), \\(u'(a) = u'(b)\\). (Not "separated," but important.)</li>
</ul>

<div class="env-block remark">
    <div class="env-title">Singular Problems</div>
    <div class="env-body">
        <p>When \\(p(x)\\) vanishes at an endpoint (e.g., Bessel's equation at \\(x=0\\), or Legendre's equation at \\(x = \\pm 1\\)), the problem is called <strong>singular</strong>. The boundary condition at the singular endpoint is replaced by a <strong>boundedness</strong> or <strong>regularity</strong> condition. The main theorems still hold, with minor modifications.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Put the equation \\(x^2 y\'\' + x y\' + (x^2 - n^2)y = 0\\) (Bessel\'s equation) into Sturm-Liouville form.',
                    hint: 'Divide by \\(x^2\\), identify \\(a_2, a_1, a_0\\), compute the integrating factor \\(\\mu = \\frac{1}{a_2}\\exp(\\int a_1/a_2\\,dx)\\).',
                    solution: 'Dividing by \\(x^2\\): \\(y\'\' + (1/x)y\' + (1 - n^2/x^2)y = 0\\). Here \\(a_2 = 1, a_1 = 1/x, a_0 = 1 - n^2/x^2\\). The integrating factor: \\(\\mu = \\exp(\\int (1/x)\\,dx) = x\\). So \\(p(x) = x\\), \\(q(x) = n^2/x\\), \\(w(x) = x\\), and the SL form is \\(-(xy\')\'+ (n^2/x)y = \\lambda x y\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Eigenvalues & Eigenfunctions
        // ================================================================
        {
            id: 'sec-eigenvalues',
            title: 'Eigenvalues & Eigenfunctions',
            content: `
<h2>Eigenvalues and Eigenfunctions</h2>

<p>The central results of Sturm-Liouville theory describe the structure of the eigenvalues and eigenfunctions. These are the infinite-dimensional analogues of the spectral theorem for symmetric matrices.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 14.1 (Sturm-Liouville Spectral Theorem)</div>
    <div class="env-body">
        <p>For a regular Sturm-Liouville problem with \\(p > 0\\), \\(w > 0\\), and \\(q \\geq 0\\) on \\([a,b]\\):</p>
        <ol>
            <li><strong>Discrete spectrum:</strong> The eigenvalues form a countably infinite sequence
            \\[0 \\leq \\lambda_1 < \\lambda_2 < \\lambda_3 < \\cdots \\to \\infty.\\]</li>
            <li><strong>Simplicity:</strong> Each eigenvalue is simple (multiplicity one). That is, up to a scalar multiple, there is exactly one eigenfunction for each \\(\\lambda_n\\).</li>
            <li><strong>Orthogonality:</strong> Eigenfunctions corresponding to distinct eigenvalues are orthogonal with respect to the weight \\(w\\):
            \\[\\langle \\phi_m, \\phi_n \\rangle_w = \\int_a^b \\phi_m(x)\\,\\phi_n(x)\\,w(x)\\,dx = 0, \\quad m \\neq n.\\]</li>
            <li><strong>Completeness:</strong> The normalized eigenfunctions \\(\\{\\phi_n\\}\\) form a complete orthonormal system in \\(L^2_w([a,b])\\). Every \\(f \\in L^2_w([a,b])\\) has the expansion
            \\[f(x) = \\sum_{n=1}^{\\infty} c_n \\,\\phi_n(x), \\qquad c_n = \\int_a^b f(x)\\,\\phi_n(x)\\,w(x)\\,dx.\\]</li>
        </ol>
    </div>
</div>

<h3>Reality of Eigenvalues</h3>

<div class="env-block proof">
    <div class="env-title">Proof that Eigenvalues Are Real</div>
    <div class="env-body">
        <p>Suppose \\(\\lambda\\) is a (possibly complex) eigenvalue with eigenfunction \\(\\phi\\). Then</p>
        \\[\\mathcal{L}[\\phi] = \\lambda\\,w\\,\\phi.\\]
        <p>Taking the complex conjugate: \\(\\mathcal{L}[\\bar{\\phi}] = \\bar{\\lambda}\\,w\\,\\bar{\\phi}\\) (since \\(p, q, w\\) are real). Multiply the first by \\(\\bar{\\phi}\\), the second by \\(\\phi\\), subtract, and integrate over \\([a,b]\\):</p>
        \\[(\\lambda - \\bar{\\lambda}) \\int_a^b |\\phi|^2\\,w\\,dx = 0.\\]
        <p>Since \\(\\phi \\not\\equiv 0\\) and \\(w > 0\\), the integral is positive. Therefore \\(\\lambda = \\bar{\\lambda}\\), so \\(\\lambda\\) is real.</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>Orthogonality of Eigenfunctions</h3>

<div class="env-block proof">
    <div class="env-title">Proof of Orthogonality</div>
    <div class="env-body">
        <p>Let \\(\\phi_m, \\phi_n\\) be eigenfunctions with \\(\\lambda_m \\neq \\lambda_n\\). Then</p>
        \\[\\mathcal{L}[\\phi_m] = \\lambda_m\\,w\\,\\phi_m, \\qquad \\mathcal{L}[\\phi_n] = \\lambda_n\\,w\\,\\phi_n.\\]
        <p>Multiply the first by \\(\\phi_n\\), the second by \\(\\phi_m\\), subtract, and integrate. Using the self-adjointness of \\(\\mathcal{L}\\) (which we prove in the next section), the left side vanishes, giving</p>
        \\[(\\lambda_m - \\lambda_n) \\int_a^b \\phi_m\\,\\phi_n\\,w\\,dx = 0.\\]
        <p>Since \\(\\lambda_m \\neq \\lambda_n\\), we conclude \\(\\int_a^b \\phi_m\\,\\phi_n\\,w\\,dx = 0\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="viz-placeholder" data-viz="viz-eigenvalue-ladder"></div>
<div class="viz-placeholder" data-viz="viz-orthogonality-sl"></div>
<div class="viz-placeholder" data-viz="viz-oscillation-theorem"></div>
`,
            visualizations: [
                {
                    id: 'viz-eigenvalue-ladder',
                    title: 'Eigenvalue Ladder and Eigenfunctions',
                    description: 'The eigenvalues \\(\\lambda_n = (n\\pi/L)^2\\) lie on a number line, growing without bound. Each eigenvalue has a corresponding eigenfunction \\(\\phi_n(x) = \\sin(n\\pi x/L)\\). Click on an eigenvalue to see its eigenfunction.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });
                        var L = 1;
                        var selected = 1;
                        var maxN = 8;

                        VizEngine.createSlider(controls, 'Selected n', 1, maxN, selected, 1, function(v) {
                            selected = Math.round(v);
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Title
                            viz.screenText('Eigenvalue Ladder: -u\'\' = \u03BBu, u(0)=u(1)=0', viz.width / 2, 18, viz.colors.white, 14);

                            // --- Number line for eigenvalues ---
                            var lineY = 80;
                            var lineLeft = 60;
                            var lineRight = viz.width - 30;
                            var maxLam = (maxN * Math.PI) * (maxN * Math.PI);

                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(lineLeft, lineY);
                            ctx.lineTo(lineRight, lineY);
                            ctx.stroke();

                            // Tick marks and eigenvalues
                            for (var n = 1; n <= maxN; n++) {
                                var lam = (n * Math.PI) * (n * Math.PI);
                                var sx = lineLeft + (lam / maxLam) * (lineRight - lineLeft);
                                var isSelected = (n === selected);

                                ctx.fillStyle = isSelected ? viz.colors.blue : viz.colors.text;
                                ctx.strokeStyle = isSelected ? viz.colors.blue : viz.colors.text;
                                ctx.lineWidth = isSelected ? 3 : 1.5;
                                ctx.beginPath();
                                ctx.moveTo(sx, lineY - 10);
                                ctx.lineTo(sx, lineY + 10);
                                ctx.stroke();

                                ctx.font = (isSelected ? 'bold ' : '') + '11px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'top';
                                ctx.fillText('\u03BB' + n, sx, lineY + 14);

                                if (isSelected) {
                                    ctx.fillStyle = viz.colors.blue;
                                    ctx.beginPath();
                                    ctx.arc(sx, lineY, 5, 0, Math.PI * 2);
                                    ctx.fill();
                                }
                            }

                            // Arrow label
                            viz.screenText('0', lineLeft - 12, lineY, viz.colors.text, 11);
                            viz.screenText('\u03BB', lineRight + 12, lineY, viz.colors.text, 11);

                            // --- Eigenfunction plot ---
                            var plotTop = 140;
                            var plotBottom = 340;
                            var plotLeft = 60;
                            var plotRight = viz.width - 30;
                            var plotH = plotBottom - plotTop;
                            var plotW = plotRight - plotLeft;
                            var plotMid = (plotTop + plotBottom) / 2;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotMid);
                            ctx.lineTo(plotRight, plotMid);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotTop);
                            ctx.lineTo(plotLeft, plotBottom);
                            ctx.stroke();

                            viz.screenText('x', plotRight + 8, plotMid, viz.colors.text, 11);
                            viz.screenText('\u03C6' + selected + '(x)', plotLeft + 40, plotTop - 8, viz.colors.blue, 12);

                            // Axis labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('0', plotLeft, plotMid + 4);
                            ctx.fillText('1', plotRight, plotMid + 4);

                            // Draw eigenfunction
                            var amp = plotH * 0.4;
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var steps = 300;
                            for (var i = 0; i <= steps; i++) {
                                var t = i / steps;
                                var x = t;
                                var y = Math.sin(selected * Math.PI * x);
                                var sx2 = plotLeft + t * plotW;
                                var sy2 = plotMid - y * amp;
                                if (i === 0) ctx.moveTo(sx2, sy2);
                                else ctx.lineTo(sx2, sy2);
                            }
                            ctx.stroke();

                            // Mark zeros
                            ctx.fillStyle = viz.colors.orange;
                            for (var k = 0; k <= selected; k++) {
                                var xz = k / selected;
                                var szx = plotLeft + xz * plotW;
                                ctx.beginPath();
                                ctx.arc(szx, plotMid, 4, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // Info text
                            var lamVal = (selected * Math.PI * selected * Math.PI).toFixed(2);
                            viz.screenText('\u03BB' + selected + ' = ' + selected + '\u00B2\u03C0\u00B2 \u2248 ' + lamVal, viz.width / 2, plotBottom + 20, viz.colors.teal, 12);
                            viz.screenText('\u03C6' + selected + '(x) = sin(' + selected + '\u03C0x)    zeros: ' + (selected - 1) + ' interior', viz.width / 2, plotBottom + 38, viz.colors.white, 11);
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-orthogonality-sl',
                    title: 'Orthogonality: Integral Cancellation',
                    description: 'The integral \\(\\int_0^1 \\phi_m(x)\\phi_n(x)\\,dx\\) vanishes when \\(m \\neq n\\). Watch how positive and negative regions cancel perfectly. When \\(m = n\\), the product is always non-negative and the integral equals \\(1/2\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });
                        var m = 1, n = 2;

                        VizEngine.createSlider(controls, 'm', 1, 6, m, 1, function(v) {
                            m = Math.round(v); draw();
                        });
                        VizEngine.createSlider(controls, 'n', 1, 6, n, 1, function(v) {
                            n = Math.round(v); draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Orthogonality: \u222B\u2080\u00B9 sin(m\u03C0x) sin(n\u03C0x) dx', viz.width / 2, 18, viz.colors.white, 13);

                            var plotTop = 50;
                            var plotBottom = 300;
                            var plotLeft = 60;
                            var plotRight = viz.width - 30;
                            var plotW = plotRight - plotLeft;
                            var plotH = plotBottom - plotTop;
                            var plotMid = (plotTop + plotBottom) / 2;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotMid);
                            ctx.lineTo(plotRight, plotMid);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotTop);
                            ctx.lineTo(plotLeft, plotBottom);
                            ctx.stroke();

                            var steps = 400;
                            var amp = plotH * 0.4;

                            // Shade the product
                            for (var i = 0; i < steps; i++) {
                                var t1 = i / steps;
                                var t2 = (i + 1) / steps;
                                var y1 = Math.sin(m * Math.PI * t1) * Math.sin(n * Math.PI * t1);
                                var y2 = Math.sin(m * Math.PI * t2) * Math.sin(n * Math.PI * t2);
                                var sy1 = plotMid - y1 * amp;
                                var sy2 = plotMid - y2 * amp;
                                var sx1 = plotLeft + t1 * plotW;
                                var sx2 = plotLeft + t2 * plotW;
                                var syMid = plotMid;

                                ctx.beginPath();
                                ctx.moveTo(sx1, syMid);
                                ctx.lineTo(sx1, sy1);
                                ctx.lineTo(sx2, sy2);
                                ctx.lineTo(sx2, syMid);
                                ctx.closePath();

                                var avg = (y1 + y2) / 2;
                                ctx.fillStyle = avg > 0 ? viz.colors.blue + '55' : viz.colors.red + '55';
                                ctx.fill();
                            }

                            // Draw the product curve
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            for (var j = 0; j <= steps; j++) {
                                var t = j / steps;
                                var y = Math.sin(m * Math.PI * t) * Math.sin(n * Math.PI * t);
                                var sx = plotLeft + t * plotW;
                                var sy = plotMid - y * amp;
                                if (j === 0) ctx.moveTo(sx, sy);
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Compute integral numerically
                            var integral = 0;
                            var posArea = 0;
                            var negArea = 0;
                            var dt = 1 / steps;
                            for (var k = 0; k < steps; k++) {
                                var tk = (k + 0.5) / steps;
                                var val = Math.sin(m * Math.PI * tk) * Math.sin(n * Math.PI * tk) * dt;
                                integral += val;
                                if (val > 0) posArea += val;
                                else negArea += val;
                            }

                            // Labels
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('0', plotLeft, plotMid + 4);
                            ctx.fillText('1', plotRight, plotMid + 4);

                            // Legend
                            var legY = plotBottom + 20;
                            ctx.fillStyle = viz.colors.blue + 'aa';
                            ctx.fillRect(viz.width / 2 - 140, legY, 12, 12);
                            viz.screenText('Positive', viz.width / 2 - 105, legY + 6, viz.colors.text, 11, 'left');
                            ctx.fillStyle = viz.colors.red + 'aa';
                            ctx.fillRect(viz.width / 2 + 10, legY, 12, 12);
                            viz.screenText('Negative', viz.width / 2 + 45, legY + 6, viz.colors.text, 11, 'left');

                            viz.screenText(
                                'sin(' + m + '\u03C0x)\u00B7sin(' + n + '\u03C0x)',
                                viz.width / 2, plotTop - 8, viz.colors.teal, 12
                            );

                            var result = m === n ? '= 1/2' : '= 0';
                            var resultColor = m === n ? viz.colors.orange : viz.colors.teal;
                            viz.screenText(
                                '\u222B = ' + integral.toFixed(4) + '  (exact ' + result + ')',
                                viz.width / 2, legY + 30, resultColor, 13
                            );

                            if (m !== n) {
                                viz.screenText(
                                    'Positive area: +' + posArea.toFixed(4) + '   Negative area: ' + negArea.toFixed(4) + '   \u2192 perfect cancellation',
                                    viz.width / 2, legY + 48, viz.colors.text, 10
                                );
                            }
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-oscillation-theorem',
                    title: 'Oscillation Theorem: Zeros of Eigenfunctions',
                    description: 'The \\(n\\)-th eigenfunction \\(\\phi_n\\) has exactly \\(n-1\\) zeros in the interior of the domain. Higher eigenvalues produce more oscillations. Drag the slider to see this in action.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });
                        var nVal = 3;

                        VizEngine.createSlider(controls, 'n', 1, 10, nVal, 1, function(v) {
                            nVal = Math.round(v); draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Oscillation Theorem: \u03C6_n has n-1 interior zeros', viz.width / 2, 18, viz.colors.white, 14);

                            // Draw multiple eigenfunctions faintly
                            var plotTop = 50;
                            var plotBottom = 320;
                            var plotLeft = 60;
                            var plotRight = viz.width - 30;
                            var plotW = plotRight - plotLeft;
                            var plotH = plotBottom - plotTop;
                            var plotMid = (plotTop + plotBottom) / 2;
                            var steps = 300;
                            var amp = plotH * 0.38;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotMid);
                            ctx.lineTo(plotRight, plotMid);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotTop);
                            ctx.lineTo(plotLeft, plotBottom);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.textBaseline = 'top';
                            ctx.fillText('0', plotLeft, plotMid + 4);
                            ctx.fillText('1', plotRight, plotMid + 4);

                            // Ghosted lower eigenfunctions
                            var ghostColors = [viz.colors.text + '33', viz.colors.text + '22', viz.colors.text + '15'];
                            for (var g = Math.max(1, nVal - 2); g < nVal; g++) {
                                ctx.strokeStyle = ghostColors[g - Math.max(1, nVal - 2)] || viz.colors.text + '15';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                for (var i = 0; i <= steps; i++) {
                                    var t = i / steps;
                                    var y = Math.sin(g * Math.PI * t);
                                    var sx = plotLeft + t * plotW;
                                    var sy = plotMid - y * amp;
                                    if (i === 0) ctx.moveTo(sx, sy);
                                    else ctx.lineTo(sx, sy);
                                }
                                ctx.stroke();
                            }

                            // Main eigenfunction
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var j = 0; j <= steps; j++) {
                                var t2 = j / steps;
                                var y2 = Math.sin(nVal * Math.PI * t2);
                                var sx2 = plotLeft + t2 * plotW;
                                var sy2 = plotMid - y2 * amp;
                                if (j === 0) ctx.moveTo(sx2, sy2);
                                else ctx.lineTo(sx2, sy2);
                            }
                            ctx.stroke();

                            // Mark interior zeros
                            var zeroCount = 0;
                            ctx.fillStyle = viz.colors.orange;
                            for (var k = 1; k < nVal; k++) {
                                var xz = k / nVal;
                                var szx = plotLeft + xz * plotW;
                                ctx.beginPath();
                                ctx.arc(szx, plotMid, 5, 0, Math.PI * 2);
                                ctx.fill();
                                zeroCount++;
                            }

                            // Boundary zeros (smaller, different color)
                            ctx.fillStyle = viz.colors.text;
                            ctx.beginPath();
                            ctx.arc(plotLeft, plotMid, 3, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.beginPath();
                            ctx.arc(plotRight, plotMid, 3, 0, Math.PI * 2);
                            ctx.fill();

                            viz.screenText(
                                '\u03C6_' + nVal + '(x) = sin(' + nVal + '\u03C0x)',
                                viz.width / 2, plotTop - 8, viz.colors.blue, 12
                            );
                            viz.screenText(
                                'Interior zeros: ' + zeroCount + '  (= n - 1 = ' + (nVal - 1) + ')',
                                viz.width / 2, plotBottom + 20, viz.colors.orange, 13
                            );
                            viz.screenText(
                                'Higher n \u2192 more oscillations \u2192 higher eigenvalue \u03BB_n = n\u00B2\u03C0\u00B2',
                                viz.width / 2, plotBottom + 42, viz.colors.text, 11
                            );
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Prove that if \\(q(x) \\geq 0\\) in the SL problem with Dirichlet boundary conditions, then all eigenvalues satisfy \\(\\lambda_n > 0\\).',
                    hint: 'Multiply the SL equation by \\(\\phi_n\\), integrate over \\([a,b]\\), and integrate by parts. The boundary terms vanish due to Dirichlet conditions.',
                    solution: 'Multiply \\(-(p\\phi_n\')\'+ q\\phi_n = \\lambda_n w\\phi_n\\) by \\(\\phi_n\\) and integrate: \\(\\int_a^b p(\\phi_n\')^2\\,dx + \\int_a^b q\\phi_n^2\\,dx = \\lambda_n \\int_a^b w\\phi_n^2\\,dx\\) (after integration by parts; boundary terms vanish). Since \\(p > 0\\), \\(q \\geq 0\\), \\(w > 0\\), and \\(\\phi_n \\not\\equiv 0\\), the left side is positive. Hence \\(\\lambda_n > 0\\).'
                },
                {
                    question: 'For the problem \\(-u\'\' = \\lambda u\\) on \\([0,L]\\) with \\(u(0) = 0, u\'(L) = 0\\), find all eigenvalues and eigenfunctions.',
                    hint: 'The general solution for \\(\\lambda > 0\\) is \\(u = A\\sin(\\sqrt{\\lambda}x) + B\\cos(\\sqrt{\\lambda}x)\\). Apply \\(u(0) = 0\\) to get \\(B = 0\\), then apply \\(u\'(L) = 0\\).',
                    solution: 'From \\(u(0) = 0\\): \\(B = 0\\). From \\(u\'(L) = A\\sqrt{\\lambda}\\cos(\\sqrt{\\lambda}L) = 0\\): need \\(\\cos(\\sqrt{\\lambda}L) = 0\\), so \\(\\sqrt{\\lambda_n}L = (2n-1)\\pi/2\\). Thus \\(\\lambda_n = [(2n-1)\\pi/(2L)]^2\\) and \\(\\phi_n(x) = \\sin[(2n-1)\\pi x/(2L)]\\) for \\(n = 1, 2, 3, \\ldots\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 4: Self-Adjoint Operators
        // ================================================================
        {
            id: 'sec-self-adjoint',
            title: 'Self-Adjoint Operators',
            content: `
<h2>Self-Adjoint Operators and the \\(L^2\\) Inner Product</h2>

<p>The key property that makes Sturm-Liouville theory work is <strong>self-adjointness</strong>: the operator \\(\\mathcal{L}\\) is "symmetric" with respect to an appropriate inner product. This is the precise infinite-dimensional analogue of a symmetric matrix satisfying \\(\\langle Ax, y\\rangle = \\langle x, Ay\\rangle\\).</p>

<div class="env-block definition">
    <div class="env-title">Definition (Weighted Inner Product)</div>
    <div class="env-body">
        <p>For a weight function \\(w(x) > 0\\) on \\([a,b]\\), the <strong>weighted \\(L^2\\) inner product</strong> is</p>
        \\[\\langle f, g \\rangle_w = \\int_a^b f(x)\\,g(x)\\,w(x)\\,dx.\\]
        <p>The associated norm is \\(\\|f\\|_w = \\sqrt{\\langle f, f\\rangle_w}\\). The space \\(L^2_w([a,b])\\) consists of all functions with \\(\\|f\\|_w < \\infty\\).</p>
    </div>
</div>

<div class="env-block definition">
    <div class="env-title">Definition (Self-Adjoint Operator)</div>
    <div class="env-body">
        <p>The operator \\(\\mathcal{L}[u] = -(pu')' + qu\\) is <strong>self-adjoint</strong> (with respect to the weight \\(w = 1\\) inner product) if</p>
        \\[\\langle \\mathcal{L}[u], v \\rangle = \\langle u, \\mathcal{L}[v] \\rangle\\]
        <p>for all functions \\(u, v\\) in the domain of \\(\\mathcal{L}\\) (i.e., satisfying the boundary conditions).</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 14.2 (Lagrange's Identity)</div>
    <div class="env-body">
        <p>For any \\(u, v \\in C^2[a,b]\\),</p>
        \\[\\int_a^b \\left[v\\,\\mathcal{L}[u] - u\\,\\mathcal{L}[v]\\right]dx = \\left[p(x)\\left(u\\,v' - v\\,u'\\right)\\right]_a^b.\\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p>We compute \\(\\int_a^b v\\,\\mathcal{L}[u]\\,dx = -\\int_a^b v(pu')'\\,dx + \\int_a^b qvu\\,dx\\). Integrating the first term by parts:</p>
        \\[-\\int_a^b v(pu')'\\,dx = -[v\\,pu']_a^b + \\int_a^b v'\\,pu'\\,dx.\\]
        <p>Similarly, \\(\\int_a^b u\\,\\mathcal{L}[v]\\,dx = -[u\\,pv']_a^b + \\int_a^b u'\\,pv'\\,dx + \\int_a^b quv\\,dx\\).</p>
        <p>Subtracting, the \\(\\int pu'v'\\,dx\\) and \\(\\int quv\\,dx\\) terms cancel, leaving</p>
        \\[\\int_a^b [v\\,\\mathcal{L}[u] - u\\,\\mathcal{L}[v]]\\,dx = [p(uv' - vu')]_a^b.\\]
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block theorem">
    <div class="env-title">Corollary (Self-Adjointness)</div>
    <div class="env-body">
        <p>If \\(u\\) and \\(v\\) both satisfy separated boundary conditions of the form \\(\\alpha_1 f(a) + \\alpha_2 f'(a) = 0\\) and \\(\\beta_1 f(b) + \\beta_2 f'(b) = 0\\), then the boundary term \\([p(uv' - vu')]_a^b = 0\\), and so \\(\\langle \\mathcal{L}[u], v\\rangle = \\langle u, \\mathcal{L}[v]\\rangle\\).</p>
    </div>
</div>

<p>The proof that the boundary term vanishes is a short calculation. At \\(x = a\\), if \\(\\alpha_2 \\neq 0\\), then \\(u'(a) = -(\\alpha_1/\\alpha_2)u(a)\\) and similarly for \\(v\\), so \\(u(a)v'(a) - v(a)u'(a) = 0\\). If \\(\\alpha_2 = 0\\), then \\(u(a) = v(a) = 0\\), and again the term vanishes. The argument at \\(x = b\\) is identical.</p>

<h3>Consequences of Self-Adjointness</h3>

<p>Self-adjointness gives us, for free:</p>
<ol>
    <li><strong>Real eigenvalues</strong> (proved above).</li>
    <li><strong>Orthogonal eigenfunctions</strong> (proved above).</li>
    <li>All eigenvalues are <strong>simple</strong> (in the regular case).</li>
    <li>The <strong>Rayleigh quotient</strong> characterizes eigenvalues variationally:
    \\[\\lambda_n = \\min_{\\substack{u \\perp \\phi_1,\\ldots,\\phi_{n-1} \\\\ u \\neq 0}} \\frac{\\int_a^b [p(u')^2 + qu^2]\\,dx}{\\int_a^b wu^2\\,dx}.\\]</li>
</ol>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Show that periodic boundary conditions \\(u(0) = u(L), u\'(0) = u\'(L)\\) also make \\(\\mathcal{L}\\) self-adjoint (with \\(p(0) = p(L)\\)).',
                    hint: 'Evaluate the boundary term \\([p(uv\' - vu\')]_0^L\\) using the periodic conditions for both \\(u\\) and \\(v\\).',
                    solution: 'The boundary term is \\(p(L)[u(L)v\'(L) - v(L)u\'(L)] - p(0)[u(0)v\'(0) - v(0)u\'(0)]\\). With periodic BCs: \\(u(L) = u(0), v(L) = v(0), u\'(L) = u\'(0), v\'(L) = v\'(0)\\), and \\(p(L) = p(0)\\). The two terms are identical and cancel. So \\(\\langle \\mathcal{L}u, v\\rangle = \\langle u, \\mathcal{L}v\\rangle\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Eigenfunction Expansions
        // ================================================================
        {
            id: 'sec-expansion',
            title: 'Eigenfunction Expansions',
            content: `
<h2>Eigenfunction Expansions</h2>

<p>The completeness of Sturm-Liouville eigenfunctions means that we can expand any "reasonable" function as a <strong>generalized Fourier series</strong>. This is the engine that powers separation of variables for all the PDEs we have studied.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Generalized Fourier Series)</div>
    <div class="env-body">
        <p>Given a Sturm-Liouville problem with normalized eigenfunctions \\(\\{\\hat{\\phi}_n\\}\\) (satisfying \\(\\|\\hat{\\phi}_n\\|_w = 1\\)), the <strong>generalized Fourier series</strong> of \\(f \\in L^2_w([a,b])\\) is</p>
        \\[f(x) \\sim \\sum_{n=1}^{\\infty} c_n\\,\\hat{\\phi}_n(x), \\qquad c_n = \\langle f, \\hat{\\phi}_n \\rangle_w = \\int_a^b f(x)\\,\\hat{\\phi}_n(x)\\,w(x)\\,dx.\\]
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 14.3 (Parseval's Equality)</div>
    <div class="env-body">
        <p>If \\(\\{\\hat{\\phi}_n\\}\\) are the normalized eigenfunctions of a regular SL problem, then for any \\(f \\in L^2_w([a,b])\\),</p>
        \\[\\|f\\|_w^2 = \\int_a^b f(x)^2\\,w(x)\\,dx = \\sum_{n=1}^{\\infty} c_n^2.\\]
        <p>This is the infinite-dimensional Pythagorean theorem: the squared "length" of \\(f\\) equals the sum of squared "components."</p>
    </div>
</div>

<h3>Convergence</h3>

<p>The convergence of the generalized Fourier series mirrors that of ordinary Fourier series:</p>
<ul>
    <li><strong>\\(L^2\\) convergence:</strong> Always holds for \\(f \\in L^2_w\\) (this is completeness).</li>
    <li><strong>Pointwise convergence:</strong> If \\(f\\) is piecewise smooth, the series converges to \\(\\frac{1}{2}[f(x^+) + f(x^-)]\\) at every point.</li>
    <li><strong>Uniform convergence:</strong> If \\(f\\) is continuous, satisfies the boundary conditions, and \\(f'\\) is piecewise continuous, then convergence is uniform.</li>
</ul>

<h3>Application to PDEs</h3>

<p>Consider the generalized heat equation</p>
\\[w(x)\\,u_t = (p(x)\\,u_x)_x - q(x)\\,u, \\quad u(a,t) = u(b,t) = 0, \\quad u(x,0) = f(x).\\]

<p>Expanding \\(u(x,t) = \\sum_{n=1}^{\\infty} T_n(t)\\,\\phi_n(x)\\) and using \\(\\mathcal{L}[\\phi_n] = \\lambda_n w \\phi_n\\), we get \\(T_n'(t) = -\\lambda_n T_n(t)\\), so \\(T_n(t) = c_n e^{-\\lambda_n t}\\). The solution is</p>

\\[u(x,t) = \\sum_{n=1}^{\\infty} c_n\\,e^{-\\lambda_n t}\\,\\phi_n(x), \\qquad c_n = \\frac{\\langle f, \\phi_n\\rangle_w}{\\|\\phi_n\\|_w^2}.\\]

<p>The key insight: the SL eigenvalues \\(\\lambda_n \\to \\infty\\) ensure that higher modes decay faster, giving smooth solutions for \\(t > 0\\).</p>

<div class="viz-placeholder" data-viz="viz-eigenfunction-expansion"></div>
`,
            visualizations: [
                {
                    id: 'viz-eigenfunction-expansion',
                    title: 'Eigenfunction Expansion of an Arbitrary Function',
                    description: 'Expand the step function \\(f(x) = 1\\) for \\(x \\in [0,1]\\) in eigenfunctions \\(\\sin(n\\pi x)\\). Increase \\(N\\) to see the partial sums converge. This is a generalized Fourier series.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });
                        var N = 3;
                        var funcType = 0; // 0: step, 1: triangle, 2: parabola

                        VizEngine.createSlider(controls, 'Terms N', 1, 30, N, 1, function(v) {
                            N = Math.round(v); draw();
                        });

                        var funcBtn = VizEngine.createButton(controls, 'Next f(x)', function() {
                            funcType = (funcType + 1) % 3;
                            draw();
                        });

                        var funcNames = ['Step: f=1', 'Triangle', 'Parabolic'];

                        function targetFunc(x) {
                            if (funcType === 0) return 1;
                            if (funcType === 1) return x < 0.5 ? 2 * x : 2 * (1 - x);
                            return 4 * x * (1 - x);
                        }

                        function fourierCoeff(n) {
                            // c_n = 2 * integral_0^1 f(x) sin(n pi x) dx
                            var sum = 0;
                            var steps = 500;
                            for (var i = 0; i < steps; i++) {
                                var x = (i + 0.5) / steps;
                                sum += targetFunc(x) * Math.sin(n * Math.PI * x) / steps;
                            }
                            return 2 * sum;
                        }

                        function partialSum(x, nTerms) {
                            var s = 0;
                            for (var n = 1; n <= nTerms; n++) {
                                s += fourierCoeff(n) * Math.sin(n * Math.PI * x);
                            }
                            return s;
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Eigenfunction Expansion: ' + funcNames[funcType], viz.width / 2, 18, viz.colors.white, 14);

                            var plotTop = 55;
                            var plotBottom = 330;
                            var plotLeft = 60;
                            var plotRight = viz.width - 30;
                            var plotW = plotRight - plotLeft;
                            var plotH = plotBottom - plotTop;
                            var yMin = -0.3;
                            var yMax = 1.3;
                            var yRange = yMax - yMin;

                            function toY(val) {
                                return plotBottom - ((val - yMin) / yRange) * plotH;
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            var zeroY = toY(0);
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, zeroY);
                            ctx.lineTo(plotRight, zeroY);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotTop);
                            ctx.lineTo(plotLeft, plotBottom);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('0', plotLeft - 8, zeroY);
                            ctx.fillText('1', plotRight, zeroY + 14);
                            ctx.textAlign = 'right';
                            ctx.fillText('1', plotLeft - 8, toY(1));

                            // Target function
                            var steps = 300;
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.setLineDash([6, 4]);
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var t = i / steps;
                                var sx = plotLeft + t * plotW;
                                var sy = toY(targetFunc(t));
                                if (i === 0) ctx.moveTo(sx, sy);
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Partial sum
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var j = 0; j <= steps; j++) {
                                var t2 = j / steps;
                                var sx2 = plotLeft + t2 * plotW;
                                var sy2 = toY(partialSum(t2, N));
                                if (j === 0) ctx.moveTo(sx2, sy2);
                                else ctx.lineTo(sx2, sy2);
                            }
                            ctx.stroke();

                            // Compute L2 error
                            var err = 0;
                            var dt = 1 / 500;
                            for (var k = 0; k < 500; k++) {
                                var xk = (k + 0.5) / 500;
                                var diff = targetFunc(xk) - partialSum(xk, N);
                                err += diff * diff * dt;
                            }
                            err = Math.sqrt(err);

                            // Legend
                            var legY = plotBottom + 16;
                            ctx.setLineDash([6, 4]);
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(viz.width / 2 - 130, legY);
                            ctx.lineTo(viz.width / 2 - 110, legY);
                            ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('f(x)', viz.width / 2 - 95, legY, viz.colors.teal, 11, 'left');

                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.moveTo(viz.width / 2 + 10, legY);
                            ctx.lineTo(viz.width / 2 + 30, legY);
                            ctx.stroke();
                            viz.screenText('S_N(x)', viz.width / 2 + 45, legY, viz.colors.blue, 11, 'left');

                            viz.screenText(
                                'N = ' + N + ' terms    L\u00B2 error = ' + err.toFixed(5),
                                viz.width / 2, legY + 22, viz.colors.orange, 12
                            );
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute the generalized Fourier coefficients \\(c_n = 2\\int_0^1 f(x)\\sin(n\\pi x)\\,dx\\) for \\(f(x) = x(1-x)\\). What is the rate of decay of \\(c_n\\)?',
                    hint: 'Integrate by parts twice. The boundary terms at 0 and 1 vanish because \\(f(0) = f(1) = 0\\).',
                    solution: 'Integration by parts twice gives \\(c_n = \\frac{4}{(n\\pi)^3}[1 - (-1)^n]\\). So \\(c_n = 0\\) for even \\(n\\), and \\(c_n = 8/(n\\pi)^3\\) for odd \\(n\\). The coefficients decay as \\(O(n^{-3})\\) because \\(f\\) is \\(C^2\\) and satisfies the boundary conditions. This fast decay means the eigenfunction expansion converges rapidly.'
                },
                {
                    question: 'Show that Parseval\'s equality for \\(f(x) = 1\\) on \\([0,1]\\) with eigenfunctions \\(\\phi_n = \\sin(n\\pi x)\\) yields the identity \\(\\sum_{n=1,3,5,\\ldots} \\frac{1}{n^2} = \\frac{\\pi^2}{8}\\).',
                    hint: 'Compute \\(c_n = 2\\int_0^1 \\sin(n\\pi x)\\,dx\\), then apply Parseval: \\(\\int_0^1 1^2\\,dx = \\frac{1}{2}\\sum c_n^2\\).',
                    solution: 'We get \\(c_n = \\frac{2}{n\\pi}[1 - (-1)^n]\\), so \\(c_n = 4/(n\\pi)\\) for odd \\(n\\) and 0 for even \\(n\\). Parseval gives \\(1 = \\frac{1}{2}\\sum_{n\\text{ odd}} \\frac{16}{n^2\\pi^2}\\), which simplifies to \\(\\sum_{n\\text{ odd}} \\frac{1}{n^2} = \\frac{\\pi^2}{8}\\). (The normalization factor \\(1/2\\) comes from \\(\\|\\sin(n\\pi x)\\|^2 = 1/2\\).)'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Classic Examples
        // ================================================================
        {
            id: 'sec-examples',
            title: 'Classic Examples',
            content: `
<h2>Classic Examples: Fourier, Legendre, Bessel, Hermite</h2>

<p>The beauty of Sturm-Liouville theory is that it unifies many seemingly different special function expansions. Each arises from a particular choice of \\(p(x)\\), \\(q(x)\\), and \\(w(x)\\).</p>

<h3>1. Fourier Sine/Cosine Series</h3>

<div class="env-block example">
    <div class="env-title">The Simplest SL Problem</div>
    <div class="env-body">
        <p>\\(p(x) = 1, q(x) = 0, w(x) = 1\\) on \\([0, L]\\):</p>
        \\[-u'' = \\lambda u.\\]
        <p>Dirichlet BCs: \\(\\lambda_n = (n\\pi/L)^2, \\phi_n = \\sin(n\\pi x/L)\\). Neumann BCs: \\(\\lambda_n = (n\\pi/L)^2, \\phi_n = \\cos(n\\pi x/L)\\) (with \\(\\lambda_0 = 0, \\phi_0 = 1\\)).</p>
    </div>
</div>

<h3>2. Legendre's Equation</h3>

<div class="env-block example">
    <div class="env-title">Legendre (Singular SL)</div>
    <div class="env-body">
        <p>On \\([-1, 1]\\) with \\(p(x) = 1 - x^2\\), \\(q(x) = 0\\), \\(w(x) = 1\\):</p>
        \\[-\\frac{d}{dx}\\!\\left[(1-x^2)u'\\right] = \\lambda u.\\]
        <p>This is a <strong>singular</strong> SL problem since \\(p(\\pm 1) = 0\\). The boundary condition is <em>boundedness</em> at \\(x = \\pm 1\\). The eigenvalues are \\(\\lambda_n = n(n+1)\\) for \\(n = 0, 1, 2, \\ldots\\), and the eigenfunctions are the <strong>Legendre polynomials</strong> \\(P_n(x)\\). The orthogonality relation is \\(\\int_{-1}^1 P_m(x)P_n(x)\\,dx = \\frac{2}{2n+1}\\delta_{mn}\\).</p>
    </div>
</div>

<h3>3. Bessel's Equation</h3>

<div class="env-block example">
    <div class="env-title">Bessel (Singular SL)</div>
    <div class="env-body">
        <p>On \\([0, R]\\) with \\(p(x) = x\\), \\(q(x) = \\nu^2/x\\), \\(w(x) = x\\):</p>
        \\[-\\frac{d}{dx}\\!\\left[x\\,u'\\right] + \\frac{\\nu^2}{x}\\,u = \\lambda\\,x\\,u.\\]
        <p>Singular at \\(x = 0\\) (require boundedness). With \\(u(R) = 0\\), the eigenvalues are \\(\\lambda_n = (j_{\\nu,n}/R)^2\\) where \\(j_{\\nu,n}\\) is the \\(n\\)-th zero of \\(J_\\nu\\). The eigenfunctions are \\(J_\\nu(\\sqrt{\\lambda_n}\\,x)\\). The orthogonality relation (with weight \\(w = x\\)) is</p>
        \\[\\int_0^R J_\\nu(j_{\\nu,m} x/R)\\,J_\\nu(j_{\\nu,n} x/R)\\,x\\,dx = \\frac{R^2}{2}[J_{\\nu+1}(j_{\\nu,n})]^2\\,\\delta_{mn}.\\]
    </div>
</div>

<h3>4. Hermite's Equation</h3>

<div class="env-block example">
    <div class="env-title">Hermite (Singular SL on \\(\\mathbb{R}\\))</div>
    <div class="env-body">
        <p>On \\((-\\infty, \\infty)\\) with \\(p(x) = e^{-x^2}\\), \\(q(x) = 0\\), \\(w(x) = e^{-x^2}\\):</p>
        \\[-\\frac{d}{dx}\\!\\left[e^{-x^2}u'\\right] = \\lambda\\,e^{-x^2}\\,u.\\]
        <p>The boundary condition is that \\(u(x)e^{-x^2/2} \\to 0\\) as \\(|x| \\to \\infty\\). The eigenvalues are \\(\\lambda_n = 2n\\), and the eigenfunctions are the <strong>Hermite polynomials</strong> \\(H_n(x)\\). These are fundamental in quantum mechanics (harmonic oscillator wavefunctions).</p>
    </div>
</div>

<h3>The Unifying Pattern</h3>

<table style="width:100%;border-collapse:collapse;margin:1em 0;">
<tr style="border-bottom:2px solid #30363d;">
    <th style="text-align:left;padding:6px;">Name</th>
    <th style="text-align:left;padding:6px;">\\(p(x)\\)</th>
    <th style="text-align:left;padding:6px;">\\(q(x)\\)</th>
    <th style="text-align:left;padding:6px;">\\(w(x)\\)</th>
    <th style="text-align:left;padding:6px;">Domain</th>
    <th style="text-align:left;padding:6px;">\\(\\lambda_n\\)</th>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px;">Fourier</td>
    <td style="padding:6px;">1</td>
    <td style="padding:6px;">0</td>
    <td style="padding:6px;">1</td>
    <td style="padding:6px;">\\([0,L]\\)</td>
    <td style="padding:6px;">\\((n\\pi/L)^2\\)</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px;">Legendre</td>
    <td style="padding:6px;">\\(1-x^2\\)</td>
    <td style="padding:6px;">0</td>
    <td style="padding:6px;">1</td>
    <td style="padding:6px;">\\([-1,1]\\)</td>
    <td style="padding:6px;">\\(n(n+1)\\)</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px;">Bessel</td>
    <td style="padding:6px;">\\(x\\)</td>
    <td style="padding:6px;">\\(\\nu^2/x\\)</td>
    <td style="padding:6px;">\\(x\\)</td>
    <td style="padding:6px;">\\([0,R]\\)</td>
    <td style="padding:6px;">\\((j_{\\nu,n}/R)^2\\)</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px;">Hermite</td>
    <td style="padding:6px;">\\(e^{-x^2}\\)</td>
    <td style="padding:6px;">0</td>
    <td style="padding:6px;">\\(e^{-x^2}\\)</td>
    <td style="padding:6px;">\\((-\\infty,\\infty)\\)</td>
    <td style="padding:6px;">\\(2n\\)</td>
</tr>
</table>

<div class="viz-placeholder" data-viz="viz-sl-examples"></div>
<div class="viz-placeholder" data-viz="viz-comparison"></div>
`,
            visualizations: [
                {
                    id: 'viz-sl-examples',
                    title: 'Classic SL Examples: Eigenfunctions and Weight Functions',
                    description: 'Toggle between Fourier, Legendre, Bessel, and Hermite to see how different SL problems produce different families of eigenfunctions. The dashed line shows the weight function \\(w(x)\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });
                        var mode = 0; // 0: Fourier, 1: Legendre, 2: Bessel, 3: Hermite
                        var modeNames = ['Fourier', 'Legendre', 'Bessel (\u03BD=0)', 'Hermite'];
                        var nShow = 4;

                        VizEngine.createButton(controls, 'Next Type', function() {
                            mode = (mode + 1) % 4;
                            draw();
                        });
                        VizEngine.createSlider(controls, 'Show n', 1, 6, nShow, 1, function(v) {
                            nShow = Math.round(v); draw();
                        });

                        // Legendre polynomials via recurrence
                        function legendreP(n, x) {
                            if (n === 0) return 1;
                            if (n === 1) return x;
                            var pm2 = 1, pm1 = x, pk;
                            for (var k = 2; k <= n; k++) {
                                pk = ((2 * k - 1) * x * pm1 - (k - 1) * pm2) / k;
                                pm2 = pm1;
                                pm1 = pk;
                            }
                            return pm1;
                        }

                        // Bessel J0 approximation via series
                        function besselJ0(x) {
                            var s = 0;
                            for (var k = 0; k < 20; k++) {
                                var fk = 1;
                                for (var j = 1; j <= k; j++) fk *= j;
                                s += Math.pow(-1, k) * Math.pow(x / 2, 2 * k) / (fk * fk);
                            }
                            return s;
                        }

                        // Zeros of J0 (precomputed)
                        var j0zeros = [2.4048, 5.5201, 8.6537, 11.7915, 14.9309, 18.0711];

                        // Hermite polynomials via recurrence
                        function hermiteH(n, x) {
                            if (n === 0) return 1;
                            if (n === 1) return 2 * x;
                            var hm2 = 1, hm1 = 2 * x, hk;
                            for (var k = 2; k <= n; k++) {
                                hk = 2 * x * hm1 - 2 * (k - 1) * hm2;
                                hm2 = hm1;
                                hm1 = hk;
                            }
                            return hm1;
                        }

                        var eigenColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple, viz.colors.green, viz.colors.pink];

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('SL Example: ' + modeNames[mode], viz.width / 2, 18, viz.colors.white, 14);

                            var plotTop = 55;
                            var plotBottom = 310;
                            var plotLeft = 60;
                            var plotRight = viz.width - 30;
                            var plotW = plotRight - plotLeft;
                            var plotH = plotBottom - plotTop;
                            var plotMid = (plotTop + plotBottom) / 2;
                            var steps = 300;

                            // Domain and function definitions per mode
                            var xMin, xMax, wFunc, eigenFuncs, eigenLabels;

                            if (mode === 0) { // Fourier
                                xMin = 0; xMax = 1;
                                wFunc = function() { return 1; };
                                eigenFuncs = [];
                                eigenLabels = [];
                                for (var fi = 1; fi <= nShow; fi++) {
                                    (function(nn) {
                                        eigenFuncs.push(function(x) { return Math.sin(nn * Math.PI * x); });
                                        eigenLabels.push('sin(' + nn + '\u03C0x)');
                                    })(fi);
                                }
                            } else if (mode === 1) { // Legendre
                                xMin = -1; xMax = 1;
                                wFunc = function() { return 1; };
                                eigenFuncs = [];
                                eigenLabels = [];
                                for (var li = 0; li < nShow; li++) {
                                    (function(nn) {
                                        eigenFuncs.push(function(x) { return legendreP(nn, x); });
                                        eigenLabels.push('P' + nn + '(x)');
                                    })(li);
                                }
                            } else if (mode === 2) { // Bessel
                                xMin = 0; xMax = 1;
                                wFunc = function(x) { return x; };
                                eigenFuncs = [];
                                eigenLabels = [];
                                for (var bi = 0; bi < nShow && bi < j0zeros.length; bi++) {
                                    (function(nn) {
                                        eigenFuncs.push(function(x) { return besselJ0(j0zeros[nn] * x); });
                                        eigenLabels.push('J\u2080(' + j0zeros[nn].toFixed(1) + 'x)');
                                    })(bi);
                                }
                            } else { // Hermite
                                xMin = -3; xMax = 3;
                                wFunc = function(x) { return Math.exp(-x * x); };
                                eigenFuncs = [];
                                eigenLabels = [];
                                for (var hi = 0; hi < nShow; hi++) {
                                    (function(nn) {
                                        // Normalized: multiply by exp(-x^2/2) for display
                                        eigenFuncs.push(function(x) {
                                            return hermiteH(nn, x) * Math.exp(-x * x / 2) / (Math.pow(2, nn) * 2);
                                        });
                                        eigenLabels.push('H' + nn + '\u00B7e^{-x\u00B2/2}');
                                    })(hi);
                                }
                            }

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotMid);
                            ctx.lineTo(plotRight, plotMid);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotTop);
                            ctx.lineTo(plotLeft, plotBottom);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText(xMin.toString(), plotLeft, plotMid + 14);
                            ctx.fillText(xMax.toString(), plotRight, plotMid + 14);

                            var amp = plotH * 0.38;

                            // Draw weight function (dashed)
                            ctx.strokeStyle = viz.colors.yellow;
                            ctx.lineWidth = 1.5;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            var wMax = 0;
                            for (var wi = 0; wi <= steps; wi++) {
                                var wx = xMin + (xMax - xMin) * wi / steps;
                                var wv = wFunc(wx);
                                if (wv > wMax) wMax = wv;
                            }
                            for (var wj = 0; wj <= steps; wj++) {
                                var wx2 = xMin + (xMax - xMin) * wj / steps;
                                var wv2 = wFunc(wx2);
                                var wNorm = wMax > 0 ? wv2 / wMax : 0;
                                var wsx = plotLeft + (wj / steps) * plotW;
                                var wsy = plotMid - wNorm * amp * 0.6;
                                if (wj === 0) ctx.moveTo(wsx, wsy);
                                else ctx.lineTo(wsx, wsy);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Draw eigenfunctions
                            for (var ei = 0; ei < eigenFuncs.length; ei++) {
                                var col = eigenColors[ei % eigenColors.length];
                                ctx.strokeStyle = col;
                                ctx.lineWidth = 2;
                                ctx.beginPath();

                                // Find max for normalization
                                var eMax = 0;
                                for (var ej = 0; ej <= steps; ej++) {
                                    var ex = xMin + (xMax - xMin) * ej / steps;
                                    var ev = Math.abs(eigenFuncs[ei](ex));
                                    if (isFinite(ev) && ev > eMax) eMax = ev;
                                }
                                var scale = eMax > 0.01 ? 1 / eMax : 1;

                                for (var ek = 0; ek <= steps; ek++) {
                                    var ex2 = xMin + (xMax - xMin) * ek / steps;
                                    var ev2 = eigenFuncs[ei](ex2) * scale;
                                    if (!isFinite(ev2)) { continue; }
                                    var esx = plotLeft + (ek / steps) * plotW;
                                    var esy = plotMid - ev2 * amp;
                                    if (ek === 0) ctx.moveTo(esx, esy);
                                    else ctx.lineTo(esx, esy);
                                }
                                ctx.stroke();
                            }

                            // Legend
                            var legY = plotBottom + 14;
                            var legSpacing = Math.min(90, (plotW) / eigenFuncs.length);
                            var legStartX = viz.width / 2 - (eigenFuncs.length * legSpacing) / 2;
                            for (var el = 0; el < eigenLabels.length; el++) {
                                var lx = legStartX + el * legSpacing;
                                ctx.fillStyle = eigenColors[el % eigenColors.length];
                                ctx.fillRect(lx, legY, 10, 10);
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.fillText(eigenLabels[el], lx + 14, legY + 8);
                            }

                            // Weight function label
                            ctx.fillStyle = viz.colors.yellow;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'right';
                            ctx.fillText('w(x) (dashed)', plotRight, plotTop - 4);
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-comparison',
                    title: 'Sturm Comparison Theorem',
                    description: 'The Sturm comparison theorem: if \\(q_1(x) \\leq q_2(x)\\), then the eigenfunctions of the problem with \\(q_2\\) oscillate at least as fast as those of \\(q_1\\). Increase \\(q\\) to see more oscillations for the same eigenvalue.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var lambda1 = 20;
                        var lambda2 = 50;

                        VizEngine.createSlider(controls, '\u03BB\u2081', 5, 80, lambda1, 1, function(v) {
                            lambda1 = Math.round(v); draw();
                        });
                        VizEngine.createSlider(controls, '\u03BB\u2082', 5, 80, lambda2, 1, function(v) {
                            lambda2 = Math.round(v); draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Comparison: Higher \u03BB \u2192 More Oscillations', viz.width / 2, 18, viz.colors.white, 14);

                            var plotTop = 55;
                            var plotBottom = 320;
                            var plotLeft = 60;
                            var plotRight = viz.width - 30;
                            var plotW = plotRight - plotLeft;
                            var plotH = plotBottom - plotTop;
                            var plotMid = (plotTop + plotBottom) / 2;
                            var steps = 400;
                            var amp = plotH * 0.35;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotMid);
                            ctx.lineTo(plotRight, plotMid);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(plotLeft, plotTop);
                            ctx.lineTo(plotLeft, plotBottom);
                            ctx.stroke();

                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('0', plotLeft, plotMid + 14);
                            ctx.fillText('\u03C0', plotRight, plotMid + 14);

                            // -u'' = lambda u on [0, pi], u(0) = u(pi) = 0
                            // Solution: sin(sqrt(lambda) x)
                            var sqrtL1 = Math.sqrt(lambda1);
                            var sqrtL2 = Math.sqrt(lambda2);

                            // First solution
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= steps; i++) {
                                var t = i / steps;
                                var x = t * Math.PI;
                                var y = Math.sin(sqrtL1 * x);
                                var sx = plotLeft + t * plotW;
                                var sy = plotMid - y * amp;
                                if (i === 0) ctx.moveTo(sx, sy);
                                else ctx.lineTo(sx, sy);
                            }
                            ctx.stroke();

                            // Second solution
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var j = 0; j <= steps; j++) {
                                var t2 = j / steps;
                                var x2 = t2 * Math.PI;
                                var y2 = Math.sin(sqrtL2 * x2);
                                var sx2 = plotLeft + t2 * plotW;
                                var sy2 = plotMid - y2 * amp;
                                if (j === 0) ctx.moveTo(sx2, sy2);
                                else ctx.lineTo(sx2, sy2);
                            }
                            ctx.stroke();

                            // Count zeros
                            function countZeros(sqrtLam) {
                                var cnt = 0;
                                for (var k = 1; k * Math.PI / sqrtLam < Math.PI - 0.01; k++) {
                                    cnt++;
                                }
                                return cnt;
                            }

                            var z1 = countZeros(sqrtL1);
                            var z2 = countZeros(sqrtL2);

                            // Legend
                            var legY = plotBottom + 16;
                            viz.screenText(
                                '\u03BB\u2081 = ' + lambda1 + '  (\u221A\u03BB\u2081 \u2248 ' + sqrtL1.toFixed(1) + ', zeros: ' + z1 + ')',
                                viz.width / 2, legY, viz.colors.blue, 12
                            );
                            viz.screenText(
                                '\u03BB\u2082 = ' + lambda2 + '  (\u221A\u03BB\u2082 \u2248 ' + sqrtL2.toFixed(1) + ', zeros: ' + z2 + ')',
                                viz.width / 2, legY + 20, viz.colors.teal, 12
                            );

                            if (lambda2 > lambda1) {
                                viz.screenText(
                                    '\u03BB\u2082 > \u03BB\u2081 \u21D2 solution with \u03BB\u2082 oscillates faster (more zeros)',
                                    viz.width / 2, legY + 42, viz.colors.orange, 11
                                );
                            } else if (lambda1 > lambda2) {
                                viz.screenText(
                                    '\u03BB\u2081 > \u03BB\u2082 \u21D2 solution with \u03BB\u2081 oscillates faster',
                                    viz.width / 2, legY + 42, viz.colors.orange, 11
                                );
                            } else {
                                viz.screenText(
                                    '\u03BB\u2081 = \u03BB\u2082 \u21D2 identical oscillation rate',
                                    viz.width / 2, legY + 42, viz.colors.orange, 11
                                );
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Write Legendre\'s equation \\((1-x^2)y\'\' - 2xy\' + n(n+1)y = 0\\) in Sturm-Liouville form and identify \\(p(x), q(x), w(x)\\) and the eigenvalues.',
                    hint: 'Recognize that \\(\\frac{d}{dx}[(1-x^2)y\'] = (1-x^2)y\'\' - 2xy\'\\).',
                    solution: 'The equation can be written as \\(-\\frac{d}{dx}[(1-x^2)y\'] = n(n+1)y\\). This is SL form with \\(p(x) = 1 - x^2\\), \\(q(x) = 0\\), \\(w(x) = 1\\), and eigenvalues \\(\\lambda_n = n(n+1)\\) for \\(n = 0, 1, 2, \\ldots\\). The problem is singular since \\(p(\\pm 1) = 0\\).'
                },
                {
                    question: 'The Chebyshev equation is \\((1-x^2)y\'\' - xy\' + n^2 y = 0\\) on \\((-1,1)\\). Put it in SL form. What is the weight function?',
                    hint: 'Divide by \\(1-x^2\\), compute the integrating factor \\(\\mu = \\exp(\\int \\frac{-x}{1-x^2}dx)\\).',
                    solution: 'Dividing by \\(1-x^2\\): \\(y\'\' - \\frac{x}{1-x^2}y\' + \\frac{n^2}{1-x^2}y = 0\\). The integrating factor: \\(\\mu = \\exp(\\int \\frac{-x}{1-x^2}dx) = \\exp(\\frac{1}{2}\\ln(1-x^2)) = \\sqrt{1-x^2}\\). So \\(p = \\sqrt{1-x^2}\\), \\(q = 0\\), \\(w = 1/\\sqrt{1-x^2}\\), and \\(\\lambda_n = n^2\\). The SL form: \\(-[\\sqrt{1-x^2}\\,y\']\'= n^2 \\frac{y}{\\sqrt{1-x^2}}\\). The Chebyshev polynomials \\(T_n(x)\\) are orthogonal with weight \\(w = (1-x^2)^{-1/2}\\).'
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
<h2>Looking Ahead: From Sturm-Liouville to Fourier Transforms</h2>

<p>Sturm-Liouville theory gives us a complete framework for expanding functions on <em>bounded</em> domains (or singular problems with discrete spectra). The eigenvalues are discrete, and the expansion is a sum.</p>

<p>But what happens on <em>unbounded</em> domains, where the spectrum becomes <strong>continuous</strong>? On \\(\\mathbb{R}\\), the "eigenvalue problem" \\(-u'' = \\lambda u\\) with no boundary conditions has solutions \\(e^{i\\xi x}\\) for every \\(\\xi \\in \\mathbb{R}\\), and the eigenfunction expansion becomes an integral:</p>

\\[
f(x) = \\frac{1}{2\\pi}\\int_{-\\infty}^{\\infty} \\hat{f}(\\xi)\\,e^{i\\xi x}\\,d\\xi, \\qquad \\hat{f}(\\xi) = \\int_{-\\infty}^{\\infty} f(x)\\,e^{-i\\xi x}\\,dx.
\\]

<p>This is the <strong>Fourier transform</strong>: the natural extension of Sturm-Liouville eigenfunction expansions to unbounded domains. The discrete sum \\(\\sum c_n \\phi_n\\) becomes a continuous integral \\(\\int \\hat{f}(\\xi) e^{i\\xi x}\\,d\\xi\\). Parseval's equality \\(\\sum c_n^2 = \\|f\\|^2\\) becomes Plancherel's theorem \\(\\int |\\hat{f}|^2\\,d\\xi = \\int |f|^2\\,dx\\).</p>

<h3>The Conceptual Bridge</h3>

<table style="width:100%;border-collapse:collapse;margin:1em 0;">
<tr style="border-bottom:2px solid #30363d;">
    <th style="text-align:left;padding:6px;">Bounded domain (SL)</th>
    <th style="text-align:left;padding:6px;">Unbounded domain (Fourier transform)</th>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px;">Discrete eigenvalues \\(\\lambda_n\\)</td>
    <td style="padding:6px;">Continuous spectrum \\(\\xi \\in \\mathbb{R}\\)</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px;">Eigenfunctions \\(\\phi_n(x)\\)</td>
    <td style="padding:6px;">"Eigenfunctions" \\(e^{i\\xi x}\\)</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px;">Fourier coefficients \\(c_n\\)</td>
    <td style="padding:6px;">Fourier transform \\(\\hat{f}(\\xi)\\)</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px;">Sum \\(\\sum c_n \\phi_n\\)</td>
    <td style="padding:6px;">Integral \\(\\int \\hat{f}\\,e^{i\\xi x}\\,d\\xi\\)</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:6px;">Parseval \\(\\sum c_n^2 = \\|f\\|^2\\)</td>
    <td style="padding:6px;">Plancherel \\(\\int |\\hat{f}|^2 = \\int |f|^2\\)</td>
</tr>
</table>

<div class="env-block remark">
    <div class="env-title">Preview</div>
    <div class="env-body">
        <p>In Chapter 15, we will develop the Fourier transform systematically and use it to solve PDEs on all of \\(\\mathbb{R}^n\\). The heat kernel, wave propagation in free space, and Laplace's equation in half-spaces will all yield to transform methods. The key advantage: convolutions become products, and PDEs become algebraic equations.</p>
    </div>
</div>
`,
            visualizations: [],
            exercises: []
        }
    ]
});
