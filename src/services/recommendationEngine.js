const Job = require('../models/Job');
const Application = require('../models/Application');

async function recommendForUser(user) {
  const jobs = await Job.find({ status: 'active' }).lean();
  const userApps = await Application.find({ applicant: user._id }).populate('job');
  const categoryCounts = {};
  userApps.forEach(a => { if (a.job && a.job.category) categoryCounts[a.job.category] = (categoryCounts[a.job.category] || 0) + 1; });
  const favoriteCategory = Object.keys(categoryCounts).reduce((a, b) => (categoryCounts[a] > categoryCounts[b] ? a : b), null);

  function score(job) {
    let s = 0;
    if (user.skills && user.skills.length) {
      const skills = user.skills.map(x => x.toLowerCase());
      const reqs = (job.requirements || []).map(x => x.toLowerCase());
      const tags = (job.tags || []).map(x => x.toLowerCase());
      skills.forEach(sk => { if (reqs.includes(sk) || tags.includes(sk)) s += 10; });
    }
    if (user.location && job.location && user.location.toLowerCase() === job.location.toLowerCase()) s += 15;
    if (favoriteCategory && job.category === favoriteCategory) s += 20;
    const sevenDays = 1000 * 60 * 60 * 24 * 7;
    if (new Date() - new Date(job.createdAt) <= sevenDays) s += 5;
    return s;
  }

  const scored = jobs.map(j => ({ ...j, score: score(j) }));
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 10);
}

module.exports = { recommendForUser };
