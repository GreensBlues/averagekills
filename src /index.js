export default {
  async fetch(request) {
    const { kills, months, days, hours } = await request.json();

    const gameDays = months * 30 + days + hours / 24;
    const killsPerDay = kills / gameDays;
    const killsPerHour = killsPerDay / 24;

    const nextMilestone =
      Math.floor(kills / 10000) * 10000 + 10000;

    const etaDays =
      (nextMilestone - kills) / killsPerDay;

    return Response.json({
      killsPerDay: killsPerDay.toFixed(2),
      killsPerHour: killsPerHour.toFixed(2),
      nextMilestone,
      etaDays: etaDays.toFixed(1)
    });
  }
};
