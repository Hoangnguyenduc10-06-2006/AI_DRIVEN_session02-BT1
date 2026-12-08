'use strict';

const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');
const USAGE = 'Cách dùng: node todo.js add "<tên việc>" [--due YYYY-MM-DD] | list | done <số> | rename <số> "<tên mới>" | delete <số>';

class UserError extends Error {}

function load() {
  if (!fs.existsSync(DATA_FILE)) return { nextId: 1, tasks: [] };
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function save(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function cleanTitle(raw) {
  const title = (raw || '').trim();
  if (title === '') throw new UserError('Tên việc không được rỗng.');
  return title;
}

function parseId(raw) {
  if (!/^\d+$/.test(raw || '') || Number(raw) <= 0) {
    throw new UserError(`Số việc không hợp lệ: "${raw || ''}".`);
  }
  return Number(raw);
}

function isRealDate(text) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text || '');
  if (!m) return false;
  const [y, mo, d] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dt = new Date(0);
  dt.setUTCFullYear(y, mo - 1, d);
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}

function findTask(data, id) {
  const task = data.tasks.find(t => t.id === id);
  if (!task) throw new UserError(`Không có việc #${id}.`);
  return task;
}

function formatLine(task) {
  const box = task.done ? '[x]' : '[ ]';
  const due = task.due ? ` (hạn ${task.due})` : '';
  return `#${task.id} ${box} ${task.title}${due}`;
}

function addTask(args) {
  const words = [...args];
  let due = null;
  const at = words.indexOf('--due');
  if (at !== -1) {
    due = words[at + 1];
    if (due === undefined) throw new UserError('Thiếu ngày sau --due (dạng YYYY-MM-DD).');
    if (!isRealDate(due)) throw new UserError(`Ngày hạn không hợp lệ: "${due}".`);
    words.splice(at, 2);
  }
  const title = cleanTitle(words.join(' '));
  const data = load();
  const task = { id: data.nextId, title, done: false, due };
  data.tasks.push(task);
  data.nextId += 1;
  save(data);
  return `Đã thêm #${task.id}: ${task.title}`;
}

function listTasks() {
  const data = load();
  if (data.tasks.length === 0) return 'Chưa có việc nào.';
  return [...data.tasks].sort((a, b) => a.id - b.id).map(formatLine).join('\n');
}

function markDone(args) {
  const id = parseId(args[0]);
  const data = load();
  const task = findTask(data, id);
  task.done = true;
  save(data);
  return `Đã xong #${task.id}: ${task.title}`;
}

function renameTask(args) {
  const id = parseId(args[0]);
  const title = cleanTitle(args.slice(1).join(' '));
  const data = load();
  const task = findTask(data, id);
  task.title = title;
  save(data);
  return `Đã đổi tên #${task.id}: ${task.title}`;
}

function deleteTask(args) {
  const id = parseId(args[0]);
  const data = load();
  const index = data.tasks.findIndex(t => t.id === id);
  if (index === -1) throw new UserError(`Không có việc #${id}.`);
  const [removed] = data.tasks.splice(index, 1);
  save(data);
  return `Đã xóa #${removed.id}: ${removed.title}`;
}

const commands = {
  add: addTask,
  list: listTasks,
  done: markDone,
  rename: renameTask,
  delete: deleteTask,
};

function main(argv) {
  const [command, ...args] = argv;
  const run = commands[command];
  if (!run) throw new UserError(USAGE);
  console.log(run(args));
}

try {
  main(process.argv.slice(2));
} catch (err) {
  if (!(err instanceof UserError)) throw err;
  console.error(err.message);
  process.exitCode = 1;
}
