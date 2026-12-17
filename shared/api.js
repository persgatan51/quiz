// Gemensam koppling till Supabase för alla quiz.
// Nyckeln är en publik "publishable"-nyckel; all åtkomst går via säkra databasfunktioner.
window.QuizAPI = (() => {
  const URL = "https://qgwhualdscphhwvfwvbd.supabase.co";
  const KEY = "sb_publishable_S9-skZ-IfYnp4FedA1YNXw_iQKTTGAJ";
  async function rpc(fn, args, keepalive) {
    const r = await fetch(`${URL}/rest/v1/rpc/${fn}`, {
      method: "POST", keepalive: !!keepalive,
      headers: { apikey: KEY, "Content-Type": "application/json" },
      body: JSON.stringify(args),
    });
    if (!r.ok) throw new Error(`${fn}: ${r.status}`);
    const t = await r.text();
    return t ? JSON.parse(t) : null;
  }
  return {
    state: (quiz) => rpc("quiz_state", { p_quiz: quiz }).then((r) => (r && r[0]) || null),
    submit: (quiz, team, answers, tie, round, device) => rpc("quiz_submit", { p_quiz: quiz, p_team: team, p_answers: answers, p_tie: tie, p_round: round ?? null, ...(device ? { p_device: device } : {}) }),
    claim: (quiz, team, device) => rpc("quiz_claim", { p_quiz: quiz, p_team: team, p_device: device }),
    claims: (quiz, device) => rpc("quiz_claims_list", { p_quiz: quiz, p_device: device ?? null }),
    hostRelease: (quiz, pin, team) => rpc("quiz_host_release", { p_quiz: quiz, p_pin: pin, p_team: team }),
    teamAnswers: (quiz, team) => rpc("quiz_team_answers", { p_quiz: quiz, p_team: team }).then((r) => (r && r[0]) || null),
    hostSet: (quiz, pin, i, phase) => rpc("quiz_host_set", { p_quiz: quiz, p_pin: pin, p_index: i, p_phase: phase }),
    hostAnswers: (quiz, pin) => rpc("quiz_host_answers", { p_quiz: quiz, p_pin: pin }),
    away: (quiz, team, key, i, phase, secs, round) => rpc("quiz_away_log", { p_quiz: quiz, p_team: team, p_key: key, p_index: i, p_phase: phase, p_secs: secs ?? null, p_round: round ?? null }, true),
    hostAway: (quiz, pin) => rpc("quiz_host_away", { p_quiz: quiz, p_pin: pin }),
    hostReset: (quiz, pin) => rpc("quiz_host_reset", { p_quiz: quiz, p_pin: pin }),
    hostNewGame: (quiz, pin, n) => rpc("quiz_host_new_game", { p_quiz: quiz, p_pin: pin, p_team_count: n }),
    hostSaveResult: (quiz, pin, label, result) => rpc("quiz_host_save_result", { p_quiz: quiz, p_pin: pin, p_label: label, p_result: result }),
    hostResults: (quiz, pin) => rpc("quiz_host_results", { p_quiz: quiz, p_pin: pin }),
    hostDeleteResult: (quiz, pin, id) => rpc("quiz_host_delete_result", { p_quiz: quiz, p_pin: pin, p_id: id }),
  };
})();
