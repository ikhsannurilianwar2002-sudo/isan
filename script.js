// =============================
// ELEMENT
// =============================

const startBtn =
document.getElementById("startBtn");

const loadingScreen =
document.getElementById("loading-screen");

const giftScreen =
document.getElementById("gift-screen");

const giftBox =
document.getElementById("giftBox");

const mainContent =
document.getElementById("main-content");

const envelope =
document.getElementById("envelope");

const secretLetter =
document.getElementById("secret-letter");

const finalBtn =
document.getElementById("finalBtn");

const music =
document.getElementById("bgMusic");

// =============================
// TYPING MESSAGE
// =============================

const birthdayMessage = `

Chúc mừng sinh nhật lần thứ 16, Miu ❤️

Hôm nay là một ngày rất đặc biệt.

Chúc năm mới mang đến cho bạn sức khỏe, hạnh phúc,

thành công và dũng khí để theo đuổi mọi ước mơ.

Chúc mọi điều tốt lành luôn đến với bạn.

Luôn mỉm cười.

Luôn là chính mình.

Chúc mừng sinh nhật lần thứ 16! 🎂✨


— Isan ❤️

`;

let indexText = 0;

function typeWriter(){

    const typingBox =
    document.getElementById(
        "typing-message"
    );

    if(!typingBox) return;

    if(indexText <
    birthdayMessage.length){

        typingBox.innerHTML +=
        birthdayMessage.charAt(
            indexText
        );

        indexText++;

        setTimeout(
            typeWriter,
            35
        );
    }
}

// =============================
// START BUTTON
// =============================

startBtn.addEventListener(
"click",
()=>{

    loadingScreen.classList.add(
        "hidden"
    );

    giftScreen.classList.remove(
        "hidden"
    );

});

// =============================
// OPEN GIFT
// =============================

giftBox.addEventListener(
"click",
()=>{

    confetti({

        particleCount:250,

        spread:180,

        origin:{
            y:0.6
        }

    });

    setTimeout(()=>{

        giftScreen.classList.add(
            "hidden"
        );

        mainContent.classList.remove(
            "hidden"
        );

        typeWriter();

        createSakura();

        createHearts();

        createSparkles();

        if(music){

            music.play()
            .catch(()=>{});

        }

    },1000);

});
// =============================
// SECRET LETTER
// =============================

envelope.addEventListener(
    "click",
    ()=>{
    
        secretLetter.classList.remove(
            "hidden"
        );
    
        secretLetter.scrollIntoView({
    
            behavior:"smooth"
    
        });
    
        confetti({
    
            particleCount:150,
    
            spread:120,
    
            origin:{
                y:0.6
            }
    
        });
    
    });
    
    // =============================
    // SAKURA EFFECT
    // =============================
    
    function createSakura(){
    
        const container =
        document.getElementById(
            "sakura-container"
        );
    
        setInterval(()=>{
    
            const sakura =
            document.createElement(
                "div"
            );
    
            sakura.className =
            "sakura";
    
            sakura.innerHTML =
            "🌸";
    
            sakura.style.left =
            Math.random()*100 + "%";
    
            sakura.style.fontSize =
            15 + Math.random()*20 + "px";
    
            sakura.style.animationDuration =
            5 + Math.random()*8 + "s";
    
            container.appendChild(
                sakura
            );
    
            setTimeout(()=>{
    
                sakura.remove();
    
            },15000);
    
        },300);
    
    }
    
    // =============================
    // HEART EFFECT
    // =============================
    
    function createHearts(){
    
        const container =
        document.getElementById(
            "heart-container"
        );
    
        setInterval(()=>{
    
            const heart =
            document.createElement(
                "div"
            );
    
            heart.className =
            "heart";
    
            heart.innerHTML =
            "💖";
    
            heart.style.left =
            Math.random()*100 + "%";
    
            heart.style.fontSize =
            15 + Math.random()*25 + "px";
    
            heart.style.animationDuration =
            4 + Math.random()*5 + "s";
    
            container.appendChild(
                heart
            );
    
            setTimeout(()=>{
    
                heart.remove();
    
            },10000);
    
        },500);
    
    }
    
    // =============================
    // SPARKLES
    // =============================
    
    function createSparkles(){
    
        const container =
        document.getElementById(
            "sparkle-container"
        );
    
        for(let i=0;i<80;i++){
    
            const sparkle =
            document.createElement(
                "div"
            );
    
            sparkle.className =
            "sparkle";
    
            sparkle.innerHTML =
            "✨";
    
            sparkle.style.left =
            Math.random()*100 + "%";
    
            sparkle.style.top =
            Math.random()*100 + "%";
    
            sparkle.style.fontSize =
            8 + Math.random()*12 + "px";
    
            sparkle.style.animationDelay =
            Math.random()*2 + "s";
    
            container.appendChild(
                sparkle
            );
        }
    
    }
    // =============================
// FINAL BUTTON
// =============================

// =============================
// FINAL BUTTON
// =============================

finalBtn.addEventListener("click",()=>{

    const overlay =
    document.getElementById("finalOverlay");

    overlay.style.display = "flex";

    createHeartExplosion();

    massiveConfetti();

    startFireworks();

});
    
    // =============================
    // MASSIVE CONFETTI
    // =============================
    
    function massiveConfetti(){
    
        let duration = 5000;
    
        let animationEnd =
        Date.now() + duration;
    
        let defaults = {
    
            startVelocity:30,
    
            spread:360,
    
            ticks:100,
    
            zIndex:9999
    
        };
    
        let interval =
        setInterval(()=>{
    
            let timeLeft =
            animationEnd - Date.now();
    
            if(timeLeft <= 0){
    
                clearInterval(
                    interval
                );
    
                return;
            }
    
            let particleCount =
            50 * (
            timeLeft / duration
            );
    
            confetti({
    
                ...defaults,
    
                particleCount,
    
                origin:{
    
                    x:Math.random(),
    
                    y:Math.random()-0.2
                }
    
            });
    
        },250);
    
    }
    
    // =============================
    // HEART EXPLOSION
    // =============================
    
    function createHeartExplosion(){
    
        for(let i=0;i<40;i++){
    
            const heart =
            document.createElement(
                "div"
            );
    
            heart.innerHTML =
            "❤️";
    
            heart.style.position =
            "fixed";
    
            heart.style.left =
            "50%";
    
            heart.style.top =
            "50%";
    
            heart.style.fontSize =
            "30px";
    
            heart.style.zIndex =
            "99999";
    
            heart.style.pointerEvents =
            "none";
    
            document.body.appendChild(
                heart
            );
    
            let x =
            (Math.random()-0.5)
            *800;
    
            let y =
            (Math.random()-0.5)
            *800;
    
            heart.animate(
    
            [
    
            {
                transform:
                "translate(0,0)",
    
                opacity:1
            },
    
            {
                transform:
                `translate(${x}px,${y}px)`,
    
                opacity:0
            }
    
            ],
    
            {
    
                duration:2500,
    
                easing:"ease-out"
    
            }
    
            );
    
            setTimeout(()=>{
    
                heart.remove();
    
            },2500);
    
        }
    
    }
    
    // =============================
    // FIREWORKS
    // =============================
    
    function startFireworks(){

        let count = 0;
    
        const interval = setInterval(()=>{
    
            const x = Math.random();
            const y = Math.random() * 0.6;
    
            confetti({
    
                particleCount:120,
    
                spread:80,
    
                startVelocity:45,
    
                scalar:1.3,
    
                origin:{
                    x:x,
                    y:y
                },
    
                shapes:["heart"]
    
            });
    
            count++;
    
            if(count > 20){
    
                clearInterval(interval);
    
            }
    
        },500);
    
    }
    
    // =============================
    // AUTO CONFETTI
    // =============================
    
    setInterval(()=>{
    
        if(
            !mainContent.classList.contains(
                "hidden"
            )
        ){
    
            confetti({
    
                particleCount:8,
    
                spread:70,
    
                origin:{
                    y:0.8
                }
    
            });
    
        }
    
    },7000);
    
    // =============================
    // MUSIC CONTROL
    // =============================
    
    document.addEventListener(
    "keydown",
    (e)=>{
    
        if(
            e.key === "m" ||
            e.key === "M"
        ){
    
            if(music.paused){
    
                music.play();
    
            }else{
    
                music.pause();
    
            }
    
        }
    
    });