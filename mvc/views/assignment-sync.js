import { CT_CONFIG } from '../core/config.js';
import { AssignmentController } from '../controllers/AssignmentController.js';

export function bindLecturerSelect(selectEl) {
  const controller = new AssignmentController();

  const render = () => {
    const lecturers = controller.getActiveLecturers();
    selectEl.innerHTML = lecturers
      .map((gv) => `<option value="${gv.code}">${gv.fullName} (${gv.code})</option>`)
      .join('');
  };

  render();

  window.addEventListener('storage', (e) => {
    if (e.key === CT_CONFIG.keys.lecturers) render();
  });

  if ('BroadcastChannel' in window) {
    const ch = new BroadcastChannel(CT_CONFIG.channelName);
    ch.onmessage = (msg) => {
      if (msg?.data?.type === 'lecturers_updated') render();
    };
  }
}
