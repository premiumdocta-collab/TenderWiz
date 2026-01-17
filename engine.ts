import { TenderData, ComplianceResult, ComplianceIssue } from '../types';
import { rules } from './rules';

export function validateCompliance(data: TenderData): ComplianceResult {
  let score = 100;
  const issues: ComplianceIssue[] = [];

  for (const rule of rules) {
    try {
      if (rule.check(data)) {
        score += rule.points;
        issues.push({
          id: rule.id,
          severity: rule.severity,
          message: rule.message,
          explanation: rule.explanation,
          remedy: rule.remedy,
          points: rule.points,
          legalReference: rule.legalReference ?? null
        });
      }
    } catch (err) {
      // If a rule throws, surface it as INFO so it doesn't accidentally fail everything
      issues.push({
        id: `RULE_ERROR_${rule.id}`,
        severity: 'INFO',
        message: `Rule ${rule.id} errored during evaluation`,
        explanation: String(err),
        remedy: ['Check rule implementation'],
        points: 0,
        legalReference: null
      });
    }
  }

  score = Math.max(0, score);

  const criticalIssues = issues.filter(i => i.severity === 'FAIL');
  const warnings = issues.filter(i => i.severity === 'WARN');
  const info = issues.filter(i => i.severity === 'INFO');

  const status =
    criticalIssues.length > 0
      ? 'FAIL'
      : score >= 80
      ? 'PASS'
      : score >= 60
      ? 'REVIEW'
      : 'FAIL';

  return {
    score,
    status,
    issues,
    criticalIssues,
    warnings,
    info
  };
}