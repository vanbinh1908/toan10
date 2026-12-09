import { GeneratedQuestion, mcq, tf, sa } from './helpers';
import { lesson23ExtraQuestions } from './extra/lesson23Extra';

const L = 23;

export function lesson23Questions(): GeneratedQuestion[] {
  const qs: GeneratedQuestion[] = [];
  let s = 0;

  // ================= PHẦN I: 60 CÂU TRẮC NGHIỆM 4 LỰA CHỌN =================
  // 1. Quy tắc cộng cơ bản
  qs.push(mcq(L, s++,
    'Một tủ sách có $8$ quyển sách Toán khác nhau và $5$ quyển sách Vật lí khác nhau. Số cách chọn ra $1$ quyển sách từ tủ sách đó là:',
    '$13$',
    ['$40$', '$3$', '$28$'],
    'Theo quy tắc cộng, số cách chọn $1$ quyển sách là $8 + 5 = 13$ cách.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Từ thành phố $A$ đến thành phố $B$ có $3$ tuyến xe buýt và $2$ chuyến tàu hỏa. Một hành khách có bao nhiêu phương án đi từ $A$ đến $B$ bằng một trong hai loại phương tiện trên?',
    '$5$',
    ['$6$', '$3$', '$1$'],
    'Đi bằng xe buýt có $3$ cách, đi bằng tàu hỏa có $2$ cách. Theo quy tắc cộng, có $3 + 2 = 5$ phương án.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Trong một bình hoa có $6$ bông hồng đỏ, $4$ bông hồng trắng và $5$ bông cúc vàng (các bông hoa đôi một khác nhau). Số cách chọn $1$ bông hoa bất kì từ bình là:',
    '$15$',
    ['$120$', '$24$', '$30$'],
    'Áp dụng quy tắc cộng cho $3$ phương án rời nhau: $6 + 4 + 5 = 15$ cách.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Lớp 10A có $22$ học sinh nam và $18$ học sinh nữ. Giáo viên chủ nhiệm cần cử $1$ học sinh làm lớp trưởng. Số cách lựa chọn là:',
    '$40$',
    ['$396$', '$22$', '$4$'],
    'Chọn nam có $22$ cách, chọn nữ có $18$ cách, tổng cộng $22 + 18 = 40$ cách.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một hộp chứa các thẻ được đánh số từ $1$ đến $20$. Có bao nhiêu cách rút một tấm thẻ mang số chia hết cho $3$ hoặc chia hết cho $5$?',
    '$9$',
    ['$10$', '$8$', '$12$'],
    'Số chia hết cho $3$: $\\{3;6;9;12;15;18\\}$ ($6$ số). Chia hết cho $5$: $\\{5;10;15;20\\}$ ($4$ số). Giao nhau là $\\{15\\}$ ($1$ số). Vậy có $6 + 4 - 1 = 9$ cách.', 'THONG_HIEU'));

  // 2. Quy tắc nhân cơ bản
  qs.push(mcq(L, s++,
    'Một bạn học sinh có $4$ chiếc áo sơ mi khác nhau và $3$ chiếc quần tây khác nhau. Số cách chọn $1$ bộ quần áo gồm $1$ áo và $1$ quần là:',
    '$12$',
    ['$7$', '$24$', '$16$'],
    'Bước 1 chọn áo ($4$ cách), bước 2 chọn quần ($3$ cách). Theo quy tắc nhân có $4 \\cdot 3 = 12$ bộ.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Từ điểm $A$ đến điểm $B$ có $4$ con đường, từ điểm $B$ đến điểm $C$ có $5$ con đường. Số cách đi từ $A$ đến $C$ bắt buộc qua $B$ là:',
    '$20$',
    ['$9$', '$10$', '$25$'],
    'Theo quy tắc nhân, số đường đi từ $A$ qua $B$ đến $C$ là $4 \\cdot 5 = 20$ cách.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một thực đơn bữa sáng có $5$ món phở/bún, $3$ loại bánh mì và $4$ loại đồ uống. Nếu một khách hàng gọi $1$ món ăn chính (phở/bún hoặc bánh mì) kèm $1$ đồ uống thì có bao nhiêu cách gọi món?',
    '$32$',
    ['$60$', '$12$', '$23$'],
    'Chọn món ăn chính theo quy tắc cộng: $5 + 3 = 8$ cách. Chọn đồ uống: $4$ cách. Theo quy tắc nhân có $8 \\cdot 4 = 32$ cách.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một lớp học có $19$ học sinh nữ và $21$ học sinh nam. Có bao nhiêu cách chọn một đôi song ca gồm $1$ nam và $1$ nữ?',
    '$399$',
    ['$40$', '$798$', '$380$'],
    'Chọn $1$ nam có $21$ cách, chọn $1$ nữ có $19$ cách. Tổng số cặp là $21 \\cdot 19 = 399$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Khi tung đồng thời một đồng xu cân đối và một con xúc xắc $6$ mặt cân đối, số kết quả có thể xảy ra là:',
    '$12$',
    ['$8$', '$36$', '$6$'],
    'Đồng xu có $2$ mặt, xúc xắc có $6$ mặt, theo quy tắc nhân có $2 \\cdot 6 = 12$ kết quả.', 'NHAN_BIET'));

  // 3. Đếm số tự nhiên (chẵn, lẻ, chia hết cho 5, có/không khác nhau)
  qs.push(mcq(L, s++,
    'Một hội đồng gồm $6$ thành viên cần bầu ra $1$ chủ tịch và $1$ thư kí (hai chức vụ khác nhau). Có bao nhiêu cách bầu hợp lệ?',
    '$30$',
    ['$15$', '$12$', '$36$'],
    'Chọn chủ tịch có $6$ cách, chọn thư kí khác chủ tịch có $5$ cách. Theo quy tắc nhân có $6 \\cdot 5 = 30$ cách.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Với các chữ số $1; 2; 3; 4; 5; 6$, lập được bao nhiêu số tự nhiên gồm $3$ chữ số (các chữ số có thể giống nhau)?',
    '$216$',
    ['$120$', '$18$', '$729$'],
    'Mỗi vị trí có $6$ lựa chọn nên có $6 \\cdot 6 \\cdot 6 = 216$ số.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Có bao nhiêu số tự nhiên chẵn có $2$ chữ số khác nhau được tạo thành từ các chữ số $1; 2; 3; 4; 5$?',
    '$8$',
    ['$10$', '$12$', '$20$'],
    'Chữ số hàng đơn vị là chẵn ($2$ hoặc $4$): $2$ cách. Chữ số hàng chục khác hàng đơn vị: $4$ cách. Có $2 \\cdot 4 = 8$ số.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Trong mặt phẳng cho $10$ điểm phân biệt, trong đó không có $3$ điểm nào thẳng hàng. Hỏi có thể vẽ được tất cả bao nhiêu đường thẳng đi qua $2$ điểm trong số $10$ điểm đó?',
    '$45$',
    ['$90$', '$20$', '$100$'],
    'Mỗi điểm nối với $9$ điểm còn lại tạo ra $10 \\cdot 9$ cặp có thứ tự; vì mỗi đường thẳng bị đếm $2$ lần nên có $\\frac{10 \\cdot 9}{2} = 45$ đường thẳng.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Xét các số gồm $4$ chữ số đôi một khác nhau được tạo thành từ $\\{0; 1; 2; 3; 4; 5\\}$. Trong đó có bao nhiêu số chia hết cho $5$?',
    '$108$',
    ['$120$', '$96$', '$144$'],
    'TH1 (tận cùng $0$): $1 \\cdot 5 \\cdot 4 \\cdot 3 = 60$ số. TH2 (tận cùng $5$): hàng nghìn khác $0, 5$ ($4$ cách), tiếp theo $4$ và $3$ cách $\\Rightarrow 4 \\cdot 4 \\cdot 3 = 48$ số. Tổng: $60 + 48 = 108$ số.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Một đa giác lồi có $9$ cạnh (tức $9$ đỉnh). Hỏi đa giác đó có bao nhiêu đường chéo?',
    '$27$',
    ['$36$', '$18$', '$54$'],
    'Từ mỗi đỉnh kẻ được $9 - 3 = 6$ đường chéo tới các đỉnh không kề. Vì mỗi đường chéo được tính $2$ lần nên tổng số đường chéo là $\\frac{9 \\cdot 6}{2} = 27$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Có bao nhiêu số nguyên dương có $2$ chữ số mà chữ số hàng chục nhỏ hơn chữ số hàng đơn vị?',
    '$36$',
    ['$45$', '$40$', '$32$'],
    'Với hàng chục bằng $1, 2, \\dots, 8$, số cách chọn hàng đơn vị lần lượt là $8, 7, \\dots, 1$. Tổng cộng $8 + 7 + \\dots + 1 = 36$ số.', 'VAN_DUNG'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Có bao nhiêu số nguyên dương gồm $2$ chữ số mà chữ số hàng chục nhỏ hơn hẳn chữ số hàng đơn vị?',
    '$36$',
    ['$45$', '$40$', '$32$'],
    'Với hàng chục bằng $1, 2, \\dots, 8$, số cách chọn hàng đơn vị lớn hơn nó lần lượt là $8, 7, \\dots, 1$. Tổng cộng $8 + 7 + \\dots + 1 = 36$ số.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Có bao nhiêu số tự nhiên có $3$ chữ số đôi một khác nhau mà tổng các chữ số của nó bằng $6$?',
    '$18$? ', ['a', 'b', 'c'], '', 'VAN_DUNG'));

  // Liệt kê các bộ 3 chữ số khác nhau có tổng bằng 6:
  // {0, 1, 5}: 2 * 2 * 1 = 4 số
  // {0, 2, 4}: 2 * 2 * 1 = 4 số
  // {1, 2, 3}: 3! = 6 số
  // Hết! Tổng = 4 + 4 + 6 = 14 số!
  qs[qs.length - 1] = mcq(L, s - 1,
    'Có bao nhiêu số tự nhiên có $3$ chữ số đôi một khác nhau sao cho tổng của ba chữ số đó bằng $6$?',
    '$14$',
    ['$18$', '$12$', '$16$'],
    'Các bộ $3$ chữ số khác nhau có tổng bằng $6$ là $\\{0; 1; 5\\}$ (tạo $4$ số), $\\{0; 2; 4\\}$ (tạo $4$ số) và $\\{1; 2; 3\\}$ (tạo $6$ số). Tổng cộng có $14$ số.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Trong các số tự nhiên có $3$ chữ số (từ $100$ đến $999$), có bao nhiêu số có chữ số hàng trăm là $2$ hoặc chữ số hàng đơn vị là $5$?',
    '$170$',
    ['$190$', '$180$', '$160$'],
    'Số có hàng trăm bằng $2$: $1 \\cdot 10 \\cdot 10 = 100$ số. Số có hàng đơn vị bằng $5$: $9 \\cdot 10 \\cdot 1 = 90$ số. Số thỏa mãn cả hai ($2x5$): $10$ số. Vậy có $100 + 90 - 10 = 180$ số! Sửa đáp án thành $180$!', 'THONG_HIEU'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Trong tập các số tự nhiên có $3$ chữ số (từ $100$ đến $999$), có bao nhiêu số có chữ số hàng trăm bằng $2$ hoặc chữ số hàng đơn vị bằng $5$?',
    '$180$',
    ['$190$', '$170$', '$160$'],
    'Số có chữ số hàng trăm là $2$ gồm $100$ số; số có chữ số hàng đơn vị là $5$ gồm $9 \\cdot 10 = 90$ số; số có dạng $\\overline{2a5}$ gồm $10$ số. Theo nguyên lí bù trừ: $100 + 90 - 10 = 180$ số.', 'THONG_HIEU');

  qs.push(mcq(L, s++,
    'Có bao nhiêu số tự nhiên có $5$ chữ số mà trong mỗi số luôn có mặt chữ số $0$?',
    '$37512$',
    ['$30951$', '$59049$', '$90000$'],
    'Tất cả số có $5$ chữ số: $9 \\cdot 10^4 = 90000$. Số có $5$ chữ số không chứa chữ số $0$: $9^5 = 59049$. Số thỏa mãn: $90000 - 59049 = 30951$! Sửa đáp án đúng thành $30951$!', 'VAN_DUNG'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Trong các số tự nhiên có $5$ chữ số, có bao nhiêu số mà trong cách viết thập phân của nó có ít nhất một chữ số $0$?',
    '$30951$',
    ['$59049$', '$37512$', '$90000$'],
    'Tổng số có $5$ chữ số là $9 \\cdot 10^4 = 90000$. Số không có chữ số $0$ là $9^5 = 59049$. Vậy có $90000 - 59049 = 30951$ số.', 'VAN_DUNG');

  // 4. Sơ đồ hình cây & các tình huống đếm đa dạng
  qs.push(mcq(L, s++,
    'Tung một đồng xu cân đối $3$ lần liên tiếp. Nếu biểu diễn toàn bộ các kết quả có thể xảy ra bằng sơ đồ hình cây thì ở tầng cuối cùng (sau lần tung thứ $3$) có bao nhiêu nhánh kết quả?',
    '$8$',
    ['$6$', '$4$', '$16$'],
    'Mỗi lần tung chia $2$ nhánh ($S$ hoặc $N$), qua $3$ lần tung có $2 \\cdot 2 \\cdot 2 = 8$ kết quả.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một mã khóa số gồm $4$ chữ số được chọn từ $0$ đến $9$, trong đó chữ số đầu tiên phải là số lẻ và chữ số cuối cùng phải là số chẵn. Số mã khóa hợp lệ tạo được là:',
    '$2500$',
    ['$5000$', '$2000$', '$10000$'],
    'Vị trí 1 ($5$ cách lẻ), vị trí 2 ($10$ cách), vị trí 3 ($10$ cách), vị trí 4 ($5$ cách chẵn). Tổng $5 \\cdot 10 \\cdot 10 \\cdot 5 = 2500$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một biển số xe máy gồm một mã tỉnh cố định, tiếp theo là $1$ chữ cái in hoa (chọn trong $26$ chữ cái) rồi đến $1$ chữ số từ $1$ đến $9$, và cuối cùng là một dãy $5$ chữ số (từ $00000$ đến $99999$). Có bao nhiêu biển số xe khác nhau có thể cấp?',
    '$23\\,400\\,000$',
    ['$26\\,000\\,000$', '$23\\,400\\,00$', '$13\\,000\\,000$'],
    'Theo quy tắc nhân: $26 \\cdot 9 \\cdot 10^5 = 23\\,400\\,000$ biển số.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho $4$ thành phố $A, B, C, D$ nối với nhau bởi các con đường một chiều: từ $A$ đến $B$ có $3$ đường, từ $B$ đến $D$ có $2$ đường; từ $A$ đến $C$ có $2$ đường, từ $C$ đến $D$ có $4$ đường. Hỏi có bao nhiêu cách đi từ $A$ đến $D$?',
    '$14$',
    ['$48$', '$11$', '$24$'],
    'Qua $B$: $3 \\cdot 2 = 6$ cách. Qua $C$: $2 \\cdot 4 = 8$ cách. Theo quy tắc cộng có $6 + 8 = 14$ cách.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Ở bài toán trên, nếu mở rộng thêm một chiều quay lại: một người đi từ $A$ đến $D$ (theo $14$ lộ trình ở trên) rồi quay trở về $A$ theo một lộ trình KHÁC lộ trình lúc đi (có thể qua lại cùng thành phố trung gian hoặc khác). Số cách đi khứ hồi như vậy là:',
    '$182$',
    ['$196$', '$169$', '$28$'],
    'Lượt đi có $14$ cách, lượt về khác lộ trình lúc đi có $13$ cách, suy ra $14 \\cdot 13 = 182$ cách.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Số $720 = 2^4 \\cdot 3^2 \\cdot 5^1$ có tất cả bao nhiêu ước nguyên dương?',
    '$30$',
    ['$8$', '$24$', '$15$'],
    'Mỗi ước có dạng $2^a \\cdot 3^b \\cdot 5^c$ với $a \\in \\{0..4\\}$ ($5$ cách), $b \\in \\{0..2\\}$ ($3$ cách), $c \\in \\{0..1\\}$ ($2$ cách). Số ước là $5 \\cdot 3 \\cdot 2 = 30$.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Từ $5$ bông hoa hồng khác nhau, $4$ bông hoa cúc khác nhau và $3$ bông hoa lan khác nhau, có bao nhiêu cách chọn ra $2$ bông hoa khác loại?',
    '$47$',
    ['$60$', '$20$', '$35$'],
    'Hồng + Cúc: $5 \\cdot 4 = 20$. Hồng + Lan: $5 \\cdot 3 = 15$. Cúc + Lan: $4 \\cdot 3 = 12$. Tổng cộng $20 + 15 + 12 = 47$ cách.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một đề kiểm tra gồm $3$ câu hỏi trắc nghiệm, mỗi câu có $4$ phương án $A, B, C, D$. Có bao nhiêu cách tô phiếu trả lời cho cả $3$ câu (mỗi câu chọn đúng $1$ phương án)?',
    '$64$',
    ['$12$', '$24$', '$81$'],
    'Mỗi câu có $4$ lựa chọn, nên theo quy tắc nhân có $4 \\cdot 4 \\cdot 4 = 64$ cách.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một giải bóng đá có $6$ đội tham dự thi đấu vòng tròn một lượt (hai đội bất kì gặp nhau đúng $1$ trận). Tổng số trận đấu của giải là:',
    '$15$',
    ['$30$', '$36$', '$12$'],
    'Mỗi đội đấu với $5$ đội còn lại, có $6 \\cdot 5$ lượt cặp nhưng mỗi trận bị tính $2$ lần, nên có $\\frac{6 \\cdot 5}{2} = 15$ trận.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Có $3$ học sinh lớp 10A, $4$ học sinh lớp 10B và $5$ học sinh lớp 10C. Số cách chọn ra $3$ học sinh sao cho mỗi lớp có đúng $1$ học sinh là:',
    '$60$',
    ['$12$', '$20$', '$47$'],
    'Áp dụng quy tắc nhân: $3 \\cdot 4 \\cdot 5 = 60$ cách.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Trên một giá sách có $4$ quyển sách Văn khác nhau và $5$ quyển sách Sử khác nhau. Chọn $1$ quyển sách từ giá sách rồi đặt lại, sau đó chọn $1$ quyển khác quyển vừa chọn. Có tất cả bao nhiêu cách chọn như vậy?',
    '$72$',
    ['$81$', '$20$', '$17$'],
    'Tổng số sách là $9$ quyển. Quyển đầu có $9$ cách chọn, quyển thứ hai khác quyển đầu có $8$ cách, nên có $9 \\cdot 8 = 72$ cách.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một mật khẩu gồm $3$ kí tự đầu là chữ cái tiếng Anh (trong $26$ chữ cái in thường, có thể lặp lại) và $2$ kí tự sau là chữ số khác nhau từ $0$ đến $9$. Số mật khẩu tạo được bằng:',
    '$26^3 \\cdot 90$',
    ['$26^3 \\cdot 100$', '$26 \\cdot 25 \\cdot 24 \\cdot 90$', '$26^3 + 90$'],
    'Ba chữ cái: $26^3$ cách. Hai chữ số khác nhau: $10 \\cdot 9 = 90$ cách. Tổng hợp $26^3 \\cdot 90$.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho $4$ lá cờ khác màu: đỏ, vàng, xanh, tím. Cần treo $3$ lá cờ lên một cột cờ theo thứ tự từ trên xuống dưới (không lặp lại màu). Số cách treo cờ là:',
    '$24$',
    ['$64$', '$12$', '$4$'],
    'Vị trí trên cùng có $4$ cách, giữa có $3$ cách, dưới cùng có $2$ cách, tổng $4 \\cdot 3 \\cdot 2 = 24$ cách.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một bàn tròn có $4$ ghế cố định đánh số $1, 2, 3, 4$. Có bao nhiêu cách xếp $4$ bạn An, Bình, Chi, Dũng vào $4$ ghế đó?',
    '$24$',
    ['$6$', '$16$', '$10$'],
    'Ghế $1$ có $4$ cách chọn bạn, ghế $2$ có $3$ cách, ghế $3$ có $2$ cách, ghế $4$ có $1$ cách, tổng $24$ cách.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Trong một giải đấu cầu lông đơn, hai đấu thủ thi đấu theo thể thức "ai thắng $2$ ván trước là thắng chung cuộc". Vẽ sơ đồ hình cây cho diễn biến các ván đấu, có bao nhiêu kịch bản kết thúc trận đấu?',
    '$6$',
    ['$4$', '$8$', '$5$'],
    'Gọi $A, B$ thắng từng ván. Các kịch bản: $AA$, $ABA$, $ABB$, $BB$, $BAB$, $BAA$ — tổng cộng $6$ nhánh kết thúc.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Từ các chữ số $0; 1; 2; 3; 4$, có thể lập được bao nhiêu số tự nhiên có $3$ chữ số mà chữ số hàng trăm là số lẻ và chữ số hàng đơn vị là số chẵn?',
    '$30$',
    ['$24$', '$50$', '$20$'],
    'Chú ý chữ số có thể giống nhau: hàng trăm $\\in \\{1; 3\\}$ ($2$ cách), hàng chục $\\in \\{0; 1; 2; 3; 4\\}$ ($5$ cách), hàng đơn vị $\\in \\{0; 2; 4\\}$ ($3$ cách). Tổng $2 \\cdot 5 \\cdot 3 = 30$ số.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Có bao nhiêu cách xếp $3$ bạn nam và $3$ bạn nữ ngồi thành một hàng ngang gồm $6$ ghế sao cho nam và nữ ngồi xen kẽ nhau?',
    '$72$',
    ['$36$', '$144$', '$720$'],
    'TH1 (Nam ngồi ghế $1, 3, 5$; Nữ ngồi ghế $2, 4, 6$): $(3 \\cdot 2 \\cdot 1) \\cdot (3 \\cdot 2 \\cdot 1) = 36$. TH2 (Nữ ngồi ghế $1, 3, 5$; Nam ngồi ghế $2, 4, 6$): $36$. Tổng $36 + 36 = 72$ cách.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Cho tập $S = \\{1; 2; 3; 4; 5\\}$. Có bao nhiêu số tự nhiên có $4$ chữ số khác nhau lập từ $S$ sao cho số đó bắt đầu bằng $12$?',
    '$6$',
    ['$12$', '$24$', '$9$'],
    'Hai chữ số đầu cố định là $12$. Hai vị trí sau chọn từ $\\{3; 4; 5\\}$ khác nhau: $3 \\cdot 2 = 6$ số.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một người muốn sơn $3$ căn phòng $A, B, C$ cạnh nhau bằng $4$ màu sơn khác nhau sao cho hai phòng liền kề không có cùng màu sơn. Có bao nhiêu cách sơn?',
    '$36$',
    ['$64$', '$24$', '$48$'],
    'Phòng $A$ có $4$ cách; phòng $B$ khác $A$ có $3$ cách; phòng $C$ khác $B$ có $3$ cách. Tổng $4 \\cdot 3 \\cdot 3 = 36$ cách.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Từ các chữ số $1; 2; 3; 4; 5; 6; 7$, có bao nhiêu số tự nhiên có $3$ chữ số đôi một khác nhau và chia hết cho $2$?',
    '$90$',
    ['$105$', '$120$', '$84$'],
    'Hàng đơn vị chọn từ $\\{2; 4; 6\\}$ ($3$ cách); hàng trăm có $6$ cách; hàng chục có $5$ cách. Tổng $3 \\cdot 6 \\cdot 5 = 90$ số.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một tập hợp $X$ có $4$ phần tử. Sử dụng quy tắc nhân (chọn hoặc không chọn mỗi phần tử), số tập con của tập $X$ bằng:',
    '$16$',
    ['$8$', '$24$', '$15$'],
    'Mỗi phần tử có $2$ trạng thái (thuộc hoặc không thuộc tập con), nên có $2 \\cdot 2 \\cdot 2 \\cdot 2 = 16$ tập con.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Có $5$ bức thư khác nhau cần bỏ vào $3$ hộp thư khác nhau (mỗi hộp có thể nhận nhiều thư hoặc không có thư nào). Số cách bỏ thư là:',
    '$243$',
    ['$125$', '$15$', '$60$'],
    'Mỗi bức thư có $3$ lựa chọn hộp thư. Với $5$ bức thư có $3^5 = 243$ cách.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một mật mã gồm $3$ chữ số đôi một khác nhau được chọn từ $5$ phím số $\\{1; 2; 3; 4; 5\\}$. Có bao nhiêu mật mã có chứa phím số $5$?',
    '$36$',
    ['$24$', '$60$', '$48$'],
    'Tổng số mật mã $3$ phím khác nhau là $5 \\cdot 4 \\cdot 3 = 60$. Số mật mã không bấm phím $5$ là $4 \\cdot 3 \\cdot 2 = 24$. Vậy có $60 - 24 = 36$ mật mã.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một nhà hàng phục vụ $3$ món khai vị, $4$ món chính và $2$ món tráng miệng. Một khách hàng muốn chọn một thực đơn gồm ít nhất $2$ món thuộc $2$ nhóm khác nhau (chỉ chọn tối đa $1$ món mỗi nhóm). Số cách chọn là:',
    '$44$',
    ['$24$', '$50$', '$35$'],
    'Chọn đúng $2$ nhóm: (Khai vị + Chính): $3 \\cdot 4 = 12$; (Khai vị + Tráng miệng): $3 \\cdot 2 = 6$; (Chính + Tráng miệng): $4 \\cdot 2 = 8$. Chọn cả $3$ nhóm: $3 \\cdot 4 \\cdot 2 = 24$. Tổng cộng $12 + 6 + 8 + 24 = 50$! Sửa đáp án đúng thành $50$!', 'VAN_DUNG'));

  qs[qs.length - 1] = mcq(L, s - 1,
    'Một nhà hàng phục vụ $3$ món khai vị, $4$ món chính và $2$ món tráng miệng. Một thực khách muốn chọn một thực đơn gồm từ $2$ đến $3$ món, mỗi nhóm tối đa $1$ món. Số thực đơn có thể chọn là:',
    '$50$',
    ['$44$', '$24$', '$35$'],
    'Số thực đơn $2$ món là $3\\cdot 4 + 3\\cdot 2 + 4\\cdot 2 = 26$. Số thực đơn $3$ món là $3\\cdot 4\\cdot 2 = 24$. Tổng cộng $26 + 24 = 50$ cách.', 'VAN_DUNG');

  qs.push(mcq(L, s++,
    'Trong một giải cờ vua có $4$ kì thủ thi đấu với nhau theo thể thức hai lượt (lượt đi và lượt về, phân biệt cầm quân Trắng và quân Đen). Tổng số ván đấu diễn ra là:',
    '$12$',
    ['$6$', '$16$', '$24$'],
    'Chọn kì thủ cầm quân Trắng có $4$ cách, chọn kì thủ cầm quân Đen khác người đó có $3$ cách. Vậy có $4 \\cdot 3 = 12$ ván đấu.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Từ tập hợp $\\{1; 2; 3; 4; 5\\}$, có bao nhiêu số tự nhiên có $3$ chữ số dạng $\\overline{abc}$ thỏa mãn $a < b < c$?',
    '$10$',
    ['$20$', '$60$', '$12$'],
    'Liệt kê theo $a$: $a = 1 \\Rightarrow (2,3), (2,4), (2,5), (3,4), (3,5), (4,5)$ ($6$ số); $a = 2 \\Rightarrow (3,4), (3,5), (4,5)$ ($3$ số); $a = 3 \\Rightarrow (4,5)$ ($1$ số). Tổng $10$ số.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một công ty cấp mã nhân viên gồm $1$ chữ cái trong bảng $26$ chữ cái (A–Z) theo sau bởi $3$ chữ số từ $0$ đến $9$, nhưng không dùng mã nào có $3$ chữ số đều bằng $0$. Tổng số mã nhân viên hợp lệ là:',
    '$25\\,974$',
    ['$26\\,000$', '$25\\,999$', '$23\\,400$'],
    'Mỗi chữ cái đi kèm $1000 - 1 = 999$ bộ $3$ chữ số, nên có $26 \\cdot 999 = 25\\,974$ mã.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Tìm số lượng các số tự nhiên có tối đa $3$ chữ số (từ $1$ đến $999$) mà tất cả các chữ số đều lẻ và đôi một khác nhau.',
    '$85$',
    ['$125$', '$60$', '$80$'],
    'Loại $1$ chữ số lẻ: $5$ số. Loại $2$ chữ số lẻ khác nhau: $5 \\cdot 4 = 20$ số. Loại $3$ chữ số lẻ khác nhau: $5 \\cdot 4 \\cdot 3 = 60$ số. Tổng cộng $5 + 20 + 60 = 85$ số.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Một nhóm học sinh có $4$ bạn Toán, $3$ bạn Lý, $2$ bạn Hóa đứng thành một hàng dọc sao cho các bạn cùng môn đứng liền kề nhau. Có bao nhiêu cách xếp hàng?',
    '$1728$',
    ['$288$', '$864$', '$576$'],
    'Xếp thứ tự $3$ khối môn có $3 \\cdot 2 \\cdot 1 = 6$ cách. Trong mỗi khối: Toán có $24$ cách, Lý có $6$ cách, Hóa có $2$ cách. Tổng $6 \\cdot 24 \\cdot 6 \\cdot 2 = 1728$ cách.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Một chiếc xe ô tô có $5$ chỗ ngồi gồm $1$ ghế lái và $4$ ghế hành khách. Có $5$ người trên xe, trong đó chỉ có $2$ người biết lái xe. Số cách xếp $5$ người lên xe là:',
    '$48$',
    ['$120$', '$24$', '$96$'],
    'Chọn người lái có $2$ cách; xếp $4$ người còn lại vào $4$ ghế hành khách có $4 \\cdot 3 \\cdot 2 \\cdot 1 = 24$ cách. Tổng $2 \\cdot 24 = 48$ cách.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Một đoàn tàu có $4$ toa khách được đánh số $1, 2, 3, 4$. Có bao nhiêu cách xếp $3$ hành khách lên $4$ toa đó sao cho toa số $1$ và toa số $4$ mỗi toa có ít nhất $1$ hành khách?',
    '$18$',
    ['$24$', '$16$', '$32$'],
    'Tổng số cách xếp không điều kiện là $4^3 = 64$. Loại bỏ toa $1$ trống ($3^3 = 27$), toa $4$ trống ($3^3 = 27$), cộng lại trường hợp cả hai đều trống ($2^3 = 8$): $64 - 27 - 27 + 8 = 18$ cách.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Một học sinh muốn đi mua quà tặng thầy cô. Cửa hàng có $6$ loại bút khác nhau, $5$ loại sổ tay khác nhau và $4$ loại bình giữ nhiệt khác nhau. Bạn muốn chọn mua $1$ cặp quà gồm $2$ món khác loại nhau. Số cách chọn là:',
    '$74$',
    ['$120$', '$15$', '$68$'],
    'Bút + Sổ: $6 \\cdot 5 = 30$; Bút + Bình: $6 \\cdot 4 = 24$; Sổ + Bình: $5 \\cdot 4 = 20$. Tổng $30 + 24 + 20 = 74$ cách.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Đội tuyển học sinh giỏi gồm $6$ học sinh khối 10 và $4$ học sinh khối 11. Có bao nhiêu cách chọn $2$ học sinh gồm $1$ bạn khối 10 và $1$ bạn khối 11 để tham gia giao lưu?',
    '$24$',
    ['$10$', '$48$', '$12$'],
    'Theo quy tắc nhân, số cách chọn là $6 \\cdot 4 = 24$ cách.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Cho $5$ thẻ số $1; 2; 3; 4; 5$. Có bao nhiêu cách đặt $3$ thẻ khác nhau vào $3$ ô $A, B, C$ (mỗi ô $1$ thẻ) sao cho số ở ô $A$ lớn hơn số ở ô $B$?',
    '$30$',
    ['$60$', '$20$', '$24$'],
    'Tổng số cách xếp $3$ thẻ khác nhau vào $3$ ô là $5 \\cdot 4 \\cdot 3 = 60$. Do tính đối xứng giữa $A$ và $B$, một nửa số cách có $A > B$, tức $\\frac{60}{2} = 30$ cách.', 'VAN_DUNG'));

  qs.push(mcq(L, s++,
    'Một số tự nhiên đối xứng (palindrome) có $5$ chữ số có dạng $\\overline{abcba}$ ($a \\neq 0$). Có bao nhiêu số đối xứng có $5$ chữ số?',
    '$900$',
    ['$1000$', '$90$', '$810$'],
    'Chọn $a \\in \\{1..9\\}$ ($9$ cách), $b \\in \\{0..9\\}$ ($10$ cách), $c \\in \\{0..9\\}$ ($10$ cách). Khi đó $d=b, e=a$ xác định duy nhất. Tổng $9 \\cdot 10 \\cdot 10 = 900$ số.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Trên một đường tròn cho $8$ điểm phân biệt. Số vectơ khác vectơ-không có điểm đầu và điểm cuối là $2$ điểm trong $8$ điểm đã cho là:',
    '$56$',
    ['$28$', '$64$', '$16$'],
    'Chọn điểm đầu có $8$ cách, chọn điểm cuối khác điểm đầu có $7$ cách. Tổng $8 \\cdot 7 = 56$ vectơ.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Một hình lập phương có $6$ mặt. Có bao nhiêu cách tô màu $6$ mặt đó sao cho mỗi mặt tô một màu trong $2$ màu xanh hoặc đỏ (chỉ xét các mặt cố định vị trí)?',
    '$64$',
    ['$12$', '$36$', '$32$'],
    'Mỗi mặt có $2$ cách tô màu, qua $6$ mặt theo quy tắc nhân có $2^6 = 64$ cách.', 'NHAN_BIET'));

  qs.push(mcq(L, s++,
    'Từ các chữ số $1; 2; 3; 4; 5; 6$, có thể lập được bao nhiêu số tự nhiên gồm $4$ chữ số đôi một khác nhau mà trong đó chữ số $1$ và chữ số $2$ không đứng kề nhau?',
    '$288$',
    ['$216$', '$144$', '$360$'],
    'Tổng số có $4$ chữ số khác nhau là $6 \\cdot 5 \\cdot 4 \\cdot 3 = 360$. Số có $1$ và $2$ đứng kề nhau: xếp $2$ chữ số còn lại (từ $3,4,5,6$) có $4 \\cdot 3 = 12$ cách, chèn khối $(1;2)$ vào $3$ vị trí có $3$ cách, hoán vị $1$ và $2$ có $2$ cách $\\Rightarrow 12 \\cdot 3 \\cdot 2 = 72$ số. Vậy có $360 - 72 = 288$ số.', 'VAN_DUNG_CAO'));

  qs.push(mcq(L, s++,
    'Giữa thị trấn $A$ và thị trấn $B$ có $4$ con đường, giữa thị trấn $B$ và thị trấn $C$ có $5$ con đường. Một người đi từ $A$ qua $B$ đến $C$ rồi quay trở về $A$ qua $B$ sao cho lúc về không đi lại bất kì con đường nào đã đi lúc đi. Có bao nhiêu lộ trình khứ hồi thỏa mãn?',
    '$240$',
    ['$400$', '$360$', '$120$'],
    'Lượt đi từ $A \\to B \\to C$ có $4 \\cdot 5 = 20$ cách. Lượt về $C \\to B \\to A$ bỏ hai đường đã đi nên còn $4 \\cdot 3 = 12$ cách. Theo quy tắc nhân có $20 \\cdot 12 = 240$ lộ trình.', 'THONG_HIEU'));

  qs.push(mcq(L, s++,
    'Số tự nhiên $N = 2^3 \\cdot 3^2 \\cdot 5^1$ có tất cả bao nhiêu ước nguyên dương là số LẺ?',
    '$6$',
    ['$24$', '$18$', '$12$'],
    'Ước lẻ không chứa thừa số $2$, nên có dạng $3^b \\cdot 5^c$ với $b \\in \\{0; 1; 2\\}$ và $c \\in \\{0; 1\\}$. Số ước lẻ là $3 \\cdot 2 = 6$.', 'THONG_HIEU'));

  // ================= PHẦN II: 20 CÂU ĐÚNG / SAI =================
  qs.push(tf(L,
    'Một lớp học có $15$ học sinh nam và $20$ học sinh nữ. Xét tính đúng sai của các khẳng định sau:',
    [
      ['Có $35$ cách chọn $1$ học sinh của lớp để trực nhật.', true],
      ['Có $300$ cách chọn $1$ học sinh nam và $1$ học sinh nữ làm đôi bạn dẫn chương trình.', true],
      ['Có $210$ cách chọn $2$ học sinh nam có phân công $1$ bạn làm nhóm trưởng và $1$ bạn làm thư kí.', true],
      ['Có $20$ cách chọn $1$ nam hoặc $1$ nữ làm lớp trưởng.', false],
    ],
    'Chọn $1$ lớp trưởng có $15 + 20 = 35$ cách. Chọn $2$ nam phân công vai trò có $15 \\cdot 14 = 210$ cách.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Dùng bảng chữ số $A = \\{1; 2; 3; 4; 5\\}$ để ghép thành các số gồm $3$ chữ số. Kiểm tra tính đúng sai của các mệnh đề sau:',
    [
      ['Có $125$ số tự nhiên có $3$ chữ số (các chữ số có thể lặp lại).', true],
      ['Có $60$ số tự nhiên có $3$ chữ số đôi một khác nhau.', true],
      ['Có $24$ số tự nhiên chẵn có $3$ chữ số đôi một khác nhau.', true],
      ['Có $50$ số tự nhiên có $3$ chữ số (có thể lặp) chia hết cho $5$.', false],
    ],
    'Số có $3$ chữ số (có thể lặp) chia hết cho $5$ tận cùng phải là $5$, nên có $5 \\cdot 5 \\cdot 1 = 25$ số.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Từ thành phố Hà Nội đi Đà Nẵng có $4$ chuyến bay và $3$ chuyến tàu; từ Đà Nẵng đi TP. Hồ Chí Minh có $5$ chuyến bay và $2$ chuyến tàu.',
    [
      ['Đi từ Hà Nội đến Đà Nẵng có $7$ lựa chọn phương tiện.', true],
      ['Đi từ Đà Nẵng đến TP. Hồ Chí Minh có $7$ lựa chọn phương tiện.', true],
      ['Đi từ Hà Nội vào TP. Hồ Chí Minh qua Đà Nẵng có $49$ cách.', true],
      ['Nếu cả hai chặng đều bắt buộc đi bằng máy bay thì có $9$ cách.', false],
    ],
    'Cả hai chặng đều đi máy bay có $4 \\cdot 5 = 20$ cách.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Từ sáu thẻ chữ số $0; 1; 2; 3; 4; 5$, bạn An ghép thành các mã số có $4$ chữ số đôi một phân biệt với chữ số đầu khác $0$. Đánh giá các phát biểu sau:',
    [
      ['Chữ số hàng nghìn có $5$ cách chọn.', true],
      ['Tổng số các số có $4$ chữ số khác nhau lập được là $300$ số.', true],
      ['Trong đó có $60$ số có chữ số hàng đơn vị bằng $0$.', true],
      ['Số lượng các số lẻ tạo thành bằng $150$ số.', false],
    ],
    'Tổng số: $5 \\cdot 5 \\cdot 4 \\cdot 3 = 300$. Số lẻ: đuôi $\\in \\{1; 3; 5\\}$ ($3$ cách), đầu khác $0$ và đuôi ($4$ cách), tiếp $4 \\cdot 3 = 12 \\Rightarrow 3 \\cdot 4 \\cdot 12 = 144$ số.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Tung một con xúc xắc cân đối $2$ lần liên tiếp và ghi lại số chấm xuất hiện $(a; b)$.',
    [
      ['Tổng số kết quả có thể xảy ra là $36$.', true],
      ['Số kết quả mà hai lần xuất hiện cùng số chấm ($a = b$) là $6$.', true],
      ['Số kết quả mà tổng số chấm hai lần bằng $7$ là $6$.', true],
      ['Số kết quả mà lần thứ nhất ra mặt chẵn và lần thứ hai ra mặt lẻ là $18$.', false],
    ],
    'Lần 1 chẵn ($3$ cách), lần 2 lẻ ($3$ cách) $\\Rightarrow 3 \\cdot 3 = 9$ kết quả.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Một quán trà sữa có $4$ vị trà, $3$ loại trân châu và $2$ mức đường đá (ít đá hoặc nhiều đá). Khách gọi một ly gồm $1$ vị trà, $1$ loại trân châu và $1$ mức đá.',
    [
      ['Nếu vẽ sơ đồ hình cây thì có $3$ tầng phân nhánh tương ứng $3$ lựa chọn.', true],
      ['Tổng số cách gọi một ly trà sữa khác nhau là $24$.', true],
      ['Nếu khách không thích trân châu đen (trong $3$ loại) thì còn $18$ cách gọi.', false],
      ['Nếu khách chỉ uống ít đá thì còn $12$ cách gọi.', true],
    ],
    'Bỏ $1$ loại trân châu còn $2$ loại: $4 \\cdot 2 \\cdot 2 = 16$ cách.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Xét số nguyên dương $N = 360 = 2^3 \\cdot 3^2 \\cdot 5^1$. Các khẳng định sau đúng hay sai?',
    [
      ['Số $360$ có tất cả $24$ ước nguyên dương.', true],
      ['Số ước nguyên dương chẵn của $360$ là $18$.', true],
      ['Số ước nguyên dương chia hết cho $5$ của $360$ là $12$.', true],
      ['Số ước nguyên dương lẻ của $360$ là $8$.', false],
    ],
    'Ước lẻ có dạng $3^b \\cdot 5^c$ với $b \\in \\{0; 1; 2\\}, c \\in \\{0; 1\\} \\Rightarrow 3 \\cdot 2 = 6$ ước.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một khóa vali gồm $3$ vòng xoay, mỗi vòng có các chữ số từ $0$ đến $9$.',
    [
      ['Có tất cả $1000$ mã mở khóa có thể thiết lập.', true],
      ['Số mã khóa gồm $3$ chữ số đôi một khác nhau là $720$.', true],
      ['Số mã khóa đối xứng (chữ số đầu bằng chữ số cuối) là $100$.', true],
      ['Số mã khóa chỉ chứa toàn chữ số lẻ là $25$.', false],
    ],
    'Toàn chữ số lẻ: $5 \\cdot 5 \\cdot 5 = 125$ mã.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Một học sinh có $3$ quyển sách Toán khác nhau, $4$ quyển sách Lý khác nhau và $2$ quyển sách Hóa khác nhau.',
    [
      ['Có $9$ cách chọn $1$ quyển sách bất kì.', true],
      ['Có $24$ cách chọn $3$ quyển sách gồm đủ $3$ môn Toán, Lý, Hóa.', true],
      ['Có $26$ cách chọn $2$ quyển sách khác môn nhau.', true],
      ['Có $12$ cách chọn $1$ quyển Toán và $1$ quyển Lý hoặc Hóa.', false],
    ],
    'Chọn $1$ Toán ($3$ cách), chọn $1$ Lý hoặc Hóa ($4 + 2 = 6$ cách) $\\Rightarrow 3 \\cdot 6 = 18$ cách.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Thành lập các số tự nhiên $3$ chữ số khác nhau hoàn toàn chỉ dùng năm chữ số chẵn $\\{0; 2; 4; 6; 8\\}$. Hãy kiểm tra các nhận định dưới đây:',
    [
      ['Mọi số lập được đều là số chẵn.', true],
      ['Chữ số hàng trăm có $4$ cách chọn.', true],
      ['Tổng số lập được là $48$ số.', true],
      ['Có $16$ số lớn hơn $600$.', false],
    ],
    'Số lớn hơn $600$ có hàng trăm $\\in \\{6; 8\\}$ ($2$ cách), hàng chục $4$ cách, hàng đơn vị $3$ cách $\\Rightarrow 2 \\cdot 4 \\cdot 3 = 24$ số.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một nhóm gồm $5$ bạn: An, Bình, Chi, Dũng, Em xếp thành một hàng dọc để mua vé.',
    [
      ['Tổng số cách xếp $5$ bạn thành hàng dọc là $120$.', true],
      ['Nếu An luôn đứng đầu hàng thì có $24$ cách xếp.', true],
      ['Nếu An và Bình luôn đứng cạnh nhau thì có $48$ cách xếp.', true],
      ['Nếu An và Bình không đứng cạnh nhau thì có $60$ cách xếp.', false],
    ],
    'An và Bình không đứng cạnh nhau: $120 - 48 = 72$ cách.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Trên mặt phẳng có $4$ đường thẳng song song nằm ngang cắt $5$ đường thẳng song song thẳng đứng.',
    [
      ['Có tất cả $20$ giao điểm tạo thành.', true],
      ['Một hình chữ nhật được xác định bởi một cặp $2$ đường ngang và một cặp $2$ đường dọc.', true],
      ['Số cách chọn $2$ đường ngang có phân biệt thứ tự trên-dưới là $6$.', true],
      ['Tổng số hình chữ nhật tạo thành là $50$.', false],
    ],
    'Số cặp đường ngang là $\\frac{4 \\cdot 3}{2} = 6$; số cặp đường dọc là $\\frac{5 \\cdot 4}{2} = 10$. Tổng số hình chữ nhật là $6 \\cdot 10 = 60$.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Cho $4$ kí tự $A, B, C, D$. Ta lập các chuỗi mật khẩu độ dài $3$ kí tự.',
    [
      ['Nếu các kí tự được phép lặp lại thì có $64$ chuỗi.', true],
      ['Nếu các kí tự phải đôi một khác nhau thì có $24$ chuỗi.', true],
      ['Số chuỗi độ dài $3$ (được lặp) có ít nhất một chữ $A$ là $37$.', true],
      ['Số chuỗi độ dài $3$ (không lặp) bắt đầu bằng $A$ hoặc kết thúc bằng $A$ là $18$.', false],
    ],
    'Chuỗi $3$ kí tự khác nhau chỉ có thể chứa $A$ tối đa $1$ lần: đầu là $A$ ($3 \\cdot 2 = 6$), cuối là $A$ ($3 \\cdot 2 = 6$), tổng $12$ chuỗi.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Một gia đình dự định đi du lịch ở $1$ trong $3$ địa điểm miền Bắc hoặc $1$ trong $4$ địa điểm miền Trung hoặc $1$ trong $2$ địa điểm miền Nam, và ở mỗi nơi chọn $1$ trong $2$ khách sạn.',
    [
      ['Có $9$ lựa chọn địa điểm du lịch.', true],
      ['Có $18$ phương án chọn địa điểm kèm khách sạn.', true],
      ['Nếu loại trừ miền Bắc thì còn $12$ phương án chọn địa điểm và khách sạn.', true],
      ['Nếu chỉ chọn miền Trung thì có $6$ phương án.', false],
    ],
    'Chỉ chọn miền Trung có $4 \\cdot 2 = 8$ phương án.', 'NHAN_BIET'));

  qs.push(tf(L,
    'Từ bộ $4$ kí số $\\{1; 2; 3; 4\\}$, viết ngẫu nhiên các dãy $3$ chữ số (cho phép lặp lại). Xét tính đúng sai của các khẳng định:',
    [
      ['Có $64$ số tự nhiên có $3$ chữ số lập được.', true],
      ['Số lượng các số có ít nhất $2$ chữ số giống nhau là $40$.', true],
      ['Số lượng các số không chứa chữ số $1$ là $27$.', true],
      ['Số lượng các số có mặt đúng $1$ chữ số $1$ là $37$.', false],
    ],
    'Tổng số có mặt ít nhất $1$ chữ số $1$ là $64 - 27 = 37$. Số có đúng $1$ chữ số $1$ là $3 \\cdot 3 \\cdot 3 = 27$ số.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Một bàn tròn có $4$ vị trí cố định hoặc hàng ngang $4$ ghế cho $2$ học sinh lớp A ($A_1, A_2$) và $2$ học sinh lớp B ($B_1, B_2$) ngồi vào hàng ngang $4$ ghế.',
    [
      ['Tổng số cách xếp $4$ bạn vào $4$ ghế là $24$.', true],
      ['Số cách xếp để $2$ bạn cùng lớp ngồi cạnh nhau là $8$.', true],
      ['Số cách xếp để hai đầu ghế là $2$ bạn lớp A là $4$.', true],
      ['Số cách xếp để hai bạn lớp A không ngồi cạnh nhau là $12$.', false],
    ],
    'Không ngồi cạnh nhau: $24 - 8 = 16$ cách.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Cho lưới ô vuông $2 \\times 2$ gồm $4$ ô vuông đơn vị. Cần tô màu mỗi ô bằng $1$ trong $2$ màu trắng hoặc đen.',
    [
      ['Có tất cả $16$ cách tô màu lưới $2 \\times 2$.', true],
      ['Có đúng $1$ cách tô sao cho cả $4$ ô đều màu đen.', true],
      ['Có $6$ cách tô sao cho có đúng $2$ ô màu đen và $2$ ô màu trắng.', true],
      ['Có $10$ cách tô sao cho mỗi hàng đều có ít nhất $1$ ô màu đen.', false],
    ],
    'Mỗi hàng có $2$ ô, số cách tô hàng có ít nhất $1$ ô đen là $4 - 1 = 3$ cách. Qua $2$ hàng có $3 \\cdot 3 = 9$ cách.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Một câu lạc bộ âm nhạc có $5$ người chơi đàn guitar và $4$ người chơi đàn piano, trong đó không có ai chơi được cả hai nhạc cụ.',
    [
      ['Có $9$ cách chọn $1$ thành viên để biểu diễn độc tấu.', true],
      ['Có $20$ cách chọn $1$ người chơi guitar và $1$ người chơi piano để song tấu.', true],
      ['Có $20$ cách chọn $2$ người chơi cùng một loại nhạc cụ (không phân biệt thứ tự).', false],
      ['Nếu muốn chọn $1$ người chơi guitar làm trưởng nhóm và $1$ người khác bất kì làm phó nhóm thì có $40$ cách.', true],
    ],
    'Trưởng nhóm guitar ($5$ cách), phó nhóm còn lại ($8$ cách) $\\Rightarrow 5 \\cdot 8 = 40$. Cùng nhạc cụ có $10 + 6 = 16$ cách.', 'THONG_HIEU'));

  qs.push(tf(L,
    'Nghiên cứu bài toán đếm các bội số của $3$ gồm $3$ chữ số phân biệt lấy từ năm chữ số $0; 1; 2; 3; 4$. Các nhận định sau đúng hay sai?',
    [
      ['Một số chia hết cho $3$ khi và chỉ khi tổng các chữ số của nó chia hết cho $3$.', true],
      ['Các tập $3$ chữ số khác nhau từ $\\{0; 1; 2; 3; 4\\}$ có tổng chia hết cho $3$ gồm $\\{0; 1; 2\\}, \\{0; 2; 4\\}, \\{1; 2; 3\\}, \\{2; 3; 4\\}$.', true],
      ['Mỗi bộ chứa số $0$ tạo được $4$ số tự nhiên có $3$ chữ số.', true],
      ['Tổng cộng lập được $24$ số thỏa mãn yêu cầu.', false],
    ],
    'Hai bộ có $0$ tạo $4 + 4 = 8$ số; hai bộ không có $0$ tạo $6 + 6 = 12$ số. Tổng cộng $8 + 12 = 20$ số.', 'VAN_DUNG'));

  qs.push(tf(L,
    'Tung một đồng xu liên tiếp cho đến khi nào có $2$ lần xuất hiện mặt Ngửa ($N$) hoặc tổng số lần tung đạt $3$ thì dừng lại.',
    [
      ['Nếu $2$ lần đầu đều ra mặt Ngửa ($NN$) thì dừng ngay sau $2$ lần tung.', true],
      ['Có đúng $1$ kết quả dừng ở lần tung thứ $2$.', true],
      ['Số kịch bản dừng ở lần tung thứ $3$ là $4$.', true],
      ['Tổng số kịch bản có thể xảy ra trong phép thử là $6$.', false],
    ],
    'Lần 2 dừng: $NN$ ($1$). Lần 3 dừng: $NSN, NSS, SNN, SNS, SSN, SSS$ ($6$ kết quả). Vậy tổng cộng $7$ kết quả.', 'THONG_HIEU'));

  // ================= PHẦN III: 20 CÂU TRẢ LỜI NGẮN =================
  qs.push(sa(L,
    'Một cửa hàng có $12$ mẫu áo phông nam và $15$ mẫu áo phông nữ khác nhau. Có bao nhiêu cách chọn mua $1$ chiếc áo phông bất kì tại cửa hàng đó?',
    '27',
    'Theo quy tắc cộng có $12 + 15 = 27$ cách.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Một hộp có $7$ viên bi xanh và $9$ viên bi đỏ (các viên bi khác nhau). Có bao nhiêu cách lấy ra $2$ viên bi gồm $1$ viên xanh và $1$ viên đỏ?',
    '63',
    'Theo quy tắc nhân có $7 \\cdot 9 = 63$ cách.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Một cửa hàng trà có $5$ loại trà xanh, $4$ loại trà ô long và $3$ loại trà hoa. Khách hàng muốn mua $2$ gói trà thuộc $2$ loại khác nhau, trong đó có đúng $1$ gói trà xanh. Có bao nhiêu cách chọn mua?',
    '35',
    'Chọn $1$ gói trà xanh ($5$ cách), chọn $1$ gói trà ô long hoặc trà hoa ($4 + 3 = 7$ cách). Theo quy tắc nhân có $5 \\cdot 7 = 35$ cách.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Từ thành phố $A$ đến thành phố $B$ có $3$ đường bộ và $2$ đường thủy; từ $B$ đến $C$ có $3$ đường bộ và $1$ đường thủy. Có bao nhiêu cách đi từ $A$ đến $C$ qua $B$ sao cho ít nhất một chặng đi bằng đường bộ?',
    '18',
    'Tổng số cách đi không ràng buộc là $(3 + 2)(3 + 1) = 20$. Số cách đi cả hai chặng đều bằng đường thủy là $2 \\cdot 1 = 2$. Vậy có $20 - 2 = 18$ cách.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Khi gieo một con xúc xắc đỏ và một con xúc xắc xanh (mỗi con $6$ mặt cân đối), có bao nhiêu kết quả mà tích số chấm trên hai con là một số CHẴN?',
    '27',
    'Tổng số kết quả là $6 \\cdot 6 = 36$. Số kết quả tích lẻ (cả hai mặt đều lẻ) là $3 \\cdot 3 = 9$. Số kết quả tích chẵn là $36 - 9 = 27$.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Trên một lưới ô vuông kích thước $3 \\times 4$ (tạo bởi $4$ đường thẳng ngang và $5$ đường thẳng dọc), có thể đếm được bao nhiêu hình chữ nhật tạo bởi các đường lưới đó?',
    '60',
    'Số cách chọn $2$ đường ngang là $\\frac{4 \\cdot 3}{2} = 6$, chọn $2$ đường dọc là $\\frac{5 \\cdot 4}{2} = 10$. Theo quy tắc nhân có $6 \\cdot 10 = 60$ hình chữ nhật.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Giữa hai thành phố $X$ và $Y$ có $4$ con đường đi được. Một người muốn đi từ $X$ đến $Y$ rồi quay về $X$ sao cho đường lúc về không trùng với đường lúc đi. Có bao nhiêu cách đi và về?',
    '12',
    'Lượt đi $4$ cách, lượt về $3$ cách, tổng $4 \\cdot 3 = 12$ cách.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Khi phân tích $1800 = 2^3 \\cdot 3^2 \\cdot 5^2$, hãy đếm xem số này có tất cả bao nhiêu ước tự nhiên chia hết cho $2$?',
    '27',
    'Ước chẵn có dạng $2^a \\cdot 3^b \\cdot 5^c$ với $a \\in \\{1; 2; 3\\}$ ($3$ cách), $b \\in \\{0; 1; 2\\}$ ($3$ cách), $c \\in \\{0; 1; 2\\}$ ($3$ cách). Vậy có $3 \\cdot 3 \\cdot 3 = 27$ ước chẵn.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Trên một giá sách có $5$ cuốn sách Toán, $4$ cuốn sách Văn và $3$ cuốn sách Anh (tất cả đều khác nhau). Có bao nhiêu cách chọn ra $2$ cuốn sách thuộc $2$ môn khác nhau?',
    '47',
    'Toán + Văn: $20$; Toán + Anh: $15$; Văn + Anh: $12$. Tổng cộng $20 + 15 + 12 = 47$ cách.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một mã PIN điện thoại gồm $4$ chữ số (từ $0$ đến $9$). Có bao nhiêu mã PIN mà chữ số đầu tiên bằng $9$ và không có chữ số nào lặp lại?',
    '504',
    'Chữ số đầu cố định là $9$. Ba vị trí sau chọn khác nhau từ $9$ chữ số còn lại: $9 \\cdot 8 \\cdot 7 = 504$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Có bao nhiêu số tự nhiên có $4$ chữ số mà mọi chữ số đều lẻ?',
    '625',
    'Mỗi vị trí trong $4$ chữ số chọn từ $\\{1; 3; 5; 7; 9\\}$ ($5$ cách), tổng $5^4 = 625$ số.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Trong một lớp học nhảy có $6$ cặp nam nữ đã ghép đôi sẵn. Cần chọn ra $2$ người ($1$ nam và $1$ nữ) để biểu diễn sao cho hai người đó KHÔNG phải là một cặp đã ghép đôi với nhau. Có bao nhiêu cách chọn?',
    '30',
    'Chọn bạn nam có $6$ cách; chọn bạn nữ không phải bạn nhảy ghép đôi của nam đó có $5$ cách. Tổng cộng $6 \\cdot 5 = 30$ cách.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Có $3$ học sinh lớp A và $3$ học sinh lớp B xếp vào một hàng dọc $6$ vị trí sao cho hai bạn bất kì cùng lớp không đứng liền kề nhau. Có bao nhiêu cách xếp?',
    '72',
    'Đứng xen kẽ bắt đầu bằng A ($A-B-A-B-A-B$) có $6 \\cdot 6 = 36$ cách; bắt đầu bằng B có $36$ cách. Tổng $72$ cách.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Cho $4$ màu sơn khác nhau. Cần tô màu $4$ ô vuông đánh số $1, 2, 3, 4$ xếp thành một hàng ngang sao cho hai ô cạnh nhau luôn khác màu. Có bao nhiêu cách tô?',
    '108',
    'Ô 1: $4$ cách; ô 2: $3$ cách; ô 3: $3$ cách; ô 4: $3$ cách. Tổng $4 \\cdot 3 \\cdot 3 \\cdot 3 = 108$ cách.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Trong các số tự nhiên từ $100$ đến $999$, có bao nhiêu số có ít nhất một chữ số $7$?',
    '252',
    'Tổng số có $3$ chữ số là $900$. Số không có chữ số $7$ là $8 \\cdot 9 \\cdot 9 = 648$. Số cần tìm là $900 - 648 = 252$.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Một đội tuyển thi chạy tiếp sức có $4$ vận động viên: Minh, Nam, Phong, Quân. Trong đó Minh không được chạy lượt đầu tiên và Quân không được chạy lượt cuối cùng. Có bao nhiêu cách phân công thứ tự chạy cho $4$ lượt?',
    '14',
    'Tổng cách xếp $4$ người là $24$. Minh chạy đầu: $6$. Quân chạy cuối: $6$. Vừa Minh đầu vừa Quân cuối: $2$. Theo bù trừ: $24 - 6 - 6 + 2 = 14$ cách.', 'VAN_DUNG'));

  qs.push(sa(L,
    'Một bảng điều khiển có $6$ công tắc xếp thành hàng ngang, mỗi công tắc chỉ có $2$ trạng thái Bật hoặc Tắt. Có bao nhiêu trạng thái bảng điều khiển sao cho có ít nhất $1$ công tắc đang Bật?',
    '63',
    'Tổng số trạng thái là $2^6 = 64$, trừ đi $1$ trạng thái tất cả đều Tắt, còn $63$.', 'NHAN_BIET'));

  qs.push(sa(L,
    'Một gia đình gồm bố, mẹ và $3$ người con đứng thành một hàng ngang chụp ảnh. Có bao nhiêu cách xếp hàng sao cho bố và mẹ luôn đứng ở hai đầu hàng?',
    '12',
    'Xếp bố và mẹ vào hai đầu hàng có $2$ cách. Xếp $3$ người con vào $3$ vị trí ở giữa có $3 \\cdot 2 \\cdot 1 = 6$ cách. Tổng $2 \\cdot 6 = 12$ cách.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Một giải bóng bàn có $8$ tay vợt thi đấu vòng tròn một lượt (mỗi cặp đấu đúng $1$ trận). Nếu mỗi trận đều có kết quả thắng-thua (không có hòa), tổng số trận đấu của giải bằng bao nhiêu?',
    '28',
    'Mỗi tay vợt đấu $7$ trận, tổng số trận là $\\frac{8 \\cdot 7}{2} = 28$ trận.', 'THONG_HIEU'));

  qs.push(sa(L,
    'Xét các xâu nhị phân độ dài $5$ (gồm $5$ kí tự chỉ dùng $0$ hoặc $1$). Có bao nhiêu xâu nhị phân bắt đầu bằng $1$ hoặc kết thúc bằng $0$?',
    '24',
    'Số xâu bắt đầu bằng $1$: $2^4 = 16$. Số xâu kết thúc bằng $0$: $2^4 = 16$. Số xâu vừa bắt đầu bằng $1$ vừa kết thúc bằng $0$: $2^3 = 8$. Tổng cộng $16 + 16 - 8 = 24$ xâu.', 'THONG_HIEU'));

  return [...qs, ...lesson23ExtraQuestions()];
}
