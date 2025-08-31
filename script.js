// CONFIG
const ipConfigurations = {
    "192.168.0.1": { model: "KSTB6020", photo: "images/goon4.webp" },
    "10.0.0.1": { model: "SDSTB01", photo: "images/goon3.webp" },
    "192.168.1.30": { model: "PDS2100", photo: "images/goon2.webp" }
};

const issues = ["Šta ja znam", "niska aura", "grozan rizz", "eon je delulu", "skibidi", "more mi se", "???"];

// LOGIN FLOW (UPDATED CREDENTIALS)
document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const u = document.getElementById('username').value;
    const p = document.getElementById('password').value;
    const msg = document.getElementById('loginMessage');
    if (u === 'Telemach6741' && p === 'FrankoP') {
        msg.style.color = '#0f0';
        msg.textContent = 'Login successful!';
        document.getElementById('loginContainer').classList.add('hidden');
        document.getElementById('ipContainer').classList.remove('hidden');
    } else {
        msg.style.color = '#f00';
        msg.textContent = 'Incorrect username or password.';
    }
});

// MODEL PHOTO UPDATE
document.getElementById('modelNumber').addEventListener('change', function () {
    let model = this.value;
    if (model) {
        let photoDiv = document.getElementById('modelPhoto');
        photoDiv.innerHTML = `<img src="${ipConfigurations[Object.keys(ipConfigurations).find(ip => ipConfigurations[ip].model === model)].photo}" class="model-photo">`;
    }
});

// RESET FUNCTION
function resetAll() {
    document.getElementById('ipAddress').value = '';
    document.getElementById('modelNumber').value = '';
    document.getElementById('modelPhoto').innerHTML = '';
    document.getElementById('ipMessage').textContent = '';
    document.getElementById('issueResult').textContent = '';
    document.getElementById('progressFill').style.width = '0%';
    document.getElementById('scanProgressFill').style.width = '0%';
    document.getElementById('applyFixProgress').style.width = '0%';
    document.getElementById('applyFixButton').classList.add('hidden');
    document.getElementById('applyFixProgressContainer').classList.add('hidden');
    document.getElementById('settingsContainer').classList.add('hidden');
    document.getElementById('issueCheckerContainer').classList.add('hidden');
    document.getElementById('loadingContainer').classList.add('hidden');
    document.getElementById('ipContainer').classList.remove('hidden');
}

// IP CONNECTION
document.getElementById('ipForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const ip = document.getElementById('ipAddress').value;
    const ipMessage = document.getElementById('ipMessage');
    const ipContainer = document.getElementById('ipContainer');
    const loadingContainer = document.getElementById('loadingContainer');
    const issueContainer = document.getElementById('issueCheckerContainer');
    const settingsContainer = document.getElementById('settingsContainer');

    if (ipConfigurations[ip]) {
        if (Math.random() < 0.25) {
            ipMessage.style.color = 'red';
            ipMessage.textContent = "Failed to connect. Please connect using cable.";
            return;
        }
        ipMessage.textContent = '';
        ipContainer.classList.add('hidden');
        loadingContainer.classList.remove('hidden');

        let loadingTime = Math.floor(Math.random() * 10) + 1;
        let progressFill = document.getElementById('progressFill');
        let progress = 0;
        let interval = setInterval(() => {
            progress += 100 / loadingTime;
            if (progress > 100) progress = 100;
            progressFill.style.width = progress + '%';
        }, 1000);

        setTimeout(() => {
            clearInterval(interval);
            loadingContainer.classList.add('hidden');
            issueContainer.classList.remove('hidden');

            let scanTime = Math.floor(Math.random() * 60) + 1;
            let scanProgress = 0;
            let scanFill = document.getElementById('scanProgressFill');
            let scanInterval = setInterval(() => {
                scanProgress += 100 / scanTime;
                if (scanProgress > 100) scanProgress = 100;
                scanFill.style.width = scanProgress + '%';
            }, 1000);

            setTimeout(() => {
                clearInterval(scanInterval);
                let issueResult = document.getElementById('issueResult');
                let applyFixButton = document.getElementById('applyFixButton');
                if (scanTime <= 5) {
                    issueResult.textContent = "No issues found.";
                    issueResult.style.color = "#0f0";
                    setTimeout(resetAll, 3000);
                } else {
                    issueResult.textContent = "Issue detected: " + issues[Math.floor(Math.random() * issues.length)];
                    issueResult.style.color = "#f00";
                    applyFixButton.classList.remove('hidden');
                }
            }, scanTime * 1000);
        }, loadingTime * 1000);
    } else {
        ipMessage.style.color = 'red';
        ipMessage.textContent = "Unknown IP Address.";
    }
});

// APPLY FIX
document.getElementById('applyFixButton').addEventListener('click', function () {
    const fixTimes = [5, 25, 30];
    const fixTime = fixTimes[Math.floor(Math.random() * fixTimes.length)];
    const applyFixButton = document.getElementById('applyFixButton');
    const applyFixContainer = document.getElementById('applyFixProgressContainer');
    const applyFixProgress = document.getElementById('applyFixProgress');

    applyFixButton.classList.add('hidden');
    applyFixContainer.classList.remove('hidden');

    let progress = 0;
    let interval = setInterval(() => {
        progress += 100 / fixTime;
        if (progress > 100) progress = 100;
        applyFixProgress.style.width = progress + '%';
    }, 1000);

    setTimeout(() => {
        clearInterval(interval);
        applyFixContainer.classList.add('hidden');
        issueCheckerContainer.classList.add('hidden');
        settingsContainer.classList.remove('hidden');
        setTimeout(resetAll, 3000);
    }, fixTime * 1000);
});

// SCAN IP FEATURE
const scanIpButton = document.getElementById('scanIpButton');
const scanIpContainer = document.getElementById('scanIpContainer');
const scanIpProgress = document.getElementById('scanIpProgress');
const ipListDiv = document.getElementById('ipList');

scanIpButton.addEventListener('click', () => {
    scanIpContainer.classList.remove('hidden');
    ipListDiv.classList.add('hidden');
    scanIpProgress.style.width = '0%';

    let scanTime = Math.floor(Math.random() * 6) + 5; // 5–10 sec
    let progress = 0;
    let interval = setInterval(() => {
        progress += 100 / scanTime;
        if (progress > 100) progress = 100;
        scanIpProgress.style.width = progress + '%';
    }, 1000);

    setTimeout(() => {
        clearInterval(interval);
        showIpList();
    }, scanTime * 1000);
});

function showIpList() {
    ipListDiv.innerHTML = '';
    ipListDiv.classList.remove('hidden');

    const ips = Object.keys(ipConfigurations);
    const randomIndex = Math.floor(Math.random() * ips.length);

    ips.forEach((ip, index) => {
        const ipElement = document.createElement('div');
        ipElement.textContent = ip;
        ipElement.style.cursor = 'pointer';
        ipElement.style.padding = '5px';
        ipElement.style.border = '1px solid #0f0';
        ipElement.style.margin = '3px 0';
        ipElement.style.textAlign = 'center';

        // Highlight random one
        if (index === randomIndex) {
            ipElement.style.background = '#0f0';
            ipElement.style.color = '#000';
            ipElement.style.fontWeight = 'bold';
        }

        ipElement.addEventListener('click', () => {
            document.getElementById('ipAddress').value = ip;
        });

        ipListDiv.appendChild(ipElement);
    });
}
