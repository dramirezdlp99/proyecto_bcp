const os = require('os');
const { exec } = require('child_process');

setInterval(() => {
    console.clear();
    const cpus = os.cpus();
    console.log("=== MONITOR BCP - CARGA POR NÚCLEO ===");
    cpus.forEach((cpu, i) => {
        const total = Object.values(cpu.times).reduce((acc, t) => acc + t, 0);
        const usage = ((total - cpu.times.idle) / total * 100).toFixed(1);
        console.log(`Núcleo ${i}: [${usage}%] - ${cpu.model}`);
    });

    exec('ps -eo pid,pcpu,comm --sort=-pcpu | head -n 7', (err, stdout) => {
        console.log("\n=== TOP PROCESOS (PID Y CARGA) ===");
        console.log(stdout);
    });
}, 1000);