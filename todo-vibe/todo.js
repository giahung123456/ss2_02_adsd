const fs = require('node:fs');
const path = require('node:path');

const DATA_FILE = path.join(__dirname, 'todos.json');
const USAGE = 'Cách dùng: node todo.js add "<tên việc>" [--due YYYY-MM-DD] | list | done <số> | rename <số> "<tên mới>" | delete <số>';

function fail(message) {
  console.error(message);
  process.exit(1);
}

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    return { nextId: 1, tasks: [] };
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function parseId(raw) {
  if (!/^\d+$/.test(raw || '')) {
    fail(`Số việc không hợp lệ: "${raw || ''}".`);
  }
  const id = Number(raw);
  if (id < 1) {
    fail(`Số việc không hợp lệ: "${raw}".`);
  }
  return id;
}

function cleanTitle(raw) {
  const title = (raw || '').trim();
  if (title === '') {
    fail('Tên việc không được rỗng.');
  }
  return title;
}

function isValidDate(text) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text || '');
  if (!m) return false;
  const year = Number(m[1]);
  const month = Number(m[2]);
  const day = Number(m[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

function handleAdd(args) {
  const words = [...args];
  let due = null;
  const dueIndex = words.indexOf('--due');
  if (dueIndex !== -1) {
    due = words[dueIndex + 1];
    if (due === undefined) {
      fail('Thiếu ngày sau --due (dạng YYYY-MM-DD).');
    }
    if (!isValidDate(due)) {
      fail(`Ngày hạn không hợp lệ: "${due}".`);
    }
    words.splice(dueIndex, 2);
  }
  const title = cleanTitle(words.join(' '));
  const data = loadData();
  const task = { id: data.nextId, title, done: false, due };
  data.tasks.push(task);
  data.nextId += 1;
  saveData(data);
  console.log(`Đã thêm #${task.id}: ${task.title}`);
}

function handleList() {
  const data = loadData();
  if (data.tasks.length === 0) {
    console.log('Chưa có việc nào.');
    return;
  }
  const sorted = [...data.tasks].sort((a, b) => a.id - b.id);
  for (const task of sorted) {
    const box = task.done ? '[x]' : '[ ]';
    const duePart = task.due ? ` (hạn ${task.due})` : '';
    console.log(`#${task.id} ${box} ${task.title}${duePart}`);
  }
}

function handleDone(args) {
  const id = parseId(args[0]);
  const data = loadData();
  const task = data.tasks.find(t => t.id === id);
  if (!task) {
    fail(`Không có việc #${id}.`);
  }
  task.done = true;
  saveData(data);
  console.log(`Đã xong #${task.id}: ${task.title}`);
}

function handleRename(args) {
  const id = parseId(args[0]);
  const title = cleanTitle(args.slice(1).join(' '));
  const data = loadData();
  const task = data.tasks.find(t => t.id === id);
  if (!task) {
    fail(`Không có việc #${id}.`);
  }
  task.title = title;
  saveData(data);
  console.log(`Đã đổi tên #${task.id}: ${task.title}`);
}

function handleDelete(args) {
  const id = parseId(args[0]);
  const data = loadData();
  const index = data.tasks.findIndex(t => t.id === id);
  if (index === -1) {
    fail(`Không có việc #${id}.`);
  }
  const [removed] = data.tasks.splice(index, 1);
  saveData(data);
  console.log(`Đã xóa #${removed.id}: ${removed.title}`);
}

function main() {
  const [command, ...args] = process.argv.slice(2);
  switch (command) {
    case 'add':
      handleAdd(args);
      break;
    case 'list':
      handleList();
      break;
    case 'done':
      handleDone(args);
      break;
    case 'rename':
      handleRename(args);
      break;
    case 'delete':
      handleDelete(args);
      break;
    default:
      fail(USAGE);
  }
}

main();
