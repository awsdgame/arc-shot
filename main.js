   const canvas = document.getElementById("game");
    const ctx = canvas.getContext("2d");

    const player = { x: 100, y: 200, size: 10 };
    const target = { x: 500, y: 200, size: 15 };

    let bullet = null;

    function fireBullet(x, y) {
      const angle = Math.atan2(y - player.y, x - player.x);
      bullet = {
        x: player.x,
        y: player.y,
        vx: Math.cos(angle) * 6,
        vy: Math.sin(angle) * 6,
        bounces: 3
      };
    }

    canvas.addEventListener("click", (e) => {
      const rect = canvas.getBoundingClientRect();
      const mouseX = e.clientX - rect.left;
      const mouseY = e.clientY - rect.top;
      if (!bullet) fireBullet(mouseX, mouseY);
    });

    function update() {
      if (bullet) {
        bullet.x += bullet.vx;
        bullet.y += bullet.vy;

        // Bounce off walls
        if (bullet.x < 0 || bullet.x > canvas.width) {
          bullet.vx *= -1;
          bullet.bounces--;
        }
        if (bullet.y < 0 || bullet.y > canvas.height) {
          bullet.vy *= -1;
          bullet.bounces--;
        }

        // Remove bullet if out of bounces
        if (bullet.bounces < 0) bullet = null;

        // Check hit
        const dx = bullet.x - target.x;
        const dy = bullet.y - target.y;
        if (Math.sqrt(dx * dx + dy * dy) < target.size) {
          alert("💥 You hit the target!");
          bullet = null;
        }
      }
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw player
      ctx.fillStyle = "white";
      ctx.beginPath();
      ctx.arc(player.x, player.y, player.size, 0, Math.PI * 2);
      ctx.fill();

      // Draw target
      ctx.fillStyle = "lime";
      ctx.beginPath();
      ctx.arc(target.x, target.y, target.size, 0, Math.PI * 2);
      ctx.fill();

      // Draw bullet
      if (bullet) {
        ctx.fillStyle = "red";
        ctx.beginPath();
        ctx.arc(bullet.x, bullet.y, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop() {
      update();
      draw();
      requestAnimationFrame(loop);
    }

    loop();