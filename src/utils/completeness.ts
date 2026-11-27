import { profileData } from '../data/profile';

export function getVerifiedCertifications() {
  return profileData.certifications.filter((c) => c.verified);
}

export function getVerifiedAchievements() {
  return profileData.achievements.filter((a) => a.verified);
}

export function getVerifiedHobbies() {
  return profileData.hobbies.filter((h) => h.verified);
}

export function getVerifiedLanguages() {
  return profileData.languages.filter((l) => l.verified);
}

export function getPendingChecklistItems() {
  return profileData.completenessChecklist.filter((item) => item.status !== 'verified');
}
