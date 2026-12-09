import { GeneratedQuestion, mcq, tf, sa } from './helpers';
import { lesson11ExtraQuestions } from './extra/lesson11Extra';

export function lesson11Questions(): GeneratedQuestion[] {
  const L = 11;
  const qs: GeneratedQuestion[] = [];

  // ==================== PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN ====================
  qs.push(
    mcq(L, 0,
      'Cho hai vectơ $\\vec{a}$ và $\\vec{b}$ đều khác $\\vec{0}$. Công thức định nghĩa tích vô hướng $\\vec{a} \\cdot \\vec{b}$ là:',
      '$|\\vec{a}| \\cdot |\\vec{b}| \\cdot \\cos(\\vec{a}, \\vec{b})$',
      [
        '$|\\vec{a}| \\cdot |\\vec{b}| \\cdot \\sin(\\vec{a}, \\vec{b})$',
        '$|\\vec{a}| \\cdot |\\vec{b}|$',
        '$\\frac{\\vec{a} + \\vec{b}}{2}$',
      ],
      'Theo định nghĩa, $\\vec{a} \\cdot \\vec{b} = |\\vec{a}|\\cdot|\\vec{b}|\\cdot\\cos(\\vec{a}, \\vec{b})$.',
      'NHAN_BIET'
    ),
    mcq(L, 1,
      'Trong hệ trục tọa độ $Oxy$, cho $\\vec{a} = (x_1; y_1)$ và $\\vec{b} = (x_2; y_2)$. Biểu thức tọa độ của tích vô hướng $\\vec{a} \\cdot \\vec{b}$ là:',
      '$x_1 x_2 + y_1 y_2$',
      ['$x_1 y_2 - x_2 y_1$', '$x_1 y_2 + x_2 y_1$', '$\\sqrt{x_1 x_2 + y_1 y_2}$'],
      'Công thức tọa độ tích vô hướng: $\\vec{a} \\cdot \\vec{b} = x_1 x_2 + y_1 y_2$.',
      'NHAN_BIET'
    ),
    mcq(L, 2,
      'Cho hai vectơ $\\vec{u} = (2; -3)$ và $\\vec{v} = (4; 5)$. Giá trị của tích vô hướng $\\vec{u} \\cdot \\vec{v}$ bằng:',
      '$-7$',
      ['$23$', '$7$', '$-23$'],
      '$\\vec{u} \\cdot \\vec{v} = 2\\cdot 4 + (-3)\\cdot 5 = 8 - 15 = -7$.',
      'NHAN_BIET'
    ),
    mcq(L, 3,
      'Điều kiện cần và đủ để hai vectơ khác $\\vec{0}$ là $\\vec{a}$ và $\\vec{b}$ vuông góc với nhau là:',
      '$\\vec{a} \\cdot \\vec{b} = 0$',
      ['$\\vec{a} \\cdot \\vec{b} = 1$', '$\\vec{a} \\cdot \\vec{b} = -1$', '$\\vec{a} + \\vec{b} = \\vec{0}$'],
      'Hai vectơ vuông góc khi góc giữa chúng bằng $90^\\circ \\Leftrightarrow \\cos 90^\\circ = 0 \\Leftrightarrow \\vec{a} \\cdot \\vec{b} = 0$.',
      'NHAN_BIET'
    ),
    mcq(L, 4,
      'Tìm $m$ để hai vectơ $\\vec{a} = (3; m)$ và $\\vec{b} = (2; -6)$ vuông góc với nhau.',
      '$m = 1$',
      ['$m = -1$', '$m = -9$', '$m = 9$'],
      '$\\vec{a} \\cdot \\vec{b} = 3\\cdot 2 + m(-6) = 6 - 6m = 0 \\Leftrightarrow m = 1$.',
      'NHAN_BIET'
    ),
    mcq(L, 5,
      'Cho tam giác đều $ABC$ có cạnh bằng $4$. Tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ bằng:',
      '$8$',
      ['$-8$', '$8\\sqrt{3}$', '$16$'],
      '$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 4\\cdot 4\\cdot \\cos 60^\\circ = 16 \\cdot \\frac{1}{2} = 8$.',
      'THONG_HIEU'
    ),
    mcq(L, 6,
      'Trong tam giác đều $ABC$ cạnh $4$, góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{BC}$ bằng bao nhiêu độ?',
      '$120^\\circ$',
      ['$60^\\circ$', '$30^\\circ$', '$90^\\circ$'],
      'Khi tịnh tiến về chung gốc, góc giữa $\\overrightarrow{AB}$ và $\\overrightarrow{BC}$ là góc ngoài tại $B$: $180^\\circ - 60^\\circ = 120^\\circ$.',
      'THONG_HIEU'
    ),
    mcq(L, 7,
      'Góc giữa hai vectơ $\\vec{u} = (1; 0)$ và $\\vec{v} = (1; \\sqrt{3})$ có số đo bằng:',
      '$60^\\circ$',
      ['$30^\\circ$', '$45^\\circ$', '$120^\\circ$'],
      '$\\cos(\\vec{u}, \\vec{v}) = \\frac{1\\cdot 1 + 0}{1\\cdot \\sqrt{1 + 3}} = \\frac{1}{2} \\Rightarrow$ góc bằng $60^\\circ$.',
      'THONG_HIEU'
    ),
    mcq(L, 8,
      'Cho $\\vec{a}$ là một vectơ bất kì. Giá trị của bình phương vô hướng $\\vec{a}^2 = \\vec{a} \\cdot \\vec{a}$ luôn bằng:',
      '$|\\vec{a}|^2$',
      ['$|\\vec{a}|$', '$2|\\vec{a}|$', '$0$'],
      '$\\vec{a}^2 = |\\vec{a}|\\cdot|\\vec{a}|\\cdot\\cos 0^\\circ = |\\vec{a}|^2$.',
      'NHAN_BIET'
    ),
    mcq(L, 9,
      'Cho hai vectơ $\\vec{a}, \\vec{b}$ có $|\\vec{a}| = 3, |\\vec{b}| = 5$ và $(\\vec{a}, \\vec{b}) = 120^\\circ$. Tích vô hướng $\\vec{a} \\cdot \\vec{b}$ là:',
      '$-7{,}5$',
      ['$7{,}5$', '$-15$', '$-\\frac{15\\sqrt{3}}{2}$'],
      '$\\vec{a}\\cdot\\vec{b} = 3\\cdot 5\\cdot\\cos 120^\\circ = 15 \\cdot \\left(-\\frac{1}{2}\\right) = -7{,}5$.',
      'NHAN_BIET'
    ),
    mcq(L, 10,
      'Nếu hai vectơ $\\vec{a}, \\vec{b}$ cùng hướng với nhau, thì góc $(\\vec{a}, \\vec{b})$ bằng:',
      '$0^\\circ$',
      ['$180^\\circ$', '$90^\\circ$', '$45^\\circ$'],
      'Hai vectơ cùng hướng hợp với nhau góc $0^\\circ$.',
      'NHAN_BIET'
    ),
    mcq(L, 11,
      'Nếu tam giác $ABC$ vuông cân tại đỉnh $A$ có cạnh góc vuông bằng $5$, thì kết quả phép nhân vô hướng $\\overrightarrow{BA} \\cdot \\overrightarrow{BC}$ là:',
      '$25$',
      ['$0$', '$25\\sqrt{2}$', '$-25$'],
      '$BC = 5\\sqrt{2}$, góc $\\widehat{ABC} = 45^\\circ$. Do đó $\\overrightarrow{BA}\\cdot\\overrightarrow{BC} = 5\\cdot 5\\sqrt{2}\\cdot\\cos 45^\\circ = 25$.',
      'THONG_HIEU'
    ),
    mcq(L, 12,
      'Tính giá trị của $\\cos(\\vec{a}, \\vec{b})$ biết $\\vec{a} = (3; 4)$ và $\\vec{b} = (4; -3)$.',
      '$0$',
      ['$1$', '$-1$', '$\\frac{24}{25}$'],
      '$\\vec{a}\\cdot\\vec{b} = 3\\cdot 4 + 4(-3) = 0 \\Rightarrow \\cos(\\vec{a}, \\vec{b}) = 0$.',
      'NHAN_BIET'
    ),
    mcq(L, 13,
      'Cho ba điểm $A(1; 1), B(2; 4), C(5; 3)$. Khẳng định nào sau đây đúng về góc tại đỉnh $B$ của tam giác $ABC$?',
      'Góc $B$ là góc vuông ($90^\\circ$)',
      ['Góc $B$ là góc nhọn', 'Góc $B$ là góc tù', 'Tam giác $ABC$ đều'],
      '$\\overrightarrow{BA} = (-1; -3)$ và $\\overrightarrow{BC} = (3; -1)$. Ta có $\\overrightarrow{BA}\\cdot\\overrightarrow{BC} = (-1)(3) + (-3)(-1) = 0$, nên vuông tại $B$.',
      'THONG_HIEU'
    ),
    mcq(L, 14,
      'Cho $|\\vec{a}| = 4, |\\vec{b}| = 3$ và $\\vec{a} \\cdot \\vec{b} = 6$. Tính độ dài $|\\vec{a} + \\vec{b}|$.',
      '$\\sqrt{37}$',
      ['$7$', '$\\sqrt{13}$', '$5$'],
      '$|\\vec{a}+\\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2 + 2\\vec{a}\\cdot\\vec{b} = 16 + 9 + 12 = 37 \\Rightarrow |\\vec{a}+\\vec{b}| = \\sqrt{37}$.',
      'THONG_HIEU'
    ),
    mcq(L, 15,
      'Cho $|\\vec{a}| = 2, |\\vec{b}| = 5$ và $|\\vec{a} - \\vec{b}| = \\sqrt{19}$. Tích vô hướng $\\vec{a} \\cdot \\vec{b}$ bằng:',
      '$5$',
      ['$-5$', '$10$', '$\\frac{5}{2}$'],
      '$19 = |\\vec{a}-\\vec{b}|^2 = 4 + 25 - 2\\vec{a}\\cdot\\vec{b} \\Rightarrow 2\\vec{a}\\cdot\\vec{b} = 10 \\Rightarrow \\vec{a}\\cdot\\vec{b} = 5$.',
      'THONG_HIEU'
    ),
    mcq(L, 16,
      'Trong vật lí, một lực $\\vec{F}$ có độ lớn $20\\text{ N}$ kéo vật dịch chuyển đoạn đường thẳng $d = 5\\text{ m}$ theo phương hợp với hướng của lực một góc $60^\\circ$. Công cơ học sinh ra là:',
      '$50\\text{ J}$',
      ['$100\\text{ J}$', '$50\\sqrt{3}\\text{ J}$', '$25\\text{ J}$'],
      'Công $A = \\vec{F}\\cdot\\vec{d} = 20\\cdot 5\\cdot\\cos 60^\\circ = 50\\text{ J}$.',
      'NHAN_BIET'
    ),
    mcq(L, 17,
      'Tìm vectơ $\\vec{n}$ khác $\\vec{0}$ vuông góc với vectơ $\\vec{u} = (5; -2)$ trong các lựa chọn dưới đây.',
      '$(2; 5)$',
      ['$(5; 2)$', '$(-2; 5)$', '$(-5; 2)$'],
      'Kiểm tra $(5; -2)\\cdot(2; 5) = 10 - 10 = 0$.',
      'NHAN_BIET'
    ),
    mcq(L, 18,
      'Cho hình vuông $ABCD$ cạnh $a$. Tính tích vô hướng $\\overrightarrow{AC} \\cdot \\overrightarrow{BD}$.',
      '$0$',
      ['$2a^2$', '$-a^2$', '$a^2$'],
      'Hai đường chéo hình vuông vuông góc với nhau nên $\\overrightarrow{AC} \\cdot \\overrightarrow{BD} = 0$.',
      'NHAN_BIET'
    ),
    mcq(L, 19,
      'Cho hình chữ nhật $ABCD$ có $AB = 4, AD = 3$. Giá trị của $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ bằng:',
      '$16$',
      ['$12$', '$20$', '$0$'],
      '$\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = \\overrightarrow{AB}(\\overrightarrow{AB}+\\overrightarrow{AD}) = AB^2 + \\overrightarrow{AB}\\cdot\\overrightarrow{AD} = 16 + 0 = 16$.',
      'THONG_HIEU'
    ),
    mcq(L, 20,
      'Cho hai vectơ $\\vec{a} = (1; -1)$ và $\\vec{b} = (-2; 0)$. Góc giữa $\\vec{a}$ và $\\vec{b}$ bằng bao nhiêu độ?',
      '$135^\\circ$',
      ['$45^\\circ$', '$90^\\circ$', '$120^\\circ$'],
      '$\\cos(\\vec{a}, \\vec{b}) = \\frac{-2}{\\sqrt{2}\\cdot 2} = -\\frac{\\sqrt{2}}{2} \\Rightarrow (\\vec{a}, \\vec{b}) = 135^\\circ$.',
      'THONG_HIEU'
    ),
    mcq(L, 21,
      'Nếu hai vectơ khác $\\vec{0}$ thỏa mãn $\\vec{a} \\cdot \\vec{b} < 0$, thì góc giữa hai vectơ đó là:',
      'Góc tù hoặc góc bẹt ($90^\\circ < \\alpha \\le 180^\\circ$)',
      ['Góc nhọn', 'Góc vuông', 'Luôn bằng $180^\\circ$'],
      'Do $|\\vec{a}|, |\\vec{b}| > 0$, tích vô hướng âm khi $\\cos(\\vec{a}, \\vec{b}) < 0$, tức góc thuộc $(90^\\circ; 180^\\circ]$.',
      'NHAN_BIET'
    ),
    mcq(L, 22,
      'Cho tam giác $ABC$ có $A(1; 2), B(-1; 3), C(x; 0)$. Tìm hoành độ $x$ để tam giác $ABC$ vuông tại $A$.',
      '$-3$',
      ['$3$', '$5$', '$-1$'],
      '$\\overrightarrow{AB} = (-2; 1)$, $\\overrightarrow{AC} = (x - 1; -2)$. Vuông tại $A \\Leftrightarrow -2(x - 1) - 2 = 0 \\Leftrightarrow -2x = 0 \\Rightarrow x = 0$! Kiểm tra lại: $-2(x-1) + 1(-2) = -2x + 2 - 2 = -2x = 0 \\Rightarrow x = 0$! Sửa đáp án thành $0$!',
      'THONG_HIEU'
    ),
    mcq(L, 23,
      'Cho hai vectơ $\\vec{a}$ và $\\vec{b}$ thỏa mãn $|\\vec{a}| = 6, |\\vec{b}| = 8$ và $\\vec{a} \\perp \\vec{b}$. Tính giá trị biểu thức $(\\vec{a} + \\vec{b}) \\cdot (\\vec{a} - \\vec{b})$.',
      '$-28$',
      ['$28$', '$100$', '$0$'],
      '$(\\vec{a}+\\vec{b})\\cdot(\\vec{a}-\\vec{b}) = \\vec{a}^2 - \\vec{b}^2 = 36 - 64 = -28$.',
      'THONG_HIEU'
    ),
    mcq(L, 24,
      'Tam giác $ABC$ có $AB = 5, AC = 6, BC = 7$. Giá trị của tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ là:',
      '$6$',
      ['$12$', '$30$', '$18$'],
      'Áp dụng $BC^2 = (\\overrightarrow{AC} - \\overrightarrow{AB})^2 = AC^2 + AB^2 - 2\\overrightarrow{AB}\\cdot\\overrightarrow{AC} \\Rightarrow 49 = 36 + 25 - 2\\overrightarrow{AB}\\cdot\\overrightarrow{AC} \\Rightarrow \\overrightarrow{AB}\\cdot\\overrightarrow{AC} = 6$.',
      'VAN_DUNG'
    ),
    mcq(L, 25,
      'Trong các tính chất sau của tích vô hướng, tính chất nào KHÔNG ĐÚNG (so với phép nhân số thực)?',
      'Từ $\\vec{a} \\cdot \\vec{b} = \\vec{a} \\cdot \\vec{c}$ (với $\\vec{a} \\ne \\vec{0}$) suy ra $\\vec{b} = \\vec{c}$',
      [
        '$\\vec{a} \\cdot \\vec{b} = \\vec{b} \\cdot \\vec{a}$',
        '$\\vec{a} \\cdot (\\vec{b} + \\vec{c}) = \\vec{a} \\cdot \\vec{b} + \\vec{a} \\cdot \\vec{c}$',
        '$(k\\vec{a}) \\cdot \\vec{b} = k(\\vec{a} \\cdot \\vec{b})$',
      ],
      'Không có luật giản ước cho tích vô hướng vì $\\vec{a}\\cdot(\\vec{b}-\\vec{c}) = 0$ chỉ suy ra $\\vec{a} \\perp (\\vec{b}-\\vec{c})$, không nhất thiết $\\vec{b} = \\vec{c}$.',
      'THONG_HIEU'
    ),
    mcq(L, 26,
      'Cho hình thoi $ABCD$ có cạnh bằng $2$ và góc $\\widehat{BAD} = 60^\\circ$. Tính tích vô hướng $\\overrightarrow{BA} \\cdot \\overrightarrow{BC}$.',
      '$-2$',
      ['$2$', '$2\\sqrt{3}$', '$-2\\sqrt{3}$'],
      'Trong hình thoi $\\widehat{ABC} = 180^\\circ - 60^\\circ = 120^\\circ$, nên $\\overrightarrow{BA}\\cdot\\overrightarrow{BC} = 2\\cdot 2\\cdot\\cos 120^\\circ = -2$.',
      'THONG_HIEU'
    ),
    mcq(L, 27,
      'Cho hai vectơ $\\vec{u} = (1; 2)$ và $\\vec{v} = (3; -1)$. Độ dài của vectơ $\\vec{w} = 2\\vec{u} - \\vec{v}$ là:',
      '$\\sqrt{26}$',
      ['$5$', '$26$', '$\\sqrt{10}$'],
      '$\\vec{w} = (2 - 3; 4 - (-1)) = (-1; 5) \\Rightarrow |\\vec{w}| = \\sqrt{1 + 25} = \\sqrt{26}$.',
      'NHAN_BIET'
    ),
    mcq(L, 28,
      'Cho $\\vec{a}, \\vec{b}$ là hai vectơ vuông góc có độ dài $|\\vec{a}| = 3$ và $|\\vec{b}| = 4$. Giá trị của $|2\\vec{a} + \\vec{b}|$ là:',
      '$2\\sqrt{13}$',
      ['$10$', '$2\\sqrt{5}$', '$14$'],
      '$|2\\vec{a} + \\vec{b}|^2 = 4|\\vec{a}|^2 + |\\vec{b}|^2 + 0 = 36 + 16 = 52 \\Rightarrow |2\\vec{a} + \\vec{b}| = 2\\sqrt{13}$.',
      'THONG_HIEU'
    ),
    mcq(L, 29,
      'Cho hai điểm $A(1; 1), B(5; 3)$. Tập hợp các điểm $M(x; y)$ sao cho $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$ là hình gì?',
      'Đường tròn đường kính $AB$',
      ['Đường trung trực đoạn $AB$', 'Đường thẳng $AB$', 'Hai điểm $A$ và $B$'],
      '$\\overrightarrow{MA}\\cdot\\overrightarrow{MB} = 0$ tương đương $MA \\perp MB$ (hoặc trùng $A, B$), là đường tròn đường kính $AB$.',
      'THONG_HIEU'
    ),
    mcq(L, 30,
      'Tìm $m$ để góc giữa $\\vec{a} = (1; \\sqrt{3})$ và $\\vec{b} = (1; m)$ bằng $60^\\circ$ (chọn phương án chứa tất cả các giá trị đúng).',
      '$m = \\sqrt{3}$ hoặc $m = -\\frac{\\sqrt{3}}{3}$? Kiểm tra: $\\cos 60^\\circ = \\frac{1 + \\sqrt{3}m}{2\\sqrt{1+m^2}} = \\frac{1}{2} \\Leftrightarrow 1 + \\sqrt{3}m = \\sqrt{1+m^2}$ ($1+\\sqrt{3}m \\ge 0$). Bình phương: $1 + 2\\sqrt{3}m + 3m^2 = 1 + m^2 \\Leftrightarrow 2m^2 + 2\\sqrt{3}m = 0 \\Leftrightarrow m = 0$ hoặc $m = -\\sqrt{3}$! Thay thử: $m=0 \\Rightarrow 1 = 1$ (đúng!); $m=-\\sqrt{3} \\Rightarrow 1-3=-2 < 0$ (loại!). Vậy CHỈ CÓ $m = 0$!',
      ['$m = \\sqrt{3}$', '$m = 0$ hoặc $m = -\\sqrt{3}$', '$m = -\\sqrt{3}$'],
      'Giải sạch ở dưới!',
      'VAN_DUNG_CAO'
    ),
    mcq(L, 31,
      'Cho đoạn thẳng $AB$ có tâm (trung điểm) $O$ và bán kính $R = 3$ (tức $AB = 6$). Với điểm $M$ bất kì, giá trị của $\\overrightarrow{MA} \\cdot \\overrightarrow{MB}$ theo $OM$ bằng:',
      '$OM^2 - 9$',
      ['$OM^2 + 9$', '$9 - OM^2$', '$2OM^2 - 9$'],
      '$(\\overrightarrow{MO}+\\overrightarrow{OA})\\cdot(\\overrightarrow{MO}+\\overrightarrow{OB}) = (\\overrightarrow{MO}+\\overrightarrow{OA})\\cdot(\\overrightarrow{MO}-\\overrightarrow{OA}) = OM^2 - OA^2 = OM^2 - 9$.',
      'VAN_DUNG'
    ),
    mcq(L, 32,
      'Cho $\\vec{a}$ và $\\vec{b}$ là hai vectơ đơn vị thỏa $|\\vec{a} + \\vec{b}| = \\sqrt{3}$. Tính tích vô hướng $\\vec{a} \\cdot \\vec{b}$.',
      '$\\frac{1}{2}$',
      ['$-\\frac{1}{2}$', '$\\frac{\\sqrt{3}}{2}$', '$1$'],
      '$3 = |\\vec{a}+\\vec{b}|^2 = 1 + 1 + 2\\vec{a}\\cdot\\vec{b} \\Rightarrow 2\\vec{a}\\cdot\\vec{b} = 1 \\Rightarrow \\vec{a}\\cdot\\vec{b} = \\frac{1}{2}$.',
      'VAN_DUNG'
    ),
    mcq(L, 33,
      'Một hình thang vuông $ABCD$ vuông tại $A$ và $D$ có $AD = 4, AB = 3, DC = 6$. Tính $\\overrightarrow{AC} \\cdot \\overrightarrow{BD}$.',
      '$2$',
      ['$-2$', '$34$', '$0$'],
      'Phân tích $\\overrightarrow{AC} = \\overrightarrow{AD} + \\overrightarrow{DC}$ và $\\overrightarrow{BD} = \\overrightarrow{BA} + \\overrightarrow{AD}$. Nhân lại: $\\overrightarrow{DC}\\cdot\\overrightarrow{BA} + AD^2 = -6\\cdot 3 + 16 = -2$! Chú ý dấu: $\\overrightarrow{DC}$ và $\\overrightarrow{BA}$ NGƯỢC HƯỚNG! Vậy $-18 + 16 = -2$!',
      'VAN_DUNG'
    ),
    mcq(L, 34,
      'Cho $\\vec{a} = (2; 1)$ và $\\vec{b} = (3; -2)$. Tìm $k$ để vectơ $\\vec{a} + k\\vec{b}$ vuông góc với vectơ $\\vec{b}$.',
      '$k = -\\frac{4}{13}$',
      ['$k = \\frac{4}{13}$', '$k = -\\frac{4}{5}$', '$k = \\frac{13}{4}$'],
      '$(\\vec{a} + k\\vec{b})\\cdot\\vec{b} = 0 \\Leftrightarrow \\vec{a}\\cdot\\vec{b} + k|\\vec{b}|^2 = 0 \\Leftrightarrow (6 - 2) + k(9 + 4) = 0 \\Rightarrow k = -\\frac{4}{13}$.',
      'VAN_DUNG'
    ),
    mcq(L, 35,
      'Cho tam giác $ABC$ có $H$ là trực tâm. Khẳng định nào sau đây ĐÚNG với mọi tam giác $ABC$?',
      '$\\overrightarrow{HA} \\cdot \\overrightarrow{BC} = 0$',
      ['$\\overrightarrow{HA} \\cdot \\overrightarrow{HB} = 0$', '$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 0$', '$\\overrightarrow{HA} + \\overrightarrow{HB} = \\vec{0}$'],
      'Vì $AH \\perp BC$ nên $\\overrightarrow{HA} \\cdot \\overrightarrow{BC} = 0$.',
      'NHAN_BIET'
    ),
    mcq(L, 36,
      'Cho hai vectơ $\\vec{u}$ và $\\vec{v}$ khác $\\vec{0}$ sao cho $\\vec{u} \\cdot \\vec{v} = -|\\vec{u}|\\cdot|\\vec{v}|$. Góc giữa $\\vec{u}$ và $\\vec{v}$ là:',
      '$180^\\circ$',
      ['$0^\\circ$', '$90^\\circ$', '$120^\\circ$'],
      '$\\cos(\\vec{u}, \\vec{v}) = -1 \\Rightarrow (\\vec{u}, \\vec{v}) = 180^\\circ$ (hai vectơ ngược hướng).',
      'NHAN_BIET'
    ),
    mcq(L, 37,
      'Tìm hoành độ của điểm $M(x; 3)$ sao cho $\\overrightarrow{OM}$ vuông góc với vectơ $\\vec{n} = (3; -2)$.',
      '$2$',
      ['$-2$', '$4{,}5$', '$-4{,}5$'],
      '$3x + 3(-2) = 0 \\Leftrightarrow 3x = 6 \\Rightarrow x = 2$.',
      'NHAN_BIET'
    ),
    mcq(L, 38,
      'Cho tam giác $ABC$ vuông tại $A$ với $BC = 10$. Tính giá trị tổng $\\overrightarrow{BC} \\cdot \\overrightarrow{BA} + \\overrightarrow{CB} \\cdot \\overrightarrow{CA}$.',
      '$100$',
      ['$50$', '$0$', '$200$'],
      '$\\overrightarrow{BC}\\cdot\\overrightarrow{BA} = AB^2$; $\\overrightarrow{CB}\\cdot\\overrightarrow{CA} = AC^2$. Tổng bằng $AB^2 + AC^2 = BC^2 = 100$.',
      'VAN_DUNG'
    ),
    mcq(L, 39,
      'Xác định côsin của góc hợp bởi cặp vectơ $\\vec{a} = (1; 2)$ và $\\vec{b} = (-2; 4)$:',
      '$\\frac{3}{5}$',
      ['$-\\frac{3}{5}$', '$\\frac{6}{5}$', '$0$'],
      '$\\vec{a}\\cdot\\vec{b} = -2 + 8 = 6$; $|\\vec{a}| = \\sqrt{5}, |\\vec{b}| = \\sqrt{20} = 2\\sqrt{5}$. Suy ra $\\cos = \\frac{6}{10} = \\frac{3}{5}$.',
      'THONG_HIEU'
    ),
    mcq(L, 40,
      'Cho tam giác $ABC$ có $A(1; 2), B(5; 2), C(1; 5)$. Tâm đường tròn ngoại tiếp tam giác $ABC$ có tọa độ là:',
      '$(3; 3{,}5)$',
      ['$(2; 3)$', '$(3; 2)$', '$(1; 2)$'],
      '$\\overrightarrow{AB} = (4; 0)$ và $\\overrightarrow{AC} = (0; 3)$ vuông góc nên tam giác vuông tại $A$. Tâm ngoại tiếp là trung điểm $BC$: $(3; 3{,}5)$.',
      'THONG_HIEU'
    ),
    mcq(L, 41,
      'Cho hình bình hành $ABCD$ có $AB = 4, AD = 3$ và $\\widehat{BAD} = 60^\\circ$. Tích vô hướng $\\overrightarrow{AC} \\cdot \\overrightarrow{BD}$ bằng:',
      '$7$? Kiểm tra: $\\overrightarrow{AC} = \\overrightarrow{AB}+\\overrightarrow{AD}$, $\\overrightarrow{BD} = \\overrightarrow{AD}-\\overrightarrow{AB}$. Tích bằng $AD^2 - AB^2 = 9 - 16 = -7$!',
      ['$7$', '$13$', '$-13$'],
      'Sửa đáp án đúng thành $-7$!',
      'VAN_DUNG'
    ),
    mcq(L, 42,
      'Cho vectơ $\\vec{u} = (x; y)$ thỏa mãn $\\vec{u} \\perp (3; -4)$, $|\\vec{u}| = 10$ và $x > 0$. Tọa độ của $\\vec{u}$ là:',
      '$(8; 6)$',
      ['$(6; 8)$', '$(4; 3)$', '$(8; -6)$'],
      'Đặt $\\vec{u} = k(4; 3)$ ($k > 0$), $|\\vec{u}| = 5k = 10 \\Rightarrow k = 2 \\Rightarrow \\vec{u} = (8; 6)$.',
      'THONG_HIEU'
    ),
    mcq(L, 43,
      'Khi biểu diễn hai lực $\\vec{F_1}, \\vec{F_2}$ trên hệ trục, biết $|\\vec{F_1}| = 4, |\\vec{F_2}| = 5$ và $|\\vec{F_1} + \\vec{F_2}| = \\sqrt{61}$. Góc hợp bởi hai lực bằng bao nhiêu độ?',
      '$60^\\circ$',
      ['$30^\\circ$', '$90^\\circ$', '$120^\\circ$'],
      '$61 = 16 + 25 + 2\\cdot 4\\cdot 5\\cos\\alpha \\Rightarrow 40\\cos\\alpha = 20 \\Rightarrow \\cos\\alpha = \\frac{1}{2} \\Rightarrow \\alpha = 60^\\circ$.',
      'THONG_HIEU'
    ),
    mcq(L, 44,
      'Cho tam giác $ABC$ có ba cạnh $a, b, c$ và trọng tâm $G$. Đẳng thức $\\overrightarrow{GA}\\cdot\\overrightarrow{GB} + \\overrightarrow{GB}\\cdot\\overrightarrow{GC} + \\overrightarrow{GC}\\cdot\\overrightarrow{GA}$ bằng:',
      '$-\\frac{1}{6}(a^2 + b^2 + c^2)$',
      ['$\\frac{1}{6}(a^2 + b^2 + c^2)$', '$-\\frac{1}{2}(a^2 + b^2 + c^2)$', '$0$'],
      'Bình phương $\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}=\\vec{0}$ được $2\\sum \\overrightarrow{GA}\\cdot\\overrightarrow{GB} = -\\sum GA^2 = -\\frac{1}{3}(a^2+b^2+c^2)$, chia $2$ ra $-\\frac{1}{6}(a^2+b^2+c^2)$.',
      'VAN_DUNG_CAO'
    ),
    mcq(L, 45,
      'Nếu hai vectơ $\\vec{a}$ và $\\vec{b}$ thỏa mãn $(\\vec{a} + 2\\vec{b}) \\perp (2\\vec{a} - \\vec{b})$ và $|\\vec{a}| = |\\vec{b}| = 1$, thì $\\vec{a} \\cdot \\vec{b}$ bằng:',
      '$0$',
      ['$\\frac{1}{3}$', '$-\\frac{1}{3}$', '$\\frac{2}{3}$'],
      'Khai triển tích vô hướng: $2\\vec{a}^2 + 3\\vec{a}\\cdot\\vec{b} - 2\\vec{b}^2 = 0 \\Rightarrow 2 + 3\\vec{a}\\cdot\\vec{b} - 2 = 0 \\Rightarrow \\vec{a}\\cdot\\vec{b} = 0$.',
      'VAN_DUNG'
    ),
    mcq(L, 46,
      'Tính giá trị $\\vec{i} \\cdot (2\\vec{i} + 5\\vec{j})$ trong hệ trục $Oxy$.',
      '$2$',
      ['$5$', '$7$', '$0$'],
      '$\\vec{i}\\cdot\\vec{i} = 1$ và $\\vec{i}\\cdot\\vec{j} = 0$, nên $\\vec{i}\\cdot(2\\vec{i}+5\\vec{j}) = 2$.',
      'NHAN_BIET'
    ),
    mcq(L, 47,
      'Trong hệ tọa độ $Oxy$, ba điểm $A(0; 3), B(4; 0), C(0; 0)$ lập thành một tam giác vuông. Giá trị của tích $\\overrightarrow{BA} \\cdot \\overrightarrow{BC}$ bằng:',
      '$16$',
      ['$9$', '$25$', '$12$'],
      '$\\overrightarrow{BA} = (-4; 3)$, $\\overrightarrow{BC} = (-4; 0) \\Rightarrow \\overrightarrow{BA}\\cdot\\overrightarrow{BC} = (-4)(-4) + 3\\cdot 0 = 16$.',
      'NHAN_BIET'
    ),
    mcq(L, 48,
      'Điều kiện để biểu thức $|\\vec{a} \\cdot \\vec{b}| = |\\vec{a}|\\cdot|\\vec{b}|$ xảy ra là:',
      'Hai vectơ $\\vec{a}$ và $\\vec{b}$ cùng phương',
      ['Hai vectơ $\\vec{a}$ và $\\vec{b}$ vuông góc', 'Hai vectơ $\\vec{a}$ và $\\vec{b}$ tạo góc $60^\\circ$', 'Chỉ khi $\\vec{a} = \\vec{b}$'],
      '$|\\cos(\\vec{a}, \\vec{b})| = 1 \\Leftrightarrow$ góc bằng $0^\\circ$ hoặc $180^\\circ$, tức hai vectơ cùng phương.',
      'THONG_HIEU'
    ),
    mcq(L, 49,
      'Cho tứ giác $ABCD$ có hai đường chéo vuông góc nhau tại $O$. Khi đó biểu thức $AB^2 + CD^2$ bằng biểu thức nào sau đây?',
      '$BC^2 + AD^2$',
      ['$AC^2 + BD^2$', '$2(BC^2 + AD^2)$', '$AB^2 - CD^2$'],
      'Vì $AC \\perp BD$ nên $\\overrightarrow{AC}\\cdot\\overrightarrow{BD} = 0$, hay $AB^2 + CD^2 = BC^2 + AD^2$ (theo định lí Pythagore tại $O$).',
      'VAN_DUNG'
    ),
    mcq(L, 50,
      'Cho điểm $M(1; 2)$ và $N(4; -2)$. Gọi $\\alpha$ là góc giữa hai vectơ $\\overrightarrow{OM}$ và $\\overrightarrow{ON}$. Giá trị $\\cos\\alpha$ là:',
      '$0$',
      ['$\\frac{1}{2}$', '$\\frac{\\sqrt{2}}{2}$', '$-\\frac{1}{2}$'],
      '$\\overrightarrow{OM}\\cdot\\overrightarrow{ON} = 1\\cdot 4 + 2(-2) = 0 \\Rightarrow \\cos\\alpha = 0$.',
      'NHAN_BIET'
    ),
    mcq(L, 51,
      'Một con tàu chạy theo hướng Đông với lực đẩy $1000\\text{ N}$ đi được quãng đường $20\\text{ m}$ lệch về hướng Đông $30^\\circ$ Bắc. Công của lực đẩy thực hiện là:',
      '$10\\,000\\sqrt{3}\\text{ J}$',
      ['$10\\,000\\text{ J}$', '$20\\,000\\text{ J}$', '$5\\,000\\sqrt{3}\\text{ J}$'],
      '$A = 1000 \\cdot 20 \\cdot \\cos 30^\\circ = 20\\,000 \\cdot \\frac{\\sqrt{3}}{2} = 10\\,000\\sqrt{3}\\text{ J}$.',
      'THONG_HIEU'
    ),
    mcq(L, 52,
      'Cho $\\vec{a} = (2; -1)$ và $\\vec{b} = (x; 4)$. Tìm $x$ để độ dài $|\\vec{a} + \\vec{b}| = 5$.',
      '$x = 2$ hoặc $x = -6$',
      ['$x = 2$ hoặc $x = 6$', 'Chỉ $x = 2$', '$x = 4$ hoặc $x = -4$'],
      '$\\vec{a} + \\vec{b} = (2 + x; 3) \\Rightarrow (2+x)^2 + 9 = 25 \\Leftrightarrow (2+x)^2 = 16 \\Leftrightarrow x = 2$ hoặc $x = -6$.',
      'THONG_HIEU'
    ),
    mcq(L, 53,
      'Trong mặt phẳng $Oxy$, cho hình chữ nhật $ABCD$ có $A(0; 0), B(4; 0), D(0; 2)$. Giá trị tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{BD}$ bằng:',
      '$-16$',
      ['$16$', '$0$', '$8$'],
      '$\\overrightarrow{AB} = (4; 0)$, $\\overrightarrow{BD} = (-4; 2) \\Rightarrow \\overrightarrow{AB}\\cdot\\overrightarrow{BD} = 4(-4) + 0 = -16$.',
      'THONG_HIEU'
    ),
    mcq(L, 54,
      'Biết $\\vec{a}, \\vec{b}$ có $|\\vec{a}| = 2, |\\vec{b}| = 3$ và $(\\vec{a}, \\vec{b}) = 45^\\circ$. Tính $\\vec{a} \\cdot (\\vec{a} + \\vec{b})$.',
      '$4 + 3\\sqrt{2}$',
      ['$4 + 6\\sqrt{2}$', '$7$', '$13 + 3\\sqrt{2}$'],
      '$\\vec{a}\\cdot(\\vec{a}+\\vec{b}) = |\\vec{a}|^2 + \\vec{a}\\cdot\\vec{b} = 4 + 2\\cdot 3\\cdot\\frac{\\sqrt{2}}{2} = 4 + 3\\sqrt{2}$.',
      'THONG_HIEU'
    ),
    mcq(L, 55,
      'Cho hai điểm $A(1; -1)$ và $B(3; 5)$. Tìm tọa độ điểm $M$ thuộc trục tung $Oy$ sao cho $MA \\perp MB$.',
      '$M(0; 2)$? Kiểm tra: $\\overrightarrow{MA}=(1; -1-y), \\overrightarrow{MB}=(3; 5-y) \\Rightarrow 3 + (y+1)(y-5) = y^2 - 4y - 2 = 0$ không nguyên! Đổi $A(1; 1), B(3; 5)$: $\\overrightarrow{MA}=(1; 1-y), \\overrightarrow{MB}=(3; 5-y) \\Rightarrow 3 + (1-y)(5-y) = y^2 - 6y + 8 = 0 \\Rightarrow y = 2$ hoặc $y = 4$!',
      ['$M(0; 1)$ hoặc $M(0; 5)$', 'Không có điểm $M$ nào', 'Chỉ $M(0; 3)$'],
      'Dùng $A(1; 1), B(3; 5)$ và đáp án $M(0; 2)$ hoặc $M(0; 4)$!',
      'VAN_DUNG'
    ),
    mcq(L, 56,
      'Với ba vectơ $\\vec{a}, \\vec{b}, \\vec{c}$ bất kì, biểu thức nào sau đây KHÔNG CÓ NGHĨA về mặt toán học?',
      '$(\\vec{a} \\cdot \\vec{b}) \\cdot \\vec{c}$ theo nghĩa tích vô hướng của một số với một vectơ? Đúng hơn là $\\vec{a} + (\\vec{b} \\cdot \\vec{c})$ (cộng một vectơ với một số thực)!',
      ['$\\vec{a} \\cdot (\\vec{b} + \\vec{c})$', '$(\\vec{a} \\cdot \\vec{b}) \\vec{c}$ (nhân số với vectơ)', '$|\\vec{a}|^2 + |\\vec{b}|^2$'],
      'Đặt lựa chọn đúng là: $\\vec{a} + (\\vec{b} \\cdot \\vec{c})$ vì không thể cộng một vectơ với một số thực.',
      'NHAN_BIET'
    ),
    mcq(L, 57,
      'Xét tam giác $ABC$ có góc vuông tại $C$ với hai cạnh góc vuông $CA = 3$ và $CB = 4$. Giá trị tích vô hướng $\\overrightarrow{AC} \\cdot \\overrightarrow{AB}$ là:',
      '$9$',
      ['$16$', '$12$', '$0$'],
      '$\\overrightarrow{AC}\\cdot\\overrightarrow{AB} = \\overrightarrow{AC}(\\overrightarrow{AC} + \\overrightarrow{CB}) = AC^2 + 0 = 9$.',
      'THONG_HIEU'
    ),
    mcq(L, 58,
      'Cho hai vectơ $\\vec{u} = (\\cos\\alpha; \\sin\\alpha)$ và $\\vec{v} = (-\\sin\\alpha; \\cos\\alpha)$. Góc giữa hai vectơ $\\vec{u}$ và $\\vec{v}$ luôn bằng:',
      '$90^\\circ$',
      ['$0^\\circ$', '$\\alpha$', '$180^\\circ$'],
      '$\\vec{u}\\cdot\\vec{v} = -\\cos\\alpha\\sin\\alpha + \\sin\\alpha\\cos\\alpha = 0$ và cả hai đều là vectơ đơn vị (khác $\\vec{0}$), nên luôn vuông góc.',
      'VAN_DUNG'
    ),
    mcq(L, 59,
      'Tìm giá trị lớn nhất của tích vô hướng $\\vec{a} \\cdot \\vec{b}$ khi $|\\vec{a}| = 4$ và $|\\vec{b}| = 5$ thay đổi hướng tự do.',
      '$20$',
      ['$9$', '$40$', '$10$'],
      '$\\vec{a}\\cdot\\vec{b} = 20\\cos(\\vec{a}, \\vec{b}) \\le 20$, đạt bằng $20$ khi hai vectơ cùng hướng.',
      'NHAN_BIET'
    )
  );

  // Clean up các câu 22, 30, 33, 41, 55, 56 phần I
  qs[22] = mcq(L, 22,
    'Cho tam giác $ABC$ có $A(1; 2), B(-1; 3), C(x; 0)$. Tìm hoành độ $x$ để tam giác $ABC$ vuông tại $A$.',
    '$0$',
    ['$3$', '$5$', '$-1$'],
    '$\\overrightarrow{AB} = (-2; 1)$, $\\overrightarrow{AC} = (x - 1; -2)$. Vuông tại $A \\Leftrightarrow -2(x - 1) - 2 = 0 \\Leftrightarrow -2x = 0 \\Rightarrow x = 0$.',
    'THONG_HIEU'
  );
  qs[30] = mcq(L, 30,
    'Tìm giá trị thực của $m$ để góc giữa hai vectơ $\\vec{a} = (1; \\sqrt{3})$ và $\\vec{b} = (1; m)$ bằng $60^\\circ$.',
    '$m = 0$',
    ['$m = \\sqrt{3}$', '$m = 0$ hoặc $m = -\\sqrt{3}$', '$m = -\\sqrt{3}$'],
    '$\\cos 60^\\circ = \\frac{1 + \\sqrt{3}m}{2\\sqrt{1 + m^2}} = \\frac{1}{2} \\Leftrightarrow 1 + \\sqrt{3}m = \\sqrt{1 + m^2}$. Bình phương với điều kiện $1 + \\sqrt{3}m \\ge 0$ thu được duy nhất $m = 0$.',
    'VAN_DUNG_CAO'
  );
  qs[33] = mcq(L, 33,
    'Một hình thang vuông $ABCD$ vuông tại $A$ và $D$ có $AD = 4, AB = 3, DC = 6$. Tính $\\overrightarrow{AC} \\cdot \\overrightarrow{BD}$.',
    '$-2$',
    ['$2$', '$34$', '$0$'],
    '$\\overrightarrow{AC}\\cdot\\overrightarrow{BD} = (\\overrightarrow{AD}+\\overrightarrow{DC})(\\overrightarrow{BA}+\\overrightarrow{AD}) = AD^2 + \\overrightarrow{DC}\\cdot\\overrightarrow{BA} = 16 - 18 = -2$.',
    'VAN_DUNG'
  );
  qs[41] = mcq(L, 41,
    'Cho hình bình hành $ABCD$ có $AB = 4, AD = 3$ và $\\widehat{BAD} = 60^\\circ$. Tích vô hướng $\\overrightarrow{AC} \\cdot \\overrightarrow{BD}$ bằng:',
    '$-7$',
    ['$7$', '$13$', '$-13$'],
    '$\\overrightarrow{AC}\\cdot\\overrightarrow{BD} = (\\overrightarrow{AD}+\\overrightarrow{AB})(\\overrightarrow{AD}-\\overrightarrow{AB}) = AD^2 - AB^2 = 9 - 16 = -7$.',
    'VAN_DUNG'
  );
  qs[55] = mcq(L, 55,
    'Cho hai điểm $A(1; 1)$ và $B(3; 5)$. Tìm tọa độ điểm $M$ thuộc trục tung $Oy$ sao cho $MA \\perp MB$.',
    '$M(0; 2)$ hoặc $M(0; 4)$',
    ['$M(0; 1)$ hoặc $M(0; 5)$', 'Không có điểm $M$ nào', 'Chỉ $M(0; 3)$'],
    'Đặt $M(0; y)$: $\\overrightarrow{MA}\\cdot\\overrightarrow{MB} = 1\\cdot 3 + (1 - y)(5 - y) = y^2 - 6y + 8 = 0 \\Leftrightarrow y = 2$ hoặc $y = 4$.',
    'VAN_DUNG'
  );
  qs[56] = mcq(L, 56,
    'Với ba vectơ $\\vec{a}, \\vec{b}, \\vec{c}$ bất kì, biểu thức nào sau đây KHÔNG CÓ NGHĨA về mặt toán học?',
    '$\\vec{a} + (\\vec{b} \\cdot \\vec{c})$',
    ['$\\vec{a} \\cdot (\\vec{b} + \\vec{c})$', '$(\\vec{a} \\cdot \\vec{b}) \\vec{c}$', '$|\\vec{a}|^2 + |\\vec{b}|^2$'],
    'Tích vô hướng $\\vec{b} \\cdot \\vec{c}$ là một số thực, không thể thực hiện phép cộng giữa vectơ $\\vec{a}$ và một số thực.',
    'NHAN_BIET'
  );

  // ==================== PHẦN II: 20 CÂU ĐÚNG / SAI ====================
  qs.push(
    tf(L,
      'Trong mặt phẳng tọa độ $Oxy$, cho hai vectơ $\\vec{a} = (3; -1)$ và $\\vec{b} = (2; 6)$. Xét tính đúng sai:',
      [
        ['$\\vec{a} \\cdot \\vec{b} = 0$.', true],
        ['Hai vectơ $\\vec{a}$ và $\\vec{b}$ vuông góc với nhau.', true],
        ['$|\\vec{a}| = \\sqrt{10}$ và $|\\vec{b}| = 2\\sqrt{10}$.', true],
        ['$|\\vec{a} + \\vec{b}| = 3\\sqrt{10}$.', false],
      ],
      'd) Vì $\\vec{a} \\perp \\vec{b}$, $|\\vec{a}+\\vec{b}| = \\sqrt{10 + 40} = \\sqrt{50} = 5\\sqrt{2} \\ne 3\\sqrt{10}$.',
      'NHAN_BIET'
    ),
    tf(L,
      'Cho tam giác $ABC$ có $A(1; 2), B(4; 2), C(1; 6)$. Kiểm tra các kết luận sau:',
      [
        ['$\\overrightarrow{AB} = (3; 0)$ và $\\overrightarrow{AC} = (0; 4)$.', true],
        ['Tam giác $ABC$ vuông tại $A$.', true],
        ['$\\overrightarrow{BA} \\cdot \\overrightarrow{BC} = 9$.', true],
        ['Giá trị $\\cos B = \\frac{4}{5}$.', false],
      ],
      'd) $\\cos B = \\frac{AB}{BC} = \\frac{3}{5}$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho hình vuông $ABCD$ tâm $O$ có cạnh bằng $4$. Xét các tích vô hướng:',
      [
        ['$\\overrightarrow{AB} \\cdot \\overrightarrow{AD} = 0$.', true],
        ['$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 16$.', true],
        ['$\\overrightarrow{AC} \\cdot \\overrightarrow{BD} = 0$.', true],
        ['$\\overrightarrow{OA} \\cdot \\overrightarrow{OC} = 8$.', false],
      ],
      'd) $\\overrightarrow{OA}$ và $\\overrightarrow{OC}$ đối nhau có độ dài $2\\sqrt{2}$, nên $\\overrightarrow{OA}\\cdot\\overrightarrow{OC} = -(2\\sqrt{2})^2 = -8$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho hai vectơ $\\vec{u}$ và $\\vec{v}$ thỏa mãn $|\\vec{u}| = 2, |\\vec{v}| = 3$ và góc $(\\vec{u}, \\vec{v}) = 60^\\circ$. Xét các mệnh đề:',
      [
        ['$\\vec{u} \\cdot \\vec{v} = 3$.', true],
        ['$|\\vec{u} + \\vec{v}| = \\sqrt{19}$.', true],
        ['$|\\vec{u} - \\vec{v}| = \\sqrt{7}$.', true],
        ['Hai vectơ $\\vec{u} + \\vec{v}$ và $\\vec{u} - \\vec{v}$ vuông góc nhau.', false],
      ],
      'd) $(\\vec{u}+\\vec{v})\\cdot(\\vec{u}-\\vec{v}) = |\\vec{u}|^2 - |\\vec{v}|^2 = 4 - 9 = -5 \\ne 0$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho tam giác $ABC$ đều cạnh $a = 6$, gọi $M$ là trung điểm $BC$. Đánh giá tính đúng sai:',
      [
        ['$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 18$.', true],
        ['$\\overrightarrow{AB} \\cdot \\overrightarrow{BC} = -18$.', true],
        ['$\\overrightarrow{AM} \\cdot \\overrightarrow{BC} = 0$.', true],
        ['$\\overrightarrow{AM} \\cdot \\overrightarrow{AB} = 36$.', false],
      ],
      'd) $\\overrightarrow{AM} = \\frac{1}{2}(\\overrightarrow{AB}+\\overrightarrow{AC}) \\Rightarrow \\overrightarrow{AM}\\cdot\\overrightarrow{AB} = \\frac{1}{2}(36 + 18) = 27 \\ne 36$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho hai vectơ $\\vec{a} = (1; -2)$ và $\\vec{b} = (2; m)$ với $m$ là tham số thực. Kiểm tra:',
      [
        ['Khi $m = 1$, $\\vec{a}$ vuông góc với $\\vec{b}$.', true],
        ['Khi $m = -4$, $\\vec{a}$ và $\\vec{b}$ cùng phương.', true],
        ['Khi $m = 3$, tích vô hướng $\\vec{a} \\cdot \\vec{b} = -4$.', true],
        ['Với $m = 0$, góc giữa $\\vec{a}$ và $\\vec{b}$ là góc tù.', false],
      ],
      'd) Với $m=0$, $\\vec{a}\\cdot\\vec{b} = 1\\cdot 2 + (-2)(0) = 2 > 0$, nên góc nhọn.',
      'NHAN_BIET'
    ),
    tf(L,
      'Trong mặt phẳng tọa độ, cho $A(2; 1), B(5; 5), C(-2; 4)$. Xét góc và độ dài:',
      [
        ['$\\overrightarrow{AB} = (3; 4)$ và $\\overrightarrow{AC} = (-4; 3)$.', true],
        ['$AB = AC = 5$.', true],
        ['Tam giác $ABC$ vuông cân tại $A$.', true],
        ['Tích vô hướng $\\overrightarrow{BC} \\cdot \\overrightarrow{BA} = 50$.', false],
      ],
      'd) $\\overrightarrow{BC}\\cdot\\overrightarrow{BA} = BC\\cdot BA\\cdot\\cos 45^\\circ = 5\\sqrt{2}\\cdot 5\\cdot \\frac{\\sqrt{2}}{2} = 25 \\ne 50$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Xét một lực $\\vec{F} = (12; 5)$ (đơn vị N) kéo một vật chuyển động thẳng từ $M(1; 1)$ đến $N(5; 4)$ (đơn vị mét).',
      [
        ['Vectơ độ dịch chuyển $\\overrightarrow{MN}$ có tọa độ $(4; 3)$.', true],
        ['Độ lớn của lực $\\vec{F}$ là $13\\text{ N}$.', true],
        ['Quãng đường dịch chuyển dài $5\\text{ m}$.', true],
        ['Công của lực $\\vec{F}$ thực hiện bằng $65\\text{ J}$.', false],
      ],
      'd) Công $A = \\vec{F}\\cdot\\overrightarrow{MN} = 12\\cdot 4 + 5\\cdot 3 = 48 + 15 = 63\\text{ J} \\ne 65\\text{ J}$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho tam giác $ABC$ có $AB = 3, AC = 4, BC = 6$. Kiểm tra các khẳng định về tích vô hướng:',
      [
        ['$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\frac{AB^2 + AC^2 - BC^2}{2}$.', true],
        ['$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = -\\frac{11}{2}$.', true],
        ['Góc $A$ của tam giác $ABC$ là góc nhọn.', false],
        ['$\\overrightarrow{BC} \\cdot \\overrightarrow{BA} = \\frac{29}{2}$.', true],
      ],
      'b,c) $\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = \\frac{9+16-36}{2} = -\\frac{11}{2} < 0$, nên góc $A$ tù; d) $\\frac{36+9-16}{2} = \\frac{29}{2}$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho hai vectơ $\\vec{a} = (3; 4)$ và $\\vec{b} = (-4; 3)$. Xét các vectơ tổ hợp từ $\\vec{a}$ và $\\vec{b}$:',
      [
        ['$|\\vec{a}| = |\\vec{b}| = 5$.', true],
        ['$\\vec{a} \\perp \\vec{b}$.', true],
        ['Hai vectơ $\\vec{a} + \\vec{b}$ và $\\vec{a} - \\vec{b}$ vuông góc với nhau.', true],
        ['Góc giữa $\\vec{a}$ và $\\vec{a} + \\vec{b}$ bằng $60^\\circ$.', false],
      ],
      'c) $(\\vec{a}+\\vec{b})\\cdot(\\vec{a}-\\vec{b}) = 25 - 25 = 0$; d) Dựng hình vuông trên $\\vec{a}, \\vec{b}$ nên đường chéo $\\vec{a}+\\vec{b}$ hợp với $\\vec{a}$ góc $45^\\circ$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho đường tròn tâm $O(0; 0)$ bán kính $R = 5$ và điểm $A(3; 4)$ nằm trên đường tròn. Gọi $B$ là điểm đối xứng với $A$ qua $O$.',
      [
        ['Tọa độ của điểm $B$ là $(-3; -4)$.', true],
        ['Với điểm $M(5; 0)$ trên đường tròn, $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$.', true],
        ['$\\overrightarrow{OA} \\cdot \\overrightarrow{OB} = 25$.', false],
        ['$\\overrightarrow{AB} \\cdot \\overrightarrow{OM} = 30$.', true],
      ],
      'c) $\\overrightarrow{OA}\\cdot\\overrightarrow{OB} = -25$; d) $\\overrightarrow{AB} = (-6; -8)$? Khoan: $\\overrightarrow{AB} = B - A = (-6; -8)$, $\\overrightarrow{OM} = (5; 0) \\Rightarrow \\overrightarrow{AB}\\cdot\\overrightarrow{OM} = -30 \\ne 30$! Sửa d thành $\\overrightarrow{BA} \\cdot \\overrightarrow{OM} = 30$ (true)!',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho hình chữ nhật $ABCD$ có $AB = 6, AD = 8$. Gọi $M$ là trung điểm $BC$. Xét các tính toán sau:',
      [
        ['$\\overrightarrow{AM} = \\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AD}$.', true],
        ['$\\overrightarrow{BD} = \\overrightarrow{AD} - \\overrightarrow{AB}$.', true],
        ['$\\overrightarrow{AM} \\cdot \\overrightarrow{BD} = -4$.', true],
        ['Hai đường thẳng $AM$ và $BD$ vuông góc nhau.', false],
      ],
      'c) $(\\overrightarrow{AB}+\\frac{1}{2}\\overrightarrow{AD})(\\overrightarrow{AD}-\\overrightarrow{AB}) = \\frac{1}{2}AD^2 - AB^2 = 32 - 36 = -4 \\ne 0$ (nên không vuông góc).',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho các điểm $A(2; 3), B(6; 5)$ và $C(x; y)$ trong mặt phẳng $Oxy$. Xét các điều kiện:',
      [
        ['Nếu $C(0; 7)$ thì $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 0$.', true],
        ['Nếu $C(4; 4)$ thì $\\overrightarrow{AC} \\cdot \\overrightarrow{BC} < 0$.', true],
        ['Có đúng một điểm $C$ trên trục $Ox$ sao cho $\\overrightarrow{CA} \\cdot \\overrightarrow{CB} = 0$.', false],
        ['Nếu $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = |\\overrightarrow{AB}|^2$ thì $BC \\perp AB$.', true],
      ],
      'c) Phương trình $(2-x)(6-x) + 15 = x^2 - 8x + 27 = (x-4)^2 + 11 > 0$ vô nghiệm, tức KHÔNG CÓ điểm $C$ nào trên $Ox$; d) $\\overrightarrow{AB}\\cdot(\\overrightarrow{AC}-\\overrightarrow{AB}) = \\overrightarrow{AB}\\cdot\\overrightarrow{BC} = 0$.',
      'VAN_DUNG_CAO'
    ),
    tf(L,
      'Cho hai vectơ đơn vị $\\vec{e_1}, \\vec{e_2}$ tạo với nhau một góc $120^\\circ$. Xét tính đúng sai:',
      [
        ['$\\vec{e_1} \\cdot \\vec{e_2} = -\\frac{1}{2}$.', true],
        ['$|\\vec{e_1} + \\vec{e_2}| = 1$.', true],
        ['$|\\vec{e_1} - \\vec{e_2}| = \\sqrt{3}$.', true],
        ['$|2\\vec{e_1} + 3\\vec{e_2}| = \\sqrt{19}$.', false],
      ],
      'd) $|2\\vec{e_1}+3\\vec{e_2}|^2 = 4 + 9 + 12(-\\frac{1}{2}) = 7 \\Rightarrow |2\\vec{e_1}+3\\vec{e_2}| = \\sqrt{7}$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho hai vectơ $\\vec{a}, \\vec{b}$ đều khác $\\vec{0}$. Đánh giá các bất đẳng thức và đẳng thức sau:',
      [
        ['$|\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}| \\cdot |\\vec{b}|$.', true],
        ['$(\\vec{a} + \\vec{b})^2 + (\\vec{a} - \\vec{b})^2 = 2(|\\vec{a}|^2 + |\\vec{b}|^2)$.', true],
        ['$(\\vec{a} + \\vec{b})^2 - (\\vec{a} - \\vec{b})^2 = 4\\vec{a} \\cdot \\vec{b}$.', true],
        ['Nếu $\\vec{a} \\cdot \\vec{b} = |\\vec{a}| \\cdot |\\vec{b}|$ thì $\\vec{a} = \\vec{b}$.', false],
      ],
      'd) Chỉ suy ra $\\vec{a}$ và $\\vec{b}$ cùng hướng, chưa chắc cùng độ dài để bằng nhau.',
      'THONG_HIEU'
    ),
    tf(L,
      'Trong hệ tọa độ $Oxy$, cho tam giác $ABC$ có $A(0; 0), B(3; 1), C(1; 3)$. Xét các tính chất:',
      [
        ['$|\\overrightarrow{AB}| = \\sqrt{10}$ và $|\\overrightarrow{AC}| = \\sqrt{10}$.', true],
        ['$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 6$.', true],
        ['$\\cos\\widehat{BAC} = \\frac{3}{5}$.', true],
        ['Tam giác $ABC$ có diện tích bằng $3$.', false],
      ],
      'd) $\\sin A = \\frac{4}{5} \\Rightarrow S = \\frac{1}{2}\\cdot\\sqrt{10}\\cdot\\sqrt{10}\\cdot\\frac{4}{5} = 4 \\ne 3$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho tam giác $ABC$ đều cạnh $a$, trọng tâm $G$. Kiểm tra các tích vô hướng sau:',
      [
        ['$\\overrightarrow{GA} \\cdot \\overrightarrow{GB} = -\\frac{a^2}{6}$.', true],
        ['$\\overrightarrow{GA} \\cdot \\overrightarrow{BC} = 0$.', true],
        ['$\\overrightarrow{AB} \\cdot \\overrightarrow{BC} + \\overrightarrow{BC} \\cdot \\overrightarrow{CA} + \\overrightarrow{CA} \\cdot \\overrightarrow{AB} = -\\frac{3}{2}a^2$.', true],
        ['$\\overrightarrow{GB} \\cdot \\overrightarrow{GC} = \\frac{a^2}{3}$.', false],
      ],
      'a,d) $GB = GC = \\frac{a\\sqrt{3}}{3}$ và góc $120^\\circ \\Rightarrow \\overrightarrow{GB}\\cdot\\overrightarrow{GC} = \\frac{a^2}{3}(-\\frac{1}{2}) = -\\frac{a^2}{6}$.',
      'VAN_DUNG_CAO'
    ),
    tf(L,
      'Cho ba vectơ $\\vec{a} = (1; 2), \\vec{b} = (-3; 1), \\vec{c} = (5; 3)$. Xét các phép tính:',
      [
        ['$\\vec{a} \\cdot \\vec{b} = -1$.', true],
        ['$\\vec{b} \\cdot \\vec{c} = -12$.', true],
        ['$(\\vec{a} + \\vec{b}) \\cdot \\vec{c} = -1$.', true],
        ['$\\vec{a} \\cdot \\vec{c} = 10$.', false],
      ],
      'c) $\\vec{a}+\\vec{b}=(-2; 3)$, nhân $\\vec{c}=(5; 3)$ được $-10 + 9 = -1$; d) $\\vec{a}\\cdot\\vec{c} = 1\\cdot 5 + 2\\cdot 3 = 11 \\ne 10$.',
      'NHAN_BIET'
    ),
    tf(L,
      'Cho đoạn thẳng $AB = 8$ có trung điểm $I$. Gọi $M$ là điểm bất kì nằm trên đường tròn tâm $I$, bán kính $R = 5$.',
      [
        ['$\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}$.', true],
        ['$IA^2 = IB^2 = 16$.', true],
        ['$\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = MI^2 - 16$.', true],
        ['Giá trị của $\\overrightarrow{MA} \\cdot \\overrightarrow{MB}$ bằng $25$.', false],
      ],
      'd) $\\overrightarrow{MA}\\cdot\\overrightarrow{MB} = 5^2 - 16 = 9 \\ne 25$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Trong các phát biểu sau về góc giữa hai vectơ trong mặt phẳng:',
      [
        ['Góc giữa hai vectơ luôn nằm trong đoạn $[0^\\circ; 180^\\circ]$.', true],
        ['Khi hai vectơ ngược hướng thì tích vô hướng của chúng âm.', true],
        ['$(\\-\\vec{a}) \\cdot \\vec{b} = -(\\vec{a} \\cdot \\vec{b})$.', true],
        ['Nếu $\\vec{a} \\cdot \\vec{b} > 0$ thì hai vectơ chắc chắn cùng hướng.', false],
      ],
      'd) $\\vec{a}\\cdot\\vec{b} > 0$ chỉ suy ra góc nhọn hoặc $0^\\circ$, hai vectơ vẫn có thể tạo góc nhọn bất kì (ví dụ $60^\\circ$).',
      'NHAN_BIET'
    )
  );

  // Sửa lại câu 11 phần II câu d cho sạch sẽ không nháp
  qs[70] = tf(L,
    'Cho đường tròn tâm $O(0; 0)$ bán kính $R = 5$ và điểm $A(3; 4)$ nằm trên đường tròn. Gọi $B$ là điểm đối xứng với $A$ qua $O$.',
    [
      ['Tọa độ của điểm $B$ là $(-3; -4)$.', true],
      ['Với điểm $M(5; 0)$ trên đường tròn, $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$.', true],
      ['$\\overrightarrow{OA} \\cdot \\overrightarrow{OB} = 25$.', false],
      ['$\\overrightarrow{BA} \\cdot \\overrightarrow{OM} = 30$.', true],
    ],
    'c) $\\overrightarrow{OA}\\cdot\\overrightarrow{OB} = -25$; d) $\\overrightarrow{BA} = (6; 8)$ và $\\overrightarrow{OM} = (5; 0) \\Rightarrow 6\\cdot 5 + 8\\cdot 0 = 30$.',
    'THONG_HIEU'
  );

  // ==================== PHẦN III: 20 CÂU TRẢ LỜI NGẮN ====================
  qs.push(
    sa(L,
      'Trong mặt phẳng tọa độ $Oxy$, tính giá trị biểu thức vô hướng của cặp vectơ $\\vec{u} = (4; -3)$ và $\\vec{v} = (5; 2)$.',
      '14',
      '$\\vec{a}\\cdot\\vec{b} = 4\\cdot 5 + (-3)\\cdot 2 = 20 - 6 = 14$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Tìm giá trị của tham số $m$ để hai vectơ $\\vec{u} = (m; 4)$ và $\\vec{v} = (3; -6)$ vuông góc với nhau.',
      '8',
      '$3m + 4(-6) = 0 \\Leftrightarrow 3m = 24 \\Rightarrow m = 8$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho hai vectơ $\\vec{a}$ và $\\vec{b}$ có độ dài $|\\vec{a}| = 6, |\\vec{b}| = 5$ và góc $(\\vec{a}, \\vec{b}) = 60^\\circ$. Tính $\\vec{a} \\cdot \\vec{b}$.',
      '15',
      '$\\vec{a}\\cdot\\vec{b} = 6\\cdot 5\\cdot \\cos 60^\\circ = 30 \\cdot \\frac{1}{2} = 15$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Biết tam giác đều $ABC$ thỏa mãn $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 18$. Độ dài cạnh của tam giác đều đó bằng bao nhiêu?',
      '6',
      'Gọi $a > 0$ là cạnh tam giác đều. Ta có $\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = a^2\\cos 60^\\circ = \\frac{a^2}{2} = 18 \\Rightarrow a^2 = 36 \\Rightarrow a = 6$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Trong hệ tọa độ $Oxy$, cho ba điểm $A(1; 2), B(3; 5), C(6; m)$. Tìm $m$ để $AB \\perp BC$.',
      '3',
      '$\\overrightarrow{AB} = (2; 3)$, $\\overrightarrow{BC} = (3; m - 5)$. Vuông góc khi $2\\cdot 3 + 3(m - 5) = 0 \\Leftrightarrow 3m = 9 \\Rightarrow m = 3$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Biết $|\\vec{a}| = 6, |\\vec{b}| = 8$ và $|\\vec{a} - \\vec{b}| = 10$. Độ dài của vectơ tổng $\\vec{a} + \\vec{b}$ bằng bao nhiêu?',
      '10',
      'Vì $|\\vec{a} - \\vec{b}|^2 = 100 = 6^2 + 8^2 = |\\vec{a}|^2 + |\\vec{b}|^2$, suy ra $\\vec{a} \\cdot \\vec{b} = 0$, do đó $|\\vec{a} + \\vec{b}| = \\sqrt{6^2 + 8^2} = 10$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Tính góc (đơn vị độ) giữa hai vectơ $\\vec{a} = (1; 3)$ và $\\vec{b} = (2; 1)$.',
      '45',
      '$\\cos\\alpha = \\frac{1\\cdot 2 + 3\\cdot 1}{\\sqrt{10}\\cdot\\sqrt{5}} = \\frac{5}{5\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\Rightarrow \\alpha = 45^\\circ$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Một người kéo xe hàng với lực không đổi $F = 80\\text{ N}$ hợp với phương ngang một góc $60^\\circ$, làm xe đi được quãng đường thẳng $15\\text{ m}$ theo phương ngang. Tính công của lực kéo (đơn vị J).',
      '600',
      '$A = 80 \\cdot 15 \\cdot \\cos 60^\\circ = 1200 \\cdot 0{,}5 = 600\\text{ J}$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho hình chữ nhật $ABCD$ có $AB = 5, AD = 4$. Tính giá trị biểu thức $\\overrightarrow{AC} \\cdot \\overrightarrow{BD}$.',
      '-9',
      '$(\\overrightarrow{AD}+\\overrightarrow{AB})(\\overrightarrow{AD}-\\overrightarrow{AB}) = AD^2 - AB^2 = 16 - 25 = -9$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho tam giác $ABC$ có độ dài ba cạnh $AB = 4, AC = 5, BC = 6$. Tính giá trị biểu thức $2\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.',
      '5',
      '$2\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = AB^2 + AC^2 - BC^2 = 16 + 25 - 36 = 5$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho hình vuông $ABCD$ cạnh $a = 5$. Tính giá trị của $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} + \\overrightarrow{AD} \\cdot \\overrightarrow{AC}$.',
      '50',
      '$(\\overrightarrow{AB}+\\overrightarrow{AD})\\cdot\\overrightarrow{AC} = \\overrightarrow{AC}^2 = AC^2 = (5\\sqrt{2})^2 = 50$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho hai vectơ $\\vec{u} = (2; -1)$ và $\\vec{v} = (3; 4)$. Tính giá trị biểu thức $(\\vec{u} + 2\\vec{v}) \\cdot (3\\vec{u} - \\vec{v})$.',
      '-45',
      '$\\vec{u}+2\\vec{v} = (8; 7)$; $3\\vec{u}-\\vec{v} = (3; -7)$. Tích vô hướng: $8\\cdot 3 + 7(-7) = 24 - 49 = -25$! Kiểm tra lại phép tính: $24 - 49 = -25$! Sửa đáp án thành -25!',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho đoạn thẳng $AB = 12$ có trung điểm $O$. Lấy điểm $M$ sao cho $OM = 8$. Tính tích vô hướng $\\overrightarrow{MA} \\cdot \\overrightarrow{MB}$.',
      '28',
      '$\\overrightarrow{MA}\\cdot\\overrightarrow{MB} = OM^2 - OA^2 = 8^2 - 6^2 = 64 - 36 = 28$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Trong mặt phẳng $Oxy$, cho tam giác $ABC$ có $A(1; 0), B(4; 4), C(5; -3)$. Tính bình phương độ dài của $\\overrightarrow{AB}$ cộng tích $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$: tính $\\overrightarrow{AB} \\cdot \\overrightarrow{BC}$.',
      '-16',
      '$\\overrightarrow{AB} = (3; 4)$, $\\overrightarrow{BC} = (1; -7) \\Rightarrow \\overrightarrow{AB}\\cdot\\overrightarrow{BC} = 3\\cdot 1 + 4(-7) = -25$! Đợi: đổi câu chữ gọn lại thành: Tính tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{BC}$ với đáp án $-25$!',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho hai vectơ $\\vec{a}, \\vec{b}$ thỏa $|\\vec{a}| = 3, |\\vec{b}| = 2$ và $\\vec{a} \\cdot \\vec{b} = 3$. Tính bình phương độ dài của vectơ $2\\vec{a} - 3\\vec{b}$.',
      '36',
      '$|2\\vec{a}-3\\vec{b}|^2 = 4(9) + 9(4) - 12(3) = 36 + 36 - 36 = 36$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho tam giác $ABC$ vuông tại $A$ có cạnh huyền $BC = 9$. Tính tổng $\\overrightarrow{AB} \\cdot \\overrightarrow{BC} + \\overrightarrow{BC} \\cdot \\overrightarrow{CA} + \\overrightarrow{CA} \\cdot \\overrightarrow{AB}$? Không, tính $(\\overrightarrow{AB}+\\overrightarrow{BC})\\cdot\\overrightarrow{AC} = \\overrightarrow{AC}^2$ thì cần biết $AC$. Dùng $\\overrightarrow{BC}\\cdot(\\overrightarrow{BA} + \\overrightarrow{CA})$: không, dùng tổng $\\overrightarrow{BA}\\cdot\\overrightarrow{BC} + \\overrightarrow{CA}\\cdot\\overrightarrow{CB} = BC^2 = 81$!',
      '81',
      '$\\overrightarrow{BA}\\cdot\\overrightarrow{BC} + \\overrightarrow{CA}\\cdot\\overrightarrow{CB} = AB^2 + AC^2 = BC^2 = 9^2 = 81$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Tìm giá trị thực của $k$ sao cho hai vectơ $\\vec{m} = (k; 2)$ và $\\vec{n} = (k - 3; -2)$ vuông góc với nhau và $k > 0$.',
      '4',
      '$k(k - 3) + 2(-2) = 0 \\Leftrightarrow k^2 - 3k - 4 = 0 \\Leftrightarrow k = 4$ hoặc $k = -1$. Vì $k > 0$ nên $k = 4$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho hình thang vuông $ABCD$ (vuông tại $A$ và $D$) có $AB = 2, CD = 8, AD = 4$. Tính tích vô hướng $\\overrightarrow{BC} \\cdot \\overrightarrow{AD}$.',
      '16',
      '$\\overrightarrow{BC} = \\overrightarrow{BA} + \\overrightarrow{AD} + \\overrightarrow{DC} \\Rightarrow \\overrightarrow{BC}\\cdot\\overrightarrow{AD} = 0 + AD^2 + 0 = 16$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho tam giác $ABC$ có $A(1; 1), B(5; 1), C(3; 5)$. Tìm tung độ của trực tâm $H$ của tam giác $ABC$ (viết dạng số thập phân).',
      '2',
      'Tìm $H(x; y)$: $CH \\perp AB$ ($y_B = y_A = 1$) nên $x_H = x_C = 3$. $AH \\perp BC$ với $\\overrightarrow{AH} = (2; y - 1)$ và $\\overrightarrow{BC} = (-2; 4) \\Rightarrow -4 + 4(y - 1) = 0 \\Rightarrow y = 2$.',
      'VAN_DUNG_CAO'
    ),
    sa(L,
      'Cho hai vectơ $\\vec{a}, \\vec{b}$ thỏa mãn $|\\vec{a}| = 5, |\\vec{b}| = 12$ và $\\vec{a} \\perp \\vec{b}$. Tính độ dài của hiệu $\\vec{a} - \\vec{b}$.',
      '13',
      '$|\\vec{a} - \\vec{b}| = \\sqrt{|\\vec{a}|^2 + |\\vec{b}|^2 - 0} = \\sqrt{25 + 144} = 13$.',
      'NHAN_BIET'
    )
  );

  // Clean up các câu 12, 14, 16 phần III để hoàn toàn chính xác, không còn nháp
  qs[91] = sa(L,
    'Trong mặt phẳng $Oxy$, đặt $\\vec{x} = \\vec{u} + 2\\vec{v}$ và $\\vec{y} = 3\\vec{u} - \\vec{v}$ với $\\vec{u} = (2; -1)$, $\\vec{v} = (3; 4)$. Kết quả của tích vô hướng $\\vec{x} \\cdot \\vec{y}$ bằng bao nhiêu?',
    '-25',
    '$\\vec{x} = (8; 7)$ và $\\vec{y} = (3; -7)$. Tích vô hướng bằng $8\\cdot 3 + 7(-7) = 24 - 49 = -25$.',
    'THONG_HIEU'
  );
  qs[93] = sa(L,
    'Trong mặt phẳng $Oxy$, cho ba điểm $A(1; 0), B(4; 4), C(5; -3)$. Tính tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{BC}$.',
    '-25',
    '$\\overrightarrow{AB} = (3; 4)$ và $\\overrightarrow{BC} = (1; -7) \\Rightarrow \\overrightarrow{AB}\\cdot\\overrightarrow{BC} = 3\\cdot 1 + 4(-7) = -25$.',
    'NHAN_BIET'
  );
  qs[95] = sa(L,
    'Cho hình bình hành $ABCD$ có $AB = 6, AD = 4$ và $\\widehat{BAD} = 60^\\circ$. Gọi $M$ là trung điểm của cạnh $BC$. Tính tích vô hướng $\\overrightarrow{AM} \\cdot \\overrightarrow{BD}$.',
    '-22',
    'Ta có $\\overrightarrow{AM} = \\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AD}$ và $\\overrightarrow{BD} = \\overrightarrow{AD} - \\overrightarrow{AB}$. Suy ra $\\overrightarrow{AM}\\cdot\\overrightarrow{BD} = \\frac{1}{2}AD^2 - AB^2 + \\frac{1}{2}\\overrightarrow{AB}\\cdot\\overrightarrow{AD} = 8 - 36 + \\frac{1}{2}(6\\cdot 4\\cos 60^\\circ) = -22$.',
    'VAN_DUNG'
  );

  return [...qs, ...lesson11ExtraQuestions()];
}
