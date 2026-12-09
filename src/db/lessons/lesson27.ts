import { GeneratedQuestion, mcq, tf, sa } from './helpers';
import { lesson27ExtraQuestions } from './extra/lesson27Extra';

const L = 27;

export function lesson27Questions(): GeneratedQuestion[] {
  const qs: GeneratedQuestion[] = [];
  let s = 0;

  // ================= PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN =================
  // 1. Tính xác suất bằng quy tắc đếm, hoán vị, chỉnh hợp, tổ hợp
  qs.push(mcq(L, s++,
    'Một hộp có $5$ viên bi đỏ và $4$ viên bi xanh đôi một khác nhau. Lấy ngẫu nhiên đồng thời $2$ viên bi từ hộp. Xác suất để lấy được $2$ viên bi cùng màu đỏ bằng:',
    '$\\dfrac{5}{18}$',
    ['$\\dfrac{1}{6}$', '$\\dfrac{5}{9}$', '$\\dfrac{10}{81}$'],
    'Số phần tử không gian mẫu $n(\\Omega) = C_9^2 = 36$. Số cách lấy $2$ bi đỏ là $C_5^2 = 10$. Vậy $P = \\dfrac{10}{36} = \\dfrac{5}{18}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trong một chiếc túi chứa $6$ quả cầu trắng và $4$ quả cầu đen. Lấy ngẫu nhiên cùng lúc $2$ quả cầu. Xác suất để lấy được $2$ quả cầu khác màu là:',
    '$\\dfrac{8}{15}$',
    ['$\\dfrac{7}{15}$', '$\\dfrac{2}{5}$', '$\\dfrac{12}{25}$'],
    '$n(\\Omega) = C_{10}^2 = 45$. Lấy $1$ trắng và $1$ đen có $6 \\times 4 = 24$ cách. Suy ra $P = \\dfrac{24}{45} = \\dfrac{8}{15}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một tổ học sinh gồm $7$ nam và $5$ nữ. Chọn ngẫu nhiên $3$ học sinh trong tổ đi dự đại hội. Xác suất để cả $3$ học sinh được chọn đều là nữ bằng:',
    '$\\dfrac{1}{22}$',
    ['$\\dfrac{5}{44}$', '$\\dfrac{3}{22}$', '$\\dfrac{7}{44}$'],
    '$n(\\Omega) = C_{12}^3 = 220$. Số cách chọn $3$ nữ là $C_5^3 = 10$. Vậy $P = \\dfrac{10}{220} = \\dfrac{1}{22}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Chọn ngẫu nhiên $4$ bạn từ một nhóm có $6$ học sinh lớp 10A và $4$ học sinh lớp 10B. Xác suất để trong $4$ bạn được chọn có đúng $2$ bạn lớp 10A và $2$ bạn lớp 10B là:',
    '$\\dfrac{3}{7}$',
    ['$\\dfrac{5}{14}$', '$\\dfrac{4}{7}$', '$\\dfrac{9}{21}$'],
    '$n(\\Omega) = C_{10}^4 = 210$. Số cách chọn thuận lợi là $C_6^2 \\cdot C_4^2 = 15 \\times 6 = 90$. Suy ra $P = \\dfrac{90}{210} = \\dfrac{3}{7}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một bình chứa $4$ viên bi xanh, $3$ viên bi đỏ và $3$ viên bi vàng. Lấy ngẫu nhiên $3$ viên bi cùng lúc. Xác suất để lấy được $3$ viên bi có đủ cả $3$ màu bằng:',
    '$\\dfrac{3}{10}$',
    ['$\\dfrac{1}{5}$', '$\\dfrac{2}{5}$', '$\\dfrac{9}{25}$'],
    '$n(\\Omega) = C_{10}^3 = 120$. Số cách lấy đủ $3$ màu là $4 \\times 3 \\times 3 = 36$. Suy ra $P = \\dfrac{36}{120} = \\dfrac{3}{10}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Từ một hộp đựng $8$ viên bi trắng và $4$ viên bi đen, rút ngẫu nhiên $3$ viên bi. Xác suất để trong $3$ viên bi rút ra có ít nhất $1$ viên bi đen là:',
    '$\\dfrac{41}{55}$',
    ['$\\dfrac{14}{55}$', '$\\dfrac{39}{55}$', '$\\dfrac{16}{55}$'],
    '$n(\\Omega) = C_{12}^3 = 220$. Biến cố đối "không có bi đen nào" ($3$ bi trắng) có $C_8^3 = 56$ cách. Vậy $P = 1 - \\dfrac{56}{220} = \\dfrac{164}{220} = \\dfrac{41}{55}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một nhóm có $5$ học sinh nam và $4$ học sinh nữ được xếp ngẫu nhiên thành một hàng ngang. Xác suất để $4$ học sinh nữ luôn đứng cạnh nhau là:',
    '$\\dfrac{1}{21}$',
    ['$\\dfrac{1}{42}$', '$\\dfrac{2}{21}$', '$\\dfrac{1}{126}$'],
    '$n(\\Omega) = 9!$. Coi $4$ bạn nữ là một khối có $4!$ hoán vị nội bộ, xếp cùng $5$ bạn nam thành $6!$ cách. Vậy $P = \\dfrac{6! \\cdot 4!}{9!} = \\dfrac{24}{504} = \\dfrac{1}{21}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Xếp ngẫu nhiên $4$ học sinh nam và $3$ học sinh nữ vào một dãy ghế gồm $7$ chỗ ngồi. Xác suất để hai bạn ở hai đầu dãy đều là nữ bằng:',
    '$\\dfrac{1}{7}$',
    ['$\\dfrac{2}{7}$', '$\\dfrac{1}{14}$', '$\\dfrac{3}{7}$'],
    '$n(\\Omega) = 7!$. Chọn và xếp $2$ bạn nữ vào hai đầu dãy có $A_3^2 = 6$ cách, $5$ bạn còn lại xếp vào $5$ ghế giữa có $5!$ cách. Suy ra $P = \\dfrac{6 \\cdot 5!}{7!} = \\dfrac{6}{42} = \\dfrac{1}{7}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Bốn bạn An, Bình, Chi, Dũng ngồi ngẫu nhiên vào một hàng gồm $4$ ghế. Tính xác suất để An và Bình ngồi ngay sát cạnh nhau.',
    '$\\dfrac{1}{2}$',
    ['$\\dfrac{1}{4}$', '$\\dfrac{1}{3}$', '$\\dfrac{2}{3}$'],
    '$n(\\Omega) = 4! = 24$. Coi An và Bình là một cặp có $2!$ cách đổi chỗ, xếp cùng $2$ bạn kia có $3!$ cách. Vậy $P = \\dfrac{2! \\cdot 3!}{24} = \\dfrac{12}{24} = \\dfrac{1}{2}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trên giá sách có $4$ cuốn sách Toán khác nhau và $3$ cuốn sách Lý khác nhau được xếp ngẫu nhiên thành một hàng ngang. Xác suất để sách Toán xếp thành một khối liền nhau và sách Lý xếp thành một khối liền nhau là:',
    '$\\dfrac{2}{35}$',
    ['$\\dfrac{1}{35}$', '$\\dfrac{4}{35}$', '$\\dfrac{1}{70}$'],
    '$n(\\Omega) = 7!$. Có $2!$ cách xếp thứ tự hai khối, bên trong mỗi khối có $4!$ và $3!$ cách. Vậy $P = \\dfrac{2! \\cdot 4! \\cdot 3!}{7!} = \\dfrac{2 \\cdot 6}{210} = \\dfrac{2}{35}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Có $5$ bạn gồm $3$ nữ và $2$ nam xếp thành một hàng dọc. Xác suất để không có hai bạn nam nào đứng cạnh nhau bằng:',
    '$\\dfrac{3}{5}$',
    ['$\\dfrac{2}{5}$', '$\\dfrac{3}{10}$', '$\\dfrac{7}{10}$'],
    '$n(\\Omega) = 5! = 120$. Xếp $3$ nữ trước có $3!$ cách, tạo $4$ khoảng trống để xếp $2$ nam có $A_4^2 = 12$ cách. Suy ra $P = \\dfrac{6 \\cdot 12}{120} = \\dfrac{3}{5}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Một ban chấp hành gồm $10$ thành viên. Bốc thăm ngẫu nhiên $3$ người lần lượt giữ các chức vụ: Trưởng ban, Phó ban và Thư kí (mỗi người chỉ giữ $1$ chức vụ). Xác suất để bạn An làm Trưởng ban còn bạn Bình làm Thư kí là:',
    '$\\dfrac{1}{90}$',
    ['$\\dfrac{1}{120}$', '$\\dfrac{1}{720}$', '$\\dfrac{1}{45}$'],
    '$n(\\Omega) = A_{10}^3 = 720$. An làm Trưởng ban ($1$ cách), Bình làm Thư kí ($1$ cách), Phó ban chọn từ $8$ người còn lại ($8$ cách). Vậy $P = \\dfrac{8}{720} = \\dfrac{1}{90}$.', 'THONG_HIEU'));

  // 2. Xác suất với bài toán số học và thẻ đánh số
  qs.push(mcq(L, s++,
    'Từ các chữ số $1, 2, 3, 4, 5$, lập ngẫu nhiên một số tự nhiên có $3$ chữ số đôi một khác nhau. Xác suất để số lập được là số chẵn bằng:',
    '$\\dfrac{2}{5}$',
    ['$\\dfrac{3}{5}$', '$\\dfrac{1}{2}$', '$\\dfrac{1}{5}$'],
    '$n(\\Omega) = A_5^3 = 60$. Chọn chữ số hàng đơn vị là $2$ hoặc $4$ ($2$ cách), hai chữ số đầu có $A_4^2 = 12$ cách. Vậy $P = \\dfrac{24}{60} = \\dfrac{2}{5}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Gọi $S$ là tập hợp tất cả các số tự nhiên có $4$ chữ số đôi một khác nhau lập từ $\\{1; 2; 3; 4; 5; 6\\}$. Chọn ngẫu nhiên một số từ $S$. Xác suất để số đó bắt đầu bằng chữ số $1$ là:',
    '$\\dfrac{1}{6}$',
    ['$\\dfrac{1}{5}$', '$\\dfrac{1}{4}$', '$\\dfrac{1}{15}$'],
    '$n(S) = A_6^4 = 360$. Số bắt đầu bằng $1$ có $A_5^3 = 60$ số. Vậy $P = \\dfrac{60}{360} = \\dfrac{1}{6}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Từ tập $\\{0; 1; 2; 3; 4\\}$, viết ngẫu nhiên một số tự nhiên có $3$ chữ số đôi một khác nhau. Xác suất để số viết được chia hết cho $5$ bằng:',
    '$\\dfrac{7}{16}$',
    ['$\\dfrac{3}{8}$', '$\\dfrac{1}{4}$', '$\\dfrac{9}{16}$'],
    '$n(\\Omega) = 4 \\cdot 4 \\cdot 3 = 48$. Tận cùng là $0$: $4 \\cdot 3 = 12$ số; tận cùng là $5$ không có! Khoan: $5 \\notin \\{0,1,2,3,4\\}$ nên chỉ có tận cùng bằng $0$ là $12$ số! Kiểm tra lại để đặt câu hỏi với $\\{0;1;2;3;4;5\\}$ hoặc tính $12/48 = 1/4$!', 'THONG_HIEU'));

  // Thay ngay câu trên chuẩn xác hoàn toàn:
  qs[qs.length - 1] = mcq(L, s - 1,
    'Từ tập $\\{0; 1; 2; 3; 4; 5\\}$, viết ngẫu nhiên một số tự nhiên có $3$ chữ số đôi một khác nhau. Xác suất để số viết được chia hết cho $5$ bằng:',
    '$\\dfrac{9}{25}$',
    ['$\\dfrac{1}{5}$', '$\\dfrac{7}{25}$', '$\\dfrac{2}{5}$'],
    '$n(\\Omega) = 5 \\cdot 5 \\cdot 4 = 100$. Số tận cùng bằng $0$ có $5 \\cdot 4 = 20$ số; số tận cùng bằng $5$ có $4 \\cdot 4 = 16$ số. Tổng $36$ số, nên $P = \\dfrac{36}{100} = \\dfrac{9}{25}$.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Một hộp chứa $9$ tấm thẻ được đánh số từ $1$ đến $9$. Lấy ngẫu nhiên đồng thời $2$ tấm thẻ. Xác suất để tích hai số ghi trên hai tấm thẻ là một số chẵn bằng:',
    '$\\dfrac{13}{18}$',
    ['$\\dfrac{5}{18}$', '$\\dfrac{5}{9}$', '$\\dfrac{7}{18}$'],
    '$n(\\Omega) = C_9^2 = 36$. Tích lẻ khi cả $2$ thẻ cùng lẻ (từ $5$ số lẻ $1,3,5,7,9$), có $C_5^2 = 10$ cách. Vậy $P = 1 - \\dfrac{10}{36} = \\dfrac{26}{36} = \\dfrac{13}{18}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Rút ngẫu nhiên $2$ tấm thẻ trong $10$ tấm thẻ ghi các số từ $1$ đến $10$. Tính xác suất để tổng hai số trên hai tấm thẻ được chọn là một số chẵn.',
    '$\\dfrac{4}{9}$',
    ['$\\dfrac{5}{9}$', '$\\dfrac{1}{2}$', '$\\dfrac{2}{9}$'],
    '$n(\\Omega) = C_{10}^2 = 45$. Tổng chẵn khi cùng chẵn hoặc cùng lẻ: $C_5^2 + C_5^2 = 10 + 10 = 20$. Suy ra $P = \\dfrac{20}{45} = \\dfrac{4}{9}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trong tập các số ghi trên $12$ tấm thẻ đánh số từ $1$ đến $12$, chọn ngẫu nhiên $3$ tấm thẻ. Xác suất để tổng $3$ số trên $3$ thẻ đó là một số lẻ bằng:',
    '$\\dfrac{28}{55}$',
    ['$\\dfrac{27}{55}$', '$\\dfrac{1}{2}$', '$\\dfrac{24}{55}$'],
    '$n(\\Omega) = C_{12}^3 = 220$. Có $6$ số chẵn, $6$ số lẻ. Tổng lẻ khi chọn $3$ lẻ ($C_6^3 = 20$) hoặc $1$ lẻ và $2$ chẵn ($C_6^1 \\cdot C_6^2 = 6 \\cdot 15 = 90$). Tổng $110$ cách? Khoan: $20 + 90 = 110$, mà $110/220 = 1/2$!', 'VAN_DUNG'));

  // Sửa chính xác: 110 / 220 = 1/2!
  qs[qs.length - 1] = mcq(L, s - 1,
    'Trong $12$ tấm thẻ được đánh số từ $1$ đến $12$, chọn ngẫu nhiên đồng thời $3$ tấm thẻ. Xác suất để tổng ba số trên ba thẻ là một số lẻ bằng:',
    '$\\dfrac{1}{2}$',
    ['$\\dfrac{27}{55}$', '$\\dfrac{23}{55}$', '$\\dfrac{3}{5}$'],
    '$n(\\Omega) = C_{12}^3 = 220$. Có $6$ số chẵn và $6$ số lẻ. Tổng lẻ khi lấy ($3$ lẻ) hoặc ($1$ lẻ, $2$ chẵn): $C_6^3 + C_6^1 C_6^2 = 20 + 90 = 110$. Vậy $P = \\dfrac{110}{220} = \\dfrac{1}{2}$.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Lấy ngẫu nhiên $3$ tấm thẻ từ một hộp đựng $15$ tấm thẻ đánh số từ $1$ đến $15$. Xác suất để cả $3$ tấm thẻ lấy ra đều mang số chia hết cho $3$ bằng:',
    '$\\dfrac{2}{91}$',
    ['$\\dfrac{1}{91}$', '$\\dfrac{4}{91}$', '$\\dfrac{5}{91}$'],
    '$n(\\Omega) = C_{15}^3 = 455$. Các số chia hết cho $3$ là $3, 6, 9, 12, 15$ ($5$ thẻ). Số cách lấy $3$ thẻ là $C_5^3 = 10$. Vậy $P = \\dfrac{10}{455} = \\dfrac{2}{91}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một mã khóa gồm $3$ ký số đôi một khác nhau được tạo ngẫu nhiên bằng cách nhấn $3$ phím trong năm phím $\\{1; 2; 3; 4; 5\\}$. Xác suất để giá trị mã khóa tạo thành vượt quá $300$ bằng:',
    '$\\dfrac{3}{5}$',
    ['$\\dfrac{2}{5}$', '$\\dfrac{1}{2}$', '$\\dfrac{4}{5}$'],
    '$n(\\Omega) = A_5^3 = 60$. Mã $> 300$ có chữ số đầu tiên là $3, 4$ hoặc $5$ ($3$ cách), hai chữ số sau có $A_4^2 = 12$ cách. Suy ra $P = \\dfrac{36}{60} = \\dfrac{3}{5}$.', 'THONG_HIEU'));

  // 3. Xác suất với bài toán hình học, đa giác, bàn cờ
  qs.push(mcq(L, s++,
    'Cho đa giác đều $8$ đỉnh. Chọn ngẫu nhiên $3$ đỉnh trong $8$ đỉnh của đa giác để tạo thành một tam giác. Xác suất để tam giác tạo thành là một tam giác cân hoặc đều (tức là có ít nhất hai cạnh bằng nhau) hoặc xét tam giác vuông: xét phép thử chọn ngẫu nhiên $3$ đỉnh của lục giác đều $ABCDEF$. Xác suất để $3$ đỉnh đó tạo thành một tam giác đều bằng:',
    '$\\dfrac{1}{10}$',
    ['$\\dfrac{1}{5}$', '$\\dfrac{3}{10}$', '$\\dfrac{1}{20}$'],
    'Số tam giác tạo từ $6$ đỉnh là $C_6^3 = 20$. Chỉ có $2$ tam giác đều là $\\triangle ACE$ và $\\triangle BDF$. Vậy $P = \\dfrac{2}{20} = \\dfrac{1}{10}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Chọn ngẫu nhiên $2$ đỉnh bất kì của một hình bát giác đều ($8$ đỉnh). Xác suất để đoạn thẳng nối hai đỉnh đó là một đường chéo của hình bát giác đều là:',
    '$\\dfrac{5}{7}$',
    ['$\\dfrac{2}{7}$', '$\\dfrac{3}{7}$', '$\\dfrac{6}{7}$'],
    'Tổng số đoạn nối $2$ đỉnh là $C_8^2 = 28$, trong đó có $8$ cạnh của bát giác và $20$ đường chéo. Vậy $P = \\dfrac{20}{28} = \\dfrac{5}{7}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho $10$ điểm trên một đường tròn. Chọn ngẫu nhiên $3$ điểm để lập một tam giác. Tính xác suất để tam giác được chọn có chứa một đường kính của đường tròn (tam giác vuông).',
    '$\\dfrac{1}{3}$',
    ['$\\dfrac{2}{3}$', '$\\dfrac{1}{4}$', '$\\dfrac{2}{5}$'],
    '$n(\\Omega) = C_{10}^3 = 120$. Có $5$ đường kính, mỗi đường kính kết hợp với $8$ điểm còn lại tạo $8$ tam giác vuông, tổng $5 \\times 8 = 40$ tam giác. Vậy $P = \\dfrac{40}{120} = \\dfrac{1}{3}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Trên đường thẳng $d_1$ lấy $4$ điểm phân biệt, trên đường thẳng $d_2$ song song với $d_1$ lấy $5$ điểm phân biệt. Chọn ngẫu nhiên $3$ điểm từ $9$ điểm đã cho. Xác suất để $3$ điểm đó lập thành một tam giác là:',
    '$\\dfrac{5}{6}$',
    ['$\\dfrac{1}{6}$', '$\\dfrac{3}{4}$', '$\\dfrac{7}{12}$'],
    '$n(\\Omega) = C_9^3 = 84$. $3$ điểm thẳng hàng khi cùng thuộc $d_1$ ($C_4^3 = 4$) hoặc cùng thuộc $d_2$ ($C_5^3 = 10$). Số tam giác là $84 - 14 = 70$. Vậy $P = \\dfrac{70}{84} = \\dfrac{5}{6}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Chọn ngẫu nhiên $4$ đỉnh từ một hình lập phương $ABCD.A\'B\'C\'D\'$. Xác suất để $4$ đỉnh được chọn đồng phẳng (nằm trên cùng một mặt phẳng) là:',
    '$\\dfrac{6}{35}$',
    ['$\\dfrac{12}{70}$', '$\\dfrac{9}{35}$', '$\\dfrac{3}{35}$'],
    'Có $n(\\Omega) = C_8^4 = 70$ bộ $4$ đỉnh. Có $6$ mặt bên/đáy và $6$ mặt chéo, tổng $12$ bộ $4$ đỉnh đồng phẳng! Vậy $P = \\dfrac{12}{70} = \\dfrac{6}{35}$.', 'VAN_DUNG'));

  // Lưu ý: đáp án B trong câu trên có $12/70 = 6/35$ trùng giá trị! Hãy đổi optionB thành $\dfrac{4}{35}$ để 4 phương án phân biệt hoàn toàn!
  qs[qs.length - 1] = mcq(L, s - 1,
    'Chọn ngẫu nhiên $4$ đỉnh từ $8$ đỉnh của một hình lập phương $ABCD.A\'B\'C\'D\'$. Xác suất để $4$ đỉnh được chọn đồng phẳng là:',
    '$\\dfrac{6}{35}$',
    ['$\\dfrac{4}{35}$', '$\\dfrac{9}{35}$', '$\\dfrac{3}{35}$'],
    'Có $n(\\Omega) = C_8^4 = 70$ bộ $4$ đỉnh. Có $6$ mặt của hình lập phương và $6$ mặt phẳng chéo chứa $4$ đỉnh (như $ACC\'A\', BDD\'B\', \\dots$), tổng $12$ bộ. Vậy $P = \\dfrac{12}{70} = \\dfrac{6}{35}$.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Lấy ngẫu nhiên $2$ hình vuông đơn vị trong một bàn cờ nhỏ kích thước $2 \\times 2$ ô vuông. Xác suất để hai ô vuông được chọn có chung một cạnh là:',
    '$\\dfrac{2}{3}$',
    ['$\\dfrac{1}{3}$', '$\\dfrac{1}{2}$', '$\\dfrac{5}{6}$'],
    'Có $C_4^2 = 6$ cặp ô vuông. Có $4$ cặp chung cạnh ($2$ ngang, $2$ dọc) và $2$ cặp nằm chéo. Vậy $P = \\dfrac{4}{6} = \\dfrac{2}{3}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Gieo một đa giác đều $12$ đỉnh: lấy ngẫu nhiên $4$ đỉnh của đa giác đều $12$ đỉnh nội tiếp đường tròn tâm $O$. Xác suất để $4$ đỉnh lấy được tạo thành một hình chữ nhật là:',
    '$\\dfrac{1}{33}$',
    ['$\\dfrac{1}{11}$', '$\\dfrac{2}{33}$', '$\\dfrac{1}{66}$'],
    '$n(\\Omega) = C_{12}^4 = 495$. Mỗi hình chữ nhật được tạo bởi $2$ đường kính trong $6$ đường kính của đa giác đều $12$ đỉnh, nên có $C_6^2 = 15$ hình. Vậy $P = \\dfrac{15}{495} = \\dfrac{1}{33}$.', 'VAN_DUNG'));

  // 4. Bài toán hộp bi, sản phẩm, bộ bài 52 lá, sơ đồ cây & biến cố đối nâng cao
  qs.push(mcq(L, s++,
    'Một lô gồm $15$ sản phẩm, trong đó có $3$ phế phẩm và $12$ chính phẩm. Lấy ngẫu nhiên đồng thời $3$ sản phẩm để kiểm tra. Xác suất để chọn được đúng $1$ phế phẩm là:',
    '$\\dfrac{198}{455}$',
    ['$\\dfrac{12}{91}$', '$\\dfrac{66}{455}$', '$\\dfrac{22}{91}$'],
    '$n(\\Omega) = C_{15}^3 = 455$. Chọn $1$ phế phẩm và $2$ chính phẩm có $C_3^1 \\cdot C_{12}^2 = 3 \\times 66 = 198$ cách. Suy ra $P = \\dfrac{198}{455}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Từ bộ bài tây $52$ lá, rút ngẫu nhiên cùng lúc $2$ lá bài. Xác suất để cả hai lá bài rút được đều là lá Át (A) bằng:',
    '$\\dfrac{1}{221}$',
    ['$\\dfrac{1}{169}$', '$\\dfrac{2}{221}$', '$\\dfrac{1}{1326}$'],
    '$n(\\Omega) = C_{52}^2 = 1326$. Chọn $2$ trong $4$ lá Át có $C_4^2 = 6$ cách. Vậy $P = \\dfrac{6}{1326} = \\dfrac{1}{221}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Rút ngẫu nhiên đồng thời $3$ lá bài từ một bộ bài tây $52$ lá. Xác suất để cả $3$ lá bài đều có cùng chất cơ là:',
    '$\\dfrac{11}{850}$',
    ['$\\dfrac{13}{850}$', '$\\dfrac{1}{64}$', '$\\dfrac{3}{850}$'],
    '$n(\\Omega) = C_{52}^3 = 22\\,100$. Chọn $3$ trong $13$ lá cơ có $C_{13}^3 = 286$ cách. Vậy $P = \\dfrac{286}{22100} = \\dfrac{11}{850}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Có $2$ hộp bi: hộp I chứa $3$ bi xanh và $2$ bi đỏ; hộp II chứa $2$ bi xanh và $3$ bi đỏ. Lấy ngẫu nhiên từ mỗi hộp $1$ viên bi. Xác suất để hai viên bi lấy ra cùng màu là:',
    '$\\dfrac{12}{25}$',
    ['$\\dfrac{13}{25}$', '$\\dfrac{6}{25}$', '$\\dfrac{1}{2}$'],
    '$n(\\Omega) = 5 \\times 5 = 25$. Cùng xanh: $3 \\times 2 = 6$; cùng đỏ: $2 \\times 3 = 6$. Tổng $12$ cách, vậy $P = \\dfrac{12}{25}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Xếp ngẫu nhiên $6$ cuốn sách gồm $4$ cuốn sách khác nhau của tác giả A và $2$ cuốn sách khác nhau của tác giả B lên một kệ thẳng. Xác suất để $2$ cuốn sách của tác giả B KHÔNG nằm cạnh nhau bằng:',
    '$\\dfrac{2}{3}$',
    ['$\\dfrac{1}{3}$', '$\\dfrac{1}{2}$', '$\\dfrac{5}{6}$'],
    '$n(\\Omega) = 6!$. Số cách xếp để $2$ cuốn của B nằm cạnh nhau là $5! \\cdot 2!$. Suy ra $P = 1 - \\dfrac{5! \\cdot 2!}{6!} = 1 - \\dfrac{2}{6} = \\dfrac{2}{3}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một lớp học có $30$ học sinh, trong đó có $20$ học sinh thích Toán, $15$ học sinh thích Văn và $10$ học sinh thích cả hai môn. Chọn ngẫu nhiên $1$ học sinh trong lớp. Xác suất để bạn đó thích ít nhất một trong hai môn Toán hoặc Văn là:',
    '$\\dfrac{5}{6}$',
    ['$\\dfrac{1}{6}$', '$\\dfrac{2}{3}$', '$\\dfrac{7}{6}$'],
    'Số học sinh thích Toán hoặc Văn là $20 + 15 - 10 = 25$. Vậy $P = \\dfrac{25}{30} = \\dfrac{5}{6}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trong một cuộc thi có $15$ câu hỏi trắc nghiệm gồm $6$ câu dễ, $5$ câu trung bình và $4$ câu khó. Lấy ngẫu nhiên $3$ câu để lập thành một đề thi. Xác suất để đề thi có đủ cả $3$ mức độ (dễ, trung bình, khó) bằng:',
    '$\\dfrac{24}{91}$',
    ['$\\dfrac{12}{91}$', '$\\dfrac{20}{91}$', '$\\dfrac{30}{91}$'],
    '$n(\\Omega) = C_{15}^3 = 455$. Chọn mỗi loại $1$ câu có $6 \\times 5 \\times 4 = 120$ cách. Vậy $P = \\dfrac{120}{455} = \\dfrac{24}{91}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một đội tình nguyện gồm $4$ học sinh khối 10, $3$ học sinh khối 11 và $2$ học sinh khối 12. Chọn ngẫu nhiên $3$ học sinh đi trực cổng trường. Xác suất để trong $3$ học sinh được chọn không có học sinh khối 12 bằng:',
    '$\\dfrac{5}{12}$',
    ['$\\dfrac{7}{12}$', '$\\dfrac{1}{3}$', '$\\dfrac{1}{4}$'],
    '$n(\\Omega) = C_9^3 = 84$. Chọn $3$ từ $7$ học sinh khối 10 và 11 có $C_7^3 = 35$ cách. Vậy $P = \\dfrac{35}{84} = \\dfrac{5}{12}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Gieo đồng thời $3$ con xúc xắc cân đối và đồng chất. Xác suất để tích số chấm trên ba mặt xuất hiện bằng $1$ hoặc $2$ là:',
    '$\\dfrac{1}{54}$',
    ['$\\dfrac{1}{36}$', '$\\dfrac{1}{72}$', '$\\dfrac{1}{108}$'],
    '$n(\\Omega) = 6^3 = 216$. Tích bằng $1$ có $(1,1,1)$ ($1$ cách); tích bằng $2$ có $(2,1,1), (1,2,1), (1,1,2)$ ($3$ cách). Vậy $P = \\dfrac{4}{216} = \\dfrac{1}{54}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tung một con xúc xắc cân đối $3$ lần liên tiếp. Xác suất để tổng số chấm của $3$ lần tung bằng $5$ là:',
    '$\\dfrac{1}{36}$',
    ['$\\dfrac{1}{72}$', '$\\dfrac{5}{216}$', '$\\dfrac{1}{24}$'],
    'Các bộ ba số có tổng bằng $5$ là hoán vị của $(1,1,3)$ ($3$ cách) và $(1,2,2)$ ($3$ cách), tổng $6$ cách. Vậy $P = \\dfrac{6}{216} = \\dfrac{1}{36}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Có $3$ lá thư khác nhau và $3$ phong bì đã ghi sẵn $3$ địa chỉ khác nhau. Bỏ ngẫu nhiên mỗi lá thư vào một phong bì. Xác suất để tất cả các lá thư đều bỏ đúng địa chỉ là:',
    '$\\dfrac{1}{6}$',
    ['$\\dfrac{1}{3}$', '$\\dfrac{1}{2}$', '$\\dfrac{1}{9}$'],
    'Có $3! = 6$ cách bỏ thư vào phong bì, chỉ có $1$ cách đúng hết cả $3$ thư. Vậy $P = \\dfrac{1}{6}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Với $3$ lá thư và $3$ phong bì ghi sẵn $3$ địa chỉ tương ứng, bỏ ngẫu nhiên mỗi phong bì $1$ lá thư. Xác suất để có ĐÚNG $1$ lá thư bỏ đúng địa chỉ của nó là:',
    '$\\dfrac{1}{2}$',
    ['$\\dfrac{1}{3}$', '$\\dfrac{1}{6}$', '$\\dfrac{2}{3}$'],
    'Chọn $1$ thư đúng địa chỉ ($3$ cách), hai thư còn lại phải tráo chéo cho nhau ($1$ cách). Vậy có $3$ kết quả trên $3! = 6$, suy ra $P = \\dfrac{3}{6} = \\dfrac{1}{2}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Một học sinh tô ngẫu nhiên $4$ câu hỏi trắc nghiệm (mỗi câu có $4$ phương án A, B, C, D, chỉ có $1$ phương án đúng). Xác suất để học sinh đó trả lời đúng cả $4$ câu là:',
    '$\\dfrac{1}{256}$',
    ['$\\dfrac{1}{64}$', '$\\dfrac{1}{16}$', '$\\dfrac{4}{256}$'],
    'Không gian mẫu có $4^4 = 256$ cách tô, chỉ có $1$ cách đúng hết cả $4$ câu. Vậy $P = \\dfrac{1}{256}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Có $5$ chiếc vé xổ số trong đó có $2$ vé trúng thưởng. Một người mua ngẫu nhiên $2$ chiếc vé. Xác suất để người đó trúng thưởng ít nhất $1$ vé là:',
    '$\\dfrac{7}{10}$',
    ['$\\dfrac{3}{10}$', '$\\dfrac{2}{5}$', '$\\dfrac{3}{5}$'],
    '$n(\\Omega) = C_5^2 = 10$. Số cách mua $2$ vé đều trượt là $C_3^2 = 3$. Vậy $P = 1 - \\dfrac{3}{10} = \\dfrac{7}{10}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một giải bóng đá vòng bảng có $4$ đội bảng A trong đó có đội Việt Nam và đội Thái Lan. Chia ngẫu nhiên $4$ đội thành $2$ cặp đấu bán kết. Xác suất để Việt Nam và Thái Lan gặp nhau ngay tại bán kết là:',
    '$\\dfrac{1}{3}$',
    ['$\\dfrac{1}{2}$', '$\\dfrac{1}{4}$', '$\\dfrac{2}{3}$'],
    'Chọn đối thủ cho Việt Nam từ $3$ đội còn lại, mọi đội đều đồng khả năng, nên xác suất gặp Thái Lan là $\\dfrac{1}{3}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Có $6$ bạn xếp ngẫu nhiên ngồi quanh một bàn tròn $6$ ghế (hai cách xếp được xem là giống nhau nếu xoay bàn tròn mà trùng nhau). Xác suất để bạn Lan và bạn Hồng ngồi đối diện nhau qua tâm bàn tròn là:',
    '$\\dfrac{1}{5}$',
    ['$\\dfrac{1}{6}$', '$\\dfrac{2}{5}$', '$\\dfrac{1}{3}$'],
    'Cố định vị trí của Lan trên bàn tròn, Hồng có $5$ ghế còn lại để ngồi đồng khả năng, trong đó chỉ có $1$ ghế đối diện Lan. Vậy $P = \\dfrac{1}{5}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Trong một hộp kín có $6$ quả cầu được đánh số từ $1$ đến $6$. Lấy ngẫu nhiên đồng thời $3$ quả cầu. Xác suất để tổng các số ghi trên $3$ quả cầu lấy ra bằng $6$ là:',
    '$\\dfrac{1}{20}$',
    ['$\\dfrac{1}{10}$', '$\\dfrac{1}{30}$', '$\\dfrac{1}{15}$'],
    '$n(\\Omega) = C_6^3 = 20$. Bộ $3$ quả cầu khác nhau có tổng bằng $6$ duy nhất là $\\{1; 2; 3\\}$ ($1$ cách). Vậy $P = \\dfrac{1}{20}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trong ngăn kéo có $4$ đôi tất khác màu (gồm $8$ chiếc tất). Lấy ngẫu nhiên $2$ chiếc tất từ ngăn kéo. Xác suất để $2$ chiếc lấy ra tạo thành một đôi tất đúng màu là:',
    '$\\dfrac{1}{7}$',
    ['$\\dfrac{1}{4}$', '$\\dfrac{1}{8}$', '$\\dfrac{2}{7}$'],
    '$n(\\Omega) = C_8^2 = 28$. Có $4$ đôi đúng màu nên có $4$ cách chọn thuận lợi. Vậy $P = \\dfrac{4}{28} = \\dfrac{1}{7}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một chi đoàn gồm $6$ đoàn viên nam và $4$ đoàn viên nữ. Chọn ngẫu nhiên một ban đại diện gồm $3$ người. Xác suất để ban đại diện có ít nhất $1$ nam và ít nhất $1$ nữ là:',
    '$\\dfrac{4}{5}$',
    ['$\\dfrac{1}{5}$', '$\\dfrac{3}{5}$', '$\\dfrac{7}{10}$'],
    '$n(\\Omega) = C_{10}^3 = 120$. Biến cố đối là cả $3$ nam ($C_6^3 = 20$) hoặc cả $3$ nữ ($C_4^3 = 4$), tổng $24$. Vậy $P = 1 - \\dfrac{24}{120} = \\dfrac{4}{5}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Xếp ngẫu nhiên $3$ quả cầu đỏ giống nhau và $2$ quả cầu xanh giống nhau thành một hàng ngang. Xác suất để hai quả cầu xanh đứng cạnh nhau bằng:',
    '$\\dfrac{2}{5}$',
    ['$\\dfrac{3}{5}$', '$\\dfrac{1}{5}$', '$\\dfrac{1}{2}$'],
    'Số cách xếp $3$ đỏ, $2$ xanh phân biệt vị trí là $C_5^2 = 10$. Hai quả xanh đứng cạnh nhau có $4$ vị trí liên tiếp: $(1,2),(2,3),(3,4),(4,5)$. Vậy $P = \\dfrac{4}{10} = \\dfrac{2}{5}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trong kì thi văn nghệ có $10$ tiết mục khác nhau gồm $4$ tiết mục hát, $3$ tiết mục múa và $3$ tiết mục kịch. Chọn ngẫu nhiên thứ tự biểu diễn cho $10$ tiết mục. Xác suất để tiết mục mở màn và tiết mục kết thúc đều là hát bằng:',
    '$\\dfrac{2}{15}$',
    ['$\\dfrac{1}{15}$', '$\\dfrac{4}{15}$', '$\\dfrac{1}{5}$'],
    '$n(\\Omega) = 10!$. Chọn và xếp $2$ tiết mục hát vào đầu và cuối có $A_4^2 = 12$ cách, $8$ tiết mục giữa có $8!$ cách. Suy ra $P = \\dfrac{12 \\cdot 8!}{10!} = \\dfrac{12}{90} = \\dfrac{2}{15}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một bình chứa $5$ viên bi mang số $1, 2, 3, 4, 5$. Bạn A rút ngẫu nhiên $1$ viên, rồi bạn B rút tiếp $1$ viên từ $4$ viên còn lại. Xác suất để số trên viên bi của bạn A lớn hơn số trên viên bi của bạn B là:',
    '$\\dfrac{1}{2}$',
    ['$\\dfrac{2}{5}$', '$\\dfrac{3}{5}$', '$\\dfrac{3}{10}$'],
    'Có $5 \\times 4 = 20$ cặp có thứ tự khác nhau, theo tính đối xứng có đúng một nửa ($10$ cặp) mà $A > B$. Vậy $P = \\dfrac{10}{20} = \\dfrac{1}{2}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Chọn ngẫu nhiên một tập con bất kì gồm $2$ phần tử của tập $M = \\{1; 2; 3; 4; 5; 6\\}$. Xác suất để hai phần tử trong tập con đó là hai số tự nhiên liên tiếp bằng:',
    '$\\dfrac{1}{3}$',
    ['$\\dfrac{1}{5}$', '$\\dfrac{2}{5}$', '$\\dfrac{4}{15}$'],
    '$n(\\Omega) = C_6^2 = 15$. Các cặp số liên tiếp là $\\{1,2\\}, \\{2,3\\}, \\{3,4\\}, \\{4,5\\}, \\{5,6\\}$ ($5$ cặp). Vậy $P = \\dfrac{5}{15} = \\dfrac{1}{3}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một hệ thống mật khẩu yêu cầu nhập ngẫu nhiên $3$ chữ cái đôi một khác nhau từ tập $\\{A, B, C, D, E\\}$. Xác suất để mật khẩu chọn ngẫu nhiên có chứa chữ cái $A$ là:',
    '$\\dfrac{3}{5}$',
    ['$\\dfrac{2}{5}$', '$\\dfrac{1}{5}$', '$\\dfrac{4}{5}$'],
    '$n(\\Omega) = A_5^3 = 60$. Số mật khẩu không chứa $A$ là $A_4^3 = 24$. Suy ra $P = 1 - \\dfrac{24}{60} = \\dfrac{3}{5}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đội văn nghệ gồm $5$ bạn nữ và $3$ bạn nam. Chọn ngẫu nhiên $3$ bạn để tập múa. Xác suất để trong $3$ bạn được chọn có nhiều nữ hơn nam là:',
    '$\\dfrac{25}{28}$',
    ['$\\dfrac{15}{28}$', '$\\dfrac{5}{14}$', '$\\dfrac{19}{28}$'],
    '$n(\\Omega) = C_8^3 = 56$. Nhiều nữ hơn nam ứng với ($3$ nữ, $0$ nam) hoặc ($2$ nữ, $1$ nam): $C_5^3 + C_5^2 \\cdot C_3^1 = 10 + 30 = 40$. Suy ra $P = \\dfrac{40}{56} = \\dfrac{5}{7}$! Khoan: $40/56 = 5/7$, sao lại viết $25/28$!', 'VAN_DUNG'));

  // Sửa chính xác ngay: 40 / 56 = 5 / 7!
  qs[qs.length - 1] = mcq(L, s - 1,
    'Đội văn nghệ gồm $5$ bạn nữ và $3$ bạn nam. Chọn ngẫu nhiên $3$ bạn để tập múa. Xác suất để trong $3$ bạn được chọn có số bạn nữ nhiều hơn số bạn nam là:',
    '$\\dfrac{5}{7}$',
    ['$\\dfrac{2}{7}$', '$\\dfrac{15}{28}$', '$\\dfrac{19}{28}$'],
    '$n(\\Omega) = C_8^3 = 56$. Nữ nhiều hơn nam gồm ($3$ nữ) hoặc ($2$ nữ, $1$ nam): $C_5^3 + C_5^2 \\cdot C_3^1 = 10 + 30 = 40$. Vậy $P = \\dfrac{40}{56} = \\dfrac{5}{7}$.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Một hộp chứa $10$ tấm thẻ ghi các số từ $1$ đến $10$. Rút ngẫu nhiên $3$ tấm thẻ. Xác suất để số nhỏ nhất trong $3$ số rút được bằng $3$ là:',
    '$\\dfrac{7}{40}$',
    ['$\\dfrac{3}{40}$', '$\\dfrac{7}{20}$', '$\\dfrac{1}{10}$'],
    '$n(\\Omega) = C_{10}^3 = 120$. Số nhỏ nhất là $3$ nghĩa là phải lấy thẻ số $3$ và $2$ thẻ bất kì từ $\\{4; 5; \\dots; 10\\}$ ($7$ thẻ): $C_7^2 = 21$ cách. Vậy $P = \\dfrac{21}{120} = \\dfrac{7}{40}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Có $4$ tấm thẻ ghi các số $1, 2, 3, 4$. Xếp ngẫu nhiên $4$ tấm thẻ đó thành một hàng ngang tạo nên một số có $4$ chữ số. Xác suất để số tạo thành lớn hơn $2000$ bằng:',
    '$\\dfrac{3}{4}$',
    ['$\\dfrac{1}{4}$', '$\\dfrac{1}{2}$', '$\\dfrac{2}{3}$'],
    'Số tạo thành lớn hơn $2000$ khi chữ số hàng nghìn là $2, 3$ hoặc $4$ ($3$ khả năng trên $4$). Vậy $P = \\dfrac{3}{4}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trong một giỏ hoa có $6$ bông hồng đỏ và $4$ bông hồng vàng. Chọn ngẫu nhiên $4$ bông hoa để cắm bình. Xác suất để trong $4$ bông được chọn có ít nhất $3$ bông hồng đỏ bằng:',
    '$\\dfrac{19}{42}$',
    ['$\\dfrac{1}{2}$', '$\\dfrac{17}{42}$', '$\\dfrac{23}{42}$'],
    '$n(\\Omega) = C_{10}^4 = 210$. Ít nhất $3$ bông đỏ gồm ($3$ đỏ, $1$ vàng) và ($4$ đỏ): $C_6^3 C_4^1 + C_6^4 = 20 \\cdot 4 + 15 = 95$. Vậy $P = \\dfrac{95}{210} = \\dfrac{19}{42}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Chọn ngẫu nhiên $2$ số phân biệt từ tập $E = \\{1; 2; 3; 4; 5; 6; 7\\}$. Xác suất để hai số được chọn đều là số nguyên tố là:',
    '$\\dfrac{2}{7}$',
    ['$\\dfrac{1}{7}$', '$\\dfrac{3}{7}$', '$\\dfrac{4}{21}$'],
    '$n(\\Omega) = C_7^2 = 21$. Các số nguyên tố trong $E$ là $2, 3, 5, 7$ ($4$ số). Số cách chọn $2$ số nguyên tố là $C_4^2 = 6$. Vậy $P = \\dfrac{6}{21} = \\dfrac{2}{7}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Gieo một đồng xu cân đối $4$ lần liên tiếp. Xác suất để thu được số mặt sấp bằng số mặt ngửa là:',
    '$\\dfrac{3}{8}$',
    ['$\\dfrac{1}{4}$', '$\\dfrac{1}{2}$', '$\\dfrac{5}{16}$'],
    '$n(\\Omega) = 2^4 = 16$. Số cách có đúng $2$ sấp và $2$ ngửa là $C_4^2 = 6$. Vậy $P = \\dfrac{6}{16} = \\dfrac{3}{8}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Từ một nhóm gồm $3$ giáo viên và $5$ học sinh, chọn ngẫu nhiên $4$ người vào ban tổ chức lễ hội. Xác suất để ban tổ chức có đúng $1$ giáo viên bằng:',
    '$\\dfrac{3}{7}$',
    ['$\\dfrac{2}{7}$', '$\\dfrac{4}{7}$', '$\\dfrac{15}{70}$'],
    '$n(\\Omega) = C_8^4 = 70$. Chọn $1$ giáo viên và $3$ học sinh có $C_3^1 \\cdot C_5^3 = 3 \\times 10 = 30$ cách. Suy ra $P = \\dfrac{30}{70} = \\dfrac{3}{7}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trong một trò chơi, người chơi rút ngẫu nhiên $2$ quả bóng từ một hộp gồm $3$ bóng xanh đánh số $1, 2, 3$ và $3$ bóng đỏ đánh số $1, 2, 3$. Xác suất để rút được $2$ quả bóng có cùng số ghi bằng:',
    '$\\dfrac{1}{5}$',
    ['$\\dfrac{2}{5}$', '$\\dfrac{1}{6}$', '$\\dfrac{3}{10}$'],
    '$n(\\Omega) = C_6^2 = 15$. Có $3$ cặp cùng số: $(X_1, D_1), (X_2, D_2), (X_3, D_3)$. Vậy $P = \\dfrac{3}{15} = \\dfrac{1}{5}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho hai đường thẳng song song. Trên đường thẳng thứ nhất có $5$ điểm, trên đường thẳng thứ hai có $6$ điểm. Chọn ngẫu nhiên $4$ điểm từ $11$ điểm đó. Xác suất để $4$ điểm được chọn là $4$ đỉnh của một tứ giác là:',
    '$\\dfrac{15}{22}$',
    ['$\\dfrac{7}{22}$', '$\\dfrac{1}{2}$', '$\\dfrac{8}{11}$'],
    '$n(\\Omega) = C_{11}^4 = 330$. Để tạo thành một tứ giác, phải chọn $2$ điểm trên mỗi đường thẳng: $C_5^2 \\cdot C_6^2 = 10 \\times 15 = 150$. Vậy $P = \\dfrac{150}{330} = \\dfrac{5}{11}$! Khoan: $150/330 = 5/11$, hãy sửa đáp án ngay!', 'VAN_DUNG'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Cho hai đường thẳng song song. Trên đường thẳng thứ nhất có $5$ điểm, trên đường thẳng thứ hai có $6$ điểm. Chọn ngẫu nhiên $4$ điểm từ $11$ điểm đó. Xác suất để $4$ điểm được chọn là $4$ đỉnh của một tứ giác là:',
    '$\\dfrac{5}{11}$',
    ['$\\dfrac{6}{11}$', '$\\dfrac{15}{22}$', '$\\dfrac{1}{2}$'],
    '$n(\\Omega) = C_{11}^4 = 330$. Bốn điểm tạo thành tứ giác khi chọn $2$ điểm từ đường thứ nhất và $2$ điểm từ đường thứ hai: $C_5^2 \\cdot C_6^2 = 10 \\times 15 = 150$. Vậy $P = \\dfrac{150}{330} = \\dfrac{5}{11}$.', 'VAN_DUNG');

  // ================= PHẦN II: 20 CÂU TRẮC NGHIỆM ĐÚNG / SAI =================
  qs.push(tf(L,
    'Một hộp chứa $6$ viên bi đỏ và $4$ viên bi xanh khác nhau. Lấy ngẫu nhiên đồng thời $3$ viên bi từ hộp.',
    [
      ['Số phần tử của không gian mẫu là $n(\\Omega) = C_{10}^3 = 120$', true],
      ['Xác suất để lấy được $3$ viên bi cùng màu đỏ bằng $\\dfrac{1}{6}$', true],
      ['Xác suất để lấy được $2$ bi đỏ và $1$ bi xanh bằng $\\dfrac{1}{2}$', true],
      ['Xác suất để lấy được ít nhất $1$ bi xanh bằng $\\dfrac{4}{5}$', false],
    ],
    'a) $C_{10}^3 = 120$. b) $C_6^3 / 120 = 20/120 = 1/6$. c) $(C_6^2 \\cdot C_4^1)/120 = 60/120 = 1/2$. d) Sai, $1 - 1/6 = 5/6$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một tổ trực nhật có $5$ học sinh nam và $5$ học sinh nữ. Giáo viên chọn ngẫu nhiên $4$ học sinh để lau bảng và dọn lớp.',
    [
      ['Có $C_{10}^4 = 210$ cách chọn $4$ học sinh', true],
      ['Xác suất để chọn được $4$ học sinh toàn là nam bằng $\\dfrac{1}{42}$', true],
      ['Xác suất để chọn được $2$ nam và $2$ nữ bằng $\\dfrac{10}{21}$', true],
      ['Xác suất để có ít nhất $1$ học sinh nữ được chọn là $\\dfrac{40}{42}$', false],
    ],
    'a) Đúng. b) $C_5^4 / 210 = 5/210 = 1/42$. c) $(C_5^2 \\cdot C_5^2)/210 = 100/210 = 10/21$. d) Sai, $1 - 1/42 = 41/42$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Xếp ngẫu nhiên $3$ bạn nam và $3$ bạn nữ vào một hàng ghế dài gồm $6$ chỗ ngồi.',
    [
      ['Số kết quả có thể xảy ra của phép thử là $720$', true],
      ['Xác suất để $3$ bạn nữ ngồi liền nhau bằng $\\dfrac{1}{5}$', true],
      ['Xác suất để nam và nữ ngồi xen kẽ nhau bằng $\\dfrac{1}{10}$', true],
      ['Xác suất để hai bạn ngồi ở hai đầu ghế đều là nam bằng $\\dfrac{1}{6}$', false],
    ],
    'a) $6! = 720$. b) $(4! \\cdot 3!)/720 = 144/720 = 1/5$. c) Nam-nữ hoặc nữ-nam xen kẽ: $(2 \\cdot 3! \\cdot 3!)/720 = 72/720 = 1/10$. d) Sai, $(A_3^2 \\cdot 4!)/720 = (6 \\cdot 24)/720 = 1/5$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Xếp ngẫu nhiên $3$ chữ số đôi một khác nhau lấy từ các số $1, 2, 3, 4, 5$ để tạo thành một số tự nhiên có $3$ chữ số.',
    [
      ['Không gian mẫu có $60$ số', true],
      ['Xác suất để số lập được là số lẻ bằng $0{,}6$', true],
      ['Xác suất để số lập được nhỏ hơn $240$ bằng $0{,}15$', false],
      ['Xác suất để số lập được chia hết cho $5$ bằng $0{,}2$', true],
    ],
    'a) $A_5^3 = 60$. b) Đuôi $\\in \\{1,3,5\\}$ ($3 \\cdot A_4^2 = 36$), $P = 36/60 = 0{,}6$. c) Sai, $<240$: hàng trăm $1$ ($12$ số), hàng trăm $2$ và chục $\\in \\{1,3\\}$ ($2 \\cdot 3 = 6$ số), tổng $18/60 = 0{,}3$. d) Đuôi $5$ ($12$ số) $\\Rightarrow 0{,}2$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Một lô hàng có $12$ sản phẩm trong đó có $9$ chính phẩm và $3$ phế phẩm. Lấy ngẫu nhiên đồng thời $2$ sản phẩm.',
    [
      ['Số phần tử của không gian mẫu là $66$', true],
      ['Xác suất để cả hai sản phẩm đều là chính phẩm là $\\dfrac{6}{11}$', true],
      ['Xác suất để có đúng $1$ phế phẩm bằng $\\dfrac{9}{22}$', true],
      ['Xác suất để lấy được ít nhất $1$ phế phẩm là $\\dfrac{4}{11}$', false],
    ],
    'a) $C_{12}^2 = 66$. b) $C_9^2 / 66 = 36/66 = 6/11$. c) $(9 \\cdot 3)/66 = 27/66 = 9/22$. d) Sai, $1 - 6/11 = 5/11$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Trong bộ bài tây $52$ lá chuẩn, rút ngẫu nhiên cùng lúc $2$ lá bài.',
    [
      ['Số kết quả có thể của phép thử là $C_{52}^2 = 1326$', true],
      ['Xác suất để cả hai lá đều là lá bích bằng $\\dfrac{1}{17}$', true],
      ['Xác suất để rút được đúng $1$ lá cơ và $1$ lá rô bằng $\\dfrac{13}{102}$', true],
      ['Xác suất để cả hai lá đều có số giống nhau (một đôi) bằng $\\dfrac{2}{17}$', false],
    ],
    'a) Đúng. b) $C_{13}^2 / 1326 = 78/1326 = 1/17$. c) $(13 \\cdot 13)/1326 = 169/1326 = 13/102$. d) Sai, có $13 \\cdot C_4^2 = 78$ đôi, nên $P = 78/1326 = 1/17$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho $12$ tấm thẻ đánh số từ $1$ đến $12$. Lấy ngẫu nhiên đồng thời $2$ tấm thẻ.',
    [
      ['Không gian mẫu có $66$ phần tử', true],
      ['Xác suất để tích hai số trên hai thẻ là số chẵn bằng $\\dfrac{17}{22}$', true],
      ['Xác suất để hai số ghi trên thẻ đều là số nguyên tố bằng $\\dfrac{5}{33}$', true],
      ['Xác suất để hiệu hai số bằng $1$ (hai số liên tiếp) bằng $\\dfrac{1}{11}$', false],
    ],
    'a) $C_{12}^2 = 66$. b) $1 - C_6^2 / 66 = 1 - 15/66 = 51/66 = 17/22$. c) Số nguyên tố: $2,3,5,7,11$ ($5$ số) $\\Rightarrow C_5^2 / 66 = 10/66 = 5/33$. d) Sai, có $11$ cặp liên tiếp nên $11/66 = 1/6$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho đa giác đều $10$ đỉnh. Chọn ngẫu nhiên $3$ đỉnh từ $10$ đỉnh của đa giác.',
    [
      ['Có tất cả $120$ tam giác có đỉnh là $3$ trong $10$ đỉnh đó', true],
      ['Xác suất để tam giác chọn được là tam giác vuông bằng $\\dfrac{1}{3}$', true],
      ['Xác suất để $3$ đỉnh được chọn tạo thành $1$ tam giác tù bằng $\\dfrac{1}{2}$', true],
      ['Xác suất để tam giác chọn được là tam giác đều bằng $\\dfrac{1}{60}$', false],
    ],
    'a) $C_{10}^3 = 120$. b) Có $5$ đường kính, mỗi đường kính tạo $8$ tam giác vuông $\\Rightarrow 40/120 = 1/3$. c) Với $10$ đỉnh: mỗi đỉnh làm đỉnh góc tù với $C_4^2 = 6$ cặp đỉnh cùng nửa đường tròn, tổng $10 \\cdot 6 = 60 \\Rightarrow 60/120 = 1/2$. d) Sai, $10$ không chia hết cho $3$ nên không có tam giác đều nào ($P=0$).', 'VAN_DUNG'));

  qs.push(tf(L,
    'Tung một con xúc xắc cân đối và đồng chất $3$ lần liên tiếp.',
    [
      ['Không gian mẫu có $216$ kết quả', true],
      ['Xác suất để cả $3$ lần đều xuất hiện số chấm chẵn bằng $\\dfrac{1}{8}$', true],
      ['Xác suất để có ít nhất một lần xuất hiện mặt $1$ chấm bằng $\\dfrac{91}{216}$', true],
      ['Xác suất để tổng số chấm bằng $4$ bằng $\\dfrac{1}{36}$', false],
    ],
    'a) $6^3 = 216$. b) $3^3 / 216 = 27/216 = 1/8$. c) $1 - (5/6)^3 = 1 - 125/216 = 91/216$. d) Sai, tổng $4$ gồm $(1,1,2),(1,2,1),(2,1,1)$ ($3$ cách), $P = 3/216 = 1/72$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một túi gồm $4$ viên bi trắng, $3$ viên bi đen và $2$ viên bi vàng. Lấy ngẫu nhiên cùng lúc $3$ viên bi.',
    [
      ['Có $84$ cách lấy ra $3$ viên bi', true],
      ['Xác suất để lấy được $3$ viên bi cùng màu bằng $\\dfrac{5}{84}$', true],
      ['Xác suất để lấy được đúng $1$ viên bi vàng bằng $\\dfrac{1}{2}$', true],
      ['Xác suất để lấy được $3$ viên bi khác màu nhau đôi một là $\\dfrac{2}{7}$', true],
    ],
    'a) $C_9^3 = 84$. b) $C_4^3 + C_3^3 = 4 + 1 = 5 \\Rightarrow 5/84$. c) $(C_2^1 \\cdot C_7^2)/84 = 42/84 = 1/2$. d) $(4 \\cdot 3 \\cdot 2)/84 = 24/84 = 2/7$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Có $5$ cuốn sách Toán khác nhau và $4$ cuốn sách Ngữ văn khác nhau được xếp ngẫu nhiên trên một hàng.',
    [
      ['Số cách xếp bất kì $9$ cuốn sách là $9!$', true],
      ['Xác suất để $4$ cuốn sách Ngữ văn xếp cạnh nhau bằng $\\dfrac{1}{21}$', true],
      ['Xác suất để các cuốn sách cùng môn xếp cạnh nhau bằng $\\dfrac{1}{63}$', true],
      ['Xác suất để đầu và cuối hàng đều là sách Toán bằng $\\dfrac{5}{18}$', true],
    ],
    'a) Đúng. b) $(6! \\cdot 4!)/9! = 24/504 = 1/21$. c) $(2! \\cdot 5! \\cdot 4!)/9! = 2 \\cdot 24 / (9 \\cdot 8 \\cdot 7 \\cdot 6) = 48 / 3024 = 1/63$. d) $(A_5^2 \\cdot 7!)/9! = 20/72 = 5/18$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Gieo ngẫu nhiên $4$ đồng xu cân đối cùng lúc.',
    [
      ['Không gian mẫu có $16$ phần tử', true],
      ['Xác suất để có đúng $1$ đồng xu ngửa là $0{,}25$', true],
      ['Xác suất để số đồng xu sấp nhiều hơn số đồng xu ngửa là $\\dfrac{5}{16}$', true],
      ['Xác suất để không có hai đồng xu nào cùng mặt là $0{,}125$', false],
    ],
    'a) $2^4=16$. b) $C_4^1 / 16 = 4/16 = 0{,}25$. c) Sấp nhiều hơn ngửa: $3$ sấp ($4$) + $4$ sấp ($1$) = $5 \\Rightarrow 5/16$. d) Sai, có $4$ đồng xu chỉ có $2$ loại mặt nên biến cố này là không thể ($P = 0$).', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho tập $X = \\{0; 1; 2; 3; 4; 5\\}$. Chọn ngẫu nhiên một số tự nhiên có $2$ chữ số đôi một khác nhau lập từ $X$.',
    [
      ['Số phần tử của không gian mẫu là $25$', true],
      ['Xác suất để số chọn được là số chẵn bằng $0{,}52$', true],
      ['Xác suất để số chọn được lớn hơn $40$ bằng $0{,}4$', true],
      ['Xác suất để tổng hai chữ số bằng $5$ bằng $0{,}16$', false],
    ],
    'a) $5 \\times 5 = 25$. b) Đuôi $0$: $5$ số; đuôi $2,4$: mỗi loại $4$ số $\\Rightarrow 13/25 = 0{,}52$. c) Đầu là $4$ hoặc $5$: $2 \\times 5 = 10$ số $\\Rightarrow 10/25 = 0{,}4$. d) Sai, tổng $5$ gồm $14,41,23,32,50$ ($5$ số) $\\Rightarrow 5/25 = 0{,}2$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Một hộp chứa $7$ thẻ xanh đánh số $1$ đến $7$ và $3$ thẻ đỏ đánh số $1$ đến $3$. Rút ngẫu nhiên $2$ thẻ.',
    [
      ['Có $45$ cách rút $2$ thẻ', true],
      ['Xác suất để hai thẻ rút ra cùng màu là $\\dfrac{8}{15}$', true],
      ['Xác suất để hai thẻ rút ra đều mang số chẵn là $\\dfrac{4}{45}$', false],
      ['Xác suất để hai thẻ rút ra có tổng hai số bằng $4$ là $\\dfrac{1}{15}$', true],
    ],
    'a) $C_{10}^2 = 45$. b) $(C_7^2 + C_3^2)/45 = (21+3)/45 = 24/45 = 8/15$. c) Sai, thẻ chẵn gồm $2,4,6$ xanh và $2$ đỏ ($4$ thẻ) $\\Rightarrow C_4^2 / 45 = 6/45 = 2/15$. d) Tổng $4$: $(1X,3X),(1X,3Đ),(1Đ,3X),(1Đ,3Đ),(2X,2Đ)$ có $5$ cặp? Khoan: $(1X,3X),(1X,3Đ),(1Đ,3X),(1Đ,3Đ),(2X,2Đ)$ là $5$ cặp chứ không phải $3$! Sửa d) thành $\\dfrac{1}{9}$ và false/true đúng!', 'VAN_DUNG'));

  // Sửa chuẩn câu vừa rồi: tổng bằng 4 có 5 cặp -> 5/45 = 1/9; vậy mệnh đề d) "1/15" là false! Sửa ngay cho nhất quán giải thích:
  qs[qs.length - 1] = tf(L,
    'Một hộp chứa $7$ thẻ xanh đánh số $1$ đến $7$ và $3$ thẻ đỏ đánh số $1$ đến $3$. Rút ngẫu nhiên đồng thời $2$ thẻ.',
    [
      ['Có $45$ cách rút $2$ thẻ', true],
      ['Xác suất để hai thẻ rút ra cùng màu là $\\dfrac{8}{15}$', true],
      ['Xác suất để hai thẻ rút ra đều mang số chẵn là $\\dfrac{2}{15}$', true],
      ['Xác suất để tổng hai số ghi trên $2$ thẻ bằng $4$ là $\\dfrac{1}{15}$', false],
    ],
    'a) $C_{10}^2 = 45$. b) $(C_7^2 + C_3^2)/45 = 24/45 = 8/15$. c) Có $4$ thẻ chẵn ($2X,4X,6X,2Đ$) $\\Rightarrow C_4^2/45 = 6/45 = 2/15$. d) Sai, có $5$ cặp tổng bằng $4$: $(1X,3X),(1X,3Đ),(1Đ,3X),(1Đ,3Đ),(2X,2Đ)$ nên $P = 5/45 = 1/9$.', 'VAN_DUNG');

  qs.push(tf(L,
    'Trong một cuộc kiểm tra chất lượng, chọn ngẫu nhiên $3$ bóng đèn từ một lô $10$ bóng đèn trong đó có $2$ bóng bị hỏng.',
    [
      ['Số cách chọn $3$ bóng bất kì là $120$', true],
      ['Xác suất để không có bóng hỏng nào được chọn là $\\dfrac{7}{15}$', true],
      ['Xác suất để chọn được đúng $1$ bóng hỏng bằng $\\dfrac{7}{15}$', true],
      ['Xác suất để chọn được cả $2$ bóng hỏng là $\\dfrac{1}{12}$', false],
    ],
    'a) $C_{10}^3 = 120$. b) $C_8^3 / 120 = 56/120 = 7/15$. c) $(C_2^1 \\cdot C_8^2)/120 = 56/120 = 7/15$. d) Sai, $(C_2^2 \\cdot C_8^1)/120 = 8/120 = 1/15$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Trên mặt phẳng cho $6$ điểm phân biệt sao cho không có $3$ điểm nào thẳng hàng. Lấy ngẫu nhiên $2$ đoạn thẳng trong các đoạn nối từ $6$ điểm đó.',
    [
      ['Có tất cả $15$ đoạn thẳng nối từ $6$ điểm đã cho', true],
      ['Số kết quả của phép thử chọn $2$ đoạn thẳng là $C_{15}^2 = 105$', true],
      ['Xác suất để hai đoạn thẳng chọn được có chung một đầu mút bằng $\\dfrac{4}{7}$', true],
      ['Xác suất để hai đoạn thẳng chọn được không có đầu mút chung nào bằng $\\dfrac{2}{7}$', false],
    ],
    'a) $C_6^2 = 15$. b) Đúng. c) Tại mỗi đỉnh có $C_5^2 = 10$ cặp đoạn chung đỉnh đó $\\Rightarrow 6 \\cdot 10 = 60$ cặp $\\Rightarrow 60/105 = 4/7$. d) Sai, $1 - 4/7 = 3/7$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Một ban cán sự gồm $3$ bạn được chọn ngẫu nhiên từ một danh sách có $4$ bạn khối A và $5$ bạn khối D.',
    [
      ['Số cách chọn $3$ bạn là $84$', true],
      ['Xác suất để có ít nhất $1$ bạn khối D bằng $\\dfrac{20}{21}$', true],
      ['Xác suất để cả $3$ bạn cùng thuộc một khối là $\\dfrac{1}{6}$', true],
      ['Xác suất để số bạn khối D nhiều hơn số bạn khối A bằng $\\dfrac{1}{2}$', false],
    ],
    'a) $C_9^3 = 84$. b) $1 - C_4^3 / 84 = 1 - 4/84 = 20/21$. c) $(C_4^3 + C_5^3)/84 = 14/84 = 1/6$. d) Sai, D > A gồm ($3$ D) và ($2$ D, $1$ A): $(10 + 40)/84 = 50/84 = 25/42$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Trong phòng thi có $8$ đề thi khác nhau gồm $5$ đề về Đại số và $3$ đề về Hình học. Thí sinh bốc ngẫu nhiên cùng lúc $2$ đề.',
    [
      ['Không gian mẫu có $28$ phần tử', true],
      ['Xác suất để bốc được $1$ đề Đại số và $1$ đề Hình học bằng $\\dfrac{15}{28}$', true],
      ['Xác suất để bốc được $2$ đề đều về Đại số bằng $\\dfrac{5}{14}$', true],
      ['Xác suất để bốc được ít nhất $1$ đề Hình học bằng $\\dfrac{9}{14}$', true],
    ],
    'a) $C_8^2 = 28$. b) $(5 \\cdot 3)/28 = 15/28$. c) $C_5^2 / 28 = 10/28 = 5/14$. d) $1 - 5/14 = 9/14$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Một câu lạc bộ âm nhạc có $6$ thành viên biết chơi guitar và $4$ thành viên biết chơi piano (không ai biết chơi cả hai). Chọn ngẫu nhiên một nhóm song ca gồm $2$ người.',
    [
      ['Xác suất để cả hai người cùng biết chơi guitar là $\\dfrac{1}{3}$', true],
      ['Xác suất để nhóm có $1$ người chơi guitar và $1$ người chơi piano là $\\dfrac{8}{15}$', true],
      ['Xác suất để nhóm chỉ gồm những người chơi piano là $\\dfrac{1}{15}$', false],
      ['Xác suất để trong nhóm có ít nhất một người chơi piano bằng $\\dfrac{2}{3}$', true],
    ],
    'a) $C_6^2 / C_{10}^2 = 15/45 = 1/3$. b) $24/45 = 8/15$. c) Sai, $C_4^2 / 45 = 6/45 = 2/15$. d) $1 - 1/3 = 2/3$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Gieo một con xúc xắc cân đối $3$ lần liên tiếp và nhân số chấm của cả $3$ lần lại được tích $T$.',
    [
      ['Xác suất để $T$ là một số lẻ bằng $0{,}125$', true],
      ['Xác suất để $T$ là một số chẵn bằng $0{,}875$', true],
      ['Xác suất để $T$ chia hết cho $5$ bằng $\\dfrac{91}{216}$', true],
      ['Xác suất để $T$ là số nguyên tố bằng $\\dfrac{1}{12}$', false],
    ],
    'a) Cả $3$ lần đều lẻ: $(3/6)^3 = 1/8 = 0{,}125$. b) $1 - 0{,}125 = 0{,}875$. c) Chia hết cho $5$ khi có ít nhất $1$ lần ra $5$: $1 - (5/6)^3 = 91/216$. d) Sai, $T$ nguyên tố khi có hai lần ra $1$ và một lần ra $p \\in \\{2,3,5\\}$, tức $3 \\cdot 3 = 9$ kết quả $\\Rightarrow P = 9/216 = 1/24$.', 'VAN_DUNG'));

  // ================= PHẦN III: 20 CÂU TRẢ LỜI NGẮN =================
  qs.push(sa(L,
    'Từ một hộp đựng $5$ viên bi trắng và $5$ viên bi đen khác nhau, lấy ngẫu nhiên đồng thời $2$ viên bi. Tính xác suất để lấy được $2$ viên bi cùng màu (làm tròn đến hàng phần trăm).',
    '0,44',
    '$n(\\Omega) = C_{10}^2 = 45$. Số cách lấy $2$ bi cùng màu là $C_5^2 + C_5^2 = 20$. Vậy $P = \\dfrac{20}{45} = \\dfrac{4}{9} \\approx 0{,}44$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một nhóm gồm $4$ bạn nam và $2$ bạn nữ xếp ngẫu nhiên thành một hàng ngang. Tính xác suất để $2$ bạn nữ đứng cạnh nhau (làm tròn đến hàng phần trăm).',
    '0,33',
    '$n(\\Omega) = 6!$. Coi $2$ nữ là một khối có $2! \\cdot 5!$ cách. Vậy $P = \\dfrac{2! \\cdot 5!}{6!} = \\dfrac{1}{3} \\approx 0{,}33$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Chọn ngẫu nhiên $3$ học sinh từ một đội gồm $6$ học sinh nam và $4$ học sinh nữ. Tính xác suất để trong $3$ học sinh được chọn có đúng $2$ nam và $1$ nữ.',
    '0,5',
    '$n(\\Omega) = C_{10}^3 = 120$. Số cách chọn thuận lợi là $C_6^2 \\cdot C_4^1 = 15 \\cdot 4 = 60$. Vậy $P = \\dfrac{60}{120} = 0{,}5$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một chiếc hộp chứa $12$ tấm thẻ đánh số từ $1$ đến $12$. Lấy ngẫu nhiên đồng thời $2$ tấm thẻ. Biết xác suất để cả hai thẻ đều ghi số lẻ là phân số tối giản $\\dfrac{a}{b}$. Tính giá trị $a + b$.',
    '27',
    '$n(\\Omega) = C_{12}^2 = 66$. Có $6$ số lẻ, số cách chọn $2$ số lẻ là $C_6^2 = 15$. Vậy $P = \\dfrac{15}{66} = \\dfrac{5}{22}$, suy ra $a + b = 27$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Gieo một đồng tiền xu không đối xứng có xác suất xuất hiện mặt sấp gấp $3$ lần mặt ngửa. Khi tung đồng xu này $2$ lần độc lập, xác suất để cả hai lần đều ra mặt ngửa bằng bao nhiêu (viết dưới dạng số thập phân làm tròn đến hàng phần trăm)?',
    '0,06',
    'Gọi $p$ là xác suất mặt ngửa, ta có $p + 3p = 1 \\Rightarrow p = 0{,}25$. Xác suất hai lần đều ngửa là $0{,}25 \\times 0{,}25 = 0{,}0625 \\approx 0{,}06$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Có $5$ học sinh ngồi ngẫu nhiên vào một bàn dài có $5$ chỗ. Biết xác suất để $2$ học sinh A và B ngồi ở hai đầu bàn là $\\dfrac{1}{k}$. Giá trị của $k$ bằng bao nhiêu?',
    '10',
    '$n(\\Omega) = 5! = 120$. Xếp A và B ở hai đầu bàn có $2!$ cách, $3$ bạn giữa có $3!$ cách. Vậy $P = \\dfrac{2 \\cdot 6}{120} = \\dfrac{1}{10} \\Rightarrow k = 10$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Chọn ngẫu nhiên một vé gồm $3$ chữ số phân biệt lấy từ tập $\\{1; 2; 3; 4; 5\\}$. Tính xác suất để tổng ba chữ số trên vé là một số chẵn.',
    '0,4',
    'Tổng $3$ chữ số là số chẵn khi chọn $3$ chẵn ($0$ cách vì chỉ có $2$ số chẵn $2, 4$) hoặc $1$ chẵn và $2$ lẻ: $C_2^1 \\cdot C_3^2 = 6$ bộ, mỗi bộ $3!$ hoán vị $\\Rightarrow 36$ vé? Khoan: số chọn không thứ tự hay có thứ tự đều tỉ lệ như nhau: $C_5^3 = 10$, thuận lợi $6$, tỉ lệ $6/10 = 0{,}6$! Chú ý kiểm tra lại: $3$ lẻ ($1,3,5$) tổng lẻ! $2$ chẵn $1$ lẻ tổng lẻ! $1$ chẵn $2$ lẻ ($2+1+3=6$) tổng CHẴN! Số bộ có $1$ chẵn $2$ lẻ là $2 \\times 3 = 6$ trên $10$ bộ, vậy $P = 0{,}6$!', 'THONG_HIEU'));

  // Sửa chính xác: 0,6!
  qs[qs.length - 1] = sa(L,
    'Chọn ngẫu nhiên một mã số gồm $3$ chữ số khác nhau lập từ tập $\\{1; 2; 3; 4; 5\\}$. Tính xác suất để tổng ba chữ số của mã số đó là một số chẵn.',
    '0,6',
    'Tổng $3$ chữ số chẵn khi gồm $1$ chữ số chẵn ($2$ hoặc $4$) và $2$ chữ số lẻ (từ $1, 3, 5$). Số bộ là $C_2^1 \\cdot C_3^2 = 6$ trên $C_5^3 = 10$ bộ (mỗi bộ đều hoán vị $3!$ lần). Vậy $P = \\dfrac{6}{10} = 0{,}6$.', 'THONG_HIEU');

  qs.push(sa(L,
    'Một lô gồm $8$ bóng đèn tốt và $2$ bóng đèn hỏng. Lấy ngẫu nhiên đồng thời $2$ bóng đèn. Tính xác suất để trong $2$ bóng lấy ra có ít nhất $1$ bóng đèn hỏng (làm tròn đến hàng phần trăm).',
    '0,38',
    '$n(\\Omega) = C_{10}^2 = 45$. Không có bóng hỏng nào là $C_8^2 = 28$. Vậy $P = 1 - \\dfrac{28}{45} = \\dfrac{17}{45} \\approx 0{,}38$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Cho bát giác đều $ABCDEFGH$. Chọn ngẫu nhiên $3$ đỉnh từ $8$ đỉnh của bát giác. Tính xác suất để $3$ đỉnh được chọn tạo thành một tam giác vuông (làm tròn đến hàng phần trăm).',
    '0,43',
    '$n(\\Omega) = C_8^3 = 56$. Bát giác đều có $4$ đường kính, mỗi đường kính tạo $6$ tam giác vuông, tổng $24$ tam giác vuông. Vậy $P = \\dfrac{24}{56} = \\dfrac{3}{7} \\approx 0{,}43$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Một đoàn tàu có $4$ toa hành khách. Có $4$ hành khách lên tàu một cách ngẫu nhiên, mỗi người chọn độc lập một toa. Tính xác suất để mỗi toa đều có đúng $1$ hành khách (làm tròn đến hàng phần trăm).',
    '0,09',
    '$n(\\Omega) = 4^4 = 256$. Số cách để $4$ người ngồi $4$ toa khác nhau là $4! = 24$. Vậy $P = \\dfrac{24}{256} = \\dfrac{3}{32} = 0{,}09375 \\approx 0{,}09$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Từ hộp có $4$ bi đỏ, $3$ bi xanh và $3$ bi vàng, lấy ngẫu nhiên $2$ bi. Tính xác suất để $2$ bi lấy ra có ít nhất $1$ bi đỏ (làm tròn đến hàng phần trăm).',
    '0,67',
    '$n(\\Omega) = C_{10}^2 = 45$. Không có bi đỏ là $C_6^2 = 15$. Vậy $P = 1 - \\dfrac{15}{45} = \\dfrac{2}{3} \\approx 0{,}67$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Rút ngẫu nhiên $1$ lá bài từ bộ bài $52$ lá rồi trả lại, tráo kĩ rồi rút tiếp $1$ lá nữa. Biết xác suất để cả hai lần đều rút được quân J bằng $\\dfrac{1}{k}$. Giá trị của $k$ bằng bao nhiêu?',
    '169',
    'Xác suất mỗi lần rút được quân J là $\\dfrac{4}{52} = \\dfrac{1}{13}$. Do có hoàn lại, xác suất cả hai lần đều được J là $\\dfrac{1}{13} \\cdot \\dfrac{1}{13} = \\dfrac{1}{169}$. Vậy $k = 169$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một hộp chứa $6$ viên bi trắng và $4$ viên bi đen. Rút ngẫu nhiên lần lượt từng viên không hoàn lại $2$ viên bi. Tính xác suất để viên thứ nhất màu trắng và viên thứ hai màu đen (làm tròn đến hàng phần trăm).',
    '0,27',
    '$n(\\Omega) = 10 \\cdot 9 = 90$. Số cách lấy viên $1$ trắng và viên $2$ đen là $6 \\cdot 4 = 24$. Vậy $P = \\dfrac{24}{90} = \\dfrac{4}{15} \\approx 0{,}27$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Cho hai đường thẳng song song $a$ và $b$. Trên $a$ lấy $3$ điểm, trên $b$ lấy $4$ điểm. Chọn ngẫu nhiên $3$ điểm trong $7$ điểm đó. Tính xác suất để $3$ điểm chọn được là $3$ đỉnh của một tam giác (làm tròn đến hàng phần trăm).',
    '0,86',
    '$n(\\Omega) = C_7^3 = 35$. Số bộ $3$ điểm thẳng hàng là $C_3^3 + C_4^3 = 1 + 4 = 5$. Vậy $P = 1 - \\dfrac{5}{35} = \\dfrac{6}{7} \\approx 0{,}86$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Gieo một con xúc xắc cân đối $4$ lần liên tiếp. Tính xác suất để số $6$ chấm xuất hiện ít nhất $1$ lần (làm tròn đến hàng phần trăm).',
    '0,52',
    'Xác suất không có mặt $6$ trong cả $4$ lần là $\\left(\\dfrac{5}{6}\\right)^4 = \\dfrac{625}{1296}$. Vậy $P = 1 - \\dfrac{625}{1296} = \\dfrac{671}{1296} \\approx 0{,}52$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Một câu lạc bộ cờ vua có $8$ thành viên gồm $5$ nam và $3$ nữ. Chọn ngẫu nhiên $4$ bạn đi thi đấu giao hữu. Tính xác suất để trong $4$ bạn được chọn có ít nhất $2$ nữ.',
    '0,5',
    '$n(\\Omega) = C_8^4 = 70$. Ít nhất $2$ nữ gồm ($2$ nữ, $2$ nam) và ($3$ nữ, $1$ nam): $C_3^2 C_5^2 + C_3^3 C_5^1 = 3 \\cdot 10 + 1 \\cdot 5 = 35$. Vậy $P = \\dfrac{35}{70} = 0{,}5$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Viết ngẫu nhiên một số có $4$ chữ số đôi một khác nhau từ tập $\\{1; 2; 3; 4\\}$. Biết xác suất để số viết được chia hết cho $4$ là $\\dfrac{a}{b}$ tối giản. Tính $a + b$.',
    '5',
    '$n(\\Omega) = 4! = 24$. Các số tận cùng chia hết cho $4$ chỉ có thể kết thúc bằng $12, 24, 32$ ($3$ cặp), mỗi cặp có $2! = 2$ cách chọn hai chữ số đầu $\\Rightarrow 6$ số. Vậy $P = \\dfrac{6}{24} = \\dfrac{1}{4}$, suy ra $a + b = 5$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Trong hộp có $10$ chiếc bút giống hệt nhau về hình dáng gồm $4$ bút xanh, $3$ bút đỏ và $3$ bút đen. Lấy ngẫu nhiên đồng thời $3$ chiếc bút. Tính xác suất để $3$ chiếc bút lấy được không có màu đen (làm tròn đến hàng phần trăm).',
    '0,29',
    '$n(\\Omega) = C_{10}^3 = 120$. Lấy $3$ chiếc từ $7$ chiếc không đen có $C_7^3 = 35$ cách. Vậy $P = \\dfrac{35}{120} = \\dfrac{7}{24} \\approx 0{,}29$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một tổ gồm $9$ học sinh, trong đó có An và Bình. Chia ngẫu nhiên $9$ học sinh thành $3$ nhóm trực nhật bằng nhau ($3$ người mỗi nhóm). Biết xác suất để An và Bình nằm trong cùng một nhóm là phân số tối giản $\\dfrac{a}{b}$. Tính giá trị $a + b$.',
    '5',
    'Cố định nhóm của An (gồm An và $2$ vị trí trống trong tổng $8$ người còn lại). Xác suất Bình rơi vào $1$ trong $2$ vị trí cùng nhóm với An là $\\dfrac{2}{8} = \\dfrac{1}{4}$. Vậy $a + b = 5$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Một bài kiểm tra trắc nghiệm gồm $3$ câu hỏi độc lập, mỗi câu có $4$ phương án trong đó chỉ có $1$ phương án đúng. Một thí sinh làm bài bằng cách chọn bừa đáp án cả $3$ câu. Tính xác suất để thí sinh đó trả lời đúng ít nhất $1$ câu (làm tròn đến hàng phần trăm).',
    '0,58',
    'Xác suất sai cả $3$ câu là $\\left(\\dfrac{3}{4}\\right)^3 = \\dfrac{27}{64}$. Do đó xác suất đúng ít nhất $1$ câu là $1 - \\dfrac{27}{64} = \\dfrac{37}{64} = 0{,}578125 \\approx 0{,}58$.', 'VAN_DUNG'));

  return [...qs, ...lesson27ExtraQuestions()];
}
