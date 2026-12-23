// Black Star outreach automation front-end.
// A static site (GitHub Pages / CodePen) cannot send email or submit
// other schools' forms: browsers block cross-origin form posts and
// there is no mail server. Sending runs server-side from
// superconductor3dllc@gmail.com with owner permission.
// This code builds the queue, message, and one-click routes.
const MESSAGE = `Superconductor 3D LLC formally requests a research partnership and funding collaboration discussion for Black Star Phase 1: a layered superconducting generator design with a Rodin PCB Coil, ceramic resin + YBCO resin 3D printing, and a one-stack sodium hybrid battery. Designed and testable next, not yet demonstrated. Peaceful civilian use. Site: https://superconductor3d.github.io/black-star DOI: 10.5281/zenodo.25415146 NSF pitch 00135587, SAM UEI WFELHS5YGS44. Would a 30-minute call be possible? Contact: superconductor3dllc@gmail.com`;
const SUBJECT = "Black Star Phase 1 — research partnership / funding collaboration request";
function mailto(email){return `mailto:${email}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(MESSAGE)}`;}
window.BlackStarOutreach={MESSAGE,SUBJECT,mailto};
