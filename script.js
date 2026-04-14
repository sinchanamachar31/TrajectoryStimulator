let chart;
let animationIndex = 0;
let fullData = [];
let animationInterval;

function plotTrajectory() {
  
  const angleDeg = document.getElementById("angle").value;
  const speed = document.getElementById("speed").value;
  document.body.style.background = "radial-gradient(circle at bottom, #001, #000)";

  if (!angleDeg || !speed) {
    alert("Enter both values!");
    return;
  }

  const angle = angleDeg * Math.PI / 180;
  const g = 9.8;

  fullData = [];

  // Generate full trajectory
  for (let t = 0; t <= 20; t += 0.1) {
    let x = speed * Math.cos(angle) * t;
    let y = speed * Math.sin(angle) * t - 0.5 * g * t * t;

    if (y < 0) break;

    fullData.push({ x: x, y: y });
  }

  startAnimation();
}

function startAnimation() {
  animationIndex = 0;

  if (chart) chart.destroy();
  if (animationInterval) clearInterval(animationInterval);

  const ctx = document.getElementById('chart').getContext('2d');

  chart = new Chart(ctx, {
    type: 'line',
    data: {
      datasets: [
        {
          label: 'Trajectory',
          data: [],
          borderColor: 'blue',
          fill: false,
          pointRadius: 0,
          pointHoverRadius: 6,
pointHoverBackgroundColor: 'red',
        },
        {
          label: 'Rocket',
          data: [],
          pointRadius: 6,
          showLine: false
        }
      ]
    },
    options: {
      parsing: false,
      animation: false,
      interaction: {
    mode: 'nearest',
    intersect: false   // 👈 THIS is the key
  },

      
      scales: {
        x: {
          type: 'linear',
          title: { display: true, text: 'Distance' }
        },
        y: {
          title: { display: true, text: 'Height' }
        }
      },
      plugins: {
        tooltip: {
            enabled: true,
          callbacks: {
            label: function(context) {
                const x= context.raw.x.toFixed(2);
                const y= context.raw.y.toFixed(2);
             return `Position -> x: ${x}, y: ${y}`;
            }
          }
        }
      }
    }
  });

  // Animate step-by-step
  animationInterval = setInterval(() => {
    if (animationIndex >= fullData.length) {
      clearInterval(animationInterval);
      return;
    }

    let point = fullData[animationIndex];

    // Add path point
    chart.data.datasets[0].data.push(point);

    // Move rocket (single point)
    chart.data.datasets[1].data = [point];

    chart.update();

    animationIndex++;
  }, 50); // speed of animation
}