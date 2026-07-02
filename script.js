function love() {document.getElementById("bgm").play();
    // 显示告白文字
    document.getElementById("text").innerHTML =
        "❤️ 我会一直陪着你，直到永远 ❤️";

    // 弹窗
    alert("喜欢你，不是一时兴起，而是认真的。❤️");

    // 创建飘落爱心
    for (let i = 0; i < 30; i++) {
        let heart = document.createElement("div");
        heart.innerHTML = "❤️";
        heart.style.position = "fixed";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = "-20px";
        heart.style.fontSize = (20 + Math.random() * 30) + "px";
        heart.style.animation = "fall 4s linear forwards";
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 4000);
    }
}

// 添加动画
const style = document.createElement("style");
style.innerHTML = `
@keyframes fall{
    0%{
        transform:translateY(0) rotate(0deg);
        opacity:1;
    }
    100%{
        transform:translateY(100vh) rotate(360deg);
        opacity:0;
    }
}`;
document.head.appendChild(style);