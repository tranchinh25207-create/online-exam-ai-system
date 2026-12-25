import assert from 'node:assert/strict';
import { installTestGlobals } from './mock-storage.js';
import { CT_CONFIG, writeStorage } from '../mvc/core/config.js';
import { LecturerModel } from '../mvc/models/LecturerModel.js';
import { AssignmentController } from '../mvc/controllers/AssignmentController.js';

const { sentMessages } = installTestGlobals();

// Seed danh sách giảng viên (có 1 người inactive để kiểm tra lọc cứng)
writeStorage(CT_CONFIG.keys.lecturers, [
  { code: 'GV01', fullName: 'Nguyễn Văn A', status: 'active' },
  { code: 'GV02', fullName: 'Trần Thị B', status: 'inactive' }
]);

assert.equal(LecturerModel.getAll().length, 2);
assert.ok(LecturerModel.findByCode('GV01'));

const controller = new AssignmentController();
const activeList = controller.getActiveLecturers();
assert.deepEqual(
  activeList.map((gv) => gv.code),
  ['GV01']
);

// Phân công lần đầu -> lưu & broadcast
controller.assignSubject('GV01', 'INT2204');
assert.equal(sentMessages.length, 1);
assert.equal(sentMessages[0].data.type, 'assignments_updated');

// Phân công trùng -> không ghi đè & không bắn thêm event
controller.assignSubject('GV01', 'INT2204');
assert.equal(sentMessages.length, 1);

console.log('PASS: assignment-sync.test.js');
