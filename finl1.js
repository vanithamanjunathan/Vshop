<script>
let distance = 0;
let interval;
let signalActivated = false;

function findRoute() {
    let source = document.getElementById("source").value;

    if(source === "") {
        alert("Please select source!");
        return;
    }

    let routes = [];

    if(source === "Bus Stand") {
        routes = [
            {path: "Bus Stand → Hospital", time: 10, dist: 1000},
            {path: "Bus Stand → Main Road → Hospital", time: 20, dist: 2000}
        ];
    }
    else if(source === "Home") {
        routes = [
            {path: "Home → Hospital", time: 20, dist: 1500},
            {path: "Home → Bypass → Hospital", time: 15, dist: 1200}
        ];
    }
    else if(source === "College") {
        routes = [
            {path: "College → Hospital", time: 40, dist: 3000},
            {path: "College → Bypass → Hospital", time: 50, dist: 3500}
        ];
    }

    let bestRoute = routes.reduce((min, r) => r.time < min.time ? r : min);

    distance = bestRoute.dist;
    signalActivated = false;

    document.getElementById("result").innerHTML =
        "🚑 Ambulance Started<br>" +
        "🛣 Route: " + bestRoute.path +
        "<br>📏 Distance: " + distance + " m";

    startMoving();
}

function startMoving() {
    clearInterval(interval);

    interval = setInterval(() => {
        distance -= 100;

        document.getElementById("result").innerHTML =
            "🚑 Distance Left: " + distance + " m";

        // ✅ TURN GREEN ONLY AT ≤ 500m
        if(distance <= 500 && !signalActivated) {
            activateSignals();
            signalActivated = true;
        }

        if(distance <= 0) {
            clearInterval(interval);
            document.getElementById("result").innerHTML =
                "🏥 Ambulance Reached Hospital!";
        }

    }, 1000);
}

function activateSignals() {
    document.getElementById("s1").classList.add("green");
    document.getElementById("s2").classList.add("green");
    document.getElementById("s3").classList.add("green");
}
</script>