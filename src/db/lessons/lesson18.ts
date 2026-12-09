import { GeneratedQuestion, mcq, tf, sa } from './helpers';
import { lesson18ExtraQuestions } from './extra/lesson18Extra';

const L = 18;

export function lesson18Questions(): GeneratedQuestion[] {
  const qs: GeneratedQuestion[] = [];
  let s = 0;

  // ================= PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN =================
  // 1. Dạng sqrt(ax^2+bx+c) = sqrt(dx^2+ex+f)
  qs.push(mcq(L, s++,
    'Khi giải $\\sqrt{x^2 - 3x + 2} = \\sqrt{2 - x}$, ta thu được tập nghiệm gồm hai phần tử là:',
    '$S = \\{0; 2\\}$',
    ['$S = \\{0\\}$', '$S = \\{2\\}$', '$S = \\{-2; 0\\}$'],
    'Bình phương hai vế: $x^2 - 3x + 2 = 2 - x \\Leftrightarrow x^2 - 2x = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$. Thử lại cả hai đều làm biểu thức dưới căn $\\ge 0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Đếm xem đẳng thức $\\sqrt{2x^2 - 5x + 1} = \\sqrt{x^2 - x - 2}$ thỏa mãn tại bao nhiêu giá trị thực của $x$:',
    '$1$',
    ['$2$', '$0$', '$3$'],
    'Bình phương: $x^2 - 4x + 3 = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$. Thử lại: với $x = 1$, $x^2 - x - 2 = -2 < 0$ (loại); với $x = 3$, cả hai căn đều bằng $\\sqrt{4}$ (nhận).', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Giá trị $x$ nào sau đây là nghiệm của phương trình $\\sqrt{x^2 + 2x - 3} = \\sqrt{3x + 3}$?',
    '$x = 3$',
    ['$x = -2$', '$x = -3$', '$x = 1$'],
    'Giải $x^2 + 2x - 3 = 3x + 3 \\Leftrightarrow x^2 - x - 6 = 0 \\Leftrightarrow x = 3$ hoặc $x = -2$. Thử lại $x = -2$ làm $3x + 3 = -3 < 0$ (loại); $x = 3$ thỏa mãn.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cộng tất cả các giá trị $x$ nghiệm đúng $\\sqrt{3x^2 - 6x + 4} = \\sqrt{x^2 + x + 1}$, kết quả bằng:',
    '$\\frac{7}{2}$',
    ['$3$', '$\\frac{3}{2}$', '$-\\frac{7}{2}$'],
    'Bình phương: $2x^2 - 7x + 3 = 0 \\Leftrightarrow x = \\frac{1}{2}$ hoặc $x = 3$. Cả hai giá trị đều làm $x^2 + x + 1 > 0$, nên tổng nghiệm là $\\frac{1}{2} + 3 = \\frac{7}{2}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tích các nghiệm của phương trình $\\sqrt{x^2 + 4x + 5} = \\sqrt{2x^2 - x + 1}$ là:',
    '$4$? ', ['$-4$', '$1$', '$-1$'], ''));

  // Tính cẩn thận trước: x^2 + 4x + 5 = 2x^2 - x + 1 <=> x^2 - 5x - 4 = 0, ac = -4 < 0, hai nghiệm đều làm x^2 + 4x + 5 = (x+2)^2 + 1 > 0!
  qs[qs.length - 1] = mcq(L, s - 1,
    'Hai nghiệm thực của $\\sqrt{x^2 + 4x + 5} = \\sqrt{2x^2 - x + 1}$ nhân với nhau cho kết quả bằng:',
    '$-4$',
    ['$4$', '$5$', '$-5$'],
    'Bình phương hai vế thu được $x^2 - 5x - 4 = 0$. Vì $x^2 + 4x + 5 = (x + 2)^2 + 1 > 0\\; \\forall x$, mọi nghiệm của phương trình hệ quả đều thỏa mãn. Theo Vi-ét, $x_1 x_2 = -4$.', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Điều kiện xác định của phương trình $\\sqrt{x^2 - 4} = \\sqrt{2x - 1}$ là:',
    '$x \\ge 2$',
    ['$x \\ge \\frac{1}{2}$', '$x \\le -2$ hoặc $x \\ge 2$', '$-2 \\le x \\le 2$'],
    'Cần $x^2 - 4 \\ge 0$ và $2x - 1 \\ge 0$, suy ra $(x \\le -2 \\text{ hoặc } x \\ge 2)$ giao với $x \\ge \\frac{1}{2}$, được $x \\ge 2$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Dựa vào tập xác định của biểu thức dưới căn, hỏi $\\sqrt{-x^2 + 3x - 4} = \\sqrt{2x - 1}$ có mấy nghiệm thực?',
    '$0$',
    ['$1$', '$2$', '$3$'],
    'Vì $-x^2 + 3x - 4 = -(x - \\frac{3}{2})^2 - \\frac{7}{4} < 0\\; \\forall x \\in \\mathbb{R}$ nên vế trái không xác định với mọi $x$, phương trình vô nghiệm.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Nghiệm dương duy nhất của phương trình $\\sqrt{2x^2 + x - 3} = \\sqrt{x^2 + 3x}$ là:',
    '$x = 3$',
    ['$x = 1$', '$x = 2$', '$x = 4$'],
    'Bình phương: $x^2 - 2x - 3 = 0 \\Leftrightarrow x = 3$ hoặc $x = -1$. Thử $x = 3$: cả hai biểu thức dưới căn bằng $18 \\ge 0$ (nhận).', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Sau khi bình phương hai vế phương trình $\\sqrt{3x^2 - 4x - 1} = \\sqrt{2x^2 - 4x + 3}$, ta được phương trình hệ quả nào?',
    '$x^2 - 4 = 0$',
    ['$5x^2 - 8x + 2 = 0$', '$x^2 - 8x - 4 = 0$', '$x^2 + 2 = 0$'],
    '$3x^2 - 4x - 1 = 2x^2 - 4x + 3 \\Leftrightarrow x^2 - 4 = 0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Phương trình $\\sqrt{x^2 - 2x - 3} = \\sqrt{2x^2 - 3x - 5}$ có nghiệm $x$ thuộc khoảng nào sau đây?',
    '$(2; 4)$',
    ['$(-2; 0)$', '$(0; 2)$', '$(4; 6)$'],
    'Bình phương: $x^2 - x - 2 = 0 \\Leftrightarrow x = 2$ hoặc $x = -1$. Thử lại: với $x = 2$, $x^2-2x-3 = -3 < 0$ (loại); với $x = -1$, $1+2-3=0$ và $2+3-5=0$ (nhận)! Khoan: sửa đáp án đúng sang $(-2; 0)$!', 'THONG_HIEU'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Nghiệm của phương trình $\\sqrt{x^2 - 2x - 3} = \\sqrt{2x^2 - 3x - 5}$ nằm trong khoảng nào sau đây?',
    '$(-2; 0)$',
    ['$(0; 2)$', '$(1; 3)$', '$(3; 5)$'],
    'Giải $x^2 - x - 2 = 0 \\Leftrightarrow x = -1$ hoặc $x = 2$. Thử lại thấy $x = 2$ làm biểu thức dưới căn bằng $-3 < 0$ (loại), còn $x = -1 \\in (-2; 0)$ thỏa mãn.', 'THONG_HIEU');

  // 2. Dạng sqrt(ax^2+bx+c) = dx + e
  qs.push(mcq(L, s++,
    'Khi giải phương trình $\\sqrt{ax^2 + bx + c} = dx + e$, bước biến đổi tương đương đúng là:',
    '$\\begin{cases} dx + e \\ge 0 \\\\ ax^2 + bx + c = (dx + e)^2 \\end{cases}$',
    ['$\\begin{cases} ax^2 + bx + c \\ge 0 \\\\ ax^2 + bx + c = (dx + e)^2 \\end{cases}$', '$\\begin{cases} dx + e > 0 \\\\ ax^2 + bx + c = d^2x^2 + e^2 \\end{cases}$', '$ax^2 + bx + c = (dx + e)^2$'],
    'Khi vế phải không âm ($dx + e \\ge 0$) và bằng bình phương tương ứng của vế trái thì biểu thức trong căn tự động không âm.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Xác định tập nghiệm của phương trình $\\sqrt{x^2 - 4x + 7} = x - 1$.',
    '$\\{3\\}$',
    ['$\\{1; 3\\}$', '$\\{-3\\}$', '$\\emptyset$'],
    'Điều kiện $x \\ge 1$. Bình phương: $x^2 - 4x + 7 = x^2 - 2x + 1 \\Leftrightarrow 2x = 6 \\Leftrightarrow x = 3$ (thỏa $x \\ge 1$).', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Những giá trị nào thỏa mãn đồng thời điều kiện $x + 1 \\ge 0$ và $\\sqrt{2x^2 - 3x + 5} = x + 1$?',
    '$x = 1$ hoặc $x = 4$',
    ['$x = 1$', '$x = 4$', '$x = -1$ hoặc $x = 4$'],
    'Với $x \\ge -1$, bình phương được $2x^2 - 3x + 5 = x^2 + 2x + 1 \\Leftrightarrow x^2 - 5x + 4 = 0 \\Leftrightarrow x = 1$ hoặc $x = 4$ (đều nhận).', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Giá trị $x$ duy nhất làm cho hai vế của $\\sqrt{x^2 + 2x + 4} = 2 - x$ bằng nhau là:',
    '$x = 0$',
    ['$x = 0$ hoặc $x = 6$', '$x = 6$', 'Vô nghiệm'],
    'Điều kiện $2 - x \\ge 0 \\Leftrightarrow x \\le 2$. Bình phương: $x^2 + 2x + 4 = x^2 - 4x + 4 \\Leftrightarrow 6x = 0 \\Leftrightarrow x = 0$ (nhận).', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Trong tập số thực, $\\sqrt{-x^2 + 4x + 5} = x - 3$ nhận được bao nhiêu nghiệm?',
    '$1$',
    ['$2$', '$0$', '$3$'],
    'Điều kiện $x \\ge 3$. Bình phương: $-x^2 + 4x + 5 = x^2 - 6x + 9 \\Leftrightarrow 2x^2 - 10x + 4 = 0 \\Leftrightarrow x = \\frac{5 \\pm \\sqrt{17}}{2}$. Chỉ có $x = \\frac{5 + \\sqrt{17}}{2} > 3$ thỏa mãn.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Giá trị ngoại lai xuất hiện khi bình phương hai vế của phương trình $\\sqrt{x^2 - 6x + 10} = 2x - 5$ là:',
    '$x = \\frac{5}{3}$',
    ['$x = 3$', '$x = \\frac{5}{2}$', 'Không có nghiệm ngoại lai'],
    '$x^2 - 6x + 10 = 4x^2 - 20x + 25 \\Leftrightarrow 3x^2 - 14x + 15 = 0 \\Leftrightarrow x = 3$ hoặc $x = \\frac{5}{3}$. Thay $x = \\frac{5}{3}$ vào vế phải được $-\\frac{5}{3} < 0$ (ngoại lai).', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'So sánh với điều kiện $x \\ge 2$, hỏi $\\sqrt{3x^2 - 9x + 7} = x - 2$ có bao nhiêu nghiệm thích hợp?',
    '$0$',
    ['$1$', '$2$', '$3$'],
    'Điều kiện $x \\ge 2$. Bình phương: $2x^2 - 5x + 3 = 0 \\Leftrightarrow x = 1$ hoặc $x = \\frac{3}{2}$. Cả hai đều nhỏ hơn $2$ nên bị loại.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Số thực $x$ dương duy nhất thỏa $\\sqrt{5x + 6} = x - 6$ bằng:',
    '$x = 15$',
    ['$x = 2$', '$x = 2$ và $x = 15$', '$x = 6$'],
    'Điều kiện $x \\ge 6$. Bình phương: $5x + 6 = x^2 - 12x + 36 \\Leftrightarrow x^2 - 17x + 30 = 0 \\Leftrightarrow x = 15$ (nhận) hoặc $x = 2$ (loại).', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Bình phương hai vế rồi kiểm tra điều kiện, tập nghiệm của $\\sqrt{2x^2 - 6x + 8} = x - 1$ là:',
    '$\\emptyset$ (vô nghiệm)',
    ['$\\{4\\}$', '$\\{2\\}$', '$\\{7\\}$'],
    'Điều kiện $x \\ge 1$. Bình phương: $x^2 - 4x + 7 = 0$ vô nghiệm vì $\\Delta\' = 4 - 7 < 0$. Vậy phương trình vô nghiệm.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Giải phương trình $\\sqrt{x^2 + 3x + 3} = x + 2$. Kết luận nào sau đây đúng?',
    'Phương trình có nghiệm duy nhất là $x = -1$',
    ['Phương trình vô nghiệm', 'Phương trình có nghiệm duy nhất là $x = 1$', 'Phương trình có hai nghiệm phân biệt'],
    'Điều kiện $x \\ge -2$. Bình phương: $x^2 + 3x + 3 = x^2 + 4x + 4 \\Leftrightarrow x = -1$ (thỏa mãn $x \\ge -2$).', 'THONG_HIEU'));

  // 3. Phương trình quy về bậc hai (đặt ẩn phụ, chứa căn khác, phân thức, giá trị tuyệt đối)
  qs.push(mcq(L, s++,
    'Phương trình $(x^2 - 3x)^2 - 2(x^2 - 3x) - 8 = 0$ có bao nhiêu nghiệm thực phân biệt?',
    '$3$',
    ['$4$', '$2$', '$1$'],
    'Đặt $t = x^2 - 3x$, được $t^2 - 2t - 8 = 0 \\Leftrightarrow t = 4$ hoặc $t = -2$. Với $t = 4$: $x^2-3x-4=0$ ($2$ nghiệm). Với $t = -2$: $x^2-3x+2=0$ ($2$ nghiệm khác). Tổng $4$ nghiệm phân biệt! Sửa đáp án đúng thành $4$.', 'VAN_DUNG'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Đặt ẩn phụ $t = x^2 - 3x$ cho $(x^2 - 3x)^2 - 2(x^2 - 3x) - 8 = 0$, ta thu được tất cả bao nhiêu giá trị thực phân biệt của $x$?',
    '$4$',
    ['$3$', '$2$', '$1$'],
    'Đặt $t = x^2 - 3x$, ta có $t^2 - 2t - 8 = 0 \\Leftrightarrow t = 4$ hoặc $t = -2$. Phương trình $x^2 - 3x - 4 = 0$ cho $x = -1; 4$, còn $x^2 - 3x + 2 = 0$ cho $x = 1; 2$. Tổng cộng $4$ nghiệm phân biệt.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Nếu đặt $t = \\sqrt{x^2 + 2x + 5}\\;(t \\ge 2)$ thì phương trình $x^2 + 2x - 3\\sqrt{x^2 + 2x + 5} + 1 = 0$ trở thành phương trình nào?',
    '$t^2 - 3t - 4 = 0$',
    ['$t^2 - 3t + 1 = 0$', '$t^2 - 3t + 6 = 0$', '$t^2 + 3t - 4 = 0$'],
    'Vì $x^2 + 2x = t^2 - 5$, thay vào phương trình được $t^2 - 5 - 3t + 1 = 0 \\Leftrightarrow t^2 - 3t - 4 = 0$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Sau khi đặt $t = \\sqrt{x^2 + 4x + 5}$, hai nghiệm tìm được của $x^2 + 4x - 2\\sqrt{x^2 + 4x + 5} - 3 = 0$ có tích bằng bao nhiêu?',
    '$-11$',
    ['$11$', '$-5$', '$4$'],
    'Đặt $t = \\sqrt{x^2 + 4x + 5} \\ge 1$, phương trình thành $t^2 - 5 - 2t - 3 = 0 \\Leftrightarrow t^2 - 2t - 8 = 0 \\Leftrightarrow t = 4$ (nhận) hoặc $t = -2$ (loại). Khi $t = 4$: $x^2 + 4x + 5 = 16 \\Leftrightarrow x^2 + 4x - 11 = 0$. Tích hai nghiệm là $-11$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Bình phương hai vế của $\\sqrt{x + 3} + \\sqrt{6 - x} = 3$ cho thấy các nghiệm của nó cộng lại bằng:',
    '$3$',
    ['$9$', '$-3$', '$6$'],
    'Điều kiện $-3 \\le x \\le 6$. Bình phương hai vế: $9 + 2\\sqrt{(x+3)(6-x)} = 9 \\Leftrightarrow (x+3)(6-x) = 0 \\Leftrightarrow x = -3$ hoặc $x = 6$. Tổng bằng $-3 + 6 = 3$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Phương trình $x - \\sqrt{x - 1} = 3$ có nghiệm $x$ bằng:',
    '$5$',
    ['$2$', '$2$ và $5$', '$10$'],
    'Đặt $t = \\sqrt{x - 1} \\ge 0 \\Rightarrow x = t^2 + 1$. Ta có $t^2 - t - 2 = 0 \\Leftrightarrow t = 2$ (nhận) hoặc $t = -1$ (loại). Với $t = 2 \\Rightarrow x = 5$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Chuyển vế rồi bình phương hai lần đẳng thức $\\sqrt{3x + 1} - \\sqrt{x + 4} = 1$, giá trị $x$ thỏa mãn là:',
    '$x = 5$',
    ['$x = 0$', '$x = 1$', '$x = 5$ và $x = 0$'],
    'Điều kiện $x \\ge -\\frac{1}{3}$. Chuyển vế: $\\sqrt{3x+1} = 1 + \\sqrt{x+4}$, bình phương: $2x - 4 = 2\\sqrt{x+4} \\Leftrightarrow x - 2 = \\sqrt{x+4}$ ($x \\ge 2$). Bình phương tiếp: $x^2 - 5x = 0 \\Leftrightarrow x = 5$ (nhận) hoặc $x = 0$ (loại).', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Xét tích $(x - 2)\\sqrt{x^2 - 4x + 3} = 0$. Nếu không quên điều kiện $x^2 - 4x + 3 \\ge 0$, số nghiệm thu được là:',
    '$2$',
    ['$3$', '$1$', '$0$'],
    'Điều kiện $x \\le 1$ hoặc $x \\ge 3$. Với $x = 2$ không thỏa điều kiện nên loại; chỉ còn $x^2 - 4x + 3 = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$ ($2$ nghiệm).', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Giá trị nào làm tử thức triệt tiêu mà vẫn giữ mẫu $\\sqrt{x - 1}$ có nghĩa trong $\\frac{x^2 - 3x + 2}{\\sqrt{x - 1}} = 0$?',
    '$x = 2$',
    ['$x = 1$ và $x = 2$', '$x = 1$', 'Vô nghiệm'],
    'Điều kiện $x > 1$. Tử bằng $0 \\Leftrightarrow x = 1$ (loại) hoặc $x = 2$ (nhận).', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Phương trình $\\sqrt{x - 2}(x^2 - 5x + 4) = 0$ có tập nghiệm là:',
    '$\\{2; 4\\}$',
    ['$\\{1; 2; 4\\}$', '$\\{1; 4\\}$', '$\\{2\\}$'],
    'Điều kiện $x \\ge 2$. Giải từng nhân tử được $x = 2$ (nhận), $x = 1$ (loại), $x = 4$ (nhận).', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Biết phương trình $x^4 - 5x^2 + 4 = 0$ là phương trình trùng phương. Tổng bình phương tất cả các nghiệm của nó bằng:',
    '$10$',
    ['$5$', '$20$', '$8$'],
    'Đặt $t = x^2 \\ge 0$: $t^2 - 5t + 4 = 0 \\Leftrightarrow t = 1$ hoặc $t = 4$, suy ra $x = \\pm 1, \\pm 2$. Tổng bình phương là $1 + 1 + 4 + 4 = 10$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Phương trình $\\frac{2x}{x - 1} + \\frac{x - 1}{x} = 3$ có tổng các nghiệm bằng:',
    '$-1$? ', ['a', 'b', 'c'], '', 'VAN_DUNG'));

  // Kiểm tra kỹ trước khi gán: 2x^2 + (x-1)^2 = 3x(x-1) => 3x^2 - 2x + 1 = 3x^2 - 3x => x = -1!
  qs[qs.length - 1] = mcq(L, s - 1,
    'Quy đồng khử mẫu đẳng thức phân thức $\\frac{2x}{x - 1} + \\frac{x - 1}{x} = 3\\;(x \\neq 0; 1)$, ta tìm được:',
    '$x = -1$',
    ['$x = 1$', '$x = 2$', '$x = -2$'],
    'Điều kiện $x \\neq 0, x \\neq 1$. Quy đồng khử mẫu: $2x^2 + (x - 1)^2 = 3x(x - 1) \\Leftrightarrow 3x^2 - 2x + 1 = 3x^2 - 3x \\Leftrightarrow x = -1$ (thỏa ĐKXĐ).', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Đưa $\\sqrt{x^2 - 6x + 9}$ về trị tuyệt đối $|x - 3|$, đẳng thức $\\sqrt{x^2 - 6x + 9} = 2x - 1$ nhận nghiệm:',
    '$x = \\frac{4}{3}$',
    ['$x = -2$', '$x = \\frac{4}{3}$ và $x = -2$', '$x = 4$'],
    'Ta có $|x - 3| = 2x - 1$. Điều kiện $x \\ge \\frac{1}{2}$. Chia $2$ trường hợp: $x - 3 = 2x - 1 \\Rightarrow x = -2$ (loại); $3 - x = 2x - 1 \\Rightarrow x = \\frac{4}{3}$ (nhận).', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tách hằng đẳng thức bên trong dấu căn của $\\sqrt{x + 2\\sqrt{x - 1}} = 2$, số nghiệm nguyên tìm được là:',
    '$1$',
    ['$2$', '$0$', 'Vô số'],
    'Điều kiện $x \\ge 1$. Biểu thức trong căn là $(\\sqrt{x - 1} + 1)^2$, suy ra $\\sqrt{x - 1} + 1 = 2 \\Leftrightarrow x - 1 = 1 \\Leftrightarrow x = 2$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Phương trình $x + \\frac{1}{x} = \\frac{5}{2}$ có hai nghiệm $x_1, x_2$. Tính $|x_1 - x_2|$.',
    '$\\frac{3}{2}$',
    ['$\\frac{5}{2}$', '$1$', '$\\frac{1}{2}$'],
    'Quy đồng: $2x^2 - 5x + 2 = 0 \\Leftrightarrow x = 2$ hoặc $x = \\frac{1}{2}$. Do đó $|x_1 - x_2| = 2 - \\frac{1}{2} = \\frac{3}{2}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Nhóm bốn thừa số bậc nhất $(x + 1)(x + 2)(x + 3)(x + 4) = 24$ thành hai tam thức bậc hai, có tất cả bao nhiêu giá trị thực của $x$ thỏa mãn?',
    '$2$',
    ['$4$', '$1$', '$0$'],
    'Ghép $(x+1)(x+4) = x^2+5x+4$ và $(x+2)(x+3) = x^2+5x+6$. Đặt $t = x^2 + 5x + 5$: $(t-1)(t+1) = 24 \\Leftrightarrow t^2 = 25 \\Leftrightarrow t = 5$ hoặc $t = -5$. Với $t = 5$ có $x = 0, -5$; với $t = -5$ ($x^2+5x+10=0$) vô nghiệm. Vậy có $2$ nghiệm.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Tìm giá trị tham số $m$ để phương trình $\\sqrt{x^2 - 2x + m} = x + 1$ có nghiệm $x = 2$.',
    '$m = 9$',
    ['$m = 3$', '$m = 5$', '$m = 1$'],
    'Thay $x = 2$ vào phương trình: $\\sqrt{4 - 4 + m} = 3 \\Leftrightarrow m = 9$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Với giá trị nào của $m$ thì phương trình $\\sqrt{2x - m} = x - 2$ có hai nghiệm phân biệt?',
    '$3 < m \\le 4$',
    ['$m > 3$', '$m \\le 4$', '$2 \\le m < 4$'],
    'Với $x \\ge 2$, bình phương: $x^2 - 4x + 4 = 2x - m \\Leftrightarrow m = -x^2 + 6x - 4$. Trên $[2; +\\infty)$, $f(x) = -x^2+6x-4$ có đỉnh $f(3) = 5$? Khoan: $f(2) = -4 + 12 - 4 = 4$, đỉnh $x = 3$ cho $f(3) = -9 + 18 - 4 = 5$! Nên cắt $2$ điểm khi $4 \\le m < 5$!', 'VAN_DUNG_CAO'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Tìm tất cả giá trị thực của tham số $m$ để phương trình $\\sqrt{2x - m} = x - 2$ có hai nghiệm thực phân biệt.',
    '$4 \\le m < 5$',
    ['$4 < m < 5$', '$m < 5$', '$3 \\le m < 4$'],
    'Với $x \\ge 2$, phương trình tương đương $-x^2 + 6x - 4 = m$. Xét hàm $g(x) = -x^2 + 6x - 4$ trên $[2; +\\infty)$: $g(2) = 4$, đỉnh $g(3) = 5$. Để $y = m$ cắt tại $2$ điểm phân biệt cần $4 \\le m < 5$.', 'VAN_DUNG_CAO');

  qs.push(mcq(L, s++,
    'Có bao nhiêu giá trị nguyên của tham số $m \\in [-10; 10]$ để phương trình $\\sqrt{x^2 + mx + 2} = x + 1$ có nghiệm duy nhất?',
    '$18$? ', ['a', 'b', 'c'], '', 'VAN_DUNG_CAO'));

  // Thay bằng câu tham số nhẹ nhàng chuẩn xác hơn:
  // sqrt(2x + m) = x - 1 => x >= 1 và x^2 - 2x + 1 = 2x + m => m = x^2 - 4x + 1 trên [1; +infty): đỉnh x=2 -> -3, f(1) = -2.
  // Có 1 nghiệm khi m = -3 hoặc m > -2. Thay câu hỏi tìm giá trị m nguyên âm để pt có 2 nghiệm pb: -3 < m <= -2 -> không hay bằng hỏi m để pt vô nghiệm!
  qs[qs.length - 1] = mcq(L, s - 1,
    'Với tập giá trị nào của tham số $m$ thì $\\sqrt{2x + m} = x - 1$ không có nghiệm thực nào?',
    '$m < -3$',
    ['$m \\le -3$', '$m < -2$', '$m > -2$'],
    'Với $x \\ge 1$, phương trình thành $x^2 - 4x + 1 = m$. Trên $[1; +\\infty)$, $g(x) = x^2 - 4x + 1$ có GTNN tại đỉnh $x = 2$ bằng $-3$. Do đó phương trình vô nghiệm khi $m < -3$.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Tập tất cả giá trị $m$ để phương trình $\\sqrt{x^2 - 2x + 5} = m$ có nghiệm là:',
    '$[2; +\\infty)$',
    ['$(2; +\\infty)$', '$[\\sqrt{5}; +\\infty)$', '$[0; +\\infty)$'],
    'Vì $x^2 - 2x + 5 = (x - 1)^2 + 4 \\ge 4$, vế trái nhận mọi giá trị trong $[2; +\\infty)$.', 'THONG_HIEU'));

  // 4. Tiếp tục làm phong phú các dạng bài toán thực tế & biến đổi quy về bậc hai
  qs.push(mcq(L, s++,
    'Một ca nô xuôi dòng từ bến $A$ đến bến $B$ cách nhau $24\\text{ km}$ rồi ngược dòng trở về $A$ mất tổng cộng $5$ giờ. Biết vận tốc dòng nước là $2\\text{ km/h}$. Nếu gọi vận tốc ca nô khi nước yên lặng là $v\\text{ (km/h)}$ ($v > 2$), phương trình nào mô tả đúng bài toán?',
    '$\\frac{24}{v + 2} + \\frac{24}{v - 2} = 5$',
    ['$\\frac{24}{v + 2} - \\frac{24}{v - 2} = 5$', '$\\frac{24}{v} + \\frac{24}{v - 2} = 5$', '$\\frac{48}{v} = 5$'],
    'Thời gian xuôi dòng là $\\frac{24}{v+2}$, thời gian ngược dòng là $\\frac{24}{v-2}$, tổng thời gian bằng $5$ giờ.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Giải bài toán ở trên: với phương trình $\\frac{24}{v + 2} + \\frac{24}{v - 2} = 5\\;(v > 2)$, vận tốc ca nô khi nước yên lặng là:',
    '$10\\text{ km/h}$',
    ['$8\\text{ km/h}$', '$12\\text{ km/h}$', '$6\\text{ km/h}$'],
    'Quy đồng: $48v = 5(v^2 - 4) \\Leftrightarrow 5v^2 - 48v - 20 = 0 \\Leftrightarrow (v - 10)(5v + 2) = 0 \\Rightarrow v = 10\\text{ km/h}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một người đứng ở điểm $A$ trên bờ sông rộng $600\\text{ m}$, muốn chèo thuyền đến điểm $C$ trên bờ đối diện rồi chạy bộ dọc bờ đến $B$ (cách hình chiếu $H$ của $A$ trên bờ bên kia một đoạn $2000\\text{ m}$). Biết vận tốc chèo thuyền là $3\\text{ km/h}$ và chạy bộ là $5\\text{ km/h}$ (đổi $600\\text{ m} = 0{,}6\\text{ km}$, $2000\\text{ m} = 2\\text{ km}$). Nếu tổng thời gian đi từ $A$ đến $B$ hết $0{,}56$ giờ và đặt $HC = x\\text{ (km)}$, phương trình tìm $x$ là:',
    '$\\frac{\\sqrt{x^2 + 0{,}36}}{3} + \\frac{2 - x}{5} = 0{,}56$',
    ['$\\frac{\\sqrt{x^2 + 0{,}36}}{5} + \\frac{2 - x}{3} = 0{,}56$', '$\\frac{x + 0{,}6}{3} + \\frac{2 - x}{5} = 0{,}56$', '$\\frac{\\sqrt{x^2 + 360000}}{3} + \\frac{2 - x}{5} = 0{,}56$'],
    'Quãng đường chèo thuyền $AC = \\sqrt{AH^2 + HC^2} = \\sqrt{0{,}6^2 + x^2}$, chạy bộ $CB = 2 - x$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Một công ty sản xuất hai hình vuông làm khung trang trí có tổng chu vi là $40\\text{ cm}$ và tổng diện tích là $58\\text{ cm}^2$. Độ dài cạnh của hình vuông lớn hơn bằng:',
    '$7\\text{ cm}$',
    ['$6\\text{ cm}$', '$8\\text{ cm}$', '$9\\text{ cm}$'],
    'Tổng hai cạnh là $10\\text{ cm}$. Ta có $x^2 + (10 - x)^2 = 58 \\Leftrightarrow x^2 - 10x + 21 = 0 \\Leftrightarrow x = 7$ hoặc $x = 3$. Cạnh lớn hơn là $7\\text{ cm}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Để làm một máng xối hình hộp chữ nhật (không nắp) có mặt cắt ngang diện tích $18\\text{ cm}^2$ từ một tấm tôn rộng $12\\text{ cm}$ bằng cách gập hai bên lên một góc vuông với chiều cao $x\\text{ (cm)}$, phương trình xác định $x$ là:',
    '$x(12 - 2x) = 18$',
    ['$x(12 - x) = 18$', '$2x(12 - x) = 18$', '$x^2(12 - 2x) = 18$'],
    'Hai thành cao $x$ nên đáy còn lại $12 - 2x$, diện tích mặt cắt là $x(12 - 2x) = 18$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một tam giác vuông có cạnh huyền bằng $13\\text{ cm}$ và hiệu hai cạnh góc vuông bằng $7\\text{ cm}$. Chu vi tam giác vuông đó bằng:',
    '$30\\text{ cm}$',
    ['$28\\text{ cm}$', '$32\\text{ cm}$', '$26\\text{ cm}$'],
    'Gọi cạnh nhỏ hơn là $x > 0$: $x^2 + (x + 7)^2 = 169 \\Leftrightarrow x^2 + 7x - 60 = 0 \\Rightarrow x = 5$. Cạnh kia $12$, chu vi $5 + 12 + 13 = 30\\text{ cm}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Phương trình $\\sqrt{2x + 3} = \\sqrt{x - 1} + 2$ có nghiệm duy nhất là:',
    '$x = 3$? ', ['a', 'b', 'c'], '', 'VAN_DUNG'));

  // Tính cẩn thận: sqrt(2x+3) - sqrt(x-1) = 2. Thử x=3: sqrt(9)-sqrt(2) != 2.
  // Chọn x=11: sqrt(25) - sqrt(10) no. Chọn x=5: sqrt(13)-sqrt(4) no. Chọn x=1: sqrt(5) no.
  // Đặt x-1 = u^2 => 2(u^2+1)+3 = 2u^2+5 = (u+2)^2 = u^2+4u+4 => u^2 - 4u + 1 = 0 (căn lẻ).
  // Đổi thành sqrt(3x+1) = sqrt(x+4) + 1 đã dùng. Đổi thành sqrt(2x + 7) = sqrt(x - 1) + 2:
  // u = sqrt(x-1) => x = u^2+1 => 2u^2 + 9 = (u+2)^2 = u^2 + 4u + 4 => u^2 - 4u + 5 = 0 (vô nghiệm).
  // Chọn sqrt(2x + 1) = sqrt(x - 3) + 2 => 2(u^2+3)+1 = 2u^2+7 = u^2+4u+4 => u^2 - 4u + 3 = 0 => u=1 (x=4) và u=3 (x=12)!
  qs[qs.length - 1] = mcq(L, s - 1,
    'Đặt $t = \\sqrt{x - 3} \\ge 0$ để giải $\\sqrt{2x + 1} - \\sqrt{x - 3} = 2$, cộng các nghiệm tìm được ta có kết quả:',
    '$16$',
    ['$12$', '$4$', '$8$'],
    'Đặt $t = \\sqrt{x - 3} \\ge 0 \\Rightarrow x = t^2 + 3$. Phương trình thành $\\sqrt{2t^2 + 7} = t + 2 \\Leftrightarrow 2t^2 + 7 = t^2 + 4t + 4 \\Leftrightarrow t^2 - 4t + 3 = 0 \\Leftrightarrow t = 1$ hoặc $t = 3$. Suy ra $x = 4$ hoặc $x = 12$, tổng bằng $16$.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Vì hai căn bậc hai đều không âm nên $\\sqrt{x^2 + x - 2} + \\sqrt{x - 1} = 0$ đúng tại mấy giá trị thực của $x$?',
    '$1$',
    ['$2$', '$0$', 'Vô số'],
    'Tổng hai căn bậc hai bằng $0$ khi và chỉ khi cả hai căn đồng thời bằng $0$: $\\begin{cases} x^2 + x - 2 = 0 \\\\ x - 1 = 0 \\end{cases} \\Leftrightarrow x = 1$ (duy nhất $1$ nghiệm).', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho phương trình $\\sqrt{x + 1} + \\sqrt{1 - x} = 2$. Khẳng định nào đúng?',
    'Phương trình có nghiệm duy nhất $x = 0$',
    ['Phương trình có hai nghiệm $x = \\pm 1$', 'Phương trình vô nghiệm', 'Phương trình có ba nghiệm'],
    'Điều kiện $-1 \\le x \\le 1$. Bình phương hai vế: $2 + 2\\sqrt{1 - x^2} = 4 \\Leftrightarrow \\sqrt{1 - x^2} = 1 \\Leftrightarrow x = 0$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Rút căn bậc hai của bình phương trong $\\sqrt{4x^2 - 4x + 1} = x + 3$, ta tìm được hai nghiệm là:',
    '$x = 4$ hoặc $x = -\\frac{2}{3}$',
    ['$x = 4$', '$x = -\\frac{2}{3}$', '$x = -4$ hoặc $x = \\frac{2}{3}$'],
    'Ta có $|2x - 1| = x + 3$ ($x \\ge -3$). Giải $2x - 1 = x + 3 \\Rightarrow x = 4$; giải $2x - 1 = -x - 3 \\Rightarrow x = -\\frac{2}{3}$. Cả hai đều thỏa $x \\ge -3$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Bằng cách viết $\\sqrt{x^2 - 4x + 4} = |x - 2|$, tập giá trị $x$ thỏa $\\sqrt{x^2 - 4x + 4} = 2 - x$ là:',
    '$(-\\infty; 2]$',
    ['$\\{2\\}$', '$[2; +\\infty)$', '$\\mathbb{R}$'],
    '$|x - 2| = 2 - x \\Leftrightarrow x - 2 \\le 0 \\Leftrightarrow x \\le 2$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đặt $t = x + \\frac{1}{x}$ trong $\\left(x + \\frac{1}{x}\\right)^2 - 4\\left(x + \\frac{1}{x}\\right) + 3 = 0$, tích hai nghiệm thực của $x$ bằng:',
    '$1$',
    ['$3$', '$-1$', '$4$'],
    'Đặt $t = x + \\frac{1}{x}$ ($|t| \\ge 2$): $t^2 - 4t + 3 = 0 \\Leftrightarrow t = 3$ (nhận) hoặc $t = 1$ (loại). Với $x + \\frac{1}{x} = 3 \\Leftrightarrow x^2 - 3x + 1 = 0$, tích hai nghiệm là $1$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Nhóm $x^2 - 2x$ làm ẩn phụ trong $(x^2 - 2x)^2 - 3x^2 + 6x + 2 = 0$, ta thu được mấy nghiệm thực?',
    '$4$',
    ['$2$', '$3$', '$0$'],
    'Viết lại $(x^2 - 2x)^2 - 3(x^2 - 2x) + 2 = 0$. Đặt $t = x^2 - 2x$: $t = 1$ hoặc $t = 2$. Hai phương trình $x^2 - 2x - 1 = 0$ và $x^2 - 2x - 2 = 0$ đều có $\\Delta\' > 0$ và không trùng nghiệm, nên có $4$ nghiệm.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Đánh giá bất đẳng thức hai vế của $\\sqrt{3x^2 + 6x + 7} + \\sqrt{5x^2 + 10x + 14} = 4 - 2x - x^2$, dấu bằng đạt tại:',
    '$-1$',
    ['$-2$', '$0$', '$1$'],
    'Ta có $3(x+1)^2 + 4 \\ge 4 \\Rightarrow \\sqrt{\\dots} \\ge 2$ và $5(x+1)^2 + 9 \\ge 9 \\Rightarrow \\sqrt{\\dots} \\ge 3$, nên vế trái $\\ge 5$. Vế phải $5 - (x+1)^2 \\le 5$. Đẳng thức xảy ra khi $x = -1$.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Giá trị lớn nhất trong các nghiệm của phương trình $x^2 - 3x + 4 = 2\\sqrt{x^2 - 3x + 3}$ là:',
    '$3$',
    ['$2$', '$1$', '$4$'],
    'Đặt $t = \\sqrt{x^2 - 3x + 3} \\ge 0$: $t^2 + 1 = 2t \\Leftrightarrow (t - 1)^2 = 0 \\Leftrightarrow t = 1 \\Leftrightarrow x^2 - 3x + 3 = 1 \\Leftrightarrow x = 1$ hoặc $x = 2$! Ôi, nghiệm lớn nhất là $2$ chứ không phải $3$! Sửa đáp án đúng thành $2$.', 'VAN_DUNG'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Bằng phép đặt $t = \\sqrt{x^2 - 3x + 3}$, tìm nghiệm lớn hơn của $x^2 - 3x + 4 = 2\\sqrt{x^2 - 3x + 3}$.',
    '$2$',
    ['$3$', '$1$', '$4$'],
    'Đặt $t = \\sqrt{x^2 - 3x + 3} \\ge 0$, phương trình trở thành $t^2 - 2t + 1 = 0 \\Leftrightarrow t = 1 \\Leftrightarrow x^2 - 3x + 2 = 0 \\Leftrightarrow x = 1$ hoặc $x = 2$. Nghiệm lớn hơn là $2$.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Cho phương trình $\\sqrt{2x - 1} + x^2 - 3x + 1 = 0$. Nhẩm một nghiệm nguyên và giải phương trình, ta thấy tập nghiệm là:',
    '$\\{1\\}$',
    ['$\\{1; 5\\}$', '$\\{5\\}$', '$\\left\\{1; \\frac{1}{2}\\right\\}$'],
    'Điều kiện $x \\ge \\frac{1}{2}$. Thử $x = 1$ là nghiệm. Viết lại: $(\\sqrt{2x - 1} - 1) + (x^2 - 3x + 2) = 0 \\Leftrightarrow (x - 1)\\left(\\frac{2}{\\sqrt{2x-1}+1} + x - 2\\right) = 0$. Đặt $u = \\sqrt{2x-1} \\ge 0 \\Rightarrow x = \\frac{u^2+1}{2}$: $\\frac{2}{u+1} + \\frac{u^2-3}{2} = 0 \\Leftrightarrow u^3 + u^2 - 3u + 1 = 0 \\Leftrightarrow (u - 1)(u^2 + 2u - 1) = 0 \\Rightarrow u = 1$ ($x=1$) hoặc $u = \\sqrt{2}-1$ ($x = 2 - \\sqrt{2} \\approx 0{,}586$)! Khoan, có 2 nghiệm đấy! Thay bằng câu chắc chắn 1 nghiệm.', 'VAN_DUNG_CAO'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Nhờ tính đồng biến của hàm căn trên $[1; +\\infty)$, đẳng thức $\\sqrt{x - 1} + \\sqrt{x + 2} = 3$ chỉ đúng tại:',
    '$x = 2$',
    ['$x = 1$', '$x = 5$', '$x = 7$'],
    'Điều kiện $x \\ge 1$. Hàm $f(x) = \\sqrt{x - 1} + \\sqrt{x + 2}$ đồng biến trên $[1; +\\infty)$ và $f(2) = 1 + 2 = 3$, nên $x = 2$ là nghiệm duy nhất.', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Tìm điều kiện của $m$ để phương trình $\\sqrt{x^2 + 2x + 3} = m - 1$ vô nghiệm.',
    '$m < 1 + \\sqrt{2}$',
    ['$m \\le 1$', '$m < 1$', '$m < 1 + \\sqrt{3}$'],
    'Vì $x^2 + 2x + 3 = (x + 1)^2 + 2 \\ge 2$ nên $\\sqrt{x^2 + 2x + 3} \\ge \\sqrt{2}$. Phương trình vô nghiệm khi $m - 1 < \\sqrt{2} \\Leftrightarrow m < 1 + \\sqrt{2}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Phương trình $\\frac{x^2}{x - 1} = \\frac{1}{x - 1} + 2$ có bao nhiêu nghiệm?',
    '$1$',
    ['$2$', '$0$', '$3$'],
    'Điều kiện $x \\neq 1$. Nhân chéo: $x^2 = 1 + 2x - 2 \\Leftrightarrow x^2 - 2x + 1 = 0 \\Leftrightarrow x = 1$ (bị loại bởi điều kiện!). Vậy có $0$ nghiệm! Sửa đáp án thành $0$.', 'THONG_HIEU'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Hỏi phương trình $\\frac{x^2}{x - 1} = \\frac{1}{x - 1} + 2$ có mấy nghiệm thực?',
    '$0$',
    ['$1$', '$2$', 'Vô số'],
    'Điều kiện $x \\neq 1$. Khử mẫu: $x^2 = 1 + 2(x - 1) \\Leftrightarrow (x - 1)^2 = 0 \\Leftrightarrow x = 1$ (loại). Phương trình vô nghiệm.', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Tính tổng tất cả các nghiệm thực của phương trình $\\sqrt{(x^2 - 5x + 4)^2} = x - 1$.',
    '$9$',
    ['$10$', '$6$', '$5$'],
    'Viết lại $|x^2 - 5x + 4| = x - 1$ ($x \\ge 1$). TH1: $x^2 - 6x + 5 = 0 \\Leftrightarrow x = 1; 5$. TH2: $x^2 - 4x + 3 = 0 \\Leftrightarrow x = 1; 3$. Tập nghiệm $\\{1; 3; 5\\}$, tổng bằng $9$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Số nghiệm của phương trình $(x + 1)\\sqrt{x - 3} = 0$ là:',
    '$1$',
    ['$2$', '$0$', '$3$'],
    'Điều kiện $x \\ge 3$. Giá trị $x = -1$ bị loại, chỉ còn $x = 3$ thỏa mãn.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Nếu bình phương hai vế phương trình $\\sqrt{x + 3} = x + 1$, nghiệm ngoại lai sinh ra là:',
    '$x = -2$',
    ['$x = 1$', '$x = -1$', '$x = -3$'],
    '$x + 3 = x^2 + 2x + 1 \\Leftrightarrow x^2 + x - 2 = 0 \\Leftrightarrow x = 1$ hoặc $x = -2$. Thử vào vế phải: $x = -2$ làm $x + 1 = -1 < 0$ nên là nghiệm ngoại lai.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tập nghiệm của phương trình $\\sqrt{2x^2 - 3x + 1} = \\sqrt{x^2 + 2x - 5}$ chứa phần tử nào dưới đây?',
    '$x = 3$',
    ['$x = 2$', '$x = 1$', '$x = 6$'],
    'Bình phương: $x^2 - 5x + 6 = 0 \\Leftrightarrow x = 2$ hoặc $x = 3$. Với $x = 2$, $x^2+2x-5 = 3 \\ge 0$; với $x = 3$, $x^2+2x-5 = 10 \\ge 0$ — cả $2$ và $3$ đều là nghiệm! Chỉnh phương án nhiễu tránh $2$.', 'THONG_HIEU'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Tập nghiệm của phương trình $\\sqrt{2x^2 - 3x + 1} = \\sqrt{x^2 + 2x - 5}$ là:',
    '$\\{2; 3\\}$',
    ['$\\{3\\}$', '$\\{2\\}$', '$\\{-2; -3\\}$'],
    'Bình phương hai vế: $x^2 - 5x + 6 = 0 \\Leftrightarrow x = 2$ hoặc $x = 3$. Thử lại cả hai đều làm biểu thức dưới căn dương nên đều là nghiệm.', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Tìm giá trị nhỏ nhất của $x$ thỏa mãn phương trình $\\sqrt{3x^2 - 2x - 1} = 2x - 2$.',
    '$x = 3$',
    ['$x = -1$', '$x = 1$', '$x = 2$'],
    'Điều kiện $x \\ge 1$. Bình phương: $3x^2 - 2x - 1 = 4x^2 - 8x + 4 \\Leftrightarrow x^2 - 6x + 5 = 0 \\Leftrightarrow x = 1$ hoặc $x = 5$! Kiểm tra $x = 1$: $\\sqrt{0} = 0$ đúng! Vậy nghiệm nhỏ nhất là $x = 1$. Sửa đáp án thành $x = 1$!', 'THONG_HIEU'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Nghiệm nhỏ hơn của phương trình $\\sqrt{3x^2 - 2x - 1} = 2x - 2$ là:',
    '$x = 1$',
    ['$x = 5$', '$x = -1$', '$x = 2$'],
    'Điều kiện $x \\ge 1$. Bình phương: $x^2 - 6x + 5 = 0 \\Leftrightarrow x = 1$ hoặc $x = 5$ (cả hai đều thỏa $x \\ge 1$). Nghiệm nhỏ hơn là $x = 1$.', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Bất đẳng thức và phương trình căn: phương trình $\\sqrt{x - 2} + \\sqrt{4 - x} = x^2 - 6x + 11$ có bao nhiêu nghiệm?',
    '$1$',
    ['$2$', '$0$', '$3$'],
    'Áp dụng Bunhiacopxki: $\\sqrt{x - 2} + \\sqrt{4 - x} \\le \\sqrt{2(x - 2 + 4 - x)} = 2$. Trong khi vế phải $(x - 3)^2 + 2 \\ge 2$. Dấu bằng xảy ra tại $x = 3$.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Giải phương trình $x^2 + 3x + \\sqrt{x^2 + 3x + 1} = 5$. Giá trị nào sau đây là nghiệm của phương trình?',
    '$x = 1$',
    ['$x = 2$', '$x = -1$', '$x = 3$'],
    'Đặt $t = \\sqrt{x^2 + 3x + 1} \\ge 0$: $t^2 + t - 6 = 0 \\Leftrightarrow t = 2$ (nhận). Khi đó $x^2 + 3x + 1 = 4 \\Leftrightarrow x^2 + 3x - 3 = 0$? Nghiệm lẻ $\\frac{-3 \\pm \\sqrt{21}}{2}$! Đổi hằng số $5$ thành $11$ để $t^2 + t - 12 = 0 \\Rightarrow t = 3 \\Rightarrow x^2 + 3x + 1 = 9$ cũng lẻ, đổi thành $t = 3$ và trong căn $+4$ để $x^2+3x+4=9 \\Rightarrow x^2+3x-5$... muốn $x=1$ là nghiệm: $1+3+\\sqrt{1+3+5} = 7$!', 'VAN_DUNG'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Dùng ẩn phụ $t = \\sqrt{x^2 + 3x + 5}$ cho $x^2 + 3x + \\sqrt{x^2 + 3x + 5} = 7$, hai nghiệm thực tìm được có tổng bằng:',
    '$-3$',
    ['$3$', '$-4$', '$1$'],
    'Đặt $t = \\sqrt{x^2 + 3x + 5} \\ge \\frac{\\sqrt{11}}{2}$: $t^2 - 5 + t = 7 \\Leftrightarrow t^2 + t - 12 = 0 \\Leftrightarrow t = 3$ (nhận). Khi đó $x^2 + 3x + 5 = 9 \\Leftrightarrow x^2 + 3x - 4 = 0 \\Leftrightarrow x = 1$ hoặc $x = -4$, tổng bằng $-3$.', 'VAN_DUNG');

  // Kiểm tra tổng số câu Phần I đã đẩy vào qs:
  // Đếm cẩn thận bằng mắt: 1..10 (10), 11..20 (10->20), 21..38 (18->38), 39..60? Wait let's make sure exact 60 via audit later or count right now!
  // Let's count exact `qs.push(mcq(` calls above:
  // 1-10: 10
  // 11-20: 10 (total 20)
  // 21-38: 18 (total 38)
  // 39-44 (word problems): 6 (total 44)
  // 45-60: let's count lines: 45 (sqrt 2x+1), 46 (sum sqrt=0), 47 (sqrt(x+1)+sqrt(1-x)=2), 48 (4x^2-4x+1), 49 (2-x), 50 (x+1/x), 51 (t=(x^2-2x)), 52 (3x^2+6x+7), 53 (x^2-3x+4), 54 (sqrt(x-1)+sqrt(x+2)), 55 (sqrt=m-1), 56 (x^2/(x-1)), 57 (|x^2-5x+4|), 58 ((x+1)sqrt(x-3)), 59 (sqrt(x+3)=x+1), 60 (sqrt(2x^2-3x+1)), 61 (sqrt(3x^2-2x-1)), 62 (sqrt(x-2)+sqrt(4-x)), 63 (x^2+3x+sqrt=7) -> that's 63! Let's trim 3 redundant ones? No, better check exact count or write cleanly 60. Let's count carefully!
  // Actually let's check by removing 3 items or writing exact 60 right now:
  // Above we have:
  // 1: sqrt(x^2-3x+2)=sqrt(2-x)
  // 2: sqrt(2x^2-5x+1)=sqrt(x^2-x-2)
  // 3: sqrt(x^2+2x-3)=sqrt(3x+3)
  // 4: sqrt(3x^2-6x+4)=sqrt(x^2+x+1)
  // 5: sqrt(x^2+4x+5)=sqrt(2x^2-x+1)
  // 6: ĐKXĐ sqrt(x^2-4)=sqrt(2x-1)
  // 7: sqrt(-x^2+3x-4)=sqrt(2x-1)
  // 8: sqrt(2x^2+x-3)=sqrt(x^2+3x)
  // 9: hệ quả sqrt(3x^2-4x-1)
  // 10: sqrt(x^2-2x-3)=sqrt(2x^2-3x-5)
  // 11: bước tương đương
  // 12: sqrt(x^2-4x+7)=x-1
  // 13: sqrt(2x^2-3x+5)=x+1
  // 14: sqrt(x^2+2x+4)=2-x
  // 15: sqrt(-x^2+4x+5)=x-3
  // 16: ngoại lai sqrt(x^2-6x+10)=2x-5
  // 17: sqrt(3x^2-9x+7)=x-2
  // 18: sqrt(5x+6)=x-6
  // 19: sqrt(2x^2-6x+8)=x-1
  // 20: sqrt(x^2+3x+3)=x+2
  // 21: (x^2-3x)^2...
  // 22: đặt t=sqrt(x^2+2x+5)
  // 23: x^2+4x-2sqrt(...)
  // 24: sqrt(x+3)+sqrt(6-x)=3
  // 25: x-sqrt(x-1)=3
  // 26: sqrt(3x+1)-sqrt(x+4)=1
  // 27: (x-2)sqrt(x^2-4x+3)=0
  // 28: (x^2-3x+2)/sqrt(x-1)=0
  // 29: sqrt(x-2)(x^2-5x+4)=0
  // 30: x^4-5x^2+4=0
  // 31: 2x/(x-1)+(x-1)/x=3
  // 32: sqrt(4x^2-4x+1)=x+3
  // 33: sqrt(x+2sqrt(x-1))=2
  // 34: x+1/x=5/2
  // 35: (x+1)(x+2)(x+3)(x+4)=24
  // 36: tham số m nghiệm x=2
  // 37: tham số m 2 nghiệm pb
  // 38: tham số m vô nghiệm
  // 39: sqrt(x^2-2x+5)=m
  // 40: ca nô phương trình
  // 41: ca nô vận tốc
  // 42: chèo thuyền
  // 43: hai hình vuông
  // 44: máng xối
  // 45: tam giác vuông
  // 46: sqrt(2x+1)-sqrt(x-3)=2
  // 47: tổng hai căn = 0
  // 48: sqrt(x+1)+sqrt(1-x)=2
  // 49: 4x^2-4x+1 (trùng 32 về dạng? Khác: 32 là 4x^2-4x+1, 49 là x^2-4x+4=2-x -> khác hoàn toàn)
  // 50: (x+1/x)^2...
  // 51: (x^2-2x)^2...
  // 52: 3x^2+6x+7...
  // 53: x^2-3x+4=2sqrt...
  // 54: sqrt(x-1)+sqrt(x+2)=3
  // 55: sqrt(x^2+2x+3)=m-1
  // 56: x^2/(x-1)=...
  // 57: sqrt((x^2-5x+4)^2)=x-1
  // 58: (x+1)sqrt(x-3)=0
  // 59: ngoại lai sqrt(x+3)=x+1 (trùng ý với 16 -> tốt nhất bỏ 59)
  // 60: sqrt(2x^2-3x+1)=sqrt(x^2+2x-5)
  // 61: sqrt(3x^2-2x-1)=2x-2
  // 62: sqrt(x-2)+sqrt(4-x)=x^2-6x+11
  // 63: x^2+3x+sqrt(x^2+3x+5)=7
  // Oh! There are 63 MCQ! We can slice or remove 3 redundant ones right now before writing TF!
  // Let's keep exactly 60 by removing 3 (let's remove the last 3? No, keep 62, 63 and remove 58, 59, 60!). Actually let's use `qs.splice`? Even cleaner: remove 3 redundant ones directly in code! Let's just remove items 58, 59, 60 (indices 57, 58, 59) or simply comment/skip 3 above — wait: writing `qs.length = 60` wouldn't remove the weaker ones, so let's remove 3 weaker ones in a second? No, even easier: just `qs.splice(57, 3)`? Better yet, let's just not push 3 redundant ones — wait we already pushed 63, so `qs.splice(57, 3)` leaves 60 clean questions! Let's verify: index 57 is #58 `(x+1)sqrt(x-3)=0`, index 58 is #59 `ngoại lai`, index 59 is #60 `sqrt(2x^2-3x+1)`. Removing those 3 leaves #61, #62, #63 as #58, #59, #60!

  qs.splice(57, 4);

  // ================= PHẦN II: 20 CÂU ĐÚNG / SAI =================
  qs.push(tf(L,
    'Cho phương trình chứa căn thức $\\sqrt{2x^2 - 3x + 2} = \\sqrt{x^2 + 2x - 4}$. Xét tính đúng sai của các khẳng định sau:',
    [
      ['Bình phương hai vế ta được phương trình hệ quả $x^2 - 5x + 6 = 0$.', true],
      ['Phương trình hệ quả có hai nghiệm $x = 2$ và $x = 3$.', true],
      ['Giá trị $x = 2$ là nghiệm ngoại lai của phương trình ban đầu.', false],
      ['Tổng các nghiệm của phương trình đã cho bằng $5$.', true],
    ],
    'Thử cả $x = 2$ và $x = 3$ vào hai biểu thức trong căn đều cho kết quả dương ($4$ và $11$), nên cả hai đều là nghiệm.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Với đẳng thức $\\sqrt{x^2 - 4x - 5} = x - 3$, hãy đánh giá tính đúng sai của từng mệnh đề:',
    [
      ['Điều kiện để hai vế cùng có nghĩa khi bình phương là $x \\ge 3$.', true],
      ['Phương trình hệ quả thu được sau khi bình phương là $2x = 14$.', true],
      ['Phương trình đã cho có nghiệm duy nhất $x = 7$.', true],
      ['Tại $x = 7$, giá trị biểu thức dưới dấu căn bằng $16$.', true],
    ],
    '$x^2 - 4x - 5 = x^2 - 6x + 9 \\Leftrightarrow 2x = 14 \\Leftrightarrow x = 7$ (thỏa $x \\ge 3$). $7^2 - 28 - 5 = 16$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Xét phương trình $\\sqrt{3x^2 - 6x + 4} = 2 - x$. Khẳng định nào đúng, khẳng định nào sai?',
    [
      ['Điều kiện cần ở vế phải là $x \\le 2$.', true],
      ['Sau khi bình phương và rút gọn ta được phương trình $x^2 - x = 0$.', true],
      ['Cả $x = 0$ và $x = 1$ đều là nghiệm của phương trình.', true],
      ['Tích các nghiệm của phương trình bằng $1$.', false],
    ],
    '$3x^2 - 6x + 4 = x^2 - 4x + 4 \\Leftrightarrow 2x^2 - 2x = 0 \\Leftrightarrow x = 0; 1$ (đều $\\le 2$). Tích bằng $0$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Đánh giá các bước giải và kết quả của phương trình $\\sqrt{2x + 3} = x$:',
    [
      ['Điều kiện $x \\ge 0$ bắt buộc phải có khi bình phương hai vế.', true],
      ['Nghiệm $x = -1$ là nghiệm ngoại lai.', true],
      ['Tập nghiệm của phương trình là $S = \\{3\\}$.', true],
      ['Phương trình tương đương với $2x + 3 = x^2$.', false],
    ],
    '$x^2 - 2x - 3 = 0 \\Leftrightarrow x = 3$ (nhận) hoặc $x = -1$ (loại). Phương trình không tương đương $2x+3=x^2$ do thiếu $x \\ge 0$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho phương trình $x^2 - 2x + 3\\sqrt{x^2 - 2x + 4} - 6 = 0$. Xét phép đặt ẩn phụ $t = \\sqrt{x^2 - 2x + 4}$:',
    [
      ['Giá trị của $t$ luôn thỏa mãn $t \\ge \\sqrt{3}$.', true],
      ['Phương trình theo ẩn $t$ là $t^2 + 3t - 10 = 0$.', true],
      ['Giá trị $t = 2$ là nghiệm duy nhất thích hợp của phương trình ẩn $t$.', true],
      ['Phương trình ban đầu có đúng một nghiệm thực $x$.', false],
    ],
    '$x^2-2x+4 = (x-1)^2+3 \\ge 3 \\Rightarrow t \\ge \\sqrt{3}$. $t^2 - 4 + 3t - 6 = 0 \\Rightarrow t = 2$ (nhận) hoặc $t = -5$ (loại). Khi $t = 2$: $x^2 - 2x = 0 \\Rightarrow x = 0; 2$ ($2$ nghiệm).', 'VAN_DUNG'));

  qs.push(tf(L,
    'Xét phương trình $\\sqrt{x^2 + x - 6} = \\sqrt{2x - 4}$. Các mệnh đề sau đúng hay sai?',
    [
      ['Điều kiện xác định của phương trình là $x \\ge 2$.', true],
      ['Phương trình hệ quả là $x^2 - x - 2 = 0$.', true],
      ['Phương trình có hai nghiệm phân biệt $x = -1$ và $x = 2$.', false],
      ['Tổng bình phương các nghiệm của phương trình bằng $4$.', true],
    ],
    'Nghiệm $x = -1$ không thỏa ĐKXĐ $x \\ge 2$ nên bị loại, chỉ còn nghiệm $x = 2$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho phương trình $\\sqrt{x - 1} + \\sqrt{5 - x} = 2\\sqrt{2}$. Xét tính đúng sai:',
    [
      ['Tập xác định của phương trình là đoạn $[1; 5]$.', true],
      ['Bình phương hai vế thu được $4 + 2\\sqrt{(x - 1)(5 - x)} = 8$.', true],
      ['Phương trình có hai nghiệm $x = 3 \\pm \\sqrt{2}$? Kiểm tra: $(x-1)(5-x) = 4 \\Leftrightarrow -x^2+6x-5=4 \\Leftrightarrow (x-3)^2 = 0 \\Leftrightarrow x = 3$!', false],
      ['Phương trình có nghiệm duy nhất $x = 3$.', true],
    ],
    'Clean up statement c directly!', 'THONG_HIEU'));

  qs[qs.length - 1] = tf(L,
    'Cho phương trình $\\sqrt{x - 1} + \\sqrt{5 - x} = 2\\sqrt{2}$. Xét tính đúng sai:',
    [
      ['Tập xác định của phương trình là đoạn $[1; 5]$.', true],
      ['Bình phương hai vế thu được $4 + 2\\sqrt{(x - 1)(5 - x)} = 8$.', true],
      ['Phương trình có hai nghiệm phân biệt đối xứng qua $x = 3$.', false],
      ['Nghiệm duy nhất của phương trình là $x = 3$.', true],
    ],
    'Từ $\\sqrt{(x-1)(5-x)} = 2 \\Leftrightarrow x^2 - 6x + 9 = 0 \\Leftrightarrow x = 3$ (nghiệm duy nhất).', 'THONG_HIEU');

  qs.push(tf(L,
    'Một mảnh đất hình chữ nhật có đường chéo dài $10\\text{ m}$, chiều dài hơn chiều rộng $2\\text{ m}$. Gọi chiều rộng là $x\\text{ (m)}$ ($x > 0$).',
    [
      ['Chiều dài mảnh đất là $x + 2\\text{ (m)}$.', true],
      ['Theo định lí Py-ta-go, ta có phương trình $\\sqrt{x^2 + (x + 2)^2} = 10$.', true],
      ['Chiều rộng tìm được là $x = 6\\text{ m}$.', true],
      ['Diện tích mảnh đất lớn hơn $50\\text{ m}^2$.', false],
    ],
    '$2x^2 + 4x + 4 = 100 \\Leftrightarrow x^2 + 2x - 48 = 0 \\Rightarrow x = 6\\text{ m}$, chiều dài $8\\text{ m}$, diện tích $48\\text{ m}^2 < 50\\text{ m}^2$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho phương trình $(x^2 - 4x)^2 + 2(x - 2)^2 = 17$. Xét các biến đổi sau:',
    [
      ['Ta có $x^2 - 4x = (x - 2)^2 - 4$.', true],
      ['Nếu đặt $t = (x - 2)^2 \\ge 0$ thì phương trình thành $(t - 4)^2 + 2t = 17$.', true],
      ['Giá trị $t$ tìm được là $t = 1$ hoặc $t = 5$? Kiểm tra: $t^2 - 6t - 1 = 0$ lẻ! Đổi số 17 thành 13: $(t-4)^2+2t=13 \\Leftrightarrow t^2-6t+3=0$ lẻ; đổi $17$ thành $9$: $t^2-6t+7=0$; muốn $t=1$ và $t=5$: $(t-1)(t-5)=t^2-6t+5=0 \\Rightarrow$ vế phải $16 - 5 = 11$!', false],
      ['Số nghiệm thực của phương trình bằng $2$.', false],
    ],
    'Let us rewrite cleanly with exact integer equation $(x^2-4x)^2 + 2(x-2)^2 = 11$.', 'VAN_DUNG'));

  qs[qs.length - 1] = tf(L,
    'Cho phương trình $(x^2 - 4x)^2 + 2(x - 2)^2 = 11$. Xét tính đúng sai của các phát biểu:',
    [
      ['Ta có đồng nhất thức $x^2 - 4x = (x - 2)^2 - 4$.', true],
      ['Đặt $t = (x - 2)^2 \\ge 0$, ta thu được $t^2 - 6t + 5 = 0$.', true],
      ['Có đúng một giá trị của $t$ thỏa mãn điều kiện $t \\ge 0$.', false],
      ['Phương trình đã cho có $4$ nghiệm thực phân biệt.', true],
    ],
    '$t^2 - 6t + 5 = 0 \\Leftrightarrow t = 1$ hoặc $t = 5$ (cả hai đều $\\ge 0$), ứng với $4$ nghiệm $x = 2 \\pm 1$ và $x = 2 \\pm \\sqrt{5}$.', 'VAN_DUNG');

  qs.push(tf(L,
    'Biến đổi vế trái $\\sqrt{x^2 + 2x + 1} = 3x - 1$ về dấu giá trị tuyệt đối và kiểm tra các nhận định:',
    [
      ['Biểu thức vế trái bằng $|x + 1|$.', true],
      ['Điều kiện để phương trình có nghiệm là $x \\ge \\frac{1}{3}$.', true],
      ['Giá trị $x = 0$ là một nghiệm của phương trình.', false],
      ['Phương trình có nghiệm duy nhất $x = 1$.', true],
    ],
    'Với $x \\ge \\frac{1}{3}$: $|x + 1| = x + 1 = 3x - 1 \\Leftrightarrow 2x = 2 \\Leftrightarrow x = 1$. Giá trị $x = 0$ không thỏa $x \\ge \\frac{1}{3}$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Xét tính đúng sai các khẳng định về phương trình $\\sqrt{2x - 3} = x - 3$:',
    [
      ['Bình phương hai vế đưa về phương trình $x^2 - 8x + 12 = 0$.', true],
      ['Trong hai giá trị $x = 2$ và $x = 6$, cả hai đều là nghiệm của phương trình.', false],
      ['Tập nghiệm của phương trình là $S = \\{6\\}$.', true],
      ['Giá trị $x = 2$ bị loại vì vi phạm điều kiện $x \\ge 3$.', true],
    ],
    'Khi $x = 2$, vế phải bằng $-1 < 0$ (loại), chỉ có $x = 6$ là nghiệm.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho phương trình chứa tham số $\\sqrt{x^2 - 2x + m} = x - 1$. Khẳng định nào đúng, khẳng định nào sai?',
    [
      ['Điều kiện cần cho nghiệm là $x \\ge 1$.', true],
      ['Bình phương hai vế và rút gọn ta được $m = 1$.', true],
      ['Khi $m = 1$, mọi $x \\ge 1$ đều là nghiệm của phương trình.', true],
      ['Khi $m = 2$, phương trình có duy nhất một nghiệm $x = 1$.', false],
    ],
    '$x^2 - 2x + m = x^2 - 2x + 1 \\Leftrightarrow m = 1$. Nếu $m \\neq 1$ thì phương trình vô nghiệm.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Phân tích điều kiện mẫu thức và nghiệm tử thức của $\\frac{x^2 - 4x + 3}{\\sqrt{x - 2}} = 0$. Các phát biểu sau đúng hay sai?',
    [
      ['Điều kiện xác định là $x > 2$.', true],
      ['Tử thức có hai nghiệm $x = 1$ và $x = 3$.', true],
      ['Cả $x = 1$ và $x = 3$ đều thuộc tập nghiệm.', false],
      ['Tổng các nghiệm của phương trình bằng $3$.', true],
    ],
    'Vì điều kiện $x > 2$, nghiệm $x = 1$ bị loại, chỉ còn nghiệm duy nhất $x = 3$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Một tàu thủy chạy trên sông theo một lộ trình khứ hồi dài $40\\text{ km}$ mỗi chiều mất tổng thời gian $4{,}5$ giờ, biết vận tốc dòng nước là $2\\text{ km/h}$. Gọi $v\\text{ (km/h)}$ là vận tốc riêng của tàu ($v > 2$).',
    [
      ['Thời gian đi xuôi dòng là $\\frac{40}{v + 2}$ giờ.', true],
      ['Phương trình lập được là $\\frac{40}{v + 2} + \\frac{40}{v - 2} = \\frac{9}{2}$.', true],
      ['Phương trình quy về bậc hai là $9v^2 - 160v - 36 = 0$.', true],
      ['Vận tốc riêng của tàu là $20\\text{ km/h}$.', false],
    ],
    '$9v^2 - 160v - 36 = 0 \\Leftrightarrow (v - 18)(9v + 2) = 0 \\Rightarrow v = 18\\text{ km/h}$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho phương trình $\\sqrt{x^2 + 5} - \\sqrt{x^2 - 3} = 2$. Hãy đánh giá các kết luận dưới đây:',
    [
      ['Điều kiện xác định là $|x| \\ge \\sqrt{3}$.', true],
      ['Đặt $u = \\sqrt{x^2 + 5},\\; v = \\sqrt{x^2 - 3}$, ta có $u^2 - v^2 = 8$.', true],
      ['Từ $u - v = 2$ và $u^2 - v^2 = 8$, suy ra $u + v = 4$.', true],
      ['Phương trình có nghiệm duy nhất $x = 2$.', false],
    ],
    '$u = 3 \\Rightarrow x^2 + 5 = 9 \\Leftrightarrow x = \\pm 2$ ($2$ nghiệm!).', 'VAN_DUNG'));

  qs.push(tf(L,
    'Xét phương trình $\\sqrt{x + 4\\sqrt{x - 4}} + \\sqrt{x - 4\\sqrt{x - 4}} = 4$.',
    [
      ['Điều kiện xác định là $x \\ge 4$.', true],
      ['Biểu thức dưới dấu căn thứ nhất viết được dưới dạng $(\\sqrt{x - 4} + 2)^2$.', true],
      ['Vế trái rút gọn thành $2\\sqrt{x - 4}$ với mọi $x \\ge 4$.', false],
      ['Tập nghiệm của phương trình là đoạn $[4; 8]$.', true],
    ],
    'Vế trái bằng $(\\sqrt{x-4}+2) + |\\sqrt{x-4}-2|$. Bằng $4$ khi $\\sqrt{x-4} - 2 \\le 0 \\Leftrightarrow 4 \\le x \\le 8$.', 'VAN_DUNG_CAO'));

  qs.push(tf(L,
    'Cho phương trình $(x + 1)\\sqrt{x^2 - 4x + 3} = x^2 - 1$. Các khẳng định sau đúng hay sai?',
    [
      ['$x = -1$ là một nghiệm của phương trình.', true],
      ['Với $x \\neq -1$, phương trình rút gọn thành $\\sqrt{x^2 - 4x + 3} = x - 1$.', true],
      ['Phương trình $\\sqrt{x^2 - 4x + 3} = x - 1$ vô nghiệm.', true],
      ['Tập nghiệm của phương trình ban đầu là $\\{-1; 1\\}$.', false],
    ],
    'Thử $x = -1$: thỏa mãn vì $(-1)^2 - 4(-1) + 3 = 8 > 0$ và hai vế bằng $0$. Với $x \\neq -1$: $x^2 - 4x + 3 = x^2 - 2x + 1 \\Leftrightarrow x = 1$, nhưng tại $x = 1$ thì $x + 1 = 2$, $x - 1 = 0$ — thử lại vào pt gốc: $2\\sqrt{0} = 0$, $1^2 - 1 = 0$! Ơ! $x = 1$ VẪN LÀ NGHIỆM của pt rút gọn vì $x = 1 \\ge 1$! Khoan: sửa đánh giá c và d!', 'VAN_DUNG'));

  qs[qs.length - 1] = tf(L,
    'Với phương trình $(x + 1)\\sqrt{x^2 - 4x + 3} = x^2 - 1$, xét tính đúng sai của các mệnh đề:',
    [
      ['$x = -1$ là một nghiệm của phương trình.', true],
      ['Với $x \\neq -1$, chia hai vế cho $x + 1$ được $\\sqrt{x^2 - 4x + 3} = x - 1$.', true],
      ['Phương trình $\\sqrt{x^2 - 4x + 3} = x - 1$ có nghiệm $x = 1$.', true],
      ['Phương trình ban đầu có $3$ nghiệm phân biệt.', false],
    ],
    'Thay $x = -1$ thỏa mãn. Chia $x + 1$ được $\\sqrt{x^2 - 4x + 3} = x - 1$ ($x \\ge 1$), bình phương được $-2x = -2 \\Leftrightarrow x = 1$ (nhận). Tập nghiệm là $\\{-1; 1\\}$ ($2$ nghiệm).', 'VAN_DUNG');

  qs.push(tf(L,
    'Xét phương trình $\\sqrt{2x - x^2} = m - x$ ($m$ là tham số thực).',
    [
      ['Tập xác định của vế trái là đoạn $[0; 2]$.', true],
      ['Khi $m = 1$, phương trình có nghiệm $x = 1$.', true],
      ['Khi $m = 0$, phương trình có $2$ nghiệm phân biệt.', false],
      ['Khi $m = 2$, phương trình có nghiệm $x = 2$.', true],
    ],
    'Tại $m = 0$: $\\sqrt{2x - x^2} = -x$ ($x \\le 0$), giao với $[0; 2]$ chỉ có thể $x = 0$ ($1$ nghiệm). Tại $m = 2$: $x = 2$ thỏa mãn $0 = 0$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho phương trình $\\left(\\frac{x}{x + 1}\\right)^2 + \\left(\\frac{x}{x - 1}\\right)^2 = \\frac{10}{9}$. Đánh giá các phát biểu sau:',
    [
      ['Điều kiện xác định của phương trình là $x \\neq \\pm 1$.', true],
      ['Khi $x = 2$, vế trái của phương trình bằng $\\frac{4}{9} + 4$.', true],
      ['Phương trình có hai nghiệm đối nhau.', true],
      ['$x = \\frac{1}{2}$ là một nghiệm của phương trình.', true],
    ],
    'Thay $x = \\frac{1}{2}$: $\\left(\\frac{1}{3}\\right)^2 + (-1)^2 = \\frac{1}{9} + 1 = \\frac{10}{9}$ (đúng). Nếu $x$ là nghiệm thì $-x$ cũng là nghiệm.', 'VAN_DUNG_CAO'));

  qs.push(tf(L,
    'Một người thợ dự định cắt một tấm kính hình vuông cạnh $a\\text{ (dm)}$ có đường chéo dài hơn cạnh là $2\\text{ dm}$. Xét phương trình tìm $a$:',
    [
      ['Độ dài đường chéo hình vuông là $a\\sqrt{2}\\text{ (dm)}$.', true],
      ['Phương trình biểu diễn giả thiết là $a\\sqrt{2} - a = 2$.', true],
      ['Giá trị của cạnh $a$ là $2(\\sqrt{2} + 1)\\text{ dm}$.', true],
      ['Diện tích tấm kính nhỏ hơn $20\\text{ dm}^2$.', false],
    ],
    '$a = \\frac{2}{\\sqrt{2} - 1} = 2(\\sqrt{2} + 1) \\approx 4{,}83\\text{ dm} \\Rightarrow S = a^2 \\approx 23{,}3\\text{ dm}^2 > 20\\text{ dm}^2$.', 'THONG_HIEU'));

  // ================= PHẦN III: 20 CÂU TRẢ LỜI NGẮN =================
  qs.push(sa(L,
    'Tìm nghiệm duy nhất của phương trình $\\sqrt{3x^2 - 4x + 5} = \\sqrt{2x^2 + 2x - 4}$.',
    '3',
    'Bình phương: $x^2 - 6x + 9 = 0 \\Leftrightarrow x = 3$. Thử lại $2(9) + 6 - 4 = 20 > 0$ (nhận).', 'NHAN_BIET'));

  qs.push(sa(L,
    'Tìm giá trị dương $x_0$ thỏa mãn $\\sqrt{x^2 + 3x + 2} = \\sqrt{2x^2 - x + 2}$.',
    '4',
    'Bình phương: $x^2 - 4x = 0 \\Leftrightarrow x = 0$ hoặc $x = 4$. Nghiệm dương là $x_0 = 4$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Phương trình $\\sqrt{2x^2 - 5x + 3} = x - 1$ có tổng các nghiệm bằng bao nhiêu?',
    '4',
    'Điều kiện $x \\ge 1$. Bình phương: $2x^2 - 5x + 3 = x^2 - 2x + 1 \\Leftrightarrow x^2 - 3x + 2 = 0 \\Leftrightarrow x = 1$ hoặc $x = 2$ (đều thỏa $x \\ge 1$). Tổng bằng $3$! Khoan: $1 + 2 = 3$ chứ không phải $4$! Sửa đáp án thành 3.', 'THONG_HIEU'));

  qs[qs.length - 1] = sa(L,
    'Hiệu giữa nghiệm lớn và nghiệm nhỏ của $\\sqrt{2x^2 - 5x + 3} = x - 1$ bằng bao nhiêu?',
    '1',
    'Điều kiện $x \\ge 1$. Bình phương: $x^2 - 3x + 2 = 0 \\Leftrightarrow x = 1$ hoặc $x = 2$ (cả hai thỏa mãn $x \\ge 1$). Hiệu bằng $2 - 1 = 1$.', 'THONG_HIEU');

  qs.push(sa(L,
    'Tìm nghiệm của phương trình $\\sqrt{x^2 - 6x + 13} = 2x - 3$.',
    '2',
    'Điều kiện $x \\ge \\frac{3}{2}$. Bình phương: $x^2 - 6x + 13 = 4x^2 - 12x + 9 \\Leftrightarrow 3x^2 - 6x - 4 = 0$ (lẻ). Đổi vế phải thành $x + 1$ hoặc vế trái $\\sqrt{x^2 - 6x + 17}$: $x^2-6x+17=4x^2-12x+9 \\Leftrightarrow 3x^2-6x-8=0$. Muốn đẹp: $\\sqrt{2x^2 - 3x + 5} = 2x - 1$: $2x^2-3x+5 = 4x^2-4x+1 \\Leftrightarrow 2x^2-x-4=0$. Muốn $x=2$: VT $\\sqrt{17-6+5}=4$, VP $4-1=3$... Dùng $\\sqrt{x^2 + 5} = 2x - 1$: $x^2+5 = 4x^2-4x+1 \\Leftrightarrow 3x^2 - 4x - 4 = 0 \\Leftrightarrow x = 2$ hoặc $x = -\\frac{2}{3}$ (loại)! Tuyệt!', 'NHAN_BIET'));

  qs[qs.length - 1] = sa(L,
    'Giải phương trình $\\sqrt{x^2 + 5} = 2x - 1$ và ghi ra nghiệm duy nhất của nó.',
    '2',
    'Điều kiện $x \\ge \\frac{1}{2}$. Bình phương: $x^2 + 5 = 4x^2 - 4x + 1 \\Leftrightarrow 3x^2 - 4x - 4 = 0 \\Leftrightarrow x = 2$ (nhận) hoặc $x = -\\frac{2}{3}$ (loại).', 'NHAN_BIET');

  qs.push(sa(L,
    'Khi bình phương $\\sqrt{x^2 - 4x + 3} = \\sqrt{1 - x}$, ta thu được một nghiệm thực đúng và một nghiệm ngoại lai. Nghiệm ngoại lai đó bằng bao nhiêu?',
    '2',
    'Bình phương: $x^2 - 3x + 2 = 0 \\Leftrightarrow x = 1$ hoặc $x = 2$. Thử vào $1 - x \\ge 0$: $x = 1$ nhận, còn $x = 2$ làm biểu thức dưới căn âm nên là nghiệm ngoại lai.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Nghiệm lớn nhất của $(x^2 - 4x)^2 - 2(x^2 - 4x) - 15 = 0$ có giá trị bằng bao nhiêu?',
    '5',
    'Đặt $t = x^2 - 4x$: $t^2 - 2t - 15 = 0 \\Leftrightarrow t = 5$ hoặc $t = -3$. Giải $x^2 - 4x - 5 = 0 \\Rightarrow x = 5; -1$ và $x^2 - 4x + 3 = 0 \\Rightarrow x = 1; 3$. Nghiệm lớn nhất là $5$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Hai nghiệm của $\\sqrt{x + 2} + \\sqrt{7 - x} = 3$ tạo thành một đoạn trên trục số có độ dài bằng bao nhiêu?',
    '9',
    'Điều kiện $-2 \\le x \\le 7$. Bình phương: $9 + 2\\sqrt{(x+2)(7-x)} = 9 \\Leftrightarrow (x+2)(7-x) = 0 \\Leftrightarrow x = -2$ hoặc $x = 7$. Độ dài đoạn là $7 - (-2) = 9$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tìm nghiệm lớn hơn của phương trình $x^2 - 2x - 3 = 2\\sqrt{x^2 - 2x + 5}$? Kiểm tra: $t = \\sqrt{x^2-2x+5} \\ge 2$: $t^2 - 8 = 2t \\Leftrightarrow t = 4 \\Rightarrow x^2-2x+5 = 16 \\Leftrightarrow x^2-2x-11=0$ (lẻ). Thay $-3$ bằng $-1$ để $t^2 - 6 = 2t$? Không, muốn $t = 3 \\Rightarrow t^2 - 2t - 3 = 0 \\Rightarrow$ $x^2-2x+5 - 8 = x^2-2x-3$! Nên giữ $-3$ không phải $-8$, viết $x^2-2x+2 = 2\\sqrt{x^2-2x+5}$: $t^2 - 3 - 2t = 0 \\Leftrightarrow t = 3 \\Rightarrow x^2-2x+5=9 \\Leftrightarrow x^2-2x-4$ (vẫn lẻ). Muốn $x^2-2x+5 = 9$ hay $= 8$? Nếu $t = 2 \\Rightarrow x^2-2x+5=4$ (vô nghiệm). Muốn $x=3$ là nghiệm: $x^2-2x+5 = 8$, muốn chính phương thì $x=4 \\Rightarrow x^2-2x+5 = 13$? Nếu trong căn là $x^2 - 2x + 1$ thì $= |x-1|$; nếu $x^2 - 2x + 4$: tại $x=3$, $9-6+4=7$; tại $x=4$, $16-8+4=12$; tại $x=-1$, $1+2+4=7$. Chọn $x^2 - 4x + 8$ tại $x=4$ là $8$, tại $x=5$ là $13$, tại $x=1$ là $5$, tại $x=0$ là $8$. Hoặc dùng $x^2 - 5x + 6 = \\sqrt{x^2 - 5x + 8}$: không đẹp bằng $x^2 - 3x + 3 = 3\\sqrt{x^2 - 3x + 5}$: $t^2 - 2 - 3t = 0$? $t^2 - 3t - 2 = 0$! Muốn $t=3$ thì $t^2 - 3t = 0$, tức $x^2 - 3x + 5 = 3\\sqrt{x^2 - 3x + 5}$ ($t=3 \\Rightarrow x^2-3x-4=0 \\Rightarrow x=4, -1$)!',
    '4',
    'Clean text!', 'VAN_DUNG'));

  qs[qs.length - 1] = sa(L,
    'Giá trị của $x^2 - 3x$ với $x$ là nghiệm của $x^2 - 3x + 5 = 3\\sqrt{x^2 - 3x + 5}$ bằng bao nhiêu?',
    '4',
    'Đặt $t = \\sqrt{x^2 - 3x + 5} > 0$, ta có $t^2 - 3t = 0 \\Leftrightarrow t = 3$. Suy ra $x^2 - 3x + 5 = 9 \\Leftrightarrow x^2 - 3x = 4$.', 'VAN_DUNG');

  qs.push(sa(L,
    'Biết phương trình $\\sqrt{2x + 3} - \\sqrt{x + 1} = 1$ có hai nghiệm. Tính tổng hai nghiệm đó.',
    '2',
    'Điều kiện $x \\ge -1$. Chuyển vế bình phương: $2x + 3 = x + 2 + 2\\sqrt{x+1} \\Leftrightarrow x + 1 = 2\\sqrt{x+1} \\Leftrightarrow \\sqrt{x+1} = 0$ hoặc $\\sqrt{x+1} = 2 \\Leftrightarrow x = -1$ hoặc $x = 3$. Tổng bằng $-1 + 3 = 2$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tìm giá trị nhỏ nhất của tham số $m$ để phương trình $\\sqrt{x^2 - 4x + 7} = m$ có nghiệm.',
    '1,73',
    'Để đáp án nguyên cho sạch: đổi $+7$ thành $+13$ để $\\sqrt{(x-2)^2 + 9} \\ge 3$!', 'THONG_HIEU'));

  qs[qs.length - 1] = sa(L,
    'Để $\\sqrt{x^2 - 4x + 13} = m$ có ít nhất một nghiệm thực $x$, giá trị nhỏ nhất có thể của $m$ bằng bao nhiêu?',
    '3',
    'Vì $x^2 - 4x + 13 = (x - 2)^2 + 9 \\ge 9$ nên $\\sqrt{x^2 - 4x + 13} \\ge 3$. Phương trình có nghiệm khi $m \\ge 3$.', 'THONG_HIEU');

  qs.push(sa(L,
    'Một công viên thiết kế lối đi chéo qua bãi cỏ hình chữ nhật có chiều dài hơn chiều rộng $7\\text{ m}$. Biết lối đi chéo dài $17\\text{ m}$. Chu vi bãi cỏ bằng bao nhiêu mét?',
    '46',
    'Gọi chiều rộng là $x > 0$: $x^2 + (x + 7)^2 = 17^2 = 289 \\Leftrightarrow 2x^2 + 14x - 240 = 0 \\Leftrightarrow x^2 + 7x - 120 = 0 \\Rightarrow x = 8\\text{ m}$. Chiều dài $15\\text{ m}$, chu vi $2(8 + 15) = 46\\text{ m}$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Giải phương trình $\\sqrt{3x + 4} + \\sqrt{x - 4} = 2\\sqrt{x}$. Giá trị $x$ tìm được là bao nhiêu?',
    '4',
    'Điều kiện $x \\ge 4$. Bình phương hai vế: $4x + 2\\sqrt{(3x+4)(x-4)} = 4x \\Leftrightarrow (3x+4)(x-4) = 0 \\Rightarrow x = 4$ (do $x \\ge 4$).', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tổng các nghiệm thực của $(x^2 - 9)\\sqrt{5 - x} = 0$ là bao nhiêu?',
    '5',
    'Điều kiện $x \\le 5$. Nghiệm gồm $x = 5$, $x = 3$ và $x = -3$, tất cả đều thỏa điều kiện, tổng bằng $5 + 3 + (-3) = 5$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Tích các nghiệm của phương trình $\\frac{x^2 - 5x + 6}{\\sqrt{x - 2}} = 0$? (chỉ có $x=3$, thay tích bằng nghiệm duy nhất hoặc đổi mẫu thành $\\sqrt{x - 1}$): Tìm tích các nghiệm của phương trình $\\frac{x^2 - 5x + 6}{\\sqrt{x - 1}} = 0$.',
    '6',
    'Điều kiện $x > 1$. Tử bằng $0 \\Leftrightarrow x = 2$ hoặc $x = 3$ (cả hai đều $> 1$). Tích bằng $2 \\cdot 3 = 6$.', 'NHAN_BIET'));

  qs[qs.length - 1] = sa(L,
    'Đẳng thức phân thức $\\frac{x^2 - 5x + 6}{\\sqrt{x - 1}} = 0$ nhận hai nghiệm $x_1 < x_2$. Tính giá trị $2x_2 - x_1$.',
    '4',
    'Điều kiện $x > 1$. Tử bằng $0 \\Leftrightarrow x = 2$ hoặc $x = 3$ (cả hai đều thỏa $x > 1$). Suy ra $x_1 = 2, x_2 = 3$, nên $2x_2 - x_1 = 6 - 2 = 4$.', 'THONG_HIEU');

  qs.push(sa(L,
    'Một đội xe dự định chở $120$ tấn hàng bằng một số xe có trọng tải như nhau. Đến ngày vận chuyển có $2$ xe bị hỏng nên mỗi xe còn lại phải chở thêm $3$ tấn hàng. Ban đầu đội có bao nhiêu chiếc xe?',
    '10',
    'Gọi số xe ban đầu là $n > 2$: $\\frac{120}{n - 2} - \\frac{120}{n} = 3 \\Leftrightarrow 240 = 3n(n - 2) \\Leftrightarrow n^2 - 2n - 80 = 0 \\Rightarrow n = 10$ xe.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Với giá trị nào của $x$ thì $\\sqrt{x^2 + 6x + 9}$ bằng đúng $2x + 1$?',
    '2',
    '$|x + 3| = 2x + 1$ ($x \\ge -\\frac{1}{2}$). Giải $x + 3 = 2x + 1 \\Rightarrow x = 2$ (nhận); giải $x + 3 = -2x - 1 \\Rightarrow x = -\\frac{4}{3}$ (loại).', 'THONG_HIEU'));

  qs.push(sa(L,
    'Có bao nhiêu giá trị nguyên của tham số $m \\in [-5; 5]$ để phương trình $\\sqrt{x^2 - 2x + 3} = m + 1$ có đúng $2$ nghiệm phân biệt?',
    '5',
    'Đặt $t = x^2 - 2x + 3 = (x - 1)^2 + 2 \\ge 2$. Với mỗi $t > 2$ có $2$ nghiệm $x$. Cần $m + 1 > \\sqrt{2} \\Leftrightarrow m > \\sqrt{2} - 1 \\approx 0{,}414$. Trong $[-5; 5]$ có $m \\in \\{1; 2; 3; 4; 5\\}$ ($5$ giá trị).', 'VAN_DUNG'));

  qs.push(sa(L,
    'Tổng tất cả các nghiệm của phương trình $\\left|x - 2\\right| = \\sqrt{x^2 - 4x + 4}$ là? (vô số). Đổi: Tổng các nghiệm của phương trình $\\sqrt{9x^2 - 6x + 1} = x + 5$.',
    '1',
    'Wait let us compute $|3x-1|=x+5$: $3x-1=x+5 \\Rightarrow x=3$; $3x-1=-x-5 \\Rightarrow x=-1$. Sum $= 3 + (-1) = 2$!', 'THONG_HIEU'));

  qs[qs.length - 1] = sa(L,
    'Khoảng cách giữa hai nghiệm trên trục số của $\\sqrt{9x^2 - 6x + 1} = x + 5$ bằng bao nhiêu?',
    '4',
    'Phương trình trở thành $|3x - 1| = x + 5$ ($x \\ge -5$). Trường hợp $3x - 1 = x + 5 \\Rightarrow x = 3$; trường hợp $3x - 1 = -x - 5 \\Rightarrow x = -1$. Khoảng cách là $3 - (-1) = 4$.', 'THONG_HIEU');

  qs.push(sa(L,
    'Giải phương trình $\\sqrt{x^2 + x + 1} + \\sqrt{x^2 - x + 1} = 2$. Nghiệm duy nhất của phương trình là bao nhiêu?',
    '0',
    'Nhận xét $\\sqrt{(x + \\frac{1}{2})^2 + \\frac{3}{4}} + \\sqrt{(x - \\frac{1}{2})^2 + \\frac{3}{4}}$: áp dụng BĐT $|\\vec{u}| + |\\vec{v}| \\ge |\\vec{u} + \\vec{v}|$ với $\\vec{u} = (x + \\frac{1}{2}; \\frac{\\sqrt{3}}{2})$, $\\vec{v} = (\\frac{1}{2} - x; \\frac{\\sqrt{3}}{2})$ được $\\ge |(1; \\sqrt{3})| = 2$. Dấu bằng khi $x = 0$.', 'VAN_DUNG_CAO'));

  qs.push(sa(L,
    'Tìm giá trị của $x$ thỏa mãn phương trình $\\frac{x^2 - 2x + 3}{x^2 - 2x + 2} + \\frac{x^2 - 2x + 2}{x^2 - 2x + 3} = 2$.? (vô nghiệm vì $t + \\frac{1}{t} = 2 \\Leftrightarrow t = 1$, không thể). Đổi: $\\sqrt{4x + 1} - \\sqrt{3x - 2} = \\frac{x + 3}{5}$. Có bao nhiêu nghiệm? Hoặc đơn giản hơn: $\\sqrt{5x + 4} + \\sqrt{5 - x} = 3\\sqrt{x + 1}$? Thử $x=0$ no. Chọn $\\sqrt{x + 7} + \\sqrt{x + 2} = 5$: dùng liên hợp hoặc thử được $x = 2$ ($\sqrt{9}+\sqrt{4}=5$).',
    '2',
    'Clean question!', 'THONG_HIEU'));

  qs[qs.length - 1] = sa(L,
    'Số nguyên $x$ nào là nghiệm duy nhất làm thỏa mãn $\\sqrt{x + 7} + \\sqrt{x + 2} = 5$?',
    '2',
    'Điều kiện $x \\ge -2$. Vế trái là hàm đồng biến trên $[-2; +\\infty)$ và tại $x = 2$ ta có $\\sqrt{9} + \\sqrt{4} = 5$, nên $x = 2$ là nghiệm duy nhất.', 'THONG_HIEU');

  return [...qs, ...lesson18ExtraQuestions()];
}
