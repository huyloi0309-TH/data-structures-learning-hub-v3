// Pure Queue logic (no DOM): linear array queue (Front = Rear = -1) and circular queue (N slots hold N-1 items).

/** Trace a sequence of queue operations on a linear array queue of capacity `size`. */
export function traceLinearQueue(ops, size = 6) {
  const data = new Array(size).fill(null);
  let front = -1;
  let rear = -1;
  const steps = [{
    data: data.slice(), front, rear, size, highlightIdx: null, tone: 'active',
    caption: {
      zh: `建立容量為 ${size} 的空線性佇列：Front = −1, Rear = −1。`,
      vi: `Khởi tạo hàng đợi mảng tuyến tính kích thước ${size}: Front = −1, Rear = −1.`
    }
  }];

  for (const op of ops) {
    if (op.type === 'enqueue') {
      if (rear === size - 1) {
        steps.push({
          data: data.slice(), front, rear, size, highlightIdx: rear, tone: 'error',
          caption: {
            zh: `Enqueue(${op.val}) 失敗：Rear = ${rear} == N−1，佇列已滿（Full）！`,
            vi: `Enqueue(${op.val}) thất bại: Rear = ${rear} == N−1, hàng đợi đã đầy (Full)!`
          }
        });
      } else {
        rear++;
        data[rear] = op.val;
        steps.push({
          data: data.slice(), front, rear, size, highlightIdx: rear, tone: 'active',
          caption: {
            zh: `Enqueue(${op.val})：Rear 加 1 變為 ${rear}，將 ${op.val} 存入 Q[${rear}]。`,
            vi: `Enqueue(${op.val}): tăng Rear lên ${rear}, lưu ${op.val} vào Q[${rear}].`
          }
        });
      }
    } else if (op.type === 'dequeue') {
      if (front === rear) {
        steps.push({
          data: data.slice(), front, rear, size, highlightIdx: null, tone: 'error',
          caption: {
            zh: `Dequeue() 失敗：Front == Rear (${front})，佇列為空（Empty）！`,
            vi: `Dequeue() thất bại: Front == Rear (${front}), hàng đợi đang rỗng (Empty)!`
          }
        });
      } else {
        front++;
        const val = data[front];
        data[front] = null;
        steps.push({
          data: data.slice(), front, rear, size, highlightIdx: front, tone: 'highlight',
          caption: {
            zh: `Dequeue()：Front 加 1 變為 ${front}，從前端取出 ${val}（FIFO）。`,
            vi: `Dequeue(): tăng Front lên ${front}, lấy phần tử đầu ${val} ra khỏi hàng đợi (FIFO).`
          }
        });
      }
    }
  }
  return { items: data.slice(front + 1, rear + 1), front, rear, steps };
}

/** Trace a circular queue of capacity `size` (stores at most size - 1 items). */
export function traceCircularQueue(ops, size = 6) {
  const data = new Array(size).fill(null);
  let front = 0;
  let rear = 0;
  const steps = [{
    data: data.slice(), front, rear, size, circular: true, highlightIdx: null, tone: 'active',
    caption: {
      zh: `環狀佇列（共 ${size} 格，空留 1 格區分空/滿，最多存 ${size - 1} 筆）：Front = 0, Rear = 0。`,
      vi: `Hàng đợi vòng (${size} ô, chừa 1 ô phân biệt rỗng/đầy nên chứa tối đa ${size - 1} phần tử): Front = 0, Rear = 0.`
    }
  }];

  for (const op of ops) {
    if (op.type === 'enqueue') {
      const nextRear = (rear + 1) % size;
      if (nextRear === front) {
        steps.push({
          data: data.slice(), front, rear, size, circular: true, highlightIdx: rear, tone: 'error',
          caption: {
            zh: `Enqueue(${op.val}) 失敗：(Rear+1) % ${size} == Front (${front})，環狀佇列已滿！`,
            vi: `Enqueue(${op.val}) thất bại: (Rear+1) % ${size} == Front (${front}), hàng đợi vòng đã đầy!`
          }
        });
      } else {
        rear = nextRear;
        data[rear] = op.val;
        steps.push({
          data: data.slice(), front, rear, size, circular: true, highlightIdx: rear, tone: 'active',
          caption: {
            zh: `Enqueue(${op.val})：Rear 循環前進至 ${rear}，寫入 Q[${rear}] = ${op.val}。`,
            vi: `Enqueue(${op.val}): Rear tiến vòng sang chỉ số ${rear}, ghi Q[${rear}] = ${op.val}.`
          }
        });
      }
    } else if (op.type === 'dequeue') {
      if (front === rear) {
        steps.push({
          data: data.slice(), front, rear, size, circular: true, highlightIdx: null, tone: 'error',
          caption: {
            zh: `Dequeue() 失敗：Front == Rear (${front})，佇列為空！`,
            vi: `Dequeue() thất bại: Front == Rear (${front}), hàng đợi đang rỗng!`
          }
        });
      } else {
        front = (front + 1) % size;
        const val = data[front];
        data[front] = null;
        steps.push({
          data: data.slice(), front, rear, size, circular: true, highlightIdx: front, tone: 'highlight',
          caption: {
            zh: `Dequeue()：Front 循環前進至 ${front}，取出 ${val}。`,
            vi: `Dequeue(): Front tiến vòng sang ${front}, lấy ra ${val}.`
          }
        });
      }
    }
  }
  const items = [];
  let i = front;
  while (i !== rear) { i = (i + 1) % size; items.push(data[i]); }
  return { items, front, rear, steps };
}
