function calculateLove() {

    let name1 = document.getElementById("name1").value.trim();
    let name2 = document.getElementById("name2").value.trim();
    let result = document.getElementById("result");

    if (name1 === "" || name2 === "") {
        result.innerHTML = "⚠️ Please enter both names.";
        return;
    }

    let lovePercent;
    let message = "";
    let details = "";

    // Special Case
    if (
        (name1.toLowerCase() === "yash" && name2.toLowerCase() === "harshita") ||
        (name1.toLowerCase() === "harshita" && name2.toLowerCase() === "yash")
    ) {

        lovePercent = 24;

        message = "💔 Compatibility kaafi kam nazar aa rahi hai.";

        details = `
        <br>
        ❤️ ${name1} aur ${name2} ka Love Score: <b>${lovePercent}%</b>
        <br><br>
        🔹 Analysis Report:
        <br>
        • ${name1} relationship ko zyada importance deta/deti hai.
        <br>
        • ${name2} utna interested nahi lagta/lagti.
        <br>
        • Dono ke beech understanding improve karne ki zarurat hai.
        <br>
        • Communication strong ho to relation better ho sakta hai.
        <br><br>
        💡 Final Result: One-sided feelings zyada nazar aa rahi hain.
        `;
    }

    else {

        lovePercent = Math.floor(Math.random() * 101);

        if (lovePercent <= 20) {
            message = "💔 Bahut kam compatibility.";
            details = `
            • Relationship weak lag raha hai.<br>
            • Dono ki thinking kaafi alag ho sakti hai.<br>
            • Friendship pe focus karna better ho sakta hai.
            `;
        }

        else if (lovePercent <= 40) {
            message = "😕 Compatibility average se neeche hai.";
            details = `
            • Thodi feelings ho sakti hain.<br>
            • Trust aur understanding improve karni hogi.<br>
            • Future uncertain lagta hai.
            `;
        }

        else if (lovePercent <= 60) {
            message = "🙂 Decent compatibility.";
            details = `
            • Dono ek dusre ko samajhne ki koshish kar sakte hain.<br>
            • Time ke saath relation strong ho sakta hai.<br>
            • Effort dono taraf se hona chahiye.
            `;
        }

        else if (lovePercent <= 80) {
            message = "😍 Achhi compatibility.";
            details = `
            • Dono ki bonding achhi lag rahi hai.<br>
            • Trust aur care ka level strong ho sakta hai.<br>
            • Long-term relation ke chances achhe hain.
            `;
        }

        else {
            message = "💖 Amazing Compatibility!";
            details = `
            • Dono ek dusre ke liye kaafi special lagte hain.<br>
            • Strong emotional connection nazar aa raha hai.<br>
            • Future ke chances bahut positive lagte hain.
            `;
        }
    }

    result.innerHTML = `
        <h2>❤️ LOVE CALCULATOR REPORT ❤️</h2>

        <h3>${name1} ❤️ ${name2}</h3>

        <h1>${lovePercent}%</h1>

        <p><b>${message}</b></p>

        <p>${details}</p>

        <hr>

        <h3>📊 Relationship Meter</h3>

        <progress value="${lovePercent}" max="100" style="width:250px;"></progress>

        <br><br>

        <small>
        Note: Ye calculator sirf fun aur entertainment ke liye hai.
        Real relationships percentage se measure nahi kiye ja sakte.
        </small>
    `;
}