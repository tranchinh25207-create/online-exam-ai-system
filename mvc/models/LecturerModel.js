import { CT_CONFIG, readStorage, writeStorage } from '../core/config.js';

export class LecturerModel {
  static getAll() {
    const list = readStorage(CT_CONFIG.keys.lecturers, []);
    return Array.isArray(list) ? list : [];
  }

  static saveAll(lecturers) {
    writeStorage(CT_CONFIG.keys.lecturers, lecturers);
  }

  static findByCode(code) {
    return this.getAll().find((item) => item.code === code) || null;
  }
}
