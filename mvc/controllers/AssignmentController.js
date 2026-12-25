import { CT_CONFIG, readStorage, writeStorage } from '../core/config.js';
import { LecturerModel } from '../models/LecturerModel.js';

export class AssignmentController {
  constructor() {
    this.channel = 'BroadcastChannel' in window
      ? new BroadcastChannel(CT_CONFIG.channelName)
      : null;
  }

  getActiveLecturers() {
    return LecturerModel.getAll().filter((gv) => gv.status !== 'inactive');
  }

  assignSubject(lecturerCode, subjectCode) {
    const assignments = readStorage(CT_CONFIG.keys.assignments, []);
    const exists = assignments.some(
      (a) => a.lecturerCode === lecturerCode && a.subjectCode === subjectCode
    );
    if (!exists) {
      assignments.push({ lecturerCode, subjectCode, updatedAt: Date.now() });
      writeStorage(CT_CONFIG.keys.assignments, assignments);
      this.broadcast('assignments_updated');
    }
    return assignments;
  }

  broadcast(type) {
    if (this.channel) {
      this.channel.postMessage({ type, at: Date.now() });
    }
  }
}
