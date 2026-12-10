export function result(run) {
  return run.settlingMs <= run.targetMs ? 'Pass' : 'Review';
}

export function selectRuns(runs, scenario, outcome) {
  return runs.filter(run => (!scenario || run.scenario === scenario) &&
    (!outcome || result(run) === outcome));
}

export function averages(runs) {
  const groups = new Map();
  for (const run of runs) {
    const group = groups.get(run.scenario) ?? { total: 0, count: 0 };
    group.total += run.settlingMs;
    group.count++;
    groups.set(run.scenario, group);
  }
  return Array.from(groups, ([name, group]) => [name, group.total / group.count]);
}

