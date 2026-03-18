window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch13',
    number: 13,
    title: 'Separation of Variables in 2D & 3D',
    subtitle: 'From rectangles to drums to spheres',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Why Higher Dimensions?',
            content: `
<h2>Why Higher Dimensions?</h2>

<div class="env-block intuition">
    <div class="env-title">From Strings to Drums</div>
    <div class="env-body">
        <p>In earlier chapters we separated variables for 1D problems: a vibrating string, a heated rod. The function \\(u(x,t)\\) depended on one spatial variable \\(x\\) and time \\(t\\). Now we step into the real world, where heat flows through metal plates, membranes vibrate in two spatial dimensions, and electric potentials fill three-dimensional regions.</p>
    </div>
</div>

<p>The method of separation of variables extends naturally to higher dimensions. The key idea is unchanged: <strong>guess a product form, substitute, and separate</strong>. But new phenomena appear.</p>

<h3>What Changes in 2D and 3D?</h3>

<p>In one spatial dimension, the Laplacian is \\(\\partial^2 u/\\partial x^2\\). In two and three dimensions, it becomes</p>
\\[
\\nabla^2 u = \\frac{\\partial^2 u}{\\partial x^2} + \\frac{\\partial^2 u}{\\partial y^2} \\qquad \\text{(2D)}, \\qquad
\\nabla^2 u = \\frac{\\partial^2 u}{\\partial x^2} + \\frac{\\partial^2 u}{\\partial y^2} + \\frac{\\partial^2 u}{\\partial z^2} \\qquad \\text{(3D)}.
\\]

<p>Three fundamental changes arise:</p>

<ol>
    <li><strong>Geometry matters.</strong> In 1D, the domain is always an interval. In 2D and 3D, the domain can be a rectangle, disk, annulus, sphere, cylinder, or any bounded region. The choice of domain dictates which coordinate system makes separation possible.</li>
    <li><strong>Eigenvalues multiply.</strong> Separating \\(n\\) spatial variables produces \\(n\\) separate ODEs, each with its own eigenvalue. The eigenvalues of the full problem are sums (or products) of the individual eigenvalues.</li>
    <li><strong>Degeneracy appears.</strong> Different eigenfunctions can share the same eigenvalue. This never happens for the 1D Dirichlet Laplacian on an interval, but it is generic in higher dimensions, especially when the domain has symmetry.</li>
</ol>

<h3>The Plan</h3>

<div class="env-block remark">
    <div class="env-title">Roadmap</div>
    <div class="env-body">
        <p>We proceed through five canonical geometries:</p>
        <ul>
            <li><strong>Rectangle</strong> (Cartesian coordinates): double Fourier series.</li>
            <li><strong>Disk</strong> (polar coordinates): Bessel functions and Fourier modes.</li>
            <li><strong>Circular membrane</strong>: drumhead vibrations and Chladni patterns.</li>
            <li><strong>Sphere</strong> (spherical coordinates): Legendre polynomials and spherical harmonics.</li>
        </ul>
        <p>Along the way, we encounter the phenomenon of <em>degeneracy</em>, the deep connection between symmetry and repeated eigenvalues.</p>
    </div>
</div>

<h3>The Separation Ansatz in Higher Dimensions</h3>

<p>For a PDE on a rectangle with Dirichlet boundary conditions, we write</p>
\\[
u(x,y) = X(x)\\,Y(y).
\\]
<p>For a disk, we switch to polar coordinates \\((r,\\theta)\\) and write</p>
\\[
u(r,\\theta) = R(r)\\,\\Theta(\\theta).
\\]
<p>For a sphere, we use spherical coordinates \\((r,\\theta,\\phi)\\) and write</p>
\\[
u(r,\\theta,\\phi) = R(r)\\,\\Theta(\\theta)\\,\\Phi(\\phi).
\\]

<p>In each case, substitution into the PDE and division by the product yields separated ODEs, one per coordinate. The boundary and periodicity conditions on each coordinate determine the allowed eigenvalues and eigenfunctions.</p>
`,
            visualizations: [
                {
                    id: 'viz-heat-2d',
                    title: '2D Heat Diffusion on a Rectangle',
                    description: 'Watch heat diffuse across a 2D rectangular plate. The initial condition is a localized hot spot. Observe how the temperature smooths out over time, approaching a uniform equilibrium.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 0, originY: 0, scale: 1
                        });
                        var time = 0;
                        var speed = 1.0;
                        var Nmax = 15;

                        VizEngine.createSlider(controls, 'Speed', 0.1, 3.0, speed, 0.1, function(v) { speed = v; });
                        var resetBtn = VizEngine.createButton(controls, 'Reset', function() { time = 0; });

                        // Precompute coefficients for u(x,y,0) = sin(pi*x)*sin(pi*y) + 0.5*sin(3*pi*x)*sin(2*pi*y)
                        // More generally: localized bump
                        function u(x, y, t) {
                            var val = 0;
                            for (var m = 1; m <= Nmax; m++) {
                                for (var n = 1; n <= Nmax; n++) {
                                    // Coefficient for a centered bump: integral of bump * sin(m*pi*x)*sin(n*pi*y)
                                    // Use a simple formula: Bmn decays for a Gaussian-like bump
                                    var Bmn = 4.0 * Math.exp(-0.5 * ((m - 2) * (m - 2) + (n - 2) * (n - 2)));
                                    var decay = Math.exp(-(m * m + n * n) * Math.PI * Math.PI * t * 0.01);
                                    val += Bmn * Math.sin(m * Math.PI * x) * Math.sin(n * Math.PI * y) * decay;
                                }
                            }
                            return val;
                        }

                        function draw(timestamp) {
                            time += speed * 0.016;
                            viz.drawHeatmap(
                                function(px, py) {
                                    var x = px; var y = py;
                                    if (x < 0 || x > 1 || y < 0 || y > 1) return 0;
                                    return u(x, y, time);
                                },
                                [0, 1], [0, 1], 'inferno'
                            );
                            var ctx = viz.ctx;
                            ctx.fillStyle = '#ffffffcc';
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('2D Heat Equation: u_t = \u0394u', 12, 22);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('t = ' + time.toFixed(2), 12, 42);
                            ctx.fillText('Dirichlet BC: u = 0 on boundary', 12, 60);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Laplace on a Rectangle
        // ================================================================
        {
            id: 'sec-rectangle',
            title: 'Laplace on a Rectangle',
            content: `
<h2>Laplace on a Rectangle</h2>

<p>Consider Laplace's equation on a rectangle \\(0 < x < a\\), \\(0 < y < b\\):</p>
\\[
\\nabla^2 u = \\frac{\\partial^2 u}{\\partial x^2} + \\frac{\\partial^2 u}{\\partial y^2} = 0.
\\]

<div class="env-block definition">
    <div class="env-title">Definition (Double Fourier Series)</div>
    <div class="env-body">
        <p>A <strong>double Fourier series</strong> on a rectangle \\([0,a] \\times [0,b]\\) with Dirichlet boundary conditions is</p>
        \\[
        u(x,y) = \\sum_{m=1}^{\\infty} \\sum_{n=1}^{\\infty} B_{mn} \\sin\\!\\left(\\frac{m\\pi x}{a}\\right) \\sin\\!\\left(\\frac{n\\pi y}{b}\\right).
        \\]
    </div>
</div>

<h3>Separation of Variables</h3>

<p>Suppose we have homogeneous Dirichlet conditions on three sides and a prescribed condition on the top:</p>
\\[
u(0,y) = 0, \\quad u(a,y) = 0, \\quad u(x,0) = 0, \\quad u(x,b) = f(x).
\\]

<p>Set \\(u(x,y) = X(x)\\,Y(y)\\). Substituting into \\(\\nabla^2 u = 0\\) gives</p>
\\[
X''Y + XY'' = 0 \\quad \\Longrightarrow \\quad \\frac{X''}{X} = -\\frac{Y''}{Y} = -\\lambda.
\\]

<p>The boundary conditions \\(u(0,y) = u(a,y) = 0\\) force \\(X(0) = X(a) = 0\\), giving the familiar eigenvalue problem:</p>
\\[
X'' + \\lambda X = 0, \\quad X(0) = X(a) = 0.
\\]

<div class="env-block theorem">
    <div class="env-title">Theorem 13.1 (Eigenvalues on a Rectangle)</div>
    <div class="env-body">
        <p>The eigenvalues are \\(\\lambda_m = (m\\pi/a)^2\\), \\(m = 1, 2, 3, \\ldots\\), with eigenfunctions \\(X_m(x) = \\sin(m\\pi x/a)\\).</p>
        <p>For each \\(\\lambda_m\\), the \\(Y\\)-equation becomes</p>
        \\[
        Y'' - \\lambda_m Y = 0, \\quad Y(0) = 0,
        \\]
        <p>with solution \\(Y_m(y) = \\sinh(m\\pi y/a)\\).</p>
    </div>
</div>

<p>The general solution is</p>
\\[
u(x,y) = \\sum_{m=1}^{\\infty} B_m \\sin\\!\\left(\\frac{m\\pi x}{a}\\right) \\sinh\\!\\left(\\frac{m\\pi y}{a}\\right),
\\]
<p>where the coefficients \\(B_m\\) are determined by \\(u(x,b) = f(x)\\):</p>
\\[
B_m = \\frac{2}{a \\sinh(m\\pi b/a)} \\int_0^a f(x) \\sin\\!\\left(\\frac{m\\pi x}{a}\\right) dx.
\\]

<h3>Superposition for General Boundary Data</h3>

<p>If all four sides have nonhomogeneous data, we decompose the problem into four sub-problems, each with data on one side and zero on the other three. This is the <strong>superposition principle for boundary data</strong>.</p>

<div class="env-block remark">
    <div class="env-title">Remark</div>
    <div class="env-body">
        <p>The eigenfunctions \\(\\sin(m\\pi x/a)\\sin(n\\pi y/b)\\) form an orthogonal basis for \\(L^2([0,a]\\times[0,b])\\). These are the "double Fourier sine series" eigenfunctions of the Dirichlet Laplacian on the rectangle, with eigenvalues</p>
        \\[
        \\lambda_{mn} = \\pi^2\\!\\left(\\frac{m^2}{a^2} + \\frac{n^2}{b^2}\\right).
        \\]
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-rectangle-modes',
                    title: 'Eigenmodes on a Rectangle',
                    description: 'Visualize the eigenfunctions sin(m*pi*x/a)*sin(n*pi*y/b) of the Dirichlet Laplacian on a rectangle. Use the sliders to change the mode numbers m and n.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            originX: 0, originY: 0, scale: 1
                        });
                        var m = 1, n = 1;
                        var a = 1.0, b = 1.0;

                        VizEngine.createSlider(controls, 'm', 1, 8, m, 1, function(v) { m = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'n', 1, 8, n, 1, function(v) { n = Math.round(v); draw(); });

                        function draw() {
                            viz.drawHeatmap(
                                function(x, y) {
                                    if (x < 0 || x > a || y < 0 || y > b) return 0;
                                    return Math.sin(m * Math.PI * x / a) * Math.sin(n * Math.PI * y / b);
                                },
                                [0, a], [0, b], 'coolwarm'
                            );
                            var ctx = viz.ctx;
                            ctx.fillStyle = '#ffffffcc';
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Mode (' + m + ',' + n + '): sin(' + m + '\u03C0x)sin(' + n + '\u03C0y)', 12, 22);
                            var lam = Math.PI * Math.PI * (m * m / (a * a) + n * n / (b * b));
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('\u03BB = \u03C0\u00B2(' + m + '\u00B2 + ' + n + '\u00B2) = ' + lam.toFixed(2), 12, 42);
                            ctx.fillText(m + ' nodal lines in x, ' + n + ' nodal lines in y', 12, 60);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve Laplace\'s equation on the unit square \\(0 < x < 1\\), \\(0 < y < 1\\) with \\(u = 0\\) on three sides and \\(u(x,1) = \\sin(3\\pi x)\\). Write down the exact solution.',
                    hint: 'Only one term survives in the Fourier sine series since \\(f(x) = \\sin(3\\pi x)\\) is already a single eigenfunction.',
                    solution: 'Since \\(f(x) = \\sin(3\\pi x)\\), only the \\(m=3\\) term is nonzero. The solution is \\[u(x,y) = \\frac{\\sinh(3\\pi y)}{\\sinh(3\\pi)} \\sin(3\\pi x).\\]'
                },
                {
                    question: 'Find the eigenvalues of the Dirichlet Laplacian on the rectangle \\([0,2] \\times [0,3]\\). What are the five smallest eigenvalues?',
                    hint: 'The eigenvalues are \\(\\lambda_{mn} = \\pi^2(m^2/4 + n^2/9)\\). Enumerate small values of \\(m,n\\) and sort.',
                    solution: 'The eigenvalues are \\(\\lambda_{mn} = \\pi^2(m^2/4 + n^2/9)\\). Computing for small \\(m,n\\):\\[\\lambda_{11} = \\pi^2(1/4 + 1/9) = 13\\pi^2/36 \\approx 3.56,\\] \\[\\lambda_{12} = \\pi^2(1/4 + 4/9) = 25\\pi^2/36 \\approx 6.85,\\] \\[\\lambda_{21} = \\pi^2(1 + 1/9) = 10\\pi^2/9 \\approx 10.97,\\] \\[\\lambda_{13} = \\pi^2(1/4 + 1) = 5\\pi^2/4 \\approx 12.34,\\] \\[\\lambda_{22} = \\pi^2(1 + 4/9) = 13\\pi^2/9 \\approx 14.25.\\]'
                }
            ]
        },

        // ================================================================
        // SECTION 3: Laplace on a Disk
        // ================================================================
        {
            id: 'sec-disk',
            title: 'Laplace on a Disk',
            content: `
<h2>Laplace on a Disk</h2>

<p>For a circular domain of radius \\(a\\), Cartesian coordinates are hopeless. We switch to <strong>polar coordinates</strong> \\(x = r\\cos\\theta\\), \\(y = r\\sin\\theta\\), where the Laplacian takes the form</p>
\\[
\\nabla^2 u = \\frac{\\partial^2 u}{\\partial r^2} + \\frac{1}{r}\\frac{\\partial u}{\\partial r} + \\frac{1}{r^2}\\frac{\\partial^2 u}{\\partial \\theta^2} = 0.
\\]

<h3>Separation in Polar Coordinates</h3>

<p>Set \\(u(r,\\theta) = R(r)\\,\\Theta(\\theta)\\). Substituting and multiplying by \\(r^2/(R\\Theta)\\):</p>
\\[
\\frac{r^2 R'' + r R'}{R} = -\\frac{\\Theta''}{\\Theta} = \\lambda.
\\]

<p>The \\(\\Theta\\)-equation with periodicity \\(\\Theta(\\theta + 2\\pi) = \\Theta(\\theta)\\) gives:</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 13.2 (Angular Eigenfunctions)</div>
    <div class="env-body">
        <p>The eigenvalues are \\(\\lambda_m = m^2\\), \\(m = 0, 1, 2, \\ldots\\), with eigenfunctions</p>
        \\[
        \\Theta_m(\\theta) = A_m \\cos(m\\theta) + B_m \\sin(m\\theta).
        \\]
    </div>
</div>

<p>For each \\(m\\), the \\(R\\)-equation becomes <strong>Euler's equation</strong>:</p>
\\[
r^2 R'' + r R' - m^2 R = 0.
\\]
<p>Its solutions are \\(R(r) = r^m\\) and \\(R(r) = r^{-m}\\) (for \\(m \\ge 1\\)), or \\(R = 1\\) and \\(R = \\ln r\\) (for \\(m = 0\\)). Requiring \\(u\\) to be bounded at \\(r = 0\\) eliminates \\(r^{-m}\\) and \\(\\ln r\\).</p>

<h3>Poisson's Formula</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 13.3 (Poisson Integral Formula)</div>
    <div class="env-body">
        <p>The solution to \\(\\nabla^2 u = 0\\) on the disk \\(r < a\\) with boundary data \\(u(a,\\theta) = f(\\theta)\\) is</p>
        \\[
        u(r,\\theta) = \\frac{a_0}{2} + \\sum_{m=1}^{\\infty} \\left(\\frac{r}{a}\\right)^m \\bigl(a_m \\cos m\\theta + b_m \\sin m\\theta\\bigr),
        \\]
        <p>where \\(a_m, b_m\\) are the Fourier coefficients of \\(f\\).</p>
    </div>
</div>

<h3>Bessel Functions: When Helmholtz Meets the Disk</h3>

<p>For the eigenvalue problem \\(\\nabla^2 u + \\lambda u = 0\\) on a disk (which arises from the wave and heat equations), separation gives the <strong>Bessel equation</strong>:</p>
\\[
r^2 R'' + r R' + (\\mu^2 r^2 - m^2) R = 0,
\\]
<p>where \\(\\lambda = \\mu^2\\). The bounded solutions are the <strong>Bessel functions of the first kind</strong> \\(J_m(\\mu r)\\).</p>

<div class="env-block definition">
    <div class="env-title">Definition (Bessel Function \\(J_m\\))</div>
    <div class="env-body">
        <p>The Bessel function of the first kind of order \\(m\\) is</p>
        \\[
        J_m(z) = \\sum_{k=0}^{\\infty} \\frac{(-1)^k}{k!\\,\\Gamma(k+m+1)} \\left(\\frac{z}{2}\\right)^{2k+m}.
        \\]
        <p>The Dirichlet condition \\(u(a,\\theta) = 0\\) requires \\(J_m(\\mu a) = 0\\). The positive zeros \\(\\alpha_{mn}\\) of \\(J_m\\) give the eigenvalues \\(\\lambda_{mn} = (\\alpha_{mn}/a)^2\\).</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-drumhead',
                    title: 'Bessel Modes of a Circular Membrane',
                    description: 'Visualize the eigenmodes J_m(alpha_{mn} * r/a) * cos(m*theta) of a circular drum. The slider m controls the angular mode number, and n controls the radial mode number.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 440,
                            originX: 0, originY: 0, scale: 1
                        });
                        var mMode = 0, nMode = 1;
                        var time = 0;
                        var animating = true;

                        VizEngine.createSlider(controls, 'm (angular)', 0, 5, mMode, 1, function(v) { mMode = Math.round(v); });
                        VizEngine.createSlider(controls, 'n (radial)', 1, 5, nMode, 1, function(v) { nMode = Math.round(v); });
                        VizEngine.createButton(controls, 'Pause/Play', function() { animating = !animating; });

                        // Bessel J_m via series
                        function besselJ(m, x) {
                            var sum = 0;
                            var term = 1;
                            for (var k = 0; k <= m - 1 && k < 50; k++) {
                                term *= 1 / (k + 1);
                            }
                            // Use power series directly
                            sum = 0;
                            for (var k = 0; k < 30; k++) {
                                var num = Math.pow(-1, k) * Math.pow(x / 2, 2 * k + m);
                                var den = 1;
                                for (var j = 1; j <= k; j++) den *= j;
                                for (var j = 1; j <= k + m; j++) den *= j;
                                sum += num / den;
                            }
                            return sum;
                        }

                        // Precomputed zeros of J_m for m=0..5, n=1..5
                        var besselZeros = {
                            0: [2.4048, 5.5201, 8.6537, 11.7915, 14.9309],
                            1: [3.8317, 7.0156, 10.1735, 13.3237, 16.4706],
                            2: [5.1356, 8.4172, 11.6198, 14.7960, 17.9598],
                            3: [6.3802, 9.7610, 13.0152, 16.2235, 19.4094],
                            4: [7.5883, 11.0647, 14.3725, 17.6160, 20.8269],
                            5: [8.7715, 12.3386, 15.7002, 18.9801, 22.2178]
                        };

                        function draw(timestamp) {
                            if (animating) time += 0.03;
                            var alpha = besselZeros[mMode][nMode - 1];
                            var omega = alpha; // frequency proportional to eigenvalue

                            // Draw on circular domain
                            var ctx = viz.ctx;
                            var pw = viz.canvas.width / (window.devicePixelRatio || 1);
                            var ph = viz.canvas.height / (window.devicePixelRatio || 1);
                            var cx = pw / 2;
                            var cy = ph / 2 + 20;
                            var radius = Math.min(pw, ph) * 0.38;

                            viz.clear();

                            // Draw the mode as a heatmap on a disk
                            var imgSize = Math.ceil(radius * 2) + 4;
                            var startX = Math.floor(cx - radius) - 2;
                            var startY = Math.floor(cy - radius) - 2;

                            for (var py = 0; py < imgSize; py++) {
                                for (var px = 0; px < imgSize; px++) {
                                    var dx = (startX + px) - cx;
                                    var dy = (startY + py) - cy;
                                    var r = Math.sqrt(dx * dx + dy * dy) / radius;
                                    if (r > 1.0) continue;
                                    var theta = Math.atan2(-dy, dx);
                                    var val = besselJ(mMode, alpha * r) * Math.cos(mMode * theta) * Math.cos(omega * time);
                                    // Map to color
                                    var t = (val + 1) / 2; // normalize roughly
                                    t = Math.max(0, Math.min(1, t));
                                    var rgb = VizEngine.colormapSample(t, 'coolwarm');
                                    ctx.fillStyle = 'rgb(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ')';
                                    ctx.fillRect(startX + px, startY + py, 1, 1);
                                }
                            }

                            // Circle boundary
                            ctx.strokeStyle = '#ffffff88';
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
                            ctx.stroke();

                            // Labels
                            ctx.fillStyle = '#ffffffcc';
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Drumhead Mode (m=' + mMode + ', n=' + nMode + ')', 12, 22);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('J_' + mMode + '(\u03B1_{' + mMode + nMode + '} r/a) cos(' + mMode + '\u03B8) cos(\u03C9t)', 12, 42);
                            ctx.fillText('\u03B1_{' + mMode + nMode + '} = ' + alpha.toFixed(4), 12, 60);
                        }

                        viz.animate(draw);
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve Laplace\'s equation on the unit disk with boundary data \\(u(1,\\theta) = 3\\cos(2\\theta) - \\sin(5\\theta)\\). Write the solution explicitly.',
                    hint: 'The Fourier coefficients of the boundary data directly give the solution via the Poisson formula.',
                    solution: 'Since \\(f(\\theta) = 3\\cos(2\\theta) - \\sin(5\\theta)\\), we have \\(a_2 = 3\\), \\(b_5 = -1\\), and all other coefficients zero. Thus \\[u(r,\\theta) = 3r^2\\cos(2\\theta) - r^5\\sin(5\\theta).\\]'
                },
                {
                    question: 'Explain why \\(\\ln r\\) is excluded from the Laplace solution on a disk centered at the origin, but would be included for a problem on an annulus.',
                    hint: 'Consider the behavior at \\(r = 0\\).',
                    solution: '\\(\\ln r \\to -\\infty\\) as \\(r \\to 0\\), so it violates the boundedness condition for a disk containing the origin. For an annulus \\(a < r < b\\) with \\(a > 0\\), the origin is excluded and \\(\\ln r\\) is perfectly bounded, so it must be retained to satisfy boundary conditions on both circles.'
                }
            ]
        },

        // ================================================================
        // SECTION 4: The Vibrating Membrane
        // ================================================================
        {
            id: 'sec-circular-membrane',
            title: 'The Vibrating Membrane',
            content: `
<h2>The Vibrating Membrane</h2>

<p>A circular drumhead of radius \\(a\\), clamped at the boundary, satisfies the 2D wave equation:</p>
\\[
u_{tt} = c^2 \\nabla^2 u, \\qquad u(a,\\theta,t) = 0.
\\]

<p>Separating time first via \\(u(r,\\theta,t) = v(r,\\theta)\\,T(t)\\) gives</p>
\\[
T'' + c^2\\lambda\\, T = 0, \\qquad \\nabla^2 v + \\lambda\\, v = 0,
\\]
<p>where \\(\\lambda > 0\\) is the eigenvalue. The spatial problem is the <strong>Helmholtz equation on a disk</strong>.</p>

<h3>Chladni Patterns</h3>

<div class="env-block intuition">
    <div class="env-title">The Physics of Nodal Lines</div>
    <div class="env-body">
        <p>When a membrane vibrates in a single mode \\((m,n)\\), certain curves on the surface remain at rest for all time. These are the <strong>nodal lines</strong>, where the eigenfunction vanishes. In the 18th century, Ernst Chladni sprinkled sand on vibrating plates and observed that the sand collects along these nodal lines, revealing beautiful geometric patterns.</p>
    </div>
</div>

<p>For the circular membrane, the nodal lines of the mode \\((m,n)\\) consist of:</p>
<ul>
    <li><strong>Radial lines:</strong> \\(m\\) equally spaced diameters (from \\(\\cos(m\\theta) = 0\\) or \\(\\sin(m\\theta) = 0\\)).</li>
    <li><strong>Concentric circles:</strong> \\(n - 1\\) circles at radii where \\(J_m(\\alpha_{mn} r/a) = 0\\).</li>
</ul>

<div class="env-block theorem">
    <div class="env-title">Theorem 13.4 (Frequencies of a Circular Drum)</div>
    <div class="env-body">
        <p>The natural frequencies of a circular membrane of radius \\(a\\) with wave speed \\(c\\) are</p>
        \\[
        f_{mn} = \\frac{c\\,\\alpha_{mn}}{2\\pi a}, \\qquad m = 0, 1, 2, \\ldots, \\quad n = 1, 2, 3, \\ldots,
        \\]
        <p>where \\(\\alpha_{mn}\\) is the \\(n\\)-th positive zero of \\(J_m\\). Unlike a vibrating string (whose frequencies are integer multiples of a fundamental), these frequencies are <strong>not</strong> integer multiples of the lowest frequency.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Why Drums Don't Sound Like Strings</div>
    <div class="env-body">
        <p>The overtone series of a string is \\(f, 2f, 3f, 4f, \\ldots\\), which produces a clear musical pitch. A circular drum's overtones follow the Bessel zeros: \\(\\alpha_{01} \\approx 2.40\\), \\(\\alpha_{11} \\approx 3.83\\), \\(\\alpha_{21} \\approx 5.14\\), \\(\\alpha_{02} \\approx 5.52\\), \\(\\ldots\\) These ratios are irrational, so drum sounds are "noisier" and less tonal than string sounds.</p>
    </div>
</div>

<h3>General Solution</h3>

<p>The full solution is a double sum over modes:</p>
\\[
u(r,\\theta,t) = \\sum_{m=0}^{\\infty} \\sum_{n=1}^{\\infty} J_m\\!\\left(\\frac{\\alpha_{mn} r}{a}\\right) \\bigl[A_{mn} \\cos(m\\theta) + B_{mn} \\sin(m\\theta)\\bigr] \\cos(\\omega_{mn} t + \\phi_{mn}),
\\]
<p>where \\(\\omega_{mn} = c\\,\\alpha_{mn}/a\\).</p>
`,
            visualizations: [
                {
                    id: 'viz-chladni-patterns',
                    title: 'Chladni Patterns: Nodal Lines of a Vibrating Plate',
                    description: 'The showpiece visualization. See the beautiful nodal patterns (where the plate is at rest) for each vibration mode. Sand collects along these curves. Adjust the mode numbers to explore.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 480,
                            originX: 0, originY: 0, scale: 1
                        });
                        var mMode = 2, nMode = 1;
                        var showType = 'nodal'; // 'nodal' or 'full'

                        VizEngine.createSlider(controls, 'm (angular)', 0, 8, mMode, 1, function(v) { mMode = Math.round(v); draw(); });
                        VizEngine.createSlider(controls, 'n (radial)', 1, 5, nMode, 1, function(v) { nMode = Math.round(v); draw(); });
                        VizEngine.createButton(controls, 'Toggle Nodal/Full', function() {
                            showType = showType === 'nodal' ? 'full' : 'nodal';
                            draw();
                        });

                        function besselJ(m, x) {
                            var sum = 0;
                            for (var k = 0; k < 30; k++) {
                                var num = Math.pow(-1, k) * Math.pow(x / 2, 2 * k + m);
                                var den = 1;
                                for (var j = 1; j <= k; j++) den *= j;
                                for (var j = 1; j <= k + m; j++) den *= j;
                                sum += num / den;
                            }
                            return sum;
                        }

                        var besselZeros = {
                            0: [2.4048, 5.5201, 8.6537, 11.7915, 14.9309],
                            1: [3.8317, 7.0156, 10.1735, 13.3237, 16.4706],
                            2: [5.1356, 8.4172, 11.6198, 14.7960, 17.9598],
                            3: [6.3802, 9.7610, 13.0152, 16.2235, 19.4094],
                            4: [7.5883, 11.0647, 14.3725, 17.6160, 20.8269],
                            5: [8.7715, 12.3386, 15.7002, 18.9801, 22.2178],
                            6: [9.9361, 13.5893, 17.0038, 20.3208, 23.5861],
                            7: [11.0864, 14.8213, 18.2876, 21.6415, 24.9349],
                            8: [12.2251, 16.0378, 19.5545, 22.9452, 26.2668]
                        };

                        function draw() {
                            var ctx = viz.ctx;
                            var pw = viz.width;
                            var ph = viz.height;
                            var cx = pw / 2;
                            var cy = ph / 2 + 20;
                            var radius = Math.min(pw, ph) * 0.40;
                            var alpha = besselZeros[mMode][nMode - 1];

                            viz.clear();

                            // Draw Chladni pattern
                            var dpr = window.devicePixelRatio || 1;
                            var imgW = Math.ceil(radius * 2) + 4;
                            var sx = Math.floor(cx - radius) - 2;
                            var sy = Math.floor(cy - radius) - 2;

                            for (var py = 0; py < imgW; py++) {
                                for (var px = 0; px < imgW; px++) {
                                    var dx = (sx + px) - cx;
                                    var dy = (sy + py) - cy;
                                    var r = Math.sqrt(dx * dx + dy * dy) / radius;
                                    if (r > 1.0) continue;
                                    var theta = Math.atan2(-dy, dx);
                                    var val = besselJ(mMode, alpha * r) * Math.cos(mMode * theta);

                                    if (showType === 'nodal') {
                                        // Chladni pattern: bright near nodal lines (val ~ 0), dark elsewhere
                                        var absVal = Math.abs(val);
                                        var brightness = Math.exp(-absVal * absVal * 80);
                                        // Sand color on dark background
                                        var rr = Math.round(40 + 200 * brightness);
                                        var gg = Math.round(30 + 190 * brightness);
                                        var bb = Math.round(20 + 120 * brightness);
                                        ctx.fillStyle = 'rgb(' + rr + ',' + gg + ',' + bb + ')';
                                    } else {
                                        var t = (val + 1) / 2;
                                        t = Math.max(0, Math.min(1, t));
                                        var rgb = VizEngine.colormapSample(t, 'coolwarm');
                                        ctx.fillStyle = 'rgb(' + rgb[0] + ',' + rgb[1] + ',' + rgb[2] + ')';
                                    }
                                    ctx.fillRect(sx + px, sy + py, 1, 1);
                                }
                            }

                            // Boundary circle
                            ctx.strokeStyle = showType === 'nodal' ? '#d4a84488' : '#ffffff88';
                            ctx.lineWidth = 2;
                            ctx.beginPath();
                            ctx.arc(cx, cy, radius, 0, Math.PI * 2);
                            ctx.stroke();

                            // Labels
                            ctx.fillStyle = '#ffffffcc';
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Chladni Pattern: Mode (' + mMode + ', ' + nMode + ')', cx, 22);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText(mMode + ' radial nodal lines, ' + (nMode - 1) + ' circular nodal lines', cx, 44);
                            ctx.fillText(showType === 'nodal' ? '"Sand" collects on nodal lines (bright curves)' : 'Full eigenfunction shown in color', cx, ph - 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'How many nodal lines does the mode \\((m,n) = (3,2)\\) of a circular drum have? Describe their geometry.',
                    hint: 'Count radial lines from the angular part and circles from the radial part separately.',
                    solution: 'The angular part \\(\\cos(3\\theta)\\) has 3 nodal diameters (6 half-lines from the center). The radial part \\(J_3(\\alpha_{32} r/a)\\) has \\(n - 1 = 1\\) nodal circle (not counting the boundary). Total: 3 diameters + 1 circle = 4 nodal curves.'
                },
                {
                    question: 'The first three Bessel zeros are \\(\\alpha_{01} \\approx 2.40\\), \\(\\alpha_{11} \\approx 3.83\\), \\(\\alpha_{21} \\approx 5.14\\). Compute the ratios of the first three drum frequencies to the fundamental. Compare with the string ratios \\(1:2:3\\).',
                    hint: 'The frequencies are proportional to the Bessel zeros.',
                    solution: 'The frequency ratios are \\(\\alpha_{01} : \\alpha_{11} : \\alpha_{21} = 2.40 : 3.83 : 5.14 \\approx 1 : 1.59 : 2.14\\). Compare with the string: \\(1 : 2 : 3\\). The drum overtones are not harmonically related, which is why drums produce less definite pitch than strings.'
                }
            ]
        },

        // ================================================================
        // SECTION 5: Spherical Harmonics
        // ================================================================
        {
            id: 'sec-sphere',
            title: 'Spherical Harmonics',
            content: `
<h2>Spherical Harmonics</h2>

<p>For problems with spherical symmetry, we use <strong>spherical coordinates</strong> \\((r,\\theta,\\phi)\\) where \\(\\theta \\in [0,\\pi]\\) is the polar angle and \\(\\phi \\in [0,2\\pi)\\) is the azimuthal angle. The Laplacian is</p>
\\[
\\nabla^2 u = \\frac{1}{r^2}\\frac{\\partial}{\\partial r}\\!\\left(r^2 \\frac{\\partial u}{\\partial r}\\right) + \\frac{1}{r^2 \\sin\\theta}\\frac{\\partial}{\\partial\\theta}\\!\\left(\\sin\\theta\\,\\frac{\\partial u}{\\partial\\theta}\\right) + \\frac{1}{r^2 \\sin^2\\!\\theta}\\frac{\\partial^2 u}{\\partial\\phi^2}.
\\]

<h3>Separation of Variables</h3>

<p>Setting \\(u = R(r)\\,\\Theta(\\theta)\\,\\Phi(\\phi)\\) and separating produces three ODEs:</p>

<ol>
    <li><strong>Azimuthal:</strong> \\(\\Phi'' + m^2 \\Phi = 0\\), with \\(2\\pi\\)-periodicity giving \\(\\Phi_m(\\phi) = e^{im\\phi}\\), \\(m \\in \\mathbb{Z}\\).</li>
    <li><strong>Polar (Legendre):</strong> The associated Legendre equation
    \\[
    \\frac{d}{d\\theta}\\!\\left(\\sin\\theta\\,\\frac{d\\Theta}{d\\theta}\\right) + \\left[\\ell(\\ell+1)\\sin\\theta - \\frac{m^2}{\\sin\\theta}\\right]\\Theta = 0,
    \\]
    with bounded solutions \\(P_\\ell^m(\\cos\\theta)\\) only when \\(\\ell = 0, 1, 2, \\ldots\\) and \\(|m| \\le \\ell\\).</li>
    <li><strong>Radial:</strong> \\(r^2 R'' + 2rR' - \\ell(\\ell+1)R = 0\\), with solutions \\(r^\\ell\\) and \\(r^{-(\\ell+1)}\\).</li>
</ol>

<div class="env-block definition">
    <div class="env-title">Definition (Spherical Harmonics)</div>
    <div class="env-body">
        <p>The <strong>spherical harmonics</strong> \\(Y_\\ell^m(\\theta,\\phi)\\) are</p>
        \\[
        Y_\\ell^m(\\theta,\\phi) = \\sqrt{\\frac{(2\\ell+1)}{4\\pi} \\cdot \\frac{(\\ell - |m|)!}{(\\ell + |m|)!}}\\; P_\\ell^{|m|}(\\cos\\theta)\\; e^{im\\phi},
        \\]
        <p>for \\(\\ell = 0, 1, 2, \\ldots\\) and \\(-\\ell \\le m \\le \\ell\\). They form an orthonormal basis for \\(L^2(S^2)\\).</p>
    </div>
</div>

<h3>Properties</h3>

<ul>
    <li>For each \\(\\ell\\), there are \\(2\\ell + 1\\) harmonics (\\(m = -\\ell, \\ldots, \\ell\\)), all sharing eigenvalue \\(\\ell(\\ell+1)\\).</li>
    <li>\\(Y_0^0 = 1/\\sqrt{4\\pi}\\) is constant (monopole).</li>
    <li>\\(\\ell = 1\\): three dipole harmonics, proportional to \\(x/r, y/r, z/r\\).</li>
    <li>\\(\\ell = 2\\): five quadrupole harmonics.</li>
</ul>

<div class="env-block theorem">
    <div class="env-title">Theorem 13.5 (Expansion in Spherical Harmonics)</div>
    <div class="env-body">
        <p>Any square-integrable function on the sphere can be expanded as</p>
        \\[
        f(\\theta,\\phi) = \\sum_{\\ell=0}^{\\infty} \\sum_{m=-\\ell}^{\\ell} c_{\\ell m}\\, Y_\\ell^m(\\theta,\\phi),
        \\]
        <p>where \\(c_{\\ell m} = \\int_{S^2} f\\, \\overline{Y_\\ell^m}\\, d\\Omega\\). This is the "Fourier series on the sphere."</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Applications</div>
    <div class="env-body">
        <p>Spherical harmonics appear throughout physics: the angular wavefunctions of the hydrogen atom, the multipole expansion in electrostatics, the analysis of the cosmic microwave background radiation, and the representation of gravitational and magnetic fields of planets.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-spherical-harmonics',
                    title: 'Spherical Harmonics Y_l^m on a Sphere',
                    description: 'Visualize the real-valued spherical harmonics on a sphere surface. The color encodes the value (red positive, blue negative). Adjust l and m to explore different harmonics.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 480,
                            originX: 0, originY: 0, scale: 1
                        });
                        var ell = 2, em = 0;
                        var rotAngle = 0.4;

                        VizEngine.createSlider(controls, 'l', 0, 6, ell, 1, function(v) { ell = Math.round(v); if (Math.abs(em) > ell) em = 0; draw(); });
                        VizEngine.createSlider(controls, 'm', -6, 6, em, 1, function(v) { em = Math.round(v); if (Math.abs(em) > ell) em = em > 0 ? ell : -ell; draw(); });

                        // Associated Legendre polynomial P_l^m(x) (unnormalized)
                        function legendreP(l, m, x) {
                            var absm = Math.abs(m);
                            if (absm > l) return 0;
                            // P_m^m
                            var pmm = 1.0;
                            if (absm > 0) {
                                var somx2 = Math.sqrt(1 - x * x);
                                var fact = 1.0;
                                for (var i = 1; i <= absm; i++) {
                                    pmm *= -fact * somx2;
                                    fact += 2.0;
                                }
                            }
                            if (l === absm) return pmm;
                            // P_{m+1}^m
                            var pmmp1 = x * (2 * absm + 1) * pmm;
                            if (l === absm + 1) return pmmp1;
                            // Recurrence
                            var pll = 0;
                            for (var ll = absm + 2; ll <= l; ll++) {
                                pll = (x * (2 * ll - 1) * pmmp1 - (ll + absm - 1) * pmm) / (ll - absm);
                                pmm = pmmp1;
                                pmmp1 = pll;
                            }
                            return pll;
                        }

                        // Real spherical harmonic
                        function realYlm(l, m, theta, phi) {
                            var absm = Math.abs(m);
                            var plm = legendreP(l, absm, Math.cos(theta));
                            // Normalization factor
                            var num = (2 * l + 1);
                            var factRatio = 1.0;
                            for (var i = l - absm + 1; i <= l + absm; i++) factRatio *= i;
                            var norm = Math.sqrt(num / (4 * Math.PI * factRatio));
                            if (m > 0) return norm * plm * Math.cos(m * phi) * Math.SQRT2;
                            if (m < 0) return norm * plm * Math.sin(absm * phi) * Math.SQRT2;
                            return norm * plm;
                        }

                        function draw() {
                            var ctx = viz.ctx;
                            var pw = viz.width;
                            var ph = viz.height;
                            var cx = pw / 2;
                            var cy = ph / 2 + 15;
                            var R = Math.min(pw, ph) * 0.36;

                            viz.clear();

                            // Render sphere as orthographic projection
                            var step = 2;
                            for (var sy = -R; sy <= R; sy += step) {
                                for (var sx = -R; sx <= R; sx += step) {
                                    var rr = Math.sqrt(sx * sx + sy * sy);
                                    if (rr > R) continue;
                                    // 3D point on sphere
                                    var sz = Math.sqrt(R * R - sx * sx - sy * sy);
                                    // Apply rotation around y-axis
                                    var cosA = Math.cos(rotAngle), sinA = Math.sin(rotAngle);
                                    var nx = sx * cosA + sz * sinA;
                                    var nz = -sx * sinA + sz * cosA;
                                    var ny = -sy;
                                    // Convert to spherical coords
                                    var rn = Math.sqrt(nx * nx + ny * ny + nz * nz);
                                    var theta = Math.acos(ny / rn);
                                    var phi = Math.atan2(nz, nx);
                                    // Evaluate Y_l^m
                                    var val = realYlm(ell, em, theta, phi);
                                    // Color map
                                    var t = (val + 0.5) / 1.0; // approximate normalization
                                    t = Math.max(0, Math.min(1, t));
                                    var rgb = VizEngine.colormapSample(t, 'coolwarm');
                                    // Simple shading
                                    var shade = 0.5 + 0.5 * sz / R;
                                    ctx.fillStyle = 'rgb(' + Math.round(rgb[0] * shade) + ',' + Math.round(rgb[1] * shade) + ',' + Math.round(rgb[2] * shade) + ')';
                                    ctx.fillRect(cx + sx, cy + sy, step, step);
                                }
                            }

                            // Labels
                            ctx.fillStyle = '#ffffffcc';
                            ctx.font = 'bold 15px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            ctx.fillText('Spherical Harmonic Y_' + ell + '^' + em, cx, 22);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('Eigenvalue: l(l+1) = ' + (ell * (ell + 1)), cx, 44);
                            ctx.fillText('Degeneracy: 2l+1 = ' + (2 * ell + 1) + ' harmonics share this eigenvalue', cx, ph - 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'How many spherical harmonics are there for \\(\\ell = 3\\)? List the allowed values of \\(m\\).',
                    hint: 'For a given \\(\\ell\\), \\(m\\) ranges from \\(-\\ell\\) to \\(\\ell\\).',
                    solution: 'For \\(\\ell = 3\\), \\(m \\in \\{-3, -2, -1, 0, 1, 2, 3\\}\\), giving \\(2(3)+1 = 7\\) spherical harmonics.'
                },
                {
                    question: 'The Legendre polynomial \\(P_2(x) = (3x^2 - 1)/2\\). Verify that \\(Y_2^0(\\theta,\\phi)\\) is an eigenfunction of the Laplace-Beltrami operator on the sphere with eigenvalue \\(-\\ell(\\ell+1) = -6\\).',
                    hint: 'Recall that \\(Y_2^0 \\propto P_2(\\cos\\theta) = (3\\cos^2\\theta - 1)/2\\). Use the angular Laplacian.',
                    solution: 'We need \\(\\Delta_{S^2} Y_2^0 = -6 Y_2^0\\). Since \\(Y_2^0\\) depends only on \\(\\theta\\), \\(\\Delta_{S^2} Y_2^0 = \\frac{1}{\\sin\\theta}\\frac{d}{d\\theta}(\\sin\\theta \\frac{d}{d\\theta})Y_2^0\\). With \\(Y_2^0 \\propto 3\\cos^2\\theta - 1\\), computing the derivative: \\(\\frac{d}{d\\theta}(3\\cos^2\\theta - 1) = -6\\cos\\theta\\sin\\theta\\), so \\(\\sin\\theta \\cdot (-6\\cos\\theta\\sin\\theta) = -6\\sin^2\\theta\\cos\\theta\\). Then \\(\\frac{d}{d\\theta}(-6\\sin^2\\theta\\cos\\theta) = -6(2\\sin\\theta\\cos^2\\theta - \\sin^3\\theta)\\). Dividing by \\(\\sin\\theta\\): \\(-6(2\\cos^2\\theta - \\sin^2\\theta) = -6(3\\cos^2\\theta - 1)\\). This equals \\(-6 \\cdot Y_2^0\\) (up to normalization), confirming eigenvalue \\(-6\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Degeneracy & Symmetry
        // ================================================================
        {
            id: 'sec-degeneracy',
            title: 'Degeneracy & Symmetry',
            content: `
<h2>Degeneracy & Symmetry</h2>

<div class="env-block intuition">
    <div class="env-title">Why Can Eigenvalues Repeat?</div>
    <div class="env-body">
        <p>For the 1D Dirichlet Laplacian \\(-u'' = \\lambda u\\) on \\([0,L]\\), the eigenvalues \\(\\lambda_n = (n\\pi/L)^2\\) are all distinct. Each eigenspace is one-dimensional. But in higher dimensions, <strong>degeneracy</strong> is the norm, not the exception. The same frequency can correspond to multiple, linearly independent vibration patterns.</p>
    </div>
</div>

<h3>Degeneracy on Rectangles</h3>

<p>On a square \\([0,1]^2\\), the eigenvalues of the Dirichlet Laplacian are \\(\\lambda_{mn} = \\pi^2(m^2 + n^2)\\). The eigenvalue \\(\\lambda = 5\\pi^2\\) is achieved by both \\((m,n) = (1,2)\\) and \\((m,n) = (2,1)\\). The eigenfunctions \\(\\sin(\\pi x)\\sin(2\\pi y)\\) and \\(\\sin(2\\pi x)\\sin(\\pi y)\\) are linearly independent but have the same eigenvalue.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 13.6 (Symmetry and Degeneracy)</div>
    <div class="env-body">
        <p>If the domain \\(\\Omega\\) has a symmetry group \\(G\\) (rotations, reflections), then \\(G\\) acts on each eigenspace. By representation theory, eigenspaces carry representations of \\(G\\), and their dimension must be at least as large as the dimension of the corresponding irreducible representation.</p>
        <p>In particular:</p>
        <ul>
            <li><strong>Square:</strong> The dihedral group \\(D_4\\) can force 2-fold degeneracy.</li>
            <li><strong>Disk:</strong> Rotational symmetry \\(SO(2)\\) forces the eigenfunctions \\(\\cos(m\\theta)\\) and \\(\\sin(m\\theta)\\) to share an eigenvalue for each \\(m \\ge 1\\).</li>
            <li><strong>Sphere:</strong> Full rotational symmetry \\(SO(3)\\) forces \\((2\\ell+1)\\)-fold degeneracy.</li>
        </ul>
    </div>
</div>

<h3>Accidental Degeneracy</h3>

<p>Some degeneracies are not explained by symmetry. On a rectangle with side ratio \\(a/b = \\sqrt{p/q}\\) for certain integers \\(p,q\\), "accidental" eigenvalue coincidences can occur. These are number-theoretic phenomena related to representing integers as sums of squares.</p>

<div class="env-block example">
    <div class="env-title">Example: "Can You Hear the Shape of a Drum?"</div>
    <div class="env-body">
        <p>Mark Kac (1966) famously asked whether the eigenvalue spectrum of the Laplacian uniquely determines the shape of the domain. The answer is <strong>no</strong>: Gordon, Webb, and Wolpert (1992) constructed pairs of non-isometric planar domains with identical Laplacian spectra. The eigenvalue list (including multiplicities) does not uniquely determine the boundary shape.</p>
    </div>
</div>

<h3>Breaking Degeneracy</h3>

<p>Perturbation of a symmetric domain typically <strong>splits</strong> degenerate eigenvalues. If we deform a circle into a slight ellipse, the double eigenvalues of the disk generically split into two close but distinct eigenvalues. This is analogous to the splitting of energy levels in quantum mechanics when a symmetric potential is perturbed.</p>
`,
            visualizations: [
                {
                    id: 'viz-degeneracy',
                    title: 'Degenerate Modes on a Square',
                    description: 'Two different eigenfunctions with the same eigenvalue on a square. Use the blend slider to see how any linear combination of these modes is also an eigenfunction with the same eigenvalue.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 0, originY: 0, scale: 1
                        });
                        var blend = 0.0;
                        var m1 = 1, n1 = 2, m2 = 2, n2 = 1;

                        VizEngine.createSlider(controls, 'Blend \u03B1', 0, 1, blend, 0.01, function(v) { blend = v; draw(); });
                        VizEngine.createSlider(controls, 'm\u2081', 1, 4, m1, 1, function(v) {
                            m1 = Math.round(v); draw();
                        });
                        VizEngine.createSlider(controls, 'n\u2081', 1, 4, n1, 1, function(v) {
                            n1 = Math.round(v); draw();
                        });

                        function draw() {
                            // Force m2,n2 = n1,m1 for degeneracy on a square
                            m2 = n1; n2 = m1;
                            var lam1 = m1 * m1 + n1 * n1;
                            var lam2 = m2 * m2 + n2 * n2;
                            var degenerate = (lam1 === lam2) && (m1 !== m2 || n1 !== n2);

                            viz.drawHeatmap(
                                function(x, y) {
                                    if (x < 0 || x > 1 || y < 0 || y > 1) return 0;
                                    var f1 = Math.sin(m1 * Math.PI * x) * Math.sin(n1 * Math.PI * y);
                                    var f2 = Math.sin(m2 * Math.PI * x) * Math.sin(n2 * Math.PI * y);
                                    return (1 - blend) * f1 + blend * f2;
                                },
                                [0, 1], [0, 1], 'coolwarm'
                            );
                            var ctx = viz.ctx;
                            ctx.fillStyle = '#ffffffcc';
                            ctx.font = 'bold 13px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('(1-\u03B1)\u00B7sin(' + m1 + '\u03C0x)sin(' + n1 + '\u03C0y) + \u03B1\u00B7sin(' + m2 + '\u03C0x)sin(' + n2 + '\u03C0y)', 10, 20);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('\u03BB\u2081 = \u03C0\u00B2(' + m1 + '\u00B2+' + n1 + '\u00B2) = ' + (lam1) + '\u03C0\u00B2', 10, 40);
                            ctx.fillText('\u03BB\u2082 = \u03C0\u00B2(' + m2 + '\u00B2+' + n2 + '\u00B2) = ' + (lam2) + '\u03C0\u00B2', 10, 58);
                            ctx.fillStyle = degenerate ? '#3fb950cc' : '#f85149cc';
                            ctx.fillText(degenerate ? 'DEGENERATE: same eigenvalue, different modes' : 'Not degenerate (m\u2081=m\u2082, n\u2081=n\u2082 or \u03BB\u2081\u2260\u03BB\u2082)', 10, 78);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'On the unit square, find all pairs \\((m,n)\\) with \\(m^2 + n^2 = 25\\). What is the degeneracy of the eigenvalue \\(\\lambda = 25\\pi^2\\)?',
                    hint: 'Find all ways to write 25 as a sum of two positive squares.',
                    solution: 'The representations of 25 as \\(m^2 + n^2\\) with \\(m,n \\ge 1\\) are: \\((3,4), (4,3)\\). Also \\(5^2 + 0^2 = 25\\) but \\(n = 0\\) is not allowed (gives zero eigenfunction). So the degeneracy is 2, from the two modes \\(\\sin(3\\pi x)\\sin(4\\pi y)\\) and \\(\\sin(4\\pi x)\\sin(3\\pi y)\\).'
                },
                {
                    question: 'Explain why the eigenvalues of the Dirichlet Laplacian on a rectangle \\([0,a] \\times [0,b]\\) are always simple (non-degenerate) when \\(a^2/b^2\\) is irrational.',
                    hint: 'If \\(\\lambda_{m_1,n_1} = \\lambda_{m_2,n_2}\\), what equation must \\(a^2/b^2\\) satisfy?',
                    solution: 'If \\(\\pi^2(m_1^2/a^2 + n_1^2/b^2) = \\pi^2(m_2^2/a^2 + n_2^2/b^2)\\), then \\((m_1^2 - m_2^2)/a^2 = (n_2^2 - n_1^2)/b^2\\), so \\(a^2/b^2 = (m_1^2 - m_2^2)/(n_2^2 - n_1^2)\\), which is rational (when the denominator is nonzero). If \\(a^2/b^2\\) is irrational, this is impossible, so no two distinct pairs can give the same eigenvalue.'
                }
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to Sturm-Liouville
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Bridge: The Eigenvalue Perspective',
            content: `
<h2>Bridge: The Eigenvalue Perspective</h2>

<div class="env-block intuition">
    <div class="env-title">A Unifying Theme</div>
    <div class="env-body">
        <p>Throughout this chapter, we have solved different PDEs on different domains. In every case, the method was the same: assume a product form, substitute, and obtain eigenvalue problems for ODEs. The solutions, whether sines, Bessel functions, or Legendre polynomials, are all <strong>eigenfunctions of self-adjoint differential operators</strong>.</p>
    </div>
</div>

<h3>The Pattern</h3>

<table style="width:100%; border-collapse:collapse; margin:1em 0;">
<tr style="border-bottom:2px solid #30363d;">
    <th style="text-align:left; padding:8px; color:#c9d1d9;">Domain</th>
    <th style="text-align:left; padding:8px; color:#c9d1d9;">Coordinates</th>
    <th style="text-align:left; padding:8px; color:#c9d1d9;">ODE</th>
    <th style="text-align:left; padding:8px; color:#c9d1d9;">Eigenfunctions</th>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:8px;">Rectangle</td>
    <td style="padding:8px;">Cartesian</td>
    <td style="padding:8px;">\\(X'' + \\lambda X = 0\\)</td>
    <td style="padding:8px;">\\(\\sin(n\\pi x/a)\\)</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:8px;">Disk (angular)</td>
    <td style="padding:8px;">Polar</td>
    <td style="padding:8px;">\\(\\Theta'' + m^2\\Theta = 0\\)</td>
    <td style="padding:8px;">\\(\\cos(m\\theta), \\sin(m\\theta)\\)</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:8px;">Disk (radial)</td>
    <td style="padding:8px;">Polar</td>
    <td style="padding:8px;">Bessel's equation</td>
    <td style="padding:8px;">\\(J_m(\\alpha_{mn} r/a)\\)</td>
</tr>
<tr style="border-bottom:1px solid #21262d;">
    <td style="padding:8px;">Sphere (polar)</td>
    <td style="padding:8px;">Spherical</td>
    <td style="padding:8px;">Legendre's equation</td>
    <td style="padding:8px;">\\(P_\\ell^m(\\cos\\theta)\\)</td>
</tr>
<tr>
    <td style="padding:8px;">Sphere (azimuthal)</td>
    <td style="padding:8px;">Spherical</td>
    <td style="padding:8px;">\\(\\Phi'' + m^2\\Phi = 0\\)</td>
    <td style="padding:8px;">\\(e^{im\\phi}\\)</td>
</tr>
</table>

<p>Each of these ODEs has the form</p>
\\[
\\frac{d}{dx}\\!\\left[p(x)\\,\\frac{dy}{dx}\\right] + [q(x) + \\lambda\\, w(x)]\\,y = 0,
\\]
<p>with appropriate boundary or periodicity conditions. This is the <strong>Sturm-Liouville problem</strong>, which we will study systematically in the next chapter.</p>

<h3>What Sturm-Liouville Theory Gives Us</h3>

<p>The key results, which we have seen in examples but not yet proved in generality, are:</p>

<div class="env-block theorem">
    <div class="env-title">Preview: Sturm-Liouville Theorem</div>
    <div class="env-body">
        <ol>
            <li><strong>Countable eigenvalues:</strong> \\(\\lambda_1 < \\lambda_2 < \\lambda_3 < \\cdots \\to \\infty\\).</li>
            <li><strong>Orthogonality:</strong> eigenfunctions corresponding to distinct eigenvalues are orthogonal with respect to the weight \\(w(x)\\).</li>
            <li><strong>Completeness:</strong> the eigenfunctions form a basis for the relevant \\(L^2\\) space.</li>
        </ol>
    </div>
</div>

<p>These three properties are why separation of variables <em>works</em>: the eigenfunction expansions converge because of completeness; coefficients can be computed by orthogonality; and the eigenvalue ordering gives a natural "frequency" ordering from low to high.</p>

<div class="env-block remark">
    <div class="env-title">Looking Ahead</div>
    <div class="env-body">
        <p>In Chapter 14, we will prove the Sturm-Liouville theorem and unify all the special functions we have encountered. Bessel functions, Legendre polynomials, and sines are all Sturm-Liouville eigenfunctions, just for different choices of \\(p, q, w\\).</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-double-fourier',
                    title: '2D Fourier Series Convergence',
                    description: 'Build a 2D function as a sum of double Fourier sine series modes. Add terms one by one and watch the approximation improve. The target function is a localized bump.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            originX: 0, originY: 0, scale: 1
                        });
                        var Nterms = 1;

                        VizEngine.createSlider(controls, 'Terms N', 1, 20, Nterms, 1, function(v) {
                            Nterms = Math.round(v); draw();
                        });

                        // Target: bump at (0.3, 0.6)
                        // Coefficients B_mn = 4 * integral of f*sin(m*pi*x)*sin(n*pi*y)
                        // For a Gaussian-like bump centered at (x0,y0):
                        var x0 = 0.3, y0 = 0.6, sig = 0.12;

                        // Precompute coefficients
                        var maxMN = 20;
                        var coeffs = [];
                        for (var m = 1; m <= maxMN; m++) {
                            for (var n = 1; n <= maxMN; n++) {
                                // Numerical integration (simple midpoint)
                                var sum = 0;
                                var Ns = 40;
                                for (var i = 0; i < Ns; i++) {
                                    for (var j = 0; j < Ns; j++) {
                                        var x = (i + 0.5) / Ns;
                                        var y = (j + 0.5) / Ns;
                                        var f = Math.exp(-((x - x0) * (x - x0) + (y - y0) * (y - y0)) / (2 * sig * sig));
                                        sum += f * Math.sin(m * Math.PI * x) * Math.sin(n * Math.PI * y);
                                    }
                                }
                                coeffs.push({ m: m, n: n, B: 4 * sum / (Ns * Ns) });
                            }
                        }
                        // Sort by eigenvalue magnitude (m^2 + n^2)
                        coeffs.sort(function(a, b) { return (a.m * a.m + a.n * a.n) - (b.m * b.m + b.n * b.n); });

                        function draw() {
                            viz.drawHeatmap(
                                function(x, y) {
                                    if (x < 0 || x > 1 || y < 0 || y > 1) return 0;
                                    var val = 0;
                                    var N = Math.min(Nterms, coeffs.length);
                                    for (var k = 0; k < N; k++) {
                                        val += coeffs[k].B * Math.sin(coeffs[k].m * Math.PI * x) * Math.sin(coeffs[k].n * Math.PI * y);
                                    }
                                    return val;
                                },
                                [0, 1], [0, 1], 'inferno'
                            );
                            var ctx = viz.ctx;
                            ctx.fillStyle = '#ffffffcc';
                            ctx.font = 'bold 14px -apple-system,sans-serif';
                            ctx.textAlign = 'left';
                            ctx.fillText('Double Fourier Series: ' + Nterms + ' term' + (Nterms > 1 ? 's' : ''), 12, 22);
                            ctx.font = '12px -apple-system,sans-serif';
                            ctx.fillText('Target: Gaussian bump at (0.3, 0.6)', 12, 42);
                            if (Nterms <= coeffs.length) {
                                var c = coeffs[Nterms - 1];
                                ctx.fillText('Latest term: (m,n) = (' + c.m + ',' + c.n + '), B = ' + c.B.toFixed(4), 12, 60);
                            }
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Show that the Bessel equation \\(r^2 R\'\' + rR\' + (\\mu^2 r^2 - m^2)R = 0\\) can be written in Sturm-Liouville form. Identify \\(p(r)\\), \\(q(r)\\), \\(w(r)\\), and the eigenvalue parameter.',
                    hint: 'Divide through by \\(r\\) and identify the standard Sturm-Liouville structure.',
                    solution: 'Dividing by \\(r\\): \\(rR\'\' + R\' + (\\mu^2 r - m^2/r)R = 0\\), which is \\(\\frac{d}{dr}(rR\') + (\\mu^2 r - m^2/r)R = 0\\). In Sturm-Liouville form with \\(\\lambda = \\mu^2\\): \\(\\frac{d}{dr}(r\\frac{dR}{dr}) - \\frac{m^2}{r}R + \\lambda\\, r\\, R = 0\\). So \\(p(r) = r\\), \\(q(r) = -m^2/r\\), \\(w(r) = r\\), and \\(\\lambda = \\mu^2\\).'
                },
                {
                    question: 'Verify that on the unit square, the first 10 eigenvalues \\(\\lambda_{mn} = \\pi^2(m^2 + n^2)\\) are: \\(2, 5, 5, 8, 10, 10, 13, 13, 17, 17\\) (in units of \\(\\pi^2\\)). Which are degenerate?',
                    hint: 'List all \\(m^2 + n^2\\) for small \\(m,n \\ge 1\\) and sort.',
                    solution: 'Computing \\(m^2 + n^2\\) for \\(m,n \\ge 1\\): \\((1,1) \\to 2\\), \\((1,2),(2,1) \\to 5\\), \\((2,2) \\to 8\\), \\((1,3),(3,1) \\to 10\\), \\((2,3),(3,2) \\to 13\\), \\((1,4),(4,1) \\to 17\\). Sorted: \\(2, 5, 5, 8, 10, 10, 13, 13, 17, 17\\). Degenerate pairs: \\(5\\pi^2\\) (2-fold), \\(10\\pi^2\\) (2-fold), \\(13\\pi^2\\) (2-fold), \\(17\\pi^2\\) (2-fold). Only \\(2\\pi^2\\) and \\(8\\pi^2\\) are simple.'
                },
                {
                    question: 'Solve the 2D heat equation \\(u_t = \\nabla^2 u\\) on the unit square with homogeneous Dirichlet conditions and initial data \\(u(x,y,0) = \\sin(\\pi x)\\sin(2\\pi y)\\). Write the solution for all \\(t > 0\\).',
                    hint: 'The initial data is already a single eigenfunction.',
                    solution: 'Since the initial data matches the eigenfunction with \\((m,n) = (1,2)\\), the solution is \\[u(x,y,t) = e^{-5\\pi^2 t}\\sin(\\pi x)\\sin(2\\pi y),\\] because the eigenvalue is \\(\\lambda_{12} = \\pi^2(1 + 4) = 5\\pi^2\\) and each mode decays as \\(e^{-\\lambda_{mn} t}\\).'
                }
            ]
        }
    ]
});
