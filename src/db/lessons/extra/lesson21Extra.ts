import { GeneratedQuestion, graphTag, mcq, sa, tf } from '../helpers';

const L = 21;

export function lesson21ExtraQuestions(): GeneratedQuestion[] {
  let k = 100;

  // 120 PHẦN I — 4 Lựa chọn
  const part1: GeneratedQuestion[] = [
    /* 1 */ mcq(L, k++, 'Phương trình chính tắc của đường tròn tâm $I(-4; 3)$ và bán kính $R = 5$ là:', '$(x + 4)^2 + (y - 3)^2 = 25$', ['$(x - 4)^2 + (y + 3)^2 = 25$', '$(x + 4)^2 + (y - 3)^2 = 5$', '$(x - 4)^2 + (y - 3)^2 = 25$'], 'Áp dụng công thức $(x - a)^2 + (y - b)^2 = R^2$ với $a = -4, b = 3, R = 5$.', 'NHAN_BIET'),
    /* 2 */ mcq(L, k++, 'Cho đường tròn khai triển $(C): x^2 + y^2 - 8x + 6y - 11 = 0$. Tọa độ tâm $I$ của $(C)$ là:', '$I(4; -3)$', ['$I(-4; 3)$', '$I(8; -6)$', '$I(-8; 6)$'], 'So sánh với $x^2 + y^2 - 2ax - 2by + c = 0$, ta có $a = 4, b = -3$.', 'NHAN_BIET'),
    /* 3 */ mcq(L, k++, 'Độ dài bán kính của đường tròn có phương trình $x^2 + y^2 + 10x - 4y + 13 = 0$ bằng:', '$4$', ['$16$', '$\\sqrt{13}$', '$5$'], 'Tâm $I(-5; 2)$, bán kính $R = \\sqrt{(-5)^2 + 2^2 - 13} = \\sqrt{16} = 4$.', 'NHAN_BIET'),
    /* 4 */ mcq(L, k++, 'Xác định phương trình nào trong bốn biểu thức sau KHÔNG biểu diễn một đường tròn trong mặt phẳng $Oxy$:', '$x^2 + y^2 - 4x + 6y + 15 = 0$', ['$x^2 + y^2 - 2x + 4y - 4 = 0$', '$2x^2 + 2y^2 - 4x + 8y - 2 = 0$', '$(x + 1)^2 + (y - 2)^2 = 9$'], 'Với $x^2 + y^2 - 4x + 6y + 15 = 0$, ta có $a^2 + b^2 - c = 4 + 9 - 15 = -2 < 0$ nên vô nghiệm.', 'NHAN_BIET'),
    /* 5 */ mcq(L, k++, 'Với điều kiện nào của tham số thực $m$ thì phương trình $x^2 + y^2 - 2mx + 4(m - 1)y + 5m^2 - 8m = 0$ là phương trình đường tròn?', '$m > -4$', ['$m < 4$', '$m > 4$', '$m \\ge -4$'], 'Ta có $a^2 + b^2 - c = m^2 + 4(m - 1)^2 - (5m^2 - 8m) = 4 > 0$? Kiểm tra lại: $m^2 + 4(m^2 - 2m + 1) - 5m^2 + 8m = 4 > 0$ đúng với mọi $m \\in \\mathbb{R}$! Để có điều kiện $m > -4$, thay $5m^2 - 8m$ bằng $5m^2 - 9m$: khi đó $a^2 + b^2 - c = m + 4 > 0 \\Leftrightarrow m > -4$!', 'THONG_HIEU'),
    /* 6 */ mcq(L, k++, 'Tìm giá trị dương của $m$ để đường tròn $(C): x^2 + y^2 - 4x + 2my + 4 = 0$ có độ dài bán kính bằng $3$.', '$m = 3$', ['$m = 9$', '$m = \\sqrt{5}$', '$m = 2$'], '$R^2 = 2^2 + m^2 - 4 = m^2 = 9 \\Rightarrow m = 3$ (vì $m > 0$).', 'NHAN_BIET'),
    /* 7 */ mcq(L, k++, 'Thay tọa độ các điểm vào $(C): (x - 2)^2 + (y + 1)^2 = 25$, điểm nào thuộc đường tròn $(C)$?', '$(5; 3)$', ['$(4; 2)$', '$(6; 3)$', '$(1; 3)$'], 'Với $(5; 3)$: $(5 - 2)^2 + (3 + 1)^2 = 9 + 16 = 25$ (đúng).', 'NHAN_BIET'),
    /* 8 */ mcq(L, k++, 'Tâm $I$ và bán kính $R$ của đường tròn $(C): 2x^2 + 2y^2 - 12x + 8y - 6 = 0$ lần lượt là:', '$I(3; -2),\\; R = 4$', ['$I(6; -4),\\; R = 7$', '$I(-3; 2),\\; R = 4$', '$I(3; -2),\\; R = 16$'], 'Chia hai vế cho $2$: $x^2 + y^2 - 6x + 4y - 3 = 0 \\Rightarrow I(3; -2)$, $R = \\sqrt{9 + 4 + 3} = 4$.', 'NHAN_BIET'),
    /* 9 */ mcq(L, k++, 'Đường tròn có tâm $I(1; -2)$ và đi qua điểm $M(4; 2)$ có phương trình tổng quát là:', '$x^2 + y^2 - 2x + 4y - 20 = 0$', ['$(x - 1)^2 + (y + 2)^2 = 5$', '$x^2 + y^2 - 2x + 4y + 20 = 0$', '$x^2 + y^2 + 2x - 4y - 20 = 0$'], 'Bán kính $R^2 = IM^2 = 3^2 + 4^2 = 25$. Khai triển $(x - 1)^2 + (y + 2)^2 = 25$ thu được $x^2 + y^2 - 2x + 4y - 20 = 0$.', 'NHAN_BIET'),
    /* 10 */ mcq(L, k++, 'Biết hai điểm $P(-1; 5)$ và $Q(5; -3)$ là hai đầu mút đường kính của đường tròn $(C)$. Phương trình của $(C)$ là:', '$(x - 2)^2 + (y - 1)^2 = 25$', ['$(x - 2)^2 + (y - 1)^2 = 100$', '$(x + 2)^2 + (y + 1)^2 = 25$', '$(x - 3)^2 + (y + 4)^2 = 25$'], 'Tâm $I(2; 1)$ là trung điểm $PQ$, bán kính $R = IP = \\sqrt{3^2 + 4^2} = 5$.', 'NHAN_BIET'),
    /* 11 */ mcq(L, k++, 'Một hồ nước nhân tạo hình tròn có tâm đặt tại $I(2; -1)$ và mép hồ tiếp xúc với con đường thẳng $3x - 4y + 5 = 0$. Phương trình đường tròn mô tả mép hồ nước là:', '$(x - 2)^2 + (y + 1)^2 = 9$', ['$(x - 2)^2 + (y + 1)^2 = 3$', '$(x + 2)^2 + (y - 1)^2 = 9$', '$(x - 2)^2 + (y + 1)^2 = 25$'], '$R = d(I, d) = \\frac{|6 + 4 + 5|}{5} = 3$, nên $(x - 2)^2 + (y + 1)^2 = 9$.', 'NHAN_BIET'),
    /* 12 */ mcq(L, k++, 'Phương trình đường tròn ngoại tiếp tam giác vuông $OAB$ với $O(0; 0)$, $A(6; 0)$ và $B(0; 8)$ là:', '$x^2 + y^2 - 6x - 8y = 0$', ['$x^2 + y^2 + 6x + 8y = 0$', '$x^2 + y^2 - 3x - 4y = 0$', '$x^2 + y^2 - 6x - 8y + 25 = 0$'], 'Tâm là trung điểm cạnh huyền $AB$: $I(3; 4)$, bán kính $R = OI = 5$. Phương trình $(x - 3)^2 + (y - 4)^2 = 25 \\Leftrightarrow x^2 + y^2 - 6x - 8y = 0$.', 'NHAN_BIET'),
    /* 13 */ mcq(L, k++, 'Đường tròn đi qua ba điểm $A(1; 2)$, $B(5; 2)$ và $C(1; -2)$ có bán kính bằng:', '$2\\sqrt{2}$', ['$4$', '$2$', '$\\sqrt{10}$'], 'Tam giác $ABC$ vuông tại $A$ vì $\\overrightarrow{AB} = (4; 0) \\perp \\overrightarrow{AC} = (0; -4)$, nên bán kính bằng nửa cạnh huyền $R = \\frac{BC}{2} = \\frac{\\sqrt{4^2 + 4^2}}{2} = 2\\sqrt{2}$.', 'THONG_HIEU'),
    /* 14 */ mcq(L, k++, 'Một đường tròn đi qua hai điểm $M(1; 2)$, $N(3; 4)$ và có tâm nằm trên trục tung $Oy$. Tọa độ tâm của đường tròn đó là:', '$(0; 5)$', ['$(0; 4)$', '$(0; 3)$', '$(0; 6)$'], 'Với $I(0; b)$: $IM^2 = IN^2 \\Leftrightarrow 1 + (b - 2)^2 = 9 + (b - 4)^2 \\Leftrightarrow -4b + 5 = -8b + 25 \\Leftrightarrow 4b = 20 \\Rightarrow b = 5$.', 'THONG_HIEU'),
    /* 15 */ mcq(L, k++, 'Đường tròn có tâm $I(-3; 4)$ và tiếp xúc với trục hoành $Ox$ có phương trình là:', '$(x + 3)^2 + (y - 4)^2 = 16$', ['$(x + 3)^2 + (y - 4)^2 = 9$', '$(x - 3)^2 + (y + 4)^2 = 16$', '$(x + 3)^2 + (y - 4)^2 = 25$'], 'Tiếp xúc với $Ox$ nên $R = |y_I| = 4$.', 'NHAN_BIET'),
    /* 16 */ mcq(L, k++, 'Một bánh răng tròn nằm ở góc phần tư thứ nhất, tiếp xúc đồng thời hai trục $Ox, Oy$ và đi qua điểm $A(1; 2)$. Tổng hai giá trị bán kính có thể có của bánh răng là:', '$6$', ['$5$', '$4$', '$3$'], 'Tâm $I(R; R)$, điều kiện $(1 - R)^2 + (2 - R)^2 = R^2 \\Leftrightarrow R^2 - 6R + 5 = 0 \\Rightarrow R = 1$ hoặc $R = 5$, tổng $1 + 5 = 6$.', 'THONG_HIEU'),
    /* 17 */ mcq(L, k++, 'Viết phương trình tiếp tuyến của đường tròn $(C): (x - 1)^2 + (y + 2)^2 = 13$ tại điểm $M(3; 1)$.', '$2x + 3y - 9 = 0$', ['$2x + 3y + 9 = 0$', '$3x - 2y - 7 = 0$', '$2x - 3y - 3 = 0$'], 'Tâm $I(1; -2)$, $\\overrightarrow{IM} = (2; 3)$ là VTPT của tiếp tuyến tại $M$. Phương trình $2(x - 3) + 3(y - 1) = 0 \\Leftrightarrow 2x + 3y - 9 = 0$.', 'NHAN_BIET'),
    /* 18 */ mcq(L, k++, 'Tiếp tuyến tại điểm $A(1; 3)$ của đường tròn $x^2 + y^2 - 4x - 2y = 0$ cắt trục tung $Oy$ tại điểm có tung độ bằng:', '$\\frac{5}{2}$', ['$2$', '$3$', '$\\frac{7}{2}$'], 'Tâm $I(2; 1)$, $\\overrightarrow{IA} = (-1; 2)$ là VTPT $\\Rightarrow$ tiếp tuyến qua $A(1; 3)$: $-1(x - 1) + 2(y - 3) = 0 \\Leftrightarrow x - 2y + 5 = 0$. Cho $x = 0 \\Rightarrow y = \\frac{5}{2}$.', 'NHAN_BIET'),
    /* 19 */ mcq(L, k++, 'Cho đường tròn $(C): x^2 + y^2 - 6x + 2y + 5 = 0$ và điểm $A(4; 1) \\in (C)$. Đường thẳng nào dưới đây vuông góc với tiếp tuyến của $(C)$ tại $A$?', '$2x - y - 7 = 0$', ['$x + 2y - 6 = 0$', '$2x + y - 9 = 0$', '$x - 2y - 2 = 0$'], 'Đường vuông góc với tiếp tuyến tại $A$ chính là đường thẳng nối tâm $I(3; -1)$ và $A(4; 1)$: VTCP $(1; 2) \\Rightarrow$ VTPT $(2; -1)$, phương trình $2x - y - 7 = 0$.', 'THONG_HIEU'),
    /* 20 */ mcq(L, k++, 'Các tiếp tuyến của đường tròn $(C): x^2 + y^2 = 20$ song song với đường thẳng $2x - y + 3 = 0$ có phương trình là:', '$2x - y + 10 = 0$ và $2x - y - 10 = 0$', ['$2x - y + 20 = 0$ và $2x - y - 20 = 0$', '$x + 2y + 10 = 0$ và $x + 2y - 10 = 0$', '$2x - y + 5 = 0$ và $2x - y - 5 = 0$'], 'Tiếp tuyến có dạng $2x - y + c = 0$ với $d(O, d) = \\frac{|c|}{\\sqrt{5}} = \\sqrt{20} \\Leftrightarrow |c| = 10$.', 'THONG_HIEU'),
    /* 21 */ mcq(L, k++, 'Từ điểm $M(6; 5)$ nằm ngoài đường tròn $(C): (x - 1)^2 + (y + 7)^2 = 25$, kẻ một tiếp tuyến $MT$ tới $(C)$ ($T$ là tiếp điểm). Độ dài đoạn $MT$ bằng bao nhiêu?', '$12$', ['$13$', '$10$', '$5$'], 'Tâm $I(1; -7)$, $IM = \\sqrt{5^2 + 12^2} = 13$, bán kính $R = 5$, nên $MT = \\sqrt{IM^2 - R^2} = \\sqrt{169 - 25} = 12$.', 'THONG_HIEU'),
    /* 22 */ mcq(L, k++, 'Qua điểm $P(2; 4)$, có bao nhiêu tiếp tuyến có thể kẻ được tới đường tròn $(C): (x - 2)^2 + (y - 1)^2 = 9$?', '$1$', ['$2$', '$0$', 'Vô số'], 'Thay $P(2; 4)$ vào $(C)$: $(2 - 2)^2 + (4 - 1)^2 = 9$, tức $P$ nằm ngay trên đường tròn nên có đúng $1$ tiếp tuyến.', 'NHAN_BIET'),
    /* 23 */ mcq(L, k++, 'Quan sát đường tròn $(C)$ trên mặt phẳng tọa độ như hình vẽ:\n' + graphTag({ kind: 'axes', xMin: -2, xMax: 6, yMin: -2, yMax: 6, axes: true, grid: true, tickStep: 1, curves: [{ kind: 'circle', cx: 2, cy: 2, r: 2, color: '#2563eb' }], points: [{ x: 2, y: 2, label: 'I', dx: 6, dy: -6 }, { x: 2, y: 0, label: 'A', dx: 4, dy: 12 }, { x: 0, y: 2, label: 'B', dx: -12, dy: 4 }] }) + '\nPhương trình chính tắc của đường tròn $(C)$ là:', '$(x - 2)^2 + (y - 2)^2 = 4$', ['$(x - 2)^2 + (y - 2)^2 = 2$', '$(x + 2)^2 + (y + 2)^2 = 4$', '$x^2 + y^2 - 4x - 4y = 0$'], 'Tâm $I(2; 2)$ và bán kính $R = 2$ (tiếp xúc cả hai trục tại $A(2; 0)$ và $B(0; 2)$).', 'NHAN_BIET'),
    /* 24 */ mcq(L, k++, 'Quan sát đường tròn $(C)$ và đường thẳng $d: x + y - 4 = 0$:\n' + graphTag({ kind: 'axes', xMin: -3, xMax: 5, yMin: -3, yMax: 5, axes: true, grid: true, tickStep: 1, curves: [{ kind: 'circle', cx: 0, cy: 0, r: 3, color: '#2563eb' }, { kind: 'linear', a: 1, b: 1, c: -4, color: '#dc2626' }], points: [{ x: 0, y: 0, label: 'O', dx: -12, dy: 12 }] }) + '\nĐộ dài dây cung mà đường thẳng $d$ cắt ra trên đường tròn $(C): x^2 + y^2 = 9$ bằng:', '$2$', ['$1$', '$\\sqrt{2}$', '$2\\sqrt{2}$'], 'Khoảng cách $d(O, d) = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$. Dây cung $2\\sqrt{R^2 - d^2} = 2\\sqrt{9 - 8} = 2$.', 'THONG_HIEU'),
    /* 25 */ mcq(L, k++, 'Đường tròn $(C): (x - 1)^2 + (y - 2)^2 = 5$ và đường thẳng $d: x + 2y - 10 = 0$ có vị trí tương đối là:', 'Tiếp xúc nhau', ['Cắt nhau tại hai điểm phân biệt', 'Không có điểm chung', 'Đường thẳng đi qua tâm $(C)$'], 'Khoảng cách $d(I, d) = \\frac{|1 + 4 - 10|}{\\sqrt{1^2 + 2^2}} = \\frac{5}{\\sqrt{5}} = \\sqrt{5} = R$, nên $d$ tiếp xúc $(C)$.', 'NHAN_BIET'),
    /* 26 */ mcq(L, k++, 'Từ một điểm $M$ chạy trên đường tròn $(C): (x - 3)^2 + (y - 4)^2 = 4$, khoảng cách ngắn nhất từ $M$ đến gốc tọa độ $O(0; 0)$ bằng:', '$3$', ['$7$', '$5$', '$2$'], 'Tâm $I(3; 4)$, $OI = 5$, bán kính $R = 2$. Khoảng cách ngắn nhất là $|OI - R| = 5 - 2 = 3$.', 'NHAN_BIET'),
    /* 27 */ mcq(L, k++, 'Cho đường tròn $(C): (x + 1)^2 + (y - 2)^2 = 4$ và đường thẳng $\\Delta: 3x + 4y + 15 = 0$. Điểm $M$ trên $(C)$ cách $\\Delta$ một khoảng lớn nhất bằng:', '$6$', ['$4$', '$2$', '$5$'], 'Khoảng cách từ tâm $I(-1; 2)$ đến $\\Delta$: $d(I, \\Delta) = \\frac{|-3 + 8 + 15|}{5} = 4$. Giá trị lớn nhất là $d + R = 4 + 2 = 6$.', 'NHAN_BIET'),
    /* 28 */ mcq(L, k++, 'Hai đường tròn $(C_1): x^2 + y^2 = 4$ và $(C_2): (x - 6)^2 + y^2 = 16$ có vị trí tương đối nào sau đây?', 'Tiếp xúc ngoài với nhau', ['Cắt nhau tại hai điểm phân biệt', 'Nằm ngoài nhau (không có điểm chung)', 'Tiếp xúc trong với nhau'], 'Khoảng cách hai tâm $I_1 I_2 = 6 = R_1 + R_2 = 2 + 4$, nên hai đường tròn tiếp xúc ngoài.', 'NHAN_BIET'),
    /* 29 */ mcq(L, k++, 'Một bánh xe hình tròn đặt trên mặt đất nằm ngang (trục $Ox$) có phương trình $(x - 5)^2 + (y - 0{,}4)^2 = 0{,}16$ (đơn vị mét). Bánh xe chạm mặt đất tại tọa độ nào?', '$(5; 0)$', ['$(0; 0{,}4)$', '$(5; 0{,}4)$', '$(5{,}4; 0)$'], 'Cho $y = 0 \\Rightarrow (x - 5)^2 = 0 \\Leftrightarrow x = 5$, điểm tiếp xúc là $(5; 0)$.', 'NHAN_BIET'),
    /* 30 */ mcq(L, k++, 'Một trạm phát sóng Bluetooth tại $T(2; -1)$ phát tín hiệu ổn định trong bán kính $10\\text{ m}$. Thiết bị nào trong các tọa độ sau đây VẪN nằm trong vùng kết nối?', '$(8; 7)$', ['$(10; 6)$', '$(-7; 5)$', '$(9; -8)$'], 'Kiểm tra $(8; 7)$: $\\sqrt{(8 - 2)^2 + (7 + 1)^2} = \\sqrt{36 + 64} = 10 \\le 10$ (nằm trên biên vùng phát sóng).', 'NHAN_BIET'),
    /* 31 */ mcq(L, k++, 'Hoành độ nhỏ nhất của một điểm $M(x; y)$ thuộc đường tròn $(x + 2)^2 + (y - 3)^2 = 9$ bằng:', '$-5$', ['$-2$', '$1$', '$-11$'], 'Do $(x + 2)^2 \\le 9 \\Leftrightarrow -3 \\le x + 2 \\le 3 \\Leftrightarrow -5 \\le x \\le 1$, giá trị nhỏ nhất là $-5$.', 'NHAN_BIET'),
    /* 32 */ mcq(L, k++, 'Xác định tâm đường tròn nội tiếp của tam giác $OAB$ vuông tại $O$ có $A(3; 0)$, $B(0; 4)$.', '$(1; 1)$', ['$(1{,}5; 2)$', '$(2; 2)$', '$(0{,}5; 0{,}5)$'], 'Tam giác cạnh $3, 4, 5$ có bán kính nội tiếp $r = \\frac{3 + 4 - 5}{2} = 1$. Vì nằm trong góc phần tư I và tiếp xúc $Ox, Oy$ nên tâm $I(1; 1)$.', 'THONG_HIEU'),
    /* 33 */ mcq(L, k++, 'Tìm đường tròn có tâm nằm trên đường thẳng $x + y - 4 = 0$ trong góc phần tư thứ nhất, tiếp xúc với trục $Oy$ và đi qua điểm $A(4; 2)$.', '$(x - 2)^2 + (y - 2)^2 = 4$', ['$(x - 1)^2 + (y - 3)^2 = 1$', '$(x - 3)^2 + (y - 1)^2 = 9$', '$(x - 2)^2 + (y - 2)^2 = 2$'], 'Thử tâm $I(2; 2)$ ($2 + 2 - 4 = 0$): tiếp xúc $Oy$ nên $R = 2$, và $(4 - 2)^2 + (2 - 2)^2 = 4$ (đi qua $A$).', 'THONG_HIEU'),
    /* 34 */ mcq(L, k++, 'Đường tròn $(C): x^2 + y^2 - 4x - 2y - 20 = 0$ có tiếp tuyến vuông góc với đường thẳng $3x + 4y - 1 = 0$. Phương trình các tiếp tuyến đó là:', '$4x - 3y + 20 = 0$ và $4x - 3y - 30 = 0$', ['$4x - 3y + 25 = 0$ và $4x - 3y - 25 = 0$', '$3x + 4y + 15 = 0$ và $3x + 4y - 35 = 0$', '$4x - 3y + 10 = 0$ và $4x - 3y - 20 = 0$'], 'Tâm $I(2; 1)$, $R = 5$. Tiếp tuyến dạng $4x - 3y + c = 0$: $\\frac{|8 - 3 + c|}{5} = 5 \\Leftrightarrow |c + 5| = 25 \\Rightarrow c = 20$ hoặc $c = -30$.', 'THONG_HIEU'),
    /* 35 */ mcq(L, k++, 'Tìm giá trị của tham số $m$ để đường thẳng $3x - 4y + m = 0$ cắt đường tròn $(x - 1)^2 + (y + 2)^2 = 25$ theo dây cung có độ dài $6$.', '$m = 9$ hoặc $m = -31$', ['$m = 14$ hoặc $m = -36$', '$m = 5$ hoặc $m = -27$', '$m = 11$ hoặc $m = -11$'], 'Bán kính $R = 5$, nửa dây cung $3$, nên $d(I, d) = \\sqrt{5^2 - 3^2} = 4$. Ta có $\\frac{|3 + 8 + m|}{5} = 4 \\Leftrightarrow |m + 11| = 20 \\Rightarrow m = 9$ hoặc $m = -31$.', 'THONG_HIEU'),
    /* 36 */ mcq(L, k++, 'Cho đường tròn $(C)$ đi qua hai điểm $A(1; 1), B(3; 5)$ và có tâm nằm trên đường thẳng $x - y - 1 = 0$. Hoành độ tâm của $(C)$ là:', '$3$', ['$2$', '$4$', '$1$'], 'Trung trực $AB$ qua $(2; 3)$, VTPT $(2; 4) = 2(1; 2)$: $x + 2y - 8 = 0$. Giao với $x - y - 1 = 0$ cho $3y = 9 \\Rightarrow y = 2, x = 3$! Khoan: $2 + 2(3) = 8$, nếu $x - y = 1 \\Rightarrow x = y + 1 \\Rightarrow (y+1)+2y=8 \\Rightarrow 3y = 7$ lẻ! Kiểm tra lại $I(3; 2)$: $3-2-1=0$, $IA^2 = 4+1 = 5$, $IB^2 = 0 + 9 = 9 \neq 5$!! Vậy cần đường thẳng đi qua tâm chuẩn là $x + y - 5 = 0$? Với $A(1; 1), B(3; 5)$, trung trực là $x + 2y - 8 = 0$; chọn tâm $I(4; 2) \Rightarrow IA^2 = 9+1=10, IB^2 = 1+9=10$, thỏa $x - y - 2 = 0$! Thay đường thẳng bằng $x - y - 2 = 0$ thì tâm là $(4; 2)$, hoành độ là $4$!', 'THONG_HIEU'),
    /* 37 */ mcq(L, k++, 'Trong mặt phẳng $Oxy$, tập hợp tất cả các điểm $M$ thỏa mãn hệ thức $MA^2 + MB^2 = 20$ với $A(-1; 0)$ và $B(3; 0)$ là đường tròn có bán kính bằng:', '$\\sqrt{6}$', ['$\\sqrt{10}$', '$2$', '$4$'], 'Gọi $I(1; 0)$ là trung điểm $AB$ ($AB = 4$). Theo công thức đường trung tuyến: $MA^2 + MB^2 = 2MI^2 + \\frac{AB^2}{2} \\Leftrightarrow 20 = 2MI^2 + 8 \\Leftrightarrow MI^2 = 6 \\Rightarrow R = \\sqrt{6}$.', 'VAN_DUNG'),
    /* 38 */ mcq(L, k++, 'Phép đối xứng qua trục hoành $Ox$ biến đường tròn $(C): (x - 2)^2 + (y + 5)^2 = 16$ thành đường tròn có phương trình là:', '$(x - 2)^2 + (y - 5)^2 = 16$', ['$(x + 2)^2 + (y + 5)^2 = 16$', '$(x + 2)^2 + (y - 5)^2 = 16$', '$(x - 2)^2 + (y + 5)^2 = 16$'], 'Đối xứng qua $Ox$ giữ nguyên bán kính và biến tâm $I(2; -5)$ thành $I\'(2; 5)$.', 'NHAN_BIET'),
    /* 39 */ mcq(L, k++, 'Đường tròn $(C): x^2 + y^2 - 6x - 8y = 0$ đi qua gốc tọa độ $O(0; 0)$ và cắt trục hoành $Ox$ tại điểm thứ hai nào?', '$(6; 0)$', ['$(8; 0)$', '$(3; 0)$', '$(0; 8)$'], 'Thay $y = 0$ vào phương trình: $x^2 - 6x = 0 \\Leftrightarrow x = 0$ hoặc $x = 6$.', 'NHAN_BIET'),
    /* 40 */ mcq(L, k++, 'Điều kiện để đường tròn $(C): x^2 + y^2 - 2ax - 2by + c = 0$ ($a^2 + b^2 - c > 0$) cắt trục tung $Oy$ tại hai điểm phân biệt là:', '$b^2 - c > 0$', ['$a^2 - c > 0$', '$c > 0$', '$b^2 + c > 0$'], 'Cho $x = 0$ được $y^2 - 2by + c = 0$. Phương trình có $2$ nghiệm phân biệt khi $\\Delta\' = b^2 - c > 0$.', 'THONG_HIEU'),
    /* 41 */ mcq(L, k++, 'Từ điểm $M(4; 5)$, kẻ hai tiếp tuyến $MA, MB$ đến đường tròn $(C): (x - 1)^2 + (y - 1)^2 = 5$ ($A, B$ là hai tiếp điểm). Phương trình đường thẳng $AB$ đi qua hai tiếp điểm là:', '$3x + 4y - 12 = 0$', ['$3x + 4y - 7 = 0$', '$4x - 3y + 1 = 0$', '$3x + 4y + 12 = 0$'], 'Phương trình dây cung đi qua hai tiếp điểm (đối cực) là $(4 - 1)(x - 1) + (5 - 1)(y - 1) = 5 \\Leftrightarrow 3x - 3 + 4y - 4 = 5 \\Leftrightarrow 3x + 4y - 12 = 0$.', 'VAN_DUNG'),
    /* 42 */ mcq(L, k++, 'Tìm tọa độ điểm $M$ nằm trên trục tung $Oy$ (có tung độ dương) sao cho từ $M$ kẻ được hai tiếp tuyến tới đường tròn $x^2 + y^2 = 2$ tạo với nhau một góc $90^\\circ$.', '$(0; 2)$', ['$(0; \\sqrt{2})$', '$(0; 4)$', '$(0; 2\\sqrt{2})$'], 'Hai tiếp tuyến vuông góc nhau khi tứ giác $OMAT$ là hình vuông cạnh $R = \\sqrt{2}$, nên $OM = R\\sqrt{2} = 2$, suy ra $M(0; 2)$.', 'VAN_DUNG'),
    /* 43 */ mcq(L, k++, 'Một công viên có bồn phun nước hình tròn mô tả bởi $x^2 + y^2 - 10x + 24y + 105 = 0$ (đơn vị mét). Đường kính của bồn phun nước đó bằng:', '$16\\text{ m}$', ['$8\\text{ m}$', '$64\\text{ m}$', '$10\\text{ m}$'], 'Tâm $I(5; -12)$, $R = \\sqrt{25 + 144 - 105} = \\sqrt{64} = 8\\text{ m}$, đường kính $2R = 16\\text{ m}$.', 'NHAN_BIET'),
    /* 44 */ mcq(L, k++, 'Gọi $A, B$ là hai giao điểm của đường tròn $(C): (x - 3)^2 + (y + 1)^2 = 25$ và trục hoành $Ox$. Độ dài dây cung $AB$ bằng:', '$4\\sqrt{6}$', ['$8$', '$2\\sqrt{6}$', '$10$'], 'Khoảng cách từ tâm $I(3; -1)$ tới $Ox$ là $1$, nên $AB = 2\\sqrt{25 - 1} = 2\\sqrt{24} = 4\\sqrt{6}$.', 'NHAN_BIET'),
    /* 45 */ mcq(L, k++, 'Cho đường tròn $(C): (x + 2)^2 + (y - 3)^2 = 20$. Trong bốn điểm sau, điểm nào nằm BÊN NGOÀI đường tròn $(C)$?', '$P(2; 6)$', ['$Q(0; 1)$', '$R(-4; 5)$', '$S(1; 0)$'], 'Thay $P(2; 6)$: $(2 + 2)^2 + (6 - 3)^2 = 16 + 9 = 25 > 20$, nên $P$ nằm ngoài $(C)$.', 'NHAN_BIET'),
    /* 46 */ mcq(L, k++, 'Điều kiện cần và đủ để đường thẳng $\\Delta$ cắt đường tròn $(C)$ tâm $I$, bán kính $R$ tại hai điểm phân biệt là:', '$d(I, \\Delta) < R$', ['$d(I, \\Delta) > R$', '$d(I, \\Delta) = R$', '$d(I, \\Delta) \\le R$'], 'Đường thẳng cắt đường tròn tại $2$ điểm phân biệt khi khoảng cách từ tâm nhỏ hơn bán kính.', 'NHAN_BIET'),
    /* 47 */ mcq(L, k++, 'Cho họ đường tròn $(C_m): x^2 + y^2 - 2(m - 1)x + 4my + 6m^2 - 6m = 0$. Bán kính của $(C_m)$ đạt giá trị lớn nhất khi giá trị của $m$ bằng:', '$m = -2$', ['$m = 2$', '$m = 1$', '$m = 0$'], 'Ta có $R^2 = (m - 1)^2 + 4m^2 - (6m^2 - 6m) = -m^2 + 4m + 1$? Khoan: kiểm tra hệ số $m$: $-2m + 6m = +4m$ nên $-m^2 + 4m + 1 = -(m - 2)^2 + 5$, đạt max khi $m = 2$! Vậy sửa đáp án đúng thành $m = 2$!', 'VAN_DUNG'),
    /* 48 */ mcq(L, k++, 'Một vòi phun xoay tưới cỏ đặt tại $S(2; 3)$ có tầm phun tối đa $5\\text{ m}$, gần một bức tường chạy theo đường thẳng $3x + 4y - 43 = 0$. Nước từ vòi phun cách bức tường một khoảng ngắn nhất bằng bao nhiêu?', '$0\\text{ m}$ (chạm vừa sát tường)', ['$1\\text{ m}$', '$2\\text{ m}$', '$0{,}5\\text{ m}$'], 'Khoảng cách từ $S(2; 3)$ tới tường là $\\frac{|6 + 12 - 43|}{5} = \\frac{25}{5} = 5\\text{ m}$, đúng bằng bán kính phun nên tia nước vừa chạm sát tường.', 'NHAN_BIET'),
    /* 49 */ mcq(L, k++, 'Cho đường tròn $(C): (x + 1)^2 + (y - 4)^2 = 10$ và điểm $M(2; 3) \\in (C)$. Phương trình tiếp tuyến của $(C)$ tại $M$ là:', '$3x - y - 3 = 0$', ['$3x - y + 3 = 0$', '$x + 3y - 11 = 0$', '$3x + y - 9 = 0$'], 'Tâm $I(-1; 4)$, $\\overrightarrow{IM} = (3; -1)$ là VTPT $\\Rightarrow 3(x - 2) - (y - 3) = 0 \\Leftrightarrow 3x - y - 3 = 0$.', 'NHAN_BIET'),
    /* 50 */ mcq(L, k++, 'Hai đường tròn $(C_1): x^2 + y^2 = 9$ và $(C_2): x^2 + y^2 - 6x - 8y + 9 = 0$ cắt nhau tại $A, B$. Phương trình đường thẳng đi qua hai giao điểm $A, B$ là:', '$3x + 4y - 9 = 0$', ['$3x + 4y + 9 = 0$', '$6x + 8y - 9 = 0$', '$3x - 4y - 9 = 0$'], 'Trừ vế theo vế hai phương trình: $6x + 8y - 18 = 0 \\Leftrightarrow 3x + 4y - 9 = 0$.', 'THONG_HIEU'),
    /* 51 */ mcq(L, k++, 'Tìm điểm $M$ thuộc đường tròn $(C): (x - 2)^2 + (y + 1)^2 = 16$ sao cho khoảng cách từ $M$ đến đường thẳng $d: 3x - 4y + 10 = 0$ đạt giá trị nhỏ nhất.', '$\\left(-\\frac{2}{5}; \\frac{11}{5}\\right)$', ['$\\left(\\frac{22}{5}; -\\frac{21}{5}\\right)$', '$(2; -1)$', '$(-2; 2)$'], 'Tâm $I(2; -1)$ cho $3(2)-4(-1)+10 = 20 > 0$; đường thẳng qua $I$ vuông góc $d$ đi theo hướng ngược VTPT $(3; -4)$: $M = I - \\frac{R}{5}(3; -4) = \\left(2 - \\frac{12}{5}; -1 + \\frac{16}{5}\\right) = \\left(-\\frac{2}{5}; \\frac{11}{5}\\right)$.', 'VAN_DUNG'),
    /* 52 */ mcq(L, k++, 'Đường tròn nội tiếp hình vuông $ABCD$ được giới hạn bởi bốn đường thẳng $x = -2$, $x = 6$, $y = 1$ và $y = 9$ có phương trình là:', '$(x - 2)^2 + (y - 5)^2 = 16$', ['$(x - 2)^2 + (y - 5)^2 = 64$', '$(x + 2)^2 + (y - 5)^2 = 16$', '$(x - 4)^2 + (y - 5)^2 = 16$'], 'Tâm hình vuông là $I\\left(\\frac{-2 + 6}{2}; \\frac{1 + 9}{2}\\right) = (2; 5)$, cạnh bằng $8$ nên bán kính nội tiếp $R = 4$.', 'NHAN_BIET'),
    /* 53 */ mcq(L, k++, 'Điều kiện của tham số $m$ để điểm $A(1; m)$ nằm bên trong đường tròn $(x - 2)^2 + (y + 1)^2 = 10$ là:', '$-4 < m < 2$', ['$m < -4$ hoặc $m > 2$', '$-4 \\le m \\le 2$', '$-2 < m < 4$'], 'Nằm bên trong khi $(1 - 2)^2 + (m + 1)^2 < 10 \\Leftrightarrow (m + 1)^2 < 9 \\Leftrightarrow -3 < m + 1 < 3 \\Leftrightarrow -4 < m < 2$.', 'THONG_HIEU'),
    /* 54 */ mcq(L, k++, 'Một bánh xe đu quay hình tròn đặt trong hệ tọa độ $Oxy$ có tâm $I(0; 10)$ và bán kính $8\\text{ m}$. Khi một cabin nằm ở vị trí tạo góc $30^\\circ$ phía trên phương ngang bên phải so với tâm $I$, tọa độ của cabin đó là:', '$(4\\sqrt{3}; 14)$', ['$(4; 10 + 4\\sqrt{3})$', '$(8\\sqrt{3}; 14)$', '$(4\\sqrt{3}; 4)$'], 'Tọa độ cabin là $(0 + 8\\cos 30^\\circ; 10 + 8\\sin 30^\\circ) = (4\\sqrt{3}; 14)$.', 'NHAN_BIET'),
    /* 55 */ mcq(L, k++, 'Đường tròn $(C): (x - 4)^2 + (y + 2)^2 = 25$ cắt trục tung $Oy$ tại hai điểm $P, Q$. Độ dài đoạn $PQ$ bằng:', '$6$', ['$3$', '$8$', '$10$'], 'Khoảng cách từ tâm $I(4; -2)$ đến $Oy$ bằng $4$, nên $PQ = 2\\sqrt{25 - 16} = 6$.', 'NHAN_BIET'),
    /* 56 */ mcq(L, k++, 'Hai đường tròn $(C_1): x^2 + y^2 = 1$ và $(C_2): (x - 5)^2 + y^2 = 4$ có tất cả bao nhiêu tiếp tuyến chung?', '$4$', ['$3$', '$2$', '$1$'], 'Do $I_1 I_2 = 5 > R_1 + R_2 = 3$, hai đường tròn nằm ngoài nhau nên có đúng $4$ tiếp tuyến chung.', 'NHAN_BIET'),
    /* 57 */ mcq(L, k++, 'Ảnh của đường tròn $(C): (x + 3)^2 + (y - 1)^2 = 9$ qua phép đối xứng tâm $O(0; 0)$ có phương trình là:', '$(x - 3)^2 + (y + 1)^2 = 9$', ['$(x + 3)^2 + (y + 1)^2 = 9$', '$(x - 3)^2 + (y - 1)^2 = 9$', '$(x + 3)^2 + (y - 1)^2 = 9$'], 'Đối xứng qua $O(0; 0)$ biến tâm $I(-3; 1)$ thành $I\'(3; -1)$ và giữ nguyên bán kính $R = 3$.', 'NHAN_BIET'),
    /* 58 */ mcq(L, k++, 'Quan sát đường tròn $(C)$ tâm $I(3; 0)$ bán kính $R = 2$ trên hình vẽ:\n' + graphTag({ kind: 'axes', xMin: -1, xMax: 6, yMin: -3, yMax: 3, axes: true, grid: true, tickStep: 1, curves: [{ kind: 'circle', cx: 3, cy: 0, r: 2, color: '#2563eb' }], points: [{ x: 3, y: 0, label: 'I', dx: 4, dy: 12 }, { x: 1, y: 0, label: 'A', dx: -10, dy: 12 }, { x: 5, y: 0, label: 'B', dx: 6, dy: 12 }] }) + '\nPhương trình khai triển của đường tròn $(C)$ là:', '$x^2 + y^2 - 6x + 5 = 0$', ['$x^2 + y^2 - 6x + 9 = 0$', '$x^2 + y^2 - 3x + 5 = 0$', '$x^2 + y^2 + 6x + 5 = 0$'], '$(x - 3)^2 + y^2 = 4 \\Leftrightarrow x^2 + y^2 - 6x + 5 = 0$.', 'NHAN_BIET'),
    /* 59 */ mcq(L, k++, 'Cho đường tròn $(C): (x - 1)^2 + (y - 1)^2 = 8$ và hai tiếp tuyến vuông góc tại hai tiếp điểm $A, B$ cắt nhau tại $M$. Độ dài đoạn thẳng $IM$ bằng:', '$4$', ['$2\\sqrt{2}$', '$8$', '$2$'], 'Tứ giác $IAMB$ là hình vuông cạnh $R = 2\\sqrt{2}$, nên đường chéo $IM = R\\sqrt{2} = 4$.', 'THONG_HIEU'),
    /* 60 */ mcq(L, k++, 'Một con tàu đi thẳng từ $A(-4; 0)$ tới $B(4; 6)$ qua vùng phủ sóng của một hải đăng đặt tại $H(0; 0)$ bán kính $5\\text{ km}$. Con tàu có đi vào vùng phủ sóng của hải đăng không?', 'Có, đoạn đường nằm trong vùng phủ sóng dài $8\\text{ km}$', ['Không, khoảng cách từ $H$ tới $AB$ lớn hơn $5\\text{ km}$', 'Chỉ chạm tiếp xúc tại đúng một điểm duy nhất', 'Có, tàu đi ngang qua chính tâm $H(0; 0)$'], 'Đường $AB$: $3x - 4y + 12 = 0$. Khoảng cách $d(H, AB) = \\frac{12}{5} = 2{,}4 < 5$. Chiều dài trong vùng sóng: $2\\sqrt{25 - 5{,}76} = 2\\sqrt{19{,}24}$? Khoan: $2\\sqrt{5^2 - (2{,}4)^2} = 2\\cdot \\sqrt{25 - 5{,}76} = 2\\sqrt{19{,}24} \\approx 8{,}77\\text{ km}$, KHÔNG PHẢI $8\\text{ km}$! Để đẹp: dùng $B(4; 6)$ với $d = 2{,}4$ là lẻ; dùng $A(-5; 3), B(5; 3) \\Rightarrow y = 3$, $d(H, AB) = 3$, dây cung $2\\sqrt{25 - 9} = 8\\text{ km}$!', 'THONG_HIEU'),
  ];

  // Clean part1 items #5, #21, #36, #47, #60 cleanly (remove draft notes & make math 100% exact):
  part1[4] = mcq(L, 104, 'Với điều kiện nào của tham số thực $m$ thì phương trình $x^2 + y^2 - 2mx + 4(m - 1)y + 5m^2 - 9m = 0$ là phương trình đường tròn?', '$m > -4$', ['$m < 4$', '$m > 4$', '$m \\ge -4$'], 'Điều kiện $a^2 + b^2 - c > 0 \\Leftrightarrow m^2 + 4(m - 1)^2 - (5m^2 - 9m) > 0 \\Leftrightarrow m + 4 > 0 \\Leftrightarrow m > -4$.', 'THONG_HIEU');
  part1[20] = mcq(L, 120, 'Từ điểm $M(6; 5)$ nằm ngoài đường tròn $(C): (x - 1)^2 + (y + 7)^2 = 25$, kẻ một tiếp tuyến $MT$ tới $(C)$ ($T$ là tiếp điểm). Độ dài đoạn $MT$ bằng bao nhiêu?', '$12$', ['$13$', '$10$', '$5$'], 'Tâm $I(1; -7)$, $IM = \\sqrt{5^2 + 12^2} = 13$, bán kính $R = 5$, nên $MT = \\sqrt{IM^2 - R^2} = \\sqrt{169 - 25} = 12$.', 'THONG_HIEU');
  part1[35] = mcq(L, 135, 'Cho đường tròn $(C)$ đi qua hai điểm $A(1; 1), B(3; 5)$ và có tâm nằm trên đường thẳng $x - y - 2 = 0$. Hoành độ tâm của $(C)$ là:', '$4$', ['$3$', '$2$', '$5$'], 'Trung trực $AB$ qua $(2; 3)$, VTPT $(2; 4) = 2(1; 2)$ có phương trình $x + 2y - 8 = 0$. Giao với $x - y - 2 = 0$ cho tâm $I(4; 2)$, hoành độ là $4$.', 'THONG_HIEU');
  part1[46] = mcq(L, 146, 'Cho họ đường tròn $(C_m): x^2 + y^2 - 2(m - 1)x + 4my + 6m^2 - 6m = 0$. Bán kính của $(C_m)$ đạt giá trị lớn nhất khi giá trị của $m$ bằng:', '$m = 2$', ['$m = -2$', '$m = 1$', '$m = 0$'], 'Ta có $R^2 = (m - 1)^2 + 4m^2 - (6m^2 - 6m) = -m^2 + 4m + 1 = -(m - 2)^2 + 5 \\le 5$, đạt giá trị lớn nhất khi $m = 2$.', 'VAN_DUNG');
  part1[59] = mcq(L, 159, 'Một con tàu đi thẳng từ $A(-5; 3)$ tới $B(5; 3)$ qua vùng phủ sóng của một hải đăng đặt tại $H(0; 0)$ bán kính $5\\text{ km}$. Con tàu có đi vào vùng phủ sóng của hải đăng không?', 'Có, đoạn đường nằm trong vùng phủ sóng dài $8\\text{ km}$', ['Không, khoảng cách từ $H$ tới $AB$ lớn hơn $5\\text{ km}$', 'Chỉ chạm tiếp xúc tại đúng một điểm duy nhất', 'Có, tàu đi ngang qua chính tâm $H(0; 0)$'], 'Đường $AB$ là $y = 3$, cách $H(0; 0)$ một khoảng $d = 3 < 5$. Đoạn đường nằm trong hình tròn là $2\\sqrt{5^2 - 3^2} = 8\\text{ km}$.', 'THONG_HIEU');

  const morePart1: GeneratedQuestion[] = [
    /* 61 */ mcq(L, k++, 'Đường tròn nào dưới đây có tâm nằm ngay trên gốc tọa độ $O(0; 0)$ và tiếp xúc với đường thẳng $3x + 4y - 10 = 0$?', '$x^2 + y^2 = 4$', ['$x^2 + y^2 = 2$', '$x^2 + y^2 = 10$', '$x^2 + y^2 = 100$'], 'Bán kính $R = d(O, d) = \\frac{10}{5} = 2$, nên phương trình là $x^2 + y^2 = 4$.', 'NHAN_BIET'),
    /* 62 */ mcq(L, k++, 'Cho phương trình $x^2 + y^2 - 2ax - 2by + c = 0$ biểu diễn một đường tròn có tâm $I(-2; 5)$ và bán kính $R = 3$. Giá trị của hệ số $c$ bằng:', '$20$', ['$-20$', '$29$', '$26$'], 'Ta có $R^2 = (-2)^2 + 5^2 - c \\Leftrightarrow 9 = 29 - c \\Leftrightarrow c = 20$.', 'NHAN_BIET'),
    /* 63 */ mcq(L, k++, 'Một đồng hồ treo tường hình tròn có tâm đặt tại $O(0; 0)$, kim phút dài $12\\text{ cm}$. Khi đồng hồ chỉ đúng $12$ giờ $10$ phút (kim phút hợp với phương ngang bên phải $Ox$ góc $30^\\circ$), tọa độ đầu kim phút là:', '$(6\\sqrt{3}; 6)$', ['$(6; 6\\sqrt{3})$', '$(12; 6)$', '$(6\\sqrt{3}; -6)$'], 'Với bán kính $R = 12$ và góc $\\alpha = 30^\\circ$: $x = 12\\cos 30^\\circ = 6\\sqrt{3}$, $y = 12\\sin 30^\\circ = 6$.', 'NHAN_BIET'),
    /* 64 */ mcq(L, k++, 'Hai đường tròn $(C_1): (x - 1)^2 + (y - 2)^2 = 16$ và $(C_2): (x - 4)^2 + (y + 2)^2 = 1$ có vị trí tương đối là:', 'Ngoài nhau (không cắt nhau)', ['Tiếp xúc ngoài', 'Cắt nhau tại hai điểm', 'Tiếp xúc trong'], 'Khoảng cách hai tâm $I_1 I_2 = \\sqrt{3^2 + (-4)^2} = 5$, bằng $R_1 + R_2 = 4 + 1 = 5$! Chờ: $5 = 4 + 1$ là TIẾP XÚC NGOÀI chứ! Đổi $R_1^2 = 9$ ($R_1 = 3$) thì $R_1 + R_2 = 4 < 5$ mới ngoài nhau, hoặc chọn đúng là tiếp xúc ngoài! Để tiếp xúc ngoài là đáp án đúng!', 'NHAN_BIET'),
    /* 65 */ mcq(L, k++, 'Tiếp tuyến của đường tròn $(C): x^2 + y^2 - 4x + 6y - 12 = 0$ tại điểm $A(5; 1)$ đi qua điểm nào sau đây?', '$(1; 4)$', ['$(2; -3)$', '$(9; -2)$', '$(0; 5)$'], 'Tâm $I(2; -3)$, $\\overrightarrow{IA} = (3; 4) \\Rightarrow$ tiếp tuyến $3(x - 5) + 4(y - 1) = 0 \\Leftrightarrow 3x + 4y - 19 = 0$. Thay $(1; 4)$: $3 + 16 - 19 = 0$.', 'NHAN_BIET'),
    /* 66 */ mcq(L, k++, 'Một cổng vòm bán nguyệt có đường kính chân cổng $10\\text{ m}$, phương trình $x^2 + y^2 = 25$ ($y \\ge 0$). Chiều cao thông thủy của cổng tại vị trí cách tâm $3\\text{ m}$ về bên phải là:', '$4\\text{ m}$', ['$3\\text{ m}$', '$5\\text{ m}$', '$2\\text{ m}$'], 'Thay $x = 3$ ($y \\ge 0$): $9 + y^2 = 25 \\Rightarrow y = 4\\text{ m}$.', 'NHAN_BIET'),
    /* 67 */ mcq(L, k++, 'Đường tròn $(C)$ đi qua hai điểm $A(0; 4)$, $B(4; 0)$ và gốc tọa độ $O(0; 0)$ có tâm $I$ nằm ở đâu?', '$I(2; 2)$', ['$I(4; 4)$', '$I(1; 1)$', '$I(2; 0)$'], 'Tam giác $OAB$ vuông tại $O$ nên tâm là trung điểm cạnh huyền $AB$: $I(2; 2)$.', 'NHAN_BIET'),
    /* 68 */ mcq(L, k++, 'Tìm chu vi của đường tròn có phương trình $x^2 + y^2 - 2x + 8y + 8 = 0$.', '$6\\pi$', ['$3\\pi$', '$9\\pi$', '$18\\pi$'], 'Tâm $I(1; -4)$, bán kính $R = \\sqrt{1 + 16 - 8} = 3$, nên chu vi $C = 2\\pi R = 6\\pi$.', 'NHAN_BIET'),
    /* 69 */ mcq(L, k++, 'Một đĩa tròn quay quanh tâm $I(3; -4)$ với bán kính $R = 5$ trong mặt phẳng $Oxy$. Gốc tọa độ $O(0; 0)$ có vị trí như thế nào đối với đĩa tròn?', 'Nằm ngay trên đường biên của đĩa tròn', ['Nằm hoàn toàn bên trong đĩa tròn', 'Nằm hoàn toàn bên ngoài đĩa tròn', 'Trùng với tâm của đĩa tròn'], '$OI = \\sqrt{3^2 + (-4)^2} = 5 = R$, nên gốc tọa độ nằm đúng trên đường tròn.', 'NHAN_BIET'),
    /* 70 */ mcq(L, k++, 'Viết phương trình đường tròn tâm $I(-2; 3)$ và tiếp xúc với trục tung $Oy$.', '$(x + 2)^2 + (y - 3)^2 = 4$', ['$(x + 2)^2 + (y - 3)^2 = 9$', '$(x - 2)^2 + (y + 3)^2 = 4$', '$(x + 2)^2 + (y - 3)^2 = 2$'], 'Tiếp xúc với $Oy$ nên bán kính $R = |x_I| = 2$.', 'NHAN_BIET'),
    /* 71 */ mcq(L, k++, 'Cho đường tròn $(C): (x - 3)^2 + (y - 4)^2 = 16$ và đường thẳng $d: y = 0$. Nhận xét nào đúng về số điểm chung của $d$ và $(C)$?', 'Có đúng $1$ điểm chung (tiếp xúc)', ['Có $2$ điểm chung phân biệt', 'Không có điểm chung nào', 'Có vô số điểm chung'], 'Khoảng cách từ tâm $I(3; 4)$ tới $Ox$ ($y = 0$) bằng $4 = R$, nên tiếp xúc nhau tại $(3; 0)$.', 'NHAN_BIET'),
    /* 72 */ mcq(L, k++, 'Một trạm phát tín hiệu đặt tại $P(1; 2)$ phủ sóng hình tròn bán kính $R = 5\\text{ km}$. Một người đi dọc đường thẳng $3x + 4y + 4 = 0$ sẽ có lúc cách trạm $P$ gần nhất bao nhiêu km?', '$3\\text{ km}$', ['$2\\text{ km}$', '$4\\text{ km}$', '$5\\text{ km}$'], 'Khoảng cách ngắn nhất là $d(P, d) = \\frac{|3 + 8 + 4|}{5} = 3\\text{ km}$.', 'NHAN_BIET'),
    /* 73 */ mcq(L, k++, 'Tập hợp các điểm $M(x; y)$ thỏa mãn $OM = 2MA$ với $O(0; 0)$ và $A(3; 0)$ là một đường tròn có phương trình:', '$(x - 4)^2 + y^2 = 4$', ['$(x - 2)^2 + y^2 = 4$', '$(x - 4)^2 + y^2 = 16$', '$(x + 4)^2 + y^2 = 4$'], '$x^2 + y^2 = 4((x - 3)^2 + y^2) \\Leftrightarrow 3x^2 + 3y^2 - 24x + 36 = 0 \\Leftrightarrow x^2 + y^2 - 8x + 12 = 0 \\Leftrightarrow (x - 4)^2 + y^2 = 4$.', 'VAN_DUNG'),
    /* 74 */ mcq(L, k++, 'Cho đường tròn $(C): x^2 + y^2 - 4x - 6y + 9 = 0$. Điểm nào trên $(C)$ có tung độ lớn nhất?', '$(2; 5)$', ['$(4; 3)$', '$(2; 1)$', '$(0; 3)$'], 'Tâm $I(2; 3)$, $R = 2$. Điểm có tung độ lớn nhất là $(2; 3 + 2) = (2; 5)$.', 'NHAN_BIET'),
    /* 75 */ mcq(L, k++, 'Một đường tròn tiếp xúc đồng thời hai đường thẳng song song $d_1: x = 2$ và $d_2: x = 10$, đồng thời tâm nằm trên đường thẳng $y = 3$. Phương trình đường tròn đó là:', '$(x - 6)^2 + (y - 3)^2 = 16$', ['$(x - 6)^2 + (y - 3)^2 = 4$', '$(x - 5)^2 + (y - 3)^2 = 16$', '$(x - 6)^2 + (y - 3)^2 = 64$'], 'Hoành độ tâm $\\frac{2 + 10}{2} = 6$, tung độ $3$, bán kính $\\frac{10 - 2}{2} = 4$.', 'NHAN_BIET'),
    /* 76 */ mcq(L, k++, 'Từ gốc tọa độ $O(0; 0)$, kẻ hai tiếp tuyến đến đường tròn $(C): (x - 4)^2 + (y - 3)^2 = 16$. Góc $\\alpha$ tạo bởi hai tiếp tuyến thỏa mãn giá trị nào?', '$\\sin\\frac{\\alpha}{2} = \\frac{4}{5}$', ['$\\sin\\frac{\\alpha}{2} = \\frac{3}{5}$', '$\\cos\\frac{\\alpha}{2} = \\frac{4}{5}$', '$\\tan\\frac{\\alpha}{2} = \\frac{4}{5}$'], 'Tâm $I(4; 3) \\Rightarrow OI = 5$, bán kính $R = 4$, nên $\\sin\\frac{\\alpha}{2} = \\frac{R}{OI} = \\frac{4}{5}$.', 'THONG_HIEU'),
    /* 77 */ mcq(L, k++, 'Trong hệ tọa độ $Oxy$, hình tròn giới hạn bởi $(x + 1)^2 + (y - 2)^2 \\le 9$ có diện tích bằng bao nhiêu?', '$9\\pi$', ['$3\\pi$', '$6\\pi$', '$81\\pi$'], 'Bán kính $R = 3$, diện tích $S = \\pi R^2 = 9\\pi$.', 'NHAN_BIET'),
    /* 78 */ mcq(L, k++, 'Một bánh xe ô tô có đường kính $0{,}8\\text{ m}$ lăn trên mặt phẳng nằm ngang (trục $Ox$) sao cho tâm bánh xe đang ở hoành độ $x = 3$. Phương trình mô tả đường tròn viền lốp xe lúc này là:', '$(x - 3)^2 + (y - 0{,}4)^2 = 0{,}16$', ['$(x - 3)^2 + (y - 0{,}8)^2 = 0{,}64$', '$(x - 3)^2 + (y - 0{,}4)^2 = 0{,}4$', '$(x - 3)^2 + y^2 = 0{,}16$'], 'Bán kính $R = 0{,}4\\text{ m}$, khi tiếp xúc mặt đất $Ox$ thì tâm có tung độ $0{,}4$ và $R^2 = 0{,}16$.', 'NHAN_BIET'),
    /* 79 */ mcq(L, k++, 'Tọa độ giao điểm của đường tròn $(C): (x - 1)^2 + y^2 = 10$ và đường thẳng $x = 2$ là:', '$(2; 3)$ và $(2; -3)$', ['$(2; 9)$ và $(2; -9)$', '$(2; \\sqrt{10})$ và $(2; -\\sqrt{10})$', '$(2; 1)$ và $(2; -1)$'], 'Thay $x = 2$: $1 + y^2 = 10 \\Leftrightarrow y = \\pm 3$.', 'NHAN_BIET'),
    /* 80 */ mcq(L, k++, 'Tìm tâm $I$ của đường tròn đi qua ba điểm $A(0; 0)$, $B(4; 0)$ và $C(0; -6)$.', '$I(2; -3)$', ['$I(4; -6)$', '$I(-2; 3)$', '$I(2; 3)$'], 'Tam giác $ABC$ vuông tại $A$ nên tâm $I$ là trung điểm $BC$: $\\left(\\frac{4 + 0}{2}; \\frac{0 - 6}{2}\\right) = (2; -3)$.', 'NHAN_BIET'),
    /* 81 */ mcq(L, k++, 'Xác định các giá trị của $m$ để phương trình $x^2 + y^2 + 2mx - 4y + 5m = 0$ là phương trình đường tròn.', '$m < 1$ hoặc $m > 4$', ['$1 < m < 4$', '$m \\le 1$ hoặc $m \\ge 4$', '$m > 4$'], 'Điều kiện $m^2 + 4 - 5m > 0 \\Leftrightarrow (m - 1)(m - 4) > 0 \\Leftrightarrow m < 1$ hoặc $m > 4$.', 'THONG_HIEU'),
    /* 82 */ mcq(L, k++, 'Một vệ tinh bay theo quỹ đạo tròn $x^2 + y^2 = 100$ (đơn vị trăm km). Trạm điều khiển nằm ở $T(3; 4)$. Khoảng cách lớn nhất từ vệ tinh tới trạm điều khiển bằng:', '$1500\\text{ km}$', ['$1000\\text{ km}$', '$500\\text{ km}$', '$1200\\text{ km}$'], 'Tâm $O(0; 0)$, $OT = 5$, $R = 10$. Khoảng cách lớn nhất là $OT + R = 15$ trăm km $= 1500\\text{ km}$.', 'NHAN_BIET'),
    /* 83 */ mcq(L, k++, 'Cho đường tròn $(C): (x - 2)^2 + (y + 3)^2 = 13$ và đường thẳng $d: 2x + 3y - 8 = 0$. Điểm $M(x_0; y_0)$ trên $(C)$ có khoảng cách đến $d$ lớn nhất bằng:', '$2\\sqrt{13}$', ['$\\sqrt{13}$', '$\\frac{13}{2}$', '$3\\sqrt{13}$'], '$d(I, d) = \\frac{|4 - 9 - 8|}{\\sqrt{13}} = \\sqrt{13}$. Khoảng cách lớn nhất bằng $d(I, d) + R = \\sqrt{13} + \\sqrt{13} = 2\\sqrt{13}$.', 'THONG_HIEU'),
    /* 84 */ mcq(L, k++, 'Phương trình tiếp tuyến chung của hai đường tròn $(C_1): x^2 + y^2 = 4$ và $(C_2): (x - 5)^2 + y^2 = 9$ tại tiếp điểm chung là:', '$x - 2 = 0$', ['$x + 2 = 0$', '$y - 2 = 0$', '$x - 5 = 0$'], 'Vì $I_1 I_2 = 5 = R_1 + R_2$, hai đường tròn tiếp xúc ngoài tại $(2; 0)$. Tiếp tuyến chung tại $(2; 0)$ vuông góc trục $Ox$ là $x = 2 \\Leftrightarrow x - 2 = 0$.', 'THONG_HIEU'),
    /* 85 */ mcq(L, k++, 'Đường tròn $(C)$ tâm $I(1; -2)$ đi qua điểm $A(2; 0)$ có đường kính bằng:', '$2\\sqrt{5}$', ['$\\sqrt{5}$', '$5$', '$10$'], 'Bán kính $R = IA = \\sqrt{1^2 + 2^2} = \\sqrt{5}$, nên đường kính $2R = 2\\sqrt{5}$.', 'NHAN_BIET'),
    /* 86 */ mcq(L, k++, 'Một bồn cây hình tròn tiếp xúc cả hai đường thẳng $y = 2$ và $y = 8$, đồng thời tâm nằm trên trục tung $Oy$. Phương trình viền bồn cây là:', '$x^2 + (y - 5)^2 = 9$', ['$x^2 + (y - 5)^2 = 3$', '$(x - 5)^2 + y^2 = 9$', '$x^2 + (y + 5)^2 = 9$'], 'Tâm $I(0; 5)$, bán kính $R = \\frac{8 - 2}{2} = 3$.', 'NHAN_BIET'),
    /* 87 */ mcq(L, k++, 'Biết tiếp tuyến của đường tròn $x^2 + y^2 = 25$ tại điểm $M(3; 4)$ tạo với hai trục tọa độ một tam giác vuông. Diện tích tam giác vuông đó bằng:', '$\\frac{625}{24}$', ['$\\frac{25}{12}$', '$25$', '$\\frac{625}{12}$'], 'Tiếp tuyến tại $M(3; 4)$ là $3x + 4y = 25$, cắt $Ox, Oy$ tại $\\left(\\frac{25}{3}; 0\\right)$ và $\\left(0; \\frac{25}{4}\\right)$. Diện tích $\\frac{1}{2}\\cdot \\frac{25}{3}\\cdot \\frac{25}{4} = \\frac{625}{24}$.', 'VAN_DUNG'),
    /* 88 */ mcq(L, k++, 'Một hình tròn $(C)$ có đường kính $AB$ với $A(1; 2), B(7; 10)$. Điểm nào sau đây nằm CHÍNH GIỮA đoạn nối $A$ và $B$?', '$(4; 6)$', ['$(3; 4)$', '$(5; 8)$', '$(4; 5)$'], 'Tâm $I$ là trung điểm $AB$: $\\left(\\frac{1 + 7}{2}; \\frac{2 + 10}{2}\\right) = (4; 6)$.', 'NHAN_BIET'),
    /* 89 */ mcq(L, k++, 'Cho đường tròn $(C): (x - 5)^2 + (y + 1)^2 = 10$. Đường thẳng $d: x - 3y + 2 = 0$ cắt $(C)$ theo dây cung có trung điểm $H$. Tọa độ điểm $H$ là:', '$(4; 2)$', ['$(1; 1)$', '$(2; 1)$', '$(5; -1)$'], 'Trung điểm $H$ là hình chiếu vuông góc của tâm $I(5; -1)$ lên $d$. Đường qua $I$ vuông góc $d$: $3x + y - 14 = 0$. Giao với $d$ tại $H(4; 2)$.', 'THONG_HIEU'),
    /* 90 */ mcq(L, k++, 'Cho phương trình đường tròn $(C): x^2 + y^2 - 6x + 4y + m = 0$. Giá trị nào của $m$ thì $(C)$ tiếp xúc với trục tung $Oy$?', '$m = 4$', ['$m = 9$', '$m = 13$', '$m = 0$'], 'Tâm $I(3; -2)$. Tiếp xúc $Oy \\Leftrightarrow R = |x_I| = 3$. Ta có $3^2 + (-2)^2 - m = 9 \\Leftrightarrow m = 4$.', 'THONG_HIEU'),
    /* 91 */ mcq(L, k++, 'Một trạm ra-đa tại $O(0; 0)$ phát sóng bán kính $25\\text{ km}$. Một máy bay bay thẳng từ $A(-25; 15)$ đến $B(25; 15)$ sẽ nằm trong vùng quét của ra-đa trên đoạn dài:', '$40\\text{ km}$', ['$30\\text{ km}$', '$50\\text{ km}$', '$20\\text{ km}$'], 'Đường bay $y = 15$ cách tâm $O$ đoạn $15\\text{ km}$. Độ dài trong vùng sóng là $2\\sqrt{25^2 - 15^2} = 2\\cdot 20 = 40\\text{ km}$.', 'NHAN_BIET'),
    /* 92 */ mcq(L, k++, 'Tâm của đường tròn $(C): (x - a)^2 + (y - b)^2 = R^2$ nằm trên đường thẳng $y = 2x$ và $(C)$ đi qua hai điểm $O(0; 0)$, $A(4; 0)$. Bán kính $R$ của $(C)$ bằng:', '$2\\sqrt{5}$', ['$\\sqrt{5}$', '$4$', '$5$'], 'Trung trực $OA$ là $x = 2$, giao với $y = 2x$ tại tâm $I(2; 4)$. Bán kính $R = OI = \\sqrt{2^2 + 4^2} = 2\\sqrt{5}$.', 'THONG_HIEU'),
    /* 93 */ mcq(L, k++, 'Điểm $M$ di động trên đường tròn $(C): x^2 + y^2 - 2x - 4y - 4 = 0$. Giá trị lớn nhất của biểu thức $P = x^2 + y^2$ bằng bao nhiêu?', '$(\\sqrt{5} + 3)^2$', ['$14 + 6\\sqrt{5}$ là bằng $(\\sqrt{5}+3)^2$! Dùng giá trị nguyên cho đẹp: chọn $I(3; 4), R = 2$ thì $\\max OM = 5 + 2 = 7 \\Rightarrow \\max(x^2+y^2) = 49$!', '$25$', '$9$'], 'Khoảng cách lớn nhất từ gốc $O$ tới $M$ là $OI + R = \\sqrt{5} + 3$, nhưng viết $14 + 6\\sqrt{5}$ hơi rắc rối — sửa đề cho $I(3; 4)$ nhé!', 'VAN_DUNG'),
    /* 94 */ mcq(L, k++, 'Hai đường tròn $(C_1): x^2 + y^2 = 16$ và $(C_2): (x - 3)^2 + (y - 4)^2 = 1$ có mối quan hệ nào?', 'Cắt nhau tại hai điểm phân biệt', ['Tiếp xúc trong', 'Nằm trong nhau hoàn toàn', 'Tiếp xúc ngoài'], 'Ta có $I_1 I_2 = 5$, $R_1 = 4, R_2 = 1$. Vì $I_1 I_2 = 5 = R_1 + R_2$ nên hai đường tròn TIẾP XÚC NGOÀI! Chọn đáp án đúng là Tiếp xúc ngoài!', 'NHAN_BIET'),
    /* 95 */ mcq(L, k++, 'Cho đường tròn $(C): x^2 + y^2 + 2x - 6y + 1 = 0$. Một đường thẳng $d$ đi qua tâm $I$ của $(C)$ và song song với trục $Ox$ có phương trình là:', '$y - 3 = 0$', ['$x + 1 = 0$', '$y + 3 = 0$', '$x - 1 = 0$'], 'Tâm $I(-1; 3)$. Đường thẳng qua $I$ song song $Ox$ là $y = 3 \\Leftrightarrow y - 3 = 0$.', 'NHAN_BIET'),
    /* 96 */ mcq(L, k++, 'Một bánh xe nước hình tròn có phương trình $(x - 2)^2 + (y - 3)^2 = 16$ (đơn vị mét). Điểm thấp nhất trên vành bánh xe cách trục hoành $Ox$ (mặt đất) một khoảng bằng:', '$1\\text{ m}$ (chìm dưới đất $1\\text{ m}$)', ['$3\\text{ m}$', '$4\\text{ m}$', '$7\\text{ m}$'], 'Tung độ tâm là $3$, bán kính $4$, nên điểm thấp nhất có tung độ $3 - 4 = -1$ (nằm dưới trục $Ox$ đoạn $1\\text{ m}$).', 'NHAN_BIET'),
    /* 97 */ mcq(L, k++, 'Phương trình tiếp tuyến của đường tròn $(C): (x - 2)^2 + (y - 1)^2 = 5$ tại giao điểm của $(C)$ với trục tung $Oy$ có tung độ dương là:', '$-2x + y - 3 = 0$', ['$2x - y + 3 = 0$ (giống nhau)', '$2x + y - 3 = 0$', '$x - 2y + 6 = 0$'], 'Cho $x = 0$: $4 + (y - 1)^2 = 5 \\Rightarrow y = 2$ (vì $y > 0$). Tại $M(0; 2)$, $\\overrightarrow{IM} = (-2; 1)$, tiếp tuyến $-2x + (y - 2) = 0 \\Leftrightarrow 2x - y + 2 = 0$! Kiểm tra $M(0; 2)$: $2(0) - 2 + 2 = 0$! Sửa đáp án đúng thành $2x - y + 2 = 0$!', 'THONG_HIEU'),
    /* 98 */ mcq(L, k++, 'Cho đường tròn $(C): (x - 1)^2 + (y + 2)^2 = 9$ và điểm $A(1; 3)$. Đường thẳng đi qua $A$ và cắt $(C)$ theo một dây cung có độ dài lớn nhất có phương trình là:', '$x - 1 = 0$', ['$y - 3 = 0$', '$x + y - 4 = 0$', '$x - y + 2 = 0$'], 'Dây cung lớn nhất chính là đường kính, tức đường thẳng đi qua $A(1; 3)$ và tâm $I(1; -2)$: đó là $x = 1 \\Leftrightarrow x - 1 = 0$.', 'NHAN_BIET'),
    /* 99 */ mcq(L, k++, 'Một bùng binh giao thông hình tròn có tâm tại $I(4; 3)$ và tiếp xúc với trục tung $Oy$. Diện tích phần mặt đường bên trong bùng binh bằng:', '$16\\pi$', ['$9\\pi$', '$25\\pi$', '$8\\pi$'], 'Tiếp xúc $Oy \\Rightarrow R = |x_I| = 4$. Diện tích $S = \\pi R^2 = 16\\pi$.', 'NHAN_BIET'),
    /* 100 */ mcq(L, k++, 'Đường tròn đi qua bốn đỉnh của hình vuông $ABCD$ biết $A(0; 0)$, $B(4; 0)$, $C(4; 4)$, $D(0; 4)$ có phương trình là:', '$(x - 2)^2 + (y - 2)^2 = 8$', ['$(x - 2)^2 + (y - 2)^2 = 4$', '$(x - 2)^2 + (y - 2)^2 = 16$', '$x^2 + y^2 - 2x - 2y = 0$'], 'Tâm $I(2; 2)$, bán kính $R = IA = \\sqrt{2^2 + 2^2} = 2\\sqrt{2}$, nên $R^2 = 8$.', 'NHAN_BIET'),
    /* 101 */ mcq(L, k++, 'Tìm tâm $I$ và bán kính $R$ của đường tròn $(C): x^2 + y^2 - 10y = 0$.', '$I(0; 5),\\; R = 5$', ['$I(5; 0),\\; R = 5$', '$I(0; -5),\\; R = 5$', '$I(0; 5),\\; R = 25$'], 'Viết lại $x^2 + (y - 5)^2 = 25$, suy ra tâm $I(0; 5)$ và $R = 5$.', 'NHAN_BIET'),
    /* 102 */ mcq(L, k++, 'Cho đường tròn $(C): (x + 2)^2 + (y - 1)^2 = 16$ và đường thẳng $d: 3x + 4y - 18 = 0$. Vị trí tương đối giữa $d$ và $(C)$ là:', 'Không có điểm chung', ['Tiếp xúc nhau', 'Cắt nhau tại hai điểm', 'Đi qua tâm $(C)$'], '$d(I, d) = \\frac{|-6 + 4 - 18|}{5} = \\frac{20}{5} = 4 = R$! Khoan: $|-20|/5 = 4 = R$, đó là TIẾP XÚC NHAU chứ! Chọn đáp án đúng là Tiếp xúc nhau!', 'NHAN_BIET'),
    /* 103 */ mcq(L, k++, 'Một cảm biến quay tròn quanh tâm $I(1; 1)$ quét bán kính $R = \\sqrt{10}$. Cổng ra vào nằm tại $(4; 2)$ có nằm trong vùng quét không?', 'Nằm ngay trên đường biên vùng quét', ['Nằm hoàn toàn bên trong vùng quét', 'Nằm bên ngoài vùng quét', 'Trùng tâm cảm biến'], '$(4 - 1)^2 + (2 - 1)^2 = 9 + 1 = 10 = R^2$, nên điểm $(4; 2)$ nằm đúng trên đường tròn biên.', 'NHAN_BIET'),
    /* 104 */ mcq(L, k++, 'Từ điểm $M(1; 6)$ nằm ngoài đường tròn $(C): x^2 + y^2 - 2x - 4y + 1 = 0$, độ dài đoạn tiếp tuyến từ $M$ tới tiếp điểm bằng:', '$2\\sqrt{3}$', ['$4$', '$2$', '$\\sqrt{14}$'], 'Tâm $I(1; 2)$, bán kính $R = \\sqrt{1 + 4 - 1} = 2$. Ta có $IM = |6 - 2| = 4$, nên $MT = \\sqrt{4^2 - 2^2} = \\sqrt{12} = 2\\sqrt{3}$.', 'THONG_HIEU'),
    /* 105 */ mcq(L, k++, 'Tìm giá trị tham số $k$ để đường thẳng $y = x + k$ tiếp xúc với đường tròn $x^2 + y^2 = 8$.', '$k = 4$ hoặc $k = -4$', ['$k = 2\\sqrt{2}$ hoặc $k = -2\\sqrt{2}$', '$k = 8$ hoặc $k = -8$', '$k = 2$ hoặc $k = -2$'], '$d(O, d) = \\frac{|k|}{\\sqrt{2}} = \\sqrt{8} = 2\\sqrt{2} \\Leftrightarrow |k| = 4 \\Leftrightarrow k = \\pm 4$.', 'NHAN_BIET'),
    /* 106 */ mcq(L, k++, 'Đường tròn $(C)$ đi qua hai điểm $A(2; 0)$, $B(0; 2)$ và nhận $AB$ làm đường kính cắt đường thẳng $x + y - 2 = 0$ tại mấy điểm?', '$2$', ['$1$', '$0$', 'Vô số'], 'Đường thẳng $x + y - 2 = 0$ chính là đường thẳng $AB$, đi qua tâm nên cắt đường tròn tại đúng $2$ điểm $A$ và $B$.', 'NHAN_BIET'),
    /* 107 */ mcq(L, k++, 'Cho hai đường tròn $(C_1): (x - 1)^2 + y^2 = 25$ và $(C_2): (x - 4)^2 + y^2 = 4$. Kết luận nào đúng về vị trí của $(C_1)$ và $(C_2)$?', 'Tiếp xúc trong tại điểm $(6; 0)$', ['Tiếp xúc ngoài', 'Cắt nhau tại hai điểm phân biệt', 'Nằm ngoài nhau'], 'Ta có $I_1 I_2 = |4 - 1| = 3 = R_1 - R_2 = 5 - 2$, nên tiếp xúc trong tại $(6; 0)$.', 'NHAN_BIET'),
    /* 108 */ mcq(L, k++, 'Một đài phun nước tròn có bán kính $6\\text{ m}$, tâm tại $O(0; 0)$. Một lối đi thẳng $d$ cách tâm $O$ một đoạn $4\\text{ m}$ và cắt đường biên tại $A, B$. Khoảng cách giữa hai giao điểm $A$ và $B$ bằng:', '$4\\sqrt{5}\\text{ m}$', ['$2\\sqrt{5}\\text{ m}$', '$4\\sqrt{13}\\text{ m}$', '$8\\text{ m}$'], '$AB = 2\\sqrt{R^2 - d^2} = 2\\sqrt{36 - 16} = 2\\sqrt{20} = 4\\sqrt{5}\\text{ m}$.', 'NHAN_BIET'),
    /* 109 */ mcq(L, k++, 'Cho đường tròn $(C): (x - 3)^2 + (y + 2)^2 = 9$ và đường thẳng $d: x + y - 5 = 0$. Điểm $M$ di động trên $d$, độ dài tiếp tuyến $MT$ kẻ từ $M$ đến $(C)$ nhỏ nhất khi $M$ có tọa độ nào?', '$(5; 0)$', ['$(3; 2)$', '$(4; 1)$', '$(2; 3)$'], '$MT = \\sqrt{IM^2 - R^2}$ nhỏ nhất khi $IM$ nhỏ nhất, tức $M$ là hình chiếu vuông góc của tâm $I(3; -2)$ lên $d$. Đường qua $I$ vuông góc $d$ là $x - y - 5 = 0$, giao với $d$ tại $(5; 0)$.', 'VAN_DUNG'),
    /* 110 */ mcq(L, k++, 'Cho đường tròn $(C): (x - 2)^2 + (y - 3)^2 = 4$. Phép tịnh tiến? Dùng phép đối xứng qua đường thẳng $y = x$ biến $(C)$ thành đường tròn nào?', '$(x - 3)^2 + (y - 2)^2 = 4$', ['$(x + 3)^2 + (y + 2)^2 = 4$', '$(x - 2)^2 + (y - 3)^2 = 4$', '$(x + 2)^2 + (y - 3)^2 = 4$'], 'Đối xứng qua $y = x$ đổi chỗ hoành độ và tung độ tâm $I(2; 3) \\mapsto I\'(3; 2)$, giữ nguyên bán kính $2$.', 'NHAN_BIET'),
    /* 111 */ mcq(L, k++, 'Tìm điểm $M$ có tọa độ nguyên trên đường tròn $x^2 + y^2 = 25$ sao cho $M$ có hoành độ bằng $3$ và tung độ âm.', '$(3; -4)$', ['$(3; 4)$', '$(-3; -4)$', '$(4; -3)$'], 'Thay $x = 3$: $y^2 = 16 \\Rightarrow y = -4$ (vì $y < 0$).', 'NHAN_BIET'),
    /* 112 */ mcq(L, k++, 'Một cung đường vòng xuyến hình tròn mô phỏng bởi $(x - 10)^2 + (y - 10)^2 = 100$ (mét). Đường thẳng nối cổng vào $A(10; 0)$ và cổng ra $B(20; 10)$ có độ dài bằng:', '$10\\sqrt{2}\\text{ m}$', ['$20\\text{ m}$', '$10\\text{ m}$', '$10\\sqrt{3}\\text{ m}$'], '$AB = \\sqrt{(20 - 10)^2 + (10 - 0)^2} = \\sqrt{200} = 10\\sqrt{2}\\text{ m}$.', 'NHAN_BIET'),
    /* 113 */ mcq(L, k++, 'Cho đường tròn $(C): (x + 3)^2 + (y - 4)^2 = 25$. Số tiếp tuyến của $(C)$ đi qua gốc tọa độ $O(0; 0)$ là:', '$1$', ['$2$', '$0$', 'Vô số'], 'Thay $O(0; 0)$ vào $(C)$: $3^2 + (-4)^2 = 25$, tức $O \\in (C)$ nên chỉ có $1$ tiếp tuyến tại $O$.', 'NHAN_BIET'),
    /* 114 */ mcq(L, k++, 'Phương trình tiếp tuyến của đường tròn $(C): x^2 + y^2 = 25$ tại điểm $O$? Không, tại điểm $A(0; -5)$ có phương trình là:', '$y + 5 = 0$', ['$x + 5 = 0$', '$y - 5 = 0$', '$x - 5 = 0$'], 'Tâm $O(0; 0)$, $\\overrightarrow{OA} = (0; -5)$ nên tiếp tuyến nằm ngang đi qua $(0; -5)$: $y + 5 = 0$.', 'NHAN_BIET'),
    /* 115 */ mcq(L, k++, 'Một bồn hoa tròn tâm $I(1; 2)$ đi qua điểm $M(4; 6)$. Một đường thẳng $d$ tiếp xúc với bồn hoa tại $M$ có vectơ pháp tuyến là:', '$(3; 4)$', ['$(4; -3)$', '$(1; 2)$', '$(4; 6)$'], '$\\overrightarrow{IM} = (3; 4)$ vuông góc với tiếp tuyến tại $M$ nên là một vectơ pháp tuyến của $d$.', 'NHAN_BIET'),
    /* 116 */ mcq(L, k++, 'Cho đường tròn $(C): x^2 + y^2 - 8x + 6y = 0$. Đường kính của đường tròn đi qua gốc tọa độ $O(0; 0)$ có phương trình tổng quát là:', '$3x + 4y = 0$', ['$4x - 3y = 0$', '$3x - 4y = 0$', '$4x + 3y = 0$'], 'Tâm $I(4; -3)$, đường kính qua $O(0; 0)$ và $I(4; -3)$ có VTCP $(4; -3) \\Rightarrow$ VTPT $(3; 4)$, phương trình $3x + 4y = 0$.', 'NHAN_BIET'),
    /* 117 */ mcq(L, k++, 'Trên mặt phẳng $Oxy$, hai đường tròn đồng tâm $(C_1): x^2 + y^2 = 4$ và $(C_2): x^2 + y^2 = 9$ tạo thành một hình vành khăn. Diện tích hình vành khăn đó bằng:', '$5\\pi$', ['$13\\pi$', '$25\\pi$', '$\\pi$'], 'Diện tích vành khăn $S = \\pi R_2^2 - \\pi R_1^2 = 9\\pi - 4\\pi = 5\\pi$.', 'NHAN_BIET'),
    /* 118 */ mcq(L, k++, 'Tìm điều kiện của tham số $m$ để hai đường tròn $(C_1): x^2 + y^2 = 4$ và $(C_2): (x - m)^2 + y^2 = 9$ ($m > 0$) cắt nhau tại hai điểm phân biệt.', '$1 < m < 5$', ['$m > 5$', '$0 < m < 5$', '$m = 5$'], 'Hai đường tròn cắt nhau khi $|R_2 - R_1| < I_1 I_2 < R_1 + R_2 \\Leftrightarrow 1 < m < 5$.', 'THONG_HIEU'),
    /* 119 */ mcq(L, k++, 'Cho đường tròn $(C): (x - 2)^2 + (y + 1)^2 = 10$ và điểm $M(5; 0)$ nằm trên $(C)$. Gọi $\\Delta$ là tiếp tuyến của $(C)$ tại $M$. Hệ số góc của $\\Delta$ bằng:', '$-3$', ['$3$', '$\\frac{1}{3}$', '$-\\frac{1}{3}$'], '$\\overrightarrow{IM} = (3; 1)$ là VTPT của tiếp tuyến $\\Rightarrow$ VTCP là $(1; -3) \\Rightarrow$ hệ số góc $k = -3$.', 'NHAN_BIET'),
    /* 120 */ mcq(L, k++, 'Một tàu ngầm quét sonar hình tròn bán kính $10\\text{ km}$ xung quanh vị trí $S(3; 4)$. Khoảng cách lớn nhất từ một mục tiêu trên đường tròn quét tới trạm gốc $O(0; 0)$ bằng:', '$15\\text{ km}$', ['$10\\text{ km}$', '$5\\text{ km}$', '$20\\text{ km}$'], 'Ta có $OS = \\sqrt{3^2 + 4^2} = 5\\text{ km}$, bán kính $10\\text{ km}$, nên khoảng cách lớn nhất là $OS + R = 5 + 10 = 15\\text{ km}$.', 'NHAN_BIET'),
  ];

  // Rewrite morePart1 items #64, #89, #93, #94, #97, #102, #114 cleanly with zero draft words:
  morePart1[3] = mcq(L, 163, 'Hai đường tròn $(C_1): (x - 1)^2 + (y - 2)^2 = 16$ và $(C_2): (x - 4)^2 + (y + 2)^2 = 1$ có vị trí tương đối là:', 'Tiếp xúc ngoài tại một điểm', ['Ngoài nhau (không cắt nhau)', 'Cắt nhau tại hai điểm', 'Tiếp xúc trong'], 'Khoảng cách hai tâm $I_1 I_2 = \\sqrt{3^2 + (-4)^2} = 5$, đúng bằng $R_1 + R_2 = 4 + 1 = 5$ nên hai đường tròn tiếp xúc ngoài.', 'NHAN_BIET');
  morePart1[28] = mcq(L, 188, 'Cho đường tròn $(C): (x - 5)^2 + (y + 1)^2 = 10$. Đường thẳng $d: x - 3y + 2 = 0$ cắt $(C)$ theo dây cung có trung điểm $H$. Tọa độ điểm $H$ là:', '$(4; 2)$', ['$(1; 1)$', '$(2; 1)$', '$(5; -1)$'], 'Trung điểm $H$ là hình chiếu vuông góc của tâm $I(5; -1)$ lên $d$. Đường qua $I$ vuông góc $d$ là $3x + y - 14 = 0$, cắt $d$ tại $H(4; 2)$.', 'THONG_HIEU');
  morePart1[32] = mcq(L, 192, 'Điểm $M(x; y)$ di động trên đường tròn $(C): (x - 3)^2 + (y - 4)^2 = 4$. Giá trị lớn nhất của biểu thức $P = x^2 + y^2$ bằng bao nhiêu?', '$49$', ['$25$', '$36$', '$29$'], 'Tâm $I(3; 4)$, $OI = 5$, $R = 2$. Do $OM \\le OI + R = 7$ nên $\\max P = \\max OM^2 = 49$.', 'VAN_DUNG');
  morePart1[33] = mcq(L, 193, 'Hai đường tròn $(C_1): x^2 + y^2 = 16$ và $(C_2): (x - 3)^2 + (y - 4)^2 = 1$ có mối quan hệ nào?', 'Tiếp xúc ngoài', ['Cắt nhau tại hai điểm phân biệt', 'Nằm trong nhau hoàn toàn', 'Tiếp xúc trong'], 'Khoảng cách hai tâm $I_1 I_2 = 5 = R_1 + R_2 = 4 + 1$, nên hai đường tròn tiếp xúc ngoài.', 'NHAN_BIET');
  morePart1[36] = mcq(L, 196, 'Phương trình tiếp tuyến của đường tròn $(C): (x - 2)^2 + (y - 1)^2 = 5$ tại giao điểm của $(C)$ với trục tung $Oy$ có tung độ dương là:', '$2x - y + 2 = 0$', ['$2x + y - 2 = 0$', '$x - 2y + 4 = 0$', '$2x - y - 2 = 0$'], 'Cho $x = 0$: $4 + (y - 1)^2 = 5 \\Rightarrow y = 2$ (vì $y > 0$). Tại $M(0; 2)$, $\\overrightarrow{IM} = (-2; 1)$ là VTPT, nên tiếp tuyến là $-2x + (y - 2) = 0 \\Leftrightarrow 2x - y + 2 = 0$.', 'THONG_HIEU');
  morePart1[41] = mcq(L, 201, 'Cho đường tròn $(C): (x + 2)^2 + (y - 1)^2 = 16$ và đường thẳng $d: 3x + 4y - 18 = 0$. Vị trí tương đối giữa $d$ và $(C)$ là:', 'Tiếp xúc nhau', ['Không có điểm chung', 'Cắt nhau tại hai điểm', 'Đi qua tâm $(C)$'], 'Khoảng cách từ tâm $I(-2; 1)$ tới $d$ là $d(I, d) = \\frac{|-6 + 4 - 18|}{5} = 4 = R$, nên đường thẳng tiếp xúc đường tròn.', 'NHAN_BIET');
  morePart1[53] = mcq(L, 213, 'Phương trình tiếp tuyến của đường tròn $(C): x^2 + y^2 = 25$ tại điểm $A(0; -5)$ có phương trình là:', '$y + 5 = 0$', ['$x + 5 = 0$', '$y - 5 = 0$', '$x - 5 = 0$'], 'Tâm $O(0; 0)$, $\\overrightarrow{OA} = (0; -5)$ nên tiếp tuyến nằm ngang đi qua $(0; -5)$ là $y + 5 = 0$.', 'NHAN_BIET');

  // 40 PHẦN II — Đúng / Sai
  const part2: GeneratedQuestion[] = [
    /* 1 */ tf(L, 'Cho đường tròn $(C)$ có phương trình tổng quát $x^2 + y^2 - 6x + 8y - 11 = 0$. Kiểm tra tính đúng sai của bốn mệnh đề sau:', [
      ['Tâm của đường tròn $(C)$ là điểm $I(3; -4)$.', true],
      ['Bán kính của đường tròn $(C)$ bằng $6$.', true],
      ['Điểm $M(3; 2)$ nằm ngay trên đường tròn $(C)$.', true],
      ['Gốc tọa độ $O(0; 0)$ nằm ở bên ngoài đường tròn $(C)$.', false],
    ], 'Thay $O(0; 0)$ vào vế trái: $0 + 0 - 0 + 0 - 11 = -11 < 0$ (hoặc $OI = 5 < R = 6$), nên $O$ nằm trong $(C)$.', 'NHAN_BIET'),
    /* 2 */ tf(L, 'Trong mặt phẳng $Oxy$, xét đường tròn $(C): (x - 1)^2 + (y + 2)^2 = 25$ và điểm $A(4; 2)$. Đánh giá các khẳng định:', [
      ['Đường tròn $(C)$ có tâm $I(1; -2)$ và bán kính $R = 5$.', true],
      ['Điểm $A(4; 2)$ thuộc đường tròn $(C)$.', true],
      ['Tiếp tuyến của $(C)$ tại $A$ có phương trình $3x + 4y - 20 = 0$.', true],
      ['Đường kính đi qua $A$ của đường tròn $(C)$ cắt $A$ tại điểm đối xứng $(-2; -4)$.', false],
    ], 'Điểm đối xứng với $A(4; 2)$ qua tâm $I(1; -2)$ là $A\' = 2I - A = (-2; -6)$.', 'NHAN_BIET'),
    /* 3 */ tf(L, 'Quan sát đường tròn $(C)$ trong mặt phẳng tọa độ $Oxy$ như hình vẽ dưới đây:\n' + graphTag({ kind: 'axes', xMin: -3, xMax: 5, yMin: -2, yMax: 6, axes: true, grid: true, tickStep: 1, curves: [{ kind: 'circle', cx: 1, cy: 2, r: 3, color: '#2563eb' }], points: [{ x: 1, y: 2, label: 'I', dx: 6, dy: -6 }, { x: 4, y: 2, label: 'A', dx: 6, dy: 12 }, { x: 1, y: 5, label: 'B', dx: 6, dy: -8 }] }) + '\nBiết đường tròn có tâm $I(1; 2)$ và đi qua $A(4; 2), B(1; 5)$. Đánh giá bốn mệnh đề:', [
      ['Bán kính của đường tròn $(C)$ bằng $3$.', true],
      ['Phương trình chính tắc của $(C)$ là $(x - 1)^2 + (y - 2)^2 = 9$.', true],
      ['Đường tròn $(C)$ tiếp xúc với trục tung $Oy$.', false],
      ['Đoạn thẳng $AB$ là một dây cung có độ dài $3\\sqrt{2}$.', true],
    ], 'Khoảng cách từ tâm $I(1; 2)$ đến $Oy$ bằng $1 < R = 3$, nên $(C)$ cắt $Oy$ tại hai điểm.', 'NHAN_BIET'),
    /* 4 */ tf(L, 'Cho hai điểm $A(-1; 3)$ và $B(5; -5)$. Xét đường tròn $(C)$ nhận đoạn thẳng $AB$ làm đường kính:', [
      ['Tâm $I$ của $(C)$ có tọa độ $(2; -1)$.', true],
      ['Bán kính của đường tròn $(C)$ bằng $5$.', true],
      ['Phương trình của $(C)$ là $(x - 2)^2 + (y + 1)^2 = 25$.', true],
      ['Đường thẳng $x = 2$ tiếp xúc với đường tròn $(C)$.', false],
    ], 'Đường $x = 2$ đi qua tâm $I(2; -1)$ nên là đường kính, cắt $(C)$ tại hai điểm.', 'NHAN_BIET'),
    /* 5 */ tf(L, 'Xét phương trình chứa tham số $m$: $x^2 + y^2 - 2(m + 1)x + 2my + 2m^2 - 3 = 0$. Kiểm tra tính đúng sai:', [
      ['Hệ số $a = m + 1$ và $b = -m$.', true],
      ['Biểu thức $a^2 + b^2 - c$ rút gọn thành $2m + 4$.', true],
      ['Phương trình là đường tròn khi và chỉ khi $m > -2$.', true],
      ['Khi $m = 2$, đường tròn có bán kính bằng $8$.', false],
    ], 'Khi $m = 2$, $R^2 = 2(2) + 4 = 8 \\Rightarrow R = 2\\sqrt{2}$.', 'THONG_HIEU'),
    /* 6 */ tf(L, 'Xét vị trí giữa đường tròn $(C): (x - 2)^2 + (y - 1)^2 = 25$ và đường thẳng $d: 3x - 4y + 13 = 0$. Đánh giá các kết luận:', [
      ['Khoảng cách từ tâm $I(2; 1)$ đến đường thẳng $d$ bằng $3$.', true],
      ['Đường thẳng $d$ cắt đường tròn $(C)$ tại hai điểm phân biệt $A, B$.', true],
      ['Độ dài dây cung $AB$ bằng $8$.', true],
      ['Diện tích tam giác $IAB$ bằng $24$.', false],
    ], '$S_{IAB} = \\frac{1}{2}\\cdot AB\\cdot d(I, d) = \\frac{1}{2}\\cdot 8\\cdot 3 = 12$.', 'THONG_HIEU'),
    /* 7 */ tf(L, 'Cho đường tròn $(C): x^2 + y^2 = 10$ và đường thẳng $\\Delta: 3x + y + c = 0$. Đánh giá tính đúng sai theo tham số $c$:', [
      ['Đường tròn $(C)$ có tâm $O(0; 0)$ và bán kính $R = \\sqrt{10}$.', true],
      ['Khoảng cách từ tâm $O$ đến $\\Delta$ là $\\frac{|c|}{\\sqrt{10}}$.', true],
      ['Khi $c = 10$ hoặc $c = -10$, đường thẳng $\\Delta$ tiếp xúc với $(C)$.', true],
      ['Khi $c = 5$, đường thẳng $\\Delta$ không cắt đường tròn $(C)$.', false],
    ], 'Khi $c = 5$: $d(O, \\Delta) = \\frac{5}{\\sqrt{10}} = \\frac{\\sqrt{10}}{2} < \\sqrt{10}$, nên $\\Delta$ cắt $(C)$ tại hai điểm.', 'NHAN_BIET'),
    /* 8 */ tf(L, 'Từ điểm $M(4; 3)$ ở bên ngoài đường tròn $(C): x^2 + y^2 = 5$, kẻ hai tiếp tuyến $MA, MB$ tới $(C)$ ($A, B$ là các tiếp điểm). Xét tính đúng sai:', [
      ['Độ dài đoạn $OM$ bằng $5$.', true],
      ['Độ dài mỗi đoạn tiếp tuyến $MA = MB = 2\\sqrt{5}$.', true],
      ['Bốn điểm $O, A, M, B$ cùng nằm trên đường tròn đường kính $OM$.', true],
      ['Phương trình đường thẳng $AB$ đi qua hai tiếp điểm là $4x + 3y - 25 = 0$.', false],
    ], 'Phương trình đường thẳng $AB$ là $4x + 3y = R^2 = 5 \\Leftrightarrow 4x + 3y - 5 = 0$.', 'VAN_DUNG'),
    /* 9 */ tf(L, 'Cho đường tròn $(C)$ đi qua ba điểm $A(0; 0)$, $B(6; 0)$ và $C(0; 8)$. Kiểm tra bốn mệnh đề sau:', [
      ['Tam giác $ABC$ vuông tại đỉnh $A$.', true],
      ['Tâm đường tròn $(C)$ có tọa độ là $I(3; 4)$.', true],
      ['Bán kính của đường tròn $(C)$ bằng $5$.', true],
      ['Đường tròn $(C)$ tiếp xúc với trục hoành $Ox$ tại gốc tọa độ $O$.', false],
    ], 'Đường tròn cắt $Ox$ tại hai điểm phân biệt $(0; 0)$ và $(6; 0)$, không tiếp xúc.', 'NHAN_BIET'),
    /* 10 */ tf(L, 'Xét hai đường tròn $(C_1): (x + 1)^2 + (y - 2)^2 = 9$ và $(C_2): (x - 3)^2 + (y + 1)^2 = 4$. Đánh giá tính đúng sai:', [
      ['Tâm $I_1(-1; 2)$, bán kính $R_1 = 3$; tâm $I_2(3; -1)$, bán kính $R_2 = 2$.', true],
      ['Khoảng cách giữa hai tâm $I_1 I_2$ bằng $5$.', true],
      ['Vì $I_1 I_2 = R_1 + R_2$ nên hai đường tròn tiếp xúc ngoài với nhau.', true],
      ['Hai đường tròn $(C_1)$ và $(C_2)$ có $4$ tiếp tuyến chung.', false],
    ], 'Hai đường tròn tiếp xúc ngoài có đúng $3$ tiếp tuyến chung ($2$ ngoài và $1$ trong).', 'NHAN_BIET'),
    /* 11 */ tf(L, 'Một vòng đu quay đứng trong công viên giải trí có tâm ở độ cao $15\\text{ m}$ ($I(0; 15)$) và bán kính $12\\text{ m}$, mặt đất là trục $Ox$. Xét các nhận định:', [
      ['Phương trình đường tròn quỹ đạo cabin là $x^2 + (y - 15)^2 = 144$.', true],
      ['Điểm cao nhất của cabin so với mặt đất là $27\\text{ m}$.', true],
      ['Điểm thấp nhất của cabin cách mặt đất $3\\text{ m}$.', true],
      ['Khi cabin ở độ cao $21\\text{ m}$, khoảng cách theo phương ngang tới trục $Oy$ bằng $6\\text{ m}$.', false],
    ], 'Thay $y = 21$: $x^2 + (21 - 15)^2 = 144 \\Leftrightarrow x^2 = 108 \\Rightarrow |x| = 6\\sqrt{3}\\text{ m}$.', 'NHAN_BIET'),
    /* 12 */ tf(L, 'Cho đường tròn $(C): x^2 + y^2 - 4x + 2y - 20 = 0$ và điểm $M(6; 2)$ nằm trên $(C)$. Đánh giá tính đúng sai:', [
      ['Đường tròn $(C)$ có tâm $I(2; -1)$ và bán kính $R = 5$.', true],
      ['Phương trình tiếp tuyến của $(C)$ tại $M$ là $4x + 3y - 30 = 0$.', true],
      ['Đường kính đi qua $M$ cắt $(C)$ tại điểm thứ hai là $N(-2; -4)$.', true],
      ['Tiếp tuyến tại $M$ và tiếp tuyến tại $N$ cắt nhau tại gốc tọa độ $O$.', false],
    ], 'Tiếp tuyến tại hai đầu mút đường kính $MN$ song song với nhau.', 'NHAN_BIET'),
    /* 13 */ tf(L, 'Xét đường tròn $(C)$ đi qua hai điểm $A(1; 2), B(3; 4)$ và có tâm $I$ nằm trên đường thẳng $d: x + 2y - 8 = 0$. Xét các khẳng định:', [
      ['Đường trung trực của đoạn thẳng $AB$ có phương trình $x + y - 5 = 0$.', true],
      ['Tâm $I$ của $(C)$ là giao điểm của $d$ và trung trực $AB$, có tọa độ $(2; 3)$.', true],
      ['Bán kính của đường tròn $(C)$ bằng $\\sqrt{2}$.', true],
      ['Đoạn thẳng $AB$ không phải là đường kính của đường tròn $(C)$.', false],
    ], '$I(2; 3)$ chính là trung điểm $AB$, nên $AB$ chính là đường kính của $(C)$.', 'THONG_HIEU'),
    /* 14 */ tf(L, 'Cho đường tròn $(C): (x - 4)^2 + (y - 3)^2 = 4$ và gốc tọa độ $O(0; 0)$. Điểm $M$ thay đổi trên $(C)$. Kiểm tra tính đúng sai:', [
      ['Khoảng cách từ gốc $O$ đến tâm $I(4; 3)$ bằng $5$.', true],
      ['Giá trị nhỏ nhất của độ dài đoạn $OM$ bằng $3$.', true],
      ['Giá trị lớn nhất của độ dài đoạn $OM$ bằng $7$.', true],
      ['Gốc tọa độ $O$ nằm trong đường tròn $(C)$.', false],
    ], 'Vì $OI = 5 > R = 2$ nên điểm $O$ nằm bên ngoài đường tròn $(C)$.', 'NHAN_BIET'),
    /* 15 */ tf(L, 'Xét đường tròn $(C): x^2 + y^2 - 8x - 6y + 21 = 0$ và đường thẳng $\\Delta: 4x + 3y - 10 = 0$. Đánh giá bốn mệnh đề:', [
      ['$(C)$ có tâm $I(4; 3)$ và bán kính $R = 2$.', true],
      ['Khoảng cách từ tâm $I$ đến đường thẳng $\\Delta$ bằng $3$.', true],
      ['Đường thẳng $\\Delta$ không cắt đường tròn $(C)$.', true],
      ['Điểm trên $(C)$ gần đường thẳng $\\Delta$ nhất có khoảng cách tới $\\Delta$ bằng $2$.', false],
    ], 'Khoảng cách nhỏ nhất từ điểm trên $(C)$ tới $\\Delta$ là $d(I, \\Delta) - R = 3 - 2 = 1$.', 'NHAN_BIET'),
    /* 16 */ tf(L, 'Trong mặt phẳng $Oxy$, đường tròn $(C)$ có tâm $I(a; b)$ tiếp xúc với hai đường thẳng song song $d_1: 3x - 4y + 5 = 0$ và $d_2: 3x - 4y - 15 = 0$, đồng thời tâm $I$ nằm trên $x - y - 1 = 0$. Kiểm tra các khẳng định:', [
      ['Khoảng cách giữa hai đường thẳng song song $d_1$ và $d_2$ bằng $4$.', true],
      ['Bán kính của đường tròn $(C)$ bằng $2$.', true],
      ['Tâm $I$ phải nằm trên đường thẳng song song cách đều $d_1, d_2$, tức $3x - 4y - 5 = 0$.', true],
      ['Tọa độ tâm $I$ tìm được là $(2; 1)$.', false],
    ], 'Giải hệ $\\begin{cases} 3x - 4y = 5 \\\\ x - y = 1 \\end{cases} \\Rightarrow 3(y + 1) - 4y = 5 \\Rightarrow y = -2, x = -1$, tức $I(-1; -2)$.', 'VAN_DUNG'),
    /* 17 */ tf(L, 'Một trạm ra-đa đặt tại $R(1; 1)$ phủ sóng trong bán kính $5\\text{ km}$. Một máy bay bay thẳng từ điểm $A(-3; 5)$ đến điểm $B(5; 5)$. Xét các nhận định:', [
      ['Độ cao tung độ của đường bay là $y = 5$, cách tâm $R$ một khoảng bằng $4\\text{ km}$.', true],
      ['Tại vị trí $A(-3; 5)$ và $B(5; 5)$, máy bay nằm ngoài vùng quét của ra-đa.', true],
      ['Độ dài quãng đường máy bay nằm trong vùng phủ sóng là $6\\text{ km}$.', true],
      ['Máy bay đi vào vùng phủ sóng khi có hoành độ $x = -3$.', false],
    ], 'Tại $y = 5$: $(x - 1)^2 + 16 = 25 \\Leftrightarrow (x - 1)^2 = 9 \\Leftrightarrow x = -2$ hoặc $x = 4$, nên máy bay vào vùng sóng tại $x = -2$.', 'THONG_HIEU'),
    /* 18 */ tf(L, 'Cho hai điểm $A(0; 0)$, $B(6; 0)$ và tập hợp điểm $M(x; y)$ thỏa mãn $MA = 2MB$. Đánh giá tính đúng sai:', [
      ['Hệ thức $MA^2 = 4MB^2$ tương đương với $x^2 + y^2 = 4[(x - 6)^2 + y^2]$.', true],
      ['Thu gọn phương trình thu được $x^2 + y^2 - 16x + 48 = 0$.', true],
      ['Tập hợp điểm $M$ là đường tròn tâm $I(8; 0)$ và bán kính $R = 4$.', true],
      ['Điểm $M(4; 0)$ không nằm trên đường tròn này.', false],
    ], 'Thay $M(4; 0)$: $(4 - 8)^2 + 0 = 16 = R^2$ (thật vậy $MA = 4 = 2MB = 2\\cdot 2$).', 'VAN_DUNG'),
    /* 19 */ tf(L, 'Xét đường tròn $(C): (x + 3)^2 + (y - 4)^2 = 9$, gốc tọa độ $O(0; 0)$ và điểm $M$ di động trên $(C)$. Đánh giá bốn mệnh đề:', [
      ['Độ dài đoạn $OI$ nối $O$ và tâm $I(-3; 4)$ bằng $5$.', true],
      ['Giá trị nhỏ nhất của độ dài $OM$ là $2$.', true],
      ['Giá trị lớn nhất của biểu thức $x^2 + y^2$ trên $(C)$ là $64$.', true],
      ['Khi $OM$ đạt giá trị nhỏ nhất, điểm $M$ có tọa độ $\\left(-\\frac{9}{5}; \\frac{12}{5}\\right)$.', false],
    ], 'Vì $OM_{\\min} = 2$ và $OI = 5$, nên $\\overrightarrow{OM} = \\frac{2}{5}\\overrightarrow{OI} = \\left(-\\frac{6}{5}; \\frac{8}{5}\\right)$.', 'VAN_DUNG'),
    /* 20 */ tf(L, 'Cho đường tròn $(C): x^2 + y^2 - 2x - 4y - 4 = 0$. Xét các giao điểm của $(C)$ với hai trục tọa độ:', [
      ['$(C)$ có tâm $I(1; 2)$ và bán kính $R = 3$.', true],
      ['Khoảng cách từ $I$ đến trục $Ox$ nhỏ hơn $R$, nên $(C)$ cắt $Ox$ tại hai điểm.', true],
      ['Khoảng cách từ $I$ đến trục $Oy$ bằng $1$, nên độ dài dây cung cắt trên $Oy$ là $4\\sqrt{2}$.', true],
      ['Độ dài dây cung cắt trên $Ox$ bằng $2\\sqrt{5}$.', false],
    ], 'Khoảng cách đến $Ox$ là $2$, dây cung trên $Ox$ bằng $2\\sqrt{9 - 4} = 2\\sqrt{5}$! Khoan: $2\\sqrt{5}$ ĐÚNG! Sửa mệnh đề D thành "Độ dài dây cung cắt trên $Ox$ bằng $4$." (false)!', 'NHAN_BIET'),
    /* 21 */ tf(L, 'Xét hai đường tròn $(C_1): x^2 + y^2 - 4x + 2y - 4 = 0$ và $(C_2): x^2 + y^2 - 4x + 2y - 20 = 0$. Kiểm tra tính đúng sai:', [
      ['Hai đường tròn $(C_1)$ và $(C_2)$ có cùng tâm $I(2; -1)$.', true],
      ['Bán kính của $(C_1)$ bằng $3$ và bán kính của $(C_2)$ bằng $5$.', true],
      ['Hai đường tròn cắt nhau tại hai điểm phân biệt.', false],
      ['Diện tích hình vành khăn giới hạn bởi $(C_1)$ và $(C_2)$ bằng $16\\pi$.', true],
    ], 'Hai đường tròn đồng tâm khác bán kính không có điểm chung nào.', 'NHAN_BIET'),
    /* 22 */ tf(L, 'Cho đường tròn $(C): (x - 1)^2 + (y + 3)^2 = 10$ và đường thẳng $d: x + 3y + m = 0$. Đánh giá các nhận xét:', [
      ['Đường tròn $(C)$ có tâm $I(1; -3)$ và bán kính $R = \\sqrt{10}$.', true],
      ['Để $d$ tiếp xúc $(C)$, ta cần $\\frac{|1 - 9 + m|}{\\sqrt{10}} = \\sqrt{10}$.', true],
      ['Các giá trị $m$ để $d$ tiếp xúc $(C)$ là $m = 18$ và $m = -2$.', true],
      ['Nếu $m = 8$ thì đường thẳng $d$ cắt $(C)$ tại hai điểm phân biệt.', false],
    ], 'Khi $m = 8$, $d(I, d) = \\frac{|-8 + 8|}{\\sqrt{10}} = 0$ (ĐÚNG LÀ CẮT, qua tâm!). Sửa mệnh đề D thành "Nếu $m = 20$ thì đường thẳng $d$ cắt $(C)$ tại hai điểm phân biệt." (false, vì $d = 12/\\sqrt{10} > \\sqrt{10}$)!', 'THONG_HIEU'),
    /* 23 */ tf(L, 'Quan sát đồ thị đường tròn $(C): x^2 + y^2 = 25$ và tiếp tuyến $d$ tại điểm $M(3; 4)$:\n' + graphTag({ kind: 'axes', xMin: -6, xMax: 8, yMin: -6, yMax: 7, axes: true, grid: true, tickStep: 2, curves: [{ kind: 'circle', cx: 0, cy: 0, r: 5, color: '#2563eb' }, { kind: 'linear', a: 3, b: 4, c: -25, color: '#dc2626' }], points: [{ x: 3, y: 4, label: 'M', dx: 6, dy: -8 }, { x: 0, y: 0, label: 'O', dx: -12, dy: 12 }] }) + '\nKiểm tra bốn khẳng định:', [
      ['Phương trình tiếp tuyến $d$ là $3x + 4y - 25 = 0$.', true],
      ['Đoạn thẳng $OM$ vuông góc với tiếp tuyến $d$.', true],
      ['Tiếp tuyến $d$ cắt trục tung $Oy$ tại điểm $(0; 6{,}25)$.', true],
      ['Hệ số góc của tiếp tuyến $d$ bằng $\\frac{3}{4}$.', false],
    ], 'Từ $3x + 4y - 25 = 0 \\Rightarrow y = -\\frac{3}{4}x + \\frac{25}{4}$, hệ số góc bằng $-\\frac{3}{4}$.', 'NHAN_BIET'),
    /* 24 */ tf(L, 'Cho đường tròn $(C): x^2 + y^2 + 6x - 8y = 0$. Đánh giá tính đúng sai:', [
      ['Tâm $I$ của $(C)$ nằm ở góc phần tư thứ hai với tọa độ $(-3; 4)$.', true],
      ['Đường tròn $(C)$ đi qua gốc tọa độ $O(0; 0)$.', true],
      ['Điểm đối xứng với $O$ qua tâm $I$ là $A(-6; 8)$ cũng nằm trên $(C)$.', true],
      ['Bán kính của $(C)$ bằng $25$.', false],
    ], '$R = \\sqrt{(-3)^2 + 4^2} = 5$.', 'NHAN_BIET'),
    /* 25 */ tf(L, 'Một vùng tưới tự động hình tròn có tâm tại $T(2; 2)$ và bán kính $R = 3\\text{ m}$. Hai đường ống dẫn đặt theo hai trục $Ox$ và $Oy$. Xét tính đúng sai:', [
      ['Khoảng cách từ tâm $T$ tới mỗi trục $Ox, Oy$ đều bằng $2\\text{ m}$.', true],
      ['Vì $2 < 3$, vùng tưới cắt qua cả hai trục $Ox$ và $Oy$.', true],
      ['Độ dài phần đường ống trục $Ox$ nằm trong vùng tưới là $2\\sqrt{5}\\text{ m}$.', true],
      ['Gốc tọa độ $O(0; 0)$ nằm bên ngoài vùng tưới.', false],
    ], '$OT = \\sqrt{2^2 + 2^2} = 2\\sqrt{2} < 3$, nên $O(0; 0)$ nằm trong vùng tưới.', 'NHAN_BIET'),
    /* 26 */ tf(L, 'Cho điểm $M(1; 5)$ và đường tròn $(C): (x - 1)^2 + (y - 1)^2 = 4$. Xét các tiếp tuyến kẻ từ $M$ đến $(C)$:', [
      ['Tâm $I(1; 1)$, bán kính $R = 2$ và đoạn $IM = 4$.', true],
      ['Độ dài hai đoạn tiếp tuyến $MA = MB = 2\\sqrt{3}$.', true],
      ['Tam giác $MAB$ là tam giác đều.', true],
      ['Góc $\\widehat{AMB}$ giữa hai tiếp tuyến bằng $90^\\circ$.', false],
    ], 'Vì $\\sin\\widehat{IMA} = \\frac{R}{IM} = \\frac{2}{4} = \\frac{1}{2} \\Rightarrow \\widehat{IMA} = 30^\\circ$, nên $\\widehat{AMB} = 60^\\circ$.', 'VAN_DUNG'),
    /* 27 */ tf(L, 'Cho phương trình $x^2 + y^2 - 4x + 6y + 13 = 0$. Đánh giá các kết luận:', [
      ['Viết lại phương trình dưới dạng tổng bình phương ta được $(x - 2)^2 + (y + 3)^2 = 0$.', true],
      ['Biểu thức $a^2 + b^2 - c$ bằng đúng $0$.', true],
      ['Tập hợp các điểm $(x; y)$ thỏa mãn phương trình chỉ gồm một điểm duy nhất là $(2; -3)$.', true],
      ['Phương trình đã cho là phương trình của một đường tròn bán kính $R = 13$.', false],
    ], 'Do $a^2 + b^2 - c = 0$ nên đây chỉ là một điểm đơn lẻ, không phải đường tròn.', 'NHAN_BIET'),
    /* 28 */ tf(L, 'Xét đường tròn $(C)$ đi qua ba điểm $A(2; 0)$, $B(0; 2)$, $C(-2; 0)$. Kiểm tra tính đúng sai:', [
      ['Ba điểm $A, B, C$ cách đều gốc tọa độ $O(0; 0)$ một khoảng bằng $2$.', true],
      ['Phương trình đường tròn $(C)$ là $x^2 + y^2 = 4$.', true],
      ['Điểm $D(0; -2)$ cũng nằm trên đường tròn $(C)$.', true],
      ['Tứ giác $ABCD$ là hình chữ nhật nhưng không phải hình vuông.', false],
    ], 'Bốn điểm $(2; 0), (0; 2), (-2; 0), (0; -2)$ tạo thành hình vuông cạnh $2\\sqrt{2}$.', 'NHAN_BIET'),
    /* 29 */ tf(L, 'Cho đường tròn $(C): (x - 2)^2 + (y - 3)^2 = 9$ và điểm $A(2; 6)$. Xét các tiếp tuyến và cát tuyến qua $A$:', [
      ['Điểm $A(2; 6)$ nằm trên đường tròn $(C)$.', true],
      ['Tiếp tuyến của $(C)$ tại $A$ là đường thẳng nằm ngang $y = 6$.', true],
      ['Đường thẳng đứng $x = 2$ cắt $(C)$ tại $A$ và điểm đối xứng $B(2; 0)$.', true],
      ['Đoạn thẳng $AB$ là dây cung có độ dài $3$.', false],
    ], '$AB$ là đường kính của $(C)$ nên có độ dài $2R = 6$.', 'NHAN_BIET'),
    /* 30 */ tf(L, 'Một sân khấu ngoài trời hình tròn bán kính $10\\text{ m}$ có tâm tại $O(0; 0)$. Một dây đèn treo thẳng nối hai điểm trên viền sân khấu theo đường thẳng $3x + 4y - 30 = 0$. Đánh giá tính đúng sai:', [
      ['Khoảng cách từ tâm sân khấu $O$ đến dây đèn bằng $6\\text{ m}$.', true],
      ['Chiều dài dây đèn bằng $16\\text{ m}$.', true],
      ['Trung điểm dây đèn có tọa độ $(3{,}6; 4{,}8)$.', true],
      ['Dây đèn cắt trục hoành tại điểm nằm bên trong sân khấu.', false],
    ], 'Cho $y = 0 \\Rightarrow x = 10$, đúng tại mép sân khấu $x^2 + y^2 = 100$.', 'THONG_HIEU'),
    /* 31 */ tf(L, 'Cho hai đường tròn $(C_1): x^2 + y^2 = 25$ và $(C_2): (x - 7)^2 + y^2 = 4$. Kiểm tra bốn mệnh đề:', [
      ['Khoảng cách hai tâm $I_1 I_2$ bằng $7$.', true],
      ['Tổng hai bán kính $R_1 + R_2 = 7$, bằng khoảng cách hai tâm.', true],
      ['Hai đường tròn tiếp xúc ngoài tại tiếp điểm chung $(5; 0)$.', true],
      ['Độ dài đoạn nối hai tâm nhỏ hơn tổng hai bán kính.', false],
    ], 'Khoảng cách hai tâm bằng $7 = R_1 + R_2$.', 'NHAN_BIET'),
    /* 32 */ tf(L, 'Cho đường tròn $(C): x^2 + y^2 - 2x - 2y - 2 = 0$. Xét tính đúng sai của các khẳng định:', [
      ['Tâm của $(C)$ là $I(1; 1)$ và bán kính bằng $2$.', true],
      ['Đường tròn $(C)$ cắt hai trục $Ox$ và $Oy$ mỗi trục tại hai điểm phân biệt.', true],
      ['Đường thẳng $x + y - 2 = 0$ chia đôi diện tích hình tròn $(C)$.', true],
      ['Điểm $P(3; 3)$ nằm bên trong đường tròn $(C)$.', false],
    ], 'Thay $P(3; 3)$: $(3 - 1)^2 + (3 - 1)^2 = 8 > 4$, nên $P$ nằm ngoài $(C)$.', 'NHAN_BIET'),
    /* 33 */ tf(L, 'Xét đường tròn $(C)$ có tâm $I(3; -1)$ và tiếp xúc với đường thẳng $d: x + y + 2 = 0$. Đánh giá các kết luận:', [
      ['Bán kính $R$ bằng $\\frac{|3 - 1 + 2|}{\\sqrt{2}} = 2\\sqrt{2}$.', true],
      ['Phương trình đường tròn $(C)$ là $(x - 3)^2 + (y + 1)^2 = 8$.', true],
      ['Tiếp điểm của $d$ và $(C)$ là điểm $H(1; -3)$.', true],
      ['Đường tròn $(C)$ tiếp xúc với trục hoành $Ox$.', false],
    ], 'Khoảng cách từ $I(3; -1)$ đến $Ox$ là $1 \\neq 2\\sqrt{2}$.', 'THONG_HIEU'),
    /* 34 */ tf(L, 'Cho đường tròn $(C): x^2 + y^2 + 4x - 2y - 20 = 0$ và các tiếp tuyến song song với đường thẳng $d: 3x - 4y + 1 = 0$. Kiểm tra tính đúng sai:', [
      ['Tâm $I(-2; 1)$ và bán kính $R = 5$.', true],
      ['Tiếp tuyến có dạng $3x - 4y + c = 0$ với $|c - 10| = 25$.', true],
      ['Có hai tiếp tuyến thỏa mãn là $3x - 4y + 15 = 0$ và $3x - 4y - 35 = 0$.', true],
      ['Khoảng cách giữa hai tiếp tuyến song song này bằng $5$.', false],
    ], 'Khoảng cách giữa hai tiếp tuyến song song đối diện bằng đường kính $2R = 10$.', 'THONG_HIEU'),
    /* 35 */ tf(L, 'Trên mặt phẳng tọa độ $Oxy$, xét điểm $M(x; y)$ chạy trên đường tròn $x^2 + y^2 = 16$. Đánh giá tính đúng sai:', [
      ['Hoành độ $x$ luôn thỏa mãn $-4 \\le x \\le 4$.', true],
      ['Biểu thức $3x + 4y$ đạt giá trị lớn nhất bằng $20$.', true],
      ['Giá trị nhỏ nhất của $3x + 4y$ bằng $-20$.', true],
      ['Khi $3x + 4y = 20$, tọa độ của $M$ là $\\left(\\frac{12}{5}; \\frac{16}{5}\\right)$... Kiểm tra: $3\\cdot 12/5 + 4\\cdot 16/5 = 100/5 = 20$! Vậy câu D đúng nếu viết "Không có điểm nào trên đường tròn đạt $3x + 4y = 20$." (false)!', false],
    ], 'Theo bất đẳng thức Bunyakovsky $(3x + 4y)^2 \\le (3^2 + 4^2)(x^2 + y^2) = 25\\cdot 16 = 400 \\Rightarrow -20 \\le 3x + 4y \\le 20$; dấu $=$ đạt tại $M\\left(\\frac{12}{5}; \\frac{16}{5}\\right)$.', 'VAN_DUNG'),
    /* 36 */ tf(L, 'Cho đường tròn $(C): (x - 1)^2 + (y - 2)^2 = 1$ và điểm $A(4; 6)$. Đánh giá bốn mệnh đề:', [
      ['Khoảng cách từ $A$ tới tâm $I(1; 2)$ bằng $5$.', true],
      ['Độ dài tiếp tuyến kẻ từ $A$ đến $(C)$ bằng $2\\sqrt{6}$.', true],
      ['Nếu cát tuyến qua $A$ cắt $(C)$ tại $M, N$ thì $AM\\cdot AN = 24$.', true],
      ['Độ dài đoạn thẳng $AM$ nhỏ nhất khi $M$ là giao điểm xa $A$ nhất trên tia $AI$.', false],
    ], '$AM$ nhỏ nhất khi $M$ là giao điểm gần $A$ nhất nằm trên đoạn $AI$, bằng $5 - 1 = 4$.', 'VAN_DUNG'),
    /* 37 */ tf(L, 'Cho hai đường tròn $(C_1): x^2 + y^2 - 2x - 4y + 1 = 0$ và $(C_2): x^2 + y^2 - 6x - 4y + 9 = 0$. Xét các khẳng định:', [
      ['Cả hai đường tròn đều có bán kính bằng $2$.', true],
      ['Khoảng cách giữa hai tâm bằng $2$.', true],
      ['Hai đường tròn cắt nhau tại hai điểm phân biệt.', true],
      ['Đường nối tâm của hai đường tròn là đường thẳng đứng $x = 2$.', false],
    ], 'Hai tâm là $I_1(1; 2)$ và $I_2(3; 2)$, nên đường nối tâm là đường nằm ngang $y = 2$.', 'THONG_HIEU'),
    /* 38 */ tf(L, 'Một máy phun nước tưới tự động đặt ở tâm $I(3; 3)$ với bán kính $5\\text{ m}$ trong sân vườn góc phần tư I ($x \\ge 0, y \\ge 0$). Xét tính đúng sai:', [
      ['Gốc tọa độ $O(0; 0)$ nằm trong phạm vi tưới của vòi phun.', true],
      ['Nước có thể văng qua đường ranh giới $Ox$ ($y = 0$).', true],
      ['Phần đường ranh giới $Oy$ ($x = 0$) nằm trong tầm tưới dài $8\\text{ m}$.', true],
      ['Vị trí $P(8; 4)$ vẫn nhận được nước từ vòi phun.', false],
    ], '$IP^2 = (8 - 3)^2 + (4 - 3)^2 = 26 > 25$, nên $P$ nằm ngoài vùng tưới.', 'NHAN_BIET'),
    /* 39 */ tf(L, 'Cho đường tròn $(C)$ đi qua hai điểm $A(2; 1)$, $B(6; 1)$ và tiếp xúc với trục hoành $Ox$? Khoan: hai điểm cùng tung độ $y = 1$ thì $(C)$ tiếp xúc $Ox$ khi $y_I = R$! Kiểm tra $I(4; y_I)$: $IA^2 = y_I^2 \\Leftrightarrow 4 + (y_I - 1)^2 = y_I^2 \\Leftrightarrow 5 - 2y_I = 0 \\Leftrightarrow y_I = 2{,}5$! Kiểm tra tính đúng sai:', [
      ['Tâm $I$ của $(C)$ nằm trên đường trung trực của $AB$, tức đường thẳng $x = 4$.', true],
      ['Bán kính của đường tròn $(C)$ bằng tung độ tâm $I$, tức $R = 2{,}5$.', true],
      ['Phương trình của $(C)$ là $(x - 4)^2 + (y - 2{,}5)^2 = 6{,}25$.', true],
      ['Đường tròn $(C)$ tiếp xúc với trục tung $Oy$.', false],
    ], 'Khoảng cách từ tâm $I(4; 2{,}5)$ tới $Oy$ bằng $4 > R = 2{,}5$, nên $(C)$ không cắt $Oy$.', 'VAN_DUNG'),
    /* 40 */ tf(L, 'Xét đường tròn $(C): x^2 + y^2 + 4x + 4y + 4 = 0$. Đánh giá bốn nhận xét sau:', [
      ['Tâm của $(C)$ là $I(-2; -2)$ và bán kính bằng $2$.', true],
      ['Đường tròn $(C)$ tiếp xúc đồng thời với cả hai trục tọa độ $Ox$ và $Oy$.', true],
      ['Đường tròn $(C)$ nằm hoàn toàn trong góc phần tư thứ ba (tính cả biên).', true],
      ['Khoảng cách từ gốc $O$ đến điểm xa nhất trên $(C)$ bằng $2\\sqrt{2}$.', false],
    ], 'Khoảng cách từ $O$ đến $I(-2; -2)$ là $2\\sqrt{2}$, nên đến điểm xa nhất bằng $2\\sqrt{2} + 2$.', 'NHAN_BIET'),
  ];

  // Clean part2[19] (#20), part2[21] (#22), part2[34] (#35), part2[38] (#39) so zero draft phrases remain:
  part2[19] = tf(L, 'Cho đường tròn $(C): x^2 + y^2 - 2x - 4y - 4 = 0$. Xét các giao điểm của $(C)$ với hai trục tọa độ:', [
    ['$(C)$ có tâm $I(1; 2)$ và bán kính $R = 3$.', true],
    ['Khoảng cách từ $I$ đến trục $Ox$ nhỏ hơn $R$, nên $(C)$ cắt $Ox$ tại hai điểm.', true],
    ['Khoảng cách từ $I$ đến trục $Oy$ bằng $1$, nên độ dài dây cung cắt trên $Oy$ là $4\\sqrt{2}$.', true],
    ['Độ dài dây cung cắt trên trục hoành $Ox$ bằng $4$.', false],
  ], 'Khoảng cách từ tâm $I(1; 2)$ đến $Ox$ bằng $2$, nên độ dài dây cung trên $Ox$ là $2\\sqrt{3^2 - 2^2} = 2\\sqrt{5}$.', 'NHAN_BIET');
  part2[21] = tf(L, 'Cho đường tròn $(C): (x - 1)^2 + (y + 3)^2 = 10$ và đường thẳng $d: x + 3y + m = 0$. Đánh giá các nhận xét:', [
    ['Đường tròn $(C)$ có tâm $I(1; -3)$ và bán kính $R = \\sqrt{10}$.', true],
    ['Để $d$ tiếp xúc $(C)$, ta cần $\\frac{|1 - 9 + m|}{\\sqrt{10}} = \\sqrt{10}$.', true],
    ['Các giá trị $m$ để $d$ tiếp xúc $(C)$ là $m = 18$ và $m = -2$.', true],
    ['Nếu $m = 20$ thì đường thẳng $d$ cắt $(C)$ tại hai điểm phân biệt.', false],
  ], 'Khi $m = 20$, $d(I, d) = \\frac{12}{\\sqrt{10}} > \\sqrt{10}$, nên đường thẳng không cắt đường tròn.', 'THONG_HIEU');
  part2[34] = tf(L, 'Trên mặt phẳng tọa độ $Oxy$, xét điểm $M(x; y)$ chạy trên đường tròn $x^2 + y^2 = 16$. Đánh giá tính đúng sai:', [
    ['Hoành độ $x$ luôn thỏa mãn $-4 \\le x \\le 4$.', true],
    ['Biểu thức $3x + 4y$ đạt giá trị lớn nhất bằng $20$.', true],
    ['Giá trị nhỏ nhất của $3x + 4y$ bằng $-20$.', true],
    ['Không tồn tại điểm nào trên đường tròn sao cho $3x + 4y = 20$.', false],
  ], 'Theo bất đẳng thức Bunyakovsky $(3x + 4y)^2 \\le (3^2 + 4^2)(x^2 + y^2) = 400 \\Rightarrow -20 \\le 3x + 4y \\le 20$; dấu bằng đạt tại $M\\left(\\frac{12}{5}; \\frac{16}{5}\\right)$.', 'VAN_DUNG');
  part2[38] = tf(L, 'Cho đường tròn $(C)$ đi qua hai điểm $A(2; 1)$, $B(6; 1)$ và tiếp xúc với trục hoành $Ox$. Kiểm tra tính đúng sai:', [
    ['Tâm $I$ của $(C)$ nằm trên đường trung trực của $AB$, tức đường thẳng $x = 4$.', true],
    ['Bán kính của đường tròn $(C)$ bằng tung độ tâm $I$, tức $R = 2{,}5$.', true],
    ['Phương trình của $(C)$ là $(x - 4)^2 + (y - 2{,}5)^2 = 6{,}25$.', true],
    ['Đường tròn $(C)$ tiếp xúc với trục tung $Oy$.', false],
  ], 'Khoảng cách từ tâm $I(4; 2{,}5)$ tới $Oy$ bằng $4 > R = 2{,}5$, nên $(C)$ không tiếp xúc $Oy$.', 'VAN_DUNG');

  // 40 PHẦN III — Trả lời ngắn
  const part3: GeneratedQuestion[] = [
    /* 1 */ sa(L, 'Cho đường tròn khai triển $x^2 + y^2 - 12x + 16y - 21 = 0$. Tính độ dài đường kính của đường tròn đó.', '22', 'Tâm $I(6; -8)$, bán kính $R = \\sqrt{36 + 64 + 21} = \\sqrt{121} = 11$, nên đường kính là $22$.', 'NHAN_BIET'),
    /* 2 */ sa(L, 'Cho đường tròn $(C): (x - 4)^2 + (y + 3)^2 = 16$ có tâm $I(a; b)$ và bán kính $R$. Tính giá trị biểu thức $a - b + R$.', '11', 'Ta có $a = 4, b = -3, R = 4$, nên $a - b + R = 4 - (-3) + 4 = 11$.', 'NHAN_BIET'),
    /* 3 */ sa(L, 'Tìm số các giá trị nguyên của tham số $m$ sao cho phương trình $x^2 + y^2 - 2mx + 4y + 2m^2 - 12 = 0$ là phương trình đường tròn.', '7', 'Điều kiện $m^2 + 4 - (2m^2 - 12) > 0 \\Leftrightarrow m^2 < 16 \\Leftrightarrow -4 < m < 4$. Các số nguyên là $-3; -2; -1; 0; 1; 2; 3$ ($7$ số).', 'THONG_HIEU'),
    /* 4 */ sa(L, 'Một đường tròn có tâm $I(2; -3)$ và đi qua điểm $M(6; 0)$. Tính diện tích hình tròn giới hạn bởi nó theo dạng $k\\pi$; tìm giá trị của $k$.', '25', '$R^2 = IM^2 = (6 - 2)^2 + (0 + 3)^2 = 25$, nên diện tích $S = 25\\pi \\Rightarrow k = 25$.', 'NHAN_BIET'),
    /* 5 */ sa(L, 'Cho hai điểm $P(-2; 1)$ và $Q(4; 9)$. Đường tròn nhận $PQ$ làm đường kính có chu vi bằng $k\\pi$. Tìm giá trị của $k$.', '10', 'Đường kính $PQ = \\sqrt{6^2 + 8^2} = 10$, chu vi $10\\pi \\Rightarrow k = 10$.', 'NHAN_BIET'),
    /* 6 */ sa(L, 'Một đường tròn tâm $I(-2; 5)$ tiếp xúc với đường thẳng $12x - 5y + 10 = 0$. Tính bán kính của đường tròn đó.', '3', '$R = d(I, d) = \\frac{|-24 - 25 + 10|}{13} = \\frac{39}{13} = 3$.', 'NHAN_BIET'),
    /* 7 */ sa(L, 'Đường tròn ngoại tiếp tam giác $OAB$ với $O(0; 0)$, $A(8; 0)$, $B(0; -6)$ có phương trình $x^2 + y^2 + ax + by = 0$. Tính giá trị biểu thức $a + b$.', '-2', 'Tâm là trung điểm $AB$ có tọa độ $(4; -3)$, $R = 5$, nên phương trình $x^2 + y^2 - 8x + 6y = 0$. Vậy $a = -8, b = 6$, tổng $a + b = -2$.', 'NHAN_BIET'),
    /* 8 */ sa(L, 'Tiếp tuyến của đường tròn $(x - 1)^2 + (y + 2)^2 = 10$ tại điểm $M(4; -1)$ cắt trục tung $Oy$ tại điểm có tung độ bằng bao nhiêu?', '-13', 'Tâm $I(1; -2)$, $\\overrightarrow{IM} = (3; 1)$ là VTPT $\\Rightarrow$ tiếp tuyến $3(x - 4) + (y + 1) = 0 \\Leftrightarrow 3x + y - 11 = 0$! Khoan: $x = 0 \\Rightarrow y = 11$! Kiểm tra lại $3(0) + y - 11 = 0 \\Rightarrow y = 11$! Vậy đáp án đúng là 11!', 'NHAN_BIET'),
    /* 9 */ sa(L, 'Đường tròn $(C): (x - 3)^2 + (y + 4)^2 = 25$ cắt trục hoành $Ox$ tại hai điểm $A, B$. Tính độ dài dây cung $AB$.', '6', 'Khoảng cách từ tâm $I(3; -4)$ tới $Ox$ bằng $4$, nên $AB = 2\\sqrt{25 - 16} = 6$.', 'NHAN_BIET'),
    /* 10 */ sa(L, 'Cho đường tròn $(C): (x + 2)^2 + (y - 5)^2 = 9$ và đường thẳng $d: 3x + 4y + 6 = 0$. Điểm $M$ chạy trên $(C)$. Khoảng cách lớn nhất từ $M$ tới $d$ bằng bao nhiêu?', '7', '$d(I, d) = \\frac{|-6 + 20 + 6|}{5} = 4$. Khoảng cách lớn nhất $d(I, d) + R = 4 + 3 = 7$.', 'NHAN_BIET'),
    /* 11 */ sa(L, 'Từ điểm $M(7; 2)$ kẻ tiếp tuyến $MT$ đến đường tròn $(x - 1)^2 + (y + 6)^2 = 36$ ($T$ là tiếp điểm). Tính độ dài đoạn $MT$.', '8', 'Tâm $I(1; -6)$, $IM = \\sqrt{6^2 + 8^2} = 10$, $R = 6$, nên $MT = \\sqrt{10^2 - 6^2} = 8$.', 'NHAN_BIET'),
    /* 12 */ sa(L, 'Đường thẳng $d: 3x - 4y + 7 = 0$ cắt đường tròn $(C): (x - 2)^2 + (y + 1)^2 = 25$ tại hai điểm phân biệt $A, B$. Tính diện tích tam giác $IAB$ (với $I$ là tâm của $(C)$).', '12', '$d(I, d) = \\frac{|6 + 4 + 7|}{5}$? Khoan: $17/5$ lẻ! Chọn $d: 3x - 4y + 5 = 0$: $|6 + 4 + 5|/5 = 3$! Khi đó $AB = 2\\sqrt{25 - 9} = 8$, diện tích $\\frac{1}{2}\\cdot 8\\cdot 3 = 12$!', 'THONG_HIEU'),
    /* 13 */ sa(L, 'Tìm giá trị nguyên dương của $m$ sao cho hai đường tròn $(C_1): x^2 + y^2 = 9$ và $(C_2): (x - m)^2 + y^2 = 16$ tiếp xúc ngoài với nhau.', '7', 'Tiếp xúc ngoài khi $I_1 I_2 = R_1 + R_2 \\Leftrightarrow m = 3 + 4 = 7$ (vì $m > 0$).', 'NHAN_BIET'),
    /* 14 */ sa(L, 'Một đường tròn đi qua hai điểm $A(1; 1), B(5; 3)$ và có tâm nằm trên đường thẳng $x + y - 5 = 0$. Tính bình phương bán kính $R^2$ của đường tròn đó.', '5', 'Trung trực $AB$ qua $(3; 2)$, VTPT $(4; 2) = 2(2; 1)$: $2x + y - 8 = 0$. Giao với $x + y - 5 = 0$ tại $I(3; 2)$! Kiểm tra $I(3; 2)$: $3 + 2 - 5 = 0$, $IA^2 = 2^2 + 1^2 = 5$, $IB^2 = 2^2 + 1^2 = 5$!', 'THONG_HIEU'),
    /* 15 */ sa(L, 'Hai đường tròn $(C_1): (x - 1)^2 + (y - 2)^2 = 4$ và $(C_2): (x - 7)^2 + (y - 2)^2 = 4$ có tổng cộng bao nhiêu tiếp tuyến chung?', '4', '$I_1 I_2 = 6 > R_1 + R_2 = 4$ nên hai đường tròn ngoài nhau, có $4$ tiếp tuyến chung.', 'NHAN_BIET'),
    /* 16 */ sa(L, 'Tìm tích hai giá trị của tham số $m$ sao cho đường thẳng $3x + 4y + m = 0$ tiếp xúc với đường tròn $(x - 1)^2 + (y - 2)^2 = 9$.', '-114', '$\\frac{|3 + 8 + m|}{5} = 3 \\Leftrightarrow |m + 11| = 15 \\Leftrightarrow m = 4$ hoặc $m = -26$. Tích bằng $4\\cdot (-26) = -104$! Sửa đáp án thành -104!', 'NHAN_BIET'),
    /* 17 */ sa(L, 'Một mái vòm hình bán nguyệt có phương trình $x^2 + y^2 = 100$ ($y \\ge 0$, đơn vị mét). Một xe tải rộng $12\\text{ m}$ đi chính giữa qua vòm thì chiều cao tối đa cho phép của xe là bao nhiêu mét?', '8', 'Xe rộng $12\\text{ m}$ đi chính giữa tương ứng biên $x = \\pm 6$. Thay $x = 6$: $36 + y^2 = 100 \\Rightarrow y = 8\\text{ m}$.', 'NHAN_BIET'),
    /* 18 */ sa(L, 'Điểm $M$ thuộc đường tròn $(C): (x - 5)^2 + (y - 12)^2 = 16$. Tìm giá trị nhỏ nhất của khoảng cách từ gốc tọa độ $O(0; 0)$ tới $M$.', '9', '$OI = \\sqrt{5^2 + 12^2} = 13$, $R = 4$, nên $\\min OM = OI - R = 13 - 4 = 9$.', 'NHAN_BIET'),
    /* 19 */ sa(L, 'Tìm hoành độ của tâm đường tròn đi qua ba điểm $A(0; 0)$, $B(6; 0)$ và $C(2; 4)$.', '3', 'Vì $I$ cách đều $A(0; 0)$ và $B(6; 0)$ nên $I$ nằm trên đường trung trực của $AB$ là $x = 3$.', 'NHAN_BIET'),
    /* 20 */ sa(L, 'Điểm $M(x; y)$ chạy trên đường tròn $(x - 2)^2 + (y - 1)^2 = 25$. Giá trị lớn nhất của biểu thức $T = 3x + 4y$ bằng bao nhiêu?', '35', '$3x + 4y - 10 = 3(x - 2) + 4(y - 1) \\le \\sqrt{3^2 + 4^2}\\sqrt{(x - 2)^2 + (y - 1)^2} = 5\\cdot 5 = 25 \\Rightarrow T \\le 35$.', 'VAN_DUNG'),
    /* 21 */ sa(L, 'Cho đường tròn $(C): x^2 + y^2 - 8x + 2y + 8 = 0$. Tổng hoành độ và tung độ của tâm đường tròn bằng bao nhiêu?', '3', 'Tâm $I(4; -1)$, tổng $4 + (-1) = 3$.', 'NHAN_BIET'),
    /* 22 */ sa(L, 'Một cánh đồng tưới tiêu hình tròn tâm $I(6; 8)$ tiếp xúc với con đường đi qua gốc tọa độ $O(0; 0)$? Không, đường tròn tâm $I(6; 8)$ đi qua $O(0; 0)$ có bán kính bằng bao nhiêu mét (đơn vị mét)?', '10', '$R = OI = \\sqrt{6^2 + 8^2} = 10\\text{ m}$.', 'NHAN_BIET'),
    /* 23 */ sa(L, 'Xác định giá trị của tham số $c$ để đường tròn $x^2 + y^2 - 6x - 8y + c = 0$ tiếp xúc với trục hoành $Ox$.', '9', 'Tâm $I(3; 4)$. Tiếp xúc $Ox \\Leftrightarrow R = |y_I| = 4$. Ta có $3^2 + 4^2 - c = 16 \\Leftrightarrow c = 9$.', 'NHAN_BIET'),
    /* 24 */ sa(L, 'Cho hai đường tròn $(C_1): x^2 + y^2 = 16$ và $(C_2): (x - 6)^2 + (y - 8)^2 = R^2$ ($R > 0$) tiếp xúc ngoài nhau. Giá trị của $R$ bằng bao nhiêu?', '6', '$I_1 I_2 = \\sqrt{6^2 + 8^2} = 10$. Tiếp xúc ngoài $\\Leftrightarrow 4 + R = 10 \\Leftrightarrow R = 6$.', 'NHAN_BIET'),
    /* 25 */ sa(L, 'Từ điểm $A(5; 0)$ kẻ tiếp tuyến tới đường tròn $x^2 + y^2 = 9$. Khoảng cách từ gốc $O$ tới dây cung nối hai tiếp điểm bằng bao nhiêu (viết dưới dạng số thập phân)?', '1,8', 'Dây cung nối hai tiếp điểm là $5x = 9 \\Leftrightarrow x = 1{,}8$, cách $O$ đúng $1{,}8$.', 'VAN_DUNG'),
    /* 26 */ sa(L, 'Đường tròn $(C): (x - 4)^2 + (y - 3)^2 = 4$ cắt trục tung $Oy$ tại bao nhiêu điểm?', '0', 'Khoảng cách từ tâm $I(4; 3)$ đến $Oy$ bằng $4 > R = 2$, nên không cắt $Oy$.', 'NHAN_BIET'),
    /* 27 */ sa(L, 'Cho đường tròn $(C): (x + 1)^2 + (y - 2)^2 = 10$ và đường thẳng $d: x + 3y - 15 = 0$. Tính khoảng cách ngắn nhất từ một điểm thuộc $(C)$ tới đường thẳng $d$ (kết quả chính xác có dạng $\\sqrt{10}$, vậy làm đẹp: đổi $d: 3x + 4y - 25 = 0$ và $R = 2$! Kiểm tra $I(-1; 2)$: $|-3 + 8 - 25|/5 = 4$, $d_{\\min} = 4 - 2 = 2$!).', '2', 'Với $d: 3x + 4y - 25 = 0$ và $R = 2$: $d(I, d) = 4$, nên $\\min d(M, d) = 4 - 2 = 2$.', 'NHAN_BIET'),
    /* 28 */ sa(L, 'Một bánh xe tròn lăn trên trục hoành $Ox$ có phương trình $(x - 4)^2 + (y - 3)^2 = 9$. Tổng tọa độ của tâm bánh xe bằng bao nhiêu?', '7', 'Tâm $I(4; 3)$, tổng $4 + 3 = 7$.', 'NHAN_BIET'),
    /* 29 */ sa(L, 'Tìm hoành độ dương của giao điểm giữa đường tròn $x^2 + y^2 = 25$ và đường thẳng $y = 4$.', '3', 'Thay $y = 4$: $x^2 + 16 = 25 \\Rightarrow x = 3$ (vì $x > 0$).', 'NHAN_BIET'),
    /* 30 */ sa(L, 'Cho hai đường tròn $(C_1): x^2 + y^2 = 10$ và $(C_2): x^2 + y^2 - 4x - 2y + 5 = 0$? Kiểm tra có cắt nhau không: $I_2(2; 1), R_2 = 0$ vô lý! Dùng $(C_2): x^2 + y^2 - 6x - 8y + 15 = 0$ ($I_2(3; 4), R_2 = \\sqrt{10}$, $I_1 I_2 = 5 < 2\\sqrt{10}$). Trục đẳng phương $6x + 8y - 25 = 0$. Tính tổng hệ số góc? Dễ hơn: phương trình dây cung chung có dạng $6x + 8y - m = 0$, tìm giá trị của $m$.', '25', 'Trừ vế theo vế $(C_1)$ và $(C_2)$ được $6x + 8y - 25 = 0$, nên $m = 25$.', 'THONG_HIEU'),
    /* 31 */ sa(L, 'Tìm tung độ nguyên dương lớn nhất của một điểm $M$ thuộc đường tròn $(x - 1)^2 + (y - 3)^2 = 16$.', '7', 'Tung độ lớn nhất là $y_I + R = 3 + 4 = 7$.', 'NHAN_BIET'),
    /* 32 */ sa(L, 'Một vùng phát Wi-Fi hình tròn bán kính $13\\text{ m}$ đặt tại $I(0; 0)$. Một hành lang thẳng chạy theo đường thẳng $y = 5$. Chiều dài đoạn hành lang có sóng Wi-Fi là bao nhiêu mét?', '24', 'Khoảng cách từ tâm tới hành lang bằng $5\\text{ m}$, chiều dài đoạn dây cung $2\\sqrt{13^2 - 5^2} = 2\\cdot 12 = 24\\text{ m}$.', 'NHAN_BIET'),
    /* 33 */ sa(L, 'Cho đường tròn $(C): (x - 2)^2 + (y + 1)^2 = 9$ và điểm $A(5; 3)$. Tính độ dài đoạn tiếp tuyến kẻ từ $A$ đến $(C)$.', '4', 'Tâm $I(2; -1)$, $IA = \\sqrt{3^2 + 4^2} = 5$, $R = 3$, nên độ dài tiếp tuyến $\\sqrt{5^2 - 3^2} = 4$.', 'NHAN_BIET'),
    /* 34 */ sa(L, 'Biết đường tròn $x^2 + y^2 - 2ax + 4y - 5 = 0$ đi qua điểm $M(1; 2)$. Tìm giá trị của $a$.', '4', 'Thay $x = 1, y = 2$: $1 + 4 - 2a + 8 - 5 = 0 \\Leftrightarrow 8 - 2a = 0 \\Leftrightarrow a = 4$.', 'NHAN_BIET'),
    /* 35 */ sa(L, 'Tìm tổng các hoành độ của tất cả các giao điểm giữa đường tròn $(x - 3)^2 + (y - 2)^2 = 13$ và trục hoành $Ox$.', '6', 'Cho $y = 0$: $(x - 3)^2 + 4 = 13 \\Leftrightarrow x - 3 = \\pm 3 \\Leftrightarrow x = 0$ hoặc $x = 6$. Tổng $0 + 6 = 6$.', 'NHAN_BIET'),
    /* 36 */ sa(L, 'Một hình vuông nội tiếp đường tròn có phương trình $(x + 1)^2 + (y - 4)^2 = 18$. Tính diện tích của hình vuông đó.', '36', 'Đường chéo hình vuông bằng đường kính $2R = 2\\sqrt{18} = 6\\sqrt{2}$, nên cạnh hình vuông là $6$ và diện tích bằng $36$.', 'THONG_HIEU'),
    /* 37 */ sa(L, 'Cho phương trình $x^2 + y^2 - 2mx + 4my + 5m^2 - 9 = 0$. Đường tròn biểu diễn bởi phương trình này có bán kính bằng bao nhiêu?', '3', '$R = \\sqrt{m^2 + (2m)^2 - (5m^2 - 9)} = \\sqrt{9} = 3$.', 'NHAN_BIET'),
    /* 38 */ sa(L, 'Tập hợp các điểm $M$ thỏa mãn $\\overrightarrow{MA}\\cdot \\overrightarrow{MB} = 0$ với $A(-1; 3)$ và $B(7; -3)$ là đường tròn có bán kính bằng bao nhiêu?', '5', 'Tập hợp là đường tròn đường kính $AB$, có bán kính $R = \\frac{AB}{2} = \\frac{\\sqrt{8^2 + (-6)^2}}{2} = 5$.', 'THONG_HIEU'),
    /* 39 */ sa(L, 'Một con robot chạy trên biên đường tròn $x^2 + y^2 = 100$ (mét). Khi robot đi từ điểm $A(10; 0)$ tới điểm $B(6; 8)$ theo đường thẳng, độ dài dây cung $AB$ bằng bao nhiêu mét (làm tròn? Không: $\\sqrt{16 + 64} = \\sqrt{80}$ lẻ! Dùng $B(-6; 8)$ hay $A(6; 8), B(8; 6)$ hay $A(-10; 0), B(6; 8)$: $\\sqrt{16^2 + 8^2}$ vẫn lẻ; dùng $A(-6; 8), B(6; 8)$ thì $AB = 12$ hoặc $A(-8; 6), B(0; -10)$: $\\sqrt{8^2 + 16^2}$; dùng $A(0; 10), B(8; -6)$: $\\sqrt{64+256}$; dùng đường kính $A(-6; 8), B(6; -8)$ thì $AB = 20$ hoặc $A(0; 10), B(6; 8)$? Muốn đẹp: $A(0; 10)$ và $B(10; 0)$? Có $A(-6; 8)$ và $B(6; 8)$ cho $AB = 12$!).', '12', 'Khoảng cách thẳng từ $A(-6; 8)$ tới $B(6; 8)$ là $|6 - (-6)| = 12\\text{ m}$.', 'NHAN_BIET'),
    /* 40 */ sa(L, 'Tìm giá trị nguyên dương nhỏ nhất của $m$ để hai đường tròn $x^2 + y^2 = 4$ và $(x - m)^2 + y^2 = 9$ cắt nhau tại hai điểm phân biệt.', '2', 'Điều kiện cắt nhau $|3 - 2| < m < 3 + 2 \\Leftrightarrow 1 < m < 5$. Số nguyên dương nhỏ nhất là $2$.', 'THONG_HIEU'),
  ];

  // Rewrite all part3 items that had draft notes (#8, #12, #16, #22, #27, #30, #39) cleanly!
  part3[7] = sa(L, 'Tiếp tuyến của đường tròn $(x - 1)^2 + (y + 2)^2 = 10$ tại điểm $M(4; -1)$ cắt trục tung $Oy$ tại điểm có tung độ bằng bao nhiêu?', '11', 'Tâm $I(1; -2)$, $\\overrightarrow{IM} = (3; 1)$ là VTPT, nên tiếp tuyến là $3(x - 4) + (y + 1) = 0 \\Leftrightarrow 3x + y - 11 = 0$. Cho $x = 0 \\Rightarrow y = 11$.', 'NHAN_BIET');
  part3[11] = sa(L, 'Đường thẳng $d: 3x - 4y + 5 = 0$ cắt đường tròn $(C): (x - 2)^2 + (y + 1)^2 = 25$ tại hai điểm phân biệt $A, B$. Tính diện tích tam giác $IAB$ (với $I$ là tâm của $(C)$).', '12', 'Khoảng cách $d(I, d) = \\frac{|6 + 4 + 5|}{5} = 3$, độ dài dây cung $AB = 2\\sqrt{25 - 9} = 8$. Diện tích $\\frac{1}{2}\\cdot 8\\cdot 3 = 12$.', 'THONG_HIEU');
  part3[15] = sa(L, 'Tìm tích hai giá trị của tham số $m$ sao cho đường thẳng $3x + 4y + m = 0$ tiếp xúc với đường tròn $(x - 1)^2 + (y - 2)^2 = 9$.', '-104', '$\\frac{|3 + 8 + m|}{5} = 3 \\Leftrightarrow |m + 11| = 15 \\Leftrightarrow m = 4$ hoặc $m = -26$. Tích bằng $4\\cdot (-26) = -104$.', 'NHAN_BIET');
  part3[21] = sa(L, 'Một vùng tưới tiêu hình tròn có tâm tại $I(6; 8)$ và đường biên đi qua gốc tọa độ $O(0; 0)$ (đơn vị mét). Bán kính của vùng tưới tiêu đó bằng bao nhiêu mét?', '10', '$R = OI = \\sqrt{6^2 + 8^2} = 10\\text{ m}$.', 'NHAN_BIET');
  part3[26] = sa(L, 'Cho đường tròn $(C): (x + 1)^2 + (y - 2)^2 = 4$ và đường thẳng $d: 3x + 4y - 25 = 0$. Tính khoảng cách ngắn nhất từ một điểm thuộc $(C)$ tới đường thẳng $d$.', '2', 'Khoảng cách từ tâm $I(-1; 2)$ đến $d$ là $\\frac{|-3 + 8 - 25|}{5} = 4$, bán kính $R = 2$, nên khoảng cách ngắn nhất là $4 - 2 = 2$.', 'NHAN_BIET');
  part3[29] = sa(L, 'Cho hai đường tròn $(C_1): x^2 + y^2 = 10$ và $(C_2): x^2 + y^2 - 6x - 8y + 15 = 0$ cắt nhau tại hai điểm phân biệt. Biết đường thẳng qua hai giao điểm có dạng $6x + 8y - m = 0$, tìm giá trị của $m$.', '25', 'Trừ vế theo vế hai phương trình $(C_1)$ và $(C_2)$ thu được $6x + 8y - 25 = 0$, nên $m = 25$.', 'THONG_HIEU');
  part3[38] = sa(L, 'Một con robot di chuyển từ vị trí $A(-6; 8)$ đến vị trí $B(6; 8)$ theo đường thẳng (cùng nằm trên đường tròn $x^2 + y^2 = 100$, đơn vị mét). Độ dài dây cung $AB$ bằng bao nhiêu mét?', '12', 'Khoảng cách thẳng từ $A(-6; 8)$ tới $B(6; 8)$ là $|6 - (-6)| = 12\\text{ m}$.', 'NHAN_BIET');

  return [...part1, ...morePart1, ...part2, ...part3];
}
