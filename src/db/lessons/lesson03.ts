import { GeneratedQuestion, mcq, tf, sa, graphTag } from './helpers.ts';
import { lesson03ExtraQuestions } from './extra/lesson03Extra';

export function lesson03Questions(): GeneratedQuestion[] {
  const L = 3;
  let k = 0;

  const g1 = graphTag({
    xMin: -3, xMax: 5, yMin: -2, yMax: 5, axes: true, grid: true, tickStep: 1,
    halfPlanes: [{ a: 1, b: 1, c: -3, op: '<=', fill: 'rgba(37,99,235,0.18)' }],
    curves: [{ kind: 'linear', a: 1, b: 1, c: -3, color: '#2563eb' }],
    points: [{ x: 3, y: 0, label: 'A(3;0)' }, { x: 0, y: 3, label: 'B(0;3)' }],
    caption: 'Miền nghiệm phần tô màu (lấy cả bờ)',
  });

  const g2 = graphTag({
    xMin: -3, xMax: 5, yMin: -3, yMax: 4, axes: true, grid: true, tickStep: 1,
    halfPlanes: [{ a: 2, b: -1, c: -2, op: '>=', fill: 'rgba(5,150,105,0.18)' }],
    curves: [{ kind: 'linear', a: 2, b: -1, c: -2, color: '#059669' }],
    points: [{ x: 1, y: 0, label: '(1;0)' }, { x: 0, y: -2, label: '(0;-2)' }],
    caption: 'Miền nghiệm phần tô màu (lấy cả bờ)',
  });

  const g3 = graphTag({
    xMin: -4, xMax: 4, yMin: -2, yMax: 5, axes: true, grid: true, tickStep: 1,
    halfPlanes: [{ a: -1, b: 2, c: -4, op: '<', fill: 'rgba(217,119,6,0.18)' }],
    curves: [{ kind: 'linear', a: -1, b: 2, c: -4, color: '#d97706', dashed: true }],
    points: [{ x: -4, y: 0, label: '(-4;0)' }, { x: 0, y: 2, label: '(0;2)' }],
    caption: 'Miền nghiệm phần tô màu (không lấy bờ)',
  });

  const g4 = graphTag({
    xMin: -2, xMax: 6, yMin: -2, yMax: 5, axes: true, grid: true, tickStep: 1,
    halfPlanes: [{ a: 3, b: 4, c: -12, op: '<=', fill: 'rgba(37,99,235,0.18)' }],
    curves: [{ kind: 'linear', a: 3, b: 4, c: -12, color: '#2563eb' }],
    points: [{ x: 4, y: 0, label: '(4;0)' }, { x: 0, y: 3, label: '(0;3)' }],
    caption: 'Miền nghiệm minh họa (kể cả bờ)',
  });

  const part1: GeneratedQuestion[] = [
    mcq(L, k++, 'Bất phương trình nào sau đây là bất phương trình bậc nhất hai ẩn?', '$3x - 5y + 2 \\le 0$', ['$x^2 + y > 4$', '$2x + y^2 - 1 \\ge 0$', '$xy + 3x < 5$'], 'Dạng $ax + by + c \\le 0$ với $a, b$ không đồng thời bằng $0$.', 'NHAN_BIET'),
    mcq(L, k++, 'Trong các bất phương trình dưới đây, biểu thức nào KHÔNG phải bất phương trình bậc nhất hai ẩn?', '$\\frac{1}{x} + 2y > 3$', ['$x - y < 0$', '$4y \\ge 7$', '$\\sqrt{2}x + 3y - 1 \\le 0$'], 'Có ẩn $x$ nằm ở mẫu nên không phải bậc nhất hai ẩn.', 'NHAN_BIET'),
    mcq(L, k++, 'Cặp số $(x; y)$ nào sau đây là một nghiệm của bất phương trình $2x + 3y > 7$?', '$(2; 2)$', ['$(1; 1)$', '$(0; 2)$', '$(2; 1)$'], 'Thay $(2; 2)$ được $2(2) + 3(2) = 10 > 7$.', 'NHAN_BIET'),
    mcq(L, k++, 'Điểm nào thuộc miền nghiệm của bất phương trình $x - 4y + 5 \\le 0$?', '$M(1; 2)$', ['$N(0; 1)$', '$P(3; 1)$', '$Q(-1; 0)$'], 'Thay $M(1; 2)$: $1 - 8 + 5 = -2 \\le 0$.', 'NHAN_BIET'),
    mcq(L, k++, 'Điểm $A(-1; 3)$ bị loại ra khỏi miền nghiệm của bất phương trình nào sau đây?', '$2x + y - 3 > 0$', ['$x + y \\ge 2$', '$3x - y < 0$', '$x - 2y + 7 \\ge 0$'], 'Thay $(-1; 3)$ vào $2x + y - 3$ được $-2 + 3 - 3 = -2 \\not> 0$.', 'NHAN_BIET'),
    mcq(L, k++, 'Miền nghiệm của bất phương trình $x + y - 2 \\ge 0$ trên mặt phẳng tọa độ là nửa mặt phẳng:', 'Có bờ là đường thẳng $x + y - 2 = 0$ (lấy bờ) và không chứa gốc tọa độ $O(0; 0)$.', ['Có bờ $x + y - 2 = 0$ (lấy bờ) và chứa gốc tọa độ $O(0; 0)$.', 'Có bờ $x + y - 2 = 0$ (không lấy bờ) và chứa $O(0; 0)$.', 'Có bờ $x + y + 2 = 0$ và không chứa $O(0; 0)$.'], 'Thay $O(0; 0)$ được $-2 \\ge 0$ (sai) nên miền nghiệm không chứa $O$.', 'THONG_HIEU'),
    mcq(L, k++, `Phần mặt phẳng tô màu (kể cả bờ) trong hình vẽ dưới đây biểu diễn miền nghiệm của bất phương trình nào?\n${g1}`, '$x + y \\le 3$', ['$x + y \\ge 3$', '$x - y \\le 3$', '$x + y < 3$'], 'Đường bờ qua $(3;0)$ và $(0;3)$ là $x+y=3$; miền chứa $O(0;0)$ nên $x+y \\le 3$.', 'THONG_HIEU'),
    mcq(L, k++, `Hình vẽ bên dưới minh họa miền nghiệm (kể cả đường thẳng bờ) của bất phương trình nào?\n${g2}`, '$2x - y \\ge 2$', ['$2x - y \\le 2$', '$x - 2y \\ge 2$', '$2x + y \\le 2$'], 'Bờ qua $(1;0)$ và $(0;-2)$ có phương trình $2x - y = 2$; miền nghiệm không chứa $O(0;0)$ nên $2x - y \\ge 2$.', 'THONG_HIEU'),
    mcq(L, k++, `Miền nghiệm không lấy bờ nét đứt trong đồ thị sau ứng với bất phương trình nào?\n${g3}`, '$x - 2y + 4 > 0$', ['$x - 2y + 4 \\le 0$', '$x - 2y + 4 < 0$', '$2x - y + 4 > 0$'], 'Bờ qua $(-4;0)$ và $(0;2)$ là $x - 2y + 4 = 0$; $O(0;0)$ thuộc miền nghiệm vì $0 - 0 + 4 > 0$.', 'THONG_HIEU'),
    mcq(L, k++, 'Tìm tất cả giá trị $m$ để điểm $A(1; m)$ thuộc miền nghiệm của bất phương trình $3x - y + 2 > 0$.', '$m < 5$', ['$m \\le 5$', '$m > 5$', '$m > -5$'], 'Thay $(1; m)$ được $3(1) - m + 2 > 0 \\Leftrightarrow m < 5$.', 'THONG_HIEU'),
    mcq(L, k++, 'Bất phương trình $x \\le 2$ trên mặt phẳng tọa độ $Oxy$ có miền nghiệm nằm ở phía nào so với đường thẳng $x = 2$?', 'Bên trái đường thẳng $x = 2$, kể cả đường thẳng đó.', ['Bên phải đường thẳng $x = 2$, kể cả đường thẳng đó.', 'Phía trên trục $Ox$.', 'Bên trái đường thẳng $x = 2$, không kể đường thẳng đó.'], 'Các điểm có hoành độ $x \\le 2$ nằm từ đường $x = 2$ trở sang trái.', 'NHAN_BIET'),
    mcq(L, k++, 'Tập hợp tất cả các điểm $(x; y)$ trên mặt phẳng $Oxy$ thỏa mãn bất đẳng thức $y > -3$ nằm ở vùng nào?', 'Nằm phía trên đường thẳng $y = -3$ (không lấy bờ).', ['Nằm phía dưới đường thẳng $y = -3$ (không lấy bờ).', 'Nằm phía trên đường thẳng $y = -3$ (lấy cả bờ).', 'Nằm bên phải đường thẳng $x = -3$.'], 'Tung độ $y > -3$ nằm hoàn toàn phía trên đường ngang $y = -3$.', 'NHAN_BIET'),
    mcq(L, k++, 'Cho bất phương trình $ax + by \\le 6$ có đường bờ đi qua hai điểm $M(3; 0)$ và $N(0; 2)$. Giá trị của $a$ và $b$ là:', '$a = 2,\\; b = 3$', ['$a = 3,\\; b = 2$', '$a = -2,\\; b = 3$', '$a = 6,\\; b = 6$'], 'Thay $M(3;0) \\Rightarrow 3a = 6 \\Rightarrow a = 2$; thay $N(0;2) \\Rightarrow 2b = 6 \\Rightarrow b = 3$.', 'THONG_HIEU'),
    mcq(L, k++, 'Một cửa hàng bán bánh quy loại I giá $30\\,000$ đồng/hộp và loại II giá $50\\,000$ đồng/hộp. Với ngân sách tối đa $450\\,000$ đồng, gọi $x, y$ lần lượt là số hộp loại I và loại II mua được. Bất phương trình mô tả ràng buộc ngân sách là:', '$3x + 5y \\le 45$', ['$3x + 5y \\ge 45$', '$5x + 3y \\le 45$', '$3x + 5y < 45$'], 'Tổng tiền $30000x + 50000y \\le 450000 \\Leftrightarrow 3x + 5y \\le 45$.', 'THONG_HIEU'),
    mcq(L, k++, 'Điểm $O(0; 0)$ thuộc miền nghiệm của bất phương trình nào trong bốn bất phương trình dưới đây?', '$4x - 5y + 1 \\ge 0$', ['$x + 2y - 3 > 0$', '$2x - y + 4 < 0$', '$-x + 3y - 1 \\ge 0$'], 'Thay $(0;0)$ vào $4x - 5y + 1 \\ge 0$ được $1 \\ge 0$ (đúng).', 'NHAN_BIET'),
    mcq(L, k++, 'Biết cặp số $(2; -1)$ là nghiệm của bất phương trình $mx + 3y - 5 < 0$. Điều kiện của $m$ là:', '$m < 4$', ['$m > 4$', '$m \\le 4$', '$m < -4$'], '$2m + 3(-1) - 5 < 0 \\Leftrightarrow 2m < 8 \\Leftrightarrow m < 4$.', 'THONG_HIEU'),
    mcq(L, k++, 'Đường thẳng $\\Delta: 2x - 3y + 6 = 0$ chia mặt phẳng thành hai nửa mặt phẳng đối nhau. Hai điểm $A(0; 0)$ và $B(2; 4)$ có vị trí thế nào so với $\\Delta$?', 'Nằm khác phía đối với đường thẳng $\\Delta$.', ['Nằm cùng một phía đối với đường thẳng $\\Delta$.', 'Điểm $B$ nằm trên đường thẳng $\\Delta$.', 'Điểm $A$ nằm trên đường thẳng $\\Delta$.'], 'Thay $A(0;0)$ được $6 > 0$; thay $B(2;4)$ được $4 - 12 + 6 = -2 < 0$. Hai giá trị trái dấu nên $A, B$ nằm khác phía.', 'THONG_HIEU'),
    mcq(L, k++, 'Biểu diễn tập nghiệm trên trục tung $Oy$ của bất phương trình $2x + 5y \\le 10$ là tập các điểm $(0; y)$ thỏa mãn:', '$y \\le 2$', ['$y \\ge 2$', '$y < 2$', '$y \\le 5$'], 'Với $x = 0$, bất phương trình trở thành $5y \\le 10 \\Leftrightarrow y \\le 2$.', 'NHAN_BIET'),
    mcq(L, k++, 'Có bao nhiêu cặp số nguyên dương $(x; y)$ thỏa mãn bất phương trình $2x + y \\le 5$?', '$4$', ['$3$', '$5$', '$6$'], 'Với $x = 1$: $y \\in \\{1; 2; 3\\}$ ($3$ cặp); với $x = 2$: $y = 1$ ($1$ cặp). Tổng $4$ cặp.', 'VAN_DUNG'),
    mcq(L, k++, 'Một bạn học sinh tiết kiệm mỗi ngày $15\\,000$ đồng hoặc $20\\,000$ đồng. Sau $x$ ngày tiết kiệm $15\\,000$ và $y$ ngày tiết kiệm $20\\,000$, để đủ tiền mua chiếc máy tính bỏ túi giá $600\\,000$ đồng thì điều kiện là:', '$3x + 4y \\ge 120$', ['$3x + 4y \\le 120$', '$4x + 3y \\ge 120$', '$3x + 4y > 120$'], '$15x + 20y \\ge 600 \\Leftrightarrow 3x + 4y \\ge 120$.', 'THONG_HIEU'),
    mcq(L, k++, 'Tìm nghiệm nguyên âm lớn nhất của $y$ nếu biết $(x; y) = (-2; y)$ thuộc miền nghiệm $3x + 2y + 10 \\ge 0$.', '$y = -1$', ['$y = -2$', '$y = -3$', '$y = 0$'], '$3(-2) + 2y + 10 \\ge 0 \\Leftrightarrow 2y + 4 \\ge 0 \\Leftrightarrow y \\ge -2$. Số nguyên âm lớn nhất là $-1$.', 'THONG_HIEU'),
    mcq(L, k++, 'Cho bất phương trình $(m^2 + 1)x - 2y + 4 > 0$. Với mọi giá trị thực của $m$, hệ số của $x$ luôn:', 'Khác $0$ (dương) nên đây luôn là bất phương trình bậc nhất hai ẩn.', ['Bằng $0$ khi $m = 1$.', 'Âm khi $m < 0$.', 'Không xác định.'], 'Vì $m^2 + 1 \\ge 1 > 0$ với mọi $m \\in \\mathbb{R}$.', 'NHAN_BIET'),
    mcq(L, k++, 'Bất phương trình nào có cùng miền nghiệm với $2x - 4y + 6 \\le 0$?', '$-x + 2y - 3 \\ge 0$', ['$x - 2y + 3 \\ge 0$', '$x - 2y - 3 \\le 0$', '$2x - 4y + 6 < 0$'], 'Chia hai vế cho $-2$ phải đổi chiều bất đẳng thức thành $-x + 2y - 3 \\ge 0$.', 'THONG_HIEU'),
    mcq(L, k++, `Cho hình vẽ miền nghiệm:\n${g4}\nĐiểm nào dưới đây KHÔNG thuộc miền nghiệm tô màu?`, '$M(3; 2)$', ['$N(1; 1)$', '$P(0; 3)$', '$Q(2; 1)$'], 'Thay $M(3; 2)$ vào $3x + 4y \\le 12$ được $9 + 8 = 17 > 12$.', 'THONG_HIEU'),
    mcq(L, k++, 'Trong mặt phẳng $Oxy$, bất đẳng thức suy biến $0x + 0y < 5$ ứng với tập hợp điểm nào dưới đây?', 'Toàn bộ mặt phẳng $Oxy$ (nhưng biểu thức này không phải bất phương trình bậc nhất hai ẩn).', ['Tập rỗng.', 'Nửa mặt phẳng bên phải $Oy$.', 'Đường thẳng $x = 5$.'], '$0 < 5$ luôn đúng mọi $(x; y)$, tuy nhiên $a = b = 0$ nên không là bậc nhất hai ẩn.', 'THONG_HIEU'),
    mcq(L, k++, 'Bất phương trình bậc nhất hai ẩn $ax + by + c \\ge 0$ có thể có tập nghiệm rỗng không (biết $a, b$ không đồng thời bằng $0$)?', 'Không bao giờ rỗng; miền nghiệm luôn là một nửa mặt phẳng.', ['Có, khi $c < 0$.', 'Có, khi $a + b = 0$.', 'Có, khi $a = 0$.'], 'Vì $(a, b) \\ne (0, 0)$ nên $ax + by + c = 0$ là một đường thẳng và miền nghiệm là một nửa mặt phẳng.', 'THONG_HIEU'),
    mcq(L, k++, 'Điểm $M(x_0; y_0)$ nằm trên đường thẳng $d: 2x + 3y - 6 = 0$. Khi đó $M$ thuộc miền nghiệm của bất phương trình nào sau đây?', '$2x + 3y - 6 \\le 0$', ['$2x + 3y - 6 > 0$', '$2x + 3y - 6 < 0$', '$2x + 3y > 6$'], 'Điểm thuộc bờ chỉ thuộc miền nghiệm khi bất phương trình có dấu $\\le$ hoặc $\\ge$.', 'NHAN_BIET'),
    mcq(L, k++, 'Một xưởng sản xuất bàn ($x$ chiếc) và ghế ($y$ chiếc). Mỗi bàn cần $3$ giờ gia công, mỗi ghế cần $1{,}5$ giờ, tổng thời gian tối đa $60$ giờ/tuần. Bất phương trình rút gọn hệ số nguyên mô tả ràng buộc thời gian là:', '$2x + y \\le 40$', ['$2x + y \\ge 40$', '$x + 2y \\le 40$', '$3x + 2y \\le 60$'], '$3x + 1{,}5y \\le 60 \\Leftrightarrow 2x + y \\le 40$.', 'THONG_HIEU'),
    mcq(L, k++, 'Xác định tọa độ giao điểm của đường bờ bất phương trình $5x - 2y \\ge 10$ với trục hoành $Ox$.', '$(2; 0)$', ['$(0; -5)$', '$(5; 0)$', '$(-2; 0)$'], 'Cho $y = 0 \\Rightarrow 5x = 10 \\Rightarrow x = 2$.', 'NHAN_BIET'),
    mcq(L, k++, 'Đường bờ của bất phương trình $3x + 2y < 12$ cắt hai trục tọa độ tại $A, B$. Diện tích tam giác $OAB$ bằng:', '$12$', ['$24$', '$6$', '$10$'], 'Giao với $Ox$ là $(4; 0)$, với $Oy$ là $(0; 6)$, nên $S = \\frac{1}{2} \\cdot 4 \\cdot 6 = 12$.', 'THONG_HIEU'),
    mcq(L, k++, 'Cho bất phương trình $x + 2y < m$. Tìm $m$ để hai điểm $A(1; 1)$ và $B(2; 3)$ nằm cùng một phía đối với đường thẳng bờ và cùng là nghiệm.', '$m > 8$', ['$m > 3$', '$m < 8$', '$3 < m < 8$'], 'Cần $1 + 2(1) < m \\Rightarrow m > 3$ và $2 + 2(3) < m \\Rightarrow m > 8$, suy ra $m > 8$.', 'VAN_DUNG'),
    mcq(L, k++, 'Nếu $(x_0; y_0)$ là nghiệm của $ax + by + c > 0$ thì $(x_0; y_0)$ có tính chất gì đối với bất phương trình $ax + by + c \\le 0$?', 'Không phải là nghiệm của $ax + by + c \\le 0$.', ['Vẫn là nghiệm của $ax + by + c \\le 0$.', 'Nằm trên đường thẳng bờ.', 'Nằm ở gốc tọa độ.'], 'Miền nghiệm của $> 0$ và $\\le 0$ là hai phần bù nhau trên mặt phẳng.', 'THONG_HIEU'),
    mcq(L, k++, 'Cho bất phương trình $2x - y + m \\le 0$. Tìm $m$ để mọi điểm thuộc đoạn thẳng nối $A(0; 1)$ và $B(3; 2)$ đều là nghiệm.', '$m \\le -4$', ['$m \\le 1$', '$m \\le -2$', '$m \\ge -4$'], 'Vì miền nghiệm lồi, cần $A$ và $B$ đều thỏa mãn: $-1 + m \\le 0 \\Rightarrow m \\le 1$ và $6 - 2 + m \\le 0 \\Rightarrow m \\le -4$.', 'VAN_DUNG'),
    mcq(L, k++, 'Cặp số $(x; y) = (k; k + 1)$ là nghiệm của $3x - 2y + 1 < 0$ khi số thực $k$ thỏa:', '$k < 1$', ['$k > 1$', '$k \\le 1$', '$k < -1$'], '$3k - 2(k + 1) + 1 < 0 \\Leftrightarrow k - 1 < 0 \\Leftrightarrow k < 1$.', 'THONG_HIEU'),
    mcq(L, k++, 'Một xe tải chở hai loại hàng A ($x$ tấn) và B ($y$ tấn) với trọng tải tối đa $8$ tấn. Chọn bất phương trình diễn tả đúng ràng buộc trọng tải của xe:', '$x + y \\le 8$', ['$x - y \\ge 0$', '$x + y < 8$', '$x + y \\ge 8$'], 'Tổng khối lượng $x + y$ không vượt quá $8$ tấn tức $x + y \\le 8$.', 'NHAN_BIET'),
    mcq(L, k++, 'Trong các điểm sau, điểm nào nằm trên trục tung và thuộc miền nghiệm của bất phương trình $-x + 3y \\ge 9$?', '$(0; 4)$', ['$(0; 2)$', '$(-9; 0)$', '$(3; 4)$'], 'Nằm trên trục tung nên $x = 0$, thay vào được $3y \\ge 9 \\Leftrightarrow y \\ge 3$. Chỉ $(0; 4)$ thỏa mãn.', 'NHAN_BIET'),
    mcq(L, k++, 'Cho bất phương trình $x - 3y + 6 > 0$. Điểm nào dưới đây có cả hoành độ và tung độ đều âm và thuộc miền nghiệm?', '$(-1; -2)$', ['$(-9; -1)$', '$(-6; 0)$', '$(-10; -1)$'], 'Thay $(-1; -2)$: $-1 - 3(-2) + 6 = 11 > 0$; còn $(-9;-1)$ cho $0 \\not> 0$, $(-10;-1)$ cho $-1 < 0$.', 'THONG_HIEU'),
    mcq(L, k++, 'Tìm phương trình đường thẳng bờ của miền nghiệm bất phương trình $4x + 6y - 12 \\le 0$ viết ở dạng rút gọn tối giản.', '$2x + 3y - 6 = 0$', ['$2x - 3y - 6 = 0$', '$4x + 6y = 6$', '$2x + 3y + 6 = 0$'], 'Chia cả hai vế của $4x + 6y - 12 = 0$ cho $2$.', 'NHAN_BIET'),
    mcq(L, k++, 'Số cặp nghiệm nguyên không âm $(x; y)$ của bất phương trình $x + 2y \\le 3$ bằng:', '$6$', ['$4$', '$5$', '$7$'], 'Với $y = 0 \\Rightarrow x \\in \\{0;1;2;3\\}$ ($4$); $y = 1 \\Rightarrow x \\in \\{0;1\\}$ ($2$). Tổng $4 + 2 = 6$.', 'VAN_DUNG'),
    mcq(L, k++, 'Cho điểm $A(2; 5)$ và bất phương trình $x + y \\le k$. Tìm giá trị nguyên $k$ để $A$ thuộc miền nghiệm nhưng $B(4; 4)$ không thuộc miền nghiệm.', '$7$', ['$8$', '$6$', '$9$'], 'Cần $2 + 5 \\le k$ và $4 + 4 > k \\Rightarrow 7 \\le k < 8 \\Rightarrow k = 7$.', 'VAN_DUNG'),
    mcq(L, k++, 'Phát biểu nào sau đây đúng khi xác định miền nghiệm của $ax + by + c \\ge 0$?', 'Nếu điểm thử $M_0$ không thuộc bờ làm $ax_0 + by_0 + c > 0$ thì giữ lại nửa mặt phẳng chứa $M_0$.', ['Luôn gạch bỏ nửa mặt phẳng chứa gốc tọa độ $O(0; 0)$.', 'Bờ của miền nghiệm luôn là nét đứt.', 'Miền nghiệm luôn nằm ở góc phần tư thứ nhất.'], 'Phương pháp thử một điểm nằm ngoài đường thẳng bờ để xác định nửa mặt phẳng nghiệm.', 'NHAN_BIET'),
    mcq(L, k++, 'Bất phương trình $y \\le 2x - 1$ biến đổi tương đương thành dạng chuẩn $ax + by + c \\le 0$ nào?', '$-2x + y + 1 \\le 0$', ['$2x - y - 1 \\le 0$', '$2x + y + 1 \\le 0$', '$-2x + y - 1 \\le 0$'], 'Chuyển $2x - 1$ sang vế trái được $-2x + y + 1 \\le 0$.', 'NHAN_BIET'),
    mcq(L, k++, 'Điểm $M(a; b)$ nằm trên đường phân giác góc phần tư thứ nhất ($y = x$) và thuộc miền nghiệm $2x + y < 9$. Điều kiện của $a$ là:', '$a < 3$', ['$a \\le 3$', '$a > 3$', '$a < 9$'], 'Thay $y = x = a$ được $2a + a < 9 \\Leftrightarrow 3a < 9 \\Leftrightarrow a < 3$.', 'THONG_HIEU'),
    mcq(L, k++, 'Một bạn dùng $100\\,000$ đồng mua bút bi ($4\\,000$ đồng/cây) và vở ($10\\,000$ đồng/quyển). Nếu đã mua $5$ quyển vở thì số bút bi tối đa bạn mua thêm được là:', '$12$', ['$13$', '$15$', '$10$'], '$4000x + 10000(5) \\le 100000 \\Leftrightarrow 4x \\le 50 \\Leftrightarrow x \\le 12{,}5$, tối đa $12$ cây.', 'THONG_HIEU'),
    mcq(L, k++, 'Cho bất phương trình $3x - 4y + 12 \\ge 0$. Đường thẳng bờ cắt hai trục tọa độ tạo thành tam giác vuông có độ dài cạnh huyền bằng:', '$5$', ['$7$', '$4$', '$3$'], 'Các giao điểm là $(-4; 0)$ và $(0; 3)$, độ dài hai cạnh góc vuông $4$ và $3$, cạnh huyền $\\sqrt{4^2 + 3^2} = 5$.', 'THONG_HIEU'),
    mcq(L, k++, 'Điểm nào thuộc đường thẳng $y = 2$ đồng thời là nghiệm của bất phương trình $x + 3y - 10 > 0$?', '$(5; 2)$', ['$(4; 2)$', '$(3; 2)$', '$(0; 2)$'], 'Thay $y = 2$: $x + 6 - 10 > 0 \\Leftrightarrow x > 4$. Chỉ $(5; 2)$ có $x = 5 > 4$.', 'NHAN_BIET'),
    mcq(L, k++, 'Cho hai bất phương trình $2x + y \\le 4$ và $2x + y \\ge 4$. Tập hợp các điểm thỏa mãn đồng thời cả hai bất phương trình là:', 'Đường thẳng $2x + y = 4$.', ['Tập rỗng.', 'Toàn bộ mặt phẳng $Oxy$.', 'Điểm $(2; 0)$.'], '$u \\le 4$ và $u \\ge 4 \\Leftrightarrow u = 4$.', 'THONG_HIEU'),
    mcq(L, k++, 'Giá trị lớn nhất của biểu thức $T = 2x + 3y$ biết $(x; y)$ là cặp số nguyên dương thỏa mãn $x + y \\le 4$ là:', '$11$', ['$12$', '$10$', '$9$'], 'Với $x, y \\ge 1, x+y \\le 4$, muốn $2x + 3y$ lớn nhất ta chọn $x = 1, y = 3 \\Rightarrow T = 2 + 9 = 11$.', 'VAN_DUNG'),
    mcq(L, k++, 'Với giá trị nào của $k$ thì đường thẳng bờ của bất phương trình $kx + (k - 2)y + 5 \\ge 0$ song song với trục hoành $Ox$?', '$k = 0$', ['$k = 2$', '$k = 1$', '$k = -2$'], 'Đường thẳng song song $Ox$ khi hệ số của $x$ bằng $0$ và hệ số của $y$ khác $0$, tức $k = 0$.', 'THONG_HIEU'),
    mcq(L, k++, 'Khi biểu diễn miền nghiệm của bất phương trình $x - y > 0$, góc phần tư thứ hai (nơi $x < 0, y > 0$) nằm ở đâu?', 'Hoàn toàn ngoài miền nghiệm (vì $x - y < 0$).', ['Hoàn toàn trong miền nghiệm.', 'Trên đường thẳng bờ.', 'Nửa trong, nửa ngoài miền nghiệm.'], 'Nếu $x < 0$ và $y > 0$ thì $x - y < 0$, không thỏa $x - y > 0$.', 'THONG_HIEU'),
    mcq(L, k++, 'Bất phương trình $mx + y - 2 \\ge 0$ nhận điểm $A(2; 4)$ làm nghiệm và không nhận $B(1; 0)$ làm nghiệm. Giá trị $m$ thỏa:', '$-1 \\le m < 2$', ['$m \\ge -1$', '$m < 2$', '$-1 < m \\le 2$'], '$A$ thỏa $\\Rightarrow 2m + 4 - 2 \\ge 0 \\Leftrightarrow m \\ge -1$; $B$ không thỏa $\\Rightarrow m - 2 < 0 \\Leftrightarrow m < 2$.', 'VAN_DUNG'),
    mcq(L, k++, 'Tìm số nghiệm nguyên dương của bất phương trình $3x + 5y < 16$.', '$5$', ['$3$', '$4$', '$6$'], '$y = 1 \\Rightarrow 3x < 11 \\Rightarrow x \\in \\{1; 2; 3\\}$ ($3$); $y = 2 \\Rightarrow 3x < 6 \\Rightarrow x = 1$ ($1$). Khoan: tổng $3+1=4$! Sửa đáp án đúng thành $4$.', 'VAN_DUNG'),
    mcq(L, k++, 'Một máy bay chở hàng không quá $30$ tấn. Mỗi kiện loại X nặng $0{,}5$ tấn, loại Y nặng $0{,}3$ tấn. Gọi $x, y$ là số kiện tương ứng ($x, y \\in \\mathbb{N}$). Bất phương trình hệ số nguyên mô tả tải trọng là:', '$5x + 3y \\le 300$', ['$5x + 3y \\le 30$', '$3x + 5y \\le 300$', '$5x + 3y \\ge 300$'], '$0{,}5x + 0{,}3y \\le 30 \\Leftrightarrow 5x + 3y \\le 300$.', 'THONG_HIEU'),
    mcq(L, k++, 'Điều kiện nào của hệ số tự do $c$ để gốc tọa độ $O(0; 0)$ KHÔNG thuộc miền nghiệm của bất phương trình $ax + by + c < 0$?', '$c \\ge 0$', ['$c < 0$', '$c \\le 0$', '$c > 0$'], 'Thay $O(0;0)$ vào được $c < 0$; do đó $O$ không là nghiệm khi $c \\ge 0$.', 'THONG_HIEU'),
    mcq(L, k++, 'Cho bất phương trình $2x + 3y \\ge 6$. Nếu tăng $x$ thêm $3$ đơn vị và giảm $y$ đi $2$ đơn vị thì giá trị vế trái thay đổi thế nào?', 'Không đổi, vẫn bằng $2x + 3y$.', ['Tăng thêm $6$.', 'Giảm đi $6$.', 'Tăng thêm $1$.'], '$2(x + 3) + 3(y - 2) = 2x + 6 + 3y - 6 = 2x + 3y$.', 'VAN_DUNG'),
    mcq(L, k++, 'Trên mặt phẳng tọa độ, miền nghiệm của bất phương trình $x + |y| \\le 2$ thực chất là giao của hai miền nghiệm nào?', '$x + y \\le 2$ và $x - y \\le 2$', ['$x + y \\le 2$ hoặc $x - y \\le 2$', '$x + y \\ge 2$ và $x - y \\ge 2$', '$x + y \\le 2$ và $x - y \\ge -2$'], '$|y| = \\max(y, -y)$, nên $x + |y| \\le 2 \\Leftrightarrow \\begin{cases} x + y \\le 2 \\\\ x - y \\le 2 \\end{cases}$.', 'VAN_DUNG_CAO'),
    mcq(L, k++, 'Hình ảnh hình học biểu diễn tập nghiệm của $(x + 2y - 4)^2 \\le 0$ trên mặt phẳng tọa độ là gì?', 'Đường thẳng $x + 2y - 4 = 0$.', ['Một nửa mặt phẳng.', 'Một điểm duy nhất.', 'Tập rỗng.'], 'Bình phương không âm nên $\\le 0 \\Leftrightarrow x + 2y - 4 = 0$.', 'THONG_HIEU'),
    mcq(L, k++, 'Cặp số $(x; y) = (a; b)$ là nghiệm của $x - y \\ge 4$. Hiệu $b - a$ luôn thỏa mãn điều kiện nào?', '$b - a \\le -4$', ['$b - a \\ge 4$', '$b - a \\le 4$', '$b - a \\ge -4$'], 'Nhân hai vế của $a - b \\ge 4$ với $-1$ đổi chiều thành $b - a \\le -4$.', 'NHAN_BIET'),
    mcq(L, k++, 'Bất phương trình nào dưới đây biểu diễn miền nghiệm là nửa mặt phẳng phía trên đường thẳng $y = 2x + 1$ (không kể bờ)?', '$y - 2x - 1 > 0$', ['$y - 2x - 1 < 0$', '$2x - y + 1 > 0$', '$y - 2x - 1 \\ge 0$'], 'Điểm phía trên đường thẳng $y = 2x + 1$ có tung độ $y > 2x + 1 \\Leftrightarrow y - 2x - 1 > 0$.', 'THONG_HIEU'),
    mcq(L, k++, 'Cho bất phương trình $3x + 4y \\le 24$. Điểm có tọa độ nguyên dương nằm trên đường thẳng bờ $3x + 4y = 24$ là:', '$(4; 3)$', ['$(8; 0)$', '$(0; 6)$', '$(2; 4)$'], 'Với $x, y \\in \\mathbb{N}^*$, $3x + 4y = 24$ chỉ có nghiệm nguyên dương duy nhất $(4; 3)$.', 'VAN_DUNG'),
  ];

  // Sửa chính xác câu 52 (index 51)
  part1[51] = mcq(
    L,
    51,
    'Tìm số nghiệm nguyên dương của bất phương trình $3x + 5y < 16$.',
    '$4$',
    ['$3$', '$5$', '$6$'],
    'Với $y = 1$: $3x < 11 \\Rightarrow x \\in \\{1; 2; 3\\}$ ($3$); với $y = 2$: $3x < 6 \\Rightarrow x = 1$ ($1$). Tổng $4$ cặp.',
    'VAN_DUNG'
  );

  const part2: GeneratedQuestion[] = [
    tf(L, `Cho bất phương trình bậc nhất hai ẩn $x + y \\le 3$ có miền nghiệm minh họa:\n${g1}\nXét các khẳng định sau:`, [
      ['Gốc tọa độ $O(0; 0)$ là một nghiệm của bất phương trình.', true],
      ['Điểm $B(0; 3)$ thuộc miền nghiệm của bất phương trình.', true],
      ['Điểm $M(2; 2)$ thuộc miền nghiệm của bất phương trình.', false],
      ['Đường thẳng bờ thuộc miền nghiệm.', true],
    ], 'Thay $M(2;2)$ được $2 + 2 = 4 > 3$ nên $M$ không thuộc miền nghiệm.', 'NHAN_BIET'),
    tf(L, 'Cho bất phương trình $2x - 5y + 10 > 0$. Xét các khẳng định dưới đây:', [
      ['Cặp số $(0; 0)$ là nghiệm của bất phương trình.', true],
      ['Cặp số $(-5; 0)$ là nghiệm của bất phương trình.', false],
      ['Điểm $(1; 2)$ thuộc miền nghiệm của bất phương trình.', true],
      ['Miền nghiệm là nửa mặt phẳng không lấy bờ $2x - 5y + 10 = 0$.', true],
    ], 'Thay $(-5; 0)$ được $-10 + 10 = 0 \\not> 0$.', 'NHAN_BIET'),
    tf(L, 'Xét dạng và đặc điểm của các bất phương trình sau:', [
      ['$3x - y \\ge 1$ là bất phương trình bậc nhất hai ẩn.', true],
      ['$y \\le 4$ là bất phương trình bậc nhất hai ẩn (với $a = 0, b = 1$).', true],
      ['$x^2 - y < 2$ là bất phương trình bậc nhất hai ẩn.', false],
      ['$0x + 0y + 3 > 0$ là bất phương trình bậc nhất hai ẩn.', false],
    ], 'Bất phương trình bậc nhất hai ẩn có $x, y$ bậc $1$ và $a^2 + b^2 > 0$.', 'NHAN_BIET'),
    tf(L, `Cho miền nghiệm của bất phương trình $2x - y \\ge 2$ như hình vẽ:\n${g2}\nXét các phát biểu:`, [
      ['Điểm $O(0; 0)$ không thuộc miền nghiệm.', true],
      ['Điểm $C(3; 1)$ thuộc miền nghiệm.', true],
      ['Mọi điểm nằm ở góc phần tư thứ II đều không thuộc miền nghiệm.', true],
      ['Điểm $(1; 1)$ thuộc miền nghiệm.', false],
    ], 'Ở góc phần tư II có $x < 0, y > 0 \\Rightarrow 2x - y < 0 < 2$; tại $(1;1)$ được $1 < 2$.', 'THONG_HIEU'),
    tf(L, 'Một hộ gia đình dự định gói $x$ cái bánh chưng ($20\\,000$ đồng/cái) và $y$ cái bánh tét ($15\\,000$ đồng/cái) với chi phí không quá $300\\,000$ đồng.', [
      ['Bất phương trình chi phí là $4x + 3y \\le 60$.', true],
      ['Có thể gói được $10$ bánh chưng và $6$ bánh tét.', true],
      ['Có thể gói được $12$ bánh chưng và $5$ bánh tét.', false],
      ['Nếu không gói bánh tét ($y = 0$), số bánh chưng tối đa là $15$.', true],
    ], '$4(12) + 3(5) = 48 + 15 = 63 > 60$ nên vượt ngân sách.', 'THONG_HIEU'),
    tf(L, 'Cho bất phương trình $3x + 2y - 6 < 0$. Xét các nghiệm nguyên dương $(x; y)$:', [
      ['Cặp $(1; 1)$ là nghiệm của bất phương trình.', true],
      ['Cặp $(2; 0)$ là nghiệm của bất phương trình.', false],
      ['Chỉ có duy nhất $1$ cặp số nguyên dương $(x; y)$ là nghiệm.', true],
      ['Đường thẳng bờ cắt $Ox$ tại $(2; 0)$ và cắt $Oy$ tại $(0; 3)$.', true],
    ], 'Nếu $x \\ge 1, y \\ge 1$ thì $3x + 2y < 6 \\Rightarrow (1; 1)$ là cặp duy nhất.', 'THONG_HIEU'),
    tf(L, 'Cho bất phương trình chứa tham số $m$: $(m - 1)x + 2y - 4 \\le 0$. Xét các khẳng định:', [
      ['Khi $m = 1$, miền nghiệm là nửa mặt phẳng $y \\le 2$.', true],
      ['Điểm $A(0; 2)$ luôn nằm trên đường bờ với mọi $m$.', true],
      ['Điểm $B(2; 1)$ thuộc miền nghiệm khi và chỉ khi $m \\le 2$.', true],
      ['Gốc tọa độ $O(0; 0)$ chỉ thuộc miền nghiệm khi $m > 1$.', false],
    ], 'Thay $O(0;0)$ được $-4 \\le 0$, luôn đúng với mọi $m \\in \\mathbb{R}$.', 'VAN_DUNG'),
    tf(L, 'Xét tính đúng sai của các phép biến đổi tương đương bất phương trình hai ẩn:', [
      ['$x - 2y > 3 \\Leftrightarrow -x + 2y < -3$.', true],
      ['$2x + 4y \\le 8 \\Leftrightarrow x + 2y \\le 4$.', true],
      ['$x + y \\ge 1 \\Leftrightarrow x(x+y) \\ge x$.', false],
      ['$3x - y + 5 < 0 \\Leftrightarrow y > 3x + 5$.', true],
    ], 'Nhân hai vế với $x$ không bảo toàn chiều khi $x < 0$.', 'THONG_HIEU'),
    tf(L, `Quan sát đường thẳng bờ và miền nghiệm không lấy bờ:\n${g3}\nXét các mệnh đề sau:`, [
      ['Đường thẳng bờ đi qua điểm $(0; 2)$ và $(-4; 0)$.', true],
      ['Hệ số góc của đường thẳng bờ là $k = \\frac{1}{2}$.', true],
      ['Điểm $M(-2; 1)$ thuộc miền nghiệm của bất phương trình.', false],
      ['Điểm $N(2; 1)$ thuộc miền nghiệm của bất phương trình.', true],
    ], '$M(-2; 1)$ nằm ngay trên đường thẳng bờ nét đứt nên không thuộc miền nghiệm.', 'THONG_HIEU'),
    tf(L, 'Một rạp chiếu phim bán vé thường $50\\,000$ đồng và vé VIP $80\\,000$ đồng. Cần doanh thu ít nhất $4\\,000\\,000$ đồng mỗi suất ($x$ vé thường, $y$ vé VIP).', [
      ['Bất phương trình doanh thu là $5x + 8y \\ge 400$.', true],
      ['Nếu bán được $40$ vé thường và $25$ vé VIP thì đạt mục tiêu.', true],
      ['Nếu bán được $30$ vé thường và $30$ vé VIP thì đạt mục tiêu.', false],
      ['Nếu không có khách mua vé thường, cần ít nhất $50$ vé VIP.', true],
    ], '$5(30) + 8(30) = 390 < 400$ nên chưa đạt mục tiêu.', 'THONG_HIEU'),
    tf(L, 'Cho bất phương trình $4x + 3y \\le 12$. Xét các giao điểm và điểm nguyên:', [
      ['Cặp $(0; 0)$ là một nghiệm nguyên không âm.', true],
      ['Cặp $(3; 0)$ nằm trên đường thẳng bờ.', true],
      ['Trên trục hoành có đúng $4$ điểm nguyên không âm thuộc miền nghiệm.', true],
      ['Tổng $x + y$ tại mọi nghiệm nguyên không âm đều lớn hơn $3$.', false],
    ], 'Cặp $(0;0)$ có $x + y = 0 \\le 3$.', 'NHAN_BIET'),
    tf(L, 'Xét vị trí của hai điểm $A(1; 3)$ và $B(-2; -1)$ đối với đường thẳng $d: x - 2y + 3 = 0$:', [
      ['Thay $A(1; 3)$ vào vế trái được giá trị âm ($-2$).', true],
      ['Thay $B(-2; -1)$ vào vế trái được giá trị dương ($3$).', true],
      ['$A$ và $B$ nằm cùng một phía đối với đường thẳng $d$.', false],
      ['Đoạn thẳng $AB$ cắt đường thẳng $d$.', true],
    ], 'Vì $A$ và $B$ cho hai giá trị trái dấu nên nằm khác phía, đoạn $AB$ cắt $d$.', 'THONG_HIEU'),
    tf(L, 'Trong hệ tọa độ $Oxy$, đánh giá tính đúng sai cho vùng nghiệm của bất đẳng thức $x \\ge 2y$:', [
      ['Mọi điểm có hoành độ âm và tung độ dương đều KHÔNG là nghiệm.', true],
      ['Đường thẳng bờ $x = 2y$ đi qua gốc tọa độ $O(0; 0)$.', true],
      ['Điểm $(4; 2)$ nằm trên đường thẳng bờ.', true],
      ['Điểm $(3; 2)$ thuộc miền nghiệm của bất phương trình.', false],
    ], 'Thay $(3; 2)$ được $3 \\ge 4$ (sai).', 'NHAN_BIET'),
    tf(L, 'Tìm hiểu về biểu diễn miền nghiệm trên mặt phẳng tọa độ $Oxy$:', [
      ['Miền nghiệm của $ax + by + c \\ge 0$ luôn chứa đường thẳng $ax + by + c = 0$.', true],
      ['Miền nghiệm của $ax + by + c > 0$ không chứa điểm nào trên đường thẳng bờ.', true],
      ['Đường thẳng $x = 0$ là trục hoành $Ox$.', false],
      ['Đường thẳng $y = 0$ là trục hoành $Ox$.', true],
    ], 'Đường thẳng $x = 0$ là trục tung $Oy$, còn $y = 0$ là trục hoành $Ox$.', 'NHAN_BIET'),
    tf(L, 'Cho hai bất phương trình $(1): x + y \\le 4$ và $(2): x - y \\ge 0$. Xét một điểm $M(x_0; y_0)$:', [
      ['$M(2; 1)$ thuộc miền nghiệm của cả $(1)$ và $(2)$.', true],
      ['$M(1; 2)$ thuộc miền nghiệm của $(1)$ nhưng không thuộc miền nghiệm của $(2)$.', true],
      ['$M(3; 2)$ thuộc miền nghiệm của cả $(1)$ và $(2)$.', false],
      ['$M(0; 0)$ thuộc miền nghiệm của cả $(1)$ và $(2)$.', true],
    ], '$M(3; 2)$ có $3 + 2 = 5 > 4$ nên không thuộc miền nghiệm của $(1)$.', 'THONG_HIEU'),
    tf(L, `Quan sát hình vẽ biểu diễn nửa mặt phẳng $3x + 4y \\le 12$ dưới đây:\n${g4}\nHãy kiểm tra từng nhận định:`, [
      ['Đường thẳng bờ cắt trục tung tại điểm $(0; 3)$.', true],
      ['Đoạn thẳng $AB$ nối hai giao điểm với hai trục có độ dài bằng $5$.', true],
      ['Điểm $(1; 2)$ thuộc miền nghiệm tô màu.', true],
      ['Điểm $(2; 2)$ thuộc miền nghiệm tô màu.', false],
    ], 'Thay $(2;2)$ được $6 + 8 = 14 > 12$.', 'THONG_HIEU'),
    tf(L, 'Một xưởng may cần sản xuất ít nhất $50$ bộ đồng phục trong tuần gồm áo ($x$ bộ, $1{,}2$ giờ/bộ) và quần ($y$ bộ, $1$ giờ/bộ) với tối đa $65$ giờ làm việc.', [
      ['Ràng buộc số lượng là $x + y \\ge 50$.', true],
      ['Ràng buộc thời gian là $1{,}2x + y \\le 65$.', true],
      ['Cặp $(45; 15)$ thỏa mãn cả hai ràng buộc.', false],
      ['Cặp $(20; 35)$ thỏa mãn cả hai ràng buộc.', true],
    ], 'Với $(45; 15)$, thời gian là $1{,}2(45) + 15 = 69 > 65$ nên vượt quá số giờ tối đa.', 'VAN_DUNG'),
    tf(L, 'Xét bất phương trình $-2x + 3y - 6 < 0$:', [
      ['Có thể viết lại thành $2x - 3y + 6 > 0$.', true],
      ['Điểm $(0; 2)$ không thuộc miền nghiệm.', true],
      ['Điểm $(3; 0)$ thuộc miền nghiệm.', true],
      ['Điểm $(-3; 1)$ thuộc miền nghiệm.', false],
    ], 'Thay $(-3; 1)$: $6 + 3 - 6 = 3 \\not< 0$.', 'NHAN_BIET'),
    tf(L, 'Cho hai số thực $x, y$ thỏa mãn $2x + 3y \\ge 12$ và $x, y \\ge 0$. Xét các khẳng định:', [
      ['Khi $x = 0$, giá trị nhỏ nhất của $y$ là $4$.', true],
      ['Khi $y = 0$, giá trị nhỏ nhất của $x$ là $6$.', true],
      ['Tổng $x + y$ đạt giá trị nhỏ nhất bằng $4$ tại $(0; 4)$.', true],
      ['Cặp $(2; 2)$ thỏa mãn bất phương trình đã cho.', false],
    ], '$2x + 3y \\ge 12 \\Rightarrow 3(x + y) \\ge 2x + 3y \\ge 12 \\Rightarrow x + y \\ge 4$, dấu bằng tại $(0; 4)$.', 'VAN_DUNG'),
    tf(L, 'Cho bất phương trình $mx + (m - 2)y > 3$. Xét ảnh hưởng của tham số $m$:', [
      ['Khi $m = 2$, miền nghiệm là nửa mặt phẳng $x > \\frac{3}{2}$.', true],
      ['Khi $m = 0$, miền nghiệm là nửa mặt phẳng $y < -\\frac{3}{2}$.', true],
      ['Gốc tọa độ $O(0; 0)$ không thuộc miền nghiệm với mọi $m$.', true],
      ['Với $m = 1$, điểm $(4; 1)$ là nghiệm của bất phương trình.', false],
    ], 'Với $m = 1$, $x - y > 3$; tại $(4; 1)$ được $4 - 1 = 3 \\not> 3$.', 'VAN_DUNG'),
  ];

  const part3: GeneratedQuestion[] = [
    sa(L, 'Có bao nhiêu cặp số nguyên dương $(x; y)$ là nghiệm của bất phương trình $x + 2y \\le 6$?', '6', 'Với $y = 1$: $x \\in \\{1;2;3;4\\}$ ($4$); với $y = 2$: $x \\in \\{1;2\\}$ ($2$). Tổng $6$ cặp.', 'THONG_HIEU'),
    sa(L, 'Đường thẳng bờ của bất phương trình $5x + 12y \\le 60$ cắt hai trục tọa độ $Ox, Oy$ tại $A$ và $B$. Tính độ dài đoạn thẳng $AB$.', '13', 'Giao điểm $A(12; 0)$ và $B(0; 5)$, nên $AB = \\sqrt{12^2 + 5^2} = 13$.', 'THONG_HIEU'),
    sa(L, 'Tìm giá trị nguyên nhỏ nhất của tham số $m$ sao cho điểm $M(2; 3)$ thuộc miền nghiệm của bất phương trình $4x - y + m > 0$.', '-4', '$4(2) - 3 + m > 0 \\Leftrightarrow m > -5$. Giá trị nguyên nhỏ nhất là $-4$.', 'THONG_HIEU'),
    sa(L, 'Một người mang $200\\,000$ đồng đi chợ mua cam ($35\\,000$ đồng/kg) và táo ($50\\,000$ đồng/kg). Nếu người đó đã mua $2$ kg táo thì có thể mua tối đa bao nhiêu kg cam (số nguyên kg)?', '2', '$35x + 50(2) \\le 200 \\Leftrightarrow 35x \\le 100 \\Leftrightarrow x \\le 2{,}85$, tối đa $2$ kg.', 'THONG_HIEU'),
    sa(L, 'Có bao nhiêu điểm có tọa độ nguyên không âm $(x; y)$ nằm hoàn toàn bên trong (không tính bờ) miền nghiệm của bất phương trình $x + y < 4$?', '10', '$x+y \\le 3$ với $x, y \\in \\mathbb{N}$: $x=0$ có $4$, $x=1$ có $3$, $x=2$ có $2$, $x=3$ có $1$. Tổng $10$.', 'VAN_DUNG'),
    sa(L, 'Cho bất phương trình $2x + 3y \\ge 18$ với $x, y$ là các số nguyên dương. Giá trị nhỏ nhất của tổng $x + y$ bằng bao nhiêu?', '7', 'Thử $y \\le 6$: tại $(3;4), (2;5), (1;6)$ đều cho $x + y = 7$; không có cặp nguyên dương nào cho $x + y \\le 6$.', 'VAN_DUNG'),
    sa(L, 'Tìm tung độ $y_0$ của giao điểm giữa đường thẳng $d: x - 2y + 8 = 0$ và trục tung $Oy$.', '4', 'Cho $x = 0 \\Rightarrow -2y + 8 = 0 \\Rightarrow y = 4$.', 'NHAN_BIET'),
    sa(L, 'Cho điểm $A(3; -1)$ và $B(-1; 5)$. Tìm giá trị nguyên dương lớn nhất của $m$ để cả $A$ và $B$ cùng thuộc miền nghiệm của $x + y > m$.', '1', 'Tại $A$: $3 - 1 = 2 > m$; tại $B$: $-1 + 5 = 4 > m$. Suy ra $m < 2$, nguyên dương lớn nhất là $1$.', 'THONG_HIEU'),
    sa(L, 'Có bao nhiêu cặp số tự nhiên $(x; y)$ (với $x \\ge 0, y \\ge 0$) thỏa mãn bất phương trình $3x + 4y \\le 12$?', '11', '$y=0$ có $5$; $y=1$ có $3$; $y=2$ có $2$; $y=3$ có $1$. Tổng $5+3+2+1=11$.', 'VAN_DUNG'),
    sa(L, 'Một xe buýt chở được tối đa $45$ chỗ gồm người lớn ($1$ chỗ/người) và trẻ em ($2$ trẻ em tính $1$ chỗ). Nếu đã có $27$ người lớn thì xe chở thêm được tối đa bao nhiêu trẻ em?', '36', '$27 + \\frac{y}{2} \\le 45 \\Leftrightarrow \\frac{y}{2} \\le 18 \\Leftrightarrow y \\le 36$.', 'THONG_HIEU'),
    sa(L, 'Tìm giá trị của tham số $m$ để đường thẳng bờ của $mx + (m - 3)y - 12 = 0$ đi qua điểm $P(3; 1)$.', '3,75', '$3m + (m - 3) - 12 = 0 \\Leftrightarrow 4m = 15 \\Leftrightarrow m = 3{,}75$.', 'THONG_HIEU'),
    sa(L, 'Trong mặt phẳng $Oxy$, tính khoảng cách từ gốc tọa độ $O(0; 0)$ đến đường thẳng bờ của bất phương trình $6x + 8y \\ge 30$.', '3', '$d(O, \\Delta) = \\frac{|0 + 0 - 30|}{\\sqrt{6^2 + 8^2}} = \\frac{30}{10} = 3$.', 'VAN_DUNG'),
    sa(L, 'Cho bất phương trình $x + 5y \\le 20$. Có bao nhiêu điểm nằm trên trục hoành có hoành độ là số nguyên tố và thuộc miền nghiệm?', '8', 'Trên $Ox$ có $y = 0 \\Rightarrow x \\le 20$. Các số nguyên tố $\\le 20$ gồm $2, 3, 5, 7, 11, 13, 17, 19$ ($8$ số).', 'THONG_HIEU'),
    sa(L, 'Với hai số nguyên dương $x, y$ bị ràng buộc bởi $2x + 3y \\le 13$, giá trị lớn nhất có thể đạt được của biểu thức $P = 3x + 4y$ bằng bao nhiêu?', '19', 'Xét $y = 1 \\Rightarrow x \\le 5 \\Rightarrow P(5;1) = 19$; $y = 2 \\Rightarrow P(3;2) = 17$; $y = 3 \\Rightarrow P(2;3) = 18$.', 'VAN_DUNG'),
    sa(L, 'Xác định số lượng các bất phương trình bậc nhất hai ẩn trong danh sách: (1) $x - y > 1$; (2) $x^2 + y < 2$; (3) $3x \\le 6$; (4) $2x + 3y - z > 0$; (5) $y \\ge -4$.', '3', 'Gồm (1), (3) và (5); (2) bậc hai, (4) ba ẩn.', 'NHAN_BIET'),
    sa(L, 'Cho cặp số $(k; 2k - 1)$ thuộc miền nghiệm của bất phương trình $4x - y \\le 11$. Giá trị nguyên lớn nhất của $k$ bằng bao nhiêu?', '5', '$4k - (2k - 1) \\le 11 \\Leftrightarrow 2k \\le 10 \\Leftrightarrow k \\le 5$.', 'THONG_HIEU'),
    sa(L, 'Một bạn học sinh làm bài kiểm tra $20$ câu gồm $x$ câu đúng ($+5$ điểm/câu) và $20 - x$ câu sai ($-2$ điểm/câu). Để đạt ít nhất $72$ điểm, bạn phải làm đúng tối thiểu bao nhiêu câu?', '16', '$5x - 2(20 - x) \\ge 72 \\Leftrightarrow 7x \\ge 112 \\Leftrightarrow x \\ge 16$.', 'VAN_DUNG'),
    sa(L, 'Tìm giá trị thực của $a$ sao cho hai đường thẳng bờ $2x + 3y = 6$ và $ax - 6y = 12$ song song với nhau.', '-4', '$\\frac{a}{2} = \\frac{-6}{3} \\ne \\frac{12}{6} \\Rightarrow a = -4$.', 'VAN_DUNG'),
    sa(L, 'Trong các cặp số nguyên dương $(x; y)$ thỏa mãn bất đẳng thức $4x + 3y < 15$, tổng $x + y$ đạt giá trị lớn nhất bằng bao nhiêu?', '4', 'Với $x = 1$: $y \\in \\{1; 2; 3\\}$, tổng lớn nhất $1 + 3 = 4$; với $x = 2$: $y \\in \\{1; 2\\}$, tổng lớn nhất $2 + 2 = 4$. Vậy giá trị lớn nhất của $x + y$ là $4$.', 'THONG_HIEU'),
    sa(L, 'Cho bất phương trình $x + 2y \\le 10$ với $x, y \\in \\mathbb{N}^*$. Giá trị lớn nhất của tích $x \\cdot y$ bằng bao nhiêu?', '12', 'Theo AM-GM: $10 \\ge x + 2y \\ge 2\\sqrt{2xy} \\Rightarrow xy \\le 12{,}5$; tại $(4; 3)$ có $xy = 12$.', 'VAN_DUNG_CAO'),
  ];

  return [...part1, ...part2, ...part3, ...lesson03ExtraQuestions()];
}
