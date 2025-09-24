const studyLog = [];
let nextId = 1;

function addStudySession({ date, hours, topic, notes }) {
  const entry = {
    id: String(nextId++),
    date: date || new Date().toISOString().slice(0, 10),
    hours,
    topic,
    notes: notes || '',
    createdAt: new Date().toISOString(),
  };
  studyLog.push(entry);
  return entry;
}

function getStudySessions() {
  return studyLog;
}

module.exports = {
  addStudySession,
  getStudySessions,
};
