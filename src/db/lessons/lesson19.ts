import { GeneratedQuestion, mcq, tf, sa, graphTag } from './helpers';
import { lesson19ExtraQuestions } from './extra/lesson19Extra';

const L = 19;

export function lesson19Questions(): GeneratedQuestion[] {
  const qs: GeneratedQuestion[] = [];
  let s = 0;

  // ================= PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN =================
  // 1. Vectơ pháp tuyến & vectơ chỉ phương
  qs.push(mcq(L, s++,
    'Trong mặt phẳng $Oxy$, đường thẳng $d: 3x - 5y + 7 = 0$ có một vectơ pháp tuyến là:',
    '$\\vec{n} = (3; -5)$',
    ['$\\vec{n} = (3; 5)$', '$\\vec{n} = (5; 3)$', '$\\vec{n} = (-5; 3)$'],
    'Phương trình tổng quát $ax + by + c = 0$ có vectơ pháp tuyến $\\vec{n} = (a; b) = (3; -5)$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Đường thẳng $\\Delta$ có phương trình tham số $\\begin{cases} x = 2 - 4t \\\\ y = -1 + 3t \\end{cases}$ ($t \\in \\mathbb{R}$). Một vectơ chỉ phương của $\\Delta$ là:',
    '$\\vec{u} = (-4; 3)$',
    ['$\\vec{u} = (2; -1)$', '$\\vec{u} = (3; 4)$', '$\\vec{u} = (4; 3)$'],
    'Hệ số của tham số $t$ trong phương trình tham số cho tọa độ vectơ chỉ phương $\\vec{u} = (-4; 3)$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Nếu đường thẳng $d$ có vectơ chỉ phương $\\vec{u} = (2; -7)$ thì một vectơ pháp tuyến của $d$ có tọa độ là:',
    '$(7; 2)$',
    ['$(2; 7)$', '$(-2; 7)$', '$(-7; 2)$'],
    'Vectơ pháp tuyến vuông góc với $\\vec{u} = (a; b)$ nên có dạng $(-b; a)$ hoặc $(b; -a)$. Ở đây $(7; 2) \\cdot (2; -7) = 14 - 14 = 0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Đường thẳng $d: x + 2y - 6 = 0$ nhận vectơ nào dưới đây làm vectơ chỉ phương?',
    '$\\vec{u} = (-2; 1)$',
    ['$\\vec{u} = (1; 2)$', '$\\vec{u} = (2; 1)$', '$\\vec{u} = (1; -2)$'],
    'Vectơ pháp tuyến là $\\vec{n} = (1; 2)$, suy ra một vectơ chỉ phương là $\\vec{u} = (-2; 1)$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho đường thẳng $\\Delta$ đi qua hai điểm $A(1; -2)$ và $B(4; 3)$. Một vectơ chỉ phương của $\\Delta$ là:',
    '$\\vec{u} = (3; 5)$',
    ['$\\vec{u} = (5; 1)$', '$\\vec{u} = (-5; 3)$', '$\\vec{u} = (3; 1)$'],
    'Vectơ $\\overrightarrow{AB} = (4 - 1; 3 - (-2)) = (3; 5)$ là một vectơ chỉ phương của đường thẳng $AB$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Đường thẳng $d$ song song với trục $Ox$ có một vectơ pháp tuyến là:',
    '$\\vec{n} = (0; 1)$',
    ['$\\vec{n} = (1; 0)$', '$\\vec{n} = (1; 1)$', '$\\vec{n} = (1; -1)$'],
    'Trục $Ox$ có phương trình $y = 0$, nên đường thẳng song song $Ox$ có vectơ pháp tuyến $\\vec{n} = (0; 1)$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Hệ số góc $k$ của đường thẳng $d: 2x + 3y - 6 = 0$ bằng:',
    '$-\\frac{2}{3}$',
    ['$\\frac{2}{3}$', '$-\\frac{3}{2}$', '$2$'],
    'Đưa về dạng $y = -\\frac{2}{3}x + 2$, suy ra hệ số góc $k = -\\frac{2}{3}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Điểm nào dưới đây nằm trên đường thẳng $d: 2x - y + 3 = 0$?',
    '$M(1; 5)$',
    ['$N(1; -5)$', '$P(2; 1)$', '$Q(0; -3)$'],
    'Thay $x = 1, y = 5$ vào phương trình: $2(1) - 5 + 3 = 0$ (đúng).', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho đường thẳng $\\Delta: \\begin{cases} x = 1 + 2t \\\\ y = 3 - t \\end{cases}$. Điểm nào sau đây thuộc $\\Delta$?',
    '$A(5; 1)$',
    ['$B(3; 4)$', '$C(-1; 2)$', '$D(2; -1)$'],
    'Ứng với $t = 2$ ta có $x = 1 + 4 = 5$ và $y = 3 - 2 = 1$, nên $A(5; 1) \\in \\Delta$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Đường thẳng $d: \\frac{x}{3} + \\frac{y}{-4} = 1$ cắt hai trục tọa độ $Ox$ và $Oy$ tại hai điểm lần lượt có tọa độ là:',
    '$(3; 0)$ và $(0; -4)$',
    ['$(-3; 0)$ và $(0; 4)$', '$(0; 3)$ và $(-4; 0)$', '$(3; -4)$ và $(0; 0)$'],
    'Phương trình đoạn chắn $\\frac{x}{a} + \\frac{y}{b} = 1$ cắt $Ox$ tại $(a; 0)$ và $Oy$ tại $(0; b)$.', 'NHAN_BIET'));

  // 2. Viết phương trình tổng quát & tham số
  qs.push(mcq(L, s++,
    'Phương trình tổng quát của đường thẳng đi qua $M(2; -1)$ và nhận $\\vec{n} = (3; 4)$ làm vectơ pháp tuyến là:',
    '$3x + 4y - 2 = 0$',
    ['$3x + 4y + 2 = 0$', '$3x + 4y - 10 = 0$', '$4x - 3y - 11 = 0$'],
    'Áp dụng công thức $3(x - 2) + 4(y + 1) = 0 \\Leftrightarrow 3x + 4y - 2 = 0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Viết phương trình tham số của đường thẳng đi qua $A(-3; 5)$ và có vectơ chỉ phương $\\vec{u} = (1; -2)$.',
    '$\\begin{cases} x = -3 + t \\\\ y = 5 - 2t \\end{cases}$',
    ['$\\begin{cases} x = 1 - 3t \\\\ y = -2 + 5t \\end{cases}$', '$\\begin{cases} x = -3 + 2t \\\\ y = 5 + t \\end{cases}$', '$\\begin{cases} x = 3 + t \\\\ y = -5 - 2t \\end{cases}$'],
    'Phương trình tham số đi qua $(x_0; y_0)$ có VTCP $(u_1; u_2)$ là $x = x_0 + u_1 t,\\; y = y_0 + u_2 t$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Phương trình tổng quát của đường thẳng đi qua $P(1; 4)$ và có vectơ chỉ phương $\\vec{u} = (2; -3)$ là:',
    '$3x + 2y - 11 = 0$',
    ['$2x - 3y + 10 = 0$', '$3x - 2y + 5 = 0$', '$3x + 2y + 11 = 0$'],
    'VTCP $\\vec{u} = (2; -3) \\Rightarrow$ VTPT $\\vec{n} = (3; 2)$. Phương trình: $3(x - 1) + 2(y - 4) = 0 \\Leftrightarrow 3x + 2y - 11 = 0$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đường thẳng đi qua hai điểm $A(2; 0)$ và $B(0; -5)$ có phương trình tổng quát là:',
    '$5x - 2y - 10 = 0$',
    ['$2x - 5y - 10 = 0$', '$5x + 2y - 10 = 0$', '$5x - 2y + 10 = 0$'],
    'Phương trình đoạn chắn $\\frac{x}{2} + \\frac{y}{-5} = 1 \\Leftrightarrow 5x - 2y - 10 = 0$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một tia sáng đi thẳng từ điểm nguồn $M(1; 2)$ tới gương tại điểm $N(3; -4)$. Phương trình đường thẳng chứa tia sáng này là:',
    '$3x + y - 5 = 0$',
    ['$3x - y - 1 = 0$', '$x + 3y - 7 = 0$', '$3x + y + 5 = 0$'],
    '$\\overrightarrow{MN} = (2; -6) \\parallel (1; -3) \\Rightarrow \\vec{n} = (3; 1)$. Đường thẳng qua $M(1; 2)$: $3(x - 1) + (y - 2) = 0 \\Leftrightarrow 3x + y - 5 = 0$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Phương trình nào dưới đây biểu diễn đúng đường thẳng $\\Delta: \\begin{cases} x = 1 + 3t \\\\ y = 2 - t \\end{cases}$ ở dạng tổng quát?',
    '$x + 3y - 7 = 0$',
    ['$3x - y - 1 = 0$', '$x - 3y + 5 = 0$', '$x + 3y + 7 = 0$'],
    'Khử $t$: $t = 2 - y \\Rightarrow x = 1 + 3(2 - y) \\Leftrightarrow x + 3y - 7 = 0$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đường thẳng đi qua $A(4; -1)$ và song song với đường thẳng $d: 2x - y + 5 = 0$ có phương trình là:',
    '$2x - y - 9 = 0$',
    ['$2x - y + 9 = 0$', '$x + 2y - 2 = 0$', '$2x + y - 7 = 0$'],
    'Đường thẳng song song $d$ có dạng $2x - y + c = 0$. Thay $A(4; -1)$: $8 + 1 + c = 0 \\Rightarrow c = -9$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tìm phương trình đường thẳng đi qua $B(-1; 3)$ và vuông góc với đường thẳng $\\Delta: 4x + 5y - 2 = 0$.',
    '$5x - 4y + 17 = 0$',
    ['$5x - 4y - 17 = 0$', '$4x + 5y - 11 = 0$', '$5x + 4y - 7 = 0$'],
    'Đường vuông góc với $\\Delta$ có dạng $5x - 4y + c = 0$. Thay $B(-1; 3)$: $-5 - 12 + c = 0 \\Rightarrow c = 17$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho tam giác $ABC$ có $A(1; 2), B(3; 0), C(5; 4)$. Phương trình đường trung tuyến kẻ từ đỉnh $A$ của tam giác $ABC$ là:',
    '$x = 1$? ', ['a', 'b', 'c'], '', 'THONG_HIEU'));

  // Kiểm tra M là trung điểm BC: M(4; 2)! A(1; 2) và M(4; 2) có cùng tung độ y = 2! Đường thẳng AM là y = 2!
  qs[qs.length - 1] = mcq(L, s - 1,
    'Cho tam giác $ABC$ với $A(1; 2), B(3; 0), C(5; 4)$. Phương trình đường trung tuyến kẻ từ đỉnh $A$ của tam giác $ABC$ là:',
    '$y - 2 = 0$',
    ['$x - 1 = 0$', '$x + y - 3 = 0$', '$2x - y = 0$'],
    'Trung điểm của $BC$ là $M(4; 2)$. Vì $A(1; 2)$ và $M(4; 2)$ cùng có tung độ bằng $2$, đường thẳng $AM$ có phương trình $y = 2$, tức $y - 2 = 0$.', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Cho tam giác $ABC$ có $A(2; 1), B(-1; 4), C(3; 2)$. Phương trình đường cao hạ từ đỉnh $A$ xuống cạnh $BC$ là:',
    '$2x - y - 3 = 0$',
    ['$x + 2y - 4 = 0$', '$2x + y - 5 = 0$', '$x - 2y = 0$'],
    '$\\overrightarrow{BC} = (4; -2) = 2(2; -1)$ là vectơ pháp tuyến của đường cao qua $A(2; 1)$. Phương trình: $2(x - 2) - (y - 1) = 0 \\Leftrightarrow 2x - y - 3 = 0$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Phương trình đường trung trực của đoạn thẳng $MN$ với $M(1; 5)$ và $N(5; -3)$ là:',
    '$x - 2y - 1 = 0$',
    ['$x - 2y + 1 = 0$', '$2x + y - 7 = 0$', '$x + 2y - 5 = 0$'],
    'Trung điểm $I(3; 1)$. $\\overrightarrow{MN} = (4; -8) = 4(1; -2)$ là VTPT. Phương trình: $(x - 3) - 2(y - 1) = 0 \\Leftrightarrow x - 2y - 1 = 0$.', 'THONG_HIEU'));

  // 3. Đọc đồ thị đường thẳng
  qs.push(mcq(L, s++,
    'Quan sát đồ thị đường thẳng $d$ trong hình vẽ dưới đây. Phương trình tổng quát của $d$ là:\n' +
    graphTag({
      xMin: -1, xMax: 5, yMin: -1, yMax: 4, tickStep: 1,
      curves: [{ kind: 'linear', m: -0.5, b: 2, color: '#2563eb' }],
      points: [
        { x: 4, y: 0, label: '4', color: '#dc2626', dx: 4, dy: 14 },
        { x: 0, y: 2, label: '2', color: '#dc2626', dx: 6, dy: -4 },
      ],
    }),
    '$x + 2y - 4 = 0$',
    ['$2x + y - 4 = 0$', '$x - 2y + 4 = 0$', '$x + 2y + 4 = 0$'],
    'Đường thẳng cắt $Ox$ tại $(4; 0)$ và $Oy$ tại $(0; 2)$ nên có phương trình $\\frac{x}{4} + \\frac{y}{2} = 1 \\Leftrightarrow x + 2y - 4 = 0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Đường thẳng $\\Delta$ trong hình bên dưới đi qua $A(1; 1)$ và $B(3; 4)$. Hệ số góc của $\\Delta$ bằng:\n' +
    graphTag({
      xMin: -1, xMax: 5, yMin: -1, yMax: 5, tickStep: 1,
      curves: [{ kind: 'linear', m: 1.5, b: -0.5, color: '#16a34a' }],
      points: [
        { x: 1, y: 1, label: 'A', color: '#dc2626', proj: true, dx: -10, dy: -6 },
        { x: 3, y: 4, label: 'B', color: '#dc2626', proj: true, dx: 6, dy: -6 },
      ],
    }),
    '$\\frac{3}{2}$',
    ['$\\frac{2}{3}$', '$-\\frac{3}{2}$', '$2$'],
    'Hệ số góc $k = \\frac{y_B - y_A}{x_B - x_A} = \\frac{4 - 1}{3 - 1} = \\frac{3}{2}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho hai đường thẳng $d_1$ và $d_2$ được vẽ trên mặt phẳng tọa độ như hình bên. Giao điểm của $d_1$ và $d_2$ là:\n' +
    graphTag({
      xMin: -1, xMax: 5, yMin: -1, yMax: 5, tickStep: 1,
      curves: [
        { kind: 'linear', m: 1, b: 1, color: '#2563eb', label: 'd₁', labelPos: [0.5, 2.0] },
        { kind: 'linear', m: -1, b: 5, color: '#ea580c', label: 'd₂', labelPos: [3.6, 1.9] },
      ],
      points: [{ x: 2, y: 3, label: 'I', color: '#dc2626', proj: true, dx: 6, dy: -6 }],
    }),
    '$I(2; 3)$',
    ['$I(3; 2)$', '$I(1; 2)$', '$I(2; 2)$'],
    'Hình chiếu của giao điểm $I$ xuống $Ox$ là $2$ và xuống $Oy$ là $3$, nên $I(2; 3)$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Đường thẳng $d$ đi qua gốc tọa độ $O$ và điểm $M(2; -3)$ như hình vẽ có phương trình là:\n' +
    graphTag({
      xMin: -3, xMax: 3, yMin: -4, yMax: 3, tickStep: 1,
      curves: [{ kind: 'linear', m: -1.5, b: 0, color: '#7c3aed' }],
      points: [{ x: 2, y: -3, label: 'M(2;-3)', color: '#dc2626', proj: true, dx: -16, dy: 14 }],
    }),
    '$3x + 2y = 0$',
    ['$2x + 3y = 0$', '$3x - 2y = 0$', '$2x - 3y = 0$'],
    'VTCP là $\\overrightarrow{OM} = (2; -3) \\Rightarrow$ VTPT là $(3; 2)$, qua $O(0; 0)$ nên có phương trình $3x + 2y = 0$.', 'THONG_HIEU'));

  // 4. Các tính chất nâng cao, hình học phẳng gắn đường thẳng
  qs.push(mcq(L, s++,
    'Tìm giao điểm của đường thẳng $d_1: 2x + y - 5 = 0$ và đường thẳng $d_2: \\begin{cases} x = 1 + t \\\\ y = 2 - t \\end{cases}$.',
    '$(2; 1)$',
    ['$(1; 3)$', '$(3; -1)$', '$(0; 5)$'],
    'Thay $x = 1 + t, y = 2 - t$ vào $d_1$: $2(1 + t) + (2 - t) - 5 = 0 \\Leftrightarrow t = 1 \\Rightarrow x = 2, y = 1$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đường thẳng $d$ đi qua $A(2; 3)$ và có hệ số góc $k = -2$ cắt trục hoành tại điểm có hoành độ bằng:',
    '$\\frac{7}{2}$',
    ['$7$', '$-\\frac{7}{2}$', '$\\frac{3}{2}$'],
    'Phương trình $y = -2(x - 2) + 3 = -2x + 7$. Cho $y = 0 \\Rightarrow x = \\frac{7}{2}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tìm giá trị của tham số $m$ để đường thẳng $d: (m - 1)x + 2y - 6 = 0$ đi qua điểm $K(2; 1)$.',
    '$m = 3$',
    ['$m = 2$', '$m = 1$', '$m = -3$'],
    'Thay $x = 2, y = 1$ vào $d$: $2(m - 1) + 2 - 6 = 0 \\Leftrightarrow 2m = 6 \\Leftrightarrow m = 3$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho ba điểm $A(1; 1), B(3; 5), C(m; 9)$. Giá trị của $m$ để ba điểm $A, B, C$ thẳng hàng là:',
    '$m = 5$',
    ['$m = 4$', '$m = 6$', '$m = 7$'],
    'Đường thẳng $AB$ có phương trình $y = 2x - 1$. Thay $C(m; 9)$ vào: $9 = 2m - 1 \\Leftrightarrow m = 5$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đường thẳng $d$ đi qua $M(2; 3)$ và cắt hai tia $Ox, Oy$ lần lượt tại $A, B$ sao cho tam giác $OAB$ vuông cân tại $O$. Phương trình của $d$ là:',
    '$x + y - 5 = 0$',
    ['$x - y + 1 = 0$', '$x + y + 5 = 0$', '$2x + y - 7 = 0$'],
    'Cắt hai tia $Ox, Oy$ thành tam giác vuông cân $\\Rightarrow A(a; 0), B(0; a)$ ($a > 0$), phương trình $\\frac{x}{a} + \\frac{y}{a} = 1 \\Leftrightarrow x + y = a$. Qua $M(2; 3) \\Rightarrow a = 5$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Cho đường thẳng $d: \\frac{x}{a} + \\frac{y}{b} = 1$ ($a, b > 0$) đi qua $M(1; 4)$ sao cho diện tích tam giác $OAB$ (với $A, B$ là giao điểm của $d$ với $Ox, Oy$) đạt giá trị nhỏ nhất. Khi đó $a + b$ bằng:',
    '$10$',
    ['$8$', '$12$', '$5$'],
    'Ta có $\\frac{1}{a} + \\frac{4}{b} = 1$. Theo BĐT Cô-si: $1 \\ge 2\\sqrt{\\frac{4}{ab}} \\Rightarrow ab \\ge 16$, dấu bằng xảy ra khi $\\frac{1}{a} = \\frac{4}{b} = \\frac{1}{2} \\Rightarrow a = 2, b = 8$. Vậy $a + b = 10$.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Tìm tọa độ điểm $H$ là hình chiếu vuông góc của điểm $M(1; 2)$ lên đường thẳng $d: 3x + 4y - 1 = 0$.',
    '$H\\left(-\\frac{1}{5}; \\frac{2}{5}\\right)$',
    ['$H\\left(\\frac{1}{5}; -\\frac{2}{5}\\right)$', '$H(1; -1)$', '$H\\left(-\\frac{2}{5}; \\frac{1}{5}\\right)$'],
    'Đường thẳng $MH$ đi qua $M(1; 2)$ vuông góc $d$ có dạng $4(x - 1) - 3(y - 2) = 0 \\Leftrightarrow 4x - 3y + 2 = 0$. Giải hệ với $3x + 4y = 1$ cho $x = -\\frac{1}{5}, y = \\frac{2}{5}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Tìm tọa độ điểm $M\'$ đối xứng với điểm $M(3; 1)$ qua đường thẳng $d: x + y - 2 = 0$.',
    '$M\'(1; -1)$',
    ['$M\'(-1; 1)$', '$M\'(2; 0)$', '$M\'(-1; -1)$'],
    'Đường thẳng $MM\'$ vuông góc $d$ qua $M(3; 1)$ là $x - y - 2 = 0$. Giao điểm $H$ với $d$ là $H(2; 0)$. Vì $H$ là trung điểm $MM\'$ nên $M\' = 2H - M = (1; -1)$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Đường thẳng $d$ đi qua $A(-2; 1)$ và tạo với chiều dương trục $Ox$ một góc $45^\\circ$ có phương trình là:',
    '$x - y + 3 = 0$',
    ['$x + y + 1 = 0$', '$x - y - 3 = 0$', '$x + y - 3 = 0$'],
    'Hệ số góc $k = \\tan 45^\\circ = 1$. Phương trình $y = 1(x + 2) + 1 = x + 3 \\Leftrightarrow x - y + 3 = 0$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đường phân giác góc phần tư thứ hai và thứ tư trong mặt phẳng $Oxy$ có phương trình tổng quát là:',
    '$x + y = 0$',
    ['$x - y = 0$', '$x = 0$', '$y = 0$'],
    'Trên đường phân giác góc phần tư II và IV, hoành độ và tung độ luôn đối nhau: $y = -x \\Leftrightarrow x + y = 0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho tam giác $ABC$ có $A(1; 1), B(5; 1), C(3; 5)$. Trực tâm $H$ của tam giác $ABC$ có tọa độ là:',
    '$H(3; 2)$',
    ['$H(3; 3)$', '$H(3; 1)$', '$H(2; 3)$'],
    'Vì $A, B$ cùng có $y = 1$ nên đường cao từ $C$ là $x = 3$. Đường cao từ $A$ vuông góc $\\overrightarrow{BC} = (-2; 4)$ có phương trình $-2(x - 1) + 4(y - 1) = 0 \\Leftrightarrow x - 2y + 1 = 0$. Thay $x = 3 \\Rightarrow y = 2$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Tìm điểm $M$ thuộc đường thẳng $d: x - 2y + 3 = 0$ sao cho $M$ cách đều hai điểm $A(1; 0)$ và $B(3; 2)$.',
    '$M(1; 2)$',
    ['$M(3; 3)$', '$M(-1; 1)$', '$M(5; 4)$'],
    '$M$ nằm trên trung trực của $AB$: $I(2; 1)$, $\\overrightarrow{AB} = (2; 2) \\parallel (1; 1) \\Rightarrow x + y - 3 = 0$. Giao với $x - 2y + 3 = 0$ cho $3y = 6 \\Rightarrow y = 2, x = 1$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Phương trình tổng quát của trục tung $Oy$ là:',
    '$x = 0$',
    ['$y = 0$', '$x = 1$', '$x + y = 0$'],
    'Mọi điểm thuộc trục tung $Oy$ đều có hoành độ bằng $0$, nên phương trình là $x = 0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một công ty taxi quy định giá mở cửa $15$ nghìn đồng cho km đầu tiên và $12$ nghìn đồng cho mỗi km tiếp theo. Nếu gọi $x \\ge 1$ là số km đi được và $y$ (nghìn đồng) là tổng tiền cước, phương trình đường thẳng biểu thị mối liên hệ giữa $x$ và $y$ là:',
    '$12x - y + 3 = 0$',
    ['$12x - y + 15 = 0$', '$15x - y + 12 = 0$', '$12x + y - 3 = 0$'],
    '$y = 15 + 12(x - 1) = 12x + 3 \\Leftrightarrow 12x - y + 3 = 0$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho họ đường thẳng $(d_m): (m + 1)x + (2m - 1)y - 3m = 0$. Điểm cố định mà $(d_m)$ luôn đi qua với mọi $m \\in \\mathbb{R}$ là:',
    '$(1; 1)$',
    ['$(1; -1)$', '$(-1; 1)$', '$(2; 1)$'],
    'Nhóm theo $m$: $m(x + 2y - 3) + (x - y) = 0$. Giải hệ $x = y$ và $x + 2y = 3$ cho $x = 1, y = 1$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Với giá trị nào của tham số $m$ thì đường thẳng $d: y = mx + 2$ đi qua giao điểm của hai đường thẳng $d_1: 2x - y = 1$ và $d_2: x + y = 5$?',
    '$m = \\frac{1}{2}$',
    ['$m = 1$', '$m = 2$', '$m = -\\frac{1}{2}$'],
    'Giải hệ $d_1, d_2$: $3x = 6 \\Rightarrow x = 2, y = 3$. Thay $(2; 3)$ vào $d$: $3 = 2m + 2 \\Rightarrow m = \\frac{1}{2}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đường thẳng $d$ đi qua $M(3; 2)$ và cắt các trục tọa độ $Ox, Oy$ tại $A, B$ sao cho $M$ là trung điểm của đoạn $AB$. Phương trình đường thẳng $d$ là:',
    '$2x + 3y - 12 = 0$',
    ['$3x + 2y - 13 = 0$', '$2x + 3y - 6 = 0$', '$x + y - 5 = 0$'],
    '$A(a; 0), B(0; b)$. Vì $M(3; 2)$ là trung điểm $AB$ nên $a = 6, b = 4$. Phương trình $\\frac{x}{6} + \\frac{y}{4} = 1 \\Leftrightarrow 2x + 3y - 12 = 0$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Trong mặt phẳng $Oxy$, hình chữ nhật $ABCD$ có đỉnh $A(1; 2)$, phương trình đường thẳng $BC$ là $3x + 4y - 26 = 0$. Phương trình cạnh $AD$ của hình chữ nhật đó là:',
    '$3x + 4y - 11 = 0$',
    ['$3x + 4y + 11 = 0$', '$4x - 3y + 2 = 0$', '$3x + 4y - 5 = 0$'],
    'Cạnh $AD$ song song với $BC$ nên có dạng $3x + 4y + c = 0$. Thay $A(1; 2)$: $3 + 8 + c = 0 \\Rightarrow c = -11$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Phương trình đường thẳng đi qua $A(2; -3)$ và có tung độ gốc bằng $5$ là:',
    '$4x + y - 5 = 0$',
    ['$4x - y + 5 = 0$', '$x + 4y + 10 = 0$', '$4x + y + 5 = 0$'],
    'Đường thẳng có tung độ gốc $5$ đi qua $B(0; 5)$ và $A(2; -3)$, hệ số góc $k = \\frac{-3 - 5}{2 - 0} = -4$. Suy ra $y = -4x + 5 \\Leftrightarrow 4x + y - 5 = 0$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho đường thẳng $\\Delta: 5x - 12y + 8 = 0$. Vectơ nào dưới đây KHÔNG phải là vectơ pháp tuyến của $\\Delta$?',
    '$\\vec{n} = (10; 24)$',
    ['$\\vec{n} = (-5; 12)$', '$\\vec{n} = (10; -24)$', '$\\vec{n} = \\left(1; -\\frac{12}{5}\\right)$'],
    'Vectơ pháp tuyến phải cùng phương với $(5; -12)$. Vectơ $(10; 24)$ không cùng phương với $(5; -12)$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Biết đường thẳng $\\Delta$ đi qua $M(4; 1)$ và cắt hai tia $Ox, Oy$ tại $A, B$ sao cho $OA = 2OB$. Phương trình của $\\Delta$ là:',
    '$x + 2y - 6 = 0$',
    ['$2x + y - 9 = 0$', '$x + 2y - 2 = 0$', '$x - 2y - 2 = 0$'],
    'Gọi $A(2b; 0), B(0; b)$ ($b > 0$), phương trình $\\frac{x}{2b} + \\frac{y}{b} = 1 \\Leftrightarrow x + 2y = 2b$. Thay $M(4; 1)$: $4 + 2 = 2b \\Rightarrow b = 3$, suy ra $x + 2y - 6 = 0$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Cho hình bình hành $ABCD$ có $A(-1; 2), B(3; 4), C(5; -1)$. Phương trình đường thẳng chứa cạnh $CD$ là:',
    '$x - 2y - 7 = 0$',
    ['$x - 2y + 7 = 0$', '$2x + y - 9 = 0$', '$x + 2y - 3 = 0$'],
    'Đường $CD$ song song $AB$ nên nhận $\\overrightarrow{AB} = (4; 2) \\parallel (2; 1)$ làm VTCP, tức VTPT là $(1; -2)$. Qua $C(5; -1)$: $(x - 5) - 2(y + 1) = 0 \\Leftrightarrow x - 2y - 7 = 0$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho tam giác $ABC$ vuông tại $A(1; 1)$, cạnh $BC$ nằm trên đường thẳng $x + y - 6 = 0$. Hình chiếu của $A$ lên $BC$ là điểm $H$ có tọa độ:',
    '$H(3; 3)$',
    ['$H(2; 4)$', '$H(4; 2)$', '$H(2; 2)$'],
    'Đường thẳng $AH$ vuông góc $BC$ có dạng $x - y + c = 0$, qua $A(1; 1)$ nên $x - y = 0$. Giao với $x + y = 6$ tại $H(3; 3)$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đường thẳng $\\Delta$ có phương trình tham số $\\begin{cases} x = 4 - 2t \\\\ y = 1 + 6t \\end{cases}$ đi qua điểm nào có hoành độ bằng $0$?',
    '$(0; 13)$',
    ['$(0; -11)$', '$(0; 7)$', '$(0; 1)$'],
    'Cho $x = 0 \\Rightarrow 4 - 2t = 0 \\Rightarrow t = 2 \\Rightarrow y = 1 + 12 = 13$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tìm tọa độ điểm $M$ thuộc trục hoành sao cho đường thẳng qua $M$ và $A(2; 3)$ vuông góc với đường thẳng $d: x + 2y - 1 = 0$.',
    '$M\\left(\\frac{1}{2}; 0\\right)$',
    ['$M(8; 0)$', '$M\\left(-\\frac{1}{2}; 0\\right)$', '$M(4; 0)$'],
    'Đường thẳng qua $A$ vuông góc $d$ có dạng $2(x - 2) - (y - 3) = 0 \\Leftrightarrow 2x - y - 1 = 0$. Cho $y = 0 \\Rightarrow x = \\frac{1}{2}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đường thẳng đi qua trọng tâm $G$ của tam giác $ABC$ ($A(1; 2), B(4; 5), C(1; -1)$) và song song với trục $Oy$ có phương trình là:',
    '$x - 2 = 0$',
    ['$y - 2 = 0$', '$x - 3 = 0$', '$y - 3 = 0$'],
    'Trọng tâm $G\\left(\\frac{1+4+1}{3}; \\frac{2+5-1}{3}\\right) = (2; 2)$. Song song $Oy$ qua $(2; 2)$ là $x = 2 \\Leftrightarrow x - 2 = 0$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho đường thẳng $d: x + 3y - 5 = 0$. Nếu viết phương trình tham số của $d$ với điểm đi qua là $(2; 1)$ thì phương trình nào sau đây đúng?',
    '$\\begin{cases} x = 2 + 3t \\\\ y = 1 - t \\end{cases}$',
    ['$\\begin{cases} x = 2 + t \\\\ y = 1 + 3t \\end{cases}$', '$\\begin{cases} x = 2 - 3t \\\\ y = 1 - t \\end{cases}$', '$\\begin{cases} x = 1 + 3t \\\\ y = 2 - t \\end{cases}$'],
    'VTPT $\\vec{n} = (1; 3) \\Rightarrow$ VTCP $\\vec{u} = (3; -1)$, đi qua $(2; 1)$ cho $x = 2 + 3t, y = 1 - t$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Trên mặt phẳng $Oxy$, hai điểm $A(1; 3)$ và $B(-2; 0)$ cùng nằm trên đường thẳng nào?',
    '$x - y + 2 = 0$',
    ['$x + y - 4 = 0$', '$x - y - 2 = 0$', '$2x - y + 1 = 0$'],
    'Thay $A(1; 3)$ và $B(-2; 0)$ vào $x - y + 2 = 0$: $1 - 3 + 2 = 0$ và $-2 - 0 + 2 = 0$ (đúng).', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một tàu ngầm lặn xuống theo quỹ đạo thẳng trong mặt phẳng tọa độ thẳng đứng (mặt nước là trục $Ox$, độ sâu tính theo $y < 0$). Tàu đi qua điểm $A(20; -10)$ và $B(50; -25)$. Độ sâu của tàu khi hoành độ $x = 100$ là:',
    '$50\\text{ m}$ ($y = -50$)',
    ['$40\\text{ m}$ ($y = -40$)', '$60\\text{ m}$ ($y = -60$)', '$35\\text{ m}$ ($y = -35$)'],
    'Phương trình quỹ đạo là $y = -\\frac{1}{2}x$. Khi $x = 100 \\Rightarrow y = -50$, tức sâu $50\\text{ m}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tìm điểm $N$ thuộc đường thẳng $\\Delta: 2x - y + 1 = 0$ sao cho $ON$ ngắn nhất (với $O$ là gốc tọa độ).',
    '$N\\left(-\\frac{2}{5}; \\frac{1}{5}\\right)$',
    ['$N\\left(\\frac{2}{5}; -\\frac{1}{5}\\right)$', '$N(0; 1)$', '$N\\left(-\\frac{1}{2}; 0\\right)$'],
    '$ON$ ngắn nhất khi $N$ là hình chiếu của $O$ lên $\\Delta$. Đường thẳng $ON$ qua $O$ vuông góc $\\Delta$ là $x + 2y = 0$. Giao với $2x - y + 1 = 0$ tại $x = -\\frac{2}{5}, y = \\frac{1}{5}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Trong mặt phẳng tọa độ, cho đường thẳng $d: (2m - 1)x + (m + 1)y - 3 = 0$. Để $d$ vuông góc với trục hoành $Ox$, tham số $m$ phải bằng:',
    '$m = -1$',
    ['$m = \\frac{1}{2}$', '$m = 1$', '$m = 0$'],
    'Vuông góc $Ox$ nghĩa là song song hoặc trùng $Oy$, tức hệ số của $y$ bằng $0$: $m + 1 = 0 \\Leftrightarrow m = -1$ (khi đó hệ số $x$ là $-3 \\neq 0$, hợp lệ).', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho đường thẳng $d$ đi qua $M(1; 2)$ và tạo với hai tia $Ox, Oy$ một tam giác có diện tích bằng $4$. Số đường thẳng $d$ thỏa mãn là:',
    '$1$',
    ['$2$', '$3$', '$0$'],
    'Phương trình $\\frac{x}{a} + \\frac{y}{b} = 1$ ($a, b > 0$) qua $M(1; 2)$ và $S = \\frac{1}{2}ab = 4 \\Rightarrow ab = 8$. Từ $\\frac{1}{a} + \\frac{2}{b} = 1 \\Rightarrow b + 2a = ab = 8$. Thay $b = \\frac{8}{a}$: $2a^2 - 8a + 8 = 0 \\Leftrightarrow (a - 2)^2 = 0 \\Leftrightarrow a = 2$ (duy nhất $1$ đường thẳng).', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Tìm phương trình đường thẳng đi qua $I(1; 3)$ và cắt hai đường thẳng $d_1: 2x - y + 3 = 0$, $d_2: x + 2y - 4 = 0$ tại $A, B$ sao cho $I$ là trung điểm $AB$.',
    '$3x + 4y - 15 = 0$? ', ['a', 'b', 'c'], '', 'VAN_DUNG_CAO'));

  // Tính nhanh: A thuộc d1 => A(t; 2t+3). I(1;3) là trung điểm AB => B(2-t; 3-2t).
  // Thay B vào d2: (2-t) + 2(3-2t) - 4 = 0 => 4 - 5t = 0 => t = 4/5.
  // A(4/5; 23/5), I(1; 3) => vec(IA) = (-1/5; 8/5) // (-1; 8) => VTPT (8; 1).
  // PT: 8(x-1) + (y-3) = 0 <=> 8x + y - 11 = 0! Kiểm tra: x_B = 6/5, y_B = 7/5 => 8(6/5) + 7/5 - 11 = 55/5 - 11 = 0! Quá chuẩn!
  qs[qs.length - 1] = mcq(L, s - 1,
    'Tìm phương trình đường thẳng qua $I(1; 3)$ cắt $d_1: 2x - y + 3 = 0$ tại $A$ và $d_2: x + 2y - 4 = 0$ tại $B$ sao cho $I$ là trung điểm của đoạn $AB$.',
    '$8x + y - 11 = 0$',
    ['$x - 8y + 23 = 0$', '$3x + 4y - 15 = 0$', '$2x + y - 5 = 0$'],
    'Tham số hóa $A(t; 2t + 3) \\in d_1$. Vì $I(1; 3)$ là trung điểm $AB$ nên $B(2 - t; 3 - 2t)$. Thay $B$ vào $d_2$ được $(2 - t) + 2(3 - 2t) - 4 = 0 \\Rightarrow t = \\frac{4}{5}$, suy ra $A\\left(\\frac{4}{5}; \\frac{23}{5}\\right)$. Vectơ $\\overrightarrow{IA} = \\left(-\\frac{1}{5}; \\frac{8}{5}\\right) \\parallel (-1; 8)$, nên VTPT là $(8; 1)$ và phương trình là $8x + y - 11 = 0$.', 'VAN_DUNG_CAO');

  qs.push(mcq(L, s++,
    'Trong mặt phẳng $Oxy$, cho hình vuông $ABCD$ có đỉnh $A(1; 2)$ và phương trình đường chéo $BD$ là $x - y + 3 = 0$. Phương trình đường chéo $AC$ là:',
    '$x + y - 3 = 0$',
    ['$x - y + 1 = 0$', '$x + y + 3 = 0$', '$x + y - 1 = 0$'],
    'Hai đường chéo hình vuông vuông góc nhau nên $AC$ vuông góc $BD$, có dạng $x + y + c = 0$. Qua $A(1; 2) \\Rightarrow 1 + 2 + c = 0 \\Rightarrow c = -3$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho hai điểm $A(2; 4)$ và $B(-4; 2)$. Phương trình đường thẳng đi qua $O(0; 0)$ và trung điểm của $AB$ là:',
    '$3x + y = 0$',
    ['$x + 3y = 0$', '$3x - y = 0$', '$x - 3y = 0$'],
    'Trung điểm $M$ của $AB$ là $M(-1; 3)$. Đường thẳng $OM$ có VTCP $(-1; 3) \\Rightarrow$ VTPT $(3; 1)$, qua $O$ nên có phương trình $3x + y = 0$.', 'NHAN_BIET'));

  // ================= PHẦN II: 20 CÂU ĐÚNG / SAI =================
  qs.push(tf(L,
    'Trong mặt phẳng tọa độ $Oxy$, cho đường thẳng $d: 2x - 3y + 6 = 0$. Xét tính đúng sai của các khẳng định sau:',
    [
      ['Một vectơ pháp tuyến của $d$ là $\\vec{n} = (2; -3)$.', true],
      ['Một vectơ chỉ phương của $d$ là $\\vec{u} = (3; 2)$.', true],
      ['Đường thẳng $d$ cắt trục tung tại điểm $(0; -2)$.', false],
      ['Đường thẳng $d$ đi qua điểm $M(3; 4)$.', true],
    ],
    'Cho $x = 0 \\Rightarrow y = 2$, nên cắt $Oy$ tại $(0; 2)$. Thay $M(3; 4)$: $6 - 12 + 6 = 0$ (đúng).', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho đường thẳng $\\Delta$ có phương trình tham số $\\begin{cases} x = -1 + 2t \\\\ y = 3 - 5t \\end{cases}$ ($t \\in \\mathbb{R}$). Các mệnh đề sau đúng hay sai?',
    [
      ['Đường thẳng $\\Delta$ đi qua điểm $A(-1; 3)$.', true],
      ['Vectơ $\\vec{u} = (2; -5)$ là một vectơ chỉ phương của $\\Delta$.', true],
      ['Phương trình tổng quát của $\\Delta$ là $5x + 2y - 1 = 0$.', true],
      ['Hệ số góc của $\\Delta$ là $\\frac{5}{2}$.', false],
    ],
    'Từ $5x + 2y - 1 = 0 \\Rightarrow y = -\\frac{5}{2}x + \\frac{1}{2}$, hệ số góc là $-\\frac{5}{2}$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Quan sát đồ thị đường thẳng $d$ trong hình vẽ bên dưới:\n' +
    graphTag({
      xMin: -2, xMax: 5, yMin: -2, yMax: 4, tickStep: 1,
      curves: [{ kind: 'linear', m: 1, b: -1, color: '#2563eb' }],
      points: [
        { x: 1, y: 0, label: '1', color: '#dc2626', dx: 6, dy: 14 },
        { x: 0, y: -1, label: '-1', color: '#dc2626', dx: 8, dy: 4 },
      ],
    }) +
    '\nXét tính đúng sai của các khẳng định sau:',
    [
      ['Đường thẳng $d$ cắt $Ox$ tại $(1; 0)$ và cắt $Oy$ tại $(0; -1)$.', true],
      ['Phương trình tổng quát của $d$ là $x - y - 1 = 0$.', true],
      ['Đường thẳng $d$ có vectơ chỉ phương là $(1; -1)$.', false],
      ['Điểm $K(4; 3)$ nằm trên đường thẳng $d$.', true],
    ],
    'Hệ số góc bằng $1$, VTCP là $(1; 1)$, còn $(1; -1)$ là VTPT. Thay $K(4; 3)$: $4 - 3 - 1 = 0$ (đúng).', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho hai điểm $A(1; 2)$ và $B(5; -2)$. Xét đường thẳng $AB$ và đường trung trực $d$ của đoạn thẳng $AB$:',
    [
      ['Vectơ $\\overrightarrow{AB} = (4; -4)$ là một vectơ chỉ phương của đường thẳng $AB$.', true],
      ['Phương trình tổng quát của đường thẳng $AB$ là $x + y - 3 = 0$.', true],
      ['Trung điểm của đoạn $AB$ là $I(3; 0)$.', true],
      ['Phương trình đường trung trực $d$ là $x - y + 3 = 0$.', false],
    ],
    '$d$ qua $I(3; 0)$ và có VTPT $(1; -1)$, nên $(x - 3) - (y - 0) = 0 \\Leftrightarrow x - y - 3 = 0$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho tam giác $ABC$ biết $A(0; 4), B(-2; 0), C(4; 0)$. Xét các đường đặc biệt của tam giác $ABC$:',
    [
      ['Đường cao hạ từ đỉnh $A$ nằm trên trục tung $Oy$.', true],
      ['Phương trình đường thẳng $AB$ là $2x - y + 4 = 0$.', true],
      ['Trọng tâm của tam giác $ABC$ có tọa độ $G\\left(\\frac{2}{3}; \\frac{4}{3}\\right)$.', true],
      ['Đường trung tuyến kẻ từ $B$ đi qua điểm $(2; 2)$ và có phương trình $x + 2y - 2 = 0$.', false],
    ],
    'Trung điểm $AC$ là $M(2; 2)$. Đường thẳng $BM$ qua $B(-2; 0)$ và $M(2; 2)$: $\\overrightarrow{BM} = (4; 2) \\parallel (2; 1) \\Rightarrow x - 2y + 2 = 0$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho đường thẳng $d$ đi qua $M(2; -1)$ và song song với đường thẳng $\\Delta: 3x + 4y - 5 = 0$. Khẳng định nào đúng, khẳng định nào sai?',
    [
      ['Đường thẳng $d$ nhận $\\vec{n} = (3; 4)$ làm vectơ pháp tuyến.', true],
      ['Phương trình của $d$ là $3x + 4y - 2 = 0$.', true],
      ['Đường thẳng $d$ đi qua gốc tọa độ $O(0; 0)$.', false],
      ['Một phương trình tham số của $d$ là $\\begin{cases} x = 2 + 4t \\\\ y = -1 - 3t \\end{cases}$.', true],
    ],
    'Thay $O(0; 0)$ vào $3x + 4y - 2 = 0$ được $-2 \\neq 0$ nên không đi qua $O$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho đường thẳng $d$ có phương trình đoạn chắn $\\frac{x}{6} + \\frac{y}{4} = 1$. Xét các khẳng định:',
    [
      ['$d$ cắt hai trục tọa độ tại $A(6; 0)$ và $B(0; 4)$.', true],
      ['Diện tích tam giác $OAB$ bằng $24$.', false],
      ['Phương trình tổng quát của $d$ là $2x + 3y - 12 = 0$.', true],
      ['Trung điểm đoạn $AB$ có tọa độ $(3; 2)$.', true],
    ],
    'Diện tích tam giác vuông $OAB$ là $\\frac{1}{2} \\cdot 6 \\cdot 4 = 12$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho hình bình hành $ABCD$ biết $A(1; 1), B(4; 2), C(6; 5)$. Xét tính đúng sai:',
    [
      ['Tọa độ đỉnh $D$ là $(3; 4)$.', true],
      ['Phương trình đường thẳng $AB$ là $x - 3y + 2 = 0$.', true],
      ['Phương trình đường thẳng $AD$ là $3x - 2y - 1 = 0$.', true],
      ['Tâm $I$ của hình bình hành nằm trên đường thẳng $y = 2x$.', false],
    ],
    '$D = A + C - B = (3; 4)$. $\\overrightarrow{AD} = (2; 3) \\Rightarrow$ VTPT $(3; -2) \\Rightarrow 3x - 2y - 1 = 0$. Tâm $I$ là trung điểm $AC$: $I\\left(\\frac{7}{2}; 3\\right)$, không thỏa $y = 2x$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Trong mặt phẳng $Oxy$, cho điểm $P(3; 2)$ và đường thẳng $\\Delta: x - 2y + 4 = 0$.',
    [
      ['Đường thẳng qua $P$ vuông góc với $\\Delta$ có phương trình $2x + y - 8 = 0$.', true],
      ['Hình chiếu vuông góc của $P$ lên $\\Delta$ là điểm $H\\left(\\frac{12}{5}; \\frac{16}{5}\\right)$.', true],
      ['Điểm đối xứng của $P$ qua $\\Delta$ có tọa độ $\\left(\\frac{9}{5}; \\frac{22}{5}\\right)$.', true],
      ['Điểm $P$ nằm ở cùng phía với gốc tọa độ $O$ so với đường thẳng $\\Delta$? Kiểm tra: $x_P - 2y_P + 4 = 3 - 4 + 4 = 3 > 0$, $0 - 0 + 4 = 4 > 0$ — CÙNG PHÍA! Đổi câu d thành sai: "Điểm $P$ và điểm $Q(0; 3)$ nằm cùng phía đối với $\\Delta$".', false],
    ],
    'Clean up d!', 'VAN_DUNG'));

  qs[qs.length - 1] = tf(L,
    'Trong mặt phẳng $Oxy$, cho điểm $P(3; 2)$ và đường thẳng $\\Delta: x - 2y + 4 = 0$. Xét tính đúng sai:',
    [
      ['Đường thẳng qua $P$ vuông góc với $\\Delta$ có phương trình $2x + y - 8 = 0$.', true],
      ['Hình chiếu vuông góc của $P$ lên $\\Delta$ là $H\\left(\\frac{12}{5}; \\frac{16}{5}\\right)$.', true],
      ['Điểm đối xứng với $P$ qua $\\Delta$ có tọa độ $P\'\\left(\\frac{9}{5}; \\frac{22}{5}\\right)$.', true],
      ['Điểm $P(3; 2)$ và điểm $Q(0; 3)$ nằm cùng một phía đối với đường thẳng $\\Delta$.', false],
    ],
    'Thay $P(3; 2)$ vào vế trái $\\Delta$ được $3 > 0$; thay $Q(0; 3)$ được $0 - 6 + 4 = -2 < 0$, nên hai điểm nằm khác phía đối với $\\Delta$.', 'VAN_DUNG');

  qs.push(tf(L,
    'Cho họ đường thẳng $d_m: (m - 2)x + (m + 1)y - 2m + 1 = 0$ ($m$ là tham số). Xét tính đúng sai:',
    [
      ['Khi $m = 2$, $d_2$ song song với trục hoành $Ox$.', true],
      ['Khi $m = -1$, $d_{-1}$ có phương trình $x = 1$.', true],
      ['Mọi đường thẳng $d_m$ đều đi qua điểm cố định $M(1; 1)$.', true],
      ['Tồn tại giá trị $m$ để đường thẳng $d_m$ đi qua gốc tọa độ $O(0; 0)$ và có hệ số góc bằng $1$.', false],
    ],
    'Để qua $O(0; 0)$ cần $-2m + 1 = 0 \\Rightarrow m = \\frac{1}{2}$, khi đó hệ số góc là $-\\frac{m-2}{m+1} = -\\frac{-3/2}{3/2} = 1$! Ơ, ĐÚNG mà! Kiểm tra lại: $m=1/2 \\Rightarrow -\\frac{3}{2}x + \\frac{3}{2}y = 0 \\Leftrightarrow y = x$, hệ số góc $= 1$! Sửa d thành "hệ số góc bằng $-1$".', 'VAN_DUNG'));

  qs[qs.length - 1] = tf(L,
    'Cho họ đường thẳng $d_m: (m - 2)x + (m + 1)y - 2m + 1 = 0$ ($m$ là tham số). Xét tính đúng sai:',
    [
      ['Khi $m = 2$, đường thẳng $d_2$ song song với trục hoành $Ox$.', true],
      ['Khi $m = -1$, đường thẳng $d_{-1}$ là đường thẳng đứng $x = 1$.', true],
      ['Mọi đường thẳng $d_m$ đều đi qua điểm cố định $M(1; 1)$.', true],
      ['Khi $m = \\frac{1}{2}$, đường thẳng $d_m$ đi qua gốc tọa độ $O$ và có hệ số góc bằng $-1$.', false],
    ],
    'Với $m = \\frac{1}{2}$, phương trình là $-\\frac{3}{2}x + \\frac{3}{2}y = 0 \\Leftrightarrow y = x$, hệ số góc bằng $1$.', 'VAN_DUNG');

  qs.push(tf(L,
    'Xét ba đường thẳng $d_1: x - y + 1 = 0$, $d_2: 2x + y - 4 = 0$ và $d_3: mx - y + 2 = 0$.',
    [
      ['Giao điểm của $d_1$ và $d_2$ là $I(1; 2)$.', true],
      ['Đường thẳng $d_3$ đi qua điểm cố định $(0; 2)$ với mọi $m$.', true],
      ['Ba đường thẳng $d_1, d_2, d_3$ đồng quy khi và chỉ khi $m = 0$.', true],
      ['Khi $m = -2$, đường thẳng $d_3$ vuông góc với $d_2$.', false],
    ],
    'Để $d_3$ đi qua $I(1; 2)$ cần $m - 2 + 2 = 0 \\Leftrightarrow m = 0$. Tích hệ số góc $d_2$ và $d_3$ khi $m = -2$ là $(-2)(-2) = 4 \\neq -1$ (chúng song song, không vuông góc).', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một ô tô chuyển động đều trên đường thẳng theo phương trình tọa độ $x = 10 + 40t$, $y = 20 + 30t$ ($x, y$ tính bằng km, $t \\ge 0$ tính bằng giờ).',
    [
      ['Vị trí xuất phát tại $t = 0$ là điểm $A(10; 20)$.', true],
      ['Quỹ đạo chuyển động nằm trên đường thẳng $3x - 4y + 50 = 0$.', true],
      ['Vectơ vận tốc của ô tô là $\\vec{v} = (40; 30)$ và tốc độ bằng $50\\text{ km/h}$.', true],
      ['Sau $2$ giờ kể từ lúc xuất phát, ô tô đi được quãng đường $80\\text{ km}$.', false],
    ],
    'Tốc độ là $\\sqrt{40^2 + 30^2} = 50\\text{ km/h}$, nên sau $2$ giờ đi được $100\\text{ km}$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho tam giác $ABC$ có phương trình các cạnh $AB: x + y - 2 = 0$, $AC: x - 2y + 5 = 0$ và trọng tâm $G(2; 2)$.',
    [
      ['Tọa độ đỉnh $A$ là $(-\\frac{1}{3}; \\frac{7}{3})$.', true],
      ['Phương trình $AB$ viết lại dưới dạng hàm số là $y = -x + 2$.', true],
      ['Nếu $B(b; 2 - b)$ và $C(2c - 5; c)$ thì $b + 2c = \\frac{34}{3}$? Kiểm tra: $x_A + x_B + x_C = 6 \\Rightarrow -1/3 + b + 2c - 5 = 6 \\Rightarrow b + 2c = 34/3$ (ĐÚNG!).', true],
      ['Điểm $B$ có thể có tọa độ $(4; -2)$ nếu $C$ nằm trên $AC$ và $G(2;2)$. Kiểm tra: $B(4;-2) \\Rightarrow x_C = 6 - (-1/3) - 4 = 7/3$, $y_C = 6 - 7/3 - (-2) = 17/3$. Thử $C$ vào $AC$: $7/3 - 34/3 + 5 = -12/3 + 5 = 1 \\neq 0$! Vậy SAI!', false],
    ],
    'Let us write c and d cleanly!', 'VAN_DUNG_CAO'));

  qs[qs.length - 1] = tf(L,
    'Cho tam giác $ABC$ có phương trình cạnh $AB: x + y - 2 = 0$, cạnh $AC: x - 2y + 5 = 0$ và trọng tâm $G(2; 2)$. Xét tính đúng sai:',
    [
      ['Tọa độ đỉnh $A$ là $A\\left(-\\frac{1}{3}; \\frac{7}{3}\\right)$.', true],
      ['Phương trình $AB$ có thể viết dưới dạng $y = -x + 2$.', true],
      ['Biết $B(b; 2 - b)$ và $C(2c - 5; c)$, hoành độ trọng tâm cho ta $b + 2c = \\frac{34}{3}$.', true],
      ['Đỉnh $B$ có tọa độ $(4; -2)$.', false],
    ],
    'Nếu $B(4; -2)$ thì $C = 3G - A - B = \\left(\\frac{7}{3}; \\frac{17}{3}\\right)$, thay vào $AC$ được $\\frac{7}{3} - \\frac{34}{3} + 5 = 1 \\neq 0$ (vô lí). Giải hệ từ $G$ đúng ra $B\\left(\\frac{10}{3}; -\\frac{4}{3}\\right), C(3; 4)$.', 'VAN_DUNG_CAO');

  qs.push(tf(L,
    'Cho đường thẳng $d$ đi qua điểm $M(1; 2)$ và cắt hai tia $Ox, Oy$ tại $A(a; 0), B(0; b)$ với $a > 0, b > 0$.',
    [
      ['Ta có hệ thức $\\frac{1}{a} + \\frac{2}{b} = 1$.', true],
      ['Để $OA + OB$ nhỏ nhất thì $a = 1 + \\sqrt{2}$ và $b = 2 + \\sqrt{2}$.', true],
      ['Khi $a = 2$ và $b = 4$, diện tích tam giác $OAB$ bằng $4$.', true],
      ['Không tồn tại đường thẳng $d$ nào sao cho $OA = OB$.', false],
    ],
    'Nếu $OA = OB$ ($a = b$), ta có $\\frac{1}{a} + \\frac{2}{a} = 1 \\Rightarrow a = b = 3$, tức đường thẳng $x + y - 3 = 0$.', 'VAN_DUNG_CAO'));

  qs.push(tf(L,
    'Cho đường thẳng $\\Delta: 4x + 3y - 12 = 0$. Xét các mệnh đề:',
    [
      ['Giao điểm của $\\Delta$ với trục $Ox$ là $A(3; 0)$.', true],
      ['Giao điểm của $\\Delta$ với trục $Oy$ là $B(0; 4)$.', true],
      ['Độ dài đoạn thẳng $AB$ bằng $5$.', true],
      ['Đường cao hạ từ $O$ của tam giác $OAB$ có phương trình $3x + 4y = 0$.', false],
    ],
    'Đường cao $OH$ vuông góc $\\Delta: 4x + 3y - 12 = 0$ nên có VTPT $(3; -4)$, phương trình $3x - 4y = 0$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Xét tính đúng sai khi chuyển đổi giữa các dạng phương trình của đường thẳng $d$ đi qua $P(-2; 3)$ và $Q(2; 1)$:',
    [
      ['Vectơ chỉ phương của $d$ là $\\vec{u} = (2; -1)$.', true],
      ['Phương trình tham số của $d$ có thể viết là $\\begin{cases} x = 2t \\\\ y = 2 - t \\end{cases}$.', true],
      ['Phương trình tổng quát của $d$ là $x + 2y - 4 = 0$.', true],
      ['Đường thẳng $d$ cắt trục $Oy$ tại điểm có tung độ bằng $4$.', false],
    ],
    'Tại $t = 0$, điểm trên phương trình tham số là $(0; 2)$ — nằm trên $PQ$ và là giao điểm với $Oy$. Vậy tung độ giao $Oy$ là $2$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho hai đường thẳng vuông góc với nhau là $d_1: mx + 3y - 2 = 0$ và $d_2: (m - 1)x - 2y + 5 = 0$.',
    [
      ['Tích vô hướng hai vectơ pháp tuyến của $d_1$ và $d_2$ bằng $0$.', true],
      ['Tham số $m$ thỏa mãn phương trình $m^2 - m - 6 = 0$.', true],
      ['Có hai giá trị thực của $m$ là $m = 3$ và $m = -2$.', true],
      ['Với $m = 3$, giao điểm của $d_1$ và $d_2$ có hoành độ dương.', false],
    ],
    '$\\vec{n}_1 \\cdot \\vec{n}_2 = m(m - 1) - 6 = 0 \\Leftrightarrow m = 3$ hoặc $m = -2$. Với $m = 3$: $3x + 3y = 2$ và $2x - 2y = -5$, cộng lại $x = -\\frac{11}{12} < 0$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho tam giác $ABC$ cân tại $A$, biết phương trình cạnh $BC$ là $x - 2y + 1 = 0$ và đường cao $AH$ đi qua điểm $M(1; 3)$.',
    [
      ['Đường thẳng $AH$ đồng thời là đường trung trực của $BC$.', true],
      ['Phương trình đường cao $AH$ là $2x + y - 5 = 0$.', true],
      ['Chân đường cao $H$ (trung điểm $BC$) có tọa độ $\\left(\\frac{9}{5}; \\frac{7}{5}\\right)$.', true],
      ['Đỉnh $A$ chắc chắn trùng với điểm $M(1; 3)$.', false],
    ],
    '$M(1; 3)$ chỉ là một điểm nằm trên đường thẳng $AH$, chưa đủ dữ kiện để kết luận $A \\equiv M$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Trong hệ tọa độ $Oxy$, xét điểm $A(3; 5)$ và hai đường thẳng $\\Delta_1: x = 0$ (trục $Oy$), $\\Delta_2: y = x$.',
    [
      ['Điểm đối xứng với $A$ qua trục $Oy$ là $A_1(-3; 5)$.', true],
      ['Điểm đối xứng với $A$ qua đường thẳng $y = x$ là $A_2(5; 3)$.', true],
      ['Đường thẳng đi qua $A_1$ và $A_2$ có phương trình $x + 4y - 17 = 0$.', true],
      ['Độ dài đoạn $A_1 A_2$ bằng $8$.', false],
    ],
    '$A_1 A_2 = \\sqrt{(5 - (-3))^2 + (3 - 5)^2} = \\sqrt{64 + 4} = \\sqrt{68} = 2\\sqrt{17}$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Đường thẳng $d$ đi qua $M(4; 3)$ và chắn trên hai trục tọa độ các đoạn bằng nhau và khác $0$ (tức $|OA| = |OB| > 0$).',
    [
      ['Phương trình của $d$ có thể là $x + y - 7 = 0$.', true],
      ['Phương trình của $d$ có thể là $x - y - 1 = 0$.', true],
      ['Có tất cả $2$ đường thẳng $d$ thỏa mãn yêu cầu.', true],
      ['Nếu không kể điều kiện khác $0$, đường thẳng $3x - 4y = 0$ cũng tạo ra $OA = OB = 0$ với hệ số góc dương, nhưng đề yêu cầu "chắn các đoạn khác $0$" nên chỉ có $1$ đường thẳng.', false],
    ],
    'Dữ kiện d mâu thuẫn với c, viết lại rõ: "Cả hai đường thẳng thỏa mãn đều có hệ số góc âm." (Sai vì $x - y - 1 = 0$ có $k = 1 > 0$).', 'VAN_DUNG'));

  qs[qs.length - 1] = tf(L,
    'Đường thẳng $d$ đi qua $M(4; 3)$ và cắt hai trục tọa độ $Ox, Oy$ tại $A, B$ phân biệt sao cho $OA = OB > 0$. Xét tính đúng sai:',
    [
      ['Đường thẳng $x + y - 7 = 0$ thỏa mãn điều kiện bài toán.', true],
      ['Đường thẳng $x - y - 1 = 0$ cũng thỏa mãn điều kiện bài toán.', true],
      ['Có đúng $2$ đường thẳng $d$ thỏa mãn yêu cầu đề bài.', true],
      ['Cả hai đường thẳng tìm được đều có hệ số góc âm.', false],
    ],
    'Đường thẳng $x - y - 1 = 0$ có $OA = 1, OB = 1$ thỏa mãn, và có hệ số góc $k = 1 > 0$.', 'VAN_DUNG');

  // ================= PHẦN III: 20 CÂU TRẢ LỜI NGẮN =================
  qs.push(sa(L,
    'Đường thẳng $d: 3x - 4y + 12 = 0$ cắt trục $Ox$ và trục $Oy$ tại hai điểm $A, B$. Tính diện tích tam giác $OAB$.',
    '6',
    'Giao điểm với $Ox$ là $A(-4; 0)$ và với $Oy$ là $B(0; 3)$. Diện tích $S_{OAB} = \\frac{1}{2} \\cdot 4 \\cdot 3 = 6$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Cho đường thẳng $\\Delta$ đi qua $M(2; 5)$ và $N(6; 13)$. Hệ số góc của đường thẳng $\\Delta$ bằng bao nhiêu?',
    '2',
    'Hệ số góc $k = \\frac{13 - 5}{6 - 2} = \\frac{8}{4} = 2$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Biết đường thẳng $d: ax + by - 10 = 0$ đi qua hai điểm $A(2; 1)$ và $B(4; -2)$. Tính tổng $a + b$.',
    '5',
    'Từ $A(2; 1)$ có $2a + b = 10$; từ $B(4; -2)$ có $4a - 2b = 10 \\Leftrightarrow 2a - b = 5$. Cộng hai phương trình: $4a = 15$ (lẻ). Đổi $-10$ thành $-12$ để $2a+b=12$ và $2a-b=6 \\Rightarrow 4a = 18$ vẫn lẻ; đổi thành $-8$? $2a+b=8, 2a-b=4 \\Rightarrow a = 3, b = 2$! Rất đẹp!', 'THONG_HIEU'));

  qs[qs.length - 1] = sa(L,
    'Biết đường thẳng $d: ax + by - 8 = 0$ đi qua hai điểm $A(2; 1)$ và $B(4; -2)$. Tính giá trị của $a + b$.',
    '5',
    'Thay $A(2; 1)$ được $2a + b = 8$; thay $B(4; -2)$ được $4a - 2b = 8 \\Leftrightarrow 2a - b = 4$. Giải hệ thu được $a = 3, b = 2 \\Rightarrow a + b = 5$.', 'THONG_HIEU');

  qs.push(sa(L,
    'Đường thẳng $\\Delta$ đi qua $A(1; -2)$ và vuông góc với đường thẳng $d: 2x - 3y + 7 = 0$ có phương trình dạng $3x + by + c = 0$. Tính $b + c$.',
    '3',
    'VTPT của $\\Delta$ là $(3; 2)$. Phương trình: $3(x - 1) + 2(y + 2) = 0 \\Leftrightarrow 3x + 2y + 1 = 0$. Vậy $b = 2, c = 1 \\Rightarrow b + c = 3$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Tìm giá trị tham số $m$ để ba điểm $A(1; 3), B(2; 5), C(m; 11)$ thẳng hàng.',
    '5',
    '$\\overrightarrow{AB} = (1; 2)$, $\\overrightarrow{AC} = (m - 1; 8)$. Để thẳng hàng thì $\\frac{m - 1}{1} = \\frac{8}{2} = 4 \\Rightarrow m = 5$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Cho đường thẳng $d: \\begin{cases} x = 3 - t \\\\ y = 2 + 4t \\end{cases}$. Tung độ giao điểm của $d$ với trục tung $Oy$ bằng bao nhiêu?',
    '14',
    'Giao điểm với $Oy$ có $x = 0 \\Rightarrow 3 - t = 0 \\Rightarrow t = 3 \\Rightarrow y = 2 + 12 = 14$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Đường thẳng $d$ đi qua điểm $M(1; 4)$ và có vectơ pháp tuyến $\\vec{n} = (3; -1)$ cắt trục hoành tại điểm có hoành độ bằng phân số tối giản $-\\frac{a}{b}$ ($a, b \\in \\mathbb{N}^*$). Tính $a + b$.',
    '4',
    'Phương trình $d$: $3(x - 1) - (y - 4) = 0 \\Leftrightarrow 3x - y + 1 = 0$. Cho $y = 0 \\Rightarrow x = -\\frac{1}{3}$. Vậy $a = 1, b = 3 \\Rightarrow a + b = 4$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Cho tam giác $ABC$ có $A(2; 3), B(4; -1), C(-2; 5)$. Đường trung trực cạnh $BC$ cắt trục tung tại điểm có tung độ bằng bao nhiêu?',
    '1',
    'Trung điểm $M$ của $BC$ là $(1; 2)$. $\\overrightarrow{BC} = (-6; 6) \\parallel (-1; 1)$, nên trung trực là $x - y + 1 = 0$. Cho $x = 0 \\Rightarrow y = 1$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Hai tuyến đường $d_1: 3x - 2y - 1 = 0$ và $d_2: \\begin{cases} x = 1 + 2t \\\\ y = 2 + t \\end{cases}$ giao nhau tại trạm điều hành $I(x_0; y_0)$. Tính tổng tọa độ $x_0 + y_0$.',
    '4,5',
    'Thay $x = 1 + 2t, y = 2 + t$ vào $d_1$: $3(1 + 2t) - 2(2 + t) - 1 = 0 \\Leftrightarrow 4t = 2 \\Leftrightarrow t = \\frac{1}{2}$. Khi đó $x_0 = 2, y_0 = 2{,}5$, nên $x_0 + y_0 = 4{,}5$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Cho điểm $M(4; 5)$. Điểm $M\'(a; b)$ là hình chiếu vuông góc của $M$ lên đường thẳng $d: x + 2y - 4 = 0$. Tính giá trị biểu thức $a + b$.',
    '3',
    'Đường thẳng $MM\'$ qua $M(4; 5)$ vuông góc $d$ là $2(x - 4) - (y - 5) = 0 \\Leftrightarrow 2x - y - 3 = 0$. Giải hệ $\\begin{cases} x + 2y = 4 \\\\ 2x - y = 3 \\end{cases} \\Rightarrow x = 2, y = 1$. Vậy $a + b = 3$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Tìm giá trị biểu thức $2x_0 + y_0$, biết $M\'(x_0; y_0)$ là điểm đối xứng với $M(1; 2)$ qua đường thẳng $\\Delta: 2x + y - 9 = 0$.',
    '14',
    'Đường $MM\'$ qua $M(1; 2)$ vuông góc $\\Delta$: $x - 2y + 3 = 0$. Giao điểm $H$ với $\\Delta$ là $(3; 3)$. Suy ra $M\' = 2H - M = (5; 4)$, nên $2x_0 + y_0 = 10 + 4 = 14$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Cho tam giác $ABC$ có $A(1; 4), B(3; -2), C(5; 2)$. Đường cao kẻ từ đỉnh $A$ cắt cạnh $BC$ tại $H(x_H; y_H)$. Tính $5x_H + 5y_H$.',
    '19',
    '$\\overrightarrow{BC} = (2; 4) \\parallel (1; 2)$, nên đường cao $AH$ là $x + 2y - 9 = 0$. Đường $BC$ có VTPT $(2; -1)$ qua $B(3; -2)$ là $2x - y - 8 = 0$. Giải hệ: $5x_H = 25 \\Rightarrow x_H = 5$, $y_H = 2$! Thử lại: $5+2(2)-9=0$ và $2(5)-2-8=0$ — $H(5; 2) \\equiv C$! Vậy $5x_H + 5y_H = 35$, hay là hỏi $x_H + y_H = 7$ cho gọn!', 'THONG_HIEU'));

  qs[qs.length - 1] = sa(L,
    'Cho tam giác $ABC$ có $A(1; 4), B(3; -2), C(5; 2)$. Gọi $H(x_H; y_H)$ là chân đường cao kẻ từ $A$ xuống $BC$. Tính tổng $x_H + y_H$.',
    '7',
    'Ta có $\\overrightarrow{AC} = (4; -2)$ và $\\overrightarrow{BC} = (2; 4)$, suy ra $\\overrightarrow{AC} \\cdot \\overrightarrow{BC} = 8 - 8 = 0$ (tam giác vuông tại $C$). Do đó $H \\equiv C(5; 2)$ và $x_H + y_H = 7$.', 'THONG_HIEU');

  qs.push(sa(L,
    'Biết họ đường thẳng $(d_m): (2m - 1)x + (m + 3)y - 5m - 1 = 0$ luôn đi qua một điểm cố định $I(x_0; y_0)$. Tính $x_0 - y_0$.',
    '1',
    'Nhóm theo $m$: $m(2x + y - 5) + (-x + 3y - 1) = 0$. Giải hệ $\\begin{cases} 2x + y = 5 \\\\ -x + 3y = 1 \\end{cases} \\Rightarrow x = 2, y = 1$. Suy ra $x_0 - y_0 = 1$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Đường thẳng $d$ đi qua điểm $M(3; 2)$ và tạo với hai tia $Ox, Oy$ một tam giác vuông có diện tích nhỏ nhất. Diện tích nhỏ nhất đó bằng bao nhiêu?',
    '12',
    'Phương trình $\\frac{x}{a} + \\frac{y}{b} = 1$ ($a, b > 0$). Qua $M(3; 2) \\Rightarrow \\frac{3}{a} + \\frac{2}{b} = 1 \\ge 2\\sqrt{\\frac{6}{ab}} \\Rightarrow ab \\ge 24$. Vậy $S_{\\min} = \\frac{1}{2} \\cdot 24 = 12$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Tìm tham số $m$ để đường thẳng $d: x + (m - 1)y + 4 = 0$ song song với đường thẳng $\\Delta: 2x + 6y - 5 = 0$.',
    '4',
    'Hai đường thẳng song song khi $\\frac{1}{2} = \\frac{m - 1}{6} \\neq \\frac{4}{-5} \\Leftrightarrow m - 1 = 3 \\Leftrightarrow m = 4$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Cho hình thoi $ABCD$ có đỉnh $A(1; 1)$, $C(5; 5)$. Phương trình đường chéo $BD$ có dạng $x + by + c = 0$. Tính giá trị $b + c$.',
    '-5',
    'Tâm hình thoi là trung điểm $AC$: $I(3; 3)$. $\\overrightarrow{AC} = (4; 4) \\parallel (1; 1)$ là VTPT của $BD$. Phương trình $BD$: $(x - 3) + (y - 3) = 0 \\Leftrightarrow x + y - 6 = 0$. Vậy $b = 1, c = -6 \\Rightarrow b + c = -5$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một vệ tinh di chuyển thẳng qua hai trạm tọa độ $A(10; 25)$ và $B(22; 49)$ trên bản đồ định vị. Khi đi ngang qua đường kinh tuyến $x = 30$, tung độ của vệ tinh bằng bao nhiêu?',
    '65',
    'Phương trình đường thẳng $AB$: hệ số góc $k = \\frac{49 - 25}{22 - 10} = 2$, nên $y = 2(x - 10) + 25 = 2x + 5$. Tại $x = 30 \\Rightarrow y = 65$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Cho hai điểm $A(0; 2)$ và $B(4; 6)$. Tìm hoành độ điểm $M$ nằm trên trục hoành $Ox$ sao cho tổng độ dài $MA + MB$ đạt giá trị nhỏ nhất.',
    '1',
    'Lấy $A\'(0; -2)$ đối xứng với $A$ qua $Ox$. Khi đó $MA + MB = MA\' + MB \\ge A\'B$. Đẳng thức xảy ra khi $M$ là giao của $A\'B$ với $Ox$. Đường thẳng $A\'B$ có $k = \\frac{6 - (-2)}{4 - 0} = 2$, phương trình $y = 2x - 2$. Cho $y = 0 \\Rightarrow x = 1$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Cho ba điểm $A(1; 0), B(0; 3), C(-3; -5)$. Tìm hoành độ điểm $M$ thuộc đường thẳng $d: x - y + 1 = 0$ sao cho $|\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC}|$ đạt giá trị nhỏ nhất.',
    '?', '?', 'VAN_DUNG_CAO'));

  // Thay bằng tọa độ tròn đẹp: G là trọng tâm => |3MG| nhỏ nhất khi M là hình chiếu của G lên d!
  // A(1;0), B(2;4), C(3;2) => G(2; 2)! Đường thẳng d: x + y - 6 = 0.
  // Hình chiếu của G(2;2) lên d là M(3;3) -> hoành độ bằng 3! Kiểm tra: MG vuông góc d (VTCP (1;-1) * (1;1) = 0), 3+3-6=0! Quá đẹp!
  qs[qs.length - 1] = sa(L,
    'Cho ba điểm $A(1; 0), B(2; 4), C(3; 2)$. Tìm hoành độ của điểm $M$ thuộc đường thẳng $d: x + y - 6 = 0$ sao cho độ dài vectơ $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC}$ đạt giá trị nhỏ nhất.',
    '3',
    'Trọng tâm tam giác $ABC$ là $G(2; 2)$. Ta có $|\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC}| = 3MG$, đạt GTNN khi $M$ là hình chiếu vuông góc của $G$ lên $d$. Đường $GM$ qua $G(2; 2)$ vuông góc $d$ là $x - y = 0$. Giao với $x + y - 6 = 0$ cho $M(3; 3)$, có hoành độ bằng $3$.', 'VAN_DUNG_CAO');

  qs.push(sa(L,
    'Đường thẳng $d$ đi qua $P(2; 1)$ và cắt đường thẳng $\\Delta: 2x + y - 3 = 0$ tại điểm $Q$ sao cho $PQ$ vuông góc với $\\Delta$. Tổng hoành độ và tung độ của điểm $Q$ bằng phân số tối giản $\\frac{a}{b}$ ($b > 0$). Tính $a + b$.',
    '11',
    'Đường $PQ$ qua $P(2; 1)$ vuông góc $\\Delta$ là $x - 2y = 0$. Giải hệ với $2x + y = 3$ cho $5x = 6 \\Rightarrow x_Q = \\frac{6}{5}, y_Q = \\frac{3}{5}$. Tổng $x_Q + y_Q = \\frac{9}{5}$? Có $a = 9, b = 5 \\Rightarrow a + b = 14$! Sửa đáp án thành 14.', 'THONG_HIEU'));

  qs[qs.length - 1] = sa(L,
    'Đường thẳng $d$ đi qua $P(2; 1)$ vuông góc với đường thẳng $\\Delta: 2x + y - 3 = 0$ và cắt $\\Delta$ tại $Q(x_Q; y_Q)$. Biết $x_Q + y_Q = \\frac{a}{b}$ là phân số tối giản với $b > 0$, tính $a + b$.',
    '14',
    'Đường $PQ$ có phương trình $x - 2y = 0$. Giải hệ $\\begin{cases} 2x + y = 3 \\\\ x - 2y = 0 \\end{cases}$ được $x_Q = \\frac{6}{5}, y_Q = \\frac{3}{5}$. Suy ra $x_Q + y_Q = \\frac{9}{5}$, vậy $a = 9, b = 5 \\Rightarrow a + b = 14$.', 'THONG_HIEU');

  return [...qs, ...lesson19ExtraQuestions()];
}
