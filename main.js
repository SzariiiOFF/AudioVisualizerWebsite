const file = document.getElementById("file");
const audio = document.getElementById("audio");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const demoButton = document.getElementById("demoButton");

let audioCtx;
let analyzer;
let data;

let fftSize

file.onchange = () =>
{
    if (!file.files.length) return;

    audio.src = URL.createObjectURL(file.files[0]);
}

demoButton.onclick = () =>
{
    audio.src = "DemoSong.wav"
}

audio.onplay = () =>
{
    if (!audioCtx)
    {
        audioCtx = new AudioContext();

        const source = audioCtx.createMediaElementSource(audio);
        analyzer = audioCtx.createAnalyser();
        analyzerRef = analyzer

        source.connect(analyzer);
        analyzer.connect(audioCtx.destination);

        analyzer.fftSize = 128 * 2;
        //analyzer.smoothingTimeConstant = .6;

        data = new Uint8Array(analyzer.frequencyBinCount);

        draw();
    }

    audioCtx.resume();
}

function draw()
{
    analyzer.getByteFrequencyData(data);

    ctx.clearRect(0, 0, canvas.clientWidth, canvas.height);

    const barWidth = canvas.width / data.length;

    ctx.fillStyle = "purple";

    let lastPos = canvas.height;
    let lastPosX = -100

    for (let i = 0; i < data.length; i++)
    {

        //ctx.fillStyle = `rgb(${i / data.length * 100 + 150}, 0, 200)`;
        const height = (data[i] / 255) * canvas.height;

        //ctx.fillRect(i * barWidth, canvas.height - height, barWidth - 1, height);
        ctx.beginPath();
        ctx.lineWidth = "2";
        ctx.strokeStyle = "purple";
        ctx.moveTo(i * 5 , -height + canvas.height);
        ctx.lineTo(lastPosX, lastPos);
        ctx.stroke();

        lastPos = -height + canvas.height;
        lastPosX = i * 5;
    }

    requestAnimationFrame(draw);
}