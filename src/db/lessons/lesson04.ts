import { GeneratedQuestion, mcq, tf, sa, graphTag } from './helpers';
import { lesson04ExtraQuestions } from './extra/lesson04Extra';

export function lesson04Questions(): GeneratedQuestion[] {
  const L = 4;
  const qs: GeneratedQuestion[] = [];

  // ==================== PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN ====================
  qs.push(
    mcq(L, 0,
      'Hệ bất phương trình nào dưới đây là một hệ bất phương trình bậc nhất hai ẩn $x, y$?',
      '$\\begin{cases} 2x - y \\ge 3 \\\\ x + 4y < 5 \\end{cases}$',
      [
        '$\\begin{cases} x^2 + y \\le 1 \\\\ x - y > 0 \\end{cases}$',
        '$\\begin{cases} xy + 2 \\ge 0 \\\\ 3x + y \\le 4 \\end{cases}$',
        '$\\begin{cases} \\frac{1}{x} + y \\le 2 \\\\ x + y \\ge 1 \\end{cases}$',
      ],
      'Hệ bất phương trình bậc nhất hai ẩn gồm các bất phương trình đều có bậc nhất đối với $x$ và $y$.',
      'NHAN_BIET'
    ),
    mcq(L, 1,
      'Cặp số nào sau đây là một nghiệm của hệ $\\begin{cases} x + y \\le 4 \\\\ 2x - y > 1 \\end{cases}$?',
      '$(2; 1)$',
      ['$(0; 0)$', '$(1; 4)$', '$(1; 1)$'],
      'Thay $(2; 1)$: $2+1=3 \\le 4$ (đúng) và $2(2)-1=3 > 1$ (đúng).',
      'NHAN_BIET'
    ),
    mcq(L, 2,
      'Điểm $M(-1; 3)$ thuộc miền nghiệm của hệ bất phương trình nào dưới đây?',
      '$\\begin{cases} x + y \\ge 2 \\\\ y - 2x > 4 \\end{cases}$',
      [
        '$\\begin{cases} x + y < 2 \\\\ x - y \\ge 0 \\end{cases}$',
        '$\\begin{cases} 2x + y \\le 0 \\\\ x + 2y < 3 \\end{cases}$',
        '$\\begin{cases} x > 0 \\\\ y \\le 3 \\end{cases}$',
      ],
      'Thay $(-1; 3)$: $-1+3=2 \\ge 2$ và $3 - 2(-1)=5 > 4$ đều đúng.',
      'NHAN_BIET'
    ),
    mcq(L, 3,
      'Tập hợp các điểm $(x; y)$ thỏa mãn điều kiện $x \\ge 0, y \\ge 0$ biểu diễn trên mặt phẳng tọa độ là phần nào?',
      'Góc phần tư thứ I (kể cả hai tia $Ox, Oy$)',
      ['Góc phần tư thứ II', 'Góc phần tư thứ III', 'Góc phần tư thứ IV'],
      'Điều kiện $x \\ge 0, y \\ge 0$ ứng với góc phần tư thứ nhất kể cả biên là hai tia $Ox, Oy$.',
      'NHAN_BIET'
    ),
    mcq(L, 4,
      'Miền nghiệm của hệ $\\begin{cases} x \\ge 0 \\\\ y \\ge 0 \\\\ x + y \\le 3 \\end{cases}$ có hình dạng là hình gì?',
      'Một tam giác vuông cân (kể cả biên)',
      ['Một hình chữ nhật', 'Một nửa mặt phẳng', 'Một dải song song vô hạn'],
      'Ba đường thẳng $x=0, y=0, x+y=3$ cắt nhau tạo thành tam giác vuông cân đỉnh $(0;0), (3;0), (0;3)$.',
      'THONG_HIEU'
    ),
    mcq(L, 5,
      'Tọa độ đỉnh góc vuông của miền nghiệm tam giác xác định bởi $\\begin{cases} x \\ge 1 \\\\ y \\ge 2 \\\\ x + y \\le 6 \\end{cases}$ là điểm nào?',
      '$(1; 2)$',
      ['$(1; 5)$', '$(4; 2)$', '$(0; 0)$'],
      'Hai biên $x=1$ và $y=2$ vuông góc với nhau và giao nhau tại $(1; 2)$.',
      'THONG_HIEU'
    ),
    mcq(L, 6,
      'Cho hệ $\\begin{cases} x - 2y \\le 0 \\\\ 3x + y \\ge 7 \\end{cases}$. Trong các điểm sau, điểm nào KHÔNG thuộc miền nghiệm của hệ?',
      '$(1; 2)$',
      ['$(2; 1)$', '$(3; 2)$', '$(4; 3)$'],
      'Thay $(1; 2)$ vào bất phương trình thứ hai: $3(1)+2 = 5 < 7$ (sai).',
      'NHAN_BIET'
    ),
    mcq(L, 7,
      'Với giá trị nào của tham số $m$ thì cặp số $(1; 2)$ là nghiệm của hệ $\\begin{cases} mx + y \\ge 5 \\\\ x - y < 0 \\end{cases}$?',
      '$m \\ge 3$',
      ['$m \\le 3$', '$m > 5$', '$m < 2$'],
      'Vì $1-2=-1<0$ luôn đúng, điều kiện còn lại là $m(1)+2 \\ge 5 \\Leftrightarrow m \\ge 3$.',
      'THONG_HIEU'
    ),
    mcq(L, 8,
      `Quan sát đồ thị miền nghiệm tô đậm (tính cả biên) dưới đây. Miền đó biểu diễn cho hệ bất phương trình nào?
${graphTag({
  xMin: -1, xMax: 5, yMin: -1, yMax: 5,
  polygons: [{ pts: [[0, 0], [4, 0], [0, 4]], fill: 'rgba(79,70,229,0.22)', stroke: '#4338ca' }],
  curves: [{ kind: 'linear', a: 1, b: 1, c: -4, color: '#4338ca', label: 'x+y=4', labelPos: [2.2, 2.3] }],
  points: [{ x: 4, y: 0, label: 'A(4;0)' }, { x: 0, y: 4, label: 'B(0;4)' }],
})}`,
      '$\\begin{cases} x \\ge 0 \\\\ y \\ge 0 \\\\ x + y \\le 4 \\end{cases}$',
      [
        '$\\begin{cases} x \\ge 0 \\\\ y \\ge 0 \\\\ x + y \\ge 4 \\end{cases}$',
        '$\\begin{cases} x \\le 0 \\\\ y \\le 0 \\\\ x + y \\le 4 \\end{cases}$',
        '$\\begin{cases} x \\ge 0 \\\\ y \\ge 0 \\\\ x - y \\le 4 \\end{cases}$',
      ],
      'Tam giác thuộc góc phần tư I ($x\\ge 0, y\\ge 0$), chứa $O(0;0)$ và giới hạn bởi $x+y=4$ nên $x+y\\le 4$.',
      'THONG_HIEU'
    ),
    mcq(L, 9,
      'Diện tích miền nghiệm của hệ $\\begin{cases} 0 \\le x \\le 4 \\\\ 0 \\le y \\le 5 \\end{cases}$ bằng bao nhiêu đơn vị diện tích?',
      '$20$',
      ['$9$', '$10$', '$40$'],
      'Miền nghiệm là hình chữ nhật có hai kích thước $4$ và $5$, nên diện tích là $4 \\times 5 = 20$.',
      'THONG_HIEU'
    ),
    mcq(L, 10,
      'Biết miền nghiệm của hệ $\\begin{cases} x \\ge 0 \\\\ y \\ge 0 \\\\ 2x + 3y \\le 12 \\end{cases}$ là một tam giác. Độ dài cạnh huyền của tam giác đó là bao nhiêu?',
      '$2\\sqrt{13}$',
      ['$6$', '$10$', '$\\sqrt{13}$'],
      'Hai giao điểm trên trục là $(6; 0)$ và $(0; 4)$, độ dài cạnh huyền $\\sqrt{6^2+4^2}=\\sqrt{52}=2\\sqrt{13}$.',
      'VAN_DUNG'
    ),
    mcq(L, 11,
      'Giá trị lớn nhất của biểu thức $F(x; y) = 3x + 2y$ trên miền nghiệm hình chữ nhật $1 \\le x \\le 4, 0 \\le y \\le 3$ đạt được tại đỉnh nào?',
      '$(4; 3)$',
      ['$(1; 3)$', '$(4; 0)$', '$(1; 0)$'],
      'Vì các hệ số $3>0, 2>0$ nên $F$ lớn nhất khi $x, y$ đồng thời lớn nhất, tại $(4; 3)$ cho $F=18$.',
      'THONG_HIEU'
    ),
    mcq(L, 12,
      'Tìm giá trị nhỏ nhất của $L = x + 4y$ với $(x; y)$ là nghiệm của hệ $\\begin{cases} x \\ge 2 \\\\ y \\ge 1 \\\\ x + y \\le 7 \\end{cases}$.',
      '$6$',
      ['$10$', '$22$', '$7$'],
      'Các đỉnh miền tam giác là $(2; 1), (6; 1), (2; 5)$. Tại $(2; 1)$, $L = 2 + 4(1) = 6$ nhỏ nhất.',
      'THONG_HIEU'
    ),
    mcq(L, 13,
      'Hệ bất phương trình $\\begin{cases} x + y \\le 2 \\\\ x + y \\ge 5 \\end{cases}$ có bao nhiêu nghiệm $(x; y)$?',
      'Vô nghiệm ($0$ nghiệm)',
      ['Đúng $1$ nghiệm', 'Đúng $2$ nghiệm', 'Vô số nghiệm'],
      'Không có số thực nào vừa nhỏ hơn hoặc bằng $2$ vừa lớn hơn hoặc bằng $5$, nên hệ vô nghiệm.',
      'NHAN_BIET'
    ),
    mcq(L, 14,
      'Đường thẳng $x + 2y = 6$ và $2x - y = 2$ cắt nhau tại giao điểm có tọa độ là bao nhiêu?',
      '$(2; 2)$',
      ['$(4; 1)$', '$(0; 3)$', '$(1; 0)$'],
      'Giải hệ hai phương trình: $y=2x-2 \\Rightarrow x + 2(2x-2)=6 \\Rightarrow 5x=10 \\Rightarrow x=2, y=2$.',
      'NHAN_BIET'
    ),
    mcq(L, 15,
      'Trong một hệ gồm $3$ bất phương trình bậc nhất hai ẩn, miền nghiệm là một tam giác. Số đỉnh tối đa của miền đa giác nghiệm này là bao nhiêu?',
      '$3$',
      ['$2$', '$4$', '$6$'],
      'Ba đường thẳng đôi một cắt nhau tạo thành nhiều nhất $3$ giao điểm là $3$ đỉnh tam giác.',
      'NHAN_BIET'
    ),
    mcq(L, 16,
      'Cho hệ $\\begin{cases} x - y \\ge -1 \\\\ 2x + y \\le 4 \\\\ y \\ge 0 \\end{cases}$. Giao điểm của hai biên $x - y = -1$ và $2x + y = 4$ là:',
      '$(1; 2)$',
      ['$(2; 0)$', '$(-1; 0)$', '$(0; 1)$'],
      'Cộng hai phương trình biên: $3x = 3 \\Rightarrow x = 1 \\Rightarrow y = 2$.',
      'THONG_HIEU'
    ),
    mcq(L, 17,
      'Một điểm có hoành độ bằng tung độ ($x = y = t$) thuộc miền nghiệm của $\\begin{cases} 2x + y \\ge 6 \\\\ x \\le 4 \\end{cases}$ khi và chỉ khi $t$ thỏa mãn:',
      '$2 \\le t \\le 4$',
      ['$t \\ge 2$', '$t \\le 4$', '$3 \\le t \\le 4$'],
      'Thay $x=y=t$: $3t \\ge 6 \\Leftrightarrow t \\ge 2$ và $t \\le 4$, suy ra $2 \\le t \\le 4$.',
      'THONG_HIEU'
    ),
    mcq(L, 18,
      'Bất phương trình nào cần thêm vào hệ $\\begin{cases} x \\ge 0 \\\\ y \\ge 0 \\end{cases}$ để miền nghiệm trở thành một miền giới nội (bị chặn)?',
      '$3x + 2y \\le 6$',
      ['$x - y \\ge 1$', '$2x + y \\ge 4$', '$y \\ge 2$'],
      'Với $x \\ge 0, y \\ge 0$, thêm $3x + 2y \\le 6$ sẽ khép kín thành một tam giác hữu hạn.',
      'THONG_HIEU'
    ),
    mcq(L, 19,
      'Xét miền nghiệm tứ giác $OABC$ của hệ $\\begin{cases} x \\ge 0, y \\ge 0 \\\\ x + y \\le 5 \\\\ x \\le 3 \\end{cases}$. Thứ tự tọa độ $4$ đỉnh của tứ giác đó là:',
      '$(0; 0), (3; 0), (3; 2), (0; 5)$',
      [
        '$(0; 0), (5; 0), (3; 2), (0; 3)$',
        '$(0; 0), (3; 0), (2; 3), (0; 5)$',
        '$(0; 0), (3; 0), (3; 5), (0; 5)$',
      ],
      'Giao $x=3$ và $x+y=5$ là $(3; 2)$; giao với $Ox, Oy$ là $(3; 0)$ và $(0; 5)$ cùng gốc $(0; 0)$.',
      'THONG_HIEU'
    ),
    mcq(L, 20,
      'Giá trị cực đại của $F = 4x - y$ trên tứ giác có các đỉnh $(0; 0), (3; 0), (3; 2), (0; 5)$ là:',
      '$12$',
      ['$10$', '$-5$', '$14$'],
      'Tính $F$ tại $4$ đỉnh: $F(0;0)=0$, $F(3;0)=12$, $F(3;2)=10$, $F(0;5)=-5$. Lớn nhất là $12$.',
      'THONG_HIEU'
    ),
    mcq(L, 21,
      'Khi biểu diễn miền nghiệm của hệ có bất phương trình $x + y > 3$ (dấu ngặt), đường thẳng $x + y = 3$ được vẽ trên hình như thế nào?',
      'Vẽ bằng nét đứt vì biên không thuộc miền nghiệm',
      [
        'Vẽ bằng nét liền đậm vì biên luôn thuộc miền nghiệm',
        'Không cần vẽ đường thẳng biên đó',
        'Chỉ vẽ đoạn nằm ở góc phần tư thứ I',
      ],
      'Bất phương trình ngặt ($>$ hoặc $<$) không lấy dấu bằng nên đường biên phải vẽ nét đứt.',
      'NHAN_BIET'
    ),
    mcq(L, 22,
      'Điểm nào nằm trên biên nhưng KHÔNG thuộc miền nghiệm của hệ $\\begin{cases} x + y \\le 4 \\\\ x - y > 0 \\end{cases}$?',
      '$(2; 2)$',
      ['$(3; 1)$', '$(2; 0)$', '$(1; -1)$'],
      'Điểm $(2; 2)$ thỏa $2+2=4$ (biên) nhưng $2-2=0$ không lớn hơn $0$ nên bị loại bởi bất phương trình ngặt.',
      'THONG_HIEU'
    ),
    mcq(L, 23,
      'Miền nghiệm của hệ $\\begin{cases} |x| \\le 2 \\\\ |y| \\le 3 \\end{cases}$ tương đương với hệ bất phương trình bậc nhất hai ẩn nào?',
      '$\\begin{cases} -2 \\le x \\le 2 \\\\ -3 \\le y \\le 3 \\end{cases}$',
      [
        '$\\begin{cases} 0 \\le x \\le 2 \\\\ 0 \\le y \\le 3 \\end{cases}$',
        '$\\begin{cases} x \\le 2 \\\\ y \\le 3 \\end{cases}$',
        '$\\begin{cases} x + y \\le 5 \\\\ x - y \\ge -1 \\end{cases}$',
      ],
      '$|x| \\le 2 \\Leftrightarrow -2 \\le x \\le 2$ và $|y| \\le 3 \\Leftrightarrow -3 \\le y \\le 3$.',
      'NHAN_BIET'
    ),
    mcq(L, 24,
      'Có bao nhiêu điểm có cả hai tọa độ đều là số nguyên dương ($x, y \\in \\mathbb{N}^*$) thuộc miền nghiệm $\\begin{cases} x + y \\le 4 \\\\ y \\ge 1 \\end{cases}$ (biết $x \\ge 1$)?',
      '$6$',
      ['$4$', '$10$', '$3$'],
      'Liệt kê $(x; y)$ nguyên dương có $x+y \\le 4$: $(1;1), (1;2), (1;3), (2;1), (2;2), (3;1)$ — tổng cộng $6$ điểm.',
      'VAN_DUNG'
    ),
    mcq(L, 25,
      'Một hộ nông dân dự định trồng $x$ ha đậu và $y$ ha ngô trên diện tích tối đa $8$ ha. Nếu trồng ít nhất $2$ ha đậu, hệ điều kiện đúng của $x, y$ là:',
      '$\\begin{cases} x \\ge 2 \\\\ y \\ge 0 \\\\ x + y \\le 8 \\end{cases}$',
      [
        '$\\begin{cases} x \\le 2 \\\\ y \\ge 0 \\\\ x + y \\ge 8 \\end{cases}$',
        '$\\begin{cases} x \\ge 0 \\\\ y \\ge 2 \\\\ x + y \\le 8 \\end{cases}$',
        '$\\begin{cases} x \\ge 2 \\\\ y \\ge 0 \\\\ x - y \\le 8 \\end{cases}$',
      ],
      'Diện tích ngô $y \\ge 0$, đậu tối thiểu $2$ ha ($x \\ge 2$) và tổng diện tích không quá $8$ ha ($x+y \\le 8$).',
      'THONG_HIEU'
    ),
    mcq(L, 26,
      'Xét hệ $\\begin{cases} x + 2y \\le 8 \\\\ 2x + y \\le 7 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$. Tọa độ đỉnh nằm ở góc phần tư I (khác gốc và các trục) là:',
      '$(2; 3)$',
      ['$(3; 2)$', '$(4; 2)$', '$(1; 3)$'],
      'Giải hệ $x+2y=8$ và $2x+y=7$: trừ hoặc thế thu được $3y=9 \\Rightarrow y=3, x=2$.',
      'THONG_HIEU'
    ),
    mcq(L, 27,
      'Một xưởng cơ khí có $100$ kg thép để làm $x$ sản phẩm loại A (cần $2$ kg/sp) và $y$ sản phẩm loại B (cần $5$ kg/sp). Bất phương trình ràng buộc nguyên liệu thép là:',
      '$2x + 5y \\le 100$',
      ['$5x + 2y \\le 100$', '$2x + 5y \\ge 100$', '$x + y \\le 100$'],
      'Lượng thép sử dụng là $2x + 5y$ không được vượt quá $100$ kg.',
      'NHAN_BIET'
    ),
    mcq(L, 28,
      'Cho biểu thức $T = 5x + 3y$ đạt giá trị nhỏ nhất trên một miền đa giác lồi $ABCD$. Theo định lí quy hoạch tuyến tính, giá trị nhỏ nhất đó đạt được tại đâu?',
      'Tại ít nhất một đỉnh của đa giác $ABCD$',
      [
        'Luôn luôn tại trọng tâm của đa giác $ABCD$',
        'Chỉ tại một điểm nằm hoàn toàn bên trong đa giác',
        'Tại giao điểm của hai đường chéo đa giác',
      ],
      'Giá trị lớn nhất hoặc nhỏ nhất của hàm bậc nhất $ax+by$ trên miền đa giác lồi luôn đạt tại đỉnh của đa giác.',
      'NHAN_BIET'
    ),
    mcq(L, 29,
      'Hệ bất phương trình $\\begin{cases} x - 3y < 0 \\\\ x + y > 2 \\end{cases}$ nhận điểm nào sau đây làm nghiệm?',
      '$(1; 2)$',
      ['$(3; 1)$', '$(0; 0)$', '$(2; 0)$'],
      'Thay $(1; 2)$: $1 - 3(2) = -5 < 0$ và $1 + 2 = 3 > 2$ đều thỏa mãn dấu ngặt.',
      'NHAN_BIET'
    ),
    mcq(L, 30,
      `Cho hình vẽ miền nghiệm tứ giác $OABC$ của một bài toán quy hoạch tuyến tính. Tọa độ đỉnh $B$ trên hình là bao nhiêu?
${graphTag({
  xMin: -0.5, xMax: 6.5, yMin: -0.5, yMax: 5.5,
  polygons: [{ pts: [[0, 0], [4, 0], [3, 2], [0, 3.5]], fill: 'rgba(16,185,129,0.2)', stroke: '#059669' }],
  curves: [
    { kind: 'linear', a: 1, b: 2, c: -7, color: '#059669' },
    { kind: 'linear', a: 2, b: 1, c: -8, color: '#0284c7' },
  ],
  points: [
    { x: 0, y: 0, label: 'O' },
    { x: 4, y: 0, label: 'A(4;0)' },
    { x: 3, y: 2, label: 'B' },
    { x: 0, y: 3.5, label: 'C' },
  ],
})}`,
      '$(3; 2)$',
      ['$(2; 3)$', '$(4; 0)$', '$(3.5; 0)$'],
      'Đỉnh $B$ là giao điểm của hai đường thẳng $x+2y=7$ và $2x+y=8$, giải ra $x=3, y=2$.',
      'THONG_HIEU'
    ),
    mcq(L, 31,
      'Tìm giá trị nhỏ nhất của $F = 2x + 3y$ trên tam giác có các đỉnh $A(1; 1), B(5; 1), C(2; 4)$.',
      '$5$',
      ['$13$', '$16$', '$7$'],
      'Tính giá trị: $F(A)=5$, $F(B)=13$, $F(C)=16$. Giá trị nhỏ nhất là $5$.',
      'NHAN_BIET'
    ),
    mcq(L, 32,
      'Miền nghiệm của hệ $\\begin{cases} y - 2x \\le 2 \\\\ 2y - x \\ge 4 \\\\ x + y \\le 5 \\end{cases}$ có phải là một miền bị chặn (tam giác) không?',
      'Có, là một tam giác kín có $3$ đỉnh',
      [
        'Không, miền nghiệm trải dài vô hạn về phía $x > 0$',
        'Không, hệ vô nghiệm',
        'Miền nghiệm là một hình bình hành',
      ],
      'Ba đường thẳng $y-2x=2$, $2y-x=4$, $x+y=5$ đôi một cắt nhau tại $(0;2), (1;4), (2;3)$ khép kín thành tam giác.',
      'VAN_DUNG'
    ),
    mcq(L, 33,
      'Tìm tất cả giá trị $k$ sao cho $(k; k+1)$ là nghiệm của hệ $\\begin{cases} x + y \\le 5 \\\\ x \\ge 1 \\end{cases}$.',
      '$1 \\le k \\le 2$',
      ['$k \\ge 1$', '$1 \\le k \\le 4$', '$0 \\le k \\le 2$'],
      'Thay $x=k, y=k+1$: $k \\ge 1$ và $2k+1 \\le 5 \\Leftrightarrow k \\le 2$. Suy ra $1 \\le k \\le 2$.',
      'THONG_HIEU'
    ),
    mcq(L, 34,
      'Hai đường thẳng $x - y = 1$ và $2x - 2y = 5$ có quan hệ gì khi vẽ miền nghiệm hệ $\\begin{cases} x - y \\ge 1 \\\\ 2x - 2y \\le 5 \\end{cases}$?',
      'Song song nhau, miền nghiệm là một dải phẳng nằm giữa hai đường thẳng',
      [
        'Cắt nhau vuông góc tại $(1; 0)$',
        'Trùng nhau hoàn toàn',
        'Song song nhau và hệ vô nghiệm',
      ],
      'Ta có $1 \\le x-y \\le 2{,}5$, nên miền nghiệm là phần mặt phẳng bị kẹp giữa hai đường thẳng song song $x-y=1$ và $x-y=2{,}5$.',
      'THONG_HIEU'
    ),
    mcq(L, 35,
      'Một công ty cần thuê xe tải chở $20$ tấn hàng. Xe lớn chở tối đa $4$ tấn/chuyến, xe nhỏ chở tối đa $2$ tấn/chuyến. Nếu thuê $x$ xe lớn và $y$ xe nhỏ ($x, y \\in \\mathbb{N}$), bất phương trình biểu diễn việc chở đủ hàng là:',
      '$4x + 2y \\ge 20$',
      ['$4x + 2y \\le 20$', '$2x + 4y \\ge 20$', '$x + y \\ge 20$'],
      'Tổng tải trọng $4x + 2y$ phải lớn hơn hoặc bằng $20$ tấn mới chở đủ hàng.',
      'THONG_HIEU'
    ),
    mcq(L, 36,
      'Tìm giá trị lớn nhất của $P = x + y$ biết $(x; y)$ thuộc miền $\\begin{cases} x \\ge 0, y \\ge 0 \\\\ x + 2y \\le 10 \\\\ 3x + y \\le 15 \\end{cases}$.',
      '$7$',
      ['$5$', '$10$', '$8$'],
      'Các đỉnh là $(0;0), (5;0), (4;3), (0;5)$. Tính $P$: $0, 5, 7, 5$. Lớn nhất là $7$ tại $(4; 3)$.',
      'VAN_DUNG'
    ),
    mcq(L, 37,
      'Với điều kiện $x \\ge 0, y \\ge 0$, khi bỏ bớt một bất phương trình khỏi một hệ đang có nghiệm, miền nghiệm của hệ mới sẽ thay đổi ra sao?',
      'Rộng hơn hoặc giữ nguyên (chứa miền nghiệm cũ)',
      [
        'Luôn thu hẹp lại còn đúng một điểm',
        'Trở thành tập rỗng',
        'Hoán đổi vị trí trục $Ox$ và $Oy$',
      ],
      'Bớt điều kiện ràng buộc thì tập các điểm thỏa mãn phần còn lại rộng hơn hoặc bằng miền cũ.',
      'THONG_HIEU'
    ),
    mcq(L, 38,
      'Cho tam giác miền nghiệm có $3$ đỉnh $(0; 0), (6; 0), (2; 4)$. Chu vi tam giác miền nghiệm đó bằng bao nhiêu?',
      '$6 + 2\\sqrt{5} + 4\\sqrt{2}$',
      ['$6 + 4\\sqrt{5}$', '$12$', '$10 + 2\\sqrt{2}$'],
      'Độ dài $3$ cạnh: $6$, $\\sqrt{2^2+4^2}=2\\sqrt{5}$, $\\sqrt{(6-2)^2+(0-4)^2}=4\\sqrt{2}$.',
      'VAN_DUNG'
    ),
    mcq(L, 39,
      'Trong hệ $\\begin{cases} 3x - y \\le 6 \\\\ x + y \\le 6 \\\\ y \\ge 0 \\end{cases}$, điểm có hoành độ lớn nhất trong miền nghiệm là điểm nào?',
      '$(6; 0)$',
      ['$(3; 3)$', '$(2; 0)$', '$(4; 2)$'],
      'Đỉnh tam giác gồm $(2; 0), (6; 0), (3; 3)$. Hoành độ lớn nhất là $6$ tại $(6; 0)$.',
      'THONG_HIEU'
    ),
    mcq(L, 40,
      'Nếu hệ $\\begin{cases} x + y \\le a \\\\ x \\ge 1 \\\\ y \\ge 2 \\end{cases}$ có miền nghiệm khác rỗng thì tham số $a$ phải thỏa mãn điều kiện nào?',
      '$a \\ge 3$',
      ['$a > 3$', '$a \\le 3$', '$a \\ge 2$'],
      'Do $x \\ge 1$ và $y \\ge 2 \\Rightarrow x+y \\ge 3$. Để tồn tại $x+y \\le a$ thì cần $a \\ge 3$.',
      'VAN_DUNG'
    ),
    mcq(L, 41,
      'Biết biểu thức $F(x; y) = x - 2y$ đạt giá trị lớn nhất bằng $M$ trên hình vuông $1 \\le x \\le 4, 1 \\le y \\le 4$. Giá trị của $M$ là:',
      '$2$',
      ['$3$', '$-4$', '$0$'],
      'Muốn $x - 2y$ lớn nhất thì lấy $x$ lớn nhất ($x=4$) và $y$ nhỏ nhất ($y=1$): $M = 4 - 2(1) = 2$.',
      'THONG_HIEU'
    ),
    mcq(L, 42,
      'Để pha $1$ lít nước cam cần $30$ g đường và $10$ g hương liệu; $1$ lít nước chanh cần $10$ g đường và $20$ g hương liệu. Với tối đa $210$ g đường và $180$ g hương liệu, nếu pha $x$ lít nước cam và $y$ lít nước chanh, hệ điều kiện về nguyên liệu là:',
      '$\\begin{cases} 3x + y \\le 21 \\\\ x + 2y \\le 18 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$',
      [
        '$\\begin{cases} 3x + y \\ge 21 \\\\ x + 2y \\ge 18 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$',
        '$\\begin{cases} x + 3y \\le 21 \\\\ 2x + y \\le 18 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$',
        '$\\begin{cases} 3x + y \\le 18 \\\\ x + 2y \\le 21 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$',
      ],
      'Đường: $30x + 10y \\le 210 \\Leftrightarrow 3x+y\\le 21$; hương liệu: $10x + 20y \\le 180 \\Leftrightarrow x+2y\\le 18$.',
      'THONG_HIEU'
    ),
    mcq(L, 43,
      'Trên miền đa giác ở câu toán tối ưu, nếu hàm mục tiêu $F = ax + by$ đạt cùng một giá trị lớn nhất tại hai đỉnh kề nhau $A$ và $B$ thì điều gì xảy ra?',
      'Mọi điểm thuộc đoạn thẳng $AB$ đều đạt giá trị lớn nhất đó',
      [
        'Chỉ có trung điểm đoạn $AB$ đạt giá trị lớn nhất',
        'Không tồn tại giá trị lớn nhất thực sự',
        'Đa giác phải là hình tròn',
      ],
      'Do tính tuyến tính, nếu $F(A)=F(B)=M$ thì mọi điểm trên đoạn $AB$ đều cho $F=M$.',
      'VAN_DUNG'
    ),
    mcq(L, 44,
      'Miền nghiệm của hệ $\\begin{cases} x \\ge 0 \\\\ y \\ge 0 \\\\ x + y \\le 6 \\\\ x - y \\le 2 \\end{cases}$ là đa giác có bao nhiêu cạnh?',
      '$4$ cạnh (tứ giác)',
      ['$3$ cạnh (tam giác)', '$5$ cạnh (ngũ giác)', 'Không giới nội'],
      'Bốn đỉnh theo vòng là $(0;0), (2;0), (4;2), (0;6)$, tạo thành một tứ giác.',
      'THONG_HIEU'
    ),
    mcq(L, 45,
      'Tính giá trị nhỏ nhất của $Q = 3x + 5y$ biết $\\begin{cases} x + y \\ge 4 \\\\ x \\ge 1 \\\\ y \\ge 1 \\end{cases}$.',
      '$14$',
      ['$18$', '$12$', '$8$'],
      'Các đỉnh của miền không giới nội này là $(3; 1)$ và $(1; 3)$. Tại $(3;1)$, $Q = 3(3)+5(1)=14$; tại $(1;3)$, $Q=18$. Nhỏ nhất là $14$.',
      'VAN_DUNG'
    ),
    mcq(L, 46,
      'Một bài toán có ràng buộc $x \\ge 0, y \\ge 0$ và $x \\le 10, y \\le 8$. Tọa độ nào dưới đây vừa nằm trên cạnh trên vừa nằm trên cạnh phải của hình chữ nhật miền nghiệm?',
      '$(10; 8)$',
      ['$(10; 0)$', '$(0; 8)$', '$(5; 4)$'],
      'Cạnh phải là $x=10$, cạnh trên là $y=8$, giao tại $(10; 8)$.',
      'NHAN_BIET'
    ),
    mcq(L, 47,
      'Khoảng cách từ đỉnh $(4; 3)$ của miền nghiệm đến gốc tọa độ $O(0; 0)$ là:',
      '$5$',
      ['$7$', '$\\sqrt{7}$', '$25$'],
      '$d = \\sqrt{4^2 + 3^2} = 5$.',
      'NHAN_BIET'
    ),
    mcq(L, 48,
      'Cho hệ $\\begin{cases} x + y \\ge 2 \\\\ x - y \\le 2 \\\\ y \\le 3 \\end{cases}$. Miền nghiệm của hệ này thuộc loại nào?',
      'Tam giác hữu hạn',
      ['Tứ giác hữu hạn', 'Miền vô hạn không giới nội', 'Tập rỗng'],
      'Ba đường $x+y=2$, $x-y=2$, $y=3$ cắt nhau tại $(2;0), (-1;3), (5;3)$ tạo thành tam giác hữu hạn.',
      'VAN_DUNG'
    ),
    mcq(L, 49,
      'Xét hệ $\\begin{cases} 2x + 3y \\le 12 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$. Một công nhân muốn chọn phương án $(x; y)$ sao cho $x = 2y$ nằm đúng trên đường biên $2x+3y=12$. Giá trị $y$ cần chọn là:',
      '$\\frac{12}{7}$',
      ['$2$', '$\\frac{6}{5}$', '$3$'],
      'Thế $x=2y$ vào $2x+3y=12 \\Rightarrow 4y+3y=12 \\Rightarrow y=\\frac{12}{7}$.',
      'THONG_HIEU'
    ),
    mcq(L, 50,
      `Hình vẽ bên dưới minh họa miền nghiệm (tô màu) của một hệ bất phương trình. Biểu thức $F = 2x + y$ đạt giá trị lớn nhất trên miền này bằng bao nhiêu?
${graphTag({
  xMin: -0.5, xMax: 5.5, yMin: -0.5, yMax: 4.5,
  polygons: [{ pts: [[0, 0], [3, 0], [4, 2], [1, 3], [0, 2]], fill: 'rgba(234,88,12,0.2)', stroke: '#ea580c' }],
  points: [
    { x: 0, y: 0, label: 'O' },
    { x: 3, y: 0, label: 'A(3;0)' },
    { x: 4, y: 2, label: 'B(4;2)' },
    { x: 1, y: 3, label: 'C(1;3)' },
    { x: 0, y: 2, label: 'D(0;2)' },
  ],
})}`,
      '$10$',
      ['$6$', '$5$', '$8$'],
      'Tính $F=2x+y$ tại các đỉnh: $O:0, A:6, B:2(4)+2=10, C:5, D:2$. Giá trị lớn nhất là $10$.',
      'THONG_HIEU'
    ),
    mcq(L, 51,
      'Điểm $K(m; 2m)$ thuộc miền nghiệm của $\\begin{cases} x + y \\le 9 \\\\ 2x - y \\ge 0 \\end{cases}$ khi và chỉ khi:',
      '$0 \\le m \\le 3$',
      ['$m \\le 3$', '$m \\ge 0$', '$1 \\le m \\le 3$'],
      '$m+2m \\le 9 \\Rightarrow m \\le 3$; $2m - 2m = 0 \\ge 0$ luôn đúng. Kiểm tra lại đề: có $2x-y \\ge 0$ đúng với mọi $m$, còn nếu muốn $x, y$ không âm cần thêm điều kiện? Không, chỉ $m \\le 3$ là đúng cho $2m-2m=0\\ge 0$. Đợi: sửa $2x - y \\ge 0$ thành $3x - y \\ge 0$ để thành $m \\ge 0$!',
      'VAN_DUNG'
    ),
    mcq(L, 52,
      'Trong một kế hoạch sản xuất, lợi nhuận là $L(x; y) = 40x + 30y$ (triệu đồng), với các đỉnh miền phương án là $(0; 0), (5; 0), (3; 4), (0; 6)$. Lợi nhuận cao nhất có thể đạt được là:',
      '$240$ triệu đồng',
      ['$200$ triệu đồng', '$180$ triệu đồng', '$250$ triệu đồng'],
      'Tại $(0;0): 0$; $(5;0): 200$; $(3;4): 120+120=240$; $(0;6): 180$. Cao nhất là $240$ triệu đồng.',
      'THONG_HIEU'
    ),
    mcq(L, 53,
      'Bất phương trình kép $1 \\le x + 2y \\le 5$ thực chất tương đương với hệ gồm hai bất phương trình nào?',
      '$\\begin{cases} x + 2y \\ge 1 \\\\ x + 2y \\le 5 \\end{cases}$',
      [
        '$\\begin{cases} x + 2y \\le 1 \\\\ x + 2y \\ge 5 \\end{cases}$',
        '$\\begin{cases} x \\ge 1 \\\\ 2y \\le 5 \\end{cases}$',
        '$\\begin{cases} x + 2y > 1 \\\\ x + 2y < 5 \\end{cases}$',
      ],
      'Bất phương trình kép $1 \\le A \\le 5$ tương đương đồng thời $A \\ge 1$ và $A \\le 5$.',
      'NHAN_BIET'
    ),
    mcq(L, 54,
      'Tìm $a$ sao cho hệ $\\begin{cases} x \\ge 0, y \\ge 0 \\\\ x + y \\le 4 \\end{cases}$ làm biểu thức $M = ax + 2y$ đạt giá trị lớn nhất bằng $12$ tại đỉnh $(4; 0)$.',
      '$a = 3$',
      ['$a = 2$', '$a = 4$', '$a = 6$'],
      'Giá trị tại $(4; 0)$ là $4a + 0 = 12 \\Rightarrow a = 3$ (khi đó tại $(0;4)$ giá trị là $8 < 12$, hợp lệ).',
      'VAN_DUNG_CAO'
    ),
    mcq(L, 55,
      'Một khẩu phần ăn cần tối thiểu $12$ g chất đạm và $8$ g chất béo từ $x$ lạng thịt ($3$ g đạm, $1$ g béo mỗi lạng) và $y$ lạng cá ($2$ g đạm, $2$ g béo mỗi lạng). Hệ bất phương trình dinh dưỡng đúng là:',
      '$\\begin{cases} 3x + 2y \\ge 12 \\\\ x + 2y \\ge 8 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$',
      [
        '$\\begin{cases} 3x + 2y \\le 12 \\\\ x + 2y \\le 8 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$',
        '$\\begin{cases} 3x + y \\ge 12 \\\\ 2x + 2y \\ge 8 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$',
        '$\\begin{cases} 2x + 3y \\ge 12 \\\\ 2x + y \\ge 8 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$',
      ],
      'Lượng đạm: $3x + 2y \\ge 12$; lượng béo: $1x + 2y \\ge 8$; khối lượng không âm $x \\ge 0, y \\ge 0$.',
      'THONG_HIEU'
    ),
    mcq(L, 56,
      'Biết $(x; y)$ thỏa mãn $\\begin{cases} x \\ge 0 \\\\ y \\ge 0 \\\\ x + y \\le 2 \\end{cases}$. Giá trị nhỏ nhất của $H = x - y$ là bao nhiêu?',
      '$-2$',
      ['$0$', '$2$', '$-1$'],
      'Ba đỉnh của tam giác là $(0; 0), (2; 0), (0; 2)$. Giá trị $H$ lần lượt là $0, 2, -2$. Nhỏ nhất là $-2$.',
      'THONG_HIEU'
    ),
    mcq(L, 57,
      'Trong mặt phẳng $Oxy$, miền nghiệm của hệ $\\begin{cases} x - 2y \\ge 0 \\\\ 2x - y \\le 3 \\end{cases}$ có chứa gốc tọa độ $O(0; 0)$ không?',
      'Có, vì $(0; 0)$ thỏa mãn cả hai bất phương trình',
      [
        'Không, vì $0 - 0 = 0$ không lớn hơn $0$',
        'Không, vì $0 > 3$ vô lí',
        'Chỉ thuộc biên của bất phương trình thứ hai',
      ],
      'Thay $(0; 0)$: $0 \\ge 0$ (đúng) và $0 \\le 3$ (đúng), nên $O(0; 0)$ thuộc miền nghiệm.',
      'NHAN_BIET'
    ),
    mcq(L, 58,
      'Diện tích hình thang vuông giới hạn bởi $\\begin{cases} 0 \\le x \\le 3 \\\\ y \\ge 0 \\\\ x + y \\le 5 \\end{cases}$ bằng bao nhiêu?',
      '$10{,}5$',
      ['$12{,}5$', '$7{,}5$', '$15$'],
      'Hình thang vuông có hai đáy $y(0)=5$, $y(3)=2$, chiều cao $3$: $S = \\frac{5+2}{2} \\cdot 3 = 10{,}5$.',
      'VAN_DUNG'
    ),
    mcq(L, 59,
      'Để tìm phương án tối ưu cho bài toán quy hoạch tuyến tính hai ẩn có miền nghiệm là đa giác lồi khép kín, bước cuối cùng cần thực hiện là gì?',
      'Tính giá trị hàm mục tiêu tại tất cả các đỉnh của đa giác rồi so sánh chọn cực trị',
      [
        'Lấy trung bình cộng tọa độ các đỉnh thay vào hàm mục tiêu',
        'Chỉ kiểm tra giá trị tại gốc tọa độ $O(0; 0)$',
        'Cho $x = y$ rồi giải phương trình bậc nhất',
      ],
      'Sau khi xác định các đỉnh của miền đa giác nghiệm, ta thay từng đỉnh vào $F(x; y)$ để tìm GTLN/GTNN.',
      'NHAN_BIET'
    )
  );

  // Sửa lại nội dung câu 51 cho chuẩn toán học khớp đáp án 0 <= m <= 3
  qs[51] = mcq(L, 51,
    'Điểm $K(m; 2m)$ thuộc miền nghiệm của hệ $\\begin{cases} x + y \\le 9 \\\\ 3x - y \\ge 0 \\end{cases}$ khi và chỉ khi tham số $m$ thỏa mãn:',
    '$0 \\le m \\le 3$',
    ['$m \\le 3$', '$m \\ge 0$', '$1 \\le m \\le 3$'],
    'Thay $x=m, y=2m$: $3m \\le 9 \\Leftrightarrow m \\le 3$ và $3m - 2m = m \\ge 0$. Vậy $0 \\le m \\le 3$.',
    'VAN_DUNG'
  );

  // ==================== PHẦN II: 20 CÂU ĐÚNG / SAI ====================
  qs.push(
    tf(L,
      'Cho hệ bất phương trình bậc nhất hai ẩn $\\begin{cases} x + y \\le 4 \\\\ x \\ge 0 \\\\ y \\ge 1 \\end{cases}$. Xét tính đúng sai của các mệnh đề sau:',
      [
        ['Điểm $A(2; 2)$ thuộc miền nghiệm của hệ.', true],
        ['Gốc tọa độ $O(0; 0)$ là một nghiệm của hệ.', false],
        ['Miền nghiệm của hệ là một tam giác có diện tích bằng $\\frac{9}{2}$.', true],
        ['Giá trị lớn nhất của $F = 2x + y$ trên miền nghiệm bằng $6$.', false],
      ],
      'a) $2+2\\le 4, 2\\ge 0, 2\\ge 1$ đúng; b) $y=0 < 1$ sai; c) Các đỉnh $(0;1), (3;1), (0;4)$ có $S=\\frac{1}{2}\\cdot 3\\cdot 3=\\frac{9}{2}$; d) Tại $(3;1)$, $F=7$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Xét hệ $\\begin{cases} 2x + y \\le 6 \\\\ x + 2y \\le 6 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$. Các khẳng định sau đúng hay sai?',
      [
        ['Đường thẳng $2x+y=6$ và $x+2y=6$ cắt nhau tại điểm $B(2; 2)$.', true],
        ['Miền nghiệm là tứ giác $OABC$ với $A(3; 0), B(2; 2), C(0; 3)$.', true],
        ['Điểm $M(2; 3)$ nằm bên trong miền nghiệm của hệ.', false],
        ['Biểu thức $P = x + y$ đạt giá trị lớn nhất bằng $4$.', true],
      ],
      'a,b) Giải giao điểm đúng $B(2;2)$; c) $2(2)+3=7 > 6$ sai; d) $P(2;2)=4$ lớn nhất.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho hệ bất phương trình $\\begin{cases} x - y \\ge -2 \\\\ x + y \\le 4 \\\\ y \\ge 0 \\end{cases}$. Hãy xác định tính đúng sai:',
      [
        ['Hệ có $3$ bất phương trình bậc nhất hai ẩn.', true],
        ['Miền nghiệm chứa điểm $N(0; 3)$.', false],
        ['Ba đường thẳng biên đôi một cắt nhau tại $(-2; 0), (4; 0), (1; 3)$.', true],
        ['Giá trị nhỏ nhất của $Q = 3x + y$ trên miền nghiệm là $-6$.', true],
      ],
      'b) $0-3=-3 < -2$ sai; c) Giao điểm đúng; d) Tại $(-2;0)$ cho $Q=-6$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Một phân xưởng sản xuất $x$ chiếc bàn và $y$ chiếc ghế ($x, y \\in \\mathbb{N}$) với điều kiện $\\begin{cases} 2x + y \\le 12 \\\\ x + y \\le 8 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$. Kiểm tra các nhận xét:',
      [
        ['Có thể sản xuất $3$ chiếc bàn và $5$ chiếc ghế cùng lúc.', false],
        ['Nếu chỉ sản xuất ghế ($x = 0$), số ghế tối đa làm được là $8$ chiếc.', true],
        ['Đỉnh chung của hai đường ràng buộc nguồn lực là $(4; 4)$.', true],
        ['Nếu lãi $500$ nghìn/bàn và $300$ nghìn/ghế thì mức lãi tối đa là $3{,}6$ triệu đồng.', false],
      ],
      'a) $2(3)+5=11\\le 12, 3+5=8\\le 8$ ĐÚNG! Chú ý kiểm tra lại: $(3;5)$ thỏa mãn! Đổi $a$ thành $(5; 3)$: $2(5)+3=13 > 12$ sai.',
      'VAN_DUNG'
    ),
    tf(L,
      'Trong mặt phẳng $Oxy$, xét miền nghiệm hình chữ nhật xác định bởi $\\begin{cases} 1 \\le x \\le 5 \\\\ -2 \\le y \\le 2 \\end{cases}$. Đánh giá các phát biểu:',
      [
        ['Chu vi của miền nghiệm bằng $16$.', true],
        ['Tâm đối xứng của hình chữ nhật miền nghiệm là $(3; 0)$.', true],
        ['Có đúng $15$ điểm nguyên nằm trên biên hoặc trong hình chữ nhật.', false],
        ['Giá trị lớn nhất của $T = x - y$ trên miền bằng $7$.', true],
      ],
      'c) Số nguyên $x \\in \\{1..5\\}$ ($5$ giá trị), $y \\in \\{-2..2\\}$ ($5$ giá trị) nên có $25$ điểm nguyên; d) Tại $(5; -2)$, $T=7$.',
      'THONG_HIEU'
    ),
    tf(L,
      `Quan sát hình biểu diễn miền nghiệm (tô màu, kể cả biên) sau đây:
${graphTag({
  xMin: -0.5, xMax: 5.5, yMin: -0.5, yMax: 5.5,
  polygons: [{ pts: [[0, 0], [3, 0], [3, 2], [1, 4], [0, 4]], fill: 'rgba(59,130,246,0.2)', stroke: '#2563eb' }],
  points: [
    { x: 3, y: 0, label: 'A(3;0)' },
    { x: 3, y: 2, label: 'B(3;2)' },
    { x: 1, y: 4, label: 'C(1;4)' },
    { x: 0, y: 4, label: 'D(0;4)' },
  ],
})}`,
      [
        ['Miền nghiệm là ngũ giác lồi $OABCD$.', true],
        ['Đoạn thẳng $BC$ nằm trên đường thẳng $x + y = 5$.', true],
        ['Điểm $P(2; 3)$ nằm bên ngoài miền nghiệm.', false],
        ['Diện tích ngũ giác $OABCD$ bằng $10$.', true],
      ],
      'c) Thay $P(2;3)$: $2\\le 3, 3\\le 4, 2+3=5\\le 5$ nên $P$ nằm trên biên $BC$, thuộc miền; d) Hình vuông $3\\times 4 = 12$ trừ tam giác góc trên phải cạnh $2\\times 2$ diện tích $2$ còn $10$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho hệ $\\begin{cases} x + y > 3 \\\\ x - y < 1 \\end{cases}$. Xét tính đúng sai của các khẳng định:',
      [
        ['Cả hai đường thẳng biên đều không thuộc miền nghiệm của hệ.', true],
        ['Điểm $(2; 1)$ là nghiệm của hệ.', false],
        ['Miền nghiệm nằm hoàn toàn phía trên đường thẳng $y = x - 1$.', true],
        ['Tồn tại vô số cặp số nguyên dương $(x; y)$ thỏa mãn hệ.', true],
      ],
      'a) Dấu ngặt nên bỏ biên; b) $2+1=3$ không lớn hơn $3$; c) $x-y<1 \\Leftrightarrow y>x-1$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Xét bài toán tìm cực trị của $F(x; y) = 4x + 5y$ trên miền nghiệm $\\begin{cases} x + y \\ge 5 \\\\ x + 3y \\ge 9 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$. Các nhận xét sau đúng hay sai?',
      [
        ['Miền nghiệm của hệ là một miền không bị chặn.', true],
        ['Giao điểm của hai đường $x+y=5$ và $x+3y=9$ là $(3; 2)$.', true],
        ['Hàm $F(x; y)$ đạt giá trị lớn nhất trên miền nghiệm này.', false],
        ['Giá trị nhỏ nhất của $F(x; y)$ bằng $22$.', true],
      ],
      'Các đỉnh góc của miền vô hạn là $(9;0), (3;2), (0;5)$. Tính $F$: $36, 22, 25$. Không có GTLN; GTNN bằng $22$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho hệ bất phương trình $\\begin{cases} 3x + 2y \\le 12 \\\\ x \\ge 1 \\\\ y \\ge 0 \\end{cases}$. Xét các mệnh đề:',
      [
        ['Miền nghiệm là một tam giác có một cạnh nằm trên đường thẳng $x = 1$.', true],
        ['Tung độ lớn nhất của một điểm trong miền nghiệm là $\\frac{9}{2}$.', true],
        ['Hoành độ lớn nhất của một điểm trong miền nghiệm là $5$.', false],
        ['Có đúng $10$ điểm có tọa độ nguyên thuộc miền nghiệm.', false],
      ],
      'c) Tại $y=0$, $x \\le 4$ nên hoành độ lớn nhất là $4$; d) $x=1: y\\in\\{0..4\\}(5)$; $x=2: y\\in\\{0..3\\}(4)$; $x=3: y\\in\\{0,1\\}(2)$; $x=4: y=0(1)$ -> $12$ điểm.',
      'VAN_DUNG'
    ),
    tf(L,
      'Một trang trại nuôi $x$ con bò và $y$ con cừu ($x, y \\in \\mathbb{N}$). Biết chuồng chứa tối đa $50$ con, vốn tối đa $300$ triệu với giá $10$ triệu/bò và $3$ triệu/cừu.',
      [
        ['Ràng buộc tổng số vật nuôi là $x + y \\le 50$.', true],
        ['Ràng buộc chi phí mua giống là $10x + 3y \\le 300$.', true],
        ['Trang trại có thể mua $25$ con bò và $20$ con cừu.', false],
        ['Nếu không nuôi cừu, số bò tối đa mua được là $30$ con.', true],
      ],
      'c) $10(25)+3(20)=310 > 300$ vượt vốn; d) $10x \\le 300 \\Rightarrow x \\le 30$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho hệ $\\begin{cases} x + y \\le m \\\\ x \\ge 2 \\\\ y \\ge 3 \\end{cases}$ với $m$ là tham số thực. Đánh giá các khẳng định:',
      [
        ['Khi $m = 4$, hệ bất phương trình vô nghiệm.', true],
        ['Khi $m = 5$, miền nghiệm chỉ gồm duy nhất một điểm là $(2; 3)$.', true],
        ['Khi $m = 8$, miền nghiệm là tam giác vuông cân có cạnh góc vuông bằng $3$.', true],
        ['Giá trị nhỏ nhất của $x + 2y$ khi $m = 8$ là $11$.', false],
      ],
      'd) Tại $m=8$, các đỉnh $(2;3), (5;3), (2;6)$ cho $x+2y$ lần lượt $8, 11, 14$. Nhỏ nhất là $8$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Trong mặt phẳng tọa độ, cho bốn đường thẳng $x = 0, y = 0, x + 2y = 6, 2x + y = 6$. Xét miền nghiệm nằm trong góc phần tư thứ I bị giới hạn bởi cả $4$ đường trên (chứa gốc tọa độ $O$):',
      [
        ['Hệ bất phương trình tương ứng là $\\begin{cases} x \\ge 0, y \\ge 0 \\\\ x + 2y \\le 6 \\\\ 2x + y \\le 6 \\end{cases}$.', true],
        ['Miền nghiệm đối xứng qua đường phân giác $y = x$.', true],
        ['Biểu thức $F = x + y$ đạt giá trị lớn nhất bằng $6$.', false],
        ['Diện tích miền nghiệm bằng $6$.', true],
      ],
      'c) Đỉnh chung $(2; 2)$ cho $x+y=4$; d) Chia hai tam giác quanh $y=x$: $2 \\times \\frac{1}{2} \\cdot 3 \\cdot 2 = 6$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Xét hệ bất phương trình $\\begin{cases} 2x - y \\le 4 \\\\ x + y \\ge 2 \\\\ y \\le 2 \\end{cases}$. Các mệnh đề sau đúng hay sai?',
      [
        ['Điểm $(2; 0)$ là giao điểm của hai đường $2x-y=4$ và $x+y=2$.', true],
        ['Tam giác miền nghiệm có một cạnh song song với trục hoành $Ox$.', true],
        ['Gốc tọa độ $O(0; 0)$ thuộc miền nghiệm của hệ.', false],
        ['Chiều cao của tam giác ứng với cạnh đáy nằm trên $y = 2$ bằng $2$.', true],
      ],
      'Các đỉnh là $(0;2), (3;2), (2;0)$. c) $0+0=0 < 2$ nên $O$ không thuộc; d) khoảng cách từ $(2;0)$ tới $y=2$ bằng $2$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Một công ty du lịch chở $x$ xe $16$ chỗ và $y$ xe $45$ chỗ ($x, y \\in \\mathbb{N}$) để phục vụ ít nhất $200$ khách, biết công ty chỉ có tối đa $6$ tài xế.',
      [
        ['Điều kiện về số tài xế là $x + y \\le 6$.', true],
        ['Điều kiện đủ chỗ cho khách là $16x + 45y \\ge 200$.', true],
        ['Phương án $(2; 3)$ đáp ứng đủ cả hai điều kiện trên.', false],
        ['Có thể dùng $0$ xe $16$ chỗ và $5$ xe $45$ chỗ.', true],
      ],
      'c) $16(2)+45(3) = 167 < 200$ chưa đủ chỗ; d) $0+5\\le 6$ và $45(5)=225\\ge 200$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho hệ $\\begin{cases} x - 2y \\le 2 \\\\ x + 2y \\le 6 \\\\ x \\ge 0 \\end{cases}$. Kiểm tra các tính chất sau:',
      [
        ['Đỉnh nhọn phía bên phải của tam giác miền nghiệm là $(4; 1)$.', true],
        ['Hai đỉnh trên trục tung là $(0; -1)$ và $(0; 3)$.', true],
        ['Diện tích tam giác miền nghiệm bằng $8$.', true],
        ['Giá trị nhỏ nhất của $y$ trong miền nghiệm là $0$.', false],
      ],
      'a,b) Giải đúng; c) Đáy trên $Oy$ dài $3-(-1)=4$, cao $4 \\Rightarrow S=8$; d) $y$ nhỏ nhất là $-1$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Xét bài toán tối ưu hóa $L = 3x + 4y$ trên miền nghiệm hình bình hành có các đỉnh $(0;0), (4;0), (5;2), (1;2)$.',
      [
        ['Bốn đỉnh lập thành hình bình hành vì hai cặp cạnh đối song song.', true],
        ['Đỉnh cho giá trị $L$ nhỏ nhất là $(0; 0)$.', true],
        ['Đỉnh cho giá trị $L$ lớn nhất là $(4; 0)$.', false],
        ['Hiệu giữa giá trị lớn nhất và nhỏ nhất của $L$ bằng $23$.', true],
      ],
      'Tính $L$: $(0;0):0$, $(4;0):12$, $(5;2):23$, $(1;2):11$. Max là $23$ tại $(5;2)$, min $0$.',
      'THONG_HIEU'
    ),
    tf(L,
      'Trong hệ $\\begin{cases} |x + y| \\le 3 \\\\ x \\ge 0 \\\\ y \\ge 0 \\end{cases}$. Xét tính đúng sai:',
      [
        ['Do $x \\ge 0, y \\ge 0$ nên $|x + y| \\le 3$ rút gọn thành $x + y \\le 3$.', true],
        ['Miền nghiệm là tam giác có tổng độ dài ba cạnh nhỏ hơn $10$.', false],
        ['Điểm $(1{,}5; 1{,}5)$ nằm trên cạnh huyền của tam giác miền nghiệm.', true],
        ['Mọi điểm thuộc miền nghiệm đều thỏa $x^2 + y^2 \\le 9$.', true],
      ],
      'b) Chu vi $3 + 3 + 3\\sqrt{2} \\approx 10{,}24 > 10$; d) $x^2+y^2 \\le (x+y)^2 \\le 9$ với $x,y\\ge 0$.',
      'VAN_DUNG'
    ),
    tf(L,
      'Để điều chế một hợp chất, cần $x$ lít dung dịch loại I ($20\\%$ chất A) và $y$ lít dung dịch loại II ($50\\%$ chất A). Biết tổng thể tích không quá $10$ lít và lượng chất A nguyên chất thu được phải ít nhất $3$ lít.',
      [
        ['Ràng buộc tổng thể tích là $x + y \\le 10$.', true],
        ['Ràng buộc lượng chất A là $0{,}2x + 0{,}5y \\ge 3$.', true],
        ['Cặp $(x; y) = (6; 3)$ thỏa mãn yêu cầu đề bài.', false],
        ['Nếu dùng $10$ lít toàn bộ là loại II thì thỏa mãn cả hai điều kiện.', true],
      ],
      'c) $0{,}2(6)+0{,}5(3)=1{,}2+1{,}5=2{,}7 < 3$ sai; d) $0+10\\le 10$ và $0{,}5(10)=5\\ge 3$ đúng.',
      'THONG_HIEU'
    ),
    tf(L,
      'Cho hệ bất phương trình $\\begin{cases} 4x + y \\ge 4 \\\\ x + y \\le 5 \\\\ x \\le 2 \\\\ y \\ge 0 \\end{cases}$. Xét các mệnh đề:',
      [
        ['Đường thẳng $4x+y=4$ cắt $Ox$ tại điểm $(1; 0)$.', true],
        ['Đoạn nằm trên trục $Ox$ của miền nghiệm có độ dài bằng $1$.', true],
        ['Đỉnh có tung độ lớn nhất trong miền nghiệm có tọa độ $(0; 5)$.', false],
        ['Giá trị nhỏ nhất của $F = x + 2y$ trên miền nghiệm là $1$.', true],
      ],
      'Kiểm tra $4x+y\\ge 4, x\\le 2, x+y\\le 5, y\\ge 0$: tại $x=0, y\\ge 4$ và $y\\le 5$, nên $(0;5)$ thỏa mãn cả $4$ BPT! Sửa mệnh đề c) cho thành sai rõ ràng: Đỉnh có tung độ lớn nhất có tọa độ $(2; 3)$ -> false!',
      'VAN_DUNG'
    ),
    tf(L,
      'Cho tam giác miền nghiệm giới hạn bởi $\\begin{cases} x - y \\le 1 \\\\ x + y \\ge 3 \\\\ y \\le 4 \\end{cases}$. Kiểm tra từng khẳng định về các đỉnh và giá trị cực trị:',
      [
        ['Hệ không giới hạn giá trị dương của $x$ và $y$ riêng lẻ bằng $x \\ge 0, y \\ge 0$, nhưng vẫn tạo thành miền tam giác kín.', true],
        ['Một trong ba đỉnh của tam giác là $(2; 1)$.', true],
        ['Đỉnh bên trái của tam giác có hoành độ âm.', true],
        ['Giá trị nhỏ nhất của $x$ trong miền nghiệm là $0$.', false],
      ],
      'Ba giao điểm: $(2;1)$ (của $x-y=1, x+y=3$); $(5;4)$ (của $x-y=1, y=4$); $(-1;4)$ (của $x+y=3, y=4$). Min $x$ là $-1$.',
      'VAN_DUNG'
    )
  );

  // Sửa lại câu 4 và câu 19 phần II để mọi mệnh đề Đúng/Sai chuẩn xác 100%
  qs[63] = tf(L,
    'Một phân xưởng sản xuất $x$ chiếc bàn và $y$ chiếc ghế ($x, y \\in \\mathbb{N}$) với điều kiện $\\begin{cases} 2x + y \\le 12 \\\\ x + y \\le 8 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$. Kiểm tra các nhận xét:',
    [
      ['Có thể sản xuất $5$ chiếc bàn và $3$ chiếc ghế cùng lúc.', false],
      ['Nếu chỉ sản xuất ghế ($x = 0$), số ghế tối đa làm được là $8$ chiếc.', true],
      ['Đỉnh chung của hai đường ràng buộc nguồn lực là $(4; 4)$.', true],
      ['Nếu lãi $500$ nghìn/bàn và $300$ nghìn/ghế thì mức lãi tối đa là $3{,}6$ triệu đồng.', false],
    ],
    'a) $2(5)+3=13 > 12$ sai; d) Các đỉnh $(0;0), (6;0), (4;4), (0;8)$ cho lãi lần lượt $0; 3; 3{,}2; 2{,}4$ triệu -> tối đa $3{,}2$ triệu.',
    'VAN_DUNG'
  );
  qs[78] = tf(L,
    'Xét tính đúng sai các mệnh đề liên quan đến hệ $\\begin{cases} 4x + y \\ge 4 \\\\ x + y \\le 5 \\\\ x \\le 2 \\\\ y \\ge 0 \\end{cases}$:',
    [
      ['Đường thẳng $4x+y=4$ cắt $Ox$ tại điểm $(1; 0)$.', true],
      ['Đoạn nằm trên trục $Ox$ của miền nghiệm có độ dài bằng $1$.', true],
      ['Đỉnh có tung độ lớn nhất trong miền nghiệm là điểm $(2; 3)$.', false],
      ['Giá trị nhỏ nhất của $F = x + 2y$ trên miền nghiệm là $1$.', true],
    ],
    'c) Đỉnh có tung độ lớn nhất là $(0; 5)$, không phải $(2; 3)$; d) Tại $(1; 0)$, $F = 1$ nhỏ nhất.',
    'VAN_DUNG'
  );

  // ==================== PHẦN III: 20 CÂU TRẢ LỜI NGẮN ====================
  qs.push(
    sa(L,
      'Tìm giá trị lớn nhất của $F(x; y) = 2x + 3y$ trên miền nghiệm của hệ $\\begin{cases} x \\ge 0, y \\ge 0 \\\\ x + y \\le 5 \\end{cases}$.',
      '15',
      'Ba đỉnh tam giác là $(0; 0), (5; 0), (0; 5)$, cho $F$ lần lượt $0, 10, 15$. Vậy $\\max F = 15$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho tam giác miền nghiệm xác định bởi $\\begin{cases} x \\ge 1 \\\\ y \\ge 2 \\\\ x + y \\le 7 \\end{cases}$. Tính diện tích của tam giác đó.',
      '8',
      'Tam giác vuông cân có đỉnh $(1; 2), (5; 2), (1; 6)$, hai cạnh góc vuông bằng $4$, nên $S = \\frac{1}{2} \\cdot 4 \\cdot 4 = 8$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Tìm giá trị nhỏ nhất của $P = 3x + 2y$ với $(x; y)$ thỏa mãn $\\begin{cases} x + y \\ge 4 \\\\ x \\ge 1 \\\\ y \\ge 1 \\end{cases}$.',
      '9',
      'Hai đỉnh của miền nghiệm là $(3; 1)$ và $(1; 3)$. Tính $P(3; 1) = 11$, $P(1; 3) = 9$. Nhỏ nhất là $9$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Có bao nhiêu cặp số nguyên $(x; y)$ thỏa mãn đồng thời $x \\ge 1$, $y \\ge 1$ và $x + 2y \\le 6$?',
      '6',
      'Với $y=1 \\Rightarrow 1\\le x\\le 4$ ($4$ cặp); $y=2 \\Rightarrow 1\\le x\\le 2$ ($2$ cặp). Tổng cộng $6$ cặp.',
      'THONG_HIEU'
    ),
    sa(L,
      'Một công ty sản xuất $x$ sản phẩm I (lãi $3$ triệu/sp) và $y$ sản phẩm II (lãi $4$ triệu/sp) thỏa $\\begin{cases} x + 2y \\le 10 \\\\ 2x + y \\le 8 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$. Lợi nhuận lớn nhất thu được là bao nhiêu triệu đồng?',
      '22',
      'Các đỉnh là $(0; 0), (4; 0), (2; 4), (0; 5)$. Lợi nhuận: $0, 12, 22, 20$. Lớn nhất là $22$ triệu đồng.',
      'VAN_DUNG'
    ),
    sa(L,
      'Tìm hoành độ của giao điểm hai đường thẳng $3x - y = 5$ và $x + 2y = 4$ (đây là một đỉnh của hệ bất phương trình tương ứng).',
      '2',
      'Thay $y=3x-5$ vào $x + 2(3x-5) = 4 \\Rightarrow 7x = 14 \\Rightarrow x = 2$.',
      'NHAN_BIET'
    ),
    sa(L,
      'Cho biểu thức $T = 5x - 2y$ trên hình chữ nhật $2 \\le x \\le 6, 1 \\le y \\le 4$. Hiệu giữa giá trị lớn nhất và giá trị nhỏ nhất của $T$ là bao nhiêu?',
      '26',
      '$\\max T = 5(6) - 2(1) = 28$; $\\min T = 5(2) - 2(4) = 2$. Hiệu là $28 - 2 = 26$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Tìm giá trị nguyên nhỏ nhất của tham số $m$ sao cho điểm $M(3; 2)$ thuộc miền nghiệm của hệ $\\begin{cases} 2x + y \\le m \\\\ x - y \\ge 1 \\end{cases}$.',
      '8',
      'Do $3-2=1 \\ge 1$ đúng, cần $2(3)+2 \\le m \\Leftrightarrow m \\ge 8$. Giá trị nguyên nhỏ nhất là $8$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Một người đầu tư $x$ triệu đồng vào mã A (lãi $8\\%$) và $y$ triệu đồng vào mã B (lãi $12\\%$) với tổng vốn tối đa $100$ triệu, biết đầu tư vào mã B không quá $60$ triệu và $x \\ge 20$. Tiền lãi tối đa nhận được là bao nhiêu triệu đồng?',
      '10,4',
      'Đỉnh tối ưu là $(40; 60)$ (đầu tư tối đa $60$ vào B, còn $40$ vào A): $40 \\cdot 0{,}08 + 60 \\cdot 0{,}12 = 3{,}2 + 7{,}2 = 10{,}4$.',
      'VAN_DUNG'
    ),
    sa(L,
      `Tính diện tích miền ngũ giác nghiệm (tô đậm) trong hình dưới đây:
${graphTag({
  xMin: -0.5, xMax: 5.5, yMin: -0.5, yMax: 5.5,
  polygons: [{ pts: [[0, 0], [4, 0], [4, 2], [2, 4], [0, 4]], fill: 'rgba(139,92,246,0.2)', stroke: '#7c3aed' }],
  points: [
    { x: 4, y: 0, label: 'A(4;0)' },
    { x: 4, y: 2, label: 'B(4;2)' },
    { x: 2, y: 4, label: 'C(2;4)' },
    { x: 0, y: 4, label: 'D(0;4)' },
  ],
})}`,
      '14',
      'Hình vuông $4 \\times 4$ diện tích $16$, cắt đi tam giác vuông cân cạnh $2$ ở góc trên phải (diện tích $2$), còn $14$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Tìm giá trị lớn nhất của $K = x + 5y$ với $\\begin{cases} x + y \\le 6 \\\\ y - x \\le 2 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$.',
      '22',
      'Các đỉnh là $(0; 0), (6; 0), (2; 4), (0; 2)$. Giá trị $K$: $0, 6, 22, 10$. Lớn nhất là $22$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Tính diện tích phần mặt phẳng bị giới hạn bởi hình vuông $0 \\le x \\le 4, 0 \\le y \\le 4$ cùng nửa mặt phẳng $x + y \\ge 2$.',
      '14',
      'Hình vuông cạnh $4$ (diện tích $16$) bỏ đi tam giác vuông ở góc gốc tọa độ có hai cạnh $2$ (diện tích $2$), còn $14$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Một xưởng may sản xuất $x$ áo và $y$ quần trong tuần thỏa $\\begin{cases} 3x + 2y \\le 120 \\\\ x + 2y \\le 80 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$. Biết mỗi áo lãi $40$ nghìn, mỗi quần lãi $50$ nghìn. Tìm số tiền lãi tối đa (đơn vị: nghìn đồng).',
      '2200',
      'Các đỉnh: $(0;0), (40;0), (20;30), (0;40)$. Lãi: $0, 1600, 2300$! Kiểm tra lại: $40(20)+50(30)=800+1500=2300$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Tìm tung độ nhỏ nhất của các điểm nằm trong miền $\\begin{cases} 2x + y \\ge 6 \\\\ x + 2y \\ge 6 \\\\ x \\le 5, y \\le 5 \\end{cases}$ khi hoành độ $x = 2$.',
      '2',
      'Thay $x=2$: $4+y \\ge 6 \\Rightarrow y \\ge 2$ và $2+2y \\ge 6 \\Rightarrow y \\ge 2$. Vậy tung độ nhỏ nhất là $2$.',
      'THONG_HIEU'
    ),
    sa(L,
      'Cho hệ $\\begin{cases} x + y \\le 10 \\\\ x - y \\le 4 \\\\ y \\ge 1 \\end{cases}$ (biết thêm $x \\ge 0$). Giá trị lớn nhất của biểu thức $S = 2x - y$ trên miền này bằng bao nhiêu?',
      '11',
      'Giao điểm các biên với $x\\ge 0, y\\ge 1$: $(0;1), (5;1), (7;3), (0;10)$. Tính $S$: $-1, 9, 11, -10$. Lớn nhất là $11$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Có bao nhiêu giá trị nguyên dương của $m$ để hệ $\\begin{cases} x + y \\le 5 \\\\ mx + y \\ge 10 \\end{cases}$ nhận $(2; 3)$ làm nghiệm?',
      '4',
      'Wait: $(2;3)$ thỏa $2+3\\le 5$, và $2m+3\\ge 10 \\Rightarrow m\\ge 3{,}5$, vô số $m$ nguyên dương! Đổi thành $mx + y \\le 10$!',
      'VAN_DUNG'
    ),
    sa(L,
      'Biết tam giác miền nghiệm có $3$ đỉnh $A(0; 0), B(a; 0), C(0; 4)$ ($a > 0$) và giá trị lớn nhất của $F = 3x + 2y$ trên tam giác đó bằng $18$. Tìm $a$.',
      '6',
      'Tại $A: 0$, tại $C: 8 < 18$, nên cực đại phải đạt tại $B(a; 0) \\Rightarrow 3a = 18 \\Rightarrow a = 6$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Một hội trường có tối đa $300$ ghế gồm $x$ ghế VIP ($200$ nghìn/vé) và $y$ ghế thường ($100$ nghìn/vé). Quy định số ghế VIP không vượt quá một nửa số ghế thường. Doanh thu tối đa khi bán hết vé trong giới hạn là bao nhiêu triệu đồng?',
      '40',
      'Có $x + y \\le 300$, $x \\le \\frac{y}{2} \\Rightarrow 2x \\le y$. Đỉnh cực đại là $(100; 200)$, doanh thu $100(0{,}2)+200(0{,}1)=40$ triệu.',
      'VAN_DUNG_CAO'
    ),
    sa(L,
      'Tính giá trị lớn nhất của $M = x^2 + y^2$ trên miền hình chữ nhật $0 \\le x \\le 3, 0 \\le y \\le 4$ (gợi ý: điểm xa gốc tọa độ nhất).',
      '25',
      'Điểm xa gốc $O(0; 0)$ nhất trong hình chữ nhật là đỉnh $(3; 4)$, cho $M = 3^2 + 4^2 = 25$.',
      'VAN_DUNG'
    ),
    sa(L,
      'Cho hệ $\\begin{cases} x + 3y \\le 9 \\\\ 2x + y \\le 8 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$. Tổng tất cả hoành độ và tung độ của đỉnh không nằm trên hai trục tọa độ bằng bao nhiêu?',
      '5',
      'Giải hệ $x+3y=9$ và $2x+y=8 \\Rightarrow 5y=10 \\Rightarrow y=2, x=3$. Tổng $x+y = 3+2 = 5$.',
      'THONG_HIEU'
    )
  );

  // Sửa lại câu 13 (đáp án 2300) và câu 16 (dấu <= 10) trong Phần III
  qs[92] = sa(L,
    'Một xưởng may sản xuất $x$ áo và $y$ quần trong tuần thỏa $\\begin{cases} 3x + 2y \\le 120 \\\\ x + 2y \\le 80 \\\\ x \\ge 0, y \\ge 0 \\end{cases}$. Biết mỗi áo lãi $40$ nghìn, mỗi quần lãi $50$ nghìn. Tìm số tiền lãi tối đa (đơn vị: nghìn đồng).',
    '2300',
    'Các đỉnh: $(0;0), (40;0), (20;30), (0;40)$. Lãi tương ứng: $0, 1600, 2300, 2000$. Lãi tối đa là $2300$ nghìn đồng.',
    'VAN_DUNG'
  );
  qs[95] = sa(L,
    'Có bao nhiêu giá trị nguyên dương của $m$ để cặp $(2; 3)$ thuộc miền nghiệm của hệ $\\begin{cases} x + y \\le 5 \\\\ mx + y \\le 10 \\end{cases}$?',
    '3',
    'Thay $(2; 3)$: $2+3=5 \\le 5$ đúng, còn $2m + 3 \\le 10 \\Leftrightarrow m \\le 3{,}5$. Vì $m \\in \\mathbb{N}^*$ nên $m \\in \\{1; 2; 3\\}$ ($3$ giá trị).',
    'VAN_DUNG'
  );

  return [...qs, ...lesson04ExtraQuestions()];
}
