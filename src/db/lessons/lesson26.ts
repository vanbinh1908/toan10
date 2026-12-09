import { GeneratedQuestion, mcq, tf, sa } from './helpers';
import { lesson26ExtraQuestions } from './extra/lesson26Extra';

const L = 26;

export function lesson26Questions(): GeneratedQuestion[] {
  const qs: GeneratedQuestion[] = [];
  let s = 0;

  // ================= PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN =================
  // 1. Phép thử ngẫu nhiên, không gian mẫu và biến cố cơ bản
  qs.push(mcq(L, s++,
    'Tập hợp tất cả các kết quả có thể xảy ra của một phép thử ngẫu nhiên được gọi là gì?',
    'Không gian mẫu',
    ['Biến cố chắc chắn', 'Biến cố đối', 'Kết quả thuận lợi'],
    'Theo định nghĩa, không gian mẫu $\\Omega$ là tập hợp tất cả các kết quả có thể xảy ra của phép thử.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Gieo một đồng xu cân đối và đồng chất một lần (kí hiệu $S$ là mặt sấp, $N$ là mặt ngửa). Không gian mẫu $\\Omega$ của phép thử là:',
    '$\\{S; N\\}$',
    ['$\\{S\\}$', '$\\{SS; NN\\}$', '$\\{S; N; SN\\}$'],
    'Khi gieo một đồng xu một lần chỉ có hai kết quả có thể xảy ra là sấp ($S$) hoặc ngửa ($N$).', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một con xúc xắc cân đối có $6$ mặt được đánh số từ $1$ đến $6$. Khi gieo con xúc xắc đó $1$ lần, số phần tử của không gian mẫu $n(\\Omega)$ bằng:',
    '$6$',
    ['$1$', '$12$', '$36$'],
    'Không gian mẫu $\\Omega = \\{1; 2; 3; 4; 5; 6\\}$ nên $n(\\Omega) = 6$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Khi tung đồng thời hai đồng xu phân biệt (một đồng $1\\,000$ đồng và một đồng $5\\,000$ đồng), có bao nhiêu kết quả có thể xuất hiện?',
    '$4$',
    ['$2$', '$3$', '$6$'],
    'Các kết quả là $SS, SN, NS, NN$, do đó $n(\\Omega) = 2 \\times 2 = 4$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Xét phép thử gieo liên tiếp một đồng xu $3$ lần. Kí hiệu mỗi kết quả bằng một dãy $3$ chữ cái gồm $S$ hoặc $N$. Số phần tử của không gian mẫu là:',
    '$8$',
    ['$6$', '$4$', '$9$'],
    'Mỗi lần gieo có $2$ khả năng nên $n(\\Omega) = 2^3 = 8$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Bạn An tung một con xúc xắc hai lần liên tiếp và ghi lại cặp số $(a; b)$ của số chấm xuất hiện ở lần một và lần hai. Giá trị của $n(\\Omega)$ là:',
    '$36$',
    ['$12$', '$18$', '$24$'],
    'Lần thứ nhất có $6$ khả năng, lần thứ hai có $6$ khả năng nên $n(\\Omega) = 6 \\times 6 = 36$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Trong một chiếc hộp kín đựng $5$ tấm thẻ được ghi số lần lượt là $1, 2, 3, 4, 5$. Rút ngẫu nhiên cùng lúc $1$ tấm thẻ, biến cố $A$: "Rút được thẻ ghi số nguyên tố" viết dưới dạng tập hợp là:',
    '$\\{2; 3; 5\\}$',
    ['$\\{1; 2; 3; 5\\}$', '$\\{1; 3; 5\\}$', '$\\{2; 4\\}$'],
    'Trong các số $1, 2, 3, 4, 5$, các số nguyên tố là $2, 3, 5$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Phát biểu nào sau đây mô tả đúng khái niệm biến cố không thể?',
    'Biến cố không bao giờ xảy ra khi thực hiện phép thử, kí hiệu là $\\emptyset$',
    ['Biến cố có xác suất bằng $1$', 'Biến cố luôn xảy ra trong mọi lần thử', 'Biến cố chứa ít nhất một phần tử của $\\Omega$'],
    'Biến cố không thể là tập rỗng $\\emptyset$, không bao giờ xảy ra khi thực hiện phép thử.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Khi tung một con xúc xắc cân đối thông thường $6$ mặt, biến cố nào dưới đây là biến cố chắc chắn?',
    'Số chấm xuất hiện nhỏ hơn $7$',
    ['Số chấm xuất hiện bằng $6$', 'Số chấm xuất hiện là số chẵn', 'Số chấm xuất hiện lớn hơn $6$'],
    'Mọi mặt của xúc xắc đều có số chấm từ $1$ đến $6$, nên chắc chắn nhỏ hơn $7$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Trong phép thử quay một bánh xe chia $8$ phần bằng nhau ghi các số từ $1$ đến $8$, biến cố "Kim chỉ vào ô ghi số $9$" có xác suất bằng bao nhiêu?',
    '$0$',
    ['$1$', '$\\dfrac{1}{8}$', '$\\dfrac{1}{9}$'],
    'Không có ô nào ghi số $9$ nên đây là biến cố không thể, xác suất bằng $0$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho $A$ là một biến cố bất kì trong không gian mẫu $\\Omega$. Mối liên hệ giữa số phần tử của $A$ và biến cố đối $\\overline{A}$ là:',
    '$n(\\overline{A}) = n(\\Omega) - n(A)$',
    ['$n(\\overline{A}) = n(A) - n(\\Omega)$', '$n(\\overline{A}) = n(\\Omega) + n(A)$', '$n(\\overline{A}) = \\dfrac{n(\\Omega)}{n(A)}$'],
    'Vì $A$ và $\\overline{A}$ là hai tập hợp rời nhau hợp lại bằng $\\Omega$ nên $n(A) + n(\\overline{A}) = n(\\Omega)$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Với mọi biến cố $A$ liên quan đến phép thử có không gian mẫu hữu hạn gồm các kết quả đồng khả năng, xác suất $P(A)$ luôn thỏa mãn bất đẳng thức nào?',
    '$0 \\le P(A) \\le 1$',
    ['$-1 \\le P(A) \\le 1$', '$0 < P(A) < 1$', '$P(A) \\ge 1$'],
    'Xác suất của mọi biến cố luôn nằm trong đoạn $[0; 1]$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Nếu xác suất của biến cố $A$ là $P(A) = 0{,}38$ thì xác suất của biến cố đối $\\overline{A}$ bằng:',
    '$0{,}62$',
    ['$0{,}38$', '$0{,}72$', '$1{,}38$'],
    'Ta có $P(\\overline{A}) = 1 - P(A) = 1 - 0{,}38 = 0{,}62$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Phát biểu nào sau đây đúng về biến cố đối $\\overline{A}$ của biến cố $A$: "Gieo một con xúc xắc được mặt có số chấm chẵn"?',
    'Gieo một con xúc xắc được mặt có số chấm lẻ',
    ['Gieo một con xúc xắc được mặt có số chấm chia hết cho $3$', 'Gieo một con xúc xắc được mặt $1$ chấm', 'Gieo một con xúc xắc được mặt nguyên tố'],
    'Trong tập $\\{1; 2; 3; 4; 5; 6\\}$, phần bù của tập các số chẵn $\\{2; 4; 6\\}$ là tập các số lẻ $\\{1; 3; 5\\}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho biến cố $E$: "Cả $3$ đồng xu được gieo đều xuất hiện mặt sấp". Biến cố đối $\\overline{E}$ được phát biểu thành lời là:',
    'Có ít nhất một đồng xu xuất hiện mặt ngửa',
    ['Cả $3$ đồng xu đều xuất hiện mặt ngửa', 'Có đúng $1$ đồng xu xuất hiện mặt ngửa', 'Không có đồng xu nào xuất hiện mặt ngửa'],
    'Phủ định của "cả $3$ đều sấp" là "có ít nhất $1$ đồng xu không sấp", tức có ít nhất $1$ mặt ngửa.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Rút ngẫu nhiên $1$ lá bài từ bộ bài tú lơ khơ $52$ lá tiêu chuẩn. Số kết quả thuận lợi cho biến cố "Lá bài rút ra mang chất cơ" là:',
    '$13$',
    ['$4$', '$26$', '$1$'],
    'Bộ bài $52$ lá chia đều thành $4$ chất (cơ, rô, chuồn, bích), mỗi chất có $13$ lá.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một hộp chứa $4$ viên bi xanh, $5$ viên bi đỏ và $3$ viên bi vàng có kích thước và khối lượng như nhau. Lấy ngẫu nhiên $1$ viên bi. Xác suất để lấy được viên bi màu đỏ là:',
    '$\\dfrac{5}{12}$',
    ['$\\dfrac{1}{3}$', '$\\dfrac{5}{7}$', '$\\dfrac{1}{4}$'],
    'Tổng số bi là $4 + 5 + 3 = 12$. Có $5$ bi đỏ nên $P = \\dfrac{5}{12}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Trong các số tự nhiên từ $1$ đến $20$, chọn ngẫu nhiên một số. Xác suất để số được chọn chia hết cho $5$ bằng:',
    '$\\dfrac{1}{5}$',
    ['$\\dfrac{1}{4}$', '$\\dfrac{3}{20}$', '$\\dfrac{2}{5}$'],
    'Các số chia hết cho $5$ trong đoạn $[1; 20]$ là $5, 10, 15, 20$ ($4$ số). Vậy $P = \\dfrac{4}{20} = \\dfrac{1}{5}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một lớp học có $18$ học sinh nam và $22$ học sinh nữ. Giáo viên gọi ngẫu nhiên một học sinh lên bảng trả lời câu hỏi. Xác suất để người được gọi là học sinh nữ bằng:',
    '$\\dfrac{11}{20}$',
    ['$\\dfrac{9}{20}$', '$\\dfrac{9}{11}$', '$\\dfrac{1}{22}$'],
    'Số học sinh cả lớp là $18 + 22 = 40$, số học sinh nữ là $22$. Xác suất là $\\dfrac{22}{40} = \\dfrac{11}{20}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Chọn ngẫu nhiên một ngày trong tuần lễ (từ Thứ Hai đến Chủ Nhật). Xác suất để ngày được chọn là hai ngày cuối tuần (Thứ Bảy hoặc Chủ Nhật) bằng:',
    '$\\dfrac{2}{7}$',
    ['$\\dfrac{5}{7}$', '$\\dfrac{1}{7}$', '$\\dfrac{2}{5}$'],
    'Một tuần có $7$ ngày đồng khả năng, cuối tuần có $2$ ngày nên $P = \\dfrac{2}{7}$.', 'NHAN_BIET'));

  // 2. Không gian mẫu & xác suất phép thử 2 bước (đồng xu, xúc xắc, thẻ số)
  qs.push(mcq(L, s++,
    'Gieo đồng thời hai đồng xu cân đối. Xác suất để thu được kết quả gồm một mặt sấp và một mặt ngửa là:',
    '$\\dfrac{1}{2}$',
    ['$\\dfrac{1}{4}$', '$\\dfrac{3}{4}$', '$\\dfrac{1}{3}$'],
    'Không gian mẫu có $4$ phần tử: $SS, SN, NS, NN$. Biến cố thuận lợi gồm $SN, NS$ ($2$ kết quả) nên $P = \\dfrac{2}{4} = \\dfrac{1}{2}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tung một đồng xu cân đối $3$ lần liên tiếp. Xác suất để số lần xuất hiện mặt ngửa nhiều hơn số lần xuất hiện mặt sấp là:',
    '$\\dfrac{1}{2}$',
    ['$\\dfrac{3}{8}$', '$\\dfrac{1}{4}$', '$\\dfrac{5}{8}$'],
    'Trong $8$ kết quả, số mặt ngửa nhiều hơn mặt sấp ứng với $2$ ngửa $1$ sấp ($3$ trường hợp) hoặc $3$ ngửa ($1$ trường hợp), tổng $4$ kết quả. Vậy $P = \\dfrac{4}{8} = \\dfrac{1}{2}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Gieo một đồng xu liên tiếp $3$ lần. Xác suất để trong $3$ lần gieo đó có đúng $2$ lần xuất hiện mặt sấp là:',
    '$\\dfrac{3}{8}$',
    ['$\\dfrac{1}{8}$', '$\\dfrac{1}{4}$', '$\\dfrac{5}{8}$'],
    'Các kết quả có đúng $2$ mặt sấp là $SSN, SNS, NSS$. Xác suất là $\\dfrac{3}{8}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một cặp vợ chồng dự định sinh $3$ người con (giả sử khả năng sinh trai hay gái ở mỗi lần là như nhau). Tính xác suất để cặp vợ chồng đó sinh được cả con trai lẫn con gái.',
    '$\\dfrac{3}{4}$',
    ['$\\dfrac{1}{4}$', '$\\dfrac{7}{8}$', '$\\dfrac{1}{2}$'],
    'Không gian mẫu có $2^3 = 8$ kết quả. Biến cố đối "chỉ toàn trai hoặc chỉ toàn gái" có $2$ kết quả ($TTT, GGG$). Vậy $P = 1 - \\dfrac{2}{8} = \\dfrac{3}{4}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Gieo ngẫu nhiên một con xúc xắc cân đối $2$ lần. Xác suất để ở cả hai lần gieo đều thu được mặt có số chấm giống nhau là:',
    '$\\dfrac{1}{6}$',
    ['$\\dfrac{1}{36}$', '$\\dfrac{5}{6}$', '$\\dfrac{1}{12}$'],
    'Có $6$ cặp giống nhau: $(1;1), (2;2), (3;3), (4;4), (5;5), (6;6)$ trong tổng số $36$ cặp. Vậy $P = \\dfrac{6}{36} = \\dfrac{1}{6}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Khi gieo đồng thời hai con xúc xắc cân đối khác màu, xác suất để tổng số chấm trên mặt xuất hiện của hai con xúc xắc bằng $7$ là:',
    '$\\dfrac{1}{6}$',
    ['$\\dfrac{5}{36}$', '$\\dfrac{7}{36}$', '$\\dfrac{1}{9}$'],
    'Các cặp có tổng bằng $7$ là $(1;6), (2;5), (3;4), (4;3), (5;2), (6;1)$ ($6$ cặp). Vậy $P = \\dfrac{6}{36} = \\dfrac{1}{6}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Gieo một con xúc xắc hai lần liên tiếp. Xác suất để tổng số chấm trong hai lần gieo nhỏ hơn $5$ bằng:',
    '$\\dfrac{1}{6}$',
    ['$\\dfrac{5}{36}$', '$\\dfrac{1}{9}$', '$\\dfrac{2}{9}$'],
    'Các cặp có tổng $< 5$ (tức tổng bằng $2, 3, 4$) gồm $(1;1), (1;2), (2;1), (1;3), (2;2), (3;1)$ — gồm $6$ cặp. Suy ra $P = \\dfrac{6}{36} = \\dfrac{1}{6}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tung hai con xúc xắc cân đối một lần. Xác suất để tích số chấm trên hai mặt xuất hiện là một số lẻ bằng:',
    '$\\dfrac{1}{4}$',
    ['$\\dfrac{1}{2}$', '$\\dfrac{3}{4}$', '$\\dfrac{1}{3}$'],
    'Tích hai số là số lẻ khi và chỉ khi cả hai số đều lẻ. Mỗi con có $3$ mặt lẻ ($1, 3, 5$) nên có $3 \\times 3 = 9$ cặp thuận lợi. Vậy $P = \\dfrac{9}{36} = \\dfrac{1}{4}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Gieo hai con xúc xắc cân đối. Biết biến cố $B$: "Tích số chấm xuất hiện trên hai mặt là số chẵn", giá trị của $P(B)$ là:',
    '$\\dfrac{3}{4}$',
    ['$\\dfrac{1}{2}$', '$\\dfrac{1}{4}$', '$\\dfrac{2}{3}$'],
    '$B$ là biến cố đối của "tích hai số chấm là số lẻ". Từ $P(\\overline{B}) = \\dfrac{1}{4}$ suy ra $P(B) = 1 - \\dfrac{1}{4} = \\dfrac{3}{4}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Thực hiện gieo một con xúc xắc cân đối hai lần. Xác suất để kết quả lần gieo thứ nhất lớn hơn kết quả lần gieo thứ hai là:',
    '$\\dfrac{5}{12}$',
    ['$\\dfrac{1}{2}$', '$\\dfrac{7}{12}$', '$\\dfrac{1}{3}$'],
    'Trong $36$ cặp có $6$ cặp bằng nhau. $30$ cặp còn lại chia đều cho trường hợp lần $1 >$ lần $2$ và lần $1 <$ lần $2$, mỗi loại $15$ cặp. Vậy $P = \\dfrac{15}{36} = \\dfrac{5}{12}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một con xúc xắc cân đối được gieo $2$ lần. Xác suất để xuất hiện ít nhất một mặt $6$ chấm là:',
    '$\\dfrac{11}{36}$',
    ['$\\dfrac{1}{3}$', '$\\dfrac{10}{36}$', '$\\dfrac{25}{36}$'],
    'Biến cố đối là cả hai lần đều không ra mặt $6$, có $5 \\times 5 = 25$ cặp. Vậy $P = 1 - \\dfrac{25}{36} = \\dfrac{11}{36}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Gieo đồng thời một đồng xu và một con xúc xắc cân đối. Số phần tử của không gian mẫu là:',
    '$12$',
    ['$8$', '$18$', '$36$'],
    'Đồng xu có $2$ khả năng, xúc xắc có $6$ khả năng, theo quy tắc nhân $n(\\Omega) = 2 \\times 6 = 12$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Tung đồng thời một đồng xu cân đối và một con xúc xắc cân đối. Xác suất để đồng xu ra mặt ngửa và xúc xắc ra mặt có số chấm lớn hơn $4$ bằng:',
    '$\\dfrac{1}{6}$',
    ['$\\dfrac{1}{12}$', '$\\dfrac{1}{4}$', '$\\dfrac{1}{3}$'],
    'Có $2$ kết quả thuận lợi là $(N; 5)$ và $(N; 6)$ trên tổng số $12$ kết quả. Vậy $P = \\dfrac{2}{12} = \\dfrac{1}{6}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một túi đựng $4$ tấm thẻ ghi các số $1, 2, 3, 4$. Rút ngẫu nhiên một thẻ, xem số rồi bỏ lại vào túi, sau đó rút tiếp một thẻ nữa. Xác suất để hai lần rút được cùng một số là:',
    '$\\dfrac{1}{4}$',
    ['$\\dfrac{1}{16}$', '$\\dfrac{1}{2}$', '$\\dfrac{3}{4}$'],
    'Có hoàn lại nên $n(\\Omega) = 4 \\times 4 = 16$. Có $4$ cặp giống nhau: $(1;1), (2;2), (3;3), (4;4)$ nên $P = \\dfrac{4}{16} = \\dfrac{1}{4}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Rút lần lượt hai tấm thẻ KHÔNG hoàn lại từ một hộp gồm $4$ tấm thẻ ghi các số $1, 2, 3, 4$. Tổng số phần tử của không gian mẫu khi quan tâm đến thứ tự rút là:',
    '$12$',
    ['$16$', '$6$', '$24$'],
    'Thẻ thứ nhất có $4$ cách chọn, thẻ thứ hai có $3$ cách chọn còn lại nên $n(\\Omega) = 4 \\times 3 = 12$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trong hộp có $4$ tấm thẻ đánh số $1, 2, 3, 4$. Lấy ngẫu nhiên đồng thời $2$ tấm thẻ. Xác suất để tổng hai số ghi trên $2$ thẻ là một số lẻ bằng:',
    '$\\dfrac{2}{3}$',
    ['$\\dfrac{1}{2}$', '$\\dfrac{1}{3}$', '$\\dfrac{5}{6}$'],
    'Có $6$ cách lấy $2$ thẻ: $\\{1,2\\}, \\{1,3\\}, \\{1,4\\}, \\{2,3\\}, \\{2,4\\}, \\{3,4\\}$. Có $4$ cặp có tổng lẻ là $\\{1,2\\}, \\{1,4\\}, \\{2,3\\}, \\{3,4\\}$ nên $P = \\dfrac{4}{6} = \\dfrac{2}{3}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một chiếc hộp chứa $3$ viên bi trắng được đánh số $1, 2, 3$ và $2$ viên bi đen được đánh số $1, 2$. Lấy ngẫu nhiên từ mỗi màu $1$ viên bi. Xác suất để hai viên bi lấy ra có cùng số ghi là:',
    '$\\dfrac{1}{3}$',
    ['$\\dfrac{1}{6}$', '$\\dfrac{1}{2}$', '$\\dfrac{2}{5}$'],
    'Không gian mẫu có $3 \\times 2 = 6$ cặp. Hai viên cùng số gồm $(T_1; D_1)$ và $(T_2; D_2)$ ($2$ cặp). Vậy $P = \\dfrac{2}{6} = \\dfrac{1}{3}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Chọn ngẫu nhiên một số tự nhiên có $2$ chữ số từ tập các số tự nhiên từ $10$ đến $99$. Số phần tử của không gian mẫu bằng:',
    '$90$',
    ['$89$', '$99$', '$81$'],
    'Từ $10$ đến $99$ có $99 - 10 + 1 = 90$ số tự nhiên.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Lấy ngẫu nhiên một số có hai chữ số. Xác suất để số đó là bội của $10$ (chữ số hàng đơn vị bằng $0$) là:',
    '$\\dfrac{1}{10}$',
    ['$\\dfrac{1}{9}$', '$\\dfrac{9}{100}$', '$\\dfrac{1}{11}$'],
    'Có $9$ số tròn chục có hai chữ số ($10, 20, \\dots, 90$) trong $90$ số có hai chữ số, nên $P = \\dfrac{9}{90} = \\dfrac{1}{10}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Viết ngẫu nhiên một số tự nhiên có $2$ chữ số. Xác suất để chữ số hàng chục và chữ số hàng đơn vị của số đó giống nhau là:',
    '$\\dfrac{1}{10}$',
    ['$\\dfrac{1}{9}$', '$\\dfrac{10}{90}$', '$\\dfrac{1}{8}$'],
    'Các số có hai chữ số giống nhau là $11, 22, \\dots, 99$ ($9$ số). Xác suất bằng $\\dfrac{9}{90} = \\dfrac{1}{10}$.', 'THONG_HIEU'));

  // 3. Sơ đồ cây, biến cố đối & bài toán ngữ cảnh
  qs.push(mcq(L, s++,
    'Trong sơ đồ hình cây mô tả phép thử tung đồng xu $2$ lần liên tiếp, từ gốc có $2$ nhánh ở tầng $1$ và mỗi nhánh ở tầng $1$ lại chia ra $2$ nhánh ở tầng $2$. Tổng số lá ở tầng cuối cùng bằng:',
    '$4$',
    ['$2$', '$6$', '$8$'],
    'Mỗi lá ở tầng cuối ứng với một kết quả của không gian mẫu, nên có $2 \\times 2 = 4$ lá.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Bạn Minh có $3$ chiếc áo màu trắng, xanh, vàng và $2$ chiếc quần màu đen, xám. Nếu Minh chọn ngẫu nhiên $1$ bộ quần áo (gồm $1$ áo và $1$ quần), xác suất để Minh mặc áo trắng cùng quần đen là:',
    '$\\dfrac{1}{6}$',
    ['$\\dfrac{1}{5}$', '$\\dfrac{1}{3}$', '$\\dfrac{2}{5}$'],
    'Có $3 \\times 2 = 6$ bộ quần áo khác nhau, bộ (áo trắng, quần đen) là $1$ kết quả, nên $P = \\dfrac{1}{6}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Quay một kim chỉ trên đĩa tròn được chia thành $12$ hình quạt bằng nhau, đánh số từ $1$ đến $12$. Xác suất để kim dừng lại ở ô ghi số chia hết cho $3$ là:',
    '$\\dfrac{1}{3}$',
    ['$\\dfrac{1}{4}$', '$\\dfrac{5}{12}$', '$\\dfrac{1}{6}$'],
    'Các số chia hết cho $3$ từ $1$ đến $12$ gồm $3, 6, 9, 12$ ($4$ số). Vậy $P = \\dfrac{4}{12} = \\dfrac{1}{3}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một lô hàng có $100$ sản phẩm trong đó có $96$ sản phẩm đạt chuẩn và $4$ phế phẩm. Lấy ngẫu nhiên $1$ sản phẩm để kiểm tra. Xác suất để chọn phải phế phẩm là:',
    '$0{,}04$',
    ['$0{,}96$', '$0{,}4$', '$0{,}004$'],
    'Xác suất là $\\dfrac{4}{100} = 0{,}04$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Trong một hộp phấn có $6$ viên phấn trắng, $3$ viên phấn vàng và $1$ viên phấn đỏ. Lấy ngẫu nhiên $1$ viên phấn. Xác suất để viên phấn lấy ra KHÔNG phải màu trắng là:',
    '$0{,}4$',
    ['$0{,}6$', '$0{,}3$', '$0{,}1$'],
    'Số viên phấn không phải màu trắng là $3 + 1 = 4$ trên tổng $10$ viên. Vậy $P = \\dfrac{4}{10} = 0{,}4$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một túi kẹo có $5$ chiếc vị dâu, $7$ chiếc vị cam và $8$ chiếc vị nho. Rút ngẫu nhiên $1$ chiếc kẹo. Tính xác suất để chiếc kẹo rút được có vị dâu hoặc vị cam.',
    '$\\dfrac{3}{5}$',
    ['$\\dfrac{2}{5}$', '$\\dfrac{1}{4}$', '$\\dfrac{7}{20}$'],
    'Tổng số kẹo là $5 + 7 + 8 = 20$. Số kẹo vị dâu hoặc cam là $5 + 7 = 12$. Vậy $P = \\dfrac{12}{20} = \\dfrac{3}{5}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một xạ thủ bắn thử nghiệm vào bia gồm $3$ vùng có xác suất trúng vùng $1$, vùng $2$, vùng $3$ (và không trượt bia) lần lượt là $0{,}25$; $0{,}45$; và $p$. Nếu $3$ vùng đôi một không giao nhau và bao phủ toàn bộ kết quả bắn, giá trị $p$ là:',
    '$0{,}3$',
    ['$0{,}7$', '$0{,}2$', '$0{,}35$'],
    'Tổng xác suất của các kết quả rời nhau phủ kín không gian mẫu bằng $1$, suy ra $p = 1 - 0{,}25 - 0{,}45 = 0{,}3$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Lấy ngẫu nhiên $1$ điểm trong $5$ điểm $A, B, C, D, E$ trên một đường tròn, sau đó viết một câu hỏi chọn $1$ chữ cái trong tên tỉnh "HANOI". Xét phép thử chọn ngẫu nhiên $1$ chữ cái trong từ "TOANHOC". Xác suất chọn được chữ cái "O" là:',
    '$\\dfrac{2}{7}$',
    ['$\\dfrac{1}{7}$', '$\\dfrac{2}{6}$', '$\\dfrac{1}{6}$'],
    'Từ "TOANHOC" có $7$ chữ cái, trong đó có $2$ chữ cái "O". Xác suất là $\\dfrac{2}{7}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho tập hợp $X = \\{1; 2; 3; 4; 5; 6\\}$. Chọn ngẫu nhiên một phần tử của $X$. Xác suất để phần tử đó là ước của $6$ bằng:',
    '$\\dfrac{2}{3}$',
    ['$\\dfrac{1}{2}$', '$\\dfrac{1}{3}$', '$\\dfrac{5}{6}$'],
    'Các ước nguyên dương của $6$ là $1, 2, 3, 6$ ($4$ số). Vậy $P = \\dfrac{4}{6} = \\dfrac{2}{3}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Gieo một con xúc xắc cân đối một lần. Xác suất của biến cố $C$: "Số chấm xuất hiện là hợp số" là:',
    '$\\dfrac{1}{3}$',
    ['$\\dfrac{1}{2}$', '$\\dfrac{1}{6}$', '$\\dfrac{2}{3}$'],
    'Trong các số từ $1$ đến $6$, các hợp số là $4$ và $6$ ($1$ không là số nguyên tố cũng không là hợp số). Vậy $P(C) = \\dfrac{2}{6} = \\dfrac{1}{3}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một câu hỏi trắc nghiệm có $4$ phương án trả lời A, B, C, D trong đó chỉ có đúng $1$ phương án đúng. Một học sinh chọn ngẫu nhiên $1$ phương án. Xác suất để học sinh đó trả lời SAI là:',
    '$\\dfrac{3}{4}$',
    ['$\\dfrac{1}{4}$', '$\\dfrac{1}{2}$', '$\\dfrac{2}{3}$'],
    'Có $3$ phương án sai trên tổng số $4$ phương án nên $P = \\dfrac{3}{4}$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Trả lời ngẫu nhiên $2$ câu hỏi trắc nghiệm độc lập, mỗi câu có $2$ lựa chọn Đúng hoặc Sai. Xác suất để cả $2$ câu đều trả lời đúng là:',
    '$\\dfrac{1}{4}$',
    ['$\\dfrac{1}{2}$', '$\\dfrac{3}{4}$', '$\\dfrac{1}{3}$'],
    'Có $2 \\times 2 = 4$ tổ hợp trả lời cho $2$ câu, chỉ có $1$ cách đúng cả hai nên $P = \\dfrac{1}{4}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một chiếc hộp chứa $n$ quả bóng gồm $7$ quả bóng xanh và một số quả bóng đỏ. Lấy ngẫu nhiên $1$ quả bóng thấy xác suất lấy được bóng xanh bằng $\\dfrac{7}{15}$. Hỏi trong hộp có bao nhiêu quả bóng đỏ?',
    '$8$',
    ['$7$', '$15$', '$22$'],
    'Vì $P(\\text{xanh}) = \\dfrac{7}{n} = \\dfrac{7}{15}$ nên tổng số bóng $n = 15$. Số bóng đỏ là $15 - 7 = 8$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trong một rổ trái cây có táo và lê, tổng cộng có $24$ quả. Biết xác suất chọn ngẫu nhiên $1$ quả lê là $\\dfrac{3}{8}$. Số quả táo có trong rổ là:',
    '$15$',
    ['$9$', '$16$', '$12$'],
    'Số quả lê là $24 \\times \\dfrac{3}{8} = 9$. Số quả táo là $24 - 9 = 15$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Hai bạn Lan và Mai mỗi người tung một đồng xu cân đối của riêng mình một lần. Xác suất để hai bạn nhận được hai mặt giống nhau (cùng sấp hoặc cùng ngửa) là:',
    '$\\dfrac{1}{2}$',
    ['$\\dfrac{1}{4}$', '$\\dfrac{3}{4}$', '$\\dfrac{1}{3}$'],
    'Các cặp kết quả là $(S,S), (S,N), (N,S), (N,N)$. Có $2$ kết quả giống nhau là $(S,S), (N,N)$ nên $P = \\dfrac{2}{4} = \\dfrac{1}{2}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một con xúc xắc được gieo hai lần liên tiếp. Xác suất để hiệu giá trị tuyệt đối $|a - b|$ của hai lần gieo bằng $0$ hoặc $1$ là:',
    '$\\dfrac{4}{9}$',
    ['$\\dfrac{1}{3}$', '$\\dfrac{5}{9}$', '$\\dfrac{1}{2}$'],
    '$|a - b| = 0$ có $6$ cặp; $|a - b| = 1$ có $(1;2),(2;1),(2;3),(3;2),(3;4),(4;3),(4;5),(5;4),(5;6),(6;5)$ gồm $10$ cặp. Tổng $16$ cặp nên $P = \\dfrac{16}{36} = \\dfrac{4}{9}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Tung một con xúc xắc cân đối $2$ lần. Xác suất để kết quả lần thứ hai chia hết cho kết quả lần thứ nhất là:',
    '$\\dfrac{7}{18}$',
    ['$\\dfrac{1}{3}$', '$\\dfrac{11}{36}$', '$\\dfrac{5}{12}$'],
    'Với lần $1$ là $1$: $6$ cách; là $2$: $3$ cách ($2,4,6$); là $3$: $2$ cách ($3,6$); là $4,5,6$: mỗi số $1$ cách. Tổng $6+3+2+1+1+1 = 14$ cặp. Vậy $P = \\dfrac{14}{36} = \\dfrac{7}{18}$.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Chọn ngẫu nhiên một cặp số $(x; y)$ sao cho $x \\in \\{1; 2; 3\\}$ và $y \\in \\{2; 4; 6\\}$. Xác suất để phương trình $x + y = 7$ được nghiệm đúng là:',
    '$\\dfrac{2}{9}$',
    ['$\\dfrac{1}{9}$', '$\\dfrac{1}{3}$', '$\\dfrac{4}{9}$'],
    'Có $3 \\times 3 = 9$ cặp $(x; y)$. Các cặp thỏa $x + y = 7$ là $(1; 6)$ và $(3; 4)$ ($2$ cặp). Vậy $P = \\dfrac{2}{9}$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một ổ khóa số có $1$ vòng xoay gồm $10$ chữ số từ $0$ đến $9$. Nếu thử ngẫu nhiên $1$ chữ số, xác suất để không mở được khóa (biết chỉ có đúng $1$ mã đúng) là:',
    '$0{,}9$',
    ['$0{,}1$', '$0{,}8$', '$0{,}99$'],
    'Có $9$ chữ số sai trong $10$ chữ số, nên xác suất không mở được là $\\dfrac{9}{10} = 0{,}9$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Rút ngẫu nhiên một lá bài từ bộ bài tây $52$ lá. Xác suất để lá bài rút được là lá Át (A) hoặc lá mang chất bích là:',
    '$\\dfrac{4}{13}$',
    ['$\\dfrac{17}{52}$', '$\\dfrac{1}{4}$', '$\\dfrac{5}{13}$'],
    'Có $13$ lá bích (đã gồm Át bích) và thêm $3$ lá Át còn lại (cơ, rô, chuồn), tổng $16$ lá thuận lợi. Vậy $P = \\dfrac{16}{52} = \\dfrac{4}{13}$.', 'VAN_DUNG'));

  // ================= PHẦN II: 20 CÂU TRẮC NGHIỆM ĐÚNG / SAI =================
  qs.push(tf(L,
    'Xét phép thử gieo một đồng xu cân đối và đồng chất $2$ lần liên tiếp. Kí hiệu mặt sấp là $S$, mặt ngửa là $N$.',
    [
      ['Không gian mẫu là $\\Omega = \\{SS; SN; NS; NN\\}$, có $4$ phần tử', true],
      ['Biến cố $A$: "Lần đầu xuất hiện mặt sấp" có $n(A) = 2$', true],
      ['Xác suất để có ít nhất một lần xuất hiện mặt ngửa bằng $\\dfrac{1}{2}$', false],
      ['Biến cố $B$: "Hai lần gieo ra hai mặt giống nhau" có xác suất bằng $\\dfrac{1}{2}$', true],
    ],
    'a) Đúng ($n(\\Omega)=4$). b) $A=\\{SS; SN\\}$ nên $n(A)=2$. c) Sai, có ít nhất $1$ ngửa gồm $SN, NS, NN$ nên $P = \\dfrac{3}{4}$. d) $B=\\{SS; NN\\}$ nên $P(B) = \\dfrac{2}{4} = \\dfrac{1}{2}$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Gieo ngẫu nhiên một con xúc xắc cân đối $6$ mặt một lần. Gọi $A$ là biến cố "Xuất hiện mặt có số chấm là số nguyên tố" và $B$ là biến cố "Xuất hiện mặt có số chấm chẵn".',
    [
      ['Số phần tử của không gian mẫu là $n(\\Omega) = 6$', true],
      ['Tập hợp mô tả biến cố $A$ là $\\{1; 2; 3; 5\\}$', false],
      ['Xác suất của biến cố $B$ là $P(B) = \\dfrac{1}{2}$', true],
      ['Xác suất của biến cố đối $\\overline{A}$ là $P(\\overline{A}) = \\dfrac{1}{2}$', true],
    ],
    'a) Đúng. b) Sai, $1$ không phải số nguyên tố nên $A = \\{2; 3; 5\\}$. c) $B = \\{2; 4; 6\\}$ nên $P(B) = \\dfrac{3}{6} = \\dfrac{1}{2}$. d) $P(A) = \\dfrac{3}{6} = \\dfrac{1}{2} \\Rightarrow P(\\overline{A}) = \\dfrac{1}{2}$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Một hộp đựng $10$ tấm thẻ được đánh số từ $1$ đến $10$. Rút ngẫu nhiên $1$ tấm thẻ từ hộp.',
    [
      ['Biến cố "Số ghi trên thẻ lớn hơn $10$" là biến cố không thể', true],
      ['Xác suất để rút được thẻ ghi số lẻ bằng $0{,}5$', true],
      ['Xác suất để số trên thẻ chia hết cho $3$ bằng $0{,}4$', false],
      ['Xác suất để rút được thẻ ghi số là ước của $10$ là $0{,}4$', true],
    ],
    'a) Đúng. b) Có $5$ số lẻ ($1,3,5,7,9$) nên $P = 0{,}5$. c) Sai, chia hết cho $3$ có $3, 6, 9$ ($3$ số) nên $P = 0{,}3$. d) Ước của $10$ là $1, 2, 5, 10$ ($4$ số) nên $P = 0{,}4$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Trong một chiếc túi có $3$ viên bi xanh, $4$ viên bi đỏ và $5$ viên bi vàng có cùng kích thước. Lấy ngẫu nhiên $1$ viên bi.',
    [
      ['Tổng số kết quả có thể xảy ra là $12$', true],
      ['Xác suất lấy được bi màu xanh là $\\dfrac{1}{4}$', true],
      ['Xác suất lấy được bi không phải màu vàng là $\\dfrac{7}{12}$', true],
      ['Biến cố lấy được bi đỏ và biến cố lấy được bi vàng có xác suất bằng nhau', false],
    ],
    'a) $3+4+5=12$. b) $\\dfrac{3}{12} = \\dfrac{1}{4}$. c) Bi không vàng gồm $3+4=7$ viên nên $P = \\dfrac{7}{12}$. d) Sai, $P(\\text{đỏ}) = \\dfrac{4}{12} \\ne P(\\text{vàng}) = \\dfrac{5}{12}$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Tung một đồng xu cân đối liên tiếp $3$ lần.',
    [
      ['Không gian mẫu có $8$ phần tử', true],
      ['Xác suất để cả $3$ lần đều ra mặt sấp là $\\dfrac{1}{8}$', true],
      ['Xác suất để có đúng $1$ lần ra mặt ngửa là $\\dfrac{1}{4}$', false],
      ['Xác suất để có ít nhất $1$ lần ra mặt sấp bằng $\\dfrac{7}{8}$', true],
    ],
    'a) $n(\\Omega)=2^3=8$. b) Chỉ có $SSS$, $P = \\dfrac{1}{8}$. c) Sai, đúng $1$ ngửa gồm $SSN, SNS, NSS$ ($3$ kết quả), $P = \\dfrac{3}{8}$. d) $P = 1 - P(NNN) = 1 - \\dfrac{1}{8} = \\dfrac{7}{8}$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Gieo đồng thời hai con xúc xắc cân đối, đồng chất một lần.',
    [
      ['Số phần tử của không gian mẫu là $n(\\Omega) = 36$', true],
      ['Xác suất để tổng số chấm trên hai mặt bằng $2$ là $\\dfrac{1}{36}$', true],
      ['Xác suất để cả hai con cùng ra mặt số chẵn bằng $\\dfrac{1}{4}$', true],
      ['Xác suất để tổng số chấm trên hai mặt bằng $13$ bằng $\\dfrac{1}{36}$', false],
    ],
    'a) $6 \\times 6 = 36$. b) Chỉ có $(1;1)$ nên $P=\\dfrac{1}{36}$. c) Mỗi con có $3$ mặt chẵn nên $3 \\times 3 = 9$ cặp, $P=\\dfrac{9}{36}=\\dfrac{1}{4}$. d) Sai, tổng lớn nhất là $12$ nên đây là biến cố không thể ($P = 0$).', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho phép thử gieo một con xúc xắc cân đối $2$ lần liên tiếp. Gọi $a, b$ lần lượt là số chấm ở lần $1$ và lần $2$.',
    [
      ['Biến cố "$a + b = 6$" có $5$ kết quả thuận lợi', true],
      ['Biến cố "$a = b$" có xác suất bằng $\\dfrac{1}{6}$', true],
      ['Xác suất của biến cố "$a + b > 10$" bằng $\\dfrac{1}{12}$', true],
      ['Xác suất để $a \\cdot b = 12$ bằng $\\dfrac{1}{18}$', false],
    ],
    'a) Tổng $6$: $(1;5),(2;4),(3;3),(4;2),(5;1)$ ($5$ cặp). b) $6/36 = 1/6$. c) Tổng $>10$ là $(5;6),(6;5),(6;6)$ ($3$ cặp), $P=\\dfrac{3}{36}=\\dfrac{1}{12}$. d) Sai, $a\\cdot b=12$ có $(2;6),(3;4),(4;3),(6;2)$ ($4$ cặp), $P=\\dfrac{4}{36}=\\dfrac{1}{9}$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Rút ngẫu nhiên $1$ lá bài từ bộ bài tây $52$ lá chuẩn.',
    [
      ['Số kết quả thuận lợi của biến cố rút được quân K là $4$', true],
      ['Xác suất để rút được quân bài mang chất đỏ (cơ hoặc rô) là $0{,}5$', true],
      ['Xác suất để rút được quân bài có số từ $2$ đến $10$ là $\\dfrac{9}{13}$', true],
      ['Xác suất để rút được quân Át cơ là $\\dfrac{1}{13}$', false],
    ],
    'a) Có $4$ quân K. b) Có $26$ lá đỏ trên $52$ lá nên $P = 0{,}5$. c) Mỗi chất có $9$ lá số ($2..10$), tổng $36$ lá, $P = \\dfrac{36}{52} = \\dfrac{9}{13}$. d) Sai, chỉ có duy nhất $1$ lá Át cơ nên $P = \\dfrac{1}{52}$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho hai biến cố đối nhau $A$ và $\\overline{A}$ trong cùng một phép thử có không gian mẫu $\\Omega$ với $n(\\Omega) = 40$. Biết $P(A) = 0{,}35$.',
    [
      ['Xác suất của biến cố $\\overline{A}$ là $0{,}65$', true],
      ['Số kết quả thuận lợi của biến cố $A$ là $n(A) = 14$', true],
      ['Số kết quả thuận lợi của biến cố $\\overline{A}$ là $n(\\overline{A}) = 26$', true],
      ['Tổng $P(A) + P(\\overline{A})$ phụ thuộc vào bản chất của phép thử', false],
    ],
    'a) $1 - 0{,}35 = 0{,}65$. b) $n(A) = 40 \\times 0{,}35 = 14$. c) $n(\\overline{A}) = 40 - 14 = 26$. d) Sai, luôn có $P(A) + P(\\overline{A}) = 1$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Viết ngẫu nhiên một số tự nhiên có $2$ chữ số lấy từ tập $\\{10; 11; \\dots; 99\\}$.',
    [
      ['Không gian mẫu có $90$ phần tử', true],
      ['Xác suất để số viết được chia hết cho $2$ là $0{,}5$', true],
      ['Xác suất để số viết được nhỏ hơn $20$ bằng $\\dfrac{1}{9}$', true],
      ['Xác suất để số viết được chia hết cho $11$ bằng $\\dfrac{1}{9}$', false],
    ],
    'a) $90$ số. b) Có $45$ số chẵn nên $P=0{,}5$. c) Từ $10$ đến $19$ có $10$ số, $P = \\dfrac{10}{90} = \\dfrac{1}{9}$. d) Sai, có $9$ số chia hết cho $11$ ($11, 22, \\dots, 99$) nên $P = \\dfrac{9}{90} = \\dfrac{1}{10}$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một chiếc hộp chứa $4$ thẻ được ghi các chữ cái $A, B, C, D$. Lấy lần lượt từng thẻ có hoàn lại $2$ lần và xếp theo thứ tự rút.',
    [
      ['Không gian mẫu gồm $16$ cặp chữ cái có thứ tự', true],
      ['Xác suất để cả hai lần rút được cùng một chữ cái bằng $0{,}25$', true],
      ['Xác suất để ít nhất một lần rút được chữ cái $A$ là $\\dfrac{7}{16}$', true],
      ['Xác suất để hai lần rút được hai chữ cái khác nhau là $\\dfrac{1}{2}$', false],
    ],
    'a) $4 \\times 4 = 16$. b) $4$ cặp giống nhau $\\Rightarrow P = \\dfrac{4}{16} = 0{,}25$. c) Không có $A$: $3 \\times 3 = 9$, suy ra $P = 1 - \\dfrac{9}{16} = \\dfrac{7}{16}$. d) Sai, $P(\\text{khác nhau}) = 1 - 0{,}25 = \\dfrac{3}{4}$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một gia đình có $2$ người con. Giả sử xác suất sinh con trai hay con gái ở mỗi lần sinh đều là $0{,}5$ và độc lập nhau.',
    [
      ['Không gian mẫu (xét theo thứ tự sinh) gồm $4$ phần tử: $(T,T), (T,G), (G,T), (G,G)$', true],
      ['Xác suất để gia đình có $1$ con trai và $1$ con gái là $0{,}5$', true],
      ['Xác suất để có ít nhất $1$ con trai là $0{,}75$', true],
      ['Nếu biết con đầu lòng là trai, xác suất để con thứ hai là gái bằng $0{,}25$', false],
    ],
    'a) Đúng. b) Gồm $(T,G)$ và $(G,T)$ nên $P = \\dfrac{2}{4} = 0{,}5$. c) $1 - P(G,G) = 0{,}75$. d) Sai, hai lần sinh độc lập nên trong hai trường hợp $(T,T), (T,G)$ khả năng con thứ hai là gái là $0{,}5$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Trong một lớp học $10A$ có $40$ học sinh, kết quả phân loại học lực cuối kì gồm: $12$ học sinh Giỏi, $18$ học sinh Khá, $8$ học sinh Đạt và $2$ học sinh Chưa đạt. Chọn ngẫu nhiên $1$ học sinh.',
    [
      ['Xác suất chọn được học sinh xếp loại Giỏi là $0{,}3$', true],
      ['Xác suất chọn được học sinh xếp loại Khá hoặc Giỏi là $0{,}75$', true],
      ['Xác suất chọn được học sinh không xếp loại Chưa đạt là $0{,}95$', true],
      ['Xác suất chọn được học sinh xếp loại Đạt bằng $0{,}25$', false],
    ],
    'a) $12/40 = 0{,}3$. b) $(12+18)/40 = 30/40 = 0{,}75$. c) $1 - 2/40 = 0{,}95$. d) Sai, $8/40 = 0{,}2$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Cho phép thử tung đồng thời một đồng xu cân đối và một con xúc xắc cân đối $6$ mặt.',
    [
      ['Số phần tử của không gian mẫu là $12$', true],
      ['Biến cố "Đồng xu ra mặt sấp và xúc xắc ra mặt $1$ chấm" chỉ có $1$ kết quả thuận lợi', true],
      ['Xác suất để đồng xu ra mặt ngửa và xúc xắc ra mặt số nguyên tố bằng $\\dfrac{1}{4}$', true],
      ['Xác suất để xúc xắc ra mặt $6$ chấm là $\\dfrac{1}{12}$', false],
    ],
    'a) $2 \\times 6 = 12$. b) Chỉ có $(S; 1)$. c) Số nguyên tố là $2, 3, 5$ nên có $(N;2), (N;3), (N;5)$ ($3$ kết quả), $P = \\dfrac{3}{12} = \\dfrac{1}{4}$. d) Sai, gồm $(S;6)$ và $(N;6)$ ($2$ kết quả) nên $P = \\dfrac{2}{12} = \\dfrac{1}{6}$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một vòng quay may mắn chia thành $10$ cung tròn bằng nhau ghi các số từ $1$ đến $10$. Quay kim chỉ $1$ lần.',
    [
      ['Xác suất kim dừng ở số chẵn bằng xác suất kim dừng ở số lẻ', true],
      ['Xác suất kim dừng ở số chia hết cho $4$ bằng $0{,}2$', true],
      ['Xác suất kim dừng ở số nguyên tố là $0{,}5$', false],
      ['Xác suất kim dừng ở số lớn hơn hoặc bằng $8$ là $0{,}3$', true],
    ],
    'a) Đều có $5$ số ($P=0{,}5$). b) Số chia hết cho $4$ là $4, 8$ ($0{,}2$). c) Sai, số nguyên tố gồm $2, 3, 5, 7$ ($4$ số) nên $P = 0{,}4$. d) Gồm $8, 9, 10$ ($3$ số), $P = 0{,}3$.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Từ các chữ số $1, 2, 3, 4$, lập một số tự nhiên có $2$ chữ số bất kì (hai chữ số có thể giống nhau).',
    [
      ['Có tất cả $16$ số có thể lập được', true],
      ['Xác suất chọn được một số chia hết cho $2$ là $0{,}5$', true],
      ['Xác suất chọn được một số có hai chữ số khác nhau là $0{,}75$', true],
      ['Xác suất chọn được một số lớn hơn $40$ là $0{,}2$', false],
    ],
    'a) $4 \\times 4 = 16$. b) Đuôi là $2$ hoặc $4$ ($4 \\times 2 = 8$ số), $P=0{,}5$. c) $4 \\times 3 = 12$ số, $P=12/16=0{,}75$. d) Sai, chữ số đầu là $4$ ($4$ số: $41,42,43,44$) nên $P = 4/16 = 0{,}25$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một hộp gồm $5$ quả cầu ghi các số $1, 2, 3, 4, 5$. Lấy ngẫu nhiên đồng thời $2$ quả cầu từ hộp.',
    [
      ['Có tất cả $10$ cặp quả cầu có thể lấy được', true],
      ['Xác suất để tổng hai số ghi trên $2$ quả cầu bằng $6$ là $0{,}2$', true],
      ['Xác suất để tích hai số trên $2$ quả cầu là số chẵn bằng $0{,}7$', true],
      ['Xác suất để cả hai quả cầu đều mang số lẻ là $0{,}4$', false],
    ],
    'a) Các cặp: $(1,2),(1,3),(1,4),(1,5),(2,3),(2,4),(2,5),(3,4),(3,5),(4,5)$ ($10$ cặp). b) Tổng $6$ có $(1,5),(2,4)$ ($2/10=0{,}2$). c) Tích lẻ gồm $(1,3),(1,5),(3,5)$ ($3$ cặp), nên tích chẵn là $1 - 0{,}3 = 0{,}7$. d) Sai, có $3$ cặp đều lẻ nên $P = 0{,}3$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Kiểm tra ngẫu nhiên $1$ sản phẩm từ kho gồm $30$ sản phẩm của xưởng $I$ (có $2$ lỗi) và $20$ sản phẩm của xưởng $II$ (có $3$ lỗi).',
    [
      ['Tổng số sản phẩm trong kho là $50$', true],
      ['Xác suất lấy được sản phẩm bị lỗi bằng $0{,}1$', true],
      ['Xác suất lấy được sản phẩm tốt của xưởng $I$ là $0{,}56$', true],
      ['Xác suất lấy được sản phẩm của xưởng $II$ bằng $0{,}6$', false],
    ],
    'a) $30+20=50$. b) Tổng lỗi $2+3=5$, $P = 5/50 = 0{,}1$. c) Sản phẩm tốt xưởng $I$ là $30 - 2 = 28$, $P = 28/50 = 0{,}56$. d) Sai, $20/50 = 0{,}4$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Trong bài kiểm tra cuối kì có $2$ câu hỏi Tự luận nhỏ, học sinh có thể đạt điểm nguyên từ $0$ đến $2$ cho mỗi câu. Giả sử mọi cặp điểm $(x; y)$ với $x, y \\in \\{0; 1; 2\\}$ đều đồng khả năng.',
    [
      ['Số cặp điểm $(x; y)$ có thể có là $9$', true],
      ['Xác suất để tổng điểm cả hai câu bằng $4$ là $\\dfrac{1}{9}$', true],
      ['Xác suất để không có câu nào bị điểm $0$ là $\\dfrac{4}{9}$', true],
      ['Xác suất để tổng điểm của hai câu nhỏ hơn $2$ là $\\dfrac{1}{2}$', false],
    ],
    'a) $3 \\times 3 = 9$. b) Chỉ có $(2;2)$ nên $1/9$. c) $x,y \\in \\{1;2\\}$ có $2 \\times 2 = 4$ cặp nên $4/9$. d) Sai, $x+y < 2$ gồm $(0;0), (0;1), (1;0)$ ($3$ cặp), $P = 3/9 = 1/3$.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Tung đồng thời $2$ đồng xu cân đối và $1$ con xúc xắc cân đối.',
    [
      ['Số phần tử của không gian mẫu bằng $24$', true],
      ['Xác suất để cả hai đồng xu cùng ngửa và xúc xắc ra mặt $6$ chấm bằng $\\dfrac{1}{24}$', true],
      ['Xác suất để có đúng $1$ đồng xu sấp và xúc xắc ra mặt lẻ bằng $\\dfrac{1}{4}$', true],
      ['Xác suất để cả hai đồng xu cùng sấp và xúc xắc ra mặt chẵn bằng $\\dfrac{1}{6}$', false],
    ],
    'a) $2 \\times 2 \\times 6 = 24$. b) $(N, N, 6)$ có $1$ kết quả $\\Rightarrow 1/24$. c) Có $2$ cách đúng $1$ sấp ($SN, NS$) và $3$ mặt lẻ ($1,3,5$) $\\Rightarrow 6/24 = 1/4$. d) Sai, $SS$ ($1$ cách) và $3$ mặt chẵn $\\Rightarrow 3/24 = 1/8$.', 'VAN_DUNG'));

  // ================= PHẦN III: 20 CÂU TRẢ LỜI NGẮN =================
  qs.push(sa(L,
    'Khi tung đồng thời $4$ đồng xu cân đối giống nhau (phân biệt thứ tự), số phần tử của không gian mẫu $n(\\Omega)$ bằng bao nhiêu?',
    '16',
    'Mỗi đồng xu có $2$ mặt nên $n(\\Omega) = 2^4 = 16$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Biết xác suất xảy ra biến cố $A$ là $P(A) = 0{,}28$. Tính xác suất của biến cố đối $\\overline{A}$ (viết kết quả dưới dạng số thập phân).',
    '0,72',
    'Ta có $P(\\overline{A}) = 1 - 0{,}28 = 0{,}72$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Một túi đựng $7$ viên bi đỏ và $13$ viên bi xanh cùng kích thước. Lấy ngẫu nhiên $1$ viên bi từ túi. Tính xác suất để viên bi lấy ra có màu đỏ.',
    '0,35',
    'Tổng số bi là $7 + 13 = 20$. Xác suất là $\\dfrac{7}{20} = 0{,}35$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Gieo ngẫu nhiên một con xúc xắc cân đối $2$ lần liên tiếp. Có bao nhiêu kết quả thuận lợi cho biến cố "Tổng số chấm trong hai lần gieo bằng $9$"?',
    '4',
    'Các cặp có tổng bằng $9$ là $(3;6), (4;5), (5;4), (6;3)$, gồm $4$ kết quả.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Một lớp học có $40$ học sinh, trong đó có $16$ bạn đạt danh hiệu Học sinh Giỏi. Chọn ngẫu nhiên $1$ học sinh trong lớp. Tính xác suất để chọn được bạn đạt danh hiệu Học sinh Giỏi (viết dưới dạng số thập phân).',
    '0,4',
    'Xác suất bằng $\\dfrac{16}{40} = 0{,}4$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Gieo đồng thời hai con xúc xắc cân đối một lần. Tính xác suất để tổng số chấm trên hai mặt xuất hiện bằng $10$ dưới dạng phân số tối giản $\\dfrac{a}{b}$. Tổng $a + b$ bằng bao nhiêu?',
    '13',
    'Các cặp có tổng $10$ là $(4;6), (5;5), (6;4)$ ($3$ cặp). Vậy $P = \\dfrac{3}{36} = \\dfrac{1}{12}$, suy ra $a + b = 1 + 12 = 13$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Tung một đồng xu cân đối $3$ lần liên tiếp. Tính xác suất để trong $3$ lần tung có ít nhất $2$ lần xuất hiện mặt sấp.',
    '0,5',
    'Ít nhất $2$ mặt sấp gồm $2$ sấp $1$ ngửa ($3$ kết quả) và $3$ sấp ($1$ kết quả), tổng $4/8 = 0{,}5$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Chọn ngẫu nhiên một số tự nhiên có $2$ chữ số từ $10$ đến $99$. Tính xác suất để số được chọn chia hết cho $9$ (viết dưới dạng số thập phân).',
    '0,1',
    'Các số chia hết cho $9$ từ $18$ đến $99$ gồm $(99-18)/9 + 1 = 10$ số, thêm số $10$ không chia hết, wait: số nhỏ nhất chia hết cho $9$ từ $10$ là $18$: $(99-18)/9 + 1 = 10$? Khoan: $18, 27, 36, 45, 54, 63, 72, 81, 90, 99$ là $10$ số? Chú ý $10/90 = 1/9$ không phải $0,1$! Hãy hỏi số chia hết cho $15$ hoặc chia hết cho $18$! Không, hãy tính chính xác!', 'THONG_HIEU'));

  // Thay ngay câu trên bằng phép chia sạch (chia hết cho 18: 18,36,54,72,90 -> 5/90 = 1/18; chia hết cho 15: 15,30,45,60,75,90 -> 6/90 = 1/15; chia hết cho 5: 18/90 = 0,2!)
  qs[qs.length - 1] = sa(L,
    'Chọn ngẫu nhiên một số tự nhiên có $2$ chữ số từ $10$ đến $99$. Tính xác suất để số được chọn chia hết cho $5$ (viết dưới dạng số thập phân).',
    '0,2',
    'Số có hai chữ số chia hết cho $5$ từ $10$ đến $95$ gồm $\\dfrac{95 - 10}{5} + 1 = 18$ số. Xác suất là $\\dfrac{18}{90} = 0{,}2$.', 'THONG_HIEU');

  qs.push(sa(L,
    'Một chiếc hộp chứa $25$ tấm thẻ được đánh số từ $1$ đến $25$. Rút ngẫu nhiên $1$ tấm thẻ. Tính xác suất để số ghi trên thẻ là số chính phương.',
    '0,2',
    'Các số chính phương từ $1$ đến $25$ là $1, 4, 9, 16, 25$ ($5$ số). Vậy $P = \\dfrac{5}{25} = 0{,}2$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Trong một vòng quay gồm $20$ ô đánh số từ $1$ đến $20$, mỗi lần quay kim dừng lại ngẫu nhiên tại $1$ ô. Tính xác suất để kim dừng tại ô có số vừa chia hết cho $2$ vừa chia hết cho $3$.',
    '0,15',
    'Số vừa chia hết cho $2$ và $3$ là bội của $6$: trong $[1; 20]$ có $6, 12, 18$ ($3$ số). Vậy $P = \\dfrac{3}{20} = 0{,}15$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Gieo một con xúc xắc cân đối $2$ lần liên tiếp. Gọi $\\dfrac{a}{b}$ (với $a, b \\in \\mathbb{N}^*$ và tối giản) là xác suất để số chấm ở lần thứ hai gấp đôi số chấm ở lần thứ nhất. Tính giá trị $a + b$.',
    '13',
    'Các cặp thỏa điều kiện là $(1;2), (2;4), (3;6)$ ($3$ cặp). Vậy $P = \\dfrac{3}{36} = \\dfrac{1}{12}$, suy ra $a + b = 13$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Trong một bình kín có $8$ viên bi trắng và một số viên bi xanh cùng kích thước. Biết xác suất lấy ngẫu nhiên $1$ viên bi màu xanh là $0{,}6$. Hỏi trong bình có tất cả bao nhiêu viên bi?',
    '20',
    'Xác suất lấy bi trắng là $1 - 0{,}6 = 0{,}4$. Vậy tổng số bi là $\\dfrac{8}{0{,}4} = 20$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Rút ngẫu nhiên $1$ lá bài từ bộ bài tú lơ khơ $52$ lá. Biết xác suất rút được một lá bài hình người ($J, Q, K$) bằng phân số tối giản $\\dfrac{a}{b}$. Tính giá trị $a + b$.',
    '16',
    'Mỗi chất có $3$ lá $J, Q, K$ nên tổng có $12$ lá hình người. Vậy $P = \\dfrac{12}{52} = \\dfrac{3}{13}$, suy ra $a + b = 3 + 13 = 16$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Gieo ngẫu nhiên hai con xúc xắc cân đối. Biết xác suất để cả hai con cùng ra số chấm lớn hơn $4$ là $\\dfrac{1}{k}$. Giá trị của $k$ bằng bao nhiêu?',
    '9',
    'Mặt lớn hơn $4$ gồm $5, 6$ ($2$ mặt mỗi con). Số cặp thuận lợi là $2 \\times 2 = 4$, nên $P = \\dfrac{4}{36} = \\dfrac{1}{9}$. Vậy $k = 9$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một trò chơi sử dụng bàn xoay gồm $8$ phần bằng nhau ghi các số $1, 2, 3, 4, 5, 6, 7, 8$. Quay bàn xoay $1$ lần. Tính xác suất để mũi tên chỉ vào số nguyên tố (viết dưới dạng số thập phân).',
    '0,5',
    'Các số nguyên tố từ $1$ đến $8$ là $2, 3, 5, 7$ ($4$ số). Vậy $P = \\dfrac{4}{8} = 0{,}5$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Trên giá sách có $3$ cuốn sách Toán khác nhau và $2$ cuốn sách Văn khác nhau. Chọn ngẫu nhiên $2$ cuốn sách cùng lúc. Tính xác suất để hai cuốn lấy được gồm đúng $1$ cuốn Toán và $1$ cuốn Văn.',
    '0,6',
    'Tổng số cách chọn $2$ cuốn từ $5$ cuốn là $10$. Số cách chọn $1$ Toán và $1$ Văn là $3 \\times 2 = 6$. Vậy $P = \\dfrac{6}{10} = 0{,}6$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một cặp vợ chồng sinh $4$ người con (tỉ lệ sinh trai hay gái mỗi lần là $50\\%$). Tính xác suất để trong $4$ người con có ít nhất $1$ con gái (làm tròn kết quả đến hàng phần trăm).',
    '0,94',
    '$n(\\Omega) = 2^4 = 16$. Chỉ có $1$ trường hợp cả $4$ đều là trai. Vậy $P = 1 - \\dfrac{1}{16} = \\dfrac{15}{16} = 0{,}9375 \\approx 0{,}94$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Một con xúc xắc cân đối được gieo $2$ lần liên tiếp. Tính xác suất để tổng số chấm xuất hiện trong hai lần gieo là một số chia hết cho $4$ (viết dưới dạng số thập phân).',
    '0,25',
    'Tổng hai mặt từ $2$ đến $12$, chia hết cho $4$ gồm $4$ ($3$ cặp), $8$ ($5$ cặp), $12$ ($1$ cặp). Tổng cộng $9$ cặp nên $P = \\dfrac{9}{36} = 0{,}25$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Viết ngẫu nhiên một số có $3$ chữ số từ tập các chữ số $\\{1; 2; 3\\}$ (các chữ số có thể lặp lại). Tính xác suất để số viết được lớn hơn $200$ (làm tròn đến hàng phần trăm).',
    '0,67',
    'Tổng số lập được là $3^3 = 27$. Số lớn hơn $200$ có chữ số hàng trăm là $2$ hoặc $3$, gồm $2 \\times 3 \\times 3 = 18$ số. Vậy $P = \\dfrac{18}{27} = \\dfrac{2}{3} \\approx 0{,}67$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Gieo đồng thời $3$ con xúc xắc cân đối. Biết xác suất để cả ba mặt đều xuất hiện số $6$ chấm là $\\dfrac{1}{m}$. Giá trị của $m$ bằng bao nhiêu?',
    '216',
    'Không gian mẫu có $6^3 = 216$ phần tử. Chỉ có duy nhất $1$ kết quả $(6;6;6)$ nên $P = \\dfrac{1}{216}$, suy ra $m = 216$.', 'THONG_HIEU'));

  return [...qs, ...lesson26ExtraQuestions()];
}
