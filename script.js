// ================================
// CYBERCALM JAVASCRIPT
// ================================


// SCROLL FUNCTIONS

function scrollToAnalyzer() {

    document.getElementById("analyzer")
        .scrollIntoView({
            behavior: "smooth"
        });
}


function scrollToSimulator() {

    document.getElementById("simulator")
        .scrollIntoView({
            behavior: "smooth"
        });
}


// ================================
// MESSAGE RISK ANALYZER
// ================================

function analyzeMessage() {

    const message =
        document.getElementById("messageInput")
            .value
            .toLowerCase();

    const result =
        document.getElementById("analysisResult");

    const riskLevel =
        document.getElementById("riskLevel");

    const reasons =
        document.getElementById("riskReasons");

    const safeAction =
        document.getElementById("safeAction");


    if (message.trim() === "") {

        alert("Please enter a message to analyze.");

        return;
    }


    let riskScore = 0;

    let detectedReasons = [];


    // URGENCY

    if (
        message.includes("urgent") ||
        message.includes("immediately") ||
        message.includes("now") ||
        message.includes("today") ||
        message.includes("10 minutes")
    ) {

        riskScore += 25;

        detectedReasons.push(
            "Creates urgency or pressure to act quickly."
        );
    }


    // OTP

    if (
        message.includes("otp") ||
        message.includes("one time password") ||
        message.includes("verification code")
    ) {

        riskScore += 30;

        detectedReasons.push(
            "Requests or mentions an OTP/verification code."
        );
    }


    // MONEY

    if (
        message.includes("money") ||
        message.includes("payment") ||
        message.includes("fee") ||
        message.includes("prize") ||
        message.includes("won")
    ) {

        riskScore += 20;

        detectedReasons.push(
            "Contains a financial or reward-related request."
        );
    }


    // LINK

    if (
        message.includes("http") ||
        message.includes("click") ||
        message.includes("link")
    ) {

        riskScore += 20;

        detectedReasons.push(
            "Contains a suspicious link or encourages clicking."
        );
    }


    // PASSWORD

    if (
        message.includes("password") ||
        message.includes("login") ||
        message.includes("username") ||
        message.includes("credentials")
    ) {

        riskScore += 20;

        detectedReasons.push(
            "Requests sensitive account information."
        );
    }


    // ACCOUNT THREAT

    if (
        message.includes("blocked") ||
        message.includes("suspended") ||
        message.includes("closed") ||
        message.includes("account will")
    ) {

        riskScore += 20;

        detectedReasons.push(
            "Uses an account-threat message to create fear."
        );
    }


    // LIMIT SCORE

    if (riskScore > 100) {

        riskScore = 100;

    }


    // DEFAULT REASON

    if (detectedReasons.length === 0) {

        detectedReasons.push(
            "No major warning signals were detected by this basic prototype."
        );
    }


    // DISPLAY RESULT

    result.classList.remove("hidden");


    if (riskScore >= 60) {

        riskLevel.className = "risk-high";

        riskLevel.innerHTML =
            "🔴 HIGH RISK — Be careful before taking any action.";

        safeAction.innerHTML =
            "STOP: Don't click or share information.<br><br>" +
            "VERIFY: Check the sender through an independently found official source.<br><br>" +
            "ACT: If the request cannot be verified, ignore/report it.";

    }

    else if (riskScore >= 30) {

        riskLevel.className = "risk-medium";

        riskLevel.innerHTML =
            "🟠 MEDIUM RISK — Verify before acting.";

        safeAction.innerHTML =
            "STOP: Don't act immediately.<br><br>" +
            "VERIFY: Confirm the message through a trusted source.<br><br>" +
            "ACT: Continue only after verification.";

    }

    else {

        riskLevel.className = "risk-low";

        riskLevel.innerHTML =
            "🟢 LOW RISK — No strong warning signals detected.";

        safeAction.innerHTML =
            "Continue to use normal online safety practices.";

    }


    // CLEAR OLD REASONS

    reasons.innerHTML = "";


    // ADD REASONS

    detectedReasons.forEach(function(reason) {

        const li =
            document.createElement("li");

        li.textContent = reason;

        reasons.appendChild(li);

    });

}


// ================================
// SCAM SIMULATOR
// ================================

function simulatorAnswer(choice) {

    const result =
        document.getElementById("simulatorResult");


    if (choice === 2) {

        result.innerHTML =
            "✅ Excellent choice! Verify the request through the official website or another independently found trusted source.";

    }

    else if (choice === 1) {

        result.innerHTML =
            "⚠️ Risky choice. Don't click suspicious links just because a message creates urgency. Verify first.";

    }

    else {

        result.innerHTML =
            "⚠️ Avoid forwarding suspicious messages. Verify the information first and use appropriate reporting channels.";

    }

}


// ================================
// CALM MODE
// ================================

function showCalmMessage() {

    alert(
        "😌 Take a moment.\n\n" +
        "You don't need to act immediately.\n\n" +
        "1. STOP — Don't click or reply.\n" +
        "2. VERIFY — Check the information independently.\n" +
        "3. ACT — Choose the safest option."
    );

}


// ================================
// CALM MODE TOGGLE
// ================================

function toggleCalmMode() {

    document.body.classList.toggle("calm-mode");

    if (
        document.body.classList.contains("calm-mode")
    ) {

        alert(
            "😌 Cyber-Anxiety Mode Activated\n\n" +
            "CYBERCALM will encourage slow, step-by-step decisions."
        );

    }

}