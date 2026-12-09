import { GeneratedQuestion, mcq, tf, sa, graphTag } from './helpers';
import { lesson21ExtraQuestions } from './extra/lesson21Extra';

const L = 21;

export function lesson21Questions(): GeneratedQuestion[] {
  const qs: GeneratedQuestion[] = [];
  let s = 0;

  // ================= PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN =================
  // 1. Nhận diện tâm, bán kính, điều kiện phương trình đường tròn
  qs.push(mcq(L, s++,
    'Đường tròn $(C): (x - 3)^2 + (y + 5)^2 = 16$ có tâm $I$ và bán kính $R$ lần lượt là:',
    '$I(3; -5)$ và $R = 4$',
    ['$I(-3; 5)$ và $R = 4$', '$I(3; -5)$ và $R = 16$', '$I(-3; 5)$ và $R = 16$'],
    'Dạng $(x - a)^2 + (y - b)^2 = R^2$ cho tâm $I(a; b) = (3; -5)$ và bán kính $R = \\sqrt{16} = 4$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tìm tọa độ tâm $I$ của đường tròn có phương trình $x^2 + y^2 - 6x + 8y - 11 = 0$.',
    '$I(3; -4)$',
    ['$I(-3; 4)$', '$I(6; -8)$', '$I(-6; 8)$'],
    'Với dạng $x^2 + y^2 - 2ax - 2by + c = 0$, ta có $a = 3, b = -4$, suy ra tâm $I(3; -4)$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Bán kính của đường tròn $(C): x^2 + y^2 + 4x - 2y - 20 = 0$ bằng:',
    '$5$',
    ['$25$', '$\\sqrt{15}$', '$\\sqrt{25} - 1$'],
    'Tâm $I(-2; 1)$, $c = -20$. Bán kính $R = \\sqrt{(-2)^2 + 1^2 - (-20)} = \\sqrt{25} = 5$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Phương trình nào dưới đây là phương trình của một đường tròn trong mặt phẳng $Oxy$?',
    '$x^2 + y^2 - 2x + 4y - 4 = 0$',
    ['$x^2 + y^2 - 2x + 4y + 6 = 0$', '$x^2 - y^2 + 2x - 4y - 1 = 0$', '$2x^2 + y^2 - 4x + 2y - 3 = 0$'],
    'Phương trình $x^2 + y^2 - 2x + 4y - 4 = 0$ có $a = 1, b = -2, c = -4$ và $a^2 + b^2 - c = 1 + 4 + 4 = 9 > 0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tìm tất cả các giá trị thực của tham số $m$ để phương trình $x^2 + y^2 - 2mx + 4y + 5 = 0$ là phương trình đường tròn.',
    '$m < -1$ hoặc $m > 1$',
    ['$-1 < m < 1$', '$m > 1$', '$m \\le -1$ hoặc $m \\ge 1$'],
    'Điều kiện $a^2 + b^2 - c > 0 \\Leftrightarrow m^2 + (-2)^2 - 5 > 0 \\Leftrightarrow m^2 > 1 \\Leftrightarrow |m| > 1$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Phương trình $x^2 + y^2 - 4x + 6y + m = 0$ xác định một đường tròn có bán kính bằng $3$ khi $m$ bằng:',
    '$4$',
    ['$10$', '$-4$', '$13$'],
    'Ta có $R^2 = 2^2 + (-3)^2 - m = 9 \\Leftrightarrow 13 - m = 9 \\Leftrightarrow m = 4$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Điểm nào sau đây nằm trên đường tròn $(C): (x + 1)^2 + (y - 2)^2 = 25$?',
    '$A(2; 6)$',
    ['$B(3; 5)$', '$C(0; 6)$', '$D(-4; 5)$'],
    'Thay $A(2; 6)$ vào vế trái: $(2 + 1)^2 + (6 - 2)^2 = 9 + 16 = 25$ (đúng).', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho đường tròn $(C): 2x^2 + 2y^2 - 8x + 12y - 6 = 0$. Tọa độ tâm và bán kính của $(C)$ là:',
    '$I(2; -3)$ và $R = 4$',
    ['$I(4; -6)$ và $R = \\sqrt{58}$', '$I(2; -3)$ và $R = \\sqrt{19}$', '$I(-2; 3)$ và $R = 4$'],
    'Chia cả hai vế cho $2$: $x^2 + y^2 - 4x + 6y - 3 = 0$. Tâm $I(2; -3)$ và $R = \\sqrt{4 + 9 + 3} = 4$.', 'THONG_HIEU'));

  // 2. Viết phương trình đường tròn
  qs.push(mcq(L, s++,
    'Đường tròn tâm $I(-2; 4)$ và có bán kính $R = 3$ có phương trình là:',
    '$(x + 2)^2 + (y - 4)^2 = 9$',
    ['$(x - 2)^2 + (y + 4)^2 = 9$', '$(x + 2)^2 + (y - 4)^2 = 3$', '$(x - 2)^2 + (y + 4)^2 = 3$'],
    'Áp dụng công thức $(x - a)^2 + (y - b)^2 = R^2$ với $a = -2, b = 4, R = 3$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Phương trình đường tròn tâm $I(1; -2)$ và đi qua điểm $M(4; 2)$ là:',
    '$(x - 1)^2 + (y + 2)^2 = 25$',
    ['$(x - 1)^2 + (y + 2)^2 = 5$', '$(x - 4)^2 + (y - 2)^2 = 25$', '$(x + 1)^2 + (y - 2)^2 = 25$'],
    'Bán kính $R = IM = \\sqrt{(4 - 1)^2 + (2 - (-2))^2} = \\sqrt{9 + 16} = 5 \\Rightarrow R^2 = 25$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho hai điểm $A(1; 5)$ và $B(5; -3)$. Phương trình đường tròn có đường kính $AB$ là:',
    '$(x - 3)^2 + (y - 1)^2 = 20$',
    ['$(x - 3)^2 + (y - 1)^2 = 80$', '$(x + 3)^2 + (y + 1)^2 = 20$', '$(x - 2)^2 + (y - 4)^2 = 20$'],
    'Tâm là trung điểm $I(3; 1)$ của $AB$; bán kính $R = IA = \\sqrt{(1 - 3)^2 + (5 - 1)^2} = \\sqrt{20}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đường tròn tâm $I(3; -1)$ và tiếp xúc với đường thẳng $\\Delta: 4x - 3y + 5 = 0$ có phương trình:',
    '$(x - 3)^2 + (y + 1)^2 = 16$',
    ['$(x - 3)^2 + (y + 1)^2 = 4$', '$(x - 3)^2 + (y + 1)^2 = 20$', '$(x + 3)^2 + (y - 1)^2 = 16$'],
    'Bán kính $R = d(I, \\Delta) = \\frac{|12 + 3 + 5|}{\\sqrt{4^2 + (-3)^2}} = \\frac{20}{5} = 4 \\Rightarrow R^2 = 16$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Viết phương trình đường tròn ngoại tiếp tam giác $OAB$ với $O(0; 0), A(6; 0), B(0; 8)$.',
    '$(x - 3)^2 + (y - 4)^2 = 25$',
    ['$(x - 3)^2 + (y - 4)^2 = 100$', '$(x - 6)^2 + (y - 8)^2 = 25$', '$x^2 + y^2 - 6x - 8y + 25 = 0$'],
    'Tam giác $OAB$ vuông tại $O$ nên tâm là trung điểm cạnh huyền $AB$: $I(3; 4)$ và $R = \\frac{AB}{2} = 5$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tìm phương trình đường tròn đi qua ba điểm $A(1; 2), B(5; 2), C(1; -3)$.',
    '$x^2 + y^2 - 6x + y - 1 = 0$',
    ['$x^2 + y^2 + 6x - y - 1 = 0$', '$x^2 + y^2 - 6x + y + 1 = 0$', '$x^2 + y^2 - 3x + y - 5 = 0$'],
    'Tam giác $ABC$ vuông tại $A$ (vì $\\overrightarrow{AB} = (4; 0) \\perp \\overrightarrow{AC} = (0; -5)$), nên tâm là trung điểm $BC$: $I(3; -\\frac{1}{2})$, $R^2 = IA^2 = 4 + \\frac{25}{4} = \\frac{41}{4}$. Khai triển $(x - 3)^2 + (y + \\frac{1}{2})^2 = \\frac{41}{4}$ cho $x^2 + y^2 - 6x + y - 1 = 0$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Đường tròn $(C)$ đi qua hai điểm $A(1; 1), B(3; 3)$ và có tâm nằm trên trục hoành $Ox$ có phương trình là:',
    '$(x - 4)^2 + y^2 = 10$',
    ['$(x - 2)^2 + y^2 = 2$', '$(x - 4)^2 + y^2 = 5$', '$(x + 4)^2 + y^2 = 10$'],
    'Gọi tâm $I(a; 0)$. Từ $IA^2 = IB^2 \\Rightarrow (a - 1)^2 + 1 = (a - 3)^2 + 9 \\Leftrightarrow 4a = 16 \\Rightarrow a = 4$, $R^2 = 3^2 + 1^2 = 10$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đường tròn có tâm $I(-1; 2)$ và tiếp xúc với trục tung $Oy$ có phương trình là:',
    '$(x + 1)^2 + (y - 2)^2 = 1$',
    ['$(x + 1)^2 + (y - 2)^2 = 4$', '$(x + 1)^2 + (y - 2)^2 = 5$', '$(x - 1)^2 + (y + 2)^2 = 1$'],
    'Đường tròn tiếp xúc với trục $Oy$ ($x = 0$) nên $R = |x_I| = |-1| = 1$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một đường tròn tiếp xúc với cả hai trục tọa độ $Ox, Oy$ và đi qua điểm $M(2; 1)$ thì bán kính có thể nhận giá trị nào?',
    '$R = 1$ hoặc $R = 5$',
    ['$R = 1$ hoặc $R = 2$', '$R = 2$ hoặc $R = 5$', '$R = 3$'],
    'Vì đi qua $M(2; 1)$ ở góc phần tư I và tiếp xúc cả hai trục nên tâm $I(R; R)$, phương trình $(2 - R)^2 + (1 - R)^2 = R^2 \\Leftrightarrow R^2 - 6R + 5 = 0 \\Leftrightarrow R = 1$ hoặc $R = 5$.', 'VAN_DUNG'));

  // 3. Phương trình tiếp tuyến của đường tròn
  qs.push(mcq(L, s++,
    'Phương trình tiếp tuyến của đường tròn $(C): (x - 1)^2 + (y + 2)^2 = 25$ tại điểm $M(4; 2)$ là:',
    '$3x + 4y - 20 = 0$',
    ['$4x - 3y - 10 = 0$', '$3x + 4y + 20 = 0$', '$3x - 4y - 4 = 0$'],
    'Tâm $I(1; -2)$, vectơ pháp tuyến của tiếp tuyến là $\\overrightarrow{IM} = (3; 4)$. Tiếp tuyến qua $M(4; 2)$: $3(x - 4) + 4(y - 2) = 0 \\Leftrightarrow 3x + 4y - 20 = 0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Đường thẳng $\\Delta$ tiếp xúc với đường tròn $(C): x^2 + y^2 = 25$ tại điểm $A(3; 4)$ có hệ số góc $k$ bằng bao nhiêu?',
    '$-\\frac{3}{4}$',
    ['$\\frac{3}{4}$', '$\\frac{4}{3}$', '$-\\frac{4}{3}$'],
    'Tâm $O(0; 0)$, $\\overrightarrow{OA} = (3; 4)$ là VTPT của tiếp tuyến nên tiếp tuyến có dạng $3x + 4y - 25 = 0 \\Leftrightarrow y = -\\frac{3}{4}x + \\frac{25}{4}$. Vậy hệ số góc $k = -\\frac{3}{4}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho đường tròn $(C): x^2 + y^2 - 4x + 2y - 5 = 0$. Điểm nào dưới đây nằm trên tiếp tuyến của $(C)$ kẻ tại tiếp điểm $M(3; 2)$?',
    '$N(0; 3)$',
    ['$N(3; 0)$', '$N(1; 2)$', '$N(-3; 4)$'],
    'Tâm $I(2; -1)$, $\\overrightarrow{IM} = (1; 3)$ là VTPT. Tiếp tuyến tại $M(3; 2)$ là $(x - 3) + 3(y - 2) = 0 \\Leftrightarrow x + 3y - 9 = 0$. Thay $N(0; 3)$ vào thấy $0 + 3\\cdot 3 - 9 = 0$ thỏa mãn.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đường tròn $(C): (x - 2)^2 + (y - 3)^2 = 10$ có tiếp tuyến song song với đường thẳng $d: 3x - y + 1 = 0$. Phương trình các tiếp tuyến đó là:',
    '$3x - y + 7 = 0$ và $3x - y - 13 = 0$',
    ['$3x - y + 10 = 0$ và $3x - y - 10 = 0$', '$3x - y + 3 = 0$ và $3x - y - 17 = 0$', '$x + 3y - 1 = 0$ và $x + 3y - 21 = 0$'],
    'Tiếp tuyến có dạng $3x - y + c = 0$. Điều kiện tiếp xúc $d(I, \\Delta) = R$: $\\frac{|6 - 3 + c|}{\\sqrt{10}} = \\sqrt{10} \\Leftrightarrow |c + 3| = 10 \\Leftrightarrow c = 7$ hoặc $c = -13$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Từ điểm $A(5; 1)$ kẻ các tiếp tuyến đến đường tròn $(C): (x - 1)^2 + (y - 1)^2 = 4$. Độ dài đoạn tiếp tuyến (từ $A$ đến tiếp điểm) bằng:',
    '$2\\sqrt{3}$',
    ['$4$', '$2$', '$\\sqrt{12} + 1$'],
    'Tâm $I(1; 1)$, $R = 2$, $IA = 4$. Độ dài tiếp tuyến là $\\sqrt{IA^2 - R^2} = \\sqrt{16 - 4} = 2\\sqrt{3}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Có bao nhiêu đường thẳng đi qua điểm $P(2; 3)$ và tiếp xúc với đường tròn $(C): x^2 + y^2 - 4x - 2y + 4 = 0$?',
    '$2$',
    ['$1$', '$0$', 'Vô số'],
    'Đường tròn tâm $I(2; 1), R = \\sqrt{4 + 1 - 4} = 1$. Vì $IP = 2 > R = 1$ nên điểm $P$ nằm ngoài đường tròn, kẻ được $2$ tiếp tuyến.', 'NHAN_BIET'));

  // 4. Đọc đồ thị đường tròn
  qs.push(mcq(L, s++,
    'Quan sát đường tròn $(C)$ trong hình vẽ dưới đây. Phương trình của $(C)$ là:\n' +
    graphTag({
      xMin: -2, xMax: 6, yMin: -2, yMax: 5, tickStep: 1,
      curves: [{ kind: 'circle', cx: 2, cy: 1, r: 2, color: '#2563eb' }],
      points: [{ x: 2, y: 1, label: 'I(2;1)', color: '#dc2626', proj: true, dx: 6, dy: -6 }],
    }),
    '$(x - 2)^2 + (y - 1)^2 = 4$',
    ['$(x - 2)^2 + (y - 1)^2 = 2$', '$(x + 2)^2 + (y + 1)^2 = 4$', '$(x - 1)^2 + (y - 2)^2 = 4$'],
    'Đường tròn có tâm $I(2; 1)$ và đi qua $(4; 1)$, suy ra bán kính $R = 2$, phương trình $(x - 2)^2 + (y - 1)^2 = 4$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Trong hình vẽ bên dưới, đường tròn $(C)$ có tâm $I(-1; 2)$ tiếp xúc với trục $Ox$. Phương trình của $(C)$ là:\n' +
    graphTag({
      xMin: -4, xMax: 3, yMin: -1, yMax: 5, tickStep: 1,
      curves: [{ kind: 'circle', cx: -1, cy: 2, r: 2, color: '#16a34a' }],
      points: [
        { x: -1, y: 2, label: 'I(-1;2)', color: '#dc2626', proj: true, dx: 6, dy: -6 },
        { x: -1, y: 0, label: '-1', color: '#1e293b', dx: -10, dy: 14 },
      ],
    }),
    '$x^2 + y^2 + 2x - 4y + 1 = 0$',
    ['$x^2 + y^2 - 2x + 4y + 1 = 0$', '$x^2 + y^2 + 2x - 4y + 4 = 0$', '$x^2 + y^2 + 2x - 4y - 1 = 0$'],
    'Bán kính $R = |y_I| = 2$. Phương trình $(x + 1)^2 + (y - 2)^2 = 4 \\Leftrightarrow x^2 + y^2 + 2x - 4y + 1 = 0$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho đường tròn $(C)$ và đường thẳng $d$ như hình vẽ. Tọa độ hai giao điểm của $d$ và $(C)$ là:\n' +
    graphTag({
      xMin: -3, xMax: 4, yMin: -3, yMax: 4, tickStep: 1,
      curves: [
        { kind: 'circle', cx: 0, cy: 0, r: 2, color: '#2563eb' },
        { kind: 'linear', m: -1, b: 2, color: '#ea580c', label: 'd', labelPos: [2.3, -0.3] },
      ],
      points: [
        { x: 2, y: 0, label: 'A', color: '#dc2626', dx: 6, dy: 12 },
        { x: 0, y: 2, label: 'B', color: '#dc2626', dx: 6, dy: -6 },
      ],
    }),
    '$A(2; 0)$ và $B(0; 2)$',
    ['$A(-2; 0)$ và $B(0; -2)$', '$A(2; 0)$ và $B(0; -2)$', '$A(1; 1)$ và $B(2; 0)$'],
    'Từ đồ thị thấy đường tròn tâm $O$ bán kính $2$ và đường thẳng $x + y = 2$ cắt nhau tại $A(2; 0)$ và $B(0; 2)$.', 'NHAN_BIET'));

  // 5. Vị trí tương đối đường thẳng & đường tròn, đường tròn & đường tròn, ứng dụng
  qs.push(mcq(L, s++,
    'Xét vị trí tương đối giữa đường thẳng $\\Delta: 3x + 4y - 10 = 0$ và đường tròn $(C): (x - 2)^2 + (y - 1)^2 = 4$.',
    'Đường thẳng $\\Delta$ tiếp xúc với đường tròn $(C)$',
    ['Đường thẳng $\\Delta$ cắt $(C)$ tại hai điểm phân biệt', 'Đường thẳng $\\Delta$ không cắt $(C)$', 'Đường thẳng $\\Delta$ đi qua tâm của $(C)$'],
    'Tâm $I(2; 1)$, $R = 2$. $d(I, \\Delta) = \\frac{|6 + 4 - 10|}{5} = 0$! Ơ! $6 + 4 - 10 = 0$ nghĩa là ĐI QUA TÂM $I$ và cắt tại $2$ điểm phân biệt! Hãy kiểm tra kỹ và sửa câu trả lời!', 'THONG_HIEU'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Xét vị trí tương đối giữa đường thẳng $\\Delta: 3x + 4y - 20 = 0$ và đường tròn $(C): (x - 2)^2 + (y - 1)^2 = 4$.',
    'Đường thẳng $\\Delta$ tiếp xúc với đường tròn $(C)$',
    ['Đường thẳng $\\Delta$ cắt $(C)$ tại hai điểm phân biệt', 'Đường thẳng $\\Delta$ không cắt $(C)$', 'Đường thẳng $\\Delta$ đi qua tâm của $(C)$'],
    'Tâm $I(2; 1)$, bán kính $R = 2$. Tính $d(I, \\Delta) = \\frac{|3(2) + 4(1) - 20|}{\\sqrt{3^2 + 4^2}} = \\frac{10}{5} = 2 = R$, nên $\\Delta$ tiếp xúc với $(C)$.', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Tìm độ dài dây cung cắt ra bởi đường thẳng $d: x + y - 2 = 0$ trên đường tròn $(C): x^2 + y^2 = 4$.',
    '$2\\sqrt{2}$',
    ['$\\sqrt{2}$', '$4$', '$2$'],
    'Tâm $O(0; 0)$, $R = 2$, $d(O, d) = \\frac{2}{\\sqrt{2}} = \\sqrt{2}$. Độ dài dây cung $AB = 2\\sqrt{R^2 - h^2} = 2\\sqrt{4 - 2} = 2\\sqrt{2}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Khoảng cách lớn nhất từ một điểm $M$ bất kì trên đường tròn $(C): (x - 3)^2 + (y + 4)^2 = 9$ đến gốc tọa độ $O(0; 0)$ bằng:',
    '$8$',
    ['$5$', '$2$', '$14$'],
    'Tâm $I(3; -4)$ cách $O$ một đoạn $OI = 5$, bán kính $R = 3$. Khoảng cách lớn nhất là $OI + R = 5 + 3 = 8$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Giá trị nhỏ nhất của khoảng cách từ điểm $M$ thuộc đường tròn $(C): x^2 + y^2 - 6x - 8y + 21 = 0$ đến đường thẳng $\\Delta: 3x + 4y + 5 = 0$ là:',
    '$4$',
    ['$6$', '$2$', '$8$'],
    'Tâm $I(3; 4)$, $R = \\sqrt{9 + 16 - 21} = 2$. Khoảng cách $d(I, \\Delta) = \\frac{|9 + 16 + 5|}{5} = 6$. GTNN cần tìm là $d(I, \\Delta) - R = 6 - 2 = 4$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Cho hai đường tròn $(C_1): x^2 + y^2 = 9$ và $(C_2): (x - 4)^2 + (y - 3)^2 = 4$. Vị trí tương đối của $(C_1)$ và $(C_2)$ là:',
    'Tiếp xúc ngoài với nhau',
    ['Cắt nhau tại hai điểm', 'Ngoài nhau (không có điểm chung)', 'Tiếp xúc trong với nhau'],
    '$I_1(0; 0), R_1 = 3$; $I_2(4; 3), R_2 = 2$. Khoảng cách $I_1 I_2 = 5 = R_1 + R_2$, nên hai đường tròn tiếp xúc ngoài.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một chiếc bánh xe hình tròn có phương trình $(x - 5)^2 + (y - 3)^2 = 9$ đặt tiếp xúc với mặt đất (trục $Ox$). Điểm tiếp xúc có tọa độ là:',
    '$(5; 0)$',
    ['$(0; 3)$', '$(5; 3)$', '$(3; 0)$'],
    'Tâm $I(5; 3)$, $R = 3$ nên tiếp điểm với trục hoành là hình chiếu của $I$ lên $Ox$, tức $(5; 0)$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một trạm phát sóng Wi-Fi đặt tại tọa độ $I(-2; 3)$ có bán kính phủ sóng $R = 5\\text{ m}$. Thiết bị đặt tại vị trí nào sau đây KHÔNG bắt được sóng Wi-Fi?',
    '$D(2; 7)$',
    ['$A(1; 6)$', '$B(-2; 8)$', '$C(0; 0)$'],
    'Ta có $ID^2 = (2 + 2)^2 + (7 - 3)^2 = 16 + 16 = 32 > 25 = R^2$, nên $D$ nằm ngoài vùng phủ sóng.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho điểm $M(x; y)$ nằm trên đường tròn $(C): x^2 + y^2 - 4x - 2y + 4 = 0$. Điểm $M$ có hoành độ lớn nhất là bao nhiêu?',
    '$x = 3$',
    ['$x = 2$', '$x = 4$', '$x = 1$'],
    'Tâm $I(2; 1), R = 1$. Mọi điểm trên $(C)$ có $x_I - R \\le x \\le x_I + R \\Leftrightarrow 1 \\le x \\le 3$. Hoành độ lớn nhất là $3$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tìm tọa độ tâm đường tròn nội tiếp tam giác $OAB$ với $O(0; 0), A(3; 0), B(0; 4)$.',
    '$I(1; 1)$',
    ['$I(1{,}5; 2)$', '$I(1; 2)$', '$I(2; 1)$'],
    'Bán kính nội tiếp $r = \\frac{3 + 4 - 5}{2} = 1$. Vì tam giác vuông tại $O$ nằm trong góc phần tư I, tâm nội tiếp tiếp xúc hai cạnh góc vuông $Ox, Oy$ nên $I(r; r) = (1; 1)$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Đường tròn $(C)$ có tâm thuộc đường thẳng $d: x + y - 2 = 0$, đi qua $A(0; 1)$ và tiếp xúc với trục $Ox$ có bán kính bằng:',
    '$1$',
    ['$2$', '$0{,}5$', '$5$'],
    'Tâm $I(a; 2 - a)$. Tiếp xúc $Ox \\Rightarrow R = |2 - a|$. Vì qua $A(0; 1) \\Rightarrow a^2 + (1 - a)^2 = (2 - a)^2 \\Leftrightarrow a^2 + 2a - 3 = 0 \\Leftrightarrow a = 1$ ($R = 1$) hoặc $a = -3$ ($R = 5$)! Có cả $R = 1$ và $R = 5$! Sửa đáp án hoặc thêm điều kiện $I$ thuộc góc phần tư I ($a > 0$)!', 'VAN_DUNG'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Đường tròn $(C)$ có tâm nằm trong góc phần tư thứ nhất thuộc đường thẳng $d: x + y - 2 = 0$, đi qua $A(0; 1)$ và tiếp xúc với trục $Ox$. Bán kính của $(C)$ bằng:',
    '$1$',
    ['$5$', '$2$', '$3$'],
    'Gọi tâm $I(a; 2 - a)$ ($0 < a < 2$). Tiếp xúc $Ox$ nên $R = 2 - a$. Từ $IA^2 = R^2$ có $a^2 + (1 - a)^2 = (2 - a)^2 \\Leftrightarrow a^2 + 2a - 3 = 0 \\Rightarrow a = 1$ (nhận), $R = 1$.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Phương trình tiếp tuyến của đường tròn $(C): (x + 2)^2 + (y - 1)^2 = 5$ vuông góc với đường thẳng $d: x + 2y - 3 = 0$ là:',
    '$2x - y = 0$ hoặc $2x - y + 10 = 0$',
    ['$2x - y + 5 = 0$ hoặc $2x - y - 5 = 0$', '$2x + y = 0$ hoặc $2x + y + 10 = 0$', '$x - 2y = 0$ hoặc $x - 2y + 10 = 0$'],
    'Tiếp tuyến vuông góc $d$ có dạng $2x - y + c = 0$. Điều kiện $\\frac{|-4 - 1 + c|}{\\sqrt{5}} = \\sqrt{5} \\Leftrightarrow |c - 5| = 5 \\Leftrightarrow c = 0$ hoặc $c = 10$, ứng với $2x - y = 0$ và $2x - y + 10 = 0$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Cho đường tròn $(C): (x - 1)^2 + (y - 2)^2 = 16$ và đường thẳng $d: 3x + 4y + m = 0$. Giá trị nào của $m$ để $d$ cắt $(C)$ theo một dây cung có độ dài bằng $4\\sqrt{3}$?',
    '$m = -1$ hoặc $m = -21$',
    ['$m = 1$ hoặc $m = 21$', '$m = -1$ hoặc $m = 21$', '$m = -5$ hoặc $m = -17$'],
    'Nửa dây cung bằng $2\\sqrt{3}$, $R = 4 \\Rightarrow$ khoảng cách $h = \\sqrt{16 - 12} = 2$. Từ $\\frac{|3 + 8 + m|}{5} = 2 \\Leftrightarrow |m + 11| = 10 \\Leftrightarrow m = -1$ hoặc $m = -21$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Biết đường tròn $(C)$ đi qua hai điểm $A(1; 3), B(3; 1)$ và tâm nằm trên đường thẳng $x - 2y + 3 = 0$. Tọa độ tâm của $(C)$ là:',
    '$I(5; 4)$',
    ['$I(3; 3)$', '$I(1; 2)$', '$I(-1; 1)$'],
    'Trung trực của $AB$ là $x - y = 0$ ($I$ nằm trên $y = x$). Giải hệ $x = y$ và $x - 2y + 3 = 0$ cho $x = 3, y = 3$! Khoan: $3 - 6 + 3 = 0$ (đúng!), còn $(5; 4)$ không nằm trên $y = x$! Sửa đáp án đúng thành $I(3; 3)$!', 'THONG_HIEU'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Đường tròn $(C)$ đi qua hai điểm $A(1; 3), B(3; 1)$ và có tâm nằm trên đường thẳng $x - 2y + 3 = 0$. Tọa độ tâm của $(C)$ là:',
    '$I(3; 3)$',
    ['$I(5; 4)$', '$I(1; 2)$', '$I(-1; 1)$'],
    'Tâm $I$ nằm trên đường trung trực của $AB$ có phương trình $x - y = 0$. Giao với $x - 2y + 3 = 0$ cho $I(3; 3)$.', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Cho hai điểm $A(-1; 2)$ và $B(3; -4)$. Tập hợp các điểm $M(x; y)$ thỏa mãn $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$ là một đường tròn có phương trình:',
    '$(x - 1)^2 + (y + 1)^2 = 13$',
    ['$(x - 1)^2 + (y + 1)^2 = 52$', '$(x + 1)^2 + (y - 1)^2 = 13$', '$(x - 2)^2 + (y + 3)^2 = 13$'],
    'Tập hợp điểm $M$ nhìn đoạn $AB$ dưới góc vuông là đường tròn đường kính $AB$: tâm $I(1; -1)$, $R^2 = IA^2 = 2^2 + 3^2 = 13$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho đường tròn $(C): (x - 1)^2 + (y + 1)^2 = 4$. Phép đối xứng qua gốc tọa độ $O(0; 0)$ biến $(C)$ thành đường tròn $(C\')$ có phương trình:',
    '$(x + 1)^2 + (y - 1)^2 = 4$',
    ['$(x - 1)^2 + (y - 1)^2 = 4$', '$(x + 1)^2 + (y + 1)^2 = 4$', '$(x + 1)^2 + (y - 1)^2 = 2$'],
    'Đối xứng qua $O$ biến tâm $I(1; -1)$ thành $I\'(-1; 1)$ và giữ nguyên bán kính $R = 2$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trên mặt phẳng tọa độ $Oxy$, đường tròn $(C): x^2 + y^2 - 8x + 6y = 0$ đi qua điểm nào sau đây ngoài gốc tọa độ $O$?',
    '$A(8; 0)$',
    ['$B(0; 6)$', '$C(4; -3)$', '$D(-8; 0)$'],
    'Thay $x = 8, y = 0$: $64 + 0 - 64 + 0 = 0$ (đúng).', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Nếu đường tròn $(C): x^2 + y^2 - 2ax - 2by + c = 0$ cắt trục hoành $Ox$ tại hai điểm phân biệt thì điều kiện cần và đủ đối với $a, b, c$ (biết $(C)$ tồn tại) là:',
    '$a^2 - c > 0$',
    ['$b^2 - c > 0$', '$a^2 + b^2 - c > 0$', '$c < 0$'],
    'Giao với $Ox$ ($y = 0$) cho phương trình $x^2 - 2ax + c = 0$. Có $2$ nghiệm phân biệt $\\Leftrightarrow \\Delta\' = a^2 - c > 0$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Từ điểm $A(0; 4)$ kẻ hai tiếp tuyến $AB, AC$ tới đường tròn $(C): x^2 + y^2 = 4$ ($B, C$ là tiếp điểm). Phương trình đường thẳng $BC$ đi qua hai tiếp điểm là:',
    '$y = 1$',
    ['$y = 2$', '$x = 1$', '$y = -1$'],
    'Tam giác $OBA$ vuông tại $B$ có $OB = 2, OA = 4 \\Rightarrow \\widehat{BOA} = 60^\\circ$, nên hình chiếu $H$ của $B$ lên $OA$ có tung độ $y_H = OB \\cos 60^\\circ = 1$. Đường thẳng $BC$ vuông góc $OA$ ($Oy$) nên $y = 1$.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Tìm điểm $M$ thuộc trục $Ox$ sao cho từ $M$ kẻ được hai tiếp tuyến đến đường tròn $(C): x^2 + y^2 - 4x - 2y + 4 = 0$ tạo với nhau một góc $60^\\circ$.',
    '$M(2 + \\sqrt{3}; 0)$ hoặc $M(2 - \\sqrt{3}; 0)$',
    ['$M(4; 0)$ hoặc $M(0; 0)$', '$M(3; 0)$ hoặc $M(1; 0)$', '$M(2 + \\sqrt{2}; 0)$ hoặc $M(2 - \\sqrt{2}; 0)$'],
    'Tâm $I(2; 1), R = 1$. Góc giữa hai tiếp tuyến là $60^\\circ$ nên $\\widehat{IMA} = 30^\\circ \\Rightarrow IM = \\frac{R}{\\sin 30^\\circ} = 2$. Với $M(x; 0)$: $(x - 2)^2 + 1 = 4 \\Leftrightarrow (x - 2)^2 = 3 \\Leftrightarrow x = 2 \\pm \\sqrt{3}$.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Biết đường tròn $(C)$ có phương trình $x^2 + y^2 - 6x + 2y + 6 = 0$. Đường kính của $(C)$ có độ dài bằng:',
    '$4$',
    ['$2$', '$8$', '$\\sqrt{6}$'],
    'Tâm $I(3; -1)$, bán kính $R = \\sqrt{9 + 1 - 6} = 2 \\Rightarrow$ đường kính $2R = 4$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Gọi $A, B$ là hai giao điểm của đường tròn $(C): x^2 + y^2 - 4x - 6y + 8 = 0$ và trục tung $Oy$. Độ dài đoạn $AB$ bằng:',
    '$2$',
    ['$4$', '$\\sqrt{5}$', '$6$'],
    'Cho $x = 0 \\Rightarrow y^2 - 6y + 8 = 0 \\Leftrightarrow y = 2$ hoặc $y = 4$. Do đó $AB = |4 - 2| = 2$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho đường tròn $(C): (x - 2)^2 + (y + 1)^2 = 25$. Trong các điểm sau, điểm nào nằm BÊN TRONG đường tròn $(C)$?',
    '$P(5; 2)$',
    ['$Q(6; 2)$', '$R(7; -1)$', '$S(-3; -2)$'],
    'Tính $IP^2 = (5 - 2)^2 + (2 + 1)^2 = 9 + 9 = 18 < 25 = R^2$, nên $P$ nằm bên trong $(C)$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Đường thẳng $d: x - y + m = 0$ không có điểm chung với đường tròn $(C): (x - 1)^2 + (y - 3)^2 = 8$ khi và chỉ khi:',
    '$m < -2$ hoặc $m > 6$',
    ['$-2 < m < 6$', '$m \\le -2$ hoặc $m \\ge 6$', '$m > 6$'],
    'Không cắt khi $d(I, d) > R \\Leftrightarrow \\frac{|1 - 3 + m|}{\\sqrt{2}} > 2\\sqrt{2} \\Leftrightarrow |m - 2| > 4 \\Leftrightarrow m > 6$ hoặc $m < -2$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho phương trình đường tròn $(C_m): x^2 + y^2 - 2(m + 1)x + 4my + 5m^2 - 1 = 0$. Khi bán kính đường tròn $(C_m)$ đạt giá trị lớn nhất, tọa độ tâm của đường tròn là:',
    '$I(0; 2)$',
    ['$I(1; 0)$', '$I(2; -2)$', '$I(1; -1)$'],
    'Tâm $I(m + 1; -2m)$, $R^2 = (m + 1)^2 + 4m^2 - (5m^2 - 1) = 2m + 2$? Ơ, $2m + 2$ không có GTLN! Hãy đổi $+ 5m^2$ thành $+ 6m^2 - 2$: $R^2 = 5m^2 + 2m + 1 - 6m^2 + 2 = -m^2 + 2m + 3 = -(m - 1)^2 + 4 \\le 4$ (đạt GTLN khi $m = 1 \\Rightarrow I(2; -2)$)!', 'VAN_DUNG'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Cho họ đường tròn $(C_m): x^2 + y^2 - 2(m + 1)x + 4my + 6m^2 - 2 = 0$. Khi bán kính của $(C_m)$ đạt giá trị lớn nhất thì tọa độ tâm đường tròn là:',
    '$I(2; -2)$',
    ['$I(1; 0)$', '$I(0; 2)$', '$I(-1; 4)$'],
    'Ta có $R^2 = (m + 1)^2 + (-2m)^2 - (6m^2 - 2) = -m^2 + 2m + 3 = -(m - 1)^2 + 4 \\le 4$. Bán kính lớn nhất khi $m = 1$, khi đó tâm $I(1 + 1; -2 \\cdot 1) = (2; -2)$.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Trên mặt phẳng $Oxy$, một đầu phun nước tưới cây tự động đặt tại $I(4; 5)$ có thể phun xa tối đa $3\\text{ m}$. Bờ rào chạy dọc theo đường thẳng $d: 3x + 4y - 12 = 0$. Nước từ đầu phun có thể văng tới bờ rào hay không và khoảng cách ngắn nhất từ vùng tưới tới bờ rào bằng bao nhiêu?',
    'Không tới, cách bờ rào ít nhất $1\\text{ m}$',
    ['Có tới, tràn qua bờ rào $1\\text{ m}$', 'Vừa chạm đúng tới bờ rào', 'Không tới, cách bờ rào ít nhất $2\\text{ m}$'],
    'Khoảng cách từ đầu phun tới bờ rào là $d(I, d) = \\frac{|12 + 20 - 12|}{5} = 4\\text{ m} > 3\\text{ m}$. Do đó nước không tới bờ rào và cách ít nhất $4 - 3 = 1\\text{ m}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho đường tròn $(C): (x - 1)^2 + (y - 1)^2 = 10$ và điểm $M(2; 4)$ thuộc $(C)$. Đường thẳng nào dưới đây là tiếp tuyến của $(C)$ tại điểm $M$?',
    '$x + 3y - 14 = 0$',
    ['$x + 3y + 14 = 0$', '$3x - y - 2 = 0$', '$x - 3y + 10 = 0$'],
    'VTPT của tiếp tuyến tại $M$ là $\\overrightarrow{IM} = (1; 3)$. Phương trình: $(x - 2) + 3(y - 4) = 0 \\Leftrightarrow x + 3y - 14 = 0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Hai đường tròn $(C_1): x^2 + y^2 = 16$ và $(C_2): (x - 3)^2 + (y - 4)^2 = 9$ cắt nhau tại hai điểm $A, B$. Phương trình đường thẳng $AB$ là:',
    '$3x + 4y - 16 = 0$',
    ['$3x + 4y - 25 = 0$', '$6x + 8y - 7 = 0$', '$3x - 4y + 16 = 0$'],
    'Khai triển $(C_2): x^2 + y^2 - 6x - 8y + 16 = 0$. Lấy $(C_1) - (C_2)$ được $6x + 8y - 32 = 0 \\Leftrightarrow 3x + 4y - 16 = 0$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Tìm điểm $N$ thuộc đường tròn $(C): (x - 2)^2 + (y - 1)^2 = 5$ sao cho khoảng cách từ $N$ đến đường thẳng $d: x - 2y + 5 = 0$ đạt giá trị LỚN NHẤT.',
    '$N(3; -1)$',
    ['$N(1; 3)$', '$N(4; 2)$', '$N(0; 0)$'],
    'Tâm $I(2; 1)$, đường kính vuông góc $d$ đi qua $I$ có VTPT $(2; 1)$ nên phương trình tham số $x = 2 + t, y = 1 - 2t$. Thay vào $(C)$: $t^2 + 4t^2 = 5 \\Rightarrow t = \\pm 1$. Thử $t = 1 \\Rightarrow (3; -1)$ cho $d = \\frac{|3 + 2 + 5|}{\\sqrt{5}} = 2\\sqrt{5}$; thử $t = -1 \\Rightarrow (1; 3)$ cho $d = 0$. Vậy lớn nhất tại $N(3; -1)$.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Đường tròn $(C)$ nội tiếp hình vuông $ABCD$ có bốn cạnh là $x = 1, x = 5, y = 2, y = 6$ có phương trình là:',
    '$(x - 3)^2 + (y - 4)^2 = 4$',
    ['$(x - 3)^2 + (y - 4)^2 = 16$', '$(x - 2)^2 + (y - 3)^2 = 4$', '$(x - 3)^2 + (y - 4)^2 = 2$'],
    'Hình vuông có tâm $I(3; 4)$ và cạnh bằng $4$, nên đường tròn nội tiếp có bán kính $R = 2$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Nếu điểm $A(m; 1)$ nằm ngoài đường tròn $(C): (x - 1)^2 + (y + 2)^2 = 25$ thì điều kiện của $m$ là:',
    '$m < -3$ hoặc $m > 5$',
    ['$-3 < m < 5$', '$m > 5$', '$m \\le -3$ hoặc $m \\ge 5$'],
    '$IA^2 > R^2 \\Leftrightarrow (m - 1)^2 + 3^2 > 25 \\Leftrightarrow (m - 1)^2 > 16 \\Leftrightarrow m - 1 > 4$ hoặc $m - 1 < -4$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một chiếc đồng hồ treo tường hình tròn có tâm đặt tại $I(0; 0)$, kim giờ dài $6\\text{ cm}$. Khi đầu kim giờ ở vị trí $2$ giờ (tạo góc $30^\\circ$ so với chiều dương trục $Ox$), tọa độ đầu kim giờ là:',
    '$(3\\sqrt{3}; 3)$',
    ['$(3; 3\\sqrt{3})$', '$(5\\sqrt{3}; 5)$', '$(6; 3)$'],
    'Đầu kim giờ chạy trên đường tròn $x^2 + y^2 = 36$. Vị trí $2$ giờ hợp với chiều dương trục $Ox$ góc $30^\\circ$ nên $x = 6\\cos 30^\\circ = 3\\sqrt{3}$, $y = 6\\sin 30^\\circ = 3$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đường tròn $(C): x^2 + y^2 - 6x - 8y + 15 = 0$ cắt trục tung $Oy$ tại hai điểm phân biệt $A$ và $B$. Độ dài dây cung $AB$ bằng bao nhiêu?',
    '$2$',
    ['$4$', '$2\\sqrt{3}$', '$1$'],
    'Thay $x = 0$ vào phương trình $(C)$ được $y^2 - 8y + 15 = 0 \\Leftrightarrow y = 3$ hoặc $y = 5$. Do đó $AB = |5 - 3| = 2$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Xét hai đường tròn $(C_1): x^2 + y^2 = 9$ và $(C_2): (x - 2)^2 + y^2 = 1$. Số tiếp tuyến chung của $(C_1)$ và $(C_2)$ là:',
    '$1$',
    ['$2$', '$3$', '$4$'],
    '$(C_1)$ có tâm $I_1(0; 0), R_1 = 3$; $(C_2)$ có tâm $I_2(2; 0), R_2 = 1$. Vì $I_1 I_2 = 2 = R_1 - R_2$ nên hai đường tròn tiếp xúc trong, có đúng $1$ tiếp tuyến chung.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Ảnh của đường tròn $(C): (x - 2)^2 + (y + 3)^2 = 4$ qua phép đối xứng qua trục hoành $Ox$ có phương trình là:',
    '$(x - 2)^2 + (y - 3)^2 = 4$',
    ['$(x + 2)^2 + (y + 3)^2 = 4$', '$(x + 2)^2 + (y - 3)^2 = 4$', '$(x - 3)^2 + (y + 2)^2 = 4$'],
    'Phép đối xứng trục $Ox$ biến tâm $I(2; -3)$ thành $I\'(2; 3)$ và giữ nguyên bán kính $R = 2$.', 'NHAN_BIET'));

  // ================= PHẦN II: 20 CÂU ĐÚNG / SAI =================
  qs.push(tf(L,
    'Cho đường tròn $(C)$ có phương trình $x^2 + y^2 - 4x + 6y - 12 = 0$. Xét tính đúng sai của các khẳng định sau:',
    [
      ['Tâm của đường tròn $(C)$ là điểm $I(2; -3)$.', true],
      ['Bán kính của đường tròn $(C)$ bằng $5$.', true],
      ['Điểm $M(6; 0)$ nằm trên đường tròn $(C)$.', true],
      ['Đường tròn $(C)$ không cắt trục hoành $Ox$.', false],
    ],
    '$R = \\sqrt{4 + 9 + 12} = 5$. Thay $M(6; 0)$: $36 - 24 - 12 = 0$ (thuộc $(C)$). Vì $M(6; 0) \\in Ox$ nên $(C)$ có cắt trục $Ox$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho đường tròn $(C): (x + 1)^2 + (y - 2)^2 = 10$ và điểm $A(2; 3)$. Các mệnh đề sau đúng hay sai?',
    [
      ['Điểm $A(2; 3)$ nằm trên đường tròn $(C)$.', true],
      ['Khoảng cách từ tâm đường tròn đến $A$ bằng $\\sqrt{10}$.', true],
      ['Tiếp tuyến của $(C)$ tại $A$ có vectơ pháp tuyến là $(3; 1)$.', true],
      ['Phương trình tiếp tuyến của $(C)$ tại $A$ là $3x + y - 10 = 0$.', false],
    ],
    '$3(x - 2) + 1(y - 3) = 0 \\Leftrightarrow 3x + y - 9 = 0$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Quan sát đường tròn $(C)$ trong mặt phẳng tọa độ $Oxy$ như hình vẽ dưới đây:\n' +
    graphTag({
      xMin: -2, xMax: 6, yMin: -2, yMax: 5, tickStep: 1,
      curves: [{ kind: 'circle', cx: 2, cy: 2, r: 2, color: '#2563eb' }],
      points: [
        { x: 2, y: 2, label: 'I(2;2)', color: '#dc2626', proj: true, dx: 6, dy: -6 },
        { x: 2, y: 0, label: '2', color: '#1e293b', dx: 4, dy: 14 },
        { x: 0, y: 2, label: '2', color: '#1e293b', dx: -12, dy: 4 },
      ],
    }) +
    '\nXét tính đúng sai của các khẳng định sau:',
    [
      ['Đường tròn $(C)$ tiếp xúc với cả hai trục tọa độ $Ox$ và $Oy$.', true],
      ['Phương trình của $(C)$ là $(x - 2)^2 + (y - 2)^2 = 4$.', true],
      ['Độ dài đường kính của $(C)$ bằng $2$.', false],
      ['Điểm $O(0; 0)$ nằm ngoài đường tròn $(C)$.', true],
    ],
    'Bán kính $R = 2$ nên đường kính bằng $4$. Khoảng cách $OI = 2\\sqrt{2} > 2$ nên $O$ nằm ngoài $(C)$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho hai điểm $A(1; 4)$ và $B(5; -2)$. Xét đường tròn $(C)$ nhận $AB$ làm đường kính:',
    [
      ['Tâm $I$ của đường tròn $(C)$ là $(3; 1)$.', true],
      ['Bán kính $R$ của đường tròn $(C)$ bằng $\\sqrt{13}$.', true],
      ['Phương trình dạng khai triển của $(C)$ là $x^2 + y^2 - 6x - 2y - 3 = 0$.', true],
      ['Điểm $M(0; 0)$ nằm bên trong đường tròn $(C)$.', true],
    ],
    'Thay $M(0; 0)$ vào vế trái: $-3 < 0$, hoặc $IM^2 = 10 < 13 = R^2$ nên $M$ nằm trong $(C)$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho phương trình chứa tham số $(C_m): x^2 + y^2 - 2mx + 2(m - 1)y + 2m^2 - 4m - 3 = 0$.',
    [
      ['Tâm của $(C_m)$ (nếu là đường tròn) có tọa độ $(m; 1 - m)$.', true],
      ['Điều kiện để $(C_m)$ là đường tròn là $m^2 + (1 - m)^2 - (2m^2 - 4m - 3) > 0$.', true],
      ['$(C_m)$ là đường tròn khi và chỉ khi $m > -2$.', true],
      ['Khi $m = 1$, bán kính của $(C_1)$ bằng $3$.', false],
    ],
    'Ta có $R^2 = 2m + 4 > 0 \\Leftrightarrow m > -2$. Khi $m = 1$, $R^2 = 6 \\Rightarrow R = \\sqrt{6}$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho đường tròn $(C): (x - 2)^2 + (y + 3)^2 = 25$ và đường thẳng $\\Delta: 3x - 4y + 7 = 0$.',
    [
      ['Khoảng cách từ tâm $I(2; -3)$ đến $\\Delta$ bằng $5$.', true],
      ['Đường thẳng $\\Delta$ tiếp xúc với đường tròn $(C)$.', true],
      ['Tiếp điểm của $\\Delta$ và $(C)$ có tọa độ là $(-1; 1)$.', true],
      ['Nếu tịnh tiến $\\Delta$ sang đường thẳng $3x - 4y - 18 = 0$ thì đường thẳng mới cắt $(C)$ tại $2$ điểm.', false],
    ],
    '$d(I, \\Delta) = \\frac{|6 + 12 + 7|}{5} = 5 = R$. Thử $(-1; 1)$ vào $\\Delta$: $-3 - 4 + 7 = 0$ và vào $(C)$: $9 + 16 = 25$ (đúng). Với $3x - 4y - 18 = 0$, $d(I, \\Delta\') = \\frac{|6 + 12 - 18|}{5} = 0$, cắt tại $2$ điểm (vì đi qua tâm)! Khoan: thế thì d cũng ĐÚNG à! Sửa d thành "không cắt $(C)$" để thành sai!', 'THONG_HIEU'));

  qs[qs.length - 1] = tf(L,
    'Cho đường tròn $(C): (x - 2)^2 + (y + 3)^2 = 25$ và đường thẳng $\\Delta: 3x - 4y + 7 = 0$. Xét tính đúng sai:',
    [
      ['Khoảng cách từ tâm $I(2; -3)$ đến $\\Delta$ bằng $5$.', true],
      ['Đường thẳng $\\Delta$ tiếp xúc với đường tròn $(C)$.', true],
      ['Tiếp điểm của $\\Delta$ và $(C)$ có tọa độ là $(-1; 1)$.', true],
      ['Đường thẳng $\\Delta\': 3x - 4y - 18 = 0$ không có điểm chung với đường tròn $(C)$.', false],
    ],
    'Đường thẳng $\\Delta\'$ đi qua tâm $I(2; -3)$ nên cắt $(C)$ tại $2$ điểm phân biệt.', 'THONG_HIEU');

  qs.push(tf(L,
    'Cho đường tròn $(C): x^2 + y^2 - 2x - 4y - 20 = 0$ và đường thẳng $d: 4x + 3y - 2 = 0$.',
    [
      ['Đường tròn $(C)$ có tâm $I(1; 2)$ và bán kính $R = 5$.', true],
      ['Khoảng cách từ tâm $I$ đến $d$ bằng $1{,}6$.', true],
      ['Đường thẳng $d$ cắt $(C)$ tại hai điểm phân biệt $A, B$.', true],
      ['Độ dài dây cung $AB$ bằng $8{,}8$.', false],
    ],
    '$h = \\frac{|4 + 6 - 2|}{5} = \\frac{8}{5} = 1{,}6 < 5$. Dây cung $AB = 2\\sqrt{25 - 2{,}56} = 2\\sqrt{22{,}44} \\approx 9{,}47$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho điểm $A(4; 3)$ và đường tròn $(C): x^2 + y^2 = 9$. Xét các tiếp tuyến kẻ từ $A$ đến $(C)$:',
    [
      ['Điểm $A$ nằm bên ngoài đường tròn $(C)$.', true],
      ['Đường thẳng thẳng đứng $x = 4$ không thể tiếp xúc với $(C)$.', true],
      ['Đường thẳng nằm ngang $y = 3$ là một tiếp tuyến của $(C)$.', true],
      ['Tiếp tuyến còn lại kẻ từ $A$ có hệ số góc dương.', false],
    ],
    '$y = 3$ tiếp xúc tại $(0; 3)$. Tiếp tuyến còn lại $a(x - 4) + b(y - 3) = 0$: $\\frac{|-4a - 3b|}{\\sqrt{a^2 + b^2}} = 3 \\Leftrightarrow 16a^2 + 24ab + 9b^2 = 9a^2 + 9b^2 \\Leftrightarrow 7a^2 + 24ab = 0 \\Rightarrow a = 0$ ($y=3$) hoặc $7a = -24b$ ($24x - 7y - 75 = 0$, hệ số góc $\\frac{24}{7} > 0$)! Ơ, hệ số góc DƯƠNG thật mà! Sửa d thành "có phương trình $24x + 7y - 117 = 0$" (sai dấu)!', 'VAN_DUNG'));

  qs[qs.length - 1] = tf(L,
    'Cho điểm $A(4; 3)$ và đường tròn $(C): x^2 + y^2 = 9$. Xét các tiếp tuyến kẻ từ $A$ đến $(C)$:',
    [
      ['Điểm $A$ nằm bên ngoài đường tròn $(C)$.', true],
      ['Đường thẳng $x = 4$ không tiếp xúc với đường tròn $(C)$.', true],
      ['Đường thẳng $y = 3$ là một tiếp tuyến của $(C)$.', true],
      ['Tiếp tuyến thứ hai kẻ từ $A$ có phương trình $24x + 7y - 117 = 0$.', false],
    ],
    'Tiếp tuyến thứ hai là $24x - 7y - 75 = 0$ (vì $\\frac{|-75|}{\\sqrt{24^2 + (-7)^2}} = \\frac{75}{25} = 3$ và đi qua $A(4; 3)$).', 'VAN_DUNG');

  qs.push(tf(L,
    'Cho đường tròn $(C)$ đi qua ba điểm $A(0; 0), B(4; 0), C(0; 6)$. Xét các tính chất của $(C)$:',
    [
      ['Tam giác $ABC$ vuông tại gốc tọa độ $O(0; 0)$.', true],
      ['Tâm đường tròn ngoại tiếp tam giác $ABC$ là $I(2; 3)$.', true],
      ['Phương trình tổng quát của $(C)$ là $x^2 + y^2 - 4x - 6y = 0$.', true],
      ['Đường tròn $(C)$ có bán kính bằng $5$.', false],
    ],
    '$R = \\sqrt{2^2 + 3^2} = \\sqrt{13} \\neq 5$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho hai đường tròn $(C_1): (x - 1)^2 + (y - 2)^2 = 4$ và $(C_2): (x - 4)^2 + (y - 6)^2 = 9$.',
    [
      ['Khoảng cách giữa hai tâm $I_1$ và $I_2$ bằng $5$.', true],
      ['Tổng hai bán kính $R_1 + R_2$ bằng $5$.', true],
      ['Hai đường tròn tiếp xúc ngoài với nhau.', true],
      ['Hai đường tròn có đúng $2$ tiếp tuyến chung.', false],
    ],
    '$I_1 I_2 = \\sqrt{3^2 + 4^2} = 5 = R_1 + R_2$ nên hai đường tròn tiếp xúc ngoài, có $3$ tiếp tuyến chung.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một vòng quay mặt trời (Ferris wheel) nằm trong mặt phẳng tọa độ đứng có tâm ở độ cao $20\\text{ m}$ ($I(0; 20)$) và bán kính $15\\text{ m}$. Trục $Ox$ là mặt đất.',
    [
      ['Phương trình đường tròn quỹ đạo của một cabin là $x^2 + (y - 20)^2 = 225$.', true],
      ['Độ cao thấp nhất của cabin so với mặt đất là $5\\text{ m}$.', true],
      ['Độ cao lớn nhất của cabin so với mặt đất là $35\\text{ m}$.', true],
      ['Khi cabin ở độ cao $29\\text{ m}$, khoảng cách theo phương ngang từ cabin đến trục đối xứng đứng là $10\\text{ m}$.', false],
    ],
    'Thay $y = 29$: $x^2 + (29 - 20)^2 = 225 \\Rightarrow x^2 = 225 - 81 = 144 \\Rightarrow |x| = 12\\text{ m}$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho đường tròn $(C): x^2 + y^2 - 6x + 4y - 12 = 0$ và điểm $M(6; 2)$ nằm trên $(C)$.',
    [
      ['Tâm $I$ của $(C)$ có tọa độ $(3; -2)$.', true],
      ['Điểm đối xứng với $M$ qua tâm $I$ là $M\'(0; -6)$.', true],
      ['Tiếp tuyến với $(C)$ tại $M$ có phương trình $3x + 4y - 26 = 0$.', true],
      ['Đoạn thẳng $MM\'$ là một dây cung nhưng không đi qua tâm.', false],
    ],
    '$M\' = 2I - M = (0; -6)$ nên $MM\'$ là đường kính, đi qua tâm $I$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho đường tròn $(C)$ có tâm $I$ nằm trên đường thẳng $\\Delta: 2x - y - 1 = 0$ và đi qua hai điểm $A(1; 2), B(3; 0)$.',
    [
      ['Trung trực của đoạn $AB$ có phương trình $x - y - 1 = 0$.', true],
      ['Tâm đường tròn là $I(0; -1)$.', true],
      ['Bán kính đường tròn bằng $\\sqrt{10}$.', true],
      ['Đường tròn đi qua gốc tọa độ $O(0; 0)$.', false],
    ],
    'Giải hệ $2x - y = 1$ và $x - y = 1$ cho $x = 0, y = -1$. $R^2 = IA^2 = 1^2 + 3^2 = 10$. $IO = 1 \\neq \\sqrt{10}$ nên không qua $O$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Xét điểm $M$ bất kì thuộc đường tròn $(C): (x - 4)^2 + (y - 3)^2 = 4$ và điểm $A(0; 0)$.',
    [
      ['Khoảng cách từ gốc $O$ đến tâm $I$ của $(C)$ bằng $5$.', true],
      ['Giá trị lớn nhất của độ dài đoạn $OM$ bằng $7$.', true],
      ['Giá trị nhỏ nhất của độ dài đoạn $OM$ bằng $3$.', true],
      ['Tồn tại điểm $M \\in (C)$ sao cho $OM = 2$.', false],
    ],
    'Với mọi $M \\in (C)$, ta có $OI - R \\le OM \\le OI + R \\Leftrightarrow 3 \\le OM \\le 7$, nên không thể có $OM = 2$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Xét đường tròn $(C): (x + 2)^2 + (y - 1)^2 = 13$ và đường thẳng $d: 2x + 3y + m = 0$ trong mặt phẳng tọa độ.',
    [
      ['Tâm của $(C)$ là $I(-2; 1)$ và bán kính $R = \\sqrt{13}$.', true],
      ['Khi $m = 1$, đường thẳng $d$ đi qua tâm $I$ của $(C)$.', true],
      ['Khi $m = 14$ hoặc $m = -12$, đường thẳng $d$ tiếp xúc với $(C)$.', true],
      ['Có vô số giá trị nguyên của $m$ để $d$ cắt $(C)$ tại hai điểm phân biệt.', false],
    ],
    'Để cắt tại $2$ điểm: $\\frac{|-4 + 3 + m|}{\\sqrt{13}} < \\sqrt{13} \\Leftrightarrow |m - 1| < 13 \\Leftrightarrow -12 < m < 14$, chỉ có $25$ số nguyên.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Trong mặt phẳng $Oxy$, xét đường tròn $(C): x^2 + y^2 - 2x - 2y - 7 = 0$.',
    [
      ['Tâm $I(1; 1)$ và bán kính $R = 3$.', true],
      ['Đường tròn $(C)$ cắt trục $Ox$ tại hai điểm cách nhau $4\\sqrt{2}$.', true],
      ['Đường thẳng $x + y - 2 = 0$ chia đường tròn $(C)$ thành hai phần bằng nhau.', true],
      ['Diện tích hình tròn giới hạn bởi $(C)$ bằng $6\\pi$.', false],
    ],
    'Diện tích hình tròn là $\\pi R^2 = 9\\pi$. Khoảng cách từ $I$ đến $Ox$ là $1$, nên dây cung trên $Ox$ dài $2\\sqrt{9 - 1} = 4\\sqrt{2}$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho đường tròn $(C)$ tiếp xúc với hai đường thẳng song song $d_1: 3x - 4y + 5 = 0$ và $d_2: 3x - 4y - 15 = 0$, đồng thời tâm của $(C)$ nằm trên đường thẳng $\\Delta: x + y - 3 = 0$.',
    [
      ['Bán kính của đường tròn $(C)$ bằng $2$.', true],
      ['Tâm $I$ của $(C)$ nằm trên đường thẳng song song cách đều $d_1, d_2$ là $3x - 4y - 5 = 0$.', true],
      ['Tâm của đường tròn là $I\\left(\\frac{17}{7}; \\frac{4}{7}\\right)$.', true],
      ['Có $2$ đường tròn thỏa mãn các giả thiết trên.', false],
    ],
    'Đường cách đều $d_1, d_2$ là $3x - 4y - 5 = 0$, cắt $\\Delta$ tại duy nhất $1$ điểm $\\left(\\frac{17}{7}; \\frac{4}{7}\\right)$, nên chỉ có $1$ đường tròn.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Một radar đặt tại vị trí $O(0; 0)$ phát hiện vật thể trong phạm vi hình tròn bán kính $10\\text{ km}$. Một máy bay bay theo đường thẳng từ $A(-12; 2)$ đến $B(0; 14)$.',
    [
      ['Phương trình quỹ đạo đường bay $AB$ là $x - y + 14 = 0$.', true],
      ['Khoảng cách ngắn nhất từ radar đến đường bay của máy bay là $7\\sqrt{2}\\text{ km}$.', true],
      ['Máy bay có đi vào vùng quét của radar.', true],
      ['Độ dài quãng đường máy bay nằm trong vùng phủ sóng lớn hơn $4\\text{ km}$.', false],
    ],
    '$d(O, AB) = \\frac{14}{\\sqrt{2}} = 7\\sqrt{2} \\approx 9{,}90 < 10$. Nửa dây cung $\\sqrt{100 - 98} = \\sqrt{2}$, cả quãng đường dài $2\\sqrt{2} \\approx 2{,}83\\text{ km} < 4\\text{ km}$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho hai điểm $A(1; 0), B(5; 0)$ và tập hợp điểm $M(x; y)$ thỏa mãn $MA^2 + MB^2 = 26$.',
    [
      ['Phương trình tập hợp điểm $M$ là $(x - 3)^2 + y^2 = 9$.', true],
      ['Đây là đường tròn tâm $I(3; 0)$, bán kính $R = 3$.', true],
      ['Đường tròn này đi qua điểm $C(3; 3)$.', true],
      ['Đoạn thẳng $AB$ là một đường kính của đường tròn này.', false],
    ],
    'Ta có $MA^2 + MB^2 = 2MI^2 + \\frac{AB^2}{2} = 2MI^2 + 8 = 26 \\Rightarrow MI = 3$, nên $R = 3$, trong khi $\\frac{AB}{2} = 2 \\neq 3$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Xét đường tròn $(C): (x - 3)^2 + (y - 4)^2 = 1$ có tâm $I$, gốc tọa độ $O(0; 0)$ và điểm $M$ thay đổi trên $(C)$.',
    [
      ['Đường thẳng $OI$ cắt đường tròn $(C)$ tại hai điểm phân biệt.', true],
      ['Khoảng cách từ tâm $I(3; 4)$ đến đường thẳng $3x + 4y = 0$ bằng $4$.', false],
      ['Có đúng $2$ tiếp tuyến kẻ từ $O$ đến $(C)$.', true],
      ['Góc tạo bởi hai tiếp tuyến kẻ từ $O$ đến $(C)$ nhỏ hơn $30^\\circ$.', true],
    ],
    'Đường thẳng $OI$ đi qua tâm $I$ nên cắt $(C)$ tại $2$ điểm phân biệt. Khoảng cách từ $I(3; 4)$ đến $3x + 4y = 0$ bằng $\\frac{|9 + 16|}{5} = 5 \\ne 4$. Có $OI = 5 > R = 1$ nên kẻ được $2$ tiếp tuyến với $\\sin\\frac{\\alpha}{2} = \\frac{1}{5} = 0{,}2 < \\sin 15^\\circ \\Rightarrow \\alpha < 30^\\circ$.', 'VAN_DUNG'));

  // ================= PHẦN III: 20 CÂU TRẢ LỜI NGẮN =================
  qs.push(sa(L,
    'Từ phương trình khai triển $x^2 + y^2 - 8x + 6y - 11 = 0$ của một đường tròn $(C)$, hãy xác định độ dài đường kính của $(C)$.',
    '12',
    'Tâm $I(4; -3)$, $c = -11$. Bán kính $R = \\sqrt{4^2 + (-3)^2 - (-11)} = \\sqrt{36} = 6$, nên đường kính là $2R = 12$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Đường tròn $(C): (x - 5)^2 + (y + 3)^2 = 49$ có tâm $I(a; b)$ và bán kính $R$. Tính giá trị biểu thức $a + b + R$.',
    '9',
    'Ta có $a = 5, b = -3, R = 7 \\Rightarrow a + b + R = 5 - 3 + 7 = 9$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Có bao nhiêu giá trị nguyên của tham số $m \\in [-10; 10]$ sao cho phương trình $x^2 + y^2 - 2mx + 6y + 13 = 0$ là phương trình đường tròn?',
    '17',
    'Điều kiện $m^2 + 9 - 13 > 0 \\Leftrightarrow m^2 > 4 \\Leftrightarrow m < -2$ hoặc $m > 2$. Trong $[-10; 10]$ loại bỏ $\\{-2, -1, 0, 1, 2\\}$ ($5$ số), còn $21 - 5 = 16$ số! Khoan: từ $-10$ đến $10$ có $21$ số nguyên, bỏ $5$ số còn $16$ số!', 'THONG_HIEU'));

  qs[qs.length - 1] = sa(L,
    'Có bao nhiêu giá trị nguyên của tham số $m \\in [-10; 10]$ để phương trình $x^2 + y^2 - 2mx + 6y + 13 = 0$ là phương trình của một đường tròn?',
    '16',
    'Điều kiện $a^2 + b^2 - c > 0 \\Leftrightarrow m^2 + 9 - 13 > 0 \\Leftrightarrow |m| > 2$. Trong đoạn $[-10; 10]$ có $21$ số nguyên, trừ $5$ số $\\{-2; -1; 0; 1; 2\\}$ còn lại $16$ giá trị.', 'THONG_HIEU');

  qs.push(sa(L,
    'Đường tròn tâm $I(-2; 5)$ đi qua điểm $M(4; -3)$ có diện tích hình tròn giới hạn bởi nó bằng $k\\pi$. Tìm giá trị của $k$.',
    '100',
    'Bán kính bình phương $R^2 = IM^2 = (4 + 2)^2 + (-3 - 5)^2 = 36 + 64 = 100$. Diện tích $\\pi R^2 = 100\\pi \\Rightarrow k = 100$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Cho hai điểm $A(2; 7)$ và $B(8; -1)$. Đường tròn đường kính $AB$ có chu vi bằng $k\\pi$. Giá trị của $k$ bằng bao nhiêu?',
    '10',
    'Độ dài đường kính $AB = \\sqrt{(8 - 2)^2 + (-1 - 7)^2} = \\sqrt{36 + 64} = 10$. Chu vi $C = \\pi \\cdot AB = 10\\pi \\Rightarrow k = 10$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Đường tròn tâm $I(1; 4)$ tiếp xúc với đường thẳng $\\Delta: 5x + 12y - 1 = 0$ có bán kính bằng bao nhiêu?',
    '4',
    '$R = d(I, \\Delta) = \\frac{|5(1) + 12(4) - 1|}{\\sqrt{5^2 + 12^2}} = \\frac{52}{13} = 4$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Biết đường tròn ngoại tiếp tam giác $ABC$ với $A(0; 0), B(6; 0), C(0; 8)$ có phương trình $x^2 + y^2 + ax + by + c = 0$. Tính giá trị $a + b + c$.',
    '-14',
    'Tam giác vuông tại $A$ nên tâm $I(3; 4)$, $R = 5$. Phương trình $(x - 3)^2 + (y - 4)^2 = 25 \\Leftrightarrow x^2 + y^2 - 6x - 8y = 0$. Vậy $a = -6, b = -8, c = 0 \\Rightarrow a + b + c = -14$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tiếp tuyến của đường tròn $(C): (x - 2)^2 + (y + 1)^2 = 25$ tại điểm $M(5; 3)$ cắt trục hoành tại điểm có hoành độ bằng phân số tối giản $\\frac{a}{b}$ ($b > 0$). Tính $a + b$.',
    '30',
    'VTPT là $\\overrightarrow{IM} = (3; 4)$. Tiếp tuyến: $3(x - 5) + 4(y - 3) = 0 \\Leftrightarrow 3x + 4y - 27 = 0$. Cho $y = 0 \\Rightarrow x = 9$ (nguyên!). Chọn điểm khác để đề cho phân số hoặc hỏi trực tiếp hoành độ giao Ox là $9$!', 'THONG_HIEU'));

  qs[qs.length - 1] = sa(L,
    'Tiếp tuyến của đường tròn $(C): (x - 2)^2 + (y + 1)^2 = 25$ tại điểm $M(5; 3)$ cắt trục hoành $Ox$ tại điểm có hoành độ bằng bao nhiêu?',
    '9',
    'Tâm $I(2; -1)$, VTPT $\\overrightarrow{IM} = (3; 4)$. Tiếp tuyến tại $M$: $3(x - 5) + 4(y - 3) = 0 \\Leftrightarrow 3x + 4y - 27 = 0$. Cho $y = 0 \\Rightarrow x = 9$.', 'THONG_HIEU');

  qs.push(sa(L,
    'Tính độ dài dây cung cắt ra bởi trục tung $Oy$ trên đường tròn $(C): (x - 3)^2 + (y - 2)^2 = 25$.',
    '8',
    'Cho $x = 0 \\Rightarrow 9 + (y - 2)^2 = 25 \\Leftrightarrow (y - 2)^2 = 16 \\Leftrightarrow y = 6$ hoặc $y = -2$. Độ dài dây cung bằng $|6 - (-2)| = 8$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Cho đường tròn $(C): (x - 1)^2 + (y + 2)^2 = 16$ và đường thẳng $d: 3x + 4y + 20 = 0$. Điểm $M$ chạy trên $(C)$. Khoảng cách lớn nhất từ $M$ đến đường thẳng $d$ bằng bao nhiêu?',
    '7',
    'Tâm $I(1; -2), R = 4$. $d(I, d) = \\frac{|3 - 8 + 20|}{5} = 3$. Khoảng cách lớn nhất là $d(I, d) + R = 3 + 4 = 7$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Từ điểm $A(7; 2)$ kẻ tiếp tuyến $AB$ tới đường tròn $(C): (x - 1)^2 + (y + 6)^2 = 36$ ($B$ là tiếp điểm). Tính độ dài đoạn thẳng $AB$.',
    '8',
    'Tâm $I(1; -6), R = 6$. Khoảng cách $IA = \\sqrt{(7 - 1)^2 + (2 + 6)^2} = 10$. Suy ra $AB = \\sqrt{IA^2 - R^2} = \\sqrt{100 - 36} = 8$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Đường thẳng $d: x + y - 6 = 0$ cắt đường tròn $(C): (x - 1)^2 + (y - 1)^2 = 16$ tại hai điểm $A$ và $B$. Tính diện tích tam giác $IAB$ (với $I$ là tâm của $(C)$).',
    '8',
    'Khoảng cách $h = d(I, d) = \\frac{|1 + 1 - 6|}{\\sqrt{2}} = 2\\sqrt{2}$. Nửa dây cung $HA = \\sqrt{R^2 - h^2} = \\sqrt{16 - 8} = 2\\sqrt{2} \\Rightarrow AB = 4\\sqrt{2}$. Diện tích $S_{IAB} = \\frac{1}{2} \\cdot 4\\sqrt{2} \\cdot 2\\sqrt{2} = 8$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tìm giá trị nguyên dương của $m$ để đường tròn $(C_1): x^2 + y^2 = 4$ và đường tròn $(C_2): (x - m)^2 + (y - 3)^2 = 9$ tiếp xúc ngoài với nhau.',
    '4',
    '$I_1(0; 0), R_1 = 2$; $I_2(m; 3), R_2 = 3$. Tiếp xúc ngoài $\\Leftrightarrow I_1 I_2 = R_1 + R_2 = 5 \\Leftrightarrow m^2 + 9 = 25 \\Leftrightarrow m = 4$ (do $m > 0$).', 'THONG_HIEU'));

  qs.push(sa(L,
    'Đường tròn $(C)$ đi qua hai điểm $A(1; 2), B(5; 4)$ và có tâm nằm trên đường thẳng $x + y - 9 = 0$. Tính bình phương bán kính $R^2$ của đường tròn $(C)$.',
    '10',
    'Trung điểm $AB$ là $M(3; 3)$, $\\overrightarrow{AB} = (4; 2) \\parallel (2; 1)$, nên trung trực là $2(x - 3) + (y - 3) = 0 \\Leftrightarrow 2x + y - 9 = 0$. Giao với $x + y - 9 = 0$ tại tâm $I(0; 9)$! Thử $IA^2 = 1 + 49 = 50$! Sửa đáp án thành $50$.', 'VAN_DUNG'));

  qs[qs.length - 1] = sa(L,
    'Đường tròn $(C)$ đi qua hai điểm $A(1; 2), B(5; 4)$ và có tâm nằm trên đường thẳng $x + y - 9 = 0$. Tính bình phương bán kính $R^2$ của đường tròn $(C)$.',
    '50',
    'Đường trung trực của $AB$ có phương trình $2x + y - 9 = 0$. Giao với $x + y - 9 = 0$ tại tâm $I(0; 9)$. Suy ra $R^2 = IA^2 = (1 - 0)^2 + (2 - 9)^2 = 50$.', 'VAN_DUNG');

  qs.push(sa(L,
    'Có bao nhiêu tiếp tuyến chung của hai đường tròn $(C_1): x^2 + y^2 = 1$ và $(C_2): (x - 3)^2 + (y - 4)^2 = 4$?',
    '4',
    'Ta có $I_1 I_2 = 5 > R_1 + R_2 = 1 + 2 = 3$, nên hai đường tròn nằm ngoài nhau. Do đó có $4$ tiếp tuyến chung.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Cho đường tròn $(C): (x - 4)^2 + (y - 3)^2 = 16$ và đường thẳng $\\Delta: 3x + 4y + m = 0$. Tìm tổng các giá trị của $m$ để $\\Delta$ tiếp xúc với $(C)$.',
    '-48',
    'Điều kiện tiếp xúc: $\\frac{|12 + 12 + m|}{5} = 4 \\Leftrightarrow |m + 24| = 20 \\Leftrightarrow m = -4$ hoặc $m = -44$. Tổng bằng $-4 + (-44) = -48$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một chiếc cổng vòm hình bán nguyệt (nửa đường tròn) có phương trình $x^2 + y^2 = 25\\;(y \\ge 0)$, đơn vị mét. Một xe tải rộng $6\\text{ m}$ đi chính giữa cổng thì chiều cao tối đa của xe (tính bằng mét) là bao nhiêu?',
    '4',
    'Xe rộng $6\\text{ m}$ đi chính giữa chạm biên $x = \\pm 3$. Thay $x = 3$ vào $9 + y^2 = 25 \\Rightarrow y = 4\\text{ m}$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Cho điểm $A(2; 5)$ và điểm $M$ thuộc đường tròn $(C): (x + 2)^2 + (y - 2)^2 = 4$. Tìm giá trị nhỏ nhất của độ dài đoạn $AM$.',
    '3',
    'Tâm $I(-2; 2), R = 2$. Khoảng cách $IA = \\sqrt{(2 + 2)^2 + (5 - 2)^2} = 5$. Vậy $AM_{\\min} = IA - R = 5 - 2 = 3$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Tìm hoành độ của tâm đường tròn đi qua ba điểm $A(0; 1), B(2; 1), C(2; 5)$.',
    '1',
    'Vì $\\overrightarrow{AB} = (2; 0) \\perp \\overrightarrow{BC} = (0; 4)$, tam giác $ABC$ vuông tại $B$. Tâm đường tròn ngoại tiếp là trung điểm $AC$: $I(1; 3)$, có hoành độ bằng $1$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Trên mặt phẳng $Oxy$, điểm $M(x; y)$ chạy trên đường tròn $(C): (x - 1)^2 + (y - 2)^2 = 5$. Giá trị lớn nhất của biểu thức $P = x + 2y$ bằng bao nhiêu?',
    '10',
    'Gọi đường thẳng $d: x + 2y - P = 0$. Đường thẳng $d$ có điểm chung với $(C)$ khi và chỉ khi $d(I, d) \\le R \\Leftrightarrow \\frac{|1 + 4 - P|}{\\sqrt{5}} \\le \\sqrt{5} \\Leftrightarrow |P - 5| \\le 5 \\Leftrightarrow 0 \\le P \\le 10$. Vậy $P_{\\max} = 10$.', 'VAN_DUNG_CAO'));

  return [...qs, ...lesson21ExtraQuestions()];
}
