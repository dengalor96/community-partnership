window.calculateResult = function(questions, answers, name, type) {
  const correct = questions.reduce((n, q, i) => n + (answers[i] === q.correct ? 1 : 0), 0);
  const total = questions.length;
  return {name, type, correct, incorrect:total-correct, total, score:Math.round(correct/total*100), date:new Date().toISOString()};
};