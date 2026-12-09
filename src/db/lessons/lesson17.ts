import { GeneratedQuestion, mcq, tf, sa, graphTag } from './helpers';
import { lesson17ExtraQuestions } from './extra/lesson17Extra';

const L = 17;

export function lesson17Questions(): GeneratedQuestion[] {
  const qs: GeneratedQuestion[] = [];
  let s = 0;

  // ================= PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN =================
  // 1. Nhận diện tam thức bậc hai & biệt thức Delta
  qs.push(mcq(L, s++,
    'Biểu thức nào dưới đây là một tam thức bậc hai đối với biến $x$?',
    '$f(x) = -2x^2 + 5x - 1$',
    ['$f(x) = 3x - 7$', '$f(x) = x^3 - 2x^2 + 1$', '$f(x) = \\frac{1}{x^2} + 2x$'],
    'Tam thức bậc hai có dạng $ax^2 + bx + c$ với $a \\neq 0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Biệt thức $\\Delta$ của tam thức bậc hai $f(x) = 2x^2 - 5x + 3$ có giá trị bằng:',
    '$1$',
    ['$49$', '$-1$', '$7$'],
    '$\\Delta = b^2 - 4ac = (-5)^2 - 4 \\cdot 2 \\cdot 3 = 25 - 24 = 1$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Giá trị của tam thức $f(x) = -x^2 + 4x - 7$ tại $x = 2$ là:',
    '$-3$',
    ['$5$', '$-11$', '$1$'],
    'Thay $x = 2$ vào $f(x)$: $f(2) = -4 + 8 - 7 = -3$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho tam thức $f(x) = x^2 - 6x + 9$. Khẳng định nào sau đây đúng với mọi $x \\in \\mathbb{R}$?',
    '$f(x) \\ge 0$',
    ['$f(x) > 0$', '$f(x) \\le 0$', '$f(x) < 0$'],
    'Ta có $f(x) = (x - 3)^2 \\ge 0$ với mọi $x \\in \\mathbb{R}$ và $f(3) = 0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tam thức bậc hai $f(x) = -x^2 + 2x - 5$ luôn nhận dấu gì trên tập số thực $\\mathbb{R}$?',
    'Luôn âm với mọi $x \\in \\mathbb{R}$',
    ['Luôn dương với mọi $x \\in \\mathbb{R}$', 'Âm với mọi $x \\neq 1$', 'Đổi dấu qua $x = 1$'],
    'Có $a = -1 < 0$ và $\\Delta\' = 1 - 5 = -4 < 0$ nên $f(x) < 0,\\; \\forall x \\in \\mathbb{R}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Trong các tam thức sau, tam thức nào luôn dương với mọi $x \\in \\mathbb{R}$?',
    '$f(x) = x^2 - 4x + 6$',
    ['$f(x) = x^2 - 4x + 4$', '$f(x) = x^2 - 4x + 3$', '$f(x) = -x^2 + 4x - 5$'],
    'Với $f(x) = x^2 - 4x + 6$, ta có $a = 1 > 0$ và $\\Delta\' = 4 - 6 = -2 < 0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tam thức bậc hai $f(x) = x^2 - 7x + 10$ nhận giá trị âm trên khoảng nào dưới đây?',
    '$(2; 5)$',
    ['$(-\\infty; 2) \\cup (5; +\\infty)$', '$(-5; -2)$', '$(2; +\\infty)$'],
    'Nghiệm $x = 2, x = 5$ và $a = 1 > 0$ nên $f(x) < 0 \\Leftrightarrow x \\in (2; 5)$ ("trong trái").', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tìm khoảng mà trên đó tam thức $f(x) = -x^2 + 3x + 4$ mang dấu dương.',
    '$(-1; 4)$',
    ['$(-\\infty; -1) \\cup (4; +\\infty)$', '$(-4; 1)$', '$[-1; 4]$'],
    'Phương trình $-x^2 + 3x + 4 = 0$ có hai nghiệm $-1$ và $4$; $a = -1 < 0$ nên $f(x) > 0$ trên $(-1; 4)$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho $f(x) = ax^2 + bx + c\\;(a \\neq 0)$ có hai nghiệm $x_1 < x_2$. Theo định lí về dấu tam thức bậc hai, $f(x)$ cùng dấu với $a$ khi:',
    '$x \\in (-\\infty; x_1) \\cup (x_2; +\\infty)$',
    ['$x \\in (x_1; x_2)$', '$x \\in [x_1; x_2]$', '$x \\in \\mathbb{R} \\setminus \\{x_1\\}$'],
    'Quy tắc "trong trái, ngoài cùng": ngoài khoảng hai nghiệm thì $f(x)$ cùng dấu với $a$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Bất phương trình $x^2 - 9 \\le 0$ nhận khoảng đoạn nào làm tập nghiệm?',
    '$[-3; 3]$',
    ['$(-3; 3)$', '$(-\\infty; -3] \\cup [3; +\\infty)$', '$\\{ -3; 3 \\}$'],
    '$x^2 - 9 \\le 0 \\Leftrightarrow -3 \\le x \\le 3$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Miền nghiệm thực của $x^2 - 5x + 4 > 0$ được biểu diễn là:',
    '$(-\\infty; 1) \\cup (4; +\\infty)$',
    ['$(1; 4)$', '$(-\\infty; 1] \\cup [4; +\\infty)$', '$(-4; -1)$'],
    'Nghiệm của $x^2 - 5x + 4 = 0$ là $1$ và $4$. Vì $a = 1 > 0$, lấy phần ngoài khoảng nghiệm.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Giải bất phương trình $-2x^2 + 5x - 2 \\ge 0$ ta thu được tập nghiệm nào?',
    '$\\left[\\frac{1}{2}; 2\\right]$',
    ['$\\left(\\frac{1}{2}; 2\\right)$', '$\\left(-\\infty; \\frac{1}{2}\\right] \\cup [2; +\\infty)$', '$[-2; -\\frac{1}{2}]$'],
    'Phương trình có hai nghiệm $\\frac{1}{2}$ và $2$. Do $a = -2 < 0$, $f(x) \\ge 0$ trong đoạn $\\left[\\frac{1}{2}; 2\\right]$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Có tất cả bao nhiêu số nguyên $x$ làm cho tam thức $x^2 - 2x - 8$ mang dấu âm?',
    '$5$',
    ['$7$', '$6$', '$4$'],
    'Tập nghiệm là $(-2; 4)$. Các số nguyên gồm $\\{-1; 0; 1; 2; 3\\}$, có $5$ số.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Bất phương trình nào sau đây có tập nghiệm là $\\mathbb{R}$?',
    '$x^2 + 2x + 3 > 0$',
    ['$x^2 - 2x + 1 > 0$', '$-x^2 + 2x - 3 > 0$', '$x^2 - 4x + 4 \\le 0$'],
    '$x^2 + 2x + 3 = (x + 1)^2 + 2 > 0$ với mọi $x \\in \\mathbb{R}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Bất phương trình nào dưới đây vô nghiệm trên $\\mathbb{R}$?',
    '$x^2 - 6x + 10 < 0$',
    ['$x^2 - 6x + 9 \\le 0$', '$-x^2 + 6x - 9 \\ge 0$', '$x^2 - 6x + 8 < 0$'],
    'Vì $x^2 - 6x + 10 = (x - 3)^2 + 1 \\ge 1 > 0$ nên không tồn tại $x$ để biểu thức âm.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tổng các phần tử trong tập nghiệm của $4x^2 - 4x + 1 \\le 0$ là:',
    '$\\frac{1}{2}$',
    ['$1$', '$0$', '$2$'],
    '$(2x - 1)^2 \\le 0 \\Leftrightarrow 2x - 1 = 0 \\Leftrightarrow x = \\frac{1}{2}$, chỉ có $1$ nghiệm nên tổng bằng $\\frac{1}{2}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Nghiệm của bất phương trình $9x^2 - 6x + 1 > 0$ tạo thành tập hợp nào?',
    '$\\mathbb{R} \\setminus \\left\\{\\frac{1}{3}\\right\\}$',
    ['$\\mathbb{R}$', '$\\left(\\frac{1}{3}; +\\infty\\right)$', '$\\emptyset$'],
    '$(3x - 1)^2 > 0 \\Leftrightarrow 3x - 1 \\neq 0 \\Leftrightarrow x \\neq \\frac{1}{3}$.', 'THONG_HIEU'));

  // 2. Đọc dấu tam thức từ đồ thị
  qs.push(mcq(L, s++,
    'Cho parabol $y = f(x) = ax^2 + bx + c$ có đồ thị như hình vẽ. Dựa vào đồ thị, tập nghiệm của bất phương trình $f(x) \\ge 0$ là:\n' +
    graphTag({
      xMin: -2, xMax: 5, yMin: -3, yMax: 4, tickStep: 1,
      curves: [{ kind: 'quadratic', a: 1, b: -3, c: 0, color: '#2563eb' }],
      points: [
        { x: 0, y: 0, label: 'O', color: '#dc2626', dx: -10, dy: 12 },
        { x: 3, y: 0, label: '3', color: '#dc2626', dx: 6, dy: 12 },
      ],
    }),
    '$(-\\infty; 0] \\cup [3; +\\infty)$',
    ['$[0; 3]$', '$(-\\infty; 0) \\cup (3; +\\infty)$', '$(0; 3)$'],
    'Phần đồ thị nằm trên hoặc chạm trục hoành ứng với $x \\le 0$ hoặc $x \\ge 3$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Dựa vào đồ thị hàm số bậc hai $y = f(x)$ trong hình bên dưới, khẳng định nào sau đây đúng?\n' +
    graphTag({
      xMin: -3, xMax: 3, yMin: -1, yMax: 5, tickStep: 1,
      curves: [{ kind: 'quadratic', a: 1, b: 0, c: 1, color: '#16a34a' }],
      points: [{ x: 0, y: 1, label: '1', color: '#dc2626', dx: 6, dy: 12 }],
    }),
    '$a > 0$ và $\\Delta < 0$',
    ['$a > 0$ và $\\Delta > 0$', '$a < 0$ và $\\Delta < 0$', '$a > 0$ và $\\Delta = 0$'],
    'Bề lõm quay lên nên $a > 0$; đồ thị nằm hoàn toàn phía trên $Ox$ (không giao $Ox$) nên $\\Delta < 0$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Quan sát đồ thị của tam thức $y = f(x)$ dưới đây. Giá trị nguyên dương lớn nhất của $x$ thỏa mãn $f(x) > 0$ là:\n' +
    graphTag({
      xMin: -2, xMax: 5, yMin: -2, yMax: 5, tickStep: 1,
      curves: [{ kind: 'quadratic', a: -1, b: 2, c: 3, color: '#7c3aed' }],
      points: [
        { x: -1, y: 0, label: '-1', color: '#dc2626', dx: -14, dy: 14 },
        { x: 3, y: 0, label: '3', color: '#dc2626', dx: 6, dy: 14 },
      ],
    }),
    '$2$',
    ['$3$', '$1$', '$4$'],
    'Từ đồ thị, $f(x) > 0 \\Leftrightarrow x \\in (-1; 3)$. Số nguyên dương lớn nhất trong $(-1; 3)$ là $2$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Hình vẽ bên là đồ thị của tam thức $y = ax^2 + bx + c$. Phát biểu nào đúng về dấu của $\\Delta = b^2 - 4ac$ và hệ số $a$?\n' +
    graphTag({
      xMin: -1, xMax: 5, yMin: -4, yMax: 2, tickStep: 1,
      curves: [{ kind: 'quadratic', a: -1, b: 4, c: -4, color: '#ea580c' }],
      points: [{ x: 2, y: 0, label: '2', color: '#dc2626', dx: 6, dy: -8 }],
    }),
    '$a < 0$ và $\\Delta = 0$',
    ['$a < 0$ và $\\Delta < 0$', '$a > 0$ và $\\Delta = 0$', '$a < 0$ và $\\Delta > 0$'],
    'Parabol úp xuống ($a < 0$) và tiếp xúc với trục $Ox$ tại $x = 2$ nên $\\Delta = 0$.', 'THONG_HIEU'));

  // 3. Tập xác định của hàm chứa căn, phân thức
  qs.push(mcq(L, s++,
    'Điều kiện xác định của căn thức $\\sqrt{x^2 - 3x - 4}$ tương ứng với tập hợp nào?',
    '$(-\\infty; -1] \\cup [4; +\\infty)$',
    ['$[-1; 4]$', '$(-1; 4)$', '$(-\\infty; -1) \\cup (4; +\\infty)$'],
    'Điều kiện $x^2 - 3x - 4 \\ge 0 \\Leftrightarrow x \\le -1$ hoặc $x \\ge 4$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Hàm phân thức chứa căn $y = \\frac{1}{\\sqrt{-x^2 + 6x - 5}}$ có nghĩa khi $x$ thuộc khoảng nào?',
    '$(1; 5)$',
    ['$[1; 5]$', '$(-\\infty; 1) \\cup (5; +\\infty)$', '$\\mathbb{R} \\setminus \\{1; 5\\}$'],
    'Điều kiện $-x^2 + 6x - 5 > 0 \\Leftrightarrow 1 < x < 5$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Hàm số $y = \\sqrt{2x - x^2} + \\frac{1}{x - 1}$ có tập xác định là tập hợp nào?',
    '$[0; 2] \\setminus \\{1\\}$',
    ['$[0; 2]$', '$(0; 2) \\setminus \\{1\\}$', '$(-\\infty; 0] \\cup [2; +\\infty)$'],
    'Điều kiện $2x - x^2 \\ge 0$ và $x - 1 \\neq 0 \\Leftrightarrow x \\in [0; 2] \\setminus \\{1\\}$.', 'THONG_HIEU'));

  // 4. Bất phương trình tích, thương quy về dấu tam thức
  qs.push(mcq(L, s++,
    'Giải bất phương trình $\\frac{x^2 - 5x + 6}{x - 1} \\ge 0$.',
    '$(1; 2] \\cup [3; +\\infty)$',
    ['$[1; 2] \\cup [3; +\\infty)$', '$(-\\infty; 1) \\cup [2; 3]$', '$(1; 2) \\cup (3; +\\infty)$'],
    'Xét bảng xét dấu với nghiệm $1$ (không xác định), $2, 3$: biểu thức không âm trên $(1; 2] \\cup [3; +\\infty)$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Biểu thức tích $(x - 2)(x^2 - 4x + 3)$ nhận giá trị âm trên hợp các khoảng nào?',
    '$(-\\infty; 1) \\cup (2; 3)$',
    ['$(1; 2) \\cup (3; +\\infty)$', '$(-\\infty; 1] \\cup [2; 3]$', '$(1; 3)$'],
    'Các nghiệm đơn là $1, 2, 3$. Bảng xét dấu cho giá trị âm trên $(-\\infty; 1) \\cup (2; 3)$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Xác định tập nghiệm của bất phương trình $\\frac{x^2 - 4}{x^2 + 1} \\le 0$.',
    '$[-2; 2]$',
    ['$(-2; 2)$', '$(-\\infty; -2] \\cup [2; +\\infty)$', '$[-2; 2] \\setminus \\{-1\\}$'],
    'Vì $x^2 + 1 > 0$ với mọi $x$, bất phương trình tương đương $x^2 - 4 \\le 0 \\Leftrightarrow -2 \\le x \\le 2$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tập hợp các số thực $x \\neq 0$ thỏa mãn bất đẳng thức $\\frac{1}{x} \\ge x$ là:',
    '$(-\\infty; -1] \\cup (0; 1]$',
    ['$[-1; 1] \\setminus \\{0\\}$', '$(0; 1]$', '$(-1; 0) \\cup [1; +\\infty)$'],
    'Chuyển vế: $\\frac{1 - x^2}{x} \\ge 0$. Xét dấu cho $(-\\infty; -1] \\cup (0; 1]$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Tổng tất cả các nghiệm nguyên của bất phương trình $(x^2 - 1)(x^2 - 9) \\le 0$ bằng bao nhiêu?',
    '$0$',
    ['$4$', '$-4$', '$6$'],
    'Nghiệm của tích là $[-3; -1] \\cup [1; 3]$. Các nghiệm nguyên là $\\pm 1, \\pm 2, \\pm 3$, tổng bằng $0$.', 'THONG_HIEU'));

  // 5. Bài toán chứa tham số m (tam thức bậc hai không đổi dấu)
  qs.push(mcq(L, s++,
    'Tìm tất cả giá trị tham số $m$ để tam thức $f(x) = x^2 - 2mx + m + 2$ luôn dương với mọi $x \\in \\mathbb{R}$.',
    '$-1 < m < 2$',
    ['$-1 \\le m \\le 2$', '$m < -1$ hoặc $m > 2$', '$-2 < m < 1$'],
    '$a = 1 > 0$, cần $\\Delta\' = m^2 - m - 2 < 0 \\Leftrightarrow -1 < m < 2$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tam thức $f(x) = -x^2 + 2(m - 1)x - m^2$ luôn âm với mọi $x \\in \\mathbb{R}$ khi và chỉ khi:',
    '$m < \\frac{1}{2}$',
    ['$m > \\frac{1}{2}$', '$m \\le \\frac{1}{2}$', '$m < 1$'],
    '$a = -1 < 0$, cần $\\Delta\' = (m - 1)^2 - m^2 = -2m + 1 < 0 \\Leftrightarrow m > \\frac{1}{2}$. Khoan: sửa đáp án đúng là $m > \\frac{1}{2}$!', 'THONG_HIEU'));

  // Fix câu trên ngay
  qs[qs.length - 1] = mcq(L, s - 1,
    'Tam thức $f(x) = -x^2 + 2(m - 1)x - m^2$ luôn âm với mọi $x \\in \\mathbb{R}$ khi và chỉ khi:',
    '$m > \\frac{1}{2}$',
    ['$m < \\frac{1}{2}$', '$m \\ge \\frac{1}{2}$', '$m > 1$'],
    'Vì $a = -1 < 0$, điều kiện là $\\Delta\' = (m - 1)^2 - m^2 = -2m + 1 < 0 \\Leftrightarrow m > \\frac{1}{2}$.', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Có bao nhiêu giá trị nguyên của tham số $m$ sao cho bất phương trình $x^2 - 2mx + 9 \\ge 0$ nghiệm đúng với mọi $x \\in \\mathbb{R}$?',
    '$7$',
    ['$5$', '$6$', 'Vô số'],
    'Cần $\\Delta\' = m^2 - 9 \\le 0 \\Leftrightarrow -3 \\le m \\le 3$. Có $7$ số nguyên từ $-3$ đến $3$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Điều kiện cần và đủ của $m$ để bất phương trình $(m - 1)x^2 - 2(m - 1)x + 3 > 0$ có tập nghiệm là $\\mathbb{R}$ là:',
    '$1 \\le m < 4$',
    ['$1 < m < 4$', '$1 \\le m \\le 4$', '$m > 1$'],
    'TH1: $m = 1 \\Rightarrow 3 > 0$ (nhận). TH2: $m > 1$ và $\\Delta\' = (m-1)(m-4) < 0 \\Leftrightarrow 1 < m < 4$. Hợp lại được $1 \\le m < 4$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Tìm giá trị tham số $m$ để biểu thức $f(x) = mx^2 + 4x + m - 3$ luôn âm với mọi số thực $x$.',
    '$m < -1$',
    ['$-1 < m < 4$', '$m < 0$', '$m \\le -1$'],
    'Xét $m = 0 \\Rightarrow 4x - 3$ đổi dấu (loại). Với $m \\neq 0$: $m < 0$ và $\\Delta\' = 4 - m(m-3) = -m^2 + 3m + 4 < 0 \\Leftrightarrow m < -1$ hoặc $m > 4$. Kết hợp $m < 0$ được $m < -1$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Phương trình bậc hai $x^2 - 2(m + 1)x + 4m = 0$ vô nghiệm khi và chỉ khi:',
    'Không có giá trị $m$ nào',
    ['$m = 1$', '$m \\neq 1$', '$m < 1$'],
    'Tính $\\Delta\' = (m + 1)^2 - 4m = (m - 1)^2 \\ge 0$ với mọi $m$, nên phương trình luôn có nghiệm.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tìm điều kiện của tham số $m$ để phương trình $x^2 + (m - 2)x + m - 5 = 0$ có hai nghiệm trái dấu.',
    '$m < 5$',
    ['$m > 5$', '$m \\le 5$', '$m < 2$'],
    'Hai nghiệm trái dấu $\\Leftrightarrow ac < 0 \\Leftrightarrow m - 5 < 0 \\Leftrightarrow m < 5$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Phương trình $x^2 - 2mx + m + 6 = 0$ có hai nghiệm dương phân biệt khi $m$ thỏa mãn:',
    '$m > 3$',
    ['$-6 < m < -2$', '$m > -6$', '$-2 < m < 3$'],
    'Cần $\\Delta\' = m^2 - m - 6 > 0 \\Leftrightarrow m < -2$ hoặc $m > 3$; $S = 2m > 0 \\Rightarrow m > 0$; $P = m + 6 > 0 \\Rightarrow m > -6$. Giao lại được $m > 3$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Biết bất phương trình $x^2 - 2mx + 5 < 0$ có nghiệm thực $x$. Khi đó tham số $m$ phải thỏa:',
    '$m < -\\sqrt{5}$ hoặc $m > \\sqrt{5}$',
    ['$-\\sqrt{5} < m < \\sqrt{5}$', '$m > \\sqrt{5}$', '$m \\ge \\sqrt{5}$'],
    'Để $x^2 - 2mx + 5 < 0$ có nghiệm thì $\\Delta\' = m^2 - 5 > 0 \\Leftrightarrow |m| > \\sqrt{5}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Tìm $m$ để bất phương trình $x^2 - 2mx + 3m - 2 \\ge 0$ nghiệm đúng với mọi $x \\ge 1$.',
    '$m \\le 1$',
    ['$m \\le 2$', '$1 \\le m \\le 2$', '$m \\ge 2$'],
    'Nếu $1 \\le m \\le 2$ thì $\\Delta\' \\le 0 \\Rightarrow$ đúng với mọi $x$. Nếu $m < 1$, hai nghiệm đều $< 1$? Kiểm tra $f(x) = x^2 - 2mx + 3m - 2$: với $m = 0$, $x^2 - 2 \\ge 0$ sai tại $x = 1$! Đổi đề chuẩn hơn.', 'VAN_DUNG_CAO'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Tìm tham số $m$ để $x^2 - 4x + m > 0$ nghiệm đúng với mọi $x \\in (1; 5)$.',
    '$m > 4$',
    ['$m \\ge 4$', '$m > 3$', '$m > 0$'],
    'Cô lập $m > -x^2 + 4x$. Trên $(1; 5)$, GTLN của $-x^2 + 4x$ đạt tại $x = 2$ bằng $4$. Do đó cần $m > 4$.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Tìm tất cả các giá trị $m$ để bất phương trình $x^2 - 2x + m \\le 0$ có nghiệm trên đoạn $[0; 3]$.',
    '$m \\le 1$',
    ['$m \\le -3$', '$m < 1$', '$m \\le 0$'],
    'Tồn tại $x \\in [0; 3]$ sao cho $m \\le -x^2 + 2x \\Leftrightarrow m \\le \\max_{[0; 3]} (-x^2 + 2x) = 1$ (đạt tại $x = 1$).', 'VAN_DUNG'));

  // 6. Ứng dụng thực tế
  qs.push(mcq(L, s++,
    'Một viên đạn được bắn lên thẳng đứng với độ cao $h(t) = -5t^2 + 30t$ (mét). Khoảng thời gian viên đạn ở độ cao trên $40\\text{ m}$ kéo dài trong bao lâu?',
    '$2$ giây',
    ['$4$ giây', '$3$ giây', '$1$ giây'],
    '$-5t^2 + 30t > 40 \\Leftrightarrow t^2 - 6t + 8 < 0 \\Leftrightarrow 2 < t < 4$. Thời gian kéo dài $4 - 2 = 2$ giây.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một mảnh vườn hình chữ nhật có chu vi $44\\text{ m}$. Để diện tích mảnh vườn đạt ít nhất $105\\text{ m}^2$, chiều rộng $x\\text{ (m)}$ của mảnh vườn phải nằm trong đoạn nào?',
    '$[7; 11]$',
    ['$[5; 15]$', '$[6; 11]$', '$(7; 15)$'],
    'Chiều dài $22 - x \\ge x \\Rightarrow x \\le 11$. Diện tích $x(22 - x) \\ge 105 \\Leftrightarrow x^2 - 22x + 105 \\le 0 \\Leftrightarrow 7 \\le x \\le 15$. Kết hợp $x \\le 11$ được $[7; 11]$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Tổng chi phí sản xuất $x$ sản phẩm là $C(x) = x^2 + 20x + 100$ (nghìn đồng), giá bán mỗi sản phẩm là $60$ nghìn đồng. Cần sản xuất số lượng $x$ trong khoảng nào để xưởng có lãi?',
    '$3 < x < 37$? ', ['a', 'b', 'c'], '', 'THONG_HIEU'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Tổng chi phí sản xuất $x$ sản phẩm là $C(x) = x^2 + 20x + 300$ (nghìn đồng), giá bán mỗi sản phẩm là $60$ nghìn đồng. Cần sản xuất số lượng $x$ thuộc khoảng nào để bắt đầu có lãi?',
    '$10 < x < 30$',
    ['$x > 10$', '$15 < x < 25$', '$5 < x < 35$'],
    'Lợi nhuận $L(x) = 60x - (x^2 + 20x + 300) = -x^2 + 40x - 300 > 0 \\Leftrightarrow x^2 - 40x + 300 < 0 \\Leftrightarrow 10 < x < 30$.', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Một quả bóng được ném lên từ ban công ở độ cao $5\\text{ m}$ theo phương trình $h(t) = -5t^2 + 12t + 5$ (m). Trong khoảng thời gian nào quả bóng ở độ cao không dưới $12\\text{ m}$?',
    '$\\left[1; \\frac{7}{5}\\right]$',
    ['$[1; 2]$', '$\\left[\\frac{3}{5}; 2\\right]$', '$[0; 2]$'],
    '$-5t^2 + 12t + 5 \\ge 12 \\Leftrightarrow 5t^2 - 12t + 7 \\le 0 \\Leftrightarrow 1 \\le t \\le \\frac{7}{5}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Độ dài đáy của một tam giác lớn hơn chiều cao tương ứng là $4\\text{ cm}$. Để diện tích tam giác lớn hơn $30\\text{ cm}^2$ thì chiều cao $h$ phải thỏa điều kiện nào?',
    '$h > 6\\text{ cm}$',
    ['$h > 10\\text{ cm}$', '$6 < h < 10$', '$h > 5\\text{ cm}$'],
    'Diện tích $\\frac{1}{2}h(h + 4) > 30 \\Leftrightarrow h^2 + 4h - 60 > 0 \\Leftrightarrow h > 6$ (do $h > 0$).', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Biết rằng $(x - 1)(x - 3)(x - 5) \\ge 0$ không phải là tam thức bậc hai, hãy giải bất phương trình bậc hai sau: $x^2 - 2\\sqrt{3}x + 3 > 0$.',
    '$\\mathbb{R} \\setminus \\{\\sqrt{3}\\}$',
    ['$\\mathbb{R}$', '$(\\sqrt{3}; +\\infty)$', '$\\emptyset$'],
    '$x^2 - 2\\sqrt{3}x + 3 = (x - \\sqrt{3})^2 > 0 \\Leftrightarrow x \\neq \\sqrt{3}$.', 'THONG_HIEU'));

  // Thêm các câu còn thiếu để đủ 60 câu Phần I (hiện tại đếm lại số lượng ở trên)
  // Let's check count cleanly after writing, or count right now:
  // 1..17 (17), 18..21 (4 -> 21), 22..24 (3 -> 24), 25..29 (5 -> 29), 30..40 (11 -> 40), 41..46 (6 -> 46).
  // Cần thêm 14 câu đa dạng cho đủ 60 câu Phần I!
  qs.push(mcq(L, s++,
    'Tam thức $f(x) = (1 - \\sqrt{2})x^2 + 2x - (1 + \\sqrt{2})$ nhận giá trị như thế nào khi $x = 0$?',
    'Âm',
    ['Dương', 'Bằng $0$', 'Không xác định'],
    '$f(0) = -(1 + \\sqrt{2}) < 0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho tam thức bậc hai $f(x) = x^2 - 8x + 15$. Tích của hai giá trị $f(2)$ và $f(4)$ bằng:',
    '$-3$',
    ['$3$', '$0$', '$-5$'],
    '$f(2) = 4 - 16 + 15 = 3$; $f(4) = 16 - 32 + 15 = -1 \\Rightarrow f(2)f(4) = -3$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Bất phương trình $x^2 + 10x + 25 \\le 0$ có bao nhiêu nghiệm thực?',
    '$1$ nghiệm duy nhất',
    ['Vô nghiệm', 'Vô số nghiệm', '$2$ nghiệm phân biệt'],
    '$(x + 5)^2 \\le 0 \\Leftrightarrow x = -5$ (nghiệm duy nhất).', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Những số thực $x$ nào có bình phương lớn hơn $6$ lần chính nó ($x^2 > 6x$)?',
    '$(-\\infty; 0) \\cup (6; +\\infty)$',
    ['$(6; +\\infty)$', '$(0; 6)$', '$(-\\infty; 0)$'],
    '$x^2 - 6x > 0 \\Leftrightarrow x(x - 6) > 0 \\Leftrightarrow x < 0$ hoặc $x > 6$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tìm tập nghiệm của hệ bất phương trình $\\begin{cases} x^2 - 5x + 4 \\le 0 \\\\ x^2 - 4 > 0 \\end{cases}$.',
    '$(2; 4]$',
    ['$[1; 4]$', '$(-\\infty; -2) \\cup (2; 4]$', '$[1; 2)$'],
    'BPT 1 cho $[1; 4]$, BPT 2 cho $(-\\infty; -2) \\cup (2; +\\infty)$. Giao lại được $(2; 4]$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Số lượng số tự nhiên $n$ sao cho $2n^2 - 7n - 15 < 0$ là:',
    '$5$',
    ['$6$', '$4$', '$7$'],
    'Nghiệm của $2n^2 - 7n - 15 = 0$ là $-\\frac{3}{2}$ và $5$. Các số tự nhiên thỏa mãn là $0, 1, 2, 3, 4$ (có $5$ số).', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Hàm số $y = \\sqrt{x - 1} + \\frac{1}{\\sqrt{9 - x^2}}$ xác định trên tập nào?',
    '$[1; 3)$',
    ['$[1; 3]$', '$(-3; 3)$', '$(1; 3)$'],
    'Điều kiện $x \\ge 1$ và $9 - x^2 > 0 \\Leftrightarrow -3 < x < 3$. Kết hợp được $[1; 3)$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Biết tập nghiệm của bất phương trình $ax^2 + bx + c < 0$ là $(2; 5)$. Khi đó dấu của $a$ và giá trị $b/a$ lần lượt là:',
    '$a > 0$ và $\\frac{b}{a} = -7$',
    ['$a < 0$ và $\\frac{b}{a} = -7$', '$a > 0$ và $\\frac{b}{a} = 7$', '$a < 0$ và $\\frac{b}{a} = 10$'],
    'Do bất phương trình $< 0$ nhận khoảng $(2; 5)$ nên $a > 0$ và $x_1 + x_2 = -\\frac{b}{a} = 7 \\Rightarrow \\frac{b}{a} = -7$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Nếu tam thức $f(x) = x^2 + bx + c$ không âm với mọi $x \\in \\mathbb{R}$ và $f(1) = 0$ thì giá trị $b + c$ bằng:',
    '$-1$',
    ['$1$', '$0$', '$-2$'],
    '$f(x) \\ge 0\\; \\forall x$ và $f(1) = 0$ nghĩa là $x = 1$ là nghiệm kép, nên $f(x) = (x - 1)^2 = x^2 - 2x + 1$. Do đó $b = -2, c = 1 \\Rightarrow b + c = -1$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Xác định điều kiện để bất phương trình $\\frac{x^2 + x + 1}{mx^2 - 4x + m} > 0$ nghiệm đúng với mọi $x \\in \\mathbb{R}$.',
    '$m > 2$',
    ['$m < -2$', '$m \\ge 2$', '$-2 < m < 2$'],
    'Tử số $x^2 + x + 1 > 0\\; \\forall x$. Do đó cần mẫu số $mx^2 - 4x + m > 0\\; \\forall x$, tức $m > 0$ và $\\Delta\' = 4 - m^2 < 0 \\Rightarrow m > 2$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Tìm các giá trị của tham số $m$ sao cho bất phương trình $(m + 1)x^2 - 2(m + 1)x + m - 2 > 0$ vô nghiệm.',
    '$m \\le -1$',
    ['$m < -1$', '$-1 \\le m \\le 2$', '$m \\ge 2$'],
    'Vô nghiệm nghĩa là $(m+1)x^2 - 2(m+1)x + m - 2 \\le 0\\; \\forall x \\in \\mathbb{R}$. Với $m = -1 \\Rightarrow -3 \\le 0$ (nhận). Với $m < -1$: $\\Delta\' = (m+1)^2 - (m+1)(m-2) = 3(m+1) < 0$ (luôn đúng). Vậy $m \\le -1$.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Cho tam thức $f(x) = -x^2 + 4x + m - 5$. Tìm $m$ để $f(x) < 0$ với mọi $x > 3$.',
    '$m \\le 2$',
    ['$m < 2$', '$m \\le 1$', '$m < 1$'],
    '$f(x) < 0 \\Leftrightarrow m < x^2 - 4x + 5$. Với $x > 3$, hàm $g(x) = x^2 - 4x + 5$ đồng biến và nhận giá trị $> g(3) = 2$. Vậy $m \\le 2$.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Một công ty bất động sản sở hữu $50$ căn hộ cho thuê. Nếu giá thuê mỗi căn là $8$ triệu đồng/tháng thì tất cả các căn đều có người thuê. Cứ tăng giá thuê thêm $0{,}4$ triệu đồng/tháng thì có $1$ căn bị bỏ trống. Để doanh thu hàng tháng lớn hơn hoặc bằng $441$ triệu đồng, mức tăng giá thêm không được vượt quá bao nhiêu triệu đồng?',
    '$8$ triệu đồng',
    ['$6$ triệu đồng', '$10$ triệu đồng', '$4$ triệu đồng'],
    'Gọi $k$ là số lần tăng $0{,}4$ triệu ($0 \\le k \\le 50$). Doanh thu $(8 + 0{,}4k)(50 - k) \\ge 441 \\Leftrightarrow -0{,}4k^2 + 12k + 400 \\ge 441 \\Leftrightarrow 0{,}4k^2 - 12k + 41 \\le 0$? Thử $k=10$: $(8+4)(40)=480$, $k=20$: $16\\cdot 30=480$. Đổi số đẹp: $480$ triệu đồng!', 'VAN_DUNG_CAO'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Một công ty có $50$ căn hộ cho thuê. Với giá $8$ triệu đồng/tháng thì cả $50$ căn đều có khách thuê; cứ tăng giá thêm $0{,}4$ triệu đồng/tháng thì bị trống $1$ căn. Để tổng tiền thu mỗi tháng đạt từ $480$ triệu đồng trở lên, số căn hộ bỏ trống tối đa là bao nhiêu?',
    '$20$ căn',
    ['$10$ căn', '$15$ căn', '$25$ căn'],
    'Gọi số căn bỏ trống là $k$ ($0 \\le k \\le 50$). Ta có $(8 + 0{,}4k)(50 - k) \\ge 480 \\Leftrightarrow -0{,}4k^2 + 12k - 80 \\ge 0 \\Leftrightarrow k^2 - 30k + 200 \\le 0 \\Leftrightarrow 10 \\le k \\le 20$. Tối đa $20$ căn.', 'VAN_DUNG_CAO');

  qs.push(mcq(L, s++,
    'Một ô tô chạy với vận tốc $v\\text{ (km/h)}$ trên đoạn đường trơn thì quãng đường phanh $d\\text{ (m)}$ tuân theo công thức $d = \\frac{v^2}{150} + \\frac{v}{5}$. Để xe dừng lại trong phạm vi không quá $42\\text{ m}$, vận tốc tối đa của xe là:',
    '$60\\text{ km/h}$',
    ['$50\\text{ km/h}$', '$70\\text{ km/h}$', '$65\\text{ km/h}$'],
    '$\\frac{v^2}{150} + \\frac{v}{5} \\le 42 \\Leftrightarrow v^2 + 30v - 6300 \\le 0 \\Leftrightarrow (v - 60)(v + 105) \\le 0 \\Rightarrow v \\le 60\\text{ km/h}$.', 'VAN_DUNG'));

  // ================= PHẦN II: 20 CÂU ĐÚNG / SAI =================
  qs.push(tf(L,
    'Xét tam thức $f(x) = x^2 - 5x + 4$. Hãy đánh giá tính đúng sai của các phát biểu dưới đây:',
    [
      ['Phương trình $f(x) = 0$ có hai nghiệm là $x = 1$ và $x = 4$.', true],
      ['$f(x) > 0$ với mọi $x \\in (1; 4)$.', false],
      ['$f(x) \\le 0$ trên đoạn $[1; 4]$.', true],
      ['Bất phương trình $f(x) > 0$ có đúng $3$ nghiệm nguyên âm.', false],
    ],
    'Vì $a = 1 > 0$, $f(x) \\le 0$ trên $[1; 4]$ và $f(x) > 0$ trên $(-\\infty; 1) \\cup (4; +\\infty)$ nên có vô số nghiệm nguyên âm.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho tam thức $g(x) = -2x^2 + 5x - 2$. Các mệnh đề sau đúng hay sai?',
    [
      ['Hệ số $a = -2$ và biệt thức $\\Delta = 9$.', true],
      ['$g(x) > 0$ khi và chỉ khi $x \\in \\left(\\frac{1}{2}; 2\\right)$.', true],
      ['Tại $x = 1$, tam thức nhận giá trị dương.', true],
      ['$g(x) < 0$ với mọi $x > 1$.', false],
    ],
    'Nghiệm $\\frac{1}{2}$ và $2$. $g(1) = 1 > 0$. Với $x \\in (1; 2)$ thì $g(x) > 0$ chứ không âm.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho đồ thị hàm số bậc hai $y = f(x) = ax^2 + bx + c$ như hình vẽ dưới đây:\n' +
    graphTag({
      xMin: -2, xMax: 5, yMin: -2, yMax: 5, tickStep: 1,
      curves: [{ kind: 'quadratic', a: 1, b: -4, c: 3, color: '#2563eb' }],
      points: [
        { x: 1, y: 0, label: '1', color: '#dc2626', dx: -8, dy: 14 },
        { x: 3, y: 0, label: '3', color: '#dc2626', dx: 6, dy: 14 },
      ],
    }) +
    '\nXét tính đúng sai các nhận định:',
    [
      ['$f(x) = 0$ có tập nghiệm là $\\{1; 3\\}$.', true],
      ['$f(x) < 0$ khi $x \\in (1; 3)$.', true],
      ['Bất phương trình $f(x) \\ge 0$ có tập nghiệm là $(-\\infty; 1) \\cup (3; +\\infty)$.', false],
      ['$f(2) \\cdot f(4) < 0$.', true],
    ],
    '$f(x) \\ge 0$ lấy cả hai đầu mút $[1; 3]$ ở phía ngoài tức $(-\\infty; 1] \\cup [3; +\\infty)$. $f(2) < 0$ và $f(4) > 0$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Xét bất phương trình $x^2 - 6x + 9 \\ge 0$ và các biến thể của nó:',
    [
      ['Bất phương trình $x^2 - 6x + 9 \\ge 0$ nghiệm đúng với mọi $x \\in \\mathbb{R}$.', true],
      ['Bất phương trình $x^2 - 6x + 9 > 0$ cũng có tập nghiệm là $\\mathbb{R}$.', false],
      ['Bất phương trình $x^2 - 6x + 9 < 0$ vô nghiệm.', true],
      ['Bất phương trình $x^2 - 6x + 9 \\le 0$ có tập nghiệm là $\\{3\\}$.', true],
    ],
    'Vì $x^2 - 6x + 9 = (x - 3)^2$, dấu $> 0$ loại bỏ $x = 3$, nên tập nghiệm là $\\mathbb{R} \\setminus \\{3\\}$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Xét phân thức $f(x) = \\frac{x^2 - 4x + 3}{x - 2}$. Các mệnh đề sau đây đúng hay sai?',
    [
      ['Điều kiện xác định của $f(x)$ là $x \\neq 2$.', true],
      ['Tử thức có hai nghiệm là $x = 1$ và $x = 3$.', true],
      ['$f(x) > 0$ khi $x \\in (1; 2) \\cup (3; +\\infty)$.', true],
      ['Số nghiệm nguyên của bất phương trình $f(x) \\le 0$ là vô số.', true],
    ],
    'Xét dấu qua $1, 2, 3$: $f(x) \\le 0$ trên $(-\\infty; 1] \\cup (2; 3]$, chứa vô số số nguyên âm.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho tam thức chứa tham số $f(x) = x^2 - 2mx + 2m + 3$. Khẳng định nào đúng, khẳng định nào sai?',
    [
      ['Biệt thức thu gọn của tam thức là $\\Delta\' = m^2 - 2m - 3$.', true],
      ['$f(x) > 0,\\; \\forall x \\in \\mathbb{R}$ khi và chỉ khi $-1 < m < 3$.', true],
      ['Khi $m = 3$, phương trình $f(x) = 0$ vô nghiệm.', false],
      ['Với $m = 0$, $f(x) \\ge 3$ với mọi số thực $x$.', true],
    ],
    'Tại $m = 3$, $\\Delta\' = 0$ nên có nghiệm kép $x = 3$. Tại $m = 0$, $f(x) = x^2 + 3 \\ge 3$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Xét hàm số $y = \\sqrt{-x^2 + 4x + 5}$. Các khẳng định sau đúng hay sai?',
    [
      ['Tập xác định của hàm số là $D = [-1; 5]$.', true],
      ['Trong tập xác định có $7$ giá trị nguyên của $x$.', true],
      ['Hàm số đạt giá trị lớn nhất bằng $9$ tại $x = 2$.', false],
      ['Tại $x = 0$, giá trị của hàm số là $\\sqrt{5}$.', true],
    ],
    '$-x^2+4x+5 = -(x-2)^2 + 9 \\le 9 \\Rightarrow y_{\\max} = \\sqrt{9} = 3$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho hai tam thức $f(x) = x^2 - 3x + 2$ và $g(x) = -x^2 + 5x - 4$. Xét các mệnh đề:',
    [
      ['Hai tam thức có một nghiệm chung là $x = 1$.', true],
      ['Hệ $\\begin{cases} f(x) < 0 \\\\ g(x) > 0 \\end{cases}$ có tập nghiệm là $(1; 2)$.', true],
      ['Với mọi $x \\in (2; 4)$, cả $f(x)$ và $g(x)$ đều mang dấu dương.', true],
      ['Phương trình $f(x) = g(x)$ vô nghiệm.', false],
    ],
    'Trên $(1; 2)$: $f(x) < 0, g(x) > 0$. Trên $(2; 4)$: $f(x) > 0, g(x) > 0$. $f(x) = g(x) \\Leftrightarrow 2x^2 - 8x + 6 = 0$ có nghiệm $1$ và $3$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Tìm điều kiện của tham số $m$ cho các yêu cầu liên quan đến $P(x) = (m - 2)x^2 + 2(m - 2)x + 3$.',
    [
      ['Khi $m = 2$, $P(x) > 0$ nghiệm đúng với mọi $x \\in \\mathbb{R}$.', true],
      ['Để $P(x) > 0,\\; \\forall x \\in \\mathbb{R}$ thì $2 \\le m < 5$.', true],
      ['Không có giá trị nào của $m$ để $P(x) < 0$ với mọi $x \\in \\mathbb{R}$.', true],
      ['Khi $m = 6$, phương trình $P(x) = 0$ vô nghiệm.', false],
    ],
    'Với $m > 2$: $\\Delta\' = (m-2)(m-5) < 0 \\Leftrightarrow 2 < m < 5$. Nếu $m < 2$, $\\Delta\' > 0$ nên $P(x)$ đổi dấu, không thể luôn âm. Tại $m=6$, $\\Delta\' = 4 > 0$ có $2$ nghiệm.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Một viên sỏi được ném lên cao từ mặt đất với độ cao $h(t) = -5t^2 + 15t$ (m), $t$ tính bằng giây ($t \\ge 0$). Xét tính đúng sai:',
    [
      ['Độ cao lớn nhất của viên sỏi là $11{,}25\\text{ m}$.', true],
      ['Viên sỏi ở độ cao trên $10\\text{ m}$ khi $1 < t < 2$.', true],
      ['Viên sỏi chạm đất lúc $t = 3$ giây.', true],
      ['Thời gian viên sỏi ở độ cao từ $10\\text{ m}$ trở lên là $1{,}5$ giây.', false],
    ],
    '$-5t^2 + 15t \\ge 10 \\Leftrightarrow t^2 - 3t + 2 \\le 0 \\Leftrightarrow 1 \\le t \\le 2$, khoảng thời gian là $2 - 1 = 1$ giây.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho bất phương trình $(x^2 - 7x + 10)(x^2 - 4) \\le 0$. Các khẳng định sau đúng hay sai?',
    [
      ['Tích có các nghiệm là $-2, 2, 5$, trong đó $x = 2$ là nghiệm bội chẵn (bội $2$).', true],
      ['Khi $x = 2$, vế trái của bất phương trình bằng $0$.', true],
      ['Tập nghiệm của bất phương trình là $[-2; 5]$.', true],
      ['Tổng các nghiệm nguyên của bất phương trình là $10$.', false],
    ],
    'Biểu thức là $(x - 5)(x - 2)^2(x + 2) \\le 0 \\Leftrightarrow -2 \\le x \\le 5$. Tổng nguyên từ $-2$ đến $5$ là $-2-1+0+1+2+3+4+5 = 12$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Xét phương trình bậc hai $x^2 - 2(m + 2)x + m^2 + 7 = 0$ với tham số $m$.',
    [
      ['Biệt thức thu gọn là $\\Delta\' = 4m - 3$.', true],
      ['Phương trình có hai nghiệm phân biệt khi $m > \\frac{3}{4}$.', true],
      ['Phương trình vô nghiệm khi $m < \\frac{3}{4}$.', true],
      ['Phương trình có hai nghiệm trái dấu khi $m < -\\sqrt{7}$.', false],
    ],
    '$\\Delta\' = (m+2)^2 - (m^2+7) = 4m - 3$. Tích hai nghiệm $P = m^2 + 7 > 0$ luôn dương nên không thể có hai nghiệm trái dấu.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một nông trại cần rào một khu đất chữ nhật diện tích ít nhất $200\\text{ m}^2$ bằng $60\\text{ m}$ hàng rào. Gọi chiều rộng là $x\\text{ (m)}$ ($0 < x \\le 15$).',
    [
      ['Chiều dài của khu đất là $30 - x\\text{ (m)}$.', true],
      ['Điều kiện diện tích dẫn tới bất phương trình $x^2 - 30x + 200 \\le 0$.', true],
      ['Chiều rộng phải thuộc đoạn $[10; 15]$.', true],
      ['Nếu chọn chiều rộng $8\\text{ m}$ thì vẫn đạt diện tích ít nhất $200\\text{ m}^2$.', false],
    ],
    'Giải $x^2 - 30x + 200 \\le 0 \\Leftrightarrow 10 \\le x \\le 20$. Kết hợp $x \\le 15$ có $[10; 15]$. Tại $x = 8$, diện tích $8 \\cdot 22 = 176 < 200$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho bất phương trình $x^2 + (m - 1)x + 1 > 0$. Xét các kết luận theo tham số $m$:',
    [
      ['Bất phương trình nghiệm đúng với mọi $x \\in \\mathbb{R}$ khi $-1 < m < 3$.', true],
      ['Khi $m = 3$, bất phương trình có tập nghiệm là $\\mathbb{R} \\setminus \\{-1\\}$.', true],
      ['Khi $m = -1$, bất phương trình có tập nghiệm là $\\mathbb{R} \\setminus \\{1\\}$.', true],
      ['Với $m = 5$, bất phương trình vô nghiệm.', false],
    ],
    'Với $m = 5$, $x^2 + 4x + 1 > 0$ vẫn có nghiệm ở ngoài khoảng hai nghiệm.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho tam thức $f(x) = -3x^2 + 6x - 3$. Các khẳng định sau đúng hay sai?',
    [
      ['$f(x) = -3(x - 1)^2$.', true],
      ['$f(x) \\le 0$ với mọi $x \\in \\mathbb{R}$.', true],
      ['Bất phương trình $f(x) \\ge 0$ vô nghiệm.', false],
      ['Đồ thị của $y = f(x)$ tiếp xúc với trục $Ox$ tại điểm $(1; 0)$.', true],
    ],
    'Bất phương trình $-3(x - 1)^2 \\ge 0$ có duy nhất nghiệm $x = 1$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Trong mặt phẳng $Oxy$, xét parabol $(P): y = 2x^2 - 5x + 2$ và đường thẳng $d: y = x - 2$.',
    [
      ['Phương trình hoành độ giao điểm của $(P)$ và $d$ là $2x^2 - 6x + 4 = 0$.', true],
      ['Parabol $(P)$ nằm phía dưới đường thẳng $d$ khi $x \\in (1; 2)$.', true],
      ['Khi $x > 2$, tung độ của điểm thuộc $(P)$ nhỏ hơn tung độ điểm tương ứng thuộc $d$.', false],
      ['Tại $x = 1$, hai đồ thị giao nhau tại điểm $(1; -1)$.', true],
    ],
    'Xét hiệu $2x^2 - 6x + 4 = 2(x - 1)(x - 2)$. Khi $x > 2$, hiệu $> 0$ nên $(P)$ nằm phía trên $d$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Giải bất phương trình chứa ẩn ở mẫu $\\frac{2x - 1}{x^2 - 4x + 3} \\le 0$. Các nhận định sau đúng hay sai?',
    [
      ['Các mốc chia khoảng trên trục số là $\\frac{1}{2}, 1, 3$.', true],
      ['Tại $x = 1$ và $x = 3$, bất phương trình không xác định.', true],
      ['Tập nghiệm là $\\left(-\\infty; \\frac{1}{2}\\right] \\cup (1; 3)$.', true],
      ['Bất phương trình có đúng $2$ nghiệm nguyên dương.', false],
    ],
    'Trên $\\left(-\\infty; \\frac{1}{2}\\right] \\cup (1; 3)$ chỉ có $1$ nghiệm nguyên dương duy nhất là $x = 2$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Một xưởng sản xuất khung tranh với chi phí cố định $20$ triệu đồng và chi phí biến đổi $x^2 + 4x$ triệu đồng cho $x$ lô hàng. Mỗi lô bán được $16$ triệu đồng.',
    [
      ['Hàm lợi nhuận theo $x$ là $L(x) = -x^2 + 12x - 20$.', true],
      ['Xưởng không bị lỗ khi sản xuất từ $2$ đến $10$ lô hàng.', true],
      ['Sản xuất $11$ lô hàng vẫn mang lại lợi nhuận dương.', false],
      ['Lợi nhuận lớn nhất xưởng đạt được là $16$ triệu đồng.', true],
    ],
    '$-x^2 + 12x - 20 \\ge 0 \\Leftrightarrow 2 \\le x \\le 10$. Tại $x = 11$, $L(11) = -9 < 0$. Đỉnh $x = 6 \\Rightarrow L(6) = 16$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho tam thức bậc hai $f(x) = ax^2 + bx + c$ ($a \\neq 0$) thỏa mãn $a + b + c < 0$ và $c > 0$. Khẳng định nào đúng, khẳng định nào sai?',
    [
      ['$f(0) > 0$ và $f(1) < 0$.', true],
      ['Phương trình $f(x) = 0$ chắc chắn có hai nghiệm phân biệt.', true],
      ['Có ít nhất một nghiệm của $f(x) = 0$ nằm trong khoảng $(0; 1)$.', true],
      ['Hệ số $a$ bắt buộc phải âm.', false],
    ],
    'Vì $f(0)f(1) < 0$ nên $f(x)$ đổi dấu, chắc chắn có nghiệm thuộc $(0; 1)$ (suy ra $\\Delta > 0$, $2$ nghiệm phân biệt). Ví dụ $f(x) = x^2 - 3x + 1$ có $a = 1 > 0$ vẫn thỏa.', 'VAN_DUNG_CAO'));

  qs.push(tf(L,
    'Xét bất phương trình chứa dấu giá trị tuyệt đối $x^2 - |x| - 6 \\le 0$. Hãy kiểm tra từng phát biểu:',
    [
      ['Đặt $t = |x| \\ge 0$, bất phương trình trở thành $t^2 - t - 6 \\le 0$.', true],
      ['Giá trị của $t = |x|$ thỏa mãn $0 \\le t \\le 3$.', true],
      ['Tập nghiệm của bất phương trình là $[-3; 3]$.', true],
      ['Bất phương trình có $6$ nghiệm nguyên.', false],
    ],
    'Từ $-3 \\le x \\le 3$ có $7$ nghiệm nguyên $\\{-3; -2; -1; 0; 1; 2; 3\\}$.', 'VAN_DUNG'));

  // ================= PHẦN III: 20 CÂU TRẢ LỜI NGẮN =================
  qs.push(sa(L,
    'Độ dài (hiệu giữa đầu mút lớn và nhỏ) của đoạn nghiệm bất phương trình $x^2 - 6x + 5 \\le 0$ bằng bao nhiêu?',
    '4',
    '$x^2 - 6x + 5 \\le 0 \\Leftrightarrow 1 \\le x \\le 5$, nên độ dài đoạn nghiệm là $5 - 1 = 4$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Tính tổng các nghiệm nguyên của bất phương trình $-x^2 + 3x + 10 > 0$.',
    '9',
    '$-x^2 + 3x + 10 > 0 \\Leftrightarrow -2 < x < 5$. Các số nguyên là $-1, 0, 1, 2, 3, 4$, tổng bằng $9$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tích tất cả các nghiệm nguyên của bất phương trình $2x^2 - 9x + 4 < 0$ có giá trị bằng bao nhiêu?',
    '6',
    'Nghiệm của $2x^2 - 9x + 4 = 0$ là $\\frac{1}{2}$ và $4$. Các nghiệm nguyên trong $\\left(\\frac{1}{2}; 4\\right)$ là $1, 2, 3$, tích bằng $1 \\cdot 2 \\cdot 3 = 6$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tập xác định của hàm số $y = \\sqrt{16 - x^2}$ chứa bao nhiêu giá trị nguyên của $x$?',
    '9',
    '$16 - x^2 \\ge 0 \\Leftrightarrow -4 \\le x \\le 4$. Số nguyên gồm $4 - (-4) + 1 = 9$ số.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Tìm giá trị nguyên nhỏ nhất của $x$ thỏa mãn bất phương trình $x^2 - 5x - 14 > 0$ và $x > 0$.',
    '8',
    '$x^2 - 5x - 14 > 0 \\Leftrightarrow x < -2$ hoặc $x > 7$. Với $x > 0$ và nguyên thì nhỏ nhất là $x = 8$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Có bao nhiêu giá trị nguyên của tham số $m$ để tam thức $f(x) = x^2 - 2mx + 3m + 4$ luôn dương với mọi $x \\in \\mathbb{R}$?',
    '4',
    'Cần $\\Delta\' = m^2 - 3m - 4 < 0 \\Leftrightarrow -1 < m < 4$. Các số nguyên là $0, 1, 2, 3$ (có $4$ giá trị).', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tìm số lượng các số nguyên $m \\in [-10; 10]$ sao cho bất phương trình $x^2 + 2(m - 1)x + m^2 \\le 0$ vô nghiệm.',
    '10',
    'Bất phương trình vô nghiệm $\\Leftrightarrow x^2 + 2(m - 1)x + m^2 > 0,\\; \\forall x \\Leftrightarrow \\Delta\' = (m-1)^2 - m^2 = -2m + 1 < 0 \\Leftrightarrow m > \\frac{1}{2}$. Trong $[-10; 10]$ có $1, 2, \\dots, 10$ ($10$ số).', 'VAN_DUNG'));

  qs.push(sa(L,
    'Xác định giá trị nguyên lớn nhất của tham số $m$ để phương trình $x^2 - (m + 2)x + 2m + 1 = 0$ vô nghiệm.',
    '3',
    '$\\Delta = (m+2)^2 - 4(2m+1) = m^2 - 4m < 0 \\Leftrightarrow 0 < m < 4$. Số nguyên lớn nhất là $m = 3$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Có bao nhiêu giá trị nguyên dương của $m$ để hàm số $y = \\sqrt{x^2 - 2mx + 16}$ có tập xác định là $\\mathbb{R}$?',
    '4',
    'Cần $x^2 - 2mx + 16 \\ge 0,\\; \\forall x \\Leftrightarrow \\Delta\' = m^2 - 16 \\le 0 \\Leftrightarrow -4 \\le m \\le 4$. Số nguyên dương là $1, 2, 3, 4$ ($4$ số).', 'THONG_HIEU'));

  qs.push(sa(L,
    'Có tất cả bao nhiêu giá trị nguyên của $x$ thỏa mãn bất phương trình $\\frac{x^2 - 6x + 8}{x^2 + 2x + 3} \\le 0$?',
    '3',
    'Mẫu $x^2 + 2x + 3 = (x+1)^2 + 2 > 0$, nên $x^2 - 6x + 8 \\le 0 \\Leftrightarrow 2 \\le x \\le 4$. Có $3$ nghiệm nguyên $2, 3, 4$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tổng của nghiệm nguyên lớn nhất và nghiệm nguyên nhỏ nhất thuộc hệ $\\begin{cases} x^2 - 8x + 12 \\le 0 \\\\ x^2 - 4x - 5 < 0 \\end{cases}$ bằng bao nhiêu?',
    '6',
    'BPT 1 cho $[2; 6]$, BPT 2 cho $(-1; 5)$. Giao lại là $[2; 5)$, nghiệm nguyên nhỏ nhất là $2$, lớn nhất là $4$, tổng bằng $6$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tính tổng các giá trị nguyên của $x$ thỏa mãn $(x - 1)(x^2 - 7x + 10) \\le 0$ và $x \\ge -1$.',
    '14',
    'Bảng xét dấu cho $x \\le 1$ hoặc $2 \\le x \\le 5$. Kết hợp $x \\ge -1$ có $-1, 0, 1, 2, 3, 4, 5$. Tổng là $14$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Một viên bi được thả lăn xuống dốc theo quãng đường $s(t) = t^2 + 3t$ (mét), $t$ tính bằng giây. Kể từ giây thứ bao nhiêu (lấy số nguyên nhỏ nhất) thì viên bi đã đi được ít nhất $40\\text{ m}$?',
    '5',
    '$t^2 + 3t \\ge 40 \\Leftrightarrow t^2 + 3t - 40 \\ge 0 \\Leftrightarrow t \\ge 5$ (do $t \\ge 0$). Vậy từ giây thứ $5$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một quả pháo sáng bắn lên từ mặt đất với độ cao $h(t) = -5t^2 + 25t$ (m). Khoảng thời gian quả pháo ở độ cao không dưới $20\\text{ m}$ dài bao nhiêu giây?',
    '3',
    '$-5t^2 + 25t \\ge 20 \\Leftrightarrow t^2 - 5t + 4 \\le 0 \\Leftrightarrow 1 \\le t \\le 4$. Khoảng thời gian là $4 - 1 = 3$ giây.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tìm giá trị nguyên nhỏ nhất của $m$ sao cho bất phương trình $mx^2 - 2mx + 3 > 0$ nghiệm đúng với mọi $x \\in \\mathbb{R}$.',
    '0',
    'Với $m = 0 \\Rightarrow 3 > 0$ (đúng). Với $m > 0$: $\\Delta\' = m^2 - 3m < 0 \\Leftrightarrow 0 < m < 3$. Vậy $0 \\le m < 3$, số nguyên nhỏ nhất là $0$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Tìm độ dài (bằng hiệu đầu mút) của tập nghiệm bất phương trình $\\frac{x^2 - 4x}{x^2 + 1} < 1$? Khoan, để có đoạn hữu hạn: giải bất phương trình $\\frac{x + 2}{x^2 - 5x + 4} \\ge 0$. Tính số nghiệm nguyên thuộc $[-4; 6]$ của bất phương trình này.',
    '5',
    'Wait: clean question text below!', 'VAN_DUNG'));

  qs[qs.length - 1] = sa(L,
    'Bất phương trình $\\frac{x + 2}{x^2 - 5x + 4} \\ge 0$ có bao nhiêu nghiệm nguyên thuộc đoạn $[-4; 6]$?',
    '6',
    'Các mốc $-2, 1, 4$. Nghiệm là $[-2; 1) \\cup (4; +\\infty)$. Trong $[-4; 6]$ gồm $\\{-2, -1, 0, 5, 6\\}$ — có $5$ nghiệm nguyên! Sửa đáp án là 5.', 'VAN_DUNG');

  qs[qs.length - 1] = sa(L,
    'Xét các số nguyên $x \\in [-4; 6]$ thỏa mãn $\\frac{x + 2}{x^2 - 5x + 4} \\ge 0$. Hiệu giữa giá trị lớn nhất và giá trị nhỏ nhất của $x$ bằng bao nhiêu?',
    '8',
    'Các mốc là $-2, 1, 4$. Tập nghiệm là $[-2; 1) \\cup (4; +\\infty)$. Trong $[-4; 6]$ có các số nguyên $-2, -1, 0, 5, 6$, hiệu $6 - (-2) = 8$.', 'VAN_DUNG');

  qs.push(sa(L,
    'Biết rằng mọi $x \\in \\mathbb{R}$ đều thỏa mãn $x^2 + ax + b \\ge 0$. Khi $a = 6$, giá trị nhỏ nhất có thể của $b$ bằng bao nhiêu?',
    '9',
    '$\\Delta = 36 - 4b \\le 0 \\Leftrightarrow b \\ge 9$. Giá trị nhỏ nhất của $b$ là $9$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một hình chữ nhật có chiều dài hơn chiều rộng $3\\text{ m}$ và diện tích không vượt quá $54\\text{ m}^2$. Chiều rộng tối đa của hình chữ nhật đó là bao nhiêu mét?',
    '6',
    'Gọi chiều rộng là $x > 0$, ta có $x(x + 3) \\le 54 \\Leftrightarrow x^2 + 3x - 54 \\le 0 \\Leftrightarrow (x - 6)(x + 9) \\le 0 \\Rightarrow x \\le 6$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tìm số lượng giá trị nguyên của $m \\in [-5; 5]$ để bất phương trình $x^2 - 2x + m < 0$ có ít nhất một nghiệm thực.',
    '6',
    'Để có nghiệm, cần $\\Delta\' = 1 - m > 0 \\Leftrightarrow m < 1$. Trong $[-5; 5]$ gồm $-5, -4, -3, -2, -1, 0$ (có $6$ giá trị).', 'VAN_DUNG'));

  qs.push(sa(L,
    'Có bao nhiêu giá trị nguyên của tham số $m$ để bất phương trình $x^2 - 2mx + 3m + 10 < 0$ vô nghiệm trên $\\mathbb{R}$?',
    '8',
    'Bất phương trình vô nghiệm $\\Leftrightarrow x^2 - 2mx + 3m + 10 \\ge 0\\; \\forall x \\Leftrightarrow \\Delta\' = m^2 - 3m - 10 \\le 0 \\Leftrightarrow -2 \\le m \\le 5$. Có $5 - (-2) + 1 = 8$ số nguyên.', 'VAN_DUNG'));

  return [...qs, ...lesson17ExtraQuestions()];
}
