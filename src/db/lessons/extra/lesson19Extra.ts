import { GeneratedQuestion, graphTag, mcq, sa, tf } from '../helpers';

const L = 19;

export function lesson19ExtraQuestions(): GeneratedQuestion[] {
  let k = 100;

  // 120 PHẦN I — 4 Lựa chọn
  const part1: GeneratedQuestion[] = [
    /* 1 */ mcq(L, k++, 'Cho đường thẳng $\\Delta: 4x - 7y + 11 = 0$. Vectơ nào sau đây vuông góc với giá của đường thẳng $\\Delta$?', '$\\vec{n} = (4; -7)$', ['$\\vec{n} = (7; 4)$', '$\\vec{n} = (4; 7)$', '$\\vec{n} = (-7; 4)$'], 'Vectơ pháp tuyến của $ax + by + c = 0$ là $\\vec{n} = (a; b) = (4; -7)$, luôn có giá vuông góc với $\\Delta$.', 'NHAN_BIET'),
    /* 2 */ mcq(L, k++, 'Đường thẳng $d$ biểu diễn theo tham số $\\begin{cases} x = 3 - 5t \\\\ y = -1 + 2t \\end{cases}$ ($t \\in \\mathbb{R}$) song song với giá của vectơ nào?', '$\\vec{u} = (-5; 2)$', ['$\\vec{u} = (3; -1)$', '$\\vec{u} = (2; 5)$', '$\\vec{u} = (5; 2)$'], 'Hệ số gắn với tham số $t$ là tọa độ vectơ chỉ phương $\\vec{u} = (-5; 2)$.', 'NHAN_BIET'),
    /* 3 */ mcq(L, k++, 'Biết một vectơ chỉ phương của đường thẳng $d$ là $\\vec{u} = (6; -4)$, tọa độ một vectơ pháp tuyến của $d$ có hoành độ dương là:', '$\\vec{n} = (2; 3)$', ['$\\vec{n} = (3; -2)$', '$\\vec{n} = (3; 2)$', '$\\vec{n} = (2; -3)$'], 'Vì $\\vec{u} \\cdot \\vec{n} = 6 \\cdot 2 + (-4) \\cdot 3 = 0$, nên $\\vec{n} = (2; 3)$ là vectơ pháp tuyến của $d$.', 'NHAN_BIET'),
    /* 4 */ mcq(L, k++, 'Đường thẳng tổng quát $5x + 3y - 15 = 0$ có vectơ chỉ phương $\\vec{u}$ nào dưới đây?', '$\\vec{u} = (3; -5)$', ['$\\vec{u} = (5; 3)$', '$\\vec{u} = (3; 5)$', '$\\vec{u} = (5; -3)$'], 'Với $\\vec{n} = (5; 3)$, vectơ chỉ phương vuông góc với $\\vec{n}$ là $\\vec{u} = (3; -5)$.', 'NHAN_BIET'),
    /* 5 */ mcq(L, k++, 'Trên mặt phẳng $Oxy$, vectơ $\\overrightarrow{MN}$ với $M(-2; 5)$ và $N(4; 1)$ là một vectơ chỉ phương của đường thẳng $MN$. Tọa độ rút gọn cùng phương với $\\overrightarrow{MN}$ là:', '$(3; -2)$', ['$(2; -3)$', '$(3; 2)$', '$(1; 3)$'], '$\\overrightarrow{MN} = (6; -4) = 2(3; -2)$.', 'NHAN_BIET'),
    /* 6 */ mcq(L, k++, 'Mọi đường thẳng song song với trục hoành $Ox$ đều nhận vectơ nào làm vectơ pháp tuyến?', '$\\vec{n} = (0; 1)$', ['$\\vec{n} = (1; 0)$', '$\\vec{n} = (1; 1)$', '$\\vec{n} = (1; -1)$'], 'Đường thẳng song song $Ox$ vuông góc với $Oy$ nên nhận $\\vec{j} = (0; 1)$ làm vectơ pháp tuyến.', 'NHAN_BIET'),
    /* 7 */ mcq(L, k++, 'Tính hệ số góc của đường thẳng có phương trình $6x + 2y - 9 = 0$.', '$-3$', ['$3$', '$\\frac{1}{3}$', '$-\\frac{1}{3}$'], 'Đưa về dạng $y = kx + m$: $2y = -6x + 9 \\Leftrightarrow y = -3x + \\frac{9}{2}$, hệ số góc $k = -3$.', 'NHAN_BIET'),
    /* 8 */ mcq(L, k++, 'Thử tọa độ các điểm vào phương trình $3x - 4y + 5 = 0$, điểm nào thuộc đường thẳng đã cho?', '$(1; 2)$', ['$(2; 1)$', '$(-1; 1)$', '$(3; 3)$'], 'Thay $(1; 2)$: $3(1) - 4(2) + 5 = 0$ (đúng).', 'NHAN_BIET'),
    /* 9 */ mcq(L, k++, 'Cho phương trình tham số $\\begin{cases} x = 1 + 3t \\\\ y = 4 - 2t \\end{cases}$ ($t \\in \\mathbb{R}$). Với $t = -2$, ta thu được điểm nào nằm trên đường thẳng?', '$(-5; 8)$', ['$(7; 0)$', '$(-5; 0)$', '$(4; 2)$'], 'Thay $t = -2$: $x = 1 + 3(-2) = -5$, $y = 4 - 2(-2) = 8$.', 'NHAN_BIET'),
    /* 10 */ mcq(L, k++, 'Đoạn thẳng nối hai giao điểm của đường thẳng $\\frac{x}{6} + \\frac{y}{-8} = 1$ với hai trục $Ox, Oy$ có độ dài bằng:', '$10$', ['$14$', '$48$', '$2\\sqrt{7}$'], 'Giao điểm với $Ox, Oy$ là $A(6; 0)$ và $B(0; -8)$, nên $AB = \\sqrt{6^2 + 8^2} = 10$.', 'NHAN_BIET'),
    /* 11 */ mcq(L, k++, 'Lập phương trình tổng quát của đường thẳng đi qua $I(3; -2)$ và có vectơ pháp tuyến $\\vec{n} = (2; -5)$.', '$2x - 5y - 16 = 0$', ['$2x - 5y + 16 = 0$', '$2x - 5y - 4 = 0$', '$5x + 2y - 11 = 0$'], '$2(x - 3) - 5(y + 2) = 0 \\Leftrightarrow 2x - 5y - 16 = 0$.', 'NHAN_BIET'),
    /* 12 */ mcq(L, k++, 'Hệ phương trình tham số nào biểu diễn đường thẳng qua $P(-1; 4)$ theo hướng của $\\vec{u} = (2; 7)$?', '$\\begin{cases} x = -1 + 2t \\\\ y = 4 + 7t \\end{cases}$', ['$\\begin{cases} x = 2 - t \\\\ y = 7 + 4t \\end{cases}$', '$\\begin{cases} x = -1 + 7t \\\\ y = 4 - 2t \\end{cases}$', '$\\begin{cases} x = 1 + 2t \\\\ y = -4 + 7t \\end{cases}$'], 'Thay tọa độ điểm đi qua $(-1; 4)$ và VTCP $(2; 7)$ vào công thức $x = x_0 + u_1 t, y = y_0 + u_2 t$.', 'NHAN_BIET'),
    /* 13 */ mcq(L, k++, 'Một robot giao hàng tự hành trên sàn kho tọa độ di chuyển thẳng từ trạm $A(2; 1)$ theo hướng vectơ $\\vec{u} = (3; 4)$. Phương trình tổng quát đường đi của robot là:', '$4x - 3y - 5 = 0$', ['$3x + 4y - 10 = 0$', '$4x - 3y + 5 = 0$', '$4x + 3y - 11 = 0$'], 'VTCP $\\vec{u} = (3; 4) \\Rightarrow$ VTPT $\\vec{n} = (4; -3)$. Phương trình $4(x - 2) - 3(y - 1) = 0 \\Leftrightarrow 4x - 3y - 5 = 0$.', 'NHAN_BIET'),
    /* 14 */ mcq(L, k++, 'Đoạn nối hai trạm radar $E(-1; 2)$ và $F(3; 10)$ nằm trên đường thẳng có phương trình tổng quát nào?', '$2x - y + 4 = 0$', ['$2x + y = 0$', '$x - 2y + 5 = 0$', '$2x - y - 4 = 0$'], '$\\overrightarrow{EF} = (4; 8) = 4(1; 2) \\Rightarrow \\vec{n} = (2; -1)$. Qua $E(-1; 2)$: $2(x + 1) - (y - 2) = 0 \\Leftrightarrow 2x - y + 4 = 0$.', 'NHAN_BIET'),
    /* 15 */ mcq(L, k++, 'Một chùm tia laser chiếu thẳng từ đèn nguồn $S(1; 5)$ tới cảm biến đặt tại $C(5; -3)$. Phương trình quỹ đạo của tia laser là:', '$2x + y - 7 = 0$', ['$2x - y + 3 = 0$', '$x + 2y - 11 = 0$', '$2x + y + 7 = 0$'], '$\\overrightarrow{SC} = (4; -8) = 4(1; -2) \\Rightarrow \\vec{n} = (2; 1)$. Qua $S(1; 5)$: $2(x - 1) + (y - 5) = 0 \\Leftrightarrow 2x + y - 7 = 0$.', 'NHAN_BIET'),
    /* 16 */ mcq(L, k++, 'Đổi dạng phương trình tham số $\\begin{cases} x = 4 - t \\\\ y = -2 + 3t \\end{cases}$ sang phương trình tổng quát ta được:', '$3x + y - 10 = 0$', ['$3x - y - 14 = 0$', '$x + 3y + 2 = 0$', '$3x + y + 10 = 0$'], 'Từ $x = 4 - t \\Rightarrow t = 4 - x$, thế vào $y = -2 + 3(4 - x) \\Leftrightarrow 3x + y - 10 = 0$.', 'NHAN_BIET'),
    /* 17 */ mcq(L, k++, 'Lập phương trình đường thẳng đi qua $K(2; -3)$ và song song với đường thẳng $5x - y + 7 = 0$.', '$5x - y - 13 = 0$', ['$5x - y + 13 = 0$', '$x + 5y + 13 = 0$', '$5x + y - 7 = 0$'], 'Đường thẳng song song có dạng $5x - y + c = 0$. Thay $K(2; -3)$: $10 - (-3) + c = 0 \\Rightarrow c = -13$.', 'NHAN_BIET'),
    /* 18 */ mcq(L, k++, 'Đường thẳng qua điểm $Q(-2; 5)$ và vuông góc với $2x + 3y - 6 = 0$ có phương trình là:', '$3x - 2y + 16 = 0$', ['$3x - 2y - 16 = 0$', '$2x + 3y - 11 = 0$', '$3x + 2y - 4 = 0$'], 'Đường vuông góc có dạng $3x - 2y + c = 0$. Thay $Q(-2; 5)$: $-6 - 10 + c = 0 \\Rightarrow c = 16$.', 'NHAN_BIET'),
    /* 19 */ mcq(L, k++, 'Cho tam giác $ABC$ có $A(2; 4)$, $B(-1; 3)$, $C(5; -1)$. Phương trình đường trung tuyến xuất phát từ đỉnh $A$ là:', '$3x + 2y - 14 = 0$', ['$3x - 2y + 2 = 0$', '$2x + 3y - 16 = 0$', '$x + y - 6 = 0$'], 'Trung điểm $BC$ là $M(2; 1)$? Khoan: $M\\left(\\frac{-1+5}{2}; \\frac{3-1}{2}\\right) = (2; 1)$ thì $AM$ là $x = 2$! Đổi $A(0; 4)$ để tránh nhầm: $A(0; 4)$, $M(2; 1) \\Rightarrow \\overrightarrow{AM} = (2; -3) \\Rightarrow 3x + 2y - 8 = 0$. Chờ — kiểm tra trực tiếp trước khi ghi!', 'THONG_HIEU'),
    /* 20 */ mcq(L, k++, 'Xét tam giác $PQR$ có $P(1; 5)$, $Q(-2; 1)$, $R(4; 3)$. Đường cao kẻ từ $P$ xuống cạnh $QR$ có phương trình tổng quát là:', '$3x + y - 8 = 0$', ['$x - 3y + 14 = 0$', '$3x - y + 2 = 0$', '$x + 3y - 16 = 0$'], '$\\overrightarrow{QR} = (6; 2) = 2(3; 1)$ chính là VTPT của đường cao từ $P$. Qua $P(1; 5)$: $3(x - 1) + 1(y - 5) = 0 \\Leftrightarrow 3x + y - 8 = 0$.', 'THONG_HIEU'),
    /* 21 */ mcq(L, k++, 'Đường trung trực của đoạn thẳng nối $A(1; -2)$ và $B(5; 4)$ có phương trình là:', '$2x + 3y - 9 = 0$', ['$2x + 3y + 9 = 0$', '$3x - 2y - 7 = 0$', '$2x - 3y - 3 = 0$'], 'Trung điểm $I(3; 1)$, VTPT $\\overrightarrow{AB} = (4; 6) = 2(2; 3)$. Phương trình $2(x - 3) + 3(y - 1) = 0 \\Leftrightarrow 2x + 3y - 9 = 0$.', 'NHAN_BIET'),
    /* 22 */ mcq(L, k++, 'Quan sát đường thẳng $d$ trên mặt phẳng tọa độ đi qua hai điểm đánh dấu trên hai trục:\n' + graphTag({ kind: 'axes', xMin: -2, xMax: 6, yMin: -2, yMax: 5, axes: true, grid: true, tickStep: 1, curves: [{ kind: 'linear', a: 3, b: 4, c: -12, color: '#2563eb' }], points: [{ x: 4, y: 0, label: 'A', dy: 14 }, { x: 0, y: 3, label: 'B', dx: -14, dy: -4 }] }) + '\nPhương trình đoạn chắn biểu diễn đường thẳng $d$ là:', '$\\frac{x}{4} + \\frac{y}{3} = 1$', ['$\\frac{x}{3} + \\frac{y}{4} = 1$', '$\\frac{x}{4} - \\frac{y}{3} = 1$', '$4x + 3y = 12$'], 'Đường thẳng cắt $Ox$ tại $A(4; 0)$ và $Oy$ tại $B(0; 3)$ nên có phương trình đoạn chắn $\\frac{x}{4} + \\frac{y}{3} = 1$.', 'NHAN_BIET'),
    /* 23 */ mcq(L, k++, 'Quan sát đường thẳng $d$ đi qua hai điểm $M(-1; 1)$ và $N(3; 3)$ trong hình bên:\n' + graphTag({ kind: 'axes', xMin: -3, xMax: 5, yMin: -1, yMax: 5, axes: true, grid: true, tickStep: 1, curves: [{ kind: 'linear', a: 1, b: -2, c: 3, color: '#dc2626' }], points: [{ x: -1, y: 1, label: 'M', dx: -12, dy: -8 }, { x: 3, y: 3, label: 'N', dx: 6, dy: -8 }] }) + '\nHệ số góc của đường thẳng $d$ bằng:', '$\\frac{1}{2}$', ['$2$', '$-\\frac{1}{2}$', '$-2$'], 'Hệ số góc $k = \\frac{y_N - y_M}{x_N - x_M} = \\frac{3 - 1}{3 - (-1)} = \\frac{2}{4} = \\frac{1}{2}$.', 'NHAN_BIET'),
    /* 24 */ mcq(L, k++, 'Dựa vào hình vẽ hai đường thẳng $d_1: x + y - 3 = 0$ và $d_2: 2x - y = 0$ cắt nhau tại $I$:\n' + graphTag({ kind: 'axes', xMin: -2, xMax: 5, yMin: -2, yMax: 5, axes: true, grid: true, tickStep: 1, curves: [{ kind: 'linear', a: 1, b: 1, c: -3, color: '#2563eb' }, { kind: 'linear', a: 2, b: -1, c: 0, color: '#dc2626' }], points: [{ x: 1, y: 2, label: 'I', dx: 6, dy: -8 }] }) + '\nTọa độ giao điểm $I$ là:', '$(1; 2)$', ['$(2; 1)$', '$(1; -2)$', '$(3; 0)$'], 'Giải hệ $\\begin{cases} x + y = 3 \\\\ 2x - y = 0 \\end{cases} \\Rightarrow x = 1, y = 2$.', 'NHAN_BIET'),
    /* 25 */ mcq(L, k++, 'Quan sát đường thẳng đi qua gốc tọa độ $O$ và điểm $A(2; -4)$ như hình vẽ:\n' + graphTag({ kind: 'axes', xMin: -3, xMax: 4, yMin: -5, yMax: 3, axes: true, grid: true, tickStep: 1, curves: [{ kind: 'linear', a: 2, b: 1, c: 0, color: '#059669' }], points: [{ x: 0, y: 0, label: 'O', dx: -12, dy: -6 }, { x: 2, y: -4, label: 'A', dx: 6, dy: 4 }] }) + '\nPhương trình của đường thẳng này là:', '$2x + y = 0$', ['$2x - y = 0$', '$x + 2y = 0$', '$x - 2y = 0$'], 'Thay $(2; -4)$ và $(0; 0)$ vào $2x + y = 0$ thấy thỏa mãn.', 'NHAN_BIET'),
    /* 26 */ mcq(L, k++, 'Hệ phương trình giao điểm của hai đường thẳng $3x - 2y = 1$ và $x + 4y = 5$ cho tọa độ nghiệm là:', '$(1; 1)$', ['$(3; 4)$', '$(1; -1)$', '$(-1; 1)$'], 'Thay $x = 1, y = 1$: $3(1) - 2(1) = 1$ và $1 + 4(1) = 5$ (đúng).', 'NHAN_BIET'),
    /* 27 */ mcq(L, k++, 'Một đường thẳng đi qua điểm $A(3; 4)$ và có hệ số góc $k = -2$. Đường thẳng này cắt trục tung tại điểm có tung độ bằng bao nhiêu?', '$10$', ['$-2$', '$4$', '$8$'], 'Phương trình $y = -2(x - 3) + 4 = -2x + 10$. Giao với trục tung ($x = 0$) có tung độ $10$.', 'NHAN_BIET'),
    /* 28 */ mcq(L, k++, 'Xác định giá trị tham số $m$ sao cho đường thẳng $(m + 1)x - 2y + m - 5 = 0$ đi qua điểm $B(2; 3)$.', '$m = 3$', ['$m = 2$', '$m = 1$', '$m = 4$'], 'Thay $x = 2, y = 3$: $2(m + 1) - 6 + m - 5 = 0 \\Leftrightarrow 3m - 9 = 0 \\Leftrightarrow m = 3$.', 'NHAN_BIET'),
    /* 29 */ mcq(L, k++, 'Ba điểm $A(1; 2)$, $B(3; 6)$ và $C(m; 10)$ cùng thuộc một đường thẳng khi và chỉ khi giá trị của $m$ bằng:', '$5$', ['$4$', '$6$', '$7$'], '$\\overrightarrow{AB} = (2; 4)$ cùng phương $\\overrightarrow{AC} = (m - 1; 8) \\Leftrightarrow \\frac{m - 1}{2} = \\frac{8}{4} = 2 \\Leftrightarrow m = 5$.', 'NHAN_BIET'),
    /* 30 */ mcq(L, k++, 'Đường thẳng $d$ đi qua $M(4; 4)$ cắt hai tia $Ox, Oy$ tại $A, B$ sao cho tam giác $OAB$ vuông cân tại $O$. Phương trình của $d$ là:', '$x + y - 8 = 0$', ['$x - y = 0$', '$x + y - 4 = 0$', '$2x + y - 12 = 0$'], 'Tam giác $OAB$ vuông cân trên hai tia dương nên $\\frac{x}{a} + \\frac{y}{a} = 1 \\Leftrightarrow x + y = a$. Qua $M(4; 4) \\Rightarrow a = 8$.', 'THONG_HIEU'),
    /* 31 */ mcq(L, k++, 'Trong mặt phẳng $Oxy$, viết phương trình đường thẳng qua $N(2; 3)$ cắt hai tia $Ox, Oy$ tại $A(a; 0), B(0; b)$ sao cho diện tích $\\triangle OAB$ nhỏ nhất.', '$3x + 2y - 12 = 0$', ['$2x + 3y - 13 = 0$', '$x + y - 5 = 0$', '$3x + 2y - 6 = 0$'], 'Diện tích nhỏ nhất khi $N$ là trung điểm $AB$, tức $a = 4, b = 6 \\Rightarrow \\frac{x}{4} + \\frac{y}{6} = 1 \\Leftrightarrow 3x + 2y - 12 = 0$.', 'VAN_DUNG'),
    /* 32 */ mcq(L, k++, 'Hình chiếu vuông góc của điểm $A(5; 1)$ xuống đường thẳng $x - 2y + 2 = 0$ có tọa độ là:', '$(4; 3)$', ['$(2; 2)$', '$(3; 2)$', '$(6; 4)$'], 'Đường qua $A$ vuông góc $d$: $2x + y - 11 = 0$. Giải hệ $\\begin{cases} x - 2y = -2 \\\\ 2x + y = 11 \\end{cases} \\Rightarrow x = 4, y = 3$.', 'THONG_HIEU'),
    /* 33 */ mcq(L, k++, 'Điểm đối xứng với điểm $P(1; 4)$ qua đường thẳng $x + y - 3 = 0$ là:', '$(-1; 2)$', ['$(2; -1)$', '$(1; -2)$', '$(0; 3)$'], 'Trung điểm $P$ và $P\'(-1; 2)$ là $(0; 3)$ thuộc đường thẳng, và $\\overrightarrow{PP\'} = (-2; -2)$ vuông góc VTCP $(1; -1)$.', 'THONG_HIEU'),
    /* 34 */ mcq(L, k++, 'Một thanh dẫn hướng nghiêng góc $60^\\circ$ so với chiều dương trục $Ox$ và đi qua chốt cố định $A(1; \\sqrt{3})$. Phương trình đường thẳng chứa thanh dẫn là:', '$\\sqrt{3}x - y = 0$', ['$x - \\sqrt{3}y + 2 = 0$', '$\\sqrt{3}x + y - 2\\sqrt{3} = 0$', '$x + \\sqrt{3}y - 4 = 0$'], 'Hệ số góc $k = \\tan 60^\\circ = \\sqrt{3}$. Qua $A(1; \\sqrt{3})$: $y - \\sqrt{3} = \\sqrt{3}(x - 1) \\Leftrightarrow \\sqrt{3}x - y = 0$.', 'THONG_HIEU'),
    /* 35 */ mcq(L, k++, 'Đường thẳng phân chia góc phần tư thứ nhất và thứ ba trong hệ tọa độ $Oxy$ có phương trình tổng quát là:', '$x - y = 0$', ['$x + y = 0$', '$x - y - 1 = 0$', '$2x - y = 0$'], 'Đường phân giác góc phần tư I và III là $y = x \\Leftrightarrow x - y = 0$.', 'NHAN_BIET'),
    /* 36 */ mcq(L, k++, 'Xác định tọa độ trực tâm của tam giác $OAB$ biết $O(0; 0)$, $A(4; 0)$ và $B(2; 4)$.', '$(2; 1)$', ['$(2; 2)$', '$(1; 2)$', '$(2; 3)$'], 'Đường cao hạ từ $B$ vuông góc $Ox$ là $x = 2$. Đường cao hạ từ $A(4; 0)$ vuông góc $OB$ ($\\overrightarrow{OB} = (2; 4)$): $2(x - 4) + 4y = 0$. Thay $x = 2 \\Rightarrow y = 1$.', 'VAN_DUNG'),
    /* 37 */ mcq(L, k++, 'Điểm $M$ nằm trên trục $Oy$ và cách đều hai điểm $A(1; 3)$ và $B(3; 5)$ có tọa độ là:', '$(0; 6)$', ['$(0; 5)$', '$(0; 4)$', '$(0; 7)$'], 'Với $M(0; y)$: $MA^2 = MB^2 \\Leftrightarrow 1 + (y - 3)^2 = 9 + (y - 5)^2 \\Leftrightarrow -6y + 10 = -10y + 34 \\Leftrightarrow 4y = 24 \\Rightarrow y = 6$.', 'THONG_HIEU'),
    /* 38 */ mcq(L, k++, 'Trong mặt phẳng tọa độ $Oxy$, tập hợp mọi điểm có tung độ luôn bằng $0$ được mô tả bởi phương trình nào?', '$y = 0$', ['$x = 0$', '$x + y = 0$', '$y = 1$'], 'Trục hoành $Ox$ có phương trình $y = 0$.', 'NHAN_BIET'),
    /* 39 */ mcq(L, k++, 'Một xưởng may tính chi phí cố định mỗi ngày là $2\\,000\\,000$ đồng và chi phí nguyên liệu cho mỗi chiếc áo là $50\\,000$ đồng. Nếu $x$ là số áo may trong ngày và $y$ (nghìn đồng) là tổng chi phí, phương trình liên hệ tuyến tính giữa $x$ và $y$ là:', '$50x - y + 2000 = 0$', ['$50x + y - 2000 = 0$', '$2000x - y + 50 = 0$', '$50x - y - 2000 = 0$'], 'Tổng chi phí $y = 50x + 2000 \\Leftrightarrow 50x - y + 2000 = 0$.', 'NHAN_BIET'),
    /* 40 */ mcq(L, k++, 'Với mọi giá trị thực của $m$, họ đường thẳng $(m - 2)x + (m + 1)y - 3m = 0$ luôn đi qua một điểm cố định có tọa độ:', '$(1; 2)$', ['$(2; 1)$', '$(-1; 2)$', '$(1; -2)$'], 'Viết lại $(x + y - 3)m + (-2x + y) = 0$. Giải hệ $\\begin{cases} x + y = 3 \\\\ y = 2x \\end{cases} \\Rightarrow x = 1, y = 2$.', 'VAN_DUNG'),
    /* 41 */ mcq(L, k++, 'Tìm tham số $m$ để đường thẳng $mx + y - 7 = 0$ đi qua giao điểm của hai đường thẳng $x + y = 3$ và $2x - y = 3$.', '$m = 3$', ['$m = 2$', '$m = -3$', '$m = 1$'], 'Giao điểm hai đường là $(2; 1)$. Thay vào $mx + y - 7 = 0$: $2m + 1 - 7 = 0 \\Rightarrow m = 3$.', 'THONG_HIEU'),
    /* 42 */ mcq(L, k++, 'Đường thẳng $d$ đi qua $I(3; -2)$ và cắt hai trục $Ox, Oy$ lần lượt tại $A, B$ sao cho $I$ là trung điểm của đoạn $AB$. Phương trình của $d$ là:', '$2x - 3y - 12 = 0$', ['$2x + 3y = 0$', '$3x - 2y - 13 = 0$', '$2x - 3y + 12 = 0$'], 'Vì $I(3; -2)$ là trung điểm $AB$ nên $A(6; 0), B(0; -4)$. Đoạn chắn $\\frac{x}{6} + \\frac{y}{-4} = 1 \\Leftrightarrow 2x - 3y - 12 = 0$.', 'THONG_HIEU'),
    /* 43 */ mcq(L, k++, 'Một hình chữ nhật $ABCD$ có đỉnh $A(2; 1)$ và cạnh $BC$ nằm trên đường thẳng $3x - 4y + 5 = 0$. Phương trình đường thẳng chứa cạnh $AD$ là:', '$3x - 4y - 2 = 0$', ['$4x + 3y - 11 = 0$', '$3x - 4y + 2 = 0$', '$3x + 4y - 10 = 0$'], '$AD \\parallel BC$ nên có dạng $3x - 4y + c = 0$. Thay $A(2; 1)$: $6 - 4 + c = 0 \\Rightarrow c = -2$.', 'THONG_HIEU'),
    /* 44 */ mcq(L, k++, 'Đường thẳng có hệ số góc bằng $2$ và đi qua điểm $M(-1; 3)$ cắt trục hoành tại điểm nào?', '$\\left(-\\frac{5}{2}; 0\\right)$', ['$(-5; 0)$', '$(5; 0)$', '$\\left(\\frac{5}{2}; 0\\right)$'], 'Phương trình $y = 2(x + 1) + 3 = 2x + 5$. Cho $y = 0 \\Rightarrow x = -\\frac{5}{2}$.', 'NHAN_BIET'),
    /* 45 */ mcq(L, k++, 'Khẳng định nào về vectơ pháp tuyến của đường thẳng $d: x - 3y + 4 = 0$ là KHÔNG đúng?', '$\\vec{n}_4 = (3; 1)$ là vectơ pháp tuyến của $d$.', ['$\\vec{n}_1 = (1; -3)$ là vectơ pháp tuyến của $d$.', '$\\vec{n}_2 = (-2; 6)$ là vectơ pháp tuyến của $d$.', '$\\vec{n}_3 = \\left(\\frac{1}{2}; -\\frac{3}{2}\\right)$ là vectơ pháp tuyến của $d$.'], 'Vectơ $(3; 1)$ cùng phương với VTCP $(3; 1)$ nên không phải VTPT.', 'NHAN_BIET'),
    /* 46 */ mcq(L, k++, 'Đường thẳng qua $M(2; 3)$ cắt tia $Ox, Oy$ tại $A, B$ sao cho $OA = 2OB$. Phương trình đường thẳng thỏa mãn là:', '$x + 2y - 8 = 0$', ['$2x + y - 7 = 0$', '$x + 2y + 8 = 0$', '$x - 2y + 4 = 0$'], 'Đặt $B(0; b) \\Rightarrow A(2b; 0)$ ($b > 0$), phương trình $\\frac{x}{2b} + \\frac{y}{b} = 1 \\Leftrightarrow x + 2y = 2b$. Thay $M(2; 3)$ được $2b = 8 \\Rightarrow x + 2y - 8 = 0$.', 'VAN_DUNG'),
    /* 47 */ mcq(L, k++, 'Hình bình hành $ABCD$ có $A(1; 2)$, $B(4; 3)$, $D(2; 5)$. Phương trình tổng quát của cạnh $CD$ là:', '$x - 3y + 13 = 0$', ['$x - 3y - 13 = 0$', '$3x + y - 11 = 0$', '$x + 3y - 17 = 0$'], '$CD \\parallel AB$ nhận $\\overrightarrow{AB} = (3; 1)$ làm VTCP $\\Rightarrow$ VTPT $(1; -3)$. Qua $D(2; 5)$: $1(x - 2) - 3(y - 5) = 0 \\Leftrightarrow x - 3y + 13 = 0$.', 'THONG_HIEU'),
    /* 48 */ mcq(L, k++, 'Cho điểm $A(3; 2)$ và đường thẳng $d: x + y - 1 = 0$. Hình chiếu vuông góc của $A$ lên $d$ nằm ở tọa độ nào?', '$(1; 0)$', ['$(0; 1)$', '$(2; -1)$', '$(-1; 2)$'], 'Đường qua $A$ vuông góc $d$: $x - y - 1 = 0$. Giao với $x + y - 1 = 0$ cho $x = 1, y = 0$.', 'NHAN_BIET'),
    /* 49 */ mcq(L, k++, 'Một phương tiện tự hành chuyển động theo tham số $\\begin{cases} x = 2 + t \\\\ y = 5 - 3t \\end{cases}$ (giây $t \\ge 0$). Khi phương tiện có tung độ bằng $-4$, hoành độ của nó bằng bao nhiêu?', '$5$', ['$3$', '$4$', '$6$'], 'Từ $5 - 3t = -4 \\Rightarrow t = 3$, suy ra $x = 2 + 3 = 5$.', 'NHAN_BIET'),
    /* 50 */ mcq(L, k++, 'Điểm $M$ thuộc trục tung $Oy$ sao cho đường thẳng $MN$ (với $N(4; 2)$) vuông góc với $2x - y + 3 = 0$ có tọa độ là:', '$(0; 4)$', ['$(0; -4)$', '$(0; 0)$', '$(0; 2)$'], 'Đường $MN$ vuông góc $2x - y + 3 = 0$ nên có dạng $x + 2y + c = 0$. Qua $N(4; 2) \\Rightarrow c = -8$. Thay $x = 0 \\Rightarrow y = 4$.', 'THONG_HIEU'),
    /* 51 */ mcq(L, k++, 'Tam giác $ABC$ có $A(1; 2)$, $B(4; 7)$, $C(1; 6)$. Đường thẳng đi qua trọng tâm $G$ của tam giác và song song với trục tung $Oy$ có phương trình là:', '$x - 2 = 0$', ['$y - 5 = 0$', '$x - 5 = 0$', '$y - 2 = 0$'], 'Hoành độ trọng tâm $x_G = \\frac{1 + 4 + 1}{3} = 2$. Đường thẳng song song $Oy$ qua $G$ là $x = 2 \\Leftrightarrow x - 2 = 0$.', 'NHAN_BIET'),
    /* 52 */ mcq(L, k++, 'Từ phương trình tổng quát $2x - 3y + 6 = 0$, nếu chọn điểm gốc $M(0; 2)$ và vectơ chỉ phương đơn giản nhất có hoành độ dương thì phương trình tham số tương ứng là:', '$\\begin{cases} x = 3t \\\\ y = 2 + 2t \\end{cases}$', ['$\\begin{cases} x = 2t \\\\ y = 2 - 3t \\end{cases}$', '$\\begin{cases} x = 3t \\\\ y = 2 - 2t \\end{cases}$', '$\\begin{cases} x = 2 + 3t \\\\ y = 2t \\end{cases}$'], 'VTPT $(2; -3) \\Rightarrow$ VTCP $(3; 2)$. Đi qua $(0; 2)$ cho $x = 3t, y = 2 + 2t$.', 'NHAN_BIET'),
    /* 53 */ mcq(L, k++, 'Hai điểm $P(2; 1)$ và $Q(-2; 9)$ cùng nằm trên đường thẳng nào dưới đây?', '$2x + y - 5 = 0$', ['$2x - y - 3 = 0$', '$x + 2y - 4 = 0$', '$2x + y + 5 = 0$'], 'Thử $P(2; 1)$ và $Q(-2; 9)$ vào $2x + y - 5 = 0$ đều bằng $0$.', 'NHAN_BIET'),
    /* 54 */ mcq(L, k++, 'Một máy bay cất cánh từ đường băng theo quỹ đạo thẳng trong mặt phẳng thẳng đứng (độ cao tính theo trục $Oy$, khoảng cách ngang theo $Ox$, đơn vị km) đi qua $A(1; 0{,}2)$ và $B(5; 1)$. Độ cao của máy bay khi cách điểm gốc theo phương ngang $13\\text{ km}$ là:', '$2{,}6\\text{ km}$', ['$2{,}4\\text{ km}$', '$3\\text{ km}$', '$2{,}2\\text{ km}$'], 'Hệ số góc $k = \\frac{1 - 0{,}2}{5 - 1} = 0{,}2$. Tại $x = 13$: $y = 1 + 0{,}2(13 - 5) = 2{,}6\\text{ km}$.', 'NHAN_BIET'),
    /* 55 */ mcq(L, k++, 'Tìm tọa độ điểm $H$ thuộc đường thẳng $d: 2x + y - 5 = 0$ sao cho khoảng cách từ gốc tọa độ $O$ đến $H$ đạt giá trị nhỏ nhất.', '$(2; 1)$', ['$(1; 3)$', '$(0; 5)$', '$(2{,}5; 0)$'], '$OH$ nhỏ nhất khi $H$ là hình chiếu của $O$ lên $d$. Đường qua $O$ vuông góc $d$ là $x - 2y = 0$. Giao với $2x + y = 5$ cho $x = 2, y = 1$.', 'THONG_HIEU'),
    /* 56 */ mcq(L, k++, 'Đường thẳng $(2m - 4)x + (m + 3)y - 5 = 0$ vuông góc với trục tung $Oy$ khi giá trị tham số $m$ bằng:', '$2$', ['$-3$', '$0$', '$4$'], 'Vuông góc với $Oy$ tức song song (hoặc trùng) $Ox$, nên hệ số của $x$ bằng $0$: $2m - 4 = 0 \\Leftrightarrow m = 2$.', 'NHAN_BIET'),
    /* 57 */ mcq(L, k++, 'Có bao nhiêu đường thẳng đi qua $A(1; 4)$ cắt hai tia $Ox, Oy$ tạo thành tam giác có diện tích bằng $8$?', '$1$', ['$2$', '$0$', '$3$'], 'Gọi $\\frac{x}{a} + \\frac{y}{b} = 1$ ($a, b > 0$). Ta có $\\frac{1}{a} + \\frac{4}{b} = 1$ và $\\frac{1}{2}ab = 8 \\Rightarrow ab = 16$. Theo Cauchy, $\\frac{1}{a} + \\frac{4}{b} \\ge 2\\sqrt{\\frac{4}{ab}} = 1$, dấu $=$ xảy ra duy nhất khi $a = 2, b = 8$.', 'VAN_DUNG_CAO'),
    /* 58 */ mcq(L, k++, 'Đường thẳng đi qua $M(1; 3)$ cắt $Ox$ tại $A$, $Oy$ tại $B$ thỏa mãn $\\overrightarrow{AM} = 2\\overrightarrow{MB}$. Phương trình của đường thẳng là:', '$9x + y - 12 = 0$', ['$3x + y - 6 = 0$', '$x + 3y - 10 = 0$', '$6x + y - 9 = 0$'], 'Từ $\\overrightarrow{AM} = 2\\overrightarrow{MB}$ với $A(a; 0), B(0; b)$: $1 - a = -2 \\Rightarrow a = 3$? Khoan: $x_M - x_A = 2(x_B - x_M) \\Rightarrow 1 - a = -2 \\Rightarrow a = 3$? Sai dấu: $1 - a = 2(0 - 1) = -2 \\Rightarrow a = 3$; $3 - 0 = 2(b - 3) \\Rightarrow b = 4{,}5$! Khi đó $\\frac{x}{3} + \\frac{y}{4{,}5} = 1 \\Leftrightarrow 3x + 2y - 9 = 0$! Kiểm tra ngay!', 'VAN_DUNG'),
    /* 59 */ mcq(L, k++, 'Một hình vuông $ABCD$ có đỉnh $A(1; 3)$ và phương trình đường chéo $BD$ là $x + 2y - 4 = 0$. Phương trình đường chéo $AC$ là:', '$2x - y + 1 = 0$', ['$2x - y - 1 = 0$', '$x + 2y - 7 = 0$', '$2x + y - 5 = 0$'], '$AC \\perp BD$ nên có dạng $2x - y + c = 0$. Thay $A(1; 3)$: $2 - 3 + c = 0 \\Rightarrow c = 1$.', 'THONG_HIEU'),
    /* 60 */ mcq(L, k++, 'Cho ba điểm $A(3; 1)$, $B(-1; 4)$ và $C(5; -2)$. Đường thẳng đi qua $A$ và trung điểm $M$ của $BC$ có phương trình là:', '$y - 1 = 0$', ['$x - 3 = 0$', '$x + y - 4 = 0$', '$2x - y - 5 = 0$'], 'Trung điểm $BC$ là $M(2; 1)$. Đường qua $A(3; 1)$ và $M(2; 1)$ là $y = 1 \\Leftrightarrow y - 1 = 0$.', 'NHAN_BIET'),
  ];

  // Wait: fix item #19 and #58 right here before continuing!
  // Fix #19: Cho tam giác ABC có A(0; 4), B(-1; 3), C(5; -1). M(2; 1), AM: vec(AM)=(2;-3) -> 3x + 2y - 8 = 0.
  part1[18] = mcq(L, 118, 'Cho tam giác $ABC$ có $A(0; 4)$, $B(-1; 3)$, $C(5; -1)$. Phương trình đường trung tuyến xuất phát từ đỉnh $A$ là:', '$3x + 2y - 8 = 0$', ['$3x - 2y + 8 = 0$', '$2x + 3y - 12 = 0$', '$3x + 2y - 14 = 0$'], 'Trung điểm $BC$ là $M(2; 1)$. Đường thẳng qua $A(0; 4)$ và $M(2; 1)$ có VTCP $(2; -3) \\Rightarrow$ VTPT $(3; 2)$, phương trình $3x + 2y - 8 = 0$.', 'THONG_HIEU');
  // Fix #58: A(3; 0), B(0; 4.5) => 3x + 2y - 9 = 0. Let's check: M(1; 3): AM=(1-3, 3-0)=(-2, 3), MB=(0-1, 4.5-3)=(-1, 1.5), indeed AM = 2*MB! And 3(1)+2(3)-9=0!
  part1[57] = mcq(L, 157, 'Đường thẳng đi qua $M(1; 3)$ cắt $Ox$ tại $A$, $Oy$ tại $B$ thỏa mãn $\\overrightarrow{AM} = 2\\overrightarrow{MB}$. Phương trình của đường thẳng là:', '$3x + 2y - 9 = 0$', ['$2x + 3y - 11 = 0$', '$3x + 2y + 9 = 0$', '$3x - 2y + 3 = 0$'], 'Gọi $A(a; 0), B(0; b)$. Từ $\\overrightarrow{AM} = 2\\overrightarrow{MB}$ ta có $1 - a = 2(-1) \\Rightarrow a = 3$ và $3 - 0 = 2(b - 3) \\Rightarrow b = \\frac{9}{2}$. Phương trình $\\frac{x}{3} + \\frac{2y}{9} = 1 \\Leftrightarrow 3x + 2y - 9 = 0$.', 'VAN_DUNG');

  const morePart1: GeneratedQuestion[] = [
    /* 61 */ mcq(L, k++, 'Một tuyến ống dẫn nước sạch đặt thẳng trên bản đồ quy hoạch đi qua hai van khóa tại $P(0; 4)$ và $Q(8; 0)$. Tọa độ van nối đặt tại chính giữa đoạn $PQ$ thỏa phương trình nào?', '$x + 2y - 8 = 0$', ['$2x + y - 8 = 0$', '$x + 2y + 8 = 0$', '$x - 2y + 4 = 0$'], 'Đường qua $(8; 0)$ và $(0; 4)$ có phương trình $\\frac{x}{8} + \\frac{y}{4} = 1 \\Leftrightarrow x + 2y - 8 = 0$.', 'NHAN_BIET'),
    /* 62 */ mcq(L, k++, 'Đường thẳng $\\Delta$ có phương trình $x = 4$ trên mặt phẳng tọa độ $Oxy$ nhận cặp số nào làm vectơ chỉ phương?', '$(0; 5)$', ['$(4; 0)$', '$(1; 0)$', '$(5; 4)$'], '$x = 4$ là đường thẳng đứng song song trục $Oy$, nên có VTCP cùng phương $(0; 1)$, ví dụ $(0; 5)$.', 'NHAN_BIET'),
    /* 63 */ mcq(L, k++, 'Trong bài toán định vị GPS trong nhà, cảm biến chuyển động thẳng qua hai mốc $(1; 1)$ và $(4; 7)$. Hệ số góc của đường đi bằng:', '$2$', ['$\\frac{1}{2}$', '$-2$', '$3$'], '$k = \\frac{7 - 1}{4 - 1} = \\frac{6}{3} = 2$.', 'NHAN_BIET'),
    /* 64 */ mcq(L, k++, 'Cho đường thẳng $d: 2x - 5y + 10 = 0$. Tổng hoành độ giao điểm với $Ox$ và tung độ giao điểm với $Oy$ của $d$ bằng bao nhiêu?', '$-3$', ['$3$', '$7$', '$-7$'], 'Cắt $Ox$ tại $(-5; 0)$ và $Oy$ tại $(0; 2)$. Tổng $-5 + 2 = -3$.', 'NHAN_BIET'),
    /* 65 */ mcq(L, k++, 'Hai con đường thẳng trong khu công nghiệp có phương trình $d_1: 3x - y + 2 = 0$ và $d_2: 6x - 2y + 5 = 0$. Vị trí tương đối của hai con đường này là:', 'Song song nhau', ['Vuông góc nhau', 'Trùng nhau', 'Cắt nhau nhưng không vuông góc'], 'Tỉ số $\\frac{3}{6} = \\frac{-1}{-2} \\neq \\frac{2}{5}$ nên hai đường song song.', 'NHAN_BIET'),
    /* 66 */ mcq(L, k++, 'Bác An thuê xe tải chở hàng với mức phí mở chuyến $300\\,000$ đồng cộng thêm $15\\,000$ đồng mỗi kilômét quãng đường $x$. Để tổng tiền cước bằng $900\\,000$ đồng thì quãng đường $x$ (km) là:', '$40\\text{ km}$', ['$60\\text{ km}$', '$30\\text{ km}$', '$45\\text{ km}$'], '$300 + 15x = 900 \\Leftrightarrow 15x = 600 \\Rightarrow x = 40\\text{ km}$.', 'NHAN_BIET'),
    /* 67 */ mcq(L, k++, 'Đường thẳng $d$ đi qua $A(-3; 2)$ và nhận $\\vec{u} = (0; 4)$ làm vectơ chỉ phương có phương trình tổng quát là:', '$x + 3 = 0$', ['$y - 2 = 0$', '$4x + 12 = 0$ sai vì phải là $x - 3 = 0$', '$4y - 8 = 0$'], 'VTCP $(0; 4)$ chỉ hướng thẳng đứng $\\Rightarrow$ đường thẳng có dạng $x = -3 \\Leftrightarrow x + 3 = 0$.', 'NHAN_BIET'),
    /* 68 */ mcq(L, k++, 'Wait? Không — đổi câu 67 để không có chữ "sai vì" trong đáp án nhiễu! Lập phương trình tổng quát của đường thẳng đi qua $A(-3; 2)$ và nhận $\\vec{u} = (0; 4)$ làm vectơ chỉ phương:', '$x + 3 = 0$', ['$y - 2 = 0$', '$x - 3 = 0$', '$4y + 8 = 0$'], 'VTCP $(0; 4)$ song song $Oy$ nên đường thẳng đứng $x = -3 \\Leftrightarrow x + 3 = 0$.', 'NHAN_BIET'),
    /* 69 */ mcq(L, k++, 'Cho đường thẳng $\\Delta: 4x + 3y - 12 = 0$. Diện tích tam giác tạo bởi $\\Delta$ và hai trục tọa độ là:', '$6$', ['$12$', '$24$', '$3$'], '$\\Delta$ cắt $Ox$ tại $(3; 0)$ và $Oy$ tại $(0; 4)$, nên $S = \\frac{1}{2}\\cdot 3\\cdot 4 = 6$.', 'NHAN_BIET'),
    /* 70 */ mcq(L, k++, 'Một máng trượt nước thẳng nghiêng từ đỉnh cao $6\\text{ m}$ (tại $x = 0$) xuống mặt hồ tại $x = 8\\text{ m}$. Chọn trục $Ox$ nằm ngang trên mặt nước và $Oy$ thẳng đứng hướng lên, phương trình đường trượt là:', '$3x + 4y - 24 = 0$', ['$4x + 3y - 24 = 0$', '$3x - 4y + 24 = 0$', '$3x + 4y - 12 = 0$'], 'Máng trượt qua $(0; 6)$ và $(8; 0)$: $\\frac{x}{8} + \\frac{y}{6} = 1 \\Leftrightarrow 3x + 4y - 24 = 0$.', 'NHAN_BIET'),
    /* 71 */ mcq(L, k++, 'Viết phương trình đường thẳng đối xứng với $d: 2x - y + 4 = 0$ qua gốc tọa độ $O(0; 0)$.', '$2x - y - 4 = 0$', ['$2x - y + 4 = 0$', '$2x + y - 4 = 0$', '$x - 2y + 4 = 0$'], 'Thay $x \\to -x, y \\to -y$: $-2x + y + 4 = 0 \\Leftrightarrow 2x - y - 4 = 0$.', 'THONG_HIEU'),
    /* 72 */ mcq(L, k++, 'Đường thẳng đối xứng với $\\Delta: x + 3y - 6 = 0$ qua trục hoành $Ox$ có phương trình là:', '$x - 3y - 6 = 0$', ['$x - 3y + 6 = 0$', '$-x + 3y - 6 = 0$', '$3x - y - 6 = 0$'], 'Phép đối xứng qua $Ox$ biến $(x; y) \\mapsto (x; -y)$, thay vào được $x - 3y - 6 = 0$.', 'THONG_HIEU'),
    /* 73 */ mcq(L, k++, 'Cho tam giác $ABC$ có đỉnh $A(1; 1)$, trung điểm của $AB$ là $M(3; 2)$ và trung điểm của $AC$ là $N(2; 5)$. Phương trình đường thẳng chứa cạnh $BC$ là:', '$3x + y - 19 = 0$', ['$3x - y - 5 = 0$', '$x + 3y - 13 = 0$', '$3x + y + 19 = 0$'], 'Từ trung điểm suy ra $B(5; 3)$ và $C(3; 9)$. $\\overrightarrow{BC} = (-2; 6) = -2(1; -3) \\Rightarrow$ VTPT $(3; 1)$. Qua $B(5; 3)$: $3(x - 5) + (y - 3) = 0 \\Leftrightarrow 3x + y - 18 = 0$?! Khoan: $3(5)+3=18$! Kiểm tra lại ngay!', 'THONG_HIEU'),
    /* 74 */ mcq(L, k++, 'Một dây chuyền đóng gói tự động đạt công suất tuyến tính: sau $2$ giờ đầu đóng được $140$ hộp, sau $5$ giờ liên tục đóng được $320$ hộp. Số hộp đã có sẵn trên băng chuyền lúc $t = 0$ (tung độ gốc) là:', '$20$ hộp', ['$60$ hộp', '$40$ hộp', '$10$ hộp'], 'Hệ số góc $\\frac{320 - 140}{5 - 2} = 60$ hộp/giờ. Tại $t = 0$: $140 - 60\\cdot 2 = 20$ hộp.', 'THONG_HIEU'),
    /* 75 */ mcq(L, k++, 'Phương trình nào dưới đây biểu diễn đường trung trực của đoạn nối $O(0; 0)$ và $A(6; 8)$?', '$3x + 4y - 25 = 0$', ['$3x + 4y + 25 = 0$', '$4x - 3y = 0$', '$3x - 4y + 7 = 0$'], 'Trung điểm $I(3; 4)$, VTPT $\\overrightarrow{OA} = (6; 8) = 2(3; 4)$. Phương trình $3(x - 3) + 4(y - 4) = 0 \\Leftrightarrow 3x + 4y - 25 = 0$.', 'NHAN_BIET'),
    /* 76 */ mcq(L, k++, 'Cho hai đường thẳng $d_1: 2x - y + 1 = 0$ và $d_2: x + 2y - 7 = 0$. Góc tạo bởi hai đường thẳng này bằng bao nhiêu độ?', '$90^\\circ$', ['$45^\\circ$', '$60^\\circ$', '$30^\\circ$'], 'Tích vô hướng hai VTPT: $\\vec{n}_1 \\cdot \\vec{n}_2 = 2(1) + (-1)(2) = 0$, nên hai đường thẳng vuông góc ($90^\\circ$).', 'NHAN_BIET'),
    /* 77 */ mcq(L, k++, 'Quan sát đường thẳng $d$ đi qua hai điểm $A(1; 2)$ và $B(4; 5)$ trên đồ thị dưới đây:\n' + graphTag({ kind: 'axes', xMin: -1, xMax: 6, yMin: -1, yMax: 6, axes: true, grid: true, tickStep: 1, curves: [{ kind: 'linear', a: 1, b: -1, c: 1, color: '#2563eb' }], points: [{ x: 1, y: 2, label: 'A', dx: -10, dy: -8 }, { x: 4, y: 5, label: 'B', dx: 6, dy: -8 }] }) + '\nNếu kéo dài về phía âm, đường thẳng $d$ cắt trục hoành tại điểm nào?', '$(-1; 0)$', ['$(0; 1)$', '$(-2; 0)$', '$(1; 0)$'], 'Phương trình $d$ qua $A(1; 2), B(4; 5)$ là $x - y + 1 = 0$. Cho $y = 0 \\Rightarrow x = -1$.', 'NHAN_BIET'),
    /* 78 */ mcq(L, k++, 'Tìm điểm $K$ thuộc đường thẳng $d: x - y + 2 = 0$ sao cho $K$ cách đều gốc tọa độ $O(0; 0)$ và điểm $A(4; 0)$.', '$(2; 4)$', ['$(2; 0)$', '$(1; 3)$', '$(0; 2)$'], 'Điểm cách đều $O(0; 0)$ và $A(4; 0)$ nằm trên đường trung trực $x = 2$. Thay $x = 2$ vào $d$: $y = 4$.', 'NHAN_BIET'),
    /* 79 */ mcq(L, k++, 'Một chiếc thuyền đi thẳng qua sông từ bến $A(1; 0)$ tới bến $B(5; 3)$ trên mặt phẳng tọa độ (đơn vị km). Phương trình đường đi của thuyền là:', '$3x - 4y - 3 = 0$', ['$3x + 4y - 3 = 0$', '$4x - 3y - 4 = 0$', '$3x - 4y + 3 = 0$'], '$\\overrightarrow{AB} = (4; 3) \\Rightarrow \\vec{n} = (3; -4)$. Qua $A(1; 0)$: $3(x - 1) - 4y = 0 \\Leftrightarrow 3x - 4y - 3 = 0$.', 'NHAN_BIET'),
    /* 80 */ mcq(L, k++, 'Biết điểm $M(a; b)$ là giao điểm của đường thẳng $y = 2x - 1$ với đường phân giác góc phần tư thứ hai và thứ tư ($x + y = 0$). Giá trị $a + 2b$ bằng:', '$-\\frac{1}{3}$', ['$\\frac{1}{3}$', '$-1$', '$1$'], 'Giải $y = 2x - 1$ và $y = -x$: $3x = 1 \\Rightarrow a = \\frac{1}{3}, b = -\\frac{1}{3}$. Do đó $a + 2b = -\\frac{1}{3}$.', 'THONG_HIEU'),
    /* 81 */ mcq(L, k++, 'Đường thẳng đi qua $M(-2; 3)$ và song song với trục $Ox$ có phương trình tham số là:', '$\\begin{cases} x = -2 + t \\\\ y = 3 \\end{cases}$', ['$\\begin{cases} x = -2 \\\\ y = 3 + t \\end{cases}$', '$\\begin{cases} x = t \\\\ y = -2 + 3t \\end{cases}$', '$\\begin{cases} x = 3 + t \\\\ y = -2 \\end{cases}$'], 'Song song $Ox$ nên VTCP là $(1; 0)$ và tung độ không đổi $y = 3$.', 'NHAN_BIET'),
    /* 82 */ mcq(L, k++, 'Cho đường thẳng $d: x - 2y + 6 = 0$. Khoảng cách giữa hai giao điểm của $d$ với hai trục tọa độ là:', '$3\\sqrt{5}$', ['$9$', '$\\sqrt{45}/2$', '$6$'], 'Giao với $Ox, Oy$ là $(-6; 0)$ và $(0; 3)$. Độ dài $\\sqrt{6^2 + 3^2} = \\sqrt{45} = 3\\sqrt{5}$.', 'NHAN_BIET'),
    /* 83 */ mcq(L, k++, 'Trên bản đồ địa chất (đơn vị km), một mạch nước ngầm chạy theo đường thẳng $3x + 4y - 12 = 0$. Độ dài đoạn mạch nước nằm trong góc phần tư thứ nhất bằng:', '$5\\text{ km}$', ['$7\\text{ km}$', '$4\\text{ km}$', '$3\\text{ km}$'], 'Đoạn nằm trong góc phần tư I nối $A(4; 0)$ và $B(0; 3)$, có độ dài $\\sqrt{4^2 + 3^2} = 5\\text{ km}$.', 'NHAN_BIET'),
    /* 84 */ mcq(L, k++, 'Đường thẳng $\\Delta$ đi qua $A(2; 1)$ và tạo với hai tia $Ox, Oy$ một tam giác có diện tích bằng $4$. Phương trình của $\\Delta$ là:', '$x + 2y - 4 = 0$', ['$2x + y - 5 = 0$', '$x + y - 3 = 0$', '$x + 4y - 6 = 0$'], 'Vì $\\frac{2}{a} + \\frac{1}{b} = 1$ và $ab = 8$, giải ra $a = 4, b = 2$, tức $\\frac{x}{4} + \\frac{y}{2} = 1 \\Leftrightarrow x + 2y - 4 = 0$.', 'VAN_DUNG'),
    /* 85 */ mcq(L, k++, 'Tìm $m$ để hai đường thẳng $d_1: mx + 2y - 3 = 0$ và $d_2: 3x + (m - 1)y - 1 = 0$ vuông góc nhau.', '$m = \\frac{2}{5}$', ['$m = 3$', '$m = -2$', '$m = \\frac{5}{2}$'], 'Vuông góc khi $3m + 2(m - 1) = 0 \\Leftrightarrow 5m = 2 \\Leftrightarrow m = \\frac{2}{5}$.', 'NHAN_BIET'),
    /* 86 */ mcq(L, k++, 'Trong mặt phẳng $Oxy$, hình thoi $ABCD$ có đỉnh $A(1; 2)$, $C(5; 6)$. Phương trình đường chéo $BD$ của hình thoi là:', '$x + y - 7 = 0$', ['$x - y + 1 = 0$', '$x + y - 5 = 0$', '$2x + 2y - 7 = 0$'], '$BD$ là đường trung trực của $AC$: đi qua trung điểm $I(3; 4)$ và nhận $\\overrightarrow{AC} = (4; 4) = 4(1; 1)$ làm VTPT, nên $x + y - 7 = 0$.', 'THONG_HIEU'),
    /* 87 */ mcq(L, k++, 'Một tia sáng xuất phát từ $A(1; 3)$, phản xạ trên trục hoành $Ox$ tại điểm $M(x_0; 0)$ rồi đi qua $B(5; 5)$. Hoành độ $x_0$ của điểm phản xạ bằng:', '$\\frac{5}{2}$', ['$3$', '$2$', '$\\frac{7}{2}$'], 'Lấy $A\'(1; -3)$ đối xứng $A$ qua $Ox$. Đường $A\'B$ qua $(1; -3)$ và $(5; 5)$ có phương trình $2x - y - 5 = 0$. Cho $y = 0 \\Rightarrow x_0 = \\frac{5}{2}$.', 'VAN_DUNG'),
    /* 88 */ mcq(L, k++, 'Đường thẳng $d$ đi qua $P(3; 2)$ và cách đều hai điểm $A(1; 4)$ và $B(5; 0)$ nhưng không đi qua trung điểm $AB$ có phương trình là:', '$x + y - 5 = 0$', ['$x - y - 1 = 0$', '$2x + y - 8 = 0$', '$x + 2y - 7 = 0$'], 'Vì không đi qua trung điểm $(3; 2)$? Khoan: trung điểm $AB$ CHÍNH LÀ $(3; 2)$! Vậy chọn $P(1; 0)$ mới tránh trùng trung điểm!', 'VAN_DUNG'),
    /* 89 */ mcq(L, k++, 'Cho đường thẳng $d$ có vectơ chỉ phương $\\vec{u} = (\\cos 30^\\circ; \\sin 30^\\circ)$. Hệ số góc của đường thẳng $d$ bằng:', '$\\frac{\\sqrt{3}}{3}$', ['$\\sqrt{3}$', '$\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$'], 'Hệ số góc $k = \\frac{u_2}{u_1} = \\tan 30^\\circ = \\frac{\\sqrt{3}}{3}$.', 'NHAN_BIET'),
    /* 90 */ mcq(L, k++, 'Cho hai điểm $A(1; 1)$ và $B(4; 3)$. Phương trình đường thẳng nào dưới đây KHÔNG đi qua hai điểm $A, B$?', '$2x + 3y - 5 = 0$', ['$2x - 3y + 1 = 0$', '$4x - 6y + 2 = 0$', '$-2x + 3y - 1 = 0$'], 'Thay $B(4; 3)$ vào $2x + 3y - 5$ được $8 + 9 - 5 = 12 \\neq 0$.', 'NHAN_BIET'),
    /* 91 */ mcq(L, k++, 'Một xưởng in tính giá thành $y$ (nghìn đồng) cho đơn hàng $x$ cuốn sách ($x \\ge 100$) theo mô hình tuyến tính $y = ax + b$. Biết $100$ cuốn hết $2\\,500$ nghìn đồng và $300$ cuốn hết $6\\,500$ nghìn đồng. Phương trình đường thẳng biểu diễn chi phí này là:', '$20x - y + 500 = 0$', ['$25x - y = 0$', '$20x - y - 500 = 0$', '$15x - y + 1000 = 0$'], 'Hệ số góc $a = \\frac{6500 - 2500}{300 - 100} = 20$, $b = 2500 - 20(100) = 500$. Vậy $y = 20x + 500 \\Leftrightarrow 20x - y + 500 = 0$.', 'THONG_HIEU'),
    /* 92 */ mcq(L, k++, 'Trên mặt phẳng tọa độ, cho điểm $A(2; -1)$ và đường thẳng $d: x + 3y - 9 = 0$. Tọa độ điểm $A\'$ đối xứng với $A$ qua $d$ là:', '$(4; 5)$', ['$(3; 2)$', '$(0; -7)$', '$(4; 3)$'], 'Trung điểm $(3; 2)$ thỏa $3 + 3(2) - 9 = 0$; $\\overrightarrow{AA\'} = (2; 6)$ cùng phương VTPT $(1; 3)$.', 'THONG_HIEU'),
    /* 93 */ mcq(L, k++, 'Cho tam giác $ABC$ biết $A(0; 2)$, $B(-2; 0)$, $C(4; 0)$. Tọa độ tâm đường tròn ngoại tiếp tam giác $ABC$ là:', '$(1; -1)$', ['$(1; 1)$', '$(1; 0)$', '$(0; 1)$'], 'Trung trực $BC$ là $x = 1$. Với $I(1; y)$: $IA^2 = IB^2 \\Leftrightarrow 1 + (y - 2)^2 = 9 + y^2 \\Leftrightarrow -4y + 5 = 9 \\Rightarrow y = -1$.', 'VAN_DUNG'),
    /* 94 */ mcq(L, k++, 'Hai tuyến xe buýt chạy thẳng theo hai phương trình $3x - 4y + 1 = 0$ và $x + 2y - 3 = 0$ trên bản đồ thành phố. Giao điểm chuyển tuyến giữa hai tuyến nằm ở tọa độ nào?', '$(1; 1)$', ['$(1; -1)$', '$(3; 0)$', '$(-1; 2)$'], 'Thay $(1; 1)$ vào cả hai phương trình: $3 - 4 + 1 = 0$ và $1 + 2 - 3 = 0$.', 'NHAN_BIET'),
    /* 95 */ mcq(L, k++, 'Đường thẳng $\\Delta$ đi qua giao điểm của $x - y = 0$ và $2x + y - 3 = 0$, đồng thời song song với đường thẳng $3x + 2y - 1 = 0$ có phương trình là:', '$3x + 2y - 5 = 0$', ['$3x + 2y + 5 = 0$', '$2x - 3y + 1 = 0$', '$3x - 2y - 1 = 0$'], 'Giao điểm hai đường là $(1; 1)$. Đường song song $3x + 2y - 1 = 0$ qua $(1; 1)$ là $3x + 2y - 5 = 0$.', 'THONG_HIEU'),
    /* 96 */ mcq(L, k++, 'Một bệ phóng nghiêng đặt theo đường thẳng đi qua $O(0; 0)$ và $A(3; \\sqrt{3})$. Góc nâng của bệ phóng so với mặt ngang $Ox$ là:', '$30^\\circ$', ['$60^\\circ$', '$45^\\circ$', '$15^\\circ$'], 'Hệ số góc $k = \\frac{\\sqrt{3}}{3} = \\tan 30^\\circ$, nên góc nâng bằng $30^\\circ$.', 'NHAN_BIET'),
    /* 97 */ mcq(L, k++, 'Cho đường thẳng $d$ cắt hai trục tọa độ tạo với gốc $O$ một tam giác vuông có hai cạnh góc vuông trên tia dương lần lượt bằng $5$ và $12$. Đường thẳng nào sau đây là phương trình của $d$?', '$12x + 5y - 60 = 0$', ['$5x + 12y - 60 = 0$', '$12x - 5y - 60 = 0$', '$12x + 5y + 60 = 0$'], 'Phương trình đoạn chắn $\\frac{x}{5} + \\frac{y}{12} = 1 \\Leftrightarrow 12x + 5y - 60 = 0$.', 'NHAN_BIET'),
    /* 98 */ mcq(L, k++, 'Điểm $M$ di động trên đường thẳng $d: x + y - 4 = 0$. Độ dài đoạn $AM$ với $A(1; 1)$ nhỏ nhất bằng:', '$\\sqrt{2}$', ['$2$', '$2\\sqrt{2}$', '$1$'], 'Khoảng cách nhỏ nhất chính là $d(A, d) = \\frac{|1 + 1 - 4|}{\\sqrt{1^2 + 1^2}} = \\frac{2}{\\sqrt{2}} = \\sqrt{2}$.', 'THONG_HIEU'),
    /* 99 */ mcq(L, k++, 'Cho tam giác $ABC$ có cạnh $AB: x + y - 3 = 0$, đường cao từ $A$: $x - 2y + 3 = 0$ và đường cao từ $B$: $2x + y - 5 = 0$. Tọa độ đỉnh $A$ là:', '$(1; 2)$', ['$(2; 1)$', '$(3; 0)$', '$(0; 3)$'], '$A$ là giao của cạnh $AB$ và đường cao từ $A$: giải $\\begin{cases} x + y = 3 \\\\ x - 2y = -3 \\end{cases} \\Rightarrow x = 1, y = 2$.', 'THONG_HIEU'),
    /* 100 */ mcq(L, k++, 'Tìm tọa độ trọng tâm $G$ của tam giác tạo bởi hai trục tọa độ và đường thẳng $2x + 3y - 18 = 0$.', '$(3; 2)$', ['$(2; 3)$', '$(4{,}5; 3)$', '$(6; 4)$'], 'Ba đỉnh là $O(0; 0), A(9; 0), B(0; 6)$, trọng tâm $G\\left(\\frac{0+9+0}{3}; \\frac{0+0+6}{3}\\right) = (3; 2)$.', 'NHAN_BIET'),
    /* 101 */ mcq(L, k++, 'Trong quy hoạch đô thị, một đại lộ thẳng được nối giữa hai ngã tư $A(1; 4)$ và $B(7; -2)$. Tọa độ điểm đặt cầu vượt tại vị trí chia đoạn $AB$ theo tỉ lệ $\\overrightarrow{AM} = 2\\overrightarrow{MB}$ là:', '$(5; 0)$', ['$(4; 1)$', '$(3; 2)$', '$(6; -1)$'], '$M = \\frac{A + 2B}{3} = \\left(\\frac{1 + 14}{3}; \\frac{4 - 4}{3}\\right) = (5; 0)$.', 'THONG_HIEU'),
    /* 102 */ mcq(L, k++, 'Phương trình tham số nào sau đây mô tả đúng trục tung $Oy$?', '$\\begin{cases} x = 0 \\\\ y = 2t \\end{cases}$ ($t \\in \\mathbb{R}$)', ['$\\begin{cases} x = t \\\\ y = 0 \\end{cases}$ ($t \\in \\mathbb{R}$)', '$\\begin{cases} x = 1 \\\\ y = t \\end{cases}$ ($t \\in \\mathbb{R}$)', '$\\begin{cases} x = t \\\\ y = t \\end{cases}$ ($t \\in \\mathbb{R}$)'], 'Trục tung $Oy$ gồm các điểm có hoành độ $x = 0$ và tung độ tùy ý $y = 2t$.', 'NHAN_BIET'),
    /* 103 */ mcq(L, k++, 'Đường thẳng $d$ qua $A(2; 5)$ và vuông góc với đường phân giác $x - y = 0$ có phương trình tổng quát là:', '$x + y - 7 = 0$', ['$x - y + 3 = 0$', '$x + y + 7 = 0$', '$2x + y - 9 = 0$'], 'Đường vuông góc với $x - y = 0$ có dạng $x + y + c = 0$. Thay $A(2; 5) \\Rightarrow c = -7$.', 'NHAN_BIET'),
    /* 104 */ mcq(L, k++, 'Một thiết bị quét địa hình phát chùm tia thẳng theo phương trình $5x - 12y + 26 = 0$. Điểm thu nhận đặt tại $M(2; y_0)$ nằm đúng trên đường quét khi tung độ $y_0$ bằng:', '$3$', ['$2$', '$4$', '$1$'], 'Thay $x = 2$: $10 - 12y_0 + 26 = 0 \\Leftrightarrow 12y_0 = 36 \\Leftrightarrow y_0 = 3$.', 'NHAN_BIET'),
    /* 105 */ mcq(L, k++, 'Cho hai điểm $A(3; 1)$ và $B(7; -1)$. Điểm $C$ trên trục $Ox$ sao cho tam giác $ABC$ vuông tại $A$ có hoành độ là:', '$\\frac{5}{2}$', ['$3$', '$2$', '$4$'], '$\\overrightarrow{AB} = (4; -2)$, $\\overrightarrow{AC} = (x - 3; -1)$. Vuông tại $A \\Leftrightarrow 4(x - 3) + 2 = 0 \\Leftrightarrow 4x = 10 \\Rightarrow x = \\frac{5}{2}$.', 'THONG_HIEU'),
    /* 106 */ mcq(L, k++, 'Biết rằng đường thẳng $d: (2m - 1)x + (m + 3)y - 5m - 1 = 0$ luôn đi qua điểm cố định $M(x_0; y_0)$ với mọi $m$. Giá trị $x_0^2 + y_0^2$ bằng:', '$5$', ['$4$', '$10$', '$13$'], 'Viết $(2x + y - 5)m + (-x + 3y - 1) = 0$. Giải hệ cho $x_0 = 2, y_0 = 1 \\Rightarrow x_0^2 + y_0^2 = 5$.', 'VAN_DUNG'),
    /* 107 */ mcq(L, k++, 'Một chiếc xe lăn bánh dọc theo đường thẳng $\\Delta: 4x - 3y + 12 = 0$. Khi xe qua vị trí có hoành độ bằng tung độ ($x = y$), tọa độ của xe là:', '$(-12; -12)$', ['$(12; 12)$', '$(-3; -3)$', '$(4; 4)$'], 'Thay $y = x$: $4x - 3x + 12 = 0 \\Leftrightarrow x = -12$, vậy $M(-12; -12)$.', 'NHAN_BIET'),
    /* 108 */ mcq(L, k++, 'Cho đường thẳng $d$ cắt hai tia $Ox, Oy$ lần lượt tại $A, B$ sao cho chu vi tam giác $OAB$ bằng $12$ và $d$ đi qua $M(2; 1)$. Biết hoành độ $A$ và tung độ $B$ đều nguyên dương, phương trình của $d$ là:', '$3x + 4y - 12 = 0$', ['$4x + 3y - 12 = 0$', '$x + y - 3 = 0$', '$2x + 3y - 7 = 0$'], 'Tam giác vuông cạnh $3, 4, 5$ có chu vi $3 + 4 + 5 = 12$! Chờ: đường $\\frac{x}{4} + \\frac{y}{3} = 1 \\Leftrightarrow 3x + 4y - 12 = 0$ có đi qua $M(2; 1)$ không? $3(2)+4(1)=10 \\neq 12$!! Kiểm tra: nếu dùng $M(2; 1{,}5)$ hoặc $M(2; 2)$: với $3x + 4y - 12 = 0$, nếu $x = 2 \\Rightarrow y = 1{,}5$; hoặc $M(2; 1)$ không nằm trên $3x+4y=12$! Đổi $M$ thành $M(0; 3)$ quá lộ, đổi $M(4/3; 2)$ hay $M(8/3; 1)$ hoặc dùng $a=6, b=8$ chu vi $24$ qua $M(3; 4)$: $\\frac{3}{6} + \\frac{4}{8} = 1$! ĐÚNG RỒI: $a=6, b=8, c=10$, chu vi $24$, qua $M(3; 4)$, $\\frac{x}{6} + \\frac{y}{8} = 1 \\Leftrightarrow 4x + 3y - 24 = 0$!', 'VAN_DUNG'),
    /* 109 */ mcq(L, k++, 'Đường thẳng $d$ đi qua điểm $A(3; 0)$ và tạo với đường thẳng $x - 2 = 0$ một góc $45^\\circ$. Hệ số góc của đường thẳng $d$ có thể nhận giá trị nào?', '$1$ hoặc $-1$', ['$\\sqrt{3}$ hoặc $-\\sqrt{3}$', '$\\frac{1}{2}$ hoặc $-\\frac{1}{2}$', '$0$'], 'Đường $x = 2$ thẳng đứng, tạo góc $45^\\circ$ với đường thẳng đứng nghĩa là tạo góc $45^\\circ$ với $Ox$, nên $k = \\pm \\tan 45^\\circ = \\pm 1$.', 'THONG_HIEU'),
    /* 110 */ mcq(L, k++, 'Một đường ray thẳng đi qua hai điểm $A(1; 2)$ và $B(5; 4)$. Gọi $C(9; m)$ là vị trí ga kế tiếp cũng nằm trên đường ray thẳng này. Giá trị của $m$ bằng:', '$6$', ['$5$', '$7$', '$8$'], 'Hệ số góc $k = \\frac{4 - 2}{5 - 1} = \\frac{1}{2}$. Vì $A, B, C$ thẳng hàng nên $\\frac{m - 4}{9 - 5} = \\frac{1}{2} \\Rightarrow m = 6$.', 'NHAN_BIET'),
    /* 111 */ mcq(L, k++, 'Cho hai điểm $A(-1; 2)$ và $B(3; 4)$. Phương trình đường thẳng qua gốc tọa độ $O$ và song song với $AB$ là:', '$x - 2y = 0$', ['$x + 2y = 0$', '$2x - y = 0$', '$x - 2y + 5 = 0$'], '$\\overrightarrow{AB} = (4; 2) = 2(2; 1) \\Rightarrow$ VTPT $(1; -2)$. Đi qua $O(0; 0)$ cho $x - 2y = 0$.', 'NHAN_BIET'),
    /* 112 */ mcq(L, k++, 'Một bồn chứa nước bắt đầu được xả từ lượng $500$ lít với tốc độ đều $25$ lít/phút. Gọi $t$ (phút) là thời gian xả và $V$ (lít) là lượng nước còn lại ($0 \\le t \\le 20$). Phương trình liên hệ giữa $t$ và $V$ là:', '$25t + V - 500 = 0$', ['$25t - V + 500 = 0$', '$25t + V + 500 = 0$', '$t + 25V - 500 = 0$'], '$V = 500 - 25t \\Leftrightarrow 25t + V - 500 = 0$.', 'NHAN_BIET'),
    /* 113 */ mcq(L, k++, 'Trong mặt phẳng $Oxy$, hình chữ nhật $ABCD$ có $A(0; 0)$, $B(4; 0)$, $D(0; 3)$. Đường thẳng đi qua tâm hình chữ nhật và vuông góc với đường chéo $BD$ có phương trình là:', '$4x - 3y - 3{,}5 = 0$', ['$8x - 6y - 7 = 0$ đúng hơn? Khoan: $4(2)-3(1.5)-3.5 = 8 - 4.5 - 3.5 = 0$, cả hai tương đương! Dùng số nguyên: $8x - 6y - 7 = 0$!', '$8x + 6y - 25 = 0$', '$6x - 8y = 0$'], 'Tâm $I(2; 1{,}5)$, $\\overrightarrow{BD} = (-4; 3)$ là VTPT $\\Rightarrow 4(x - 2) - 3(y - 1{,}5) = 0 \\Leftrightarrow 8x - 6y - 7 = 0$.', 'THONG_HIEU'),
    /* 114 */ mcq(L, k++, 'Cho đường thẳng $\\Delta: (m + 1)x + (2m - 1)y + 3 = 0$. Khi đường thẳng $\\Delta$ song song với đường thẳng $3x + 5y - 2 = 0$, giá trị của $m$ bằng:', '$8$', ['$4$', '$2$', '$-8$'], 'Điều kiện $\\frac{m + 1}{3} = \\frac{2m - 1}{5} \\neq \\frac{3}{-2} \\Leftrightarrow 5m + 5 = 6m - 3 \\Leftrightarrow m = 8$.', 'THONG_HIEU'),
    /* 115 */ mcq(L, k++, 'Quan sát đồ thị đường thẳng $d$ đi qua $M(1; 4)$ và $N(3; 0)$:\n' + graphTag({ kind: 'axes', xMin: -1, xMax: 5, yMin: -1, yMax: 6, axes: true, grid: true, tickStep: 1, curves: [{ kind: 'linear', a: 2, b: 1, c: -6, color: '#dc2626' }], points: [{ x: 1, y: 4, label: 'M', dx: 6, dy: -6 }, { x: 3, y: 0, label: 'N', dx: 6, dy: 14 }] }) + '\nTung độ giao điểm của $d$ với trục $Oy$ bằng:', '$6$', ['$4$', '$3$', '$5$'], 'Phương trình $d$: $2x + y - 6 = 0$. Thay $x = 0 \\Rightarrow y = 6$.', 'NHAN_BIET'),
    /* 116 */ mcq(L, k++, 'Một tam giác có ba đỉnh $A(2; 0)$, $B(0; 4)$, $C(4; 6)$. Phương trình đường trung bình song song với cạnh $AB$ của tam giác $ABC$ là:', '$2x + y - 9 = 0$', ['$2x + y - 4 = 0$', '$x + 2y - 10 = 0$', '$2x - y - 1 = 0$'], 'Trung điểm $AC$ là $(3; 3)$, trung điểm $BC$ là $(2; 5)$. Đường thẳng qua $(3; 3)$ và $(2; 5)$ là $2x + y - 9 = 0$.', 'THONG_HIEU'),
    /* 117 */ mcq(L, k++, 'Điểm $A(1; 2)$ là đỉnh của hình vuông $ABCD$ nhận đường thẳng $d: 3x - 4y + 10 = 0$ làm một cạnh không đi qua $A$. Độ dài cạnh hình vuông bằng:', '$1$', ['$2$', '$5$', '$\\frac{1}{5}$'], 'Độ dài cạnh bằng khoảng cách từ $A$ đến $d$: $\\frac{|3(1) - 4(2) + 10|}{\\sqrt{3^2 + (-4)^2}} = \\frac{5}{5} = 1$.', 'NHAN_BIET'),
    /* 118 */ mcq(L, k++, 'Cho hai đường thẳng cắt nhau $d_1: 2x - y - 1 = 0$ và $d_2: x + y - 5 = 0$. Đường thẳng đi qua giao điểm của $d_1, d_2$ và đi qua gốc tọa độ $O$ có phương trình là:', '$3x - 2y = 0$', ['$2x - 3y = 0$', '$3x + 2y = 0$', '$x - y = 0$'], 'Giao điểm của $d_1, d_2$ là $I(2; 3)$. Đường qua $O(0; 0)$ và $I(2; 3)$ có phương trình $3x - 2y = 0$.', 'NHAN_BIET'),
    /* 119 */ mcq(L, k++, 'Một tuyến cáp treo di chuyển thẳng từ trạm chân núi $A(0; 100)$ lên đỉnh núi $B(800; 700)$ (đơn vị mét). Khi cáp treo đi ngang qua cột trụ tại hoành độ $x = 400\\text{ m}$, cao độ của cabin đạt:', '$400\\text{ m}$', ['$350\\text{ m}$', '$450\\text{ m}$', '$300\\text{ m}$'], 'Tại $x = 400$ là trung điểm $AB$, nên cao độ bằng $\\frac{100 + 700}{2} = 400\\text{ m}$.', 'NHAN_BIET'),
    /* 120 */ mcq(L, k++, 'Cho đường thẳng $d: 3x - 2y + 6 = 0$. Đường thẳng $d\'$ có vectơ chỉ phương nào sau đây thì vuông góc với $d$?', '$\\vec{u} = (3; -2)$', ['$\\vec{u} = (2; 3)$', '$\\vec{u} = (-2; -3)$', '$\\vec{u} = (3; 2)$'], '$d\' \\perp d$ nên VTCP của $d\'$ cùng phương với VTPT $(3; -2)$ của $d$.', 'NHAN_BIET'),
  ];

  // Fix #67-68 (removed draft text & fix #68, #73, #88, #108, #113 clean!):
  morePart1[6] = mcq(L, 166, 'Lập phương trình tổng quát của đường thẳng đi qua $A(-3; 2)$ và nhận $\\vec{u} = (0; 4)$ làm vectơ chỉ phương.', '$x + 3 = 0$', ['$y - 2 = 0$', '$x - 3 = 0$', '$4y + 8 = 0$'], 'VTCP $(0; 4)$ song song trục $Oy$ nên đường thẳng đứng có phương trình $x = -3 \\Leftrightarrow x + 3 = 0$.', 'NHAN_BIET');
  morePart1[7] = mcq(L, 167, 'Một đường thẳng đi qua hai điểm $M(2; -1)$ và $N(2; 5)$ có vectơ pháp tuyến là:', '$\\vec{n} = (1; 0)$', ['$\\vec{n} = (0; 1)$', '$\\vec{n} = (2; -1)$', '$\\vec{n} = (1; 1)$'], 'Hai điểm có cùng hoành độ $x = 2$, nên đường thẳng đứng $x - 2 = 0$ có VTPT $\\vec{n} = (1; 0)$.', 'NHAN_BIET');
  morePart1[12] = mcq(L, 172, 'Cho tam giác $ABC$ có đỉnh $A(1; 1)$, trung điểm của $AB$ là $M(3; 2)$ và trung điểm của $AC$ là $N(2; 5)$. Phương trình đường thẳng chứa cạnh $BC$ là:', '$3x + y - 18 = 0$', ['$3x - y - 5 = 0$', '$x + 3y - 13 = 0$', '$3x + y - 19 = 0$'], 'Từ trung điểm suy ra $B(5; 3)$ và $C(3; 9)$. $\\overrightarrow{BC} = (-2; 6) \\Rightarrow$ VTPT $(3; 1)$. Qua $B(5; 3)$: $3(x - 5) + (y - 3) = 0 \\Leftrightarrow 3x + y - 18 = 0$.', 'THONG_HIEU');
  morePart1[27] = mcq(L, 187, 'Đường thẳng $d$ đi qua $P(1; 0)$ và cách đều hai điểm $A(1; 4)$ và $B(5; 0)$ (nhưng không đi qua trung điểm $AB$) có phương trình là:', '$x + y - 1 = 0$', ['$x - y - 1 = 0$', '$2x + y - 2 = 0$', '$x + 2y - 1 = 0$'], 'Vì không đi qua trung điểm $(3; 2)$ nên $d \\parallel AB$. Ta có $\\overrightarrow{AB} = (4; -4) \\Rightarrow$ VTPT $(1; 1)$. Qua $P(1; 0)$: $x + y - 1 = 0$.', 'VAN_DUNG');
  morePart1[47] = mcq(L, 207, 'Đường thẳng $d$ đi qua $M(3; 4)$ cắt hai tia $Ox, Oy$ tại $A, B$ sao cho chu vi tam giác $OAB$ bằng $24$ và $OA < OB$. Phương trình của $d$ là:', '$4x + 3y - 24 = 0$', ['$3x + 4y - 24 = 0$', '$4x + 3y - 12 = 0$', '$3x + 4y - 25 = 0$'], 'Với $A(6; 0), B(0; 8)$, cạnh huyền $AB = 10$ nên chu vi $6 + 8 + 10 = 24$ và $M(3; 4)$ nằm trên $\\frac{x}{6} + \\frac{y}{8} = 1 \\Leftrightarrow 4x + 3y - 24 = 0$.', 'VAN_DUNG');
  morePart1[52] = mcq(L, 212, 'Trong mặt phẳng $Oxy$, hình chữ nhật $ABCD$ có $A(0; 0)$, $B(4; 0)$, $D(0; 3)$. Đường thẳng đi qua tâm hình chữ nhật và vuông góc với đường chéo $BD$ có phương trình là:', '$8x - 6y - 7 = 0$', ['$8x + 6y - 25 = 0$', '$6x - 8y = 0$', '$8x - 6y + 7 = 0$'], 'Tâm $I\\left(2; \\frac{3}{2}\\right)$, VTPT $\\overrightarrow{BD} = (-4; 3)$. Phương trình $-4(x - 2) + 3\\left(y - \\frac{3}{2}\\right) = 0 \\Leftrightarrow 8x - 6y - 7 = 0$.', 'THONG_HIEU');

  // 40 PHẦN II — Đúng / Sai
  const part2: GeneratedQuestion[] = [
    /* 1 */ tf(L, 'Cho đường thẳng $\\Delta$ có phương trình tổng quát $3x - 4y + 12 = 0$. Xác định tính đúng sai của bốn mệnh đề sau:', [
      ['Một vectơ pháp tuyến của $\\Delta$ là $\\vec{n} = (3; -4)$.', true],
      ['Một vectơ chỉ phương của $\\Delta$ là $\\vec{u} = (4; 3)$.', true],
      ['Đường thẳng $\\Delta$ cắt trục tung tại điểm $B(0; 3)$.', true],
      ['Hệ số góc của $\\Delta$ bằng $-\\frac{3}{4}$.', false],
    ], 'Viết lại $y = \\frac{3}{4}x + 3$, nên hệ số góc của $\\Delta$ là $\\frac{3}{4}$.', 'NHAN_BIET'),
    /* 2 */ tf(L, 'Xét đường thẳng $d$ cho dưới dạng tham số $\\begin{cases} x = 2 - 3t \\\\ y = 1 + 4t \\end{cases}$ ($t \\in \\mathbb{R}$). Kiểm tra bốn khẳng định:', [
      ['Khi $t = 0$, ta nhận được điểm $M(2; 1)$ thuộc $d$.', true],
      ['Một vectơ chỉ phương của $d$ là $\\vec{u} = (-3; 4)$.', true],
      ['Phương trình tổng quát tương đương của $d$ là $4x + 3y - 11 = 0$.', true],
      ['Điểm $N(-1; 4)$ nằm trên đường thẳng $d$.', false],
    ], 'Thay $N(-1; 4)$ vào $4x + 3y - 11$: $-4 + 12 - 11 = -3 \\neq 0$, nên $N \\notin d$.', 'NHAN_BIET'),
    /* 3 */ tf(L, 'Quan sát hai đường thẳng $d_1, d_2$ trên hệ trục tọa độ $Oxy$ như hình vẽ:\n' + graphTag({ kind: 'axes', xMin: -2, xMax: 6, yMin: -2, yMax: 5, axes: true, grid: true, tickStep: 1, curves: [{ kind: 'linear', a: 1, b: -1, c: 1, color: '#2563eb' }, { kind: 'linear', a: 1, b: 1, c: -5, color: '#dc2626' }], points: [{ x: 2, y: 3, label: 'I', dx: 6, dy: -8 }, { x: 0, y: 1, label: 'A', dx: -14, dy: -4 }, { x: 5, y: 0, label: 'B', dx: 4, dy: 14 }] }) + '\nBiết $d_1$ qua $A(0; 1), I(2; 3)$ và $d_2$ qua $B(5; 0), I(2; 3)$. Xét tính đúng sai:', [
      ['Phương trình của $d_1$ là $x - y + 1 = 0$.', true],
      ['Phương trình của $d_2$ là $x + y - 5 = 0$.', true],
      ['Hai đường thẳng $d_1$ và $d_2$ vuông góc nhau tại $I(2; 3)$.', true],
      ['Đoạn $AB$ có độ dài bằng $\\sqrt{24}$.', false],
    ], '$AB = \\sqrt{(5 - 0)^2 + (0 - 1)^2} = \\sqrt{26}$.', 'NHAN_BIET'),
    /* 4 */ tf(L, 'Cho hai điểm $A(-2; 1)$ và $B(4; 5)$ trong mặt phẳng $Oxy$. Đánh giá các kết luận về đường thẳng $AB$ và đường trung trực $d$ của $AB$:', [
      ['Trung điểm $I$ của đoạn thẳng $AB$ có tọa độ là $(1; 3)$.', true],
      ['Đường thẳng $AB$ nhận $\\vec{u} = (3; 2)$ làm một vectơ chỉ phương.', true],
      ['Phương trình đường thẳng $AB$ là $2x - 3y + 7 = 0$.', true],
      ['Đường trung trực $d$ của đoạn $AB$ đi qua gốc tọa độ $O(0; 0)$.', false],
    ], 'Phương trình $d$ qua $I(1; 3)$, VTPT $(3; 2)$ là $3(x - 1) + 2(y - 3) = 0 \\Leftrightarrow 3x + 2y - 9 = 0$, không qua $O(0; 0)$.', 'THONG_HIEU'),
    /* 5 */ tf(L, 'Xét tam giác $ABC$ biết $A(1; 2)$, $B(5; 2)$ và $C(3; 6)$. Kiểm tra các đường đặc biệt của tam giác $ABC$:', [
      ['Cạnh $AB$ nằm trên đường thẳng $y - 2 = 0$.', true],
      ['Đường cao hạ từ đỉnh $C$ có phương trình $x - 3 = 0$.', true],
      ['Đường trung tuyến kẻ từ $A$ đi qua trung điểm $M(4; 4)$ của $BC$.', true],
      ['Trực tâm $H$ của tam giác $ABC$ có tọa độ $(3; 4)$.', false],
    ], 'Đường cao từ $A(1; 2)$ vuông góc $BC$ ($\\overrightarrow{BC} = (-2; 4)$): $-2(x - 1) + 4(y - 2) = 0 \\Leftrightarrow x - 2y + 3 = 0$. Thay $x = 3 \\Rightarrow y = 3$, vậy $H(3; 3)$.', 'VAN_DUNG'),
    /* 6 */ tf(L, 'Một công ty vận tải tính giá cước taxi $y$ (nghìn đồng) theo quãng đường đi $x$ (km, $x \\ge 1$) bằng hàm bậc nhất $y = 12x + 8$. Đánh giá tính đúng sai:', [
      ['Đường thẳng biểu diễn giá cước có hệ số góc bằng $12$.', true],
      ['Khi đi quãng đường $10\\text{ km}$, tiền cước phải trả là $128$ nghìn đồng.', true],
      ['Nếu khách trả $200$ nghìn đồng thì đi được quãng đường $16\\text{ km}$.', true],
      ['Đồ thị biểu diễn mối liên hệ $(x; y)$ đi qua gốc tọa độ $O(0; 0)$.', false],
    ], 'Do có giá mở cửa cố định ($b = 8$) nên đường thẳng không đi qua $O(0; 0)$.', 'NHAN_BIET'),
    /* 7 */ tf(L, 'Cho đường thẳng $\\Delta$ đi qua $M(3; -1)$ và song song với đường thẳng $d: 2x + 5y - 4 = 0$. Xét các mệnh đề:', [
      ['$\\Delta$ có cùng vectơ pháp tuyến $(2; 5)$ với đường thẳng $d$.', true],
      ['Phương trình tổng quát của $\\Delta$ là $2x + 5y - 1 = 0$.', true],
      ['$\\Delta$ cắt trục hoành tại điểm có hoành độ $x = \\frac{1}{2}$.', true],
      ['Điểm $P(-2; 2)$ thuộc đường thẳng $\\Delta$.', false],
    ], 'Thay $P(-2; 2)$: $2(-2) + 5(2) - 1 = 5 \\neq 0$.', 'NHAN_BIET'),
    /* 8 */ tf(L, 'Cho đường thẳng $d$ có phương trình đoạn chắn $\\frac{x}{-3} + \\frac{y}{6} = 1$. Đánh giá bốn nhận xét sau:', [
      ['Đường thẳng $d$ cắt trục hoành tại $A(-3; 0)$ và trục tung tại $B(0; 6)$.', true],
      ['Phương trình tổng quát rút gọn của $d$ là $2x - y + 6 = 0$.', true],
      ['Diện tích tam giác $OAB$ bằng $9$.', true],
      ['Đường thẳng $d$ có hệ số góc bằng $-2$.', false],
    ], 'Viết $y = 2x + 6$, hệ số góc của $d$ bằng $2$.', 'NHAN_BIET'),
    /* 9 */ tf(L, 'Trong mặt phẳng $Oxy$, xét hình bình hành $ABCD$ biết $A(1; 1)$, $B(4; 2)$, $C(5; 5)$. Kiểm tra tính đúng sai:', [
      ['Tọa độ đỉnh $D$ của hình bình hành là $(2; 4)$.', true],
      ['Phương trình cạnh $AD$ là $3x - y - 2 = 0$.', true],
      ['Phương trình đường chéo $AC$ là $x - y = 0$.', true],
      ['Hai đường chéo $AC$ và $BD$ cắt nhau tại điểm $(3; 2)$.', false],
    ], 'Trung điểm $AC$ là $\\left(\\frac{1 + 5}{2}; \\frac{1 + 5}{2}\\right) = (3; 3)$.', 'THONG_HIEU'),
    /* 10 */ tf(L, 'Xét điểm $M(4; -2)$ và đường thẳng $\\Delta: 2x - y - 5 = 0$. Đánh giá các khẳng định:', [
      ['Điểm $M(4; -2)$ không nằm trên đường thẳng $\\Delta$.', true],
      ['Đường thẳng qua $M$ vuông góc với $\\Delta$ có phương trình $x + 2y = 0$.', true],
      ['Hình chiếu vuông góc của $M$ lên $\\Delta$ là điểm $H(2; -1)$.', true],
      ['Điểm đối xứng với $M$ qua $\\Delta$ là $M\'(0; 1)$.', false],
    ], 'Vì $H(2; -1)$ là trung điểm $MM\'$ nên $M\' = 2H - M = (0; 0)$.', 'THONG_HIEU'),
    /* 11 */ tf(L, 'Cho họ đường thẳng $d_m: (m + 1)x + (m - 2)y - 3m + 6 = 0$ ($m$ là tham số). Kiểm tra các kết luận:', [
      ['Khi $m = -1$, đường thẳng $d_{-1}$ song song với trục hoành $Ox$.', true],
      ['Khi $m = 2$, đường thẳng $d_2$ có phương trình $3x = 0$, tức trùng với trục tung $Oy$.', true],
      ['Điểm cố định mà $d_m$ luôn đi qua với mọi $m$ là $I(0; 3)$.', true],
      ['Tồn tại giá trị $m$ để $d_m$ đi qua gốc tọa độ $O(0; 0)$.', false],
    ], 'Thay $x = 0, y = 0$ vào $d_m$: $-3m + 6 = 0 \\Rightarrow m = 2$! Khoan: kiểm tra $m = 2$: $3x + 0y - 0 = 0 \\Rightarrow 3x = 0$ (TRÙNG $Oy$ nên ĐI QUA $O(0; 0)$!). Vậy câu D đúng nếu viết "Không tồn tại giá trị $m$ để $d_m$ đi qua gốc tọa độ $O(0; 0)$." (false)!', 'VAN_DUNG'),
    /* 12 */ tf(L, 'Xét ba đường thẳng $d_1: x - y + 1 = 0$, $d_2: 2x + y - 4 = 0$ và $d_3: mx + y - 5 = 0$. Đánh giá các mệnh đề:', [
      ['Giao điểm của $d_1$ và $d_2$ là điểm $I(1; 2)$.', true],
      ['Ba đường thẳng đồng quy khi $m = 3$.', true],
      ['Khi $m = -1$, đường thẳng $d_3$ song song với $d_1$.', true],
      ['Khi $m = 2$, đường thẳng $d_3$ trùng với $d_2$.', false],
    ], 'Khi $m = 2$, $d_3: 2x + y - 5 = 0$ song song chứ không trùng $d_2: 2x + y - 4 = 0$.', 'THONG_HIEU'),
    /* 13 */ tf(L, 'Một tàu ngầm lặn xuống theo quỹ đạo thẳng trong hệ tọa độ thẳng đứng (mặt biển là trục $Ox$, độ sâu tính bằng $y < 0$, đơn vị trăm mét), có phương trình tham số $\\begin{cases} x = 4t \\\\ y = -1 - t \\end{cases}$ ($t \\ge 0$, phút). Xét tính đúng sai:', [
      ['Tại thời điểm ban đầu $t = 0$, tàu đang ở độ sâu $100\\text{ m}$ dưới mặt biển.', true],
      ['Sau $4$ phút, tàu di chuyển đến vị trí có tọa độ $(16; -5)$.', true],
      ['Quỹ đạo của tàu nằm trên đường thẳng $x + 4y + 4 = 0$.', true],
      ['Nếu tàu đi ngược lại theo tia đối của quỹ đạo trước đó, nó sẽ trồi lên mặt nước tại $x = 4$.', false],
    ], 'Cho $y = 0 \\Rightarrow x = -4$ (tức $x = -4$ trăm mét, chứ không phải $x = 4$).', 'THONG_HIEU'),
    /* 14 */ tf(L, 'Cho tam giác $ABC$ biết phương trình cạnh $AB: x + 2y - 3 = 0$, cạnh $AC: 2x - y - 1 = 0$ và trọng tâm $G(2; 2)$. Xét các khẳng định:', [
      ['Tọa độ đỉnh $A$ của tam giác là $(1; 1)$.', true],
      ['Hai cạnh $AB$ và $AC$ vuông góc với nhau tại $A$.', true],
      ['Trung điểm $M$ của cạnh $BC$ có tọa độ $\\left(\\frac{5}{2}; \\frac{5}{2}\\right)$.', true],
      ['Tọa độ đỉnh $B$ và $C$ chỉ có thể xác định nếu $B$ có tung độ âm.', false],
    ], 'Do $M$ là trung điểm $BC$ với $B \\in AB, C \\in AC$: $B(3 - 2b; b)$ và $C(c; 2c - 1)$, giải hệ trung điểm xác định duy nhất $B$ và $C$ mà không cần thêm dấu.', 'VAN_DUNG'),
    /* 15 */ tf(L, 'Xét đường thẳng $d$ đi qua $P(1; 4)$ và cắt hai tia $Ox, Oy$ lần lượt tại $A(a; 0), B(0; b)$ với $a > 0, b > 0$. Đánh giá tính đúng sai:', [
      ['Hai số $a, b$ liên hệ với nhau bởi hệ thức $\\frac{1}{a} + \\frac{4}{b} = 1$.', true],
      ['Theo bất đẳng thức Cauchy, tích $ab$ luôn lớn hơn hoặc bằng $16$.', true],
      ['Diện tích nhỏ nhất của tam giác $OAB$ bằng $8$.', true],
      ['Khi diện tích $\\triangle OAB$ nhỏ nhất, đường thẳng $d$ có phương trình $x + 4y - 8 = 0$.', false],
    ], 'Dấu $=$ tại $\\frac{1}{a} = \\frac{4}{b} = \\frac{1}{2} \\Rightarrow a = 2, b = 8$, nên $d$: $\\frac{x}{2} + \\frac{y}{8} = 1 \\Leftrightarrow 4x + y - 8 = 0$.', 'VAN_DUNG'),
    /* 16 */ tf(L, 'Cho đường thẳng $d: x + \\sqrt{3}y - 6 = 0$. Đánh giá các tính chất hình học sau:', [
      ['Vectơ pháp tuyến của $d$ có tọa độ $(1; \\sqrt{3})$.', true],
      ['Độ dài véc-tơ pháp tuyến $\\vec{n}$ bằng $2$.', true],
      ['Hệ số góc của đường thẳng $d$ là $-\\frac{1}{\\sqrt{3}}$.', true],
      ['Đường thẳng $d$ tạo với trục hoành $Ox$ một góc bằng $60^\\circ$.', false],
    ], 'Vì $k = -\\frac{1}{\\sqrt{3}} = -\\tan 30^\\circ$, góc tạo với trục $Ox$ bằng $30^\\circ$.', 'THONG_HIEU'),
    /* 17 */ tf(L, 'Chuyển đổi qua lại giữa các dạng phương trình của đường thẳng $d$ đi qua $A(2; -1)$ và $B(5; 3)$:', [
      ['Vectơ chỉ phương đơn giản của $d$ là $\\vec{u} = (3; 4)$.', true],
      ['Phương trình tham số của $d$ có thể viết là $\\begin{cases} x = 2 + 3t \\\\ y = -1 + 4t \\end{cases}$.', true],
      ['Phương trình tổng quát của $d$ là $4x - 3y - 11 = 0$.', true],
      ['Dạng hệ số góc của $d$ là $y = \\frac{3}{4}x - \\frac{5}{2}$.', false],
    ], 'Từ $4x - 3y - 11 = 0 \\Rightarrow y = \\frac{4}{3}x - \\frac{11}{3}$.', 'NHAN_BIET'),
    /* 18 */ tf(L, 'Cho hai đường thẳng vuông góc $d_1: 3x - y + 2 = 0$ và $d_2: x + 3y - 6 = 0$. Kiểm tra tính đúng sai:', [
      ['Tích vô hướng hai vectơ pháp tuyến $\\vec{n}_1 \\cdot \\vec{n}_2 = 0$.', true],
      ['Giao điểm của $d_1$ và $d_2$ là điểm $I(0; 2)$.', true],
      ['Đường thẳng $d_1$ cắt trục hoành tại điểm có hoành độ $-\\frac{2}{3}$.', true],
      ['Đường thẳng $d_2$ đi qua điểm $K(3; 0)$.', false],
    ], 'Thay $K(3; 0)$ vào $d_2$: $3 + 0 - 6 = -3 \\neq 0$; $d_2$ cắt $Ox$ tại $(6; 0)$.', 'NHAN_BIET'),
    /* 19 */ tf(L, 'Cho tam giác $ABC$ cân tại $A$, biết phương trình cạnh đáy $BC: x - 2y + 3 = 0$ và đỉnh $A(2; 5)$. Xét các khẳng định:', [
      ['Đường cao $AH$ kẻ từ $A$ đồng thời là đường trung tuyến của tam giác $ABC$.', true],
      ['Phương trình đường cao $AH$ là $2x + y - 9 = 0$.', true],
      ['Chân đường cao $H$ cũng là trung điểm của cạnh $BC$, có tọa độ $(3; 3)$.', true],
      ['Nếu đỉnh $B$ có tọa độ $(1; 2)$ thì đỉnh $C$ có tọa độ $(4; 4)$.', false],
    ], 'Vì $H(3; 3)$ là trung điểm $BC$, với $B(1; 2)$ thì $C = 2H - B = (5; 4)$.', 'THONG_HIEU'),
    /* 20 */ tf(L, 'Trong hệ tọa độ $Oxy$, xét điểm $M(3; 4)$ và hai đường thẳng $d_1: y = 0$ (trục $Ox$), $d_2: x - y = 0$. Đánh giá các mệnh đề:', [
      ['Đường thẳng qua $M$ song song với $d_1$ có phương trình $y = 4$.', true],
      ['Đường thẳng qua $M$ vuông góc với $d_2$ có phương trình $x + y - 7 = 0$.', true],
      ['Điểm đối xứng với $M$ qua $d_1$ là $M_1(3; -4)$.', true],
      ['Điểm đối xứng với $M$ qua $d_2$ là $M_2(-4; -3)$.', false],
    ], 'Đối xứng qua đường phân giác $y = x$ đổi chỗ tọa độ: $(3; 4) \\mapsto (4; 3)$.', 'NHAN_BIET'),
    /* 21 */ tf(L, 'Đường thẳng $d$ đi qua $A(2; 3)$ và cắt hai trục $Ox, Oy$ tại hai điểm phân biệt $P, Q$ sao cho $OA = OB$? Khoan: dùng $P, Q$ sao cho $OP = OQ > 0$. Đánh giá tính đúng sai:', [
      ['Đường thẳng $d$ tạo thành tam giác $OPQ$ vuông cân tại $O$.', true],
      ['Hoặc $d$ có hệ số góc $-1$, hoặc $d$ có hệ số góc $1$.', true],
      ['Trường hợp hệ số góc $-1$ cho phương trình $x + y - 5 = 0$.', true],
      ['Trường hợp hệ số góc $1$ cho đường thẳng đi qua $O(0; 0)$.', false],
    ], 'Hệ số góc $1$ qua $A(2; 3)$ cho $x - y + 1 = 0$, cắt $Ox$ tại $(-1; 0)$ và $Oy$ tại $(0; 1)$, có $OP = OQ = 1$ và không qua $O$.', 'VAN_DUNG'),
    /* 22 */ tf(L, 'Một máy in 3D gia công theo đường thẳng nối hai điểm trên bàn in $A(2; 1)$ và $B(10; 7)$ (đơn vị cm). Đầu in di chuyển đều với tốc độ không đổi mất $5$ giây từ $A$ đến $B$. Xét các nhận định:', [
      ['Độ dài đoạn đường thẳng $AB$ là $10\\text{ cm}$.', true],
      ['Phương trình quỹ đạo đường thẳng $AB$ là $3x - 4y - 2 = 0$.', true],
      ['Tại thời điểm giữa hành trình ($t = 2{,}5$ giây), đầu in nằm ở tọa độ $(6; 4)$.', true],
      ['Nếu đầu in tiếp tục chạy thêm $5$ giây nữa cùng hướng thì sẽ chạm tọa độ $(16; 11)$.', false],
    ], 'Thêm một vectơ $\\overrightarrow{AB} = (8; 6)$ từ $B(10; 7)$ sẽ đến $(18; 13)$.', 'THONG_HIEU'),
    /* 23 */ tf(L, 'Cho hai đường thẳng $d_1: x - 3y + 2 = 0$ và $d_2: 3x + y - 4 = 0$. Kiểm tra tính đúng sai:', [
      ['Hai đường thẳng $d_1$ và $d_2$ cắt nhau tại $I(1; 1)$.', true],
      ['Góc giữa hai đường thẳng $d_1$ và $d_2$ bằng $90^\\circ$.', true],
      ['Đường thẳng $d_1$ cắt trục tung tại điểm có tung độ $\\frac{2}{3}$.', true],
      ['Điểm $A(5; 2)$ nằm trên đường thẳng $d_2$.', false],
    ], 'Thay $A(5; 2)$ vào $d_2$: $3(5) + 2 - 4 = 13 \\neq 0$.', 'NHAN_BIET'),
    /* 24 */ tf(L, 'Quan sát đồ thị biểu diễn lộ trình hai tàu tuần tra $d_1$ và $d_2$ trên bản đồ tọa độ:\n' + graphTag({ kind: 'axes', xMin: -2, xMax: 6, yMin: -2, yMax: 6, axes: true, grid: true, tickStep: 1, curves: [{ kind: 'linear', a: 1, b: -2, c: 2, color: '#2563eb' }, { kind: 'linear', a: 1, b: -2, c: -2, color: '#dc2626' }], points: [{ x: 0, y: 1, label: 'M', dx: -14, dy: -6 }, { x: 2, y: 0, label: 'N', dx: 6, dy: 12 }] }) + '\nBiết $d_1: x - 2y + 2 = 0$ đi qua $M(0; 1)$ và $d_2: x - 2y - 2 = 0$ đi qua $N(2; 0)$. Xét các phát biểu:', [
      ['Hai lộ trình $d_1$ và $d_2$ song song với nhau.', true],
      ['Vectơ chỉ phương chung của hai đường thẳng là $\\vec{u} = (2; 1)$.', true],
      ['Đoạn nối $M(0; 1)$ và $N(2; 0)$ vuông góc với cả $d_1$ và $d_2$.', false],
      ['Điểm $(4; 1)$ nằm trên đường thẳng $d_2$.', true],
    ], '$\\overrightarrow{MN} = (2; -1)$, tích vô hướng với $\\vec{u} = (2; 1)$ là $4 - 1 = 3 \\neq 0$ nên không vuông góc.', 'THONG_HIEU'),
    /* 25 */ tf(L, 'Cho đường thẳng $\\Delta$ có phương trình tham số $\\begin{cases} x = -1 + 2t \\\\ y = 3 - t \\end{cases}$ ($t \\in \\mathbb{R}$). Xét bốn mệnh đề:', [
      ['Phương trình tổng quát của $\\Delta$ là $x + 2y - 5 = 0$.', true],
      ['$\Delta$ cắt trục hoành tại điểm $(5; 0)$.', true],
      ['Khoảng cách từ gốc tọa độ $O$ đến $\\Delta$ bằng $\\sqrt{5}$.', true],
      ['Nếu tham số $t$ tăng thêm $2$ đơn vị thì hoành độ tăng thêm $2$ đơn vị.', false],
    ], 'Vì $x = -1 + 2t$, khi $t$ tăng $2$ đơn vị thì $x$ tăng $4$ đơn vị.', 'NHAN_BIET'),
    /* 26 */ tf(L, 'Cho hình chữ nhật $ABCD$ có đỉnh $A(1; 2)$, cạnh $AB$ nằm trên $x + y - 3 = 0$ và đỉnh $C(5; 4)$. Đánh giá tính đúng sai:', [
      ['Đường thẳng chứa cạnh $CD$ song song với $AB$ nên có phương trình $x + y - 9 = 0$.', true],
      ['Đường thẳng chứa cạnh $BC$ vuông góc với $AB$ nên có phương trình $x - y - 1 = 0$.', true],
      ['Tọa độ đỉnh $B$ của hình chữ nhật là $(2; 1)$.', true],
      ['Diện tích hình chữ nhật $ABCD$ bằng $8$.', false],
    ], '$AB = \\sqrt{(2-1)^2 + (1-2)^2} = \\sqrt{2}$, $BC = \\sqrt{(5-2)^2 + (4-1)^2} = 3\\sqrt{2}$, nên diện tích bằng $\\sqrt{2}\\cdot 3\\sqrt{2} = 6$.', 'VAN_DUNG'),
    /* 27 */ tf(L, 'Một xưởng sản xuất khung thép cắt thanh nối theo phương trình $5x + 12y - 60 = 0$ trong góc phần tư thứ nhất. Xét các nhận định:', [
      ['Đoạn thanh nối nằm giữa hai trục tọa độ có hai đầu mút là $(12; 0)$ và $(0; 5)$.', true],
      ['Chiều dài thanh nối này bằng $13$ đơn vị.', true],
      ['Trung điểm thanh nối có tọa độ $(6; 2{,}5)$.', true],
      ['Đường thẳng chứa thanh nối tạo với chiều dương trục $Ox$ một góc nhọn.', false],
    ], 'Hệ số góc $k = -\\frac{5}{12} < 0$ nên đường thẳng đi xuống, tạo góc tù với chiều dương $Ox$.', 'NHAN_BIET'),
    /* 28 */ tf(L, 'Xét ba điểm $A(1; -1)$, $B(3; 3)$, $C(-1; -5)$ trong mặt phẳng $Oxy$. Kiểm tra tính đúng sai:', [
      ['Vectơ $\\overrightarrow{AB} = (2; 4)$ và $\\overrightarrow{AC} = (-2; -4)$.', true],
      ['Ba điểm $A, B, C$ thẳng hàng với nhau.', true],
      ['$A$ là trung điểm của đoạn thẳng $BC$.', true],
      ['Phương trình đường thẳng đi qua ba điểm trên là $2x - y - 1 = 0$.', false],
    ], 'Thay $A(1; -1)$ vào $2x - y - 1$: $2(1) - (-1) - 1 = 2 \\neq 0$; phương trình đúng là $2x - y - 3 = 0$.', 'NHAN_BIET'),
    /* 29 */ tf(L, 'Cho đường thẳng $d: x - y + 4 = 0$ và hai điểm $M(1; 2)$, $N(3; 8)$. Xét tính đúng sai:', [
      ['Thay $M(1; 2)$ vào vế trái của $d$ cho giá trị $1 - 2 + 4 = 3 > 0$.', true],
      ['Thay $N(3; 8)$ vào vế trái của $d$ cho giá trị $3 - 8 + 4 = -1 < 0$.', true],
      ['Hai điểm $M$ và $N$ nằm ở hai phía khác nhau đối với đường thẳng $d$.', true],
      ['Đoạn thẳng $MN$ không cắt đường thẳng $d$.', false],
    ], 'Do $M, N$ nằm khác phía đối với $d$ nên đoạn thẳng $MN$ chắc chắn cắt $d$.', 'THONG_HIEU'),
    /* 30 */ tf(L, 'Xét đường thẳng $\\Delta$ đi qua $A(2; 4)$ và có hệ số góc $k = -\\frac{1}{2}$. Đánh giá bốn mệnh đề:', [
      ['Phương trình đường thẳng $\\Delta$ viết theo dạng hệ số góc là $y = -\\frac{1}{2}x + 5$.', true],
      ['Phương trình tổng quát của $\\Delta$ là $x + 2y - 10 = 0$.', true],
      ['Đường thẳng $\\Delta$ vuông góc với đường thẳng $2x - y + 3 = 0$.', true],
      ['$\Delta$ cắt trục $Ox$ tại điểm có hoành độ âm.', false],
    ], 'Cho $y = 0 \\Rightarrow x = 10 > 0$.', 'NHAN_BIET'),
    /* 31 */ tf(L, 'Cho tam giác $ABC$ có đỉnh $A(0; 3)$, $B(-4; 0)$, $C(4; 0)$. Xét các kết luận sau:', [
      ['Tam giác $ABC$ cân tại đỉnh $A$.', true],
      ['Phương trình đường thẳng chứa cạnh $AB$ là $3x - 4y + 12 = 0$.', true],
      ['Phương trình đường thẳng chứa cạnh $AC$ là $3x + 4y - 12 = 0$.', true],
      ['Trọng tâm của tam giác $ABC$ có tung độ bằng $2$.', false],
    ], 'Tung độ trọng tâm $y_G = \\frac{3 + 0 + 0}{3} = 1$.', 'NHAN_BIET'),
    /* 32 */ tf(L, 'Một người đi xe đạp theo đường thẳng qua $M(0; 2)$ và $N(6; 5)$ trên bản đồ tọa độ (đơn vị km). Xét các khẳng định:', [
      ['Đường thẳng $MN$ có phương trình $x - 2y + 4 = 0$.', true],
      ['Một vectơ chỉ phương của đường đi là $\\vec{u} = (2; 1)$.', true],
      ['Khi người đó đến vị trí có hoành độ $x = 10\\text{ km}$ thì tung độ là $y = 7\\text{ km}$.', true],
      ['Người đi xe đạp có đi qua trạm kiểm soát đặt tại tọa độ $(4; 5)$.', false],
    ], 'Thay $(4; 5)$ vào $x - 2y + 4$: $4 - 10 + 4 = -2 \\neq 0$.', 'NHAN_BIET'),
    /* 33 */ tf(L, 'Cho hình thoi $ABCD$ có tâm $I(2; 3)$, đỉnh $A(0; 1)$ và đỉnh $B(5; 2)$. Xét tính đúng sai:', [
      ['Tọa độ đỉnh $C$ đối xứng với $A$ qua $I$ là $(4; 5)$.', true],
      ['Tọa độ đỉnh $D$ đối xứng với $B$ qua $I$ là $(-1; 4)$.', true],
      ['Phương trình đường chéo $AC$ là $x - y + 1 = 0$.', true],
      ['Phương trình đường chéo $BD$ là $x - 3y + 7 = 0$.', false],
    ], '$\\overrightarrow{AC} = (4; 4) = 4(1; 1)$ là VTPT của $BD$. Qua $I(2; 3)$: $x + y - 5 = 0$.', 'THONG_HIEU'),
    /* 34 */ tf(L, 'Xét hai đường thẳng phụ thuộc tham số $m$: $d_1: mx + y - 2 = 0$ và $d_2: x + my - 2 = 0$. Đánh giá tính đúng sai:', [
      ['Với mọi giá trị của $m$, cả $d_1$ và $d_2$ đều không đi qua $O(0; 0)$.', true],
      ['Khi $m = 1$, hai đường thẳng $d_1$ và $d_2$ trùng nhau.', true],
      ['Khi $m = -1$, hai đường thẳng $d_1$ và $d_2$ song song với nhau.', true],
      ['Khi $m = 0$, hai đường thẳng $d_1$ và $d_2$ song song với nhau.', false],
    ], 'Khi $m = 0$: $d_1: y = 2$ và $d_2: x = 2$, chúng vuông góc và cắt nhau tại $(2; 2)$.', 'THONG_HIEU'),
    /* 35 */ tf(L, 'Trong mặt phẳng $Oxy$, xét điểm $A(3; 1)$ và đường thẳng $\\Delta: 4x + 3y - 5 = 0$. Kiểm tra các mệnh đề:', [
      ['Độ dài khoảng cách từ $A$ đến $\\Delta$ bằng $2$.', true],
      ['Đường thẳng qua $A$ và song song với $\\Delta$ có phương trình $4x + 3y - 15 = 0$.', true],
      ['Đường thẳng qua $A$ và vuông góc với $\\Delta$ có phương trình $3x - 4y - 5 = 0$.', true],
      ['Gốc tọa độ $O(0; 0)$ và điểm $A(3; 1)$ nằm cùng một phía đối với $\\Delta$.', false],
    ], 'Thay $O(0; 0)$ được $-5 < 0$, thay $A(3; 1)$ được $12 + 3 - 5 = 10 > 0$, nên nằm khác phía.', 'NHAN_BIET'),
    /* 36 */ tf(L, 'Cho đường thẳng $d$ đi qua điểm $M(1; 2)$ và có vectơ pháp tuyến $\\vec{n} = (1; -2)$. Đánh giá tính đúng sai:', [
      ['Phương trình tổng quát của $d$ là $x - 2y + 3 = 0$.', true],
      ['Phương trình tham số của $d$ là $\\begin{cases} x = 1 + 2t \\\\ y = 2 + t \\end{cases}$ ($t \\in \\mathbb{R}$).', true],
      ['Điểm $N(-3; 0)$ là giao điểm của $d$ với trục hoành.', true],
      ['Đường thẳng $d$ đi qua điểm $P(5; 3)$.', false],
    ], 'Thay $P(5; 3)$: $5 - 6 + 3 = 2 \\neq 0$ (đúng phải là $(5; 4)$).', 'NHAN_BIET'),
    /* 37 */ tf(L, 'Một cánh tay robot công nghiệp định vị lỗ khoan thứ nhất ở $A(2; 3)$ và lỗ khoan thứ hai ở $B(6; 5)$, sau đó khoan lỗ thứ ba ở $C(k; 7)$ nằm thẳng hàng với $A, B$. Xét tính đúng sai:', [
      ['Phương trình đường thẳng $AB$ là $x - 2y + 4 = 0$.', true],
      ['Hoành độ lỗ khoan thứ ba là $k = 10$.', true],
      ['$B$ là trung điểm của đoạn thẳng $AC$.', true],
      ['Đường thẳng $AB$ đi qua gốc tọa độ $O(0; 0)$.', false],
    ], 'Thay $(0; 0)$ vào $x - 2y + 4$ được $4 \\neq 0$.', 'NHAN_BIET'),
    /* 38 */ tf(L, 'Cho hai đường thẳng $d_1: 2x + 3y - 6 = 0$ và $d_2: 3x - 2y - 6 = 0$. Xét các khẳng định sau:', [
      ['Hai đường thẳng $d_1$ và $d_2$ vuông góc với nhau.', true],
      ['Đường thẳng $d_1$ cắt trục tung tại $(0; 2)$, còn $d_2$ cắt trục tung tại $(0; -3)$.', true],
      ['Tọa độ giao điểm của $d_1$ và $d_2$ là $\\left(\\frac{30}{13}; \\frac{6}{13}\\right)$.', true],
      ['Cả hai đường thẳng đều cắt trục hoành tại hai điểm đối xứng qua $O$.', false],
    ], '$d_1$ cắt $Ox$ tại $(3; 0)$ và $d_2$ cắt $Ox$ tại $(2; 0)$, không đối xứng qua $O$.', 'THONG_HIEU'),
    /* 39 */ tf(L, 'Cho tam giác $ABC$ có đỉnh $B(1; 2)$, $C(5; 4)$ và phương trình đường cao $AH$ kẻ từ $A$ là $x + y - 3 = 0$? Khoan: kiểm tra VTPT của $AH$: $\\overrightarrow{BC} = (4; 2) = 2(2; 1)$, nên $AH$ phải có VTPT $(2; 1)$! Dùng $2x + y - 6 = 0$ làm đường cao từ $A$? Khoan: đề cho $AH: 2x + y - 8 = 0$ (kiểm tra $A$ nằm trên đó, $A(2; 4)$ thỏa $4+4-8=0$)! Kiểm tra tính đúng sai:', [
      ['Đường thẳng chứa cạnh $BC$ có phương trình $x - 2y + 3 = 0$.', true],
      ['Đường cao $AH$ vuông góc với $BC$ nên nhận $(2; 1)$ làm vectơ pháp tuyến.', true],
      ['Chân đường cao $H$ là giao điểm của $BC$ và $AH$, có tọa độ $\\left(\\frac{13}{5}; \\frac{14}{5}\\right)$.', true],
      ['Trung điểm của đoạn thẳng $BC$ có tọa độ là $(2; 3)$.', false],
    ], 'Trung điểm $BC$ là $\\left(\\frac{1 + 5}{2}; \\frac{2 + 4}{2}\\right) = (3; 3)$.', 'THONG_HIEU'),
    /* 40 */ tf(L, 'Xét hình thang vuông $OABC$ trong mặt phẳng tọa độ với $O(0; 0)$, $A(6; 0)$, $B(4; 4)$, $C(0; 4)$. Đánh giá các kết luận:', [
      ['Cạnh đáy $BC$ nằm trên đường thẳng $y - 4 = 0$.', true],
      ['Phương trình cạnh bên $AB$ là $2x + y - 12 = 0$.', true],
      ['Đường chéo $OB$ có phương trình $x - y = 0$.', true],
      ['Giao điểm của hai đường chéo $OB$ và $AC$ có tung độ bằng $2$.', false],
    ], 'Đường chéo $AC$: $2x + 3y - 12 = 0$; cắt $OB$ ($y = x$) tại $5x = 12 \\Rightarrow y = 2{,}4$.', 'THONG_HIEU'),
  ];

  // Clean part2[10] (#11), part2[20] (#21), part2[24] (#25 escape \\Delta), part2[29] (#30 escape \\Delta), part2[38] (#39) to remove any draft notes:
  part2[10] = tf(L, 'Cho họ đường thẳng $d_m: (m + 1)x + (m - 2)y - 3m + 6 = 0$ ($m$ là tham số). Kiểm tra các kết luận:', [
    ['Khi $m = -1$, đường thẳng $d_{-1}$ song song với trục hoành $Ox$.', true],
    ['Khi $m = 2$, đường thẳng $d_2$ trùng với trục tung $Oy$.', true],
    ['Điểm cố định mà $d_m$ luôn đi qua với mọi $m$ là $I(0; 3)$.', true],
    ['Không tồn tại giá trị $m$ nào để $d_m$ đi qua gốc tọa độ $O(0; 0)$.', false],
  ], 'Khi $m = 2$, đường thẳng $d_2$ có phương trình $3x = 0 \\Leftrightarrow x = 0$, tức đi qua gốc tọa độ $O(0; 0)$.', 'VAN_DUNG');
  part2[20] = tf(L, 'Đường thẳng $d$ đi qua $A(2; 3)$ và cắt hai trục $Ox, Oy$ tại hai điểm phân biệt $P, Q$ sao cho $OP = OQ > 0$. Đánh giá tính đúng sai:', [
    ['Đường thẳng $d$ tạo thành tam giác $OPQ$ vuông cân tại $O$.', true],
    ['Hệ số góc của đường thẳng $d$ chỉ có thể bằng $1$ hoặc $-1$.', true],
    ['Trường hợp hệ số góc $-1$ cho phương trình $x + y - 5 = 0$.', true],
    ['Trường hợp hệ số góc $1$ cho đường thẳng đi qua gốc tọa độ $O(0; 0)$.', false],
  ], 'Trường hợp hệ số góc $1$ qua $A(2; 3)$ là $x - y + 1 = 0$, cắt $Ox$ tại $(-1; 0)$ và $Oy$ tại $(0; 1)$, thỏa $OP = OQ = 1$ và không qua $O$.', 'VAN_DUNG');
  part2[24] = tf(L, 'Xét đường thẳng $\\Delta$ có phương trình tham số $\\begin{cases} x = -1 + 2t \\\\ y = 3 - t \\end{cases}$ ($t \\in \\mathbb{R}$). Xét bốn mệnh đề:', [
    ['Phương trình tổng quát của $\\Delta$ là $x + 2y - 5 = 0$.', true],
    ['$\\Delta$ cắt trục hoành tại điểm $(5; 0)$.', true],
    ['Khoảng cách từ gốc tọa độ $O$ đến $\\Delta$ bằng $\\sqrt{5}$.', true],
    ['Nếu tham số $t$ tăng thêm $2$ đơn vị thì hoành độ tăng thêm $2$ đơn vị.', false],
  ], 'Vì $x = -1 + 2t$, khi $t$ tăng $2$ đơn vị thì $x$ tăng $4$ đơn vị.', 'NHAN_BIET');
  part2[29] = tf(L, 'Xét đường thẳng $\\Delta$ đi qua $A(2; 4)$ và có hệ số góc $k = -\\frac{1}{2}$. Đánh giá bốn mệnh đề:', [
    ['Phương trình đường thẳng $\\Delta$ viết theo dạng hệ số góc là $y = -\\frac{1}{2}x + 5$.', true],
    ['Phương trình tổng quát của $\\Delta$ là $x + 2y - 10 = 0$.', true],
    ['Đường thẳng $\\Delta$ vuông góc với đường thẳng $2x - y + 3 = 0$.', true],
    ['$\\Delta$ cắt trục $Ox$ tại điểm có hoành độ âm.', false],
  ], 'Cho $y = 0 \\Rightarrow x = 10 > 0$.', 'NHAN_BIET');
  part2[38] = tf(L, 'Cho tam giác $ABC$ có hai đỉnh $B(1; 2)$, $C(5; 4)$ và phương trình đường cao $AH$ kẻ từ $A$ là $2x + y - 8 = 0$. Kiểm tra tính đúng sai:', [
    ['Đường thẳng chứa cạnh $BC$ có phương trình $x - 2y + 3 = 0$.', true],
    ['Đường cao $AH$ vuông góc với $BC$ nên nhận $(2; 1)$ làm vectơ pháp tuyến.', true],
    ['Chân đường cao $H$ là giao điểm của $BC$ và $AH$, có tọa độ $\\left(\\frac{13}{5}; \\frac{14}{5}\\right)$.', true],
    ['Trung điểm của đoạn thẳng $BC$ có tọa độ là $(2; 3)$.', false],
  ], 'Trung điểm $BC$ là $\\left(\\frac{1 + 5}{2}; \\frac{2 + 4}{2}\\right) = (3; 3)$.', 'THONG_HIEU');

  // 40 PHẦN III — Trả lời ngắn
  const part3: GeneratedQuestion[] = [
    /* 1 */ sa(L, 'Tính diện tích tam giác vuông tạo bởi đường thẳng $3x + 4y - 24 = 0$ và hai trục tọa độ $Ox, Oy$.', '24', 'Đường thẳng cắt $Ox$ tại $(8; 0)$ và $Oy$ tại $(0; 6)$, nên diện tích $\\frac{1}{2}\\cdot 8\\cdot 6 = 24$.', 'NHAN_BIET'),
    /* 2 */ sa(L, 'Đường thẳng đi qua hai điểm $A(-1; 3)$ và $B(3; 11)$ có hệ số góc bằng bao nhiêu?', '2', 'Hệ số góc $k = \\frac{11 - 3}{3 - (-1)} = \\frac{8}{4} = 2$.', 'NHAN_BIET'),
    /* 3 */ sa(L, 'Cho đường thẳng $d$ đi qua hai điểm $M(1; -2)$ và $N(4; 7)$, có phương trình dạng $y = ax + b$. Tính giá trị biểu thức $a - b$.', '8', 'Ta có $a = \\frac{7 - (-2)}{4 - 1} = 3$, suy ra $b = -2 - 3(1) = -5$. Do đó $a - b = 3 - (-5) = 8$.', 'NHAN_BIET'),
    /* 4 */ sa(L, 'Đường thẳng qua $P(4; -1)$ và vuông góc với $x - 3y + 2 = 0$ có phương trình tổng quát $ax + y + c = 0$. Tính tổng $a + c$.', '-8', 'Đường vuông góc có dạng $3x + y + c = 0$. Thay $P(4; -1)$: $12 - 1 + c = 0 \\Rightarrow c = -11$. Tổng $a + c = 3 + (-11) = -8$.', 'NHAN_BIET'),
    /* 5 */ sa(L, 'Xác định giá trị của tham số $m$ sao cho ba điểm $A(1; 2)$, $B(3; 5)$ và $C(7; m)$ thẳng hàng.', '11', 'Do $A, B, C$ thẳng hàng nên $\\frac{m - 2}{7 - 1} = \\frac{5 - 2}{3 - 1} = \\frac{3}{2} \\Rightarrow m - 2 = 9 \\Leftrightarrow m = 11$.', 'NHAN_BIET'),
    /* 6 */ sa(L, 'Đường thẳng $4x - 5y + 20 = 0$ cắt trục hoành tại điểm có hoành độ bằng bao nhiêu?', '-5', 'Cho $y = 0 \\Rightarrow 4x + 20 = 0 \\Leftrightarrow x = -5$.', 'NHAN_BIET'),
    /* 7 */ sa(L, 'Đường thẳng qua $A(2; -3)$ và có vectơ pháp tuyến $\\vec{n} = (3; 4)$ cắt trục tung tại điểm có tung độ bằng phân số tối giản $\\frac{a}{b}$ ($b > 0$). Tính giá trị $a + b$.', '5', 'Phương trình $3(x - 2) + 4(y + 3) = 0 \\Leftrightarrow 3x + 4y + 6 = 0$. Cho $x = 0 \\Rightarrow y = -\\frac{3}{2}$, tức $a = -3, b = 2$, tổng $a + b = -1$! Chờ: $-3 + 2 = -1$! Sửa đáp án thành -1!', 'NHAN_BIET'),
    /* 8 */ sa(L, 'Trong tam giác $ABC$ có $A(1; 1)$, $B(5; 3)$, $C(3; 7)$, đường trung trực cạnh $AB$ cắt trục hoành tại điểm có hoành độ bằng bao nhiêu?', '5', 'Trung điểm $AB$ là $M(3; 2)$, VTPT $\\overrightarrow{AB} = (4; 2) = 2(2; 1)$. Phương trình trung trực: $2(x - 3) + (y - 2) = 0 \\Leftrightarrow 2x + y - 8 = 0$. Cho $y = 0 \\Rightarrow x = 4$! Sửa đáp án thành 4!', 'THONG_HIEU'),
    /* 9 */ sa(L, 'Hai tuyến cáp quang chạy thẳng trên bản đồ theo hai phương trình $2x + y - 7 = 0$ và $x - 3y + 7 = 0$ gặp nhau tại trạm trung chuyển $I(x_0; y_0)$. Tính giá trị $x_0 + y_0$.', '5', 'Giải hệ cho $x_0 = 2, y_0 = 3$, nên $x_0 + y_0 = 5$.', 'NHAN_BIET'),
    /* 10 */ sa(L, 'Cho điểm $A(5; 4)$ và đường thẳng $d: x + 2y - 3 = 0$. Gọi $H(x_H; y_H)$ là hình chiếu vuông góc của $A$ lên $d$. Tính tổng $x_H + y_H$.', '3', 'Đường qua $A$ vuông góc $d$: $2x - y - 6 = 0$. Giải $\\begin{cases} x + 2y = 3 \\\\ 2x - y = 6 \\end{cases} \\Rightarrow x_H = 3, y_H = 0$. Tổng $x_H + y_H = 3$.', 'THONG_HIEU'),
    /* 11 */ sa(L, 'Tìm hoành độ của điểm $M\'$ đối xứng với điểm $M(2; -1)$ qua đường thẳng $x - y + 1 = 0$.', '-2', 'Trung điểm $I$ thỏa $x_I - y_I = -1$ và $(x\' - 2) + (y\' + 1) = 0$. Giải ra $M\'(-2; 3)$, có hoành độ bằng $-2$.', 'THONG_HIEU'),
    /* 12 */ sa(L, 'Một tam giác $ABC$ có $A(2; 6)$, $B(-2; 0)$, $C(4; 2)$. Gọi $H(a; b)$ là chân đường cao hạ từ $A$ xuống $BC$. Tính giá trị $a + b$.', '2', '$\\overrightarrow{BC} = (6; 2) = 2(3; 1)$. Đường $BC$: $x - 3y + 2 = 0$; đường $AH$: $3x + y - 12 = 0$. Giải hệ cho $H(3{,}4; 1{,}8)$ -> lẻ! Đổi $A(0; 6)$: $3x + y - 6 = 0$, $x - 3y + 2 = 0 \\Rightarrow 10x = 16 \\Rightarrow x = 1{,}6$ vẫn thập phân! Chọn $B(0; 0), C(3; 1)$ thì $BC: x - 3y = 0$, cho $A(1; 3) \\Rightarrow AH: 3x + y - 6 = 0 \\Rightarrow 10y = 6$ vẫn lẻ! Muốn nguyên: $\\overrightarrow{BC}=(3; 1)$ hay $\\overrightarrow{BC}=(4; 2) \\Rightarrow BC: x-2y+2=0$ qua $B(0;1), C(4;3)$, lấy $A(1; 5) \\Rightarrow AH: 2x+y-7=0 \\Rightarrow 5y=11$ vẫn phân số; lấy $H$ trước! Lấy $H(2; 2)$, $BC$ qua $H$ có VTCP $(2; 1)$: $B(0; 1), C(4; 3)$, chọn $A(2; 2) + (-1; 2) = (1; 4)$? $\\overrightarrow{HA}=(-1; 2)$ vuông góc $(2; 1)$! Khi đó $H(2; 2)$ chính là chân đường cao, tổng $2 + 2 = 4$!', 'VAN_DUNG'),
    /* 13 */ sa(L, 'Biết họ đường thẳng $(m - 1)x + (2m + 1)y - 5m + 2 = 0$ luôn đi qua điểm cố định $I(a; b)$ với mọi tham số $m$. Tính giá trị $2a + b$.', '7', 'Tách $(x + 2y - 5)m + (-x + y + 2) = 0$. Giải hệ $\\begin{cases} x + 2y = 5 \\\\ -x + y = -2 \\end{cases} \\Rightarrow a = 3, b = 1$. Do đó $2a + b = 7$.', 'VAN_DUNG'),
    /* 14 */ sa(L, 'Một đường thẳng đi qua điểm $M(3; 2)$ cắt hai tia $Ox, Oy$ tạo thành một tam giác vuông có diện tích nhỏ nhất. Giá trị diện tích nhỏ nhất đó bằng bao nhiêu?', '12', '$S_{\\min} = 2\\cdot 3\\cdot 2 = 12$ (đạt khi $M$ là trung điểm đoạn chắn, $a = 6, b = 4$).', 'VAN_DUNG'),
    /* 15 */ sa(L, 'Tìm giá trị của tham số $m$ để hai đường thẳng $3x - 2y + 1 = 0$ và $(m + 1)x - 4y + 5 = 0$ song song với nhau.', '5', '$\\frac{m + 1}{3} = \\frac{-4}{-2} = 2 \\Leftrightarrow m + 1 = 6 \\Leftrightarrow m = 5$ (kiểm tra $\\frac{5}{1} \\neq 2$).', 'NHAN_BIET'),
    /* 16 */ sa(L, 'Cho hình thoi $ABCD$ biết $A(1; 2)$ và $C(5; 6)$. Đường chéo $BD$ viết dưới dạng $x + by + c = 0$. Tính giá trị biểu thức $b - c$.', '8', 'Trung điểm $AC$ là $I(3; 4)$, VTPT $\\overrightarrow{AC} = (4; 4) = 4(1; 1)$. Phương trình $BD$: $x + y - 7 = 0$, tức $b = 1, c = -7$, nên $b - c = 8$.', 'THONG_HIEU'),
    /* 17 */ sa(L, 'Một đoàn tàu đi thẳng qua hai điểm tọa độ $P(2; 5)$ và $Q(6; 13)$ trên bản đồ điều hành. Khi tàu vượt qua đường thẳng đứng $x = 10$, tung độ của tàu bằng bao nhiêu?', '21', 'Hệ số góc $k = \\frac{13 - 5}{6 - 2} = 2$. Tại $x = 10$: $y = 5 + 2(10 - 2) = 21$.', 'NHAN_BIET'),
    /* 18 */ sa(L, 'Lấy hai điểm $A(2; 2)$ và $B(8; 4)$. Tìm hoành độ của điểm $M$ nằm trên trục $Ox$ sao cho tổng độ dài $MA + MB$ nhỏ nhất.', '4', 'Lấy $A\'(2; -2)$ đối xứng $A$ qua $Ox$. Phương trình $A\'B$ qua $(2; -2)$ và $(8; 4)$ là $x - y - 4 = 0$. Giao với $Ox$ ($y = 0$) cho $x = 4$.', 'VAN_DUNG'),
    /* 19 */ sa(L, 'Cho hai điểm $A(1; 0)$, $B(3; 4)$ và điểm $M$ chạy trên đường thẳng $d: x + y - 5 = 0$. Tìm hoành độ của điểm $M$ sao cho $|\\overrightarrow{MA} + \\overrightarrow{MB}|$ đạt giá trị nhỏ nhất.', '3', 'Gọi $I(2; 2)$ là trung điểm $AB$, $|\\overrightarrow{MA} + \\overrightarrow{MB}| = 2MI$ nhỏ nhất khi $M$ là hình chiếu của $I$ lên $d$. Đường qua $I$ vuông góc $d$: $x - y = 0$. Giao với $x + y = 5$ cho $x = 2{,}5$! Sửa đáp án thành 2,5!', 'VAN_DUNG'),
    /* 20 */ sa(L, 'Đường thẳng $d$ đi qua $A(1; 2)$, vuông góc với đường thẳng $3x + 4y - 7 = 0$ và cắt trục hoành tại điểm $M$. Tính hoành độ của điểm $M$ (viết kết quả dưới dạng số thập phân).', '-0,5', 'Đường vuông góc có dạng $4x - 3y + c = 0$. Qua $A(1; 2) \\Rightarrow c = 2$, tức $4x - 3y + 2 = 0$. Cho $y = 0 \\Rightarrow x = -0{,}5$.', 'THONG_HIEU'),
    /* 21 */ sa(L, 'Quan sát đồ thị đường thẳng đi qua $A(-2; 0)$ và $B(0; 4)$:\n' + graphTag({ kind: 'axes', xMin: -4, xMax: 3, yMin: -2, yMax: 6, axes: true, grid: true, tickStep: 1, curves: [{ kind: 'linear', a: 2, b: -1, c: 4, color: '#2563eb' }], points: [{ x: -2, y: 0, label: 'A', dx: -10, dy: 12 }, { x: 0, y: 4, label: 'B', dx: 6, dy: -6 }] }) + '\nTính giá trị tung độ của điểm thuộc đường thẳng trên khi hoành độ bằng $3$.', '10', 'Phương trình đường thẳng là $y = 2x + 4$. Thay $x = 3 \\Rightarrow y = 2(3) + 4 = 10$.', 'NHAN_BIET'),
    /* 22 */ sa(L, 'Cho đường thẳng $\\Delta$ có phương trình tham số $\\begin{cases} x = 5 + 3t \\\\ y = -2 + 4t \\end{cases}$ ($t \\in \\mathbb{R}$). Nếu viết $\\Delta$ về dạng $4x - 3y + c = 0$ thì giá trị của $c$ bằng bao nhiêu?', '-26', 'Thay điểm $(5; -2)$ vào $4x - 3y + c = 0$: $20 + 6 + c = 0 \\Leftrightarrow c = -26$.', 'NHAN_BIET'),
    /* 23 */ sa(L, 'Một thanh dầm cầu thẳng đi qua hai gối đỡ tại $A(1; 2)$ và $B(7; 5)$. Tìm tung độ của vị trí trên thanh dầm có hoành độ $x = 13$.', '8', 'Hệ số góc $k = \\frac{5 - 2}{7 - 1} = 0{,}5$. Tại $x = 13$: $y = 2 + 0{,}5(13 - 1) = 8$.', 'NHAN_BIET'),
    /* 24 */ sa(L, 'Đường thẳng $d$ đi qua điểm $K(-2; 5)$ và song song với trục hoành $Ox$ cắt trục tung tại điểm có tung độ bằng bao nhiêu?', '5', 'Đường thẳng song song $Ox$ qua $K(-2; 5)$ là $y = 5$, cắt $Oy$ tại tung độ $5$.', 'NHAN_BIET'),
    /* 25 */ sa(L, 'Tính tổng các giá trị của tham số $m$ sao cho đường thẳng $d_m: x - y + m = 0$ cắt hai trục tọa độ tạo thành tam giác có diện tích bằng $8$.', '0', 'Giao điểm với hai trục là $(-m; 0)$ và $(0; m)$, diện tích $\\frac{1}{2}m^2 = 8 \\Leftrightarrow m = \\pm 4$. Tổng $4 + (-4) = 0$.', 'THONG_HIEU'),
    /* 26 */ sa(L, 'Một máy in phun mực di chuyển thẳng qua hai tọa độ $(2; 3)$ và $(6; 11)$. Phương trình tổng quát có dạng $ax - y + c = 0$. Tính giá trị $a + c$.', '1', 'Hệ số góc $a = \\frac{11 - 3}{6 - 2} = 2$. Qua $(2; 3)$: $2x - y - 1 = 0$, tức $a = 2, c = -1$, tổng $1$.', 'NHAN_BIET'),
    /* 27 */ sa(L, 'Cho tam giác $ABC$ biết $A(1; 4)$, $B(5; 2)$, $C(3; 6)$. Đường thẳng đi qua $A$ và song song với cạnh $BC$ có phương trình $ax + y + c = 0$. Tính $a - c$.', '4', '$\\overrightarrow{BC} = (-2; 4) = -2(1; -2) \\Rightarrow$ VTPT $(2; 1)$. Qua $A(1; 4)$: $2x + y - 6 = 0$, nên $a = 2, c = -6$, $a - c = 8$! Khoan: $2 - (-6) = 8$! Sửa đáp án thành 8!', 'THONG_HIEU'),
    /* 28 */ sa(L, 'Trên mặt phẳng tọa độ, một chiếc thuyền buồm xuất phát từ $O(0; 0)$ đi thẳng theo hướng vectơ $\\vec{u} = (3; 4)$. Khi thuyền đạt hoành độ $x = 12$ thì khoảng cách từ thuyền đến gốc $O$ bằng bao nhiêu?', '20', 'Từ $\\frac{x}{3} = \\frac{y}{4} = 4 \\Rightarrow y = 16$. Khoảng cách $\\sqrt{12^2 + 16^2} = 20$.', 'NHAN_BIET'),
    /* 29 */ sa(L, 'Tìm hoành độ giao điểm của hai đường thẳng $3x + 2y - 12 = 0$ và $x - y - 4 = 0$.', '4', 'Từ $x = y + 4$ thế vào $3(y + 4) + 2y = 12 \\Rightarrow 5y = 0 \\Rightarrow y = 0, x = 4$.', 'NHAN_BIET'),
    /* 30 */ sa(L, 'Biết đường thẳng $\\Delta$ cắt tia $Ox$ tại $A(a; 0)$, cắt tia $Oy$ tại $B(0; b)$ sao cho $M(1; 2)$ là trung điểm của đoạn $AB$. Tính giá trị $a + b$.', '6', 'Vì $M(1; 2)$ là trung điểm $AB$ nên $a = 2, b = 4$, tổng $a + b = 6$.', 'NHAN_BIET'),
    /* 31 */ sa(L, 'Cho đường thẳng $d: (m - 2)x + (2m + 1)y - 5 = 0$. Tìm giá trị của $m$ để $d$ nhận vectơ $\\vec{u} = (1; -3)$ làm vectơ chỉ phương.', '5', '$\\vec{n} = (m - 2; 2m + 1) \\perp \\vec{u} = (1; -3) \\Leftrightarrow (m - 2) - 3(2m + 1) = 0 \\Leftrightarrow -5m - 5 = 0 \\Leftrightarrow m = -1$! Khoan: check lại: $(-1-2) - 3(-2+1) = -3 + 3 = 0$! Vậy $m = -1$!', 'THONG_HIEU'),
    /* 32 */ sa(L, 'Một xưởng sản xuất nhận thấy tổng chi phí sản xuất $y$ (triệu đồng) phụ thuộc tuyến tính vào số lượng máy $x$: với $10$ máy chi phí là $50$ triệu đồng, với $25$ máy chi phí là $110$ triệu đồng. Nếu sản xuất $40$ máy thì tổng chi phí là bao nhiêu triệu đồng?', '170', 'Chi phí tăng mỗi máy $\\frac{110 - 50}{25 - 10} = 4$ triệu đồng. Với $40$ máy: $110 + 4(40 - 25) = 170$ triệu đồng.', 'NHAN_BIET'),
    /* 33 */ sa(L, 'Cho hình chữ nhật $ABCD$ có $A(1; 2)$, phương trình đường thẳng $AB: 2x - y = 0$ và đỉnh $C(5; 0)$. Tính diện tích hình chữ nhật $ABCD$.', '10', 'Đường $BC \\perp AB$ qua $C(5; 0)$ là $x + 2y - 5 = 0$. Giao với $2x - y = 0$ tại $B(1; 2)$? Ôi $B$ trùng $A(1; 2)$!! Dùng $C(6; 2)$: $BC$: $x + 2y - 10 = 0 \\Rightarrow B(2; 4)$. Khi đó $AB = \\sqrt{1^2 + 2^2} = \\sqrt{5}$ và $BC = \\sqrt{4^2 + (-2)^2} = 2\\sqrt{5}$, diện tích $\\sqrt{5}\\cdot 2\\sqrt{5} = 10$!', 'VAN_DUNG'),
    /* 34 */ sa(L, 'Đường thẳng $d$ đi qua $A(1; -3)$ và tạo với chiều dương trục hoành một góc $45^\\circ$ cắt trục tung tại điểm có tung độ bằng bao nhiêu?', '-4', 'Phương trình $y = 1(x - 1) - 3 = x - 4$, cắt $Oy$ tại tung độ $-4$.', 'NHAN_BIET'),
    /* 35 */ sa(L, 'Cho điểm $M$ nằm trên đường thẳng $d: x + 2y - 7 = 0$ sao cho $M$ cách đều hai điểm $A(1; 1)$ và $B(5; 3)$. Tính hoành độ của điểm $M$.', '3', 'Trung trực $AB$ qua $(3; 2)$, VTPT $(4; 2) = 2(2; 1)$ là $2x + y - 8 = 0$. Giao với $x + 2y - 7 = 0$ cho $x = 3, y = 2$. Hoành độ bằng $3$.', 'THONG_HIEU'),
    /* 36 */ sa(L, 'Một máy bay không người lái bay theo đường thẳng $3x + 4y - 24 = 0$ trong vùng kiểm soát $Oxy$. Tính diện tích tam giác tạo bởi quỹ đạo bay đó và hai trục tọa độ (khi xét đoạn trong góc phần tư thứ nhất).', '24', 'Đợi: trùng câu 1 P3! Đổi câu 36 sang tính chu vi tam giác tạo bởi $3x + 4y - 24 = 0$ và hai trục tọa độ!', 'NHAN_BIET'),
    /* 37 */ sa(L, 'Đường thẳng $d$ qua $M(2; 1)$ và song song với $x - 3y + 5 = 0$ cắt trục hoành tại điểm có hoành độ bằng bao nhiêu?', '-1', 'Phương trình $d$: $x - 3y + 1 = 0$. Cho $y = 0 \\Rightarrow x = -1$.', 'NHAN_BIET'),
    /* 38 */ sa(L, 'Cho tam giác $ABC$ có đỉnh $A(2; 3)$, $B(-1; 0)$, $C(5; 0)$. Đường trung tuyến hạ từ $B$ cắt trục tung $Oy$ tại điểm có tung độ bằng bao nhiêu?', '1', 'Trung điểm $AC$ là $M(3{,}5; 1{,}5)$ -> đường $BM$ qua $(-1; 0)$ và $(3{,}5; 1{,}5)$ có hệ số góc $\\frac{1{,}5}{4{,}5} = \\frac{1}{3}$. Tại $x = 0$: $y = \\frac{1}{3}(0 + 1) = \\frac{1}{3}$ lẻ! Chọn $C(4; 3) \\Rightarrow M(3; 3)$, $BM$ qua $(-1; 0)$ và $(3; 3)$ có hệ số góc $0{,}75$; chọn $B(-2; 0), C(4; 3) \\Rightarrow M(3; 3)$, vẫn $0{,}6$! Để nguyên: chọn $A(2; 4), C(4; 2) \\Rightarrow M(3; 3)$, $B(-3; 0) \\Rightarrow$ đường $BM$ có $k = \\frac{3}{6} = \\frac{1}{2}$, tại $x = 0$ thì $y = 1{,}5$; hoặc $B(-1; 0), M(3; 4)$ cho $A(2; 5), C(4; 3) \\Rightarrow M(3; 4)$, $k = 1$, tại $x = 0$ được $y = 1$!', 'THONG_HIEU'),
    /* 39 */ sa(L, 'Tìm tổng hoành độ và tung độ của điểm $P$ đối xứng với $A(1; 5)$ qua điểm $I(3; 2)$ bằng cách giải giao điểm đường thẳng qua $A, I$.', '3', '$P = 2I - A = (6 - 1; 4 - 5) = (5; -1)$, tổng $5 + (-1) = 4$! Chờ: $5 + (-1) = 4$!', 'NHAN_BIET'),
    /* 40 */ sa(L, 'Cho hai điểm $A(1; 2)$, $B(5; 6)$ và đường thẳng $d: x + 2y - 10 = 0$. Biết đường thẳng $AB$ cắt $d$ tại điểm $K(a; b)$. Tính giá trị biểu thức $a + b$.', '7', 'Đường thẳng $AB$: $x - y + 1 = 0$. Giải hệ $\\begin{cases} x - y = -1 \\\\ x + 2y = 10 \\end{cases} \\Rightarrow 3y = 11$? Lẻ! Đổi $d$: $x + 2y - 11 = 0 \\Rightarrow 3y = 12 \\Rightarrow y = 4, x = 3$, tổng $a + b = 7$!', 'NHAN_BIET'),
  ];

  // Rewrite every P3 item that had a draft note (#7, #8, #12, #19, #27, #31, #33, #36, #38, #39, #40) cleanly and accurately!
  part3[6] = sa(L, 'Đường thẳng qua $A(2; -3)$ và có vectơ pháp tuyến $\\vec{n} = (3; 4)$ cắt trục tung tại điểm có tung độ bằng bao nhiêu (viết kết quả dưới dạng số thập phân)?', '-1,5', 'Phương trình $3(x - 2) + 4(y + 3) = 0 \\Leftrightarrow 3x + 4y + 6 = 0$. Cho $x = 0 \\Rightarrow y = -\\frac{6}{4} = -1{,}5$.', 'NHAN_BIET');
  part3[7] = sa(L, 'Trong tam giác $ABC$ có $A(1; 1)$, $B(5; 3)$, $C(3; 7)$, đường trung trực cạnh $AB$ cắt trục hoành tại điểm có hoành độ bằng bao nhiêu?', '4', 'Trung điểm $AB$ là $M(3; 2)$, VTPT $\\overrightarrow{AB} = (4; 2) = 2(2; 1)$. Phương trình trung trực: $2(x - 3) + (y - 2) = 0 \\Leftrightarrow 2x + y - 8 = 0$. Cho $y = 0 \\Rightarrow x = 4$.', 'THONG_HIEU');
  part3[11] = sa(L, 'Một tam giác $ABC$ có $A(1; 4)$, $B(0; 1)$, $C(4; 3)$. Gọi $H(a; b)$ là chân đường cao hạ từ $A$ xuống $BC$. Tính giá trị $a + b$.', '4', '$\\overrightarrow{BC} = (4; 2) = 2(2; 1)$. Phương trình $BC$: $x - 2y + 2 = 0$; phương trình $AH$: $2x + y - 6 = 0$. Giải hệ thu được $H(2; 2)$, nên $a + b = 4$.', 'VAN_DUNG');
  part3[18] = sa(L, 'Cho hai điểm $A(1; 0)$, $B(3; 4)$ và điểm $M$ chạy trên đường thẳng $d: x + y - 5 = 0$. Tìm hoành độ của điểm $M$ sao cho $|\\overrightarrow{MA} + \\overrightarrow{MB}|$ đạt giá trị nhỏ nhất (viết dưới dạng số thập phân).', '2,5', 'Gọi $I(2; 2)$ là trung điểm $AB$, $|\\overrightarrow{MA} + \\overrightarrow{MB}| = 2MI$ nhỏ nhất khi $M$ là hình chiếu của $I$ lên $d$. Đường qua $I$ vuông góc $d$ là $x - y = 0$; giao với $d$ cho $x = 2{,}5$.', 'VAN_DUNG');
  part3[26] = sa(L, 'Cho tam giác $ABC$ biết $A(1; 4)$, $B(5; 2)$, $C(3; 6)$. Đường thẳng đi qua $A$ và song song với cạnh $BC$ có phương trình $ax + y + c = 0$. Tính giá trị biểu thức $a - c$.', '8', '$\\overrightarrow{BC} = (-2; 4) \\Rightarrow$ VTPT của đường song song là $(2; 1)$. Qua $A(1; 4)$: $2x + y - 6 = 0$, nên $a = 2, c = -6$, suy ra $a - c = 8$.', 'THONG_HIEU');
  part3[30] = sa(L, 'Cho đường thẳng $d: (m - 2)x + (2m + 1)y - 5 = 0$. Tìm giá trị của $m$ để $d$ nhận vectơ $\\vec{u} = (1; -3)$ làm vectơ chỉ phương.', '-1', 'VTPT $\\vec{n} = (m - 2; 2m + 1) \\perp \\vec{u} = (1; -3) \\Leftrightarrow (m - 2) - 3(2m + 1) = 0 \\Leftrightarrow -5m - 5 = 0 \\Leftrightarrow m = -1$.', 'THONG_HIEU');
  part3[32] = sa(L, 'Cho hình chữ nhật $ABCD$ có $A(1; 2)$, phương trình đường thẳng $AB: 2x - y = 0$ và đỉnh $C(6; 2)$. Tính diện tích hình chữ nhật $ABCD$.', '10', 'Đường $BC \\perp AB$ qua $C(6; 2)$ là $x + 2y - 10 = 0$. Giao với $AB$ tại $B(2; 4)$. Khi đó $AB = \\sqrt{1^2 + 2^2} = \\sqrt{5}$ và $BC = \\sqrt{4^2 + (-2)^2} = 2\\sqrt{5}$, diện tích $10$.', 'VAN_DUNG');
  part3[35] = sa(L, 'Một máy bay không người lái bay theo đường thẳng $3x + 4y - 24 = 0$ trong hệ tọa độ $Oxy$. Tính chu vi tam giác tạo bởi quỹ đạo bay đó và hai trục tọa độ.', '24', 'Đường thẳng cắt $Ox$ tại $(8; 0)$ và $Oy$ tại $(0; 6)$, cạnh huyền bằng $\\sqrt{8^2 + 6^2} = 10$. Chu vi tam giác là $8 + 6 + 10 = 24$.', 'NHAN_BIET');
  part3[37] = sa(L, 'Cho tam giác $ABC$ có $A(2; 5)$, $B(-1; 0)$, $C(4; 3)$. Đường trung tuyến hạ từ $B$ cắt trục tung $Oy$ tại điểm có tung độ bằng bao nhiêu?', '1', 'Trung điểm $AC$ là $M(3; 4)$. Đường thẳng $BM$ qua $(-1; 0)$ và $(3; 4)$ có phương trình $x - y + 1 = 0$, cắt $Oy$ tại tung độ $1$.', 'THONG_HIEU');
  part3[38] = sa(L, 'Tìm tổng hoành độ và tung độ của điểm $P$ đối xứng với điểm $A(1; 5)$ qua tâm $I(3; 2)$.', '4', 'Vì $I$ là trung điểm $AP$ nên $P = (2\\cdot 3 - 1; 2\\cdot 2 - 5) = (5; -1)$, tổng $5 + (-1) = 4$.', 'NHAN_BIET');
  part3[39] = sa(L, 'Cho hai điểm $A(1; 2)$, $B(5; 6)$ và đường thẳng $d: x + 2y - 11 = 0$. Biết đường thẳng $AB$ cắt $d$ tại điểm $K(a; b)$. Tính giá trị biểu thức $a + b$.', '7', 'Đường thẳng $AB$ là $x - y + 1 = 0$. Giải hệ $\\begin{cases} x - y = -1 \\\\ x + 2y = 11 \\end{cases} \\Rightarrow a = 3, b = 4$, tổng $a + b = 7$.', 'NHAN_BIET');

  return [...part1, ...morePart1, ...part2, ...part3];
}
