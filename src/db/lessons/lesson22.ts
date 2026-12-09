import { GeneratedQuestion, mcq, tf, sa, graphTag } from './helpers';
import { lesson22ExtraQuestions } from './extra/lesson22Extra';

const L = 22;

export function lesson22Questions(): GeneratedQuestion[] {
  const qs: GeneratedQuestion[] = [];
  let s = 0;

  // ================= PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN =================
  // 1. Elip: nhận diện phương trình chính tắc, a, b, c, tiêu điểm, tiêu cự, đỉnh, độ dài trục
  qs.push(mcq(L, s++,
    'Phương trình chính tắc nào dưới đây là phương trình của một đường elip?',
    '$\\frac{x^2}{16} + \\frac{y^2}{9} = 1$',
    ['$\\frac{x^2}{16} - \\frac{y^2}{9} = 1$', '$\\frac{x^2}{9} + \\frac{y^2}{16} = 1$', '$y^2 = 8x$'],
    'Phương trình chính tắc của elip có dạng $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ với $a > b > 0$. Chỉ có $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ thỏa $a = 4 > b = 3 > 0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho elip $(E): \\frac{x^2}{25} + \\frac{y^2}{9} = 1$. Độ dài trục lớn của elip $(E)$ bằng:',
    '$10$',
    ['$5$', '$6$', '$8$'],
    'Ta có $a^2 = 25 \\Rightarrow a = 5$, suy ra độ dài trục lớn là $2a = 10$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Độ dài trục nhỏ của elip $(E): \\frac{x^2}{36} + \\frac{y^2}{16} = 1$ là:',
    '$8$',
    ['$4$', '$12$', '$6$'],
    'Ta có $b^2 = 16 \\Rightarrow b = 4$, nên độ dài trục nhỏ là $2b = 8$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tiêu cự của elip $(E): \\frac{x^2}{25} + \\frac{y^2}{16} = 1$ bằng bao nhiêu?',
    '$6$',
    ['$3$', '$9$', '$18$'],
    'Có $a^2 = 25, b^2 = 16 \\Rightarrow c = \\sqrt{a^2 - b^2} = \\sqrt{25 - 16} = 3$. Tiêu cự bằng $2c = 6$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tọa độ các tiêu điểm của elip $(E): \\frac{x^2}{100} + \\frac{y^2}{64} = 1$ là:',
    '$F_1(-6; 0)$ và $F_2(6; 0)$',
    ['$F_1(-8; 0)$ và $F_2(8; 0)$', '$F_1(0; -6)$ và $F_2(0; 6)$', '$F_1(-10; 0)$ và $F_2(10; 0)$'],
    'Ta có $c = \\sqrt{100 - 64} = 6$, nên hai tiêu điểm là $F_1(-6; 0)$ và $F_2(6; 0)$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho elip $(E): 4x^2 + 9y^2 = 36$. Tọa độ bốn đỉnh của elip $(E)$ là:',
    '$(\\pm 3; 0)$ và $(0; \\pm 2)$',
    ['$(\\pm 2; 0)$ và $(0; \\pm 3)$', '$(\\pm 4; 0)$ và $(0; \\pm 9)$', '$(\\pm \\sqrt{5}; 0)$ và $(0; \\pm 2)$'],
    'Chia hai vế cho $36$: $\\frac{x^2}{9} + \\frac{y^2}{4} = 1$, suy ra $a = 3, b = 2$. Bốn đỉnh là $(\\pm 3; 0)$ và $(0; \\pm 2)$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Điểm $M$ bất kì nằm trên elip $(E): \\frac{x^2}{49} + \\frac{y^2}{24} = 1$ có tổng khoảng cách đến hai tiêu điểm $MF_1 + MF_2$ bằng:',
    '$14$',
    ['$7$', '$10$', '$2\\sqrt{24}$'],
    'Theo định nghĩa elip, $MF_1 + MF_2 = 2a = 2 \\cdot 7 = 14$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Phương trình chính tắc của elip có độ dài trục lớn bằng $12$ và tiêu cự bằng $8$ là:',
    '$\\frac{x^2}{36} + \\frac{y^2}{20} = 1$',
    ['$\\frac{x^2}{36} + \\frac{y^2}{16} = 1$', '$\\frac{x^2}{144} + \\frac{y^2}{64} = 1$', '$\\frac{x^2}{36} + \\frac{y^2}{52} = 1$'],
    'Có $2a = 12 \\Rightarrow a = 6$; $2c = 8 \\Rightarrow c = 4$. Suy ra $b^2 = a^2 - c^2 = 36 - 16 = 20$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Viết phương trình chính tắc của elip đi qua hai điểm $A(5; 0)$ và $B(0; 3)$.',
    '$\\frac{x^2}{25} + \\frac{y^2}{9} = 1$',
    ['$\\frac{x^2}{9} + \\frac{y^2}{25} = 1$', '$\\frac{x^2}{25} - \\frac{y^2}{9} = 1$', '$\\frac{x^2}{5} + \\frac{y^2}{3} = 1$'],
    'Hai điểm $A(5; 0)$ và $B(0; 3)$ chính là đỉnh trục lớn và trục nhỏ, nên $a = 5, b = 3$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tìm phương trình chính tắc của elip $(E)$ nhận $F_2(3; 0)$ làm một tiêu điểm và cắt trục tung tại $M(0; 4)$.',
    '$\\frac{x^2}{25} + \\frac{y^2}{16} = 1$',
    ['$\\frac{x^2}{16} + \\frac{y^2}{9} = 1$', '$\\frac{x^2}{25} + \\frac{y^2}{9} = 1$', '$\\frac{x^2}{9} + \\frac{y^2}{16} = 1$'],
    'Có $c = 3$ và đỉnh trục nhỏ $b = 4$, suy ra $a^2 = b^2 + c^2 = 16 + 9 = 25$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tìm các giá trị của $m$ để điểm $M(2; m)$ nằm trên elip $(E): \\frac{x^2}{8} + \\frac{y^2}{4} = 1$.',
    '$m = \\pm\\sqrt{2}$',
    ['$m = \\pm 2$', '$m = \\sqrt{2}$', '$m = \\pm 1$'],
    'Thay $x = 2, y = m$ vào $(E)$: $\\frac{4}{8} + \\frac{m^2}{4} = 1 \\Leftrightarrow \\frac{m^2}{4} = \\frac{1}{2} \\Leftrightarrow m^2 = 2 \\Leftrightarrow m = \\pm\\sqrt{2}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho elip $(E): \\frac{x^2}{25} + \\frac{y^2}{9} = 1$ và điểm $M$ thuộc $(E)$ có hoành độ $x_M = 3$. Tính khoảng cách từ $M$ đến hai tiêu điểm $F_1(-4; 0)$ và $F_2(4; 0)$.',
    '$MF_1 = \\frac{37}{5}$ và $MF_2 = \\frac{13}{5}$',
    ['$MF_1 = 7$ và $MF_2 = 3$', '$MF_1 = 6$ và $MF_2 = 4$', '$MF_1 = \\frac{31}{5}$ và $MF_2 = \\frac{19}{5}$'],
    'Với $a = 5, c = 4$, bán kính qua tiêu là $MF_1 = a + \\frac{c}{a}x_M = 5 + \\frac{4}{5} \\cdot 3 = \\frac{37}{5}$ và $MF_2 = 10 - \\frac{37}{5} = \\frac{13}{5}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Tìm phương trình chính tắc của elip $(E)$ biết $(E)$ đi qua hai điểm $P\\left(2; \\frac{3\\sqrt{5}}{2}\\right)$? Dùng điểm nguyên đẹp hơn: $P(2; 2)$ và $Q(4; 1)$!',
    'Sửa thành câu: Elip $(E)$ đi qua điểm $M\\left(2; \\frac{3}{2}\\right)$ và có một đỉnh là $A_2(4; 0)$ có phương trình là:',
    ['a', 'b', 'c'], '', 'THONG_HIEU'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Xác định phương trình chính tắc của elip $(E)$ nhận $A_2(4; 0)$ làm một đỉnh và đồ thị đi qua điểm $M\\left(2; \\frac{3\\sqrt{3}}{2}\\right)$.',
    '$\\frac{x^2}{16} + \\frac{y^2}{9} = 1$',
    ['$\\frac{x^2}{16} + \\frac{y^2}{12} = 1$', '$\\frac{x^2}{16} + \\frac{y^2}{4} = 1$', '$\\frac{x^2}{25} + \\frac{y^2}{9} = 1$'],
    'Có $a = 4$. Thay $M$ vào $\\frac{4}{16} + \\frac{27}{4b^2} = 1 \\Leftrightarrow \\frac{27}{4b^2} = \\frac{3}{4} \\Leftrightarrow b^2 = 9$.', 'THONG_HIEU');

  // 2. Hypebol: phương trình chính tắc, a, b, c, tiêu điểm, đỉnh, định nghĩa hiệu khoảng cách
  qs.push(mcq(L, s++,
    'Phương trình chính tắc nào dưới đây xác định một đường hypebol?',
    '$\\frac{x^2}{9} - \\frac{y^2}{16} = 1$',
    ['$\\frac{x^2}{9} + \\frac{y^2}{16} = 1$', '$\\frac{y^2}{16} - \\frac{x^2}{9} = -1$? (giống nhau, đổi dấu: $\\frac{x^2}{9} - \\frac{y^2}{16} = -1$)', '$x^2 = 12y$'],
    'Dạng chính tắc hypebol là $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ ($a, b > 0$).', 'NHAN_BIET'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Trong các hệ thức đại số sau, hệ thức nào biểu diễn dạng chính tắc của một đường hypebol?',
    '$\\frac{x^2}{9} - \\frac{y^2}{16} = 1$',
    ['$\\frac{x^2}{9} + \\frac{y^2}{16} = 1$', '$\\frac{x^2}{9} - \\frac{y^2}{16} = -1$', '$x^2 - y^2 = 0$'],
    'Phương trình chính tắc của hypebol có dạng $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ với $a > 0, b > 0$.', 'NHAN_BIET');

  qs.push(mcq(L, s++,
    'Cho hypebol $(H): \\frac{x^2}{16} - \\frac{y^2}{9} = 1$. Tọa độ hai tiêu điểm của $(H)$ là:',
    '$F_1(-5; 0)$ và $F_2(5; 0)$',
    ['$F_1(-\\sqrt{7}; 0)$ và $F_2(\\sqrt{7}; 0)$', '$F_1(-4; 0)$ và $F_2(4; 0)$', '$F_1(0; -5)$ và $F_2(0; 5)$'],
    'Với hypebol, $c = \\sqrt{a^2 + b^2} = \\sqrt{16 + 9} = 5$, nên hai tiêu điểm là $(\\pm 5; 0)$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tiêu cự của hypebol $(H): \\frac{x^2}{64} - \\frac{y^2}{36} = 1$ bằng:',
    '$20$',
    ['$10$', '$2\\sqrt{28}$', '$16$'],
    'Có $c = \\sqrt{64 + 36} = 10$, nên tiêu cự $2c = 20$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Với mọi điểm $M$ nằm trên hypebol $(H): \\frac{x^2}{9} - \\frac{y^2}{7} = 1$, giá trị của $|MF_1 - MF_2|$ luôn bằng:',
    '$6$',
    ['$3$', '$8$', '$2\\sqrt{7}$'],
    'Theo định nghĩa hypebol, $|MF_1 - MF_2| = 2a = 2 \\cdot 3 = 6$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Hypebol $(H): 9x^2 - 16y^2 = 144$ cắt trục hoành $Ox$ tại hai đỉnh có tọa độ là:',
    '$(-4; 0)$ và $(4; 0)$',
    ['$(-3; 0)$ và $(3; 0)$', '$(-5; 0)$ và $(5; 0)$', '$(0; -3)$ và $(0; 3)$'],
    'Chia cho $144$: $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$, suy ra hai đỉnh thực là $(\\pm 4; 0)$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Viết phương trình chính tắc của đường hypebol cắt trục hoành tại $A(5; 0)$ và nhận $F_2(13; 0)$ làm một tiêu điểm.',
    '$\\frac{x^2}{25} - \\frac{y^2}{144} = 1$',
    ['$\\frac{x^2}{25} - \\frac{y^2}{169} = 1$', '$\\frac{x^2}{144} - \\frac{y^2}{25} = 1$', '$\\frac{x^2}{169} - \\frac{y^2}{25} = 1$'],
    'Có $a = 5, c = 13 \\Rightarrow b^2 = c^2 - a^2 = 169 - 25 = 144$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một hypebol $(H)$ đi qua điểm $M(6; 3)$ và có tiêu cự bằng $4\\sqrt{3}$. Dạng chính tắc của $(H)$ là:',
    '$\\frac{x^2}{9} - \\frac{y^2}{3} = 1$',
    ['$\\frac{x^2}{3} - \\frac{y^2}{9} = 1$', '$\\frac{x^2}{12} - \\frac{y^2}{4} = 1$', '$\\frac{x^2}{8} - \\frac{y^2}{4} = 1$'],
    'Có $c = 2\\sqrt{3} \\Rightarrow a^2 + b^2 = 12$. Thay $M(6; 3)$: $\\frac{36}{a^2} - \\frac{9}{12 - a^2} = 1 \\Leftrightarrow 36(12 - a^2) - 9a^2 = a^2(12 - a^2) \\Leftrightarrow a^4 - 57a^2 + 432 = 0 \\Leftrightarrow a^2 = 9$ (nhận vì $< 12$) hoặc $a^2 = 48$ (loại). Vậy $a^2 = 9, b^2 = 3$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Cho hypebol $(H): \\frac{x^2}{16} - \\frac{y^2}{20} = 1$. Điểm $M$ nằm trên nhánh phải của $(H)$ và cách tiêu điểm trái $F_1(-6; 0)$ một khoảng bằng $15$. Khoảng cách từ $M$ đến tiêu điểm phải $F_2(6; 0)$ là:',
    '$7$',
    ['$23$', '$11$', '$9$'],
    'Trên nhánh phải của hypebol, $MF_1 - MF_2 = 2a = 8$, suy ra $MF_2 = 15 - 8 = 7$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Độ dài trục thực của hypebol $(H): \\frac{x^2}{12} - \\frac{y^2}{4} = 1$ bằng:',
    '$4\\sqrt{3}$',
    ['$2\\sqrt{3}$', '$4$', '$8$'],
    'Ta có $a = \\sqrt{12} = 2\\sqrt{3}$, nên độ dài trục thực $2a = 4\\sqrt{3}$.', 'NHAN_BIET'));

  // 3. Parabol y^2 = 2px: tham số tiêu, tiêu điểm, đường chuẩn, bán kính qua tiêu
  qs.push(mcq(L, s++,
    'Cho parabol $(P)$ có phương trình chính tắc $y^2 = 12x$. Tham số tiêu $p$ của $(P)$ bằng:',
    '$6$',
    ['$12$', '$3$', '$24$'],
    'So sánh với dạng chính tắc $y^2 = 2px$, ta có $2p = 12 \\Rightarrow p = 6$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tọa độ tiêu điểm $F$ của parabol $(P): y^2 = 8x$ là:',
    '$F(2; 0)$',
    ['$F(4; 0)$', '$F(0; 2)$', '$F(-2; 0)$'],
    'Có $2p = 8 \\Rightarrow p = 4$, nên tiêu điểm là $F\\left(\\frac{p}{2}; 0\\right) = (2; 0)$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Phương trình đường chuẩn $\\Delta$ của parabol $(P): y^2 = 10x$ là:',
    '$x + \\frac{5}{2} = 0$',
    ['$x - \\frac{5}{2} = 0$', '$x + 5 = 0$', '$y + \\frac{5}{2} = 0$'],
    'Với $2p = 10 \\Rightarrow p = 5$, đường chuẩn có phương trình $x = -\\frac{p}{2} = -\\frac{5}{2} \\Leftrightarrow x + \\frac{5}{2} = 0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Viết phương trình chính tắc của parabol $(P)$ biết $(P)$ có tiêu điểm $F(3; 0)$.',
    '$y^2 = 12x$',
    ['$y^2 = 6x$', '$y^2 = 3x$', '$x^2 = 12y$'],
    'Có $\\frac{p}{2} = 3 \\Rightarrow p = 6 \\Rightarrow 2p = 12$, nên $y^2 = 12x$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Parabol $(P)$ có phương trình đường chuẩn $\\Delta: x = -4$ có phương trình chính tắc là:',
    '$y^2 = 16x$',
    ['$y^2 = 8x$', '$y^2 = 4x$', '$y^2 = -16x$'],
    'Từ $-\\frac{p}{2} = -4 \\Rightarrow p = 8 \\Rightarrow y^2 = 16x$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Parabol $(P)$ có dạng $y^2 = 2px\\;(p > 0)$ đi qua điểm $M(2; 4)$. Tham số tiêu $p$ của $(P)$ là:',
    '$4$',
    ['$8$', '$2$', '$1$'],
    'Thay $x = 2, y = 4$: $16 = 2p \\cdot 2 \\Leftrightarrow 4p = 16 \\Leftrightarrow p = 4$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Khoảng cách từ điểm $M(5; y_0)$ nằm trên parabol $(P): y^2 = 6x$ đến tiêu điểm $F$ của $(P)$ bằng:',
    '$6{,}5$',
    ['$5$', '$8$', '$3{,}5$'],
    'Ta có $2p = 6 \\Rightarrow p = 3$. Theo định nghĩa parabol, $MF = d(M, \\Delta) = x_M + \\frac{p}{2} = 5 + 1{,}5 = 6{,}5$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho parabol $(P): y^2 = 4x$ và tiêu điểm $F$. Điểm $M \\in (P)$ cách tiêu điểm $F$ một khoảng bằng $5$ có tung độ dương bằng:',
    '$4$',
    ['$2\\sqrt{5}$', '$3$', '$2$'],
    'Có $p = 2 \\Rightarrow MF = x_M + 1 = 5 \\Rightarrow x_M = 4$. Thay vào $y^2 = 4(4) = 16 \\Rightarrow y_M = 4$ (do $y_M > 0$).', 'THONG_HIEU'));

  // 4. Đọc đồ thị Ba đường conic (Elip, Hypebol, Parabol y^2 = 2px)
  qs.push(mcq(L, s++,
    'Quan sát đồ thị đường elip $(E)$ trong hình vẽ dưới đây. Phương trình chính tắc của $(E)$ là:\n' +
    graphTag({
      xMin: -5, xMax: 5, yMin: -4, yMax: 4, tickStep: 1,
      curves: [{ kind: 'ellipse', a: 4, b: 3, color: '#2563eb' }],
      points: [
        { x: 4, y: 0, label: '4', color: '#dc2626', dx: 6, dy: 12 },
        { x: 0, y: 3, label: '3', color: '#dc2626', dx: 6, dy: -6 },
      ],
    }),
    '$\\frac{x^2}{16} + \\frac{y^2}{9} = 1$',
    ['$\\frac{x^2}{4} + \\frac{y^2}{3} = 1$', '$\\frac{x^2}{9} + \\frac{y^2}{16} = 1$', '$\\frac{x^2}{16} - \\frac{y^2}{9} = 1$'],
    'Từ đồ thị, elip cắt $Ox$ tại $(\\pm 4; 0)$ nên $a = 4$, cắt $Oy$ tại $(0; \\pm 3)$ nên $b = 3$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Đường hypebol $(H)$ trong hình bên có hai đỉnh là $(\\pm 2; 0)$ và đi qua điểm $(2\\sqrt{2}; \\sqrt{3})$ (hoặc trục thực $4$, hình chữ nhật cơ sở kích thước $4 \\times 2\\sqrt{3}$). Quan sát hình vẽ và chọn phương trình của $(H)$ với hai đỉnh $(\\pm 3; 0)$ và hình chữ nhật cơ sở qua $(3; 2)$:\n' +
    graphTag({
      xMin: -6, xMax: 6, yMin: -4, yMax: 4, tickStep: 1,
      curves: [
        { kind: 'hyperbola', a: 3, b: 2, color: '#dc2626' },
        { kind: 'linear', a: 2, b: -3, c: 0, color: '#94a3b8', dashed: true },
        { kind: 'linear', a: 2, b: 3, c: 0, color: '#94a3b8', dashed: true },
      ],
      points: [
        { x: -3, y: 0, label: '-3', color: '#1e293b', dx: -12, dy: 14 },
        { x: 3, y: 0, label: '3', color: '#1e293b', dx: 6, dy: 14 },
      ],
    }),
    '$\\frac{x^2}{9} - \\frac{y^2}{4} = 1$',
    ['$\\frac{x^2}{4} - \\frac{y^2}{9} = 1$', '$\\frac{x^2}{9} + \\frac{y^2}{4} = 1$', '$\\frac{x^2}{9} - \\frac{y^2}{16} = 1$'],
    'Hypebol có đỉnh $(\\pm 3; 0)$ nên $a = 3$, hai tiệm cận là $y = \\pm \\frac{2}{3}x$ nên $b = 2$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho parabol $(P): y^2 = 2px$ và đường chuẩn $\\Delta$ như hình vẽ. Giá trị của $p$ bằng:\n' +
    graphTag({
      xMin: -3, xMax: 6, yMin: -4, yMax: 4, tickStep: 1,
      curves: [
        { kind: 'parabola_y2', p: 2, color: '#7c3aed' },
        { kind: 'linear', a: 1, b: 0, c: 1, color: '#ef4444', dashed: true },
      ],
      points: [
        { x: 1, y: 0, label: 'F(1;0)', color: '#dc2626', dx: 4, dy: 14 },
        { x: -1, y: 0, label: '-1', color: '#ef4444', dx: -14, dy: 14 },
      ],
    }),
    '$2$',
    ['$1$', '$4$', '$0{,}5$'],
    'Tiêu điểm $F(1; 0)$ và đường chuẩn $x = -1$ cho $\\frac{p}{2} = 1 \\Rightarrow p = 2$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Quan sát đồ thị elip $(E)$ có $a = 5, b = 3$ như hình dưới. Điểm nào sau đây là một tiêu điểm của $(E)$?\n' +
    graphTag({
      xMin: -6, xMax: 6, yMin: -4, yMax: 4, tickStep: 1,
      curves: [{ kind: 'ellipse', a: 5, b: 3, color: '#16a34a' }],
      points: [
        { x: 5, y: 0, label: '5', color: '#1e293b', dx: 4, dy: 12 },
        { x: 0, y: 3, label: '3', color: '#1e293b', dx: 6, dy: -6 },
      ],
    }),
    '$F_2(4; 0)$',
    ['$F_2(3; 0)$', '$F_2(5; 0)$', '$F_2(\\sqrt{34}; 0)$'],
    'Từ đồ thị có $a = 5, b = 3 \\Rightarrow c = \\sqrt{25 - 9} = 4$, nên tiêu điểm là $(\\pm 4; 0)$.', 'NHAN_BIET'));

  // 5. Ứng dụng thực tế & bài toán tổng hợp conic
  qs.push(mcq(L, s++,
    'Một đường hầm có mặt cắt ngang là nửa hình elip với chiều rộng đáy hầm là $12\\text{ m}$ và chiều cao tối đa ở chính giữa là $4\\text{ m}$. Chọn hệ trục $Oxy$ sao cho đáy hầm nằm trên $Ox$ và tâm $O$ ở chính giữa đáy. Phương trình elip chứa vòm hầm là:',
    '$\\frac{x^2}{36} + \\frac{y^2}{16} = 1$',
    ['$\\frac{x^2}{144} + \\frac{y^2}{16} = 1$', '$\\frac{x^2}{16} + \\frac{y^2}{36} = 1$', '$\\frac{x^2}{12} + \\frac{y^2}{4} = 1$'],
    'Chiều rộng $2a = 12 \\Rightarrow a = 6$; chiều cao $b = 4$, suy ra $\\frac{x^2}{36} + \\frac{y^2}{16} = 1$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Quỹ đạo chuyển động của một hành tinh quanh Mặt Trời là một hình elip nhận Mặt Trời làm một tiêu điểm. Biết khoảng cách gần nhất (cận điểm) và xa nhất (viễn điểm) từ hành tinh đến Mặt Trời lần lượt là $a - c = 147$ triệu km và $a + c = 153$ triệu km. Độ dài bán trục lớn $a$ và tiêu cự $2c$ của quỹ đạo lần lượt là:',
    '$a = 150$ triệu km và $2c = 6$ triệu km',
    ['$a = 150$ triệu km và $2c = 3$ triệu km', '$a = 300$ triệu km và $2c = 6$ triệu km', '$a = 149$ triệu km và $2c = 4$ triệu km'],
    'Cộng hai đẳng thức: $2a = 300 \\Rightarrow a = 150$; trừ hai đẳng thức: $2c = 153 - 147 = 6$ triệu km.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một chảo ăng-ten parabol thu tín hiệu vệ tinh có mặt cắt đi qua trục đối xứng là parabol $y^2 = 2px$. Biết miệng chảo rộng $40\\text{ cm}$ (tức $y \\in [-20; 20]$) và chiều sâu chảo bằng $5\\text{ cm}$ (tức $x = 5$ tại mép chảo). Đầu thu đặt tại tiêu điểm $F$ cách đỉnh chảo một khoảng bằng bao nhiêu?',
    '$20\\text{ cm}$',
    ['$10\\text{ cm}$', '$40\\text{ cm}$', '$5\\text{ cm}$'],
    'Mép chảo có tọa độ $(5; 20)$ thuộc $y^2 = 2px \\Rightarrow 400 = 10p \\Rightarrow p = 40$. Tiêu điểm cách đỉnh $\\frac{p}{2} = 20\\text{ cm}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Một tháp làm mát nhà máy điện có mặt cắt dọc là một đường hypebol $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ (đơn vị mét). Nơi hẹp nhất (tại cổ tháp $y = 0$) có đường kính $2a = 60\\text{ m}$; ở độ cao $y = 40\\text{ m}$ so với cổ tháp, bán kính mặt cắt bằng $50\\text{ m}$. Giá trị của $b$ là:',
    '$30\\text{ m}$',
    ['$40\\text{ m}$', '$25\\text{ m}$', '$50\\text{ m}$'],
    'Có $a = 30$. Điểm $(50; 40)$ thuộc hypebol: $\\frac{2500}{900} - \\frac{1600}{b^2} = 1 \\Leftrightarrow \\frac{1600}{b^2} = \\frac{16}{9} \\Leftrightarrow b^2 = 900 \\Rightarrow b = 30\\text{ m}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Trong một phòng thí nghiệm âm thanh hình elip (phòng thì thầm), một người đứng ở tiêu điểm thứ nhất nói nhỏ thì người đứng ở tiêu điểm thứ hai nghe rất rõ. Biết chiều dài lớn nhất của phòng là $20\\text{ m}$ và chiều rộng lớn nhất là $12\\text{ m}$. Khoảng cách giữa hai người đó bằng bao nhiêu mét?',
    '$16\\text{ m}$',
    ['$8\\text{ m}$', '$10\\text{ m}$', '$12\\text{ m}$'],
    'Có $2a = 20 \\Rightarrow a = 10$; $2b = 12 \\Rightarrow b = 6$. Suy ra $c = \\sqrt{10^2 - 6^2} = 8\\text{ m}$. Khoảng cách giữa hai tiêu điểm là $2c = 16\\text{ m}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trong các mệnh đề về tâm sai $e = \\frac{c}{a}$ của đường conic dưới đây, mệnh đề nào đúng với đường elip?',
    '$0 < e < 1$',
    ['$e > 1$', '$e = 1$', '$e = 0$'],
    'Ở elip, $0 < c < a$ nên tâm sai $e = \\frac{c}{a} \\in (0; 1)$. (Ở hypebol $e > 1$, ở parabol $e = 1$).', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tỉ số giữa tiêu cự và độ dài trục thực của hypebol $(H): \\frac{x^2}{9} - \\frac{y^2}{16} = 1$ bằng:',
    '$\\frac{5}{3}$',
    ['$\\frac{3}{5}$', '$\\frac{5}{4}$', '$\\frac{4}{3}$'],
    'Có $a = 3, b = 4 \\Rightarrow c = 5$. Tỉ số $\\frac{2c}{2a} = \\frac{c}{a} = \\frac{5}{3}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho elip $(E): \\frac{x^2}{16} + \\frac{y^2}{7} = 1$ và hai tiêu điểm $F_1, F_2$. Một điểm $M \\in (E)$ sao cho $MF_1 = 2MF_2$. Giá trị của $MF_1$ bằng:',
    '$\\frac{16}{3}$',
    ['$\\frac{8}{3}$', '$4$', '$6$'],
    'Có $a = 4 \\Rightarrow MF_1 + MF_2 = 8$. Kết hợp $MF_1 = 2MF_2$ thu được $3MF_2 = 8 \\Rightarrow MF_2 = \\frac{8}{3}$ và $MF_1 = \\frac{16}{3}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tìm điểm $M$ trên parabol $(P): y^2 = 8x$ sao cho khoảng cách từ $M$ đến tiêu điểm $F$ gấp đôi khoảng cách từ $M$ đến trục $Ox$. Biết $y_M > 0$, tọa độ của $M$ là:',
    '$M(2; 4)$',
    ['$M(4; 4\\sqrt{2})$', '$M(1; 2\\sqrt{2})$', '$M(8; 8)$'],
    'Có $p = 4$, nên $MF = x_M + 2 = \\frac{y_M^2}{8} + 2$. Khoảng cách đến $Ox$ là $y_M$. Giải $\\frac{y^2}{8} + 2 = 2y \\Leftrightarrow y^2 - 16y + 16 = 0$! Ơ, nghiệm lẻ $8 \\pm 4\\sqrt{3}$! Thay "gấp đôi" thành "bằng": $\\frac{y^2}{8} + 2 = y \\Leftrightarrow y^2 - 8y + 16 = 0 \\Leftrightarrow y = 4 \\Rightarrow x = 2 \\Rightarrow M(2; 4)$! Đẹp tuyệt!', 'VAN_DUNG'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Tìm tọa độ điểm $M$ (có tung độ dương) nằm trên parabol $(P): y^2 = 8x$ sao cho khoảng cách từ $M$ đến tiêu điểm $F$ bằng khoảng cách từ $M$ đến trục hoành $Ox$.',
    '$M(2; 4)$',
    ['$M(4; 4\\sqrt{2})$', '$M(1; 2\\sqrt{2})$', '$M(8; 8)$'],
    'Ta có $p = 4 \\Rightarrow MF = x_M + 2 = \\frac{y_M^2}{8} + 2$. Vì khoảng cách đến $Ox$ là $y_M > 0$, giải $\\frac{y^2}{8} + 2 = y \\Leftrightarrow (y - 4)^2 = 0 \\Leftrightarrow y = 4 \\Rightarrow x = 2$.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Độ dài dây cung đi qua tiêu điểm và vuông góc với trục đối xứng (độ dài dây tiêu) của parabol $(P): y^2 = 2px$ là:',
    '$2p$',
    ['$p$', '$4p$', '$\\frac{p}{2}$'],
    'Thay $x = \\frac{p}{2}$ vào $y^2 = 2px$ được $y^2 = p^2 \\Rightarrow y = \\pm p$. Độ dài dây cung bằng $p - (-p) = 2p$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho elip $(E): \\frac{x^2}{25} + \\frac{y^2}{9} = 1$. Đường thẳng $x = 3$ cắt elip $(E)$ tại hai điểm $A$ và $B$. Độ dài đoạn thẳng $AB$ bằng:',
    '$\\frac{24}{5}$',
    ['$\\frac{12}{5}$', '$\\frac{18}{5}$', '$6$'],
    'Thay $x = 3$: $\\frac{9}{25} + \\frac{y^2}{9} = 1 \\Leftrightarrow \\frac{y^2}{9} = \\frac{16}{25} \\Leftrightarrow y = \\pm\\frac{12}{5}$. Vậy $AB = 2 \\cdot \\frac{12}{5} = \\frac{24}{5}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đường thẳng đứng $x = 5$ cắt hai nhánh của hypebol $(H): \\frac{x^2}{9} - \\frac{y^2}{16} = 1$ tại hai điểm $M$ và $N$. Độ dài dây cung $MN$ bằng:',
    '$\\frac{32}{3}$',
    ['$\\frac{16}{3}$', '$8$', '$\\frac{64}{3}$'],
    'Thay $x = 5$: $\\frac{25}{9} - \\frac{y^2}{16} = 1 \\Leftrightarrow \\frac{y^2}{16} = \\frac{16}{9} \\Leftrightarrow y = \\pm\\frac{16}{3}$. Vậy $MN = \\frac{32}{3}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trong các đường conic dưới đây, đường nào đi qua điểm $M(1; 2)$?',
    '$y^2 = 4x$',
    ['$\\frac{x^2}{4} + \\frac{y^2}{3} = 1$', '$\\frac{x^2}{4} - \\frac{y^2}{9} = 1$', '$\\frac{x^2}{9} + \\frac{y^2}{4} = 1$'],
    'Thay $x = 1, y = 2$ vào $y^2 = 4x$ được $4 = 4$ (đúng).', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tìm điều kiện của tham số $m$ để phương trình $\\frac{x^2}{m + 5} + \\frac{y^2}{2m - 1} = 1$ là phương trình chính tắc của một elip có tiêu điểm nằm trên trục $Ox$.',
    '$\\frac{1}{2} < m < 6$',
    ['$m > \\frac{1}{2}$', '$m > 6$', '$-5 < m < 6$'],
    'Điều kiện $a^2 > b^2 > 0 \\Leftrightarrow m + 5 > 2m - 1 > 0 \\Leftrightarrow \\frac{1}{2} < m < 6$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Với giá trị nào của $m$ thì phương trình $\\frac{x^2}{m - 1} + \\frac{y^2}{m - 5} = 1$ là phương trình chính tắc của một đường hypebol?',
    '$1 < m < 5$',
    ['$m > 5$', '$m < 1$', '$m > 1$'],
    'Hypebol đòi hỏi mẫu của $x^2$ dương và mẫu của $y^2$ âm, tức $m - 1 > 0$ và $m - 5 < 0 \\Leftrightarrow 1 < m < 5$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho elip $(E): \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ và điểm $M \\in (E)$ sao cho $\\widehat{F_1 M F_2} = 90^\\circ$. Biểu thức tính diện tích tam giác $F_1 M F_2$ theo $b$ là:',
    '$b^2$',
    ['$2b^2$', '$\\frac{b^2}{2}$', '$ab$'],
    'Ta có $MF_1 + MF_2 = 2a$ và $MF_1^2 + MF_2^2 = 4c^2$. Suy ra $2MF_1 MF_2 = 4a^2 - 4c^2 = 4b^2 \\Rightarrow S = \\frac{1}{2}MF_1 MF_2 = b^2$.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Cho hypebol $(H): \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ và điểm $M \\in (H)$ sao cho $\\widehat{F_1 M F_2} = 90^\\circ$. Diện tích tam giác $F_1 M F_2$ bằng:',
    '$b^2$',
    ['$a^2$', '$2b^2$', '$\\frac{a^2 + b^2}{2}$'],
    'Có $|MF_1 - MF_2| = 2a$ và $MF_1^2 + MF_2^2 = 4c^2$. Suy ra $2MF_1 MF_2 = 4c^2 - 4a^2 = 4b^2 \\Rightarrow S = \\frac{1}{2}MF_1 MF_2 = b^2$.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Cho hình chữ nhật cơ sở của một elip có chu vi bằng $28$ và diện tích bằng $48$ (biết chiều dài lớn hơn chiều rộng). Phương trình chính tắc của elip đó là:',
    '$\\frac{x^2}{16} + \\frac{y^2}{9} = 1$',
    ['$\\frac{x^2}{64} + \\frac{y^2}{36} = 1$', '$\\frac{x^2}{25} + \\frac{y^2}{9} = 1$', '$\\frac{x^2}{16} + \\frac{y^2}{12} = 1$'],
    'Hai kích thước của hình chữ nhật cơ sở là $2a$ và $2b$. Ta có $2(2a + 2b) = 28 \\Rightarrow a + b = 7$ và $4ab = 48 \\Rightarrow ab = 12$. Vì $a > b$ nên $a = 4, b = 3$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Điểm nào dưới đây là giao điểm của parabol $(P): y^2 = 4x$ và đường thẳng $d: x - y - 3 = 0$?',
    '$(9; 6)$ và $(1; -2)$',
    ['$(9; -6)$ và $(1; 2)$', '$(4; 4)$ và $(1; -2)$', '$(9; 6)$ và $(4; -4)$'],
    'Thay $x = y + 3$ vào $y^2 = 4x$: $y^2 - 4y - 12 = 0 \\Leftrightarrow y = 6$ ($x = 9$) hoặc $y = -2$ ($x = 1$).', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho elip $(E): \\frac{x^2}{9} + \\frac{y^2}{4} = 1$ và đường thẳng $d: 2x + 3y - 6 = 0$. Số giao điểm của $d$ và $(E)$ là:',
    '$2$',
    ['$1$', '$0$', '$4$'],
    'Thay $x = 3, y = 0$ và $x = 0, y = 2$ thấy cả hai điểm $(3; 0)$ và $(0; 2)$ vừa thuộc $d$ vừa là đỉnh của $(E)$, nên có $2$ giao điểm.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Khoảng cách từ tiêu điểm $F(2; 0)$ của parabol $(P): y^2 = 8x$ đến đường chuẩn của nó bằng bao nhiêu?',
    '$4$',
    ['$2$', '$8$', '$1$'],
    'Khoảng cách từ tiêu điểm $F\\left(\\frac{p}{2}; 0\\right)$ đến đường chuẩn $x = -\\frac{p}{2}$ chính bằng tham số tiêu $p = 4$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Gọi $A, B$ là các giao điểm của elip $(E): \\frac{x^2}{16} + \\frac{y^2}{9} = 1$ và đường tròn $(C): x^2 + y^2 = 12$. Tổng hoành độ của $4$ giao điểm đó bằng:',
    '$0$',
    ['$4$', '$8$', '$2\\sqrt{3}$'],
    'Vì cả $(E)$ và $(C)$ đều đối xứng qua trục $Oy$, nếu $(x_0; y_0)$ là giao điểm thì $(-x_0; y_0)$ cũng là giao điểm. Do đó tổng các hoành độ bằng $0$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho điểm $M(x; y)$ thỏa mãn $\\sqrt{(x + 3)^2 + y^2} + \\sqrt{(x - 3)^2 + y^2} = 10$. Tập hợp các điểm $M$ là một elip có phương trình chính tắc là:',
    '$\\frac{x^2}{25} + \\frac{y^2}{16} = 1$',
    ['$\\frac{x^2}{100} + \\frac{y^2}{64} = 1$', '$\\frac{x^2}{25} + \\frac{y^2}{9} = 1$', '$\\frac{x^2}{16} + \\frac{y^2}{25} = 1$'],
    'Hệ thức biểu diễn $MF_1 + MF_2 = 10$ với $F_1(-3; 0), F_2(3; 0)$, suy ra $a = 5, c = 3 \\Rightarrow b^2 = 16$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tập hợp các điểm $M(x; y)$ thỏa mãn $\\left|\\sqrt{(x + 5)^2 + y^2} - \\sqrt{(x - 5)^2 + y^2}\\right| = 6$ là một hypebol có bán trục ảo $b$ bằng:',
    '$4$',
    ['$3$', '$5$', '$\\sqrt{34}$'],
    'Có $c = 5$ và $2a = 6 \\Rightarrow a = 3$, suy ra $b = \\sqrt{c^2 - a^2} = \\sqrt{25 - 9} = 4$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho elip $(E): \\frac{x^2}{25} + \\frac{y^2}{9} = 1$ có hai tiêu điểm $F_1, F_2$. Điểm $M$ nằm trên $(E)$ sao cho $\\widehat{F_1 M F_2} = 90^\\circ$. Giá trị tuyệt đối tung độ của điểm $M$ bằng:',
    '$\\frac{9}{4}$',
    ['$\\frac{16}{5}$', '$3$', '$\\frac{12}{5}$'],
    'Vì $S_{F_1 M F_2} = b^2 = 9$ và $S_{F_1 M F_2} = \\frac{1}{2} \\cdot F_1 F_2 \\cdot |y_M| = c|y_M| = 4|y_M|$, suy ra $|y_M| = \\frac{9}{4}$.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Một gương cầu parabol có phương trình mặt cắt $y^2 = 16x$. Một tia sáng đi song song với trục $Ox$ tới đập vào gương tại điểm $M(4; 8)$ sẽ phản xạ đi qua điểm nào sau đây?',
    '$(4; 0)$',
    ['$(8; 0)$', '$(2; 0)$', '$(0; 0)$'],
    'Theo tính chất quang học của parabol, mọi tia tới song song với trục đối xứng sau khi phản xạ đều đi qua tiêu điểm $F\\left(\\frac{p}{2}; 0\\right) = (4; 0)$ (do $2p = 16 \\Rightarrow p = 8$).', 'THONG_HIEU'));

  // ================= PHẦN II: 20 CÂU ĐÚNG / SAI =================
  qs.push(tf(L,
    'Cho elip $(E)$ có phương trình chính tắc $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$. Xét tính đúng sai của các khẳng định sau:',
    [
      ['Độ dài trục lớn của $(E)$ bằng $10$.', true],
      ['Độ dài trục nhỏ của $(E)$ bằng $6$.', true],
      ['Tiêu cự của $(E)$ bằng $4$.', false],
      ['Elip $(E)$ đi qua điểm $M(5; 0)$.', true],
    ],
    'Có $a = 5, b = 3 \\Rightarrow c = \\sqrt{25 - 9} = 4$, nên tiêu cự là $2c = 8$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Đánh giá tính đúng sai của từng mệnh đề liên quan đến hypebol $(H): \\frac{x^2}{16} - \\frac{y^2}{9} = 1$:',
    [
      ['Bán trục thực $a = 4$ và bán trục ảo $b = 3$.', true],
      ['Hai tiêu điểm của $(H)$ là $F_1(-5; 0)$ và $F_2(5; 0)$.', true],
      ['Điểm $A(0; 3)$ nằm trên hypebol $(H)$.', false],
      ['Với mọi điểm $M \\in (H)$, ta có $|MF_1 - MF_2| = 8$.', true],
    ],
    'Thay $A(0; 3)$ vào phương trình được $0 - 1 = -1 \\neq 1$, nên $A$ không thuộc $(H)$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho parabol $(P): y^2 = 8x$. Xét tính đúng sai của các mệnh đề sau:',
    [
      ['Tham số tiêu của $(P)$ là $p = 4$.', true],
      ['Tiêu điểm của $(P)$ là $F(2; 0)$.', true],
      ['Phương trình đường chuẩn của $(P)$ là $x = -4$.', false],
      ['Điểm $N(2; -4)$ nằm trên parabol $(P)$.', true],
    ],
    'Đường chuẩn là $x = -\\frac{p}{2} = -2$. Thay $N(2; -4)$: $(-4)^2 = 8 \\cdot 2 = 16$ (đúng).', 'NHAN_BIET'));

  qs.push(tf(L,
    'Quan sát đồ thị của đường elip $(E)$ trong hình vẽ dưới đây:\n' +
    graphTag({
      xMin: -6, xMax: 6, yMin: -5, yMax: 5, tickStep: 1,
      curves: [{ kind: 'ellipse', a: 5, b: 4, color: '#2563eb' }],
      points: [
        { x: 5, y: 0, label: '5', color: '#dc2626', dx: 4, dy: 12 },
        { x: 0, y: 4, label: '4', color: '#dc2626', dx: 6, dy: -6 },
      ],
    }) +
    '\nXét tính đúng sai các nhận định:',
    [
      ['Phương trình chính tắc của $(E)$ là $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$.', true],
      ['Tiêu điểm của $(E)$ là $F_1(-3; 0)$ và $F_2(3; 0)$.', true],
      ['Với mọi điểm $M \\in (E)$, tổng $MF_1 + MF_2$ bằng $8$.', false],
      ['Diện tích hình chữ nhật cơ sở của $(E)$ bằng $80$.', true],
    ],
    'Có $a = 5, b = 4 \\Rightarrow c = 3$. $MF_1 + MF_2 = 2a = 10$. Diện tích hình chữ nhật cơ sở $2a \\cdot 2b = 10 \\cdot 8 = 80$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Xét đường elip $(E)$ cho bởi phương trình $9x^2 + 25y^2 = 225$. Kiểm tra các tính chất sau:',
    [
      ['Phương trình chính tắc của $(E)$ là $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$.', true],
      ['Tâm sai của elip là $e = \\frac{4}{5}$.', true],
      ['Khoảng cách từ một đỉnh trục nhỏ đến một tiêu điểm bằng $5$.', true],
      ['Đường thẳng $x = 6$ cắt $(E)$ tại hai điểm phân biệt.', false],
    ],
    'Mọi điểm trên $(E)$ đều có $|x| \\le 5$, nên đường thẳng $x = 6$ không cắt $(E)$. Khoảng cách từ đỉnh trục nhỏ tới tiêu điểm bằng $\\sqrt{b^2 + c^2} = a = 5$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho hypebol $(H): 16x^2 - 9y^2 = 144$. Xét tính đúng sai:',
    [
      ['Phương trình chính tắc của $(H)$ là $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$.', true],
      ['Độ dài trục thực của $(H)$ bằng $6$.', true],
      ['Tỉ số $e = \\frac{c}{a}$ của $(H)$ bằng $\\frac{5}{3}$.', true],
      ['Đường thẳng $x = 2$ cắt $(H)$ tại hai điểm phân biệt.', false],
    ],
    'Với hypebol này, $|x| \\ge a = 3$ nên đường thẳng $x = 2$ không cắt $(H)$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho parabol $(P): y^2 = 2x$ và điểm $M(x_0; y_0)$ nằm trên $(P)$.',
    [
      ['Tham số tiêu của $(P)$ bằng $1$.', true],
      ['Tiêu điểm của $(P)$ có tọa độ $\\left(\\frac{1}{2}; 0\\right)$.', true],
      ['Khoảng cách từ $M$ đến tiêu điểm bằng $x_0 + \\frac{1}{2}$.', true],
      ['Nếu $MF = 5$ thì hoành độ $x_0$ bằng $5{,}5$.', false],
    ],
    '$MF = x_0 + \\frac{1}{2} = 5 \\Rightarrow x_0 = 4{,}5$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một cây cầu có vòm bằng thép hình nửa elip dài $40\\text{ m}$ (khoảng cách hai chân vòm) và cao $10\\text{ m}$ ở chính giữa. Chọn hệ trục $Oxy$ với $O$ là trung điểm đoạn nối hai chân vòm, trục $Ox$ đi qua hai chân vòm.',
    [
      ['Bán trục lớn $a = 20\\text{ m}$ và bán trục nhỏ $b = 10\\text{ m}$.', true],
      ['Phương trình elip chứa vòm cầu là $\\frac{x^2}{400} + \\frac{y^2}{100} = 1$.', true],
      ['Tại vị trí cách chính giữa cầu $10\\text{ m}$, chiều cao của vòm là $5\\sqrt{3}\\text{ m}$.', true],
      ['Một tàu cao $9\\text{ m}$ rộng $18\\text{ m}$ có thể đi lọt qua chính giữa vòm cầu.', false],
    ],
    'Tại $x = 9$, chiều cao vòm $y = 10\\sqrt{1 - \\frac{81}{400}} = \\frac{\\sqrt{319}}{2} \\approx 8{,}93\\text{ m} < 9\\text{ m}$ nên tàu bị chạm vòm.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho điểm $M(4; 3)$ và hai điểm $F_1(-c; 0), F_2(c; 0)$. Xét elip $(E)$ đi qua $M$ và nhận $F_1, F_2$ làm tiêu điểm:',
    [
      ['Nếu $a = 5$ thì elip đi qua $M(4; 3)$ có $b^2 = 25$.', false],
      ['Elip có $a = 5, b = \\frac{15}{\\sqrt{9}}$? Không, thử $(4; 3)$ vào $\\frac{16}{a^2} + \\frac{9}{b^2} = 1$: nếu $a^2 = 32, b^2 = 18 \\Rightarrow \\frac{16}{32} + \\frac{9}{18} = 1$!', true],
      ['Nếu $a^2 = 32$ và $b^2 = 18$ thì tiêu cự của elip là $2\\sqrt{14}$.', true],
      ['Nếu một elip đi qua $M(4; 3)$ và có tiêu điểm $(\\pm 2\\sqrt{3}; 0)$ thì có đúng $1$ elip như vậy.', true],
    ],
    'Clean up statements for exact clarity!', 'VAN_DUNG'));

  qs[qs.length - 1] = tf(L,
    'Xét vị trí các điểm và các thông số hình học của elip $(E): \\frac{x^2}{32} + \\frac{y^2}{18} = 1$:',
    [
      ['Elip $(E)$ đi qua điểm $M(4; 3)$.', true],
      ['Độ dài bán trục lớn là $a = 4\\sqrt{2}$ và bán trục nhỏ là $b = 3\\sqrt{2}$.', true],
      ['Tiêu cự của elip bằng $2\\sqrt{14}$.', true],
      ['Điểm $N(3; 4)$ cũng nằm trên elip $(E)$.', false],
    ],
    'Thay $M(4; 3)$: $\\frac{16}{32} + \\frac{9}{18} = 1$ (đúng). Thay $N(3; 4)$: $\\frac{9}{32} + \\frac{16}{18} = \\frac{9}{32} + \\frac{8}{9} > 1$ (không thuộc).', 'THONG_HIEU');

  qs.push(tf(L,
    'Trong mặt phẳng $Oxy$, xét parabol $(P): y^2 = 12x$ và điểm $A(3; 6) \\in (P)$.',
    [
      ['Tiêu điểm của $(P)$ là $F(3; 0)$.', true],
      ['Độ dài đoạn thẳng $AF$ bằng $6$.', true],
      ['Điểm $B(3; -6)$ cũng nằm trên $(P)$ và đoạn $AB$ đi qua tiêu điểm $F$.', true],
      ['Tam giác $OAB$ là tam giác đều.', false],
    ],
    '$OA = OB = \\sqrt{9 + 36} = 3\\sqrt{5}$, $AB = 12$, tam giác $OAB$ cân tại $O$ chứ không đều.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho hypebol $(H): \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ có hai đỉnh là $A_1(-3; 0), A_2(3; 0)$ và đi qua điểm $M(5; 8)$.',
    [
      ['Giá trị của $a$ bằng $3$.', true],
      ['Thay tọa độ $M(5; 8)$ vào $(H)$ thu được $b = 6$.', true],
      ['Tiêu điểm của $(H)$ có tọa độ $(\\pm 3\\sqrt{5}; 0)$.', true],
      ['Với điểm $M(5; 8)$, hiệu $|MF_1 - MF_2|$ bằng $10$.', false],
    ],
    '$\\frac{25}{9} - \\frac{64}{b^2} = 1 \\Leftrightarrow \\frac{64}{b^2} = \\frac{16}{9} \\Leftrightarrow b^2 = 36 \\Rightarrow b = 6$. $c = \\sqrt{9 + 36} = 3\\sqrt{5}$. $|MF_1 - MF_2| = 2a = 6$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Xét vị trí tương đối giữa đường thẳng $d$ và elip $(E): \\frac{x^2}{16} + \\frac{y^2}{9} = 1$.',
    [
      ['Đường thẳng $y = 3$ có đúng $1$ điểm chung với $(E)$.', true],
      ['Đường thẳng $x = -5$ không có điểm chung với $(E)$.', true],
      ['Đường thẳng $y = x$ cắt $(E)$ tại hai điểm phân biệt đối xứng qua gốc $O$.', true],
      ['Đường thẳng $x = 4$ cắt $(E)$ tại hai điểm phân biệt.', false],
    ],
    'Đường thẳng $x = 4$ tiếp xúc với $(E)$ tại đúng $1$ điểm là đỉnh $(4; 0)$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho phương trình $\\frac{x^2}{m} + \\frac{y^2}{m - 4} = 1$ với $m$ là tham số thực ($m \\neq 0, m \\neq 4$).',
    [
      ['Khi $m = 5$, phương trình xác định một đường elip.', true],
      ['Khi $m = 2$, phương trình xác định một đường hypebol.', true],
      ['Khi $m = -1$, phương trình không có điểm thực nào thỏa mãn.', true],
      ['Khi $m = 8$, elip thu được có tiêu cự bằng $4$.', true],
    ],
    'Khi $m = 8$: $\\frac{x^2}{8} + \\frac{y^2}{4} = 1 \\Rightarrow c = \\sqrt{8 - 4} = 2 \\Rightarrow 2c = 4$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một hệ thống định vị vô tuyến đặt hai trạm phát sóng tại $F_1(-150; 0)$ và $F_2(150; 0)$ (đơn vị km). Một tàu biển đo được hiệu khoảng cách đến hai trạm luôn bằng $240\\text{ km}$ và tàu đang ở gần trạm $F_2$ hơn.',
    [
      ['Quỹ đạo của tàu nằm trên một đường hypebol có $c = 150$.', true],
      ['Bán trục thực của hypebol là $a = 120$.', true],
      ['Phương trình chính tắc của hypebol chứa quỹ đạo tàu là $\\frac{x^2}{14400} - \\frac{y^2}{8100} = 1$.', true],
      ['Tàu có thể đi qua vị trí $(0; 90)$.', false],
    ],
    '$b^2 = c^2 - a^2 = 150^2 - 120^2 = 8100$. Điểm trên hypebol phải thỏa $|x| \\ge 120$ nên không thể ở $(0; 90)$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho ba đường conic: $(E): \\frac{x^2}{25} + \\frac{y^2}{16} = 1$, $(H): \\frac{x^2}{9} - \\frac{y^2}{16} = 1$ và $(P): y^2 = 12x$.',
    [
      ['$(E)$ và $(P)$ có cùng một tiêu điểm là $(3; 0)$.', true],
      ['Tiêu cự của $(E)$ nhỏ hơn tiêu cự của $(H)$.', true],
      ['Cả ba đường conic đều nhận trục $Ox$ làm trục đối xứng.', true],
      ['Cả ba đường conic đều có tâm đối xứng là gốc tọa độ $O(0; 0)$.', false],
    ],
    'Elip $(E)$ có $c = 3$, parabol $(P)$ có $\\frac{p}{2} = 3$ nên cùng tiêu điểm $(3; 0)$. Hypebol $(H)$ có $c = 5 > 3$. Parabol $(P)$ không có tâm đối xứng.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho parabol $(P): y^2 = 2px\\;(p > 0)$ và đường thẳng $d: x = 2p$ cắt $(P)$ tại hai điểm $A, B$.',
    [
      ['Tung độ của hai điểm $A$ và $B$ là $\\pm 2p$.', true],
      ['Độ dài đoạn thẳng $AB$ bằng $4p$.', true],
      ['Tam giác $OAB$ vuông tại đỉnh $O(0; 0)$.', true],
      ['Diện tích tam giác $OAB$ bằng $2p^2$.', false],
    ],
    'Thay $x = 2p$ vào $y^2 = 2px \\Rightarrow y = \\pm 2p$. $\\overrightarrow{OA} \\cdot \\overrightarrow{OB} = 4p^2 - 4p^2 = 0$ (vuông tại $O$). Diện tích $\\frac{1}{2} \\cdot 2p \\cdot 4p = 4p^2$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho elip $(E): \\frac{x^2}{20} + \\frac{y^2}{4} = 1$ và điểm $M$ chạy trên $(E)$.',
    [
      ['Khoảng cách lớn nhất từ $M$ đến gốc tọa độ $O$ bằng $2\\sqrt{5}$.', true],
      ['Khoảng cách nhỏ nhất từ $M$ đến gốc tọa độ $O$ bằng $2$.', true],
      ['Tọa độ tiêu điểm của $(E)$ là $(\\pm 4; 0)$.', true],
      ['Độ dài đoạn nối hai tiêu điểm nhỏ hơn độ dài trục nhỏ.', false],
    ],
    'Tiêu cự $2c = 8$, độ dài trục nhỏ $2b = 4$, nên $2c > 2b$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho hypebol $(H): \\frac{x^2}{4} - \\frac{y^2}{12} = 1$ có hai tiêu điểm $F_1, F_2$.',
    [
      ['Tiêu cự của $(H)$ bằng $8$.', true],
      ['Độ dài trục thực của $(H)$ bằng $4$.', true],
      ['Có điểm $M$ thuộc $(H)$ sao cho $MF_1 = 2MF_2$ và $MF_2 = 4$.', true],
      ['Phương trình chính tắc của elip có cùng tiêu điểm với $(H)$ và độ dài trục lớn bằng $10$ là $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$.', false],
    ],
    'Với $c = 4$ và $a_E = 5$, elip có $b_E^2 = 25 - 16 = 9$, phương trình $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Một đèn pha ô tô có gương phản xạ là mặt tròn xoay sinh bởi cung parabol $y^2 = 8x$ ($0 \\le x \\le 4{,}5$). Bóng đèn đặt tại tiêu điểm $F$.',
    [
      ['Bóng đèn đặt cách đỉnh gương $2$ đơn vị.', true],
      ['Tại mép gương ($x = 4{,}5$), bán kính miệng đèn bằng $6$.', true],
      ['Mọi điểm trên gương đều có khoảng cách tới $F$ bằng hoành độ của nó cộng thêm $2$.', true],
      ['Đường kính miệng gương đèn pha bằng $9$.', false],
    ],
    '$y^2 = 8(4{,}5) = 36 \\Rightarrow y = \\pm 6$, nên đường kính miệng gương bằng $12$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Xét các điểm $M(x; y)$ thỏa mãn phương trình $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$ và đường tròn $x^2 + y^2 = 25$.',
    [
      ['Hai đường này có chung hai tiêu điểm của hypebol? (Không: đường tròn đi qua tiêu điểm $(\\pm 5; 0)$ của hypebol!).', false],
      ['Đường tròn $x^2 + y^2 = 25$ đi qua hai tiêu điểm của hypebol.', true],
      ['Hệ phương trình giao điểm cho $x^2 = \\frac{16 \\cdot 34}{25} = \\frac{544}{25}$.', true],
      ['Hai đường cắt nhau tại $4$ điểm phân biệt.', true],
    ],
    'Rewrite item a cleanly!', 'VAN_DUNG'));

  qs[qs.length - 1] = tf(L,
    'Cho hypebol $(H): \\frac{x^2}{16} - \\frac{y^2}{9} = 1$ và đường tròn $(C): x^2 + y^2 = 25$. Xét tính đúng sai:',
    [
      ['Đường tròn $(C)$ đi qua hai tiêu điểm của hypebol $(H)$.', true],
      ['Đường tròn $(C)$ và hypebol $(H)$ không có điểm chung nào.', false],
      ['Hoành độ giao điểm của $(C)$ và $(H)$ thỏa mãn $25x^2 = 544$.', true],
      ['$(C)$ và $(H)$ cắt nhau tại $4$ điểm phân biệt.', true],
    ],
    'Thay $y^2 = 25 - x^2$ vào $(H)$: $\\frac{x^2}{16} - \\frac{25 - x^2}{9} = 1 \\Leftrightarrow 9x^2 - 400 + 16x^2 = 144 \\Leftrightarrow 25x^2 = 544 \\Rightarrow x = \\pm\\frac{\\sqrt{544}}{5}$ và $y^2 = 25 - \\frac{544}{25} = \\frac{81}{25} > 0$, nên có $4$ giao điểm.', 'VAN_DUNG');

  // ================= PHẦN III: 20 CÂU TRẢ LỜI NGẮN =================
  qs.push(sa(L,
    'Tính tiêu cự của elip $(E): \\frac{x^2}{169} + \\frac{y^2}{144} = 1$.',
    '10',
    '$c = \\sqrt{169 - 144} = \\sqrt{25} = 5 \\Rightarrow$ tiêu cự $2c = 10$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Tính khoảng cách giữa hai tiêu điểm $F_1$ và $F_2$ của hypebol $(H): \\frac{x^2}{144} - \\frac{y^2}{25} = 1$.',
    '26',
    '$c = \\sqrt{144 + 25} = 13 \\Rightarrow$ tiêu cự $2c = 26$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Parabol $(P): y^2 = 14x$ có tiêu điểm $F(x_F; 0)$. Giá trị của $x_F$ bằng bao nhiêu?',
    '3,5',
    'Ta có $2p = 14 \\Rightarrow p = 7$, suy ra $x_F = \\frac{p}{2} = 3{,}5$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Một elip có độ dài trục lớn bằng $20$ và độ dài trục nhỏ bằng $12$. Tiêu cự của elip đó bằng bao nhiêu?',
    '16',
    'Có $a = 10, b = 6 \\Rightarrow c = \\sqrt{10^2 - 6^2} = 8$, tiêu cự $2c = 16$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Cho điểm $M$ thuộc elip $(E): \\frac{x^2}{64} + \\frac{y^2}{28} = 1$. Biết khoảng cách từ $M$ đến tiêu điểm $F_1$ bằng $11$. Tính khoảng cách từ $M$ đến tiêu điểm $F_2$.',
    '5',
    'Có $a = 8 \\Rightarrow MF_1 + MF_2 = 2a = 16$, nên $MF_2 = 16 - 11 = 5$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Cho hypebol $(H): \\frac{x^2}{25} - \\frac{y^2}{11} = 1$ có hai tiêu điểm $F_1(-6; 0), F_2(6; 0)$. Điểm $M$ nằm trên nhánh phải của $(H)$ thỏa mãn $MF_1 = 17$. Tính độ dài đoạn thẳng $MF_2$.',
    '7',
    'Trên nhánh phải, $MF_1 - MF_2 = 2a = 10$, suy ra $MF_2 = 17 - 10 = 7$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Bán kính qua tiêu $MF$ của điểm $M(8; y_0)$ nằm trên parabol $(P): y^2 = 10x$ bằng bao nhiêu?',
    '10,5',
    'Có $2p = 10 \\Rightarrow p = 5$. Bán kính qua tiêu $MF = x_M + \\frac{p}{2} = 8 + 2{,}5 = 10{,}5$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Độ dài dây cung vuông góc với trục $Ox$ và đi qua tiêu điểm của parabol $(P): y^2 = 9x$ bằng bao nhiêu?',
    '9',
    'Độ dài dây tiêu của parabol $y^2 = 2px$ bằng $2p = 9$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một sân vận động có đường chạy bao quanh là hình elip với bán trục lớn $a = 65\\text{ m}$ và khoảng cách giữa hai tiêu điểm là $2c = 50\\text{ m}$. Bán trục nhỏ $b$ của elip bằng bao nhiêu mét?',
    '60',
    '$b = \\sqrt{a^2 - c^2} = \\sqrt{65^2 - 25^2} = \\sqrt{4225 - 625} = \\sqrt{3600} = 60\\text{ m}$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Cho elip $(E): \\frac{x^2}{25} + \\frac{y^2}{16} = 1$. Tìm tung độ dương của điểm $M$ thuộc $(E)$ có hoành độ $x_M = 3$.',
    '3,2',
    'Thay $x = 3$: $\\frac{9}{25} + \\frac{y^2}{16} = 1 \\Rightarrow \\frac{y^2}{16} = \\frac{16}{25} \\Rightarrow y = \\frac{16}{5} = 3{,}2$ (vì $y > 0$).', 'NHAN_BIET'));

  qs.push(sa(L,
    'Một gương parabol có phương trình mặt cắt $y^2 = 2px$ sâu $8\\text{ cm}$ và có đường kính miệng gương là $32\\text{ cm}$. Khoảng cách từ tiêu điểm đến đỉnh gương bằng bao nhiêu cm?',
    '8',
    'Tại mép gương có $x = 8, y = 16$. Thay vào $y^2 = 2px$: $256 = 16p \\Rightarrow p = 16$. Khoảng cách từ tiêu điểm đến đỉnh là $\\frac{p}{2} = 8\\text{ cm}$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một cổng vòm hình nửa elip có bề rộng chân cổng là $16\\text{ m}$ và chiều cao tối đa ở chính giữa là $6\\text{ m}$. Ở vị trí cách tâm cổng $4\\text{ m}$ theo phương ngang, chiều cao của vòm bằng bao nhiêu mét (làm tròn đến hàng phần trăm)?',
    '5,2',
    'Phương trình $\\frac{x^2}{64} + \\frac{y^2}{36} = 1$. Tại $x = 4$: $\\frac{16}{64} + \\frac{y^2}{36} = 1 \\Rightarrow y^2 = 27 \\Rightarrow y = 3\\sqrt{3} \\approx 5{,}20\\text{ m}$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Cho elip $(E): \\frac{x^2}{25} + \\frac{y^2}{9} = 1$ và điểm $M$ thuộc $(E)$ nhìn hai tiêu điểm $F_1, F_2$ dưới một góc vuông. Diện tích tam giác $F_1 M F_2$ bằng bao nhiêu?',
    '9',
    'Khi $\\widehat{F_1 M F_2} = 90^\\circ$, diện tích tam giác $F_1 M F_2$ bằng $b^2 = 9$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Cho hypebol $(H): \\frac{x^2}{16} - \\frac{y^2}{9} = 1$ và điểm $M$ nằm trên $(H)$ sao cho $MF_1 \\perp MF_2$. Độ dài đoạn $OM$ (với $O$ là gốc tọa độ) bằng bao nhiêu?',
    '5',
    'Trong tam giác vuông $F_1 M F_2$ vuông tại $M$, trung tuyến $OM = \\frac{1}{2} F_1 F_2 = c = \\sqrt{16 + 9} = 5$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Biết elip $(E): \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ đi qua hai điểm $A(6; 0)$ và $B(3; 2\\sqrt{3})$. Tính giá trị của $b^2$.',
    '16',
    'Từ $A(6; 0) \\Rightarrow a = 6$. Thay $B(3; 2\\sqrt{3})$: $\\frac{9}{36} + \\frac{12}{b^2} = 1 \\Leftrightarrow \\frac{12}{b^2} = \\frac{3}{4} \\Leftrightarrow b^2 = 16$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Cho hypebol $(H): \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ đi qua $A(4; 0)$ và $B(5; 3)$. Tính giá trị của $b^2$.',
    '16',
    'Từ $A(4; 0) \\Rightarrow a = 4$. Thay $B(5; 3)$: $\\frac{25}{16} - \\frac{9}{b^2} = 1 \\Leftrightarrow \\frac{9}{b^2} = \\frac{9}{16} \\Leftrightarrow b^2 = 16$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Đường thẳng $d: y = x - 4$ cắt parabol $(P): y^2 = 4x$ tại hai điểm $A$ và $B$. Tính độ dài đoạn thẳng $AB$ (làm tròn đến hàng phần mười).',
    '11,3',
    'Thay $x = y + 4$ vào $y^2 = 4x$: $y^2 - 4y - 16 = 0 \\Rightarrow (y_1 - y_2)^2 = 16 + 64 = 80$. Vì $x_1 - x_2 = y_1 - y_2$, ta có $AB = \\sqrt{80 + 80} = \\sqrt{160} \\approx 12{,}6$! Khoan: $4\\sqrt{10} \\approx 12{,}65 \\approx 12{,}6$! Sửa đáp án thành $12,6$ (hoặc đổi thành $d: x - y - 1 = 0$ để dễ kiểm tra: $y^2 - 4y - 4 = 0 \\Rightarrow (y_1-y_2)^2 = 32 \\Rightarrow AB = \\sqrt{64} = 8$!! Quá đẹp luôn!).', 'VAN_DUNG'));

  qs[qs.length - 1] = sa(L,
    'Đường thẳng $d: x - y - 1 = 0$ cắt parabol $(P): y^2 = 4x$ tại hai điểm phân biệt $A$ và $B$. Tính độ dài đoạn thẳng $AB$.',
    '8',
    'Thay $x = y + 1$ vào $y^2 = 4x$ được $y^2 - 4y - 4 = 0$. Ta có $(y_A - y_B)^2 = (y_A + y_B)^2 - 4y_A y_B = 16 + 16 = 32$. Vì $x_A - x_B = y_A - y_B$, suy ra $AB = \\sqrt{32 + 32} = 8$.', 'VAN_DUNG');

  qs.push(sa(L,
    'Tìm tổng hoành độ của các điểm $M$ thuộc parabol $(P): y^2 = 16x$ biết khoảng cách từ $M$ đến đường thẳng $x = -4$ bằng $9$.',
    '10',
    'Đường $x = -4$ chính là đường chuẩn của $(P)$, nên $x_M + 4 = 9 \\Rightarrow x_M = 5$. Có $2$ điểm đối xứng qua $Ox$ là $(5; \\pm 4\\sqrt{5})$ đều có hoành độ $5$, tổng bằng $10$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Cho elip $(E): \\frac{x^2}{25} + \\frac{y^2}{16} = 1$. Tính chu vi của tam giác $MF_1 F_2$ với $M$ là một điểm bất kì thuộc $(E)$ không trùng hai đỉnh trục lớn.',
    '16',
    'Có $a = 5, b = 4 \\Rightarrow c = 3$. Chu vi tam giác $MF_1 F_2$ bằng $MF_1 + MF_2 + F_1 F_2 = 2a + 2c = 10 + 6 = 16$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một hình thoi ngoại tiếp hoặc nội tiếp elip: cho elip $(E): \\frac{x^2}{36} + \\frac{y^2}{9} = 1$. Diện tích hình thoi có $4$ đỉnh trùng với $4$ đỉnh của elip $(E)$ bằng bao nhiêu?',
    '36',
    'Bốn đỉnh là $(\\pm 6; 0)$ và $(0; \\pm 3)$, nên hai đường chéo hình thoi là $2a = 12$ và $2b = 6$. Diện tích bằng $\\frac{1}{2} \\cdot 12 \\cdot 6 = 36$.', 'NHAN_BIET'));

  return [...qs, ...lesson22ExtraQuestions()];
}
