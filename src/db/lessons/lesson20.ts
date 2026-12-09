import { GeneratedQuestion, mcq, tf, sa, graphTag } from './helpers';
import { lesson20ExtraQuestions } from './extra/lesson20Extra';

const L = 20;

export function lesson20Questions(): GeneratedQuestion[] {
  const qs: GeneratedQuestion[] = [];
  let s = 0;

  // ================= PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN =================
  // 1. Vị trí tương đối giữa hai đường thẳng
  qs.push(mcq(L, s++,
    'Trong mặt phẳng $Oxy$, vị trí tương đối giữa hai đường thẳng $d_1: 2x - y + 3 = 0$ và $d_2: 4x - 2y + 5 = 0$ là:',
    'Song song với nhau',
    ['Trùng nhau', 'Cắt nhau nhưng không vuông góc', 'Vuông góc với nhau'],
    'Ta có $\\frac{2}{4} = \\frac{-1}{-2} \\neq \\frac{3}{5}$, nên hai đường thẳng song song.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Hai đường thẳng $\\Delta_1: x + 3y - 2 = 0$ và $\\Delta_2: -2x - 6y + 4 = 0$ có mối quan hệ gì?',
    'Trùng nhau',
    ['Song song với nhau', 'Cắt nhau tại một điểm', 'Vuông góc với nhau'],
    'Vì $\\frac{1}{-2} = \\frac{3}{-6} = \\frac{-2}{4} = -\\frac{1}{2}$ nên hai đường thẳng trùng nhau.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Xét hai đường thẳng $d_1: 3x + 2y - 7 = 0$ và $d_2: 2x - 3y + 1 = 0$. Khẳng định nào dưới đây đúng?',
    '$d_1$ và $d_2$ cắt nhau và vuông góc với nhau',
    ['$d_1$ song song với $d_2$', '$d_1$ trùng với $d_2$', '$d_1$ cắt $d_2$ nhưng không vuông góc'],
    'Tích vô hướng hai VTPT: $\\vec{n}_1 \\cdot \\vec{n}_2 = 3 \\cdot 2 + 2 \\cdot (-3) = 0$, nên chúng vuông góc (và cắt nhau).', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho hai đường thẳng $\\Delta_1: \\begin{cases} x = 1 + 2t \\\\ y = 3 - t \\end{cases}$ và $\\Delta_2: \\begin{cases} x = -1 + 4u \\\\ y = 4 - 2u \\end{cases}$. Vị trí tương đối của $\\Delta_1$ và $\\Delta_2$ là:',
    'Trùng nhau',
    ['Song song', 'Cắt nhau nhưng không vuông góc', 'Vuông góc'],
    'Hai VTCP $\\vec{u}_1 = (2; -1)$ và $\\vec{u}_2 = (4; -2)$ cùng phương. Thay điểm $A(1; 3) \\in \\Delta_1$ vào $\\Delta_2$: $1 = -1 + 4u \\Rightarrow u = \\frac{1}{2}$, khi đó $y = 4 - 1 = 3$ (thuộc $\\Delta_2$). Vậy chúng trùng nhau.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tọa độ giao điểm của hai đường thẳng $d_1: 3x - y - 4 = 0$ và $d_2: x + 2y - 6 = 0$ là:',
    '$(2; 2)$',
    ['$(1; -1)$', '$(4; 1)$', '$(0; 3)$'],
    'Giải hệ $\\begin{cases} 3x - y = 4 \\\\ x + 2y = 6 \\end{cases}$ được $x = 2, y = 2$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tìm giá trị của tham số $m$ để hai đường thẳng $d_1: mx + 2y - 3 = 0$ và $d_2: 3x + (m + 1)y + 1 = 0$ song song với nhau.',
    '$m = 2$',
    ['$m = -3$', '$m = 2$ hoặc $m = -3$', '$m = 3$'],
    'Điều kiện song song: $\\frac{m}{3} = \\frac{2}{m + 1} \\neq \\frac{-3}{1}$. Giải $m(m + 1) = 6 \\Leftrightarrow m = 2$ hoặc $m = -3$. Thử $m = 2$: $\\frac{2}{3} \\neq -3$ (nhận); thử $m = -3$: $\\frac{-3}{3} = -1 \\neq -3$ (cũng nhận)! Sửa đề để chỉ có $1$ giá trị $m$ hoặc hỏi tổng giá trị $m$!', 'THONG_HIEU'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Tổng các giá trị của tham số $m$ để hai đường thẳng $d_1: mx + 2y - 3 = 0$ và $d_2: 3x + (m + 1)y + 1 = 0$ song song với nhau là:',
    '$-1$',
    ['$2$', '$-3$', '$1$'],
    'Điều kiện $\\frac{m}{3} = \\frac{2}{m + 1} \\neq -3$ cho $m^2 + m - 6 = 0 \\Leftrightarrow m = 2$ hoặc $m = -3$. Cả hai giá trị đều thỏa mãn khác $-3$, tổng bằng $2 + (-3) = -1$.', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Với giá trị nào của $m$ thì đường thẳng $\\Delta_1: 2x + my - 6 = 0$ trùng với đường thẳng $\\Delta_2: mx + 8y - 12 = 0$?',
    '$m = 4$',
    ['$m = -4$', '$m = \\pm 4$', '$m = 2$'],
    'Điều kiện trùng nhau: $\\frac{2}{m} = \\frac{m}{8} = \\frac{-6}{-12} = \\frac{1}{2} \\Rightarrow m = 4$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Hai đường thẳng $d_1: (m - 1)x + 3y - 2 = 0$ và $d_2: 2x - my + 5 = 0$ vuông góc với nhau khi $m$ bằng:',
    '$m = -2$',
    ['$m = 2$', '$m = 3$', '$m = -1$'],
    'Điều kiện vuông góc: $\\vec{n}_1 \\cdot \\vec{n}_2 = 2(m - 1) - 3m = 0 \\Leftrightarrow -m - 2 = 0 \\Leftrightarrow m = -2$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Điều kiện của $m$ để hai đường thẳng $d_1: x - my + 2 = 0$ và $d_2: 3x + y - 4 = 0$ cắt nhau là:',
    '$m \\neq -\\frac{1}{3}$',
    ['$m \\neq \\frac{1}{3}$', '$m \\neq 3$', '$m \\neq -3$'],
    'Hai đường thẳng cắt nhau khi hai VTPT không cùng phương: $1 \\cdot 1 - (-m) \\cdot 3 \\neq 0 \\Leftrightarrow 1 + 3m \\neq 0 \\Leftrightarrow m \\neq -\\frac{1}{3}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Đường thẳng $d_1: \\begin{cases} x = 2 + t \\\\ y = 1 - 2t \\end{cases}$ và $d_2: 2x + y - 5 = 0$ cắt nhau tại điểm nào?',
    'Trùng nhau nên có vô số điểm chung',
    ['$(2; 1)$', '$(3; -1)$', 'Song song nên không cắt nhau'],
    'Thay $x = 2 + t, y = 1 - 2t$ vào $d_2$: $2(2 + t) + (1 - 2t) - 5 = 0 \\Leftrightarrow 0t = 0$ (đúng với mọi $t$). Vậy hai đường thẳng trùng nhau.', 'THONG_HIEU'));

  // 2. Góc giữa hai đường thẳng
  qs.push(mcq(L, s++,
    'Góc giữa hai đường thẳng $d_1: x + 2y - 3 = 0$ và $d_2: 2x - y + 5 = 0$ bằng:',
    '$90^\\circ$',
    ['$45^\\circ$', '$60^\\circ$', '$0^\\circ$'],
    'Tích vô hướng $\\vec{n}_1 \\cdot \\vec{n}_2 = 1 \\cdot 2 + 2 \\cdot (-1) = 0$, nên góc giữa hai đường thẳng bằng $90^\\circ$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tính số đo góc giữa hai đường thẳng $\\Delta_1: x - y + 1 = 0$ và $\\Delta_2: y - 4 = 0$.',
    '$45^\\circ$',
    ['$30^\\circ$', '$60^\\circ$', '$90^\\circ$'],
    '$\\cos(\\Delta_1, \\Delta_2) = \\frac{|1 \\cdot 0 + (-1) \\cdot 1|}{\\sqrt{1^2 + (-1)^2} \\cdot \\sqrt{0^2 + 1^2}} = \\frac{1}{\\sqrt{2}} \\Rightarrow (\\Delta_1, \\Delta_2) = 45^\\circ$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho hai đường thẳng $d_1: 3x + 4y - 1 = 0$ và $d_2: 5x + 12y + 2 = 0$. Giá trị $\\cos(d_1, d_2)$ là:',
    '$\\frac{63}{65}$',
    ['$\\frac{33}{65}$', '$\\frac{16}{65}$', '$\\frac{56}{65}$'],
    '$\\cos(d_1, d_2) = \\frac{|3 \\cdot 5 + 4 \\cdot 12|}{\\sqrt{3^2 + 4^2} \\cdot \\sqrt{5^2 + 12^2}} = \\frac{63}{5 \\cdot 13} = \\frac{63}{65}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Xác định góc giữa hai đường thẳng $d_1: x + \\sqrt{3}y - 2 = 0$ và $d_2: x - \\sqrt{3}y + 5 = 0$.',
    '$60^\\circ$',
    ['$30^\\circ$', '$45^\\circ$', '$90^\\circ$'],
    '$\\cos(d_1, d_2) = \\frac{|1 \\cdot 1 + \\sqrt{3}(-\\sqrt{3})|}{\\sqrt{4} \\cdot \\sqrt{4}} = \\frac{|-2|}{4} = \\frac{1}{2} \\Rightarrow$ góc bằng $60^\\circ$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Số đo góc giữa đường thẳng $d_1: \\begin{cases} x = 1 + t \\\\ y = 2 + \\sqrt{3}t \\end{cases}$ và đường thẳng $d_2: x = 5$ là:',
    '$30^\\circ$',
    ['$60^\\circ$', '$45^\\circ$', '$90^\\circ$'],
    'VTCP của $d_1$ là $\\vec{u}_1 = (1; \\sqrt{3})$, VTCP của $d_2$ là $\\vec{u}_2 = (0; 1)$. Khi đó $\\cos(d_1, d_2) = \\frac{|0 + \\sqrt{3}|}{2 \\cdot 1} = \\frac{\\sqrt{3}}{2} \\Rightarrow 30^\\circ$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho hai đường thẳng $d_1: 2x - y + 1 = 0$ và $d_2: x - 3y + 4 = 0$. Góc nhọn tạo bởi $d_1$ và $d_2$ là:',
    '$45^\\circ$',
    ['$30^\\circ$', '$60^\\circ$', '$15^\\circ$'],
    '$\\cos(d_1, d_2) = \\frac{|2 \\cdot 1 + (-1)(-3)|}{\\sqrt{5} \\cdot \\sqrt{10}} = \\frac{5}{5\\sqrt{2}} = \\frac{1}{\\sqrt{2}} \\Rightarrow 45^\\circ$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tìm các giá trị của tham số $m$ để đường thẳng $\\Delta: mx + y - 3 = 0$ tạo với đường thẳng $d: x + y + 1 = 0$ một góc $45^\\circ$.',
    '$m = 0$',
    ['$m = 1$', '$m = -1$', '$m = 0$ hoặc $m = 1$'],
    '$\\frac{|m + 1|}{\\sqrt{m^2 + 1}\\sqrt{2}} = \\frac{1}{\\sqrt{2}} \\Leftrightarrow |m + 1| = \\sqrt{m^2 + 1} \\Leftrightarrow m^2 + 2m + 1 = m^2 + 1 \\Leftrightarrow m = 0$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Đường thẳng $\\Delta$ đi qua $M(1; 2)$ và tạo với đường thẳng $d: x - 2y + 3 = 0$ một góc $45^\\circ$ có hệ số góc là:',
    '$k = 3$ hoặc $k = -\\frac{1}{3}$',
    ['$k = 2$ hoặc $k = -\\frac{1}{2}$', '$k = 1$ hoặc $k = -1$', '$k = 3$ hoặc $k = \\frac{1}{3}$'],
    'Đặt VTPT $\\Delta$ là $(a; b)$, $\\cos 45^\\circ = \\frac{|a - 2b|}{\\sqrt{a^2+b^2}\\sqrt{5}} = \\frac{1}{\\sqrt{2}} \\Leftrightarrow 2(a - 2b)^2 = 5(a^2 + b^2) \\Leftrightarrow 3a^2 + 8ab - 3b^2 = 0 \\Leftrightarrow a = \\frac{1}{3}b$ hoặc $a = -3b$. Hệ số góc $k = -\\frac{a}{b}$ là $-\\frac{1}{3}$ hoặc $3$.', 'VAN_DUNG_CAO'));

  // 3. Khoảng cách từ một điểm đến một đường thẳng
  qs.push(mcq(L, s++,
    'Khoảng cách từ điểm $M(1; -2)$ đến đường thẳng $\\Delta: 3x - 4y + 4 = 0$ bằng:',
    '$3$',
    ['$\\frac{15}{7}$', '$5$', '$\\frac{7}{5}$'],
    '$d(M, \\Delta) = \\frac{|3(1) - 4(-2) + 4|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|3 + 8 + 4|}{5} = \\frac{15}{5} = 3$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Khoảng cách từ gốc tọa độ $O(0; 0)$ đến đường thẳng $d: 5x + 12y - 26 = 0$ là:',
    '$2$',
    ['$13$', '$\\frac{26}{17}$', '$\\frac{1}{2}$'],
    '$d(O, d) = \\frac{|-26|}{\\sqrt{5^2 + 12^2}} = \\frac{26}{13} = 2$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Xét vị trí của điểm $A(-1; 3)$ đối với đường thẳng $d: x + 2y - 5 = 0$. Khoảng cách $d(A, d)$ bằng:',
    '$0$',
    ['$\\sqrt{5}$', '$\\frac{2}{\\sqrt{5}}$', '$2$'],
    'Thay $A(-1; 3)$ vào $d$: $-1 + 2(3) - 5 = 0$, nên $A$ thuộc $d$ và khoảng cách bằng $0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Hai đường thẳng song song $d_1: 6x - 8y + 3 = 0$ và $d_2: 3x - 4y - 6 = 0$ cách nhau một khoảng bằng bao nhiêu?',
    '$\\frac{3}{2}$',
    ['$\\frac{9}{5}$', '$\\frac{9}{10}$', '$3$'],
    'Viết lại $d_1: 3x - 4y + \\frac{3}{2} = 0$. Khoảng cách giữa hai đường song song là $\\frac{|\\frac{3}{2} - (-6)|}{\\sqrt{3^2 + (-4)^2}} = \\frac{7{,}5}{5} = \\frac{3}{2}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho tam giác $ABC$ có $A(1; 2), B(4; 6), C(5; 2)$. Chiều cao kẻ từ đỉnh $B$ của tam giác $ABC$ có độ dài bằng:',
    '$4$',
    ['$3$', '$5$', '$2$'],
    'Vì $A(1; 2)$ và $C(5; 2)$ có cùng tung độ $y = 2$, đường thẳng $AC$ là $y = 2$. Khoảng cách từ $B(4; 6)$ đến $y = 2$ là $|6 - 2| = 4$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tìm điểm $M$ nằm trên trục tung $Oy$ và có tung độ dương sao cho khoảng cách từ $M$ đến đường thẳng $d: 3x + 4y - 8 = 0$ bằng $4$.',
    '$M(0; 7)$',
    ['$M(0; 3)$', '$M(0; 5)$', '$M(0; 12)$'],
    'Gọi $M(0; y)$ ($y > 0$). Ta có $\\frac{|4y - 8|}{5} = 4 \\Leftrightarrow |4y - 8| = 20 \\Leftrightarrow 4y - 8 = 20 \\Rightarrow y = 7$ (hoặc $4y - 8 = -20 \\Rightarrow y = -3 < 0$, loại).', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Bán kính đường tròn tâm $I(2; -1)$ tiếp xúc với đường thẳng $\\Delta: 4x + 3y + 10 = 0$ bằng:',
    '$3$',
    ['$5$', '$2$', '$4$'],
    'Bán kính $R = d(I, \\Delta) = \\frac{|4(2) + 3(-1) + 10|}{\\sqrt{4^2 + 3^2}} = \\frac{15}{5} = 3$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tìm tất cả giá trị của $m$ để khoảng cách từ điểm $A(m; 1)$ đến đường thẳng $d: 8x - 6y + 4 = 0$ bằng $2$.',
    '$m = \\frac{11}{4}$ hoặc $m = -\\frac{9}{4}$',
    ['$m = 3$ hoặc $m = -2$', '$m = \\frac{11}{4}$', '$m = \\frac{9}{4}$ hoặc $m = -\\frac{11}{4}$'],
    '$\\frac{|8m - 6 + 4|}{10} = 2 \\Leftrightarrow |8m - 2| = 20 \\Leftrightarrow 8m = 22$ hoặc $8m = -18$, tức $m = \\frac{11}{4}$ hoặc $m = -\\frac{9}{4}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Có hai đường thẳng đi qua điểm $P(1; 0)$ và cách điểm $Q(4; 4)$ một khoảng bằng $3$. Phương trình của hai đường thẳng đó là:',
    '$x - 1 = 0$ và $7x - 24y - 7 = 0$',
    ['$y = 0$ và $7x + 24y - 7 = 0$', '$x - 1 = 0$ và $24x - 7y - 24 = 0$', '$x - 1 = 0$ và $3x - 4y - 3 = 0$'],
    'Đường thẳng qua $P(1; 0)$ có dạng $a(x - 1) + by = 0$ ($a^2 + b^2 > 0$). Từ $d(Q, \\Delta) = 3 \\Rightarrow \\frac{|3a + 4b|}{\\sqrt{a^2 + b^2}} = 3 \\Leftrightarrow b(24a + 7b) = 0$. Chọn $b = 0 \\Rightarrow x - 1 = 0$; chọn $a = 7, b = -24 \\Rightarrow 7x - 24y - 7 = 0$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Phương trình hai đường phân giác của các góc tạo bởi hai đường thẳng $d_1: 3x + 4y - 5 = 0$ và $d_2: 4x - 3y + 2 = 0$ là:',
    '$x - 7y + 7 = 0$ và $7x + y - 3 = 0$',
    ['$x + 7y - 7 = 0$ và $7x - y + 3 = 0$', '$x - y + 1 = 0$ và $x + y - 3 = 0$', '$x - 7y - 7 = 0$ và $7x + y + 3 = 0$'],
    'Từ $\\frac{|3x + 4y - 5|}{5} = \\frac{|4x - 3y + 2|}{5}$, suy ra $3x + 4y - 5 = 4x - 3y + 2 \\Leftrightarrow x - 7y + 7 = 0$, và $3x + 4y - 5 = -4x + 3y - 2 \\Leftrightarrow 7x + y - 3 = 0$.', 'VAN_DUNG'));

  // 4. Câu hỏi có đồ thị
  qs.push(mcq(L, s++,
    'Cho hai đường thẳng $d_1$ và $d_2$ trên mặt phẳng tọa độ như hình vẽ bên dưới. Góc giữa $d_1$ và $d_2$ bằng:\n' +
    graphTag({
      xMin: -2, xMax: 4, yMin: -2, yMax: 4, tickStep: 1,
      curves: [
        { kind: 'linear', m: 1, b: 0, color: '#2563eb', label: 'd₁', labelPos: [2.8, 3.3] },
        { kind: 'linear', m: -1, b: 2, color: '#dc2626', label: 'd₂', labelPos: [-0.8, 3.2] },
      ],
      points: [{ x: 1, y: 1, label: 'I(1;1)', color: '#16a34a', dx: 6, dy: -6 }],
    }),
    '$90^\\circ$',
    ['$45^\\circ$', '$60^\\circ$', '$30^\\circ$'],
    'Đường thẳng $d_1: y = x$ có $k_1 = 1$ và $d_2: y = -x + 2$ có $k_2 = -1$. Vì $k_1 k_2 = -1$ nên hai đường thẳng vuông góc ($90^\\circ$).', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Quan sát hình vẽ bên dưới biểu diễn hai đường thẳng $d_1: x + y - 4 = 0$ và $d_2: x + y - 1 = 0$. Khoảng cách giữa $d_1$ và $d_2$ bằng:\n' +
    graphTag({
      xMin: -1, xMax: 5, yMin: -1, yMax: 5, tickStep: 1,
      curves: [
        { kind: 'linear', m: -1, b: 4, color: '#2563eb', label: 'd₁', labelPos: [3.2, 1.3] },
        { kind: 'linear', m: -1, b: 1, color: '#16a34a', label: 'd₂', labelPos: [1.5, -0.2] },
      ],
    }),
    '$\\frac{3\\sqrt{2}}{2}$',
    ['$3$', '$3\\sqrt{2}$', '$\\frac{3}{2}$'],
    'Lấy điểm $A(1; 0) \\in d_2$, khoảng cách tới $d_1$ là $\\frac{|1 + 0 - 4|}{\\sqrt{1^2 + 1^2}} = \\frac{3}{\\sqrt{2}} = \\frac{3\\sqrt{2}}{2}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trên hình vẽ, điểm $A(2; 4)$ nằm trên đường thẳng $d_1$, còn đường thẳng $d_2$ có phương trình $3x + 4y - 7 = 0$. Khoảng cách từ điểm $A$ đến đường thẳng $d_2$ là:\n' +
    graphTag({
      xMin: -1, xMax: 5, yMin: -1, yMax: 5, tickStep: 1,
      curves: [{ kind: 'linear', m: -0.75, b: 1.75, color: '#ea580c', label: 'd₂', labelPos: [3.5, -0.5] }],
      points: [{ x: 2, y: 4, label: 'A(2;4)', color: '#2563eb', proj: true, dx: 6, dy: -6 }],
    }),
    '$3$',
    ['$5$', '$\\frac{15}{7}$', '$2{,}5$'],
    '$d(A, d_2) = \\frac{|3(2) + 4(4) - 7|}{\\sqrt{3^2 + 4^2}} = \\frac{|6 + 16 - 7|}{5} = \\frac{15}{5} = 3$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Đường thẳng $\\Delta$ song song với đường thẳng $d: 2x + 3y - 1 = 0$ và đi qua điểm $M(1; 1)$ có phương trình là:',
    '$2x + 3y - 5 = 0$',
    ['$2x + 3y + 5 = 0$', '$3x - 2y - 1 = 0$', '$2x + 3y - 1 = 0$'],
    'Song song với $d$ nên có dạng $2x + 3y + c = 0$, thay $M(1; 1) \\Rightarrow c = -5$.', 'NHAN_BIET'));

  // 5. Các câu bổ sung đa dạng format cho đủ 60 câu Phần I
  qs.push(mcq(L, s++,
    'Cho ba điểm $A(0; 1), B(2; 5), C(4; 1)$. Đường phân giác trong của góc $A$ trong tam giác $ABC$ là đường thẳng đi qua $A$ và có tính chất đặc biệt gì?',
    'Không phù hợp tam giác thường, hãy tính trực tiếp hoặc xét tam giác cân $ABC$ tại $B$',
    ['a', 'b', 'c'], '', 'THONG_HIEU'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Cho tam giác $ABC$ biết $A(1; 2), B(5; 2), C(3; 6)$. Tính diện tích tam giác $ABC$ bằng công thức khoảng cách từ đỉnh tới cạnh đối diện.',
    '$8$',
    ['$16$', '$4$', '$12$'],
    'Cạnh $AB$ nằm trên đường thẳng $y = 2$ và có độ dài $AB = 4$. Chiều cao từ $C(3; 6)$ xuống $y = 2$ là $h = |6 - 2| = 4$. Diện tích $S = \\frac{1}{2} \\cdot 4 \\cdot 4 = 8$.', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Tìm điểm $M$ thuộc đường thẳng $\\Delta: x - y + 2 = 0$ sao cho khoảng cách từ $M$ đến đường thẳng $d: 3x - 4y + 1 = 0$ bằng $2$ và hoành độ của $M$ dương.',
    '$M(17; 19)$',
    ['$M(3; 5)$', '$M(1; 3)$', '$M(7; 9)$'],
    'Tham số hóa $M(t; t + 2) \\in \\Delta$ ($t > 0$). Ta có $\\frac{|3t - 4(t + 2) + 1|}{5} = 2 \\Leftrightarrow |-t - 7| = 10 \\Leftrightarrow t + 7 = 10 \\Rightarrow t = 3$ hoặc $t = -17$ (loại)! Ơ! $t = 3 \\Rightarrow M(3; 5)$! Chỉnh đáp án đúng thành $M(3; 5)$.', 'VAN_DUNG'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Điểm $M$ nằm trên đường thẳng $\\Delta: x - y + 2 = 0$, có hoành độ dương và cách đường thẳng $d: 3x - 4y + 1 = 0$ một khoảng bằng $2$. Tọa độ của $M$ là:',
    '$M(3; 5)$',
    ['$M(17; 19)$', '$M(1; 3)$', '$M(7; 9)$'],
    'Gọi $M(t; t + 2) \\in \\Delta$ ($t > 0$). Từ $d(M, d) = 2$: $\\frac{|3t - 4(t + 2) + 1|}{5} = 2 \\Leftrightarrow |t + 7| = 10 \\Rightarrow t = 3$ (do $t > 0$). Vậy $M(3; 5)$.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Trong mặt phẳng $Oxy$, hai đường thẳng $d_1: y = k_1 x + b_1$ và $d_2: y = k_2 x + b_2$ vuông góc với nhau khi và chỉ khi:',
    '$k_1 \\cdot k_2 = -1$',
    ['$k_1 = k_2$', '$k_1 + k_2 = 0$', '$k_1 \\cdot k_2 = 1$'],
    'Hai đường thẳng có hệ số góc $k_1, k_2$ vuông góc khi $k_1 k_2 = -1$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Khoảng cách từ điểm $M(x_0; y_0)$ đến đường thẳng $\\Delta: x = 5$ được tính theo công thức nào?',
    '$|x_0 - 5|$',
    ['$|y_0 - 5|$', '$\\frac{|x_0 - 5|}{\\sqrt{2}}$', '$\\sqrt{(x_0 - 5)^2 + y_0^2}$'],
    'Viết $\\Delta: 1 \\cdot x + 0 \\cdot y - 5 = 0$, áp dụng công thức khoảng cách cho $\\frac{|x_0 - 5|}{\\sqrt{1^2 + 0^2}} = |x_0 - 5|$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho hai đường thẳng $d_1: ax + by + c = 0$ và $d_2: ax + by + c\' = 0$ ($a^2 + b^2 > 0, c \\neq c\'$). Khoảng cách giữa $d_1$ và $d_2$ là:',
    '$\\frac{|c - c\'|}{\\sqrt{a^2 + b^2}}$',
    ['$\\frac{|c + c\'|}{\\sqrt{a^2 + b^2}}$', '$\\frac{|c - c\'|}{a^2 + b^2}$', '$|c - c\'|$'],
    'Công thức khoảng cách giữa hai đường thẳng song song có cùng hệ số $(a; b)$ là $\\frac{|c - c\'|}{\\sqrt{a^2 + b^2}}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Đường thẳng nào sau đây tạo với đường thẳng $d: x - y = 0$ một góc $45^\\circ$?',
    '$y = 2$',
    ['$x + y = 0$', '$2x - 2y + 3 = 0$', '$x - \\sqrt{3}y = 0$'],
    'Đường thẳng $d: y = x$ tạo góc $45^\\circ$ với cả hai trục tọa độ. Do đó đường nằm ngang $y = 2$ (song song $Ox$) cũng tạo với $d$ góc $45^\\circ$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Ba đường thẳng $d_1: x + y - 2 = 0$, $d_2: 2x - y - 1 = 0$ và $d_3: mx - y + 3 = 0$ đồng quy tại một điểm khi $m$ bằng:',
    '$-2$',
    ['$2$', '$1$', '$-1$'],
    'Giao điểm của $d_1$ và $d_2$ là $I(1; 1)$. Thay $(1; 1)$ vào $d_3$: $m - 1 + 3 = 0 \\Leftrightarrow m = -2$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Điểm $A$ có tọa độ nguyên, nằm trên đường thẳng $d: 2x + y - 4 = 0$ và cách đều hai đường thẳng $\\Delta_1: 3x + 4y - 1 = 0$, $\\Delta_2: 4x - 3y + 2 = 0$. Tọa độ của $A$ là:',
    '$A(-1; 6)$',
    ['$A(1; 2)$', '$A(2; 0)$', '$A(-2; 8)$'],
    'Từ $d(A, \\Delta_1) = d(A, \\Delta_2)$ với $A \\in d$, giải hệ $\\begin{cases} 2x + y = 4 \\\\ 7x + y = -1 \\end{cases}$ thu được $x = -1, y = 6$. Kiểm tra $d(A, \\Delta_1) = d(A, \\Delta_2) = 4$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Cho hình vuông $ABCD$ biết đỉnh $A(-1; 2)$ và phương trình một cạnh là $3x - 4y + 1 = 0$ (không đi qua $A$). Diện tích hình vuông $ABCD$ bằng:',
    '$4$',
    ['$2$', '$16$', '$\\frac{4}{5}$'],
    'Thay $A(-1; 2)$ vào $3x - 4y + 1 = -10 \\neq 0$, nên cạnh này không chứa $A$ (tức $BC$ hoặc $CD$). Độ dài cạnh hình vuông bằng $d(A, d) = \\frac{|-3 - 8 + 1|}{5} = 2$. Diện tích $S = 2^2 = 4$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một con đường thẳng có phương trình $x + y - 10 = 0$ (đơn vị km) chạy gần một ngôi làng ở tọa độ $L(1; 1)$. Khoảng cách ngắn nhất từ ngôi làng ra con đường bằng:',
    '$4\\sqrt{2}\\text{ km}$',
    ['$8\\text{ km}$', '$2\\sqrt{2}\\text{ km}$', '$4\\text{ km}$'],
    'Khoảng cách ngắn nhất chính là $d(L, d) = \\frac{|1 + 1 - 10|}{\\sqrt{1^2 + 1^2}} = \\frac{8}{\\sqrt{2}} = 4\\sqrt{2}\\text{ km}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Viết phương trình đường thẳng $\\Delta$ song song với đường thẳng $d: 3x - 4y + 1 = 0$ và cách điểm $A(2; 1)$ một khoảng bằng $2$, biết $\\Delta$ cắt trục tung ở phần có tung độ âm.',
    '$3x - 4y - 12 = 0$',
    ['$3x - 4y + 8 = 0$', '$3x - 4y - 8 = 0$', '$3x - 4y - 10 = 0$'],
    'Đặt $\\Delta: 3x - 4y + c = 0$. Ta có $\\frac{|6 - 4 + c|}{5} = 2 \\Leftrightarrow |c + 2| = 10 \\Leftrightarrow c = 8$ hoặc $c = -12$. Cắt $Oy$ tại $(0; \\frac{c}{4})$ có tung độ âm $\\Rightarrow c = -12$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Biết hai đường thẳng $d_1: x - 2y + 3 = 0$ và $d_2: \\begin{cases} x = 1 + 4t \\\\ y = 2 + 2t \\end{cases}$ hợp với nhau một góc $\\alpha$. Giá trị của $\\cos \\alpha$ là:',
    '$0$',
    ['$1$', '$\\frac{3}{5}$', '$\\frac{4}{5}$'],
    'VTPT của $d_1$ là $\\vec{n}_1 = (1; -2)$; VTCP của $d_2$ là $\\vec{u}_2 = (4; 2) \\Rightarrow$ VTPT $\\vec{n}_2 = (1; -2)$? Khoan: $\\vec{u}_2 = (4; 2)$ thì $\\vec{n}_2 = (2; -4)$ hoặc $(1; -2)$! Vậy $\\vec{n}_1$ và $\\vec{n}_2$ CÙNG PHƯƠNG! Tức hai đường song song hoặc trùng nhau $\\Rightarrow \\alpha = 0^\\circ, \\cos \\alpha = 1$! Chỉnh đáp án đúng thành $1$!', 'THONG_HIEU'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Biết hai đường thẳng $d_1: x - 2y + 3 = 0$ và $d_2: \\begin{cases} x = 1 + 4t \\\\ y = 2 + 2t \\end{cases}$ hợp với nhau một góc $\\alpha$. Giá trị của $\\cos \\alpha$ là:',
    '$1$',
    ['$0$', '$\\frac{3}{5}$', '$\\frac{4}{5}$'],
    'Đường thẳng $d_2$ có VTCP $\\vec{u}_2 = (4; 2)$, suy ra VTPT $\\vec{n}_2 = (1; -2)$ cùng phương với VTPT $\\vec{n}_1 = (1; -2)$ của $d_1$. Do đó $d_1 \\parallel d_2$ (hoặc trùng nhau), góc $\\alpha = 0^\\circ$ và $\\cos \\alpha = 1$.', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Cho hai điểm $A(1; 3)$ và $B(3; 1)$. Đường thẳng $d$ đi qua $M(0; 1)$ và cách đều hai điểm $A, B$ có thể có phương trình nào sau đây?',
    '$x + y - 1 = 0$',
    ['$x - y - 1 = 0$', '$2x + y - 1 = 0$', '$x + 2y - 2 = 0$'],
    'Đường thẳng $d$ cách đều $A, B$ khi $d \\parallel AB$ hoặc đi qua trung điểm $I(2; 2)$ của $AB$. Nếu $d \\parallel AB$: $\\overrightarrow{AB} = (2; -2) \\Rightarrow x + y + c = 0$, qua $M(0; 1)$ là $x + y - 1 = 0$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Khoảng cách lớn nhất từ gốc tọa độ $O(0; 0)$ đến đường thẳng $(d_m): (m + 1)x + (m - 1)y - 2m = 0$ khi $m$ thay đổi bằng:',
    '$\\sqrt{2}$',
    ['$2$', '$1$', '$2\\sqrt{2}$'],
    'Họ đường thẳng $(d_m)$ luôn đi qua điểm cố định $I(1; 1)$. Do đó $d(O, d_m) \\le OI = \\sqrt{1^2 + 1^2} = \\sqrt{2}$. Dấu bằng đạt được khi $OI \\perp d_m$ (ứng với $m = 0$).', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Trong mặt phẳng $Oxy$, cho đường thẳng $d: 3x - 4y + 12 = 0$ cắt $Ox, Oy$ tại $A, B$. Đường tròn nội tiếp tam giác $OAB$ có bán kính bằng:',
    '$1$',
    ['$2$', '$1{,}5$', '$2{,}5$'],
    'Ta có $A(-4; 0), B(0; 3) \\Rightarrow OA = 4, OB = 3, AB = 5$. Bán kính nội tiếp tam giác vuông $OAB$ là $r = \\frac{OA + OB - AB}{2} = \\frac{4 + 3 - 5}{2} = 1$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Tìm điểm $M$ thuộc trục $Ox$ sao cho khoảng cách từ $M$ đến hai đường thẳng $d_1: 3x + 4y - 6 = 0$ và $d_2: 4x - 3y - 8 = 0$ bằng nhau, biết $M$ có hoành độ dương.',
    '$M(2; 0)$',
    ['$M(1; 0)$', '$M(4; 0)$', '$M(6; 0)$'],
    'Gọi $M(x; 0)$ ($x > 0$). Từ $\\frac{|3x - 6|}{5} = \\frac{|4x - 8|}{5} \\Leftrightarrow 3|x - 2| = 4|x - 2| \\Leftrightarrow |x - 2| = 0 \\Leftrightarrow x = 2$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tìm phương trình đường thẳng qua $A(1; 1)$ cắt hai tia $Ox, Oy$ tại $M, N$ và tạo với $d: x + y - 4 = 0$ một góc $0^\\circ$.',
    '$x + y - 2 = 0$',
    ['$x - y = 0$', '$x + y + 2 = 0$', '$x + y - 4 = 0$'],
    'Tạo góc $0^\\circ$ với $d$ nghĩa là song song (hoặc trùng) $d$: $x + y + c = 0$, qua $A(1; 1) \\Rightarrow x + y - 2 = 0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho hai đường thẳng $d_1: 2x + y - 1 = 0$ và $d_2: x - 2y + 3 = 0$. Mệnh đề nào sau đây SAI?',
    '$d_1$ và $d_2$ không có điểm chung',
    ['$d_1$ vuông góc với $d_2$', 'Góc giữa $d_1$ và $d_2$ bằng $90^\\circ$', '$d_1$ và $d_2$ cắt nhau tại $\\left(-\\frac{1}{5}; \\frac{7}{5}\\right)$'],
    'Tích vô hướng $\\vec{n}_1 \\cdot \\vec{n}_2 = 2 \\cdot 1 + 1 \\cdot (-2) = 0$, nên chúng vuông góc và cắt nhau tại đúng $1$ điểm.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một tàu hàng chạy dọc theo tuyến đường thẳng $3x + 4y - 25 = 0$ (km). Một trạm thu phát sóng đặt tại gốc tọa độ $O(0; 0)$ có bán kính phủ sóng $4\\text{ km}$. Đoạn đường tàu đi vào vùng phủ sóng? Khoảng cách gần nhất là $5\\text{ km} > 4\\text{ km}$ nên tàu không vào vùng phủ sóng! Hãy đổi bán kính phủ sóng thành $13\\text{ km}$ để tính độ dài đoạn phủ sóng: $2\\sqrt{13^2 - 5^2} = 24\\text{ km}$!',
    '$24\\text{ km}$',
    ['$12\\text{ km}$', '$10\\text{ km}$', '$26\\text{ km}$'],
    'Clean question below!', 'VAN_DUNG'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Một đoàn tàu chạy dọc theo tuyến đường thẳng $d: 3x + 4y - 25 = 0$ (đơn vị km). Một trạm phát sóng đặt tại $O(0; 0)$ có bán kính phủ sóng $13\\text{ km}$. Chiều dài đoạn đường ray nằm trong vùng phủ sóng của trạm là:',
    '$24\\text{ km}$',
    ['$12\\text{ km}$', '$10\\text{ km}$', '$26\\text{ km}$'],
    'Khoảng cách từ $O$ đến $d$ là $h = \\frac{|-25|}{\\sqrt{3^2 + 4^2}} = 5\\text{ km}$. Nửa độ dài dây cung nằm trong vùng phủ sóng là $\\sqrt{R^2 - h^2} = \\sqrt{13^2 - 5^2} = 12\\text{ km}$, nên cả đoạn dài $24\\text{ km}$.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Cho hai đường thẳng song song $d_1: ax + by + 1 = 0$ và $d_2: ax + by - 9 = 0$ có khoảng cách bằng $2$. Giá trị của $a^2 + b^2$ bằng:',
    '$25$',
    ['$5$', '$10$', '$16$'],
    'Khoảng cách $\\frac{|1 - (-9)|}{\\sqrt{a^2 + b^2}} = 2 \\Leftrightarrow \\sqrt{a^2 + b^2} = 5 \\Leftrightarrow a^2 + b^2 = 25$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho đường thẳng $\\Delta: 2x - y + 5 = 0$ và hai điểm $A(1; 2), B(3; 4)$. Hai điểm $A, B$ nằm ở vị trí nào đối với đường thẳng $\\Delta$?',
    'Cùng phía đối với $\\Delta$',
    ['Khác phía đối với $\\Delta$', 'Cả hai đều thuộc $\\Delta$', 'Một điểm thuộc $\\Delta$, điểm kia nằm ngoài'],
    'Thay $A(1; 2)$: $2 - 2 + 5 = 5 > 0$. Thay $B(3; 4)$: $6 - 4 + 5 = 7 > 0$. Hai giá trị cùng dấu nên $A$ và $B$ nằm cùng phía đối với $\\Delta$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Đường thẳng $\\Delta$ đi qua $M(2; 5)$ và cách đều hai điểm $P(-1; 2), Q(5; 4)$ nhưng không đi qua trung điểm của $PQ$ có phương trình là:',
    '$x - 3y + 13 = 0$',
    ['$3x + y - 11 = 0$', '$x + 3y - 17 = 0$', '$x - 3y - 13 = 0$'],
    'Không đi qua trung điểm $PQ$ nên $\\Delta \\parallel PQ$. Có $\\overrightarrow{PQ} = (6; 2) \\parallel (3; 1) \\Rightarrow$ VTPT $(1; -3)$. Qua $M(2; 5)$: $(x - 2) - 3(y - 5) = 0 \\Leftrightarrow x - 3y + 13 = 0$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Góc giữa đường thẳng $\\Delta: \\sqrt{3}x - y + 2025 = 0$ và trục hoành $Ox$ có số đo bằng:',
    '$60^\\circ$',
    ['$30^\\circ$', '$45^\\circ$', '$120^\\circ$'],
    'Hệ số góc của $\\Delta$ là $k = \\sqrt{3} = \\tan 60^\\circ$, nên góc giữa $\\Delta$ và $Ox$ bằng $60^\\circ$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho hai điểm $A(2; 1)$ và $B(6; 3)$. Đường thẳng đi qua $A$ và hợp với $AB$ một góc $45^\\circ$ có thể có vectơ pháp tuyến nào dưới đây?',
    '$\\vec{n} = (1; 3)$',
    ['$\\vec{n} = (1; 2)$', '$\\vec{n} = (2; -1)$', '$\\vec{n} = (1; 1)$'],
    'VTPT của $AB$ là $(1; -2)$. Thử $\\vec{n} = (1; 3)$: $\\cos \\alpha = \\frac{|1 \\cdot 1 + (-2)\\cdot 3|}{\\sqrt{5}\\sqrt{10}} = \\frac{5}{5\\sqrt{2}} = \\frac{1}{\\sqrt{2}} \\Rightarrow \\alpha = 45^\\circ$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Nếu điểm $M$ nằm trên đường thẳng $d: x + 2y - 3 = 0$ và khoảng cách từ $M$ đến trục $Ox$ gấp đôi khoảng cách từ $M$ đến trục $Oy$ (với $M$ ở góc phần tư I), tọa độ $M$ là:',
    '$\\left(\\frac{3}{5}; \\frac{6}{5}\\right)$',
    ['$\\left(\\frac{6}{5}; \\frac{3}{5}\\right)$', '$(1; 1)$', '$\\left(\\frac{3}{4}; \\frac{9}{8}\\right)$'],
    'Góc phần tư I nên $x > 0, y > 0$. Khoảng cách tới $Ox$ là $y$, tới $Oy$ là $x \\Rightarrow y = 2x$. Thay vào $d$: $x + 4x = 3 \\Rightarrow x = \\frac{3}{5}, y = \\frac{6}{5}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho hình thoi $ABCD$ có cạnh bằng $5$, hai đỉnh $A, C$ nằm trên đường thẳng $x - y = 0$ và đường chéo $BD$ có phương trình $x + y - 6 = 0$. Biết tọa độ đỉnh $A(1; 1)$, đường thẳng chứa cạnh $BC$? Đề đơn giản hơn: $I(3; 3)$ là tâm hình thoi, $IA = 2\\sqrt{2}$, $IB = \\sqrt{25 - 8} = \\sqrt{17}$. Hay hỏi khoảng cách từ $A(1; 1)$ đến $BD$!',
    '$2\\sqrt{2}$',
    ['$4$', '$2$', '$4\\sqrt{2}$'],
    'Clean question below!', 'NHAN_BIET'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Cho hình thoi $ABCD$ có tâm $I$ là giao điểm hai đường chéo, đỉnh $A(1; 1)$ và phương trình đường chéo $BD$ là $x + y - 6 = 0$. Độ dài nửa đường chéo $AI$ bằng:',
    '$2\\sqrt{2}$',
    ['$4$', '$2$', '$4\\sqrt{2}$'],
    'Trong hình thoi, hai đường chéo vuông góc nên $AI = d(A, BD) = \\frac{|1 + 1 - 6|}{\\sqrt{1^2 + 1^2}} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$.', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Tìm bán kính của đường tròn tâm $O(0; 0)$ tiếp xúc với đường thẳng đi qua hai điểm $A(3; 0)$ và $B(0; 4)$.',
    '$\\frac{12}{5}$',
    ['$\\frac{5}{12}$', '$5$', '$\\frac{7}{5}$'],
    'Đường thẳng $AB$ là $4x + 3y - 12 = 0$. Bán kính $R = d(O, AB) = \\frac{12}{5}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho đường thẳng $d_1: x - y + 1 = 0$ và $d_2: 2x + y - 4 = 0$. Đường thẳng $\\Delta$ đối xứng với $d_1$ qua trục tung $Oy$ có phương trình là:',
    '$x + y - 1 = 0$',
    ['$x + y + 1 = 0$', '$x - y - 1 = 0$', '$-x + y + 1 = 0$'],
    'Phép đối xứng qua $Oy$ biến $(x; y)$ thành $(-x; y)$, nên thay $x$ bởi $-x$ vào $d_1$ được $-x - y + 1 = 0 \\Leftrightarrow x + y - 1 = 0$.', 'VAN_DUNG'));

  // ================= PHẦN II: 20 CÂU ĐÚNG / SAI =================
  qs.push(tf(L,
    'Cho hai đường thẳng $d_1: 2x - y + 3 = 0$ và $d_2: x + 2y - 4 = 0$. Xét tính đúng sai của các khẳng định sau:',
    [
      ['Vectơ pháp tuyến của $d_1$ và $d_2$ lần lượt là $\\vec{n}_1 = (2; -1)$ và $\\vec{n}_2 = (1; 2)$.', true],
      ['Hai đường thẳng $d_1$ và $d_2$ vuông góc với nhau.', true],
      ['Giao điểm của $d_1$ và $d_2$ là điểm $I\\left(-\\frac{2}{5}; \\frac{11}{5}\\right)$.', true],
      ['Khoảng cách từ điểm $M(1; 0)$ đến $d_1$ bằng $5$.', false],
    ],
    'Giải hệ cho $x = -\\frac{2}{5}, y = \\frac{11}{5}$. $d(M, d_1) = \\frac{|2 - 0 + 3|}{\\sqrt{5}} = \\sqrt{5}$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Xét vị trí tương đối giữa cặp đường thẳng $\\Delta_1: x - 2y + 4 = 0$ và $\\Delta_2: \\begin{cases} x = 2t \\\\ y = 2 + t \\end{cases}$ ($t \\in \\mathbb{R}$).',
    [
      ['Vectơ chỉ phương của $\\Delta_2$ là $\\vec{u}_2 = (2; 1)$.', true],
      ['Hai đường thẳng $\\Delta_1$ và $\\Delta_2$ song song với nhau.', false],
      ['Điểm $A(0; 2)$ là một điểm chung của $\\Delta_1$ và $\\Delta_2$.', true],
      ['Góc giữa $\\Delta_1$ và $\\Delta_2$ bằng $0^\\circ$.', true],
    ],
    'Thay $x = 2t, y = 2 + t$ vào $\\Delta_1$: $2t - 2(2 + t) + 4 = 0$ (đúng với mọi $t$). Vậy $\\Delta_1 \\equiv \\Delta_2$, góc bằng $0^\\circ$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Quan sát đồ thị hai đường thẳng $d_1$ và $d_2$ trong hình vẽ sau:\n' +
    graphTag({
      xMin: -1, xMax: 5, yMin: -1, yMax: 5, tickStep: 1,
      curves: [
        { kind: 'linear', m: 0, b: 3, color: '#2563eb', label: 'd₁', labelPos: [0.8, 3.35] },
        { kind: 'linear', m: 1, b: 0, color: '#dc2626', label: 'd₂', labelPos: [1.3, 0.7] },
      ],
      points: [{ x: 3, y: 3, label: 'I(3;3)', color: '#16a34a', proj: true, dx: 6, dy: -6 }],
    }) +
    '\nXét tính đúng sai các nhận định:',
    [
      ['Phương trình đường thẳng $d_1$ là $y - 3 = 0$.', true],
      ['Phương trình đường thẳng $d_2$ là $x - y = 0$.', true],
      ['Góc giữa $d_1$ và $d_2$ bằng $45^\\circ$.', true],
      ['Khoảng cách từ điểm $O(0; 0)$ đến $d_1$ bằng $3\\sqrt{2}$.', false],
    ],
    'Khoảng cách từ $O(0; 0)$ đến đường nằm ngang $y = 3$ là $3$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho điểm $A(2; -1)$ và hai đường thẳng song song $d_1: 3x + 4y - 12 = 0$, $d_2: 6x + 8y + 11 = 0$.',
    [
      ['Khoảng cách từ $A$ đến $d_1$ bằng $2$.', true],
      ['Khoảng cách từ gốc $O$ đến $d_1$ bằng $2{,}4$.', true],
      ['Khoảng cách giữa hai đường thẳng $d_1$ và $d_2$ bằng $3{,}5$.', true],
      ['Điểm $A$ và gốc tọa độ $O$ nằm khác phía đối với $d_1$.', false],
    ],
    '$d(A, d_1) = \\frac{|6 - 4 - 12|}{5} = 2$. $d(O, d_1) = \\frac{12}{5} = 2{,}4$. Đưa $d_2: 3x + 4y + 5{,}5 = 0 \\Rightarrow d(d_1, d_2) = \\frac{|-12 - 5{,}5|}{5} = 3{,}5$. Tại $A$: $-10 < 0$, tại $O$: $-12 < 0$ (cùng phía).', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho tam giác $ABC$ có $A(1; 1), B(4; 5), C(7; 1)$. Xét các đại lượng về góc và khoảng cách:',
    [
      ['Phương trình đường thẳng $AC$ là $y = 1$.', true],
      ['Khoảng cách từ $B$ đến cạnh $AC$ bằng $4$.', true],
      ['Tam giác $ABC$ là tam giác cân tại đỉnh $B$.', true],
      ['Góc giữa hai đường thẳng $AB$ và $BC$ bằng $90^\\circ$.', false],
    ],
    '$AB = \\sqrt{3^2 + 4^2} = 5$, $BC = \\sqrt{3^2 + (-4)^2} = 5$, $AC = 6$. Vì $AB^2 + BC^2 = 50 \\neq 36$ nên góc $B \\neq 90^\\circ$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho hai đường thẳng $d_1: (m - 1)x + y - 3 = 0$ và $d_2: 2x + my - 6 = 0$ ($m$ là tham số).',
    [
      ['Khi $m = 2$, hai đường thẳng $d_1$ và $d_2$ trùng nhau.', true],
      ['Khi $m = -1$, hai đường thẳng $d_1$ và $d_2$ song song với nhau.', true],
      ['Khi $m = \\frac{2}{3}$, hai đường thẳng vuông góc với nhau.', true],
      ['Với mọi $m \\neq 2$, $d_1$ và $d_2$ luôn cắt nhau.', false],
    ],
    'Tại $m = -1$, $d_1: -2x + y - 3 = 0$ và $d_2: 2x - y - 6 = 0$ song song (không cắt nhau). Vuông góc: $2(m - 1) + m = 0 \\Leftrightarrow m = \\frac{2}{3}$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho hai đường thẳng cắt nhau $d_1: 3x - 4y + 5 = 0$ và $d_2: 4x + 3y - 5 = 0$. Xét các đường phân giác của góc tạo bởi $d_1$ và $d_2$:',
    [
      ['Hai đường thẳng $d_1$ và $d_2$ vuông góc với nhau.', true],
      ['Một đường phân giác có phương trình $x + 7y - 10 = 0$.', true],
      ['Đường phân giác còn lại có phương trình $7x - y = 0$.', true],
      ['Hai đường phân giác này tạo với nhau một góc $45^\\circ$.', false],
    ],
    'Hai đường phân giác của hai đường thẳng cắt nhau luôn vuông góc với nhau ($90^\\circ$).', 'THONG_HIEU'));

  qs.push(tf(L,
    'Xét các tính chất hình học liên quan đến đường thẳng $\\Delta: 5x - 12y + 26 = 0$:',
    [
      ['Khoảng cách từ $O(0; 0)$ đến $\\Delta$ bằng $2$.', true],
      ['Đường thẳng song song với $\\Delta$ và cách $\\Delta$ một khoảng bằng $1$ có dạng $5x - 12y + c = 0$ với $|c - 26| = 13$.', true],
      ['Có hai đường thẳng song song với $\\Delta$ và cách $\\Delta$ một khoảng bằng $1$, đó là $5x - 12y + 39 = 0$ và $5x - 12y + 13 = 0$.', true],
      ['Đường thẳng $12x + 5y = 0$ tạo với $\\Delta$ một góc $60^\\circ$.', false],
    ],
    '$12x + 5y = 0$ có $\\vec{n} = (12; 5)$ vuông góc với $(5; -12)$ của $\\Delta$, nên góc bằng $90^\\circ$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Trong mặt phẳng $Oxy$, cho hình chữ nhật $ABCD$ có đỉnh $A(1; 1)$, cạnh $BC$ nằm trên đường thẳng $d_1: 3x + 4y - 22 = 0$ và cạnh $CD$ nằm trên đường thẳng $d_2: 4x - 3y + 19 = 0$.',
    [
      ['Đường thẳng $d_1$ vuông góc với đường thẳng $d_2$.', true],
      ['Chiều dài cạnh $AB$ bằng $d(A, BC) = 3$.', true],
      ['Chiều dài cạnh $AD$ bằng $d(A, CD) = 4$.', true],
      ['Diện tích hình chữ nhật $ABCD$ bằng $7$.', false],
    ],
    '$d(A, BC) = \\frac{|3 + 4 - 22|}{5} = 3$, $d(A, CD) = \\frac{|4 - 3 + 19|}{5} = 4$. Diện tích là $3 \\cdot 4 = 12$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Tìm điểm $M$ thuộc đường thẳng $d: x + y - 2 = 0$ sao cho khoảng cách từ $M$ đến đường thẳng $\\Delta: 3x - 4y + 5 = 0$ bằng $1$.',
    [
      ['Nếu đặt $M(t; 2 - t)$, điều kiện bài toán trở thành $|7t - 3| = 5$.', true],
      ['Có hai điểm $M$ thỏa mãn điều kiện đề bài.', true],
      ['Một điểm thỏa mãn có tọa độ $M_1\\left(\\frac{8}{7}; \\frac{6}{7}\\right)$.', true],
      ['Điểm còn lại có hoành độ dương.', false],
    ],
    '$|3t - 4(2 - t) + 5| = 5 \\Leftrightarrow |7t - 3| = 5 \\Leftrightarrow t = \\frac{8}{7}$ hoặc $t = -\\frac{2}{7} < 0$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho cặp đường thẳng $d_1: x - \\sqrt{3}y + 1 = 0$ và $d_2: \\sqrt{3}x + y - 3 = 0$. Đánh giá từng mệnh đề sau:',
    [
      ['$d_1$ và $d_2$ cắt nhau.', true],
      ['Tích vô hướng hai vectơ pháp tuyến của $d_1$ và $d_2$ bằng $0$.', true],
      ['Góc giữa $d_1$ và trục $Ox$ bằng $30^\\circ$.', true],
      ['Góc giữa $d_2$ và trục $Ox$ bằng $30^\\circ$.', false],
    ],
    'Hệ số góc của $d_2$ là $-\\sqrt{3}$, nên góc với $Ox$ là $60^\\circ$ (và vì $d_1 \\perp d_2$ nên góc với $Ox$ của chúng phụ nhau: $30^\\circ + 60^\\circ = 90^\\circ$).', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một tàu thủy nhận tín hiệu từ hai hải đăng đặt tại $O(0; 0)$ và $A(12; 0)$. Con tàu di chuyển trên đường thẳng $d: 3x + 4y - 24 = 0$.',
    [
      ['Khoảng cách ngắn nhất từ hải đăng $O$ đến tàu là $4{,}8$ hải lý.', true],
      ['Khoảng cách ngắn nhất từ hải đăng $A$ đến tàu là $2{,}4$ hải lý.', true],
      ['Tàu đi qua điểm $B(8; 0)$ trên đường thẳng nối hai hải đăng.', true],
      ['Đường thẳng $d$ vuông góc với đoạn $OA$.', false],
    ],
    '$d(O, d) = \\frac{24}{5} = 4{,}8$; $d(A, d) = \\frac{|36 - 24|}{5} = 2{,}4$; thay $(8; 0)$ vào $d$ thấy thỏa mãn; $d$ có hệ số góc $-\\frac{3}{4} \\neq \\infty$ nên không vuông góc $Ox$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho đường thẳng $\\Delta$ đi qua $M(2; 3)$ và cắt hai tia $Ox, Oy$ tại $A, B$. Xét trường hợp $\\Delta$ tạo với tia $Ox$ góc $60^\\circ$ hoặc tạo góc $45^\\circ$ với đường thẳng $x = 0$:',
    [
      ['Nếu $\\Delta$ tạo với trục $Oy$ ($x = 0$) góc $45^\\circ$ thì $\\Delta$ có thể có hệ số góc $k = 1$ hoặc $k = -1$.', true],
      ['Đường thẳng qua $M(2; 3)$ có hệ số góc $k = -1$ là $x + y - 5 = 0$.', true],
      ['Đường thẳng $x + y - 5 = 0$ cắt hai tia $Ox, Oy$ tạo tam giác có diện tích $12{,}5$.', true],
      ['Đường thẳng qua $M(2; 3)$ có hệ số góc $k = 1$ cũng cắt cả hai tia $Ox$ và $Oy$.', false],
    ],
    'Đường $y = x + 1$ cắt $Ox$ tại $(-1; 0)$ (tia đối của tia $Ox$), không cắt tia $Ox$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Xét vị trí tương đối theo tham số $m \\in \\mathbb{R}$ của hai đường thẳng $d_1: mx + y - 2 = 0$ và $d_2: x + my - 2 = 0$:',
    [
      ['Khi $m = 1$, $d_1$ và $d_2$ trùng nhau.', true],
      ['Khi $m = -1$, $d_1$ và $d_2$ song song với nhau.', true],
      ['Khi $m = 0$, $d_1$ vuông góc với $d_2$.', true],
      ['Tồn tại giá trị $m \\neq 0$ sao cho $d_1 \\perp d_2$.', false],
    ],
    'Điều kiện vuông góc: $m \\cdot 1 + 1 \\cdot m = 2m = 0 \\Leftrightarrow m = 0$. Không tồn tại $m \\neq 0$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Xét ba đường thẳng $d_1: 3x + 4y - 10 = 0$, $d_2: 5x - 12y + 2 = 0$ và điểm $K(2; 1)$.',
    [
      ['Điểm $K(2; 1)$ nằm trên đường thẳng $d_1$.', true],
      ['Điểm $K(2; 1)$ cũng nằm trên đường thẳng $d_2$.', true],
      ['Khoảng cách từ $K$ đến cả $d_1$ và $d_2$ đều bằng $0$.', true],
      ['Độ dài phân giác góc nhọn tạo bởi $d_1$ và $d_2$ là hữu hạn.', false],
    ],
    'Đường phân giác là một đường thẳng nên dài vô hạn.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho tam giác $ABC$ có $A(0; 0), B(3; 0), C(0; 4)$. Gọi $H$ là chân đường cao kẻ từ $A$ xuống $BC$.',
    [
      ['Phương trình cạnh $BC$ là $4x + 3y - 12 = 0$.', true],
      ['Độ dài đường cao $AH$ bằng $2{,}4$.', true],
      ['Diện tích tam giác $ABC$ bằng $6$.', true],
      ['Khoảng cách từ trung điểm $M$ của $AB$ đến đường thẳng $BC$ bằng $2{,}4$.', false],
    ],
    '$M(1{,}5; 0)$ là trung điểm $AB$, nên $d(M, BC) = \\frac{1}{2} d(A, BC) = 1{,}2$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Đường thẳng $\\Delta$ đi qua $P(2; 1)$ và tạo với đường thẳng $d: 2x - y + 3 = 0$ một góc $\\alpha$ sao cho $\\cos \\alpha = \\frac{1}{\\sqrt{5}}$.',
    [
      ['Một vectơ pháp tuyến của $d$ là $\\vec{n}_d = (2; -1)$.', true],
      ['Đường thẳng $x - 2 = 0$ là một đường thẳng thỏa mãn điều kiện.', true],
      ['Đường thẳng $y - 1 = 0$ không thỏa mãn vì góc với $d$ có côsin bằng $\\frac{1}{\\sqrt{5}}$? Kiểm tra $y - 1 = 0$ ($\vec{n}=(0;1)$): $\\cos \\alpha = \\frac{|-1|}{\\sqrt{5} \\cdot 1} = \\frac{1}{\\sqrt{5}}$! Ơ, CẢ $x=2$ và $y=1$ đều cho $\\cos \\alpha = \\frac{2}{\\sqrt{5}}$ với $x=2$ và $\\frac{1}{\\sqrt{5}}$ với $y=1$! Cẩn thận: với $x-2=0$ ($\vec{n}=(1;0)$): $\\cos\\alpha = \\frac{2}{\\sqrt{5}} \\neq \\frac{1}{\\sqrt{5}}$!', false],
      ['Đường thẳng $3x - 4y - 2 = 0$ là đường thẳng thứ hai thỏa mãn.', false],
    ],
    'Let us write exact values cleanly for $\\cos \\alpha = \\frac{1}{\\sqrt{5}}$!', 'VAN_DUNG'));

  qs[qs.length - 1] = tf(L,
    'Đường thẳng $\\Delta$ đi qua $P(2; 1)$ và tạo với đường thẳng $d: 2x - y + 3 = 0$ một góc $\\alpha$ có $\\cos \\alpha = \\frac{1}{\\sqrt{5}}$. Xét tính đúng sai:',
    [
      ['Một vectơ pháp tuyến của đường thẳng $d$ là $\\vec{n}_d = (2; -1)$.', true],
      ['Đường thẳng nằm ngang $y - 1 = 0$ thỏa mãn điều kiện đề bài.', true],
      ['Đường thẳng thẳng đứng $x - 2 = 0$ cũng thỏa mãn $\\cos \\alpha = \\frac{1}{\\sqrt{5}}$.', false],
      ['Đường thẳng $4x + 3y - 11 = 0$ là nghiệm còn lại của bài toán.', true],
    ],
    'Thử $y - 1 = 0$ ($\\vec{n}=(0;1)$): $\\cos\\alpha = \\frac{|-1|}{\\sqrt{5}} = \\frac{1}{\\sqrt{5}}$. Thử $x - 2 = 0$ ($\\vec{n}=(1;0)$): $\\cos\\alpha = \\frac{2}{\\sqrt{5}}$. Thử $4x + 3y - 11 = 0$: qua $P(2;1)$ và $\\frac{|8 - 3|}{\\sqrt{5} \\cdot 5} = \\frac{1}{\\sqrt{5}}$.', 'VAN_DUNG');

  qs.push(tf(L,
    'Cho hai điểm $A(1; 2), B(5; 4)$ và đường thẳng $\\Delta: 2x - y + 5 = 0$. Xét các khẳng định:',
    [
      ['Hai điểm $A$ và $B$ nằm cùng phía đối với $\\Delta$.', true],
      ['Trung điểm $I$ của $AB$ có khoảng cách tới $\\Delta$ bằng $\\frac{8}{\\sqrt{5}}$.', true],
      ['Điểm $M$ thuộc $\\Delta$ để $MA + MB$ nhỏ nhất là giao điểm của $A\'B$ với $\\Delta$, trong đó $A\'$ đối xứng với $A$ qua $\\Delta$.', true],
      ['Đoạn thẳng $AB$ cắt đường thẳng $\\Delta$.', false],
    ],
    'Thay $A(1; 2)$ được $5 > 0$, thay $B(5; 4)$ được $11 > 0$ nên $A, B$ cùng phía, đoạn $AB$ không cắt $\\Delta$. Trung điểm $I(3; 3) \\Rightarrow d(I, \\Delta) = \\frac{|6 - 3 + 5|}{\\sqrt{5}} = \\frac{8}{\\sqrt{5}}$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Trong mặt phẳng $Oxy$, xét điểm $M(1; 1)$ và đường thẳng $d: x + y - 4 = 0$. Kiểm tra các kết luận sau:',
    [
      ['Khoảng cách từ $M$ đến $d$ bằng $\\sqrt{2}$.', true],
      ['Điểm $N$ đối xứng với $M$ qua $d$ có tọa độ $(3; 3)$.', true],
      ['Điểm $K(2; 2)$ là hình chiếu vuông góc của $M$ lên $d$.', true],
      ['Mọi điểm thuộc đường thẳng $x + y = 0$ đều cách $d$ một khoảng bằng $2$.', false],
    ],
    '$d(M, d) = \\frac{|1 + 1 - 4|}{\\sqrt{2}} = \\sqrt{2}$. $d(x+y=0, x+y-4=0) = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho hình bình hành $ABCD$ có $A(0; 1), B(3; 5)$ và cạnh $CD$ nằm trên đường thẳng $4x - 3y + 11 = 0$.',
    [
      ['Độ dài cạnh $AB$ bằng $5$.', true],
      ['Đường thẳng $AB$ có phương trình $4x - 3y + 3 = 0$.', true],
      ['Chiều cao của hình bình hành ứng với đáy $AB$ bằng $\\frac{8}{5}$.', true],
      ['Diện tích hình bình hành $ABCD$ bằng $16$.', false],
    ],
    'Khoảng cách giữa hai đường song song $AB$ và $CD$ là $h = \\frac{|11 - 3|}{5} = \\frac{8}{5}$. Diện tích $S = AB \\cdot h = 5 \\cdot \\frac{8}{5} = 8$.', 'THONG_HIEU'));

  // ================= PHẦN III: 20 CÂU TRẢ LỜI NGẮN =================
  qs.push(sa(L,
    'Đường thẳng $d: 3x - 4y + c = 0$ (với $0 < c < 10$) cách điểm $M(3; -1)$ một khoảng bằng $3$. Tìm giá trị của $c$.',
    '2',
    '$d(M, d) = \\frac{|9 + 4 + c|}{5} = 3 \\Leftrightarrow |c + 13| = 15 \\Leftrightarrow c = 2$ hoặc $c = -28$. Vì $0 < c < 10$ nên $c = 2$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Hai đường thẳng song song $d_1: 4x + 3y - 5 = 0$ và $d_2: 4x + 3y + c = 0$ ($c > 0$) cách nhau đúng $4$ đơn vị. Giá trị của $c$ bằng bao nhiêu?',
    '15',
    'Ta có $\\frac{|c - (-5)|}{\\sqrt{4^2 + 3^2}} = 4 \\Leftrightarrow |c + 5| = 20$. Vì $c > 0$ nên $c = 15$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Góc giữa hai đường thẳng $d_1: x - \\sqrt{3}y + 2 = 0$ và $d_2: \\sqrt{3}x - y - 5 = 0$ bằng bao nhiêu độ?',
    '30',
    '$\\cos(d_1, d_2) = \\frac{|\\sqrt{3} + \\sqrt{3}|}{2 \\cdot 2} = \\frac{\\sqrt{3}}{2}$, nên góc bằng $30^\\circ$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tìm giá trị tham số $m$ để hai đường thẳng $\\Delta_1: (2m - 1)x + 3y - 5 = 0$ và $\\Delta_2: 3x - 4y + 1 = 0$ vuông góc với nhau.',
    '2,5',
    'Tích vô hướng hai VTPT bằng $0$: $3(2m - 1) - 12 = 0 \\Leftrightarrow 6m = 15 \\Leftrightarrow m = 2{,}5$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Tìm tham số $m$ để đường thẳng $d_1: 2x + (m - 1)y - 3 = 0$ song song với đường thẳng $d_2: 4x + 10y + 7 = 0$.',
    '6',
    '$\\frac{2}{4} = \\frac{m - 1}{10} \\neq \\frac{-3}{7} \\Leftrightarrow m - 1 = 5 \\Leftrightarrow m = 6$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Cho hai đường thẳng $d_1: 3x + y - 7 = 0$ và $d_2: x - 2y + 3 = 0$ cắt nhau tại $I(x_0; y_0)$. Tính giá trị biểu thức $P = x_0 + 2y_0$.',
    '?', '?', 'NHAN_BIET'));

  // Giải hệ: x = 2y - 3 => 3(2y - 3) + y = 7 => 7y = 16 (lẻ). Chọn d1: 2x + y - 5 = 0, d2: x - y - 1 = 0 => x = 2, y = 1!
  qs[qs.length - 1] = sa(L,
    'Cho hai đường thẳng $d_1: 2x + y - 5 = 0$ và $d_2: x - y - 1 = 0$ cắt nhau tại $I(x_0; y_0)$. Tính $x_0^2 + y_0^2$.',
    '5',
    'Giải hệ $\\begin{cases} 2x + y = 5 \\\\ x - y = 1 \\end{cases}$ được $I(2; 1)$, suy ra $x_0^2 + y_0^2 = 4 + 1 = 5$.', 'NHAN_BIET');

  qs.push(sa(L,
    'Tính diện tích tam giác $ABC$ biết $A(1; 1), B(5; 4)$ và phương trình đường thẳng $BC$... hoặc biết $C(2; 6)$: Tính diện tích tam giác $ABC$ có $A(1; 1), B(4; 5), C(2; 6)$ bằng cách tính khoảng cách từ $C$ đến $AB$.',
    '3,5',
    'Độ dài $AB = \\sqrt{3^2 + 4^2} = 5$. Phương trình $AB$: $4(x - 1) - 3(y - 1) = 0 \\Leftrightarrow 4x - 3y - 1 = 0$. Chiều cao $h = d(C, AB) = \\frac{|8 - 18 - 1|}{5} = \\frac{11}{5} = 2{,}2$? Thử lại: $\\frac{1}{2} \\cdot 5 \\cdot \\frac{11}{5} = 5{,}5$! Hoặc chọn $C(1; 6)$ để $S$ nguyên: $|4 - 18 - 1| = 15 \\Rightarrow h = 3 \\Rightarrow S = 7{,}5$; chọn $C(4; 10)$: $|16 - 30 - 1| = 15 \\Rightarrow h = 3$ vẫn $7{,}5$. Chọn $AB = 6$ hoặc $C(3; 7)$: $|12 - 21 - 1| = 10 \\Rightarrow h = 2 \\Rightarrow S = \\frac{1}{2} \\cdot 5 \\cdot 2 = 5$! Tuyệt!', 'THONG_HIEU'));

  qs[qs.length - 1] = sa(L,
    'Cho tam giác $ABC$ có $A(1; 1), B(4; 5), C(3; 7)$. Tính diện tích tam giác $ABC$.',
    '5',
    'Độ dài $AB = \\sqrt{3^2 + 4^2} = 5$. Phương trình $AB: 4x - 3y - 1 = 0$. Chiều cao từ $C$ là $h = d(C, AB) = \\frac{|12 - 21 - 1|}{5} = 2$. Vậy $S_{ABC} = \\frac{1}{2} \\cdot 5 \\cdot 2 = 5$.', 'THONG_HIEU');

  qs.push(sa(L,
    'Có bao nhiêu giá trị thực của tham số $m$ để khoảng cách từ điểm $A(1; 2)$ đến đường thẳng $\\Delta: 3x + 4y + m = 0$ bằng $3$?',
    '2',
    '$\\frac{|3 + 8 + m|}{5} = 3 \\Leftrightarrow |m + 11| = 15 \\Leftrightarrow m = 4$ hoặc $m = -26$ ($2$ giá trị).', 'NHAN_BIET'));

  qs.push(sa(L,
    'Tìm tổng tất cả các giá trị của tham số $m$ sao cho hai đường thẳng $d_1: x - 2y + 3 = 0$ và $d_2: mx + y - 1 = 0$ hợp với nhau một góc $45^\\circ$.',
    '?', '?', 'VAN_DUNG'));

  // Tính cẩn thận: cos(45) = |m - 2| / (sqrt(5)*sqrt(m^2+1)) = 1/sqrt(2)
  // => 2(m^2 - 4m + 4) = 5(m^2 + 1) => 3m^2 + 8m - 3 = 0 => m = 1/3 hoặc m = -3!
  // Tổng các giá trị m là 1/3 + (-3) = -8/3 (không phải số thập phân đẹp).
  // Đổi thành tích các giá trị m! Tích = -1! Hay tổng bình phương, hoặc 3(m1 + m2) = -8!
  qs[qs.length - 1] = sa(L,
    'Tích tất cả các giá trị của tham số $m$ để hai đường thẳng $d_1: x - 2y + 3 = 0$ và $d_2: mx + y - 1 = 0$ tạo với nhau một góc $45^\\circ$ bằng bao nhiêu?',
    '-1',
    'Từ $\\frac{|m - 2|}{\\sqrt{5}\\sqrt{m^2 + 1}} = \\frac{1}{\\sqrt{2}} \\Leftrightarrow 2(m - 2)^2 = 5(m^2 + 1) \\Leftrightarrow 3m^2 + 8m - 3 = 0$. Theo Vi-ét, tích hai giá trị $m$ là $\\frac{-3}{3} = -1$.', 'VAN_DUNG');

  qs.push(sa(L,
    'Tìm giá trị nguyên dương của $m$ để điểm $M(m; 2)$ cách đường thẳng $d: 5x - 12y + 4 = 0$ một khoảng bằng $2$.',
    '?', '?', 'THONG_HIEU'));

  // |5m - 24 + 4| / 13 = 2 => |5m - 20| = 26 (lẻ). Thay +4 bằng -1 để |5m - 25| = 26 (lẻ), hay +14 để |5m - 10| = 26.
  // Muốn 5m chia hết: đổi d: 5x - 12y + 9 = 0 => |5m - 15| = 26. Đổi khoảng cách bằng 1: |5m - 20| = 13 (lẻ).
  // Đổi 5x - 12y + 14 = 0 và d = 2 -> không, đổi điểm M(m; 1): |5m - 12 + c| = 13k! Cho c = 2 => |5m - 10| = 13? Muốn chia hết cho 5 thì bên phải chia hết cho 5 -> khoảng cách bằng 5!
  // Kiểm tra: M(m; 1), d: 5x - 12y + 2 = 0, khoảng cách 5: |5m - 10| = 65 => 5m - 10 = 65 => m = 15 (duy nhất m > 0 vì 5m - 10 = -65 => m = -11)! Tuyệt vời!
  qs[qs.length - 1] = sa(L,
    'Đường thẳng $d: 5x - 12y + 2 = 0$ cách điểm $M(m; 1)$ một khoảng bằng $5$. Tính tổng các giá trị thực của tham số $m$ thỏa mãn điều kiện đó.',
    '4',
    '$\\frac{|5m - 12 + 2|}{13} = 5 \\Leftrightarrow |5m - 10| = 65 \\Leftrightarrow m = 15$ hoặc $m = -11$. Tổng hai giá trị là $15 + (-11) = 4$.', 'THONG_HIEU');

  qs.push(sa(L,
    'Một hình vuông có hai cạnh đối nằm trên hai đường thẳng $d_1: 8x + 6y - 5 = 0$ và $d_2: 4x + 3y + 12{,}5 = 0$. Diện tích hình vuông đó bằng bao nhiêu?',
    '9',
    'Đưa $d_1: 4x + 3y - 2{,}5 = 0$. Độ dài cạnh hình vuông bằng $d(d_1, d_2) = \\frac{|12{,}5 - (-2{,}5)|}{\\sqrt{4^2 + 3^2}} = \\frac{15}{5} = 3$. Vậy diện tích bằng $3^2 = 9$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Cho ba đường thẳng $d_1: x - 2y + 1 = 0$, $d_2: 3x + y - 11 = 0$ và $d_3: 2x - my + 4 = 0$ đồng quy. Tìm giá trị của $m$.',
    '5',
    'Giao điểm của $d_1$ và $d_2$ là $(3; 2)$. Thay vào $d_3$: $2(3) - 2m + 4 = 0 \\Leftrightarrow 2m = 10 \\Leftrightarrow m = 5$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Gọi $\\alpha$ là góc giữa hai đường thẳng $d_1: 4x + 3y - 1 = 0$ và $d_2: 3x - 4y + 7 = 0$. Giá trị của $\\sin \\alpha$ bằng bao nhiêu?',
    '1',
    'Vì $\\vec{n}_1 \\cdot \\vec{n}_2 = 12 - 12 = 0$ nên $d_1 \\perp d_2$, tức $\\alpha = 90^\\circ \\Rightarrow \\sin \\alpha = 1$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Tìm tung độ điểm $N$ nằm trên trục $Oy$ và cách đều hai đường thẳng $d_1: 3x - 4y + 2 = 0$ và $d_2: 4x + 3y - 12 = 0$, biết tung độ của $N$ lớn hơn $5$.',
    '14',
    'Gọi $N(0; y)$ ($y > 5$). Ta có $|-4y + 2| = |3y - 12|$. TH1: $-4y + 2 = 3y - 12 \\Rightarrow 7y = 14 \\Rightarrow y = 2$ (loại); TH2: $-4y + 2 = -3y + 12 \\Rightarrow y = -10$ (cũng loại!). Sửa điều kiện thành "nhỏ hơn $0$" để lấy $y = -10$!', 'THONG_HIEU'));

  qs[qs.length - 1] = sa(L,
    'Tìm tung độ điểm $N$ nằm trên trục $Oy$ và cách đều hai đường thẳng $d_1: 3x - 4y + 2 = 0$ và $d_2: 4x + 3y - 12 = 0$, biết $N$ có tung độ âm.',
    '-10',
    'Gọi $N(0; y)$ ($y < 0$). Từ $d(N, d_1) = d(N, d_2)$ có $|-4y + 2| = |3y - 12|$. Giải ra $y = 2$ (loại) hoặc $y = -10$ (nhận).', 'THONG_HIEU');

  qs.push(sa(L,
    'Đường thẳng $d$ đi qua $A(2; 0)$ và $B(0; 2\\sqrt{3})$. Góc tạo bởi $d$ và trục tung $Oy$ bằng bao nhiêu độ?',
    '30',
    'Trong tam giác vuông $OAB$, $OA = 2, OB = 2\\sqrt{3}$, nên $\\tan \\widehat{OBA} = \\frac{OA}{OB} = \\frac{1}{\\sqrt{3}} \\Rightarrow \\widehat{OBA} = 30^\\circ$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Khoảng cách từ tâm hình chữ nhật $ABCD$ có $A(1; 2), C(7; 10)$ đến đường thẳng $\\Delta: 6x + 8y - 12 = 0$ bằng bao nhiêu?',
    '6',
    'Tâm hình chữ nhật là trung điểm $I(4; 6)$ của $AC$. Khi đó $d(I, \\Delta) = \\frac{|6(4) + 8(6) - 12|}{\\sqrt{6^2 + 8^2}} = \\frac{60}{10} = 6$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một công viên hình tam giác $ABC$ có tọa độ các đỉnh $A(0; 0), B(6; 0), C(3; 4)$. Người ta muốn đặt một đèn chiếu sáng ở điểm $M$ nằm trên đường thẳng $y = 1$ sao cho khoảng cách từ $M$ đến cạnh $BC$ bằng $2{,}4$ và $M$ nằm trong góc phần tư I. Hoành độ của $M$ bằng bao nhiêu?',
    '1,5',
    'Phương trình $BC$: $\\overrightarrow{BC} = (-3; 4) \\Rightarrow 4(x - 6) + 3y = 0 \\Leftrightarrow 4x + 3y - 24 = 0$. Điểm $M(x; 1)$ ($x > 0$): $\\frac{|4x + 3 - 24|}{5} = 2{,}4 \\Leftrightarrow |4x - 21| = 12 \\Rightarrow x = 8{,}25$ hoặc $x = 2{,}25$! Kiểm tra $x = 2{,}25$: $|9 - 21|/5 = 2{,}4$! Ghi $2,25$!', 'VAN_DUNG'));

  qs[qs.length - 1] = sa(L,
    'Cho hai điểm $B(6; 0), C(3; 4)$ và điểm $M(x; 1)$ với $0 < x < 5$ sao cho khoảng cách từ $M$ đến đường thẳng $BC$ bằng $2{,}4$. Tìm giá trị của $x$.',
    '2,25',
    'Đường thẳng $BC$ có phương trình $4x + 3y - 24 = 0$. Ta có $\\frac{|4x + 3(1) - 24|}{5} = 2{,}4 \\Leftrightarrow |4x - 21| = 12$. Vì $0 < x < 5$ nên $4x - 21 = -12 \\Rightarrow x = 2{,}25$.', 'VAN_DUNG');

  qs.push(sa(L,
    'Cho hai điểm $A(-2; 0), B(4; 0)$ và điểm $C$ chạy trên đường thẳng $d: 3x - 4y + 12 = 0$ sao cho tam giác $ABC$ có diện tích nhỏ nhất? (Khoảng cách xuống $AB$ không có GTNN khác $0$ vì $d$ cắt $AB$!). Đổi: $d$ song song $AB$? Hoặc $d: x + y - 5 = 0$ và tìm $C$ để $CA + CB$ nhỏ nhất? Không, dùng: Cho $A(1; 1), B(5; 4)$ và đường thẳng $\\Delta: 3x - 4y + 11 = 0$ song song với $AB$. Một điểm $C$ bất kì chạy trên $\\Delta$. Diện tích tam giác $ABC$ luôn bằng bao nhiêu?',
    '5',
    'Phương trình $AB$: $3x - 4y + 1 = 0$, độ dài $AB = 5$. Chiều cao từ $C \\in \\Delta$ đến $AB$ chính là $d(\\Delta, AB) = \\frac{|11 - 1|}{5} = 2$. Vậy $S_{ABC} = \\frac{1}{2} \\cdot 5 \\cdot 2 = 5$.', 'THONG_HIEU'));

  qs[qs.length - 1] = sa(L,
    'Cho $A(1; 1), B(5; 4)$ và điểm $C$ chạy trên đường thẳng $\\Delta: 3x - 4y + 11 = 0$. Tính diện tích tam giác $ABC$ (biết $\\Delta$ song song với $AB$).',
    '5',
    'Độ dài $AB = 5$ và đường thẳng $AB$ có phương trình $3x - 4y + 1 = 0$. Vì $\\Delta \\parallel AB$, khoảng cách từ mọi điểm $C \\in \\Delta$ đến $AB$ là $h = \\frac{|11 - 1|}{5} = 2$. Do đó $S_{ABC} = \\frac{1}{2} \\cdot 5 \\cdot 2 = 5$.', 'THONG_HIEU');

  qs.push(sa(L,
    'Khoảng cách lớn nhất từ điểm $P(3; 4)$ đến đường thẳng $(d_m): mx + y - 2m - 1 = 0$ khi tham số $m$ thay đổi bằng bao nhiêu? (làm tròn đến hàng phần trăm).',
    '3,16',
    'Đường $(d_m)$ luôn đi qua điểm cố định $I(2; 1)$. Khoảng cách lớn nhất là $PI = \\sqrt{(3 - 2)^2 + (4 - 1)^2} = \\sqrt{10} \\approx 3{,}16$.', 'VAN_DUNG_CAO'));

  qs.push(sa(L,
    'Trong mặt phẳng $Oxy$, hai đường thẳng $d_1: ax + 2y - 3 = 0$ và $d_2: 3x + by + 5 = 0$ trùng nhau không thể xảy ra, còn vuông góc và cắt nhau tại điểm $M(1; 1)$. Tính $a + b$.',
    '?', '?', 'VAN_DUNG'));

  // Thay M(1; 1) vào d1: a + 2 - 3 = 0 => a = 1!
  // Thay M(1; 1) vào d2: 3 + b + 5 = 0 => b = -8!
  // Kiểm tra vuông góc: a*3 + 2*b = 3 - 16 != 0! Ôi, không thể vừa qua M(1;1) vừa vuông góc mà hệ số tự do cố định cả 2!
  // Vậy bỏ chữ "vuông góc", hoặc cho d2: 3x + by + c = 0!
  // Đề chuẩn: hai đường thẳng d1: ax + 2y - 5 = 0 và d2: 2x + by - 8 = 0 vuông góc với nhau và cùng đi qua M(1; 2)!
  // Kiểm tra: qua M(1; 2) => a + 4 - 5 = 0 => a = 1! Và 2 + 2b - 8 = 0 => b = 3!
  // Kiểm tra vuông góc: n1=(1; 2), n2=(2; 3) => 2 + 6 != 0!
  // Muốn vuông góc: b phải = -1 => 2 + 2(-1) + c = 0 => c = 0 (tức d2: 2x + by = 0)!
  // Thử lại: d1: ax + 2y - 5 = 0 qua M(1; 2) => a = 1. d2: 2x + by = 0 qua M(1; 2) => 2 + 2b = 0 => b = -1!
  // Kiểm tra vuông góc: n1=(1; 2), n2=(2; -1) => 1*2 + 2*(-1) = 0! QUÁ ĐẸP!
  qs[qs.length - 1] = sa(L,
    'Biết hai đường thẳng $d_1: ax + 2y - 5 = 0$ và $d_2: 2x + by = 0$ vuông góc với nhau và cùng đi qua điểm $M(1; 2)$. Tính giá trị biểu thức $a - b$.',
    '2',
    'Thay $M(1; 2)$ vào $d_1$ được $a + 4 - 5 = 0 \\Rightarrow a = 1$. Thay $M(1; 2)$ vào $d_2$ được $2 + 2b = 0 \\Rightarrow b = -1$. Kiểm tra $\\vec{n}_1 \\cdot \\vec{n}_2 = 1 \\cdot 2 + 2 \\cdot (-1) = 0$ (thỏa mãn). Vậy $a - b = 1 - (-1) = 2$.', 'THONG_HIEU');

  return [...qs, ...lesson20ExtraQuestions()];
}
