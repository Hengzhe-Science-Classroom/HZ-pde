window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch08',
    number: 8,
    title: 'The Wave Equation on a Finite String',
    subtitle: 'Standing waves, harmonics, and the music of vibrating strings',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Motivation',
            content: `
<h2>From Infinite Strings to Bounded Domains</h2>

<div class="env-block intuition">
    <div class="env-title">Why Boundaries Matter</div>
    <div class="env-body">
        <p>In Chapter 7 we studied d'Alembert's formula on the whole real line: two traveling waves propagating freely without limit. But real strings (on a guitar, a piano, or a violin) are <em>clamped at both ends</em>. Waves reflect from these endpoints, interfere with themselves, and produce a fundamentally different phenomenon: <strong>standing waves</strong>. The pitch you hear when you pluck a string is determined by its length, tension, and density, all entering through the boundary conditions.</p>
    </div>
</div>

<p>We consider the wave equation on a finite interval \\(0 < x < L\\) with fixed endpoints:</p>

\\[
\\begin{cases}
u_{tt} = c^2 \\, u_{xx}, & 0 < x < L,\\; t > 0, \\\\[4pt]
u(0,t) = 0, \\quad u(L,t) = 0, & t > 0, \\\\[4pt]
u(x,0) = f(x), \\quad u_t(x,0) = g(x), & 0 < x < L.
\\end{cases}
\\]

<p>Here \\(c > 0\\) is the wave speed (determined by \\(c = \\sqrt{T/\\rho}\\), where \\(T\\) is the tension and \\(\\rho\\) is the linear density), \\(f(x)\\) is the initial displacement, and \\(g(x)\\) is the initial velocity. The boundary conditions \\(u(0,t) = u(L,t) = 0\\) say the string is pinned at both ends, which we call <strong>Dirichlet boundary conditions</strong>.</p>

<h3>Physical Intuition</h3>

<p>When you pluck a guitar string, you create an initial displacement \\(f(x)\\) with zero initial velocity \\(g(x)=0\\). The string vibrates, but the endpoints remain fixed. The resulting motion is a superposition of sinusoidal <em>modes</em>, each vibrating at a specific frequency. These are the harmonics that give the instrument its timbre.</p>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>The vibrating string problem is one of the oldest in mathematical physics. Daniel Bernoulli (1753) proposed that the general solution is a superposition of sinusoidal modes. Euler and d'Alembert objected, initiating a debate that was not resolved until Fourier's work in the 19th century. This controversy was one of the driving forces behind the development of Fourier analysis.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-standing-wave"></div>
`,
            visualizations: [
                {
                    id: 'viz-standing-wave',
                    title: 'Standing Wave: Single Mode',
                    description: 'A single normal mode \\(\\sin(n\\pi x/L)\\cos(n\\pi ct/L)\\). The string oscillates between fixed envelopes (dashed). Adjust the mode number \\(n\\) to see higher harmonics vibrate faster with more nodes.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 50, originY: 170, scale: 1
                        });

                        var modeN = 1;
                        var L = 460;
                        var amp = 110;
                        var speed = 1.5;

                        VizEngine.createSlider(controls, 'Mode n', 1, 8, modeN, 1, function(v) {
                            modeN = Math.round(v);
                        });

                        viz.animate(function(t) {
                            var ctx = viz.ctx;
                            viz.clear();

                            var time = t * 0.001 * speed;

                            // Draw boundary
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.moveTo(50, 170);
                            ctx.lineTo(510, 170);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Fixed endpoints
                            ctx.fillStyle = viz.colors.white;
                            ctx.beginPath(); ctx.arc(50, 170, 5, 0, Math.PI * 2); ctx.fill();
                            ctx.beginPath(); ctx.arc(510, 170, 5, 0, Math.PI * 2); ctx.fill();

                            // Envelope (dashed)
                            ctx.strokeStyle = viz.colors.text + '44';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([3, 5]);
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var frac = i / 200;
                                var px = 50 + frac * L;
                                var py = 170 - amp * Math.sin(modeN * Math.PI * frac);
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var frac = i / 200;
                                var px = 50 + frac * L;
                                var py = 170 + amp * Math.sin(modeN * Math.PI * frac);
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Standing wave
                            var omega = modeN * Math.PI * speed;
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 200; i++) {
                                var frac = i / 200;
                                var px = 50 + frac * L;
                                var py = 170 - amp * Math.sin(modeN * Math.PI * frac) * Math.cos(omega * time);
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Node markers
                            ctx.fillStyle = viz.colors.red;
                            for (var k = 0; k <= modeN; k++) {
                                var nx = 50 + (k / modeN) * L;
                                ctx.beginPath(); ctx.arc(nx, 170, 3, 0, Math.PI * 2); ctx.fill();
                            }

                            // Labels
                            viz.screenText('Mode n = ' + modeN, viz.width / 2, 20, viz.colors.white, 15);
                            viz.screenText(modeN + ' half-wavelength' + (modeN > 1 ? 's' : '') + ' fit in the string', viz.width / 2, 320, viz.colors.text, 11);
                            viz.screenText('x = 0', 50, 195, viz.colors.text, 10);
                            viz.screenText('x = L', 510, 195, viz.colors.text, 10);

                            // Frequency label
                            viz.screenText('Frequency: ' + modeN + ' \u00D7 f\u2081', viz.width / 2, 38, viz.colors.teal, 12);
                        });

                        return viz;
                    }
                }
            ],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Separation of Variables
        // ================================================================
        {
            id: 'sec-separation',
            title: 'Separation of Variables',
            content: `
<h2>Separation of Variables</h2>

<div class="env-block intuition">
    <div class="env-title">The Central Idea</div>
    <div class="env-body">
        <p>We look for solutions of the special form \\(u(x,t) = X(x)\\,T(t)\\), where the spatial part \\(X\\) depends only on \\(x\\) and the temporal part \\(T\\) depends only on \\(t\\). Substituting into the PDE forces both sides to equal a constant, reducing the problem to two ordinary differential equations.</p>
    </div>
</div>

<h3>The Separation Argument</h3>

<p>Assume \\(u(x,t) = X(x)\\,T(t)\\). Substituting into \\(u_{tt} = c^2 u_{xx}\\):</p>

\\[
X(x)\\,T''(t) = c^2\\,X''(x)\\,T(t).
\\]

<p>Dividing both sides by \\(c^2 X(x) T(t)\\) (assuming these are nonzero):</p>

\\[
\\frac{T''(t)}{c^2\\,T(t)} = \\frac{X''(x)}{X(x)}.
\\]

<p>The left side depends only on \\(t\\), the right side only on \\(x\\). Since \\(x\\) and \\(t\\) are independent variables, both sides must equal the same constant, which we call \\(-\\lambda\\):</p>

\\[
\\frac{X''(x)}{X(x)} = -\\lambda, \\qquad \\frac{T''(t)}{c^2\\,T(t)} = -\\lambda.
\\]

<h3>The Eigenvalue Problem for \\(X\\)</h3>

<p>The boundary conditions \\(u(0,t) = u(L,t) = 0\\) require \\(X(0) = 0\\) and \\(X(L) = 0\\). So \\(X\\) satisfies the <strong>eigenvalue problem</strong>:</p>

\\[
X''(x) + \\lambda\\,X(x) = 0, \\qquad X(0) = 0, \\quad X(L) = 0.
\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 8.1 (Eigenvalues and Eigenfunctions)</div>
    <div class="env-body">
        <p>The eigenvalue problem \\(X'' + \\lambda X = 0\\) with \\(X(0) = X(L) = 0\\) has nontrivial solutions only for</p>
        \\[
        \\lambda_n = \\left(\\frac{n\\pi}{L}\\right)^2, \\quad n = 1, 2, 3, \\ldots
        \\]
        <p>with corresponding eigenfunctions</p>
        \\[
        X_n(x) = \\sin\\!\\left(\\frac{n\\pi x}{L}\\right).
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof</div>
    <div class="env-body">
        <p><strong>Case 1: \\(\\lambda < 0\\).</strong> Write \\(\\lambda = -\\mu^2\\) with \\(\\mu > 0\\). Then \\(X'' - \\mu^2 X = 0\\), whose general solution is \\(X = A e^{\\mu x} + B e^{-\\mu x}\\). The boundary conditions \\(X(0) = X(L) = 0\\) force \\(A = B = 0\\). No nontrivial solution.</p>
        <p><strong>Case 2: \\(\\lambda = 0\\).</strong> Then \\(X'' = 0\\), so \\(X = Ax + B\\). The conditions give \\(B = 0\\) and \\(A \\cdot L = 0\\), hence \\(A = 0\\). Trivial.</p>
        <p><strong>Case 3: \\(\\lambda > 0\\).</strong> Write \\(\\lambda = \\mu^2\\). Then \\(X = A\\cos(\\mu x) + B\\sin(\\mu x)\\). From \\(X(0) = 0\\): \\(A = 0\\). From \\(X(L) = 0\\): \\(B\\sin(\\mu L) = 0\\). For \\(B \\neq 0\\), we need \\(\\sin(\\mu L) = 0\\), i.e. \\(\\mu L = n\\pi\\), giving \\(\\mu_n = n\\pi/L\\) and \\(\\lambda_n = (n\\pi/L)^2\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<h3>The ODE for \\(T\\)</h3>

<p>With \\(\\lambda = \\lambda_n\\), the temporal equation becomes:</p>

\\[
T''(t) + c^2 \\lambda_n\\, T(t) = 0 \\quad \\Longrightarrow \\quad T''(t) + \\omega_n^2\\, T(t) = 0,
\\]

<p>where \\(\\omega_n = cn\\pi/L\\) is the <strong>angular frequency</strong> of the \\(n\\)-th mode. The general solution is:</p>

\\[
T_n(t) = a_n \\cos(\\omega_n t) + b_n \\sin(\\omega_n t).
\\]

<div class="env-block definition">
    <div class="env-title">Definition (Natural Frequencies)</div>
    <div class="env-body">
        <p>The <strong>natural frequencies</strong> of the vibrating string are</p>
        \\[
        f_n = \\frac{\\omega_n}{2\\pi} = \\frac{nc}{2L}, \\qquad n = 1, 2, 3, \\ldots
        \\]
        <p>The lowest frequency \\(f_1 = c/(2L)\\) is the <strong>fundamental</strong>. All higher frequencies \\(f_n = n f_1\\) are integer multiples of the fundamental; they are called <strong>harmonics</strong> or <strong>overtones</strong>.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-harmonics"></div>
`,
            visualizations: [
                {
                    id: 'viz-harmonics',
                    title: 'The First Four Harmonics',
                    description: 'The fundamental (n=1) and the first three overtones (n=2,3,4) displayed simultaneously. Higher modes oscillate faster and have more nodes. Each mode has frequency \\(f_n = n \\cdot f_1\\).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 0, originY: 0, scale: 1
                        });

                        var speed = 1.0;
                        VizEngine.createSlider(controls, 'Speed', 0.2, 3.0, speed, 0.1, function(v) {
                            speed = v;
                        });

                        var modeColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple];
                        var modeLabels = ['n = 1 (fundamental)', 'n = 2 (2nd harmonic)', 'n = 3 (3rd harmonic)', 'n = 4 (4th harmonic)'];

                        viz.animate(function(t) {
                            viz.clear();
                            var ctx = viz.ctx;
                            var time = t * 0.001 * speed;

                            for (var mode = 0; mode < 4; mode++) {
                                var n = mode + 1;
                                var rowH = 90;
                                var cy = 55 + mode * rowH;
                                var leftX = 80;
                                var rightX = 490;
                                var segW = rightX - leftX;
                                var amp = 30;

                                // Label
                                ctx.fillStyle = modeColors[mode];
                                ctx.font = '11px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.textBaseline = 'middle';
                                ctx.fillText(modeLabels[mode], leftX, cy - 38);

                                // Equilibrium line
                                ctx.strokeStyle = viz.colors.grid;
                                ctx.lineWidth = 0.5;
                                ctx.beginPath();
                                ctx.moveTo(leftX, cy);
                                ctx.lineTo(rightX, cy);
                                ctx.stroke();

                                // Endpoints
                                ctx.fillStyle = viz.colors.white;
                                ctx.beginPath(); ctx.arc(leftX, cy, 3, 0, Math.PI * 2); ctx.fill();
                                ctx.beginPath(); ctx.arc(rightX, cy, 3, 0, Math.PI * 2); ctx.fill();

                                // Standing wave
                                var omega = n * Math.PI * speed;
                                ctx.strokeStyle = modeColors[mode];
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                for (var i = 0; i <= 200; i++) {
                                    var frac = i / 200;
                                    var px = leftX + frac * segW;
                                    var py = cy - amp * Math.sin(n * Math.PI * frac) * Math.cos(omega * time);
                                    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                                }
                                ctx.stroke();

                                // Node dots
                                ctx.fillStyle = viz.colors.red + '88';
                                for (var k = 1; k < n; k++) {
                                    var nx = leftX + (k / n) * segW;
                                    ctx.beginPath(); ctx.arc(nx, cy, 3, 0, Math.PI * 2); ctx.fill();
                                }
                            }

                            // Legend
                            viz.screenText('Red dots = nodes (points that never move)', viz.width / 2, 385, viz.colors.text, 10);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that for \\(\\lambda \\leq 0\\), the only solution of \\(X\'\' + \\lambda X = 0\\) with \\(X(0) = X(L) = 0\\) is the trivial solution \\(X \\equiv 0\\).',
                    hint: 'For \\(\\lambda = 0\\), the general solution is linear. For \\(\\lambda < 0\\), the solutions are exponentials (or hyperbolic sines and cosines). In both cases, impose the boundary conditions.',
                    solution: 'For \\(\\lambda = 0\\): \\(X = Ax + B\\). \\(X(0) = 0 \\Rightarrow B = 0\\), \\(X(L) = 0 \\Rightarrow AL = 0 \\Rightarrow A = 0\\). For \\(\\lambda = -\\mu^2 < 0\\): \\(X = A\\cosh(\\mu x) + B\\sinh(\\mu x)\\). \\(X(0) = 0 \\Rightarrow A = 0\\). \\(X(L) = B\\sinh(\\mu L) = 0\\). Since \\(\\mu > 0\\), \\(\\sinh(\\mu L) > 0\\), so \\(B = 0\\).'
                },
                {
                    question: 'A string of length \\(L = 1\\) m has wave speed \\(c = 100\\) m/s. What are the first three natural frequencies (in Hz)?',
                    hint: 'Use \\(f_n = nc/(2L)\\).',
                    solution: '\\(f_1 = 1 \\cdot 100/(2 \\cdot 1) = 50\\) Hz, \\(f_2 = 2 \\cdot 50 = 100\\) Hz, \\(f_3 = 3 \\cdot 50 = 150\\) Hz. These are the fundamental and the first two overtones.'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Normal Modes
        // ================================================================
        {
            id: 'sec-modes',
            title: 'Normal Modes',
            content: `
<h2>Normal Modes</h2>

<p>Each separated solution is a <strong>normal mode</strong> (or standing wave):</p>

\\[
u_n(x,t) = \\sin\\!\\left(\\frac{n\\pi x}{L}\\right)\\!\\left[a_n \\cos\\!\\left(\\frac{n\\pi c\\,t}{L}\\right) + b_n \\sin\\!\\left(\\frac{n\\pi c\\,t}{L}\\right)\\right].
\\]

<div class="env-block definition">
    <div class="env-title">Definition (Normal Mode / Standing Wave)</div>
    <div class="env-body">
        <p>A <strong>normal mode</strong> of the vibrating string is a solution of the form</p>
        \\[
        u_n(x,t) = X_n(x)\\,T_n(t) = \\sin\\!\\left(\\frac{n\\pi x}{L}\\right)\\cos(\\omega_n t + \\phi_n),
        \\]
        <p>where \\(\\omega_n = n\\pi c/L\\) and \\(\\phi_n\\) is a phase. Every point on the string oscillates in phase (or exactly out of phase); the spatial pattern does not travel. The points where \\(\\sin(n\\pi x/L) = 0\\) are called <strong>nodes</strong>; the points of maximum amplitude are <strong>antinodes</strong>.</p>
    </div>
</div>

<h3>Nodes and Antinodes</h3>

<p>The \\(n\\)-th mode has:</p>
<ul>
    <li><strong>Nodes</strong> at \\(x = kL/n\\) for \\(k = 0, 1, \\ldots, n\\). These are \\(n+1\\) points (including the endpoints) that remain stationary.</li>
    <li><strong>Antinodes</strong> at \\(x = (2k+1)L/(2n)\\) for \\(k = 0, 1, \\ldots, n-1\\). These are the \\(n\\) points of maximum displacement.</li>
</ul>

<h3>Why "Standing Wave"?</h3>

<p>Using the product-to-sum identity, we can rewrite a standing wave as two traveling waves:</p>

\\[
\\sin\\!\\left(\\frac{n\\pi x}{L}\\right)\\cos\\!\\left(\\frac{n\\pi ct}{L}\\right) = \\frac{1}{2}\\left[\\sin\\!\\left(\\frac{n\\pi(x - ct)}{L}\\right) + \\sin\\!\\left(\\frac{n\\pi(x + ct)}{L}\\right)\\right].
\\]

<p>A standing wave is the superposition of a right-traveling and a left-traveling wave with the same amplitude. Their constructive and destructive interference creates the fixed nodal pattern.</p>

<div class="env-block remark">
    <div class="env-title">Musical Intervals</div>
    <div class="env-body">
        <p>The frequency ratios between modes give the musical intervals of just intonation: \\(f_2/f_1 = 2\\) (octave), \\(f_3/f_2 = 3/2\\) (perfect fifth), \\(f_4/f_3 = 4/3\\) (perfect fourth). A vibrating string naturally produces the harmonic series, which is why it sounds musical. Instruments with inharmonic overtones (like bells or drums) have a more complex, less "pure" timbre.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-plucked-finite"></div>
`,
            visualizations: [
                {
                    id: 'viz-plucked-finite',
                    title: 'Plucked String via Fourier',
                    description: 'A string plucked at a specified point. The initial shape is a triangle, and the motion is computed from its Fourier sine series. Adjust the pluck position and the number of modes included in the sum.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 0, originY: 0, scale: 1
                        });

                        var pluckPos = 0.3;
                        var numModes = 12;
                        var speed = 1.0;

                        VizEngine.createSlider(controls, 'Pluck position', 0.1, 0.9, pluckPos, 0.05, function(v) {
                            pluckPos = v;
                            computeCoeffs();
                        });
                        VizEngine.createSlider(controls, 'Modes', 1, 30, numModes, 1, function(v) {
                            numModes = Math.round(v);
                        });
                        VizEngine.createSlider(controls, 'Speed', 0.2, 3.0, speed, 0.1, function(v) {
                            speed = v;
                        });

                        var coeffs = [];
                        function computeCoeffs() {
                            coeffs = [];
                            var p = pluckPos;
                            for (var n = 1; n <= 30; n++) {
                                // Fourier sine coefficients for triangle pluck at position p with height 1
                                // f(x) = x/p for 0<x<p, f(x) = (1-x)/(1-p) for p<x<1
                                var bn = 2 * Math.sin(n * Math.PI * p) / (n * n * Math.PI * Math.PI * p * (1 - p));
                                coeffs.push(bn);
                            }
                        }
                        computeCoeffs();

                        var leftX = 60, rightX = 500, cy = 180;
                        var segW = rightX - leftX;
                        var amp = 100;

                        viz.animate(function(t) {
                            viz.clear();
                            var ctx = viz.ctx;
                            var time = t * 0.001 * speed;

                            // Equilibrium
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            ctx.beginPath();
                            ctx.moveTo(leftX, cy);
                            ctx.lineTo(rightX, cy);
                            ctx.stroke();

                            // Endpoints
                            ctx.fillStyle = viz.colors.white;
                            ctx.beginPath(); ctx.arc(leftX, cy, 4, 0, Math.PI * 2); ctx.fill();
                            ctx.beginPath(); ctx.arc(rightX, cy, 4, 0, Math.PI * 2); ctx.fill();

                            // Initial shape (faint)
                            ctx.strokeStyle = viz.colors.text + '33';
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(leftX, cy);
                            ctx.lineTo(leftX + pluckPos * segW, cy - amp);
                            ctx.lineTo(rightX, cy);
                            ctx.stroke();

                            // Pluck position marker
                            ctx.fillStyle = viz.colors.orange + '88';
                            ctx.beginPath();
                            ctx.arc(leftX + pluckPos * segW, cy, 4, 0, Math.PI * 2);
                            ctx.fill();

                            // Compute string shape
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var frac = i / 300;
                                var y = 0;
                                for (var n = 1; n <= numModes; n++) {
                                    var omega = n * Math.PI * speed;
                                    y += coeffs[n - 1] * Math.sin(n * Math.PI * frac) * Math.cos(omega * time);
                                }
                                var px = leftX + frac * segW;
                                var py = cy - y * amp;
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Labels
                            viz.screenText('Plucked String: ' + numModes + ' mode' + (numModes > 1 ? 's' : ''), viz.width / 2, 20, viz.colors.white, 14);
                            viz.screenText('Pluck at x/L = ' + pluckPos.toFixed(2), viz.width / 2, 340, viz.colors.orange, 11);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Verify the identity: \\(\\sin(n\\pi x/L)\\cos(n\\pi ct/L) = \\tfrac{1}{2}[\\sin(n\\pi(x-ct)/L) + \\sin(n\\pi(x+ct)/L)]\\).',
                    hint: 'Use the product-to-sum formula: \\(\\sin A \\cos B = \\frac{1}{2}[\\sin(A+B) + \\sin(A-B)]\\).',
                    solution: 'Let \\(A = n\\pi x/L\\) and \\(B = n\\pi ct/L\\). Then \\(\\sin A \\cos B = \\frac{1}{2}[\\sin(A+B) + \\sin(A-B)] = \\frac{1}{2}[\\sin(n\\pi(x+ct)/L) + \\sin(n\\pi(x-ct)/L)]\\). \\(\\checkmark\\)'
                },
                {
                    question: 'The \\(n\\)-th mode of a string of length \\(L = 2\\) has nodes at which positions? List them for \\(n = 5\\).',
                    hint: 'Nodes occur where \\(\\sin(n\\pi x/L) = 0\\), i.e., at \\(x = kL/n\\) for integer \\(k\\).',
                    solution: 'For \\(n = 5\\), \\(L = 2\\): nodes at \\(x = 0, 2/5, 4/5, 6/5, 8/5, 2\\), i.e., at \\(x = 0, 0.4, 0.8, 1.2, 1.6, 2.0\\). There are 6 nodes (including endpoints) and 5 antinodes.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: General Solution
        // ================================================================
        {
            id: 'sec-general',
            title: 'General Solution',
            content: `
<h2>General Solution by Superposition</h2>

<div class="env-block intuition">
    <div class="env-title">Bernoulli's Principle of Superposition</div>
    <div class="env-body">
        <p>Since the wave equation is linear, any finite (or infinite) sum of normal modes is also a solution. Daniel Bernoulli's great insight was that the <em>general</em> solution is an infinite superposition of modes, with coefficients determined by the initial conditions.</p>
    </div>
</div>

<div class="env-block theorem">
    <div class="env-title">Theorem 8.2 (General Solution on a Finite String)</div>
    <div class="env-body">
        <p>The solution of the wave equation with Dirichlet boundary conditions and initial data \\(u(x,0) = f(x)\\), \\(u_t(x,0) = g(x)\\) is</p>
        \\[
        u(x,t) = \\sum_{n=1}^{\\infty} \\sin\\!\\left(\\frac{n\\pi x}{L}\\right)\\!\\left[a_n \\cos\\!\\left(\\frac{n\\pi ct}{L}\\right) + b_n \\sin\\!\\left(\\frac{n\\pi ct}{L}\\right)\\right],
        \\]
        <p>where the Fourier sine coefficients are</p>
        \\[
        a_n = \\frac{2}{L}\\int_0^L f(x)\\sin\\!\\left(\\frac{n\\pi x}{L}\\right)dx, \\qquad
        b_n = \\frac{2}{n\\pi c}\\int_0^L g(x)\\sin\\!\\left(\\frac{n\\pi x}{L}\\right)dx.
        \\]
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Derivation of the Coefficients</div>
    <div class="env-body">
        <p>At \\(t = 0\\):</p>
        \\[
        u(x,0) = \\sum_{n=1}^{\\infty} a_n \\sin\\!\\left(\\frac{n\\pi x}{L}\\right) = f(x).
        \\]
        <p>This is exactly the Fourier sine series of \\(f\\) on \\([0,L]\\), so \\(a_n\\) is the standard Fourier sine coefficient.</p>
        <p>Differentiating in \\(t\\) and setting \\(t = 0\\):</p>
        \\[
        u_t(x,0) = \\sum_{n=1}^{\\infty} \\frac{n\\pi c}{L}\\,b_n \\sin\\!\\left(\\frac{n\\pi x}{L}\\right) = g(x).
        \\]
        <p>So \\((n\\pi c/L)\\,b_n\\) is the \\(n\\)-th Fourier sine coefficient of \\(g\\), giving the formula for \\(b_n\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Plucked String</div>
    <div class="env-body">
        <p>A string of length \\(L\\) is plucked at the midpoint with height \\(h\\), so \\(g(x) = 0\\) and</p>
        \\[
        f(x) = \\begin{cases} 2hx/L, & 0 \\le x \\le L/2, \\\\ 2h(L-x)/L, & L/2 \\le x \\le L. \\end{cases}
        \\]
        <p>Since \\(g = 0\\), all \\(b_n = 0\\). Computing \\(a_n\\) gives</p>
        \\[
        a_n = \\frac{8h}{n^2\\pi^2}\\sin\\!\\left(\\frac{n\\pi}{2}\\right) = \\begin{cases} (-1)^{(n-1)/2}\\,\\frac{8h}{n^2\\pi^2}, & n \\text{ odd}, \\\\ 0, & n \\text{ even}. \\end{cases}
        \\]
        <p>Even modes are absent because the initial shape has a symmetry that is orthogonal to even sine functions. The pluck at the midpoint excites only odd harmonics.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-mode-energy"></div>
`,
            visualizations: [
                {
                    id: 'viz-mode-energy',
                    title: 'Energy in Each Mode',
                    description: 'When a string is plucked, the initial energy distributes among the modes. This bar chart shows the energy \\(E_n \\propto a_n^2\\) in each mode for a triangular pluck. Adjust the pluck position to see how it controls which modes are excited.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 340,
                            originX: 0, originY: 0, scale: 1
                        });

                        var pluckPos = 0.5;
                        var maxN = 16;

                        VizEngine.createSlider(controls, 'Pluck position x/L', 0.05, 0.95, pluckPos, 0.05, function(v) {
                            pluckPos = v;
                            draw();
                        });

                        function computeCoeff(n, p) {
                            return 2 * Math.sin(n * Math.PI * p) / (n * n * Math.PI * Math.PI * p * (1 - p));
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Mode Energy Distribution', viz.width / 2, 18, viz.colors.white, 14);
                            viz.screenText('Pluck at x/L = ' + pluckPos.toFixed(2), viz.width / 2, 36, viz.colors.orange, 11);

                            // Compute energies
                            var energies = [];
                            var maxE = 0;
                            for (var n = 1; n <= maxN; n++) {
                                var an = computeCoeff(n, pluckPos);
                                var en = an * an;
                                energies.push(en);
                                if (en > maxE) maxE = en;
                            }
                            if (maxE < 1e-12) maxE = 1;

                            // Bar chart
                            var chartL = 60, chartR = 530, chartB = 290, chartT = 60;
                            var barW = (chartR - chartL) / maxN - 4;

                            // Axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(chartL, chartB);
                            ctx.lineTo(chartR, chartB);
                            ctx.stroke();

                            for (var n = 1; n <= maxN; n++) {
                                var x = chartL + (n - 0.5) * (chartR - chartL) / maxN;
                                var h = (energies[n - 1] / maxE) * (chartB - chartT);
                                var barColor = energies[n - 1] / maxE > 0.01 ? viz.colors.blue : viz.colors.text + '44';

                                ctx.fillStyle = barColor;
                                ctx.fillRect(x - barW / 2, chartB - h, barW, h);

                                // Label
                                ctx.fillStyle = viz.colors.text;
                                ctx.font = '10px -apple-system,sans-serif';
                                ctx.textAlign = 'center';
                                ctx.textBaseline = 'top';
                                ctx.fillText(n.toString(), x, chartB + 4);
                            }

                            // Axis labels
                            viz.screenText('Mode number n', (chartL + chartR) / 2, chartB + 24, viz.colors.text, 11);
                            ctx.save();
                            ctx.translate(20, (chartT + chartB) / 2);
                            ctx.rotate(-Math.PI / 2);
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '11px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Energy (relative)', 0, 0);
                            ctx.restore();

                            // Note about missing modes
                            var missing = [];
                            for (var n = 1; n <= maxN; n++) {
                                if (energies[n - 1] / maxE < 0.001) missing.push(n);
                            }
                            if (missing.length > 0 && missing.length <= 8) {
                                viz.screenText('Suppressed modes: ' + missing.join(', '), viz.width / 2, chartB + 44, viz.colors.red, 10);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Compute \\(a_n\\) for the plucked string with the initial displacement \\(f(x) = \\sin(3\\pi x/L)\\) and \\(g(x) = 0\\). What is the solution \\(u(x,t)\\)?',
                    hint: 'The initial condition is already a single eigenfunction. The Fourier sine coefficients are determined by orthogonality.',
                    solution: 'Since \\(\\sin(3\\pi x/L)\\) is exactly the eigenfunction \\(X_3\\), we have \\(a_3 = 1\\) and \\(a_n = 0\\) for \\(n \\neq 3\\). All \\(b_n = 0\\). So \\(u(x,t) = \\sin(3\\pi x/L)\\cos(3\\pi ct/L)\\). The string vibrates as a pure third harmonic.'
                },
                {
                    question: 'If a string is plucked at \\(x = L/3\\), which modes are absent? Explain physically.',
                    hint: 'A mode \\(n\\) is absent when \\(\\sin(n\\pi \\cdot L/3 / L) = 0\\), i.e. when \\(\\sin(n\\pi/3) = 0\\).',
                    solution: '\\(\\sin(n\\pi/3) = 0\\) when \\(n\\pi/3\\) is a multiple of \\(\\pi\\), i.e., \\(n = 3, 6, 9, \\ldots\\). Modes \\(n = 3k\\) are absent. Physically, these modes have a node at \\(x = L/3\\), so they are orthogonal to the triangular pluck centered there and cannot be excited.'
                },
            ]
        },

        // ================================================================
        // SECTION 5: Forced Vibrations
        // ================================================================
        {
            id: 'sec-forced',
            title: 'Forced Vibrations',
            content: `
<h2>Forced Vibrations and Resonance</h2>

<div class="env-block intuition">
    <div class="env-title">Pushing a Swing</div>
    <div class="env-body">
        <p>When you push a swing at its natural frequency, the amplitude grows without bound (in the absence of friction). The same phenomenon occurs for a vibrating string driven by a periodic external force. If the forcing frequency matches a natural frequency of the string, the response grows linearly in time: this is <strong>resonance</strong>.</p>
    </div>
</div>

<p>Consider the forced wave equation:</p>

\\[
u_{tt} = c^2 u_{xx} + F(x,t), \\qquad u(0,t) = u(L,t) = 0,
\\]

<p>with zero initial data \\(u(x,0) = u_t(x,0) = 0\\). We expand the forcing term in eigenfunctions:</p>

\\[
F(x,t) = \\sum_{n=1}^{\\infty} F_n(t)\\sin\\!\\left(\\frac{n\\pi x}{L}\\right), \\quad \\text{where } F_n(t) = \\frac{2}{L}\\int_0^L F(x,t)\\sin\\!\\left(\\frac{n\\pi x}{L}\\right)dx.
\\]

<p>Writing \\(u(x,t) = \\sum_n T_n(t)\\sin(n\\pi x/L)\\), the PDE becomes a family of forced oscillator equations:</p>

\\[
T_n''(t) + \\omega_n^2\\,T_n(t) = F_n(t), \\qquad \\omega_n = \\frac{n\\pi c}{L}.
\\]

<h3>Resonance</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 8.3 (Resonance for the Wave Equation)</div>
    <div class="env-body">
        <p>If \\(F(x,t) = A\\sin(n_0\\pi x/L)\\cos(\\Omega t)\\) and \\(\\Omega \\neq \\omega_n\\) for all \\(n\\), the steady-state response is bounded. But if \\(\\Omega = \\omega_{n_0} = n_0\\pi c/L\\) (the forcing frequency matches a natural frequency), the response grows linearly:</p>
        \\[
        u(x,t) = \\frac{A}{2\\omega_{n_0}}\\,t\\,\\sin\\!\\left(\\frac{n_0\\pi x}{L}\\right)\\sin(\\omega_{n_0}\\,t).
        \\]
        <p>The amplitude increases without bound as \\(t \\to \\infty\\). This is <strong>pure resonance</strong>.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Near-Resonance Beats</div>
    <div class="env-body">
        <p>When the forcing frequency \\(\\Omega\\) is close to but not equal to \\(\\omega_n\\), the response exhibits <strong>beats</strong>: a slow amplitude modulation at frequency \\(|\\Omega - \\omega_n|/2\\). This is the "wah-wah" sound you hear when two similar tuning forks vibrate near each other.</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-forced-vibration"></div>

<div class="viz-placeholder" data-viz="viz-musical-string"></div>
`,
            visualizations: [
                {
                    id: 'viz-forced-vibration',
                    title: 'Forced Vibration and Resonance',
                    description: 'A string driven by a sinusoidal force. When the forcing frequency \\(\\Omega\\) matches a natural frequency \\(\\omega_n\\), the amplitude grows without bound (resonance). Near-resonance produces beats.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 360,
                            originX: 0, originY: 0, scale: 1
                        });

                        var omegaRatio = 1.0;
                        var modeN = 1;

                        VizEngine.createSlider(controls, 'Mode n', 1, 4, modeN, 1, function(v) {
                            modeN = Math.round(v);
                        });
                        VizEngine.createSlider(controls, '\u03A9/\u03C9\u2099', 0.5, 2.0, omegaRatio, 0.01, function(v) {
                            omegaRatio = v;
                        });

                        var leftX = 60, rightX = 500, cy = 180;
                        var segW = rightX - leftX;
                        var amp = 80;

                        viz.animate(function(t) {
                            viz.clear();
                            var ctx = viz.ctx;
                            var time = t * 0.001 * 0.8;
                            var omegaN = modeN * Math.PI;
                            var Omega = omegaRatio * omegaN;

                            // Compute response
                            var response;
                            var isResonance = Math.abs(omegaRatio - 1.0) < 0.02;

                            if (isResonance) {
                                // Resonance: grows as t*sin(wt)
                                response = function(x, tt) {
                                    var spatial = Math.sin(modeN * Math.PI * x);
                                    var temporal = 0.5 * tt * Math.sin(omegaN * tt);
                                    return spatial * temporal;
                                };
                            } else {
                                // Non-resonance: bounded beats
                                response = function(x, tt) {
                                    var spatial = Math.sin(modeN * Math.PI * x);
                                    var temporal = (Math.cos(Omega * tt) - Math.cos(omegaN * tt)) / (omegaN * omegaN - Omega * Omega);
                                    return spatial * temporal;
                                };
                            }

                            // Equilibrium
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            ctx.beginPath();
                            ctx.moveTo(leftX, cy);
                            ctx.lineTo(rightX, cy);
                            ctx.stroke();

                            // Endpoints
                            ctx.fillStyle = viz.colors.white;
                            ctx.beginPath(); ctx.arc(leftX, cy, 4, 0, Math.PI * 2); ctx.fill();
                            ctx.beginPath(); ctx.arc(rightX, cy, 4, 0, Math.PI * 2); ctx.fill();

                            // String shape
                            var maxVal = 0;
                            ctx.strokeStyle = isResonance ? viz.colors.red : viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            for (var i = 0; i <= 300; i++) {
                                var frac = i / 300;
                                var val = response(frac, time);
                                if (Math.abs(val) > maxVal) maxVal = Math.abs(val);
                                var scale = isResonance ? Math.min(amp, amp / (1 + 0.1 * time)) : amp;
                                var px = leftX + frac * segW;
                                var py = cy - val * scale * (isResonance ? 2 : omegaN * omegaN * 0.3);
                                // Clamp
                                py = Math.max(30, Math.min(330, py));
                                i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            // Labels
                            var status = isResonance ? 'RESONANCE (\u03A9 = \u03C9\u2099)' : '\u03A9/\u03C9\u2099 = ' + omegaRatio.toFixed(2);
                            var statusColor = isResonance ? viz.colors.red : viz.colors.teal;
                            viz.screenText('Forced Vibration: mode n = ' + modeN, viz.width / 2, 18, viz.colors.white, 14);
                            viz.screenText(status, viz.width / 2, 38, statusColor, 12);

                            if (isResonance) {
                                viz.screenText('Amplitude grows linearly in time!', viz.width / 2, 340, viz.colors.red, 11);
                            } else if (Math.abs(omegaRatio - 1.0) < 0.15) {
                                viz.screenText('Beats: slow modulation at frequency |(\u03A9 - \u03C9\u2099)|/2', viz.width / 2, 340, viz.colors.orange, 11);
                            }
                        });

                        return viz;
                    }
                },
                {
                    id: 'viz-musical-string',
                    title: 'Musical String: Play Harmonics',
                    description: 'Click on a mode button to hear its frequency (if your browser supports AudioContext). Each mode produces a pure tone at frequency \\(f_n = n \\cdot f_1\\). The fundamental is set to concert A4 (220 Hz).',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 300,
                            originX: 0, originY: 0, scale: 1
                        });

                        var audioCtx = null;
                        var activeMode = 0;
                        var fundamental = 220;
                        var modeColors = [viz.colors.blue, viz.colors.teal, viz.colors.orange, viz.colors.purple,
                                          viz.colors.green, viz.colors.pink, viz.colors.yellow, viz.colors.red];
                        var noteNames = ['A3', 'A4', 'E5', 'A5', 'C#6', 'E6', 'G6', 'A6'];

                        function playTone(freq, duration) {
                            try {
                                if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                                var osc = audioCtx.createOscillator();
                                var gain = audioCtx.createGain();
                                osc.type = 'sine';
                                osc.frequency.value = freq;
                                gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
                                gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
                                osc.connect(gain);
                                gain.connect(audioCtx.destination);
                                osc.start();
                                osc.stop(audioCtx.currentTime + duration);
                            } catch (e) { /* Audio not available */ }
                        }

                        for (var n = 1; n <= 8; n++) {
                            (function(mode) {
                                var freq = fundamental * mode;
                                VizEngine.createButton(controls, 'n=' + mode + ' (' + Math.round(freq) + ' Hz)', function() {
                                    activeMode = mode;
                                    playTone(freq, 1.5);
                                    draw();
                                });
                            })(n);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            viz.screenText('Musical String: Harmonic Series', viz.width / 2, 18, viz.colors.white, 14);
                            viz.screenText('Fundamental f\u2081 = ' + fundamental + ' Hz (A3)', viz.width / 2, 36, viz.colors.teal, 11);

                            var leftX = 60, rightX = 500, segW = rightX - leftX;

                            // Draw all 8 modes stacked
                            for (var n = 1; n <= 8; n++) {
                                var cy = 55 + (n - 1) * 28;
                                var amp = 10;
                                var freq = fundamental * n;
                                var isActive = (n === activeMode);

                                // Mode shape (static snapshot)
                                ctx.strokeStyle = isActive ? modeColors[n - 1] : viz.colors.text + '44';
                                ctx.lineWidth = isActive ? 2 : 1;
                                ctx.beginPath();
                                for (var i = 0; i <= 150; i++) {
                                    var frac = i / 150;
                                    var px = leftX + frac * segW;
                                    var py = cy - amp * Math.sin(n * Math.PI * frac);
                                    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                                }
                                ctx.stroke();

                                // Label
                                ctx.fillStyle = isActive ? modeColors[n - 1] : viz.colors.text + '66';
                                ctx.font = (isActive ? 'bold ' : '') + '10px -apple-system,sans-serif';
                                ctx.textAlign = 'left';
                                ctx.textBaseline = 'middle';
                                ctx.fillText('n=' + n + ': ' + Math.round(freq) + ' Hz', rightX + 8, cy);
                            }

                            if (activeMode > 0) {
                                viz.screenText('Playing: mode ' + activeMode + ' at ' + Math.round(fundamental * activeMode) + ' Hz (' + noteNames[activeMode - 1] + ')', viz.width / 2, 285, modeColors[activeMode - 1], 12);
                            } else {
                                viz.screenText('Click a button above to hear a harmonic', viz.width / 2, 285, viz.colors.text, 11);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'A string of length \\(L = 1\\), wave speed \\(c = 1\\), is driven by \\(F(x,t) = \\sin(2\\pi x)\\cos(3\\pi t)\\). Is the system in resonance? If not, find the steady-state response.',
                    hint: 'The spatial part \\(\\sin(2\\pi x)\\) matches mode \\(n = 2\\). The natural frequency is \\(\\omega_2 = 2\\pi c/L = 2\\pi\\). The forcing frequency is \\(\\Omega = 3\\pi\\). Compare them.',
                    solution: 'The natural frequency of mode 2 is \\(\\omega_2 = 2\\pi\\). The forcing frequency is \\(\\Omega = 3\\pi \\neq 2\\pi\\), so there is no resonance. The particular solution is \\(u(x,t) = \\frac{1}{\\omega_2^2 - \\Omega^2}\\sin(2\\pi x)\\cos(3\\pi t) = \\frac{1}{4\\pi^2 - 9\\pi^2}\\sin(2\\pi x)\\cos(3\\pi t) = \\frac{-1}{5\\pi^2}\\sin(2\\pi x)\\cos(3\\pi t)\\).'
                },
                {
                    question: 'Explain physically why a wine glass shatters when an opera singer hits the right note.',
                    hint: 'Think about the natural frequencies of the glass and what happens when the forcing frequency matches one of them.',
                    solution: 'The wine glass has natural vibrational modes. When the singer produces a sustained tone at a frequency matching one of these (typically a few hundred Hz), resonance occurs: the glass vibrates with amplitude growing in time. When the amplitude exceeds the elastic limit of the glass, it shatters. This is the same mathematical phenomenon as Theorem 8.3, but for a 3D elastic body rather than a 1D string.'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Bridge to Higher Dimensions
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge: Higher Dimensions',
            content: `
<h2>Beyond the String: Vibrating Membranes</h2>

<div class="env-block intuition">
    <div class="env-title">From 1D to 2D</div>
    <div class="env-body">
        <p>A vibrating string is a one-dimensional object. But drums, loudspeaker cones, and earthquake waves involve vibrations in two or three dimensions. The 2D wave equation on a bounded domain exhibits the same qualitative features (separation of variables, eigenvalue problems, normal modes) but with richer geometry.</p>
    </div>
</div>

<p>The wave equation on a 2D domain \\(\\Omega\\) (e.g., a circular drumhead) is:</p>

\\[
u_{tt} = c^2(u_{xx} + u_{yy}) = c^2 \\nabla^2 u, \\qquad (x,y) \\in \\Omega,\\; t > 0.
\\]

<p>With boundary condition \\(u = 0\\) on \\(\\partial\\Omega\\) (the drum is clamped at its edge).</p>

<h3>Circular Drumhead</h3>

<p>For a circular membrane of radius \\(R\\), we switch to polar coordinates \\((r, \\theta)\\). Separation of variables \\(u(r,\\theta,t) = R(r)\\,\\Theta(\\theta)\\,T(t)\\) leads to Bessel functions for the radial part, and the eigenvalues are determined by the zeros of Bessel functions \\(J_m\\):</p>

\\[
\\lambda_{mn} = \\left(\\frac{\\alpha_{mn}}{R}\\right)^2,
\\]

<p>where \\(\\alpha_{mn}\\) is the \\(n\\)-th positive zero of \\(J_m\\). Unlike the string, the frequencies are <strong>not</strong> integer multiples of a fundamental; this is why a drum does not produce a clear pitch the way a string does.</p>

<div class="env-block remark">
    <div class="env-title">Can You Hear the Shape of a Drum?</div>
    <div class="env-body">
        <p>Mark Kac's famous 1966 question asks: do the eigenvalues \\(\\{\\lambda_n\\}\\) of \\(-\\nabla^2\\) on a domain \\(\\Omega\\) uniquely determine the shape of \\(\\Omega\\)? The answer is no, in general: Gordon, Webb, and Wolpert (1992) constructed distinct planar regions with identical spectra. This remains an active area connecting PDE theory, spectral geometry, and inverse problems.</p>
    </div>
</div>

<h3>Looking Ahead</h3>

<p>In Chapter 9, we will develop <strong>energy methods</strong> to prove uniqueness and continuous dependence on data for the wave equation, without needing an explicit formula. In Chapter 13, we will return to separation of variables in 2D and 3D domains, including the full treatment of Bessel functions and spherical harmonics.</p>

<div class="viz-placeholder" data-viz="viz-wave-equation-2d"></div>
`,
            visualizations: [
                {
                    id: 'viz-wave-equation-2d',
                    title: 'Vibrating Circular Membrane',
                    description: 'A preview of 2D wave equation modes on a circular drumhead. The displacement \\(u(r,\\theta,t)\\) is shown as a heatmap. Adjust the mode indices \\(m\\) (angular) and \\(n\\) (radial) to see different drum modes.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 400, height: 400,
                            originX: 200, originY: 200, scale: 1
                        });

                        var modeM = 0;
                        var modeNr = 1;
                        var speed = 1.0;

                        VizEngine.createSlider(controls, 'Angular m', 0, 4, modeM, 1, function(v) {
                            modeM = Math.round(v);
                        });
                        VizEngine.createSlider(controls, 'Radial n', 1, 4, modeNr, 1, function(v) {
                            modeNr = Math.round(v);
                        });
                        VizEngine.createSlider(controls, 'Speed', 0.2, 3.0, speed, 0.1, function(v) {
                            speed = v;
                        });

                        // Approximate Bessel J_m zeros (first 4 for m=0..4)
                        var besselZeros = [
                            [2.4048, 5.5201, 8.6537, 11.7915],
                            [3.8317, 7.0156, 10.1735, 13.3237],
                            [5.1356, 8.4172, 11.6198, 14.7960],
                            [6.3802, 9.7610, 13.0152, 16.2235],
                            [7.5883, 11.0647, 14.3725, 17.6160]
                        ];

                        // Simple Bessel J_m approximation via series
                        function besselJ(m, x) {
                            if (Math.abs(x) < 1e-12) return m === 0 ? 1 : 0;
                            var sum = 0;
                            for (var k = 0; k < 25; k++) {
                                var sign = (k % 2 === 0) ? 1 : -1;
                                var num = Math.pow(x / 2, 2 * k + m);
                                var denom = 1;
                                for (var j = 1; j <= k; j++) denom *= j;
                                var denom2 = 1;
                                for (var j = 1; j <= k + m; j++) denom2 *= j;
                                sum += sign * num / (denom * denom2);
                            }
                            return sum;
                        }

                        var R = 170;

                        viz.animate(function(t) {
                            viz.clear();
                            var ctx = viz.ctx;
                            var time = t * 0.001 * speed;
                            var alpha = besselZeros[modeM][modeNr - 1];
                            var omega = alpha * speed;

                            // Draw membrane as colored pixels
                            var imgData = ctx.createImageData(400, 400);
                            var data = imgData.data;
                            var cx = 200, cy = 200;

                            for (var py = 0; py < 400; py++) {
                                for (var px = 0; px < 400; px++) {
                                    var dx = px - cx, dy = py - cy;
                                    var r = Math.sqrt(dx * dx + dy * dy);
                                    var idx = (py * 400 + px) * 4;

                                    if (r > R) {
                                        data[idx] = 12; data[idx + 1] = 12; data[idx + 2] = 32; data[idx + 3] = 255;
                                        continue;
                                    }

                                    var theta = Math.atan2(dy, dx);
                                    var rNorm = r / R;
                                    var val = besselJ(modeM, alpha * rNorm) * Math.cos(modeM * theta) * Math.cos(omega * time);

                                    // Map value to color (blue-white-red diverging)
                                    var v = Math.max(-1, Math.min(1, val * 3));
                                    if (v >= 0) {
                                        data[idx] = Math.round(240 * v + 12 * (1 - v));
                                        data[idx + 1] = Math.round(50 * v + 12 * (1 - v));
                                        data[idx + 2] = Math.round(50 * v + 60 * (1 - v));
                                    } else {
                                        v = -v;
                                        data[idx] = Math.round(12 * (1 - v) + 50 * v);
                                        data[idx + 1] = Math.round(12 * (1 - v) + 100 * v);
                                        data[idx + 2] = Math.round(60 * (1 - v) + 240 * v);
                                    }
                                    data[idx + 3] = 255;
                                }
                            }
                            ctx.putImageData(imgData, 0, 0);

                            // Border circle
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(cx, cy, R, 0, Math.PI * 2);
                            ctx.stroke();

                            // Labels
                            viz.screenText('Drum mode (m=' + modeM + ', n=' + modeNr + ')', 200, 390, viz.colors.white, 12);
                        });

                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For a square membrane \\([0,L] \\times [0,L]\\) with \\(u = 0\\) on the boundary, use separation of variables \\(u = X(x)Y(y)T(t)\\) to find the eigenvalues and eigenfunctions.',
                    hint: 'You will get \\(X\'\'/X + Y\'\'/Y = T\'\'/(c^2 T) = -\\lambda\\). Separate again: \\(X\'\' + \\mu X = 0\\) with \\(X(0)=X(L)=0\\), and similarly for \\(Y\\).',
                    solution: 'The eigenfunctions are \\(\\sin(m\\pi x/L)\\sin(n\\pi y/L)\\) with eigenvalues \\(\\lambda_{mn} = \\pi^2(m^2+n^2)/L^2\\). The natural frequencies are \\(\\omega_{mn} = c\\pi\\sqrt{m^2+n^2}/L\\). Note that some eigenvalues are degenerate: e.g., \\(\\lambda_{1,2} = \\lambda_{2,1} = 5\\pi^2/L^2\\).'
                },
                {
                    question: 'Explain why a drum does not produce a clear musical pitch the way a violin string does.',
                    hint: 'Compare the frequency ratios of a string (\\(f_n = nf_1\\)) with those of a circular drum (\\(f_{mn} \\propto \\alpha_{mn}\\), the zeros of Bessel functions).',
                    solution: 'A string has \\(f_n = nf_1\\), so all overtones are exact integer multiples of the fundamental (harmonic series). A drum\'s frequencies \\(f_{mn} = c\\alpha_{mn}/(2\\pi R)\\) depend on Bessel zeros, which are not integer multiples of each other. For example, \\(\\alpha_{01}/\\alpha_{01} = 1\\), \\(\\alpha_{11}/\\alpha_{01} \\approx 1.593\\), \\(\\alpha_{21}/\\alpha_{01} \\approx 2.136\\), \\(\\alpha_{02}/\\alpha_{01} \\approx 2.296\\). Since the overtones are inharmonic, no clear pitch is perceived.'
                },
            ]
        }
    ]
});
