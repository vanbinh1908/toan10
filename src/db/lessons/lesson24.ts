import { GeneratedQuestion, mcq, tf, sa } from './helpers';
import { lesson24ExtraQuestions } from './extra/lesson24Extra';

const L = 24;

export function lesson24Questions(): GeneratedQuestion[] {
  const qs: GeneratedQuestion[] = [];
  let s = 0;

  // ================= PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN =================
  // 1. Công thức và giá trị Pn, Ank, Cnk
  qs.push(mcq(L, s++,
    'Số các hoán vị của một tập hợp gồm $n$ phần tử phân biệt ($n \\ge 1$) được tính bằng công thức nào?',
    '$P_n = n!$',
    ['$P_n = (n - 1)!$', '$P_n = n^2$', '$P_n = \\frac{n!}{2}$'],
    'Theo định nghĩa, số hoán vị của $n$ phần tử là $P_n = n!$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Công thức tính số chỉnh hợp chập $k$ của $n$ phần tử ($1 \\le k \\le n$) là:',
    '$A_n^k = \\frac{n!}{(n - k)!}$',
    ['$A_n^k = \\frac{n!}{k!(n - k)!}$', '$A_n^k = \\frac{n!}{k!}$', '$A_n^k = n! - k!$'],
    'Chỉnh hợp chập $k$ của $n$ phần tử có công thức $A_n^k = \\frac{n!}{(n - k)!}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Số cách chọn một tập con gồm đúng $k$ phần tử từ tập hợp $n$ phần tử ($0 \\le k \\le n$) được xác định bởi biểu thức nào?',
    '$C_n^k = \\frac{n!}{k!(n - k)!}$',
    ['$C_n^k = \\frac{n!}{(n - k)!}$', '$C_n^k = \\frac{k!}{(n - k)!}$', '$C_n^k = \\frac{n!}{k!}$'],
    'Mỗi tập con $k$ phần tử là một tổ hợp chập $k$ của $n$, số cách chọn là $C_n^k = \\frac{n!}{k!(n - k)!}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Giá trị của $P_5$ bằng bao nhiêu?',
    '$120$',
    ['$24$', '$720$', '$60$'],
    '$P_5 = 5! = 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tính giá trị của $A_7^3$.',
    '$210$',
    ['$35$', '$42$', '$840$'],
    '$A_7^3 = 7 \\cdot 6 \\cdot 5 = 210$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Kết quả của phép tính $C_8^3$ là:',
    '$56$',
    ['$336$', '$24$', '$168$'],
    '$C_8^3 = \\frac{8 \\cdot 7 \\cdot 6}{3!} = 56$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Với $0 \\le k \\le n$, hệ thức nào sau đây luôn đúng?',
    '$C_n^k = C_n^{n - k}$',
    ['$A_n^k = A_n^{n - k}$', '$C_n^k = k! \\cdot A_n^k$', '$C_n^k + C_n^{k+1} = C_n^{k+2}$'],
    'Tính chất đối xứng của tổ hợp: $C_n^k = C_n^{n - k}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Hệ thức Pascal phát biểu với $1 \\le k \\le n$ là:',
    '$C_n^{k - 1} + C_n^k = C_{n + 1}^k$',
    ['$C_n^{k - 1} + C_n^k = C_n^{k + 1}$', '$C_n^{k - 1} \\cdot C_n^k = C_{n + 1}^k$', '$A_n^{k - 1} + A_n^k = A_{n + 1}^k$'],
    'Theo tính chất Pascal, $C_n^{k - 1} + C_n^k = C_{n + 1}^k$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Giá trị của tổng $C_6^0 + C_6^6$ bằng:',
    '$2$',
    ['$0$', '$12$', '$6$'],
    'Quy ước $C_n^0 = C_n^n = 1$, nên $C_6^0 + C_6^6 = 1 + 1 = 2$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Rút gọn biểu thức $M = \\frac{A_n^2}{C_n^2}$ với $n \\ge 2$ ta được:',
    '$2$',
    ['$n$', '$n!$', '$\\frac{1}{2}$'],
    'Vì $A_n^k = k! C_n^k$, nên $\\frac{A_n^2}{C_n^2} = 2! = 2$.', 'NHAN_BIET'));

  // 2. Xếp hàng, xếp chỗ, lập số dùng Pn, Ank
  qs.push(mcq(L, s++,
    'Có bao nhiêu cách xếp $6$ quyển sách khác nhau thành một hàng ngang trên giá sách?',
    '$720$',
    ['$120$', '$36$', '$46656$'],
    'Mỗi cách xếp là một hoán vị của $6$ phần tử: $P_6 = 6! = 720$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một tổ có $10$ học sinh. Số cách cử ra $3$ học sinh làm $3$ nhiệm vụ khác nhau: tổ trưởng, tổ phó và thủ quỹ (mỗi bạn chỉ làm tối đa $1$ nhiệm vụ) là:',
    '$A_{10}^3$',
    ['$C_{10}^3$', '$P_{10}$', '$10^3$'],
    'Chọn có thứ tự $3$ bạn trong $10$ bạn là số chỉnh hợp $A_{10}^3 = 720$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Có bao nhiêu cách chọn $4$ học sinh từ một nhóm gồm $12$ học sinh để tham gia đội tình nguyện (không phân biệt nhiệm vụ)?',
    '$C_{12}^4$',
    ['$A_{12}^4$', '$P_4$', '$12^4$'],
    'Chọn không phân biệt thứ tự là số tổ hợp $C_{12}^4 = 495$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Từ tập $A = \\{1; 2; 3; 4; 5; 6; 7\\}$, số các số tự nhiên có $5$ chữ số đôi một khác nhau lập được là:',
    '$A_7^5$',
    ['$C_7^5$', '$P_5$', '$7^5$'],
    'Lấy $5$ chữ số từ $7$ chữ số và sắp thứ tự nên có $A_7^5 = 2520$ số.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Từ các chữ số $1; 2; 3; 4; 5; 6$, có bao nhiêu số tự nhiên gồm $6$ chữ số khác nhau sao cho chữ số $1$ và chữ số $6$ luôn đứng cạnh nhau?',
    '$240$',
    ['$120$', '$720$', '$480$'],
    'Buộc $1$ và $6$ thành $1$ khối ($2!$ cách đảo nội bộ). Xếp khối này với $4$ chữ số còn lại có $5!$ cách. Tổng $2! \\cdot 5! = 240$ số.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Có bao nhiêu cách sắp xếp $4$ bạn nam và $3$ bạn nữ ngồi vào một hàng ghế dài $7$ chỗ sao cho các bạn nữ luôn ngồi liền nhau?',
    '$720$',
    ['$144$', '$5040$', '$4320$'],
    'Gộp $3$ nữ thành $1$ nhóm ($3!$ cách trong nhóm). Hoán vị nhóm nữ và $4$ nam có $5!$ cách. Tổng $3! \\cdot 5! = 6 \\cdot 120 = 720$ cách.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một đội văn nghệ gồm $5$ nam và $5$ nữ xếp thành hàng ngang để chụp ảnh sao cho không có hai bạn nam nào đứng cạnh nhau và cũng không có hai bạn nữ nào đứng cạnh nhau. Số cách xếp hàng là:',
    '$28800$',
    ['$14400$', '$3628800$', '$5760$'],
    'Nam và nữ phải đứng xen kẽ: $N-M-N-M-\\dots$ hoặc $M-N-M-N-\\dots$ ($2$ trường hợp). Mỗi trường hợp có $5! \\cdot 5!$ cách, nên tổng $2 \\cdot (5!)^2 = 2 \\cdot 14400 = 28800$ cách.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Xếp $5$ người ngồi quanh một bàn tròn có $5$ ghế giống hệt nhau (hai cách xếp xoay vòng trùng nhau được coi là một). Số cách xếp khác nhau là:',
    '$24$',
    ['$120$', '$60$', '$20$'],
    'Số hoán vị vòng quanh của $n$ phần tử là $(n - 1)! = 4! = 24$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Số cách sắp xếp tất cả các chữ cái của từ "MATH" để tạo thành một xâu kí tự (có nghĩa hoặc không có nghĩa) là:',
    '$24$',
    ['$12$', '$16$', '$256$'],
    'Từ "MATH" có $4$ chữ cái phân biệt nên có $4! = 24$ hoán vị.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho tập $E = \\{1; 2; 3; 4; 5; 6\\}$. Số tập con gồm $4$ phần tử của tập $E$ là:',
    '$15$',
    ['$360$', '$24$', '$30$'],
    'Mỗi tập con $4$ phần tử là một tổ hợp chập $4$ của $6$: $C_6^4 = 15$.', 'NHAN_BIET'));

  // 3. Chọn nhóm, chia đội dùng tổ hợp
  qs.push(mcq(L, s++,
    'Một hộp đựng $6$ viên bi đỏ và $4$ viên bi xanh. Số cách lấy ra $3$ viên bi sao cho có đúng $2$ viên bi đỏ và $1$ viên bi xanh là:',
    '$60$',
    ['$120$', '$19$', '$40$'],
    'Chọn $2$ bi đỏ có $C_6^2 = 15$ cách; chọn $1$ bi xanh có $C_4^1 = 4$ cách. Theo quy tắc nhân có $15 \\cdot 4 = 60$ cách.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Từ một nhóm gồm $7$ học sinh nam và $5$ học sinh nữ, có bao nhiêu cách chọn một ban đại diện gồm $4$ học sinh sao cho có ít nhất $1$ học sinh nữ?',
    '$460$',
    ['$495$', '$35$', '$420$'],
    'Tổng số cách chọn $4$ học sinh: $C_{12}^4 = 495$. Số cách chọn toàn nam: $C_7^4 = 35$. Vậy có $495 - 35 = 460$ cách.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trong một túi có $5$ quả cầu trắng, $4$ quả cầu đen và $3$ quả cầu vàng. Có bao nhiêu cách lấy ra $3$ quả cầu cùng màu?',
    '$15$',
    ['$60$', '$220$', '$30$'],
    'Cùng màu trắng: $C_5^3 = 10$; cùng màu đen: $C_4^3 = 4$; cùng màu vàng: $C_3^3 = 1$. Tổng cộng $10 + 4 + 1 = 15$ cách.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một thầy giáo có $8$ câu hỏi dễ, $6$ câu hỏi trung bình và $4$ câu hỏi khó. Thầy muốn lập một đề kiểm tra gồm $4$ câu hỏi sao cho có đủ cả $3$ mức độ. Số cách lập đề là:',
    '$1344$',
    ['$3060$', '$960$', '$1152$'],
    'Các bộ số lượng $(2,1,1), (1,2,1), (1,1,2)$ lần lượt có: $C_8^2 C_6^1 C_4^1 = 28 \\cdot 6 \\cdot 4 = 672$; $C_8^1 C_6^2 C_4^1 = 8 \\cdot 15 \\cdot 4 = 480$; $C_8^1 C_6^1 C_4^2 = 8 \\cdot 6 \\cdot 6 = 288$. Tổng $672 + 480 + 288 = 1440$! Khoan: $672+480=1152$, $1152+288=1440$! Sửa đáp án đúng thành $1440$!', 'VAN_DUNG'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Một thầy giáo có $8$ câu hỏi dễ, $6$ câu hỏi trung bình và $4$ câu hỏi khó. Thầy lập một đề kiểm tra gồm $4$ câu hỏi sao cho có đủ cả $3$ loại câu hỏi trên. Số cách lập đề là:',
    '$1440$',
    ['$1344$', '$3060$', '$1152$'],
    'Số cách chọn theo $3$ trường hợp: $(2\\text{ dễ}, 1\\text{ TB}, 1\\text{ khó}) \\Rightarrow C_8^2 C_6^1 C_4^1 = 672$; $(1\\text{ dễ}, 2\\text{ TB}, 1\\text{ khó}) \\Rightarrow C_8^1 C_6^2 C_4^1 = 480$; $(1\\text{ dễ}, 1\\text{ TB}, 2\\text{ khó}) \\Rightarrow C_8^1 C_6^1 C_4^2 = 288$. Tổng cộng $672 + 480 + 288 = 1440$ cách.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Một đoàn thanh niên gồm $6$ nam và $4$ nữ. Có bao nhiêu cách chia đoàn thành $2$ nhóm, mỗi nhóm gồm $3$ nam và $2$ nữ (hai nhóm phân biệt: nhóm A và nhóm B)?',
    '$120$',
    ['$60$', '$240$', '$210$'],
    'Chọn $3$ nam và $2$ nữ cho nhóm A có $C_6^3 \\cdot C_4^2 = 20 \\cdot 6 = 120$ cách; những người còn lại tự động vào nhóm B.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Cho $10$ điểm phân biệt trong mặt phẳng sao cho không có $3$ điểm nào thẳng hàng. Số tam giác có $3$ đỉnh là $3$ điểm trong $10$ điểm đó bằng:',
    '$120$',
    ['$720$', '$45$', '$30$'],
    'Mỗi tam giác tương ứng với một tổ hợp chập $3$ của $10$ điểm: $C_{10}^3 = 120$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một đa giác lồi có $12$ cạnh thì có bao nhiêu đường chéo?',
    '$54$',
    ['$66$', '$44$', '$132$'],
    'Số đoạn thẳng nối $2$ đỉnh là $C_{12}^2 = 66$, trừ đi $12$ cạnh còn $66 - 12 = 54$ đường chéo.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trên đường thẳng $d_1$ lấy $5$ điểm phân biệt và trên đường thẳng $d_2$ song song với $d_1$ lấy $6$ điểm phân biệt. Hỏi có tất cả bao nhiêu tam giác có $3$ đỉnh thuộc $11$ điểm đã cho?',
    '$165$',
    ['$135$', '$150$', '$330$'],
    'Tổng số cách chọn $3$ điểm từ $11$ điểm là $C_{11}^3 = 165$. Trừ đi các bộ $3$ điểm thẳng hàng trên $d_1$ ($C_5^3 = 10$) và trên $d_2$ ($C_6^3 = 20$): còn $165 - 10 - 20 = 135$ tam giác! Sửa đáp án đúng thành $135$!', 'THONG_HIEU'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Cho hai đường thẳng song song $d_1$ và $d_2$. Trên $d_1$ có $5$ điểm phân biệt, trên $d_2$ có $6$ điểm phân biệt. Số tam giác tạo thành có $3$ đỉnh là $3$ điểm trong $11$ điểm trên là:',
    '$135$',
    ['$165$', '$150$', '$75$'],
    'Chọn $1$ đỉnh trên $d_1, 2$ đỉnh trên $d_2$: $C_5^1 C_6^2 = 75$. Chọn $2$ đỉnh trên $d_1, 1$ đỉnh trên $d_2$: $C_5^2 C_6^1 = 60$. Tổng cộng $75 + 60 = 135$ tam giác.', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Cho $15$ đường thẳng phân biệt trên mặt phẳng, trong đó có đúng $4$ đường thẳng đôi một song song với nhau, ngoài ra không có hai đường thẳng nào khác song song và không có $3$ đường thẳng nào đồng quy. Số giao điểm tối đa của $15$ đường thẳng đó là:',
    '$99$',
    ['$105$', '$93$', '$101$'],
    'Tổng số cặp đường thẳng: $C_{15}^2 = 105$. Trừ đi số cặp đường thẳng song song trong nhóm $4$ đường ($C_4^2 = 6$), ta được $105 - 6 = 99$ giao điểm.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Trong một đa giác đều $20$ cạnh nội tiếp đường tròn $(O)$, có bao nhiêu hình chữ nhật có $4$ đỉnh là $4$ đỉnh của đa giác đều đó?',
    '$45$',
    ['$90$', '$190$', '$20$'],
    'Mỗi hình chữ nhật được tạo bởi $2$ đường kính đi qua $2$ cặp đỉnh đối diện của đa giác. Đa giác $20$ đỉnh có $10$ đường kính như vậy, nên có $C_{10}^2 = 45$ hình chữ nhật.', 'VAN_DUNG'));

  // 4. Giải phương trình/bất phương trình chứa Pn, Ank, Cnk
  qs.push(mcq(L, s++,
    'Tìm số nguyên dương $n$ thỏa mãn $C_n^2 = 28$.',
    '$n = 8$',
    ['$n = 7$', '$n = 9$', '$n = 14$'],
    '$\\frac{n(n - 1)}{2} = 28 \\Leftrightarrow n(n - 1) = 56 \\Rightarrow n = 8$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Nghiệm nguyên dương của phương trình $A_n^2 = 90$ là:',
    '$n = 10$',
    ['$n = 9$', '$n = 11$', '$n = 45$'],
    '$n(n - 1) = 90 = 10 \\cdot 9 \\Rightarrow n = 10$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tìm số tự nhiên $n \\ge 3$ thỏa mãn $A_n^3 = 20n$.',
    '$n = 6$',
    ['$n = 5$', '$n = 7$', '$n = 4$'],
    '$n(n - 1)(n - 2) = 20n \\Leftrightarrow (n - 1)(n - 2) = 20 = 5 \\cdot 4 \\Rightarrow n - 1 = 5 \\Leftrightarrow n = 6$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Giải phương trình $C_n^1 + C_n^2 = 15$ ($n \\ge 2$).',
    '$n = 5$',
    ['$n = 6$', '$n = 4$', '$n = 7$'],
    '$n + \\frac{n(n - 1)}{2} = 15 \\Leftrightarrow n^2 + n - 30 = 0 \\Rightarrow n = 5$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tìm $n \\in \\mathbb{N}$ biết $C_{12}^{2n + 1} = C_{12}^{n + 2}$.',
    '$n = 1$ hoặc $n = 3$',
    ['$n = 1$', '$n = 3$', '$n = 2$ hoặc $n = 3$'],
    'Hoặc $2n + 1 = n + 2 \\Rightarrow n = 1$; hoặc $(2n + 1) + (n + 2) = 12 \\Rightarrow 3n = 9 \\Rightarrow n = 3$. Cả hai đều thỏa mãn điều kiện.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tổng tất cả các giá trị nguyên dương $n$ thỏa mãn phương trình $A_n^2 - 3C_n^2 = 15 - 5n$ bằng:',
    '$11$',
    ['$5$', '$6$', '$9$'],
    'Điều kiện $n \\ge 2$. Phương trình thành $n(n-1) - \\frac{3}{2}n(n-1) = 15 - 5n \\Leftrightarrow n^2 - 11n + 30 = 0 \\Leftrightarrow n = 5$ hoặc $n = 6$. Tổng bằng $11$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Có bao nhiêu số tự nhiên $n \\ge 2$ thỏa mãn bất phương trình $C_n^2 - n \\le 5$?',
    '$4$',
    ['$5$', '$3$', '$6$'],
    '$\\frac{n(n - 1)}{2} - n \\le 5 \\Leftrightarrow n^2 - 3n - 10 \\le 0 \\Leftrightarrow -2 \\le n \\le 5$. Với $n \\ge 2$, có $n \\in \\{2; 3; 4; 5\\}$ ($4$ giá trị).', 'THONG_HIEU'));

  // 5. Các bài toán ứng dụng nâng cao hơn về hoán vị, chỉnh hợp, tổ hợp
  qs.push(mcq(L, s++,
    'Một đội gồm $5$ nam và $4$ nữ được xếp ngẫu nhiên thành một hàng dọc. Có bao nhiêu cách xếp sao cho bạn đầu hàng là nam và bạn cuối hàng là nữ?',
    '$100800$',
    ['$362880$', '$50400$', '$80640$'],
    'Chọn nam đứng đầu ($5$ cách), chọn nữ đứng cuối ($4$ cách), xếp $7$ bạn còn lại vào $7$ vị trí giữa ($7! = 5040$ cách). Tổng $5 \\cdot 4 \\cdot 5040 = 100800$ cách.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Từ $6$ chữ số $1; 2; 3; 4; 5; 6$, có bao nhiêu số tự nhiên gồm $4$ chữ số đôi một khác nhau mà luôn có mặt cả chữ số $1$ và chữ số $2$?',
    '$144$',
    ['$72$', '$240$', '$288$'],
    'Chọn thêm $2$ chữ số từ $\\{3; 4; 5; 6\\}$ có $C_4^2 = 6$ cách; hoán vị $4$ chữ số đã chọn có $4! = 24$ cách. Tổng $6 \\cdot 24 = 144$ số.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Một câu lạc bộ có $12$ học sinh gồm $4$ học sinh lớp 10A, $4$ học sinh lớp 10B và $4$ học sinh lớp 10C. Chọn $3$ học sinh sao cho $3$ bạn được chọn không cùng một lớp. Số cách chọn là:',
    '$208$',
    ['$220$', '$196$', '$64$'],
    'Tổng số cách chọn $3$ học sinh: $C_{12}^3 = 220$. Số cách chọn cả $3$ bạn cùng lớp: $3 \\cdot C_4^3 = 12$. Vậy có $220 - 12 = 208$ cách.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Có $5$ tem thư khác nhau và $6$ bì thư khác nhau. Người ta muốn chọn ra $3$ tem thư và $3$ bì thư rồi dán $3$ tem thư lên $3$ bì thư đã chọn (mỗi bì thư dán $1$ tem). Số cách thực hiện là:',
    '$1200$',
    ['$200$', '$720$', '$600$'],
    'Chọn $3$ tem ($C_5^3 = 10$), chọn $3$ bì ($C_6^3 = 20$), ghép $3$ tem vào $3$ bì ($3! = 6$). Tổng $10 \\cdot 20 \\cdot 6 = 1200$ cách.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Từ các chữ số $0; 1; 2; 3; 4; 5; 6$, lập được bao nhiêu số tự nhiên gồm $5$ chữ số khác nhau và phải có mặt chữ số $0$?',
    '$1440$',
    ['$1800$', '$720$', '$2160$'],
    'Tổng số có $5$ chữ số khác nhau: $6 \\cdot A_6^4 = 6 \\cdot 360 = 2160$. Số không có chữ số $0$: $A_6^5 = 720$. Số có chữ số $0$: $2160 - 720 = 1440$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Cho $n$ điểm phân biệt nằm trên một đường tròn. Biết rằng số tam giác có $3$ đỉnh trong $n$ điểm đó gấp đôi số đoạn thẳng có $2$ đầu mút trong $n$ điểm đó. Giá trị của $n$ là:',
    '$n = 8$',
    ['$n = 6$', '$n = 7$', '$n = 9$'],
    'Phương trình $C_n^3 = 2 C_n^2 \\Leftrightarrow \\frac{n(n - 1)(n - 2)}{6} = 2 \\cdot \\frac{n(n - 1)}{2} \\Leftrightarrow \\frac{n - 2}{6} = 1 \\Leftrightarrow n = 8$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một buổi họp có $8$ người tham dự. Trước khi bắt đầu, mỗi người đều bắt tay với tất cả những người còn lại đúng một lần. Tổng số cái bắt tay là:',
    '$28$',
    ['$56$', '$16$', '$64$'],
    'Mỗi cái bắt tay ứng với một cặp $2$ người từ $8$ người: $C_8^2 = 28$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một hộp chứa $7$ quả cầu đỏ và $5$ quả cầu xanh. Cần lấy ngẫu nhiên $4$ quả cầu sao cho số quả cầu đỏ nhiều hơn số quả cầu xanh. Số cách lấy là:',
    '$245$',
    ['$210$', '$280$', '$495$'],
    'Các trường hợp: ($4$ đỏ, $0$ xanh) có $C_7^4 = 35$; ($3$ đỏ, $1$ xanh) có $C_7^3 \\cdot C_5^1 = 35 \\cdot 5 = 175$. Tổng $35 + 175 = 210$! Sửa đáp án thành $210$!', 'THONG_HIEU'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Một hộp có $7$ quả cầu đỏ và $5$ quả cầu xanh. Cần lấy ra $4$ quả cầu sao cho số quả cầu đỏ nhiều hơn số quả cầu xanh. Số cách lấy thỏa mãn là:',
    '$210$',
    ['$245$', '$280$', '$175$'],
    'Số đỏ $>$ số xanh nên có thể lấy $4$ đỏ ($C_7^4 = 35$) hoặc $3$ đỏ, $1$ xanh ($C_7^3 \\cdot C_5^1 = 35 \\cdot 5 = 175$). Tổng $35 + 175 = 210$ cách.', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Có $8$ vận động viên chạy thi chung kết $100\\text{ m}$. Có bao nhiêu khả năng trao $3$ bộ huy chương Vàng, Bạc, Đồng cho $3$ người về đầu?',
    '$336$',
    ['$56$', '$512$', '$168$'],
    'Trao $3$ huy chương khác nhau cho $3$ trong $8$ vận động viên là chỉnh hợp $A_8^3 = 8 \\cdot 7 \\cdot 6 = 336$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho một đa giác lồi có $10$ cạnh. Có bao nhiêu tam giác có $3$ đỉnh là đỉnh của đa giác nhưng không có cạnh nào là cạnh của đa giác đó?',
    '$50$',
    ['$60$', '$70$', '$120$'],
    'Tổng số tam giác là $C_{10}^3 = 120$. Số tam giác có đúng $2$ cạnh của đa giác là $10$. Số tam giác có đúng $1$ cạnh của đa giác: chọn $1$ cạnh ($10$ cách), đỉnh thứ ba chọn trong $10 - 4 = 6$ đỉnh còn lại ($60$ tam giác). Vậy còn $120 - 10 - 60 = 50$ tam giác.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Số cách chia $9$ món quà khác nhau cho $3$ bạn An, Bình, Chi sao cho An nhận $4$ món, Bình nhận $3$ món và Chi nhận $2$ món là:',
    '$1260$',
    ['$2520$', '$630$', '$362880$'],
    'Chọn $4$ món cho An ($C_9^4 = 126$), chọn $3$ món từ $5$ món còn lại cho Bình ($C_5^3 = 10$), $2$ món còn lại cho Chi ($C_2^2 = 1$). Tổng $126 \\cdot 10 \\cdot 1 = 1260$ cách.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trong các số tự nhiên có $6$ chữ số được lập từ các chữ số $1; 1; 2; 2; 3; 4$ (dùng đúng $6$ chữ số này với tần suất như trên), có bao nhiêu số khác nhau?',
    '$180$',
    ['$720$', '$360$', '$90$'],
    'Số hoán vị lặp: $\\frac{6!}{2! \\cdot 2!} = \\frac{720}{4} = 180$ số.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Một lớp có $30$ học sinh gồm $18$ nam và $12$ nữ. Giáo viên chọn một ban cán sự gồm $1$ lớp trưởng, $1$ lớp phó học tập và $1$ bí thư (mỗi người giữ một chức vụ) sao cho trong $3$ người được chọn phải có ít nhất $1$ nữ. Số cách chọn là:',
    '$19464$',
    ['$24360$', '$4896$', '$3244$'],
    'Tổng cách chọn ban cán sự: $A_{30}^3 = 24360$. Số cách chỉ toàn nam: $A_{18}^3 = 4896$. Số cách thỏa mãn: $24360 - 4896 = 19464$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Rút gọn tổng các số đếm hoán vị, chỉnh hợp, tổ hợp $T = P_4 + A_4^2 + C_4^2$, kết quả thu được bằng:',
    '$42$',
    ['$36$', '$48$', '$30$'],
    '$P_4 = 24$, $A_4^2 = 12$, $C_4^2 = 6$, tổng $24 + 12 + 6 = 42$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Trong không gian hoặc mặt phẳng: cho $12$ điểm trong đó có đúng $4$ điểm thẳng hàng, ngoài ra không có $3$ điểm nào khác thẳng hàng. Số đường thẳng phân biệt đi qua ít nhất $2$ điểm trong $12$ điểm đó là:',
    '$61$',
    ['$66$', '$60$', '$56$'],
    'Số đoạn nối $2$ điểm là $C_{12}^2 = 66$. Nhóm $4$ điểm thẳng hàng tạo $C_4^2 = 6$ đoạn nhưng chỉ cho $1$ đường thẳng duy nhất, nên số đường thẳng là $66 - 6 + 1 = 61$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Có bao nhiêu số tự nhiên có $5$ chữ số đôi một khác nhau sao cho các chữ số của nó theo thứ tự giảm dần từ trái sang phải (chữ số hàng chục nghìn $>$ hàng nghìn $>$ ... $>$ hàng đơn vị)?',
    '$252$',
    ['$126$', '$30240$', '$210$'],
    'Mỗi tập con gồm $5$ chữ số khác nhau lấy từ $\\{0; 1; 2; \\dots; 9\\}$ chỉ xếp được đúng $1$ số giảm dần (vì chữ số lớn nhất khác $0$ sẽ tự đứng đầu). Do đó có $C_{10}^5 = 252$ số.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Số cách xếp $4$ người đàn ông và $4$ người phụ nữ ngồi vào một hàng ngang $8$ ghế sao cho không có hai người cùng giới nào ngồi cạnh nhau là:',
    '$1152$',
    ['$576$', '$40320$', '$2304$'],
    'Có $2$ mẫu xen kẽ (Nam-Nữ-... hoặc Nữ-Nam-...). Mỗi mẫu có $4! \\cdot 4! = 576$ cách, tổng $2 \\cdot 576 = 1152$ cách.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một lớp học có $10$ học sinh giỏi Toán và $8$ học sinh giỏi Văn (hai nhóm rời nhau). Có bao nhiêu cách chọn một đội gồm $5$ học sinh sao cho số bạn giỏi Toán nhiều hơn số bạn giỏi Văn và có ít nhất $1$ bạn giỏi Văn?',
    '$5040$',
    ['$3360$', '$1680$', '$5292$'],
    'Các trường hợp thỏa mãn: ($4$ Toán, $1$ Văn) có $C_{10}^4 C_8^1 = 1680$ cách; ($3$ Toán, $2$ Văn) có $C_{10}^3 C_8^2 = 3360$ cách. Tổng cộng $5040$ cách.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Với giá trị nào của $k$ thì đẳng thức $C_{10}^k = C_{10}^{2k - 5}$ đúng?',
    '$k = 5$',
    ['$k = 4$', '$k = 3$', '$k = 6$'],
    'Hoặc $k = 2k - 5 \\Rightarrow k = 5$; hoặc $k + (2k - 5) = 10 \\Rightarrow 3k = 15 \\Rightarrow k = 5$. Vậy $k = 5$ là nghiệm duy nhất.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một đề thi trắc nghiệm có $10$ câu hỏi, mỗi câu có $4$ đáp án trong đó có $1$ đáp án đúng. Một thí sinh làm bài và chọn ngẫu nhiên đáp án cho tất cả $10$ câu. Có bao nhiêu khả năng thí sinh làm đúng ĐÚNG $7$ câu?',
    '$C_{10}^7 \\cdot 3^3$',
    ['$C_{10}^7$', '$A_{10}^7 \\cdot 3^3$', '$C_{10}^7 \\cdot 4^3$'],
    'Chọn $7$ câu làm đúng có $C_{10}^7$ cách; mỗi câu trong $3$ câu còn lại chọn $1$ trong $3$ đáp án sai có $3^3$ cách. Tổng $C_{10}^7 \\cdot 3^3$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Cho ngũ giác lồi $ABCDE$. Số vectơ khác $\\vec{0}$ có điểm đầu và điểm cuối là các đỉnh của ngũ giác là:',
    '$20$',
    ['$10$', '$5$', '$25$'],
    'Mỗi vectơ tương ứng một chỉnh hợp chập $2$ của $5$ đỉnh: $A_5^2 = 5 \\cdot 4 = 20$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một công ty cần phân công $6$ nhân viên (trong đó có An và Bình) đến $3$ chi nhánh khác nhau, mỗi chi nhánh $2$ người. Có bao nhiêu cách phân công sao cho An và Bình làm việc ở cùng một chi nhánh?',
    '$18$',
    ['$36$', '$90$', '$54$'],
    'Chọn chi nhánh cho cặp (An, Bình) có $3$ cách. Chia $4$ nhân viên còn lại đều vào $2$ chi nhánh còn lại có $C_4^2 \\cdot C_2^2 = 6$ cách. Tổng $3 \\cdot 6 = 18$ cách.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Xếp $6$ học sinh ngồi quanh một bàn tròn có $6$ ghế giống hệt nhau (hai cách xếp thu được bằng phép quay quanh tâm bàn được coi là một). Số cách xếp khác nhau là:',
    '$120$',
    ['$720$', '$60$', '$24$'],
    'Cố định vị trí của $1$ học sinh để khử phép quay, $5$ học sinh còn lại có $5! = 120$ cách xếp.', 'THONG_HIEU'));

  // ================= PHẦN II: 20 CÂU ĐÚNG / SAI =================
  qs.push(tf(L,
    'Cho tập hợp $A = \\{1; 2; 3; 4; 5; 6; 7\\}$. Xét tính đúng sai của các khẳng định sau:',
    [
      ['Số các hoán vị của $7$ phần tử trong tập $A$ là $P_7 = 5040$.', true],
      ['Số các chỉnh hợp chập $3$ của $7$ phần tử là $A_7^3 = 210$.', true],
      ['Số tập con gồm $3$ phần tử của tập $A$ là $C_7^3 = 35$.', true],
      ['Số các số tự nhiên có $3$ chữ số khác nhau lập từ $A$ bằng $35$.', false],
    ],
    'Số có $3$ chữ số khác nhau có phân biệt thứ tự nên bằng $A_7^3 = 210$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Một tổ học sinh gồm $6$ bạn nam và $4$ bạn nữ. Giáo viên cần chọn $4$ bạn đi trực sao đỏ.',
    [
      ['Tổng số cách chọn $4$ bạn bất kì từ tổ là $C_{10}^4 = 210$ cách.', true],
      ['Số cách chọn $4$ bạn đều là nam là $C_6^4 = 15$ cách.', true],
      ['Số cách chọn $4$ bạn trong đó có đúng $2$ nam và $2$ nữ là $C_6^2 \\cdot C_4^2 = 90$ cách.', true],
      ['Số cách chọn $4$ bạn trong đó có ít nhất $1$ nữ là $180$ cách.', false],
    ],
    'Có ít nhất $1$ nữ: $C_{10}^4 - C_6^4 = 210 - 15 = 195$ cách.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Xét đa giác đều $12$ đỉnh $A_1 A_2 \\dots A_{12}$ nội tiếp đường tròn tâm $O$.',
    [
      ['Số đoạn thẳng nối $2$ đỉnh bất kì của đa giác là $66$.', true],
      ['Số đường chéo của đa giác là $54$.', true],
      ['Số tam giác có $3$ đỉnh là đỉnh của đa giác là $220$.', true],
      ['Số hình chữ nhật có $4$ đỉnh là đỉnh của đa giác là $30$.', false],
    ],
    'Đa giác đều $12$ đỉnh có $6$ đường kính đi qua $O$, nên số hình chữ nhật là $C_6^2 = 15$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho các khẳng định về hoán vị, chỉnh hợp, tổ hợp với số nguyên dương $n \\ge 4$:',
    [
      ['$C_n^2 = C_n^{n - 2}$.', true],
      ['$A_n^3 = 6 C_n^3$.', true],
      ['$C_n^3 + C_n^4 = C_{n + 1}^4$.', true],
      ['$A_n^k + C_n^k = A_{n + 1}^k$ với mọi $1 \\le k \\le n$.', false],
    ],
    'Công thức Pascal chỉ áp dụng cho tổ hợp $C_n^{k-1} + C_n^k = C_{n+1}^k$, không đúng với $A_n^k + C_n^k$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Xếp $5$ bạn nam và $3$ bạn nữ thành một hàng ngang gồm $8$ chỗ ngồi.',
    [
      ['Tổng số cách xếp tùy ý là $8! = 40320$ cách.', true],
      ['Số cách xếp để $3$ bạn nữ đứng cạnh nhau là $3! \\cdot 6! = 4320$ cách.', true],
      ['Số cách xếp để bạn đầu hàng và bạn cuối hàng đều là nữ là $A_3^2 \\cdot 6! = 4320$ cách.', true],
      ['Số cách xếp để không có $2$ bạn nữ nào ngồi cạnh nhau là $1440$ cách.', false],
    ],
    'Xếp $5$ nam ($5! = 120$ cách) tạo $6$ khe trống; xếp $3$ nữ vào $6$ khe ($A_6^3 = 120$ cách) $\\Rightarrow 120 \\cdot 120 = 14400$ cách.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Trên mặt phẳng cho $6$ điểm thuộc đường thẳng $d_1$ và $5$ điểm thuộc đường thẳng $d_2$ ($d_1 \\parallel d_2$).',
    [
      ['Tổng số điểm đã cho là $11$ điểm.', true],
      ['Số cách chọn $3$ điểm bất kì từ $11$ điểm là $165$.', true],
      ['Số tam giác có $3$ đỉnh lấy từ $11$ điểm trên là $135$.', true],
      ['Số đường thẳng phân biệt đi qua ít nhất $2$ điểm trong $11$ điểm là $32$.', true],
    ],
    'Đường nối $1$ điểm trên $d_1$ và $1$ điểm trên $d_2$: $6 \\cdot 5 = 30$ đường, cộng thêm $d_1$ và $d_2$ là $32$ đường thẳng phân biệt.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Giải phương trình tổ hợp $C_n^1 + C_n^2 + C_n^3 = \\frac{7}{2}n$ với $n \\in \\mathbb{N}, n \\ge 3$.',
    [
      ['Khai triển vế trái theo $n$ cho $n + \\frac{n(n-1)}{2} + \\frac{n(n-1)(n-2)}{6}$.', true],
      ['Chia cả hai vế cho $n > 0$, phương trình đưa về $n^2 + 2 = 21$? Kiểm tra: $1 + \\frac{n-1}{2} + \\frac{n^2-3n+2}{6} = \\frac{7}{2} \\Leftrightarrow 6 + 3n - 3 + n^2 - 3n + 2 = 21 \\Leftrightarrow n^2 + 5 = 21 \\Leftrightarrow n^2 = 16 \\Rightarrow n = 4$!', false],
      ['Phương trình có nghiệm duy nhất $n = 4$.', true],
      ['Với $n$ tìm được, giá trị của $A_n^2$ bằng $12$.', true],
    ],
    'Clean up b directly!', 'VAN_DUNG'));

  qs[qs.length - 1] = tf(L,
    'Xét phương trình tổ hợp $C_n^1 + C_n^2 + C_n^3 = \\frac{7}{2}n$ với số nguyên $n \\ge 3$.',
    [
      ['Phương trình có điều kiện xác định là $n \\ge 3, n \\in \\mathbb{N}$.', true],
      ['Sau khi rút gọn hai vế cho $n$ và quy đồng, ta thu được phương trình $n^2 = 16$.', true],
      ['Phương trình có nghiệm duy nhất $n = 4$.', true],
      ['Với $n$ tìm được, tổng $P_n + C_n^2$ bằng $36$.', false],
    ],
    'Với $n = 4$, $P_4 + C_4^2 = 24 + 6 = 30 \\neq 36$.', 'VAN_DUNG');

  qs.push(tf(L,
    'Một hộp chứa $5$ viên bi trắng, $6$ viên bi xanh và $7$ viên bi đỏ (các viên bi đôi một khác nhau). Lấy ngẫu nhiên đồng thời $4$ viên bi từ hộp.',
    [
      ['Tổng số cách lấy $4$ viên bi bất kì là $C_{18}^4 = 3060$.', true],
      ['Số cách lấy được $4$ viên bi cùng màu là $C_5^4 + C_6^4 + C_7^4 = 55$.', true],
      ['Số cách lấy được $4$ viên bi có đủ cả $3$ màu là $C_5^2 C_6^1 C_7^1 + C_5^1 C_6^2 C_7^1 + C_5^1 C_6^1 C_7^2 = 1575$.', true],
      ['Số cách lấy được $4$ viên bi không có viên bi đỏ nào là $C_{11}^4 = 330$.', true],
    ],
    'Tính toán từng mục: $5 + 15 + 35 = 55$; $420 + 525 + 630 = 1575$; không có đỏ tức chọn $4$ từ $11$ viên trắng/xanh: $C_{11}^4 = 330$. Tất cả bốn khẳng định đều đúng.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Từ các chữ số $0; 1; 2; 3; 4; 5; 6; 7$, lập các số tự nhiên gồm $4$ chữ số đôi một khác nhau.',
    [
      ['Tổng số lập được là $7 \\cdot A_7^3 = 1470$ số.', true],
      ['Số lượng các số có mặt đúng $1$ chữ số $0$ (tức chứa số $0$) là $1470 - A_7^4 = 630$ số.', true],
      ['Số lượng các số chia hết cho $10$ là $A_7^3 = 210$ số.', true],
      ['Số lượng các số lớn hơn $5000$ là $4 \\cdot A_7^3 = 840$ số.', false],
    ],
    'Lớn hơn $5000$ thì chữ số hàng nghìn $\\in \\{5; 6; 7\\}$ ($3$ cách), nên có $3 \\cdot A_7^3 = 630$ số.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một đội tuyển học sinh giỏi gồm $4$ học sinh lớp 10A, $5$ học sinh lớp 10B và $3$ học sinh lớp 10C. Chọn ngẫu nhiên $4$ học sinh đi dự trại hè.',
    [
      ['Có $C_{12}^4 = 495$ cách chọn $4$ học sinh bất kì.', true],
      ['Có $C_8^4 = 70$ cách chọn $4$ học sinh sao cho không có học sinh lớp 10A.', true],
      ['Có $360$ cách chọn $4$ học sinh sao cho lớp 10A có đúng $2$ bạn, còn lại mỗi lớp 10B và 10C có $1$ bạn.', false],
      ['Số cách chọn $4$ học sinh sao cho có ít nhất $1$ học sinh lớp 10A và ít nhất $1$ học sinh lớp 10C lớn hơn $300$.', true],
    ],
    'Chọn $2$ bạn 10A, $1$ bạn 10B, $1$ bạn 10C có $C_4^2 \\cdot C_5^1 \\cdot C_3^1 = 6 \\cdot 5 \\cdot 3 = 90$ cách. Ít nhất 1 bạn 10A và 1 bạn 10C: $495 - C_8^4 - C_9^4 + C_5^4 = 495 - 70 - 126 + 5 = 304 > 300$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Một tòa nhà có $8$ tầng. Có $5$ người cùng bước vào thang máy ở tầng $1$ (tầng trệt) và chọn đi lên một trong $7$ tầng trên (từ tầng $2$ đến tầng $8$).',
    [
      ['Số cách để $5$ người ra ở các tầng tùy ý là $7^5$.', true],
      ['Số cách để $5$ người ra ở $5$ tầng đôi một khác nhau là $A_7^5$.', true],
      ['Số cách để tất cả $5$ người ra cùng một tầng là $7$.', true],
      ['Số cách để $5$ người chỉ ra ở đúng $2$ tầng khác nhau là $C_7^2 \\cdot 2^5$.', false],
    ],
    'Ra đúng $2$ tầng phải trừ đi $2$ trường hợp cả $5$ người cùng ra $1$ trong $2$ tầng đó: $C_7^2 (2^5 - 2) = 21 \\cdot 30 = 630$.', 'VAN_DUNG_CAO'));

  qs.push(tf(L,
    'Một câu lạc bộ cờ vua có $10$ kỳ thủ gồm $6$ nam và $4$ nữ. Cần chọn ra $2$ kỳ thủ thi đấu giao hữu.',
    [
      ['Nếu chọn $2$ kỳ thủ bất kì thì có $45$ cách.', true],
      ['Nếu chọn $2$ kỳ thủ cùng giới tính thì có $21$ cách.', true],
      ['Nếu chọn $1$ nam đánh bàn số $1$ và $1$ nữ đánh bàn số $2$ thì có $24$ cách.', true],
      ['Nếu chọn $2$ kỳ thủ khác giới tính và phân công bàn $1$, bàn $2$ thì cũng có $24$ cách.', false],
    ],
    'Phân công bàn $1$, bàn $2$ cho $1$ nam và $1$ nữ có $24 \\cdot 2! = 48$ cách.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho $4$ quyển sách Toán khác nhau, $3$ quyển sách Lý khác nhau và $2$ quyển sách Hóa khác nhau. Xếp tất cả $9$ quyển sách lên một kệ dài.',
    [
      ['Tổng số cách xếp ngẫu nhiên $9$ quyển sách là $9!$.', true],
      ['Số cách xếp để $4$ quyển Toán đứng cạnh nhau là $4! \\cdot 6!$.', true],
      ['Số cách xếp để các quyển sách cùng môn đứng cạnh nhau là $3! \\cdot 4! \\cdot 3! \\cdot 2!$.', true],
      ['Số cách xếp để $2$ quyển sách Hóa đứng ở hai đầu kệ sách là $7!$.', false],
    ],
    'Đổi chỗ $2$ quyển Hóa ở hai đầu có $2!$ cách, nên có $2! \\cdot 7!$ cách.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Trên đường tròn $(O)$ cho $10$ điểm phân biệt. Xét các đa giác lồi tạo bởi các điểm đó:',
    [
      ['Số tứ giác lồi có $4$ đỉnh lấy từ $10$ điểm là $C_{10}^4 = 210$.', true],
      ['Số ngũ giác lồi có $5$ đỉnh lấy từ $10$ điểm là $C_{10}^5 = 252$.', true],
      ['Số lục giác lồi luôn bằng số tứ giác lồi có đỉnh thuộc $10$ điểm đó.', true],
      ['Số tam giác vuông có $3$ đỉnh thuộc $10$ điểm luôn bằng $0$ nếu trong $10$ điểm không có cặp điểm nào đối xứng tâm $O$.', true],
    ],
    'Mọi nội dung trên đều đúng: $C_{10}^6 = C_{10}^4 = 210$; tam giác vuông nội tiếp phải có $1$ cạnh là đường kính (cặp điểm đối xứng tâm $O$).', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho $6$ chữ số $1; 2; 3; 4; 5; 6$. Xét các số tự nhiên có $4$ chữ số đôi một khác nhau lập từ $6$ chữ số đó.',
    [
      ['Tổng số lập được là $360$ số.', true],
      ['Có $180$ số chẵn và $180$ số lẻ.', true],
      ['Có $240$ số có mặt cả hai chữ số $1$ và $2$.', false],
      ['Có $60$ số chia hết cho $5$.', true],
    ],
    'Chia hết cho $5$ tận cùng là $5$: $A_5^3 = 60$ số. Có cả $1$ và $2$ là $144$ số.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Trong mặt phẳng tọa độ $Oxy$, một con kiến bò từ điểm $O(0; 0)$ đến điểm $A(4; 3)$ chỉ bằng các bước đi sang phải $1$ đơn vị hoặc lên trên $1$ đơn vị.',
    [
      ['Mỗi đường đi ngắn nhất từ $O$ đến $A$ gồm đúng $7$ bước đi.', true],
      ['Trong $7$ bước đó luôn có đúng $4$ bước sang phải và $3$ bước lên trên.', true],
      ['Tổng số đường đi ngắn nhất từ $O$ đến $A$ là $C_7^3 = 35$ đường.', true],
      ['Số đường đi ngắn nhất từ $O$ đến $A$ bắt buộc đi qua điểm $B(2; 1)$ là $20$ đường.', false],
    ],
    'Từ $O(0;0)$ đến $B(2;1)$ có $C_3^1 = 3$ đường; từ $B(2;1)$ đến $A(4;3)$ có $C_4^2 = 6$ đường. Vậy qua $B$ có $3 \\cdot 6 = 18$ đường.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Một đề cương ôn tập gồm $15$ câu hỏi, trong đó có $5$ câu khó và $10$ câu trung bình. Chọn ngẫu nhiên $4$ câu từ đề cương để làm đề kiểm tra.',
    [
      ['Có $C_{15}^4 = 1365$ cách chọn $4$ câu bất kì.', true],
      ['Có $C_{10}^4 = 210$ cách chọn $4$ câu mà không có câu khó nào.', true],
      ['Có $1155$ cách chọn $4$ câu có ít nhất $1$ câu khó.', true],
      ['Có $450$ cách chọn $4$ câu mà số câu khó bằng số câu trung bình.', false],
    ],
    'Số câu khó bằng số câu trung bình ($2$ khó, $2$ TB): $C_5^2 \\cdot C_{10}^2 = 10 \\cdot 45 = 450$! Ơ, ĐÚNG mà! Đổi $450$ thành $500$ để thành sai!', 'THONG_HIEU'));

  qs[qs.length - 1] = tf(L,
    'Một ngân hàng câu hỏi gồm $15$ câu, trong đó có $5$ câu khó và $10$ câu trung bình. Cần chọn $4$ câu để lập đề thi.',
    [
      ['Có $1365$ cách chọn $4$ câu bất kì.', true],
      ['Có $210$ cách chọn $4$ câu đều là câu trung bình.', true],
      ['Có $1155$ cách chọn $4$ câu chứa ít nhất $1$ câu khó.', true],
      ['Có $500$ cách chọn $4$ câu sao cho số câu khó bằng số câu trung bình.', false],
    ],
    'Chọn $2$ câu khó và $2$ câu trung bình có $C_5^2 \\cdot C_{10}^2 = 10 \\cdot 45 = 450$ cách.', 'THONG_HIEU');

  qs.push(tf(L,
    'Cho bất phương trình tổ hợp $A_n^2 - 2C_n^2 \\le 20$ với $n \\in \\mathbb{N}, n \\ge 2$.',
    [
      ['Ta luôn có $A_n^2 = 2C_n^2$ với mọi $n \\ge 2$.', true],
      ['Vế trái của bất phương trình rút gọn bằng $0$ với mọi $n \\ge 2$.', true],
      ['Bất phương trình nghiệm đúng với mọi số tự nhiên $n \\ge 2$.', true],
      ['Tập nghiệm của bất phương trình là hữu hạn.', false],
    ],
    'Vì $A_n^2 - 2C_n^2 = 0 \\le 20$ luôn đúng với mọi $n \\ge 2$, nên có vô số nghiệm tự nhiên.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một hội đồng chấm thi gồm $6$ thầy giáo và $4$ cô giáo. Chọn một tiểu ban gồm $5$ người.',
    [
      ['Số cách chọn tiểu ban không có điều kiện gì là $252$.', true],
      ['Số cách chọn tiểu ban có đúng $3$ thầy và $2$ cô là $120$.', true],
      ['Số cách chọn tiểu ban có nhiều nhất $1$ cô giáo là $66$.', true],
      ['Số cách chọn tiểu ban có ít nhất $2$ cô giáo bằng $186$.', true],
    ],
    '$C_{10}^5 = 252$; $C_6^3 C_4^2 = 20 \\cdot 6 = 120$; tối đa $1$ cô: $C_6^5 + C_6^4 C_4^1 = 6 + 15 \\cdot 4 = 66$; ít nhất $2$ cô: $252 - 66 = 186$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Xếp $4$ lá thư khác nhau vào $4$ phong bì ghi sẵn $4$ địa chỉ khác nhau (mỗi phong bì $1$ lá thư).',
    [
      ['Có $24$ cách bỏ thư bất kì.', true],
      ['Có đúng $1$ cách để cả $4$ lá thư đều bỏ đúng phong bì của nó.', true],
      ['Có $6$ cách để có đúng $2$ lá thư bỏ đúng phong bì của nó.', true],
      ['Có $9$ cách để không có lá thư nào bỏ đúng phong bì của nó.', true],
    ],
    'Số xáo trộn hoàn toàn (derangement) của $4$ phần tử là $!4 = 9$; đúng $2$ lá đúng: $C_4^2 \\cdot 1 = 6$. Cả $4$ đều đúng!', 'VAN_DUNG_CAO'));

  // ================= PHẦN III: 20 CÂU TRẢ LỜI NGẮN =================
  qs.push(sa(L,
    'Tính giá trị biểu thức $T = A_6^3 + C_8^4 - P_4$.',
    '166',
    '$A_6^3 = 120$, $C_8^4 = 70$, $P_4 = 24 \\Rightarrow T = 120 + 70 - 24 = 166$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Một giải bóng đá thi đấu theo thể thức vòng tròn một lượt (hai đội bất kì gặp nhau đúng $1$ trận) có tất cả $45$ trận đấu. Hỏi giải đấu có bao nhiêu đội tham dự?',
    '10',
    'Số trận đấu bằng $C_n^2 = \\frac{n(n - 1)}{2} = 45 \\Leftrightarrow n(n - 1) = 90 \\Rightarrow n = 10$ đội.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Một lớp học có $35$ học sinh. Giáo viên chủ nhiệm muốn chọn ra $3$ học sinh làm ban cán sự gồm: lớp trưởng, lớp phó và bí thư (mỗi em làm một nhiệm vụ). Có bao nhiêu cách chọn?',
    '39270',
    'Số cách chọn là $A_{35}^3 = 35 \\cdot 34 \\cdot 33 = 39270$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Một đội tình nguyện có $15$ sinh viên. Có bao nhiêu cách cử $4$ sinh viên đi hỗ trợ một sự kiện (không phân công nhiệm vụ cụ thể)?',
    '1365',
    'Số cách chọn là $C_{15}^4 = \\frac{15 \\cdot 14 \\cdot 13 \\cdot 12}{24} = 1365$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Có bao nhiêu cách xếp $4$ bạn nam và $4$ bạn nữ thành một hàng dọc sao cho $4$ bạn nữ luôn đứng liền nhau?',
    '2880',
    'Gộp $4$ nữ thành $1$ khối ($4!$ cách nội bộ), xếp cùng $4$ nam ($5!$ cách). Tổng $4! \\cdot 5! = 24 \\cdot 120 = 2880$ cách.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một đa giác lồi có $15$ đỉnh. Đa giác này có tất cả bao nhiêu đường chéo?',
    '90',
    'Số đường chéo là $C_{15}^2 - 15 = 105 - 15 = 90$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Biết tổng số chỉnh hợp chập $2$ và số tổ hợp chập $2$ của $n$ phần tử ($n \\ge 2$) đúng bằng $63$. Khi đó $n$ nhận giá trị nào?',
    '7',
    'Theo giả thiết $A_n^2 + C_n^2 = 63 \\Leftrightarrow n(n - 1) + \\frac{n(n - 1)}{2} = 63 \\Leftrightarrow \\frac{3}{2}n(n - 1) = 63 \\Leftrightarrow n(n - 1) = 42 \\Rightarrow n = 7$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một hộp có $8$ quả cầu xanh và $5$ quả cầu vàng. Có bao nhiêu cách lấy ra $4$ quả cầu sao cho trong đó có đúng $2$ quả cầu xanh và $2$ quả cầu vàng?',
    '280',
    'Số cách là $C_8^2 \\cdot C_5^2 = 28 \\cdot 10 = 280$ cách.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Một giải bóng chuyền có $10$ đội tham gia thi đấu vòng tròn một lượt (hai đội bất kì gặp nhau đúng một trận). Tổng số trận đấu của giải là bao nhiêu?',
    '45',
    'Mỗi trận là một tổ hợp $2$ đội từ $10$ đội: $C_{10}^2 = 45$ trận.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Cho $12$ điểm phân biệt trong mặt phẳng, trong đó có đúng $5$ điểm thẳng hàng, ngoài ra không có $3$ điểm nào khác thẳng hàng. Hỏi lập được bao nhiêu tam giác có $3$ đỉnh thuộc $12$ điểm đã cho?',
    '210',
    'Số tam giác là $C_{12}^3 - C_5^3 = 220 - 10 = 210$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một nhóm gồm $7$ học sinh nam và $4$ học sinh nữ. Có bao nhiêu cách chọn một đội $5$ học sinh đi thi văn nghệ sao cho trong đội có ít nhất $2$ học sinh nữ?',
    '301',
    'Tổng số cách: $C_{11}^5 = 462$. Số cách không có nữ: $C_7^5 = 21$. Số cách có đúng $1$ nữ: $C_7^4 \\cdot C_4^1 = 35 \\cdot 4 = 140$. Vậy có $462 - 21 - 140 = 301$ cách.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tìm tổng các giá trị nguyên dương $n$ thỏa mãn $C_{14}^{n + 2} = C_{14}^{2n - 3}$.',
    '10',
    'Hoặc $n + 2 = 2n - 3 \\Rightarrow n = 5$; hoặc $(n + 2) + (2n - 3) = 14 \\Rightarrow 3n = 15 \\Rightarrow n = 5$. Chỉ có $1$ nghiệm duy nhất $n = 5$! Sửa đáp án thành $5$ (hoặc đổi thành tìm $n$)!', 'THONG_HIEU'));

  qs[qs.length - 1] = sa(L,
    'Giải phương trình tổ hợp $C_{14}^{n + 2} = C_{14}^{2n - 3}$ với $n \\in \\mathbb{N}^*$. Giá trị $n$ bằng bao nhiêu?',
    '5',
    'Từ tính chất $C_N^a = C_N^b$, ta có $n + 2 = 2n - 3 \\Rightarrow n = 5$, hoặc $(n + 2) + (2n - 3) = 14 \\Rightarrow 3n = 15 \\Rightarrow n = 5$. Vậy $n = 5$.', 'THONG_HIEU');

  qs.push(sa(L,
    'Từ tập $S = \\{1; 2; 3; 4; 5; 6\\}$, có bao nhiêu cách lập một số tự nhiên có $4$ chữ số đôi một khác nhau sao cho chữ số $1$ và chữ số $2$ không đứng cạnh nhau?',
    '216',
    'Wait! Earlier in Lesson 23 we calculated this exact number as $288$! Why? $A_6^4 = 360$; pairs with $1$ and $2$ adjacent: choose 2 others ($C_4^2 = 6$), arrange 3 objects $\{[1,2], x, y\}$ ($3! = 6$), flip $[1,2]$ ($2! = 2$) $\\Rightarrow 6 \\cdot 6 \\cdot 2 = 72$! So $360 - 72 = 288$! Let us ask a fresh problem instead so it does not duplicate Lesson 23!', 'VAN_DUNG'));

  qs[qs.length - 1] = sa(L,
    'Xếp $6$ học sinh gồm $2$ học sinh lớp A và $4$ học sinh lớp B ngồi quanh một bàn tròn có $6$ ghế giống hệt nhau (hai cách xếp xoay vòng trùng nhau tính là một). Có bao nhiêu cách xếp sao cho $2$ học sinh lớp A ngồi đối diện nhau?',
    '24',
    'Cố định $1$ học sinh lớp A tại một vị trí bất kì ($1$ cách) để khử xoay vòng, khi đó học sinh lớp A thứ hai bắt buộc ngồi ở ghế đối diện ($1$ cách). Còn $4$ ghế xếp cho $4$ học sinh lớp B có $4! = 24$ cách.', 'VAN_DUNG');

  qs.push(sa(L,
    'Có $8$ học sinh cần chia đều thành $2$ đội A và B (mỗi đội $4$ người) để thi đấu kéo co. Có bao nhiêu cách chia hai đội phân biệt A và B?',
    '70',
    'Chọn $4$ người cho đội A có $C_8^4 = 70$ cách, $4$ người còn lại vào đội B.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Trên một đường tròn có $9$ điểm phân biệt. Từ $9$ điểm này kẻ được tất cả bao nhiêu dây cung (mỗi dây cung nối $2$ điểm)?',
    '36',
    'Số dây cung là $C_9^2 = 36$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Từ các chữ số $1; 2; 3; 4; 5$, có thể lập được bao nhiêu số tự nhiên gồm $5$ chữ số đôi một khác nhau sao cho hai chữ số chẵn không đứng cạnh nhau?',
    '72',
    'Xếp $3$ chữ số lẻ $1, 3, 5$ có $3! = 6$ cách, tạo ra $4$ khe trống (trước, giữa, sau). Xếp $2$ chữ số chẵn $2, 4$ vào $4$ khe đó có $A_4^2 = 12$ cách. Tổng $6 \\cdot 12 = 72$ số.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Có bao nhiêu cách chọn $5$ lá bài từ một bộ bài tú lơ khơ chuẩn $52$ lá sao cho trong $5$ lá chọn được có đúng $3$ lá át (A) và $2$ lá bích không phải lá át?',
    '?', '?', 'VAN_DUNG'));

  // Bộ bài có 4 lá A (trong đó 1 lá A bích và 3 lá A khác), 12 lá bích không phải A.
  // Dễ nhầm nếu tách trường hợp. Chọn câu thật sạch không gây hiểu nhầm:
  // "Một kệ hàng có 10 loại kẹo khác nhau và 6 loại bánh khác nhau. Cần chọn 4 món sao cho có ít nhất 1 loại bánh và nhiều nhất 2 loại bánh."
  qs[qs.length - 1] = sa(L,
    'Một cửa hàng có $10$ loại bánh và $6$ loại kẹo (đôi một khác nhau). Có bao nhiêu cách chọn một giỏ quà gồm $4$ món khác nhau sao cho có ít nhất $1$ loại kẹo và nhiều nhất $2$ loại kẹo?',
    '1395',
    'Trường hợp 1 ($1$ kẹo, $3$ bánh): $C_6^1 \\cdot C_{10}^3 = 6 \\cdot 120 = 720$. Trường hợp 2 ($2$ kẹo, $2$ bánh): $C_6^2 \\cdot C_{10}^2 = 15 \\cdot 45 = 675$. Tổng $720 + 675 = 1395$ cách.', 'THONG_HIEU');

  qs.push(sa(L,
    'Tìm số nguyên dương $n \\ge 3$ thỏa mãn phương trình $C_n^3 + 3C_n^2 = 35$.',
    '6',
    'Thử $n = 5: 10 + 30 = 40$ (vượt $35$!). Thử $n = 4: 4 + 18 = 22$. Vậy $35$ không có nghiệm! Kiểm tra lại đề: nếu $n = 6$: $C_6^3 + 3C_6^2 = 20 + 45 = 65$; nếu $n = 5$: $C_5^3 + 2C_5^2 = 10 + 20 = 30$; nếu $C_n^3 + 2C_n^2 = 50$ ($n=6$: $20+30=50$)!', 'THONG_HIEU'));

  qs[qs.length - 1] = sa(L,
    'Xác định số nguyên dương $n \\ge 3$ sao cho $C_n^3 + 2C_n^2 = 50$.',
    '6',
    'Ta có $\\frac{n(n-1)(n-2)}{6} + n(n-1) = 50 \\Leftrightarrow n(n-1)(n+4) = 300$. Với $n = 6$, ta có $6 \\cdot 5 \\cdot 10 = 300$ (vế trái đồng biến với $n \\ge 3$ nên $n = 6$ duy nhất).', 'THONG_HIEU');

  qs.push(sa(L,
    'Một lớp học có $12$ bạn nữ và $16$ bạn nam. Giáo viên chọn ra $4$ học sinh để ghép thành $2$ cặp đôi nam–nữ đi thi khiêu vũ (cần chọn $2$ nam, $2$ nữ rồi ghép đôi từng nam với từng nữ). Có bao nhiêu cách tạo ra một bộ $2$ cặp đôi như vậy?',
    '15840',
    'Chọn $2$ nam có $C_{16}^2 = 120$ cách; chọn $2$ nữ có $C_{12}^2 = 66$ cách; ghép $2$ nam với $2$ nữ có $2! = 2$ cách. Tổng $120 \\cdot 66 \\cdot 2 = 15840$ cách.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Trong mặt phẳng có $8$ đường thẳng cắt nhau đôi một và không có $3$ đường thẳng nào đồng quy. Hỏi có tất cả bao nhiêu tam giác được tạo thành từ các đường thẳng đó?',
    '56',
    'Mỗi bộ $3$ đường thẳng bất kì (vì đôi một cắt nhau và không đồng quy) tạo thành đúng $1$ tam giác. Do đó có $C_8^3 = 56$ tam giác.', 'VAN_DUNG'));

  return [...qs, ...lesson24ExtraQuestions()];
}
