async function averageKills(kills, months, days, hours) {
  const response = await fetch("/api/averagekills", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      kills,
      months,
      days,
      hours
    })
  });

  return await response.json();
}

const data = await averageKills(40840, 5, 17, 10);
console.log(data);
