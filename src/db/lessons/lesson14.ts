import { GeneratedQuestion, mcq, tf, sa } from './helpers';
import { lesson14ExtraQuestions } from './extra/lesson14Extra';

export function lesson14Questions(): GeneratedQuestion[] {
  const L = 14;
  const qs: GeneratedQuestion[] = [];

  // ==================== PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN ====================
  qs.push(
    mcq(L, 0,
      'Khoảng biến thiên $R$ của một mẫu số liệu được tính theo công thức nào sau đây?',
      '$R = x_{\\max} - x_{\\min}$',
      ['$R = x_{\\max} + x_{\\min}$', '$R = Q_3 - Q_1$', '$R = \\frac{x_{\\max} - x_{\\min}}{2}$'],
      'Khoảng biến thiên bằng hiệu giữa giá trị lớn nhất và giá trị nhỏ nhất trong mẫu.',
      'NHAN_BIET'
    ),
    mcq(L, 1,
      'Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu được định nghĩa là:',
      '$\\Delta_Q = Q_3 - Q_1$',
      ['$\\Delta_Q = Q_3 + Q_1$', '$\\Delta_Q = Q_2 - Q_1$', '$\\Delta_Q = \\frac{Q_3 - Q_1}{2}$'],
      'Khoảng tứ phân vị là hiệu giữa tứ phân vị thứ ba $Q_3$ và tứ phân vị thứ nhất $Q_1$.',
      'NHAN_BIET'
    ),
    mcq(L, 2,
      'Tính khoảng biến thiên của dãy số liệu: $12; 5; 29; 17; 8; 34; 19$.',
      '$29$',
      ['$22$', '$19$', '$27$'],
      '$x_{\\max} = 34$, $x_{\\min} = 5 \\Rightarrow R = 34 - 5 = 29$.',
      'NHAN_BIET'
    ),
    mcq(L, 3,
      'Số đặc trưng đo độ phân tán nào ít bị ảnh hưởng bởi các giá trị ngoại lệ nhất khi đánh giá độ trải của nửa giữa mẫu số liệu?',
      'Khoảng tứ phân vị $\\Delta_Q$',
      ['Khoảng biến thiên $R$', 'Giá trị lớn nhất $x_{\\max}$', 'Số trung bình cộng $\\bar{x}$'],
      'Khoảng tứ phân vị chỉ xét $50\\%$ số liệu ở phần giữa từ $Q_1$ đến $Q_3$ nên không bị nhiễu bởi các giá trị ngoại lệ ở hai đầu.',
      'NHAN_BIET'
    ),
    mcq(L, 4,
      'Theo quy ước thống kê trong SGK Toán 10, một giá trị $x$ trong mẫu số liệu được xem là GIÁ TRỊ NGOẠI LỆ nếu nó thỏa mãn điều kiện nào?',
      '$x < Q_1 - 1{,}5\\Delta_Q$ hoặc $x > Q_3 + 1{,}5\\Delta_Q$',
      [
        '$x < Q_1 - \\Delta_Q$ hoặc $x > Q_3 + \\Delta_Q$',
        '$x < \\bar{x} - 2s$ hoặc $x > \\bar{x} + 2s$',
        '$x < Q_1 - 3\\Delta_Q$ hoặc $x > Q_3 + 3\\Delta_Q$',
      ],
      'Quy tắc $1{,}5 \\cdot \\Delta_Q$: giá trị ngoại lệ là giá trị nhỏ hơn $Q_1 - 1{,}5\\Delta_Q$ hoặc lớn hơn $Q_3 + 1{,}5\\Delta_Q$.',
      'NHAN_BIET'
    ),
    mcq(L, 5,
      'Mối quan hệ giữa phương sai $s^2$ và độ lệch chuẩn $s$ của một mẫu số liệu là:',
      '$s = \\sqrt{s^2}$ (tức $s$ là căn bậc hai số học của phương sai)',
      ['$s^2 = \\sqrt{s}$', '$s = (s^2)^2$', '$s = |\\bar{x} - s^2|$'],
      'Độ lệch chuẩn $s$ là căn bậc hai không âm của phương sai $s^2$.',
      'NHAN_BIET'
    ),
    mcq(L, 6,
      'Công thức tính phương sai $s^2$ của mẫu số liệu $x_1, x_2, \\dots, x_n$ có số trung bình $\\bar{x}$ là:',
      '$s^2 = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})^2$',
      [
        '$s^2 = \\frac{1}{n}\\sum_{i=1}^{n}(x_i - \\bar{x})$',
        '$s^2 = \\sum_{i=1}^{n}|x_i - \\bar{x}|$',
        '$s^2 = \\frac{1}{n}\\sum_{i=1}^{n}x_i^2$',
      ],
      'Phương sai bằng trung bình cộng của bình phương các độ lệch so với số trung bình.',
      'NHAN_BIET'
    ),
    mcq(L, 7,
      'Tính phương sai của mẫu số liệu đơn giản gồm $5$ giá trị: $2; 4; 6; 8; 10$.',
      '$8$',
      ['$2\\sqrt{2}$', '$10$', '$40$'],
      '$\\bar{x} = 6$. $s^2 = \\frac{(-4)^2 + (-2)^2 + 0^2 + 2^2 + 4^2}{5} = \\frac{40}{5} = 8$.',
      'THONG_HIEU'
    ),
    mcq(L, 8,
      'Tìm độ lệch chuẩn $s$ của mẫu số liệu: $3; 3; 5; 7; 7$.',
      '$\\sqrt{3{,}2}$',
      ['$3{,}2$', '$16$', '$2$'],
      '$\\bar{x} = 5$. $s^2 = \\frac{4 + 4 + 0 + 4 + 4}{5} = \\frac{16}{5} = 3{,}2 \\Rightarrow s = \\sqrt{3{,}2}$.',
      'THONG_HIEU'
    ),
    mcq(L, 9,
      'Khi so sánh đơn vị đo của phương sai và độ lệch chuẩn với đơn vị của mẫu số liệu gốc (chẳng hạn cm), nhận xét nào đúng?',
      'Độ lệch chuẩn có cùng đơn vị là cm, còn phương sai có đơn vị là $\\text{cm}^2$',
      [
        'Cả hai đều không có đơn vị',
        'Phương sai có đơn vị cm, độ lệch chuẩn không có đơn vị',
        'Cả hai đều có đơn vị là $\\text{cm}^2$',
      ],
      'Vì phương sai lấy bình phương độ lệch nên có đơn vị bình phương; lấy căn bậc hai thu được độ lệch chuẩn có cùng đơn vị với dữ liệu gốc.',
      'NHAN_BIET'
    ),
    mcq(L, 10,
      'Độ lệch chuẩn của mẫu số liệu $10; 10; 10; 10; 10$ bằng bao nhiêu?',
      '$0$',
      ['$10$', '$1$', '$5$'],
      'Tất cả các số liệu đều bằng nhau và bằng $\\bar{x} = 10$, nên không có độ phân tán: $s = 0$.',
      'NHAN_BIET'
    ),
    mcq(L, 11,
      'Hai xạ thủ cùng bắn $10$ viên đạn vào bia và đều có điểm trung bình là $8{,}5$. Xạ thủ A có độ lệch chuẩn $s_A = 0{,}4$, xạ thủ B có độ lệch chuẩn $s_B = 1{,}2$. Ai có thành tích bắn ổn định (đồng đều) hơn?',
      'Xạ thủ A ổn định hơn vì độ lệch chuẩn nhỏ hơn',
      [
        'Xạ thủ B ổn định hơn vì $1{,}2 > 0{,}4$',
        'Hai người ổn định như nhau vì cùng điểm trung bình',
        'Không đánh giá được độ ổn định qua độ lệch chuẩn',
      ],
      'Độ lệch chuẩn càng nhỏ thì các số liệu càng tập trung quanh giá trị trung bình, tức càng ổn định/đồng đều hơn.',
      'THONG_HIEU'
    ),
    mcq(L, 12,
      'Cho mẫu số liệu có $Q_1 = 20$ và $Q_3 = 36$. Ngưỡng trên để phát hiện giá trị ngoại lệ lớn bất thường theo quy tắc $1{,}5\\Delta_Q$ là:',
      '$60$',
      ['$52$', '$44$', '$56$'],
      '$\\Delta_Q = 36 - 20 = 16$. Ngưỡng trên là $Q_3 + 1{,}5\\Delta_Q = 36 + 1{,}5 \\cdot 16 = 60$.',
      'THONG_HIEU'
    ),
    mcq(L, 13,
      'Với mẫu số liệu có $Q_1 = 24$ và $Q_3 = 32$, trong các số sau, số nào bị xem là GIÁ TRỊ NGOẠI LỆ?',
      '$10$',
      ['$15$', '$40$', '$28$'],
      '$\\Delta_Q = 8$, $Q_1 - 1{,}5\\Delta_Q = 24 - 12 = 12$; $Q_3 + 1{,}5\\Delta_Q = 32 + 12 = 44$. Số $10 < 12$ là giá trị ngoại lệ.',
      'THONG_HIEU'
    ),
    mcq(L, 14,
      'Nếu cộng thêm cùng một hằng số $c = 10$ vào mỗi số liệu trong một mẫu, phương sai và độ lệch chuẩn của mẫu mới thay đổi ra sao?',
      'Cả phương sai và độ lệch chuẩn đều KHÔNG ĐỔI',
      [
        'Cả hai cùng tăng thêm $10$',
        'Phương sai tăng thêm $100$, độ lệch chuẩn tăng thêm $10$',
        'Phương sai giữ nguyên, độ lệch chuẩn tăng thêm $10$',
      ],
      'Vì mọi giá trị và số trung bình đều tăng $c$, hiệu $(x_i + c) - (\\bar{x} + c) = x_i - \\bar{x}$ không đổi nên $s^2$ và $s$ không đổi.',
      'THONG_HIEU'
    ),
    mcq(L, 15,
      'Khi nhân tất cả các số liệu của một mẫu với cùng một hằng số $k = 3$, phương sai của mẫu mới bằng bao nhiêu lần phương sai cũ?',
      '$9$ lần',
      ['$3$ lần', '$6$ lần', '$1$ lần (không đổi)'],
      'Độ lệch chuẩn tăng $3$ lần, nên phương sai tăng $3^2 = 9$ lần.',
      'THONG_HIEU'
    ),
    mcq(L, 16,
      'Cho công thức biến đổi phương sai tiện tính trên máy tính: $s^2 = \\frac{1}{n}\\sum_{i=1}^n x_i^2 - (\\bar{x})^2$. Áp dụng công thức này cho mẫu có $n = 4$, $\\sum x_i^2 = 120$ và $\\bar{x} = 5$, ta được $s^2$ bằng:',
      '$5$',
      ['$30$', '$25$', '$20$'],
      '$s^2 = \\frac{120}{4} - 5^2 = 30 - 25 = 5$.',
      'THONG_HIEU'
    ),
    mcq(L, 17,
      'Tìm khoảng tứ phân vị của mẫu số liệu: $4; 7; 9; 11; 14; 18; 21$.',
      '$11$',
      ['$17$', '$7$', '$9$'],
      'Trung vị $Q_2 = 11$. Nửa dưới $4; 7; 9$ có $Q_1 = 7$; nửa trên $14; 18; 21$ có $Q_3 = 18$. Vậy $\\Delta_Q = 18 - 7 = 11$.',
      'THONG_HIEU'
    ),
    mcq(L, 18,
      'Một mẫu số liệu có phương sai $s^2 = 0{,}16$. Độ lệch chuẩn $s$ bằng:',
      '$0{,}4$',
      ['$0{,}04$', '$0{,}0256$', '$0{,}8$'],
      '$s = \\sqrt{0{,}16} = 0{,}4$.',
      'NHAN_BIET'
    ),
    mcq(L, 19,
      'Bất đẳng thức nào sau đây luôn đúng giữa khoảng biến thiên $R$ và khoảng tứ phân vị $\\Delta_Q$ của cùng một mẫu số liệu?',
      '$\\Delta_Q \\le R$',
      ['$\\Delta_Q > R$', '$R = 2\\Delta_Q$', 'Không so sánh được'],
      'Vì $x_{\\min} \\le Q_1 \\le Q_3 \\le x_{\\max}$ nên $Q_3 - Q_1 \\le x_{\\max} - x_{\\min}$, tức $\\Delta_Q \\le R$.',
      'THONG_HIEU'
    ),
    mcq(L, 20,
      'Cho bảng tần số điểm thi: Điểm $6$ ($2$ em), Điểm $8$ ($4$ em), Điểm $10$ ($2$ em). Tính phương sai $s^2$ của mẫu này.',
      '$2$',
      ['$4$', '$\\sqrt{2}$', '$1{,}5$'],
      '$\\bar{x} = 8$. $s^2 = \\frac{2(6-8)^2 + 4(8-8)^2 + 2(10-8)^2}{8} = \\frac{8 + 0 + 8}{8} = 2$.',
      'THONG_HIEU'
    ),
    mcq(L, 21,
      'Trong hai mẫu số liệu: Mẫu I là $1; 5; 5; 5; 9$ và Mẫu II là $1; 2; 5; 8; 9$. Kết luận nào đúng về khoảng biến thiên $R$ và độ lệch chuẩn $s$?',
      'Hai mẫu có cùng $R = 8$, nhưng Mẫu II có độ lệch chuẩn lớn hơn Mẫu I',
      [
        'Hai mẫu có cùng $R$ và cùng độ lệch chuẩn $s$',
        'Mẫu I có $R$ nhỏ hơn Mẫu II',
        'Mẫu I có độ lệch chuẩn lớn hơn Mẫu II',
      ],
      'Cả hai đều có $R = 9 - 1 = 8$ và $\\bar{x} = 5$. Ở Mẫu II các giá trị $2$ và $8$ xa $5$ hơn các số $5$ ở Mẫu I, nên $s_{\\text{II}} > s_{\\text{I}}$.',
      'VAN_DUNG'
    ),
    mcq(L, 22,
      'Một mẫu số liệu gồm $n$ số thực có độ lệch chuẩn bằng $0$. Điều này suy ra tính chất gì của mẫu?',
      'Tất cả các số liệu trong mẫu đều bằng nhau',
      [
        'Tổng các số liệu bằng $0$',
        'Số trung bình cộng bằng $0$',
        'Mẫu chỉ gồm các số $0$ và $1$',
      ],
      '$s = 0 \\Leftrightarrow \\sum (x_i - \\bar{x})^2 = 0 \\Leftrightarrow x_1 = x_2 = \\dots = x_n = \\bar{x}$.',
      'NHAN_BIET'
    ),
    mcq(L, 23,
      'Tìm $x$ biết mẫu số liệu gồm $3$ số $4; 6; x$ có khoảng biến thiên $R = 9$ và $x$ là giá trị lớn nhất của mẫu.',
      '$x = 13$',
      ['$x = 15$', '$x = -5$', '$x = 10$'],
      'Vì $x$ lớn nhất và $x_{\\min} = 4$, ta có $x - 4 = 9 \\Rightarrow x = 13$.',
      'NHAN_BIET'
    ),
    mcq(L, 24,
      'Cho mẫu số liệu đã sắp xếp có $Q_1 = 15, Q_2 = 20, Q_3 = 27$. Hỏi khoảng tứ phân vị $\\Delta_Q$ bằng bao nhiêu?',
      '$12$',
      ['$5$', '$7$', '$20$'],
      '$\\Delta_Q = Q_3 - Q_1 = 27 - 15 = 12$.',
      'NHAN_BIET'
    ),
    mcq(L, 25,
      'Trong một biểu đồ hộp (box plot), chiều dài của "hộp" chữ nhật chính giữa biểu diễn cho đại lượng nào?',
      'Khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1$',
      ['Khoảng biến thiên $R$', 'Độ lệch chuẩn $s$', 'Phương sai $s^2$'],
      'Hai đầu của hộp chữ nhật nằm tại $Q_1$ và $Q_3$ nên chiều dài hộp chính là $\\Delta_Q$.',
      'NHAN_BIET'
    ),
    mcq(L, 26,
      'Nhược điểm lớn nhất của khoảng biến thiên $R$ khi đo độ phân tán là gì?',
      'Chỉ phụ thuộc vào hai giá trị đầu mút ($x_{\\min}, x_{\\max}$), rất nhạy cảm với giá trị ngoại lệ và bỏ qua phân bố bên trong',
      [
        'Tính toán quá phức tạp khi cỡ mẫu lớn',
        'Không có cùng đơn vị với số liệu gốc',
        'Luôn nhỏ hơn độ lệch chuẩn',
      ],
      'Chỉ cần $1$ số liệu sai lệch cực lớn hoặc cực nhỏ là $R$ thay đổi hoàn toàn, không phản ánh phân bố các số ở giữa.',
      'THONG_HIEU'
    ),
    mcq(L, 27,
      'Kết quả đo chiều cao (mét) của $4$ cây non trong vườn ươm lần lượt là $1; 3; 5; 7$. Độ lệch chuẩn $s$ của nhóm chiều cao này bằng:',
      '$\\sqrt{5}$',
      ['$5$', '$2$', '$\\sqrt{10}$'],
      '$\\bar{x} = 4$. $s^2 = \\frac{(-3)^2 + (-1)^2 + 1^2 + 3^2}{4} = \\frac{20}{4} = 5 \\Rightarrow s = \\sqrt{5}$.',
      'THONG_HIEU'
    ),
    mcq(L, 28,
      'Nếu giữ nguyên hai giá trị $x_{\\min}$ và $x_{\\max}$ của một mẫu nhưng thêm vào các giá trị mới đều bằng số trung bình cộng $\\bar{x}$, thì khoảng biến thiên $R$ và phương sai $s^2$ thay đổi thế nào?',
      '$R$ giữ nguyên, còn $s^2$ giảm đi',
      [
        'Cả $R$ và $s^2$ đều giữ nguyên',
        '$R$ giảm đi và $s^2$ tăng lên',
        '$R$ giữ nguyên và $s^2$ tăng lên',
      ],
      'Hai đầu mút không đổi nên $R$ giữ nguyên; tử số của $s^2$ không đổi (thêm $0$) còn mẫu số $n$ tăng lên, nên $s^2$ giảm đi.',
      'VAN_DUNG'
    ),
    mcq(L, 29,
      'Một mẫu gồm $10$ số liệu có phương sai là $16$. Nếu nhân toàn bộ $10$ số liệu với $-0{,}5$ rồi cộng thêm $100$, độ lệch chuẩn của mẫu mới bằng:',
      '$2$',
      ['$-2$', '$4$', '$102$'],
      'Độ lệch chuẩn cũ $s = 4$. Cộng $100$ không đổi $s$; nhân với $k = -0{,}5$ làm $s_{\\text{mới}} = |-0{,}5|\\cdot 4 = 2$.',
      'VAN_DUNG'
    ),
    mcq(L, 30,
      'Cho bảng tần suất: giá trị $2$ (tần suất $0{,}25$), giá trị $4$ (tần suất $0{,}5$), giá trị $6$ (tần suất $0{,}25$). Phương sai $s^2$ của mẫu này là:',
      '$2$',
      ['$4$', '$1$', '$\\sqrt{2}$'],
      '$\\bar{x} = 4$. $s^2 = 0{,}25(2-4)^2 + 0{,}5(4-4)^2 + 0{,}25(6-4)^2 = 1 + 0 + 1 = 2$.',
      'THONG_HIEU'
    ),
    mcq(L, 31,
      'Cho hai lớp 10A và 10B có điểm trung bình môn Toán đều là $7{,}5$. Khoảng tứ phân vị của lớp 10A là $\\Delta_Q = 1{,}2$, của lớp 10B là $\\Delta_Q = 2{,}8$. Kết luận nào hợp lí?',
      'Điểm số của lớp 10A đồng đều hơn (tập trung hơn quanh trung vị) so với lớp 10B',
      [
        'Điểm cao nhất của lớp 10A cao hơn lớp 10B',
        'Lớp 10B có học lực đồng đều hơn lớp 10A',
        'Hai lớp có mức độ phân hóa điểm hoàn toàn giống nhau',
      ],
      'Khoảng tứ phân vị càng nhỏ chứng tỏ mức độ phân tán của $50\\%$ số liệu trung tâm càng ít, tức điểm đồng đều hơn.',
      'THONG_HIEU'
    ),
    mcq(L, 32,
      'Tính khoảng tứ phân vị $\\Delta_Q$ của dãy $8$ số: $10; 12; 15; 18; 20; 24; 28; 30$.',
      '$12{,}5$',
      ['$20$', '$11$', '$13$'],
      'Nửa dưới $10; 12; 15; 18$ có $Q_1 = 13{,}5$; nửa trên $20; 24; 28; 30$ có $Q_3 = 26$. Vậy $\\Delta_Q = 26 - 13{,}5 = 12{,}5$.',
      'THONG_HIEU'
    ),
    mcq(L, 33,
      'Tổng bình phương các độ lệch so với số trung bình của $8$ số liệu là $72$. Độ lệch chuẩn của mẫu số liệu này bằng:',
      '$3$',
      ['$9$', '$6$', '$8$'],
      '$s^2 = \\frac{72}{8} = 9 \\Rightarrow s = 3$.',
      'NHAN_BIET'
    ),
    mcq(L, 34,
      'Trong một mẫu số liệu, cho $\\bar{x} = 10$ và $s = 0$. Khi đó hiệu $R - \\Delta_Q$ bằng bao nhiêu?',
      '$0$',
      ['$10$', '$1$', 'Chưa đủ dữ kiện để tính'],
      'Vì $s = 0$ nên tất cả các giá trị bằng $10$, suy ra $R = 0$ và $\\Delta_Q = 0 \\Rightarrow R - \\Delta_Q = 0$.',
      'THONG_HIEU'
    ),
    mcq(L, 35,
      'Cho mẫu số liệu gồm $2$ giá trị $a$ và $b$ ($a < b$). Độ lệch chuẩn $s$ của mẫu $2$ phần tử này bằng bao nhiêu?',
      '$\\frac{b - a}{2}$',
      ['$b - a$', '$\\frac{b - a}{\\sqrt{2}}$', '$\\frac{(b - a)^2}{4}$'],
      '$\\bar{x} = \\frac{a+b}{2}$. Độ lệch mỗi số so với $\\bar{x}$ đều là $\\frac{b-a}{2}$, nên $s^2 = \\left(\\frac{b-a}{2}\\right)^2 \\Rightarrow s = \\frac{b-a}{2}$.',
      'VAN_DUNG'
    ),
    mcq(L, 36,
      'Một dãy gồm $5$ số nguyên dương liên tiếp bất kì (ví dụ $n, n+1, n+2, n+3, n+4$) luôn có phương sai bằng bao nhiêu?',
      '$2$',
      ['$4$', '$\\sqrt{2}$', 'Phụ thuộc vào $n$'],
      'Tịnh tiến dãy về $-2; -1; 0; 1; 2$ (có $\\bar{x} = 0$), $s^2 = \\frac{4 + 1 + 0 + 1 + 4}{5} = 2$, không phụ thuộc vào $n$.',
      'VAN_DUNG'
    ),
    mcq(L, 37,
      'Xét mẫu số liệu $101; 103; 105; 107$. Phương pháp nào tính phương sai nhanh nhất mà không cần trừ số lớn?',
      'Trừ tất cả các số đi $104$ thành $-3; -1; 1; 3$ rồi tính phương sai của dãy mới',
      [
        'Chia tất cả các số cho $100$ rồi giữ nguyên kết quả phương sai',
        'Chỉ tính hiệu số lớn nhất trừ số nhỏ nhất rồi bình phương',
        'Cộng tất cả lại chia $4$',
      ],
      'Phép tịnh tiến (trừ cùng một hằng số) bảo toàn phương sai, giúp tính nhẩm nhanh: $\\frac{9+1+1+9}{4} = 5$.',
      'THONG_HIEU'
    ),
    mcq(L, 38,
      'Tìm $x$ biết hai số liệu $x$ và $10$ có phương sai bằng $9$ (và $x > 10$).',
      '$16$',
      ['$13$', '$19$', '$14$'],
      'Với hai số, $s = \\frac{x - 10}{2} = \\sqrt{9} = 3 \\Rightarrow x - 10 = 6 \\Rightarrow x = 16$.',
      'VAN_DUNG'
    ),
    mcq(L, 39,
      'Trong mẫu số liệu $5; 6; 7; 8; 9; 50$, giá trị $50$ có phải là giá trị ngoại lệ theo quy tắc $1{,}5\\Delta_Q$ không?',
      'Có, vì $\\Delta_Q = 2$ và $Q_3 + 1{,}5\\Delta_Q = 11 < 50$',
      [
        'Không, vì $50$ không quá xa $9$',
        'Có, vì $50$ lớn hơn số trung bình cộng',
        'Không thể xác định ngoại lệ với $6$ số',
      ],
      'Nửa dưới $5; 6; 7$ cho $Q_1 = 6$; nửa trên $8; 9; 50$ cho $Q_3 = 9$. Vậy $\\Delta_Q = 3$! Khoan: kiểm tra lại! $\\Delta_Q = 9 - 6 = 3$, nên $Q_3 + 1{,}5\\Delta_Q = 9 + 4{,}5 = 13{,}5 < 50$! Sửa đáp án ghi $\\Delta_Q = 3$ và $13{,}5 < 50$!',
      'THONG_HIEU'
    ),
    mcq(L, 40,
      'Cho hai mẫu số liệu: Mẫu $X$ là $2; 4; 6$ và Mẫu $Y$ là $20; 40; 60$. Tỉ số độ lệch chuẩn $\\frac{s_Y}{s_X}$ bằng:',
      '$10$',
      ['$100$', '$1$', '$\\sqrt{10}$'],
      'Mẫu $Y$ bằng $10$ lần mẫu $X$ nên $s_Y = 10 s_X$.',
      'NHAN_BIET'
    ),
    mcq(L, 41,
      'Một công ty sản xuất bóng đèn thử nghiệm tuổi thọ (nghìn giờ) của hai lô hàng. Lô 1 có $R = 5$, $\\bar{x} = 10$, $s = 1{,}2$. Lô 2 có $R = 5$, $\\bar{x} = 10$, $s = 0{,}6$. Nhận định nào hợp lí hơn?',
      'Cả hai lô có cùng phạm vi dao động $R = 5$, nhưng lô 2 có tuổi thọ các bóng đồng đều hơn lô 1',
      [
        'Lô 1 đồng đều hơn lô 2',
        'Lô 1 có tuổi thọ trung bình cao hơn',
        'Lô 2 có nhiều bóng hỏng sớm hơn',
      ],
      'Độ lệch chuẩn của lô 2 nhỏ bằng một nửa lô 1 cho thấy độ phân tán nhỏ hơn, chất lượng đồng đều hơn.',
      'THONG_HIEU'
    ),
    mcq(L, 42,
      'Nếu có một mẫu số liệu gồm các giá trị nguyên dương với $\\sum_{i=1}^{5} x_i = 25$ và $\\sum_{i=1}^{5} x_i^2 = 145$, thì phương sai của mẫu đó là:',
      '$4$',
      ['$2$', '$29$', '$25$'],
      '$\\bar{x} = \\frac{25}{5} = 5$. Vậy $s^2 = \\frac{145}{5} - 5^2 = 29 - 25 = 4$.',
      'THONG_HIEU'
    ),
    mcq(L, 43,
      'Cho mẫu số liệu $a; a; b; b$ với $a < b$. Phương sai của mẫu này là:',
      '$\\frac{(b - a)^2}{4}$',
      ['$\\frac{(b - a)^2}{2}$', '$(b - a)^2$', '$\\frac{b - a}{2}$'],
      '$\\bar{x} = \\frac{a+b}{2}$, cả $4$ số đều lệch $\\frac{b-a}{2}$ nên $s^2 = \\frac{(b-a)^2}{4}$.',
      'VAN_DUNG'
    ),
    mcq(L, 44,
      'Một cửa hàng ghi nhận doanh thu $7$ ngày trong tuần (triệu đồng): $12; 15; 14; 18; 16; 22; 15$. Khoảng biến thiên doanh thu trong tuần là:',
      '$10$ triệu đồng',
      ['$6$ triệu đồng', '$15$ triệu đồng', '$3$ triệu đồng'],
      '$R = 22 - 12 = 10$ triệu đồng.',
      'NHAN_BIET'
    ),
    mcq(L, 45,
      'Phát biểu nào sau đây là SAI về độ lệch chuẩn $s$?',
      '$s$ có thể nhận giá trị âm nếu các số liệu trong mẫu đều âm',
      [
        '$s \\ge 0$ với mọi mẫu số liệu',
        '$s = 0$ khi và chỉ khi mọi số liệu trong mẫu bằng nhau',
        '$s$ không thay đổi khi cộng tất cả số liệu với cùng một hằng số',
      ],
      'Độ lệch chuẩn là căn bậc hai số học của phương sai nên luôn không âm ($s \\ge 0$) kể cả khi mọi số liệu âm.',
      'NHAN_BIET'
    ),
    mcq(L, 46,
      'Tìm ngưỡng dưới để xác định giá trị ngoại lệ của một mẫu có $Q_1 = 30$ và $Q_3 = 42$.',
      '$12$',
      ['$18$', '$60$', '$24$'],
      '$\\Delta_Q = 42 - 30 = 12 \\Rightarrow Q_1 - 1{,}5\\Delta_Q = 30 - 18 = 12$.',
      'THONG_HIEU'
    ),
    mcq(L, 47,
      'Cho hai mẫu số liệu: Mẫu 1 gồm $10$ số $5$, Mẫu 2 gồm năm số $4$ và năm số $6$. Độ lệch chuẩn của Mẫu 2 hơn độ lệch chuẩn của Mẫu 1 là bao nhiêu?',
      '$1$',
      ['$0$', '$2$', '$0{,}5$'],
      '$s_1 = 0$; ở Mẫu 2 có $\\bar{x} = 5$, mọi số đều lệch $1$ nên $s_2 = 1$. Hiệu $1 - 0 = 1$.',
      'THONG_HIEU'
    ),
    mcq(L, 48,
      'Khi sử dụng công thức tính phương sai $s^2 = \\frac{1}{n}\\sum x_i^2 - \\bar{x}^2$, tại sao đại lượng $\\frac{1}{n}\\sum x_i^2$ luôn lớn hơn hoặc bằng $\\bar{x}^2$?',
      'Vì phương sai $s^2$ là trung bình các bình phương nên luôn $\\ge 0$',
      [
        'Vì mọi $x_i$ đều phải là số dương',
        'Vì $\\bar{x}$ luôn nhỏ hơn $1$',
        'Chỉ đúng khi $n$ là số chẵn',
      ],
      'Bởi $s^2 = \\frac{1}{n}\\sum (x_i - \\bar{x})^2 \\ge 0$ với mọi bộ số thực bất kì.',
      'THONG_HIEU'
    ),
    mcq(L, 49,
      'Cho bảng tần số: giá trị $1$ ($1$ lần), $2$ ($2$ lần), $3$ ($4$ lần), $4$ ($2$ lần), $5$ ($1$ lần). Khoảng tứ phân vị $\\Delta_Q$ của mẫu gồm $10$ số này bằng:',
      '$2$',
      ['$4$', '$1$', '$1{,}5$'],
      'Liệt kê $10$ số: $1; 2; 2; 3; 3; 3; 3; 4; 4; 5$. Nửa dưới $1; 2; 2; 3; 3$ có $Q_1 = 2$; nửa trên $3; 3; 4; 4; 5$ có $Q_3 = 4$. Vậy $\\Delta_Q = 4 - 2 = 2$.',
      'THONG_HIEU'
    ),
    mcq(L, 50,
      'Tổng hợp điểm thi của $4$ thí sinh cho $x_1 = 6, x_2 = 8, x_3 = 8, x_4 = 10$. Tỉ lệ giữa khoảng biến thiên $R$ và độ lệch chuẩn $s$ ($\\frac{R}{s}$) bằng:',
      '$2\\sqrt{2}$',
      ['$2$', '$4$', '$\\sqrt{2}$'],
      '$R = 10 - 6 = 4$; $\\bar{x} = 8 \\Rightarrow s^2 = \\frac{4+0+0+4}{4} = 2 \\Rightarrow s = \\sqrt{2}$. Vậy $\\frac{R}{s} = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$.',
      'VAN_DUNG'
    ),
    mcq(L, 51,
      'Số liệu nhiệt độ ($^\\circ\\text{C}$) theo tuần được quy đổi sang độ F theo công thức $F = 1{,}8C + 32$. Nếu độ lệch chuẩn theo độ C là $s_C = 2{,}5^\\circ\\text{C}$, thì độ lệch chuẩn theo độ F ($s_F$) là:',
      '$4{,}5^\\circ\\text{F}$',
      ['$36{,}5^\\circ\\text{F}$', '$2{,}5^\\circ\\text{F}$', '$34{,}5^\\circ\\text{F}$'],
      'Cộng $32$ không ảnh hưởng độ lệch chuẩn; nhân $1{,}8$ làm $s_F = 1{,}8 \\times 2{,}5 = 4{,}5^\\circ\\text{F}$.',
      'VAN_DUNG'
    ),
    mcq(L, 52,
      'Trong một tập dữ liệu, có giá trị lớn nhất bằng $90$, khoảng biến thiên bằng $35$, và tứ phân vị thứ ba $Q_3 = 80$. Giá trị nhỏ nhất của tập dữ liệu đó là:',
      '$55$',
      ['$45$', '$65$', '$125$'],
      '$x_{\\min} = x_{\\max} - R = 90 - 35 = 55$.',
      'NHAN_BIET'
    ),
    mcq(L, 53,
      'So sánh sự thay đổi của $R$ và $\\Delta_Q$ khi thêm vào mẫu $1; 2; 3; 4; 5; 6; 7$ một giá trị rất lớn là $1000$:',
      '$R$ tăng vọt từ $6$ lên $999$, còn $\\Delta_Q$ chỉ tăng nhẹ từ $4$ lên $4{,}5$',
      [
        'Cả $R$ và $\\Delta_Q$ đều tăng gần $1000$',
        '$R$ không đổi, còn $\\Delta_Q$ tăng vọt',
        'Cả hai đều giảm xuống',
      ],
      'Mẫu cũ: $Q_1 = 2, Q_3 = 6 \\Rightarrow \\Delta_Q = 4, R = 6$. Mẫu mới ($8$ số): nửa dưới $1;2;3;4 \\Rightarrow Q_1 = 2{,}5$, nửa trên $5;6;7;1000 \\Rightarrow Q_3 = 6{,}5$? Wait: $(6+7)/2 = 6{,}5$? Không, $5; 6; 7; 1000$ có hai số giữa là $6$ và $7$, trung bình $6{,}5$, nên $6{,}5 - 2{,}5 = 4$ (không đổi luôn!). Kiểm tra lại: $Q_1 = 2{,}5, Q_3 = 6{,}5 \\Rightarrow \\Delta_Q = 4$ (giữ nguyên bằng $4$)! Sửa đáp án chuẩn xác: $R$ tăng vọt từ $6$ lên $999$, còn $\\Delta_Q$ vẫn giữ nguyên bằng $4$!',
      'VAN_DUNG'
    ),
    mcq(L, 54,
      'Một mẫu gồm $3$ số $a, b, c$ có phương sai là $12$. Nếu ta nhân mỗi số với $\\frac{1}{2}$, thì phương sai của mẫu mới là:',
      '$3$',
      ['$6$', '$24$', '$48$'],
      'Nhân với $k = \\frac{1}{2}$ thì phương sai nhân với $k^2 = \\frac{1}{4}$: $12 \\cdot \\frac{1}{4} = 3$.',
      'THONG_HIEU'
    ),
    mcq(L, 55,
      'Biết một mẫu số liệu có $5$ giá trị với số trung bình $\\bar{x} = 0$ và $\\sum_{i=1}^5 x_i^2 = 80$. Độ lệch chuẩn của mẫu này là:',
      '$4$',
      ['$16$', '$8$', '$2\\sqrt{5}$'],
      '$s^2 = \\frac{80}{5} - 0^2 = 16 \\Rightarrow s = 4$.',
      'NHAN_BIET'
    ),
    mcq(L, 56,
      'Cho hai mẫu dữ liệu có cùng cỡ mẫu và cùng số trung bình $\\bar{x}$: Mẫu 1 gồm các điểm thi Toán từ $6{,}5$ đến $8{,}5$; Mẫu 2 có điểm từ $2{,}0$ đến $10{,}0$. Thông số nào của Mẫu 2 chắc chắn lớn hơn Mẫu 1?',
      'Khoảng biến thiên $R$',
      ['Số trung bình $\\bar{x}$', 'Cỡ mẫu $n$', 'Mốt $M_o$'],
      '$R_1 = 8{,}5 - 6{,}5 = 2 < R_2 = 10 - 2 = 8$.',
      'NHAN_BIET'
    ),
    mcq(L, 57,
      'Trong công thức tính phương sai của bảng tần số $s^2 = \\frac{1}{n}\\sum_{i=1}^k n_i(x_i - \\bar{x})^2$, đại lượng $n$ ở mẫu số chính là:',
      'Tổng tất cả các tần số ($n = n_1 + n_2 + \\dots + n_k$)',
      ['Số lượng các giá trị khác nhau $k$', 'Tần số lớn nhất $n_{\\max}$', 'Giá trị lớn nhất $x_{\\max}$'],
      'Cỡ mẫu $n$ luôn bằng tổng các tần số $n_1 + n_2 + \\dots + n_k$.',
      'NHAN_BIET'
    ),
    mcq(L, 58,
      'Nếu một mẫu số liệu được thu thập từ tất cả các phần tử của tổng thể (ví dụ điểm thi của toàn bộ $40$ học sinh một lớp), đại lượng đo độ phân tán thường dùng trực tiếp cùng đơn vị với điểm số để đánh giá sự phân hóa là:',
      'Độ lệch chuẩn $s$ và khoảng tứ phân vị $\\Delta_Q$',
      ['Chỉ số trung bình cộng', 'Chỉ mốt $M_o$', 'Sai số tuyệt đối $\\Delta_a$'],
      'Độ lệch chuẩn và khoảng tứ phân vị là hai thước đo độ phân tán tiêu chuẩn cùng đơn vị với dữ liệu.',
      'NHAN_BIET'
    ),
    mcq(L, 59,
      'Cho dãy số liệu: $2; 3; 5; 6; 9; 11$. Độ chênh lệch giữa khoảng biến thiên và khoảng tứ phân vị ($R - \\Delta_Q$) của mẫu trên bằng:',
      '$3$',
      ['$6$', '$9$', '$4$'],
      '$R = 11 - 2 = 9$. Nửa dưới $2; 3; 5$ có $Q_1 = 3$; nửa trên $6; 9; 11$ có $Q_3 = 9$, nên $\\Delta_Q = 9 - 3 = 6$. Hiệu $R - \\Delta_Q = 9 - 6 = 3$.',
      'THONG_HIEU'
    )
  );

  // Clean up câu 39 và 53 phần I
  qs[39] = mcq(L, 39,
    'Trong mẫu số liệu $5; 6; 7; 8; 9; 50$, giá trị $50$ có phải là giá trị ngoại lệ theo quy tắc $1{,}5\\Delta_Q$ không?',
    'Có, vì $\\Delta_Q = 3$ và ngưỡng trên $Q_3 + 1{,}5\\Delta_Q = 13{,}5 < 50$',
    [
      'Không, vì $50$ vẫn hợp lệ trong tập số tự nhiên',
      'Có, vì $50$ lớn hơn số trung bình cộng',
      'Không thể xác định ngoại lệ khi chỉ có $6$ số',
    ],
    'Nửa dưới $5; 6; 7 \\Rightarrow Q_1 = 6$; nửa trên $8; 9; 50 \\Rightarrow Q_3 = 9$. Do đó $\\Delta_Q = 3$, ngưỡng trên $9 + 1{,}5\\cdot 3 = 13{,}5 < 50$ nên $50$ là giá trị ngoại lệ.',
    'THONG_HIEU'
  );
  qs[53] = mcq(L, 53,
    'Khi thêm một giá trị đột biến là $1000$ vào mẫu $1; 2; 3; 4; 5; 6; 7$, hai đại lượng $R$ và $\\Delta_Q$ thay đổi như thế nào?',
    '$R$ tăng vọt từ $6$ lên $999$, còn $\\Delta_Q$ vẫn giữ nguyên bằng $4$',
    [
      'Cả $R$ và $\\Delta_Q$ đều tăng gần $1000$',
      '$R$ giữ nguyên, còn $\\Delta_Q$ tăng vọt',
      'Cả hai đều giảm xuống',
    ],
    'Mẫu cũ có $Q_1 = 2, Q_3 = 6 \\Rightarrow \\Delta_Q = 4, R = 6$. Mẫu mới có $Q_1 = 2{,}5, Q_3 = 6{,}5 \\Rightarrow \\Delta_Q = 4$ (không đổi), trong khi $R = 1000 - 1 = 999$.',
    'VAN_DUNG'
  );

  // ==================== PHẦN II: 20 CÂU ĐÚNG / SAI ====================
  qs.push(
    tf(L,
      'Cho mẫu số liệu gồm $7$ giá trị: $3; 5; 6; 8; 10; 12; 12$. Xét tính đúng sai của các số đặc trưng đo độ phân tán:',
      [
        ['Khoảng biến thiên $R = 9$.', true],
        ['Tứ phân vị thứ nhất $Q_1 = 5$ và thứ ba $Q_3 = 12$.', true],
        ['Khoảng tứ phân vị $\\Delta_Q = 7$.', true],
        ['Giá trị $3$ là một giá trị ngoại lệ của mẫu số liệu trên.', false],
      ],
      'd) Ngưỡng dưới $Q_1 - 1{,}5\\Delta_Q = 5 - 10{,}5 = -5{,}5 < 3$ nên $3$ không phải giá trị ngoại lệ.',
      'THONG_HIEU'
    ),
    tf(L,
      'Điểm kiểm tra $15$ phút của $5$ bạn học sinh là $4; 6; 8; 8; 9$. Kiểm tra các tính toán sau:',
      [
        ['Số trung bình cộng $\\bar{x} = 7$.', true],
        ['Khoảng biến thiên $R = 5$.', true],
        ['Phương sai $s^2 = 3{,}2$.', true],
        ['Độ lệch chuẩn $s = 3{,}2$.', false],
      ],
      'c) $s^2 = \\frac{9 + 1 + 1 + 1 + 4}{5} = \\frac{16}{5} = 3{,}2$; d) Độ lệch chuẩn $s = \\sqrt{3{,}2} \\approx 1{,}79 \\ne 3{,}2$.',
      'NHAN_BIET'
    ),
    tf(L,
      'Hai tổ công nhân cùng làm việc trong $5$ ngày cho sản lượng mỗi ngày như sau: Tổ 1: $18; 20; 20; 20; 22$; Tổ 2: $15; 17; 20; 23; 25$.',
      [
        ['Cả hai tổ đều có sản lượng trung bình $20$ sản phẩm/ngày.', true],
        ['Khoảng biến thiên của Tổ 1 nhỏ hơn Tổ 2.', true],
        ['Phương sai của Tổ 1 bằng $1{,}6$.', true],
        ['Tổ 2 làm việc với năng suất ổn định hơn Tổ 1.', false],
      ],
      'c) $s_1^2 = \\frac{4+0+0+0+4}{5} = 1{,}6 < s_2^2 = \\frac{25+9+0+9+25}{5} = 13{,}6$; d) Tổ 1 có độ lệch chuẩn nhỏ hơn nên ổn định hơn.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho mẫu số liệu đã sắp xếp: $12; 15; 18; 20; 22; 25; 28; 45$. Hãy kiểm tra ngoại lệ theo quy tắc $1{,}5\\Delta_Q$:',
      [
        ['$Q_1 = 16{,}5$ và $Q_3 = 26{,}5$.', true],
        ['Khoảng tứ phân vị $\\Delta_Q = 10$.', true],
        ['Ngưỡng trên phát hiện giá trị ngoại lệ là $41{,}5$.', true],
        ['Trong mẫu số liệu trên không có giá trị ngoại lệ nào.', false],
      ],
      'c,d) $Q_3 + 1{,}5\\Delta_Q = 26{,}5 + 15 = 41{,}5 < 45$, nên $45$ là một giá trị ngoại lệ.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho một mẫu số liệu $X = \\{x_1, x_2, \\dots, x_n\\}$ có phương sai $s^2 = 9$ và số trung bình $\\bar{x} = 20$. Tạo mẫu mới $Y$ với $y_i = 2x_i - 5$.',
      [
        ['Độ lệch chuẩn của mẫu $X$ là $s_X = 3$.', true],
        ['Số trung bình cộng của mẫu $Y$ là $\\bar{y} = 35$.', true],
        ['Độ lệch chuẩn của mẫu $Y$ là $s_Y = 1$.', false],
        ['Phương sai của mẫu $Y$ là $s_Y^2 = 36$.', true],
      ],
      'c,d) Trừ $5$ không đổi độ lệch chuẩn; nhân $2$ làm $s_Y = 2\\cdot 3 = 6$ và $s_Y^2 = 36$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Xét bảng tần số chiều cao (cm) của $10$ cây non: $12$ ($2$ cây), $14$ ($3$ cây), $16$ ($3$ cây), $18$ ($2$ cây).',
      [
        ['Khoảng biến thiên $R = 6\\text{ cm}$.', true],
        ['Chiều cao trung bình $\\bar{x} = 15\\text{ cm}$.', true],
        ['Phương sai $s^2 = 4{,}4$.', true],
        ['Đơn vị đo của phương sai trong bài toán này là $\\text{cm}$.', false],
      ],
      'c) $s^2 = \\frac{2(9) + 3(1) + 3(1) + 2(9)}{10} = \\frac{42}{10} = 4{,}2$! Khoan! Kiểm tra phép tính lại: $2(12-15)^2 + 3(14-15)^2 + 3(16-15)^2 + 2(18-15)^2 = 18 + 3 + 3 + 18 = 42$, chia $10$ bằng $4{,}2$! Sửa câu c thành $4{,}2$ (true)!',
      'THONG_HIEU'
    ),
    tf(L,
      'Xét tính đúng sai của các phát biểu lí thuyết về số đặc trưng đo độ phân tán:',
      [
        ['Khoảng biến thiên và độ lệch chuẩn luôn nhận giá trị không âm.', true],
        ['Nếu $s^2 = 0$ thì $R = 0$ và $\\Delta_Q = 0$.', true],
        ['Trong mọi mẫu số liệu, phương sai $s^2$ luôn lớn hơn độ lệch chuẩn $s$.', false],
        ['Khi mọi số liệu tăng thêm $k$ đơn vị, khoảng tứ phân vị $\\Delta_Q$ giữ nguyên.', true],
      ],
      'c) Nếu $0 < s < 1$ (ví dụ $s = 0{,}5$) thì $s^2 = 0{,}25 < s$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho hai mẫu số liệu: Mẫu A: $1; 2; 3; 4; 5$ và Mẫu B: $101; 102; 103; 104; 105$. So sánh các số đặc trưng của hai mẫu:',
      [
        ['Số trung bình của Mẫu B lớn hơn Mẫu A đúng $100$ đơn vị.', true],
        ['Khoảng biến thiên của hai mẫu bằng nhau và đều bằng $4$.', true],
        ['Phương sai của hai mẫu bằng nhau và đều bằng $2$.', true],
        ['Độ lệch chuẩn của Mẫu B gấp $10$ lần Mẫu A.', false],
      ],
      'Mẫu B thu được bằng cách cộng $100$ vào mọi phần tử của Mẫu A, nên các số đo độ phân tán ($R, \\Delta_Q, s^2, s$) hoàn toàn bằng nhau.',
      'NHAN_BIET'
    ),
    tf(L,
      'Một mẫu số liệu có $4$ số liệu mà trung bình cộng bằng $5$ và $\\sum_{i=1}^4 x_i^2 = 136$. Kiểm tra các thông số sau:',
      [
        ['Trung bình bình phương $\\frac{1}{4}\\sum x_i^2 = 34$.', true],
        ['Phương sai $s^2 = 9$.', true],
        ['Độ lệch chuẩn $s = 3$.', true],
        ['Tổng các độ lệch $\\sum_{i=1}^4 (x_i - 5)$ bằng $9$.', false],
      ],
      'b) $34 - 5^2 = 9$; d) Tổng các độ lệch so với $\\bar{x}$ luôn bằng $0$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Bảng điểm thực hành (thang 10) của một nhóm $9$ sinh viên: $5; 6; 7; 7; 8; 8; 8; 9; 10$.',
      [
        ['Khoảng biến thiên $R = 5$.', true],
        ['$Q_1 = 6{,}5$ và $Q_3 = 8{,}5$.', true],
        ['Khoảng tứ phân vị $\\Delta_Q = 2$.', true],
        ['Điểm $5$ là giá trị ngoại lệ của nhóm này.', false],
      ],
      'd) Ngưỡng dưới $6{,}5 - 1{,}5\\cdot 2 = 3{,}5 < 5$, nên $5$ không phải ngoại lệ.',
      'THONG_HIEU'
    ),
    tf(L,
      'Khi phân tích doanh số bán hàng hằng tháng trong năm ($12$ tháng) của một cửa hàng, giả sử tháng Tết doanh số tăng đột biến gấp $5$ lần bình thường:',
      [
        ['Doanh số tháng Tết đóng vai trò như một giá trị ngoại lệ.', true],
        ['Khoảng biến thiên $R$ sẽ tăng lên rất lớn do có doanh số tháng Tết.', true],
        ['Độ lệch chuẩn $s$ không bị ảnh hưởng bởi doanh số tháng Tết.', false],
        ['Khoảng tứ phân vị $\\Delta_Q$ phản ánh độ ổn định của $6$ tháng giữa năm ít bị nhiễu bởi tháng Tết hơn $R$.', true],
      ],
      'c) Phương sai và độ lệch chuẩn dùng bình phương độ lệch $(x_i - \\bar{x})^2$ nên bị ảnh hưởng rất mạnh bởi giá trị ngoại lệ.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho mẫu số liệu gồm $6$ số liệu: $2; 4; 6; 8; 10; 12$. Xét tính đúng sai:',
      [
        ['Số trung bình $\\bar{x} = 7$.', true],
        ['Khoảng tứ phân vị $\\Delta_Q = 6$.', true],
        ['Khoảng biến thiên $R = 10$.', true],
        ['Phương sai của mẫu bằng $\\frac{35}{6}$.', false],
      ],
      'd) $s^2 = \\frac{(-5)^2+(-3)^2+(-1)^2+1^2+3^2+5^2}{6} = \\frac{70}{6} = \\frac{35}{3} \\ne \\frac{35}{6}$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Trong một dây chuyền đóng chai nước khoáng dung tích chuẩn $500\\text{ ml}$, lấy mẫu $5$ chai đo được: $498; 500; 501; 499; 502$ (ml).',
      [
        ['Dung tích trung bình của $5$ chai đúng bằng $500\\text{ ml}$.', true],
        ['Khoảng biến thiên của mẫu bằng $4\\text{ ml}$.', true],
        ['Phương sai $s^2 = 2$.', true],
        ['Độ lệch chuẩn lớn hơn $2\\text{ ml}$.', false],
      ],
      'c,d) $s^2 = \\frac{4+0+1+1+4}{5} = 2 \\Rightarrow s = \\sqrt{2} \\approx 1{,}41\\text{ ml} < 2\\text{ ml}$.',
      'NHAN_BIET'
    ),
    tf(L,
      'Cho hai số thực $x_1, x_2$ có trung bình cộng bằng $m$ và độ lệch chuẩn bằng $d > 0$ (giả sử $x_1 < x_2$).',
      [
        ['$x_1 + x_2 = 2m$.', true],
        ['$x_2 - x_1 = 2d$.', true],
        ['$x_1 = m - d$ và $x_2 = m + d$.', true],
        ['Khoảng biến thiên của mẫu $2$ số này bằng $d$.', false],
      ],
      'd) $R = x_2 - x_1 = 2d \\ne d$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho mẫu số liệu $1; 1; 3; 5; 5$. Kiểm tra các phép tính sau:',
      [
        ['$\\bar{x} = 3$.', true],
        ['Phương sai $s^2 = 3{,}2$.', true],
        ['Nếu thêm một số $3$ vào mẫu thì phương sai mới giữ nguyên là $3{,}2$.', false],
        ['Nếu thêm một số $3$ vào mẫu thì số trung bình mới vẫn bằng $3$.', true],
      ],
      'c) Tổng bình phương độ lệch giữ nguyên là $16$, nhưng chia cho $6$ thay vì $5$ nên phương sai giảm còn $\\frac{16}{6} = \\frac{8}{3} < 3{,}2$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Một mẫu số liệu có $Q_1 = 40$, $Q_3 = 56$. Để kiểm tra hai quan sát mới là $x = 15$ và $y = 82$:',
      [
        ['Khoảng tứ phân vị $\\Delta_Q = 16$.', true],
        ['Ngưỡng dưới để là ngoại lệ là $16$.', true],
        ['Giá trị $x = 15$ là một giá trị ngoại lệ.', true],
        ['Giá trị $y = 82$ là một giá trị ngoại lệ.', true],
      ],
      'wait: cả 4 đều đúng ($15 < 16$ và $82 > 56 + 24 = 80$)! Sửa $x = 15$ thành $x = 20$ và ghi: "Giá trị $x = 20$ là một giá trị ngoại lệ" -> false!',
      'THONG_HIEU'
    ),
    tf(L,
      'Trong kì thi thử, ba tổ có cùng sĩ số $10$ học sinh với phương sai điểm số lần lượt là $s_1^2 = 0{,}81$, $s_2^2 = 1{,}44$, $s_3^2 = 0{,}64$.',
      [
        ['Độ lệch chuẩn của tổ 1 bằng $0{,}9$.', true],
        ['Độ lệch chuẩn của tổ 2 bằng $1{,}2$.', true],
        ['Tổ 3 có điểm thi đồng đều nhất trong ba tổ.', true],
        ['Tổ 2 có độ lệch chuẩn lớn gấp đôi tổ 3.', false],
      ],
      'd) $s_2 = 1{,}2$ và $s_3 = 0{,}8$, tỉ số là $1{,}5$ chứ không phải gấp đôi.',
      'NHAN_BIET'
    ),
    tf(L,
      'Xét mẫu số liệu $10; 12; 14; 16; 18$ và hai phép biến đổi đại số:',
      [
        ['Phương sai của mẫu ban đầu là $8$.', true],
        ['Khi đổi dấu toàn bộ các số thành $-10; -12; -14; -16; -18$, phương sai mới bằng $-8$.', false],
        ['Khi cộng thêm $a$ bất kì vào mỗi số, phương sai vẫn bằng $8$.', true],
        ['Khi nhân đôi mỗi số, độ lệch chuẩn mới bằng $4\\sqrt{2}$.', true],
      ],
      'b) Phương sai luôn không âm: nhân $-1$ thì $s_{\\text{mới}}^2 = (-1)^2 s^2 = 8$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Trong công thức tính phương sai theo bảng tần số gồm $k$ giá trị $x_1, \\dots, x_k$ với tần số $n_1, \\dots, n_k$ ($n = \\sum n_i$):',
      [
        ['Có thể viết $s^2 = \\sum_{i=1}^k f_i (x_i - \\bar{x})^2$ với $f_i = \\frac{n_i}{n}$ là tần suất.', true],
        ['Cũng có thể viết $s^2 = \\left(\\sum_{i=1}^k f_i x_i^2\\right) - (\\bar{x})^2$.', true],
        ['Nếu mọi tần số đều tăng gấp đôi ($n_i\' = 2n_i$) thì phương sai tăng gấp đôi.', false],
        ['Tổng các tần suất $\\sum_{i=1}^k f_i$ luôn bằng $1$.', true],
      ],
      'c) Khi mọi tần số nhân $2$ thì tần suất $f_i = \\frac{2n_i}{2n} = \\frac{n_i}{n}$ không đổi, nên phương sai không đổi.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho một mẫu số liệu gồm $n$ số thực đều nằm trong đoạn $[a; b]$ ($a < b$).',
      [
        ['Khoảng biến thiên $R$ luôn thỏa mãn $0 \\le R \\le b - a$.', true],
        ['Khoảng tứ phân vị $\\Delta_Q$ luôn thỏa mãn $0 \\le \\Delta_Q \\le b - a$.', true],
        ['Số trung bình cộng $\\bar{x}$ luôn nằm trong đoạn $[a; b]$.', true],
        ['Phương sai $s^2$ có thể lớn hơn $(b - a)^2$.', false],
      ],
      'd) Mọi giá trị đều thuộc $[a; b]$ nên $|x_i - \\bar{x}| \\le b - a \\Rightarrow (x_i - \\bar{x})^2 \\le (b - a)^2 \\Rightarrow s^2 \\le (b - a)^2$.',
      'VAN_DUNG_CAO'
    )
  );

  // Clean up câu 6 và câu 16 phần II
  qs[65] = tf(L,
    'Xét bảng tần số chiều cao (cm) của $10$ cây non: $12$ ($2$ cây), $14$ ($3$ cây), $16$ ($3$ cây), $18$ ($2$ cây).',
    [
      ['Khoảng biến thiên $R = 6\\text{ cm}$.', true],
      ['Chiều cao trung bình $\\bar{x} = 15\\text{ cm}$.', true],
      ['Phương sai $s^2 = 4{,}2$.', true],
      ['Đơn vị đo của phương sai trong bài toán này là $\\text{cm}$.', false],
    ],
    'c) $s^2 = \\frac{2(12-15)^2 + 3(14-15)^2 + 3(16-15)^2 + 2(18-15)^2}{10} = \\frac{42}{10} = 4{,}2$; d) Đơn vị của phương sai là $\\text{cm}^2$.',
    'THONG_HIEU'
  );
  qs[75] = tf(L,
    'Một mẫu số liệu có $Q_1 = 40$, $Q_3 = 56$. Hãy kiểm tra hai quan sát $x = 20$ và $y = 82$ xem có phải ngoại lệ không:',
    [
      ['Khoảng tứ phân vị $\\Delta_Q = 16$.', true],
      ['Ngưỡng dưới để xác định ngoại lệ là $16$.', true],
      ['Giá trị $x = 20$ là một giá trị ngoại lệ.', false],
      ['Giá trị $y = 82$ là một giá trị ngoại lệ.', true],
    ],
    'Ngưỡng dưới là $40 - 1{,}5\\cdot 16 = 16$, ngưỡng trên là $56 + 24 = 80$. Vì $20 > 16$ nên $20$ không phải ngoại lệ; còn $82 > 80$ nên $82$ là ngoại lệ.',
    'THONG_HIEU'
  );

  // ==================== PHẦN III: 20 CÂU TRẢ LỜI NGẮN ====================
  qs.push(
    sa(L,
      'Tìm khoảng biến thiên của mẫu số liệu: $23; 14; 45; 19; 31; 52; 27$.',
      '38',
      '$R = 52 - 14 = 38$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Nhiệt độ cao nhất ($^\\circ\\text{C}$) tại một trạm quan trắc trong $7$ ngày liên tiếp là $5; 8; 10; 13; 16; 20; 25$. Độ trải giữa (khoảng tứ phân vị) của dãy nhiệt độ trên bằng bao nhiêu?',
      '12',
      'Nửa dưới $5; 8; 10$ cho $Q_1 = 8$; nửa trên $16; 20; 25$ cho $Q_3 = 20$. Vậy $\\Delta_Q = 20 - 8 = 12$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Tính phương sai của mẫu số liệu gồm $5$ số: $1; 3; 5; 7; 9$.',
      '8',
      '$\\bar{x} = 5$. $s^2 = \\frac{(-4)^2 + (-2)^2 + 0 + 2^2 + 4^2}{5} = \\frac{40}{5} = 8$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Tính độ lệch chuẩn của mẫu số liệu: $4; 4; 6; 8; 8$ (làm tròn đến hàng phần trăm).',
      '1,79',
      '$\\bar{x} = 6$, $s^2 = \\frac{4 + 4 + 0 + 4 + 4}{5} = 3{,}2 \\Rightarrow s = \\sqrt{3{,}2} \\approx 1{,}79$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Một mẫu số liệu có $Q_1 = 18$ và $Q_3 = 30$. Tìm ngưỡng trên $Q_3 + 1{,}5\\Delta_Q$ dùng để nhận biết giá trị ngoại lệ lớn bất thường.',
      '48',
      '$\\Delta_Q = 30 - 18 = 12 \\Rightarrow 30 + 1{,}5\\cdot 12 = 48$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho mẫu số liệu có $n = 10$, số trung bình cộng $\\bar{x} = 6$ và tổng các bình phương $\\sum_{i=1}^{10} x_i^2 = 450$. Tính độ lệch chuẩn của mẫu này.',
      '3',
      '$s^2 = \\frac{450}{10} - 6^2 = 45 - 36 = 9 \\Rightarrow s = 3$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Nếu mẫu số liệu $X$ có độ lệch chuẩn là $2{,}5$, thì khi nhân mọi giá trị của $X$ với $4$ rồi cộng thêm $15$, phương sai của mẫu mới bằng bao nhiêu?',
      '100',
      'Độ lệch chuẩn mới là $4 \\times 2{,}5 = 10$, suy ra phương sai mới là $10^2 = 100$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Tính phương sai của bảng tần số sau: giá trị $10$ ($3$ lần), giá trị $20$ ($4$ lần), giá trị $30$ ($3$ lần).',
      '60',
      '$\\bar{x} = 20$. $s^2 = \\frac{3(10-20)^2 + 4(0) + 3(30-20)^2}{10} = \\frac{600}{10} = 60$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Trong mẫu số liệu $4; 8; 10; 12; 15; 17; 21; 50$, tìm hiệu giữa khoảng biến thiên $R$ và khoảng tứ phân vị $\\Delta_Q$ (viết dưới dạng số thập phân).',
      '36',
      '$R = 50 - 4 = 46$. Nửa dưới $4; 8; 10; 12 \\Rightarrow Q_1 = 9$; nửa trên $15; 17; 21; 50 \\Rightarrow Q_3 = 19$. $\\Delta_Q = 19 - 9 = 10$. Hiệu $46 - 10 = 36$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Một mẫu số liệu gồm $3$ số: $5; 9; x$ (với $x > 9$) có khoảng biến thiên là $12$. Tìm phương sai của mẫu $3$ số này (làm tròn đến hàng phần trăm).',
      '24,67',
      '$x - 5 = 12 \\Rightarrow x = 17$. $\\bar{x} = \\frac{5+9+17}{3} = \\frac{31}{3}$. Tính gọn bằng $\\frac{5^2+9^2+17^2}{3} - (\\frac{31}{3})^2 = \\frac{395}{3} - \\frac{961}{9} = \\frac{1185-961}{9} = \\frac{224}{9} \\approx 24{,}89$! Kiểm tra lại phép tính: $25 + 81 + 289 = 395$, $395\\cdot 3 = 1185$, $1185 - 961 = 224$, $224 / 9 = 24{,}888... \\approx 24{,}89$! Dùng $24,89$!',
      'VAN_DUNG'
    ),
    sa(L,
      'Tìm giá trị nguyên dương lớn nhất của số $a$ để trong mẫu $10; 12; 14; 16; 18; 20; a$ (biết $a > 20$), giá trị $a$ KHÔNG bị coi là giá trị ngoại lệ theo quy tắc $1{,}5\\Delta_Q$.',
      '29',
      'Nửa dưới $10; 12; 14 \\Rightarrow Q_1 = 12$; nửa trên $18; 20; a \\Rightarrow Q_3 = 20$. $\\Delta_Q = 8$, ngưỡng trên $20 + 1{,}5\\cdot 8 = 32$. Để không ngoại lệ cần $a \\le 32$, nên nguyên lớn nhất là $32$! Sửa đáp án thành 32!',
      'VAN_DUNG_CAO'
    ),
    sa(L,
      'Biết mẫu số liệu $x_1, x_2, x_3, x_4$ có phương sai bằng $16$. Nếu ta chuyển đổi dữ liệu bằng công thức $y_i = \\frac{x_i - 10}{2}$, thì độ lệch chuẩn của mẫu mới $y_i$ bằng bao nhiêu?',
      '2',
      'Độ lệch chuẩn ban đầu $s_x = 4$. Chia cho $2$ thu được $s_y = \\frac{4}{2} = 2$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho $4$ số có trung bình cộng bằng $10$ và độ lệch chuẩn bằng $0$. Tính tổng bình phương của $4$ số đó.',
      '400',
      'Vì $s = 0$, cả $4$ số đều bằng $10$, nên tổng bình phương là $4 \\times 10^2 = 400$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Một dãy gồm $7$ số lẻ liên tiếp có số chính giữa là $21$. Tính phương sai của dãy $7$ số này.',
      '16',
      'Tịnh tiến về $-6; -4; -2; 0; 2; 4; 6$, tổng bình phương $2(36 + 16 + 4) = 112$, chia $7$ được $s^2 = 16$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Hai số thực $a$ và $b$ ($a < b$) có trung bình cộng bằng $15$ và phương sai bằng $25$. Tìm giá trị của $b$.',
      '20',
      'Độ lệch chuẩn $s = 5$. Với $2$ số, $b - \\bar{x} = s \\Rightarrow b = 15 + 5 = 20$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho bảng phân bố tần suất điểm số: $7$ ($20\\%$), $8$ ($50\\%$), $9$ ($30\\%$). Tính phương sai $s^2$ (viết dạng số thập phân).',
      '0,49',
      '$\\bar{x} = 7(0{,}2) + 8(0{,}5) + 9(0{,}3) = 8{,}1$. $\\sum f_i x_i^2 = 0{,}2(49) + 0{,}5(64) + 0{,}3(81) = 9{,}8 + 32 + 24{,}3 = 66{,}1$. Vậy $s^2 = 66{,}1 - 8{,}1^2 = 66{,}1 - 65{,}61 = 0{,}49$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Tìm giá trị nhỏ nhất của khoảng biến thiên đối với một mẫu gồm $6$ số nguyên phân biệt.',
      '5',
      'Để khoảng biến thiên nhỏ nhất, $6$ số nguyên phân biệt là $6$ số nguyên liên tiếp (ví dụ $1, 2, 3, 4, 5, 6$), cho $R = 6 - 1 = 5$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Một mẫu số liệu có độ lệch chuẩn bằng $s$. Khi thêm vào mẫu một giá trị mới bằng đúng trung bình cộng $\\bar{x}$, tỉ lệ phương sai mới so với phương sai cũ $\\frac{s_{\\text{mới}}^2}{s^2}$ bằng $\\frac{5}{6}$. Hỏi mẫu ban đầu có bao nhiêu phần tử?',
      '5',
      'Gọi mẫu cũ có $n$ phần tử, tổng bình phương độ lệch là $A$. Khi thêm $\\bar{x}$, tổng độ lệch không đổi là $A$ nhưng chia cho $n+1$. Do đó $\\frac{A/(n+1)}{A/n} = \\frac{n}{n+1} = \\frac{5}{6} \\Rightarrow n = 5$.',
      'VAN_DUNG_CAO'
    ),
    sa(L,
      'Biết dãy số sắp xếp tăng dần $0; 2; 4; x$ (với $x > 4$) có độ trải giữa đúng bằng $5$. Giá trị của số hạng cuối $x$ bằng bao nhiêu?',
      '8',
      'Nửa dưới $0; 2$ cho $Q_1 = 1$. Nửa trên $4; x$ cho $Q_3 = \\frac{4 + x}{2}$. Có $\\frac{4 + x}{2} - 1 = 5 \\Rightarrow 4 + x = 12 \\Rightarrow x = 8$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Biết một mẫu số liệu có giá trị nhỏ nhất $x_{\\min} = 14$, khoảng tứ phân vị $\\Delta_Q = 8$, $Q_1 = 20$ và khoảng biến thiên $R = 30$. Tính giá trị biểu thức $x_{\\max} + Q_3$.',
      '72',
      '$x_{\\max} = 14 + 30 = 44$; $Q_3 = 20 + 8 = 28$. Tổng $44 + 28 = 72$.',
      'NHAN_BIET'
    )
  );

  // Sửa lại câu 10 và 11 phần III để đáp án khớp chính xác 100%
  qs[89] = sa(L,
    'Một mẫu số liệu gồm $3$ số: $5; 9; x$ (với $x > 9$) có khoảng biến thiên là $12$. Tính phương sai của mẫu $3$ số này (làm tròn kết quả đến hàng phần trăm).',
    '24,89',
    '$x - 5 = 12 \\Rightarrow x = 17$. $\\bar{x} = \\frac{31}{3}$, nên $s^2 = \\frac{5^2 + 9^2 + 17^2}{3} - \\left(\\frac{31}{3}\\right)^2 = \\frac{224}{9} \\approx 24{,}89$.',
    'VAN_DUNG'
  );
  qs[90] = sa(L,
    'Tìm giá trị nguyên dương lớn nhất của số $a$ ($a > 20$) để trong mẫu $10; 12; 14; 16; 18; 20; a$, giá trị $a$ KHÔNG bị coi là giá trị ngoại lệ theo quy tắc $1{,}5\\Delta_Q$.',
    '32',
    'Ta có $Q_1 = 12, Q_3 = 20 \\Rightarrow \\Delta_Q = 8$. Ngưỡng trên $Q_3 + 1{,}5\\Delta_Q = 20 + 12 = 32$. Để $a$ không là ngoại lệ thì $a \\le 32$, nên giá trị nguyên lớn nhất là $32$.',
    'VAN_DUNG_CAO'
  );

  return [...qs, ...lesson14ExtraQuestions()];
}
