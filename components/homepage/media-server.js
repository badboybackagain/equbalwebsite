import 'server-only';

export function studentMediaEnabled() {
  return process.env.EQBAL_STUDENT_MEDIA_APPROVED === 'true';
}
