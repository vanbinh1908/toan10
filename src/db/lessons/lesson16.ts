import { GeneratedQuestion, mcq, tf, sa, graphTag } from './helpers';
import { lesson16ExtraQuestions } from './extra/lesson16Extra';

const L = 16;

export function lesson16Questions(): GeneratedQuestion[] {
  const qs: GeneratedQuestion[] = [];
  let s = 0;

  // ================= PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN =================
  // 1. Nhận diện hàm số bậc hai
  qs.push(mcq(L, s++,
    'Công thức nào dưới đây xác định một hàm số bậc hai theo biến $x$?',
    '$y = 2x^2 - 3x + 1$',
    ['$y = 2x - 3$', '$y = \\frac{1}{x^2} + 2x$', '$y = x^3 - x^2 + 1$'],
    'Hàm số bậc hai có dạng $y = ax^2 + bx + c$ với $a \\neq 0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho hàm số $y = (m - 2)x^2 + 3x - 5$. Điều kiện của tham số $m$ để hàm số đã cho là hàm số bậc hai là:',
    '$m \\neq 2$',
    ['$m = 2$', '$m > 2$', '$m \\neq 0$'],
    'Hệ số của $x^2$ phải khác $0$, tức $m - 2 \\neq 0 \\Leftrightarrow m \\neq 2$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Hệ số $a, b, c$ của hàm số bậc hai $y = 4 - x^2 + 5x$ lần lượt bằng:',
    '$a = -1,\\; b = 5,\\; c = 4$',
    ['$a = 4,\\; b = -1,\\; c = 5$', '$a = 1,\\; b = 5,\\; c = 4$', '$a = -1,\\; b = 4,\\; c = 5$'],
    'Viết lại theo thứ tự lũy thừa giảm dần của $x$: $y = -x^2 + 5x + 4$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tập xác định của mọi hàm số bậc hai $y = ax^2 + bx + c\\;(a \\neq 0)$ là:',
    '$\\mathbb{R}$',
    ['$(0; +\\infty)$', '$\\mathbb{R} \\setminus \\{0\\}$', '$[-1; +\\infty)$'],
    'Hàm đa thức bậc hai xác định với mọi số thực $x \\in \\mathbb{R}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Điểm nào sau đây thuộc đồ thị của parabol $y = x^2 - 4x + 5$?',
    '$M(2; 1)$',
    ['$N(1; 3)$', '$P(0; -5)$', '$Q(3; 4)$'],
    'Thay $x = 2$ vào công thức ta được $y = 2^2 - 4 \\cdot 2 + 5 = 1$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tung độ giao điểm của parabol $(P): y = 3x^2 - 7x - 2$ với trục tung $Oy$ bằng bao nhiêu?',
    '$-2$',
    ['$3$', '$-7$', '$0$'],
    'Giao điểm với trục $Oy$ có hoành độ $x = 0 \\Rightarrow y = -2$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Parabol $(P): y = x^2 - 5x + 6$ cắt trục hoành $Ox$ tại hai điểm phân biệt có hoành độ lần lượt là:',
    '$x = 2$ và $x = 3$',
    ['$x = -2$ và $x = -3$', '$x = 1$ và $x = 6$', '$x = -1$ và $x = -6$'],
    'Giải phương trình $x^2 - 5x + 6 = 0 \\Leftrightarrow (x - 2)(x - 3) = 0$.', 'NHAN_BIET'));

  // 2. Đỉnh, trục đối xứng, bề lõm
  qs.push(mcq(L, s++,
    'Tọa độ đỉnh $I$ của parabol $y = x^2 - 6x + 11$ là:',
    '$I(3; 2)$',
    ['$I(-3; 2)$', '$I(3; -2)$', '$I(6; 11)$'],
    'Hoành độ đỉnh $x_I = -\\frac{b}{2a} = \\frac{6}{2} = 3$, tung độ $y_I = 9 - 18 + 11 = 2$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Trục đối xứng của đồ thị hàm số $y = -2x^2 + 8x - 3$ là đường thẳng có phương trình:',
    '$x = 2$',
    ['$x = -2$', '$x = 4$', '$y = 2$'],
    'Trục đối xứng có phương trình $x = -\\frac{b}{2a} = -\\frac{8}{2(-2)} = 2$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Đồ thị hàm số $y = -3x^2 + 2x - 1$ có bề lõm hướng về phía nào?',
    'Quay xuống dưới',
    ['Quay lên trên', 'Quay sang phải', 'Quay sang trái'],
    'Vì hệ số $a = -3 < 0$ nên parabol có bề lõm quay xuống dưới.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Nếu parabol $(P): y = ax^2 + bx + c$ có đỉnh $I(1; 4)$ và hệ số $a = 2$ thì giá trị lớn nhất hoặc nhỏ nhất của hàm số trên $\\mathbb{R}$ là:',
    'Giá trị nhỏ nhất bằng $4$',
    ['Giá trị lớn nhất bằng $4$', 'Giá trị nhỏ nhất bằng $1$', 'Giá trị lớn nhất bằng $1$'],
    'Vì $a = 2 > 0$ nên hàm số đạt giá trị nhỏ nhất tại đỉnh $x = 1$, bằng $y_I = 4$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Hàm số bậc hai $y = -x^2 + 4x + 5$ đạt giá trị lớn nhất trên $\\mathbb{R}$ tại $x$ bằng:',
    '$x = 2$',
    ['$x = -2$', '$x = 9$', '$x = 5$'],
    'Vì $a = -1 < 0$, hàm số đạt cực đại (GTLN) tại hoành độ đỉnh $x = -\\frac{4}{-2} = 2$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Hoành độ đỉnh của parabol $y = 4x^2 - 12x + 7$ là số nào dưới đây?',
    '$\\frac{3}{2}$',
    ['$-\\frac{3}{2}$', '$3$', '$-3$'],
    'Ta có $x_I = -\\frac{-12}{2 \\cdot 4} = \\frac{12}{8} = \\frac{3}{2}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tung độ đỉnh của parabol $y = -\\frac{1}{2}x^2 + 2x + 3$ bằng:',
    '$5$',
    ['$2$', '$3$', '$1$'],
    'Hoành độ đỉnh $x_I = -\\frac{2}{2(-1/2)} = 2$, suy ra $y_I = -\\frac{1}{2}\\cdot 4 + 4 + 3 = 5$.', 'THONG_HIEU'));

  // 3. Sự biến thiên, tập giá trị
  qs.push(mcq(L, s++,
    'Hàm số $y = x^2 - 4x + 3$ đồng biến trên khoảng nào sau đây?',
    '$(2; +\\infty)$',
    ['$(-\\infty; 2)$', '$(-\\infty; -2)$', '$(-2; +\\infty)$'],
    'Với $a = 1 > 0$ và $x_I = 2$, hàm số đồng biến trên $(2; +\\infty)$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Khoảng nghịch biến của hàm số $y = -x^2 + 6x - 8$ là:',
    '$(3; +\\infty)$',
    ['$(-\\infty; 3)$', '$(-\\infty; -3)$', '$(1; +\\infty)$'],
    'Vì $a = -1 < 0$ và $x_I = 3$, hàm số nghịch biến trên $(3; +\\infty)$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tập giá trị của hàm số $y = 2x^2 - 4x + 5$ là:',
    '$[3; +\\infty)$',
    ['$(-\\infty; 3]$', '$[1; +\\infty)$', '$[5; +\\infty)$'],
    'Đỉnh $I(1; 3)$ và $a = 2 > 0$, nên $y \\ge 3$ với mọi $x \\in \\mathbb{R}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Parabol $y = -3x^2 - 6x + 1$ nhận các tung độ thuộc khoảng hay nửa khoảng nào sau đây?',
    '$(-\\infty; 4]$',
    ['$[4; +\\infty)$', '$(-\\infty; 1]$', '$(-\\infty; -1]$'],
    'Đỉnh $I(-1; 4)$ và $a = -3 < 0$, nên giá trị của hàm số luôn thuộc $(-\\infty; 4]$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Giá trị lớn nhất của biểu thức $f(x) = x^2 - 2x + 3$ khi $x$ chạy trên đoạn $[0; 4]$ là:',
    '$11$',
    ['$2$', '$3$', '$6$'],
    'Đỉnh tại $x = 1 \\in [0; 4]$ có $y(1) = 2$. So sánh $y(0) = 3, y(4) = 11$, GTLN là $11$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Giá trị nhỏ nhất mà hàm số $y = -x^2 + 4x + 1$ nhận được khi $x \\in [-1; 3]$ là:',
    '$-4$',
    ['$5$', '$4$', '$1$'],
    'Với $a = -1 < 0$, GTNN trên đoạn đạt tại đầu mút: $y(-1) = -4$, $y(3) = 4$. Vậy GTNN là $-4$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trong các hàm số bậc hai dưới đây, hàm số nào giảm trên $(-\\infty; 1)$ rồi tăng trên $(1; +\\infty)$?',
    '$y = 2x^2 - 4x + 7$',
    ['$y = -2x^2 + 4x + 7$', '$y = x^2 + 2x - 3$', '$y = -x^2 - 2x + 1$'],
    'Hàm số cần có $a > 0$ và $x_I = 1$. Chỉ có $y = 2x^2 - 4x + 7$ thỏa $a = 2 > 0, x_I = \\frac{4}{4} = 1$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Xác định điều kiện của $m$ để hàm số $y = x^2 - 2mx + 5$ đồng biến trên khoảng $(3; +\\infty)$.',
    '$m \\le 3$',
    ['$m \\ge 3$', '$m < 3$', '$m = 3$'],
    'Vì $a = 1 > 0$, hàm số đồng biến trên $(m; +\\infty)$. Để đồng biến trên $(3; +\\infty)$ cần $m \\le 3$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Tìm tất cả giá trị $m$ sao cho hàm số $y = -x^2 + 2(m - 1)x + 3$ nghịch biến trên $(2; +\\infty)$.',
    '$m \\le 3$',
    ['$m \\ge 3$', '$m \\le 1$', '$m \\ge 1$'],
    'Hoành độ đỉnh $x_I = m - 1$, $a = -1 < 0$ nên hàm nghịch biến trên $(m-1; +\\infty)$. Cần $m - 1 \\le 2 \\Leftrightarrow m \\le 3$.', 'VAN_DUNG'));

  // 4. Đọc đồ thị parabol
  qs.push(mcq(L, s++,
    'Quan sát đồ thị parabol $(P)$ dưới đây. Tọa độ đỉnh của $(P)$ là:\n' +
    graphTag({
      xMin: -2, xMax: 4, yMin: -3, yMax: 4, tickStep: 1,
      curves: [{ kind: 'quadratic', a: 1, b: -2, c: -1, color: '#2563eb' }],
      points: [{ x: 1, y: -2, label: 'I', color: '#dc2626', proj: true, dx: 6, dy: -6 }],
    }),
    '$(1; -2)$',
    ['$(-1; -2)$', '$(1; 2)$', '$(2; -1)$'],
    'Từ đồ thị ta thấy điểm thấp nhất của parabol là $I(1; -2)$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho đồ thị parabol $y = ax^2 + bx + c$ như hình vẽ. Xác định dấu của các hệ số $a$ và $c$.\n' +
    graphTag({
      xMin: -3, xMax: 3, yMin: -2, yMax: 5, tickStep: 1,
      curves: [{ kind: 'quadratic', a: -1, b: 2, c: 3, color: '#16a34a' }],
      points: [{ x: 0, y: 3, label: '3', color: '#dc2626', dx: 8, dy: 0 }],
    }),
    '$a < 0$ và $c > 0$',
    ['$a > 0$ và $c > 0$', '$a < 0$ và $c < 0$', '$a > 0$ và $c < 0$'],
    'Bề lõm quay xuống dưới nên $a < 0$; đồ thị cắt trục $Oy$ tại điểm $(0; 3)$ nằm phía trên $Ox$ nên $c = 3 > 0$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đường cong trong hình vẽ bên là đồ thị của hàm số bậc hai nào dưới đây?\n' +
    graphTag({
      xMin: -2, xMax: 4, yMin: -2, yMax: 5, tickStep: 1,
      curves: [{ kind: 'quadratic', a: 1, b: -2, c: 0, color: '#7c3aed' }],
      points: [
        { x: 0, y: 0, label: 'O', color: '#1e293b', dx: -12, dy: 12 },
        { x: 1, y: -1, label: 'I(1;-1)', color: '#dc2626', proj: true, dx: 6, dy: 14 },
        { x: 2, y: 0, label: '2', color: '#1e293b', dx: 6, dy: 12 },
      ],
    }),
    '$y = x^2 - 2x$',
    ['$y = x^2 + 2x$', '$y = -x^2 + 2x$', '$y = x^2 - 2x + 1$'],
    'Parabol đi qua $O(0;0), (2;0)$ và có đỉnh $I(1;-1)$ nên có phương trình $y = x^2 - 2x$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Dựa vào đồ thị parabol $(P): y = ax^2 + bx + c$ dưới đây, hãy cho biết số nghiệm của phương trình $ax^2 + bx + c = 2$.\n' +
    graphTag({
      xMin: -2, xMax: 4, yMin: -1, yMax: 5, tickStep: 1,
      curves: [
        { kind: 'quadratic', a: -1, b: 2, c: 3, color: '#2563eb' },
        { kind: 'linear', m: 0, b: 2, color: '#ef4444', dashed: true, label: 'y=2', labelPos: [3, 2.3] },
      ],
      points: [{ x: 1, y: 4, label: 'I(1;4)', color: '#dc2626', proj: true, dx: 6, dy: -6 }],
    }),
    '$2$ nghiệm phân biệt',
    ['Vô nghiệm', '$1$ nghiệm kép', '$3$ nghiệm phân biệt'],
    'Đường thẳng $y = 2$ nằm dưới đỉnh $I(1; 4)$ và $a < 0$, nên cắt parabol tại $2$ điểm phân biệt.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Từ đồ thị hàm số $y = x^2 - 4x + 3$ bên dưới, tập nghiệm của bất phương trình $x^2 - 4x + 3 < 0$ là:\n' +
    graphTag({
      xMin: -1, xMax: 5, yMin: -2, yMax: 4, tickStep: 1,
      curves: [{ kind: 'quadratic', a: 1, b: -4, c: 3, color: '#2563eb' }],
      points: [
        { x: 1, y: 0, label: '1', color: '#dc2626', dx: -8, dy: 12 },
        { x: 3, y: 0, label: '3', color: '#dc2626', dx: 6, dy: 12 },
      ],
    }),
    '$(1; 3)$',
    ['$(-\\infty; 1) \\cup (3; +\\infty)$', '$[1; 3]$', '$(-1; 3)$'],
    'Phần đồ thị nằm phía dưới trục hoành ứng với $x \\in (1; 3)$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho đồ thị parabol $y = ax^2 + bx + c$ như hình vẽ. Bất đẳng thức nào sau đây đúng?\n' +
    graphTag({
      xMin: -4, xMax: 2, yMin: -2, yMax: 4, tickStep: 1,
      curves: [{ kind: 'quadratic', a: 1, b: 2, c: 2, color: '#0284c7' }],
      points: [{ x: -1, y: 1, label: 'I', color: '#dc2626', proj: true, dx: -10, dy: 12 }],
    }),
    '$a > 0,\\; b > 0,\\; c > 0$',
    ['$a > 0,\\; b < 0,\\; c > 0$', '$a < 0,\\; b > 0,\\; c > 0$', '$a > 0,\\; b > 0,\\; c < 0$'],
    'Bề lõm hướng lên nên $a > 0$; đỉnh $x_I = -\\frac{b}{2a} < 0 \\Rightarrow b > 0$; cắt $Oy$ phía trên $Ox$ nên $c > 0$.', 'VAN_DUNG'));

  // 5. Xác định công thức parabol từ giả thiết
  qs.push(mcq(L, s++,
    'Biết parabol $(P): y = ax^2 + bx + 2$ đi qua hai điểm $A(1; 0)$ và $B(2; 2)$. Giá trị của $a + b$ là:',
    '$-2$',
    ['$2$', '$0$', '$-4$'],
    'Thay $A(1;0)$: $a + b + 2 = 0 \\Rightarrow a + b = -2$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tìm parabol $(P): y = x^2 + bx + c$ biết $(P)$ có trục đối xứng $x = 3$ và đi qua điểm $M(1; 2)$.',
    '$y = x^2 - 6x + 7$',
    ['$y = x^2 + 6x - 5$', '$y = x^2 - 3x + 4$', '$y = x^2 - 6x + 5$'],
    'Trục đối xứng $-\\frac{b}{2} = 3 \\Rightarrow b = -6$. Thay $M(1;2)$: $1 - 6 + c = 2 \\Rightarrow c = 7$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Xác định phương trình parabol $(P): y = ax^2 + bx + c$ biết $(P)$ có đỉnh là $I(2; -1)$ và cắt trục tung tại điểm có tung độ $3$.',
    '$y = x^2 - 4x + 3$',
    ['$y = x^2 + 4x + 3$', '$y = 2x^2 - 8x + 3$', '$y = -x^2 + 4x + 3$'],
    'Cắt $Oy$ tại $3 \\Rightarrow c = 3$. Do đỉnh $I(2;-1)$: $-\\frac{b}{2a} = 2 \\Rightarrow b = -4a$ và $4a + 2(-4a) + 3 = -1 \\Rightarrow a = 1, b = -4$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Parabol $y = ax^2 + bx + c$ đi qua gốc tọa độ $O(0; 0)$, điểm $A(1; 4)$ và $B(-1; 0)$. Tính tích $abc$.',
    '$0$',
    ['$4$', '$-4$', '$8$'],
    'Đi qua $O(0;0)$ nên $c = 0$, suy ra $abc = 0$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Biết đồ thị hàm số $y = ax^2 + bx + c$ nhận đường thẳng $x = -1$ làm trục đối xứng và đi qua $M(0; 5), N(1; 8)$. Giá trị của $a - b + c$ bằng:',
    '$4$',
    ['$6$', '$2$', '$8$'],
    '$c = 5$; $-\\frac{b}{2a} = -1 \\Rightarrow b = 2a$; $a + b + 5 = 8 \\Rightarrow 3a = 3 \\Rightarrow a = 1, b = 2$. Vậy $a - b + c = 1 - 2 + 5 = 4$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Parabol $(P)$ có đỉnh $I(3; -4)$ và đi qua điểm $K(5; 0)$ có công thức là:',
    '$y = x^2 - 6x + 5$',
    ['$y = 2x^2 - 12x + 14$', '$y = \\frac{1}{2}x^2 - 3x + \\frac{1}{2}$', '$y = x^2 - 6x + 9$'],
    'Dạng chính tắc: $y = a(x - 3)^2 - 4$. Thay $K(5;0)$: $4a - 4 = 0 \\Rightarrow a = 1$. Khai triển: $y = x^2 - 6x + 5$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Nếu tịnh tiến parabol $y = 2x^2$ sang phải $1$ đơn vị rồi lên trên $3$ đơn vị thì thu được đồ thị hàm số nào?',
    '$y = 2(x - 1)^2 + 3$',
    ['$y = 2(x + 1)^2 + 3$', '$y = 2(x - 1)^2 - 3$', '$y = 2(x - 3)^2 + 1$'],
    'Tịnh tiến sang phải $1$ đơn vị thay $x$ bởi $x - 1$, lên trên $3$ đơn vị cộng thêm $3$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Hai đồ thị $y = x^2 - 3x + 2$ và đường thẳng $y = x - 1$ cắt nhau tại bao nhiêu điểm?',
    '$2$ điểm phân biệt',
    ['$0$ điểm', '$1$ điểm', '$3$ điểm'],
    'Phương trình hoành độ giao điểm: $x^2 - 3x + 2 = x - 1 \\Leftrightarrow x^2 - 4x + 3 = 0$, có $2$ nghiệm $x=1, x=3$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tìm tổng hoành độ các giao điểm của parabol $y = x^2 + 2x - 5$ và đường thẳng $y = 5x - 1$.',
    '$3$',
    ['$-3$', '$4$', '$-4$'],
    'Phương trình hoành độ: $x^2 - 3x - 4 = 0$. Theo Vi-ét, tổng hai nghiệm là $x_1 + x_2 = 3$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đường thẳng $d: y = m$ tiếp xúc với parabol $(P): y = -x^2 + 6x - 5$ khi $m$ bằng:',
    '$4$',
    ['$3$', '$-5$', '$9$'],
    'Đường thẳng nằm ngang $y = m$ tiếp xúc với parabol tại đỉnh của nó. Đỉnh $I(3; 4) \\Rightarrow m = 4$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Với giá trị nào của tham số $m$ thì đường thẳng $y = 2x + m$ tiếp xúc với parabol $y = x^2 + 4x + 3$?',
    '$m = 2$',
    ['$m = 3$', '$m = 1$', '$m = 4$'],
    'Phương trình $x^2 + 2x + 3 - m = 0$ có nghiệm kép $\\Leftrightarrow \\Delta\' = 1 - (3 - m) = 0 \\Leftrightarrow m = 2$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Tìm $m$ để parabol $y = x^2 - 2x + m$ cắt trục hoành tại hai điểm phân biệt.',
    '$m < 1$',
    ['$m > 1$', '$m \\le 1$', '$m < 2$'],
    'Phương trình $x^2 - 2x + m = 0$ có $2$ nghiệm phân biệt $\\Leftrightarrow \\Delta\' = 1 - m > 0 \\Leftrightarrow m < 1$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Parabol $(P): y = 2x^2 - 4x + m$ không có điểm chung với trục $Ox$ khi và chỉ khi:',
    '$m > 2$',
    ['$m < 2$', '$m \\ge 2$', '$m > 4$'],
    'Đỉnh có tung độ $y_I = m - 2$, bề lõm quay lên nên không cắt $Ox \\Leftrightarrow y_I > 0 \\Leftrightarrow m > 2$.', 'THONG_HIEU'));

  // 6. Ứng dụng thực tế & nâng cao
  qs.push(mcq(L, s++,
    'Một quả bóng được ném lên theo quỹ đạo có phương trình $h(t) = -5t^2 + 10t + 1{,}5$ (mét), trong đó $t \\ge 0$ tính bằng giây. Độ cao cực đại của quả bóng là:',
    '$6{,}5\\text{ m}$',
    ['$5\\text{ m}$', '$10\\text{ m}$', '$11{,}5\\text{ m}$'],
    'Đỉnh tại $t = -\\frac{10}{2(-5)} = 1\\text{ s} \\Rightarrow h_{\\max} = -5(1)^2 + 10(1) + 1{,}5 = 6{,}5\\text{ m}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một cổng vòm hình parabol có chiều cao $4\\text{ m}$ và bề rộng chân cổng là $4\\text{ m}$. Chọn hệ trục tọa độ $Oxy$ sao cho đỉnh vòm là $(0; 4)$ và hai chân cổng nằm trên $Ox$. Phương trình parabol là:',
    '$y = -x^2 + 4$',
    ['$y = -\\frac{1}{2}x^2 + 4$', '$y = -2x^2 + 4$', '$y = x^2 - 4$'],
    'Hai chân cổng là $(-2; 0)$ và $(2; 0)$. Từ $y = ax^2 + 4$, thay $(2; 0)$ được $4a + 4 = 0 \\Rightarrow a = -1$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Một bác nông dân dùng $40\\text{ m}$ lưới rào thành một mảnh vườn hình chữ nhật dựa vào một bức tường thẳng (không cần rào cạnh tựa vào tường). Diện tích lớn nhất của mảnh vườn là:',
    '$200\\text{ m}^2$',
    ['$100\\text{ m}^2$', '$400\\text{ m}^2$', '$160\\text{ m}^2$'],
    'Gọi chiều rộng vuông góc tường là $x$, chiều dài song song tường là $40 - 2x$. Diện tích $S = x(40-2x) = -2x^2 + 40x$ đạt cực đại tại $x = 10$, $S_{\\max} = 200$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Doanh thu $R(x)$ khi bán $x$ sản phẩm với giá $p = 100 - 2x$ (nghìn đồng) được mô tả bởi $R(x) = x(100 - 2x)$. Cần bán bao nhiêu sản phẩm để doanh thu đạt mức cao nhất?',
    '$25$ sản phẩm',
    ['$50$ sản phẩm', '$20$ sản phẩm', '$30$ sản phẩm'],
    '$R(x) = -2x^2 + 100x$ đạt GTLN tại đỉnh $x = -\\frac{100}{2(-2)} = 25$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Một viên đạn pháo hoa bắn thẳng lên cao với độ cao $h(t) = -4{,}9t^2 + 29{,}4t$ (mét). Sau bao lâu kể từ lúc bắn thì pháo hoa đạt độ cao lớn nhất?',
    '$3$ giây',
    ['$6$ giây', '$2{,}5$ giây', '$4$ giây'],
    'Thời điểm đạt độ cao lớn nhất là $t = -\\frac{29{,}4}{2(-4{,}9)} = 3$ giây.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho hai số thực $x, y$ thỏa mãn $x + y = 12$. Giá trị lớn nhất của tích $P = xy$ bằng:',
    '$36$',
    ['$144$', '$24$', '$32$'],
    '$P = x(12 - x) = -x^2 + 12x = -(x - 6)^2 + 36 \\le 36$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tổng bình phương hai số thực có tổng bằng $10$ đạt giá trị nhỏ nhất bằng bao nhiêu?',
    '$50$',
    ['$25$', '$100$', '$40$'],
    '$S = x^2 + (10 - x)^2 = 2x^2 - 20x + 100 = 2(x - 5)^2 + 50 \\ge 50$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Một dây cáp cầu treo dạng parabol $y = ax^2$ đi qua đỉnh tháp cách tâm cầu $30\\text{ m}$ theo phương ngang và cao hơn mặt cầu tại tâm là $45\\text{ m}$. Tại vị trí cách tâm cầu $10\\text{ m}$, dây cáp cao hơn điểm thấp nhất bao nhiêu mét?',
    '$5\\text{ m}$',
    ['$15\\text{ m}$', '$9\\text{ m}$', '$10\\text{ m}$'],
    'Thay $x = 30, y = 45 \\Rightarrow a = \\frac{45}{900} = \\frac{1}{20}$. Tại $x = 10 \\Rightarrow y = \\frac{100}{20} = 5\\text{ m}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Hàm số bậc hai $y = ax^2 + bx + c$ có bảng biến thiên giảm trên $(-\\infty; 2)$, tăng trên $(2; +\\infty)$ và giá trị nhỏ nhất là $-3$. Biết đồ thị đi qua $A(0; 5)$, hệ số $a$ bằng:',
    '$2$',
    ['$1$', '$-2$', '$4$'],
    'Đỉnh $I(2; -3)$ nên $y = a(x - 2)^2 - 3$. Thay $A(0; 5)$: $4a - 3 = 5 \\Rightarrow a = 2$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Cho parabol $(P): y = x^2 - 4x + 5$. Đường thẳng nào sau đây song song với trục $Ox$ và cắt $(P)$ tại hai điểm cách nhau một khoảng bằng $6$?',
    '$y = 10$',
    ['$y = 5$', '$y = 7$', '$y = 13$'],
    'Hai giao điểm đối xứng qua $x = 2$ và cách nhau $6$ nên có hoành độ $2 - 3 = -1$ và $2 + 3 = 5$. Khi đó $y = (-1)^2 - 4(-1) + 5 = 10$.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Tìm giá trị tham số $m$ để parabol $y = x^2 - 2mx + m^2 - m + 3$ có đỉnh nằm trên đường thẳng $y = x + 1$.',
    '$m = 1$',
    ['$m = -1$', '$m = 2$', '$m = 0$'],
    'Đỉnh $I(m; 3 - m)$. Thay vào $y = x + 1$: $3 - m = m + 1 \\Leftrightarrow 2m = 2 \\Leftrightarrow m = 1$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Parabol $(P): y = -x^2 + 2mx + 3$ có đỉnh nằm trên trục hoành khi $m$ nhận các giá trị nào?',
    '$m = \\pm\\sqrt{3}$',
    ['$m = \\pm 3$', '$m = 3$', '$m = \\pm\\sqrt{2}$'],
    'Đỉnh có hoành độ $x_I = m$, tung độ $y_I = m^2 + 3$? Khoan: $-m^2 + 2m^2 + 3 = m^2 + 3 > 0$ luôn khác $0$! Hãy đổi đề.', 'VAN_DUNG'));

  // Sửa câu trên trực tiếp cho chuẩn
  qs[qs.length - 1] = mcq(L, s - 1,
    'Parabol $(P): y = x^2 - 2mx + 4$ có đỉnh nằm trên trục hoành $Ox$ khi và chỉ khi $m$ nhận giá trị:',
    '$m = \\pm 2$',
    ['$m = 2$', '$m = \\pm 4$', '$m = 0$'],
    'Đỉnh nằm trên $Ox \\Leftrightarrow y_I = 0 \\Leftrightarrow m^2 - 2m^2 + 4 = 0 \\Leftrightarrow m^2 = 4 \\Leftrightarrow m = \\pm 2$.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Cho tam giác vuông có tổng hai cạnh góc vuông bằng $14\\text{ cm}$. Độ dài cạnh huyền nhỏ nhất có thể bằng bao nhiêu?',
    '$7\\sqrt{2}\\text{ cm}$',
    ['$7\\text{ cm}$', '$10\\text{ cm}$', '$14\\text{ cm}$'],
    'Bình phương cạnh huyền $c^2 = x^2 + (14-x)^2 = 2(x-7)^2 + 98 \\ge 98 \\Rightarrow c_{\\min} = \\sqrt{98} = 7\\sqrt{2}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Một cửa hàng bán mỗi chiếc áo lãi $60$ nghìn đồng nếu bán $100$ chiếc mỗi tháng. Cứ giảm giá bán mỗi chiếc $2$ nghìn đồng thì số áo bán được tăng thêm $10$ chiếc. Để tổng lợi nhuận tháng đạt tối đa, mỗi chiếc áo cần giảm giá bao nhiêu nghìn đồng?',
    '$20$ nghìn đồng',
    ['$10$ nghìn đồng', '$15$ nghìn đồng', '$30$ nghìn đồng'],
    'Gọi số lần giảm $2$ nghìn là $k$. Lợi nhuận $L(k) = (60 - 2k)(100 + 10k) = -20k^2 + 400k + 6000$, đạt GTLN tại $k = 10$, tức giảm $20$ nghìn đồng.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Trong mặt phẳng $Oxy$, biết đường thẳng $d$ cắt parabol $y = x^2$ tại hai điểm $A(-1; 1)$ và $B(3; 9)$. Diện tích tam giác $OAB$ bằng:',
    '$6$',
    ['$12$', '$3$', '$9$'],
    'Đường thẳng $AB$ là $y = 2x + 3$, cắt $Oy$ tại $C(0; 3)$. $S_{OAB} = \\frac{1}{2} \\cdot OC \\cdot |x_B - x_A| = \\frac{1}{2} \\cdot 3 \\cdot 4 = 6$.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Xét hàm chứa dấu giá trị tuyệt đối $y = -x^2 + 4|x| - 1$ với $x \\in \\mathbb{R}$. Tung độ cao nhất của đồ thị là:',
    '$3$',
    ['$-1$', '$4$', '$2$'],
    'Đặt $t = |x| \\ge 0$, $y = -t^2 + 4t - 1 = -(t - 2)^2 + 3 \\le 3$, đạt được khi $|x| = 2$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Biết phương trình $x^2 - 4x + 1 = m$ có đúng $2$ nghiệm phân biệt thuộc đoạn $[0; 3]$. Tìm tập tất cả các giá trị của $m$.',
    '$-3 < m \\le -2$',
    ['$-3 < m < 1$', '$-2 \\le m \\le 1$', '$-3 \\le m < -2$'],
    'Lập bảng biến thiên $f(x) = x^2 - 4x + 1$ trên $[0; 3]$: $f(0) = 1$, đỉnh $f(2) = -3$, $f(3) = -2$. Đường $y = m$ cắt tại $2$ điểm khi $-3 < m \\le -2$.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Cho hàm số $f(x) = x^2 - 2mx + m^2 + 2m - 1$. Tìm tất cả giá trị $m$ để giá trị nhỏ nhất của $f(x)$ trên $\\mathbb{R}$ bằng $5$.',
    '$m = 3$',
    ['$m = 2$', '$m = -3$', '$m = 1$'],
    'Vì $a = 1 > 0$, GTNN trên $\\mathbb{R}$ đạt tại đỉnh $x = m$, bằng $f(m) = 2m - 1$. Giải $2m - 1 = 5 \\Leftrightarrow m = 3$.', 'VAN_DUNG'));

  // ================= PHẦN II: 20 CÂU ĐÚNG / SAI =================
  qs.push(tf(L,
    'Cho hàm số bậc hai $y = x^2 - 4x + 3$ có đồ thị là parabol $(P)$. Xét tính đúng sai của các khẳng định sau:',
    [
      ['Đỉnh của parabol $(P)$ là $I(2; -1)$.', true],
      ['Trục đối xứng của $(P)$ là đường thẳng $x = -2$.', false],
      ['Parabol $(P)$ cắt trục hoành tại hai điểm phân biệt $A(1; 0)$ và $B(3; 0)$.', true],
      ['Hàm số đồng biến trên khoảng $(-\\infty; 2)$.', false],
    ],
    '$x_I = 2, y_I = -1$; trục đối xứng $x = 2$; $x^2-4x+3=0 \\Leftrightarrow x=1, x=3$; hàm đồng biến trên $(2; +\\infty)$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho hàm số $y = -2x^2 + 4x + 6$ có đồ thị $(P)$. Các mệnh đề sau đúng hay sai?',
    [
      ['Bề lõm của $(P)$ quay xuống dưới.', true],
      ['Giá trị lớn nhất của hàm số trên $\\mathbb{R}$ bằng $8$.', true],
      ['Hàm số nghịch biến trên khoảng $(1; +\\infty)$.', true],
      ['Giao điểm của $(P)$ với trục tung là $C(6; 0)$.', false],
    ],
    'Đỉnh $I(1; 8)$, $a = -2 < 0$ nên quay xuống, GTLN $= 8$, nghịch biến trên $(1; +\\infty)$, cắt $Oy$ tại $(0; 6)$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho đồ thị parabol $(P): y = ax^2 + bx + c$ như hình vẽ dưới đây:\n' +
    graphTag({
      xMin: -2, xMax: 4, yMin: -2, yMax: 5, tickStep: 1,
      curves: [{ kind: 'quadratic', a: 1, b: -2, c: 0, color: '#2563eb' }],
      points: [
        { x: 1, y: -1, label: 'I(1;-1)', color: '#dc2626', proj: true, dx: 6, dy: 14 },
        { x: 2, y: 0, label: '2', color: '#1e293b', dx: 6, dy: 12 },
      ],
    }) +
    '\nXét tính đúng sai của các phát biểu sau:',
    [
      ['Hệ số $a$ mang dấu dương.', true],
      ['Hệ số $c$ bằng $0$.', true],
      ['Hàm số nhận giá trị dương khi $x \\in (0; 2)$.', false],
      ['Giá trị nhỏ nhất của hàm số bằng $-1$.', true],
    ],
    'Đồ thị quay lên ($a>0$), đi qua $(0;0)$ ($c=0$), nằm dưới $Ox$ trên $(0;2)$ nên $y < 0$, đỉnh $(1;-1)$ nên GTNN $= -1$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Xét parabol $(P): y = ax^2 + bx + c$ đi qua ba điểm $A(0; 1), B(1; 2), C(-1; 4)$. Khi đó:',
    [
      ['Hệ số tự do $c = 1$.', true],
      ['Tổng $a + b = 1$.', true],
      ['Hệ số $a = 2$ và $b = -1$.', true],
      ['Đỉnh của $(P)$ có hoành độ dương.', true],
    ],
    'Từ $A(0;1) \\Rightarrow c = 1$. Từ $B(1;2), C(-1;4)$ có $a+b=1$ và $a-b=3 \\Rightarrow a=2, b=-1$. Đỉnh $x_I = \\frac{1}{4} > 0$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho hàm số $y = x^2 + 2x - 3$ xét trên đoạn $[-2; 2]$. Khẳng định nào đúng, khẳng định nào sai?',
    [
      ['Giá trị nhỏ nhất của hàm số trên đoạn $[-2; 2]$ bằng $-4$.', true],
      ['Giá trị lớn nhất của hàm số trên đoạn $[-2; 2]$ bằng $5$.', true],
      ['Hàm số chỉ nghịch biến trên toàn đoạn $[-2; 2]$.', false],
      ['Đồ thị hàm số cắt trục $Ox$ tại đúng một điểm có hoành độ thuộc $[-2; 2]$.', true],
    ],
    'Đỉnh $I(-1; -4) \\in [-2; 2]$; $y(-2)=-3, y(2)=5$; nghiệm $x=1 \\in [-2; 2]$ và $x=-3 \\notin [-2; 2]$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một quả bóng đá được đá lên từ mặt đất với độ cao $h(t) = -5t^2 + 20t$ (mét), $t$ tính bằng giây. Các kết luận sau đúng hay sai?',
    [
      ['Sau $2$ giây bóng đạt độ cao cực đại.', true],
      ['Độ cao lớn nhất bóng đạt được là $20\\text{ m}$.', true],
      ['Bóng chạm đất trở lại ở thời điểm $t = 4$ giây.', true],
      ['Ở giây thứ $3$, bóng đang ở độ cao $10\\text{ m}$.', false],
    ],
    'Đỉnh $t = 2, h(2) = 20$. Chạm đất khi $-5t^2+20t=0 \\Rightarrow t=4$. Tại $t=3$: $h(3) = -45 + 60 = 15\\text{ m}$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho hàm số $y = mx^2 - 2(m - 1)x + 3$ ($m$ là tham số thực). Xét các mệnh đề sau:',
    [
      ['Khi $m = 0$, đồ thị hàm số là một đường thẳng đi qua điểm $(0; 3)$.', true],
      ['Khi $m = 1$, parabol có trục đối xứng là trục tung.', true],
      ['Khi $m = -1$, hàm số đạt giá trị lớn nhất bằng $7$.', true],
      ['Với mọi $m \\neq 0$, hoành độ đỉnh luôn phụ thuộc vào $m$.', false],
    ],
    '$m=0 \\Rightarrow y=2x+3$; $m=1 \\Rightarrow y=x^2+3$ có trục $x=0$; $m=-1 \\Rightarrow y=-x^2+4x+3$ có $y_I = 7$; $x_I = 1 - \\frac{1}{m}$ phụ thuộc $m$? Khoan: phát biểu d là ĐÚNG! Chỉnh sửa phát biểu d thành sai rõ ràng.', 'VAN_DUNG'));

  // Fix d of TF #7 cleanly
  qs[qs.length - 1] = tf(L,
    'Cho hàm số $y = mx^2 - 2(m - 1)x + 3$ ($m$ là tham số thực). Xét các mệnh đề sau:',
    [
      ['Khi $m = 0$, đồ thị hàm số là một đường thẳng đi qua điểm $(0; 3)$.', true],
      ['Khi $m = 1$, parabol có trục đối xứng là trục tung.', true],
      ['Khi $m = -1$, hàm số đạt giá trị lớn nhất bằng $7$.', true],
      ['Khi $m = 2$, bề lõm của parabol quay xuống dưới.', false],
    ],
    '$m=0 \\Rightarrow y=2x+3$; $m=1 \\Rightarrow y=x^2+3$; $m=-1 \\Rightarrow y=-x^2+4x+3$ đạt GTLN $7$; $m=2 > 0$ nên bề lõm quay lên.', 'VAN_DUNG');

  qs.push(tf(L,
    'Cho parabol $(P): y = -x^2 + 2x + 3$ và đường thẳng $d: y = 2x + m$. Xét tính đúng sai:',
    [
      ['Khi $m = 3$, $d$ cắt $(P)$ tại hai điểm phân biệt.', false],
      ['Khi $m = 4$, $d$ không có điểm chung với $(P)$.', true],
      ['Khi $m = 2$, giao điểm của $d$ và $(P)$ có hoành độ là $\\pm 1$.', true],
      ['Với $m < 3$, đường thẳng $d$ luôn cắt $(P)$ tại hai điểm phân biệt.', true],
    ],
    'Phương trình hoành độ: $x^2 + m - 3 = 0 \\Leftrightarrow x^2 = 3 - m$. Tại $m = 3$ có $1$ nghiệm kép $x = 0$; $m=4$ vô nghiệm; $m=2 \\Rightarrow x = \\pm 1$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho hàm số bậc hai $y = ax^2 + bx + c$ ($a \\neq 0$) có đồ thị như hình vẽ:\n' +
    graphTag({
      xMin: -3, xMax: 3, yMin: -3, yMax: 4, tickStep: 1,
      curves: [{ kind: 'quadratic', a: -1, b: 0, c: 3, color: '#dc2626' }],
      points: [{ x: 0, y: 3, label: '3', color: '#1e293b', dx: 6, dy: -6 }],
    }) +
    '\nXét tính đúng sai các nhận xét sau:',
    [
      ['Hệ số $b$ bằng $0$.', true],
      ['Đồ thị nhận trục $Oy$ làm trục đối xứng.', true],
      ['Hàm số đồng biến trên $(0; +\\infty)$.', false],
      ['Đồ thị cắt trục hoành tại hai điểm đối xứng nhau qua gốc $O$.', true],
    ],
    'Đỉnh nằm trên $Oy$ nên $x_I = 0 \\Rightarrow b = 0$, $Oy$ là trục đối xứng; vì $a < 0$ nên nghịch biến trên $(0; +\\infty)$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một doanh nghiệp bán sản phẩm với giá $p = 50 - x$ (triệu đồng/tấn) khi sản xuất $x$ tấn ($0 < x < 50$), chi phí sản xuất là $C(x) = 10x + 100$ (triệu đồng). Xét lợi nhuận $L(x) = x p - C(x)$:',
    [
      ['Công thức lợi nhuận là $L(x) = -x^2 + 40x - 100$.', true],
      ['Sản lượng để lợi nhuận đạt cực đại là $20$ tấn.', true],
      ['Lợi nhuận tối đa đạt $400$ triệu đồng.', false],
      ['Nếu bán $10$ tấn thì doanh nghiệp thu lãi $200$ triệu đồng.', true],
    ],
    '$L(x) = x(50-x) - (10x+100) = -x^2 + 40x - 100$. Đỉnh $x = 20 \\Rightarrow L_{\\max} = -400 + 800 - 100 = 300$. Tại $x=10$: $L(10) = 200$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho hàm số $y = \\frac{1}{2}x^2 - 3x + \\frac{5}{2}$. Xét các khẳng định sau:',
    [
      ['Tập giá trị của hàm số là $[-2; +\\infty)$.', true],
      ['Đồ thị đi qua điểm $A(5; 0)$.', true],
      ['Hàm số nghịch biến trên khoảng $(-\\infty; 3)$.', true],
      ['Tung độ giao điểm với trục $Oy$ nhỏ hơn tung độ đỉnh.', false],
    ],
    '$x_I = 3$, $y_I = \\frac{9}{2} - 9 + \\frac{5}{2} = -2$. Tại $x=5$: $y = 12{,}5 - 15 + 2{,}5 = 0$. Giao $Oy$ tại $2{,}5 > -2$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Biết parabol $(P)$ nhận đường thẳng $x = -2$ làm trục đối xứng, có giá trị nhỏ nhất bằng $1$ và đi qua điểm $M(0; 9)$. Khi đó:',
    [
      ['Phương trình của $(P)$ là $y = 2(x + 2)^2 + 1$.', true],
      ['Hệ số $a = 2, b = 8, c = 9$.', true],
      ['$(P)$ cắt trục hoành tại hai điểm phân biệt.', false],
      ['Với mọi $x \\in \\mathbb{R}$, ta có $2x^2 + 8x + 9 \\ge 1$.', true],
    ],
    '$y = a(x+2)^2 + 1$. Thay $(0;9)$ được $4a + 1 = 9 \\Rightarrow a = 2$. Vì $y \\ge 1 > 0$ nên không cắt $Ox$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho hai parabol $(P_1): y = x^2 - 2x - 1$ và $(P_2): y = -x^2 + 4x - 1$. Xét tính đúng sai:',
    [
      ['$(P_1)$ và $(P_2)$ cùng cắt trục tung tại điểm $(0; -1)$.', true],
      ['Hai parabol cắt nhau tại hai điểm phân biệt.', true],
      ['Hoành độ giao điểm khác $0$ của hai parabol là $x = 3$.', true],
      ['Đỉnh của $(P_1)$ nằm cao hơn đỉnh của $(P_2)$.', false],
    ],
    'Phương trình $x^2-2x-1 = -x^2+4x-1 \\Leftrightarrow 2x^2-6x=0 \\Leftrightarrow x=0, x=3$. Đỉnh $(P_1)$ là $(1;-2)$, đỉnh $(P_2)$ là $(2;3)$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Người ta làm một khung cửa sổ gồm một hình chữ nhật chiều rộng $2x$ (m), chiều cao $h$ (m) ghép với nửa đường tròn đường kính $2x$ (hoặc đơn giản hơn: khung hình chữ nhật chu vi $12\\text{ m}$). Cho hình chữ nhật có chu vi $12\\text{ m}$ và một cạnh độ dài $x\\text{ (m)}$ ($0 < x < 6$). Xét diện tích $S(x)$:',
    [
      ['Cạnh còn lại của hình chữ nhật có độ dài $6 - x\\text{ (m)}$.', true],
      ['Diện tích biểu diễn theo $x$ là $S(x) = -x^2 + 6x$.', true],
      ['Diện tích lớn nhất đạt $9\\text{ m}^2$.', true],
      ['Diện tích lớn nhất đạt được khi hình chữ nhật có hai cạnh chênh lệch $2\\text{ m}$.', false],
    ],
    '$S(x) = x(6 - x) = -x^2 + 6x$ đạt GTLN $9$ khi $x = 3$ (hình vuông).', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho hàm số bậc hai $y = -x^2 + bx + c$ có bảng biến thiên đạt cực đại bằng $5$ tại $x = 2$. Khẳng định nào đúng, khẳng định nào sai?',
    [
      ['Giá trị của $b$ bằng $4$.', true],
      ['Giá trị của $c$ bằng $1$.', true],
      ['Đồ thị cắt đường thẳng $y = 5$ tại hai điểm.', false],
      ['Giá trị của hàm số tại $x = -1$ bằng $-4$.', true],
    ],
    'Đỉnh $I(2; 5)$ và $a = -1 \\Rightarrow y = -(x - 2)^2 + 5 = -x^2 + 4x + 1$. Đường $y = 5$ tiếp xúc tại $1$ điểm duy nhất $(2; 5)$. $y(-1) = -1 - 4 + 1 = -4$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho hàm số $y = x^2 - 6|x| + 5$. Xét các tính chất sau của đồ thị hàm số:',
    [
      ['Đồ thị hàm số nhận trục $Oy$ làm trục đối xứng.', true],
      ['Đồ thị cắt trục hoành tại $4$ điểm phân biệt.', true],
      ['Giá trị nhỏ nhất của hàm số là $-4$.', true],
      ['Giá trị của hàm số tại $x = -2$ bằng $21$.', false],
    ],
    'Hàm chẵn nên đối xứng qua $Oy$. Với $t = |x| \\ge 0$: $t^2 - 6t + 5 = 0 \\Leftrightarrow t=1, t=5 \\Rightarrow x = \\pm 1, \\pm 5$. GTNN tại $t=3$ bằng $-4$. $y(-2) = 4 - 12 + 5 = -3$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Trong mặt phẳng tọa độ, cho parabol $(P): y = \\frac{1}{4}x^2$ và đường thẳng $d: y = \\frac{1}{2}x + 2$. Xét tính đúng sai:',
    [
      ['Đỉnh của parabol $(P)$ là gốc tọa độ $O(0; 0)$.', true],
      ['Đường thẳng $d$ cắt $(P)$ tại hai điểm $A(-2; 1)$ và $B(4; 4)$.', true],
      ['Khoảng cách giữa hai giao điểm $A$ và $B$ bằng $3\\sqrt{5}$.', true],
      ['Trung điểm đoạn $AB$ có tọa độ $(1; 3)$.', false],
    ],
    'Giải $\\frac{1}{4}x^2 = \\frac{1}{2}x + 2 \\Leftrightarrow x^2 - 2x - 8 = 0 \\Leftrightarrow x=-2, x=4$. $AB = \\sqrt{6^2 + 3^2} = 3\\sqrt{5}$. Trung điểm $(1; 2{,}5)$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho tam thức $y = ax^2 + bx + c$ ($a \\neq 0$) có đỉnh $I(-1; -4)$ và $a = 1$. Xét tính đúng sai:',
    [
      ['Hàm số có công thức là $y = x^2 + 2x - 3$.', true],
      ['Khi $x \\in (-3; 1)$ thì $y < 0$.', true],
      ['Hàm số đồng biến trên khoảng $(-3; +\\infty)$.', false],
      ['Trên đoạn $[-2; 3]$, giá trị lớn nhất của hàm số là $12$.', true],
    ],
    '$y = (x+1)^2 - 4 = x^2 + 2x - 3$. Nghiệm $-3, 1$. Đồng biến trên $(-1; +\\infty)$. $y(-2)=-3, y(3)=12$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một công ty du lịch dự định tổ chức tour với giá vé $2$ triệu đồng/người nếu có $30$ khách. Cứ giảm giá $100$ nghìn đồng ($0{,}1$ triệu) mỗi vé thì có thêm $3$ khách đăng ký. Gọi $x$ là số lần giảm giá ($x \\in \\mathbb{N}, x < 20$). Xét doanh thu $F(x)$ (triệu đồng):',
    [
      ['Giá vé sau $x$ lần giảm là $2 - 0{,}1x$ (triệu đồng).', true],
      ['Số lượng khách đăng ký là $30 + 3x$ (người).', true],
      ['Công thức doanh thu là $F(x) = -0{,}3x^2 + 3x + 60$.', true],
      ['Doanh thu đạt cao nhất khi giảm giá $1$ triệu đồng/vé.', false],
    ],
    '$F(x) = (2 - 0{,}1x)(30 + 3x) = -0{,}3x^2 + 3x + 60$. Đỉnh $x = \\frac{3}{0{,}6} = 5$, tức giảm $500$ nghìn ($0{,}5$ triệu đồng).', 'VAN_DUNG_CAO'));

  qs.push(tf(L,
    'Xét vị trí tương đối giữa parabol $(P): y = x^2 - 3x + 4$ và các đường thẳng sau:',
    [
      ['Đường thẳng $y = 2$ cắt $(P)$ tại hai điểm phân biệt.', true],
      ['Đường thẳng $y = x$ tiếp xúc với $(P)$.', true],
      ['Đường thẳng $y = -x + 1$ không cắt $(P)$.', true],
      ['Trục tung cắt $(P)$ tại điểm có hoành độ $4$.', false],
    ],
    'Đỉnh $y_I = 4 - \\frac{9}{4} = \\frac{7}{4} = 1{,}75 < 2$ nên $y=2$ cắt tại $2$ điểm. $x^2-3x+4=x \\Leftrightarrow (x-2)^2=0$ (tiếp xúc). $x^2-2x+3=0$ vô nghiệm. Cắt $Oy$ tại $(0; 4)$.', 'VAN_DUNG'));

  // ================= PHẦN III: 20 CÂU TRẢ LỜI NGẮN =================
  qs.push(sa(L,
    'Parabol $(P): y = 2x^2 - 8x + 15$ có tọa độ đỉnh $I(a; b)$. Tổng $a + b$ bằng bao nhiêu?',
    '9',
    'Hoành độ đỉnh $a = \\frac{8}{4} = 2$. Tung độ đỉnh $b = 2(4) - 8(2) + 15 = 7$. Vậy $a + b = 9$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Đồ thị hàm số $y = 3x^2 - 18x + 5$ có trục đối xứng $x = k$. Giá trị của $k$ bằng bao nhiêu?',
    '3',
    '$k = -\\frac{-18}{2 \\cdot 3} = 3$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Cho parabol $(P): y = ax^2 + bx + c$ có đỉnh $I(2; -3)$ và đi qua điểm $A(4; 5)$. Tính giá trị biểu thức $P = a + b + c$.',
    '-1',
    'Từ đỉnh $I(2;-3)$ ta có $y = a(x - 2)^2 - 3$. Thay $A(4;5)$: $4a - 3 = 5 \\Rightarrow a = 2$. Suy ra $y = 2x^2 - 8x + 5 \\Rightarrow a + b + c = y(1) = -1$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tại giá trị $x = x_0$ thì hàm bậc hai $y = x^2 - 6x + 14$ đạt giá trị nhỏ nhất $y_{\\min}$ trên $\\mathbb{R}$. Tính tổng $x_0 + y_{\\min}$.',
    '8',
    'Ta có $y = (x - 3)^2 + 5 \\ge 5$, đạt nhỏ nhất bằng $y_{\\min} = 5$ tại $x_0 = 3$. Do đó $x_0 + y_{\\min} = 3 + 5 = 8$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Gọi $M$ và $m$ lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của hàm số $y = -2x^2 + 12x - 7$ trên đoạn $[0; 4]$. Tính hiệu $M - m$.',
    '18',
    'Hoành độ đỉnh $x_I = 3 \\in [0; 4]$ có $y(3) = 11$; tại hai đầu mút $y(0) = -7$ và $y(4) = 9$. Suy ra $M = 11, m = -7$ và $M - m = 18$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Biết giá trị nhỏ nhất của hàm số $y = x^2 - 2x + m$ trên đoạn $[2; 5]$ bằng $5$. Tìm giá trị của tham số $m$.',
    '5',
    'Hàm số đồng biến trên $(1; +\\infty)$ nên đạt giá trị nhỏ nhất trên $[2; 5]$ tại $x = 2$: $y(2) = 4 - 4 + m = 5 \\Rightarrow m = 5$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Biết parabol $(P): y = ax^2 + bx + 4$ đi qua hai điểm $M(1; 9)$ và $N(-2; 0)$. Tính $3a - b$.',
    '2',
    'Ta có $a + b = 5$ và $4a - 2b = -4 \\Leftrightarrow 2a - b = -2$. Trừ hai phương trình: $a = -7$? Khoan: $(a+b)-(2a-b) = 5 - (-2)$ cho $-a+2b=7$. Giải đúng: cộng $2(a+b)+(2a-b) = 4a+b = 8$? Không: $2a+2b=10$ và $2a-b=-2 \\Rightarrow 3b=12 \\Rightarrow b=4, a=1$. Khi đó $3a - b = 3 - 4 = -1$.', 'THONG_HIEU'));

  // Sửa shortAnswer câu trên
  qs[qs.length - 1] = sa(L,
    'Biết parabol $(P): y = ax^2 + bx + 4$ đi qua hai điểm $M(1; 9)$ và $N(-2; 0)$. Tính giá trị biểu thức $3a - b$.',
    '-1',
    'Từ $M(1;9)$ có $a + b = 5$; từ $N(-2;0)$ có $4a - 2b = -4 \\Leftrightarrow 2a - b = -2$. Giải hệ được $a = 1, b = 4$, suy ra $3a - b = -1$.', 'THONG_HIEU');

  qs.push(sa(L,
    'Đường thẳng $y = 2x - 4$ cắt đồ thị $(P): y = x^2 - 5x + 6$ tại hai điểm phân biệt $A$ và $B$. Hoành độ điểm nằm bên phải (lớn hơn) bằng bao nhiêu?',
    '5',
    'Giải $x^2 - 5x + 6 = 2x - 4 \\Leftrightarrow x^2 - 7x + 10 = 0 \\Leftrightarrow x = 2$ hoặc $x = 5$. Hoành độ lớn hơn là $5$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Có bao nhiêu giá trị nguyên của tham số $m \\in [-5; 5]$ để đường thẳng $y = m$ cắt parabol $y = x^2 - 4x + 5$ tại hai điểm phân biệt?',
    '4',
    'Tung độ đỉnh là $y_I = 1$. Đường $y = m$ cắt tại $2$ điểm phân biệt $\\Leftrightarrow m > 1$. Vì $m \\in \\mathbb{Z} \\cap [-5; 5]$ nên $m \\in \\{2; 3; 4; 5\\}$ (có $4$ giá trị).', 'VAN_DUNG'));

  qs.push(sa(L,
    'Một quả bóng rổ được ném hướng vào rổ theo quỹ đạo $y = -0{,}2x^2 + 1{,}6x + 2$ ($x, y$ tính bằng mét). Quả bóng đạt độ cao cực đại bằng bao nhiêu mét?',
    '5,2',
    'Hoành độ đỉnh $x_I = -\\frac{1{,}6}{2(-0{,}2)} = 4\\text{ m}$. Độ cao cực đại $y(4) = -0{,}2(16) + 1{,}6(4) + 2 = -3{,}2 + 6{,}4 + 2 = 5{,}2\\text{ m}$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một người thợ muốn uốn một đoạn dây thép dài $32\\text{ cm}$ thành một khung hình chữ nhật. Diện tích lớn nhất của hình chữ nhật tạo thành bằng bao nhiêu $\\text{cm}^2$?',
    '64',
    'Nửa chu vi bằng $16\\text{ cm}$. Diện tích $S(x) = x(16 - x) = -(x - 8)^2 + 64 \\le 64\\text{ cm}^2$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tìm tham số $m$ để parabol $y = 2x^2 - 4x + m$ tiếp xúc với đường thẳng $y = 4x - 5$.',
    '3',
    'Phương trình $2x^2 - 8x + m + 5 = 0$ có nghiệm kép $\\Leftrightarrow \\Delta\' = 16 - 2(m + 5) = 0 \\Leftrightarrow m = 3$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Một chiếc cổng chào hình parabol cao $8\\text{ m}$ và khoảng cách giữa hai chân cổng là $8\\text{ m}$. Ở độ cao $6\\text{ m}$ so với mặt đất, bề rộng của cổng bằng bao nhiêu mét?',
    '4',
    'Chọn hệ trục với đỉnh $(0; 8)$, chân $(\\pm 4; 0)$ thì $y = -\\frac{1}{2}x^2 + 8$. Khi $y = 6 \\Rightarrow \\frac{1}{2}x^2 = 2 \\Rightarrow x = \\pm 2$. Bề rộng là $2 - (-2) = 4\\text{ m}$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Hai số thực $x, y$ liên hệ với nhau bởi hệ thức $2x + y = 10$. Tìm giá trị nhỏ nhất của tổng bình phương $S = x^2 + y^2$.',
    '20',
    'Thế $y = 10 - 2x$: $S = x^2 + (10 - 2x)^2 = 5x^2 - 40x + 100 = 5(x - 4)^2 + 20 \\ge 20$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Xác định giá trị của $m$ sao cho giá trị nhỏ nhất của hàm số $y = x^2 - 4x + m$ trên đoạn $[0; 3]$ bằng $6$.',
    '10',
    'Đỉnh tại $x = 2 \\in [0; 3]$ nên GTNN trên $[0; 3]$ là $y(2) = m - 4$. Giải $m - 4 = 6 \\Leftrightarrow m = 10$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Biết hàm số $y = -x^2 + 2mx + 5$ đồng biến trên khoảng $(-\\infty; 4)$ và nghịch biến trên $(4; +\\infty)$. Tính giá trị của $m$.',
    '4',
    'Hoành độ đỉnh phải bằng $4$, tức $-\\frac{2m}{2(-1)} = 4 \\Leftrightarrow m = 4$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Cho parabol $(P): y = x^2 - 4x + 3$. Tính khoảng cách từ đỉnh của $(P)$ đến gốc tọa độ $O(0; 0)$ (làm tròn đến hàng phần trăm).',
    '2,24',
    'Đỉnh $I(2; -1) \\Rightarrow OI = \\sqrt{2^2 + (-1)^2} = \\sqrt{5} \\approx 2{,}24$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một rạp chiếu phim bán vé $80$ nghìn đồng thì có $200$ khán giả mỗi suất. Nếu giảm mỗi vé $5$ nghìn đồng thì có thêm $25$ khán giả. Giá vé bao nhiêu nghìn đồng để doanh thu một suất đạt cao nhất?',
    '60',
    'Gọi $k$ là số lần giảm $5$ nghìn. Doanh thu $R(k) = (80 - 5k)(200 + 25k) = -125k^2 + 1000k + 16000$, đạt cực đại khi $k = \\frac{1000}{250} = 4$. Giá vé là $80 - 5 \\cdot 4 = 60$ nghìn đồng.', 'VAN_DUNG_CAO'));

  qs.push(sa(L,
    'Cho phương trình $|x^2 - 4x + 3| = m$. Có bao nhiêu giá trị nguyên của $m$ để phương trình có đúng $4$ nghiệm thực phân biệt?',
    '0',
    'Đỉnh của $y = x^2 - 4x + 3$ là $(2; -1)$. Sau khi lấy trị tuyệt đối, đỉnh lật lên thành $(2; 1)$. Đường $y = m$ cắt tại $4$ điểm phân biệt khi $0 < m < 1$, không có số nguyên nào.', 'VAN_DUNG_CAO'));

  qs.push(sa(L,
    'Tìm tổng tất cả các giá trị thực của $m$ để đồ thị hàm số $y = x^2 - 2mx + 2m + 3$ có đỉnh nằm trên đường thẳng $y = 2x - 1$.',
    '0',
    'Đỉnh $I(m; -m^2 + 2m + 3)$. Thay vào $y = 2x - 1$: $-m^2 + 2m + 3 = 2m - 1 \\Leftrightarrow m^2 = 4 \\Leftrightarrow m = \\pm 2$. Tổng các giá trị bằng $2 + (-2) = 0$.', 'VAN_DUNG'));

  return [...qs, ...lesson16ExtraQuestions()];
}
