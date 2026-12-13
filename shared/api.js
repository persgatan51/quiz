// Gemensam koppling till Supabase för alla quiz.
// Nyckeln är en publik "publishable"-nyckel; all åtkomst går via säkra databasfunktioner.
window.QuizAPI = (() => {
  const URL = "https://qgwhualdscphhwvfwvbd.supabase.co";
  const KEY = "sb_publishable_S9-skZ-IfYnp4FedA1YNXw_iQKTTGAJ";
  async function rpc(fn, args) {
    const r = await fetch(`${URL}/rest/v1/rpc/${fn}`, {
      method: "POST",
      headers: { apikey: KEY, "Content-Type": "application/json" },
      body: JSON.stringify(args),
    });
    if (!r.ok) throw new Error(`${fn}: ${r.status}`);
    const t = await r.text();
    return t ? JSON.parse(t) : null;
  }
  return {
    state: (quiz) => rpc("quiz_state", { p_quiz: quiz }).then((r) => (r && r[0]) || null),
    submit: (quiz, team, answers, tie, round) => rpc("quiz_submit", { p_quiz: quiz, p_team: team, p_answers: answers, p_tie: tie, p_round: round ?? null }),
    teamAnswers: (quiz, team) => rpc("quiz_team_answers", { p_quiz: quiz, p_team: team }).then((r) => (r && r[0]) || null),
    hostSet: (quiz, pin, i, phase) => rpc("quiz_host_set", { p_quiz: quiz, p_pin: pin, p_index: i, p_phase: phase }),
    hostAnswers: (quiz, pin) => rpc("quiz_host_answers", { p_quiz: quiz, p_pin: pin }),
    hostReset: (quiz, pin) => rpc("quiz_host_reset", { p_quiz: quiz, p_pin: pin }),
  };
})();
