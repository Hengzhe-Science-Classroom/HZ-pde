window.CHAPTERS = window.CHAPTERS || [];
window.CHAPTERS.push({
    id: 'ch02',
    number: 2,
    title: 'Method of Characteristics',
    subtitle: 'Reducing PDEs to ODEs along curves',
    sections: [
        // ================================================================
        // SECTION 1: Motivation
        // ================================================================
        {
            id: 'sec-motivation',
            title: 'Why Characteristics?',
            content: `
<h2>Why Characteristics?</h2>

<div class="env-block intuition">
    <div class="env-title">The Core Idea</div>
    <div class="env-body">
        <p>A first-order PDE asks for a function \\(u(x,y)\\) (or \\(u(x,t)\\)) satisfying a relationship among \\(u\\), its partial derivatives, and the independent variables. The method of characteristics converts this PDE into a family of ODEs by finding special curves in the \\((x,y)\\)-plane along which the PDE simplifies to an ordinary differential equation. These curves are the <strong>characteristics</strong>.</p>
    </div>
</div>

<p>Consider the simplest first-order PDE, the transport equation:</p>

\\[
u_t + c\\, u_x = 0.
\\]

<p>In Chapter 1, we discovered that the solution is \\(u(x,t) = f(x - ct)\\) for any function \\(f\\). The lines \\(x - ct = \\text{const}\\) are the characteristics: along each such line, \\(u\\) is constant. The PDE tells us that information propagates along these lines at speed \\(c\\).</p>

<p>But the transport equation is linear and constant-coefficient. What happens when the coefficients depend on \\(x\\), \\(y\\), or (most interestingly) on \\(u\\) itself? The method of characteristics handles all of these cases in a unified framework.</p>

<h3>From PDE to ODE</h3>

<p>The strategy is always the same:</p>
<ol>
    <li><strong>Find the characteristic curves</strong> in the \\((x,y)\\) or \\((x,t)\\) plane along which the PDE reduces to an ODE.</li>
    <li><strong>Solve the ODE</strong> along each characteristic.</li>
    <li><strong>Piece together</strong> the family of solutions to build the solution surface \\(u(x,y)\\).</li>
</ol>

<p>When the PDE is linear, the characteristics are independent of \\(u\\) and can be computed in advance. When the PDE is quasi-linear (the highest-order derivatives appear linearly, but the coefficients depend on \\(u\\)), the characteristics depend on the solution itself, leading to phenomena like <em>shock waves</em> and <em>rarefaction fans</em>.</p>

<div class="env-block remark">
    <div class="env-title">Historical Note</div>
    <div class="env-body">
        <p>The method of characteristics was developed by Cauchy, Monge, and Amp&egrave;re in the early 19th century. It remains one of the most powerful exact-solution techniques for first-order PDEs and plays a foundational role in the modern theory of hyperbolic conservation laws.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-characteristic-curves',
                    title: 'Characteristic Curves in the (x,t) Plane',
                    description: 'Explore how characteristic curves fill the (x,t) plane for different equations. For the linear transport equation u_t + c u_x = 0, they are straight lines. For the variable-coefficient equation u_t + x u_x = 0, they are exponentials. Adjust the equation type and speed.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 280, originY: 360, scale: 50
                        });

                        var eqType = 0; // 0: constant, 1: variable coeff, 2: Burgers-like
                        var cVal = 1.0;
                        var numCurves = 11;

                        VizEngine.createSlider(controls, 'c (speed)', -2, 3, cVal, 0.1, function(v) {
                            cVal = v;
                            draw();
                        });

                        var eqLabel = document.createElement('span');
                        eqLabel.className = 'viz-slider-label';
                        eqLabel.style.cssText = 'margin-left:8px;font-size:0.78rem;color:#8b949e;';
                        eqLabel.textContent = 'u_t + c u_x = 0';
                        controls.appendChild(eqLabel);

                        VizEngine.createButton(controls, 'Constant coeff', function() {
                            eqType = 0;
                            eqLabel.textContent = 'u_t + c u_x = 0';
                            draw();
                        });
                        VizEngine.createButton(controls, 'Variable coeff', function() {
                            eqType = 1;
                            eqLabel.textContent = 'u_t + x u_x = 0';
                            draw();
                        });
                        VizEngine.createButton(controls, 'Burgers-like', function() {
                            eqType = 2;
                            eqLabel.textContent = 'u_t + u u_x = 0 (initial u = x0)';
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            // Axis labels
                            viz.drawText('x', 5.2, 0.3, viz.colors.text, 13);
                            viz.drawText('t', 0.3, 6.8, viz.colors.text, 13);

                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange,
                                         viz.colors.green, viz.colors.purple, viz.colors.pink,
                                         viz.colors.red, viz.colors.yellow, viz.colors.blue,
                                         viz.colors.teal, viz.colors.orange];

                            for (var i = 0; i < numCurves; i++) {
                                var x0 = -5 + i * 10 / (numCurves - 1);
                                var col = colors[i % colors.length];

                                ctx.strokeStyle = col;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                var started = false;

                                for (var step = 0; step <= 200; step++) {
                                    var t = step * 7 / 200;
                                    var x;

                                    if (eqType === 0) {
                                        // u_t + c u_x = 0: x(t) = x0 + c*t
                                        x = x0 + cVal * t;
                                    } else if (eqType === 1) {
                                        // u_t + x u_x = 0: dx/dt = x => x(t) = x0 * exp(t)
                                        x = x0 * Math.exp(t);
                                    } else {
                                        // Burgers: u_t + u u_x = 0, u(x,0) = x0
                                        // dx/dt = u = x0 => x(t) = x0 + x0*t = x0(1+t)
                                        x = x0 * (1 + t);
                                    }

                                    if (!isFinite(x) || Math.abs(x) > 10) {
                                        started = false;
                                        continue;
                                    }

                                    var scr = viz.toScreen(x, t);
                                    if (!started) {
                                        ctx.moveTo(scr[0], scr[1]);
                                        started = true;
                                    } else {
                                        ctx.lineTo(scr[0], scr[1]);
                                    }
                                }
                                ctx.stroke();

                                // Mark starting point
                                viz.drawPoint(x0, 0, col, null, 3);
                            }

                            // Title
                            viz.screenText('Characteristic curves', viz.width / 2, 18, viz.colors.white, 14);
                            viz.screenText('Each curve carries constant information from initial data',
                                          viz.width / 2, 36, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: []
        },

        // ================================================================
        // SECTION 2: Quasi-Linear Equations
        // ================================================================
        {
            id: 'sec-quasi-linear',
            title: 'Quasi-Linear Equations',
            content: `
<h2>Quasi-Linear First-Order PDEs</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Quasi-Linear First-Order PDE)</div>
    <div class="env-body">
        <p>A <strong>quasi-linear</strong> first-order PDE in two variables has the form</p>
        \\[
        a(x, y, u)\\, u_x + b(x, y, u)\\, u_y = c(x, y, u),
        \\]
        <p>where \\(a\\), \\(b\\), and \\(c\\) are given functions. The equation is "quasi-linear" because it is linear in the first derivatives \\(u_x\\) and \\(u_y\\), but the coefficients \\(a\\), \\(b\\), \\(c\\) may depend nonlinearly on \\(u\\).</p>
    </div>
</div>

<p>Important special cases:</p>
<ul>
    <li><strong>Linear:</strong> \\(a\\), \\(b\\), \\(c\\) depend only on \\((x,y)\\), not on \\(u\\). Example: \\(u_x + y\\, u_y = 0\\).</li>
    <li><strong>Semilinear:</strong> \\(a\\), \\(b\\) depend only on \\((x,y)\\), but \\(c\\) may depend on \\(u\\). Example: \\(u_t + c\\, u_x = u^2\\).</li>
    <li><strong>Quasi-linear:</strong> All three coefficients may depend on \\(u\\). Example: \\(u_t + u\\, u_x = 0\\) (Burgers' equation).</li>
</ul>

<h3>Geometric Interpretation</h3>

<p>Think of the solution \\(u(x,y)\\) as defining a surface \\(z = u(x,y)\\) in \\((x,y,z)\\)-space. The PDE says that at every point of this surface, the normal vector \\((-u_x, -u_y, 1)\\) is perpendicular to the vector field \\((a, b, c)\\). Equivalently, the vector \\((a, b, c)\\) is <em>tangent</em> to the solution surface at every point.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.1 (Geometric Form)</div>
    <div class="env-body">
        <p>The equation \\(a\\, u_x + b\\, u_y = c\\) is equivalent to requiring that the vector field \\(\\mathbf{V} = (a, b, c)\\) is everywhere tangent to the solution surface \\(z = u(x,y)\\). In other words:</p>
        \\[
        \\mathbf{V} \\cdot \\mathbf{n} = 0 \\quad \\text{where } \\mathbf{n} = (u_x, u_y, -1).
        \\]
    </div>
</div>

<p>The integral curves of \\(\\mathbf{V} = (a, b, c)\\) are curves in \\((x, y, z)\\)-space that lie on the solution surface. Their projections onto the \\((x,y)\\)-plane are the <strong>characteristic curves</strong>, and along each one the PDE reduces to an ODE for \\(u\\).</p>

<div class="env-block example">
    <div class="env-title">Example: Linear Transport</div>
    <div class="env-body">
        <p>For \\(u_t + c\\, u_x = 0\\), we have \\(a = c\\), \\(b = 1\\), \\(c = 0\\) (using \\((x,t)\\) coordinates). The vector field is \\((c, 1, 0)\\), so \\(u\\) is constant along the curves satisfying</p>
        \\[
        \\frac{dx}{c} = \\frac{dt}{1} = \\frac{du}{0}.
        \\]
        <p>From \\(du = 0\\): \\(u\\) is constant. From \\(dx/c = dt\\): \\(x = ct + x_0\\). The characteristics are straight lines \\(x - ct = x_0\\), and \\(u = f(x_0) = f(x - ct)\\).</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-method-step-by-step',
                    title: 'Building the Solution Surface Step by Step',
                    description: 'Watch the method of characteristics in action: from an initial curve, characteristic curves emanate into the (x,t) plane. Along each one, the ODE is solved, building up the solution surface piece by piece.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            originX: 100, originY: 380, scale: 60
                        });

                        var time = 0;
                        var animating = false;
                        var speed = 1.0;
                        var nChars = 15;

                        VizEngine.createSlider(controls, 'Time', 0, 3, time, 0.05, function(v) {
                            time = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) return;
                            animating = true;
                            time = 0;
                            viz.animate(function(t) {
                                time += 0.015;
                                if (time > 3) {
                                    time = 3;
                                    viz.stopAnimation();
                                    animating = false;
                                }
                                draw();
                            });
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            time = 0;
                            viz.stopAnimation();
                            animating = false;
                            draw();
                        });

                        // Initial condition: u(x,0) = sin(pi*x) for x in [0,2]
                        function u0(x0) {
                            return Math.sin(Math.PI * x0 / 2);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            viz.drawText('x', 7, 0.3, viz.colors.text, 13);
                            viz.drawText('t', 0.3, 5.8, viz.colors.text, 13);

                            var colors = [viz.colors.blue, viz.colors.teal, viz.colors.orange,
                                         viz.colors.green, viz.colors.purple, viz.colors.pink,
                                         viz.colors.red, viz.colors.yellow];

                            // Draw initial curve on x-axis
                            ctx.strokeStyle = viz.colors.white;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            for (var i = 0; i <= 100; i++) {
                                var xx = i * 4 / 100;
                                var scr = viz.toScreen(xx, 0);
                                i === 0 ? ctx.moveTo(scr[0], scr[1]) : ctx.lineTo(scr[0], scr[1]);
                            }
                            ctx.stroke();

                            // Draw characteristics up to current time
                            // u_t + u_x = 0 => characteristics: x = x0 + t, u = u0(x0)
                            for (var j = 0; j < nChars; j++) {
                                var x0 = j * 4 / (nChars - 1);
                                var col = colors[j % colors.length];
                                var uVal = u0(x0);

                                ctx.strokeStyle = col + 'aa';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                var started = false;

                                for (var step = 0; step <= 100; step++) {
                                    var tt = step * Math.min(time, 3) / 100;
                                    var xc = x0 + tt; // characteristic for u_t + u_x = 0

                                    if (xc > 8) break;
                                    var scr = viz.toScreen(xc, tt);
                                    if (!started) {
                                        ctx.moveTo(scr[0], scr[1]);
                                        started = true;
                                    } else {
                                        ctx.lineTo(scr[0], scr[1]);
                                    }
                                }
                                ctx.stroke();

                                // Draw starting point
                                viz.drawPoint(x0, 0, col, null, 3);

                                // Draw moving point at current time
                                if (time > 0) {
                                    var xNow = x0 + time;
                                    if (xNow <= 8) {
                                        viz.drawPoint(xNow, time, col, null, 4);
                                    }
                                }
                            }

                            // Draw solution profile at current time
                            if (time > 0) {
                                ctx.strokeStyle = viz.colors.white;
                                ctx.lineWidth = 2;
                                ctx.setLineDash([4, 3]);
                                ctx.beginPath();
                                var started2 = false;
                                for (var k = 0; k <= 100; k++) {
                                    var xp = k * 8 / 100;
                                    var scr2 = viz.toScreen(xp, time);
                                    if (!started2) {
                                        ctx.moveTo(scr2[0], scr2[1]);
                                        started2 = true;
                                    } else {
                                        ctx.lineTo(scr2[0], scr2[1]);
                                    }
                                }
                                ctx.stroke();
                                ctx.setLineDash([]);
                            }

                            viz.screenText('u_t + u_x = 0,  u(x,0) = sin(\\u03C0x/2)', viz.width / 2, 18, viz.colors.white, 13);
                            viz.screenText('Characteristics: x = x\\u2080 + t (parallel lines)', viz.width / 2, 36, viz.colors.text, 11);
                            viz.screenText('t = ' + time.toFixed(2), viz.width - 60, viz.height - 10, viz.colors.teal, 12);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Consider the PDE \\(u_x + 2u_y = 0\\) with initial data \\(u(x,0) = e^{-x^2}\\). Write down the characteristic equations and solve for \\(u(x,y)\\).',
                    hint: 'The characteristics satisfy \\(dx/1 = dy/2 = du/0\\). From the first ratio, \\(y = 2x + C\\).',
                    solution: 'The characteristic equations are \\(\\frac{dx}{1} = \\frac{dy}{2} = \\frac{du}{0}\\). From \\(du = 0\\): \\(u\\) is constant along characteristics. From \\(dy/dx = 2\\): \\(y = 2x + C\\), so \\(C = y - 2x\\). The general solution is \\(u = f(y - 2x)\\). Applying the initial condition: \\(u(x,0) = f(-2x) = e^{-x^2}\\), so \\(f(s) = e^{-s^2/4}\\). Therefore \\(u(x,y) = e^{-(y-2x)^2/4}\\).'
                },
            ]
        },

        // ================================================================
        // SECTION 3: The Method
        // ================================================================
        {
            id: 'sec-method',
            title: 'The Method',
            content: `
<h2>The Method of Characteristics</h2>

<div class="env-block intuition">
    <div class="env-title">The Recipe</div>
    <div class="env-body">
        <p>Given \\(a(x,y,u)\\, u_x + b(x,y,u)\\, u_y = c(x,y,u)\\), the idea is to parameterize curves \\((x(s), y(s))\\) such that along each curve, the PDE becomes an ODE for \\(u(s) = u(x(s), y(s))\\).</p>
    </div>
</div>

<h3>The Characteristic ODEs</h3>

<p>Along any curve \\((x(s), y(s))\\) in the domain, the chain rule gives</p>
\\[
\\frac{du}{ds} = u_x \\frac{dx}{ds} + u_y \\frac{dy}{ds}.
\\]
<p>Compare this with the PDE \\(a\\, u_x + b\\, u_y = c\\). If we choose the curve so that</p>
\\[
\\frac{dx}{ds} = a, \\quad \\frac{dy}{ds} = b,
\\]
<p>then the chain rule gives \\(\\frac{du}{ds} = a\\, u_x + b\\, u_y = c\\). We have reduced the PDE to a system of ODEs.</p>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.2 (Characteristic Equations)</div>
    <div class="env-body">
        <p>The first-order quasi-linear PDE \\(a\\, u_x + b\\, u_y = c\\) is equivalent to the <strong>characteristic system</strong>:</p>
        \\[
        \\frac{dx}{ds} = a(x,y,u), \\quad \\frac{dy}{ds} = b(x,y,u), \\quad \\frac{du}{ds} = c(x,y,u).
        \\]
        <p>Equivalently, in "Lagrange-Charpit" notation:</p>
        \\[
        \\frac{dx}{a} = \\frac{dy}{b} = \\frac{du}{c}.
        \\]
    </div>
</div>

<h3>Solving the Cauchy Problem</h3>

<div class="env-block definition">
    <div class="env-title">Definition (Cauchy Problem)</div>
    <div class="env-body">
        <p>The <strong>Cauchy problem</strong> (or initial-value problem) for a first-order PDE consists of the PDE together with an <strong>initial curve</strong> \\(\\Gamma\\) and prescribed values of \\(u\\) on \\(\\Gamma\\). Typically, \\(\\Gamma\\) is the \\(x\\)-axis or a segment thereof, and \\(u(x,0) = f(x)\\).</p>
    </div>
</div>

<p>The algorithm is:</p>
<ol>
    <li><strong>Parameterize the initial curve:</strong> \\(x(0) = x_0\\), \\(y(0) = 0\\), \\(u(0) = f(x_0)\\).</li>
    <li><strong>Solve the characteristic ODEs</strong> with these initial conditions to get \\(x(s; x_0)\\), \\(y(s; x_0)\\), \\(u(s; x_0)\\).</li>
    <li><strong>Eliminate \\(s\\) and \\(x_0\\):</strong> Invert \\(x = x(s; x_0)\\), \\(y = y(s; x_0)\\) to express \\(s\\) and \\(x_0\\) in terms of \\(x\\) and \\(y\\), then substitute into \\(u(s; x_0)\\) to obtain \\(u(x,y)\\).</li>
</ol>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.3 (Local Existence and Uniqueness)</div>
    <div class="env-body">
        <p>If \\(a\\), \\(b\\), \\(c\\) are \\(C^1\\) functions and the initial curve \\(\\Gamma\\) is <strong>non-characteristic</strong> (i.e., the characteristics are transverse to \\(\\Gamma\\)), then the Cauchy problem has a unique \\(C^1\\) solution in a neighborhood of \\(\\Gamma\\).</p>
        <p>The transversality condition is: the vector \\((a, b)\\) is not tangent to \\(\\Gamma\\) at any point.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example: Variable-Coefficient Equation</div>
    <div class="env-body">
        <p>Solve \\(x\\, u_x + y\\, u_y = u\\) with \\(u(x,1) = g(x)\\).</p>
        <p>Characteristic equations: \\(\\frac{dx}{x} = \\frac{dy}{y} = \\frac{du}{u}\\).</p>
        <p>From \\(dx/x = dy/y\\): \\(\\ln|x| = \\ln|y| + C_1\\), so \\(x/y = \\text{const}\\).</p>
        <p>From \\(dy/y = du/u\\): \\(\\ln|u| = \\ln|y| + C_2\\), so \\(u/y = \\text{const}\\).</p>
        <p>With \\(y(0) = 1\\), \\(x(0) = x_0\\), \\(u(0) = g(x_0)\\): along the characteristic through \\(x_0\\), we have \\(x/y = x_0\\) and \\(u/y = g(x_0)\\). Therefore \\(x_0 = x/y\\) and \\(u = y \\cdot g(x/y)\\).</p>
    </div>
</div>

<div class="viz-placeholder" data-viz="viz-method-step-by-step"></div>
`,
            visualizations: [],
            exercises: [
                {
                    question: 'Solve \\(u_t + t\\, u_x = 0\\) with \\(u(x,0) = \\sin(x)\\).',
                    hint: 'The characteristic equations are \\(dx/dt = t\\), so \\(x = x_0 + t^2/2\\).',
                    solution: 'Characteristics: \\(dx/dt = t\\) gives \\(x = x_0 + t^2/2\\). Since \\(du/dt = 0\\), \\(u\\) is constant along characteristics: \\(u = \\sin(x_0) = \\sin(x - t^2/2)\\).'
                },
                {
                    question: 'Solve \\(u_x + u_y = u\\) with \\(u(x,0) = e^x\\).',
                    hint: 'Set up \\(dx/1 = dy/1 = du/u\\) and use the initial condition \\(u(x_0, 0) = e^{x_0}\\).',
                    solution: 'From \\(dx = dy\\): \\(y = x + C_1\\), so \\(C_1 = y - x\\). Parameterize by \\(s\\) along \\(y\\)-direction: \\(x = x_0 + s\\), \\(y = s\\), and \\(du/ds = u\\) gives \\(u = e^{x_0} e^s\\). Since \\(s = y\\) and \\(x_0 = x - y\\): \\(u(x,y) = e^{x-y} \\cdot e^y = e^x\\). Check: \\(u_x + u_y = e^x + 0 = e^x = u\\). \\(\\checkmark\\)'
                },
            ]
        },

        // ================================================================
        // SECTION 4: Worked Examples
        // ================================================================
        {
            id: 'sec-examples',
            title: 'Worked Examples',
            content: `
<h2>Worked Examples</h2>

<div class="env-block example">
    <div class="env-title">Example 1: \\(u_t + u_x = 0\\), \\(u(x,0) = e^{-x^2}\\)</div>
    <div class="env-body">
        <p>This is constant-speed transport. Characteristics: \\(dx/dt = 1\\), so \\(x = x_0 + t\\). Solution: \\(u(x,t) = e^{-(x-t)^2}\\). A Gaussian pulse translating to the right at speed 1.</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 2: \\(x\\, u_x + y\\, u_y = 2u\\), \\(u(x,1) = x^2\\)</div>
    <div class="env-body">
        <p><strong>Step 1.</strong> Characteristic equations: \\(\\frac{dx}{x} = \\frac{dy}{y} = \\frac{du}{2u}\\).</p>
        <p><strong>Step 2.</strong> From \\(dx/x = dy/y\\): \\(x/y = C_1\\). From \\(dy/y = du/(2u)\\): \\(u/y^2 = C_2\\).</p>
        <p><strong>Step 3.</strong> Initial data: at \\(y = 1\\), \\(x = x_0\\), \\(u = x_0^2\\). So \\(C_1 = x_0\\), \\(C_2 = x_0^2\\).</p>
        <p>Thus \\(x/y = x_0\\) and \\(u/y^2 = x_0^2 = (x/y)^2\\), giving</p>
        \\[u(x,y) = x^2.\\]
        <p><strong>Check:</strong> \\(u_x = 2x\\), \\(u_y = 0\\). Then \\(x(2x) + y(0) = 2x^2 = 2u\\). \\(\\checkmark\\)</p>
    </div>
</div>

<div class="env-block example">
    <div class="env-title">Example 3: Semilinear equation \\(u_t + u_x = u^2\\), \\(u(x,0) = \\frac{1}{1+x^2}\\)</div>
    <div class="env-body">
        <p><strong>Step 1.</strong> Characteristics: \\(dx/dt = 1\\), so \\(x = x_0 + t\\).</p>
        <p><strong>Step 2.</strong> Along a characteristic: \\(du/dt = u^2\\). This is a separable ODE:</p>
        \\[\\frac{du}{u^2} = dt \\implies -\\frac{1}{u} = t + C \\implies u = \\frac{u_0}{1 - u_0 t},\\]
        <p>where \\(u_0 = u(x_0, 0) = \\frac{1}{1+x_0^2}\\).</p>
        <p><strong>Step 3.</strong> Since \\(x_0 = x - t\\):</p>
        \\[u(x,t) = \\frac{\\frac{1}{1+(x-t)^2}}{1 - \\frac{t}{1+(x-t)^2}} = \\frac{1}{1 + (x-t)^2 - t}.\\]
        <p><strong>Blow-up:</strong> The solution becomes infinite when \\(1 + (x-t)^2 - t = 0\\), i.e., when \\(t = 1 + (x-t)^2\\). The earliest blow-up occurs at \\(x = t\\) when \\(t = 1\\). The nonlinearity \\(u^2\\) on the right-hand side causes the solution to blow up in finite time.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Blow-Up: A Warning</div>
    <div class="env-body">
        <p>Semilinear equations with superlinear source terms (like \\(u^2\\)) can produce solutions that become infinite in finite time. This is not a failure of the method; it is a genuine feature of the PDE. The method of characteristics tells us exactly <em>when</em> and <em>where</em> the solution ceases to exist.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-burgers-evolution',
                    title: 'Wave Steepening and Shock Formation',
                    description: 'For Burgers\' equation u_t + u u_x = 0, the wave speed depends on u itself. Taller parts of the wave travel faster, causing the profile to steepen until a shock forms. Watch the evolution from smooth initial data to multi-valued (pre-shock) behavior.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 60, originY: 300, scale: 50
                        });

                        var time = 0;
                        var animating = false;

                        var timeSlider = VizEngine.createSlider(controls, 'Time t', 0, 2, time, 0.02, function(v) {
                            time = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) return;
                            animating = true;
                            time = 0;
                            viz.animate(function(t) {
                                time += 0.008;
                                timeSlider.value = time;
                                if (time > 2) {
                                    time = 2;
                                    viz.stopAnimation();
                                    animating = false;
                                }
                                draw();
                            });
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            time = 0;
                            timeSlider.value = 0;
                            viz.stopAnimation();
                            animating = false;
                            draw();
                        });

                        // Initial condition: smooth hump
                        function u0(x) {
                            if (x < 0 || x > 4) return 0;
                            return Math.sin(Math.PI * x / 4);
                        }

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Custom axes for u vs x
                            // x-axis
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(50, 300);
                            ctx.lineTo(540, 300);
                            ctx.stroke();
                            // u-axis
                            ctx.beginPath();
                            ctx.moveTo(60, 350);
                            ctx.lineTo(60, 40);
                            ctx.stroke();

                            // Axis labels
                            viz.screenText('x', 530, 315, viz.colors.text, 13);
                            viz.screenText('u', 45, 50, viz.colors.text, 13);

                            // Axis ticks
                            ctx.fillStyle = viz.colors.text;
                            ctx.font = '10px -apple-system,sans-serif';
                            ctx.textAlign = 'center';
                            for (var tick = 0; tick <= 8; tick += 2) {
                                var tx = 60 + tick * 50;
                                ctx.fillText(tick.toString(), tx, 315);
                            }
                            ctx.textAlign = 'right';
                            ctx.fillText('1', 55, 250);

                            // Grid
                            ctx.strokeStyle = viz.colors.grid;
                            ctx.lineWidth = 0.5;
                            ctx.beginPath();
                            ctx.moveTo(60, 250);
                            ctx.lineTo(540, 250);
                            ctx.stroke();

                            // Draw solution using parametric method
                            // x(t) = x0 + u0(x0)*t, u(t) = u0(x0)
                            var points = [];
                            var nPts = 400;
                            for (var i = 0; i <= nPts; i++) {
                                var x0 = -1 + i * 10 / nPts;
                                var uVal = u0(x0);
                                var xNow = x0 + uVal * time;
                                points.push({ x: xNow, u: uVal });
                            }

                            // Check for shock (characteristics crossing)
                            var hasShock = false;
                            for (var j = 1; j < points.length; j++) {
                                if (points[j].x < points[j-1].x) {
                                    hasShock = true;
                                    break;
                                }
                            }

                            // Draw the profile
                            ctx.strokeStyle = hasShock ? viz.colors.red : viz.colors.blue;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            var started = false;
                            for (var k = 0; k < points.length; k++) {
                                var sx = 60 + points[k].x * 50;
                                var sy = 300 - points[k].u * 50;
                                if (sx < 50 || sx > 545) { started = false; continue; }
                                if (!started) {
                                    ctx.moveTo(sx, sy);
                                    started = true;
                                } else {
                                    ctx.lineTo(sx, sy);
                                }
                            }
                            ctx.stroke();

                            // Also draw initial condition faintly
                            if (time > 0.01) {
                                ctx.strokeStyle = viz.colors.white + '33';
                                ctx.lineWidth = 1;
                                ctx.beginPath();
                                started = false;
                                for (var m = 0; m <= 200; m++) {
                                    var xx = -1 + m * 10 / 200;
                                    var uu = u0(xx);
                                    var ssx = 60 + xx * 50;
                                    var ssy = 300 - uu * 50;
                                    if (ssx < 50 || ssx > 545) { started = false; continue; }
                                    if (!started) { ctx.moveTo(ssx, ssy); started = true; }
                                    else { ctx.lineTo(ssx, ssy); }
                                }
                                ctx.stroke();
                            }

                            // Title and status
                            viz.screenText("Burgers' equation: u_t + u u_x = 0", viz.width / 2, 18, viz.colors.white, 14);

                            // Shock time for sin initial condition on [0,4] is t_b = 4/pi
                            var tBreak = 4 / Math.PI;
                            if (time < tBreak - 0.05) {
                                viz.screenText('t = ' + time.toFixed(2) + '  (smooth)',
                                              viz.width / 2, 36, viz.colors.teal, 11);
                            } else if (time < tBreak + 0.05) {
                                viz.screenText('t = ' + time.toFixed(2) + '  (BREAKING!)',
                                              viz.width / 2, 36, viz.colors.yellow, 11);
                            } else {
                                viz.screenText('t = ' + time.toFixed(2) + '  (multi-valued: shock needed)',
                                              viz.width / 2, 36, viz.colors.red, 11);
                            }

                            viz.screenText('Shock time t_b = 4/\\u03C0 \\u2248 ' + tBreak.toFixed(3),
                                          viz.width / 2, viz.height - 12, viz.colors.text, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'Solve \\(y\\, u_x - x\\, u_y = 0\\) with \\(u(x,0) = x^2\\) for \\(x > 0\\).',
                    hint: 'The characteristic equations give \\(dx/y = dy/(-x)\\), which leads to \\(x\\,dx + y\\,dy = 0\\).',
                    solution: 'From \\(x\\,dx + y\\,dy = 0\\): \\(x^2 + y^2 = C\\). So \\(u\\) is constant on circles centered at the origin. At \\(y = 0\\): \\(C = x_0^2\\), \\(u = x_0^2 = C = x^2 + y^2\\). Therefore \\(u(x,y) = x^2 + y^2\\). Check: \\(u_x = 2x\\), \\(u_y = 2y\\), and \\(y(2x) - x(2y) = 0\\). \\(\\checkmark\\)'
                },
            ]
        },

        // ================================================================
        // SECTION 5: Burgers' Equation
        // ================================================================
        {
            id: 'sec-burgers',
            title: "Burgers' Equation",
            content: `
<h2>Burgers' Equation</h2>

<div class="env-block definition">
    <div class="env-title">Definition (Inviscid Burgers' Equation)</div>
    <div class="env-body">
        <p>The <strong>inviscid Burgers' equation</strong> is</p>
        \\[
        u_t + u\\, u_x = 0.
        \\]
        <p>This is the simplest quasi-linear first-order PDE. It models the steepening of waves and the formation of shocks.</p>
    </div>
</div>

<h3>Characteristics of Burgers' Equation</h3>

<p>The characteristic equations are:</p>
\\[
\\frac{dx}{dt} = u, \\quad \\frac{du}{dt} = 0.
\\]

<p>The second equation says \\(u\\) is constant along each characteristic. The first equation then says each characteristic is a straight line with slope \\(1/u_0\\) in the \\((x,t)\\)-plane:</p>
\\[
x(t) = x_0 + u_0\\, t, \\quad \\text{where } u_0 = u(x_0, 0).
\\]

<div class="env-block intuition">
    <div class="env-title">Why Waves Steepen</div>
    <div class="env-body">
        <p>Each point on the initial profile travels at a speed equal to its own amplitude \\(u_0\\). Points where \\(u_0\\) is large travel faster than points where \\(u_0\\) is small. If the initial profile has a region where \\(u\\) decreases from left to right, the faster points overtake the slower ones, and the profile steepens. Eventually, the profile becomes vertical, and the classical solution ceases to exist.</p>
    </div>
</div>

<h3>Breaking Time</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.4 (Breaking Time)</div>
    <div class="env-body">
        <p>For Burgers' equation \\(u_t + u u_x = 0\\) with smooth initial data \\(u(x,0) = f(x)\\), the solution remains smooth for \\(t < t_b\\) and develops a singularity at \\(t = t_b\\), where</p>
        \\[
        t_b = \\frac{-1}{\\min_{x} f'(x)}.
        \\]
        <p>If \\(f'(x) \\geq 0\\) everywhere (the initial profile is non-decreasing), the solution stays smooth for all time.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Proof Sketch</div>
    <div class="env-body">
        <p>Two characteristics starting at \\(x_1 < x_2\\) with \\(f(x_1) > f(x_2)\\) (i.e., \\(f\\) is decreasing) will cross at time</p>
        \\[
        t^* = \\frac{x_2 - x_1}{f(x_1) - f(x_2)}.
        \\]
        <p>Taking the minimum over all such pairs (and passing to the limit \\(x_2 \\to x_1\\)) gives \\(t_b = -1/\\min f'(x)\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<div class="env-block example">
    <div class="env-title">Example: \\(u(x,0) = -\\sin(\\pi x)\\) on \\([-1, 1]\\)</div>
    <div class="env-body">
        <p>\\(f'(x) = -\\pi \\cos(\\pi x)\\), which achieves its minimum \\(-\\pi\\) at \\(x = 0\\). So</p>
        \\[t_b = \\frac{1}{\\pi} \\approx 0.318.\\]
        <p>The shock forms first at \\(x = 0\\), where the wave is steepest.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-shock-formation',
                    title: 'Characteristic Crossing and Shock Formation',
                    description: 'Characteristics for Burgers\' equation are straight lines whose slopes depend on the initial data. When characteristics cross, the solution becomes multi-valued, signaling the need for a shock. Drag the initial profile to see how different data leads to earlier or later breaking.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            originX: 80, originY: 380, scale: 70
                        });

                        var amplitude = 1.0;
                        VizEngine.createSlider(controls, 'Amplitude A', 0.2, 2.0, amplitude, 0.1, function(v) {
                            amplitude = v;
                            draw();
                        });

                        // Initial condition: u(x,0) = A * sin(pi*x) on [-1,1]
                        function u0(x) {
                            if (x < -1 || x > 1) return 0;
                            return amplitude * Math.sin(Math.PI * x);
                        }

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            viz.drawText('x', 6, 0.3, viz.colors.text, 13);
                            viz.drawText('t', 0.3, 4.8, viz.colors.text, 13);

                            var nChars = 25;
                            var tMax = 4;

                            // Breaking time
                            var tBreak = 1 / (amplitude * Math.PI);

                            // Draw characteristics
                            for (var i = 0; i < nChars; i++) {
                                var x0 = -2 + i * 4 / (nChars - 1);
                                var uVal = u0(x0);

                                // Characteristic: x = x0 + u0 * t
                                // Color based on u0 value
                                var hue;
                                if (uVal > 0) {
                                    hue = viz.colors.blue;
                                } else if (uVal < 0) {
                                    hue = viz.colors.red;
                                } else {
                                    hue = viz.colors.text;
                                }

                                ctx.strokeStyle = hue + '99';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();

                                var started = false;
                                for (var step = 0; step <= 100; step++) {
                                    var t = step * tMax / 100;
                                    var x = x0 + uVal * t;
                                    if (Math.abs(x) > 6) break;
                                    var scr = viz.toScreen(x, t);
                                    if (scr[1] < 5 || scr[1] > viz.height - 5) { started = false; continue; }
                                    if (!started) { ctx.moveTo(scr[0], scr[1]); started = true; }
                                    else { ctx.lineTo(scr[0], scr[1]); }
                                }
                                ctx.stroke();

                                // Start point
                                viz.drawPoint(x0, 0, hue, null, 2.5);
                            }

                            // Draw breaking time line
                            if (tBreak < tMax) {
                                var scrLeft = viz.toScreen(-6, tBreak);
                                var scrRight = viz.toScreen(6, tBreak);
                                ctx.strokeStyle = viz.colors.yellow + '88';
                                ctx.lineWidth = 1;
                                ctx.setLineDash([6, 4]);
                                ctx.beginPath();
                                ctx.moveTo(scrLeft[0], scrLeft[1]);
                                ctx.lineTo(scrRight[0], scrRight[1]);
                                ctx.stroke();
                                ctx.setLineDash([]);

                                viz.drawText('t_b', -5.5, tBreak + 0.15, viz.colors.yellow, 11);
                            }

                            viz.screenText("Burgers' equation characteristics", viz.width / 2, 18, viz.colors.white, 14);
                            viz.screenText('u(x,0) = ' + amplitude.toFixed(1) + ' sin(\\u03C0x),  t_b = 1/(' +
                                          amplitude.toFixed(1) + '\\u03C0) \\u2248 ' + tBreak.toFixed(3),
                                          viz.width / 2, 36, viz.colors.teal, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For \\(u_t + u u_x = 0\\) with \\(u(x,0) = 1 - x^2\\) on \\([-1,1]\\), find the breaking time \\(t_b\\).',
                    hint: 'Compute \\(f\'(x) = -2x\\) and find its minimum on \\([-1,1]\\).',
                    solution: '\\(f\'(x) = -2x\\). On \\([-1,1]\\), \\(f\'\\) has minimum at \\(x = 1\\): \\(f\'(1) = -2\\). So \\(t_b = -1/(-2) = 1/2\\). The shock first appears at \\(x = 1 + u_0(1) \\cdot t_b = 1 + 0 \\cdot 1/2 = 1\\) at time \\(t = 1/2\\).'
                },
                {
                    question: 'Show that if \\(u(x,0) = f(x)\\) is non-decreasing (\\(f\' \\geq 0\\) everywhere), the characteristics for Burgers\' equation never cross, so the solution stays smooth forever.',
                    hint: 'Two characteristics starting at \\(x_1 < x_2\\) have \\(u_0(x_1) \\leq u_0(x_2)\\), so the characteristic from \\(x_1\\) travels slower.',
                    solution: 'If \\(x_1 < x_2\\), then \\(f(x_1) \\leq f(x_2)\\). At time \\(t\\): characteristic from \\(x_1\\) is at \\(x_1 + f(x_1)t \\leq x_2 + f(x_2)t\\) (characteristic from \\(x_2\\)), since \\(x_1 < x_2\\) and \\(f(x_1)t \\leq f(x_2)t\\). Characteristics maintain their ordering, so they never cross. Formally, \\(\\min f\' \\geq 0\\) means \\(t_b = +\\infty\\).'
                }
            ]
        },

        // ================================================================
        // SECTION 6: Shock Waves
        // ================================================================
        {
            id: 'sec-shocks',
            title: 'Shock Waves',
            content: `
<h2>Shock Waves</h2>

<p>When characteristics cross, the classical (smooth) solution ceases to exist. Physically, the solution develops a <strong>shock</strong>: a sharp discontinuity that propagates through the medium. To make sense of solutions beyond the breaking time, we must introduce <em>weak solutions</em> and the <em>Rankine-Hugoniot condition</em>.</p>

<h3>Conservation Form</h3>

<p>Burgers' equation can be written in <strong>conservation form</strong>:</p>
\\[
u_t + \\left(\\frac{u^2}{2}\\right)_x = 0.
\\]

<p>More generally, a scalar conservation law is</p>
\\[
u_t + F(u)_x = 0,
\\]
<p>where \\(F(u)\\) is the <strong>flux function</strong>. For Burgers, \\(F(u) = u^2/2\\).</p>

<p>The conservation form is essential: it tells us that the total "mass" \\(\\int u\\, dx\\) is conserved, even across discontinuities. This is the physically meaningful form of the equation.</p>

<h3>Rankine-Hugoniot Condition</h3>

<div class="env-block theorem">
    <div class="env-title">Theorem 2.5 (Rankine-Hugoniot Condition)</div>
    <div class="env-body">
        <p>If the solution \\(u\\) of the conservation law \\(u_t + F(u)_x = 0\\) has a discontinuity (shock) along the curve \\(x = s(t)\\), then the shock speed is</p>
        \\[
        \\dot{s}(t) = \\frac{F(u_R) - F(u_L)}{u_R - u_L} = \\frac{[F]}{[u]},
        \\]
        <p>where \\(u_L = \\lim_{x \\to s(t)^-} u(x,t)\\) and \\(u_R = \\lim_{x \\to s(t)^+} u(x,t)\\) are the left and right limits.</p>
    </div>
</div>

<div class="env-block proof">
    <div class="env-title">Derivation</div>
    <div class="env-body">
        <p>Integrate the conservation law \\(u_t + F(u)_x = 0\\) over a control volume \\([a, b]\\) that contains the shock at \\(x = s(t)\\):</p>
        \\[
        \\frac{d}{dt}\\int_a^b u\\, dx = F(u(a,t)) - F(u(b,t)).
        \\]
        <p>Splitting the integral at \\(x = s(t)\\) and using the Leibniz rule:</p>
        \\[
        \\int_a^{s^-} u_t\\, dx + u_L \\dot{s} + \\int_{s^+}^b u_t\\, dx - u_R \\dot{s} = F(u(a)) - F(u(b)).
        \\]
        <p>The integrals give \\(-F(u_L) + F(u(a)) + F(u(b)) - F(u_R)\\). Simplifying yields \\(\\dot{s}(u_L - u_R) = F(u_L) - F(u_R)\\).</p>
    </div>
    <div class="qed">&marker;</div>
</div>

<p>For Burgers' equation with \\(F(u) = u^2/2\\):</p>
\\[
\\dot{s} = \\frac{u_L^2/2 - u_R^2/2}{u_L - u_R} = \\frac{u_L + u_R}{2}.
\\]
<p>The shock speed is the average of the left and right values.</p>

<h3>Entropy Condition</h3>

<p>The Rankine-Hugoniot condition alone does not uniquely determine the solution. We need an additional criterion to pick the physically relevant solution.</p>

<div class="env-block definition">
    <div class="env-title">Definition (Lax Entropy Condition)</div>
    <div class="env-body">
        <p>A shock with left state \\(u_L\\) and right state \\(u_R\\) is <strong>admissible</strong> (entropy-satisfying) if</p>
        \\[
        F'(u_L) > \\dot{s} > F'(u_R),
        \\]
        <p>i.e., characteristics on the left impinge on the shock from behind, and characteristics on the right fall behind the shock. For Burgers: \\(u_L > \\dot{s} > u_R\\), which means \\(u_L > u_R\\): shocks only connect a larger left state to a smaller right state.</p>
    </div>
</div>

<div class="env-block remark">
    <div class="env-title">Physical Meaning</div>
    <div class="env-body">
        <p>The entropy condition ensures that information flows <em>into</em> the shock from both sides, not out of it. Shocks destroy information (increase entropy). A "shock" with \\(u_L < u_R\\) would spontaneously create information from nothing; such discontinuities are forbidden and must be replaced by <em>rarefaction waves</em>.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-rankine-hugoniot',
                    title: 'Rankine-Hugoniot: Shock Speed from Conservation',
                    description: 'A shock in Burgers\' equation moves at speed (u_L + u_R)/2, the average of the left and right states. Adjust u_L and u_R to see how the shock speed changes. The area swept by the shock exactly balances the conservation law.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 400,
                            originX: 80, originY: 300, scale: 80
                        });

                        var uL = 2.0;
                        var uR = 0.5;
                        var time = 0;
                        var animating = false;

                        VizEngine.createSlider(controls, 'u_L', 0, 3, uL, 0.1, function(v) {
                            uL = v;
                            draw();
                        });
                        VizEngine.createSlider(controls, 'u_R', -1, 3, uR, 0.1, function(v) {
                            uR = v;
                            draw();
                        });

                        var timeSlider = VizEngine.createSlider(controls, 'Time', 0, 2, 0, 0.02, function(v) {
                            time = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) return;
                            animating = true;
                            time = 0;
                            viz.animate(function() {
                                time += 0.01;
                                timeSlider.value = time;
                                if (time > 2) { time = 2; viz.stopAnimation(); animating = false; }
                                draw();
                            });
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            var shockSpeed = (uL + uR) / 2;
                            var shockPos = shockSpeed * time;

                            // Custom coordinate system
                            var xToScreen = function(x) { return 80 + (x + 2) * 80; };
                            var uToScreen = function(u) { return 300 - u * 80; };

                            // Draw axes
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1.5;
                            ctx.beginPath();
                            ctx.moveTo(50, 300);
                            ctx.lineTo(540, 300);
                            ctx.stroke();
                            ctx.beginPath();
                            ctx.moveTo(80, 350);
                            ctx.lineTo(80, 40);
                            ctx.stroke();

                            viz.screenText('x', 530, 315, viz.colors.text, 13);
                            viz.screenText('u', 65, 50, viz.colors.text, 13);

                            // Draw u_L level
                            ctx.strokeStyle = viz.colors.blue + '44';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.moveTo(50, uToScreen(uL));
                            ctx.lineTo(540, uToScreen(uL));
                            ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('u_L = ' + uL.toFixed(1), 530, uToScreen(uL) - 10, viz.colors.blue, 10, 'right');

                            // Draw u_R level
                            ctx.strokeStyle = viz.colors.orange + '44';
                            ctx.lineWidth = 1;
                            ctx.setLineDash([4, 4]);
                            ctx.beginPath();
                            ctx.moveTo(50, uToScreen(uR));
                            ctx.lineTo(540, uToScreen(uR));
                            ctx.stroke();
                            ctx.setLineDash([]);
                            viz.screenText('u_R = ' + uR.toFixed(1), 530, uToScreen(uR) - 10, viz.colors.orange, 10, 'right');

                            // Draw step function (shock profile)
                            var shockScreenX = xToScreen(shockPos);

                            // Left state
                            ctx.strokeStyle = viz.colors.blue;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(50, uToScreen(uL));
                            ctx.lineTo(shockScreenX, uToScreen(uL));
                            ctx.stroke();

                            // Shock (vertical)
                            ctx.strokeStyle = viz.colors.red;
                            ctx.lineWidth = 2.5;
                            ctx.beginPath();
                            ctx.moveTo(shockScreenX, uToScreen(uL));
                            ctx.lineTo(shockScreenX, uToScreen(uR));
                            ctx.stroke();

                            // Right state
                            ctx.strokeStyle = viz.colors.orange;
                            ctx.lineWidth = 3;
                            ctx.beginPath();
                            ctx.moveTo(shockScreenX, uToScreen(uR));
                            ctx.lineTo(540, uToScreen(uR));
                            ctx.stroke();

                            // Shock speed arrow
                            if (time > 0.1) {
                                var arrowY = uToScreen(Math.max(uL, uR)) - 25;
                                ctx.strokeStyle = viz.colors.yellow;
                                ctx.lineWidth = 2;
                                ctx.beginPath();
                                ctx.moveTo(xToScreen(0), arrowY);
                                ctx.lineTo(shockScreenX, arrowY);
                                ctx.stroke();

                                // Arrowhead
                                ctx.fillStyle = viz.colors.yellow;
                                ctx.beginPath();
                                ctx.moveTo(shockScreenX, arrowY);
                                ctx.lineTo(shockScreenX - 8, arrowY - 4);
                                ctx.lineTo(shockScreenX - 8, arrowY + 4);
                                ctx.closePath();
                                ctx.fill();
                            }

                            // Entropy check
                            var entropyOK = uL > uR;

                            viz.screenText('Rankine-Hugoniot: shock speed = (u_L + u_R)/2 = ' +
                                          shockSpeed.toFixed(2), viz.width / 2, 18, viz.colors.white, 13);
                            viz.screenText('Entropy condition (u_L > u_R): ' +
                                          (entropyOK ? 'SATISFIED' : 'VIOLATED (should be rarefaction)'),
                                          viz.width / 2, 36,
                                          entropyOK ? viz.colors.green : viz.colors.red, 11);
                            viz.screenText('t = ' + time.toFixed(2) + ',  shock at x = ' + shockPos.toFixed(2),
                                          viz.width / 2, viz.height - 12, viz.colors.teal, 11);
                        }
                        draw();
                        return viz;
                    }
                },
                {
                    id: 'viz-rarefaction',
                    title: 'Rarefaction Wave: Expansion Fan',
                    description: 'When u_L < u_R, a shock violates the entropy condition. Instead, a rarefaction wave forms: characteristics spread out in a fan, and the solution is a smooth, self-similar expansion connecting u_L to u_R.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 420,
                            originX: 200, originY: 380, scale: 60
                        });

                        var uL = -1.0;
                        var uR = 1.5;

                        VizEngine.createSlider(controls, 'u_L', -2, 2, uL, 0.1, function(v) {
                            uL = v;
                            draw();
                        });
                        VizEngine.createSlider(controls, 'u_R', -2, 3, uR, 0.1, function(v) {
                            uR = v;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            viz.drawGrid(1);
                            viz.drawAxes();

                            var ctx = viz.ctx;
                            viz.drawText('x', 5.5, 0.3, viz.colors.text, 13);
                            viz.drawText('t', 0.3, 5.8, viz.colors.text, 13);

                            var nFanLines = 20;

                            // Draw characteristics from the left (x < 0)
                            for (var i = 0; i < 8; i++) {
                                var x0 = -5 + i * 0.7;
                                ctx.strokeStyle = viz.colors.blue + '88';
                                ctx.lineWidth = 1.2;
                                ctx.beginPath();
                                var scr0 = viz.toScreen(x0, 0);
                                ctx.moveTo(scr0[0], scr0[1]);
                                var xEnd = x0 + uL * 6;
                                var scr1 = viz.toScreen(xEnd, 6);
                                ctx.lineTo(scr1[0], scr1[1]);
                                ctx.stroke();
                            }

                            // Draw characteristics from the right (x > 0)
                            for (var j = 0; j < 8; j++) {
                                var x0r = 0.7 + j * 0.7;
                                ctx.strokeStyle = viz.colors.orange + '88';
                                ctx.lineWidth = 1.2;
                                ctx.beginPath();
                                var scrA = viz.toScreen(x0r, 0);
                                ctx.moveTo(scrA[0], scrA[1]);
                                var xEndR = x0r + uR * 6;
                                var scrB = viz.toScreen(xEndR, 6);
                                ctx.lineTo(scrB[0], scrB[1]);
                                ctx.stroke();
                            }

                            // Draw rarefaction fan from origin
                            for (var k = 0; k <= nFanLines; k++) {
                                var uFan = uL + (uR - uL) * k / nFanLines;
                                var t = 0.5; // to make them visible
                                ctx.strokeStyle = viz.colors.teal + 'cc';
                                ctx.lineWidth = 1.5;
                                ctx.beginPath();
                                var scrO = viz.toScreen(0, 0);
                                ctx.moveTo(scrO[0], scrO[1]);
                                var xFan = uFan * 6;
                                var scrF = viz.toScreen(xFan, 6);
                                ctx.lineTo(scrF[0], scrF[1]);
                                ctx.stroke();
                            }

                            // Mark the origin
                            viz.drawPoint(0, 0, viz.colors.white, null, 4);

                            // Label fan edges
                            var scrFanL = viz.toScreen(uL * 4.5, 4.5);
                            viz.screenText('x/t = u_L = ' + uL.toFixed(1), scrFanL[0] - 40, scrFanL[1] - 10, viz.colors.blue, 10);
                            var scrFanR = viz.toScreen(uR * 4.5, 4.5);
                            viz.screenText('x/t = u_R = ' + uR.toFixed(1), scrFanR[0] + 40, scrFanR[1] - 10, viz.colors.orange, 10);

                            viz.screenText('Rarefaction wave (expansion fan)', viz.width / 2, 18, viz.colors.white, 14);
                            viz.screenText('u(x,t) = x/t for u_L < x/t < u_R', viz.width / 2, 36, viz.colors.teal, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'For Burgers\' equation with the Riemann problem \\(u(x,0) = \\begin{cases} 3 & x < 0 \\\\ 1 & x > 0 \\end{cases}\\), find the shock speed and write the solution for \\(t > 0\\).',
                    hint: 'Since \\(u_L = 3 > u_R = 1\\), this is a shock. Use the Rankine-Hugoniot condition.',
                    solution: 'Shock speed: \\(\\dot{s} = (u_L + u_R)/2 = (3+1)/2 = 2\\). The shock moves at speed 2. Solution: \\(u(x,t) = \\begin{cases} 3 & x < 2t \\\\ 1 & x > 2t \\end{cases}\\). The entropy condition \\(u_L = 3 > u_R = 1\\) is satisfied.'
                },
                {
                    question: 'For the Riemann problem \\(u(x,0) = \\begin{cases} 0 & x < 0 \\\\ 2 & x > 0 \\end{cases}\\), explain why a shock is not admissible and write down the rarefaction wave solution.',
                    hint: 'Check the entropy condition: \\(u_L = 0 < u_R = 2\\). A rarefaction fan fills the gap.',
                    solution: 'A shock would have \\(u_L = 0 < u_R = 2\\), violating the entropy condition. Instead, the solution is a rarefaction wave: \\(u(x,t) = \\begin{cases} 0 & x/t < 0 \\\\ x/t & 0 \\leq x/t \\leq 2 \\\\ 2 & x/t > 2 \\end{cases}\\). In the fan region, \\(u = x/t\\) is the self-similar solution connecting the two states.'
                },
            ]
        },

        // ================================================================
        // SECTION 7: Bridge to Next Chapter
        // ================================================================
        {
            id: 'sec-bridge',
            title: 'Looking Ahead',
            content: `
<h2>Looking Ahead</h2>

<p>The method of characteristics is a complete tool for first-order PDEs: it reduces the PDE to ODEs, handles initial conditions, and even predicts when solutions break down. But several important questions remain.</p>

<h3>What We Have Learned</h3>

<table style="width:100%;border-collapse:collapse;margin:16px 0;">
    <tr style="border-bottom:2px solid var(--border-subtle);">
        <td style="padding:8px;font-weight:bold;">Concept</td>
        <td style="padding:8px;font-weight:bold;">Key Idea</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border-subtle);">
        <td style="padding:8px;">Characteristics</td>
        <td style="padding:8px;">Curves along which a PDE reduces to an ODE</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border-subtle);">
        <td style="padding:8px;">Quasi-linear PDE</td>
        <td style="padding:8px;">\\(a(x,y,u) u_x + b(x,y,u) u_y = c(x,y,u)\\)</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border-subtle);">
        <td style="padding:8px;">Characteristic system</td>
        <td style="padding:8px;">\\(dx/a = dy/b = du/c\\)</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border-subtle);">
        <td style="padding:8px;">Breaking time</td>
        <td style="padding:8px;">\\(t_b = -1/\\min f'(x)\\) for Burgers' equation</td>
    </tr>
    <tr style="border-bottom:1px solid var(--border-subtle);">
        <td style="padding:8px;">Rankine-Hugoniot</td>
        <td style="padding:8px;">\\(\\dot{s} = [F]/[u]\\) determines shock speed</td>
    </tr>
    <tr>
        <td style="padding:8px;">Entropy condition</td>
        <td style="padding:8px;">\\(F'(u_L) > \\dot{s} > F'(u_R)\\) selects physical shocks</td>
    </tr>
</table>

<h3>Limitations and Extensions</h3>

<p>The method of characteristics applies only to first-order PDEs. The great second-order equations of mathematical physics, the <strong>heat equation</strong>, <strong>wave equation</strong>, and <strong>Laplace's equation</strong>, require fundamentally different techniques.</p>

<p>However, the concepts from this chapter echo throughout PDE theory:</p>
<ul>
    <li><strong>Fourier series</strong> (Chapter 3) decompose initial data into modes, each of which evolves simply, much as characteristics decompose the domain into curves.</li>
    <li><strong>d'Alembert's formula</strong> (Chapter 7) for the wave equation is essentially a two-family version of the method of characteristics.</li>
    <li><strong>Conservation laws</strong> (Chapter 19) generalize Burgers' equation to systems, where shocks, rarefactions, and entropy conditions become far richer.</li>
</ul>

<div class="env-block remark">
    <div class="env-title">What Comes Next</div>
    <div class="env-body">
        <p>In <strong>Chapter 3</strong>, we develop <strong>Fourier series</strong>, which decompose functions into sums of sines and cosines. This is the main tool for solving the heat equation, wave equation, and Laplace's equation on bounded domains. The shift from first-order to second-order equations opens up a vast new landscape of phenomena: diffusion, vibration, and steady-state distributions.</p>
    </div>
</div>
`,
            visualizations: [
                {
                    id: 'viz-traffic-shock',
                    title: 'Traffic Flow: Shock Wave at a Red Light',
                    description: 'Cars approaching a red light create a shock wave: the transition from moving traffic (high speed, low density) to stopped traffic (zero speed, high density) propagates backward through the traffic stream. This is a physical realization of a conservation law shock.',
                    setup: function(body, controls) {
                        var viz = new VizEngine(body, {
                            width: 560, height: 380,
                            originX: 0, originY: 0, scale: 1
                        });

                        var time = 0;
                        var animating = false;
                        var nCars = 30;
                        var lightGreen = false;

                        var timeSlider = VizEngine.createSlider(controls, 'Time', 0, 8, 0, 0.05, function(v) {
                            time = v;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Animate', function() {
                            if (animating) return;
                            animating = true;
                            time = 0;
                            viz.animate(function() {
                                time += 0.025;
                                timeSlider.value = time;
                                if (time > 8) { time = 8; viz.stopAnimation(); animating = false; }
                                draw();
                            });
                        });

                        VizEngine.createButton(controls, 'Toggle Light', function() {
                            lightGreen = !lightGreen;
                            draw();
                        });

                        VizEngine.createButton(controls, 'Reset', function() {
                            time = 0;
                            timeSlider.value = 0;
                            lightGreen = false;
                            viz.stopAnimation();
                            animating = false;
                            draw();
                        });

                        function draw() {
                            viz.clear();
                            var ctx = viz.ctx;

                            // Road
                            var roadY = 200;
                            var roadH = 50;
                            ctx.fillStyle = '#222233';
                            ctx.fillRect(0, roadY - roadH / 2, viz.width, roadH);

                            // Road markings
                            ctx.strokeStyle = '#444455';
                            ctx.lineWidth = 2;
                            ctx.setLineDash([20, 15]);
                            ctx.beginPath();
                            ctx.moveTo(0, roadY);
                            ctx.lineTo(viz.width, roadY);
                            ctx.stroke();
                            ctx.setLineDash([]);

                            // Traffic light position
                            var lightX = 380;

                            // Draw traffic light
                            ctx.fillStyle = '#333344';
                            ctx.fillRect(lightX - 8, roadY - roadH / 2 - 60, 16, 55);
                            ctx.fillStyle = lightGreen ? '#22aa22' : '#444444';
                            ctx.beginPath();
                            ctx.arc(lightX, roadY - roadH / 2 - 40, 8, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.fillStyle = !lightGreen ? '#ff3333' : '#444444';
                            ctx.beginPath();
                            ctx.arc(lightX, roadY - roadH / 2 - 22, 8, 0, Math.PI * 2);
                            ctx.fill();

                            // Car positions
                            // Model: cars approach from left at speed v_free
                            // When red: cars pile up behind light, shock propagates backward
                            var vFree = 60; // pixels per time unit
                            var carSpacingFree = 40;
                            var carSpacingStopped = 18;
                            var shockSpeed = -15; // backward propagation in pixels/time

                            // Shock position (boundary between moving and stopped cars)
                            var shockX = lightX + shockSpeed * time;

                            for (var i = 0; i < nCars; i++) {
                                var initialX = lightX - 20 - i * carSpacingFree - vFree * 0; // start from light going back
                                var carX;

                                if (lightGreen) {
                                    // All cars moving
                                    carX = -200 + i * carSpacingFree + vFree * time;
                                } else {
                                    // Car starts far left and approaches
                                    var startX = -200 + i * carSpacingFree;
                                    var freeX = startX + vFree * time;

                                    // Stopped position for this car
                                    var stoppedX = lightX - 15 - i * carSpacingStopped;

                                    if (freeX >= stoppedX) {
                                        // Car has reached the queue
                                        carX = stoppedX;
                                    } else {
                                        carX = freeX;
                                    }
                                }

                                if (carX < -20 || carX > viz.width + 20) continue;

                                // Determine if car is stopped
                                var isStopped = !lightGreen && carX <= lightX - 10 && carX >= (lightX - 15 - i * carSpacingStopped - 2);
                                var carColor = isStopped ? viz.colors.red : viz.colors.blue;

                                // Draw car
                                ctx.fillStyle = carColor;
                                var carW = 14;
                                var carH = 10;
                                ctx.beginPath();
                                ctx.roundRect(carX - carW / 2, roadY - 5 - carH / 2, carW, carH, 3);
                                ctx.fill();

                                // Headlights
                                ctx.fillStyle = '#ffee88';
                                ctx.beginPath();
                                ctx.arc(carX + carW / 2 - 1, roadY - 5 - 2, 1.5, 0, Math.PI * 2);
                                ctx.fill();
                                ctx.beginPath();
                                ctx.arc(carX + carW / 2 - 1, roadY - 5 + 2, 1.5, 0, Math.PI * 2);
                                ctx.fill();
                            }

                            // Labels
                            viz.screenText('Traffic Shock Wave', viz.width / 2, 25, viz.colors.white, 16);

                            if (!lightGreen) {
                                viz.screenText('Red light: cars stop, shock propagates backward',
                                              viz.width / 2, 50, viz.colors.red, 11);

                                // Draw shock wave indicator
                                if (time > 0.5) {
                                    var shockIndicatorX = Math.max(50, lightX - 15 - (time * 8) * carSpacingStopped / carSpacingFree * 3);
                                    ctx.strokeStyle = viz.colors.yellow + 'aa';
                                    ctx.lineWidth = 2;
                                    ctx.setLineDash([6, 4]);
                                    ctx.beginPath();
                                    ctx.moveTo(shockIndicatorX, roadY - 50);
                                    ctx.lineTo(shockIndicatorX, roadY + 50);
                                    ctx.stroke();
                                    ctx.setLineDash([]);
                                    viz.screenText('shock front', shockIndicatorX, roadY + 60, viz.colors.yellow, 10);
                                }
                            } else {
                                viz.screenText('Green light: cars accelerate, rarefaction wave',
                                              viz.width / 2, 50, viz.colors.green, 11);
                            }

                            // Density plot below
                            var plotY = 310;
                            var plotH = 50;
                            ctx.strokeStyle = viz.colors.axis;
                            ctx.lineWidth = 1;
                            ctx.beginPath();
                            ctx.moveTo(30, plotY);
                            ctx.lineTo(530, plotY);
                            ctx.stroke();

                            viz.screenText('density \\u03C1', 28, plotY - 30, viz.colors.text, 9, 'left');
                            viz.screenText('x', 535, plotY + 5, viz.colors.text, 9);

                            // Draw density profile
                            ctx.strokeStyle = viz.colors.teal;
                            ctx.lineWidth = 2;
                            ctx.beginPath();

                            var queueEnd = lightX - 15 - Math.min(nCars - 1, Math.floor(time * vFree / carSpacingFree)) * carSpacingStopped;
                            for (var px = 30; px < 530; px++) {
                                var density;
                                if (!lightGreen) {
                                    if (px > lightX) {
                                        density = 0;
                                    } else if (px > Math.max(queueEnd, 30)) {
                                        density = 0.9; // high density
                                    } else {
                                        density = 0.3; // low density (free flow)
                                    }
                                } else {
                                    density = 0.3;
                                }
                                var py = plotY - density * plotH;
                                px === 30 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
                            }
                            ctx.stroke();

                            viz.screenText('t = ' + time.toFixed(1), viz.width - 50, viz.height - 10, viz.colors.teal, 11);
                        }
                        draw();
                        return viz;
                    }
                }
            ],
            exercises: [
                {
                    question: 'In the traffic flow model \\(\\rho_t + (\\rho v(\\rho))_x = 0\\) with \\(v(\\rho) = v_{\\max}(1 - \\rho/\\rho_{\\max})\\), show that the flux \\(F(\\rho) = \\rho v(\\rho)\\) is concave and find the speed of a shock between \\(\\rho_L\\) and \\(\\rho_R\\).',
                    hint: 'Compute \\(F(\\rho) = v_{\\max}(\\rho - \\rho^2/\\rho_{\\max})\\) and check that \\(F\'\'(\\rho) < 0\\).',
                    solution: '\\(F(\\rho) = v_{\\max}(\\rho - \\rho^2/\\rho_{\\max})\\). Then \\(F\'(\\rho) = v_{\\max}(1 - 2\\rho/\\rho_{\\max})\\) and \\(F\'\'(\\rho) = -2v_{\\max}/\\rho_{\\max} < 0\\), confirming concavity. Shock speed: \\(\\dot{s} = [F]/[\\rho] = v_{\\max}\\left(1 - (\\rho_L + \\rho_R)/\\rho_{\\max}\\right)\\). For heavy traffic (\\(\\rho_L + \\rho_R > \\rho_{\\max}\\)), the shock moves backward, as we see at traffic lights.'
                },
                {
                    question: '(Riemann problem for Burgers) Solve \\(u_t + uu_x = 0\\) with \\(u(x,0) = \\begin{cases} 1 & x < 0 \\\\ 0 & 0 < x < 1 \\\\ 2 & x > 1 \\end{cases}\\) for small \\(t > 0\\). Identify all waves (shocks and rarefactions).',
                    hint: 'There are two jumps in the initial data: a decrease at \\(x = 0\\) (shock) and an increase at \\(x = 1\\) (rarefaction).',
                    solution: 'At \\(x = 0\\): \\(u_L = 1 > u_R = 0\\), so a shock forms with speed \\(\\dot{s} = (1+0)/2 = 1/2\\). At \\(x = 1\\): \\(u_L = 0 < u_R = 2\\), so a rarefaction fan forms with \\(u = (x-1)/t\\) for \\(0 < (x-1)/t < 2\\). The solution is: \\(u = 1\\) for \\(x < t/2\\), \\(u = 0\\) for \\(t/2 < x < 1\\), \\(u = (x-1)/t\\) for \\(1 < x < 1+2t\\), \\(u = 2\\) for \\(x > 1+2t\\). (For larger \\(t\\), the shock catches the rarefaction.)'
                }
            ]
        }
    ]
});
